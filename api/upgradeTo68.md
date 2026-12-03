# 从 6.7 升级到 6.8 (Upgrade to 6.8)

<!-- type=misc -->

自 AutoJs6 6.8.0 起, OCR, 条码识别, OpenCV, OpenCC, 拼音, 脚本库, 离线文档等过去内置的功能改由独立安装的官方插件提供. 在 6.7 上正常运行的脚本, 升级后报 "缺少依赖插件" 一类错误时, 多数只需要安装对应的插件, 不需要修改代码.

本页面不是脚本 API. 本页列出需要安装哪个插件, 如何一次装齐常用插件, 常见报错的含义, 插件安装失败时的处理办法, 以及 AutoJs6 安装包怎么选.

---

## 快速处理

- 脚本运行时弹出 "需要安装插件" 对话框 (AutoJs6 6.8.1 起): 点 "去安装" 打开插件安装向导, 脚本缺少的插件已预先选中. 点 "本次不再提示" 后, 到 AutoJs6 重新启动之前, 这些插件缺失时不再弹出对话框. 同一次运行只弹出一次, 对话框打开期间发现的其他缺失插件会并入其中.
- 脚本在后台运行 (没有打开的 AutoJs6 界面) 时, 改为发送一条通知, 同时在日志页打印一行带 "去安装" 链接的提示. 点按通知或 "去安装" 都会打开插件安装向导, 缺少的插件已预先选中.
- 也可以直接用插件安装向导按分类勾选并批量安装官方插件, 入口: 设置向导, 主页插件标签页的悬浮按钮菜单, 或插件中心的 "+" 菜单 > "插件安装向导".
- 插件中心的入口为主页抽屉 > "插件中心". 插件中心与插件安装向导的菜单中都有 "从 6.7 升级到 6.8", 用于打开本页.

官方插件安装后默认启用. 插件在插件中心被关闭, 或未获授权时, 功能同样不可用, 需要在插件中心重新启用或授权.

---

## 一次装齐

不想等脚本报错再逐个安装时, 可以在插件安装向导顶部的 "配置" 中选一组插件, 一次装齐:

- "最小": Ace Editor (代码编辑器), APK Builder Template (打包应用) 与 Offline Docs (离线文档), 即在 AutoJs6 中编写, 打包脚本与查阅文档所需的插件.
- "标准" (默认): "最小" 的全部, 加上 OCR 与图像处理 (ML Kit OCR, Paddle OCR PP-OCRv5 与 PP-OCRv6, Rapid OCR PP-OCRv6, OpenCV, 3-Maple Image), 脚本运行时 (Node.js Runtime, TypeScript Engine), 文件管理器中查看文件用的插件 (APK Inspector, 3-Stack Archive, HTML Previewer, Markdown Previewer, MediaInfo), 以及 3-Setup Installer, MCP Server 与 3-Stone AI.
- "全部": 向导列出的全部官方插件.

选好配置后仍可勾选或取消其他插件, 已安装的插件始终保持勾选. 常用的选择可以在向导菜单中 "将当前选择保存为新配置...", 之后在 "配置" 中直接选用.

已经在一台设备上装好插件并调好设置时, AutoJs6 6.8.1 起可以用伴生包把插件清单与设置 (含插件设置) 带到另一台设备: 在原设备的 设置 > 管理 AutoJs6 设置 > 导出伴生包 中制作, 在新设备上用 AutoJs6 打开伴生包, 一次完成插件安装与设置导入, 也可以一并带上权限配置与脚本文件. 详见 [伴生包 (Companion Pack)](companionPack).

---

## 功能与插件对照

下表左列为 AutoJs6 6.7 内置的功能, 右列为 6.8 起提供该功能的官方插件. 插件名称以插件中心显示的为准.

| 6.7 内置的功能 | 6.8 起需要的插件 | 说明 |
| --- | --- | --- |
| [images](image) 中依赖 OpenCV 的方法, 如找图, 找色, 模板匹配, 缩放与滤镜 | OpenCV | 打包的应用用到这些方法时, 需在打包时勾选 OpenCV 插件 |
| [ocr](ocr) 光学字符识别 | ML Kit OCR, Paddle OCR, Rapid OCR 中的任意一个 | 可同时安装多个, 默认按 ML Kit, Paddle, Rapid 的顺序选用 (参阅 [ocr.mode](ocr#p-mode)) |
| [barcode](barcode) 条码与 [qrcode](qrcode) 二维码 | ML Kit Barcode | - |
| [opencc](opencc) 中文简繁转换 | 3-Hanzi CC | - |
| [pinyin](pinyin) 拼音 | Pinyin | - |
| [pinyin4j](pinyin4j) 模块 | Pinyin4j | - |
| Java 类 `net.sourceforge.pinyin4j.*` | Pinyin4j (1.4.0 及以上) | AutoJs6 6.8.1 起 (参阅 [官方插件导出的 Java 包](scriptingJava#官方插件导出的-Java-包)) |
| Java 类 `org.apache.commons.lang3.*`, `org.apache.commons.io.*`, `com.fasterxml.jackson.*` | Java Libraries | AutoJs6 6.8.1 起, 库的版本与 6.7.0 内置的相同 |
| `require` 加载的 axios, cheerio, dayjs, i18n, pangu, lodash 与 Node.js 兼容模块 (buffer, events, fs, os, path, process, nodejs), 以及全局对象 axios, cheerio, dayjs, i18n, pangu | Bundled Libraries | 参阅 [脚本库](bundledLibraries) |
| Java 类 `javax.mail.*` (JavaMail) | 3-Stamp Mail | 改用 [mail](mail) 模块, 不再提供 JavaMail 的 Java 类 |
| [mediainfo](mediainfo) 媒体信息 | MediaInfo | - |
| 应用内终端 | 3-Shell Terminal | 脚本通过 [terminal](terminal) 管理终端会话 |
| 应用内离线文档 | Offline Docs | 也可直接访问在线文档站 |
| 打包应用 | APK Builder Template | 打包时校验模板与 AutoJs6 是否兼容 |
| 安装 APKS / XAPK 等分包安装包 | 3-Setup Installer | 普通 APK 在插件不可用时使用系统安装器 |

Jieba Analysis, ICU4J, Log4j, Flexmark, GitHub API 等 Java 库自 6.8.0 起不再内置, 也没有插件提供, 完整列表参阅 [已不再内置的库](scriptingJava#已不再内置的库).

6.8 还新增了一批需要插件才能使用的功能, 例如运行 Node.js 脚本与项目 (Node.js Runtime 插件), Bun, Python, Lua, QuickJS, Java, Kotlin, TypeScript 脚本 (对应的运行时插件), 以及 [compose](compose), [speech](speech), [gallery](gallery), [installer](installer), [mail](mail), [epub](epub), [yolo](yolo), [ai](ai) 等模块. 模块与插件的完整对应关系参阅 [提供脚本模块的插件](plugins#提供脚本模块的插件).

---

## 常见报错与对应插件

报错的文字随 AutoJs6 的语言变化, 下表的示例为简体中文界面下的文字, 其中带引号的名称为缺少的插件.

| 报错 (示例) | 原因 | 做法 |
| --- | --- | --- |
| `缺少依赖插件: "OpenCV", 可在 AutoJs6 "插件中心" 搜索并在线安装相关的官方插件` | 未安装 OpenCV 插件 | 安装 OpenCV 插件 |
| `缺少 "ML Kit Barcode plugin" 所需的插件. 请先安装插件, 然后重试.` | 未安装提供该模块的插件 | 按 [功能与插件对照](#功能与插件对照) 安装对应插件 |
| `插件 "..." 已在插件中心关闭` (AutoJs6 6.8.1 起), `插件 "..." 未在插件中心启用` (AutoJs6 6.8.0) | 插件已安装, 但在插件中心被关闭 | 在插件中心启用该插件 |
| `插件 "..." 未在插件中心获得授权` | 插件已安装, 但未获授权 | 在插件中心授权该插件 |
| `当前插件需要更高版本的 AutoJs6 宿主环境 (要求 versionCode: ..., 当前 versionCode: ...), 需要升级 AutoJs6.` | 已安装的插件比 AutoJs6 新 | 升级 AutoJs6 |
| `Cannot find module 'dayjs': it is provided by the official plugin "Bundled Libraries", which is not installed. Install the plugin in AutoJs6 > Plugin center.` | `require` 的库或读取的全局对象由 Bundled Libraries 提供, 插件不可用 | 安装或启用 Bundled Libraries, 错误的 `code` 为 `MODULE_NOT_FOUND`, `reason` 的含义参阅 [插件不可用时](bundledLibraries#插件不可用时) |
| `The Java class org.apache.commons.lang3.StringUtils is provided by the official plugin "Java Libraries", which is not installed. Install the plugin in AutoJs6 > Plugin center.` | 用到的 Java 类由 Java Libraries 提供, 插件未安装 | 安装 Java Libraries (AutoJs6 6.8.1 起) |
| `The Java class javax.mail.Session belongs to JavaMail, which AutoJs6 no longer includes since 6.8.0. Use the mail module instead, provided by the plugin "3-Stamp Mail" (AutoJs6 > Plugin center).` | 该 Java 库已不再内置 | 按提示改用替代模块, 没有替代时参阅 [已不再内置的库](scriptingJava#已不再内置的库) |
| `No enabled trusted Node.js runtime plugin service found.` | 运行 Node.js 脚本, 但没有可用的 Node.js Runtime 插件 | 安装并启用 Node.js Runtime 插件 |

脚本用 `try...catch` 自己捕获的插件错误不会弹出 "需要安装插件" 对话框, 需要根据错误消息自行处理.

---

## 不需要插件的行为变化

以下变化与插件无关, 依赖旧行为的脚本可能需要调整:

- Rhino 引擎的 Promise 及部分语法行为改为与 ECMAScript 规范一致, 例如 Promise 回调改为微任务执行, 为 `const` 变量重新赋值时抛出 `TypeError`.
- console 控件及控制台浮动窗口改为显示当前脚本的日志, 全局日志通过 globalconsole 控件或日志页面查看.
- 打包应用的目标 SDK 版本由 29 调整为 37, 共享存储及本地网络访问需要按系统要求授权.

完整的变化列表参阅 AutoJs6 的 [发行历史](https://github.com/SuperMonster003/AutoJs6/blob/master/app/src/main/assets-app/doc/CHANGELOG-zh-Hans.md).

---

## 插件安装失败怎么办

以下说明适用于 AutoJs6 6.8.1 及以上版本. 下载或安装失败的对话框会写明错误与原因, 处理前先查看其中的说明. 在插件中心安装或更新插件时, 下载在后台进行, 进度, 失败原因与 "已下载" 标记显示在该插件的列表项中, 点按列表项右侧的按钮 (更新插件时为新版本号后的 "更新" 按钮) 可查看详情, 重试或安装.

### 插件列表为空或插件索引加载失败

插件列表来自 GitHub 上的插件索引. AutoJs6 先从 `raw.githubusercontent.com` 读取, 失败时自动改用 `cdn.jsdelivr.net` 与 `fastly.jsdelivr.net`. 全部失败时, 插件中心与插件安装向导列出已尝试的域名与各自的错误 (如 "域名无法解析", "连接超时", "安全连接 (TLS) 失败"), 并继续显示上次成功加载的列表.

做法: 检查网络连接与代理设置后重新打开或刷新列表. 只有某个域名失败时, 列表仍可正常加载.

### 插件列表中找不到某个官方插件

官方插件的最新版本需要比已发布的 AutoJs6 更高的版本时, 插件中心暂不列出这个版本; 插件索引中还有该插件较旧的版本时, 列表显示较旧的版本. 这些插件列在插件中心菜单 > "暂缓的插件" 中 (AutoJs6 6.8.1 起), 页面显示各插件要求的 AutoJs6 versionCode 与本机已安装的版本, 可以查看详情与发行历史, 但不能安装. AutoJs6 已停止维护, 6.8.1 是最后一个版本, 要求更高版本的插件版本不会再出现在插件列表中.

做法: 在 "暂缓的插件" 中查看该插件要求的 AutoJs6 版本. 要求的版本已经发布时, 更新 AutoJs6 后再在插件中心安装; 高于 6.8.1 时无法安装, 改用插件列表中较旧的版本.

### 插件下载失败

下载失败时 AutoJs6 自动重试 2 次, 重试与之后再次下载都从中断处继续, 已下载的部分不必重新下载. 仍然失败时, 对话框显示错误, 域名, HTTP 状态与已下载的大小 (插件中心在列表项中显示失败原因, 点按按钮打开该对话框), 并在 "其他下载方式" 中提供:

- "复制下载链接": 复制插件安装包的下载地址, 在其他设备或网络下载后传到本机安装.
- "用浏览器下载": 用浏览器下载安装包, 下载完成后在浏览器或文件管理器中打开安装包即可安装.
- "用系统下载管理器下载": 由系统下载管理器下载, 完成后自动继续安装.

插件安装向导批量安装时, 安装结束后的汇总列出下载失败的插件, 其中的 "其他下载方式" 同样提供以上三种方式 (失败的插件有多个时先选择其中一个).

手动下载的安装包也可以在插件中心的 "+" 菜单 > 从 "本地文件" 安装.

### 安装包检查未通过

AutoJs6 在安装前检查下载的安装包, 检查未通过时不开始安装, 对话框说明具体原因:

| 原因 | 做法 |
| --- | --- |
| 文件大小与索引不符, 或不是有效的安装包 | 下载不完整或文件已被替换, 重新下载, 必要时换用其他下载方式 |
| 包名或版本号 (versionCode) 与索引不符 | 下载到的不是所选的插件或版本, 重新下载; 仍不符时可能是索引尚未更新, 稍后再试 |
| 签名与已安装的版本不同 | 需要先卸载已安装的版本再安装, 卸载会清除该插件的数据 |
| 版本低于已安装的版本 | Android 不允许直接降级安装, 需要先卸载已安装的版本. 插件中心提示需要改装较低的配套版本时, 点 "重新安装" 会先下载并校验配套版本, 再请求卸载, 卸载完成后插件中心在显示时自动安装配套版本 (卸载会清除该插件的数据; 在卸载对话框中取消即结束本次重新安装) |
| 需要更高的 Android 版本 | 该插件不支持本设备的 Android 版本 |
| 只支持其他 CPU 架构 (ABI) | 改选 `universal` 或与本设备 ABI 一致的插件变体 |
| 存储空间不足 | 清理存储空间后重试 |

### 安装被系统阻止或取消

- 首次安装时, 系统可能要求允许 AutoJs6 安装未知应用, 按系统提示允许后重试.
- "安装被设备策略或用户限制阻止": 设备的管理策略或系统设置禁止安装应用, 需要在系统设置中解除限制.
- 取消安装或安装失败后, 下载并校验过的安装包会保留, 插件中心列表项标为 "已下载" 并显示原因, 再次点按即重新校验并安装, 无需重新下载. 安装包 7 天未使用时自动删除, 也可以在 插件中心菜单 > 全局设置 > "安装包缓存" 查看占用并清理.
- 安装 APKS / XAPK 等分包安装包需要 3-Setup Installer 插件. 具备 Shizuku, Root 或 Dhizuku 授权时, 插件安装向导可以通过该插件静默安装.

### 插件中心显示 "[ 旧 SDK 插件 ]"

这是本机已安装, 但任何插件索引都未收录的旧版 SDK 插件, 例如为其他 Auto.js 版本开发的插件. AutoJs6 6.8 的 ocr 等模块不使用这类插件, 需要相应的功能时, 请安装 [功能与插件对照](#功能与插件对照) 中的官方插件.

---

## AutoJs6 安装包怎么选

每个版本的 [发行页面](https://github.com/SuperMonster003/AutoJs6/releases) 提供 5 个 APK, 功能相同, 区别只在于文件名中的 ABI (内置原生库适用的 CPU 架构):

- `arm64-v8a`: 64 位 ARM 设备, 即近年的绝大多数手机与平板.
- `armeabi-v7a`: 32 位 ARM 设备, 多为较旧的手机, 或只运行 32 位应用的系统.
- `x86_64` / `x86`: x86 架构的设备, 主要是电脑上的 Android 模拟器 (`x86_64` 为 64 位, `x86` 为 32 位).
- `universal`: 包含以上全部 ABI, 可安装在任何设备上, 体积只略大于单一 ABI 版本 (以 6.8.0 为例约多 1.2 MB).

不确定下载哪个时, 选择文件名含 `universal` 的 APK. 各 APK 签名与版本号相同, 之后可以互相覆盖安装. 从 6.7 升级时直接覆盖安装, 已有的脚本与设置会保留.

部分插件同样按 ABI 拆分发布. 插件支持的 ABI 与本设备不符时, 插件中心在下载前给出提示.

在 AutoJs6 进程内加载的插件 (如 OpenCV, ImageQuant 与 3-Block Compose) 需与 AutoJs6 进程的 ABI 一致. 例如在支持 ARM 转译的 x86_64 模拟器上安装了 `arm64-v8a` 的 AutoJs6 安装包时, 这类插件也要使用 `arm64-v8a` 的安装包. AutoJs6 6.8.1 起, 插件中心按 AutoJs6 进程的 ABI 为这类插件选择安装包, 插件的 ABI 与进程的 ABI 都不一致时在下载或开启前给出提示.

需要手动指定插件的 ABI 时 (AutoJs6 6.8.1 起), 在插件中心打开插件详情, 从菜单中选择 "选择 ABI 下载安装". 列表列出该插件各 ABI 的安装包与通用包, 设备不支持, 该版本没有提供, 或与 AutoJs6 进程的 ABI 不一致的项置灰并写明原因. 所选 ABI 按插件记住, 之后的更新与 "全部更新" 都沿用, 新版本没有所选 ABI 的安装包时本次按自动选择, 插件详情, 更新对话框与 "全部更新" 中都会说明, "全部更新" 对话框顶部还会列出这些插件; 也可以改回 "自动".

---

## 相关链接

- [插件](plugins)
- [脚本库 (Bundled Libraries)](bundledLibraries)
- [官方插件导出的 Java 包](scriptingJava#官方插件导出的-Java-包)
- [AutoJs6 发行页面](https://github.com/SuperMonster003/AutoJs6/releases)
