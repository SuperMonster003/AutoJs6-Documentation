# 疑难解答 (Q & A)

---

## AutoJs6

### AutoJs6 功能简介

AutoJs6 是 Android 平台支持无障碍服务的 JavaScript 自动化工具.

可用作 JavaScript IDE, 支持 [ 代码补全 / 变量重命名 / 代码格式化 ] 等.

AutoJs6 封装了丰富的 JavaScript 模块, 提供丰富功能, 内置实用工具:

功能

- 图像处理 / 文字识别
- 自动化操作 / 控件操作 / 应用操作
- UI 交互 / 对话框交互 / 悬浮窗控件 / 画布控件
- 多线程编程 / 协程 / 异步编程 / 事件监听
- 文件处理 / 多媒体处理
- 定时任务 / 消息通知
- HTTP 请求
- Shell 语句
- 国际化
- ... ...

工具

- 设备信息 / 传感器信息 / 控件信息
- Base64 编解码 / 密文生成
- 数学运算 / 颜色转换
- ... ...

### AutoJs6 如何使用

详见 [AutoJs6 使用手册](manual) 章节.

### AutoJs6 是否免费

AutoJs6 永久免费, 它是基于开源版本 (Auto.js 4.1.1 alpha2) 二次开发的, 将保持开源免费.

### AutoJs6 目标

开源版本 (Auto.js 4.1.1 alpha2) 是非常好的学习资料, AutoJs6 之所以存在, 恰恰是因为站在巨人的肩膀上.

AutoJs6 的目标是对开源版本 (Auto.js 4.1.1 alpha2) 进行完善及扩展.

### AutoJs6 特色

AutoJs6 对以下功能进行了十足的打磨:

- 夜间模式
- 多语言

同时对已有模块进行了精心优化及扩展:

- [颜色 (colors)](color)
- [选择器 (UiSelector)](uiSelectorType)
- [控件节点 (UiObject)](uiObjectType)
- ... ...

其中尤其具备 AutoJs6 特色的, 当属 [pickup 选择器](uiSelectorType#m-pickup) 及 [compass 控件罗盘](uiObjectType#m-compass).

关于 AutoJs6 的更多内容, 可参阅 [项目更新日志](https://github.com/SuperMonster003/AutoJs6/blob/master/app/src/main/assets-app/doc/CHANGELOG.md).

## 文档

### 文档格式不统一

AutoJs6 文档是在开源版本文档的基础上进行更新和修改的, 目前仅完成部分章节的更新, 未更新的章节依然保留原始文档内容, 因此会存在新旧不同的文档编写格式.<br>
因文档编写需要耗费巨量的时间及精力, 文档更新速度会相对缓慢.<br>
当全部章节完成编写及更新后, 文档将实现格式统一.

### 不支持夜间模式

使用 AutoJs6 查看文档时, 若开启夜间模式后文档依然是亮色主题, 需检查 WebView (或 Google Chrome 等浏览器) 的版本条件:

- API 级别 29 (安卓 10) [Q] 及以上: 版本不低于 76
- API 级别 28 (安卓 9) [P] 及以下: 版本不低于 105

### 内容难以理解

对于存在阅读障碍的文档内容, 可尝试暂时略过, 继续阅读后续内容.<br>
当完整阅读一个章节或小节后, 可能对之前略过内容的进一步理解有所帮助.

## 图像

### OCR 特性

AutoJs6 的 OCR 特性是基于 [Google ML Kit](https://developers.google.com/ml-kit?hl=zh-cn) 的 [文字识别 API](https://developers.google.com/ml-kit/vision/text-recognition/android?hl=zh-cn) 及 [Baidu PaddlePaddle](https://www.paddlepaddle.org.cn/) 的 [Paddle Lite](https://github.com/PaddlePaddle/Paddle-Lite) 实现的.

> 注:<br>
> AutoJs6 基于 MLKit 引擎的 [OCR 实现源码](https://github.com/SuperMonster003/AutoJs6/blob/master/app/src/main/java/org/autojs/autojs/runtime/api/OcrMLKit.kt) 参考自 [TonyJiangWJ](https://github.com/TonyJiangWJ) 的 [Auto.js](https://github.com/TonyJiangWJ/Auto.js) 项目.<br>
> AutoJs6 基于 Paddle Lite 引擎的 [OCR 实现源码](https://github.com/SuperMonster003/AutoJs6/blob/master/app/src/main/java/org/autojs/autojs/runtime/api/OcrPaddle.kt) 源自 [TonyJiangWJ](https://github.com/TonyJiangWJ) 的 [GitHub PR](https://github.com/SuperMonster003/AutoJs6/pull/120).

> 参阅: [光学字符识别 (OCR)](ocr) 模块

### 区域截图

AutoJs6 不支持区域截图.

可通过 [images.captureScreen](image#m-capturescreen) 截取屏幕后使用 [images.clip](image#m-clip) 等方法做进一步处理.

## 定时任务

### 定时运行脚本

脚本右侧菜单 -> 定时任务, 即可定时运行脚本.<br>
需保持 AutoJs6 后台运行, 包括 [ 自启动白名单 / 忽略电池优化 / 忽略后台活动限制 / 系统多任务保留 ] 等.<br>
在设备关屏情况下, 可使用 `device.wakeUp()` 唤醒屏幕.<br>
但 AutoJs6 没有提供解锁功能, 因此可能需要根据设备自行设计解锁代码.

### 定时任务获取外部参数

若脚本由 intent (如网络状态变化等特定事件) 触发启动, 可通过 `engines.myEngine().execArgv.intent` 获取 intent, 进而获取外部参数.

## 无响应与自动重启

AutoJs6 的主线程负责界面与悬浮窗. 主线程卡住或 AutoJs6 进程被系统冻结时, 界面没有反应, 悬浮窗停止刷新, 日志也不再更新. 下面两种情况的处理方式不同. 进程在开启前台服务时被冻结或被禁止启动, 还会导致应用崩溃, 见 [前台服务启动超时](#前台服务启动超时).

### 主线程无响应

脚本在 UI 线程中执行耗时操作或死循环 (如在 `ui.post` 的回调或界面控件的点击回调中) 时, 主线程无法响应.

AutoJs6 6.8.1 起:

- 主线程 10 秒没有响应时, 写入一份无响应报告, 包括全部线程的调用栈, 运行中的脚本与最近一条日志的时间. 报告最多保留 5 份, 可在 "设置 > 开发者 > 开发者选项 > 诊断报告 > 无响应报告" 中查看, 复制或分享.
- 主线程持续无响应达到 "设置 > 脚本运行 > 无响应时自动重启" 所选的时长 (30 秒, 60 秒或 120 秒, 默认 60 秒) 时, 先写入报告, 再自动重启 AutoJs6. 重启后由 "AutoJs6 启动时" 触发的定时任务重新运行, 下次打开 AutoJs6 时提示一次.
- 10 分钟内最多自动重启 2 次, 之后只写入报告, 以免脚本一运行就卡住时反复重启.
- 选择 "关闭" 时只写入报告, 不会重启.
- 调试器已连接或脚本停在断点时不判定为无响应.

> 注: 自动重启会结束 AutoJs6 进程, 运行中的脚本随之停止. 需要在重启后继续运行的脚本, 可在 "脚本右侧菜单 -> 定时任务" 中添加由 "AutoJs6 启动时" 触发的任务.

### 进程被系统冻结

部分系统会在息屏一段时间后冻结或挂起后台应用的进程. 冻结期间脚本无法运行, 悬浮窗与日志停在冻结前的状态. 这不是主线程无响应, AutoJs6 无法自行察觉或恢复, 直到系统解冻进程 (如重新打开 AutoJs6).

AutoJs6 6.8.1 起, 进程解冻后会记录冻结的起始时间与时长 (不含设备深度睡眠), 显示在 "无响应报告" 页面的冻结记录中. 冻结只记录, 下次打开 AutoJs6 时不会提示.

需要在息屏后保持运行时, 可在系统设置中解除对 AutoJs6 的后台限制, 包括 [ 允许自启动 / 忽略电池优化 / 允许后台高耗电 / 在最近任务中锁定 ] 等 (名称因系统而异), 并在 AutoJs6 主页侧拉菜单中开启 "前台服务".

### 前台服务启动超时

开启 "前台服务" (AutoJs6 主页侧拉菜单, 或打包应用设置页中的同名开关) 约 10 秒后应用崩溃, 崩溃日志的开头为:

```text
android.app.ForegroundServiceDidNotStartInTimeException: Context.startForegroundService() did not then call Service.startForeground(): ServiceRecord{... org.autojs.autojs.external.foreground.AppForegroundService}
```

Android 11 及以下的异常名为 `android.app.RemoteServiceException`, 消息相同.

应用请求启动前台服务后, 须在系统规定的时限 (约 10 秒) 内调用 `startForeground()`, 否则系统抛出上述异常并结束应用. 第三方启动管理或冻结工具 (如 Shizuku Next 的 "禁止启动", 绿色守护, 冰箱, 小黑屋) 以及部分厂商的省电策略, 会在这段时间内冻结或拦截应用进程, 使其来不及执行到 `startForeground()`. 该异常由系统在应用主线程的消息中抛出, 调用栈中没有 AutoJs6 的代码, 应用无法捕获, 也无法提前察觉.

处理办法: 在这类工具与系统的省电设置中, 把 AutoJs6 (使用打包应用时为该应用) 加入例外, 不要冻结或禁止启动, 然后重新开启 "前台服务". 系统设置中的后台限制可参阅上一节 [进程被系统冻结](#进程被系统冻结) _[`issue #592`](https://github.com/SuperMonster003/AutoJs6/issues/592)_.

> 注: 这与缺少前台服务权限无关. 打包应用缺少前台服务所需的权限时, 开启 "前台服务" 的表现见 [项目配置 > 始终保留的前台服务权限](projectConfig#始终保留的前台服务权限).

## 脚本执行差异

同样的脚本, 在不同环境 (如设备或系统等) 可能出现执行结果差异, 甚至出现异常而无法正常运行.

### 不同的系统版本

AutoJs6 可以安装在 `Andoird API 24 (7.0) [N]` 及以上的操作系统.

然而不同操作系统 `API` 是有区别的, 有些 `API` 在某个系统版本之后 (甚至之前) 才能使用.

下面列出几个 AutoJs6 中受系统版本影响的方法或属性:

- [notice](notice) 模块的渠道相关功能只能在 `Android API 26 (8.0) [O]` 及以上起作用
- [device.getIMEI()](device#device-getimei) 只能在 `Android API 29 (10) [Q]` 及以下获取到设备 IMEI 值
- [UiSelector#imeEnter](uiSelectorType#m-imeenter) 只能在 `Android API 30 (11) [R]` 及以上才能起作用
- [UiSelector#dragStart](uiSelectorType#m-dragstart) 只能在 `Android API 32 (12.1) [S_V2]` 及以上才能起作用
- [UiSelector#showTextSuggestions](uiSelectorType#m-showtextsuggestions) 只能在 `Android API 33 (13) [TIRAMISU]` 及以上才能起作用
- ... ...

### 不同的设备厂商

因不同设备厂商对操作系统进行了不同程度的定制和修改, 一些 `API` 可能发生变更.

下表列出了部分厂商及操作系统的信息 (排序无先后):

| 厂商或品牌                            | 操作系统                    |
|----------------------------------|-------------------------|
| 魅族 (MEIZU)                       | Flyme OS                |
| 欧珀 (OPPO / Realme)               | 	ColorOS                |
| 小米 (Xiaomi / Redmi / BlackShark) | 	MIUI / HyperOS         |
| 一加 (OnePlus)                     | 氢 OS / Oxygen OS        |
| 维沃 (VIVO / IQOO)                 | 	Funtouch OS / OriginOS |
| 华为 (Huawei / Honor) 	            | EMUI / HarmonyOS        |
| 联想 (Lenovo)                      | 	ZUI                    |
| 酷派 (Coolpad)                     | 	CoolOS                 |
| 卓易 (Droi)                        | 	Freeme OS              |
| 锤子科技 (Smartisan)                 | Smartisan OS            |
| 中兴 (ZTE / 天机 / 远航 / Axon)        | MyOS                    |
| 努比亚 (Nubia / 红魔)                 | REDMAGIC OS             |
| Google Pixel                     | 原生                      |
| AVD (安卓虚拟机)                      | 原生                      |
| 索尼 (Sony / XPERIA)               | 类原生                     |
| 三星 (Samsung)                     | 类原生                     |
| 黑莓 (BlackBerry)                  | 类原生                     |
| LG                               | 类原生                     |
| 摩托罗拉 (Motorola)                  | 类原生                     |
| 诺基亚 (Nokia)                      | 类原生 (仅限部分机型)            |
| 华硕 (ASUS / ZenFone / ROG Phone)  | 类原生                     |
| 宏达电 (HTC)                        | 类原生                     |

由此可见, 想要在众多不同的操作系统中实现完全无差别且无异常的脚本执行效果, 难度是巨大的.

往往需要在实际操作系统中进行功能测试并编写额外的兼容代码, 甚至可能需要查询定制操作系统的开放 `API` 文档 (如果有的话).

> 注: 表格中的信息可能与实际存在出入, 仅供参考.

### 不同的 Auto.js 应用

不同的 Auto.js 应用对 [ JavaScript 封装模块 / Java 包名及类名 ] 等进行了不同程度的 [ 增添 / 修改 / 删减 ], 因此同样的脚本很难在不同 Auto.js 应用上达到同样的运行效果, 甚至出现无法运行的情况.

有以下几种可能的解决方案:

- 继续使用之前编写脚本代码的 Auto.js 应用
- 修改脚本代码以适应新 Auto.js 应用
- 在脚本代码中加入不同 Auto.js 应用的检测, 在对应分支编写兼容代码

### 不同的 AutoJs6 版本

随着 AutoJs6 版本的更新, 一些 `API` 可能出现 [ 新增 / 修改 / 废弃 / 移除 ] 等操作.

当升级 AutoJs6 后, 某个或某些 `API` 出现异常时, 可查询应用文档并定位到相关章节, 根据文档的提示排查并解决上述问题.

如问题仍未解决, 可在 GitHub 的 [历史讨论](#源码与历史讨论) 中搜索相关记录.

## 打包应用

AutoJs6 打包功能并不完善, 打包应用与 AutoJs6 主应用可能有较大的功能和界面差异.

打包功能主要由 [LZX284](https://github.com/LZX284) 贡献开发.

### 图片等资源共同打包及多脚本打包

上述需求需使用 "项目" 功能.

点击 AutoJs6 主页面 "+" 图标, 选择项目, 填写信息后可新建一个项目.<br>
项目支持存放多个 [ 脚本 / 模块 / 资源文件 ].<br>
项目工具栏的 APK 打包图标, 点击可打包一个项目.

例如:<br>
脚本读取同目录 `1.png`: `images.read("./1.png")`.<br>
UI 脚本图片控件引用同目录 `2.png`: `<img src="file://2.png"/>`.<br>
AutoJs6 内置模块支持相对路径引用, 其他情况可能需借助 `files.path()` 转换为绝对路径.

### 打包应用不显示主界面

需使用 "项目" 功能.<br>
新建项目后, 在项目目录 `project.json` 文件中增加以下条目:

```json
{
  "launchConfig": {
    "logsVisible": false
  }
}
```

例如:

```json
{
  "name": "First-Project",
  "versionName": "1.0.0",
  "versionCode": 1,
  "packageName": "org.autojs.example.first",
  "main": "main.js",
  "launchConfig": {
    "logsVisible": false
  }
}
```

也可以在打包页的 "运行配置" 中取消勾选 "启动时显示日志". 已安装的打包应用以其设置页的 "不显示主界面" 开关为准 (参阅 [项目配置 > launchConfig](projectConfig#launchconfig-1)).

> 注: 旧版文档使用的 `"hideLogs": true` 与 `"logsVisible": false` 含义相同, 但 AutoJs6 6.8.1 之前用 hideLogs 写的值在打包出的应用中与写法相反, 每保存一次 project.json (包括打包) 也翻转一次, 建议改用 logsVisible (参阅 [项目配置 > 反向别名](projectConfig#反向别名)).

### 打包应用的共享存储权限

__`6.8.0`__

`project.json` 中的 [launchConfig.requiresSharedStorage](projectConfig#launchconfigrequiressharedstorage) 是布尔值, 默认 `false`. 打包界面的 "启动需要共享存储访问" 选项与此字段对应, 可随打包配置保存.

```json
{
  "launchConfig": {
    "requiresSharedStorage": true
  }
}
```

此选项适用于启动后需要直接读写 `/sdcard/Download` 等共享路径的项目. 打包资源会解包到应用私有目录, 仅使用这些资源或应用专属文件的脚本无需开启. 通过系统文件选择器或 MediaStore 访问文件的项目, 应按相应接口的授权规则处理, 无需仅为这些访问开启此选项. 打包器不会分析脚本代码来推断文件访问需求.

| 配置或状态 | 启动行为 |
| --- | --- |
| `requiresSharedStorage: false` 或未配置 | 不在启动时申请存储权限, 直接执行脚本. 运行中的共享路径访问仍受 Android 权限限制 |
| `requiresSharedStorage: true`, 已有可用授权 | 执行脚本 |
| `requiresSharedStorage: true`, 缺少授权 | 显示存储说明并暂停启动; 取消或拒绝授权不会执行脚本 |
| 从系统权限设置返回 | 重新检查实际权限; 返回设置页本身不代表授权成功 |
| 缺少 Manifest 权限声明 | 提示作者重新打包并包含所需权限 |

Android 11 及以上使用 "所有文件访问" 设置. Android 10 及以下申请旧存储运行时权限, 无法再次弹出授权框时进入应用设置. 旧安装仍具有可用的传统存储访问权限时, 可直接继续启动. "所有文件访问" 不允许访问其他应用的私有目录, 也不保证可访问不可用的卷或任意受限路径.

如果自定义了打包权限列表, 跨系统支持需要保留 `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` 和 `MANAGE_EXTERNAL_STORAGE` 对应的 Android 权限声明. 勾选启动选项不会自动修改权限列表. 更新旧项目后, 作者应按其实际共享路径需求设置此字段, 并验证原有文件能否访问.

同时关闭桌面入口时, 缺少必要存储权限期间会保留桌面入口供用户恢复. 授权后重新启动会应用原有隐藏设置; 也可从打包应用设置页点击 "运行脚本". 开机入口缺少权限时记录停止原因, 保留恢复入口, 不自动弹出授权页面. 存储授权不会豁免开机启动, 后台服务或音频播放的其他系统限制.

### 打包应用中没有的 AutoJs6 页面与类

__`6.8.1`__

打包应用只带运行脚本所需的部分. AutoJs6 自身的页面 (主页, 文件管理, 代码编辑器, 设置, 文档, 打包页等), 以及桌面小部件, 快捷方式, 快捷设置磁贴与 Tasker 插件, 都不在打包应用中. 打包应用有自己的日志页与设置页.

AutoJs6 6.8.1 起, 这些页面与功能的代码, 资源与文字也不再打进打包应用 (此前虽然打进了打包应用, 但其中的页面没有在打包应用中声明, 无法打开), 模板因此约小 4.8 MiB (参阅 [项目配置 > 打包内容](projectConfig#打包内容)). 对脚本的影响:

- 按类名引用 AutoJs6 的界面类 (例如 `org.autojs.autojs.ui` 下的类) 时, 在打包应用中得到的是 Java 包对象而不是类: 用它创建对象或调用静态方法时抛出 TypeError, 传给 importClass 时抛出 "must be called with a class" 错误.
- 这些类不是 AutoJs6 的公开 API, 在 AutoJs6 中也可能随版本变化, 脚本不应依赖它们.
- 需要判断时, 可以检查 `typeof` 的结果: 类存在时为 `"function"`, 不存在时为 `"object"` (Java 包对象).

```js
let MainActivity = Packages.org.autojs.autojs.ui.main.MainActivity;
if (typeof MainActivity !== 'function') {
    console.log('当前应用中没有这个类');
}
```

替代做法:

- 打开页面: [app.startActivity](app#m-startactivity) 在打包应用中可以用 `settings` (`preferences`, `pref`) 与 `console` (`log`) 打开打包应用自己的设置页与日志页, 其他页面简称抛出错误. 打开系统页面或其他应用时使用 Intent (例如指定 action 与 data).
- [console.launch](console#m-launch) 在打包应用中没有效果, 改用 `app.startActivity('console')`.
- 布局分析 (参阅 [app.sendBroadcast](app#app-sendbroadcast-name)) 在打包应用中可用, 但菜单中没有 "生成代码", 该功能只在 AutoJs6 中提供.
- 运行时编译: 打包应用不带 TypeScript 编译器与 R8 编译器的接入代码, 脚本在运行时编译 TypeScript, 调用 [runtime.loadJarWithR8](runtime#m-loadjarwithr8) 或 [runtime.retraceR8Stack](runtime#m-retracer8stack) 时抛出异常, 说明该功能只在 AutoJs6 中可用. 项目中的 TypeScript 在打包时已编译为 JavaScript, 打包应用直接运行编译结果. 加载运行时才得到的 class jar 照旧由打包时的 "运行时 DEX 编译" 决定 (参阅 [项目配置 > 运行时 DEX 编译](projectConfig#运行时-dex-编译)).
- 打包: 打包应用中没有打包功能, 用 AutoJs6 的 ApkBuilder 类打包时抛出异常, 请在 AutoJs6 中打包.
- 其他语言的脚本引擎: Python, Lua, QuickJS, Java 与 Kotlin 脚本由各自的运行时插件执行, 打包应用不能使用这些插件, AutoJs6 6.8.1 起也不再带它们 (以及 AutoJs4 Runtime 插件) 的接入代码. 打包应用中的脚本运行 `.py` 文件时立即抛出异常, 运行 `.lua`, `.java` 或 `.kt` 文件或以 `"quickjs";` 指令开头的脚本时, 该脚本以错误结束; 消息都说明该功能只在 AutoJs6 中可用, 例如 `Lua scripts: only available in AutoJs6, not in packaged applications.`. Python 项目与类型为 `"quickjs"` 的项目不能打包 (参阅 [项目配置 > type](projectConfig#type)), 打包应用中的脚本请使用 JavaScript (Rhino).
- 插件提供的部分模块: AutoJs6 6.8.1 起打包应用不再带 [camera](camera), [gallery](gallery), [terminal](terminal), [yolo](yolo), [installer](installer) 与 [plugins.tools](plugins#插件工具) 的实现, 与设备上是否安装了对应插件无关. 这些模块在打包应用中仍然存在, 状态查询返回 "不可用" (isAvailable 一类返回 `false`, `terminal.state` 返回 `unavailable`, `installer.status` 返回 `{ available: false, reason }`, `installer.authorizer.available` 与 `plugins.tools.list` / `providers` 返回空数组), 其余调用抛出 (Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的错误, 消息说明该功能只在 AutoJs6 中可用, 例如 `camera.open: only available in AutoJs6, not in packaged applications.`. 需要同时在 AutoJs6 与打包应用中运行的脚本, 先检查状态查询的结果再调用.
- 需要插件的部分功能: AutoJs6 6.8.1 起打包应用也不再带 [alarms](alarms), [video](video), [audio](audio), [files.batchRename](files#m-batchrename) 与 Rhino 的 [ai.agent](ai#aiagent) 中需要插件的实现, 与设备上是否安装了对应插件无关. 不需要插件的部分照常可用: [alarms.system](alarms#p-system), [video.record](video#m-record) 与 [audio.record](audio#m-record) 与 AutoJs6 中相同, `files.batchRename` 的历史成员按撤销日志为空时的结果应答 (`history` 返回 `[]`, `undo` 抛出 `UNDO_UNAVAILABLE`), Node.js 与 Bun 的 `ai.agent` 仍委托给已安装的 AutoJs6 执行. 其余部分与上一条相同: `isAvailable` 返回 `false`, Rhino 的 `ai.agent.status()` 返回 `errorCode` 为 `PACKAGED_APP_UNAVAILABLE` 的状态, 其余调用抛出 (Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的错误, 例如 `video.trim: only available in AutoJs6, not in packaged applications.`. 各模块的细节见各页的 "打包应用" 一段.
- 其他功能使用 AutoJs6 提供的脚本 API, 不调用 AutoJs6 的内部类.

只供 AutoJs6 页面使用的几个库 (ZXing, LicensesDialog, JDeferred 等) 同样不在打包应用中, 用到时错误消息之后附带说明; 库的清单与 ZXing 的替代办法见 [打包应用不包含的库](scriptingJava#打包应用不包含的库).

## 代码转换

AutoJs6 支持直接调用 [ Java / Android / 扩展库 ] 等 API.<br>
对于 AutoJs6 没有内置的功能, 可进行 Java 脚本化, 即直接参照 Java (或 Kotlin 等) 源码, 转换为 JavaScript 代码.<br>
例如:

```java
import android.graphics.Bitmap;
import android.graphics.Matrix;

public static Bitmap rotate(Bitmap src, int degrees, float px, float py) {
    if (degrees == 0) return src;
    Matrix matrix = new Matrix();
    matrix.setRotate(degrees, px, py);
    Bitmap ret = Bitmap.createBitmap(src, 0, 0, src.getWidth(), src.getHeight(), matrix, true);
    return ret;
}
```

转换为 JavaScript 代码:

```js
importClass(android.graphics.Bitmap);
importClass(android.graphics.Matrix);

function rotate(src, degrees, px, py) {
    if (degrees == 0) return src;
    let matrix = new Matrix();
    matrix.setRotate(degrees, px, py);
    let ret = Bitmap.createBitmap(src, 0, 0, src.getWidth(), src.getHeight(), matrix, true);
    return ret;
}
```

关于脚本化 Java 的更多信息, 参阅 [Scripting Java - 脚本化 Java](scriptingJava) 章节.

## 源码与历史讨论

AutoJs6 项目已停止维护, 不再处理新的问题与建议. 源码与历史讨论见 GitHub:

- 应用文档: [源码](https://github.com/SuperMonster003/AutoJs6-Documentation), [历史议题](https://github.com/SuperMonster003/AutoJs6-Documentation/issues)
- AutoJs6: [源码](https://github.com/SuperMonster003/AutoJs6), [历史议题](https://github.com/SuperMonster003/AutoJs6/issues)
