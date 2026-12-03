# 文档更新日志 (Changelog)

## v6.8.1

- `更新` [综述 (Overview)](overview): 页首增加停止维护说明, 写明 AutoJs6 已于 2026 年 12 月 2 日宣布永久停止维护 ([#603](https://github.com/SuperMonster003/AutoJs6/issues/603)), 6.8.1 是最后一个版本, 本文档以 6.8.1 为准, 源码, 文档与历史讨论保留在 GitHub, 旧版本应用里的在线文档链接将在原域名到期后失效, 以及本文档的地址 supermonster003.github.io/AutoJs6-Documentation; 侧边栏顶部增加 "已停止维护" 一项, 链接到 #603; 文档封面的简介下增加 "AutoJs6 已停止维护, 6.8.1 是最后一个版本" 一行

- `更新` 随停止维护修订不再适用的内容: 未完成章节的 "文档状态" 改为 "此章节未完成, 项目已停止维护"; 删除已取消的 3-Slate Studio 1.1.0 计划 (FFmpeg 大库, FFmpeg 命令透传, MP3 输出与 ASS 字幕渲染等); [疑难解答 (Q & A)](qa#源码与历史讨论) 的反馈一节改为 "源码与历史讨论", 列出 GitHub 上的仓库与 issue 列表, 其他页面也不再邀请反馈或预告新功能; 尚未编写的使用手册移出侧边栏; 文档中指向 autojs6.com 的链接改为 GitHub 与本文档的新地址 supermonster003.github.io/AutoJs6-Documentation (原域名将于 2027 年 3 月到期), 旧式页面地址 (例如 app.html) 会自动转到对应页面

## v6.8.0

- `新增` [自动化 (Automator)](automator#前台应用的判定-foreground-app): 补充 "前台应用的判定" 一节, 说明用 registerEvent 判定回到桌面时的三个要点 (桌面本体与最近任务共用包名, 只能按类名区分且类名因 ROM 而异; 桌面的事件可能晚于应用的事件到达; 无法匹配时不判定) 及示例, 桌面包名改为经 PackageManager 查询; [全局对象 (Global)](global#m-currentpackage): currentPackage 补充 a11y 模式的维护规则 (已失去焦点或已关闭窗口的补发事件不更新结果, AutoJs6 6.8.1 起跟随系统窗口列表的焦点变化, 监听器中读取到的结果已包含触发它的事件) (AutoJs6 issue #585)

- `新增` [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68), 列出 6.8 起改由插件提供的功能与对应插件, 常见报错的含义, 插件安装失败的处理办法 (索引加载失败, 下载失败, 安装包检查未通过) 以及 AutoJs6 安装包的选择; [插件 (Plugins)](plugins#提供脚本模块的插件) 与 [脚本库 (Bundled Libraries)](bundledLibraries#相关链接) 增加该页链接

- `新增` [伴生包 (Companion Pack)](companionPack), 说明 AutoJs6 6.8.1 起的伴生包 (.aj6pack): 包里有什么, 如何制作与应用 (三种打开方式, 概览与确认, "改用最新版", 同名文件, 中途停止与再次应用), 无特权安装与经 3-Setup Installer 静默安装的点按次数实测, 密码与加密部分, 安全说明, 无障碍插件的受限设置以及常见问题; 侧边栏 "AutoJs6 使用手册" 下增加该页

- `新增` [相机 (Camera)](camera): 3-Prism Camera 插件提供的 camera 模块 (AutoJs6 6.8.1), 包括拍照, 连续帧分析, 预览与相机控制, 会话对象, 事件与错误码; 页首说明帧的生命周期 (回调期间有效, 返回即回收, 保留需 clone, 回调过慢时丢帧), 以及省略参数按插件设置页的默认值补齐, UI 线程上的调用形式, 镜像规则与插件网络权限的用途

- `新增` [闹钟 (Alarms)](alarms): 3-Chime Alarm 插件提供的 alarms 模块 (AutoJs6 6.8.1), 包括闹钟的新建, 查询, 修改与删除, 重复规则 (RRULE 子集与常见写法), 铃声, 振动与朗读, 响铃处理, 事件监听与登记脚本 (execArgv.alarm, currentEvent), 以及不需要插件的 alarms.system (系统时钟 Intent 与各时钟应用的已知差异); 页首说明脚本可以读写用户在插件界面建的闹钟, 以及 ColorOS 上要在 "自动启动" 列表中为插件与 AutoJs6 打开开关; [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加这一行

- `新增` [闹钟 (Alarms)](alarms#p-timers): 3-Chime Alarm 1.1.0 提供的计时器 (alarms.timers) 与秒表 (alarms.stopwatch) (AutoJs6 6.8.1), 包括计时器的开始, 暂停, 继续, 加减时间, 重置与取消, 时长的写法 (毫秒数, 或 "25m", "1h 30m" 这样的字符串, 范围 1 秒 - 100 小时), 秒表的计圈, 计时器响铃的事件 (kind 为 'timer') 与登记脚本, 以及番茄钟示例; 说明手机重启后计时器继续计时 (关机的时间也算在内, 可能差几秒), 秒表变为暂停, 在插件 1.0.x 上调用会提示把插件升级到 1.1.0 (PLUGIN_INCOMPATIBLE); alarms.system 的表格补充插件 1.1.0 对计时器动作 (setTimer, showTimers, dismissTimer) 的处理

- `新增` [闹钟 (Alarms)](alarms#p-holidays): 3-Chime Alarm 1.2.0 提供的节假日 (alarms.holidays) 与 [响铃前决定](alarms#响铃前决定) (AutoJs6 6.8.1), 包括节假日数据的地区列表, 判断某天是否为节假日或工作日, 列出一年的节假日与补班日, 数据信息与刷新 (refresh 与返回 Promise 的 refreshAsync), 闹钟的节假日过滤 (holidays 选项: 节假日跳过, 只在节假日响, 每个工作日响), 响铃前的 beforeRing 事件 (绑定的 leadSeconds 提前量, 事件对象的 skip(reason?) 与 ring(overrides?), 截止时刻, 以及没有及时决定时照常响铃的各种情形); 说明补班日是否准确取决于上游节假日数据, 官方尚未公布安排的年份为推算, 在插件 1.1.0 及更早版本上调用会提示把插件升级到 1.2.0 (PLUGIN_INCOMPATIBLE)

- `新增` [闹钟 (Alarms)](alarms#关闭挑战): 3-Chime Alarm 1.3.0 提供的关闭挑战 (AutoJs6 6.8.1), 包括 dismiss 选项的五种挑战 (none, math, shake, type, script) 与各自的选项和默认值, allowSnooze, 两条出路 (设置了挑战时自动停止默认至少 30 分钟, 4 秒内连按 5 次音量键紧急关闭), 通知与 dismissAlarm 改为打开挑战, 事件与 Ringing 中的 challenge, dismiss 事件的 by 为 'challenge' 的情形, 以及 [脚本条件](alarms#脚本条件) (由脚本调用 alarms.dismiss 关闭, 脚本无法执行时退回 script.fallback 的五种原因, 每 5 秒一次的状态查询); DismissOptions, AlarmOptions, Ringing 与 AlarmEvent 补充对应成员, 在插件 1.2.0 及更早版本上给出 dismiss 会提示把插件升级到 1.3.0 (PLUGIN_INCOMPATIBLE)

- `新增` [PDF 文档 (PDF)](pdf): 3-Paper PDF 插件提供的 pdf 模块 (AutoJs6 6.8.1), 包括文档信息, 文字提取与搜索, 目录, 页面渲染, 图片的列出与导出, 合并, 拆分, 提取, 删除, 重排与旋转页面, 由图片, 文本与 HTML 生成 PDF, 加密与解密, 以及打开的文档 ([PdfDocument](pdfDocumentType)) 与查看器会话 ([PdfViewSession](pdfViewSessionType)) 两个类型页; 页首说明路径与输出文件的规则, 页码范围的写法, 同步与 Async 形态, 进度与取消, 加密文档的密码, 以及识别扫描页文字 (OCR) 的两种做法; [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-pdf) 补充 "Node.js / Bun / Worker 的 pdf" 一节 (能力与 Bun 的 pdf.control 授权, signal 与 timeoutMs); 由 AutoJs6 6.8.1 及以上版本打包的应用也可使用 pdf 模块 (设备上需安装 3-Paper PDF 1.0.0 及以上版本, 打包流程自动加入 org.autojs.plugin.pdf.permission.RUNTIME 权限); [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加这一行
- `新增` [PDF 文档 (PDF)](pdf#插件版本): 3-Paper PDF 1.1.0 提供的表单, 水印与页码, 可搜索 PDF, 压缩与文档属性 (AutoJs6 6.8.1), 包括读取与填写表单 (forms, fillForm: 各类字段的取值, 扁平化, XFA 与已签名字段), 文字或图片水印 (watermark) 与页码, 页眉, 页脚和印章 (stamp: 位置, 旋转, 不透明度, 平铺与占位符), 为扫描件生成可搜索 PDF (makeSearchable) 与把已有的识别结果写为文本层 (addTextLayer), 压缩 (compress: 三档预设, 图片的分辨率与质量), 修改文档信息与目录 (setInfo, setOutline), 各带 Async 形态, [PdfDocument](pdfDocumentType) 也有这些方法; 页首 "插件版本" 一节说明插件为 1.0.x 时这些方法失败于 UNSUPPORTED, 各节说明 Android 14 及以下的预览不显示未扁平化的表单值, 以及一次读取的目录有大小上限 (超出时 outline 返回的数组的 truncated 为 true); 新增 [提示代码](pdf#提示代码) 一节: 写出文件的结果另带 warningCodes, 为 warnings (英文说明) 中的每一条给出固定代码, 便于脚本按代码显示自己的文字 (插件为 1.0.x 时为 null); [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-pdf) 的 pdf 一节同步列出这些方法 (共 63 个成员) 与 makeSearchable 另需的 ocr 能力

- `新增` [表格 (Xlsx)](xlsx): 3-Tally Sheet 插件提供的 xlsx 模块 (AutoJs6 6.8.1), 读写 xlsx, xlsm, xls, csv 与 tsv 表格, 包括工作簿与工作表信息, 读取单元格数据, 整体写出与在末尾追加行, 格式转换, 合并, 拆分, 去重, 重算公式, 加密与解密, 探测 csv 的编码与分隔符, 打开工作簿后编辑单元格, 样式, 合并单元格, 条件格式与数据有效性, 用写出器逐行生成大表, 以及打开表格查看器并接收用户的选择, 另有工作簿 ([Workbook](xlsxWorkbookType)), 工作表 ([Sheet](xlsxSheetType)), 写出器 ([Writer](xlsxWriterType)) 与查看器会话 ([SheetViewSession](xlsxViewSessionType)) 四个类型页; 页首说明同步与 Async 形态, 进度与取消, 读取模式与大表的上限, 行列编号, 日期与时区, 路径与默认输出目录, 公式, csv 的编码, 加密文件的密码, 以及每个脚本同时最多打开 16 个工作簿与写出器; 由 AutoJs6 6.8.1 及以上版本打包的应用也可使用 xlsx 模块 (设备上需安装 3-Tally Sheet 1.0.0 及以上版本, 打包流程自动加入 org.autojs.plugin.xlsx.permission.RUNTIME 权限); [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加这一行

- `新增` [表格 (Xlsx)](xlsx#插件版本): 3-Tally Sheet 1.1.0 提供的 ods 文件, 模板填充, 表格转图片与图表 (AutoJs6 6.8.1), 包括读写, 转换, 加密与解密 ods 文件 (OpenDocument 电子表格; [ods](xlsx#ods) 一节列出读入与保存时保留和丢弃的内容, 丢弃的内容以 ODS_LOSSY 警告列出, 整载与保存为 ods 的单元格数上限是 xlsx 的一半, 写出器不能写出 ods), 把数据填入模板工作簿的占位符 (fill: 值, 按数组的每一项复制的行块与列块, 条件, 图片, 按数组的每一项复制工作表, 缺失值的处理, 公式与图表的引用随数据展开), 把工作表的范围画成 PNG, JPEG 或 WebP 图片 (renderImage: 文件, 脚本给出的行或打开的工作表, 缩放, 行号与列标, 网格线, 背景, 超出尺寸上限时按行分页, 省略输出时返回图像对象), 以及添加, 读取, 修改与删除柱形图, 条形图, 折线图, 饼图, 圆环图, 面积图, 散点图, 雷达图与气泡图 (ChartSpec, ChartInfo), 各带 Async 形态; 工作表 ([Sheet](xlsxSheetType)) 新增 renderImage, addChart, charts, updateChart 与 removeChart, 写出器 ([Writer](xlsxWriterType)) 新增 addChart, 工作簿 ([Workbook](xlsxWorkbookType)) 可以保存为 ods; 页首 "插件版本" 一节说明插件为 1.0.x 时这些调用失败于 UNSUPPORTED; "公式" 一节补充 Excel 新增函数的 _xlfn. 前缀 (xlsx 与 xls 的规则不同), "csv 与编码" 一节补充在新版 Excel 中打开 GB18030 编码的 csv 时的注意事项; [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-xlsx) 的 xlsx 一节同步列出 fill 与 renderImage (共 46 个成员) 和新的工作表与写出器方法, 并说明 Node.js 与 Bun 中省略输出的 renderImage 返回运行时的图像句柄

- `新增` [表格 (Xlsx)](xlsx#p-maxscale): XlsxError 的 maxScale 属性 (表格转图片超出单张图片的上限而失败于 LIMIT_EXCEEDED 时能放下的最大 scale) 与 fill 的 format 选项 (输出格式, 优先于输出路径的扩展名) (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)

- `新增` [视频 (Video)](video) 与 [音频 (Audio)](audio): AutoJs6 自带的录屏与录音 (video.record, audio.record), 以及 3-Slate Studio 插件提供的视频与音频加工 (AutoJs6 6.8.1), 包括裁剪, 拼接, 变速, 缩放 / 旋转 / 裁切, 叠加, 抽帧与 GIF, 转码, 混音, 音量与格式转换, 多轨时间线合成 (转场, 叠加与字幕) 与字幕烧录; 页首说明默认输出位置, 插件的 "所有文件访问" 权限 (video.frame 同样需要), 同步与 Async 形态, 进度与取消, Node.js 与 Bun 的用法, 以及计划中的 FFmpeg 命令透传与第三方 FFmpeg 插件的对应写法; 新页 [3-Slate Studio](threeSlateStudio) 介绍插件的安装, 权限, 界面 (媒体库, 工具箱, 时间线剪辑器, 录音) 与代码生成, 以及计划中的 FFmpeg 大库; [插件 (Plugins)](plugins#提供脚本模块的插件) 的模块表增加这一行

- `新增` [项目配置 (project.json)](projectConfig): project.json 全部 46 个键 (顶层, launchConfig, build, node, bun 与 agent) 的类型, 默认值, 别名与作用, 运行项目与打包应用各自读取的键, 键名的宽松匹配与保存时的行为 (保留原键名, 删除未知键, 写出默认值, 键名冲突), 权限清单 (默认 13 项, 自定义清单替换默认清单, AutoJs6 6.8.1 起始终保留前台服务 2 项), 反向别名 (hideLogs 等在 6.8.1 之前打包时与写法相反, 每保存一次值也翻转一次) 与来自 AutoJs4 / AutoX 的键, 以及常见问题; [疑难解答 (Q & A)](qa#打包应用不显示主界面) 的示例改用 logsVisible, [运行时 API (Runtime APIs)](runtimeApis#打包项目), [模块 (Modules)](modules) 与 [async/await 与 continuation](asyncAwait) 等页增加该页链接 (AutoJs6 issue #594, #596)

- `新增` [运行时 API (Runtime APIs)](runtimeApis#nodejs-bun-worker-的-xlsx): 补充 "Node.js / Bun / Worker 的 xlsx" 一节, 说明 Node.js 与 Bun 中与 AutoJs6 脚本相同的 xlsx 模块 (AutoJs6 6.8.1, 3-Tally Sheet 1.0.0, Node.js Runtime 2.2.0, Bun Runtime 0.23.0): 入口, 42 个成员都返回 Promise 并可用 cancel() 取消, 选项中的 onProgress, 每次调用需要的能力 (files, files.write, ui) 与 Bun 的 xlsx.control 授权, 同一工作簿上的调用按顺序执行, 工作表的 index, rows, cols 与 dimension 实时属性 (每次读取都以 Promise 返回), sheet.eachRow 用回调或 for await 逐块读取大表, 写入器的行缓冲 (未等待的调用也按顺序执行, 发送失败或被 cancel() 取消时只退回插件未接收的行, 不会重复写出), 表格查看器的事件, 关闭原因与 AutoJs6 脚本相同的事件成员 (emit, emitSticky, listeners 等), 查看器正在显示时再次 view 会直接替换内容 (不要求 AutoJs6 在前台, 旧会话以 replaced 结束), 以及打包应用的权限

- `新增` [调试 (Debugging)](debugging): debugging 模块 (也可写作 $debugging, AutoJs6 6.8.1, 仅 AutoJs6 脚本), 让脚本得知自身是否正被调试, 包括 isAttached, waitForAttach (等待调试器附加并结束配置, 可给超时), breakpoint (已附加时像 debugger 语句一样暂停), 以及 on / once / off 监听的 attach, detach, pause 与 resume 事件 (attach 的 frontend, pause 的 reason 与 threadName); 页首说明可附加的条件 (在代码编辑器中用 "调试" 运行, 或开启 3-Probe Debugger 插件的 "调试服务" 之后开始运行的脚本) 以及不可附加时各方法的表现

- `新增` [调试脚本 (Debug Scripts)](debugScripts): 说明经 3-Probe Debugger 插件在电脑上调试设备上的脚本 (AutoJs6 6.8.1): 准备与引擎, 三种开始方式 (启动, 附加, 等待调试器), VS Code, Node.js 脚本, 调试配置的各项属性, Neovim (nvim-dap) 与 JetBrains IDE (LSP4IJ) 等通用 DAP 客户端的附加示例 (均已实测), 配对密钥与令牌, 已知限制, 以及开启调试服务对脚本耗时的影响; TypeScript 脚本中使用 debugging 模块需要 TypeScript Engine 0.7.1 或更高版本, 0.7.1 需要 Android System WebView 119 或更高版本 (版本过低时编译立即失败并给出原因)

- `新增` [3-Probe Debugger](threeProbeDebugger): 远程调试插件的安装与启用, "调试服务" 的各种状态, 插件的警告 (如后台活动受限) 与被系统强行停止时的自动恢复和引导, 插件界面, 三种连接方式 (ADB 转发, 局域网直连, 开发连接隧道) 与安全说明 (默认只监听本机, 局域网电脑的手机确认 (通知, 熄屏时的全屏确认页, 插件首页的卡片) 与配对密钥, 撤销, 令牌模式), 以及常见问题 (配对询问没有出现, AutoJs6 被系统结束后调试服务何时恢复等) (AutoJs6 6.8.1)

- `新增` [调试脚本 (Debug Scripts)](debugScripts#数据断点): 数据断点 (值改变时暂停) (AutoJs6 6.8.1, 远程调试需要 3-Probe Debugger 1.1.0), 包括在代码编辑器的调试面板与 VS Code 中添加和管理, 能监视的位置 (对象属性, 数组元素, 局部, 闭包与全局变量, 只在写入时暂停), 暂停在写入语句之后的一句及暂停的说明, 条件中的 $newValue 与按写入次数计的命中次数, 不能监视的位置与替代办法, 失效的情形, 以及对脚本耗时的影响; [调试 (Debugging)](debugging#事件) 的 pause 事件与 [3-Probe Debugger](threeProbeDebugger) 的页首提及数据断点

- `更新` [通用应用 (App)](app#启动失败或界面未打开-launch-failures): "启动失败或界面未打开" 一节的后台启动限制补充 6.8.1 起控制台警告写明缺少的权限 ("显示在其他应用的上层", MIUI / HyperOS 的 "后台弹出界面") 与在系统设置中的授予位置, 打包应用没有声明 SYSTEM_ALERT_WINDOW 时提示在打包页勾选后重新打包, 并说明 "后台弹出界面" 与 Android 版本无关; [项目配置 (project.json)](projectConfig#缺少权限时的表现) 的 "缺少权限时的表现" 补充脚本从后台启动其他应用需要 SYSTEM_ALERT_WINDOW (AutoJs6 6.8.1)

- `更新` [项目配置 (project.json)](projectConfig#signaturescheme): signatureScheme 一节补充单独的 "V1" 只适合 targetSdk 低于 30 的应用, 打包应用选择它时因 Android 11 及以上不能安装只有 V1 签名的 APK 而打包失败, 打包页的失败对话框说明这一原因并提示改选含 V2 的方案 (如 "V1 + V2") (AutoJs6 6.8.1)

- `更新` [全局对象 (Global)](global#m-currentpackage): currentPackage 的 auto 模式补充某个来源出错时 (如 Shizuku 用户服务已意外结束) 跳过该来源继续尝试下一个, 全部失败时返回空字符串, 不抛出异常 (AutoJs6 6.8.1), 显式指定的模式出错时仍抛出异常; currentActivity 与 currentComponent 相同

- `更新` [项目配置 (project.json)](projectConfig#usefeatures): useFeatures 一节与常见问题 "打包应用中 continuation 不可用" 改为打包应用也读取 useFeatures, 需要用 6.8.1 或更高版本的 APK Builder Template 插件打包, 更早版本打包的应用不读取, 重新打包后生效; "键名与读取规则" 补充 project.json 无法解析时的还原能识别顶层, launchConfig 与 build 段的全部键与别名, 不读取 node, bun 与 agent 段, 接受单引号与未加引号的键, 值与列表项, 还原字符串与键名中的转义, 用段名别名写的段保存后保留原写法, 以及与正常读取的其他差别 (AutoJs6 6.8.1)

- `更新` [项目配置 (project.json)](projectConfig#缺少权限时的表现): 补充 "缺少权限时的表现" 一节, 说明打包应用缺少对应的前台服务权限时, 截图 (images.requestScreenCapture), 网页的后台录音与后台录像, 以及 recorder 模块的录音不再启动前台服务, 改为报错并写明所缺的权限, 打包应用设置页的 "开机时" 开关在缺少 RECEIVE_BOOT_COMPLETED 时不可用; launchConfig.runOnBoot 一节补充该项为 true 时打包始终保留 RECEIVE_BOOT_COMPLETED, 常见问题增加 "打包应用同意截图授权后仍无法截图"; [运行时 API (Runtime APIs)](runtimeApis#打包权限与平台边界) 的 "打包权限与平台边界" 增加该节的链接 (AutoJs6 6.8.1)

- `更新` [项目配置 (project.json)](projectConfig#改用规范键名): 补充 "改用规范键名" 一节, 说明项目配置页菜单中的 "改用规范键名" 把别名, 规范键的其他写法与段名别名改为规范键名, 反向别名改名时把值取反, 只在有这类键时出现, project.json 不是合法 JSON 时不能改用, 以及较早版本的 AutoJs6 与 AutoJs4 / AutoX 不识别部分规范键名; "保存时的行为", "反向别名", "来自 AutoJs4 与 AutoX 的键" 与常见问题 "hideLogs 等配置每次保存后都会反过来" 增加该节的链接 (AutoJs6 6.8.1, AutoJs6 issue #598)

- `更新` [调试 (Debugging)](debugging#事件): 补充 "UI 线程上的暂停" 说明: 在代码编辑器中调试时, UI 线程 (如 "ui" 脚本的主体与界面事件回调) 停下后立即自动继续 (先触发 pause 事件, 随即触发 resume 事件), 编辑器提示停下的位置, 其他线程不随之暂停, 也无法在该处查看变量; 经 3-Probe Debugger 连接的调试器可以让 UI 线程停下并查看变量, 暂停默认至多 60 秒后自动继续; resume 事件的触发时机随之补充 (AutoJs6 6.8.1)

- `更新` [调试脚本 (Debug Scripts)](debugScripts#jetbrains-ide-lsp4ij): "JetBrains IDE (LSP4IJ)" 一节改为推荐 AutoJs6 JetBrains 插件 1.1.0 起提供的专用调试 (需要 LSP4IJ 0.30.0 或更高版本): 在编辑器右键菜单 "AutoJs6" 中或从运行配置的 Debug 按钮开始, 经 ADB, 局域网或 AutoJs6 的开发连接隧道调试, 不需要手写调试配置, 局域网的配对密钥保存在 IDE 的密码存储中, 带 JavaScript 调试器的 IDE 使用自带的 JavaScript 断点, 并在调试 Node.js 脚本时自动附加; LSP4IJ 的通用 DAP 运行配置保留, 作为没有安装该插件时的办法

- `更新` [插件 (Plugins)](plugins#插件设置页入口): 补充 "插件设置页入口" 一节, 说明插件中心的插件设置页按 meta-data `org.autojs.plugin.SETTINGS_ACTION`, MCP Server 与 3-Shell Terminal 原有的设置页 action 的顺序打开插件自身的设置页, 以及 meta-data 的写法与对 Activity 的要求 (AutoJs6 6.8.1)

- `更新` [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件安装失败怎么办): "插件安装失败怎么办" 补充 AutoJs6 6.8.1 插件中心的下载与安装方式: 进度, 失败原因与 "已下载" 标记显示在插件的列表项中, 自动重试与再次下载都从中断处继续, 取消安装或安装失败后保留的安装包再次点按即可安装, 无需重新下载 (7 天未使用时删除, 可在 "安装包缓存" 中清理), 以及需要改装较低的配套版本时 "重新安装" 的过程

- `更新` [插件 (Plugins)](plugins#插件设置页入口), [AI](ai) 与 [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件安装失败怎么办): 按 AutoJs6 6.8.1 插件中心新的列表项改写操作说明: 插件设置页从列表项的 "更多" 菜单 > "设置" 打开, 更新插件时经新版本号后的 "更新" 按钮查看下载失败的详情, 重试或安装

- `更新` [插件 (Plugins)](plugins#从插件打开插件设置页): 补充 "从插件打开插件设置页" 一节, 说明官方插件以 action `org.autojs.autojs6.action.PLUGIN_SETTINGS` 与 extra `packageName` 打开 AutoJs6 为它保留的插件设置页: 该入口受 `org.autojs.permission.PLUGIN` 保护, 只为插件中心列出的已安装插件打开, 被拒绝时的结果与错误码, 同一任务中不叠加页面, 以及 AutoJs6 6.8.0 及更早版本没有该入口时的判断写法; "插件设置页入口" 一节补充: 从插件设置页打开插件自身的设置页时, 若同一任务中已打开该页面则回到那一页, 不再叠加 (AutoJs6 6.8.1)
- `更新` [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#插件列表中找不到某个官方插件): 新增 "插件列表中找不到某个官方插件" 一节, 说明最新版本需要比已发布的 AutoJs6 更高版本的官方插件暂不在插件中心列出 (插件索引中还有较旧的版本时列出较旧的版本), 可在 AutoJs6 6.8.1 起的插件中心菜单 > "暂缓的插件" 中查看各插件要求的 AutoJs6 versionCode, 详情与发行历史, 但不能安装, AutoJs6 新版本发布后它们会回到插件列表

- `更新` [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#autojs6-安装包怎么选): "AutoJs6 安装包怎么选" 补充在 AutoJs6 进程内加载的插件 (如 OpenCV, ImageQuant 与 3-Block Compose) 需与 AutoJs6 进程的 ABI 一致, AutoJs6 6.8.1 起插件中心按进程的 ABI 为这类插件选择安装包, 以及插件详情菜单中的 "选择 ABI 下载安装": 手动指定要下载安装的 ABI, 不可用的项置灰并写明原因, 所选 ABI 按插件记住, 之后的更新沿用, 新版本没有所选 ABI 的安装包时本次按自动选择, 插件详情, 更新对话框与 "全部更新" 中都会说明, "全部更新" 对话框顶部还会列出这些插件; 也可改回 "自动"

- `更新` [从 6.7 升级到 6.8 (Upgrade to 6.8)](upgradeTo68#一次装齐): 新增 "一次装齐" 一节, 说明插件安装向导的 "最小" 与 "标准" 配置各包含哪些插件 (Ace Editor, APK Builder Template 与 Offline Docs; 再加 OCR, 图像处理, Node.js Runtime, TypeScript Engine, 文件查看类插件, 3-Setup Installer, MCP Server 与 3-Stone AI), 以及 AutoJs6 6.8.1 起可用伴生包把插件清单与设置带到另一台设备
- `更新` [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime): 页首补充适用对象: 主要给从 Auto.js 4.x 迁移旧脚本的用户对照运行结果用, 只在 AutoJs6 中编写新脚本的一般用户不需要安装

- `更新` [伴生包 (Companion Pack)](companionPack#从电脑部署): 新增 "从电脑部署" 一节, 说明电脑端命令行 autojs6-companion 经 adb 部署伴生包, 设备上不需要点按: 准备, 用法与常用选项, 部署的过程 (AutoJs6, 插件, 权限, 设置与文件), 设置分类的默认选择, 结果表与退出码, 安全说明; "安装插件的方式与点按次数" 改为说明设备上另有安装器时 AutoJs6 直接交给系统自带的安装器, 不再先弹出安装器的选择; "无障碍插件与受限设置" 补上先在无障碍设置中点按一次插件的步骤, 以及应用伴生包后结果页的提示与入口 (AutoJs6 6.8.1)

- `更新` [伴生包 (Companion Pack)](companionPack#预先授予的权限): "从电脑部署" 补充 "预先授予的权限" 一节 (各权限经 adb 的处理与实测结果, Shizuku, 后台弹出界面与本地网络权限需在设备上操作) 与 "实测" 一节 (模拟器, 四台真机与一台全新设备的耗时与点按次数; ColorOS 上设备原本没有的插件每个需确认一次系统安装); 说明设备上的 AutoJs6 较旧且没有可安装的新版本时, 部署在改动任何内容之前即失败, 以及 --categories 只限定设置分类, 插件设置仍按默认勾选导入; "无障碍插件与受限设置" 补充 HyperOS 上允许受限设置后, 开启插件的无障碍服务仍可能被系统安全中心拦下 (AutoJs6 6.8.1)

- `更新` [伴生包 (Companion Pack)](companionPack#在电脑上制作): 新增 "在电脑上制作" 一节, 说明命令行 autojs6-companion 1.1.0 的 build 命令 (从官方插件索引取插件, 可放入设备上导出的设置, 权限配置, 文件与 AutoJs6 安装包; 各选项, 权限 id 与校验); "从电脑部署" 的选项表补充 --plugin-settings 与 --no-plugin-settings, 用于选择导入哪些插件的设置 (AutoJs6 6.8.1)

- `更新` [伴生包 (Companion Pack)](companionPack#在-vscode-中使用): 新增 "在 VSCode 中使用" 一节, 说明 AutoJs6 VSCode 扩展 1.3.0 的三条伴生包命令 (部署到设备, 检查, 制作, 分别对应命令行的 deploy, inspect 与 build), 右键菜单, 密码输入, 进度与输出面板, 读取官方插件索引需要 VS Code 1.82, 同一时间只运行一个任务, 以及 "取消" 只停止等待; "制作伴生包" 与 "从电脑部署" 加指向它的链接; "从电脑部署" 的 "安全" 一节更正为设备上的密码文件在 AutoJs6 读取后立即删除
- `更新` [伴生包 (Companion Pack)](companionPack#在-jetbrains-ide-中使用): 新增 "在 JetBrains IDE 中使用" 一节, 说明 AutoJs6 JetBrains 插件 1.0.0 的三条伴生包命令 (检查, 部署到设备, 制作, 分别对应命令行的 inspect, deploy 与 build), 菜单与右键菜单入口, 需要另装 Node.js 22 与命令行 autojs6-companion 1.1.0, 输出写入 AutoJs6 Log 的 "伴生包" 标签, 密码输入, 制作时须手动输入插件名称且部署时不显示按设备的进度 (两者计划在插件以后的版本提供), 同一时间只运行一个任务, 以及 "取消" 只停止等待; "制作伴生包" 与 "从电脑部署" 加指向它的链接; [综述 (Overview)](overview) 的 "使用 PC 开发" 加入 AutoJs6 JetBrains 插件, [项目配置 (project.json)](projectConfig) 的运行要求同时提及 JetBrains 插件
- `更新` [伴生包 (Companion Pack)](companionPack#取消部署): 按命令行 autojs6-companion 1.2.0 补充: 新增 "取消部署" 一节 (按 Ctrl+C 或向标准输入写入 cancel 后, 正在进行的步骤做完即停止, 未开始的部分列为已取消, 退出码 32, 再次部署可补齐其余部分, 再按一次 Ctrl+C 立即退出); "从电脑部署" 与 "在电脑上制作" 的选项表补充 --events, 用于以 JSON 行输出进度与结果 (此时密码只经环境变量 AUTOJS6_COMPANION_PASSWORD 提供); "在电脑上制作" 补充 plugins 命令, 用于列出官方插件索引中可用的插件名称, 以及制作时的取消

- `更新` [伴生包 (Companion Pack)](companionPack#在-jetbrains-ide-中使用): "在 JetBrains IDE 中使用" 一节按 AutoJs6 JetBrains 插件 1.1.0 更新: 命令行 autojs6-companion 为 1.2.0 或更新版本时, 制作可从官方插件索引的列表中勾选插件 (可筛选, 显示说明, 包名, ABI 与所需的 AutoJs6 版本, 列表中没有的插件另行输入), 部署按设备显示进度 (已结束的台数与每台设备正在进行的步骤), 取消改为安全取消 (部署在当前步骤完成后停止, 未开始的部分列为已取消, 再次部署可补齐; 制作在写出伴生包之前停止, 不留下文件; 不提供强行结束); 命令行为 1.1.0 时保持插件 1.0.0 的做法

- `更新` [控制台 (Console)](console#p-restoredentrycount): 补充 restoredEntryCount 属性, 即日志页从 AutoJs6 上一个进程恢复的日志条目数 (读取期间为 null), 脚本中的 console 读取始终为 0 (AutoJs6 6.8.1)

- `更新` [Shizuku](shizuku#p-state): 补充 state 各字段的含义 (isRunning 即已收到 Shizuku 服务端的 Binder, 收到之前 hasPermission 总为 false), 读取 state 时在后台绑定用户服务, "等待 Shizuku 可用" 一节 (轮询 state 或直接执行一次命令, 无需 auto.restart) 以及 Shizuku 不可用时执行命令的报错顺序 (AutoJs6 6.8.1)

- `更新` [图像 (Image)](image#screen-capture-session-sharing): 补充 "屏幕捕获会话共享" 一节 (脚本, 子脚本, Node.js / Bun 执行, 网页与 MCP Server / 3-Stove Agent 的截图回退默认共用一个会话; 兼容判定, 参数不兼容时另建会话并说明原因, 被替换的参与者自动重新申请, isAsync 独占, 同一时刻只允许一个录屏, 最后一个参与者退出后释放, "屏幕捕获器前台服务" 通知的 "停止" 按钮, 设置项, 以及与 "投影媒体权限" 的区别), getScreenCaptureOptions 返回值的 isShared 与 participants, 并相应修改 requestScreenCapture, stopScreenCapture 与 captureScreen 的说明; [运行时 API (Runtime APIs)](runtimeApis) 与 [视频 (Video)](video#m-record) 同步说明 requireExistingPermission 与录屏数量限制 (AutoJs6 6.8.1)

- `更新` [图像 (Image)](image#m-images-capturescreen): captureScreen 说明返回调用时的最新画面 (画面静止时约两个刷新周期内即返回最近一帧, 需要某个操作之后的画面时应自行等待), 取不到画面时约 2.4 秒后返回上一帧; "屏幕捕获会话共享" 一节补充多个脚本同时截图的行为 (不排队, 同一时刻得到同一帧的独立副本) (AutoJs6 6.8.1)

- `更新` [图像 (Image)](image#m-images-capturescreen): captureScreen 说明在后台线程自动申请屏幕捕获被拒绝或超时后, 同一次执行中之后的调用不再弹出授权窗口, 直接抛出说明原因的异常, 显式调用 requestScreenCapture 可以重新申请; "屏幕捕获会话共享" 一节补充 "屏幕捕获器前台服务" 的通知写明当前捕获者 (脚本文件名, 网页标题, MCP 客户端名或插件名) (AutoJs6 6.8.1)

- `更新` [相册 (Gallery)](gallery#m-convert): convert / convertAsync 补充 PNG 输出的有损压缩 (指定 quality 或 targetBytes 时写为有损压缩的 PNG, 均未指定仍为无损; 每个颜色通道的偏差有上限, 透明度不变), targetBytes 可用于 PNG (format 为 'png' 时需要 AutoJs6 6.8.1); edit 补充指定 quality 且保存为 PNG 时保存对话框的 "有损压缩" 开关初始为开 (需要 3-Maple Image 3.5.0 及以上版本)

- `更新` [疑难解答 (Q & A)](qa#无响应与自动重启): 补充 "无响应与自动重启" 一节, 说明主线程无响应时写入的无响应报告与自动重启 (默认 60 秒, 10 分钟内最多 2 次, 可关闭; 重启后重新运行由 "AutoJs6 启动时" 触发的任务), 以及 AutoJs6 被系统冻结时的冻结记录与保持后台运行的系统设置 (AutoJs6 6.8.1)

- `更新` [疑难解答 (Q & A)](qa#前台服务启动超时): 补充 "前台服务启动超时" 一节, 说明开启 "前台服务" 约 10 秒后应用因 ForegroundServiceDidNotStartInTimeException 崩溃的原因 (第三方启动管理或冻结工具, 厂商的省电策略在系统时限内冻结或拦截了进程, 应用无法捕获此异常) 与处理办法 (在这些工具与省电设置中把 AutoJs6 或打包应用加入例外), 并与缺少前台服务权限的情况区分 (AutoJs6 issue #592)

- `更新` [运行时 API (Runtime APIs)](runtimeApis#nodejs-录屏与音频): 说明 Node.js 的 images.requestScreenCapture 受桥接调用 30 秒等待上限约束 (超时以 ERR_AUTOJS6_BRIDGE_TIMEOUT 失败, 授权对话框随之关闭), 并给出 video 与 audio 模块在 Node.js 与 Bun 中的入口

- `更新` [自动化 (Automator)](automator#受限设置-restricted-settings): "受限设置" 一节补充 AutoJs6 已获得 Shizuku 或 Root 权限时经其 Shell 核实实际受限状态, 以及说明对话框中的 "用 Shizuku 解除" / "用 Root 解除" 按钮 (解除后直接启用无障碍服务) (AutoJs6 6.8.1)

- `更新` [通用应用 (App)](app#启动失败或界面未打开-launch-failures): launch / launchPackage / launchApp 补充参数类型与返回值的含义, 并补充 "启动失败或界面未打开" 一节 (包可见性与 QUERY_ALL_PACKAGES 权限, 后台启动限制, 首行 auto() 停止脚本); [自动化 (Automator)](automator#auto-waitfor): auto.waitFor 补充打包应用使用自己的无障碍服务, 以及 "ui" 脚本先显示界面再在线程中等待服务的写法 (AutoJs6 6.8.1)

- `更新` [通用应用 (App)](app#app-launchapp-appname): launchApp 补充名称对应多个应用时优先启动有启动入口的应用 (getPackageName 仍返回第一个匹配的包名), 以及应用显示名随界面语言而不同 (AutoJs6 6.8.1)

- `更新` [通用应用 (App)](app#m-startactivity): startActivity 与 startDualActivity 补充打包应用中的 Activity 简称: 只能使用 settings / preferences / pref 与 console / log 两组, 分别打开打包应用自己的设置页与日志页, 其余简称抛出含该简称的错误, AutoJs6 中的行为不变; [IntentShortFormForActivity](dataTypes#intentshortformforactivity) 与 ActivityShortForm 同步说明 (AutoJs6 6.8.1)

- `更新` [通用应用 (App)](app#app-sendbroadcast-name): sendBroadcast 补充布局分析需要已启用的无障碍服务与悬浮窗权限, 打包应用中同样可用 (项目需声明无障碍服务), 打开的是打包应用自己的布局分析窗口, 其菜单中没有 "生成代码", 该功能只在 AutoJs6 中提供; [BroadcastShortForm](dataTypes#broadcastshortform) 同步说明 (AutoJs6 6.8.1)

- `更新` [项目配置 (project.json)](projectConfig#打包内容): 补充 "打包内容" 一节与 locales, accessibilityService, notificationListenerService 三个键, 说明打包页的 "保留语言", "系统服务" 与 "运行时 DEX 编译" (libs 中的 Runtime DEX Compilation): 可只保留部分界面语言 (列出每种语言不保留时约减少的体积), 可不声明无障碍服务或通知监听服务 (此时相关功能抛出错误), 打包应用默认不带 DEX 编译器而项目内的 jar 与 aar 在打包时已转换为 DEX, 只有运行时才得到的 class jar 需要勾选, 以及源码调用 loadJar 等时的预检提示, 均需要 APK Builder Template 插件 1.3.0 及以上; 常见问题补充两条; [运行时](runtime#m-loadjar) 的 loadJar 与 loadAar 同步说明打包应用中的加载 (AutoJs6 6.8.1)

- `更新` [项目配置 (project.json)](projectConfig#打包内容): "打包内容" 一节补充 AutoJs6 6.8.1 的模板比此前约小 16.6 MiB 及其构成 (默认不带 DEX 编译器约 6.4 MiB, 不再带只供 AutoJs6 使用的界面代码, 资源与文字约 4.8 MiB, 不再带只供 AutoJs6 使用的其余代码与库约 5.6 MiB), 已有项目重新打包时的结果 (保留全部语言并声明两项服务, 但不再带 DEX 编译器), 用早于 1.3.0 的插件打包时这几项不起作用, 以及插件所带的运行时缺少 DEX 编译器时的提示; locales 的体积表改为当前模板的数值 (各语言 0.07 - 0.16 MiB, 只保留简体中文与英文时约小 0.96 MiB), 并说明语言标签写错时打包失败 (AutoJs6 6.8.1)

- `更新` [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类): 补充 "打包应用中没有的 AutoJs6 页面与类" 一节: 打包应用不含 AutoJs6 自身的页面, 桌面小部件, 快捷方式, 快捷设置磁贴与 Tasker 插件, AutoJs6 6.8.1 起这些功能的代码, 资源与文字也不再打进打包应用, 按类名引用 AutoJs6 的界面类时得到的是 Java 包对象 (可用 typeof 判断), 以及打开页面, console.launch, 布局分析, 运行时编译 (TypeScript 与 R8), 打包与其他语言脚本引擎 (Python, Lua, QuickJS, Java 与 Kotlin) 的替代做法 (AutoJs6 6.8.1)

- `更新` [Python 运行时 (Python Runtime)](pythonRuntime#使用方式), [Lua 运行时 (Lua Runtime)](luaRuntime#使用方式), [Java 运行时 (Java Runtime)](javaRuntime#使用方式), [Kotlin 运行时 (Kotlin Runtime)](kotlinRuntime#使用方式) 与 [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime#限制): 补充在打包应用中不可用: AutoJs6 6.8.1 起打包应用不再带这些插件的接入代码, 打包应用中的脚本运行 .py, .lua, .java 或 .kt 文件时报错, 说明该功能只在 AutoJs6 中可用 (AutoJs6 6.8.1)

- `更新` [相机 (Camera)](camera), [相册 (Gallery)](gallery), [终端 (Terminal)](terminal), [目标检测 (YOLO)](yolo), [安装器 (Installer)](installer) 与 [插件 (Plugins)](plugins#插件工具) 的插件工具: 补充在打包应用中不可用: AutoJs6 6.8.1 起打包应用不再带这些模块的实现, 与设备上是否安装了对应插件无关; 这些模块在打包应用中仍然存在, 状态查询返回 "不可用" (如 isAvailable 返回 false, terminal.state 返回 unavailable), 其余调用抛出代码为 PACKAGED_APP_UNAVAILABLE 的错误, 说明该功能只在 AutoJs6 中可用; 各页的错误代码表与 [TerminalError](terminalErrorType) 加入该代码, [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 的 "打包应用中没有的 AutoJs6 页面与类" 一节也列出这些模块 (AutoJs6 6.8.1)

- `更新` [闹钟 (Alarms)](alarms), [视频 (Video)](video), [音频 (Audio)](audio), [文件 (Files)](files#m-batchrename) 的批量重命名与 [AI](ai#aiagent) 的 Agent: 补充在打包应用中不可用的部分: AutoJs6 6.8.1 起打包应用不再带这些模块中需要插件的实现, 与设备上是否安装了对应插件无关; 不需要插件的部分照常可用 (alarms.system, video.record 与 audio.record), isAvailable 返回 false, files.batchRename 的历史成员按撤销日志为空时的结果应答 (如 history 返回空数组, undo 抛出 UNDO_UNAVAILABLE), Rhino 的 ai.agent.status 返回 errorCode 为 PACKAGED_APP_UNAVAILABLE 的状态, 其余调用抛出代码为 PACKAGED_APP_UNAVAILABLE 的错误, 说明该功能只在 AutoJs6 中可用; Node.js 与 Bun 的 ai.agent 不受影响, 仍委托给 AutoJs6 执行; alarms, video 与 files.batchRename 的错误代码表加入该代码, [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 的 "打包应用中没有的 AutoJs6 页面与类" 一节也列出这些模块 (AutoJs6 6.8.1)

- `更新` [脚本化 Java](scriptingJava#打包应用不包含的库): 补充 "打包应用不包含的库" 一节: AutoJs6 6.8.1 起 ZXing, ZXing Android Embedded, LicensesDialog, JDeferred, ColorPicker, AnimatedSvgView, Material Date Time Picker, Markwon, Prism4j, Retrofit, CommonMark, apksig 与 ApkSigner keystore reader 不再打进打包应用, 各库的 Java 包与在 AutoJs6 中的用途, 脚本用到时错误消息之后的说明, 以及在打包应用中让项目自带 ZXing 核心 jar 并用 runtime.loadJar 加载的做法; [疑难解答 (Q & A)](qa#打包应用中没有的-autojs6-页面与类) 的 "打包应用中没有的 AutoJs6 页面与类" 一节加入该节的链接 (AutoJs6 6.8.1)

- `更新` [运行时 (Runtime)](runtime#m-loaddex): loadDex 补充在打包应用中照常可用, 与 "运行时 DEX 编译" 无关; loadJarWithR8 与 retraceR8Stack 补充在打包应用中不可用 (调用时抛出异常, 说明该功能只在 AutoJs6 中可用; 加载 jar 改用 loadJar); [控制台 (Console)](console#m-launch): launch 补充在打包应用中没有效果, 改用 app.startActivity('console') (AutoJs6 6.8.1)

- `更新` [语音 (Speech)](speech#m-speak): speech.speak 补充 usage 选项 (别名 audioUsage), 用来选择播放的音频用途: 列出可用的取值 (media, accessibility, assistant, navigation, alarm, notification 与 voiceCommunication), 说明其余选项原样交给 [tts](tts#ttsoptions), 并给出按闹钟音量播报的示例 (媒体音量为 0 时也能听到) (AutoJs6 6.8.0)

- `新增` [语音 (Speech)](speech#字词时间戳): 新增 "字词时间戳" 一节, 说明 recognize, recognizeAsync 与 listen 的 timestamps 选项 (speech.wake 在 thenListen 中设置): 识别结果的每个语音段与 final 事件带上每个字词的开始与结束时间 (words), 结束时间为推算值 (约有 0.3 秒偏差), 插件模型目录中的识别模型都提供时间, 插件较旧时照常识别并给出警告; [SpeechRecognitionResult](speechRecognitionResultType#p-segments) 与 [SpeechSession](speechSessionType#事件-events) 补充 words 字段, 并增加生成 SRT 字幕文件的示例 (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)

- `新增` [语音 (Speech)](speech#与其他应用同时录音): 新增 "与其他应用同时录音" 一节, 说明插件与其他应用 (录音机, 输入法的语音输入等) 同时录音时会怎样以及怎么办: 其他应用正在录音时错误代码为 MICROPHONE_BUSY (打不开麦克风时会话失败, 被静音时给出警告), 脚本可以暂停与恢复唤醒会话 ([SpeechWakeSession](speechWakeSessionType#m-pause) 的 pause / resume) 与常驻唤醒 ([speech.resident.pause](speech#m-residentpause) / resume), 插件设置页的 "别的应用录音时让出麦克风" (默认开启) 让常驻唤醒在其他应用录音时自动让出, 对方停止 2 秒后恢复, 唤醒会话由 autoYield 选项决定; [会话仲裁](speech#会话仲裁) 表增加脚本暂停与为其他应用让出两行, paused / resumed 事件的 reason 增加 'script' 与 'app'; [运行时 API](runtimeApis#预加载与常驻唤醒词) 的 Node.js / Bun speech.resident 补充 paused 与 autoYield (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)

- `更新` [语音 (Speech)](speech) 页的运行时支持表: speech.resident.pause, resume 与 paused 在 Node.js 主线程, Node.js Worker 与 Bun 中改标为不适用 (仅限 Rhino 引擎), 常驻唤醒的暂停持续到发起暂停的 Rhino 脚本结束, 等价写法为用 engines.execScript 启动一个调用它们并保持运行的 Rhino 脚本, 用 events.broadcast 通信 (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)

- `修复` [通用应用 (App)](app#app-intent-options) 的 app.intent 与 [app.intentToShell](app#app-intenttoshell-options), [Shell](shell#m-fromintent) 的 shell.fromIntent: 打开 AutoJs6 设置页的示例改用实际存在的 org.autojs.autojs.ui.settings.PreferencesActivity (原写作已不存在的 SettingsActivity_, 照抄会启动失败); shell.fromIntent 的示例改为以 Root 执行, 并说明不带 Root 时脚本执行的 am start 在 Android 11 及以上会被系统拒绝, 不需要 Root 时改用 app.startActivity, 打包应用中没有此页面

- `更新` [项目配置 (project.json)](projectConfig#项目配置页): 补充 "项目配置页" 一节, 列出页面中各项对应的键 (6.8.1 起新增项目类型, 续体, 启动选项, 启动页标语与默认折叠的 "打包选项"), 说明页面不认识的值保留并显示为选中项, 简写在确定后改写为完整名称, 前台服务 2 项权限总是选中, "排除目录" 不自动加入 build, 以及菜单中的 "编辑 project.json"; "保存时的行为" 改为与原文件合并: 未知键保留原值与原位置 (段内同样), 新键加在末尾, 值为空的键从文件中删除, "改用规范键名" 改名的键留在原位置, 常见问题 "保存后 project.json 的内容变了" 同步修改; "文件位置与作用" 补充项目文件夹行的运行与编辑按钮; abis 的简写示例补充 v8a 等, arm64 自 6.8.1 起识别为 arm64-v8a, excludeDirs, signatureScheme, launchConfig 与 "打包页的权限列表" 补充项目配置页的差别 (AutoJs6 6.8.1)

- `更新` [AI](ai#aiagent): 说明 3-Stove Agent 1.4.1 起在任务台点 "连接 AutoJs6" 而请求因 AutoJs6 未在运行没有送达时会打开 AutoJs6 完成连接, 自动连接不切换 (AutoJs6 6.8.1)

- `更新` [模块 (Modules)](modules#p-root): 没有父模块的相对路径在 require.root 下解析不到时, 再从主脚本所在目录解析 (AutoJs6 6.8.1), require.resolve 与找不到模块时的错误消息同步说明

- `更新` [HttpRequestBuilderOptions](httpRequestBuilderOptionsType#p-proxy): 补充仅对当前请求生效的 proxy 选项 (AutoJs6 6.8.1), 包括可用写法 ("host:port", "http://...", "socks5://...", "direct", { host, port, type } 对象与 java.net.Proxy) 与取值有误时的报错; client 一节补充 client.proxy 接受同样的写法并保存到共享客户端 (同一脚本的后续请求沿用, 设为 null 恢复跟随系统代理), 以及系统代理变化后清空空闲连接; [HTTP](http#m-client) 的 client 与 buildRequest 同步说明

- `更新` [自动化 (Automator)](automator#受限设置-restricted-settings): 补充 "受限设置" 一节, 说明 Android 13 及以上非应用商店安装的 AutoJs6 无障碍开关受限的表现, 条件与解除方法, 不经系统开关的 ADB / Shizuku / Root 启用方式, 以及 AutoJs6 6.8.1 起的说明对话框与服务管理器状态行

- `更新` [AI](ai): ai.agent.status 的返回值增加 `reason`, 在 `errorCode` 为 `PLUGIN_UNAVAILABLE` 时说明连接未能建立的原因及处理方法 (AutoJs6 6.8.1)

- `更新` [AI](ai): 3-Stone AI 的目标配置与在线凭据改为说明在插件自身的界面中设置 (AutoJs6 6.8.1 起开发者选项不再提供 "AI 服务设置" 入口); [内存 (Memory)](memory): 内存诊断页面的路径更新为 "设置 > 开发者 > 开发者选项 > 内存诊断"

- `修复` [插件 (Plugins)](plugins) 与 [邮件 (Mail)](mail): 邮件模块的插件名更正为 3-Stamp Mail (原写作 Angus Mail); [脚本化 Java](scriptingJava): 导入 Java 类后 `typeof` 的示例结果更正为 `'function'` (原写作 `'object'`)

- `更新` [应用设置 (Settings)](settings#插件设置迁移): 补充 "插件设置迁移" 一节, 说明 AutoJs6 6.8.1 起 "管理 AutoJs6 设置" 的导出, 导入与备份如何包含官方插件的设置, 含敏感内容的插件设置如何加密与略去, 首批支持的 3-Macaw Speech 1.5.0, MCP Server 1.3.0 与 3-Stove Agent 1.4.0 迁移的范围, 以及插件如何以 common-plugin-api 1.1.0 声明 provider 并实现导出与导入 (自 1.1.1 起可区分导入与撤销导入); [插件 (Plugins)](plugins) 页加入链接

- `更新` [脚本化 Java](scriptingJava#官方插件导出的-Java-包): 补充 "官方插件导出的 Java 包" 一节, 说明 AutoJs6 6.8.1 起 Pinyin4j 插件 1.4.0 与 Java Libraries 插件 1.0.0 按原包名提供 Pinyin4j, Apache Commons Lang3, Apache Commons IO 与 Jackson 的 Java 类, 插件不可用时的提示与做法, 已不再内置的库及其替代模块, 以及打包应用如何带入这些类; [插件 (Plugins)](plugins) 与 [Pinyin4j](pinyin4j) 页加入链接

- `更新` [settings.categories](settings#m-categories) 与 [settings.export](settings#m-export): AutoJs6 6.8.1 起支持插件分类, categories 按包名列出已发现的官方插件 (kind 为 `'plugin'`, 附 label 与 available, 不可用时附 reason), export 接受 `plugin:` 后接包名的分类 id 并写入该插件的设置; 声明含敏感内容的插件记为 `sensitive`, 不可用的插件记为 `unavailable`

- `更新` [3-Block Compose 设计器 (Compose Designer)](composeDesigner) 与 [用户界面 (UI)](ui): 配合 3-Block Compose 2.0.0, 补充 AutoJs6 编辑器内的布局预览 (工具栏 "预览" 开关, 点按控件跳到源码行, 绑定只在安全作用域内求值) 与 "在 3-Block Compose 设计器中打开" 入口; 所需的 AutoJs6 版本统一写作 6.8.0 及以上

- `新增` [async/await 与 continuation](asyncAwait): Rhino 引擎的 async 函数, async 生成器与 for await, 内建 Promise 的回调时机, 与 continuation 的配合, 线程, 未捕获的拒绝, 以及脚本结束时的提示.

- `更新` [ImguiSession.once](imguiSessionType#m-once): 写明版本差异, 插件 1.18.0 及更早只把事件对象传给监听器, 1.18.1 起与 on 相同传 `(event, session)`

- `更新` [events.broadcast](events#m-emit): Node.js / Bun 主脚本与 Rhino 脚本之间可以直接传对象和数组, 写明函数, `undefined` 和循环引用的规则; [ImGui](imgui) 页 "广播的值" 一格相应改短

- `更新` [TerminalSession.waitFor](terminalSessionType#m-waitfor): Node.js / Bun 中先发起等待再写入时不会错过回显很快的输出

- `更新` [运行时 API](runtimeApis#相对路径): 插件进程读写共享存储被拒绝时, AutoJs6 提示一次并可跳转到系统设置; Bun 的 Bun.file 与 node:fs 的授权要求

- `新增` [ImGui](imgui) 的完整参考: 快速开始, 会话与窗口模式, 调用时机, 单位, 线程, 错误与限制, 全部函数与常量组, PascalCase 别名表, 以及 [ImguiSession](imguiSessionType), [ImguiDrawList](imguiDrawListType), [ImguiFloatingButton](imguiFloatingButtonType), [ImguiComponent](imguiComponentType), [ImguiDataTable](imguiDataTableType), [ImguiLogWindow](imguiLogWindowType), [ImguiToast](imguiToastType), [ImguiStatsOverlay](imguiStatsOverlayType), [ImguiDialog](imguiDialogType), [ImguiDialogPromise](imguiDialogPromiseType), [ImguiTexture](imguiTextureType), [ImguiSelectionStorage](imguiSelectionStorageType) 与 [ImguiMultiSelectIO](imguiMultiSelectIOType) 对象页, 内容对应 ImGui 插件 1.18.0, 页面已加入侧栏与目录

- `新增` [语音 (Speech)](speech#模型更新) 的模型更新说明, [SpeechModelInfo](speechModelInfoType) 增加 [updateAvailable](speechModelInfoType#p-updateavailable) 与 [latestVersionCode](speechModelInfoType#p-latestversioncode) (3-Macaw Speech 1.4.0 及以上)

- `更新` [ImGui](imgui): 运行时支持表标明 Node.js 与 Bun 不提供 imgui 模块, 新增 [在 Node.js / Bun 中使用](imgui#在-node-js-bun-中使用): 用 engines.execScript 启动 Rhino 脚本打开窗口, 用 events.broadcast 通信

- `新增` [类语法 (Class Syntax)](classSyntax): Rhino 引擎的 class 语法范围, 内建类型的子类化, 继承 Java 类与接口的写法和限制, 与 JavaAdapter 的关系, 以及严格模式下 Proxy 的 set trap 要返回 true.

- `更新` [Flow](flowType) 与 [运行时 API (Runtime APIs)](runtimeApis#根方法与-flow-对象): Node.js, Worker 与 Bun 的 Flow 对象增加 await() 与 sync(timeout), 两者都返回 Promise, 不阻塞脚本线程, 写作 `await chain.sync()`; 超过 timeout 时以 TIMEOUT 错误拒绝, 流程继续运行, 与 Rhino 相同

- `更新` [OcrOptions](ocrOptionsType) 的 [profile](ocrOptionsType#p-profile) 与 [mergeLine](ocrOptionsType#p-mergeline): 补充 PP-OCRv3 的 7 个新语种包, 说明阿拉伯语的阅读顺序与天城文等文字的识别局限.

- `修复` [运行时 API](runtimeApis#相对路径): Node.js 与 Bun 的 zip, files.open 与 files.toFile 的相对路径按脚本的源目录解析, 与 Rhino 相同, 不再指向宿主无法读写的插件私有目录. Node.js 的 engines.myEngine() 增加 hostCwd 属性.

- `新增` [运行时 API](runtimeApis#node-js-bun-worker-的主题色-相册与批量重命名): Node.js 与 Bun 的 colors.theme, gallery 与 files.batchRename, 均返回 Promise, 能力与授权各自独立. Node.js 与 Bun 的 speech 增加 diarize, detectLanguage, tag 与 speech.speaker

- `更新` [OcrOptions](ocrOptionsType): Node.js 与 Bun 的 OCR 方法接受与 Rhino 相同的选项, 含义与默认值一致, 包括 [mergeLine](ocrOptionsType#p-mergeline).

- `更新` [光学字符识别 (OCR)](ocr) 的 Node.js 与 Bun 识别结果: 带有 [extras](dataTypes#p-extras) 属性, 并接受 [useOpenCL](ocrOptionsType#p-useopencl) 选项.

- `修复` [线程 (Threads)](threads) 的 [threads.pool](threads#m-pool): `maxPoolSize` 为 `0` (含默认值) 时不限制上限, `corePoolSize` 可取任意非负整数.

- `新增` [光学字符识别 (OCR)](ocr) 的识别结果 [OcrResult](dataTypes#ocrresult): [extras](dataTypes#p-extras) 属性, 可读取引擎附带的 `executionProvider` 与 `quad` 等信息; [OcrOptions](ocrOptionsType) 新增 [useCls](ocrOptionsType#p-usecls) 选项

- `更新` [OcrOptions](ocrOptionsType) 的 [variant](ocrOptionsType#p-variant), [profile](ocrOptionsType#p-profile), [useSlim](ocrOptionsType#p-useslim) 与 [useOpenCL](ocrOptionsType#p-useopencl): PP-OCRv3 改用 ONNX Runtime, Paddle Lite 版用 `variant: "v3-paddle-lite"` 选择, `profile` 参与插件匹配

- `更新` [用户界面 (UI)](ui), [控制台 (Console)](console), [悬浮窗 (Floaty)](floaty), [万维网 (Web)](web), [终端 (Terminal)](terminal), [3-Block Compose (Compose)](compose), [Compose 节点 (ComposeNode)](composeNodeType), [Compose 会话 (ComposeSession)](composeSessionType), [Compose 悬浮窗 (ComposeFloatyWindow)](composeFloatyWindowType), [Compose 状态 (ComposeState)](composeStateType), [WebSocket](webSocketType), [InjectableWebView](injectableWebViewType) 与 [InjectableWebClient](injectableWebClientType) 页的运行时支持表: Bun 的 host 客户端现在与 Node.js 共用同一份界面代码, 提供 ui 的内容窗口与窗口成员 (授权 ui.layout), host.floaty 悬浮窗 (新授权 floaty.control, 原始悬浮窗另需 floaty.raw, 触摸穿透另需 floaty.touch), host.web 的 WebSocket (使用 Bun 自带的连接, 无需授权) 与可注入的 WebView (授权 ui.layout), host.terminal 终端会话 (新授权 terminal.control, 不随 shell 授权自动获得), host.console 的 rawInput / input 与 build 配置器 (授权 console.control), compose 的 ComposeError 与节点成员 (授权 ui.compose); 新授权默认关闭, 在插件中心的 Bun 设置里分别开启

- `更新` [用户界面 (UI)](ui), [控制台 (Console)](console), [消息浮动框 (Toast)](toast), [悬浮窗 (Floaty)](floaty), [万维网 (Web)](web), [终端 (Terminal)](terminal), [3-Block Compose (Compose)](compose), [Compose 节点 (ComposeNode)](composeNodeType), [Compose 会话 (ComposeSession)](composeSessionType), [Compose 悬浮窗 (ComposeFloatyWindow)](composeFloatyWindowType), [Compose 状态 (ComposeState)](composeStateType), [WebSocket](webSocketType), [InjectableWebView](injectableWebViewType), [InjectableWebClient](injectableWebClientType) 与 [全局对象 (Global)](global) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 ui 的内容窗口 (layout / layoutFile / setContentView / finish, XML 的 id 直接可用, 返回键与生命周期事件, 自定义控件 registerWidget, 双花括号绑定, 状态栏 / 导航栏的颜色与高度等窗口成员), floaty 悬浮窗 (window / rawWindow 与窗口的位置, 大小, 焦点, 关闭), web 的 WebSocket (newWebSocket, 事件与 Rhino 相同) 与可注入的 WebView, terminal 的终端会话与可见执行 (需新能力 terminal, 不随 shell 自动获得), console 的 rawInput / input (返回 Promise) 与 build 配置器, toast 的 dismissAll 与 toastLog 等带日志的提示, compose 的 ComposeError 与节点的 type / parent / children 和 w / h / bg 等快捷属性; 这些全局函数 (isUiThread, toastLog 等, newWebSocket 等, ComposeError) 在主线程与 Worker 中同样可用. ui.layoutInflater 是 Rhino 的 Java 对象, 记为不可移植, 请改用 ui.inflate / ui.createView

- `更新` [自动化 (Automator)](automator), [事件监听 (Events)](events), [线程 (Threads)](threads), [续体 (Continuation)](continuation), [定时器 (Timers)](timers), [光学字符识别 (OCR)](ocr), [目标检测 (YOLO)](yolo), [二维码 (QR Code)](qrcode), [条码 (Barcode)](barcode), [选择器 (UiSelector)](uiSelectorType), [流程 (Flow)](flow) 与 [全局对象 (Global)](global) 页的运行时支持表: Bun 现在经宿主客户端提供 host.automator 与 host.auto (随 accessibility.control 授权, 与 Node.js 共用同一实现; 手势另需 accessibility.gesture, 服务启停 / 模式 / 标志 / 清缓存另需 accessibility.service, automator.captureScreen 另需 screen.capture, auto.dump / auto.explain 随 accessibility.control), events 的 Rhino 成员 (本地事件发射器随 events.observe, 按键名 / 通知 / Toast 监听随 events.key / events.notification / events.toast, 触摸监听需 events.touch, 按键拦截需 events.key.intercept), host.threads / host.continuation (本地实现, 含 VolatileDispose), host.timers 的 keepAlive / loop / setIntervalExt (本地实现; timers.setTimeout 等 6 个改用 Bun 自带定时器, 定时任务成员在 host.tasks), host.ocr 的模式与固定引擎, host.barcode / host.qrcode, host.yolo 与 YoloDetector, host.selector 的 pickup / detect / existsOne / existsAll (随 accessibility.control), 以及 host.global 的 sleep / wait (wait.async) 与 automator 全局动作 (由 host.global.install() 装到 globalThis, 不覆盖已有同名全局); 新增默认关闭的 Bun 授权 accessibility.service, events.touch, events.key.intercept (不被父授权隐含), ocr.control, barcode.control (qrcode 共用) 与 yolo.control

- `更新` [自动化 (Automator)](automator), [事件监听 (Events)](events), [线程 (Threads)](threads), [续体 (Continuation)](continuation), [定时器 (Timers)](timers), [按键 (Keys)](keys), [光学字符识别 (OCR)](ocr), [目标检测 (YOLO)](yolo), [二维码 (QR Code)](qrcode), [条码 (Barcode)](barcode), [选择器 (UiSelector)](uiSelectorType), [流程 (Flow)](flow) 与 [全局对象 (Global)](global) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 automator 的动作与全局动作 (click / longClick / press / swipe / gesture* 接受 Rhino 的参数形式, 坐标按 setScreenMetrics 缩放), auto 的服务管理, 模式 / 标志 / 窗口筛选, 窗口查询与无障碍事件 (auto.waitFor 超时同 Rhino 结束整个执行), events 的 Rhino 成员 (粘性事件, 按键名与按键拦截, 触摸, 跨脚本广播), threads (本线程的异步任务, 可交给 Worker 的 atomic / lock, VolatileDispose, sync), continuation, timers 的 keepAlive / setIntervalExt, yolo.load 与 YoloDetector, ocr 的模式与固定引擎, keys 的按键码, qrcode, selector 的 pickup / detect / existsOne / existsAll, 以及全局的 sleep / wait (wait.async); 新能力 accessibility.service, events.key.intercept 与 events.touch 不被父能力隐含

- `更新` [设备 (Device)](device), [传感器 (Sensors)](sensors) 与 [多媒体 (Media)](media) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 device 的全部成员 (Build 字段与 buildDisplay / baseOS / securityPatch / codename, pageSize, getMarketName, manufacturers / brands / roms 的判断, digest, isManufacturer, keepAwake 与可省略时长的 keepScreenOn / keepScreenDim, vibrate 的时长数组与摩尔斯电码重载, cancelVibration, wakeUpIfNeeded, 屏幕 / 电源 / 网络查询, 以及 rotation / orientation / imei / serial), sensors 的 Rhino 事件发射器形态 (register / unregister / unregisterAll / getSensor, sensors.delay 四档, ignoresUnsupportedSensor 与 Rhino 的 12 个传感器名称), 以及 media 的 playMusic / pauseMusic / resumeMusic / stopMusic / musicSeekTo / isMusicPlaying / getMusicDuration / getMusicCurrentPosition / scanFile (模块 autojs6:media); getIMEI / getSerial / getAndroidId / getMacAddress / getSharedDeviceId 与 imei / serial 需要新能力 device.identifiers (不随 device 隐含)

- `更新` [设备 (Device)](device), [传感器 (Sensors)](sensors) 与 [多媒体 (Media)](media) 页的运行时支持表: Bun 现在经宿主客户端提供 device 的全部成员 (Build 字段, width / height, density, pageSize, digest, getMarketName, isManufacturer 与 manufacturers / brands / roms 的判断来自启动快照, 随 device.info 授权提供; 屏幕 / 电源 / 网络查询, keepAwake / keepScreenDim, vibrate 的时长数组与摩尔斯电码重载, cancelVibration, wakeUpIfNeeded 与 rotation / orientation 走 device.control), sensors 的 Rhino 事件发射器形态 (register / unregister / unregisterAll / getSensor, sensors.delay 四档), 以及新的 host.media (playMusic 等 8 个播放成员与 scanFile, 并含 play / pause / resume / stop / seekTo / getPlaybackStatus 播放会话); 新增默认关闭的 Bun 授权 device.identifiers (getIMEI / getSerial / getAndroidId / getMacAddress / getSharedDeviceId 与 imei / serial), media.control (播放) 与 media.library (scanFile)

- `新增` [插件 (Plugins)](plugins#官方插件工具表) 的 "官方插件工具表": 列出 3-Hanzi CC, AutoJs6 YOLO NCNN, Image Quantization, 3-Stack Archive 与 3-Macaw Speech 提供的 15 个插件工具 (opencc_convert, yolo_detect, imagequant_quantize, archive_list / archive_read / archive_extract, 以及 speech_listen, speech_speak, speech_transcribe, speech_synthesize, speech_speaker_verify, speech_speaker_identify, speech_diarize, speech_detect_language 与 speech_tag), 每个工具写明用途, 提供插件, 最低插件版本, 参数 (类型, 是否必填与默认值), 结果字段与文件或目录输出

- `修复` [插件 (Plugins)](plugins#m-toolscall) 中 plugins.tools.call 的 imagequant_quantize 示例: 参数名 colors 改为实际的 maxColors, 输出名 image 改为实际的 png (原示例会被参数校验拒绝)

- `更新` [AutoJs6 本体应用](autojs), [安装器 (Installer)](installer), [内存 (Memory)](memory), [应用设置 (Settings)](settings), [系统属性 (Sysprops)](sysprops), [电源管理 (PowerManager)](powerManager), [消息通知 (Notice)](notice), [计划任务兼容接口 (WorkManager)](workManager), [引擎 (Engines)](engines), [插件 (Plugins)](plugins), [对话框 (Dialogs)](dialogs), [全局对象 (Global)](global) 与 [通用应用 (App)](app) 页的运行时支持表: Bun 现在经宿主客户端提供 autojs (含 autojs.version 与 R), installer, memory, settings, sysprops, powerManager, notice 的 isEnabled / ensureEnabled / launchSettings / config / builder / getBuilder 与 notice.channel, workManager (对应 host.tasks), engines (宿主视角, myEngine 为当前执行), plugins.extend / extendAll / extendAllBut 与 plugins.tools, dialogs.build, app.autojs, 以及 host.global 的 currentPackage / currentActivity / currentComponent, waitForActivity / waitForPackage, exit / stop, isStopped 等, requiresApi / requiresAutojsVersion, setScreenMetrics, WIDTH / HEIGHT 与 isAutoJs6; 需在插件中心打开对应授权 (默认关闭): autojs.control / autojs.manage, settings.control / settings.write, sysprops.control, memory.control / memory.dump, installer.control / installer.mutate, engines.control / engines.exec, plugintools.control (与 Rhino 相同也列出并调用用户授权插件的工具), notice 沿用 notifications.post / notifications.settings, powerManager 沿用 device.control / device.power; memory.watch 在 Bun 中不适用 (等价写法 bun:jsc 的 heapStats / generateHeapSnapshot); autojs.getRootMode 得到与 Rhino 相同的 RootMode 对象, notice.channel 省略 id 时取脚本文件名; 全局系统函数与 R 在调用 host.global.install() 后也是全局变量 (每个线程各自调用); Worker 中的 exit / stop 结束整个执行, exit(error) 使执行以该错误失败

- `更新` [AutoJs6 本体应用](autojs), [安装器 (Installer)](installer), [内存 (Memory)](memory), [应用设置 (Settings)](settings), [系统属性 (Sysprops)](sysprops), [电源管理 (PowerManager)](powerManager), [消息通知 (Notice)](notice), [计划任务兼容接口 (WorkManager)](workManager), [引擎 (Engines)](engines), [插件 (Plugins)](plugins), [对话框 (Dialogs)](dialogs), [全局对象 (Global)](global) 与 [通用应用 (App)](app) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 autojs (含 autojs.version 与 R), installer, memory, settings, sysprops 与 powerManager (模块 autojs6:autojs / autojs6:installer / autojs6:memory / autojs6:settings / autojs6:sysprops / autojs6:power_manager), notice 的 isEnabled / ensureEnabled / launchSettings / config / builder / getBuilder 与 notice.channel, workManager (对应 tasks 模块), engines 的全部成员 (all / stopAll 为宿主视角, 新增 execAutoFile / stopAllAndToast / getEngines), plugins.extend / extendAll / extendAllBut 与 plugins.tools, dialogs.build, app.autojs, 以及全局的 currentPackage / currentActivity / currentComponent, waitForActivity / waitForPackage, exit / stop, isStopped 等, requiresApi / requiresAutojsVersion, setScreenMetrics, WIDTH / HEIGHT 与 isAutoJs6 (模块 autojs6:system, 同 Rhino 也是全局变量); 能力按模块声明 (autojs, settings, sysprops, memory, installer, 带 .control / .write / .dump / .mutate 的写入操作需另外声明); memory.watch 在 Node.js 中不适用 (等价写法 FinalizationRegistry)

- `更新` [工具 (Util)](util) 页的运行时支持表: util.class, util.className 与 util.getClassName 读取 Rhino 所包装 Java 对象的类, Node.js 与 Bun 中的值不是 Java 对象, 三者改标为不适用 (需要 Java 对象), 等价写法为对 java 模块句柄调用 getClass

- `更新` [光学字符识别 (OCR)](ocr) 的识别结果 [OcrResult](dataTypes#ocrresult): 补充 text 属性 (与 label 相同) 与 compareTo 方法 (按阅读顺序比较两个结果, 可用于排序), confidence 的类型改为 number (0 到 1); [Compose 节点 (ComposeNode)](composeNodeType#快捷属性访问器) 增加 "快捷属性访问器" 一节, 说明 w / h / padding / bg / weight / alpha / testTag / contentDescription 八个可读写的属性; [3-Block Compose (Compose)](compose), [ComposeModifier](composeModifierType), [ComposeNode](composeNodeType), [OCR](ocr) 与 [条码 (Barcode)](barcode) 页的运行时支持表加入 55 个组件函数, 20 个修饰符, 8 个快捷属性以及 OcrResult 与 WrappedBarcode 的成员

- `更新` [运行时 API (Runtime APIs)](runtimeApis#执行方式) 的执行方式: Node.js 脚本与项目默认不限执行时长 (与 Rhino 脚本相同), project.json 的 node.timeoutMs 作为执行总预算 (从插件收到请求时计时, 含排队与工作区准备, 耗尽时报告 ERR_AUTOJS6_SCRIPT_TIMEOUT), 运行期间的输出逐段转发到控制台; WebView 等待一节同步改写

- `新增` [运行时 API (Runtime APIs)](runtimeApis#运行时自有接口) 的 "运行时自有接口" 一节: 按组列出 Node.js, Bun 与 QuickJS 运行时插件自带, 不对应宿主模块的入口 (Node.js 12 组 113 条: 宿主桥与宿主消息, 生命周期检查点, 能力快照, npm 与 package_manager, 本地插件, rhino 与 autojs6:compat, media_store, Worker 池 WorkerPool; Bun 客户端 12 条; QuickJS 的 console, print 与 scriptArgs), 每条写明签名, 用途, 所属运行时与最低插件版本; 另说明各运行时读取脚本参数的方式 (QuickJS 的 scriptArgs 只含脚本文件名, Node.js 与 Bun 用 process.argv, Rhino 用 engines.myEngine().execArgv)

- `新增` [Python 运行时 (Python Runtime)](pythonRuntime), [Java 运行时 (Java Runtime)](javaRuntime), [Kotlin 运行时 (Kotlin Runtime)](kotlinRuntime) 与 [Lua 运行时 (Lua Runtime)](luaRuntime), 说明这四个语言运行时插件提供给脚本的 API: Python 的 autojs6 包 (46 个函数, 54 个常量与 10 个异常类), Java 与 Kotlin 共用的 JVM Entry API (Java 为 7 个类型 17 个方法, Kotlin 为不含 args 与 clipboard 的 6 个类型 13 个方法) 以及 Lua 的 autojs 模块 (11 个函数与只读的 arguments), 每项有签名, 说明与对应语言的示例; [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime) 增加 "上游 API 与差异指引" 小节, [插件 (Plugins)](plugins) 页指向这四页

- `更新` [颜色 (Color)](color), [Color (颜色类)](colorType), [文件 (Files)](files), [压缩文件 (Zip)](zip), [存储 (Storages)](storages), [Storage (存储类)](storageType), [电子书对象 (EpubBook)](epubBookType), [MIME](mime), [记录器 (Recorder)](recorder) 与 [全局对象 (Global)](global) 页运行时支持表的 Bun 列: Bun 现在提供 colors / Color, files (含原型成员与全局 open), zip, mime, recorder, storages (含 names / all 与 Storage#size) 与 EpubBook#toString, 以及全局 dayjs / pangu / cheerio / i18n; files 的宿主操作需授权 files.control, zip 与 Zip 以及 colors.toColorStateList / setPaintColor / extract 需授权 java.interop

- `更新` [通用应用 (App)](app), [Shell](shell), [Shizuku](shizuku) 与 [ShellProcess](shellProcessType) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 app 的成员 (含双开辅助函数, getInstalledPackages / getApkInfo / getAppByAlias 与 sendLocalBroadcastSync), shell 与 shizuku 的成员, 19 个全局按键与手势函数 (Home / KeyCode / Tap 等) 以及 ShellProcess 的成员; Bun 的对应成员需授权 app.control / shell.control / shell.root / shell.shizuku

- `新增` [语音 (Speech)](speech) 的离线分析 speech.diarize (说话人分离: 谁在何时说话, 可按已注册的声纹认人), speech.detectLanguage (语种识别) 与 speech.tag (音频标签) 及其 Async 形态, 以及说话人识别 speech.speaker (注册, 验证, 辨认, 列出与删除声纹); 模型目录补上 3-Macaw Speech 1.3.0 的说话人, 分割, 语种识别与音频标签模型, [SpeechModelInfo](speechModelInfoType) 的模型类别增加 speaker, segment, langid 与 tagger

- `更新` [颜色 (Color)](color), [Color (颜色类)](colorType), [文件 (Files)](files), [压缩文件 (Zip)](zip), [存储 (Storages)](storages), [Storage (存储类)](storageType), [媒体信息 (MediaInfo)](mediainfo), [电子书对象 (EpubBook)](epubBookType), [MIME](mime), [记录器 (Recorder)](recorder), [全局对象 (Global)](global) 与 [工具 (Util)](util) 页的运行时支持表: Node.js 主线程与 Worker 现在提供 colors / Color, files (含全局 open), zip, mime, recorder, storages (含 names / all 与 Storage#size) 与 mediainfo, 以及全局 dayjs / pangu / cheerio / i18n 与 Worker 中的 axios; util.toRegularAndCall / toRegularAndApply 标为 "宿主已废弃"

- `新增` [脚本库 (Bundled Libraries)](bundledLibraries), 说明 axios, cheerio, dayjs, i18n, pangu, lodash 与 Node.js 兼容模块改由 Bundled Libraries 插件提供 (不再随 AutoJs6 安装包提供), 插件的安装与逐库开关, 插件不可用时 require 与全局对象抛出的错误, 以及用 AutoJs6 打包应用时如何带上脚本用到的库; 模块, 全局对象, 国际化与文本间距页同步更新

- `更新` 其余有脚本 API 的模块页与对象类型页顶部新增运行时支持表 (连同此前的 13 页共 83 页, 覆盖全部 69 个模块与 43 种返回对象), 列出 Rhino, Node.js 主线程, Node.js Worker 与 Bun 中各 API 的入口, 状态与授权; 模块页的表下列出本页说明的返回对象, 对象有独立类型页时 (如 [控件节点 (UiObject)](uiObjectType), [应用枚举类 (App)](appType)) 表格放在类型页; [全局对象 (Global)](global) 页的表并入 species

- `修复` [应用枚举类 (App)](appType) 的实例方法 openSettings 改为实际提供的 launchSettings (AutoJs6 中不存在 openSettings)

- `新增` [颜色 (Color)](color) 的 colors.rgba / hsva / hsla 补充 (components, alpha) 重载: 三个分量组成的数组与单独给出的 alpha 分量

- `更新` [拼音 (Pinyin)](pinyin) 页顶部新增运行时支持表; [工具 (Util)](util), [全局对象 (Global)](global), [标准化 (Standardization)](s13n), [单位转换 (Converter)](cvt), [格式化 (Formatter)](fmt), [JavaScript 对象扩展 (Jsox)](jsox), [Mathx](mathx), [Arrayx](arrayx) 与 [Numberx](numberx) 页的运行时支持表补上 Bun 列: Bun 客户端的 host.util, host.species, host.global, host.s13n, host.cvt / host.fmt, host.jsox (mathx / arrayx / numberx) 与 host.pinyin 的 STYLE_* / MODE_* 常量

- `更新` [工具 (Util)](util), [全局对象 (Global)](global), [标准化 (Standardization)](s13n), [单位转换 (Converter)](cvt), [格式化 (Formatter)](fmt), [JavaScript 对象扩展 (Jsox)](jsox), [Mathx](mathx), [Arrayx](arrayx) 与 [Numberx](numberx) 页顶部新增运行时支持表, 列出 Node.js 主线程与 Worker 中 autojs6:util, species, autojs6:global, s13n, cvt / fmt, jsox 等入口的支持情况

- `更新` 为返回对象与模块原型补上成员说明: [对话框 (Dialogs)](dialogs) 中 Dialog 的其余方法 (标题与视图, 按钮, 列表, 进度, 复选框, 状态, android.app.Dialog 方法分组列出); [任务 (Tasks)](tasks) 中 TimedTask 与 IntentTask 的属性及读写方法; [引擎 (Engines)](engines) 中 ScriptExecution 的 isFinished 与 Agent 运行信息, ScriptEngine 的 getTag, setTag, getUncaughtException 与 getBackingSourcePath; 控件节点的 summary, isSimilar 与已弃用的 brother, 控件集合的 contains, iterator 与 isSimilar, 选择器的 toStringReadable; [AutoJs6](autojs) 的 themeColor 实例成员; [Color](colorType) 的 argb, rgb, rgba, hsv, hsva, hsl, hsla 简写与 toStringReadable; [悬浮窗 (Floaty)](floaty) 的 findView, requestFocus 与 disableFocus; [图像 (Image)](image) 中 Mat 的 release, isReleased 与 convertTo, MatchingResult#findMax; Flow 的 4 个事件等待步骤; 文本文件对象的 getPath; ZIP 对象的 toStringReadable; 控制台构建器的 exitOnCloseTimeout 与 contentTextColors; 以及 crypto.fromHex, events.removeToastObserver, events.removeNotificationObserver, util.class, util.getClassName 与 util.className

- `修复` [选择器 (UiSelector)](uiSelectorType) 中不存在的 contentValid 条目改为实际提供的 contentInvalid (控件内容无效状态选择器)

- `更新` [图像 (Image)](image) 与 [文件 (Files)](files) 页的运行时支持表计入以 Java 对象为原型的模块成员 (如 files.isFile), 并在表下列出本页说明的返回对象 (如 Mat, MatchingResult), 每个对象一行

- `更新` 为此前只在表格或正文中顺带提到的 API 补上独立条目 (标题, 签名, 参数与示例): [邮件 (Mail)](mail) 中经默认客户端调用的 48 个方法 (如 mail.fetch 与 mail.fetchAsync), [流程 (Flow)](flow) 的 15 个工具集起点与 4 个事件等待起点 (如 flow.smartClick, flow.waitForToast), 以及别名 waitAsync, wait.async, clickWait, clickBoundsWait, clickWhenStable, clickBoundsWhenStable, waitForGone, flow.delay; [文本转语音 (TTS)](tts) 的 speakTask, enqueueTask, synthesizeToFile, synthesizeTask, synthesisTask, stopAll 与 config; [全局对象 (Global)](global) 的全小写 toastverbose, toastlog, toastinfo, toastwarn 与 toasterror; [Mathx](mathx) 的 random 与已弃用的 randFloat; [自动化 (Automator)](automator) 的 automator.headsethook

- `更新` [语音 (Speech)](speech) 的模型目录补上 3-Macaw Speech 1.2.0 与 1.3.0 新增的模型 (法语, 俄语, 韩语, 西班牙语与八语识别, Kokoro v1.0 多语言及阿拉伯语, 韩语等合成声音), 并说明离线识别类型 offline-transducer 与 Kokoro v1.0 的说话人划分

- `更新` [语音 (Speech)](speech) 的 punctuation 选项补全说明: 模型自带标点 (SenseVoice) 时保留, 流式模型的结果由 3-Macaw Speech 中已安装的标点模型补上标点 (1.2.0 起, 中文与英文), 设为 false 去掉所有标点

- `新增` API 文档: Node.js/Bun/Worker 的 ai.agent 任务控制与事件, 注册脚本上下文和结果回传, 以及打包应用的独立授权

- `新增` Node.js, Bun 和 Worker 的 AI 文本生成, 流式结果, 模型目录与持久会话, 以及独立签名应用在 3-Stone AI 中的逐应用确认与撤销授权

- `新增` Node.js, Bun 与 Worker 的 Flow within/scope 范围继承, 罗盘导航和结果投影, 以及 press/swipe/gesture/gestures 手势重载

- `新增` [内存 (Memory)](memory), 说明脚本读取 AutoJs6 进程内存诊断数据的 memory 模块: 内存快照, 强制回收, 已结束未回收的脚本运行时, hprof 堆转储 (正式版本需开启 "允许脚本导出 hprof") 与 LeakCanary 监视

- `更新` [WebSocket](webSocketType) 补全 exitOnClose 的说明: 脚本结束时只处理该脚本自己的连接, 调用过 exitOnClose 的连接优雅关闭, 其余连接立即断开

- `新增` Node.js, Bun 及 Worker 的 flow 异步链与条件/稳定性等待, 支持分支取消, 单步骤重试及宿主界面快照; Node.js, Bun 及 Worker 的 Flow 高级点击, 滚动, 输入, 列表采集与真实事件等待, 支持监听就绪, 快照校验和取消

- `更新` [语音 (Speech)](speech) 的 recognize, recognizeAsync 与 detectVoice 说明 WAV 以外的音频文件: 插件声明 audioDecode 功能时 (3-Macaw Speech 1.2.0 起) 接受 MP3, AAC, Ogg, FLAC, AMR 等设备能解码的格式与视频文件的音轨, 以及相应的 UNSUPPORTED_FORMAT 原因

- `新增` Node.js/Bun/Worker 的 speech 语音识别与模型管理接口, 支持 WAV/PCM, 听写与唤醒会话, 模型安装/导入, 语音合成和取消清理

- `新增` Node.js/Bun/Worker 的文字转语音接口, 支持引擎与音色查询, 朗读, 静音任务, 音频文件合成和任务事件

- `新增` [语音 (Speech)](speech) 与 [SpeechSession](speechSessionType), [SpeechWakeSession](speechWakeSessionType), [SpeechRecognitionResult](speechRecognitionResultType), [SpeechModelInfo](speechModelInfoType), 说明 3-Macaw Speech 插件提供的麦克风听写, 文件与 PCM 识别, 语音活动检测, 唤醒词, 合成与模型管理, 模型目录与许可, 后台收音与唤醒会话的临时接管, 错误代码与上限, 以及数字助理, 系统语音输入, 系统识别服务与 VOICE_COMMAND 入口契约; [TTS](tts) 增加 "使用 3-Macaw Speech 引擎" 一节, [插件 (Plugins)](plugins) 增加提供脚本模块的插件列表

- `新增` Node.js/Bun/Worker 的 Java 回调代理, 子类生成和 JAR/DEX 加载, 支持 Promise 返回值, 父类调用及执行结束清理

- `新增` Node.js/Bun/Worker 的 Java/Android 对象互操作, 支持公开构造器和成员, 数组, 精确 long 值, 显式重载及应用 Context 句柄

- `新增` Node.js/Bun 的 Android 对象辅助接口及 Worker 封装, 支持 Paint, ColorStateList, 主题色和 FileProvider URI
- `新增` Node.js/Bun 的持久日历与 IntentTask API, 支持每日, 每周, 每月, 每年, 一次性, 倒计时和广播任务

- `新增` Bun 与 Node.js Worker 的设备控制和对话框 API, 支持亮度, 音量和独立窗口清理

- `新增` Bun 与 Node.js Worker 的宿主事件和通知 API, 支持独立订阅与通知清理

- `新增` Bun, Node.js 及 Worker 的宿主 Shell API, 支持流式输入输出, Shizuku 授权与进程清理

- `修复` shell/shizuku 进程接口的类型声明与补全缺漏, 包含事件参数及管道 Shell 构造器

- `新增` Bun 与 Node.js Worker 的传感器采样及订阅 API, 支持取消和监听器自动释放

- `新增` Node.js Worker 与 Bun 的 database/sqlite API, 支持参数化查询, 事务和数据库持久化

- `新增` Bun 文件与持久化存储 API, 支持独立授权的宿主文件读写及 Node.js 存储互通

- `新增` Shell 流式进程: shell.spawn/shizuku.spawn 与 ShellProcess, 兼容 Auto.js Pro 的 Shell 选项构造方法 (支持 adb/pty) 及其流方法, $shell.setDefaultOptions/checkAccess/isRootAvailable 与 shell 函数的 adb 选项

- `新增` Bun 无障碍, 应用操作与剪贴板 API 对齐 Node.js 对应接口, 支持独立授权和打包应用

- `新增` Node.js/Bun 的 WebView 屏幕共享适配, 前台服务后台录音及原生后台摄像头录像, 包括 Node Worker 封装

- `新增` WebView getUserMedia/MediaRecorder 流式音视频, 支持等待网页 Promise, 显式申请 Android 媒体权限及 Worker 生命周期管理

- `新增` [文件 (Files)](files#m-batchrename) 的 files.batchRename, 说明 Batch Rename 插件提供的批量重命名: 方案预览与逐项排除, 执行, 撤销, 历史批次的查询与清理, 不访问文件的名称试算, 命名预设, 选项与替换变量 (计数器, 日期时间, 随机值, 照片元数据, 汉字转拼音), 冲突策略, 结果对象及错误代码

- `新增` [相册 (Gallery)](gallery) 与 [GalleryViewSession](galleryViewSessionType), 说明 3-Maple Image 插件提供的选图, 查看器会话, 编辑与无界面转换, 文件由 AutoJs6 读写的边界, 照片访问权限与错误代码

- `更新` [API 参考](documentation) 补齐 Files 与 RootAutomator 成员, 颜色结果容器, WebView 上下文和可选参数重载, 校正字节追加与滑动参数, 同步坐标缩放说明, 说明 setScaleBases 失败时不修改或占用基数, 以及基数 setter 的整数转换规则

- `新增` [3-Block Compose 设计器 (Compose Designer)](composeDesigner), 说明 3-Block Compose 插件内置可视化设计器的入口与工程文件, 编辑页的画布 / 大纲 / 属性 / 组件面板与草稿, 可识别的脚本子集与往返规则, 与 AutoJs6 编辑器的双向交接以及当前限制
- `更新` [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime) 增加 "对照模式" 小节, 说明 "使用 AutoJs4 运行并对照" 的两次运行, 结果页摘要与差异标记, 以及 issue 模板的复制
- `新增` [AutoJs4 运行时 (AutoJs4 Runtime)](autojs4Runtime), 说明 AutoJs4 Runtime 插件的用途, 安装与权限, 文件管理器 "使用 AutoJs4 运行" 入口, 日志回传与任务停止, 运行限制以及差异反馈方式
- `更新` [设备 (Device)](device) 的 getAndroidId(useSystemId) 重载, 说明通过 Shizuku/Root 获取运行应用所属 Android 用户的系统值, 失败抛出异常及 Android 8.0 以前忽略参数的行为

- `新增` [Terminal](terminal), [TerminalSession](terminalSessionType), [TerminalOpenOptions](terminalOpenOptionsType) 与 [TerminalError](terminalErrorType), 说明 3-Shell Terminal 插件依赖, 同步和异步会话管理, 输出事件, npm 脚本, 权限与生命周期
- `新增` [颜色 (Color)](color) 的 OKLab / OKLCH 转换 (oklab, oklch, toOklab, toOklch), ensureContrast, harmony, tones, derive, nightVariant, simulate 与 extract 条目, 以及 [ColorDetectionAlgorithm](dataTypes#colordetectionalgorithm) 的 `oklab` 算法
- `新增` [颜色 (Color)](color) 的 colors.theme 主题色控制条目 (get, set, reset, libraries, activate, deactivate, next, state, current), 说明脚本修改的合并, 历史来源与撤销, 以及智能颜色库的 "脚本状态" 状态源与 "脚本启动" 换组时机

<p style="font: bold 0.8em sans-serif; color: #888888">2026/10/05</p>

- `更新` [安装器 (Installer)](https://supermonster003.github.io/AutoJs6-Documentation/#/installer) 的高级安装选项, optimizing 阶段及所有权/手动编译观察结果, 补充本地签名门禁, 包名/共享 UID 黑名单和选中分包的权限预览边界

- `更新` [安装器 (Installer)](https://supermonster003.github.io/AutoJs6-Documentation/#/installer) 的持久默认边界: Dhizuku API 26-33, Root 独立 system 身份与 user 0, 按模式选择自动授权, 本地配置回执和未确认写入语义

- `更新` AI Agent 1.2.0 开发版本的 mcp 工具组, 默认关闭, 服务器配置与工具选择, 逐服务器风险和远端取消边界
- `更新` AI Agent 1.1.0 开发版本的 script_dynamic 工具组, 默认关闭, 每份源码单独确认, 私有步骤记录与保存登记脚本的流程

- `更新` AI Agent 1.0.0 的 Android, 宿主构建与 3-Stone AI 模型运行条件, 区分插件附着与完整任务 API, 说明模型可用性和当前观察能力
- `更新` AI Agent 构建号 60 的全局设置与预算合并规则, 区分初始默认值和协议硬上限, 说明工具组与审慎模式只能由预设及单次参数进一步收紧
- `新增` [电子书 (EPUB)](https://supermonster003.github.io/AutoJs6-Documentation/#/epub), [EpubBook](https://supermonster003.github.io/AutoJs6-Documentation/#/epubBookType), [EpubReaderSession](https://supermonster003.github.io/AutoJs6-Documentation/#/epubReaderSessionType) 与 [EpubLocator](https://supermonster003.github.io/AutoJs6-Documentation/#/epubLocatorType) 文档, 覆盖 Readium EPUB Reader 插件的元数据, 目录, 正文提取, 封面与资源导出, 全文搜索, 阅读器会话事件与控制, 阅读偏好, 位置对象与错误代码
- `更新` [电子书 (EPUB)](https://supermonster003.github.io/AutoJs6-Documentation/#/epub) 增加高亮与笔记: [EpubBook#annotations](https://supermonster003.github.io/AutoJs6-Documentation/#/epubBookType?id=m-annotations) 与便捷层 `epub.annotations` 读取阅读器为一本书保存的高亮与笔记 (Readium EPUB Reader 插件 1.1.0, EPUB 契约版本 2), [EpubReaderSession](https://supermonster003.github.io/AutoJs6-Documentation/#/epubReaderSessionType) 增加 `highlight` 事件 (`action` 为 `added` / `updated` / `removed`), [EpubLocator](https://supermonster003.github.io/AutoJs6-Documentation/#/epubLocatorType) 的携带位置随之补充
- `新增` [邮件 (Mail)](https://supermonster003.github.io/AutoJs6-Documentation/#/mail), [MailClient](https://supermonster003.github.io/AutoJs6-Documentation/#/mailClientType), [MailMessage](https://supermonster003.github.io/AutoJs6-Documentation/#/mailMessageType), [MailAccountOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/mailAccountOptionsType) 与 [MailSearchQuery](https://supermonster003.github.io/AutoJs6-Documentation/#/mailSearchQueryType) 文档, 覆盖 Angus Mail 插件的 IMAP / POP3 / SMTP 收发, 搜索, 附件, 标记, 文件夹, 新邮件监听, 账户选项, 服务商预设与错误代码
- `更新` [邮件 (Mail)](https://supermonster003.github.io/AutoJs6-Documentation/#/mail) 增加 "邮件到达时运行脚本" 示例: Angus Mail 插件 1.1.0 的后台守望与 AutoJs6 定时任务 "邮件到达时" (邮件契约版本 2), 脚本经 `engines.myEngine().execArgv.mail` 读取守望名, 账户别名, 文件夹, 信封与到达时间
- `更新` [邮件 (Mail)](https://supermonster003.github.io/AutoJs6-Documentation/#/mail) 的 `mail.accounts.list()` 条目增加可选 `oauth` 对象: Angus Mail 插件 1.2.0 在设置页经浏览器以 Google / Microsoft 账号登录的账户的登录状态 (`provider`, `authorizedAt`, `expiresAt`, `needsReauth`), 令牌本身不出现
- `更新` Flow 坐标点击系列, maxAttempts 默认 0 的无限尝试语义, 以及异常的任务调用栈和控制台输出
- `更新` Flow 可选步骤 `whenPresent`, 有界循环 `repeatUntil`, 链式候选查找与点击, 集合稳定性及 `snapshot` 快照选项, 并校正 `stableFor` 的默认值为 0
- `新增` [文本间距 (Pangu)](https://supermonster003.github.io/AutoJs6-Documentation/#/pangu) 文档, 覆盖内置 pangu.js 10.1.0 的全局对象, 文本排版, 间距检查及运行环境

- `更新` [HTTP](https://supermonster003.github.io/AutoJs6-Documentation/#/http) 与 [HttpRequestBuilderOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/httpRequestBuilderOptionsType) 的 `isInsecure` / `insecure` 请求范围, 共享客户端配置及证书信任, CT, ECH 和本地网络权限的区别

- `更新` [多媒体](https://supermonster003.github.io/AutoJs6-Documentation/#/media), [设备](https://supermonster003.github.io/AutoJs6-Documentation/#/device), [TTS](https://supermonster003.github.io/AutoJs6-Documentation/#/tts) 和 [设置](https://supermonster003.github.io/AutoJs6-Documentation/#/settings) 的 Android 17 后台音频运行条件, 静默抑制, 可见界面恢复操作及引擎进程边界
- `修复` 离线同步器将插件独立发行版本覆盖为文档内容版本的问题, 保留插件版本并继续核对 contentVersion 和 provenance

- `更新` [运行时](https://supermonster003.github.io/AutoJs6-Documentation/#/runtime) 的本地网络权限名称, Android 17 / targetSdk 37 条件, 异步授权与重试及原生 Socket / MQTT 和插件权限边界

- `新增` [设备](https://supermonster003.github.io/AutoJs6-Documentation/#/device) 的 `pageSize` 只读属性, 说明当前系统页大小的字节单位及 4 KB / 16 KB 用例
- `更新` [OCR](https://supermonster003.github.io/AutoJs6-Documentation/#/ocr) 的动态自动选择, 插件启停热切换, mode/tap 重置规则及单次调用选项
- `更新` [MediaInfo](https://supermonster003.github.io/AutoJs6-Documentation/#/mediainfo) 增加 streamNumber 多流查询, countGet 流计数, infoKind 单位与说明查询, 能力协商及 Complete name 原始路径语义
- `新增` [流程 (Flow)](https://supermonster003.github.io/AutoJs6-Documentation/#/flow), [Flow](https://supermonster003.github.io/AutoJs6-Documentation/#/flowType) 与 [FlowError](https://supermonster003.github.io/AutoJs6-Documentation/#/flowErrorType) 文档, 覆盖异步等待与动作链, 全局起点函数, 等待选项与错误对象
- `新增` [自动化](https://supermonster003.github.io/AutoJs6-Documentation/#/automator) 章节增加工具集 (smartClick, clickIfExists, clickAny, findAny, scrollUntil, typeInto, dismissPopups, collectList, launchAndWait, backUntil, backToApp, toggle, retry), 事件驱动等待 (waitForIdle, waitForEvent, waitForToast, waitForNotification) 以及 auto 的 wait, findWindows, findWindowRoots, explain, dump, stats 条目
- `新增` [选择器](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType) 章节增加 select(syntax) 字符串选择器语法, find(max) 与 findIterator 条目; [控件节点](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectType) 章节增加 isStale, waitUntilGone, waitForStable, fingerprint, toJSON, dumpSubtree, contentInvalid, contextClickable, multiLine, dismissable 条目; [控件集合](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectCollectionType) 章节增加 at, first, last, nonNull, slice 与 performActionEach 等逐个执行条目
- `新增` [全局对象](https://supermonster003.github.io/AutoJs6-Documentation/#/global) 章节增加 waitAsync, waitThenClick, waitForStable, waitForStableThenClick, waitForVisible, waitForHidden, clickWhenStableAfter 条目
- `更新` 按 AutoJs6 6.8.0 无障碍自动化重构修订 automator.isServiceRunning 语义, auto.setFlags (appWindowsFallback, eventAssistedPolling), auto.registerEvent 过滤选项, auto.setWindowFilter 对象形式与 auto.state 的 adoptedByEvent, 罗盘 k 段返回 null 的行为, xxxContains 字面匹配, 控件集合的数组包装方式, 并标注可能永久阻塞的方法
- `新增` [AI](https://supermonster003.github.io/AutoJs6-Documentation/#/ai), [TTS](https://supermonster003.github.io/AutoJs6-Documentation/#/tts), [电源管理](https://supermonster003.github.io/AutoJs6-Documentation/#/powerManager), [应用设置](https://supermonster003.github.io/AutoJs6-Documentation/#/settings), [持久化任务](https://supermonster003.github.io/AutoJs6-Documentation/#/workManager) 和 [系统属性](https://supermonster003.github.io/AutoJs6-Documentation/#/sysprops) 文档
- `新增` [YOLO 目标检测](https://supermonster003.github.io/AutoJs6-Documentation/#/yolo) 文档
- `新增` [Converter](https://supermonster003.github.io/AutoJs6-Documentation/#/cvt), [Formatter](https://supermonster003.github.io/AutoJs6-Documentation/#/fmt), [Jsox](https://supermonster003.github.io/AutoJs6-Documentation/#/jsox), [MediaInfo](https://supermonster003.github.io/AutoJs6-Documentation/#/mediainfo), [MIME](https://supermonster003.github.io/AutoJs6-Documentation/#/mime), [NanoID](https://supermonster003.github.io/AutoJs6-Documentation/#/nanoid), [Pinyin](https://supermonster003.github.io/AutoJs6-Documentation/#/pinyin), [Pinyin4j](https://supermonster003.github.io/AutoJs6-Documentation/#/pinyin4j), [SQLite](https://supermonster003.github.io/AutoJs6-Documentation/#/sqlite) 和 [Zip](https://supermonster003.github.io/AutoJs6-Documentation/#/zip) 文档
- `更新` 根据 AutoJs6 6.8.0 Augmentable API 修订全局对象, 应用, 自动化, 设备, 引擎, 图像, HTTP, 任务, UI 和工具模块的签名, 重载, 默认值及运行条件
- `更新` 补充双开应用, 异步截图, 引擎生命周期事件, WorkManager 兼容接口, OCR Rapid 模式和 WebSocket 字节串等现行 API
- `更新` 刷新 [引擎](https://supermonster003.github.io/AutoJs6-Documentation/#/engines) API, 说明本地 Python 文件通过独立 Python Runtime 插件启动, 且失败时不会回退到 JavaScript
- `更新` 标明条码, 二维码, OCR, OpenCC 和 OpenCV 相关功能的插件运行条件
- `更新` 完成条码, 二维码, 记录器, 上下文, Shell 和运行时章节, 并按 AutoJs6 6.8.0 源码修订签名, 返回值及运行条件
- `优化` 统一 Markdown API 参考格式, 内部类型链接和版本标签, 并将无法从源码确认的旧内容移入 [存疑内容](https://supermonster003.github.io/AutoJs6-Documentation/#/suspicious)
- `优化` 统一 CJK 文本与英文, 数字, 行内代码, 链接及 ASCII 符号混排时的空格
- `优化` 全量生成离线 HTML, JSON 和本地搜索索引, 增加可重复的内容 freshness 检查
- `修复` 聚合页中名称互为前缀的 Markdown include 可能被错误替换的问题

## v1.1.8

<p style="font: bold 0.8em sans-serif; color: #888888">2023/12/01</p>

- `新增` [中文转换 (OpenCC)](https://supermonster003.github.io/AutoJs6-Documentation/#/opencc) 文档
- `新增` [OpenCCConversion](https://supermonster003.github.io/AutoJs6-Documentation/#/openCCConversionType) 类型
- `新增` [选择器](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType) 章节增加 [plus](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectType?id=m-plus) / [append](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectType?id=m-append) 条目
- `新增` [控制台 (Console)](https://supermonster003.github.io/AutoJs6-Documentation/#/console) 章节增加 [setTouchable](https://supermonster003.github.io/AutoJs6-Documentation/#/console?id=m-settouchable) 条目
- `新增` [ConsoleBuildOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/consoleBuildOptionsType) 章节增加 [touchable](https://supermonster003.github.io/AutoJs6-Documentation/#/consoleBuildOptionsType?id=p-touchable) 条目
- `优化` [光学字符识别 (OCR)](https://supermonster003.github.io/AutoJs6-Documentation/#/ocr) 章节增加 Paddle 工作模式使用提示
- `优化` 完善 [Shizuku](https://supermonster003.github.io/AutoJs6-Documentation/#/shizuku) 章节
- `优化` 完善 [选择器](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType) 章节

## v1.1.7

<p style="font: bold 0.8em sans-serif; color: #888888">2023/10/30</p>

- `新增` [Shizuku](https://supermonster003.github.io/AutoJs6-Documentation/#/shizuku) 文档
- `新增` [WebSocket](https://supermonster003.github.io/AutoJs6-Documentation/#/websocketType) 文档
- `新增` [条码 (Barcode)](https://supermonster003.github.io/AutoJs6-Documentation/#/barcode) 文档
- `新增` [二维码 (QR Code)](https://supermonster003.github.io/AutoJs6-Documentation/#/qrcode) 文档
- `优化` 完善 [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节
- `优化` 完善 [光学字符识别 (OCR)](https://supermonster003.github.io/AutoJs6-Documentation/#/ocr) 章节

## v1.1.6

<p style="font: bold 0.8em sans-serif; color: #888888">2023/07/21</p>

- `优化` 完善 [控件节点](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectType) 章节

## v1.1.5

<p style="font: bold 0.8em sans-serif; color: #888888">2023/07/06</p>

- `新增` [密文 (Crypto)](https://supermonster003.github.io/AutoJs6-Documentation/#/crypto) 文档
- `新增` [CryptoCipherOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/cryptoCipherOptionsType) / [CryptoKey](https://supermonster003.github.io/AutoJs6-Documentation/#/cryptoKeyType) / [CryptoKeyPair](https://supermonster003.github.io/AutoJs6-Documentation/#/cryptoKeyPairType) 等类型
- `修复` floaty 模块 widht 拼写失误 _[`issue #1`](https://github.com/SuperMonster003/AutoJs6-Documentation/issues/1)_
- `优化` 完善 [Base64](https://supermonster003.github.io/AutoJs6-Documentation/#/base64) 章节
- `优化` 完善 [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节

## v1.1.4

<p style="font: bold 0.8em sans-serif; color: #888888">2023/05/26</p>

- `新增` [console.resetGlobalLogConfig](https://supermonster003.github.io/AutoJs6-Documentation/#/console?id=m-resetgloballogconfig) 文档
- `新增` [web.newWebSocket](https://supermonster003.github.io/AutoJs6-Documentation/#/web?id=m-newwebsocket) 文档
- `优化` 完善 [全能类型 (Omnipotent Types)](https://supermonster003.github.io/AutoJs6-Documentation/#/omniTypes) 章节
- `优化` 完善 [安卓 API 级别 (Android API Level)](https://supermonster003.github.io/AutoJs6-Documentation/#/apiLevel) 章节

## v1.1.3

<p style="font: bold 0.8em sans-serif; color: #888888">2023/04/29</p>

- `新增` [颜色类 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/colorType) 文档
- `新增` [控制台 (Console)](https://supermonster003.github.io/AutoJs6-Documentation/#/console) 文档
- `新增` [标准化 (Standardization)](https://supermonster003.github.io/AutoJs6-Documentation/#/s13n) 文档
- `新增` [全能类型 (Omnipotent Types)](https://supermonster003.github.io/AutoJs6-Documentation/#/omniTypes) 文档
- `新增` [NoticeBuilder](https://supermonster003.github.io/AutoJs6-Documentation/#/noticeBuilderType) / [NoticeChannelOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/noticeChannelOptionsType) / [NoticeOptions](https://supermonster003.github.io/AutoJs6-Documentation/#/noticeOptionsType) 等类型
- `新增` 示例代码区域增加 Copy 按钮以复制代码内容
- `新增` 文档中的图片内容支持点击以全屏方式查看
- `修复` 文档内容中部分图片资源丢失的问题
- `优化` 生成器根据 properties 文件自动获取 AutoJs6 版本信息
- `优化` 压缩本地 JavaScript 文件以提升页面加载速度
- `优化` 本地化字体文件避免网络条件不佳时影响页面加载速度
- `优化` 部分表格内容强制禁用自动断行以提升阅读体验
- `优化` 完善 [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节
- `优化` 完善 [消息通知 (Notice)](https://supermonster003.github.io/AutoJs6-Documentation/#/notice) 章节
- `优化` 完善 [光学字符识别 (OCR)](https://supermonster003.github.io/AutoJs6-Documentation/#/ocr) 章节

## v1.1.2

<p style="font: bold 0.8em sans-serif; color: #888888">2023/03/21</p>

- `新增` [光学字符识别 (OCR)](https://supermonster003.github.io/AutoJs6-Documentation/#/ocr) 文档
- `新增` [消息通知 (Notice)](https://supermonster003.github.io/AutoJs6-Documentation/#/notice) 文档
- `新增` [HttpRequestHeaders](https://supermonster003.github.io/AutoJs6-Documentation/#/httpRequestHeadersType) / [HttpResponseHeaders](https://supermonster003.github.io/AutoJs6-Documentation/#/httpResponseHeadersType) / [OpenCVRect](https://supermonster003.github.io/AutoJs6-Documentation/#/opencvRectType) 等类型
- `新增` [通知渠道](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=通知渠道) / [HTTP 标头](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=HTTP-标头) / [MIME 类型](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=MIME-类型) / [HTTP 请求方法](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=HTTP-请求方法) 等术语
- `新增` [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节增加 [toColorStateList](https://supermonster003.github.io/AutoJs6-Documentation/#/color?id=m-tocolorstatelist) 及 [setPaintColor](https://supermonster003.github.io/AutoJs6-Documentation/#/color?id=m-setpaintcolor) 条目
- `修复` 文档更新日志条目中的链接无效的问题
- `优化` 完善 [疑难解答 (Q & A)](https://supermonster003.github.io/AutoJs6-Documentation/#/qa) 章节

## v1.1.1

<p style="font: bold 0.8em sans-serif; color: #888888">2023/03/02</p>

- `新增` [Base64](https://supermonster003.github.io/AutoJs6-Documentation/#/base64) 文档
- `新增` [活动 (Activity)](https://supermonster003.github.io/AutoJs6-Documentation/#/activity) 文档
- `新增` [插件 (Plugins)](https://supermonster003.github.io/AutoJs6-Documentation/#/plugins) 文档
- `新增` [存储 (Storages)](https://supermonster003.github.io/AutoJs6-Documentation/#/storages) 文档
- `新增` [万维网 (Web)](https://supermonster003.github.io/AutoJs6-Documentation/#/web) 文档
- `新增` [global.species](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=m-species) 文档
- `新增` [术语](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries) 章节增加 [阈值](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=阈值) / [注入](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries?id=注入) 等条目
- `新增` [数据类型](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes) 章节增加 [Storage](https://supermonster003.github.io/AutoJs6-Documentation/#/storageType) / [ColorDetectionAlgorithm](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes?id=colordetectionalgorithm) / [InjectableWebView](https://supermonster003.github.io/AutoJs6-Documentation/#/injectableWebViewType) 等类型
- `修复` 示例代码中与美元符号 ($) 相关内容可能出现占位符替换失败的问题
- `优化` 完善 [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节

## v1.1.0

<p style="font: bold 0.8em sans-serif; color: #888888">2023/01/21</p>

- `新增` [AutoJs6 本体应用](https://supermonster003.github.io/AutoJs6-Documentation/#/autojs) 文档
- `新增` [颜色列表 (Color Table)](https://supermonster003.github.io/AutoJs6-Documentation/#/colorTable) 文档
- `新增` [版本工具类 (Version)](https://supermonster003.github.io/AutoJs6-Documentation/#/versionType) 文档
- `新增` [数据类型](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes) 章节增加 [RootMode](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes?id=rootmode) / [ColorInt](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes?id=colorint) / [IntRange](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes?id=intrange) 等类型
- `新增` [global.R](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=p-r) 文档
- `新增` [Numberx.clampTo](https://supermonster003.github.io/AutoJs6-Documentation/#/numberx?id=m-clampto) / [Numberx.parseAny](https://supermonster003.github.io/AutoJs6-Documentation/#/numberx?id=m-parseany) 文档
- `优化` 完善 [颜色 (Color)](https://supermonster003.github.io/AutoJs6-Documentation/#/color) 章节

## v1.0.6

<p style="font: bold 0.8em sans-serif; color: #888888">2022/12/18</p>

- `新增` [版本工具类 (Version)](https://supermonster003.github.io/AutoJs6-Documentation/#/versionType) 文档
- `新增` [global.existsAll](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=m-existsall) / [global.existsOne](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=m-existsone) 文档

## v1.0.5

<p style="font: bold 0.8em sans-serif; color: #888888">2022/12/16</p>

- `新增` [global.cX](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=m-cx) / [global.cY](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=m-cy) 等相关文档

## v1.0.4

<p style="font: bold 0.8em sans-serif; color: #888888">2022/12/04</p>

- `新增` [global.exit(e)](https://supermonster003.github.io/AutoJs6-Documentation/#/global?id=exite) 文档
- `新增` [Numberx.check](https://supermonster003.github.io/AutoJs6-Documentation/#/numberx?id=m-check) 文档

## v1.0.3

<p style="font: bold 0.8em sans-serif; color: #888888">2022/12/02</p>

- `优化` App 文档去除右上角 Repo 区域防止遮挡文档内容
- `优化` [选择器](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType) 章节完善选择器行为相关内容
- `优化` 完善 [UiSelector#paste](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType?id=m-paste) 方法相关内容

## v1.0.2

<p style="font: bold 0.8em sans-serif; color: #888888">2022/12/01</p>

- `新增` 夜间模式主题适配
- `新增` [E4X](https://supermonster003.github.io/AutoJs6-Documentation/#/e4x) / [术语](https://supermonster003.github.io/AutoJs6-Documentation/#/glossaries) / [异常](https://supermonster003.github.io/AutoJs6-Documentation/#/exceptions) / [数据类型](https://supermonster003.github.io/AutoJs6-Documentation/#/dataTypes) / [选择器](https://supermonster003.github.io/AutoJs6-Documentation/#/uiSelectorType) / [控件节点](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectType) / [控件集合](https://supermonster003.github.io/AutoJs6-Documentation/#/uiObjectCollectionType) 等条目
- `修复` 章节标题可能显示不全的问题
- `修复` 代码区域滑动时导致页面滑动的问题
- `修复` App 文档无法跳转到其他章节的问题
- `优化` 重新部署文档结构并统一样式 (暂未全部完成)
- `优化` 完善 [脚本化 Java](https://supermonster003.github.io/AutoJs6-Documentation/#/scriptingJava) 章节
- `优化` 支持 Java 等语言的语法高亮 (有限支持)
- `优化` 去除章节标题的锚点标记
- `优化` Web 文档封面适配夜间模式
