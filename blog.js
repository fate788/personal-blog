"use strict";

const host=document.getElementById("content");
const standaloneProject=host.dataset.project;
const gallery=document.getElementById("gallery");
const entries=Object.entries(projects);
const localPreview=["127.0.0.1","localhost","[::1]"].includes(location.hostname);
const source=id=>"source/"+id+"/index.html";
const zip=id=>"downloads/"+id+"-source.zip";
const standaloneProjects=new Set(["inventory","searchlab","apiregression","coldchain","logprivacy","roster","lineage","a11y","canary","routing","beacon","tideline","nightbend","orangestall","releaseops","inspection","fresh","meal","ridge","refund","organizer","clippings","maintenance","bikereplay"]);
const caseLink=id=>standaloneProjects.has(id)?"projects/"+id+"/index.html":"#project/"+id;
const sampleLink=id=>caseLink(id)+"?view=sample";
const noteLink=id=>"#note/"+id;
const codePaths={manual:["engine.py",372],campus:["src/main/java/cn/campus/events/CampusEvents.java",183],ledger:["engine.py",133],incident:["monitor.py",117],clinic:["engine.py",244]};
const deepCode=id=>source(id)+"#"+new URLSearchParams({file:codePaths[id][0],line:codePaths[id][1]});
const runtime={manual:"在线版可直接使用，手册和问题保存在当前浏览器。本地版需要 Python 3.10 或以上，解压后运行 start-manual.cmd 或 python server.py，默认端口 8799。手册版本和问题记录保存在 SQLite，可接本地模型。",campus:"Java 17 或以上，解压后运行 start-review.cmd，默认端口 8768。",ledger:"网页在浏览器内处理 CSV，导入的自有账单和复核留在当前页面，结果可导出。本机版用 SQLite 保存历史批次和复核，需 Python 3.10 或以上，解压后运行 start-review.cmd，默认端口 8792。",incident:"Python 3.10 或以上，解压后运行 start-incident.cmd，默认端口 8793。隔离演练可独立使用。",clinic:"解压后在项目目录运行 python server.py，默认端口 8796。排班和预约使用合成演示数据。"};
const captions={
  bikereplay:["核对限制、确认预算并导出一份包含取送站点和时间的交接单。","点选站点，按分钟检查骑行、出车和库存。"],
  maintenance:["当班任务、设备位置和读数范围。选择螺杆空压机即可录入现场温度。","同一工单保留初检异常、两次维修和独立复验记录。"],
  clippings:["真实扩展操作，在原句旁点保存引用。","引用库里可查看出处、填写复核笔记和复制 Markdown。"],
  organizer:["预览课件、图片和压缩包的分类去向，同名文件跳过。","整理完成后查看各分类目录，撤销后文件回到原目录。"],
  refund:["¥304.00 模拟订单的商品退款、余额和渠道状态。","核对模拟渠道成功通知和本地退款账，差额可以追到退款单。"],
  ridge:["真实联机房间，两位车手进入同一条松脊赛道。","两名车手冲线后看到相同的排名与成绩。"],
  meal:["原生 Android 的一餐估算和食物搜索。","包装标签录入和本机保存的餐次详情。"],
  fresh:["原生食材清单按到期日排列，可以筛出需要优先处理的记录。","购物清单可把买到的项目勾选，设置中可按需开启到期通知。"],
  inspection:["原生 Android 的巡检任务列表，可打开点位记录现场结果。","原生应用显示本机录入与服务端版本，先对照再决定采用哪一份。"],
  releaseops:["普通发布完成。实际服务入口指向候选版，界面保留旧槽与验证明细。","报价失败后回到上一版，可以逐条核对探针结果、切回和恢复确认。"],
  nightbend:["雨夜赛道和驾驶状态。控制过弯速度，积攒氮气再加速。","高架发夹赛道，画面同时显示计时和检查点进度。"],
  orangestall:["备料后盯紧两口锅，按订单把点心交给顾客。","客流繁忙时，也要留意剩余耐心和烹饪进度。"],
  tideline:["在旧港甩出钩索，越过跳跃无法直接通过的断桥。","追潮关卡的高位路线、上涨的潮水和撤离信号。"],
  beacon:["在接近航道旋转中继器，沿供电线路点亮第一座信标。","在进阶关卡的多个分支上核对端口、能量和点亮状态。"],
  routing:["查看低把握的混合意图工单，核对推荐队伍并人工改派。","同一标注批次对照规则和候选，查看混淆矩阵和错例。"],
  canary:["回归案例定位第 25 分钟的回滚建议与候选指标。","样本不足时按窗口核对缺测与继续观察的理由。"],
  a11y:["原始预约预览与可定位的检查发现。","修复版本的预约控件和复核记录。"],
  lineage:["退役金额时，查看交易看板和从原始订单到下游的路径。","逐字段核对直连依赖及变更前后信息。"],
  roster:["常规周覆盖 21 个席位，已确认安排带锁定标记。","周日晚间售后专席请假，可查看候选为何无法补位。"],
  logprivacy:["基线结果定位正文中的漏遮，以及追踪字段的误遮。","候选规则在同一批合成日志中保留追踪字段，并给出逐行脱敏结果。"],
  coldchain:["滨江配送回放显示持续超温、记录峰值和运输节点。","江北传感器断报时，曲线留空，恢复读数和交接记录可核对。"],
  apiregression:["发布评审并列展示两个版本的验收结论，左侧可搜索用例或筛查阻断项。","两版订单详情均返回 HTTP 200。断言并排显示基线数字 29900 和候选字符串，并高亮 JSON 原文。"],
  searchlab:["桌面用品商店支持类目浏览、搜索建议、型号对比及购物袋。商品图片为生成的示意图。","按查询核对基线和候选的排名、商品相关性与指标差值。"],
  inventory:["手机盘点可按库位查找商品和录入数量，掉线后先把新记录保存在待同步队列。","主管对照账面和两份实点记录，录入最终数量并保留复核依据。"],
  funnel:["报名转化总览，按活动、设备和转化窗口对比三步漏斗。","从报名漏斗打开流失访客名单，可查看具体访客的原始事件。"],
  access:["申请人首页，可选择内部报表并发起限时访问申请。","审计记录可核对申请、批准、报表读取、到期和拒绝访问。"],
  review:["虚构企业 IT 服务台的项目概览、需求版本和待复核问题。","在审查清单中打开 SLA 计时冲突，同时核对两个条款的原文。"],
  manual:["从工作台直接查看演示答案，也可导入自己的手册后开始查询。","设备续借问题完成复核，结案记录保留修订版手册的引用段落。"],
  clinic:["预约日程，12 月 8 日有四个号源可约。","预约查询页展开状态菜单，可筛选已预约、候补中和限时留位等记录。"],
  campus:["学生端活动大厅和可报名的样例分享会。","发布端的限时六位码、二维码与现场报名名单。"],
  ledger:["两份样例分别有 8 行和 6 行，3 项一致，5 项待复核。","000127 两侧第 4 行的 128 元和 118 元，以及已保存的演示复核结论。"],
  incident:["独立演练服务返回 HTTP 200，最早任务已等 95 秒，同时双账探针正常。","一次隔离演练的首次异常、签收、解除和连续健康确认。"]
};
const images=(id,detail=false)=>"images/"+id+"-"+(detail?"detail":"main")+".webp?v="+projects[id].version;
codePaths.review = ["backend/src/main/java/studio/reqaudit/ReviewService.java",432];
codePaths.access = ["domain.mjs",250];
codePaths.funnel = ["analytics.mjs",82];
codePaths.inventory = ["domain.mjs",108];
codePaths.searchlab = ["engine.mjs",184];
codePaths.apiregression = ["engine.mjs",106];
codePaths.coldchain = ["domain.mjs",189];
codePaths.logprivacy = ["engine.mjs",207];
codePaths.roster = ["engine.mjs",255];
codePaths.lineage = ["engine.mjs",225];
codePaths.a11y = ["engine.mjs",157];
codePaths.canary = ["engine.mjs",149];
codePaths.routing = ["engine.mjs",73];
codePaths.beacon = ["game.mjs",80];
codePaths.tideline = ["game.mjs",326];
codePaths.nightbend = ["game.mjs",153];
codePaths.orangestall = ["game.mjs",96];
codePaths.releaseops = ["engine.mjs",38];
codePaths.inspection = ["app/src/main/java/com/fieldcraft/inspection/InspectionStore.java",209];
codePaths.clippings = ["extension/lib/model.mjs",100];
codePaths.maintenance = ["src/domain.mjs",114];
codePaths.bikereplay = ["src/planning.mjs",90];
codePaths.organizer = ["organizer.py",367];
codePaths.refund = ["shared/refund.mjs",103];
codePaths.ridge = ["shared/race.mjs",149];
codePaths.meal = ["app/src/main/java/com/mealcalorie/app/CalorieMath.java",46];
codePaths.fresh = ["app/src/main/java/com/freshpantry/app/PantryStore.java",95];
runtime.review = "浏览器演示可直接打开，使用虚构的 IT 服务台项目。完整运行包的构建和启动步骤见 README。";
runtime.access = "在线版使用虚构报表和浏览器演练数据。Node.js 22.13 或以上版本可启动 SQLite 服务，也可配置团队账号与自己的资源。";
runtime.funnel = "公开版在浏览器中使用合成样本，可亲自报名。完整运行包需要 Node.js 22.13 或以上版本，按 README 启动分析服务和校园场务联动。";
runtime.inventory = "公开版是同一浏览器内的独立盘点演练，可切换身份并模拟断网。本机版需要 Node.js 22.13 或以上版本，支持独立账号、SQLite 和浏览器离线队列，配置见项目 README。";
runtime.searchlab = "公开版可直接搜索、对比规格、体验购物袋并复跑评测。商品和查询标注为合成演示数据。完整运行包需要 Node.js 20 或以上版本，解压后运行 start-search.cmd 或 node server.mjs。";
runtime.apiregression = "公开版可直接运行两份合成响应的验收。本机版需要 Node.js 20 或以上版本，双击 start-regression.cmd 或执行 node server.mjs。命令行可用于流水线。";
runtime.coldchain = "公开体验使用合成车次，交接保存在当前浏览器。本机服务需要 Node.js 22.13 或以上，双击 start-coldchain.cmd 或执行 node server.mjs，交接写入 SQLite。";
runtime.logprivacy = "公开版和离线网页都在当前浏览器内处理 JSONL。使用 Node.js 22 或更新版本运行 npm run build 生成离线网页，npm run review 复跑样例。";
runtime.roster = "公开版在浏览器内求解。Node.js 22 或更新版本可运行 npm run build 生成离线界面，npm run roster 复跑样例。";
runtime.lineage = "公开版在浏览器内检查导入清单。Node.js 22 或更新版本可用 npm run build 生成离线界面，CLI 可复跑各个案例。";
runtime.a11y = "公开版在浏览器当前页面操作与检查。Node.js 22 或更新版本运行 npm run build 可生成离线工作台。";
runtime.canary = "公开版在浏览器处理发布观测。Node.js 22 或更新版本运行 npm run build 生成离线工作台，CLI 支持导入与报告。";
runtime.routing = "公开版在浏览器离线分类与复核。Node.js 22 或更新版本可运行 npm run build 生成离线工作台，也可启用 CLI 复跑评测。";
runtime.beacon = "打开浏览器试玩，进度保存在当前浏览器。Node.js 22 或更新版本可用 npm run build 构建离线版。";
runtime.tideline = "打开网页即可试玩。下载离线试玩包后解压，双击 index.html。最快时间和碎片纪录保存在当前浏览器。";
runtime.nightbend = "打开网页即可试玩。下载离线试玩包后解压，双击 index.html。最快圈速保存在当前浏览器。";
runtime.orangestall = "打开网页即可试玩。下载离线试玩包后解压，双击 index.html。营业纪录保存在当前浏览器。";
runtime.releaseops = "公开页在浏览器中演练。完整运行包解压后，用 Node.js 22 或更新版本运行 npm start，可启动真实测试进程。Docker 模式见 README。";
runtime.inspection = "安装包支持 Android 8.0 及以上。应用含合成巡检数据，离线可录入。完整运行包含本机同步服务与连接说明。";
runtime.clippings = "网页试用包含发布验收示例，可体验保存原文、定位和导出。要在自己的网页上使用，请在 Chrome 或 Edge 加载扩展。";
runtime.maintenance = "在线演练含示例设备与工单。Node.js 22.16 或以上可运行本机 SQLite 服务，录入自己的设备和点检计划。";
runtime.bikereplay = "公开版可修改条件、试算并下载演练交接单。连接本机模型后可用自己的运营指令组织条件。";
runtime.campus = "免登录体验在本浏览器独立保存样例。完整服务需要 Java 17 或以上，下载解压后运行 start-review.cmd，默认端口 8768。";
runtime.organizer = "Windows x64 版解压后双击运行。网页体验操作固定示例。源码支持 Windows 上的 Python 3.12。";
runtime.refund = "网页免安装演练使用合成订单。本地完整版需要 Node.js 22.16 或更新版本，包含 SQLite 和签名 HTTP 回调。";
runtime.ridge = "公开网页可单人练习。双人联机需要启动运行包内的房间服务，运行包附有 Windows 启动入口与部署说明。";
runtime.meal = "体验 APK 支持 Android 8.0 及以上。无需登录或联网。网页可保存到当前浏览器。";
runtime.fresh = "体验 APK 支持 Android 8.0 及以上。无需登录或联网，可直接添加自己的食材。完整运行包含 APK、源码与离线网页。";
const textLink=(url,label)=>'<a class="textlink" href="'+url+'">'+label+'</a>';
const button=(url,label,primary=false,download=false)=>'<a class="button'+(primary?' primary':'')+'" href="'+url+'"'+(download?' download':'')+'>'+label+'</a>';
const routeTo=(role="",industry="",group="")=>{
  const query=new URLSearchParams();
  if(group)query.set("group",group);
  if(role)query.set("role",role);
  if(industry)query.set("industry",industry);
  return "#projects"+(query.size?"?"+query:"");
};
const relevant=(role,industry,project)=>(!role || project.roles.includes(role)) && (!industry || project.sector.includes(industry));
const crumbs=(last,parent="我的作品",href="#projects")=>'<div class="crumb"><a href="'+href+'">'+parent+'</a><span>/</span>'+last+'</div>';
const linkedNotes=(list)=>'<div class="note-list">'+list.map(([id,p])=>'<a class="note-row" href="'+noteLink(id)+'"><span class="note-type">'+p.name+'</span><div class="note-copy"><h3 class="notetitle">'+p.note+'</h3><p>'+p.teaser+'</p></div><span class="arrow" aria-hidden="true">↗</span></a>').join("")+'</div>';
let lastPath="";

function card(id,p,{role="",group,archive=false,heading="h3"}={}){
  const shownRole=role || p.roles.find(key=>!group||group.roles.includes(key));
  const description=group || role?p.proof[shownRole]:p.pitch;
  return `<article class="card">
    <div class="study-art"><img src="images/${id}-study.webp?v=${p.version}" width="960" height="480" alt=""></div>
    <div class="card-body">
      <${heading} class="project-title"><a href="${caseLink(id)}">${p.name}<span class="card-arrow" aria-hidden="true">→</span></a></${heading}>
      <p>${description}</p>
      <div class="card-meta"><span>${roleNames[shownRole]}</span><span>${industryNames[p.sector[0]]}</span></div>
      ${group?.id==="game" && p.arcade?`<a class="textlink arcade-play" href="${p.mainURL}">直接试玩<span aria-hidden="true"> ↗</span></a>`:""}
    </div>
    ${archive?`<div class="card-proof"><small>验证记录</small><p>${p.evidence}</p></div>`:""}
  </article>`;
}
function options(labels,used){
  return Object.entries(labels).filter(([key])=>used.has(key)).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join("");
}
function personalHome(){
  const articles=entries.slice(0,4).map(([id,p])=>'<li><a href="'+noteLink(id)+'"><span>'+p.name+'</span><strong>'+p.note+'</strong><i aria-hidden="true">↗</i></a></li>').join("");
  host.innerHTML='<div class="personal-intro"><header class="personal-bio"><h1>李子衡的个人博客</h1>'+
    '<p>你好，我是李子衡，一名计算机专业学生。这里收录了我的开发作品和技术文章。</p>'+
    '<div class="bio-actions">'+button("tour/index.html","五分钟作品演示",true)+textLink("#projects","查看我的作品")+'</div></header>'+
    '<aside class="personal-reading" aria-labelledby="home-reading-title"><div class="reading-head"><h2 id="home-reading-title">文章选读</h2>'+textLink("#notes","全部文章")+'</div><ul>'+articles+'</ul></aside></div>'+
    '<section class="personal-projects"><div class="section-head"><h2>我的作品</h2>'+textLink("#projects","按方向浏览")+'</div>'+
    '<div class="cards">'+entries.map(([id,p])=>card(id,p)).join("")+'</div></section>';
}
function projectCatalog(query,scroll){
  const group=groups.find(item=>item.id===query.get("group"));
  const requestedRole=query.get("role");
  const role=Object.hasOwn(roleNames,requestedRole) && (!group||group.roles.includes(requestedRole))?requestedRole:"";
  const industry=Object.hasOwn(industryNames,query.get("industry"))?query.get("industry"):"";
  const pool=entries.filter(([,p])=>!group || p.roles.some(r=>group.roles.includes(r)));
  if(group)pool.sort(([,a],[,b])=>Number(group.roles.includes(b.roles[0]))-Number(group.roles.includes(a.roles[0])));
  const visible=pool.filter(([,p])=>relevant(role,industry,p));
  const all=!group && !role && !industry;
  const rolesUsed=new Set(pool.flatMap(([,p])=>p.roles).filter(r=>!group||group.roles.includes(r)));
  const sectorsUsed=new Set(pool.flatMap(([,p])=>p.sector));
  if(role)rolesUsed.add(role);
  if(industry)sectorsUsed.add(industry);
  const focused=host.contains(document.activeElement)?document.activeElement.id:"";
  const heading=group?group.name:role?roleNames[role]:industry?industryNames[industry]:"我的作品";
  let empty="";
  if(group && !pool.length){
    empty='<div class="pipeline"><h2>计划中的选题</h2><p>这个方向还没有发布作品。</p><ul>'+group.planned.map(([name,desc])=>'<li><h3>'+name+'</h3><p>'+desc+'</p></li>').join("")+'</ul>'+textLink("#projects","浏览已发布项目")+'</div>';
  }else if(!visible.length){
    empty='<div class="empty">当前筛选没有匹配的作品。 '+textLink(routeTo("","",group?.id),"清除筛选")+'</div>';
  }
  host.innerHTML='<section id="catalog" class="catalog '+(all?'catalog-home':'catalog-filtered')+'">'+
    '<div class="catalog-head"><div class="catalog-title"><div class="section-name"><h1>'+heading+'</h1><span class="count" id="count" role="status">'+visible.length+' 项</span></div>'+(group?'<p>'+group.description+'</p>':'')+textLink(all?"tour/index.html":"#skills",all?"五分钟作品演示":"按能力浏览")+'</div>'+
    (pool.length?'<div class="controls"><label><span>技术方向</span><select id="role-filter"><option value="">全部技术方向</option>'+options(roleNames,rolesUsed)+'</select></label>'+
      '<label><span>行业场景</span><select id="industry-filter"><option value="">全部行业</option>'+options(industryNames,sectorsUsed)+'</select></label>'+
      (role||industry?'<button id="reset" type="button" class="textbtn">清除筛选</button>':'')+'</div>':'')+
    '</div><div id="matches">'+(visible.length?'<div class="cards">'+visible.map(([id,p])=>card(id,p,{role,group,archive:!all,heading:"h2"})).join("")+'</div>':empty)+'</div></section>';
  const roleSelect=document.getElementById("role-filter");
  const industrySelect=document.getElementById("industry-filter");
  if(roleSelect){roleSelect.value=role;industrySelect.value=industry;}
  if(focused)document.getElementById(focused)?.focus({preventScroll:true});
  if(scroll)document.getElementById("catalog").scrollIntoView();
}
function note(id,p){
  const screenshot='<figure class="article-figure"><button class="screenbtn" data-screen="'+images(id,true)+'" aria-label="放大实屏图"><img src="'+images(id,true)+'" alt="'+captions[id][1]+'" loading="lazy"></button>'+(id==="clinic"?"":'<figcaption>'+captions[id][1]+'</figcaption>')+'</figure>';
  const record=id==="incident"?'<div class="article-probe">'+document.getElementById("incident-record").innerHTML+'</div>':"";
  host.innerHTML=crumbs(p.name,"我的文章","#notes")+'<article class="article"><header><div class="eyebrow">'+p.name+'　/　'+p.version+'</div><h1>'+p.note+'</h1><p class="intro">'+p.teaser+'</p><div class="article-byline">李子衡 <span>·</span> '+p.stack+'</div></header>'+
    p.parts.map(([title,body],i)=>'<section><h2>'+title+'</h2><p>'+body+'</p></section>'+(i===0?record:'')+(i===1?screenshot:'')).join("")+
    '<div class="linkrow">'+button(deepCode(id),"阅读这段实现",true)+(id==="ledger"?button(p.mainURL,"在线核对账单"):button(sampleLink(id),"打开交互样例"))+button(caseLink(id),"查看项目")+'</div></article>';
}
function skills(){
  host.innerHTML=crumbs("能力索引")+'<header class="pagehead"><h1>能力索引</h1><p>按技术方向查看相关作品、实现细节和验证记录。</p></header>'+
    '<section class="section"><div class="skill-grid">'+groups.map(group=>'<article class="skill-group"><h3><a href="'+routeTo("","",group.id)+'">'+group.name+'</a></h3><p>'+group.description+'</p><ul>'+
    group.roles.map(role=>{const n=entries.filter(([,p])=>p.roles.includes(role)).length;return '<li>'+(n?'<a href="'+routeTo(role,"",group.id)+'">'+roleNames[role]+' ↗</a>':'<span>'+roleNames[role]+'</span>')+'<small>'+(n?n+' 项':'待补作品')+'</small></li>';}).join("")+'</ul></article>').join("")+'</div></section>'+
    '<section class="section"><h2>已覆盖的行业场景</h2><div class="linkrow" style="margin-top:12px">'+Object.entries(industryNames).filter(([s])=>entries.some(([,p])=>p.sector.includes(s))).map(([s,label])=>button(routeTo("",s),label)).join("")+'</div></section>';
}
function contact(){
  host.innerHTML=crumbs("联系","首页","#home")+'<header class="pagehead"><h1>联系李子衡</h1><p>欢迎通过邮箱或电话与我交流项目。</p></header>'+
    '<section class="contact"><dl><div><dt>姓名</dt><dd>李子衡</dd></div><div><dt>QQ 邮箱</dt><dd><a href="mailto:1316241517@qq.com">1316241517@qq.com</a></dd></div>'+
    '<div><dt>电话</dt><dd><a href="tel:19137523310">19137523310</a></dd></div>'+
    '<div><dt>GitHub</dt><dd><a href="'+window.blogGitHub.profile+'">@'+window.blogGitHub.profile.split("/").pop()+'</a></dd></div>'+
    '<div><dt>博客源码</dt><dd><a href="'+window.blogGitHub.repositories.blog+'">personal-blog</a></dd></div></dl></section>';
}
function setGallerySize(original){
  gallery.classList.toggle("original-size",original);
  document.getElementById("gallery-size").textContent=original?"适应窗口":"原始尺寸";
  document.getElementById("photo-viewport").scrollTo(0,0);
}
function paint(){
  const hash=location.hash.slice(1);
  const [path,qs]=hash.split("?");
  const currentPath=standaloneProject?"project/"+standaloneProject:path || "home";
  const [page,id]=currentPath.split("/");
  if(!standaloneProject && page==="project" && standaloneProjects.has(id)){
    const destination=new URL(caseLink(id),location.href);
    if(qs)destination.search=qs;
    location.replace(destination);
    return;
  }
  const query=new URLSearchParams(standaloneProject?location.search:qs);
  const group=groups.find(item=>item.id===query.get("group"));
  const isCatalog=page==="projects" || page==="catalog";
  document.querySelector(".category-band").hidden=!(isCatalog || page==="skills");
  for(const item of document.querySelectorAll("#categories [data-group]")){
    if(isCatalog && item.dataset.group===(group?.id || ""))item.setAttribute("aria-current","page");
    else item.removeAttribute("aria-current");
  }
  const active=isCatalog || page==="project" || page==="skills"?"projects":page==="note"?"notes":page;
  for(const item of document.querySelectorAll(".mast [data-page]")){
    if(item.dataset.page===active)item.setAttribute("aria-current","page"); else item.removeAttribute("aria-current");
  }
  if(gallery.open)gallery.close();
  if(page!=="catalog" && lastPath!==currentPath)window.scrollTo(0,0);
  let title="";
  if(isCatalog){
    projectCatalog(query,page==="catalog");
    title=group?.name || "我的作品";
    lastPath="projects";
  }else{
    if((page==="note"||page==="project") && Object.hasOwn(projects,id)){
      const p=projects[id];
      if(page==="note"){
        note(id,p);title=p.note;
      }else{
        if(lastPath!==currentPath) window.renderProjectDetail(id,p,query.get("view"));
        else if(query.get("view")==="sample") document.getElementById("sample").scrollIntoView();
        title=p.name;
      }
    }else if(page==="home"){personalHome();}
    else if(page==="notes"){
      title="我的文章";
      host.innerHTML=crumbs(title,"首页","#home")+'<header class="pagehead"><h1>我的文章</h1><p>做项目时，有些问题值得单独写下来。这里记录我的实现选择、验证过程和对应的代码。</p></header><section class="section">'+linkedNotes(entries)+'</section>';
    }else if(page==="skills"){skills();title="能力索引";}
    else if(page==="contact"){contact();title="联系";}
    else{host.innerHTML='<section class="section"><h1>未找到这个页面</h1>'+textLink("#projects","返回项目目录")+'</section>';title="页面未找到";}
    lastPath=currentPath;
  }
  document.title=(title?title+" · ":"")+"李子衡的个人博客";
}
document.addEventListener("change",e=>{
  if(e.target.id==="role-filter"||e.target.id==="industry-filter"){
    const group=new URLSearchParams(location.hash.split("?")[1]).get("group");
    location.hash=routeTo(document.getElementById("role-filter").value,document.getElementById("industry-filter").value,group);
  }
});
document.addEventListener("click",e=>{
  if(e.target.closest(".skip")){e.preventDefault();host.focus();return;}
  if(e.target.id==="reset"){location.hash=routeTo("","",new URLSearchParams(location.hash.split("?")[1]).get("group"));return;}
  const category=e.target.closest("#categories a");
  if(category)window.scrollTo(0,0);
  const imageButton=e.target.closest("[data-screen]");
  if(imageButton){
    const alt=imageButton.querySelector("img").alt;
    document.getElementById("photo-caption").textContent=alt;
    const img=document.getElementById("photo");img.src=imageButton.dataset.screen;img.alt=alt;
    setGallerySize(matchMedia("(max-width:620px)").matches);
    gallery.showModal();
    document.getElementById("photo-viewport").scrollTo(0,0);
  }else if(e.target.id==="gallery-size")setGallerySize(!gallery.classList.contains("original-size"));
  else if(e.target.id==="close-gallery" || e.target===gallery) gallery.close();
  const same=e.target.closest("a");
  if(same && same.getAttribute("href")===location.hash && location.hash.includes("?view=sample"))document.getElementById("sample")?.scrollIntoView();
});
window.addEventListener("hashchange",paint);
document.getElementById("categories").innerHTML='<a data-group="" href="#projects">全部项目</a>'+
  groups.map(group=>'<a data-group="'+group.id+'" href="'+routeTo("","",group.id)+'">'+group.name+'</a>').join("");
paint();
