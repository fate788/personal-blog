(() => {
  "use strict";

  const cases = {
    bikereplay: {
      category:"城市出行 · 运营调度",audience:"共享单车运营与调度交接人员",
      summary:"每个班次按里程、还车和重点站目标试算。确认达标方案后，导出具体取送批次和时间，交班时能回地图核对。",
      images:["调度试算 · 可交接方案和批次","站点回放 · 缺车与满桩记录"],
      process:[["确认班次限制","使用预设条件，或在本机模型版输入调度要求。"],["选一档符合目标的方案","一起检查里程、满桩和重点站缺车。无可行方案时可查看卡住的条件。"],["导出调度交接单","取送站、时间和车数来自实际试算。可打开地图核对每批装卸。"]],
      testTitle:"理工大学站优先，满桩最多增加 5 次",result:"25 → 14",unit:"次",resultLabel:"4 公里档的重点站缺车次数",
      resultText:"4 公里档试算行驶 3.74 公里，全网满桩从 58 次降至 57 次。12 公里档满桩为 73 次，超过 63 次上限。"
    },
    maintenance: {
      category:"智能制造 · 设备维护",audience:"车间点检、设备维修和复验人员",
      summary:"设备读数异常直接生成维修工单。交班时能从同一张单回查初检、维修经过和复验读数。",
      images:["当班点检 · 设备范围与待办","维修记录 · 复验退回与复测通过"],
      process:[["安排点检任务","在设备台账登记设备、读数范围和位置，给计划设截止时间。"],["处理超限工单","点检员填写实测值。超限异常自动转单，维修员接单并写维修结果。"],["复验与关闭","复验员填写独立复测读数。未通过退回，在同一张单上继续处理。"]],
      testTitle:"空压机第一次复验未通过",result:"93 → 91 → 78",unit:"°C",resultLabel:"初次点检、第一次复测、第二次复测",
      resultText:"样例范围 65–85 °C。93 °C 生成工单，91 °C 退回维修，78 °C 复验通过后关闭。操作记录随 SQLite 数据保留。"
    },
    clippings: {
      category:"浏览器扩展 · 阅读与资料收集",audience:"读文档、课程资料和长文章的人",
      summary:"选中技术文档里的验收规则，在原句旁保存引用。复核时回到出处，写报告时复制带原文和笔记的引用。",
      images:["浏览器扩展 · 保存选区","摘录库 · 查看原文和笔记"],
      process:[["在网页内摘录","从扩展启用当前页后，选中段落，点原文旁的保存引用。"],["核对原句","保留原网页链接。有上下文的引用可以尝试跳到具体原句，随后填写使用场景和标签。"],["带出处写报告","复制一条 Markdown 引用，或按当前关键词和标签导出多条。"]],
      testTitle:"从原网页到本地笔记",result:"Markdown",unit:"",resultLabel:"选区、来源与备注一起导出",
      resultText:"在真实 Chromium 中验证选区旁的按钮、储存结果和返回原文。网页示例可用发布验收片段演练保存、定位、导出。"
    },
    organizer: {
      category:"Windows 桌面 · 本地文件工具",audience:"需要定期整理下载目录的人",
      summary:"先看课件、图片和压缩包会去哪儿，确认后再移动。已有同名文件会跳过。整理后能按本次记录撤销。",
      images:["网页示例 · 预览文件去向","网页示例 · 查看分类目录"],
      process:[["选择目录","可先用内置的独立示例目录，或选择自己的测试文件夹。"],["预览并确认","查看文件分类与冲突。确认后仅移动当前仍符合条件的文件。"],["按批次撤销","逐个恢复已移动的文件。原位置被新的文件占用时，将保留双方并显示失败原因。"]],
      testTitle:"整理过的文件能恢复吗？",result:"SHA-256",unit:"",resultLabel:"撤销前后，核对文件路径与内容",
      resultText:"用实际 Windows 文件验证同名预留、预览后文件变更、撤销冲突和中断恢复。网页可单独体验示例的整理与撤销。"
    },
    refund: {
      category:"交易售后 · 交易后端 / 测试开发",audience:"客服、财务复核与交易研发人员",
      summary:"客服按商品和数量提交退款，渠道确认成功才入账。财务可以从差额追到退款单、通知金额和处理结果。",
      images:["模拟订单 · 按商品退款","退款核对 · 渠道差额"],
      process:[["提交部分退款","从订单选择商品数量，核对以原成交价计算的金额。提交后可退额先扣除该笔占用。"],["回放渠道结果","发送成功、失败、重复或迟到的通知，核对是否重复入账及额度是否释放。"],["核对资金差额","对照本地退款账和模拟渠道成功通知。打开记录可复查事件和结果。"]],
      testTitle:"同一笔退款重试会退几次？",result:"79.00",unit:"元",resultLabel:"模拟订单实付 304.00 元，退一件保温随行杯",
      resultText:"重试同一申请、重发成功通知、补到迟到处理中通知后，本地仍只入账 79.00 元。实测并发超额请求被挡住，模拟渠道 80.00 元时核对显示 1.00 元差额。"
    },
    ridge: {
      category:"实时联机 · 原创街机竞速",audience:"想邀朋友竞速的玩家",
      summary:"分享房间码，两人准备后一起发车。依次通过检查点，先冲线获胜。短暂断网后回到原车位，继续同一局。",
      images:["双人同场 · 松脊赛道","双客户端 · 比赛结算"],
      process:[["创建房间","复制邀请链接或报出六位房间码。朋友加入后，两人分别点准备。"],["在山路上跑一圈","键盘或手机按键控制车辆，按顺序通过检查点。弯道松开油门，直路使用推进。"],["冲线后核对成绩","车辆过点和完赛时间由服务器记录，双方收到相同成绩。两人同意可再跑一局。"]],
      testTitle:"两端如何核对同一场比赛？",result:"2",unit:"个客户端",resultLabel:"真实房间进场、同步、断线恢复和结算",
      resultText:"双连接测试覆盖完赛、服务器成绩一致、掉线恢复和再赛。公开网页可练同一条赛道，完整双人联机随运行包提供。"
    },
    meal: {
      category:"原生 Android · 日常饮食",audience:"想快速估算一餐热量的人",
      summary:"把米饭、鸡蛋、蔬菜和烹调用油按实际食用量加进这一餐。买来的酸奶和饮料可以照包装营养表添加。",
      images:["原生 Android · 一餐估算和查找食物","原生 Android · 包装换算和历史详情"],
      process:[["选择食物和用量","搜索米饭、鸡蛋等常见食物，确认生熟状态，录入实际吃掉的克数。"],["添加包装食品或用油","按每 100 克或每份录入包装能量，支持 kcal 和 kJ。把炒菜吃到的油单独加入。"],["查看和保存本餐","先加总再取整。可以从历史详情沿用常吃的搭配，再改份量。"]],
      testTitle:"用同一份午餐核对",result:"510",unit:"kcal",resultLabel:"米饭、水煮蛋、鸡胸肉、西兰花和食用油的估算总量",
      resultText:"示例精确和为 509.7 kcal。Android 15 模拟器和网页复跑食物录入、包装换算及本地记录。实际热量随配方和用量变化。"
    },
    fresh: {
      category:"原生 Android · 日常生活",audience:"在家做饭、采购食材的人",
      summary:"买回食材随手记日期，打开首页就知道哪些要先处理。出门前用购物清单记缺什么，买到后勾选。",
      images:["原生 Android · 还有什么食材","原生 Android · 购物清单和提醒"],
      process:[["登记食材","录入名称、数量、冷藏或常温等位置，以及包装上的到期日。"],["查看优先食材","按日期查看已过期和两天内到期的食材。用完后移出清单。"],["出门前列清单","添加要买的项目，买到后勾选。也可以在设置开启到期提醒。"]],
      testTitle:"断网也能记录",result:"SQLite",unit:"",resultLabel:"食材和购物状态写入设备数据库",
      resultText:"安装包在 Android 模拟器体验添加、编辑、用完和重开。网页另可体验日期筛选、购物勾选及用完撤销。"
    },
    inspection: {
      category:"原生 Android · 现场作业",audience:"仓储巡检员、现场主管和 Android 开发人员",
      summary:"在仓储现场逐项录入巡检，断网时保存在设备上。恢复连接后补传，两台设备改同一条记录时保留双方结果供确认。",
      images:["原生 Android · 巡检任务","原生 Android · 双端冲突"],
      process:[["离线录入","选择巡检点并保存检查结果。异常时补充读数或现场情况。"],["重开后联网补传","从本机读取同一份记录。联网可立即同步，也能由 Android 系统调度。"],["查看双端结果","另一台设备先同步时，查看两边的状态与备注，明确选择采用哪份。"]],
      testTitle:"断网、重开与双端修改",result:"2",unit:"个安装包",resultLabel:"两个独立 Android 客户端共用一个同步服务",
      resultText:"Android 15 模拟器实测飞行模式录入、强制结束后恢复、后台复联补传。设备 B 提交到版本 2，设备 A 确认冲突后提交到版本 3。"
    },
    releaseops: {
      category:"发布工程与 SRE",audience:"运维开发、发布工程和测试人员",
      summary:"在隔离环境中完成候选版启动、就绪探测、流量切换和报价验收。切流后发生业务异常时，自动切回保留的旧版本。",
      images:["正常发布 · 当前与备用槽","自动回退 · HTTP 503 到恢复证据"],
      process:[["选择一个发布场景","从普通发布、切流后异常和就绪失败中选一项，查看将提交哪个版本。"],["核对切流与报价","观察就绪检查和一件报价，切流后核对真实入口的三件报价。"],["复验并下载证据","查看恢复后的版本、HTTP 状态与金额，导出本次演练时间线。"]],
      testTitle:"回退后报价是否真正恢复？",result:"503 → 200",unit:"",resultLabel:"三件报价探针的状态变化",
      resultText:"本机 Docker 实测，异常版返回 503，回退后同一入口返回 200、v1.1.0 和 3,750 分。本次从确认异常到恢复复验为 7 ms。"
    },
    nightbend: {
      category:"街机竞速",audience:"喜欢漂移和计时竞赛的玩家",
      summary:"在两条雨夜赛道上挑战最快单圈。刹车配合转向漂移，攒到氮气后在出弯加速。",
      images:["雨夜驾驶实屏","进阶赛道实屏"],
      process:[["控制入弯速度","先在雨港外环熟悉油门、刹车和转向。"],["用漂移换氮气","刹车时配合转向，出弯后用攒下的氮气提速。"],["挑战单圈时间","按顺序经过检查点，完成一圈后对照本地最快纪录。"]],
      testTitle:"封闭赛道计时赛",result:"2",unit:"条赛道",resultLabel:"从外环到连续弯道",
      resultText:"验证车辆转向、漂移充能、加速、检查点顺序以及结算和纪录。"
    },
    orangestall: {
      category:"限时烹饪",audience:"喜欢轻量经营和手速挑战的玩家",
      summary:"同时照顾两口锅和排队的客人。按单备料、抓准火候翻面，在客人耐心耗尽前上菜。",
      images:["烹饪和顾客实屏","繁忙班次实屏"],
      process:[["看单备料","先确认客人点了什么，再把对应点心下到空锅。"],["同时盯两口锅","看提示翻面、装盘。客人少时可以先集中熟悉一口锅。"],["把菜交给对的人","给对应订单上菜，利用连击提高得分。到点结算后可挑战下一班。"]],
      testTitle:"订单、火候和营业结算",result:"2",unit:"个班次",resultLabel:"客流和订单节奏不同",
      resultText:"验证按单备料、多锅阶段计时、正确出餐、顾客等候和最后结算。"
    },
    tideline: {
      category:"游戏客户端与玩法研发",audience:"横版动作游戏玩家",
      summary:"用钩索跨过旧港的断桥，冲破巡逻机。在低处被潮水淹没前，带着动力芯赶到撤离点。",
      images:["旧港抢修 · 钩索跨过断桥","闸门追潮 · 高位撤离"],
      process:[["跑跳，通过旧港","跟着场景提示移动和跳跃。靠近亮起的挂点时使用钩索。"],["拿芯片，躲开潮水","冲刺可以撞开巡逻机。闸门涨潮后，用更高的路线继续。"],["撤离与再挑战","拿到动力芯并抵达出口。可以再挑战最快时间，或改走另一条路线收集碎片。"]],
      testTitle:"动作、关卡和检查点",result:"2",unit:"关",resultLabel:"可完整通关的原创关卡",
      resultText:"自动回归覆盖两关通关路线、钩索跨沟、冲刺、潮水和检查点重试。"
    },
    beacon: {
      category:"游戏客户端与玩法研发",audience:"玩家、游戏客户端和玩法研发人员",
      summary:"在原创轨道星港关卡中调整中继器。端口接通就能沿线路供电，在预算耗尽前点亮全关信标。",
      images:["初次接通供电","进阶关卡与多个信标"],
      process:[["旋转中继","点击或用键盘选择中继器，将发光的线路向目标延伸。"],["在预算内点亮信标","每次旋转花费一次操作，撤销会恢复预算。三关逐步出现新的线路组合。"],["刷新后继续","进度保存在当前浏览器，重新打开时可接着解。"]],
      testTitle:"三关都能在给定预算内通关吗？",result:"3",unit:"关",resultLabel:"独立验证最短解与实际浏览器通关",
      resultText:"测试验证点亮条件、无效操作、撤销与存档重放。浏览器体验支持键盘和触控。"
    },
    routing: {
      category:"AI 应用与客服运营",audience:"一线客服主管、客服平台和 AI 应用开发人员",
      summary:"工单进入队列后先给出可核对的分类建议。主管确认实际处理队伍，改派时留下依据。",
      images:["复核混合意图工单","候选分类器的评测与错例"],
      process:[["核对工单建议","打开描述同时提到票据与登录的工单，看看触发人工复核的原因。"],["确认或改派","选择实际负责的队伍。改派时记录原因，再查看分派历史。"],["查看同批评测","打开评测页，核对关键词基线与候选在同一批合成工单上的预测和错误分布。"]],
      testTitle:"同一批工单上，两种分类方法表现如何？",result:"0.505 → 0.851",unit:"",resultLabel:"Macro-F1 · 关键词规则到候选",
      resultText:"40 条合成评测工单上，命中从 20 条增到 34 条。候选有 6 条误派，其中 3 条被标为建议复核。"
    },
    canary: {
      category:"发布工程与 SRE",audience:"值班运维、测试和发布负责人",
      summary:"回放每一窗的稳定与候选指标。对照样本量、错误率和窗口内 P95，核对继续观察、放量和回滚建议。",
      images:["回归触发窗口","样本不足的观察窗口"],
      process:[["选择回归窗口","定位 20% 流量阶段的第 25 分钟，核对两组指标和连续越限。"],["切换放量或缺测案例","查看什么情况下能提高流量，以及缺少数据时该检查什么。"],["用相同数据复跑","调整判定规则，导出逐窗报告，也可以导入自己的发布观测。"]],
      testTitle:"哪段观测触发了回滚建议？",result:"25",unit:"分钟",resultLabel:"回归案例中的首个触发点",
      resultText:"候选 5xx 3.60%，稳定版 0.40%。同窗 P95 为 340 与 200 毫秒。此前一窗已越限，第二个连续越限窗口触发建议。"
    },
    a11y: {
      category:"Web 无障碍与质量验证",audience:"前端开发、设计和测试人员",
      summary:"打开同一套预约流程的原始与修复版本。定位自动检查失败的控件，再用键盘验证预约是否顺畅。",
      images:["原始预约检查","修复版本复核"],
      process:[["定位一个问题","运行检查并选择一项发现，例如预约姓名没有关联标签。"],["验证修复前后","切换修复版，同一条规则查看新结果，实际用键盘预约。"],["记录并导出","标记走查结果，下载包含两个版本的 JSON。"]],
      testTitle:"修复后还剩几个已登记问题？",result:"5 → 0",unit:"项",resultLabel:"五项自动检查的失败数",
      resultText:"两版使用同一组检查点。键盘操作、可见焦点和预约反馈另行人工验证。"
    },
    lineage: {
      category:"数据工程与指标治理",audience:"数据模型、指标和业务看板维护人员",
      summary:"把字段变更与登记的血缘放在一起检查，核对受影响的表、指标和看板，明确每次连带影响的证据。",
      images:["变更影响与血缘总览","下游字段路径证据"],
      process:[["运行字段退役案例","检查金额字段退役的受影响字段和资产。"],["核对字段证据","选择看板或模型，查看每一段的输入、输出和依赖关系。"],["对照另两种变更","查看未引用备注与金额改类型。导入自己的血缘清单后可下载复核报告。"]],
      testTitle:"退役订单金额会影响哪些资产？",result:"6",unit:"项",resultLabel:"退役金额字段涉及的下游资产",
      resultText:"8 个下游字段使用了该列，覆盖数据表、营收指标及交易和财务看板。退役旧备注时登记清单没有下游引用。"
    },
    roster: {
      category:"运筹优化与客服运营",audience:"客服班组长及运营排班人员",
      summary:"根据技能、请假和周班次上限求解一周班表。遇到临时缺岗时复核可用人员，保留已确认的分配再重算。",
      images:["常规周班表","周日晚班缺口"],
      process:[["核对一周需求","打开常规样例，选择一班查看技能、人数和安排，将已确认的人选锁定。"],["复核请假缺口","切到请假样例，展开周日晚班，查看候选员工的技能和可用状态。"],["调整并重算","恢复专席员工周日可用，核对覆盖与锁定，再导出班表。"]],
      testTitle:"专席临时请假后，哪个班次排不满？",result:"21 → 20",unit:"席",resultLabel:"同一周的有效覆盖",
      resultText:"周日晚间原有一名可用的售后升级专席。该员工请假后缺 1 席，原有锁定仍保留。恢复可用后覆盖回到 21 席。"
    },
    logprivacy: {
      category:"应用安全与隐私",audience:"维护日志规则的开发、运维和测试人员",
      summary:"用同一批日志对照两套脱敏规则，检查敏感值的漏遮和诊断字段的误遮，再导出审查结果。",
      images:["基线规则抽检","候选规则字段复核"],
      process:[["看基线发现","打开基线规则，筛选漏遮，展开正文证据。"],["核对候选变化","切到候选规则，检查敏感值是否遮蔽、追踪 ID 是否保留。"],["导出与复跑","下载脱敏 JSONL 和审查报告。也可以本地导入自己的日志，或通过命令行复跑。"]],
      testTitle:"候选规则在样例里修复了什么？",result:"3 / 13",unit:"处",resultLabel:"基线的漏遮 / 误遮",
      resultText:"12 行带标注的合成日志中，候选规则关闭了 3 处漏遮，保留了基线误遮的 13 个诊断字段。导入批次按内置规则抽检，需人工确认。"
    },
    coldchain: {
      category:"物联网与物流调度",audience:"物流调度、现场收货与下一班交接人员",
      summary:"用三趟模拟配送回看温度、运输节点和缺失采样。看到超温时复核持续时间，遇到断报时标记证据缺口，再提交交接。",
      images:["持续超温回放","传感器断报"],
      process:[["选择一趟运输","从车次列表打开滨江配送，拖动回放观察采样和运输节点。"],["核对两类异常","追查连续超温的温度和时长，切换江北车次查看断报前后的证据。"],["保存交接","选择处置动作，填写说明。重新打开该异常，核对已保存的交接记录。"]],
      testTitle:"这次超温的观测跨度是多少？",result:"25",unit:"分钟",resultLabel:"滨江车次首末越限采样之间的时长",
      resultText:"08:40 至 09:05 的采样持续越限，最高 10.8 ℃。另一趟江北车次缺少 5 次预期采样，断报区间的温度保留未知。"
    },
    apiregression: {
      category:"接口测试与发布验收",audience:"测试开发、后端开发和发布负责人",
      summary:"在同一工作台查看基线、候选版本和放行结论。搜索用例并核对原始响应，也可用链接把具体断言发给同事。",
      images:["发布评审总览","断言与响应证据"],
      process:[["查看验收结论","对照两个版本，核对订单、退款、物流和错误响应的验收结果。"],["定位阻断证据","筛出阻断用例，在两版都返回 HTTP 200 的订单详情中检查 $.data.amountCents。"],["回归修订版本","改跑第二候选版，核对放行结论和兼容变更，再导出报告。命令行可复跑同一套验收。"]],
      testTitle:"首轮候选版有多少个用例会阻断发布？",result:"5",unit:"个",resultLabel:"10 个合成用例中的阻断结果",
      resultText:"HTTP 200 下金额从数字变为字符串，另有明细缺字段、状态码变化、取消状态变化和错误结构变化。修订版 10 个用例均通过，报告仍列出 5 项兼容变更。"
    },
    searchlab: {
      category:"电商零售与搜索排序",audience:"购物用户、搜索运营和算法工程人员",
      summary:"顾客从搜索建议找到桌面用品，对比规格后加入购物袋。运营在评测台对比基线与候选方案，定位改善、误召回和无结果的查询。",
      images:["桌面用品商店","排序对照"],
      process:[["试搜并对照型号","输入“屏幕挂灯”，查看搜索建议和商品详情。对比三款挂灯的长度与调光方式。"],["在购物袋里核对选购","把有现货的商品加入购物袋，调整数量并核对小计。演示记录保存在当前浏览器。"],["复跑排序对照","在评测台查看固定查询的标注与指标，也能输入自定义词单独对照前五位命中。"]],
      testTitle:"“屏幕挂灯”为什么能找到商品？",
      result:"0 → 3",unit:"件",resultLabel:"同义词打开时，该查询的相关商品数",
      resultText:"候选匹配到“显示器挂灯”，找到 3 件预先标为完全相关的商品。23 条合成查询里，无结果数从 17 条降到 3 条。逐条检查也发现了误召回，例如“HDMI 分线器”多出一个不相关结果。"
    },
    inventory: {
      category:"移动端与仓储作业",audience:"现场盘点员、复点员与仓库主管",
      summary:"仓员在货架边直接点货。离线保存结果，网络恢复后再补传。有分歧时，主管能核对两份原始记录及处理理由。",
      images:["移动盘点","差异复核"],
      process:[["离线记录 23 卷","以第一位盘点员身份打开 A01 包材架，给牛皮纸封箱胶带填写实点数量，断网时先保存在设备上。"],["联网补传并复点","恢复连接后同步队列。切换到第二位盘点员，独立录入 24 卷。"],["复核差异并留档","主管在同一条目查看 23、24 两份记录和 24 卷账面数，填写依据并确认 24 卷。"]],
      testTitle:"两份盘点记录如何对上？",
      result:"24",unit:"卷",resultLabel:"样例中主管复点确认的数量",
      resultText:"第一位仓员的 23 卷与第二位的 24 卷分别保留。重复补传沿用原回执，主管复核也不会改写原始记录。"
    },
    funnel: {
      category:"产品分析与行为数据",audience:"活动组织者、产品运营和数据工程人员",
      summary:"先看整体报名转化和流失最多的一环，再沿漏斗打开匿名访客的事件，核对他们走到了哪一步。",
      images:["报名转化总览","流失访客"],
      process:[["先看活动哪里流失","选择活动和转化窗口，从总体和逐步转化两个角度看转化，并按设备对照。"],["核对具体访客","打开没有达到该步骤的访客名单，进入一条记录查看这个访客的操作时间。"],["亲手报名一次","公开演练中完成一次报名，再回看板核对新增的三条事件以及变化后的漏斗。"]],
      testTitle:"报名在哪一步流失最多？",
      result:"41.9",unit:"%",resultLabel:"30 分钟窗口内的报名转化率",
      resultText:"160 人查看，99 人开始报名，67 人报名成功。选择第一处流失可打开 61 位未开始报名的匿名访客。手机端完成 31／96，桌面端完成 36／64。"
    },
    access: {
      category:"企业平台与权限治理",audience:"临时协作人员、资源负责人和审计人员",
      summary:"为具体人员开通某份内部报表的限时访问。申请、审批、回收和访问结果都能查到。",
      images:["申请人工作台","访问与回收记录"],
      process:[["提交访问申请","运营同事选择区域经营周报，说明用途和需要多久。"],["审批后核对报表","资源负责人批准后，申请人可在授权时间内打开报表。"],["到期后再次访问","推进演示时间，再打开同一份报表，查看拒绝与回收记录。"]],
      testTitle:"同一报表，三个时点的结果",
      result:"403 → 200 → 403",unit:"",resultLabel:"真实服务的 HTTP 响应",
      resultText:"审批前、授权中和到期后，使用同一账号测试同一条报表接口。到期读取返回拒绝，审计可定位相应授权与时间。"
    },
    review: {
      category:"需求质量与研发协作",audience:"需求作者、测试人员与项目负责人",
      summary:"审查同一文档的不同版本，从候选问题定位到原文，保留人工复核和修订结果。演示采用虚构服务台项目。",
      images:["项目概览","问题与原文"],
      process:[["选择需求版本","打开已有文档，确认版本和本次使用的审查规则。"],["回看原文","在问题清单中查看冲突或缺失的验收条件，分别定位关联的条款。"],["决定如何处理","核对后确认或排除问题，保留理由，继续检查修订版本。"]],
      testTitle:"一条计时冲突，能核对到哪两处？",result:"2",unit:"处原文",resultLabel:"演示文档中的同一条 SLA 冲突",
      resultText:"打开第 26 行和第 29 行。前一处要求 P1 等待时继续计时，后一处要求等待用户时暂停。两段上下文均可查看。"
    },
    manual: {
      category:"企业支持知识库",audience:"一线支持人员与手册维护者",
      summary:"给客服、IT 服务台和运营支持使用。打开工作台就能试查一条带出处的答复，再换成自己日常使用的制度或产品手册。",
      images:["快速开始","设备续借结案"],
      process:[["先试查一条答复","点击「查看演示答案」，核对门诊样例中的候补留位时长，打开对应版本的原文。"],["换成自己的手册","上传 Markdown、TXT 或粘贴正文。发布后即可在该手册的范围内查询，复制答复及出处。"],["补齐手册缺口","用设备借用示例练习登记待补问题。发布含续借时长的修订版，再引用新条款结案并导出交接清单。"]],
      testTitle:"手册修订后，旧版的依据还能找回吗？",result:"2",unit:"版",resultLabel:"示例设备借用手册的初版与修订版",
      resultText:"从登记续借问题，到发布补充条款，再到绑定新版原文结案。两次发布都保留版本和段落，历史引用可独立打开。"
    },
    clinic: {
      category: "门诊预约调度",
      audience: "门诊排班与预约窗口人员",
      summary: "查门诊余号、替就诊人跨日预约，也能凭单号核对候补顺序和留位期限。演示使用合成排班。",
      images: ["预约日程", "预约状态筛选"],
      process: [
        ["查号并登记", "看当日号源和班次，也可以在快速登记中另选日期。输入虚构就诊编号，有号直接预约，约满则进入候补。"],
        ["凭编号查进度", "在预约查询中输入就诊编号或预约单号，按办理状态缩小范围，再查这笔预约的登记、留位和确认时间。"],
        ["处理退号与停诊", "退号后为队首留位十分钟，到期会递补下一位。停诊时可选中多笔预约，一起转到仍有余号的同科班次。"]
      ],
      testTitle: "12 人同时登记最后一席，会出现几条已约？",
      result: "1", unit: "人", resultLabel: "成功占用号源，其余 11 人进入候补",
      resultText: "自动化测试使用 12 个虚构编号，并发登记同一班次的一席号源。提交结束后，在 SQLite 中核对已约和候补人数。"
    },
    campus: {
      category: "校园活动管理",
      audience: "社团组织者与参加活动的同学",
      summary: "组织者开一场活动，同学在手机上报名、签到。双方都能看清谁占了名额、谁实际到场。",
      images: ["学生报名", "现场签到"],
      process: [
        ["发布一场活动", "组织者填写时间、地点、容量及签到时段，也可以从常用活动模板起步。"],
        ["学生预订名额", "同学登录学生端报名。有人取消后，空出的名额可由下一位同学报名。"],
        ["核对到场名单", "现场展示限时二维码或六位签到码。学生提交后，组织者查看到场状态并导出名单。"]
      ],
      testTitle: "最后一个名额会超卖吗？",
      result: "8", unit: "席", resultLabel: "最终确认的报名",
      resultText: "24 个测试账号同时争 8 个名额，最终确认 8 席。另一次测试中，同一账号并发报名 12 次，仅占一席。"
    },
    ledger: {
      category: "交易数据核对",
      audience: "核对收退款的运营与财务人员",
      summary: "用两份账单找出金额差异、缺单或重复记录。核对原始行后，留下复核结论并导出报告。",
      images: ["核对结果", "原始行与复核"],
      process: [
        ["加载样例或导入账单", "选择系统订单与渠道账单 CSV，按业务单号和收退款类型配对，逐笔核对金额。"],
        ["追查差异来源", "按差异类型筛选，打开一笔业务并核对两份文件的行号和原始金额。"],
        ["留下结论并导出", "填写复核人、原因和处理结论。导出 CSV 后，接手人可以按业务单号和原始行号继续核查。"]
      ],
      testTitle: "这 10 元差异从哪里来？",
      result: "10", unit: "元", resultLabel: "样例单号 000127 的差额",
      resultText: "两份样例的第 4 行分别为 128 元和 118 元。该批次共有 3 项一致、5 项待复核。"
    },
    incident: {
      category: "服务监测与故障响应",
      audience: "维护后台任务的开发与值班人员",
      summary: "接口能正常应答时，后台任务仍可能积压。工作台同时观察响应和队列，把异常、签收与恢复写进同一条时间线。",
      images: ["监测总览", "处置时间线"],
      process: [
        ["观察探针采样", "同时检查 HTTP 响应和最久任务等待时间。可只读观察对账服务，也可在独立服务中演练。"],
        ["签收异常事件", "持续积压会累加到已有事件中。值班人签收后，可以沿时间线查看每一次异常采样。"],
        ["确认业务恢复", "解除演练故障后继续采样。连续两次健康才关闭事件，整段处置记录可导出。"]
      ],
      testTitle: "接口正常，任务还在等吗？",
      result: "95", unit: "秒", resultLabel: "演练中最久的任务等待时间",
      resultText: "演练 #1 的接口返回 HTTP 200，但任务等待超过 45 秒阈值。3 次异常归并为 1 起事件，连续 2 次健康后关闭。"
    }
  };

  function galleryMarkup(id, record) {
    return `<figure class="pd-gallery" aria-label="产品实屏">
      <div class="pd-gallery-bar">
        <div class="pd-switches" role="group" aria-label="选择产品截图">
          ${record.images.map((label, i) => `<button type="button" class="pd-switch" data-picture="${i}" aria-pressed="${i === 0}">${label}</button>`).join("")}
        </div>
        <span class="pd-count" aria-hidden="true">1 / 2</span>
      </div>
      <button type="button" class="screenbtn pd-screen" data-screen="${images(id)}" aria-label="放大截图，${record.images[0]}">
        <img src="${images(id)}" alt="${captions[id][0]}">
        <span class="pd-enlarge" aria-hidden="true">${id === "ledger" ? "查看全图 " : ""}⤢</span>
      </button>
      ${id === "clinic" ? "" : `<figcaption class="pd-caption" aria-live="polite">${captions[id][0]}</figcaption>`}
    </figure>`;
  }

  function setupGallery(gallery, id, record) {
    const switches = gallery.querySelectorAll("[data-picture]");
    const enlarge = gallery.querySelector("[data-screen]");
    const picture = enlarge.querySelector("img");
    const caption = gallery.querySelector("figcaption");
    const count = gallery.querySelector(".pd-count");
    for (const control of switches) {
      control.addEventListener("click", () => {
        const index = Number(control.dataset.picture);
        const url = images(id, index === 1);
        for (const item of switches) item.setAttribute("aria-pressed", String(item === control));
        picture.alt = captions[id][index];
        picture.src = url;
        enlarge.dataset.screen = url;
        enlarge.setAttribute("aria-label", "放大截图，" + record.images[index]);
        if (caption) caption.textContent = picture.alt;
        count.textContent = (index + 1) + " / 2";
      });
    }
  }

  function resources(id, p) {
    const links = [
      [noteLink(id), p.note, "项目文章"],
      [deepCode(id), "查看关键代码", "定位到实现行"],
      [zip(id), "下载源码 ZIP", "项目源文件", true],
      ["downloads/" + p.run, "下载完整运行包", "本地启动", true]
    ];
    if (id === "manual") links.push([p.mainURL, "下载离线工作台 HTML", "浏览器直接打开", "手册检索室.html"]);
    if (id === "access") links.push([p.mainURL, "下载离线演练 HTML", "浏览器直接打开", "企业临时权限工作台.html"]);
    if (id === "funnel") links.push([p.mainURL, "下载离线演练 HTML", "浏览器直接打开", "产品转化分析台.html"]);
    if (id === "ledger") links.push([source(id)+"#file=docs%2Fverified-browser.json", "查看浏览器验收记录", "原始账单、复核与导出"], [source(id)+"#file=test_browser_engine.py", "查看两端一致性测试", "网页与 Python 使用同一批账单"]);
    if (id === "releaseops") links.push([source(id)+"#file=docs%2Fverified-docker.json", "查看容器验收记录", "真实 HTTP 结果与回退用时"]);
    if (id === "inspection") links.push(["demos/inspection/index.html?v=1.0&scenario=conflict", "直接体验版本冲突", "浏览器演练"]);
    if (id === "inspection") links.push([source(id)+"#file=docs%2Fverified-emulator.json", "查看 Android 验收记录", "双端同步与 APK 校验值"]);
    if (id === "clippings") links.push([source(id)+"#file=docs%2Fverified-browser.json", "查看浏览器测试记录", "真实选区、持久化和 Markdown"], ["https://github.com/fate788/page-clippings/commit/477fde2", "查看原文旁保存的改动", "从弹窗到原文选区"]);
    if (id === "maintenance") links.push([source(id)+"#file=docs%2Fverified-workflow.json", "查看场景验证", "异常转单、复验退回及重启恢复"]);
    if (id === "bikereplay") links.push([source(id)+"#file=docs%2Fverified-replay.json", "查看回放验收", "同一组需求、双场景和车辆守恒"]);
    if (id === "bikereplay") links.push([source(id)+"#file=docs%2Fverified-handoff.json", "查看调度交接验收", "装卸、导出、限制与地图定位"], [source(id)+"#file=docs%2Fverified-plan.json", "查看指令识别验收", "条件提取和原文核对"]);
    if (id === "organizer") links.push([source(id)+"#file=docs%2Fverified-organizer.json", "查看 Windows 验收记录", "真实路径、冲突、撤销与恢复"]);
    if (id === "refund") links.push([source(id)+"#file=docs%2Fverified-refund.json", "查看退款验收记录", "并发限额、去重与资金核对"]);
    if (id === "ridge") links.push([source(id)+"#file=docs%2Fverified-race.json", "查看联机验证记录", "真实双连接与重连"]);
    if (id === "meal") links.push([source(id)+"#file=docs%2Fverified-emulator.json", "查看 Android 验收记录", "断网使用与 APK 校验值"]);
    if (id === "fresh") links.push([source(id)+"#file=docs%2Fverified-emulator.json", "查看 Android 验收记录", "离线使用与 APK 校验值"]);
    if (id === "fresh") links.push([source(id)+"#file=docs%2Fverified-reminder.json", "查看通知验收记录", "实际发送、静默与去重"]);
    return `<section class="pd-resources" aria-labelledby="pd-resource-title">
      <h2 id="pd-resource-title">文章与项目文件</h2>
      <ul>${links.map(([url, label, hint, download]) => `<li><a href="${url}"${typeof download === "string" ? ` download="${download}"` : download ? " download" : ""}>
        <span><small>${hint}</small><b>${label}</b></span><span class="pd-arrow" aria-hidden="true">${download ? "↓" : "→"}</span>
      </a></li>`).join("")}</ul>
      <p class="pd-requirements">${runtime[id]}</p>
    </section>`;
  }

  function serviceLinks(p) {
    const links = p.extras.filter(([label]) => label !== "同实例学生端");
    if (!localPreview || !links.length) return "";
    return `<div class="pd-service"><span>本机完整产品</span>${links.map(([label, url]) => `<a href="${url}">${label}<i aria-hidden="true">↗</i></a>`).join("")}</div>`;
  }

  function productAction(id, p) {
    if (id === "bikereplay") return `<a class="pd-product" href="${p.aiURL}">试算并生成交接单<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}">查看回放地图<span aria-hidden="true">↗</span></a>`;
    if (id === "campus") return `<a class="pd-product" href="${p.mainURL}">打开免登录体验<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/campus-run.zip" download>下载完整双端<span aria-hidden="true">↓</span></a>`;
    if (id === "ledger") return `<a class="pd-product" href="${p.mainURL}">在线核对账单<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/${p.run}" download>下载本机版<span aria-hidden="true">↓</span></a>`;
    if (id === "clippings") return `<a class="pd-product" href="${p.mainURL}">打开网页试用<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/clippings-run.zip?v=1.1" download>下载扩展 ZIP<span aria-hidden="true">↓</span></a>`;
    if (id === "maintenance") return `<a class="pd-product" href="${p.mainURL}">打开设备维护台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/maintenance-run.zip" download>下载本机运行包<span aria-hidden="true">↓</span></a>`;
    if (id === "organizer") return `<a class="pd-product" href="downloads/organizer-run.zip" download>下载 Windows 版<span aria-hidden="true">↓</span></a><a class="pd-cta" href="${p.mainURL}">网页示例<span aria-hidden="true">↗</span></a>`;
    if (id === "refund") return `<a class="pd-product" href="${p.mainURL}">体验退款演练<span aria-hidden="true">↗</span></a>`;
    if (id === "ridge") return `<a class="pd-product" href="${p.mainURL}">网页单人练习<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/ridge-run.zip" download>下载双人联机版<span aria-hidden="true">↓</span></a>`;
    if (id === "meal") return `<a class="pd-product" href="${p.mainURL}">立即估算<span aria-hidden="true">↗</span></a><a class="pd-cta" href="downloads/meal.apk" download>下载 Android APK<span aria-hidden="true">↓</span></a>`;
    if (id === "fresh") return `<a class="pd-product" href="downloads/fresh.apk" download>下载 Android APK<span aria-hidden="true">↓</span></a><a class="pd-cta" href="${p.mainURL}">网页体验<span aria-hidden="true">↗</span></a>`;
    if (id === "inspection") return `<a class="pd-product" href="downloads/inspection.apk" download>下载 Android APK<span aria-hidden="true">↓</span></a><a class="pd-cta" href="${p.mainURL}">浏览器演练<span aria-hidden="true">↗</span></a>`;
    if (id === "releaseops") return `<a class="pd-product" href="${p.mainURL}">打开演练台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;scenario=regression">直达发布后异常<span aria-hidden="true">↗</span></a>`;
    if (p.arcade) return `<a class="pd-product" href="${p.mainURL}">开始试玩<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;${p.arcade.parameter}=2">${p.arcade.advanced}<span aria-hidden="true">↗</span></a>`;
    if (id === "coldchain") return `<a class="pd-product" href="${p.mainURL}">打开运输追溯<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;trip=cc-1026">查看断报车次<span aria-hidden="true">↗</span></a>`;
    if (id === "logprivacy") return `<a class="pd-product" href="${p.mainURL}">打开抽检台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;view=baseline">查看基线发现<span aria-hidden="true">↗</span></a>`;
    if (id === "roster") return `<a class="pd-product" href="${p.mainURL}">打开排班台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;case=absence">查看请假缺口<span aria-hidden="true">↗</span></a>`;
    if (id === "lineage") return `<a class="pd-product" href="${p.mainURL}">打开影响分析<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;case=unused">查看未引用字段<span aria-hidden="true">↗</span></a>`;
    if (id === "a11y") return `<a class="pd-product" href="${p.mainURL}">打开走查台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;view=fixed">体验修复版<span aria-hidden="true">↗</span></a>`;
    if (id === "canary") return `<a class="pd-product" href="${p.mainURL}">查看回滚证据<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;case=sparse">查看样本不足<span aria-hidden="true">↗</span></a>`;
    if (id === "routing") return `<a class="pd-product" href="${p.mainURL}">打开分派队列<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;view=evaluation">查看评测对照<span aria-hidden="true">↗</span></a>`;
    if (id === "beacon") return `<a class="pd-product" href="${p.mainURL}">开始试玩<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;level=2">查看进阶关<span aria-hidden="true">↗</span></a>`;
    if (id === "tideline") return `<a class="pd-product" href="${p.mainURL}">开始试玩<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;stage=2">直达追潮关<span aria-hidden="true">↗</span></a>`;
    if (id === "apiregression") return `<a class="pd-product" href="${p.mainURL}">打开验收台<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.mainURL}&amp;candidate=candidate-b">运行修订版<span aria-hidden="true">↗</span></a>`;
    if (id === "manual") return `<a class="pd-product" href="${p.mainURL}">打开支持工作台<span aria-hidden="true">↗</span></a>`;
    if (id === "review") return `<a class="pd-product" href="${p.mainURL}">打开演示工作台<span aria-hidden="true">↗</span></a>`;
    if (id === "access") return `<a class="pd-product" href="${p.mainURL}">试用临时权限<span aria-hidden="true">↗</span></a>`;
    if (id === "funnel") return `<a class="pd-product" href="${p.mainURL}">打开分析工作台<span aria-hidden="true">↗</span></a>`;
    if (id === "inventory") return `<a class="pd-product" href="${p.mainURL}">打开盘点工作台<span aria-hidden="true">↗</span></a>`;
    if (id === "searchlab") return `<a class="pd-product" href="${p.mainURL}">试搜商品<span aria-hidden="true">↗</span></a><a class="pd-cta" href="${p.evaluationURL}">打开评测台<span aria-hidden="true">↗</span></a>`;
    if (!localPreview) return "";
    return `<a class="pd-product" href="${p.mainURL}">打开工作台<span aria-hidden="true">↗</span></a>`;
  }

  window.renderProjectDetail = function (id, p, view) {
    const record = cases[id];
    host.innerHTML = `<article class="pd-case pd-${id}">
      <nav class="pd-crumb" aria-label="面包屑"><a href="#home">首页</a><span aria-hidden="true">/</span><a href="#projects">作品</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span></nav>
      <div class="pd-lead">
        <header class="pd-intro">
          <p class="pd-topic"><span>${record.category}</span><span>${p.version}</span></p>
          <h1>${p.name}</h1>
          <p class="pd-summary">${record.summary}</p>
          <dl class="pd-facts"><div><dt>使用者</dt><dd>${record.audience}</dd></div><div><dt>技术栈</dt><dd>${p.stack}</dd></div>
            <div><dt>GitHub</dt><dd><a class="repo-link" href="${window.blogGitHub.repositories[id]}">${window.blogGitHub.repositories[id].split("/").slice(-2).join(" / ")}</a></dd></div>
            ${id==="funnel"?'<div><dt>接入项目</dt><dd><a href="#project/campus">校园场务</a></dd></div>':""}
            ${id==="campus"?'<div><dt>报名分析</dt><dd><a href="#project/funnel">产品转化分析台</a></dd></div>':""}
          </dl>
          <div class="pd-actions">${productAction(id, p)}${p.arcade||["access","funnel","inventory","searchlab","apiregression","coldchain","logprivacy","roster","lineage","a11y","canary","routing","beacon","tideline","releaseops","inspection","fresh","meal","ridge","refund","organizer","clippings","maintenance","bikereplay","campus","ledger"].includes(id)?"":`<a class="pd-cta" href="${sampleLink(id)}">体验交互样例<span aria-hidden="true">↓</span></a>`}<a class="pd-read" href="${source(id)}">在线读源码<span aria-hidden="true">↗</span></a></div>
        </header>
        ${galleryMarkup(id, record)}
      </div>
      <section class="pd-process" aria-labelledby="pd-process-title"><h2 id="pd-process-title">使用流程</h2>
        <ol>${record.process.map(([title, text], i) => `<li><div class="pd-step-title"><span aria-hidden="true">0${i + 1}</span><h3>${title}</h3></div><p>${text}</p></li>`).join("")}</ol>
      </section>
      <div class="pd-explore">
        <section class="pd-sample" id="sample" aria-labelledby="pd-sample-heading"><h2 id="pd-sample-heading">交互样例</h2><div id="sample-slot"></div>${serviceLinks(p)}</section>
        <aside class="pd-evidence" aria-labelledby="pd-evidence-title">
          <p class="pd-label">${p.arcade||["beacon","tideline"].includes(id)?"游戏验证":["funnel","inventory","searchlab","apiregression","coldchain","logprivacy","roster","lineage","a11y","canary","routing","ledger"].includes(id)?"合成样例":"本机验证记录"}</p><h2 id="pd-evidence-title">${record.testTitle}</h2>
          <div class="pd-measure"><strong>${record.result}</strong><span>${record.unit}</span></div>
          <p class="pd-measure-label">${record.resultLabel}</p><p class="pd-evidence-text">${record.resultText}</p>
        </aside>
      </div>
      <div class="pd-bottom">
        <section class="pd-practice" aria-labelledby="pd-practice-title"><h2 id="pd-practice-title">技术实践</h2>
          <dl>${p.roles.map(role => `<div><dt><a href="${routeTo(role)}">${roleNames[role]}<i aria-hidden="true">↗</i></a></dt><dd>${p.proof[role]}</dd></div>`).join("")}</dl>
        </section>
        ${resources(id, p)}
      </div>
    </article>`;
    setupGallery(host.querySelector(".pd-gallery"), id, record);
    window.mountProjectSample(document.getElementById("sample-slot"), id);
    if (view === "sample") document.getElementById("sample").scrollIntoView();
  };
})();
