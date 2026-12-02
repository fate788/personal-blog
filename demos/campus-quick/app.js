(() => {
  "use strict";

  const storageKey = "campus-quick.practice.v1";
  const startAt = 19 * 3600;
  const sample = {
    title: "校园开发者分享会", venue: "学生活动中心 204", start: startAt,
    capacity: 2, duration: 60, before: 15, after: 30
  };
  const element = id => document.getElementById(id);
  const display = (id, visible) => { element(id).hidden = !visible; };
  const text = (id, value) => { element(id).textContent = value; };
  const fresh = () => ({ version: 1, activity: null, anchor: Date.now(), advance: 0, registrations: {}, code: null, lastCode: null });
  const pad = value => String(value).padStart(2, "0");
  let state = fresh();
  let storageAvailable = true;
  let role = "organizer";
  let identity = "A";
  let pending = false;
  let previousClockKey = "";

  function read() {
    if (!storageAvailable) return state;
    try {
      const candidate = JSON.parse(localStorage.getItem(storageKey));
      return candidate?.version === 1 && Number.isFinite(candidate.anchor) && Number.isFinite(candidate.advance) &&
        candidate.registrations && typeof candidate.registrations === "object" ? candidate : state;
    } catch {
      return state;
    }
  }

  function save(next) {
    if (storageAvailable) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        storageAvailable = false;
        text("storage-note", "浏览器存储不可用。本次练习会在关闭页面后清空。");
        text("practice-status", "独立演练 · 仅本次打开有效");
      }
    }
  }

  function now() {
    return state.activity ? startAt + state.advance + Math.max(0, Math.floor((Date.now() - state.anchor) / 1000)) : startAt;
  }

  function clock(value, showSeconds = false) {
    const day = Math.floor(value / 86400);
    const local = ((value % 86400) + 86400) % 86400;
    const time = pad(Math.floor(local / 3600)) + ":" + pad(Math.floor(local / 60) % 60) + (showSeconds ? ":" + pad(local % 60) : "");
    return (day === 1 ? "次日 " : day === -1 ? "前日 " : day ? (day > 0 ? "+" : "") + day + " 天 " : "") + time;
  }

  function windowFor(activity) {
    return {
      opens: activity.start - activity.before * 60,
      closes: activity.start + activity.after * 60,
      ends: activity.start + activity.duration * 60
    };
  }

  function phaseAt(window, time) {
    return time < window.opens ? "early" : time < window.closes ? "open" : "closed";
  }

  function activeCode(time) {
    return state.code && time < state.code.expires ? state.code : null;
  }

  function notify(message = "", error = false) {
    text("feedback", message);
    element("feedback").dataset.tone = error ? "error" : "success";
    display("feedback", Boolean(message));
  }

  function outcome(message, { error = false, save = true, focus = null } = {}) {
    return { message, error, save, focus };
  }

  function refuse(message, save = false) {
    return outcome(message, { error: true, save });
  }

  async function change(operation) {
    if (pending) return;
    pending = true;
    try {
      const perform = () => {
        state = read();
        const result = operation();
        if (result.save) save(state);
        return result;
      };
      const result = navigator.locks ? await navigator.locks.request(storageKey, perform) : perform();
      render();
      notify(result.message, result.error);
      if (result.focus) element(result.focus).focus();
    } catch {
      notify("本次操作没有完成，请再试一次。", true);
    } finally {
      pending = false;
    }
  }

  function publish(activity) {
    if (state.activity) return refuse("当前演练已经发布一场活动。");
    state.activity = { ...activity };
    state.anchor = Date.now();
    state.advance = 0;
    return outcome("活动已发布。切到同学端即可报名。", { focus: "organizer-to-student" });
  }

  function reserve(student) {
    if (!state.activity) return refuse("当前还没有可报名的活动。");
    if (state.registrations[student]) return outcome("已有报名记录，重复提交没有占用新名额。", { save: false });
    if (now() >= windowFor(state.activity).ends) return refuse("活动已结束，报名已截止。");
    if (Object.keys(state.registrations).length >= state.activity.capacity) return refuse("本场名额已满。");
    state.registrations[student] = { reservedAt: now(), arrivedAt: null };
    return outcome("报名成功。现场签到时，请向发布端取得六位签到码。");
  }

  function cancel(student) {
    const registration = state.registrations[student];
    if (!registration) return refuse("这个身份没有有效报名。");
    if (registration.arrivedAt !== null) return refuse("已签到的报名不可取消。");
    delete state.registrations[student];
    return outcome("报名已取消，释放了 1 个名额。");
  }

  function regenerateCode() {
    if (!state.activity) return refuse("请先发布一场活动。");
    const time = now();
    const range = windowFor(state.activity);
    if (phaseAt(range, time) !== "open") return refuse("请在签到开放时段生成签到码。");
    let value;
    const numbers = new Uint32Array(1);
    do {
      crypto.getRandomValues(numbers);
      value = String(numbers[0] % 1000000).padStart(6, "0");
    } while (value === state.lastCode);
    state.code = { value, expires: Math.min(time + 120, range.closes), attempts: {} };
    state.lastCode = value;
    return outcome("已生成六位签到码。换码后，之前的签到码立即失效。");
  }

  function checkIn(student, input) {
    const record = state.registrations[student];
    if (!record) return refuse("请先报名，再提交签到。");
    if (record.arrivedAt !== null) return outcome("这位同学已经到场，签到人数保持不变。", { save: false });
    const time = now();
    const phase = phaseAt(windowFor(state.activity), time);
    if (phase === "early") return refuse("签到时段还没开放。");
    if (phase === "closed") return refuse("签到时段已截止。");
    if (!state.code) return refuse("当前没有开放的签到码，请向发布端获取。");
    if (!activeCode(time)) return refuse("签到码已过期，请获取新的签到码。");
    const attempts = state.code.attempts[student] || 0;
    if (attempts >= 5) return refuse("本码尝试次数已用完，请向发布端获取新码。");
    if (!/^\d{6}$/.test(input)) return refuse("请输入六位数字签到码。");
    if (input !== state.code.value) {
      state.code.attempts[student] = attempts + 1;
      return refuse(attempts === 4 ? "签到码错误，已达到本码的尝试上限。" : "签到码错误，还可尝试 " + (4 - attempts) + " 次。", true);
    }
    record.arrivedAt = time;
    return outcome("签到成功。两个端的活动名单都已更新为已到场。");
  }

  function renderClock() {
    const time = now();
    text("demo-clock", clock(time, true));
    if (!state.activity) {
      text("window-state", "等待发布");
      return;
    }
    const window = windowFor(state.activity);
    const phase = phaseAt(window, time);
    const code = activeCode(time);
    const key = phase + "|" + (code?.value || "-") + "|" + (time >= window.ends);
    text("window-state", phase === "early" ? clock(window.opens) + " 开放" : phase === "open" ? clock(window.closes) + " 截止" : "已截止");
    const remaining = code ? code.expires - time : 0;
    text("code-status", code ? "剩余 " + Math.floor(remaining / 60) + ":" + pad(remaining % 60) :
      phase === "early" ? "到签到开放时，可生成签到码。" : phase === "closed" ? "现场签到已截止。" :
      state.code ? "签到码已过期，可生成新码。" : "开放后有效期最长 2 分钟。");
    if (key === previousClockKey) return;
    previousClockKey = key;
    text("live-code", code ? code.value : "— — — — — —");
    text("generate-code", code ? "换新签到码" : "生成签到码");
    element("generate-code").disabled = phase !== "open";
    element("advance-window").disabled = phase !== "early";
    element("advance-cutoff").disabled = phase === "closed";
    element("advance-two").disabled = phase === "closed";
    display("copy-code", Boolean(code));
    display("close-code", Boolean(code));
    element("reserve").disabled = time >= window.ends && !state.registrations[identity];
  }

  function renderRoster() {
    const list = element("roster-list");
    const registrations = Object.entries(state.registrations).sort((left, right) => left[0].localeCompare(right[0]));
    let arrived = 0;
    list.replaceChildren(...registrations.map(([student, record]) => {
      const row = document.createElement("li");
      const name = document.createElement("strong");
      const result = document.createElement("span");
      row.className = "roster-entry";
      name.textContent = "同学 " + student;
      if (record.arrivedAt !== null) {
        arrived += 1;
        row.dataset.arrived = "";
      }
      result.textContent = record.arrivedAt === null ? "已报名" : "已到场 " + clock(record.arrivedAt);
      row.append(name, result);
      return row;
    }));
    text("registered-count", registrations.length);
    text("attended-count", arrived);
    text("seats-left", state.activity.capacity - registrations.length);
    display("registration-empty", registrations.length === 0);
  }

  function render() {
    const activity = state.activity;
    const organizer = role === "organizer";
    element("view-organizer").setAttribute("aria-pressed", organizer);
    element("view-student").setAttribute("aria-pressed", !organizer);
    display("organizer-panel", organizer);
    display("student-panel", !organizer);
    display("before-publish", !activity);
    display("organizer-active", Boolean(activity));
    display("student-empty", !activity);
    display("student-event", Boolean(activity));
    display("roster-empty", !activity);
    display("roster", Boolean(activity));
    for (const button of document.querySelectorAll("[data-student]")) button.setAttribute("aria-pressed", button.dataset.student === identity);
    if (activity) {
      const window = windowFor(activity);
      const meta = clock(activity.start) + "–" + clock(window.ends) + " · " + activity.venue + " · 签到 " + clock(window.opens) + "–" + clock(window.closes);
      text("published-title", activity.title);
      text("student-title", activity.title);
      text("published-meta", meta);
      text("student-meta", meta);
      const registration = state.registrations[identity];
      const arrived = Boolean(registration && registration.arrivedAt !== null);
      text("my-result", arrived ? "已到场 " + clock(registration.arrivedAt) : registration ? "已报名 · 待签到" : "尚未报名");
      text("reserve", registration ? "核对报名" : "确认报名");
      display("cancel", Boolean(registration && !arrived));
      element("organizer-to-student").textContent = arrived ? "到同学端查看签到 ↗" : "到同学端报名 ↗";
      renderRoster();
    }
    previousClockKey = "";
    renderClock();
  }

  function switchRole(next) {
    role = next;
    element("code-input").value = "";
    notify();
    render();
    element("view-" + next).focus();
  }

  function advance(to) {
    if (!state.activity) return refuse("请先发布一场活动。");
    const window = windowFor(state.activity);
    const time = now();
    const amount = to === "open" ? window.opens - time : to === "close" ? window.closes - time : 120;
    if (amount <= 0) return refuse("演练时间已经到达这个时间点。");
    state.advance += amount;
    return outcome("演练时间已推进到 " + clock(now(), true) + "。");
  }

  element("view-organizer").addEventListener("click", () => switchRole("organizer"));
  element("view-student").addEventListener("click", () => switchRole("student"));
  element("organizer-to-student").addEventListener("click", () => switchRole("student"));
  element("student-start").addEventListener("click", () => { switchRole("organizer"); element("publish-sample").focus(); });
  element("publish-sample").addEventListener("click", () => change(() => publish(sample)));
  element("create-event").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("title").trim();
    const venue = data.get("venue").trim();
    const [hours, minutes] = data.get("start").split(":").map(Number);
    const [capacity, duration, before, after] = ["capacity", "duration", "before", "after"].map(key => Number(data.get(key)));
    if (!name || !venue) return notify("请填写活动名称和地点。", true);
    if (after > duration) return notify("签到截止时间必须在活动结束前或结束时。", true);
    change(() => publish({ title: name, venue, start: hours * 3600 + minutes * 60, capacity, duration, before, after }));
  });
  for (const button of document.querySelectorAll("[data-student]")) {
    button.addEventListener("click", () => {
      identity = button.dataset.student;
      element("code-input").value = "";
      notify();
      render();
    });
  }
  element("reserve").addEventListener("click", () => {
    const student = identity;
    change(() => reserve(student));
  });
  element("cancel").addEventListener("click", () => {
    const student = identity;
    change(() => cancel(student));
  });
  element("generate-code").addEventListener("click", () => change(regenerateCode));
  element("close-code").addEventListener("click", () => change(() => {
    state.code = null;
    return outcome("签到码已关闭。可在签到时段内重新生成。", { focus: "generate-code" });
  }));
  element("copy-code").addEventListener("click", async () => {
    const code = activeCode(now());
    if (!code) return notify("签到码已过期，请生成新码。", true);
    try {
      await navigator.clipboard.writeText(code.value);
      notify("签到码已复制。");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(element("live-code"));
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      notify("已选中签到码，可手动复制。");
    }
  });
  element("check-in-form").addEventListener("submit", event => {
    event.preventDefault();
    const student = identity;
    const input = element("code-input").value.trim();
    change(() => checkIn(student, input));
  });
  element("advance-two").addEventListener("click", () => change(() => advance("two")));
  element("advance-window").addEventListener("click", () => change(() => advance("open")));
  element("advance-cutoff").addEventListener("click", () => change(() => advance("close")));
  element("show-reset").addEventListener("click", () => {
    const dialog = element("reset-dialog");
    dialog.returnValue = "";
    dialog.showModal();
  });
  element("reset-dialog").addEventListener("close", event => {
    if (event.target.returnValue !== "reset") return;
    change(() => {
      state = fresh();
      role = "organizer";
      identity = "A";
      element("code-input").value = "";
      element("create-event").reset();
      element("create-event").closest("details").open = false;
      return outcome("已重置，可以发布一场新的样例活动。", { focus: "publish-sample" });
    });
  });
  addEventListener("storage", event => {
    if (event.key === storageKey) {
      state = read();
      render();
    }
  });
  state = read();
  save(state);
  render();
  if (storageAvailable) text("practice-status", "独立演练 · 操作保存在当前浏览器");
  for (const section of document.querySelectorAll("#workspace [inert]")) section.inert = false;
  element("show-reset").disabled = false;
  setInterval(renderClock, 500);
})();
