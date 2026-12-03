# 文档部署进度 (Progress)

2026-12-03 [语音 (Speech)](speech) 运行时支持表 (3-Macaw Speech 路线图 P15.5.2, Q202 (a), D277): speech.resident.pause, resume 与 paused 在 Node.js 主线程, Node.js Worker 与 Bun 中由 "待补" 改为 "不适用 (仅限 Rhino 引擎)", 等价写法为用 engines.execScript 启动一个调用它们并保持运行的 Rhino 脚本, 用 events.broadcast 通信. 数据来自 AutoJs6 运行时覆盖矩阵的新规则 speech-resident-pause-rhino-only, 表格由 generator/runtime-support.js 生成; d.ts 与 Ace 已声明这三个成员, speech 移出名称门禁暂缓.

2026-12-03 停止维护说明 (finale 路线图 P6.12): [综述 (Overview)](overview) 页首增加 "注" 块, 写明 AutoJs6 已于 2026-12-02 宣布永久停止维护 ([#603](https://github.com/SuperMonster003/AutoJs6/issues/603)), 6.8.1 是最后一个版本, 本文档以 6.8.1 为准, 源码, 文档与历史讨论保留在 GitHub, 旧版本应用里的在线文档链接将在原域名到期后失效, 以及本文档的地址. 侧栏第一项为 "End of Maintenance - 已停止维护", 链接到 #603 (侧栏只用于在线文档). 封面在简介下增加 "AutoJs6 已停止维护, 6.8.1 是最后一个版本" 一行. [文档更新日志](changelog) (10 种语言) 登记此项.

2026-12-03 [语音 (Speech)](speech#与其他应用同时录音) 增补 (3-Macaw Speech 路线图 P15.4.5, D270 - D281, AutoJs6 6.8.1 与 3-Macaw Speech 1.7.0 起): 新增 "与其他应用同时录音" 一节, 写明系统规则 (Android 10 及以上正在使用的应用听得到, 后台一方收到静音; Android 9 及以下先录音的一方占着麦克风), 本插件的表现, 新的错误码 `MICROPHONE_BUSY` (打不开麦克风时会话失败, 被静音时作为 `warning` 且会话继续), 较旧宿主仍报 `PERMISSION_DENIED` / `ENGINE_FAILED` 但说明文字写明其他应用在录音, 唤醒会话的 [pause](speechWakeSessionType#m-pause) / [resume](speechWakeSessionType#m-resume) 与 `paused` / `resumed` 事件的 `reason` (`script` / `app`), `speech.resident.pause()` / `resume()` / `paused`, `autoYield` 选项与插件设置页 "别的应用录音时让出麦克风" 开关 (默认开, 对方停止约 2 秒后恢复, Android 9 及以下只在开始或恢复时让出), 以及怎么关掉自动让出; [会话仲裁](speech#会话仲裁) 表补上脚本暂停与为其他应用让出两行, `get()` 多 `paused` 与 `autoYield` 字段, [SpeechWakeSession](speechWakeSessionType) 补充 pause / resume 与 `paused` / `resumed` 事件的新原因, [SpeechSession](speechSessionType) 的 `warning` 常见代码补上 `MICROPHONE_BUSY`, [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的语音识别与模型管理) 的 Node.js / Bun 一节补上 `autoYield` 与 `resident.get()` 的新字段. 依据为宿主提交 93333cd86 (只本地, 随 6.8.1) 与插件提交 c60472e (1.7.0, 未发布) 的源码与测试, 以及真机核对: 小米平板 (HyperOS, Android 15, 搜狗输入法) 与 XQ-AT72 (Android 12, Gboard) 上 MicrophoneYieldDeviceTest 与 ResidentWakeDeviceTest 的占用报错 (开始时与进行中两种时机都报 `MICROPHONE_BUSY`, 旧版本调用仍是 `PERMISSION_DENIED`), 脚本暂停 (本插件的录音会话从 `dumpsys audio` 消失, 对方录到非静音, 恢复后唤醒词命中) 与自动让出 (测试录音应用与输入法的语音输入各 5 / 5 录到声音, 对方停止后约 2 秒恢复, 唤醒词命中) 全部通过.

2026-12-03 停止维护后的文字修订 (finale 路线图 P6.11): AutoJs6 项目已于 2026-12-02 宣布停止维护, 文档中此后不再成立的文字随之修改. 13 个章节的 "文档状态" 提示中, [术语 (Glossaries)](glossaries) 的内容已完整, 去掉提示; 其余 12 个 (app, automator, dataTypes, dialogs, events, files, floaty, intentType, manual, okhttp3HttpUrlType, okhttp3RequestType, webSocketType) 仍缺返回值, 成员说明或正文, 提示改为 "此章节未完成, 项目已停止维护". 删除不再实现的 3-Slate Studio 1.1.0 计划内容 (FFmpeg 大库, FFmpeg 命令透传, 以 libass 渲染 ASS, MP3 输出与 `LIBRARY_MISSING` 错误码), [视频 (Video)](video#从-ffmpeg-插件迁移) 保留第三方 FFmpeg 插件的迁移对照. [疑难解答 (Q & A)](qa#源码与历史讨论) 的 "反馈" 一节改为 "源码与历史讨论" (只列 GitHub 上的源码与历史议题), [关于文档 (About)](documentation) 与 [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime#已知差异) ("差异反馈" 改为 "已知差异") 不再邀请提交反馈. 侧栏与离线目录去掉未编写的 "使用手册", [使用手册](manual) 页保留并说明没有编写. [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件列表中找不到某个官方插件) 中 "插件列表中找不到某个官方插件" 一段不再承诺 AutoJs6 新版本, 改为 6.8.1 是最后一个版本, 要求更高版本的插件无法安装. automator, files 与 qa 中 "后续版本", "暂不支持", "暂未提供" 一类说法改为如实的说法. 文档仓库 README (10 种语言) 的说明同步改写.

2026-12-03 [语音 (Speech)](speech#字词时间戳) 增补 (3-Macaw Speech 路线图 P15.3.5, D256 - D265, AutoJs6 6.8.1 与 3-Macaw Speech 1.7.0 起): 新增 "字词时间戳" 一节, 写明 recognize / recognizeAsync / listen 的 `timestamps` 选项 (speech.wake 写在 `thenListen` 中), `words` 元素 `{ text, startMillis, endMillis }` 的时间轴与切分方式 (汉字与假名每字一个, 空格分词的语言每词一个, 泰文等按模型的切分边界, 标点附在前一个元素后, 左括号与左引号附在后一个元素前), 元素保留前导空格因而依次相连等于所在段的文字, 开始时间取自模型而结束时间为推算值 (约 0.3 秒偏差), 不提供时间的模型, 对不上的语音段与较旧插件的 `FEATURE_UNAVAILABLE` 警告, AutoJs6 6.8.0 以 `INVALID_OPTIONS` 拒绝该选项, `partial` 不带 `words`, 结果过大时先省略 `words`; 两个选项表, `speechTimestamps` 功能, `FEATURE_UNAVAILABLE` 错误码, [SpeechRecognitionResult](speechRecognitionResultType#p-segments) 与 [SpeechSession](speechSessionType#事件-events) 补充 `words` 字段, 并增加 "生成字幕文件" (SRT) 示例. 依据为宿主提交 fdb156299 (只本地, 随 6.8.1) 与插件提交 6cf994e (1.7.0, 未发布) 的源码与测试, 以及真机核对: XQ-AT72 (Android 12) 与 G8441 (Android 9) 上 WordTimestampsDeviceTest 各 4 项全过 (流式 Zipformer 中英与 SenseVoice, 文件识别与外部 PCM 会话, 时间不倒退, 在段内, 元素文字依次相连等于段文字), 识别字错率与基线一致.

2026-12-03 [语音 (Speech)](speech#m-speak) 增补 (3-Macaw Speech 路线图 P15.2.2, D246, AutoJs6 6.8.0 起): speech.speak 一节写明 `usage` (别名 `audioUsage`) 选择播放的音频用途, 列出可用的 7 个取值与默认值 `media`, 说明其余选项原样交给 [tts](tts#ttsoptions) 并由其校验, 兑现值的 `usage` 为实际使用的用途, 并增加按闹钟音量播报的示例 (媒体音量为 0 时也能听到). 依据为宿主源码 (SpeechScriptArguments.speak 只取走 model / speaker / speed, TtsOptions 的 usage 自宿主提交 20c91be10 起, 含在 6.8.0) 与真机核对: XQ-DQ72 (Android 13, AutoJs6 6.8.1, 3-Macaw Speech 1.6.3) 上 `usage: 'alarm'` 的播放走闹钟音频流, 媒体音量为 0 时仍按闹钟音量输出, 7 个取值与别名 `audioUsage` 都对应各自的音频用途 (插件仓库 `.python/device_speak_usage.py`, 11 项全过). 只是补写文档, 宿主与插件的行为没有变化.

2026-11-28 [项目配置 (project.json)](projectConfig#打包内容) 修订 (宿主 inrt-slim 路线图最终报告第 8 节 F5, AutoJs6 6.8.1): "打包内容" 一节的模板体积改为两步精简之后的数值: universal 模板由 38.6 MiB 减至 22.0 MiB, 约小 16.6 MiB, 构成增加 "不再带只供 AutoJs6 使用的其余代码与库, 约 5.6 MiB"; [locales](projectConfig#locales) 的体积表同步改为当前模板的数值 (各语言 0.07 - 0.16 MiB, 只保留简体中文与英文时约小 0.96 MiB, 各语言约为此前的三分之一). 此前写的是第一步 (inrt-slim P5) 之后的数值.

2026-11-27 [伴生包 (Companion Pack)](companionPack#在-jetbrains-ide-中使用) 增补 (jetbrains 路线图 P10.4, Q101 / Q102, AutoJs6 JetBrains 插件 1.1.0): "在 JetBrains IDE 中使用" 一节按插件 1.1.0 更新: 命令行 autojs6-companion 为 1.2.0 或更新版本时, 制作从官方插件索引的列表中勾选插件 (筛选, 说明, 包名, ABI 与所需的 AutoJs6 版本, 列表外的插件另行输入), 部署按设备显示进度 (已结束的台数与每台设备正在进行的步骤), 取消改为与 "取消部署" 相同的安全取消 (部署在当前步骤完成后停止, 未开始的部分列为已取消, 再次部署可补齐; 制作在写出伴生包之前停止, 不留下文件; 不提供强行结束); 命令行为 1.1.0 时保持插件 1.0.0 的做法; "准备" 补充 1.2.0 与升级命令.

2026-11-27 [闹钟 (Alarms)](alarms), [视频 (Video)](video), [音频 (Audio)](audio), [文件 (Files)](files#m-batchrename) 与 [AI](ai#aiagent) 增补 (宿主 inrt-slim 路线图 P6.26, D55 / D65, Q216 - Q222, AutoJs6 6.8.1): 各页加一段 "打包应用": AutoJs6 6.8.1 起打包应用不再带这些模块中需要插件的实现 (3-Chime Alarm, 3-Slate Studio 的加工, Batch Rename, Rhino 的 `ai.agent` 与 3-Stove Agent 的对接), 与设备上是否安装了对应插件无关. 不需要插件的部分照常可用: `alarms.system`, `video.record` 与 `audio.record` 与 AutoJs6 中相同; `isAvailable` 返回 `false`, `alarms.currentEvent` 返回 `null`, `video.cancelAll` / `audio.cancelAll` 返回 `0`; `files.batchRename` 的历史成员在与 AutoJs6 相同的参数检查之后按撤销日志为空时的结果应答 (`history` 返回 `[]`, `deleteHistory` 返回 `false`, `clearHistory` 返回 `0`, `undo` 抛出 `UNDO_UNAVAILABLE`); Rhino 的 `ai.agent.status()` 返回 `state` 为 `detached`, `errorCode` 为 `PACKAGED_APP_UNAVAILABLE` 的状态, Node.js 与 Bun 的 `ai.agent` 仍委托给已安装的 AutoJs6. 其余调用抛出 (Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的错误, 消息说明该功能只在 AutoJs6 中可用. alarms, video 与 files.batchRename 的错误代码表加入该代码, `ai.agent.status()` 的原因说明加一段; [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 的替代做法加入 "需要插件的部分功能" 一条.

2026-11-27 [调试脚本 (Debug Scripts)](debugScripts#jetbrains-ide-lsp4ij) 增补 (3-Probe 路线图 P9.4, AutoJs6 JetBrains 插件 1.1.0): "JetBrains IDE (LSP4IJ)" 一节改为推荐 AutoJs6 JetBrains 插件 1.1.0 起提供的专用调试 (需要 LSP4IJ 0.30.0 或更高版本, 经 ADB, 局域网或开发连接隧道, 带 JavaScript 调试器的 IDE 使用自带的断点并自动附加 Node.js 脚本), 链接到该插件 README 的 "调试脚本" 一节; LSP4IJ 的通用 DAP 运行配置保留, 作为没有安装该插件时的办法.

2026-11-27 [相机 (Camera)](camera), [相册 (Gallery)](gallery), [终端 (Terminal)](terminal), [目标检测 (YOLO)](yolo), [安装器 (Installer)](installer) 与 [插件 (Plugins)](plugins#插件工具) 增补 (宿主 inrt-slim 路线图 P6.25, D54 / D56 / D64 / D65, AutoJs6 6.8.1): 各页加一段 "打包应用": AutoJs6 6.8.1 起打包应用不再带这些模块与插件工具的实现, 与设备上是否安装了对应插件无关; 模块在打包应用中仍然存在, 状态查询返回 "不可用" (isAvailable 一类返回 `false`, `terminal.state` 返回 `unavailable`, `installer.status` 返回 `{ available: false, reason }`, `installer.authorizer.available` 与 `plugins.tools.list` / `providers` 返回空数组), 其余调用抛出 (Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的错误, 消息说明该功能只在 AutoJs6 中可用. 各页错误代码表与 [TerminalError](terminalErrorType) 加入该代码; [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 的替代做法加入 "插件提供的部分模块" 一条.

2026-11-27 [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime) 增补 (宿主 feedback-680 路线图 P30.3, Q148): 页首补充适用对象: AutoJs4 Runtime 主要给从 Auto.js 4.x 迁移旧脚本的用户对照运行结果用, 只在 AutoJs6 中编写新脚本的一般用户不需要安装 (与插件简介, 插件说明的改写一致).

2026-11-27 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#一次装齐) 增补 (宿主 feedback-680 路线图 P30.2, AutoJs6 6.8.1): 新增 "一次装齐" 一节: 插件安装向导顶部的 "配置" 中, "最小" 包含 Ace Editor, APK Builder Template 与 Offline Docs, "标准" (默认) 在此之上再加 OCR 与图像处理 (ML Kit OCR, Paddle OCR PP-OCRv5 与 PP-OCRv6, Rapid OCR PP-OCRv6, OpenCV, 3-Maple Image), Node.js Runtime, TypeScript Engine, 文件管理器中查看文件用的插件 (APK Inspector, 3-Stack Archive, HTML Previewer, Markdown Previewer, MediaInfo), 3-Setup Installer, MCP Server 与 3-Stone AI, "全部" 为向导列出的全部官方插件; 选好后仍可增减, 常用的选择可以保存为新配置; AutoJs6 6.8.1 起可以用 [伴生包 (Companion Pack)](companionPack) 把插件清单与设置带到另一台设备. 页首的说明随之补充. 更新日志加一条.

2026-11-27 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#autojs6-安装包怎么选) 增补 (宿主 feedback-680 路线图 P31.7, Q179, AutoJs6 6.8.1): "选择 ABI 下载安装" 一段补充: 新版本没有所选 ABI 的安装包而本次按自动选择时, 插件详情, 更新对话框与 "全部更新" 中都会说明, "全部更新" 对话框顶部还会列出这些插件. changelog 中该节的条目同样补充.

2026-11-27 [伴生包 (Companion Pack)](companionPack#取消部署) 增补 (宿主伴生包路线图 P11.6, 命令行 autojs6-companion 1.2.0): 新增 "取消部署" 一节: 部署中按 Ctrl+C (带 `--events` 时也可以向标准输入写入一行 `cancel`) 即取消, 正在进行的步骤做完后停止, 正在进行的下载中止, 尚未开始的设备, 插件, 权限与设置导入列为已取消 (`CANCELLED`), 没有设备失败时退出码为 32, 取消之后不再把密码交给设备, 再次部署同一个伴生包即可补齐其余部分, 再按一次 Ctrl+C 立即退出 (退出码 130). 退出码段落补充 32. "从电脑部署" 与 "在电脑上制作" 的选项表补充 `--events` (以 JSON 行逐行输出进度与结果, 此时不接受 `--password`, 密码只经环境变量 `AUTOJS6_COMPANION_PASSWORD` 提供). "在电脑上制作" 补充 `plugins` 命令 (列出官方插件索引中的插件名称, 最新版本与标题, 以及已退役的名称与替代插件, 不含预发布版本; `--json` 另含包名, 说明, 所需的 AutoJs6 版本与支持的 CPU 架构; 索引在本机缓存 1 小时, `--refresh` 重新读取, 连不上索引且没有缓存时退出码为 20), 以及制作时的取消 (开始写出伴生包之前取消时不写出伴生包, 也不留下临时文件, 退出码为 32; 已下载完成的安装包留在包缓存中). JetBrains 插件 1.0.0 与 VSCode 扩展的章节不变 (两者用不上这些新功能). 更新日志加一条. 命令行 1.2.0 尚未发布, 此条不表示官方发布.

2026-11-26 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#autojs6-安装包怎么选) 增补 (宿主 feedback-680 路线图 P31, D38 - D40, AutoJs6 6.8.1): "AutoJs6 安装包怎么选" 一节补充两段: 在 AutoJs6 进程内加载的插件 (如 OpenCV, ImageQuant 与 3-Block Compose) 需与 AutoJs6 进程的 ABI 一致 (例如在支持 ARM 转译的 x86_64 模拟器上安装了 `arm64-v8a` 的 AutoJs6 时), AutoJs6 6.8.1 起插件中心按进程的 ABI 为这类插件选择安装包, 插件的 ABI 与进程的 ABI 都不一致时在下载或开启前提示; 插件详情菜单中的 "选择 ABI 下载安装" 可以手动指定 ABI (列出各 ABI 的安装包与通用包, 不可用的项置灰并写明原因, 所选 ABI 按插件记住, 之后的更新与 "全部更新" 沿用, 新版本没有所选 ABI 的安装包时本次按自动选择, 可以改回 "自动"). 更新日志加一条.

2026-11-26 [脚本化 Java](scriptingJava#打包应用不包含的库) 增补 (宿主 inrt-slim 路线图 P6.15 / P6.16, D35, AutoJs6 6.8.1): 打包应用不再带插件中心 (插件列表, 插件安装向导与插件设置页等) 与版本更新检查. "打包应用不包含的库" 的表格加入 Markwon (`io.noties.markwon`, 插件中心中插件说明, 发行历史等页面的 Markdown 显示), Prism4j (`io.noties.prism4j`, 其中代码块的语法高亮), Retrofit (`retrofit2`, 版本更新检查) 与 CommonMark (`org.commonmark`, 版本更新对话框的 Markdown 显示); 表后的注把 Prism4j, Retrofit 与 CommonMark 列入不带 Android 资源的库 (可以用 runtime.loadJar 由项目自带). changelog 中该节的条目同样补充.

2026-11-26 [图像 (Image)](image#m-images-capturescreen) 增补 (宿主 issues 路线图 P23, D22 / D23, AutoJs6 6.8.1): captureScreen 补充在后台线程自动申请屏幕捕获被拒绝 (如在授权窗口中点按 "取消") 或超时后, 同一次执行中之后的调用不再弹出授权窗口, 直接抛出说明原因 (被拒绝或超时) 的异常, 显式调用 `requestScreenCapture()` 不受此限制, 申请成功后自动申请恢复, 再次运行脚本时也重新允许自动申请; "屏幕捕获会话共享" 一节补充 "屏幕捕获器前台服务" 通知的正文写明当前的捕获者 (脚本文件名, 网页标题, MCP 客户端名或插件名, 多个时写第一个与总数), 参与者加入或离开时更新通知内容, 不再次提醒. 更新日志加一条.

2026-11-26 [项目配置 (project.json)](projectConfig#键名与读取规则) 修订 (宿主 issues 路线图 P26, D27, AutoJs6 6.8.1): "键名与读取规则" 中 project.json 无法解析时的还原, "列表项仍须加引号" 改为一条新的子条目: 列表项同样可以不加引号, 也可以与加引号的项混写 (例如 `assets: [a.js, "b c.js"]`), 按未加引号的值的规则识别, 含 `/` 的路径仍须加引号; 项之间可以用逗号或分号分隔并带注释, 空项, `null` 项与末尾多余的逗号被忽略; 嵌套的列表或对象, 项后紧跟冒号或等号, 缺少分隔符或没有闭合的列表与正常读取一样不读取. 更新日志中 useFeatures 那一条随之改写.

2026-11-26 [项目配置 (project.json)](projectConfig#signaturescheme) 增补 (宿主 feedback-680 路线图 Q152 B, AutoJs6 6.8.1): signatureScheme 一节补充单独的 "V1" 只适合 targetSdk 低于 30 的应用, 打包应用选择它时因 Android 11 及以上不能安装只有 V1 签名的 APK 而打包失败; 6.8.1 起打包页的失败对话框说明这一原因并提示改选含 V2 的方案 (如 "V1 + V2"), 此前只显示笼统的签名校验失败.

2026-11-26 [Java 运行时 (Java Runtime)](javaRuntime#使用方式), [Kotlin 运行时 (Kotlin Runtime)](kotlinRuntime#使用方式) 与 [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 增补 (宿主 inrt-slim 路线图 P6.27, D58, AutoJs6 6.8.1): 打包应用不再带 JVM 源码引擎 (Java Runtime 与 Kotlin Runtime 插件的接入代码). 两个页面的 "使用方式" 补充打包应用中的行为: 打包应用中的脚本运行 `.java` 或 `.kt` 文件时, 该脚本以错误结束, 控制台显示该功能只在 AutoJs6 中可用 (例如 `Java/Kotlin source code (.java, .kt): only available in AutoJs6, not in packaged applications.`), 不再提示安装插件; "打包应用中没有的 AutoJs6 页面与类" 的替代做法中, 其他语言的脚本引擎加入 Java 与 Kotlin. changelog 中该节的条目与三个运行时页面的条目同样补充, 后者加入两个页面.

2026-11-26 [通用应用 (App)](app#启动失败或界面未打开-launch-failures) 与 [项目配置 (project.json)](projectConfig#缺少权限时的表现) 修订 (宿主 feedback-680 路线图 P25.5, AutoJs6 6.8.1): "启动失败或界面未打开" 的后台启动限制补充控制台警告写明缺少的权限 ("显示在其他应用的上层", MIUI / HyperOS 的 "后台弹出界面") 与授予位置, 打包应用没有声明 SYSTEM_ALERT_WINDOW 时提示在打包页勾选后重新打包, "后台弹出界面" 与 Android 版本无关; "缺少权限时的表现" 补充脚本从后台启动其他应用需要 SYSTEM_ALERT_WINDOW.

2026-11-26 [全局对象 (Global)](global#m-currentpackage) 修订 (宿主 feedback-680 路线图 P28, T9, AutoJs6 6.8.1): currentPackage 的 auto 模式补充某个来源出错时 (如 Shizuku 用户服务已意外结束) 跳过该来源继续尝试下一个, 全部失败时返回空字符串, 不抛出异常; 显式指定的模式出错时仍抛出异常. currentActivity 与 currentComponent 沿用同一说明.

2026-11-26 [Python 运行时 (Python Runtime)](pythonRuntime#使用方式), [Lua 运行时 (Lua Runtime)](luaRuntime#使用方式), [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime#限制) 与 [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 增补 (宿主 inrt-slim 路线图 P6.12 / P6.23, D40 / D53, AutoJs6 6.8.1): 打包应用不再带 Python, Lua, QuickJS 与 AutoJs4 Runtime 插件的接入代码. Python 与 Lua 页面的 "使用方式" 补充打包应用中的行为: 运行 `.py` 文件时立即抛出异常, 运行 `.lua` 文件时该脚本以错误结束, 消息都说明该功能只在 AutoJs6 中可用 (例如 `Lua scripts: only available in AutoJs6, not in packaged applications.`); AutoJs4 页面 "限制" 中的 "不用于打包" 补充 6.8.1 起也不再带接入代码; "打包应用中没有的 AutoJs6 页面与类" 的替代做法加入其他语言的脚本引擎 (含以 `"quickjs";` 指令开头的脚本). changelog 中该节的条目同样补充, 并新增三个运行时页面的条目.

2026-11-26 [项目配置 (project.json)](projectConfig#键名与读取规则) 修订 (宿主 issues 路线图 P15, D18 / D19, AutoJs6 6.8.1): "键名与读取规则" 中 project.json 无法解析时的还原, 两条子条目改为现状: 键与值也可以不加引号, 未加引号的键, 字符串值与段名按正常读取的宽松规则识别 (遇到空白, 逗号, 冒号, 括号, `/`, `\`, `;`, `#` 或 `=` 即结束), `node: {...}` 段同样不读取, 数字与 `true` / `false` 写给字符串类型的键时与正常读取相同, 字符串中的冒号与逗号不会被当作键, 列表项仍须加引号; 键名与段名中的转义先还原再比较, 例如 `"\u006eame"` 识别为 name, `"\u006eode"` 段同样不读取. 更新日志中 useFeatures 那一条随之改写.

2026-11-26 [疑难解答 (Q & A)](qa#前台服务启动超时) 增补 (宿主 issues 路线图 P18, Q49, AutoJs6 issue #592): "无响应与自动重启" 中新增 "前台服务启动超时" 一节. 开启 "前台服务" (AutoJs6 主页侧拉菜单或打包应用设置页) 约 10 秒后因 ForegroundServiceDidNotStartInTimeException 崩溃, 原因是第三方启动管理或冻结工具 (如 Shizuku Next 的 "禁止启动", 绿色守护, 冰箱, 小黑屋) 或厂商省电策略在系统时限内冻结或拦截了进程, 来不及调用 startForeground(); 异常由系统在主线程消息中抛出, 应用无法捕获. 处理办法是在这些工具与省电设置中把 AutoJs6 或打包应用加入例外. 该节注明与缺少前台服务权限 (issue #594) 无关, 链接到 [项目配置 > 始终保留的前台服务权限](projectConfig#始终保留的前台服务权限); 该节开头的总述加入该节的链接. 适用于所有版本, 不标版本号.

2026-11-26 [运行时 (Runtime)](runtime#m-loadjarwithr8), [脚本化 Java](scriptingJava#打包应用不包含的库) 与 [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 增补 (宿主 inrt-slim 路线图 P6.11 / P6.13, D38 / D39, AutoJs6 6.8.1): 打包应用不再带 R8 编译器, TypeScript 编译器与打包功能的接入代码. loadJarWithR8 在打包应用中的异常信息改为 "只在 AutoJs6 中可用" 并附替代做法 (此前打包的应用仍是 "Explicit R8 compiler is disabled ..."), retraceR8Stack 补充在打包应用中不可用; "打包应用不包含的库" 的表格加入 apksig (`com.android.apksig`, 打包时校验生成的 APK 的签名) 与 ApkSigner keystore reader (`com.mcal.apksigner`, 打包时读取签名所用的密钥库), 表后的注写明二者只服务于打包功能; "打包应用中没有的 AutoJs6 页面与类" 的替代做法加入运行时编译 (项目中的 TypeScript 在打包时已编译, 运行时编译与 R8 抛出异常, "运行时 DEX 编译" 照旧) 与打包 (ApkBuilder 类抛出异常). changelog 中这三节的条目同样补充.

2026-11-26 [脚本化 Java](scriptingJava#打包应用不包含的库) 增补 (宿主 inrt-slim 路线图 P6.17, D45, AutoJs6 6.8.1): "打包应用不包含的库" 的表格加入 Material Date Time Picker (wdullaer), Java 包 `com.wdullaer.materialdatetimepicker`, 在 AutoJs6 中用于定时任务设置页的日期与时间选择器; 自 AutoJs6 6.8.1 起它也不再打进打包应用, 打包应用中的脚本用到其中的类时同样在错误消息之后说明该库只在 AutoJs6 中可用. 表后的注 (带 Android 资源的库不能用 runtime.loadJar 带入) 同样适用于它.

2026-11-23 [伴生包 (Companion Pack)](companionPack#在-jetbrains-ide-中使用) 修订 (AutoJs6 JetBrains 插件路线图 P10, 插件 1.0.0): "在 JetBrains IDE 中使用" 一节的限制改按插件 1.0.0 写: 制作时须手动输入插件的名称或包名, 部署的进度行原样显示, 不显示百分比与按设备的进度; 从官方插件索引的列表中挑选插件与按设备显示进度计划在插件以后的版本提供. 此前写的是 "需要命令行 1.2.0", 但插件 1.0.0 在命令行升级后并不会多出这两项. changelog 中该节的条目同样改写. 插件 1.0.0 尚未发布, 此条不表示官方发布.

2026-11-21 [运行时 API (Runtime APIs)](runtimeApis#大参数) 增补 (3-Paper PDF 路线图 Q320 (c), AutoJs6 6.8.1, Node.js Runtime 2.2.0, Bun Runtime 0.23.0): "Node.js / Bun / Worker 的 pdf" 新增 "大参数" 一节, 写明一次调用的参数超过 32 KiB 时运行时自动改经插件私有临时文件以只读文件描述符交给宿主, 脚本无须改写, 参数总上限 16,842,752 字节 (pdf 载荷上限 16 MiB 加选项上限 64 KiB) 与超限时 Node.js / Bun 的错误码, 宿主读出参数后照常检查能力与授权, 临时文件的清理, 以及任一方较旧时照旧内联发送.

2026-11-21 [脚本化 Java](scriptingJava#打包应用不包含的库) 与 [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 增补 (宿主 inrt-slim 路线图 P6.9 / P6.10, D43 / D44 / D49, AutoJs6 6.8.1): scriptingJava 新增 "打包应用不包含的库" 一节, 列出自 AutoJs6 6.8.1 起不再打进打包应用的 ZXing, ZXing Android Embedded, LicensesDialog, JDeferred, ColorPicker 与 AnimatedSvgView 的 Java 包及其在 AutoJs6 中的用途, 打包应用中的脚本用到其中的类而出错时错误消息之后的说明 (只在 AutoJs6 中可用, 有替代办法时一并给出, 文字随打包应用的语言变化), 以及让项目自带 ZXing 核心 jar 并用 runtime.loadJar 加载的做法 (打包时项目内的 jar 转换为 DEX; 其余的库带有 Android 资源, 不能用同样的办法带入); qa 的 "打包应用中没有的 AutoJs6 页面与类" 一节加入指向它的一段. 依据为宿主 PluginJavaPackageCatalog (HOST_ONLY) / PluginJavaPackageMessages / PackagedAppUnavailable 与 app 模块的依赖配置. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-21 [相机 (Camera)](camera), [Java 运行时 (Java Runtime)](javaRuntime#使用方式) 与 [Kotlin 运行时 (Kotlin Runtime)](kotlinRuntime#使用方式) 修订 (宿主 plugin-center 路线图 P22 收口, AutoJs6 6.8.1): camera 开头的实时扫码示例改用 barcode.recognizeText (此前对 barcode.detect 的返回值取 `length`, 而 detect 默认只返回首个结果或 `null`); 两个运行时页的 "启用" 一条改为实际行为: 不需要开启实验开关或手动选择, 只装有一个可用的编译组件时 AutoJs6 自动选用, 装有多个时运行以 `JVM_SOURCE_PROVIDER_NOT_SELECTED` 结束, 自行构建且关闭了构建属性 `autojs.jvmSource.experimental` 时以 `JVM_SOURCE_EXPERIMENT_DISABLED` 结束

2026-11-20 [表格 (Xlsx)](xlsx#p-maxscale) 增补 (3-Tally Sheet 路线图批次 13, Q228 (a) 与 Q224 (b), 插件 1.1.0, AutoJs6 6.8.1): 新增 [maxScale](xlsx#p-maxscale) 一节, 表格转图片超出单张图片的上限而失败于 LIMIT_EXCEEDED 时, XlsxError 的 maxScale 给出能放下的最大 scale (0.25 也放不下时没有这个属性), "表格转图片" 的上限一条指向它; [fill](xlsx#m-fill) 增加 format 选项 (xlsx, xlsm, xls 或 ods), 输出格式依次取 format, 输出路径的扩展名, 省略输出时取模板的格式, "模板填充" 一节与 output 参数的说明随之修改. 依据为宿主 XlsxErrorMapper / XlsxJsErrors / RuntimeXlsxBridge / XlsxV2Requests 的改动与插件契约. 3-Tally Sheet 1.1.0 与 AutoJs6 6.8.1 均未发布, 此条不表示官方发布.

2026-11-20 [表格 (Xlsx)](xlsx#插件版本), [工作表 (Sheet)](xlsxSheetType#m-renderimage), [写出器 (Writer)](xlsxWriterType#m-addchart), [工作簿 (Workbook)](xlsxWorkbookType#m-save) 与 [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-xlsx) 增补 (3-Tally Sheet 路线图 P13.1, 插件 1.1.0, AutoJs6 6.8.1): xlsx 新增 "插件版本" 一节与 [ods](xlsx#ods), [模板填充](xlsx#模板填充), [表格转图片](xlsx#表格转图片), [图表](xlsx#图表) 四节, 方法 fill, renderImage 及其 Async 形态, 类型 ChartSpec, ChartInfo, RenderResult 与 PagedRenderResult, 错误码与限制表的新行, 各格式枚举加入 ods; "公式" 一节写明 `_xlfn.` 前缀在 xlsx 与 xls 中的规则 (Q210 (a), Q211 (a), Q214 (a)), "csv 与编码" 一节补充新版 Excel 打开不带 BOM 的 GB18030 csv 时的注意事项 (Q145 (b)), renderImage 省略 range 时从 A1 画到最后一个有内容的单元格 (Q194 (a)); Sheet 增加 renderImage, addChart, charts, removeChart, updateChart 及其 Async 形态 (共 10 个), insertRows 与 insertColumns 写明 xls 数据有效性随之移动以及跨表引用的列偏移 (Q212 (a), Q213 (b)); Writer 增加 addChart 与 addChartAsync (只保存范围引用, 不保存缓存的值); Workbook 的 save 可以保存为 ods; runtimeApis 的 xlsx 一节成员改为 46 个, Sheet 改为 33 个方法, 补充省略输出的 renderImage 在 Node.js 与 Bun 中返回运行时的图像句柄 (D355). 依据为宿主 Xlsx / XlsxHandles / XlsxV2Operations 与插件源码及交接说明. 3-Tally Sheet 1.1.0, AutoJs6 6.8.1, Node.js Runtime 2.2.0 与 Bun Runtime 0.23.0 均未发布, 此条不表示官方发布.

2026-11-20 [伴生包 (Companion Pack)](companionPack#在-jetbrains-ide-中使用), [综述 (Overview)](overview) 与 [项目配置 (project.json)](projectConfig#文件位置与作用) 增补 (AutoJs6 JetBrains 插件路线图 P8.4, 插件 1.0.0): companionPack 新增 "在 JetBrains IDE 中使用" 一节, 说明 AutoJs6 JetBrains 插件的三条伴生包命令 ("伴生包: 检查", "伴生包: 部署到设备", "伴生包: 制作", 分别对应命令行的 inspect, deploy 与 build), 适用的 IDE (基于 IntelliJ 平台 2024.2 或更新版本), 菜单 "工具" > "AutoJs6" > "伴生包" 与 `.aj6pack` 右键菜单入口, 需要另装 Node.js 22 与命令行 `autojs6-companion` 1.1.0 (可在 IDE 设置中指定路径), 部署目标需要 AutoJs6 6.8.1, 输出写入 AutoJs6 Log 的 "伴生包" 标签, 密码只用于本次部署, 命令行为 1.1.0 时须手动输入插件名称且部署进度按行原样显示 (从列表挑选插件与按设备的进度需要命令行 1.2.0), 同一时间只运行一个任务, "取消" 只停止等待; "制作伴生包" 与 "从电脑部署" 加指向它的链接. overview 的 "使用 PC (个人计算机) 开发" 加入 AutoJs6 JetBrains Plugin; projectConfig 的运行要求 (6.8.1 之前缺少 packageName 等的项目被判定为无效) 同时提及 JetBrains 插件. 依据为 AutoJs6-JetBrains-Plugin 的 companion 包与 README. 插件 1.0.0 尚未发布, 此条不表示官方发布.

2026-11-20 [通用应用 (App)](app#app-intent-options) 与 [Shell](shell#m-fromintent) 修订 (宿主 inrt-slim 路线图 P5.3 后续): app.intent, app.intentToShell 与 shell.fromIntent 中打开 AutoJs6 设置页的示例把已不存在的 `org.autojs.autojs.ui.settings.SettingsActivity_` 改为实际的 `org.autojs.autojs.ui.settings.PreferencesActivity` (宿主 app 风味清单中声明为 exported, 无权限要求); app.intent 的 root 示例补充该页面不用 root 也能打开 (在 AutoJs6 中可直接用 `app.startActivity('settings')`), 打包应用自身没有这个页面; shell.fromIntent 的示例改为以 Root 执行并写明 AutoJs6 的包名, 说明不带 Root 时脚本执行的 `am start` 在 Android 11 及以上会被系统拒绝 (`am` 以 com.android.shell 的名义启动 Activity, 系统核对调用方 uid 时拒绝), 不需要 Root 时改用 app.startActivity; app.intentToShell 的示例同样提示这一点. 依据为宿主 PreferencesActivity 与清单声明, 以及 Android 11 起 ActivityTaskManagerService.startActivityAsUser 的 assertPackageMatchesCallingUid.

2026-11-20 [PDF 文档 (PDF)](pdf#水印与页码) 与 [PDF 文档对象 (PdfDocument)](pdfDocumentType#m-render) 修订 (3-Paper PDF 路线图 Q291 (a), Q310 (a), AutoJs6 6.8.1): "水印与页码" 一节写明各数值键的范围 (`fontSize` 大于 0 且至多 1000, `width` / `height` 大于 0 且至多 14400 磅, `scale` 大于 0 且至多 100, `offsetX` / `offsetY` 与 `[x, y]` 坐标 -14400 至 14400, `margin` / `gapX` / `gapY` 0 至 14400, `rotation` -36000 至 36000), 并说明超出时失败于 `INVALID_ARGUMENT` 且消息指出选项路径; pdf.render 的 `scale` 写明乘以 72 后须在 1 至 2400 dpi 内, pdf.fromText 与 pdf.fromHtml 写明 `[宽, 高]` 每边 1 至 14400 磅, `margin` 0 至 10000, fromText 的 `fontSize` 与 `lineSpacing` 须大于 0; PdfDocument 的 render, watermark 与 stamp 指向这些范围. 依据为宿主 PdfEditArguments / PdfScriptArguments (此前只限制到 1e6, 现在与 3-Paper PDF 引擎的上限一致). 3-Paper PDF 1.1.0 与 AutoJs6 6.8.1 均未发布.

2026-11-20 [项目配置 (project.json)](projectConfig#打包内容), [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类), [运行时 (Runtime)](runtime#m-loaddex) 与 [控制台 (Console)](console#m-launch) 增补 (宿主 inrt-slim 路线图 P5.3, AutoJs6 6.8.1): projectConfig 的 "打包内容" 一节补充模板约小 11 MiB 的构成 (DEX 编译器约 6.4 MiB, 只供 AutoJs6 使用的界面代码, 资源与文字约 4.8 MiB, 与所选 ABI 无关), 已有项目重新打包的结果, 用早于 1.3.0 的插件打包时三项不起作用, 运行时缺少 DEX 编译器时按未勾选打包并提示; locales 的体积表改为宿主 P4.5 之后的模板数值 (各语言 0.11 - 0.26 MiB, 只保留简体中文与英文时约小 1.5 MiB), 并说明标签的识别方式 (不区分大小写, `_` 视同 `-`, 中文别名) 只用于打包页显示勾选, 未经 "保留语言" 对话框修改时按原文打包, 未知语言被忽略并在打包成功的对话框中列出, 写成 `zh_TW` 或 `zh-rTW` 时打包失败; "系统服务" 说明对体积几乎没有影响. qa 新增 "打包应用中没有的 AutoJs6 页面与类" 一节 (按类名引用界面类得到 Java 包对象, 用 typeof 判断, 替代做法). runtime 的 loadDex 补充打包应用中照常可用, loadJarWithR8 补充打包应用中不可用; console.launch 补充打包应用中没有效果. 依据为宿主 HostUi / BuildActivity / ApkContentOptions / R8CompilerExplicitRuntimeRoute 与 docs/inrt-slim/evidence 中 P2.3 与 P4.3 - P4.5 的体积报告 (universal 模板 40,481,800 -> 28,973,616 字节). AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-20 [PDF 文档 (PDF)](pdf#提示代码) 与 [PDF 文档对象 (PdfDocument)](pdfDocumentType#m-save) 增补 (3-Paper PDF 路线图 Q264 (b), Q300 - Q302, AutoJs6 6.8.1): pdf 新增 "提示代码" 一节, 列出 18 个代码及给出它们的方法与含义, 附按代码显示自己文字的示例; [PdfResult](pdf#pdfresult) 与 [PdfPaths](pdf#pdfpaths) 增加 `warningCodes` (与 `warnings` 等长, 没有代码时为 `null`), pdf 与 PdfDocument 写出文件的方法的返回值摘要同步列出它, "插件版本" 一节说明插件为 1.0.x 时各项为 `null`. `warnings` 仍是插件给出的英文原文, 遇到不认识的代码时改用原文; Node.js 与 Bun 的 pdf 结果相同. 依据为宿主 PdfWarningCodes / PdfScriptValues 与 3-Paper PDF 协议文档的 "Warning codes" 一节. 3-Paper PDF 1.1.0, AutoJs6 6.8.1, Node.js Runtime 2.2.0 与 Bun Runtime 0.23.0 均未发布, 此条不表示官方发布.

2026-11-20 [PDF 文档 (PDF)](pdf#m-outline) 与 [PDF 文档对象 (PdfDocument)](pdfDocumentType#m-outline) 修订 (3-Paper PDF 路线图 Q270 (b), Q280, AutoJs6 6.8.1): outline 返回的目录数组另带不可枚举, 只读的 `truncated`, 目录超出一次读取的大小限制 (约 320,000 个字符) 而只返回了前面的部分时为 `true`, 否则为 `false`; 删去 "没有截断标记" 的旧说法, pdf.outline 与 doc.outline 各附判断示例, "文档属性" 一节的示例改为 `truncated` 为 `false` 时才写回, 限制表的 outline 一行同步说明. 它不影响 `length`, `Object.keys`, `for...in` 与 `JSON.stringify`, `concat`, `slice`, `map` 等得到的新数组不带它; Node.js 与 Bun 的 pdf 结果相同. 依据为宿主 PdfScriptValues / PdfCalls / RuntimePdfBridge 与 Node.js Runtime 的 pdf 门面. 3-Paper PDF 1.1.0, AutoJs6 6.8.1, Node.js Runtime 2.2.0 与 Bun Runtime 0.23.0 均未发布, 此条不表示官方发布.

2026-11-19 [通用应用 (App)](app#app-sendbroadcast-name) 与 [数据类型 (Data Types)](dataTypes#broadcastshortform) 增补 (宿主 inrt-slim 路线图 D23, AutoJs6 6.8.1): app.sendBroadcast 的布局分析广播补充需要已启用的无障碍服务与悬浮窗权限, 打包应用中同样可用 (项目需声明无障碍服务), 打开的是打包应用自己的布局分析窗口, 其菜单中没有 "生成代码" (该功能只在 AutoJs6 中提供); BroadcastShortForm 同步说明. 删去 "这些广播在打包的脚本上运行将没有任何效果" 的旧说法.

2026-11-19 [PDF 文档 (PDF)](pdf#插件版本), [PDF 文档对象 (PdfDocument)](pdfDocumentType#m-forms) 与 [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-pdf) 增补 (3-Paper PDF 路线图 P6.14, 插件 1.1.0, AutoJs6 6.8.1): pdf 新增 "插件版本" 一节与 [表单](pdf#表单), [水印与页码](pdf#水印与页码), [可搜索 PDF](pdf#可搜索-pdf), [压缩](pdf#压缩), [文档属性](pdf#文档属性) 五节, 方法 forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable 及其 Async 形态 (共 18 个), 类型 PdfFormField, PdfInfo 的 formFieldCount 与 xfa, PdfResult 各方法另有的属性, 进度阶段 verifying, 错误码与限制表的新行; 写明维护者拍板的取值与限制 (平铺每页 4096 份, 图片印章的编码, 图片水印不旋转, pageNumbers.start, outline 一次读取的上限且不分页, 空 layers 照常写出, 文本层字体约 2 - 3 KiB, Android 14 及以下的预览不显示未扁平化的表单值, fillForm 不设置 NeedAppearances, onProgress 不能作字段名, 写出需要所有者密码); PdfDocument 增加同名 18 个方法 (没有 password 选项, setInfo 与 setOutline 没有选项参数); runtimeApis 的 pdf 一节成员改为 63 个, 补充 fillForm 的 values 不参与选项识别与 makeSearchable 另需 ocr / ocr.control. 依据为宿主 PdfMethods / PdfEditArguments / PdfScriptValues 与插件交接说明. 3-Paper PDF 1.1.0, AutoJs6 6.8.1, Node.js Runtime 2.2.0 与 Bun Runtime 0.23.0 均未发布, 此条不表示官方发布.

2026-11-19 [项目配置 (project.json)](projectConfig#locales) 增补 (宿主 inrt-slim 路线图 D20, AutoJs6 6.8.1): locales 的语言表格加入 "不保留时约减少" 一列 (各语言 0.22 - 0.53 MiB, 英文始终保留; 只保留简体中文与英文时约小 3 MiB), 原来的 "每种语言约 0.2 - 0.5 MiB" 改为指向该列; "保留语言" 一节补充对话框顶部的一句说明 (英文始终保留, 未选的语言从应用资源中删除) 并链接到该列. 体积依据为宿主 a92542844 的 arm64-v8a 模板 (resources.arsc 中各语言条目与 values-<语言> 资源的字节数). AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-19 [项目配置 (project.json)](projectConfig#项目配置页) 增补 (宿主文件管理器与项目配置页改进, 维护者 2026-11-19, AutoJs6 6.8.1): 新增 "项目配置页" 一节, 列出页面各项对应的键 (6.8.1 起新增项目类型, 续体, 启动选项, 启动页标语与默认折叠的 "打包选项": 支持 ABI, 支持库, 需要的权限, 签名方案, 保留语言, 排除目录, 系统服务), 页面不认识的值保留并显示为选中项, 简写在确定后改写为完整名称, 前台服务 2 项权限总是选中, "排除目录" 不自动加入 build, 菜单 "编辑 project.json" (先保存, 返回时文件有改动则重新读取); "保存时的行为" 改为与原文件合并 (未知键保留原值与原位置, 段内同样; 新键加在末尾; 值为空的键从文件中删除), "改用规范键名" 改名的键留在原位置, 常见问题 "保存后 project.json 的内容变了" 同步修改; "文件位置与作用" 补充项目文件夹行的运行与编辑按钮; abis 的简写示例补充 v8a 等, arm64 自 AutoJs6 6.8.1 起识别为 arm64-v8a (此前不在别名表中, 被当作无效名称), excludeDirs, signatureScheme, launchConfig 与 "打包页的权限列表" 补充项目配置页的差别. 依据为 AutoJs6 源码 (宿主 dda7de954: ProjectConfigFields, ProjectConfigOptions, ProjectJsonMerge; af8018327: ABI 别名 arm64; 59d6dad3b: 文件管理器项目行的运行与编辑按钮) 与 Redmi 22120RN86C (Android 13) 上的检查. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-19 [项目配置 (project.json)](projectConfig#打包内容) 与 [运行时 (Runtime)](runtime#m-loadjar) 增补 (宿主 inrt-slim 路线图 P1.5 / P2.6 / P3.3, D17 / D18, AutoJs6 6.8.1): projectConfig 新增 "打包内容" 一节与 [locales](projectConfig#locales), [accessibilityService](projectConfig#accessibilityservice), [notificationListenerService](projectConfig#notificationlistenerservice) 三个键, libs 表格加入 `Runtime DEX Compilation`, 说明打包页的 "保留语言" (英文始终保留, 全部选中时不写字段), "系统服务" (取消勾选的服务不声明, 相关功能抛出错误) 与 "运行时 DEX 编译" (打包应用默认不带 DEX 编译器, 项目内的 jar 与 aar 在打包时已转换为 DEX, 只有运行时才得到的 class jar 需要勾选, 源码调用 `loadJar(` / `loadAar(` / `loadDex(` 时只提示不自动勾选), 各项需要 APK Builder Template 插件 1.3.0 及以上; 常见问题补充两条; runtime.loadJar, runtime.loadAar 与 "动态加载注意事项" 补充打包应用中的加载.

2026-11-18 [通用应用 (App)](app#m-startactivity) 与 [数据类型 (Data Types)](dataTypes#intentshortformforactivity) 增补 (宿主 inrt-slim 路线图 P1.2, D6, AutoJs6 6.8.1): app.startActivity / app.startDualActivity, IntentShortFormForActivity 与 ActivityShortForm 说明打包应用中只能使用 `settings` / `preferences` / `pref` 与 `console` / `log` 两组简称 (分别打开打包应用自己的设置页与日志页), 其余简称抛出含该简称的错误, AutoJs6 中的行为不变.

2026-11-18 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件列表中找不到某个官方插件) 增补 (宿主 plugin-center 路线图 P23.3, AutoJs6 6.8.1): 新增 "插件列表中找不到某个官方插件" 一节, 说明插件索引把最新版本需要比已发布的 AutoJs6 更高版本的官方插件移到暂缓列表后, 插件中心暂不列出这个版本 (索引中还有较旧的版本时列出较旧的版本); 这些插件列在插件中心菜单 > "暂缓的插件" 中, 页面显示各插件要求的 AutoJs6 versionCode 与本机已安装的版本, 可以查看详情与发行历史, 但不能安装; AutoJs6 新版本发布后它们回到插件列表.

2026-11-18 [插件 (Plugins)](plugins#从插件打开插件设置页) 增补 (宿主 plugin-center 路线图 P17.3 / P17.4, AutoJs6 6.8.1): 新增 "从插件打开插件设置页" 一节, 说明官方插件以 action `org.autojs.autojs6.action.PLUGIN_SETTINGS` 与 extra `packageName` 打开 AutoJs6 为它保留的插件设置页: 入口受 `org.autojs.permission.PLUGIN` (signature 级) 保护, 只为插件中心列为已安装插件的包打开, 不读取其他 extra, 组件名或页面; `startActivityForResult` 的结果 (`RESULT_OK`, 或 `RESULT_CANCELED` 与 extra `error`: `INVALID_REQUEST` / `NOT_A_PLUGIN`); 在调用方任务中打开且不叠加页面; AutoJs6 6.8.0 及更早版本没有该入口, 插件先解析 action (清单声明 `<queries>`) 再显示菜单项, 附 Kotlin 示例; "插件设置页入口" 一节补充从插件设置页打开插件自身的设置页时回到已打开设置页的行为.

2026-11-18 [调试脚本 (Debug Scripts)](debugScripts#数据断点) 增补 (3-Probe Debugger 路线图 P10.2f, AutoJs6 6.8.1, 3-Probe Debugger 1.1.0): 新增 "数据断点" 一节, 说明数据断点 (值改变时暂停) 在代码编辑器的调试面板 ("变量" 页长按 "值改变时暂停...", "断点" 页的 "数据断点" 一组) 与 VS Code ("变量" 视图右键 "Break on Value Change") 中的添加与管理, 能监视的位置与算作写入的操作, 暂停在写入语句之后的一句及暂停的说明, 条件中的 `$newValue` 与按写入次数计的命中次数, 每个脚本至多 32 个且只在本次调试中有效, 不能监视的五类位置与替代办法, 失效的情形 (含函数中有嵌套函数时局部变量不失效的例外) 与 VS Code 中的显示, 其他线程的写入与数组元素须在暂停时开始监视; "性能" 一节补充数据断点的开销; [调试 (Debugging)](debugging#事件) 的 pause 事件原因表与 [3-Probe Debugger](threeProbeDebugger) 页首提及数据断点.

2026-11-18 [插件 (Plugins)](plugins#插件设置页入口), [AI](ai) 与 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件安装失败怎么办) 修订 (宿主 plugin-center 路线图 P14.2, AutoJs6 6.8.1): 插件中心的列表项改为右侧固定显示主操作与 "更多" 两个按钮后, 插件设置页的入口改写为列表项的 "更多" 菜单 > "设置" (3-Stone AI 的启动页路径同样改为 "插件中心 > 3-Stone AI > 更多 > 设置 > 跳转到启动页"); "插件安装失败怎么办" 注明更新插件时经新版本号后的 "更新" 按钮查看详情, 重试或安装.

2026-11-17 [调试脚本 (Debug Scripts)](debugScripts) 与 [3-Probe Debugger](threeProbeDebugger) 修订 (3-Probe Debugger 路线图 Q173 A, R2, AutoJs6 6.8.1, AutoJs6 VSCode 扩展 1.3.0, TypeScript Engine 0.7.1): "准备" 一节说明 TypeScript Engine 0.7.1 遇到过低的 WebView 时, 控制台错误信息的首行与 toast 显示插件给出的原因 (此前写的是 `Caused by:` 一行); VS Code 一节与插件页 "开发连接隧道" 所需的 AutoJs6 VSCode 扩展版本由 1.2.0 改为 1.3.0.

2026-11-17 [3-Probe Debugger](threeProbeDebugger) 与 [调试脚本 (Debug Scripts)](debugScripts) 增补 (3-Probe Debugger 路线图 Q148 A, Q160 A, 缺口 F5, AutoJs6 6.8.1, 3-Probe Debugger 1.0.0, TypeScript Engine 0.7.1): 插件页 "调试服务" 的状态表增加 "已被强行停止, 需要激活"; 新增 [插件的警告](threeProbeDebugger#插件的警告) (后台活动受限, 前台服务未能启动, Node.js 中继无法监听端口, 局域网电脑被暂时拦截; 显示在状态下方, 同一警告只以 toast 提示一次, 监听停止或重新启动时清除, 解除限制后回到 AutoJs6 即不再显示, 限制在监听开启之后才生效时 AutoJs6 回到前台自行读取) 与 [被系统强行停止](threeProbeDebugger#被系统强行停止) (开关开启期间自动唤醒并重新连接, 间隔逐次拉长, 暂时无法恢复时的说明, "激活" 与 "打开 "设置""); "插件界面" 补充首页待确认的卡片, 后台受限提示与 "保持运行" 一栏, 切到局域网时的通知检查; "安全" 改写局域网电脑的手机确认 (通知, 熄屏时的全屏确认页 (锁屏时可直接拒绝, 允许前先解锁), 插件首页的卡片, 90 秒未回答视为拒绝, 连续失败 3 次被暂时拦截); 常见问题新增 "手机上没有出现配对询问", "AutoJs6 被系统结束后, 调试服务没有恢复?" 与 ""调试服务" 下方显示 "后台活动受限"", "调试客户端连不上" 补充手机上的确认与 HTTP 代理. "调试脚本" 的准备一节说明 TypeScript Engine 0.7.1 需要 Android System WebView 119 或更高版本 (过低时编译立即失败, 控制台的 `Caused by:` 一行给出原因), "等待调试器" 说明 TypeScript 脚本中使用 debugging 模块需要 TypeScript Engine 0.7.1 (0.7.0 编译报 TS2304, 可先补一行 declare 声明). 依据为 AutoJs6 源码 (宿主 DebugAdapterOwner, DebugAdapterWarnings 与 PluginStopRecovery) 与真机证据 (宿主 docs/dev/evidence/probe-host-guide-20261117.md: 小米平板 HyperOS 上插件自己的后台受限警告与解除限制后消失, OnePlus ColorOS 上强行停止后的恢复与引导), 3-Probe Debugger 1.0.0 (e6a73b5) 与 TypeScript Engine 0.7.1 (8a2ed2d, 7dfb0e8). AutoJs6 6.8.1, 3-Probe Debugger 1.0.0 与 TypeScript Engine 0.7.1 尚未发布, 此条不表示官方发布.

2026-11-17 [相册 (Gallery)](gallery#m-convert) 增补 (3-Maple Image 路线图 M7, AutoJs6 6.8.1, 3-Maple Image 3.5.0): convert / convertAsync 说明 PNG 输出的有损压缩 (指定 quality 或 targetBytes 时写为有损压缩的 PNG, 均未指定仍为无损, quality 为 100 仍为无损; 各颜色通道的偏差上限, 透明度不变, 真彩色与调色板 PNG 的取舍), targetBytes 可用于 PNG (format 为 'png' 时需要 AutoJs6 6.8.1, 此前失败于 INVALID_ARGUMENT), 两个方法的标签增加 `[6.8.1]`; edit 补充保存对话框 "有损压缩" 开关的初始值 (指定 quality 且保存为 PNG 时为开).

2026-11-17 [伴生包 (Companion Pack)](companionPack#在-vscode-中使用) 增补 (宿主 companion 路线图 P10.2, AutoJs6 VSCode 扩展 1.3.0, 命令行 autojs6-companion 1.1.0): 新增 "在 VSCode 中使用" 一节 (三条命令 "伴生包: 部署到设备 / 检查 / 制作" 与命令行 deploy / inspect / build 的对应, 资源管理器右键菜单, 不显示的密码输入, 进度通知与输出面板 "AutoJs6 Companion Pack", 使用扩展的 adb 设置, 读取官方插件索引需要 VS Code 1.82, 同一时间一个任务, "取消" 只停止等待); "制作伴生包" 与 "从电脑部署" 加指向它的链接; "从电脑部署 > 安全" 更正为设备上的密码文件在 AutoJs6 读取后立即删除 (与无人值守入口契约一致, 此前写为导入结束后删除)

2026-11-16 新增 [调试脚本 (Debug Scripts)](debugScripts) 与 [3-Probe Debugger](threeProbeDebugger) (3-Probe Debugger 路线图 P7.3, T27, AutoJs6 6.8.1): "调试脚本" 指南说明经插件在电脑上调试设备上的脚本: 准备与按文件名决定的引擎, 三种开始方式 (启动, 附加, 等待调试器: "调试运行" 与 debugging.waitForAttach), VS Code (入口, 脚本来源, 通道, 子脚本), Node.js 脚本 (中继端口, HTTP 代理), 调试配置属性表, 通用 DAP 客户端的附加示例 (Neovim 0.12.6 + nvim-dap 0.10.0 与 LSP4IJ 0.21.0, 均在 Android 9 设备上实测), 配对密钥 (调试控制台中的 pairingKey 一行, Q131) 与令牌, 已知限制 (编辑器内调试 UI 线程立即继续 Q111 B, 远程调试 UI 线程 60 秒自动继续, ES 模块入口最多多停一次 Q117, 单个 .ts 不作 Node.js 脚本 Q97) 与性能实测 (T8, Q72); 插件页说明安装与启用, "调试服务" 的各种状态, 插件界面, 三种连接方式与安全; [调试 (Debugging)](debugging), [插件 (Plugins)](plugins) 与侧边栏加入链接;

2026-11-16 [伴生包 (Companion Pack)](companionPack#在电脑上制作) 增补 (宿主 companion 路线图 P9.1, 附录 C Q38 B, AutoJs6 6.8.1, 命令行 autojs6-companion 1.1.0): 新增 "在电脑上制作" 一节 (build 命令: 用法, 选项表, 权限 id 与权限向导名称的对照, 只放官方插件与下载校验, 本机包缓存, 设置归档原样放入不解密, 先写临时文件并按 inspect 校验, 包内 AutoJs6 版本的来源); "制作伴生包" 末尾加指向它的链接; "从电脑部署" 的选项表加 --plugin-settings 与 --no-plugin-settings (需命令行 1.1.0 与 6.8.1 正式版的 AutoJs6, 不支持时该设备在安装插件之前失败), --categories 一行改为插件设置由这两个选项选择, "部署的过程" 补充不指定时导入默认勾选的插件设置

2026-11-16 [伴生包 (Companion Pack)](companionPack#预先授予的权限) 增补 (宿主 companion 路线图 P8.1 / P8.2, Q34 A, Q38 A, AutoJs6 6.8.1): "从电脑部署" 新增 "预先授予的权限" (权限向导各条目经 adb 的处理: 发布通知 Android 13 起, 所有文件访问 Android 11 起或更早版本的存储读写权限, 通知读取 Android 8.1 起, AutoJs6 自身的无障碍服务; Shizuku, 后台弹出界面与本地网络权限没有 adb 途径; 实测授予后设备与 AutoJs6 读到的状态一致) 与 "实测" (两台模拟器约 40 秒, 四台真机约 37 秒, Android 7.1 全新设备约 82 秒; ColorOS 上设备原本没有的插件每个 1 次系统安装确认, 其余 0 次点按; MIUI 与 HyperOS 需开启 "USB 安装"); 点按次数表与本节开头改为 "通常不需要点按"; 准备一节说明旧版 AutoJs6 且没有可安装的新版本时部署在改动之前即失败 (T43); 选项表注明 --categories 只限定设置分类, 插件设置仍按默认勾选导入 (Q38 A); "无障碍插件与受限设置" 补充 HyperOS 上允许受限设置后开启插件的无障碍服务仍可能被安全中心拦下 (Q34 A). 依据为宿主证据 docs/companion/evidence/P8-devices-2026-11-16.md, 设备脚本 tools/companion/device_deploy_matrix.py 与 AutoJs6-Companion-CLI 7be6cde. AutoJs6 6.8.1 与 autojs6-companion 1.0.0 尚未发布, 此条不表示官方发布.

2026-11-16 [伴生包 (Companion Pack)](companionPack#从电脑部署) 增补 (宿主 companion 路线图 P7.8, AutoJs6 6.8.1): 新增 "从电脑部署" 一节, 说明电脑端命令行 autojs6-companion (npm 包, 仓库 AutoJs6-Companion-CLI) 经 adb 部署伴生包: 准备 (Node.js 22, adb, USB 调试, AutoJs6 6.8.1 或由 --host-apk / 包内安装包安装), inspect 与 deploy 的用法, 常用选项表, 部署的四个步骤 (AutoJs6, 插件, adb 预授权限, 由 AutoJs6 导入设置与写入文件), 设置分类的默认选择与加密部分, 结果表与退出码 (0 / 30 / 31 / 1), 再次部署, 模拟器实测 (Android 7.0 与 15 同时部署约 1 分钟, 0 次点按) 与安全说明; "概览, 选择与确认" 注明经 adb 部署时由电脑上的命令代替这些页面, 点按次数表的 adb 一行改为链接该节; 按 companion-host-fixes 的结果 (Q22 A, Q23 B) 改写 "安装插件的方式与点按次数" 的安装器选择一条 (AutoJs6 直接交给系统自带的安装器, 系统安装器不止一个时才由系统让用户选择) 与 "无障碍插件与受限设置" (解除方法改为三步, 先在无障碍设置中点按一次插件; 结果页 "权限" 部分的提示, "去应用信息" 与 "打开无障碍设置" 按钮). 依据为 AutoJs6-Companion-CLI 源码 (src/deploy/, src/cli/) 与其端到端证据 docs/evidence/e2e-2026-11-16-api24-35.md, 宿主无人值守入口契约 docs/dev/companion-unattended-contract-v1.md 与宿主证据 docs/companion/evidence/host-fixes-2026-11-16.md. AutoJs6 6.8.1 与 autojs6-companion 1.0.0 尚未发布, 此条不表示官方发布.

2026-11-16 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件安装失败怎么办) 增补 (宿主 plugin-center 路线图 P7.2, AutoJs6 6.8.1): "插件安装失败怎么办" 开头说明插件中心的下载在后台进行, 进度, 失败原因与 "已下载" 标记显示在列表项中, 点按右侧按钮查看详情, 重试或安装; "插件下载失败" 补充重试与再次下载从中断处继续, 插件中心的失败原因在列表项中, 点按按钮打开失败对话框; "安装包检查未通过" 的 "版本低于已安装的版本" 补充插件中心 "重新安装" 的过程 (先下载并校验配套版本, 再请求卸载, 卸载后在插件中心显示时自动安装, 取消卸载即结束); "安装被系统阻止或取消" 补充取消或失败后保留的安装包再次点按即安装, 7 天未使用时删除, 可在 "安装包缓存" 中清理. 依据为 AutoJs6 源码 (插件中心 `core/plugin/center/download/` 的安装包仓库, 下载管理器与降级重装计划, 列表行状态) 与宿主设备证据 `docs/plugin-center/evidence/`. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-16 新增 [伴生包 (Companion Pack)](companionPack) (宿主 companion 路线图 P5.3, AutoJs6 6.8.1): 伴生包的内容, 制作 (导出向导 6 步), 应用 (文件管理器 "打开方式", 首次启动提示, 设置页入口; 概览, 选择与确认; 改用最新版, 同名文件, 中途停止与再次应用), 三种安装方式的点按次数 (含四台真机实测), 密码与加密部分, 安全说明, 无障碍插件的受限设置与常见问题; 侧边栏 "AutoJs6 使用手册" 下增加该页.

2026-11-16 调试 (Debugging) 增补 (3-Probe Debugger 路线图 Q111 B, AutoJs6 6.8.1): [事件](debugging#事件) 一节的 resume 事件增加 "在代码编辑器中调试时 UI 线程停下后立即自动继续", 并新增 "UI 线程上的暂停" 说明: 编辑器调试时 UI 线程 (如 "ui" 脚本的主体与界面事件回调) 停下后立即自动继续 (先 pause 后 resume), 编辑器提示停下的位置, 其他线程不随之暂停, 无法在该处查看变量; 经 3-Probe Debugger 连接的调试器可以让 UI 线程停下, 暂停默认至多 60 秒后自动继续. 依据为 AutoJs6 源码 (调试内核 DebugTarget 与 DebugAttachOptions.keepUiThreadRunning, 编辑器前端 EditorDebugger) 与仪器测试 EditorDebuggerDeviceTest / EditorDebugUiDeviceTest. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-15 项目配置 (project.json) 增补 (宿主 issues 路线图 P12.3, D16, AutoJs6 issue #598, AutoJs6 6.8.1): [保存时的行为](projectConfig#保存时的行为) 下新增 [改用规范键名](projectConfig#改用规范键名) 一节, 说明项目配置页菜单中的 "改用规范键名": 把别名, 规范键的其他写法与段名别名改为规范键名, 反向别名改名时把值取反, 只在有这类键时出现, 对话框按段列出将要改名的键, 改写已保存的文件且与正常保存一样删除未知键并写出默认值, project.json 不是合法 JSON 时不能改用, 以及较早版本的 AutoJs6 (launchConfig 的 logsVisible, slug 与 build 段的 id 自 6.6.2 起, excludeDirs 自 6.7.0 起) 与 AutoJs4 / AutoX 不识别部分规范键名; "保存时的行为", [反向别名](projectConfig#反向别名), "来自 AutoJs4 与 AutoX 的键" 与常见问题 "hideLogs 等配置每次保存后都会反过来" 增加该节的链接. 依据为 AutoJs6 源码 (`project/` 下 ProjectConfig 的 fromJsonForCanonicalKeys, getAliasKeys 与 useCanonicalKeys, 项目配置页 ProjectConfigActivity) 与仪器测试 ProjectConfigCanonicalKeysTest, Issue598ProjectConfigPageDeviceTest. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-15 调试 (Debugging) 新页 (3-Probe Debugger 路线图 P2.5, 附录 C, AutoJs6 6.8.1): [调试 (Debugging)](debugging) 收录 debugging 模块 (也可写作 $debugging) 的 isAttached, waitForAttach, breakpoint, on, once 与 off (四种重载), 以及 attach, detach, pause 与 resume 四个事件 (attach 的 frontend 为 editor 或 remote, pause 的 reason 取调试适配器契约的六个停止原因与 threadName) 和订阅句柄 DebuggingSubscription; 页首说明可附加的条件 (代码编辑器的 "调试", 或开启 3-Probe Debugger 插件的 "调试服务" 之后开始运行的脚本) 与不可附加时的表现 (waitForAttach 等到超时返回 false, 未给出超时则立即返回 false, breakpoint 不起作用, 监听器不会被调用, 打包应用中永远不会附加), waitForAttach 等到调试器结束配置 (configurationDone) 才返回 true, 监听器不让脚本保持运行; 页首有运行时支持表 (仅 Rhino, Node.js 脚本使用 Node.js 的 inspector 模块). 依据为 AutoJs6 源码 (`runtime/api/modules/debugging/` 的 DebuggingModule 与 Debugging, 调试内核的 DebugControlListener) 与仪器测试 DebuggingModuleDeviceTest. 侧栏与目录增加该页. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-14 表格 (Xlsx) 新页 (3-Tally Sheet 路线图 P5.1, D44, AutoJs6 6.8.1): [表格 (Xlsx)](xlsx) 收录 xlsx 模块的 21 个方法 (除 isAvailable 外各带 Async 形态) 与 XlsxError 构造器 (含 23 个错误码), 以及同步与 Async, 进度与取消, 读取模式与大表 (整体载入以 1,000,000 个单元格与剩余 Java 堆的 90% 为上限, Q60), 行列编号与数据模型 (本地时区与 1904 日期系统), 路径与输出 (默认输出目录 Documents/3-Tally Sheet), 公式, 条件格式与数据有效性, csv 与编码 (短文件回落到设置页的默认编码, Q42), 加密与密码, 打包应用 (Q20 (b)), 返回对象与限制 (每个脚本同时最多 16 个工作簿与写出器, 默认不超时); 页首有运行时支持表. 类型页 [Workbook](xlsxWorkbookType) (打开或新建的工作簿), [Sheet](xlsxSheetType) (工作表的读取, 编辑, 样式, 合并单元格, 条件格式与数据有效性, 查找), [Writer](xlsxWriterType) (流式写出器, 行缓冲, close 与 abort) 与 [SheetViewSession](xlsxViewSessionType) (查看器会话, 就地替换, 事件与关闭原因). [运行时 API](runtimeApis#nodejs-bun-worker-的-xlsx) 的 "Node.js / Bun / Worker 的 xlsx" 一节链接到本页. 依据为 AutoJs6 源码 (宿主 a8b22c4c0e, xlsx 模块最后改动于 4e414bd68c), 3-Tally Sheet 插件 (6671be8) 与插件契约. 内容与实现有出入时以实现为准, 差异记在 3-Tally Sheet 路线图 (Q92, Q93). [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加该行, 侧栏与目录增加五页, 数据类型页增加四个类型. 3-Tally Sheet 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-14 PDF 文档 (PDF) 的打包应用 (3-Paper PDF 路线图 P5.5, 附录 D Q145 (b), AutoJs6 6.8.1): [PDF 文档 (PDF)](pdf) 页首改为说明由 AutoJs6 打包的应用也可使用 pdf 模块, 以及三个前提 (设备上安装 3-Paper PDF 1.0.0 及以上, 由 AutoJs6 6.8.1 及以上打包, 打包流程自动加入 `org.autojs.plugin.pdf.permission.RUNTIME`); [运行时 API](runtimeApis#nodejs-bun-worker-的-pdf) 的 "Node.js / Bun / Worker 的 pdf" 中 "额度" 一节改为 "打包应用与额度", 照 xlsx 与 EPUB 的写法说明独立入口, Builder 为 Node (files) 与 Bun (pdf.control) 项目加入的权限, 以及文档, 查看器会话与操作只允许创建它们的应用调用. 依据为 AutoJs6 宿主 c37a23258d (PdfEntry, RemoteApkBuildRequestPreparer) 与 3-Paper PDF 插件的打包入口 (路线图 D43 - D45). 3-Paper PDF 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-13 PDF 文档 (PDF) 新页 (3-Paper PDF 路线图 P5.1 与 P1.4 / P1.5 的文档行, AutoJs6 6.8.1, Node.js Runtime 2.2.0, Bun Runtime 0.23.0): [PDF 文档 (PDF)](pdf) 收录 pdf 模块的 22 个方法及其 Async 形态与 PdfError 构造器 (含 20 个错误码), 以及路径与输出文件, 页码范围, 同步与 Async, 进度与取消, 加密文档的密码, 文字识别 (OCR) 的两种做法 (text 的 ocr 选项, 以及 render 后交给 OCR 模块, 对应插件仓库样例 `samples/pdf-ocr-manual.js`), 返回对象与限制; 类型页 [PdfDocument](pdfDocumentType) (pdf.open 打开的文档, 每个脚本 8 个, 全部脚本合计 32 个, save 的四步顺序) 与 [PdfViewSession](pdfViewSessionType) (查看器会话, 事件与关闭原因). [运行时 API](runtimeApis#nodejs-bun-worker-的-pdf) 新增 "Node.js / Bun / Worker 的 pdf" 一节 (入口, 45 个成员均返回 Promise, text 与 render 的结果差别, cancel(), onProgress, signal 与 timeoutMs, 按调用声明的能力 (files, files.write, ocr, ui) 与 Bun 的 pdf.control 授权, PdfDocument 与查看器会话). 依据为 AutoJs6 源码 (宿主 aae16b2ae8 时的 pdf 模块与 PdfScriptArguments / PdfCalls / PdfDocumentNativeObject / PdfViewSession), 3-Paper PDF 插件 (e7d4247) 与插件协议, Node 插件 1bf91959 与 Bun 插件 054d1df 的共享门面. 内容与实现有出入时以实现为准, 差异记在 3-Paper PDF 路线图附录 D (Q140, Q141). [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加该行, 侧栏, 目录与数据类型页增加三页. 3-Paper PDF 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-13 Node.js / Bun / Worker 的 xlsx 增补 (3-Tally Sheet 路线图附录 D Q35 (a), Q36 (b), AutoJs6 6.8.1): [运行时 API](runtimeApis#nodejs-bun-worker-的-xlsx) 的 "Writer 与查看器" 说明查看器的就地替换 (查看器正显示同一线程上一个会话时再次 view 直接替换它, 不要求 AutoJs6 在前台, 上一个会话以 reason `replaced` 结束, 之后的调用以 `SESSION_CLOSED` 拒绝; 其他线程的会话不替换, 仍要求 AutoJs6 在前台) 与 selectable 的取值 (布尔值, `'row'`, `'cell'`, `'none'`). 依据为宿主契约文档 `docs/dev/plugin-xlsx-contract.md` 的 "Taking Over A Visible Viewer" 一节, 以及 Node.js 插件与 Bun 插件的 xlsx 回归测试. merge 的 outputPassword 与 split 的 header 是模块选项, 随 xlsx 模块页 (3-Tally Sheet 路线图 P5.1) 补齐. 3-Tally Sheet 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-13 闹钟 (Alarms) 增补 (3-Chime Alarm 路线图 P8.4 / P8.5, AutoJs6 6.8.1, 插件 1.2.0): [alarms.holidays](alarms#p-holidays) 的 7 个函数 (regions, isHoliday, isWorkday, list, info, refresh, refreshAsync), 地区代码 (ISO 3166-1 两位字母代码, 可接数据中的下级地区代码) 与日期参数的写法, 节假日与补班日的准确性取决于上游数据, 推算年份与 warnings, HolidayRegion, HolidayEntry 与 HolidayInfo; 新增 [响铃前决定](alarms#响铃前决定) 一节: beforeRing 的提前量 (BindOptions 的 leadSeconds) 与截止时刻 (deadline, 默认为应响时刻之前 5 秒), 事件对象上不可枚举的 skip(reason?) 与 ring(overrides?), 每个脚本对同一轮响铃只发出第一个决定, 截止时刻及之后的调用返回 false, 多个脚本的决定如何合并, 各种 "照常响铃" 的情形 (无人决定, AutoJs6 无法启动脚本, 脚本出错或运行太久, 决定迟到; AutoJs6 不在截止时刻停止脚本); 同步修改 HolidayFilter (地区写法, 三种 mode, 被过滤的那一次发出 reason 为 holiday 的 skip 事件且不发 beforeRing), skip 事件的 reason 与 detail, deadline, 错误代码与限制. 插件 1.1.0 及更早版本上调用节假日与响铃前决定抛出 PLUGIN_INCOMPATIBLE. 依据为 AutoJs6 源码 (宿主本地提交 3abe4f2f8f: AlarmsHolidaysModule, AlarmsHolidays, AlarmDecisions, AlarmBeforeRing) 与闹钟插件协议文档 `docs/dev/alarm-plugin-protocol-v1.md`. 3-Chime Alarm 1.2.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-13 Node.js / Bun / Worker 的 xlsx (3-Tally Sheet 路线图 P1.4, Q24 (a), AutoJs6 6.8.1, Node.js Runtime 2.2.0, Bun Runtime 0.23.0): [运行时 API](runtimeApis#nodejs-bun-worker-的-xlsx) 新增一节, 说明入口 (`xlsx` / `autojs6:xlsx`, `$autojs.xlsx`, Bun 的 `host.xlsx`), 42 个成员均返回 Promise, cancel() 与 onProgress, 按调用声明的能力 (files, files.write, ui) 与 Bun 的 xlsx.control 授权, Workbook / Sheet 的调用顺序与生命周期, sheet.eachRow 的回调与 for await 两种逐块读取, Writer 的行缓冲, 查看器会话的事件与关闭原因, 以及打包应用的权限. 依据为 Node 插件 8dc48820 与 Bun 插件 de0099f 的共享门面, 宿主 RuntimeXlsxBridge 与 XlsxScriptCapabilities. xlsx 模块页与类型页随 3-Tally Sheet 路线图 P5.1 补齐. 3-Tally Sheet 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-12 闹钟 (Alarms) 增补 (3-Chime Alarm 路线图 P7.7, AutoJs6 6.8.1, 插件 1.1.0): [alarms.timers](alarms#p-timers) 的 8 个函数 (start, get, list, pause, resume, addTime, reset, cancel) 与 [alarms.stopwatch](alarms#p-stopwatch) 的 6 个函数 (state, start, pause, resume, lap, reset), 时长的两种写法与 1 秒至 100 小时的范围, 计时器与重启 (按关机前的到点时刻恢复, 跨重启的开机时钟误差, 5 分钟补响窗口), 秒表重启后转为暂停且关机期间多计不到 1 分钟, Timer 快照及其方法 (含 bind), TimerOptions, StopwatchState 与 Lap, 计时器事件 (kind 为 timer, 只有 ring / snooze / dismiss / silence) 与计时器的绑定; 同步修改 openPlugin 的计时器与秒表页, ringing / dismiss / snooze 对计时器的处理, alarms.system 中 3-Chime Alarm 1.1.0 对计时器 Intent 的处理, capabilities 的 features 与 limits, 错误代码, 限制与示例. 插件 1.0.x 上调用计时器与秒表抛出 PLUGIN_INCOMPATIBLE.

2026-11-12 新增 [项目配置 (project.json)](projectConfig) (宿主 issues 路线图 P3, AutoJs6 6.8.1): `project.json` 全部 46 个键 (顶层 19 个, launchConfig 8 个, build 3 个, node 5 个, bun 2 个, agent 9 个) 的类型, 默认值, 取值范围, 别名与作用, 以及运行项目与打包应用各自读取的键, 键名的宽松匹配, 保存时的行为 (保留原键名, 删除未知键, 写出默认值, 键名冲突), [权限清单](projectConfig#权限清单) (默认 13 项, 自定义清单替换默认清单, 6.8.1 起始终保留前台服务 2 项及其原因, 打包页的权限列表), [反向别名](projectConfig#反向别名) (hideLogs 等 5 个, 6.8.1 之前每保存一次值就翻转一次及规避方式) 与来自 AutoJs4 / AutoX 的键, 常见问题; 侧栏在 "运行时 API" 后加入该页, [疑难解答](qa#打包应用不显示主界面), [运行时 API](runtimeApis#打包项目), [async/await](asyncAwait#与-continuation-的关系), [AgentScriptEntry](agentScriptEntryType) 与 [模块](modules) 等页增加链接. 依据为 AutoJs6 源码 (`project/` 下的 ProjectConfig, LaunchConfig, BuildInfo, FuzzyDeserializer 与 AgentManifest, 打包页 BuildActivity 与打包请求的准备流程), 起始版本按宿主 git 历史与更新日志核实. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-08 插件 (Plugins) 增补 (宿主 feedback-680 路线图 P12.2, AutoJs6 6.8.1): [插件设置页入口](plugins#插件设置页入口) 一节说明插件中心的插件设置页如何找到并打开插件自身的设置页 (meta-data `org.autojs.plugin.SETTINGS_ACTION` 优先, 其次是 MCP Server 与 3-Shell Terminal 原有的设置页 action), 与 "跳转到启动页" 的关系, meta-data 的写法, 以及对 Activity 的要求 (插件包内恰好一个已启用并导出的 Activity, 以默认分类响应, 不受权限保护或受 org.autojs.permission.PLUGIN 保护).

2026-11-08 视频 (Video), 音频 (Audio) 与 3-Slate Studio 新页 (3-Slate Studio 路线图 P5.1, AutoJs6 6.8.1): [视频 (Video)](video) 收录 AutoJs6 自带的录屏 [video.record](video#m-record) 与 3-Slate Studio 提供的加工方法 (probe, trim, concat, speed, transform, overlay, frames, frame, thumbnail, toGif, extractAudio, removeAudio, transcode, compose, burnSubtitles 及其 Async 形态), [video.subtitles](video#p-subtitles), tasks, cancelAll 与 MediaStudioError, [时间线](video#时间线-timeline) (轨道, 片段, 时钟顺序, 7 种转场与参数, 定位规则, 实测上限) 与 [字幕](video#字幕-subtitles) (SRT, ASS 子集与样式), [Node.js 与 Bun](video#nodejs-与-bun) 的用法, 以及计划中的 FFmpeg 命令透传 (3-Slate Studio 1.1.0, 已于 2026-12-03 随项目停止维护取消) 与第三方 FFmpeg 插件的 [迁移对照](video#从-ffmpeg-插件迁移); [音频 (Audio)](audio) 收录录音 [audio.record](audio#m-record) 与 probe, trim, concat, mix, volume, convert, speed; 两页都有选项, 返回对象, 错误代码与限制, 以及由宿主矩阵生成的运行时支持表. [3-Slate Studio](threeSlateStudio) 介绍插件的安装, 权限, 界面 (附截图), 代码生成与计划中的 FFmpeg 大库. 依据为 AutoJs6 源码 (mediastudio 模块与录制内核 `core/record/`), 宿主协议文档 `docs/dev/media-studio-plugin-protocol.md`, 插件的 `media-studio-options.d.ts`, `Timeline.kt` 与 `Subtitles.kt`, 以及 3-Slate Studio 路线图附录 B. 另补 [console.restoredEntryCount](console#p-restoredentrycount) 与 [Node.js 录屏与音频](runtimeApis#nodejs-录屏与音频) 中 requestScreenCapture 的 30 秒等待上限. [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加该行, 侧栏增加三页. 3-Slate Studio 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-07 闹钟 (Alarms) 新页 (3-Chime Alarm 路线图 P6.1, AutoJs6 6.8.1): [闹钟 (Alarms)](alarms) 收录 alarms 模块的 23 个函数, alarms.ringtones 的 2 个函数, alarms.system 的 9 个函数与 AlarmError 构造器, 以及选项, 重复规则 (RRULE 子集, 不支持项与常见写法表), 事件与两种脚本联动 (实时监听, 登记脚本的 execArgv.alarm 与 currentEvent, 设备未解锁与 AutoJs6 被强行停止时不启动, 删除闹钟时 change 脚本先启动再删绑定), 响铃的可靠性 (含 ColorOS "自动启动" 列表与插件的 "保持后台运行"), alarms.system 各时钟应用的已知差异 (三台真机实测), 返回对象, 错误代码与限制. 依据为 AutoJs6 源码 (宿主本地提交: alarms 模块 4226933503, alarms.system 62add2b946, 删除时的绑定处理 f41c9e1c48) 与闹钟插件协议文档 `docs/dev/alarm-plugin-protocol-v1.md`, 3-Chime Alarm 路线图附录 A 与派生决策. [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加该行, 侧栏增加该页. 3-Chime Alarm 1.0.0 与 AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-06 语音 (Speech) 增补 (3-Macaw Speech 1.6.0 路线图 P11.4.2, AutoJs6 6.8.1): [会话仲裁](speech#会话仲裁) (常驻唤醒与 `background: true` 的唤醒会话让出麦克风, 恢复顺序, `SESSION_BUSY` 的出现时机与处理), [引擎预热与保留](speech#引擎预热与保留) 与 [speech.prepare](speech#m-prepare) / [prepareAsync](speech#m-prepareasync) / [release](speech#m-release), 选项 `keepLoaded` 与 `background`, [speech.resident](speech#p-resident) (常驻唤醒的规则, 开关与命中事件), 唤醒会话的 `paused` / `resumed` 事件与 `ready` 的 `leaseId` ([SpeechWakeSession](speechWakeSessionType#事件-events)), 错误码 `FEATURE_UNAVAILABLE`, `RESIDENT_UNAVAILABLE` 与 `LEASE_NOT_FOUND`; [speech.models.install](speech#m-modelsinstall) 的 `total` 含解包.

2026-11-05 [自动化 (Automator)](automator#受限设置-restricted-settings) 增补 (宿主 feedback-680 路线图 P8.4, AutoJs6 6.8.1): AutoJs6 已获得 Shizuku 或 Root 权限 (优先 Shizuku) 时经其 Shell 读取 `ACCESS_RESTRICTED_SETTINGS` 的实际状态, 代替按安装来源的推测 (确认未受限时不弹出说明对话框, 服务管理器状态行标明 "经 Shizuku 核实" 等); 确认受限时说明对话框提供 "用 Shizuku 解除" / "用 Root 解除" 按钮, 执行 `cmd appops set ... ACCESS_RESTRICTED_SETTINGS allow` 后经同一权限直接启用无障碍服务, 失败时提示原因并回到原说明; Root 管理器可能弹出授权提示. 行为在 Android 13 与 Android 16 模拟器上核实 (Root 以 root 身份运行的 Shizuku 代替). AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-05 新增 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68) (宿主 feedback-680 路线图 P5.2, AutoJs6 6.8.1): 功能与插件对照表 (OpenCV, OCR, 条码, OpenCC, 拼音, Pinyin4j, Java Libraries, Bundled Libraries, MediaInfo, 终端, 离线文档, 打包模板, 分包安装), 常见报错与对应插件, "需要安装插件" 对话框的用法, 插件安装失败 FAQ (索引回退域, 下载重试与其他下载方式, 安装包检查原因, "[ 旧 SDK 插件 ]"), AutoJs6 安装包的 ABI 选择; 侧边栏与目录在 "疑难解答" 后加入该页, [插件 (Plugins)](plugins#提供脚本模块的插件) 与 [脚本库 (Bundled Libraries)](bundledLibraries#相关链接) 增加链接. 宿主插件中心与插件安装向导的 "从 6.7 升级到 6.8" 菜单项打开本页.

2026-11-05 [AI](ai#aiagent) 增补 (宿主 feedback-680 路线图 P3.6, AutoJs6 6.8.1): 3-Stove Agent 1.4.1 起在任务台点 "连接 AutoJs6" 而 AutoJs6 未在运行, 请求没有送达 (例如 ColorOS 不允许其他应用在后台启动 AutoJs6) 时, 打开 AutoJs6 完成连接; 打开任务台时的自动连接不切换到 AutoJs6.

2026-11-05 [模块 (Modules)](modules#p-root) 增补 (宿主 feedback-680 路线图 P2.6, AutoJs6 6.8.1): 没有父模块的相对路径在 require.root 下解析不到时, 再从主脚本所在目录解析, 两处都有同名模块时以 require.root 为准, require.resolve 同样处理, 两处都解析不到时错误消息列出两个目录; 裸模块名与模块内部的 `require()` 不受影响. 依据为宿主 ScriptRequire 的 JVM 单元测试与模拟器上的本地项目运行及 VS Code 远程项目运行. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-05 [自动化 (Automator)](automator#受限设置-restricted-settings) 增补 (宿主 feedback-680 路线图 P8.3, AutoJs6 6.8.1): "受限设置" 一节说明 Android 13 起非应用商店安装 (经 "软件包安装程序" 安装或更新) 的 AutoJs6 无障碍开关受限时的表现 (Android 15 及以上条目变灰并标注 "由受限设置控制", Android 13 / 14 点开后弹出 "受限设置"), adb 覆盖安装不解除, Android 13 / 14 解除后侧载更新重新受限而 Android 15 及以上不会 (卸载重装会), 解除步骤 (先点一次条目, 再到 "应用信息" 页 "更多" 菜单 "允许受限设置", HyperOS 的应用信息页入口), 受限时仍可用的 ADB `WRITE_SECURE_SETTINGS`, Shizuku / Root 启用方式与 `cmd appops set ... ACCESS_RESTRICTED_SETTINGS allow`, 以及 6.8.1 起的说明对话框与无障碍服务管理器 "受限设置" 状态行. 行为在 Android 13 与 Android 16 模拟器上核实, HyperOS 入口来自公开资料. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-05 [AI](ai#aiagentstatus) 增补 (宿主 feedback-680 路线图 P3.2, AutoJs6 6.8.1): ai.agent.status 的返回值在 `errorCode` 为 `PLUGIN_UNAVAILABLE` 时附带 `reason` (NOT_INSTALLED, NOT_TRUSTED, DISABLED, NOT_ACTIVATED, INCOMPATIBLE, NO_RESPONSE, REQUEST_DROPPED), 页面列出各取值的含义与处理方法; 插件发来的连接请求未完成时, 宿主把同一原因写入全局日志. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-05 开发者选项入口调整 (AutoJs6 6.8.1): [AI](ai) 中 3-Stone AI 的目标配置与在线凭据改为说明在插件自身的界面中设置 (桌面图标或 "插件中心 > 3-Stone AI > 设置 > 跳转到启动页"), 宿主开发者选项的 "AI 服务设置" 与 "邮件设置" 入口已移除; [内存 (Memory)](memory) 中内存诊断页面的路径更新为 "设置 > 开发者 > 开发者选项 > 内存诊断" (设置页面新增 "开发者" 分类, 关于页面长按应用图标仍可打开).

2026-11-05 勘误 (Java Libraries 插件路线图附录 D Q5): [插件 (Plugins)](plugins) 页的模块表与 [邮件 (Mail)](mail) 页两处正文中的邮件插件名更正为 3-Stamp Mail (原写作 Angus Mail, 插件已改名; 更新日志中的历史条目保持原样); [脚本化 Java](scriptingJava) 中以 importPackage, importClass 与常量引用导入 Java 类后 `typeof` 的三个示例结果更正为 `'function'` (Rhino 中 Java 类可作构造函数调用, `typeof` 返回 `'function'`; Packages 与包对象仍为 `'object'`).

2026-11-05 应用设置 (Settings) 增补: [插件设置迁移](settings#插件设置迁移) (宿主 settings 路线图 P19.2, AutoJs6 6.8.1): 导出向导, settings.export, 周期备份与导入前备份对官方插件设置的处理, 导入时安装或启用缺失插件的部署项, [支持设置迁移的插件](settings#支持设置迁移的插件) (3-Macaw Speech 1.5.0, MCP Server 1.3.0, 3-Stove Agent 1.4.0 迁移的范围与含敏感内容的情况), [敏感设置](settings#敏感设置) 的加密与略去, [插件接入](settings#插件接入) (common-plugin-api 1.1.0 的 PluginSettingsTransferProvider, SharedPreferencesSettingsTransfer 与 restartProcessAfterImport, AndroidManifest.xml 中的 provider 与 meta-data 声明, 自 common-plugin-api 1.1.1 起以 request.purpose / request.isUndo 区分导入与撤销导入, 链接宿主的插件设置迁移协议 V1); [插件 (Plugins)](plugins#插件设置迁移) 页加入链接. AutoJs6 6.8.1 与上述插件版本尚未发布, 此条不表示官方发布.

2026-11-05 脚本化 Java 增补: [官方插件导出的 Java 包](scriptingJava#官方插件导出的-Java-包) (Java Libraries 插件路线图 P3.1, AutoJs6 6.8.1): Pinyin4j 插件 1.4.0 与 Java Libraries 插件 1.0.0 导出的 Java 包 (Pinyin4j, Apache Commons Lang3 3.18.0, Apache Commons IO 2.8.0, Jackson 2.13.4.2) 及代表类, 插件未安装 / 未授权 / 已关闭 / 版本过旧时的提示与做法, 已不再内置的库与替代模块, 打包应用的带入方式 (扫描命中自动带入, 拼接类名在打包页 "支持库" 中勾选 "Java Libraries", 带入的副本只读); [插件 (Plugins)](plugins) 与 [Pinyin4j](pinyin4j) 页加入链接. AutoJs6 6.8.1 与 Java Libraries 插件 1.0.0 尚未发布, 此条不表示官方发布.

2026-11-05 应用设置 (Settings) 增补: 插件分类 (宿主 settings 路线图 P17.2, AutoJs6 6.8.1): [settings.categories](settings#m-categories) 在设置分类之后按包名列出已发现的官方插件 (kind `'plugin'`, label, available, 不可用时附 reason), [settings.export](settings#m-export) 接受 `plugin:<包名>` 分类并写入插件设置, 声明含敏感内容的插件记 `sensitive`, 不可用的插件记 `unavailable`. AutoJs6 6.8.1 尚未发布, 此条不表示官方发布.

2026-11-05 3-Block Compose 设计器与用户界面配合 3-Block Compose 2.0.0 (P11.11): [与 AutoJs6 的衔接](composeDesigner#与-autojs6-的衔接) 补充 AutoJs6 编辑器内的布局预览 ([AutoJs6 编辑器中的布局预览](composeDesigner#autojs6-编辑器中的布局预览), [在编辑器中预览布局](ui#在编辑器中预览布局)) 与 "在 3-Block Compose 设计器中打开" 入口; 设计器页中 "宿主提交 xxx 之后的 6.8.0 构建" 的表述 (公开历史中没有这些提交) 统一改为 "AutoJs6 6.8.0 及以上", 预览契约 v2 / v3 注明只出现在 6.8.0 正式发布前的测试构建中.

2026-11-03 Rhino 的 async/await, Promise 统一到内建实现 (rhino-class P9.7): [async/await 与 continuation](asyncAwait).

2026-11-02 imgui 模块参考 (api-coverage P5.2f-2 卡 B): [ImGui](imgui) 页补齐快速开始, 会话与窗口模式, 调用时机, 单位, 线程, 错误, 限制, 全部函数与常量组, PascalCase 别名表, 新增 [ImguiSession](imguiSessionType), [ImguiDrawList](imguiDrawListType), [ImguiFloatingButton](imguiFloatingButtonType), [ImguiComponent](imguiComponentType), [ImguiDataTable](imguiDataTableType), [ImguiLogWindow](imguiLogWindowType), [ImguiToast](imguiToastType), [ImguiStatsOverlay](imguiStatsOverlayType), [ImguiDialog](imguiDialogType), [ImguiDialogPromise](imguiDialogPromiseType), [ImguiTexture](imguiTextureType), [ImguiSelectionStorage](imguiSelectionStorageType) 与 [ImguiMultiSelectIO](imguiMultiSelectIOType) 对象页, 并加入侧栏与目录. 内容对应 ImGui 插件 1.18.0. 页面的代码块都是完整脚本, 已在 Xiaomi 23046RP50C (Android 15) 上逐个运行 (宿主 tools/api-coverage/device_imgui_docs.py). AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-11-02 语音 (Speech) 增补: 模型更新 (3-Macaw Speech 1.4.0): [模型更新](speech#模型更新), [updateAvailable](speechModelInfoType#p-updateavailable) 与 [latestVersionCode](speechModelInfoType#p-latestversioncode).

2026-11-01 Node.js 与 Bun 中的 imgui (api-coverage Q213 (b)): [ImGui](imgui#在-node-js-bun-中使用), 运行时支持表记为仅限 Rhino 引擎, Node.js 与 Bun 经 engines.execScript 启动 Rhino 脚本打开窗口.

2026-11-01 Rhino 的 class 语法与继承 Java 类 (rhino-class P7.4): [类语法](classSyntax).

2026-11-01 Node.js 与 Bun 的 Flow 对象增加 await 与 sync, 均返回 Promise (api-coverage Q202): [Flow](flowType) 与 [运行时 API](runtimeApis#根方法与-flow-对象).

2026-10-31 PP-OCRv3 的 7 个新语种包与阿拉伯语的阅读顺序 (路线图 Q60 / Q62): [OcrOptions](ocrOptionsType) (profile, mergeLine).

2026-10-31 Node.js 与 Bun 桥接调用的相对路径 (api-coverage Q120 (b)): [运行时 API](runtimeApis#相对路径).

2026-10-30 Node.js 与 Bun 的 colors.theme, gallery, files.batchRename 与 speech 的声纹和音频分析接口 (api-coverage P3.5 / P4.5): [运行时 API](runtimeApis).

2026-10-30 Node.js 与 Bun 的 OCR 选项与 Rhino 一致 (PP-OCRv3 路线图 Q28): [OcrOptions](ocrOptionsType) 与 [OcrResult](dataTypes#ocrresult).

2026-10-30 Node.js 与 Bun 的 OCR 结果带 extras (PP-OCRv3 路线图 Q26): [OcrResult](dataTypes#ocrresult), [OcrOptions](ocrOptionsType) (useOpenCL, mergeLine) 与 [光学字符识别 (OCR)](ocr).

2026-10-30 PP-OCRv3 ONNX Runtime 插件 (路线图 P5.1): [光学字符识别 (OCR)](ocr), [OcrOptions](ocrOptionsType) (variant, profile, useSlim, useCls, useOpenCL, mergeLine) 与 [OcrResult](dataTypes#ocrresult) 的 extras 属性.

2026-10-30 Bun UI 族运行时支持表 (宿主 api-coverage 路线图 P4.3): [用户界面 (UI)](ui), [控制台 (Console)](console), [悬浮窗 (Floaty)](floaty), [万维网 (Web)](web), [终端 (Terminal)](terminal), [3-Block Compose (Compose)](compose), [Compose 节点 (ComposeNode)](composeNodeType), [Compose 会话 (ComposeSession)](composeSessionType), [Compose 悬浮窗 (ComposeFloatyWindow)](composeFloatyWindowType), [Compose 状态 (ComposeState)](composeStateType), [WebSocket](webSocketType), [InjectableWebView](injectableWebViewType) 与 [InjectableWebClient](injectableWebClientType) 页的表按宿主运行时覆盖矩阵 (宿主 cc3a55f97) 重新生成. Bun 插件 (802beee / fba1cb3) 的 host 客户端载入与 Node.js 相同的界面门面; 宿主 (5bdb4d56a) 新增授权 terminal.control, floaty.control, floaty.raw, floaty.touch 及其路由, 以及控制台输入 console.rawInput.

2026-10-30 Node.js UI 族运行时支持表 (宿主 api-coverage 路线图 P3.3): [用户界面 (UI)](ui), [控制台 (Console)](console), [消息浮动框 (Toast)](toast), [悬浮窗 (Floaty)](floaty), [万维网 (Web)](web), [终端 (Terminal)](terminal), [3-Block Compose (Compose)](compose), [Compose 节点 (ComposeNode)](composeNodeType), [Compose 会话 (ComposeSession)](composeSessionType), [Compose 悬浮窗 (ComposeFloatyWindow)](composeFloatyWindowType), [Compose 状态 (ComposeState)](composeStateType), [WebSocket](webSocketType), [InjectableWebView](injectableWebViewType), [InjectableWebClient](injectableWebClientType) 与 [全局对象 (Global)](global) 页的表按宿主运行时覆盖矩阵 (宿主 398ab3930) 重新生成, Compose 会话, 悬浮窗与状态三个类型页新增运行时支持表. Node.js 插件 (8fc9c801) 在主线程与 Worker 中用同一工厂提供 ui 的内容窗口与窗口成员, autojs6:floaty, autojs6:web, autojs6:terminal, console 的输入与配置器, toast 与 compose 的 Rhino 成员; 宿主 (77e94eb5b) 新增内容窗口, 窗口控制, 悬浮窗, 控制台配置与输入, 终端会话的路由与能力 terminal.

2026-10-30 Bun 自动化族运行时支持表 (宿主 api-coverage 路线图 P4.4): [自动化 (Automator)](automator), [事件监听 (Events)](events), [线程 (Threads)](threads), [续体 (Continuation)](continuation), [定时器 (Timers)](timers), [光学字符识别 (OCR)](ocr), [目标检测 (YOLO)](yolo), [二维码 (QR Code)](qrcode), [条码 (Barcode)](barcode), [选择器 (UiSelector)](uiSelectorType), [流程 (Flow)](flow) 与 [全局对象 (Global)](global) 页的 Bun 列按宿主运行时覆盖矩阵 (宿主 7bb11982c) 重新生成. Bun 插件 (9b40a39) 的宿主客户端从 Node.js 插件同步自动化族共用工厂 (automator, auto, keys, threads, continuation, timers, yolo, selector 与全局 sleep / wait), 并加入 ocr / barcode / qrcode 门面与 events 的 Rhino 成员; 宿主 (33ab825c4 / 47fa448db / e2d824545) 新增 Bun 授权 accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control, yolo.control 与 BunAutomationBridge 的对应路由.

2026-10-30 Node.js 自动化族运行时支持表 (宿主 api-coverage 路线图 P3.4): [自动化 (Automator)](automator), [事件监听 (Events)](events), [线程 (Threads)](threads), [续体 (Continuation)](continuation), [定时器 (Timers)](timers), [按键 (Keys)](keys), [光学字符识别 (OCR)](ocr), [目标检测 (YOLO)](yolo), [二维码 (QR Code)](qrcode), [条码 (Barcode)](barcode), [选择器 (UiSelector)](uiSelectorType), [流程 (Flow)](flow) 与 [全局对象 (Global)](global) 页的表按宿主运行时覆盖矩阵 (宿主 307655f10) 重新生成. Node.js 插件 (9736c852 / b77c28cb) 在主线程与 Worker 中用同一工厂提供 automator, auto, threads, continuation, timers, yolo, selector 与 qrcode, 并补齐 keys, ocr, events 与全局 sleep / wait 的 Rhino 成员; 宿主 (0feda5cfc) 经 RuntimeAutomationBridge 与 NodeAutomationObservers 新增路由与能力 accessibility.service, events.key.intercept, events.touch.

2026-10-30 Node.js 设备, 传感器与媒体族运行时支持表 (宿主 api-coverage 路线图 P3.1c): [设备 (Device)](device), [传感器 (Sensors)](sensors) 与 [多媒体 (Media)](media) 三页的表按宿主运行时覆盖矩阵 (宿主 c20e7a36f) 重新生成. Node.js 插件 (3250fa46 / 38a6c666) 在主线程与 Worker 中用同一工厂提供 device 与 sensors (启动快照带 Rhino 的 Build 字段, 判断与传感器表), Worker 的 media 经主线程转发; 宿主 (bb01a8323) 经 RuntimeDeviceBridge 新增 Rhino 的设备查询路由与能力 device.identifiers, 放开 Rhino 的传感器名称与 delay 档位. Bun 列同时按宿主矩阵更新 (P4.1c).

2026-10-30 官方插件工具表 (宿主 api-coverage 路线图 P5.2a): [插件](plugins#官方插件工具表) 页 "插件工具" 一节新增官方插件工具表, 共 15 个工具: 3-Hanzi CC 2.1.0 的 opencc_convert, AutoJs6 YOLO NCNN 0.2.0 的 yolo_detect, Image Quantization 1.1.0 的 imagequant_quantize, 3-Stack Archive 3.1.0 的 archive_list / archive_read / archive_extract, 3-Macaw Speech 1.2.0 起的 speech_listen / speech_speak / speech_transcribe / speech_synthesize 与 1.3.0 起的 speech_speaker_verify / speech_speaker_identify / speech_diarize / speech_detect_language / speech_tag. 参数与输出取自各插件仓库的工具目录源码 (插件仓库未改动); 工具是插件自描述的动态目录, 不进运行时覆盖矩阵, TypeScript 声明的 plugins.tools.call / callAsync 只为补全增加这 15 个工具名 (仍接受任意字符串). 同时修正 plugins.tools.call 示例中 imagequant_quantize 的参数名 (maxColors) 与输出名 (png). 上述插件版本中只有 3-Macaw Speech 1.2.0 已发布, 其余尚未发布; AutoJs6 6.8.0 也尚未发布, 此条不表示官方发布.

2026-10-30 Bun 系统信息与引擎族运行时支持表 (宿主 api-coverage 路线图 P4.1b): [AutoJs6 本体应用](autojs), [安装器 (Installer)](installer), [内存 (Memory)](memory), [应用设置 (Settings)](settings), [系统属性 (Sysprops)](sysprops), [电源管理 (PowerManager)](powerManager), [消息通知 (Notice)](notice), [计划任务兼容接口 (WorkManager)](workManager), [引擎 (Engines)](engines), [插件 (Plugins)](plugins), [对话框 (Dialogs)](dialogs), [全局对象 (Global)](global) 与 [通用应用 (App)](app) 十三页表格的 Bun 列按宿主运行时覆盖矩阵 (宿主 1bef4d983) 重新生成. Bun 插件 (def82bc - e6b4296) 由 Node.js 共享工厂同步本族, 经宿主客户端的 13 个新授权与已有的 notifications / device / tasks 授权提供; 宿主 (39e240a14 - a268b1526) 新增对应授权与 Bun 桥接映射. memory.watch 记不适用 (宿主附录 C Q140).

2026-10-30 Node.js 系统信息与引擎族运行时支持表 (宿主 api-coverage 路线图 P3.1b): [AutoJs6 本体应用](autojs), [安装器 (Installer)](installer), [内存 (Memory)](memory), [应用设置 (Settings)](settings), [系统属性 (Sysprops)](sysprops), [电源管理 (PowerManager)](powerManager), [消息通知 (Notice)](notice), [计划任务兼容接口 (WorkManager)](workManager), [引擎 (Engines)](engines), [插件 (Plugins)](plugins), [对话框 (Dialogs)](dialogs), [全局对象 (Global)](global) 与 [通用应用 (App)](app) 十三页的表按宿主运行时覆盖矩阵 (宿主 2c997b35d) 重新生成. Node.js 插件 (1e69e422 - 08781cee) 在主线程与 Worker 中用同一工厂提供 autojs6:autojs / installer / memory / settings / sysprops / power_manager / system, notice 与 dialogs.build 的补充成员, 宿主视角的 engines 与 plugins.extend* / tools; 宿主 (ea2e5bad4) 新增对应路由与 9 个能力. memory.watch 记不适用 (宿主附录 D D-22). Bun 列待 P4.1b.

2026-10-30 imgui 纳入运行时覆盖矩阵 (宿主 api-coverage 路线图 P5.2f-1): 新增 [ImGui](imgui) 页, 目前只有一句说明与按宿主运行时覆盖矩阵 (宿主 150b4dbce) 生成的运行时支持表 (Rhino 已支持 464 项, Node.js 与 Bun 待补), 成员文档等 ImGui 插件的 API 稳定后补充, 届时再加入侧栏与目录; [工具](util) 页的表把 util.class / className / getClassName 改标为不适用 (需要 Java 对象).

2026-10-30 插件契约导出与识别结果对象 (宿主 api-coverage 路线图 P5.2c): 宿主运行时覆盖矩阵 (宿主 e50f26694) 新增 110 行: 3-Block Compose 组件目录中的 55 个组件函数 compose.<组件名>, compose.modifier() 修饰链的 20 个修饰符 (ComposeModifier) 与节点的 8 个快捷属性访问器 (ComposeNode), 名称由宿主 plugin-api/compose-ui-api 的组件目录静态读取; 以及 ocr.detect 系列返回的 OcrResult (5 个成员) 与 barcode / qrcode 的 detect 系列返回的 WrappedBarcode (22 个成员). [OcrResult](dataTypes#ocrresult) 补 text 与 compareTo 并把 confidence 标为 number, [ComposeNode](composeNodeType#快捷属性访问器) 补八个快捷属性的标题; [ComposeModifier](composeModifierType) 与 [ComposeNode](composeNodeType) 两页新增运行时支持表, [Compose](compose), [OCR](ocr) 与 [条码](barcode) 页的表按矩阵重新生成. Node.js 与 Bun 的节点没有快捷属性访问器 (只在 props 中接受这些名称), 这 8 项在两个运行时记为待补. TS 声明 (6c93f5d) 补 Ocr.Result 与 Barcode.Result 的成员, Ace 捆绑副本与补全索引同步 (Ace cd6f5f6). AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-30 Node.js 执行时限 (宿主 api-coverage Q119 / Q126): [运行时 API](runtimeApis#执行方式) 写明 Node.js 脚本与项目默认不限执行时长, node.timeoutMs 预算的计时范围与超时错误码, 以及输出逐段转发; WebView 等待一节改为只对设置了预算的项目提示留足时间.

2026-10-29 运行时自有接口 (宿主 api-coverage 路线图 P5.2b): [运行时 API](runtimeApis#运行时自有接口) 新增一节, 按组表格列出 Node.js 插件 12 组 113 条, Bun 插件 12 条与 QuickJS 插件 7 条没有对应宿主模块的入口, 写明签名, 说明, 运行时与最低插件版本 (按各插件版本最后一个提交的声明与源码判定). 这些入口不进运行时覆盖矩阵, 由宿主 PLUGIN-APIS.md 的附表跟踪. Node.js 的 worker_threads (含 WorkerPool, policy, nativeAvailable 与 diagnostics) 补上类型声明 (Node 插件 9e6e1a32, TS 声明 baf2100) 并同步到 Ace 捆绑副本; QuickJS 不设类型声明与 Ace 补全组.

2026-10-29 语言运行时 API (宿主 api-coverage 路线图 P5.2d): 新增 [Python 运行时](pythonRuntime), [Java 运行时](javaRuntime), [Kotlin 运行时](kotlinRuntime) 与 [Lua 运行时](luaRuntime) 四页, 覆盖 Python Runtime 0.5.5 的 autojs6 包 (46 个函数, 54 个常量, 10 个异常类), Java Runtime 0.8.4-m9 的 JVM Entry API 4 (7 个类型, 17 个方法), Kotlin Runtime 0.7.3-m10 的 Entry API 2 (6 个类型, 13 个方法) 与 Lua Runtime 0.1.3-rc.2 的 autojs 模块 (11 个函数与只读的 arguments). 这些 API 不进运行时覆盖矩阵, 页面没有运行时支持表; 宿主新增静态门禁 `tools/api-coverage/language_runtimes.py`, 把四页的标题与表格同插件源码 (Python 各模块的 `__all__`, 插件冻结的 jvm-source-api.aar, Lua 的 install_autojs_module) 逐项比对, Python 还比对参数名与默认值, JVM 比对参数个数. [AutoJs4 运行时](autojs4Runtime) 补充 "上游 API 与差异指引": 上游约 180 个名称不在本站覆盖范围内, 改为指向 AutoJs4-Documentation 与对照模式. 依据为各插件源码与 README, 插件仓库未改动. AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 Bun 文件与数据族运行时支持表 (宿主 api-coverage 路线图 P4.2b): [颜色](color), [Color](colorType), [文件](files), [压缩文件](zip), [存储](storages), [Storage](storageType), [电子书对象](epubBookType), [MIME](mime), [记录器](recorder) 与 [全局对象](global) 十页表格的 Bun 列按宿主运行时覆盖矩阵 (宿主 6ce328d3d) 重新生成. Bun 插件 (91ab205) 的 host client 用与 Node.js 相同的共享 JS 核心提供 colors / Color, files 的路径函数与 open / toFile, zip, mime 与 recorder, 全局 dayjs / pangu / cheerio / i18n 随插件安装包提供; files 原型成员经 files.control 由宿主执行, storages.names / all 与 Storage#size 经 storage.control, EpubBook#toString 经 epub.control; zip / Zip 与 colors.toColorStateList / setPaintColor / extract 经 java.interop. colors.theme, gallery 与 files.batchRename 待宿主桥接 (P4.5).

2026-10-29 Node.js 应用与 shell 族运行时支持表 (宿主 api-coverage 路线图 P3.1a / P4.1a): [通用应用](app), [Shell](shell), [Shizuku](shizuku) 与 [ShellProcess](shellProcessType) 四页的表按宿主运行时覆盖矩阵 (宿主 2780f3e3c) 重新生成. Node.js 插件 (5afd8b02 / 30f05398) 在主线程与 Worker 中用同一工厂提供 app (Worker 新增), 双开辅助函数 (复用 shell / shell.root / shell.shizuku 声明, 缺声明时 reject), shell 与 shizuku 的 Rhino 成员, 全局按键与手势函数以及 ShellProcess 成员; Bun 插件 (1253024) 同步. app.autojs 随 autojs 模块 (P3.1b) 待补.

2026-10-29 语音 (Speech) 增补: 离线分析 speech.diarize (说话人分离, 可选 identify 按已注册声纹认人), speech.detectLanguage (语种识别, 语音窗口投票) 与 speech.tag (音频标签, AudioSet 527 个英文标签, 可选 timeline) 及其 Async 形态, 新增 "离线分析" 一节 (文件规则, onProgress 进度, 10 分钟进度时限, 排队与取消), 三组选项与结果对象, features 的 `diarization` / `languageId` / `audioTagging`, AUDIO_TOO_SHORT 的新用法与新的上限; 模型类别增加 `speaker`, `segment`, `langid` 与 `tagger` (speech 页的模型目录, setDefault / getDefault / 过滤条件, 以及 [SpeechModelInfo](speechModelInfoType) 的 kind, modelType 与 languages). 依据为 AutoJs6 源码 (宿主本地提交 f3c4443bf: speech 模块, SpeechScriptArguments, SpeechBundles 与语音插件契约 v2 的 "Offline analyses" 一节), 3-Macaw Speech 路线图 D144 - D155 与 AutoJs6-Shared-Assets 的待签名目录 v3; 3-Macaw Speech 1.3.0 与 AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 Node.js 文件与数据族运行时支持表 (宿主 api-coverage 路线图 P3.2b): [颜色](color), [Color](colorType), [文件](files), [压缩文件](zip), [存储](storages), [Storage](storageType), [媒体信息](mediainfo), [电子书对象](epubBookType), [MIME](mime), [记录器](recorder), [全局对象](global) 与 [工具](util) 十二页的表按宿主运行时覆盖矩阵 (宿主 0a39eeb3f) 重新生成. Node.js 插件 (b92e7a99) 在主线程与 Worker 中提供 colors / Color, files (含全局 open), zip, mime 与 recorder (共享 JS 核心), storages / Storage (含 names / all 与 size) 与 mediainfo; 全局对象的 dayjs / pangu / cheerio / i18n 随插件内嵌, Worker 的 axios 经主线程转发; colors.theme, gallery 与 files.batchRename 待宿主桥接 (P3.5). 运行时支持表新增排除理由 "宿主已废弃" (util.toRegularAndCall / toRegularAndApply). [语音](speech) 页的表随宿主新增的 speech.diarize / detectLanguage / tag 补上对应行 (待补).

2026-10-29 脚本库 (Bundled Libraries) 新增: 覆盖 Bundled Libraries 插件 1.0.0 (最低 AutoJs6 构建 5935) 收录的 13 个脚本库 (axios, cheerio, dayjs, i18n, pangu, lodash 与七个 Node.js 兼容模块), 安装与逐库开关, 以及插件不可用时 `require` 与全局对象读取抛出的 `MODULE_NOT_FOUND` 错误 (library 与五种 reason). [模块](modules), [全局对象](global), [国际化](i18n), [文本间距](pangu), [插件](plugins) 与 [术语](glossaries) 页改为说明这些库由插件提供. 依据为 AutoJs6 源码 (宿主 augment 路线图 T11 / P5.2, PluginModuleScriptProvider 与 ScriptModulePluginState) 与插件仓库的 script-modules.json; AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 运行时支持表全量插入 (宿主 api-coverage 路线图 P2.5): 宿主运行时覆盖矩阵 (宿主 72064c1a8) 中每个模块与返回对象的第一个文档页都有 "运行时支持" 表, 共 83 页 (此前已有 13 页, 本次新增 70 页, [全局对象](global) 页的表并入 species), 覆盖 69 个模块的 1582 项与 43 种返回对象的 1248 项成员. 表格由 `generator/runtime-support.js` 生成, 不手改; 宿主 `check.py --docs-support` 现在要求每个模块与返回对象都有表, 并已接入宿主 CI. 同时更正 [应用枚举类](appType) 的 openSettings 为 launchSettings, 补充 [颜色](color) 的 rgba / hsva / hsla (components, alpha) 重载. 矩阵记录的是已声明的入口, 不代表这些入口已在公开发布的插件版本中提供; AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 Bun JS 工具族运行时支持表 (宿主 api-coverage 路线图 P4.2a): [拼音](pinyin) 页顶部新增 "运行时支持" 表, [工具](util), [全局对象](global), [标准化](s13n), [单位转换](cvt), [格式化](fmt), [Jsox](jsox), [Mathx](mathx), [Arrayx](arrayx) 与 [Numberx](numberx) 九页的表按宿主运行时覆盖矩阵 (宿主 10c844a1f) 重新生成. Bun 插件 (976312d) 的客户端现在通过 host.util, host.species, host.global, host.s13n, host.cvt / host.fmt 与 host.jsox (mathx / arrayx / numberx) 在本地提供这些模块 (与 Node.js 插件共用实现, 不需授权), 需要 Java 对象的成员经 java.interop 授权; host.pinyin 增加 STYLE_* / MODE_* 常量. dayjs / pangu / cheerio / i18n / axios 等全局库仍为待补. 矩阵记录的是已声明的入口, 不代表这些入口已在公开发布的插件版本中提供.

2026-10-29 JS 工具族运行时支持表 (宿主 api-coverage 路线图 P3.2a): [工具](util), [全局对象](global), [标准化](s13n), [单位转换](cvt), [格式化](fmt), [Jsox](jsox), [Mathx](mathx), [Arrayx](arrayx) 与 [Numberx](numberx) 九页顶部新增 "运行时支持" 表, 由 `generator/runtime-support.js` 根据宿主运行时覆盖矩阵 (宿主 3ebafb50e) 生成. Node.js 插件 (748ba995) 的主线程与 Worker 现在通过 autojs6:util, species, autojs6:global, s13n, fmt / cvt, jsox 与 jsox.mathx / arrayx / numberx 提供这些模块, 实现与 Rhino 逐例对照 (523 例); dayjs / pangu / cheerio / i18n 等仍为待补. 矩阵记录的是已声明的入口, 不代表这些入口已在公开发布的插件版本中提供.

2026-10-29 返回对象与模块原型成员补齐 (宿主 api-coverage 路线图 P2.3): 宿主名称级门禁现在也检查返回对象 (如 Dialog, TimedTask, UiObject) 与 22 个以 Java 对象为原型的模块 (如 files, events, device) 的成员. 本次补上门禁列出的缺失条目: Java / Android 转发成员与属性读写方法写成对象小节内的成员表 (Dialog 的 76 个方法, TimedTask / IntentTask, ThemeColor, Mat, Flow 的事件等待步骤), 其余写成独立条目 (ScriptExecution, ScriptEngine, UiObject, UiObjectCollection, UiSelector, Color, ZIP 对象, 悬浮窗, 文本文件, MatchingResult, crypto.fromHex, events 的两个 remove*Observer, util.class / getClassName / className). 系统回调, 宿主生命周期与调度等不属于脚本 API 的 Java 成员不写入文档 (宿主 returned-objects.json 的 excludeNote 说明了原因). 选择器的 contentValid 在 AutoJs6 中不存在, 条目改为实际提供的 contentInvalid. 运行时支持表生成器计入原型成员, 并支持返回对象: 类型页的标记块以 "对象名#" 为根, 模块页在表下列出本页说明的返回对象; image 与 files 两页已重新生成, 其余页面的标记块在 P2.5 统一插入. 依据为 AutoJs6 源码 (JsDialog, TimedTask, JavaScriptEngine, ScriptExecution, UiObject 等) 与 TypeScript 声明. AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 API 条目补齐 (宿主 api-coverage 路线图 P2.1): 宿主名称级门禁 `tools/api-coverage/check.py` 列出的 95 个 "仅被提及" 的导出名称 (正文, 表格或列表里出现, 没有独立标题) 中的 94 个补为独立条目, 每项有标题, 签名与示例; 余下的 util.__assignFunctions__ 已有标题 (名称按 Markdown 转义书写), 改由门禁在匹配前去掉转义后识别. 补齐的条目包括 mail 的 48 个转发方法 (同步与 Async 形态, 含此前只被 providers.get 的标题顺带匹配的 mail.get), flow 的 15 个工具集起点与 4 个事件等待起点, flow 与全局的别名 (waitAsync, wait.async, clickWait, clickBoundsWait, clickWhenStable, clickBoundsWhenStable, waitForGone, 以及 flow.delay), tts 的 7 个别名, 全小写的 toast 别名 5 个, Mathx.random 与 Mathx.randFloat, automator.headsethook. 别名条目放在正式条目的同一节内, 链接仍指向正式条目. 签名依据 AutoJs6 源码 (FlowModule, ToolkitArgs, MathxModule, AutomatorModule) 与 TypeScript 声明. AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 语音 (Speech) 增补: speech.speaker 说话人识别 (注册 enroll, 验证 verify, 辨认 identify 及其 Async 形态, list 与 remove), 写明录音与名字的上限, 同名注册的合并与 replace, 默认阈值与 topK, 以及新错误代码 SPEAKER_NOT_FOUND / AUDIO_TOO_SHORT; capabilities 的 features 增加 `speaker`, contractVersion 说明契约版本 2. 依据为 AutoJs6 源码 (speech 模块与语音插件契约 v2) 与 3-Macaw Speech 路线图 D132 - D138; 3-Macaw Speech 1.3.0 与 AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-29 选择器 (UiSelector) 增补: normalize (文本规范化的五个选项与作用规则) 与 prefer (多候选偏好的六个键与比较规则) 两个配置器; findOnce / findOne / untilFindOne 与 pickup 单个结果的命中刷新, exists / find / findOnce(index) 不刷新; findOne(timeout) 的事件辅助轮询与精确 id 快路径; pickup / detect 在筛选之前检查全部参数, 结果参数只能调用节点方法注册表中的方法. 数据类型页的 UiObjectInvokable 列出可调用方法 (由宿主 tools/selector/registry_export.py 从注册表生成, 206 个名称), PickupResult 补齐 `##` / `$$` / `..` 与数组形式; 自动化页补充 auto.setFlags 的 `!` 前缀与默认标志, 标志 noFastPath / noRefreshOnHit, auto.clearFlags, auto.explain 的罗盘与结果参数及新字段, auto.stats 的 queries.refinds 与 fastPath. 依据为 AutoJs6 源码 (选择器路线图 P2 / P3, 宿主提交至 8bcb9969f) 与 JVM 测试. AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-25 运行时支持表试点: [图像](image), [文件](files) 与 [流程](flow) 三页顶部新增 "运行时支持" 表, 列出 Rhino, Node.js 主线程, Node.js Worker 与 Bun 的入口, 各状态的 API 数, Bun 所需授权, 以及入口, 状态或授权与同列多数不同的差异项. 表格由新生成器 `generator/runtime-support.js` 根据 AutoJs6 运行时覆盖矩阵 (宿主 api-coverage 路线图 P0.5, 2026-10-25 本地矩阵) 生成, 不手改; 其余模块页在 P2.5 统一插入. 矩阵记录的是已声明的入口, 不代表这些入口已在公开发布的插件版本中提供.

2026-10-24 内存 (Memory) 增补: snapshot 的 bridgeSessions (Node.js, Bun, QuickJS, Lua 与 Python 五个插件引擎已结束但未被回收的桥接会话数), collect 同时等待桥接会话被回收, retained 元素的 engine (`rhino` / `node`). 依据为 AutoJs6 源码 (内存路线图第二期 P4.4, 宿主提交 446d2ff42) 与 JVM 测试 MemoryModuleTest / MemoryDiagnosticsCoreTest.

2026-10-24 SQLite 增补: DatabaseCallback#onDowngrade (AutoJs6 6.8.0), 打开时请求的 version 低于现有数据库版本时调用, 在 Android 管理的事务内执行, 抛出异常会回滚降级; 未实现时降级不执行任何操作并保留表与数据 (此前由 Android 默认行为抛出异常). 同步 SQLiteOpenOptions 的版本说明, DatabaseCallback 的说明与示例. 依据为宿主 core/database/Database.java (宿主提交 e03d82e0f) 与 2026-10-24 在临时 AVD (Android 7.0 与 15) 上的设备用例 (宿主 tools/db-downgrade/sqlite_ondowngrade.py). AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-22 应用设置 (Settings) 增补: settings.export 与 settings.categories, 脚本可将 AutoJs6 设置导出为与导出向导格式相同的设置归档 (不含凭据), 并列出分类及条目数. 说明默认位置与文件名, 分类选择, skipped 原因及不能在 UI 线程调用的限制.

2026-10-22: Node.js/Bun/Worker ai.agent 提供九个根方法, 异步 AgentRun 控制与事件, 注册脚本上下文和结果回传. Node ai.agent 与 Bun agent.control 使用独立授权; 打包应用通过已安装的 AutoJs6 宿主执行任务, 需明确应用授权且只查询自己的任务. Promise 签名, detached 生命周期与撤销行为见 AI 和 Runtime APIs. 此项为本地开发版本, 不表示公开发布.

2026-10-21 内存 (Memory) 新增: 覆盖 AutoJs6 6.8.0 的 memory 全局对象 (内存路线图 P5), 包括 snapshot 的 13 个读数, collect 的强制回收与超时 (0 到 60000 毫秒), retained 列出的已结束未回收的脚本运行时与结束方式, dumpHeap 的路径解析, 默认文件名与正式版本的 "允许脚本导出 hprof" 开关, 以及 watch 与 LeakCanary 的关系. 依据为 AutoJs6 源码 (宿主提交 715801d0a), JVM 测试 MemoryModuleTest 与 2026-10-21 在 OPD2413 (Android 15) 上的真机核对. 同时补全 WebSocket#exitOnClose 的说明与脚本结束时的连接处理.

2026-10-21: Node.js/Bun/Worker Flow 补齐高级点击, 滚动, 输入, 采集与四种系统事件等待, 覆盖全部 52 个已注册根方法名称. 事件 ready, flow.control 授权, 快照重定位及 Rhino 剩余差异见 Runtime APIs. 此项描述本地开发版本, 不表示公开发布.

2026-10-21: Node.js/Bun/Worker mail 接口提供 52 个根方法名与 providers/accounts 的 5 个方法, 覆盖 IMAP/SMTP/POP3, 邮件与附件, 监听, 令牌回调和清理. 运行时 Promise 契约, mail.control 授权及打包应用只能使用显式凭据的边界见 Runtime APIs. 此项为本地开发版本, 不表示公开发布.

2026-10-21: Node.js/Bun/Worker EPUB 接口提供全部 20 个已注册根方法名, 书籍读取/资源导出/搜索/批注及阅读器会话与事件. Promise 签名, 图片字节返回, epub.control 独立授权和独立签名打包入口见 Runtime APIs. 此项描述本地开发版本, 不表示公开发布.

2026-10-20: Node.js/Bun/Worker speech 接口补齐识别, VAD, 听写与唤醒会话, 模型目录/安装/导入/默认值, 合成, 分段 PCM, 取消及客户端清理; 运行时异步签名与独立授权见 Runtime APIs. 此项描述本地开发版本, 不表示公开发布.

2026-10-20 语音 (Speech) 补齐: 按 3-Macaw Speech 插件 1.0.0 (开发中) 与 AutoJs6 6.8.0 本地源码重写 speech 页面, 覆盖准备工作与麦克风授权, 模型目录 (目录版本 1 的 11 个模型) 与许可接受规则, 默认模型, 后台收音与插件唯一的麦克风, 唤醒会话被插件自己的听写入口临时接管, 全部方法的签名, 标签与失败条件, 各类选项, 返回对象, 错误代码与上限, 以及插件的系统入口 (系统 TTS 引擎, 系统语音输入, 数字助理, VOICE_COMMAND 入口契约, 系统识别服务); 新增 [SpeechSession](speechSessionType), [SpeechWakeSession](speechWakeSessionType), [SpeechRecognitionResult](speechRecognitionResultType) 与 [SpeechModelInfo](speechModelInfoType) 页面; [TTS](tts) 增加 "使用 3-Macaw Speech 引擎" 一节 (语音名称, 语言可用性, speech.speak 的语音选择); [Plugins](plugins) 增加提供脚本模块的插件列表. 依据为宿主 speech 模块与协议文档 docs/dev/speech-plugin-protocol-v1.md (宿主本地提交, 至 11f75efbe) 与插件源码 (b3489b0); 插件 1.0.0 与对应的 AutoJs6 6.8.0 尚未发布, 此条不表示官方发布.

2026-10-20 Java 回调, 子类生成和 JAR/DEX 加载已同步到 Node.js, Bun 及 Worker 文档.

2026-10-20 Node.js/Bun/Worker 的 Java/Android 对象互操作, 精确数值, 数组及主线程调用文档已同步.

2026-10-19 Node.js/Bun/Worker 的 Android 对象辅助接口, 日历和 IntentTask 调度文档已同步.

2026-10-19 Bun 与 Node.js Worker 的设备控制, 对话框及独立生命周期文档已同步.

2026-10-19 Bun 与 Node.js Worker 的事件订阅, 通知发送及独立生命周期文档已同步.

2026-10-19 Bun 宿主 Shell 与 Node.js/Worker 的流式 Shell, Shizuku 授权, 进程生命周期接口已同步.

2026-10-19 已对齐 shell/shizuku 进程接口的声明与 Ace 提示, 包含 Shell.Process 返回对象, 事件参数和管道 Shell 构造器.

2026-10-19 Bun 传感器与 Node.js Worker 的采样, 订阅和取消清理接口已同步.

2026-10-19 Bun database/sqlite 与 Node.js Worker 数据库接口, 参数类型, 事务和连接生命周期已同步.

2026-10-19 Bun 宿主文件与命名持久化存储的公开接口, 独立授权, 异步返回值及运行边界已同步.

2026-10-19 Shell 流式进程: 新增 shell.spawn / shizuku.spawn 与 [ShellProcess](shellProcessType) 页面 (逐行读取, output/errorOutput/exit 事件, stdin 写入, 限时等待, 结束进程树, 脚本退出清理), ShellOptions (root, adb, pty, env, cwd, cmd) 与伪终端的输出缓冲说明, Shell 的选项与命令构造方法 (兼容 Auto.js Pro) 及其流方法, execForResult, 按标记分割的 execAndWaitFor, $shell.setDefaultOptions / checkAccess / isRootAvailable, shell 函数与 ShellArguments 的 adb 选项, 以及全局兼容函数改走 Shizuku 的条件. 依据为宿主提交 2ea2fa85b 与 e2b470422, 以及 2026-10-19 在 Sony XQ-AT72 (Android 12, Shizuku 为 shell), G8441 (Android 9, Magisk, Shizuku 为 root), XQ-DQ72 (Android 13, KernelSU, Shizuku 为 root) 上的 tools/shell-stream 设备检查与 getevent 触摸测试.

2026-10-19 Bun 无障碍, 应用操作及剪贴板的公开接口, 授权与运行条件已同步.

2026-10-18 WebView 屏幕共享适配, 后台网页录音与原生后台摄像头录像的入口, 类型和平台限制已同步.

2026-10-18 WebView 流式媒体: 等待网页 Promise, 显式请求 Android 摄像头/麦克风权限, 录制分片读取及 Worker 生命周期说明已同步.

2026-10-18 WebView 媒体捕获: Node.js/Bun/Worker 支持系统视频拍摄和前台 AAC/M4A 录音, 可选时长/大小/等待时限, 并同步原生授权, 取消及临时文件生命周期说明.

2026-10-18 WebView 文件能力: Node.js/Bun/Worker 增加完整照片捕获, SAF 保存和目录选择, 文档字节读取, blob/data 下载及所选目标输出. 运行条件, 授权生命周期和任务标识说明已同步.

2026-10-18 Node.js/Bun WebView 客户端: 补充下载任务, 系统文件选择, WebViewClient/WebChromeClient 回调, 同步导航/资源规则与异步答复语义. 主线程/Worker, 声明, Ace 和打包 Runtime Kit 同步; 实机范围见宿主 runtime-webview-callbacks-2026-10-18 报告.

2026-10-18 Node.js/Bun 原生 UI 组件: 补充 WebView 的页面加载, JavaScript 返回值与生命周期, Drawer 侧栏, Toolbar 导航/菜单和 ViewPager 页面操作. 同步主线程/Worker 接口, XML 提示和打包 Runtime Kit; 真机验收范围见宿主本批报告.

2026-10-17 Bun 录屏音频 / 并行截图: screenRecorder 的 audio 选项提供 none, microphone, playback 和 mixed, 同步独立音频授权, Android 权限与来源应用捕获策略, AAC 元数据和录制期间 captureScreen 的尺寸契约. Android 13/15 真机已验证真实麦克风/播放/混合音轨, 来源禁止捕获, 四象限截图和旋转后的帧分发. 类型声明与 Ace 的音源取值提示同步, 不表示绕过 Android 音频隐私或捕获限制.

2026-10-17 Bun 视频 / Worker 常用 API: 补充 screenRecorder 的无声 MP4 编码, 独立文件输出授权, 固定尺寸, 停止/取消和退出清理; Worker 补齐 pinyin, pinyin4j, 控制台及坐标换算. Android 13 Redmi 与 Android 15 小米已验证录制旋转, 文件轨道/时长/解码像素及 Worker 的三种执行方式和三组基数. 数字拼音常量在宿主中的解析问题已修正. 配套类型和 Ace 提示同步, 本条不表示音频录制或全部 Rhino API 已覆盖.

2026-10-17 Bun 截图 / Node.js Worker: 补充 Bun 独立截图授权, 系统同意, 超时/取消及图像句柄生命周期; Worker 支持 OpenCC 和图像模块的 CJS/ESM/嵌套调用及二进制数据. Android 13 Redmi 与 Android 15 小米真机已验证授权等待, 横竖屏像素, 固定尺寸, 停止/重新申请和取消清理. 本条对应配套开发源码, 不表示公开发行或全部 Worker 高级模块覆盖.

2026-10-17 OpenCC / 图像运行时接口: 补齐 Node.js 和 Bun 的 32 种 OpenCC 转换及常用图像操作, 说明异步句柄, ARGB32 / RGBA, Bun 独立文件授权和 JSON 上限. CJS, ESM 与 Bun 的转换, 像素, 变换, 编码及权限边界已在 Sony XQ-DQ72 (API 33) 真机验证. 本条对应配套开发源码, 不表示公开发行或 Rhino 全量图像 API 覆盖.

2026-10-17 Speech: 补齐当前 Rhino `speech` / `$speech` 及嵌套 `speech.models` 的全部显式入口, 同步会话, 事件, 结果与选项声明. 修复覆盖提取器对内联嵌套挂载的识别, 不把 Rhino Speech 误列为 Node/Bun 能力. 此项验证为源码契约, 类型和补全检查, 不表示新增模型或音频真机运行验证.

2026-10-17 运行时 API: 新增 Node.js / Bun 的独立 API 入口, 异步拼音, 宿主控制台与实时坐标换算说明, 同步类型声明和 Ace 的运行时隔离, Worker / 原生 CLI 限制以及 JSOX 提示边界. 文档对应本轮配套源码, 不表示旧插件或公开发行版本已具备这些能力.

2026-10-16 Android XML 属性 (UI Android Attributes): 新增页面, 说明原生 Android XML 布局中属性的应用顺序 (处理器, 创建期属性, 公开方法, 布局参数), 取值转换与书写顺序, 不支持与未知属性的跳过与警告, 命名空间与 AppCompat 别名, Material 组件的主题补齐, ConstraintLayout 辅助类, 以及 110 个视图类与 11 个容器的属性表 (由 AutoJs6 的 .python/generate_android_attrs.py --docs 从属性表与 API 37 覆盖矩阵生成, 勿手改). [UI](ui) 新增 "工程资源" 一节 (res 目录位置, 资源类型, vector 矢量图, 限定符目录与选取规则, 样式与主题), 修订 "布局转换模式"; [UI Attributes](uiAttributes) 补充 RelativeLayout 的 layout_toStartOf / layout_toEndOf / layout_alignBaseline, scrollbars 与 requiresFadingEdge 的 none 及关闭语义, 修正 style 的查找范围. 依据为 AutoJs6 6.8.0 本地提交 (宿主路线图 docs/dev/android-xml-attributes-roadmap.md A1 - A9) 与 2026-10-16 在 API 24 / 30 / 33 / 35 / 37 模拟器上的设备测试, 此条不表示官方发布.

2026-10-15 文件 (Files) 批量重命名: 新增 files.batchRename 条目组 (由 Batch Rename 插件提供), 覆盖 plan, apply, undo, history, isAvailable 及异步形态, 选项与替换变量 (计数器, 日期时间, 随机值), 冲突策略, 方案, 结果, 撤销结果与历史对象, 以及 BatchRenameError 错误代码. 依据为 AutoJs6 6.8.0 源码 (files.batchRename 与宿主执行器), Batch Rename 插件的引擎源码, 以及 2026-10-15 在 OnePlus OPD2413 (API 35) 上运行全部示例的结果.

2026-10-15 相册 (Gallery) 新增: 覆盖 3-Maple Image 插件 (3.4.0 及以上) 提供的 gallery 全局对象, 包括选图 (pick, 单选 / 多选, maxCount, mimeTypes, 返回的图片对象与权限处理), 查看器 (view / viewAsync 与 GalleryViewSession 的属性, close 与事件), 编辑 (edit 的输出位置, overwrite 与保存对话框初始值), 无界面转换 (convert 的格式, 质量, 无损, 目标大小, 尺寸模式, 背景色与 EXIF 选项), 可用性探测, 文件由 AutoJs6 读写的边界, 以及 GalleryError 错误代码与各项上限. 依据为 AutoJs6 6.8.0 源码 (宿主提交 902141102), JVM 测试, 插件提交 835bee9 与 2026-10-15 在 API 30 / API 24 模拟器上的插件契约测试; 插件 3.4.0 尚未发布, 此条不表示官方发布.

2026-10-15 API 覆盖核查补齐: 根据当前 Augmentable 注册与原型实现补充 Files 的继承成员, RootAutomator 构造和实例方法, auto.waitFor 超时, 颜色分量与 Java float[] 结果容器重载, WebView 上下文, Numberx.parseFloat 可选基数, Console 数组颜色与无参构建, flow.of 无参起点. 校正 appendBytes 和 RootAutomator.swipe 参数, cX/cY/cXy/cYx 的统一显式模式, 三参数形式, 有限数值和基数校验, 交叉比例 width/height 与横屏行为. 同时说明基数 setter 的整数转换, 以及 setScaleBases 失败时不修改或占用任一方向的行为. 核查覆盖成员名称和本轮确认的调用形式, 不据此宣称全部运行条件或设备行为已完成验证.

2026-10-13 3-Block Compose 设计器 (Compose Designer): 新增插件设计器说明页, 覆盖设计器的三个入口 (启动器, AutoJs6 编辑器菜单, 文件管理器), 私有目录工程与导入 / 导出 / 外部文档 / 草稿 / 外部修改规则, 编辑页各区域与属性三态, 只解释顶层 compose.state 声明与唯一挂载调用的脚本子集及拒绝打开的情形, 固定生成格式与往返不动点, 四个去向与 AutoJs6 编辑器的反向交接, 以及不运行脚本, 弹层卡片化, Image / AndroidView 占位等限制. 页面不是脚本 API. 需要 3-Block Compose 1.2.0 本地开发预览; 编辑器菜单入口需要宿主提交 db7e6a1734 之后的 AutoJs6 6.8.0 构建; 插件仓库尚未发布, 此条不表示官方发布. 同日 [3-Block Compose](compose) 模块页开头的适用版本由 1.1.0 改为 1.2.0 本地开发预览, 与正文的 TSX 可用条件一致. 设计器页的编辑页一节补充横竖屏布局: 竖屏画布在上, 横屏或平板上画布在左. 其后设计器页按 3-Block Compose 1.3.0 本地开发预览更新: 画布拖放按容器排列方向显示插入线并放到指针位置, 修饰链拖动排序, 打开状态的弹层画在画布内 (不再是内联卡片), Image 的 @drawable 与按工程选择的图片目录, AndroidView 保留尺寸并显示 view 源码的占位, 导入来源的写回与重新导入, 每次编辑只重组变化的节点; 新增 "预览状态与交互预览" 一节, 说明状态面板, 交互预览中会回写预览值的控件, 以及与真实运行的差异 (不执行事件处理函数与渲染函数, 表达式不随预览值重算, 预览值不写回脚本). 再其后按 1.4.0 本地开发预览新增 "TSX 工程" 一节: 新建或导入 .tsx 工程, 经 TypeScript Engine 0.7.0 或更高版本的语法树解析服务读取 (不做类型检查, 不编译, 不执行), JSX 中可识别的标签, 属性, 文本与 Fragment, 按源码保留与拒绝打开的写法, TSX 生成格式, TypeScript 语法的事件函数检查, 以工程文件运行, 以及缺少 TypeScript Engine 时的只读打开; 入口, 工程与文件, 去向与限制各节同步注明 .tsx.

2026-10-12 AutoJs4 运行时对照模式: 补充 "使用 AutoJs4 运行并对照" 的两次运行流程, 起止行与前缀的剔除规则, 结果页的摘要, 差异标记与 issue 模板复制, 以及 120 秒超时和不稳定输出的判读提示. 需要宿主 6.8.0 开发版 (对照功能提交后的构建) 与 AutoJs4 Runtime 1.0.0; 在 XQ-AT72 (Android 12) 上验证结果页.

2026-10-12 AutoJs4 运行时 (AutoJs4 Runtime): 新增插件说明页, 覆盖 AutoJs4 Runtime 插件的用途 (以 Auto.js 4.1.1 Alpha2 引擎对照运行结果), 安装与独立权限, 文件管理器 "使用 AutoJs4 运行" 对 .js / .auto / 项目文件夹的入口, 日志前缀与任务停止, 运行限制及差异反馈方式. 页面不是脚本 API, 不新增全局对象. 需要宿主 6.8.0 / 5334 与 AutoJs4 Runtime 插件; 插件仓库尚未发布, 此条不表示官方发布.

2026-10-12 Device Android ID 重载: 补充 device.getAndroidId(useSystemId), 无参/false 的应用 ID 语义, Android 8.0+ 上 Shizuku 优先与 Root 后备的系统值读取, 运行应用所属 Android 用户范围, 权限或读取失败抛出异常, 以及旧系统忽略参数的行为.

2026-10-08 Compose UI F6 本地配套: 补充 compose.memo 的渲染期调用限制, 渲染函数与外层片段作用域, key 或调用次序匹配, 函数字面量来源, 依赖值与 state 版本比较, 失败帧/拒绝帧的记录规则, 256 项依赖及每次渲染 5000 次调用上限, 并在 state 与 render 节提示大型树的局部更新用法. 需要宿主 6.8.0 / 5323, 不改变 Compose UI 插件要求. 源码与设备验证, 全站生成及离线同步以统一交付记录为准, 此条不表示官方发布.

2026-10-07 Compose UI F4 本地配套: 补充契约 V2 追加的 25 个节点, 导航与分段子项限制, 必填插槽, 日期 UTC 语义, 时间/选择/搜索事件, 分页与网格滚动, Tooltip 及下拉刷新. 冻结 V1 和 F2 目录保留, V2 属性和事件表由实际目录单独生成并校验. 本轮源码和设备验证, 全站生成及离线同步以统一交付记录为准, 此条不表示官方发布.

2026-10-07 Compose UI F3 本地配套: 补充 compose.dialog 的独立对话框与底部弹层, alert / bottomSheet 选项, cancelable 的返回键/外部点击/滑动约束, 非 UI 悬浮权限和保活, 共享会话限制及关闭回调. 对话框返回原有 ComposeSession, 支持 TSX 和 AndroidView 内容; dialogs 模块增加双向参阅. 源码和声明的实际验收, 全站生成及离线同步由本轮统一记录, 此条不表示官方发布.

2026-10-07 Compose UI F2 本地配套: 补充 XML `<compose>` 与 `compose.attach`, AndroidView 的实际 View / 同步 Context 工厂, getter 与替换规则, 多容器会话和原有 XML / Compose 直接混域限制. 保留冻结 V1 目录, 互操作属性表单独生成. 配套源码与声明正在本轮验收, 全站生成和离线同步以统一交付记录为准; 此条不表示官方发布.

2026-10-07 Color 感知色彩与主题色控制: 同步宿主 6.8.0 的 OKLab / OKLCH 转换, ensureContrast, harmony, tones, derive, nightVariant, simulate 与 extract, ColorDetectionAlgorithm 新增 oklab, 以及 colors.theme 的主题色读写, 颜色库列表, 智能颜色库激活, 换组与脚本状态. 说明脚本修改的 500 毫秒合并, 历史来源与撤销规则, 示例结果在 API 37 模拟器上逐项核对.

2026-10-04 Compose UI F1 TSX 本地配套: 模块页补充宿主 5319, Compose UI 1.1.0 与 TypeScript Engine 0.6.4 的可用条件, 成员工厂与命名空间标签, Fragment 根/插槽规则, 真实 ref/事件语义及 XML 混域拒绝. 普通 JavaScript 工厂最低宿主 5316 保持不变. 已核对真实声明层与 TypeScript 编译输出; 设备交互验收, 全站生成与离线同步由本轮统一完成, 当前条目不表示官方发布.

2026-10-03 Compose UI V1 参考: 补齐模块, 节点, 响应式状态, 修饰链, 主题, 会话和悬浮窗类型页, 以及 29 个节点组件与 Snackbar 命令说明. 组件表直接投影实际冻结目录的 30 项与 114 个规范属性, 补充输入类型, 快捷属性顺序, 父作用域, 插槽, 事件参数和主题替换/继承边界. 当前仍需匹配的本地宿主构建及 Compose UI 插件, 无 JSX/TSX 或独立 compose.dialog API. 全站生成与离线同步由本轮统一验收, 不据文档源完成度宣称官方发布.

2026-10-03 Compose UI 打包应用: 按实际 APK Builder / INRT 实现补充独立插件依赖, 应用与运行时版本区别, 各应用独立的启用/授权记录, 类型化错误和 XML 提示示例. API 37.1 / 16 KB 页模拟器已验证真实生成的 x86_64 应用在插件已安装/未安装两种条件下的行为, 应用 versionCode 为 1; 同一产物在两种条件下均完成连续启动验证. 完整 API 参考和离线插件同步保留至后续阶段.

2026-10-03 Compose UI 无障碍: 核实 testTag 原样 ID, id/idContains/idMatches 匹配, text/desc 子节点与 Button 点击祖先规则. API 24 x86 与 API 35 x86_64 模拟器使用真实内置无障碍服务和宿主 Rhino 选择器验证通过; 当前为配套宿主的本地预览能力. 本页仅覆盖无障碍与选择器, 完整组件与方法参考仍在补充.

2026-10-02 Installer 来源配置: 同步宿主 5312+ 的 V3 source-profiles 协商, 首个来源/包名前缀匹配规则, 局部默认值及显式覆盖. installer/installReason/packageSource 接受 null 重置, 其他 null 仍拒绝. 说明处理开始快照, 确认与重试边界, 会话级选项, sourceDeleteRequested 和批量共享来源保护. 文档及声明同步不代表远端发布.

2026-10-02 Installer P9 本轮同步: 覆盖宿主 5308+ 的五项高级安装选项, V3 能力协商, optimizing 阶段及 updateOwner/dexopt 观察值, 区分省略与显式 false/none. 说明权限授予, 更新所有权, 手动编译的系统边界, 本地签名门禁, 不可覆盖的包名/共享 UID 黑名单和选中分包的声明权限预览. 本轮不包含按来源配置文件, 不代表插件全部 P9 条目或远端发布完成.

2026-10-02 Installer P8 边界校正: 按最终生产实现补充 Dhizuku 持久默认 API 26-33 与 API 34+ 写前拒绝, Root 独立 system 身份和 user 0 限制, persistent 的 auto 身份筛选及失败不回退. 说明 isDefault 只检查当前解析, persistentConfigured 是宿主 5307 起可解码的本地回执, 不新增脚本状态属性. 区分未确认写入与回滚保证, 设备范围以插件证据为准.

2026-10-02 Installer P8: 同步宿主 5306 的 Dhizuku 授权名称, notification 安装交互, NOTIFICATION_UNAVAILABLE 错误与 setDefault 的 preferred/persistent 模式. 明确 V1/V2 能力协商, Dhizuku API 26+/设备或工作资料所有者/当前用户限制, 不支持的安装标志与保留数据, 通知模式不用于卸载及持久项关闭后的布尔语义. 插件远端发布仍延迟, 设备验收范围由插件路线图独立记录.

2026-10-01 安装器 (Installer): 按宿主源码补充 installer / $installer 的同步, Async 和会话 API, 来源与分包形态, 授权查询, 用户列表, 默认安装器, 结果和错误类型. 明确插件探测, 短等待超时, 来源删除和脚本退出的取消边界; 对应手工声明提供单项与批量结果的类型关联.

2026-09-29 3-Stove Agent 按需连接: 插件中心统一启用状态, 官方首次安装自动启用且尊重后续禁用; run/get 在脚本工作线程等待首次连接, list/presets/catalog 异步连接, status 只读且 detached 不等同于禁用. 去除抽屉开关指引并更新插件名称, 最低宿主和当前观察能力, 保持无开机自启与无任务重放. 无公开方法签名变化.

2026-09-26 AI Agent 1.2.0 开发配套: 同步默认关闭的 mcp 工具组, 服务器和工具选择, 逐服务器风险, Schema 准入, 远端执行与取消边界. 公开 tools 仍为组选择, 不接受令牌或服务器地址, 不新增 JavaScript 方法.

2026-09-26 AI Agent 1.1.0 开发配套: 同步默认关闭的 script_dynamic 工具组, 每份源码单独确认, 私有步骤源码记录与系统文件选择器保存登记脚本的流程. 保留 script 组与动态脚本权限的区别; 模型工具不增加公开 JavaScript 方法.

2026-09-25 AI Agent 1.0.0 发布配套: 核对完整任务 API 的宿主构建要求, 3-Stone AI 模型来源与文本/OCR 观察范围, 补充插件使用说明入口. 无新增 JavaScript 方法或选项字段.

2026-09-24 AI Agent 设置: 同步插件 1.0.0 / 构建号 60 的全局工具组, 默认预算与审慎模式. 区分初始预算和协议硬上限, 明确全局/预设/单次参数交集及入队快照. 无新增 JavaScript 方法或选项字段.

2026-09-24 AI Agent 记忆: 同步插件 1.0.0 / 构建号 57 的逐条确认写入, 作用域隔离, 记忆管理与 JSON 导入/导出; 明确 memory: false 只关闭自动注入, memory 工具组控制查询/提议. 无新增 JavaScript 方法.

2026-09-24 AI Agent 预设: 同步插件 1.0.0 / 构建号 56 的命名预设与默认选择, 入队快照, 模型目录标注, 工具/预算/确认/脚本目录收紧规则, 固定上下文合并及记忆范围. 公开脚本签名与宿主构建要求保持不变.

2026-09-24 AI Agent 任务 API: 同步 run/create/get/list/catalog/presets/status, AgentRun 事件/Promise/join, 脚本归属与 detached, 交互承接方和预算边界; 保留 result/context 执行通道. 对应宿主 6.8.0 / 5293.

2026-09-23 AI Agent 执行通道: 同步 ai.agent.result/context, JSON 结果上限, 显式 null, 独立上下文快照与单文件和项目示例. 任务创建与控制 API 仍未开放.

2026-09-21 电子书 (EPUB) 新增: 覆盖 Readium EPUB Reader 插件提供的 epub 全局对象 (打开书籍, 便捷层, 阅读器会话与可用性探测), EpubBook 的元数据, 目录, 阅读顺序, 正文提取, 封面与资源导出及全文搜索, EpubReaderSession 的事件, 控制方法与阅读偏好, EpubLocator 位置对象, 以及 EpubError 错误代码与各项上限. 依据为 AutoJs6 6.8.0 源码, JVM 测试与 2026-09-21 在 API 33 / API 37 模拟器上的脚本 smoke.

2026-09-20 邮件 (Mail) 新增: 覆盖 Angus Mail 插件提供的 mail 全局对象, MailClient 的收发, 搜索, 附件, 标记, 文件夹与监听方法, MailMessage / MailAttachment / MailAddress / MailSendMessage 对象, MailAccountOptions 账户选项与服务商预设, MailSearchQuery 查询条件, 以及 MailError 错误代码与各项上限. 服务商行为差异按 2026-09-18 至 2026-09-20 的真实账户矩阵记录.

2026-09-16 分支整合: 同步 Console 输入与显示配置, UI 控制台视图, Images 模板与特征匹配, 图像统计和 Color 扩展方法. AI 分支的早期接口说明已由主分支统一插件目标接口覆盖, 合并时保留与当前源码一致的说明. 同步修正图片保存方法的跨页链接并全量生成离线文档与搜索索引.

2026-09-16 Flow 坐标点击与诊断更新: 同步 clickBounds 等待, 延时和工具集系列, maxAttempts 默认 0 表示不限尝试次数, 以及 console.error 自动显示异步任务方法, 文件和行号. 验证依据为源码, Rhino 异常传播单元测试与声明 smoke 检查; 未执行医院应用真机挂号.

2026-09-16 Flow 增量更新: 链式 clickIfExists / clickAny / findAny, whenPresent 可选分支, repeatUntil 有界循环, 集合稳定比较与 snapshot 投影. 明确回调线程, 子流程取消, 错误传播和 stableFor 的实际默认值 0.

2026-09-13 Pangu 增量更新: 覆盖内置 pangu.js 10.1.0 的全局对象, 文本间距处理, 间距检查与运行环境.

本表覆盖 `toc.md` 与 `sidebar.md` 中的全部站内页面. 外部项目链接不计入部署进度.

2026-09-14 打包存储增量更新: QA 补充 `launchConfig.requiresSharedStorage` 默认值, 私有文件与共享路径的适用范围, 拒绝授权, 设置返回, 隐藏桌面入口恢复及开机启动规则. 旧安装迁移和实体机矩阵继续由宿主 SDK 37 Roadmap 跟踪.

2026-09-13 HTTP 增量更新: `isInsecure` / `insecure` 自 6.8.0 起仅对当前请求生效, 常规客户端选项仍可共享; 区分证书信任, CT, ECH 和本地网络权限. 当前验证基于受控 TLS 夹具, 不表示企业代理或真实 ECH 协商已经验收.

2026-09-14 Media3 增量更新: Media 同步音乐前台服务, 单一播放所有权, 工作线程同步准备, 系统媒体控制, 退出清理与打包权限要求. Node 音量桥和 TTS 仍各自保留原有运行条件; 真机可听性及完整定时 / 开机链继续由宿主 Roadmap 跟踪.

2026-09-13 后台音频增量更新: Media / Device 说明 Android 17 运行条件, 静默抑制与可见界面恢复操作; TTS 区分宿主和实际引擎进程; Settings 区分偏好开关, 服务状态和播放资格. 设备适配证据由宿主 SDK 37 Roadmap 单独维护, 本说明不表示所有定时 / 开机 / TTS 场景已验收.

2026-09-13 Runtime 增量更新: 补充 `requestPermissions` 的本地网络权限名称, Android 17 / targetSdk 37 条件, 异步授权与重试, 原生 Socket / MQTT 异常及插件权限边界.

2026-09-13 Device 增量更新: 补充 `device.pageSize` 的只读数值契约, 字节单位, `$device` 别名及 4 KB / 16 KB 用例.

2026-09-12 OCR 增量更新: 同步动态自动选择, 插件启停热切换, mode/tap 重置规则与单次调用选项.

2026-09-10 MediaInfo 增量更新: 同步流序号, 流计数, InfoKind 与 Complete name 原始路径语义.

本次源码核查基线:

- AutoJs6 版本: `6.8.0 Alpha7`.
- AutoJs6 源码提交: `505ce33d1d75c2cf692253e8dc25926b11fca42c`.
- 核查日期: `2026-07-26`.
- 核查范围: `ScriptRuntime.augment()` 注册表, Augmentable API, 运行时原型对象, `assets/modules` JavaScript 模块, UI 动态布局器及属性处理器.

历史页面最初以 Auto.js 4.1.1 Alpha2 文档为基础. 当前完成度只按上述 AutoJs6 源码基线及可验证行为评估.

标记含义:

- `√` - API 页面已覆盖当前公开成员并具备基础完整度, 或非 API 页面已满足当前用途.
- `> N%` - 已核实内容超过预估比例, 但仍有成员, 类型, 运行条件或说明需要补充.
- `< N%` - 已核实内容少于预估比例.

无法从源码确定预期语义的成员不作猜测, 统一记录在 [Suspicious - 存疑内容](suspicious). 这些已明确隔离的条目不降低其他页面的完成标记.

| 章节 | 部署进度 |
| --- | :---: |
| [Overview - 综述](overview) | √ |
| [About - 关于文档](documentation) | √ |
| [Progress - 文档部署进度](progress) | √ |
| [Changelog - 文档更新日志](changelog) | √ |
| [Manual - AutoJs6 使用手册](manual) | &lt; 10% |
| [Q & A - 疑难解答](qa) | √ |
| [Suspicious - 存疑内容](suspicious) | √ |
| [AI - 人工智能](ai) | √ |
| [App - 通用应用](app) | &gt; 80% |
| [AutoJs6 - 本体应用](autojs) | √ |
| [Automator - 自动化](automator) | &gt; 80% |
| [Barcode - 条码](barcode) | √ |
| [Base64](base64) | √ |
| [Canvas - 画布](canvas) | √ |
| [Color - 颜色](color) | √ |
| [3-Block Compose](compose) | √ |
| [Console - 控制台](console) | √ |
| [Continuation - 续体](continuation) | √ |
| [Converter - 单位转换](cvt) | √ |
| [Crypto - 密文](crypto) | √ |
| [Debugging - 调试](debugging) | √ |
| [Device - 设备](device) | √ |
| [Dialogs - 对话框](dialogs) | &gt; 80% |
| [E4X](e4x) | √ |
| [EPUB - 电子书](epub) | √ |
| [Engines - 引擎](engines) | √ |
| [Events - 事件监听](events) | &gt; 80% |
| [Files - 文件](files) | &gt; 80% |
| [Floaty - 悬浮窗](floaty) | &gt; 70% |
| [Flow - 流程](flow) | √ |
| [Formatter - 格式化](fmt) | √ |
| [Gallery - 相册](gallery) | √ |
| [Global - 全局对象](global) | √ |
| [HTTP](http) | √ |
| [ImGui](imgui) | √ |
| [Images - 图像](image) | √ |
| [Installer - 安装器](installer) | √ |
| [Internationalization - 国际化](i18n) | √ |
| [Jsox - JavaScript 对象扩展](jsox) | √ |
| [Keys - 按键](keys) | √ |
| [Mail - 邮件](mail) | √ |
| [Media - 多媒体](media) | √ |
| [MediaInfo - 媒体信息](mediainfo) | √ |
| [Memory - 内存](memory) | √ |
| [MIME - 媒体类型](mime) | √ |
| [Module - 模块](modules) | √ |
| [Nano ID - 随机 ID](nanoid) | √ |
| [Notice - 消息通知](notice) | √ |
| [OCR - 光学字符识别](ocr) | √ |
| [OpenCC - 中文转换](opencc) | √ |
| [Pangu - 文本间距](pangu) | √ |
| [Pinyin - 拼音](pinyin) | √ |
| [Pinyin4j](pinyin4j) | √ |
| [Plugins - 插件](plugins) | √ |
| [PowerManager - 电源管理](powerManager) | √ |
| [QR Code - 二维码](qrcode) | √ |
| [Recorder - 记录器](recorder) | √ |
| [Sensors - 传感器](sensors) | √ |
| [Settings - 应用设置](settings) | √ |
| [Terminal](terminal) | 已完成 |
| [Shell](shell) | √ |
| [Shizuku](shizuku) | √ |
| [Speech - 语音](speech) | √ |
| [SQLite - 数据库](sqlite) | √ |
| [Standardization - 标准化](s13n) | √ |
| [Storages - 存储](storages) | √ |
| [Sysprops - 系统属性](sysprops) | √ |
| [Tasks - 任务](tasks) | √ |
| [Threads - 线程](threads) | √ |
| [Timers - 定时器](timers) | √ |
| [Toast - 消息浮动框](toast) | √ |
| [TTS - 文本转语音](tts) | √ |
| [UI - 用户界面](ui) | √ |
| [UI Attributes - UI 布局属性](uiAttributes) | √ |
| [UI Android Attributes - Android XML 属性](uiAndroidAttributes) | √ |
| [Util - 工具](util) | √ |
| [Web - 万维网](web) | &gt; 80% |
| [WorkManager - 计划任务兼容接口](workManager) | √ |
| [YOLO - 目标检测](yolo) | √ |
| [Zip - 压缩文件](zip) | √ |
| [UiSelector - 选择器](uiSelectorType) | √ |
| [UiObject - 控件节点](uiObjectType) | √ |
| [UiObjectCollection - 控件集合](uiObjectCollectionType) | √ |
| [UiObjectActions - 控件节点行为](uiObjectActionsType) | √ |
| [ComposeNode - Compose 节点](composeNodeType) | √ |
| [ComposeState - Compose 状态](composeStateType) | √ |
| [ComposeModifier - Compose 修饰链](composeModifierType) | √ |
| [ComposeTheme - Compose 主题](composeThemeType) | √ |
| [ComposeSession - Compose 会话](composeSessionType) | √ |
| [ComposeFloatyWindow - Compose 悬浮窗](composeFloatyWindowType) | √ |
| [Compose 组件目录](composeComponents) | √ |
| [ImguiSession - ImGui 会话](imguiSessionType) | √ |
| [ImguiDrawList - ImGui 绘制列表](imguiDrawListType) | √ |
| [ImguiFloatingButton - ImGui 悬浮按钮](imguiFloatingButtonType) | √ |
| [ImguiComponent - ImGui 高层组件](imguiComponentType) | √ |
| [ImguiDataTable - ImGui 数据表格](imguiDataTableType) | √ |
| [ImguiLogWindow - ImGui 日志窗口](imguiLogWindowType) | √ |
| [ImguiToast - ImGui 短消息](imguiToastType) | √ |
| [ImguiStatsOverlay - ImGui 帧率覆盖层](imguiStatsOverlayType) | √ |
| [ImguiDialog - ImGui 对话框](imguiDialogType) | √ |
| [ImguiDialogPromise - ImGui 对话框 Promise](imguiDialogPromiseType) | √ |
| [ImguiTexture - ImGui 纹理](imguiTextureType) | √ |
| [ImguiSelectionStorage - ImGui 选择存储](imguiSelectionStorageType) | √ |
| [ImguiMultiSelectIO - ImGui 多选结果](imguiMultiSelectIOType) | √ |
| [EpubBook - 电子书对象](epubBookType) | √ |
| [EpubReaderSession - 阅读器会话](epubReaderSessionType) | √ |
| [Flow - 流程对象](flowType) | √ |
| [FlowError - 流程错误](flowErrorType) | √ |
| [GalleryViewSession - 查看器会话](galleryViewSessionType) | √ |
| [MailClient - 邮件客户端](mailClientType) | √ |
| [MailMessage - 邮件消息](mailMessageType) | √ |
| [SpeechSession - 听写会话](speechSessionType) | √ |
| [SpeechWakeSession - 唤醒会话](speechWakeSessionType) | √ |
| [WebSocket](webSocketType) | &gt; 70% |
| [EventEmitter - 事件发射器](eventEmitterType) | √ |
| [ImageWrapper - 包装图像类](imageWrapperType) | √ |
| [App - 应用枚举类](appType) | √ |
| [Color - 颜色类](colorType) | √ |
| [Version - 版本工具类](versionType) | √ |
| [Polyfill - 代码填泥](polyfill) | √ |
| [Arrayx - Array 扩展](arrayx) | √ |
| [Numberx - Number 扩展](numberx) | √ |
| [Mathx - Math 扩展](mathx) | √ |
| [Exceptions - 异常](exceptions) | √ |
| [Intent - 意图](intentType) | &lt; 10% |
| [Runtime - 运行时](runtime) | √ |
| [Context - 上下文](context) | √ |
| [Activity - 活动](activity) | √ |
| [Scripting Java - 脚本化 Java](scriptingJava) | √ |
| [Class Syntax - 类语法](classSyntax) | √ |
| [Async/Await - async/await 与 continuation](asyncAwait) | √ |
| [Android API Level - 安卓 API 级别](apiLevel) | √ |
| [Color Table - 颜色列表](colorTable) | √ |
| [Glossaries - 术语](glossaries) | &gt; 80% |
| [HttpHeader - HTTP 标头](httpHeaderGlossary) | √ |
| [HttpRequestMethods - HTTP 请求方法](httpRequestMethodsGlossary) | √ |
| [MimeType - MIME 类型](mimeTypeGlossary) | √ |
| [NotificationChannel - 通知渠道](notificationChannelGlossary) | √ |
| [Data Types - 数据类型](dataTypes) | &gt; 80% |
| [Omnipotent Types - 全能类型](omniTypes) | √ |
| [Storage - 存储类](storageType) | √ |
| [AndroidBundle](androidBundleType) | √ |
| [AndroidRect](androidRectType) | √ |
| [CryptoCipherOptions](cryptoCipherOptionsType) | √ |
| [CryptoKey](cryptoKeyType) | √ |
| [CryptoKeyPair](cryptoKeyPairType) | √ |
| [ConsoleBuildOptions](consoleBuildOptionsType) | √ |
| [EpubLocator](epubLocatorType) | √ |
| [HttpRequestBuilderOptions](httpRequestBuilderOptionsType) | √ |
| [HttpRequestHeaders](httpRequestHeadersType) | √ |
| [HttpResponseBody](httpResponseBodyType) | √ |
| [HttpResponseHeaders](httpResponseHeadersType) | √ |
| [HttpResponse](httpResponseType) | √ |
| [InjectableWebClient](injectableWebClientType) | √ |
| [InjectableWebView](injectableWebViewType) | √ |
| [MailAccountOptions](mailAccountOptionsType) | √ |
| [MailSearchQuery](mailSearchQueryType) | √ |
| [NoticeOptions](noticeOptionsType) | √ |
| [NoticeChannelOptions](noticeChannelOptionsType) | √ |
| [NoticePresetConfiguration](noticePresetConfigurationType) | √ |
| [NoticeBuilder](noticeBuilderType) | √ |
| [Okhttp3HttpUrl](okhttp3HttpUrlType) | &lt; 10% |
| [OcrOptions](ocrOptionsType) | √ |
| [Okhttp3Request](okhttp3RequestType) | &gt; 10% |
| [OpenCVPoint](opencvPointType) | √ |
| [OpenCVRect](opencvRectType) | √ |
| [OpenCVSize](opencvSizeType) | √ |
| [OpenCCConversion](openCCConversionType) | √ |
| [SpeechModelInfo](speechModelInfoType) | √ |
| [SpeechRecognitionResult](speechRecognitionResultType) | √ |

2026-10-17: Node.js 主线程与 CJS/ESM/嵌套 Worker 补齐 screen_recorder, 录屏音频和并行截图, Worker 同步提供 media_projection 与 recorder. 参数, 权限和退出清理语义见 runtimeApis.

2026-10-17: Node.js/Bun/Worker 图像入口覆盖到 81 个宿主注册函数, 同步高级滤镜, 特征匹配, 相似度, Mat 句柄及 PNG 量化的参数, 返回类型和文件授权边界. 参阅 runtimeApis.

- 2026-10-18: runtimeApis 补充 Node.js/Bun/Worker 的 UI 与 Compose 数据 API, 异步返回, 回调, 生命周期, 独立授权及原生互操作边界.

- 2026-10-18: runtimeApis 补充 Node.js/Bun/Worker 的 View 句柄, AndroidView 工厂, XML compose attach, 所有权和打包项目能力声明.

- 2026-10-18: runtimeApis 补充 12 个常用原生 XML 组件, 46 个可写属性代理与六个只读属性, 包括 Worker/打包应用的异步顺序, 验证和 Ace XML 提示.


- 2026/10/20: Node.js/Bun/Worker TTS 接口, 任务事件, 文件合成, 独立授权及客户端清理已同步到 Runtime APIs.

2026-10-21: runtimeApis 补充 Node.js/Bun/Worker 的 flow 异步链与等待核心, 并明确高级动作/事件等待和 Rhino 专属语义仍在覆盖范围之外.


## 2026-10-21 Runtime Flow scope and gestures

Node.js 1.30.0 与 Bun Runtime 0.19.0 的 Flow 实例 within/scope, root/compass/resultType 继承和 press/swipe/gesture/gestures 重载已同步到 [运行时 API](runtimeApis). 同时说明快照重定位, 节点数组动作, 权限, 取消边界及 TypeScript 范围结果类型.
