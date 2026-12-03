# 项目配置 (project.json)

<!-- type=misc -->

`project.json` 是 AutoJs6 项目的配置文件, 放在项目目录的根目录. 含有 `project.json` 的目录即为一个项目, 可以存放多个脚本, 模块与资源文件 (参阅 [疑难解答 > 图片等资源共同打包及多脚本打包](qa#图片等资源共同打包及多脚本打包)).

本页面不是脚本 API. 本页说明 `project.json` 的全部键: 类型, 默认值, 取值范围, 别名, 保存时的行为, 以及运行项目和打包应用时各自读取哪些键. 字段信息以 AutoJs6 源码为准, 起始版本只在能够确认时注明.

---

## 文件位置与作用

- 文件名固定为 `project.json`, 位于项目目录的根目录. 新建项目时 AutoJs6 自动生成该文件.
- 在文件管理中进入项目目录后, 顶部的项目工具栏提供运行, 打包与编辑按钮. 编辑按钮打开 [项目配置页](#项目配置页), 打包按钮打开打包页; 两个页面都会把修改写回 `project.json` (参阅 [保存时的行为](#保存时的行为)).
- 项目文件夹所在的行也有运行与编辑按钮, 不必进入目录即可运行项目或打开项目配置页 (AutoJs6 6.8.1 起). Python 项目只有运行按钮; 行较窄时两个按钮收进该行的 "更多" 菜单.
- 运行项目时读取 [main](#main), [type](#type), [useFeatures](#usefeatures), [node](#node) 与 [bun](#bun) 的部分键; [agent](#agent) 段用于把项目登记为 Agent 可调用的脚本.
- 打包应用时读取 [name](#name), [packageName](#packagename), [versionName](#versionname), [versionCode](#versioncode), [icon](#icon), [abis](#abis), [libs](#libs), [locales](#locales), [permissions](#permissions), [accessibilityService](#accessibilityservice), [notificationListenerService](#notificationlistenerservice), [signatureScheme](#signaturescheme), [excludeDirs](#excludedirs), [launchConfig](#launchconfig) 与 [build](#build). [launchConfig](#launchconfig) 只对打包应用起作用. 打包应用运行时还读取 [useFeatures](#usefeatures) (AutoJs6 6.8.1 起, 条件见该条).
- 运行项目只要求 [name](#name) 与 [main](#main) 两项 (AutoJs6 6.8.1 起; 此前通过 VSCode 插件或 JetBrains 插件运行缺少 packageName, versionName 或 versionCode 的项目时, 项目会被判定为无效). 读不到有效配置 (例如缺少 name) 时, 普通 JavaScript 项目按默认的 `main.js` 运行, useFeatures 也不生效.
- 打包还要求 [packageName](#packagename), [versionName](#versionname) 与大于 0 的 [versionCode](#versioncode). 缺少 packageName 或 versionName 时, 项目工具栏不显示打包按钮.

---

## 完整示例

下例包含打包常用的键. 只在 AutoJs6 中运行的项目, 写 `name` 与 `main` 即可.

```json
{
    "name": "示例项目",
    "packageName": "org.example.demo",
    "versionName": "1.0.0",
    "versionCode": 1,
    "main": "main.js",
    "icon": "res/logo.png",
    "abis": ["arm64-v8a", "armeabi-v7a"],
    "libs": ["OpenCV", "Paddle OCR"],
    "permissions": [
        "android.permission.WAKE_LOCK",
        "android.permission.INTERNET",
        "android.permission.POST_NOTIFICATIONS",
        "android.permission.FOREGROUND_SERVICE",
        "android.permission.FOREGROUND_SERVICE_SPECIAL_USE"
    ],
    "signatureScheme": "V1 + V2",
    "excludeDirs": ["build", "tests"],
    "launchConfig": {
        "logsVisible": true,
        "splashVisible": true,
        "launcherVisible": true,
        "logShortcutVisible": false,
        "settingsShortcutVisible": false,
        "runOnBoot": false,
        "requiresSharedStorage": false,
        "slug": "Powered by AutoJs6"
    },
    "build": {
        "id": "3C1F0A2B-3",
        "number": 3,
        "time": 1762934400000
    }
}
```

`build` 段由打包流程生成, 一般不需要手写. `node`, `bun` 与 `agent` 段的示例见各自的章节.

---

## 键名与读取规则

- 键名不区分大小写, 并忽略字母与数字以外的字符. 例如 `versionCode`, `version_code` 与 `VERSION-CODE` 等价. 此规则适用于顶层, [launchConfig](#launchconfig) 与 [build](#build) 段 (AutoJs6 6.6.2 起).
- 许多键有别名, 例如 `package` 等价于 [packageName](#packagename). 各键的别名列在对应条目中, 来自 AutoJs4 与 AutoX 的别名另见 [别名与兼容](#别名与兼容).
- 规范键与别名 (或同一键的不同写法) 同时出现时, 读取取 JSON 中最后出现的那个, 不报错; 保存时的处理见 [保存时的行为](#保存时的行为).
- 布尔类型的键只接受 JSON 布尔值 `true` / `false`, 不接受字符串 `"true"`. 值为 `null` 的键视为未写.
- [node](#node) 与 [bun](#bun) 段内的键名区分大小写, 不支持别名与宽松写法.
- [agent](#agent) 段的键名必须写作小写 `agent`, 段内的键名区分大小写. 含有 agent 段的 `project.json` 必须是严格 JSON (不能有注释或末尾多余的逗号), 否则项目不会被登记.
- `project.json` 不是合法 JSON 时, AutoJs6 先尝试修复常见的格式错误, 仍然失败时尽可能还原关键信息 (AutoJs6 6.6.1 起), 此时 name 为空则取项目目录名. 这一还原不能代替修正文件, 规则如下:
    - 识别顶层, [launchConfig](#launchconfig) 与 [build](#build) 段的全部键与别名 (AutoJs6 6.8.1 起; 此前部分写法会被忽略, 按默认值处理, 例如顶层的 `version`, `mainScript` 与 `ignoredDirs`, launchConfig 的 `showLogs` 与 `splashText`, build 段的 `id`, `number` 与 `time`).
    - `version`, `package`, `signature`, `ignore` 与 `feature` 只在顶层识别; `id`, `number` 与 `time` 只在 build 段 (或其别名 `buildInfo`) 内识别. 其余键在全文中查找, 写在注释或未知段中的同名键也可能被读取.
    - 不读取 [node](#node), [bun](#bun) 与 [agent](#agent) 段 (AutoJs6 6.8.1 起; 此前段中的同名键可能被当作项目配置读取, 例如写在顶层 permissions 之后的 `node.permissions` 被当作打包应用的权限清单).
    - 同一个键以多种写法出现时取规范键, 不按出现的先后.
    - 键与值可以用双引号或单引号书写, 也可以不加引号 (AutoJs6 6.8.1 起; 此前只识别双引号, 未加引号的键与字符串值不识别). 未加引号的键, 字符串值与段名按正常读取的宽松规则识别: 遇到空白, 逗号, 冒号, 括号, `/`, `\`, `;`, `#` 或 `=` 即结束, 其中的引号是普通字符, 例如 `name: My_App` 与 `"name": "My_App"` 等价, `node: {...}` 段同样不读取. 数字与 `true` / `false` (不加引号, 不区分大小写) 写给字符串类型的键时, 与正常读取相同, 数字按原文读取, `true` / `false` 读作小写. 字符串中的冒号与逗号不会被当作键.
    - 列表项同样可以不加引号, 也可以与加引号的项混写, 例如 `assets: [a.js, "b c.js"]` 与 `"assets": ["a.js", "b c.js"]` 等价 (AutoJs6 6.8.1 起; 此前列表项须加双引号, 只能用逗号分隔, 不能有注释或末尾多余的逗号, 否则整个列表不识别). 未加引号的列表项按上一条的规则识别, 因此含 `/` 的路径 (例如 `"scripts/a.js"`) 仍须加引号, 数字与 `true` / `false` 同样按原文读取或读作小写. 项之间可以用逗号或分号分隔, 可以有注释; 空项, `null` 项与末尾多余的逗号被忽略. 列表中有嵌套的列表或对象, 某项后紧跟冒号或等号, 两项之间缺少分隔符, 或列表没有闭合时, 正常读取会报错, 还原同样不读取这个列表, 这一处按未写处理, 不影响其他位置可以读取的同名键.
    - 字符串与列表项中的转义按正常读取的规则还原, 例如 `\"` 还原为 `"`, `\u4e2d` 还原为 `中` (AutoJs6 6.8.1 起; 此前保持原样). 正常读取会报错的转义 (例如 `\x`) 保持原样. 键名与段名中的转义同样先还原再比较, 例如 `"\u006eame"` 识别为 name, `"\u006eode"` 段同样不读取 (AutoJs6 6.8.1 起; 此前用转义写的键名不识别).
    - 用段名别名写的段 (例如 `launch`, `buildInfo`) 保存后保留原写法, 与正常读取相同 (AutoJs6 6.8.1 起; 此前写为规范名, 见 [保存时的行为](#保存时的行为)).

---

## 项目配置页

项目工具栏或项目文件夹行的编辑按钮打开项目配置页. 页面中的项与 `project.json` 的键对应如下 ("项目类型" 及其后的各项自 AutoJs6 6.8.1 起):

| 页面中的项 | 键 |
| --- | --- |
| "应用名称", "包名", "版本名称", "版本号", "图标" | [name](#name), [packageName](#packagename), [versionName](#versionname), [versionCode](#versioncode), [icon](#icon) |
| "主脚本文件名" | [main](#main) |
| "项目类型" | [type](#type): "JavaScript (Rhino)" 不写此键, 另可选 Node.js (`"node"`), Bun (`"bun"`) 与 Python (`"python"`) |
| "启用续体" | [useFeatures](#usefeatures) 中的 `"continuation"` |
| "启动需要共享存储访问" 等 7 个复选框与 "启动页标语文本" | [launchConfig](#launchconfig-1) 的 8 个键 |
| "打包选项" (默认折叠): "支持 ABI", "支持库", "需要的权限", "签名方案", "保留语言", "排除目录", "系统服务" | [abis](#abis), [libs](#libs), [permissions](#permissions), [signatureScheme](#signaturescheme), [locales](#locales), [excludeDirs](#excludedirs), [accessibilityService](#accessibilityservice) 与 [notificationListenerService](#notificationlistenerservice) |

说明:

- "打包选项" 与打包页的同名选项写同一组键, 选项列表也相同. 点按取值打开选择列表, 点 "确定" 后才写入页面.
- 页面不认识的值保持不变: 手写的项目类型, 不在列表中的 ABI 名称, 依赖库, 权限或签名方案显示在选择列表末尾并处于选中状态, 取消选中才会删除. 打包页则只保留列表中的项 (见 [打包页的权限列表](#打包页的权限列表)).
- 在选择列表中点 "确定" 后, ABI 与权限的简写 (例如 `v8a`, `"wake-lock"`) 改写为完整名称; 不打开列表时保持原写法.
- "需要的权限" 中 `FOREGROUND_SERVICE` 与 `FOREGROUND_SERVICE_SPECIAL_USE` 两项总是选中且不能取消 (见 [始终保留的前台服务权限](#始终保留的前台服务权限)). 文件中没有这两项时, 在列表中点 "确定" 后加入.
- "保留语言" 与打包页相同: 英文始终保留, 选中全部语言 (或点 "全部语言") 时不写 [locales](#locales).
- "排除目录" 列出已排除的目录与项目根目录下的其他目录 (以 `.` 开头的除外), "添加目录" 可以输入更深的相对路径 (例如 `test/data`). 与打包页不同, 这里不自动加入 `build`.
- "系统服务" 点按后展开 "无障碍服务" 与 "通知监听服务" 两个复选框, 勾选时不写对应的键, 取消勾选时写入 `false`.
- 工具栏菜单 (右上角) 的 "编辑 project.json" 先保存页面, 再用 AutoJs6 的编辑器打开 `project.json`. 在编辑器中修改并保存后返回, 页面重新读取文件并提示 "project.json 已在编辑器中修改"; 文件读不出有效配置时页面保持原内容并提示项目无效, 此时在页面中保存会按页面的内容写出各键.

## 保存时的行为

项目配置页保存, 打包页保存或打包, 打包完成后写回打包信息, 以及新建项目时, AutoJs6 都会按当前配置写出 `project.json` 的各键, 并与原文件合并 (合并自 AutoJs6 6.8.1 起):

- 保留用户原来的键名 (AutoJs6 6.7.0 起). 例如原文件用 `package`, 保存后仍是 `package`, 不会改成 `packageName`. 需要统一改为规范键名时, 见 [改用规范键名](#改用规范键名).
- 本页没有列出的键 (未知键) 保留原值与原位置, 例如 AutoJs4 的 `scripts` 或其他工具写入的键; [launchConfig](#launchconfig-1), [build](#build-1), [node](#node), [bun](#bun) 与 [agent](#agent) 段中的未知键同样保留 (AutoJs6 6.8.1 起; 此前未知键在保存后消失).
- 键的顺序保持原文件的顺序. 原文件没有的键依次加在末尾, 段内的键加在该段的末尾.
- 有默认值的键会被写出. 例如没有写 permissions 的项目, 保存后出现默认的 13 项权限; launchConfig 的 8 个键全部写出; agent 段写出 risk, confirm, timeoutMs 等的默认值.
- 值为空 (未设置) 的键不写出, 原文件中的这类键被删除. 例如在打包页把 "保留语言" 改回全部语言后, `locales` 被删除.
- 在项目配置页或打包页保存时, 同一个键同时以两种写法出现 (例如同时有 `packageName` 与 `package`) 会报键名冲突, 需要先删去其中一个 (AutoJs6 6.7.0 起). 打包完成后写回打包信息时不报错, 保留原写法的那个.
- 打包页保存时, [excludeDirs](#excludedirs) 总会加入 `build` 目录, [permissions](#permissions) 写成完整的权限名.
- 反向别名 (例如 `hideLogs`) 在 AutoJs6 6.8.1 之前打包时与写法相反, 每保存一次值也翻转一次, 见 [反向别名](#反向别名).

### 改用规范键名

项目配置页工具栏的菜单 (右上角) 中有 "改用规范键名" (AutoJs6 6.8.1 起), 用于把 `project.json` 中用别名或其他写法写的键一次改为规范键名. 确认后:

- 别名改为规范键, 例如 `package` 改为 `packageName`, AutoX 的 `splashText` 改为 `slug`.
- 规范键的其他写法改为规范写法, 例如 `version_code` 改为 `versionCode` (见 [键名与读取规则](#键名与读取规则)).
- 段名别名改为规范段名, 例如 `launch` 改为 `launchConfig`, `buildInfo` 改为 `build`.
- [反向别名](#反向别名) 改名时把值取反, 例如 `"hideLogs": true` 改为 `"logsVisible": false`, 含义不变.
- 此后保存与打包都写规范键名.

说明:

- 只有 `project.json` 中有上述键时, 菜单中才出现该项. [node](#node), [bun](#bun) 与 [agent](#agent) 段的键名没有别名, 不受影响.
- 确认前的对话框按段列出将要改名的键, 反向别名同时列出改名前后的值.
- 只改键名, 各项设置不变. 文件按正常保存的方式写出: 改名的键留在原来的位置, 未知键保留, 有默认值的键同样会写出 (见上文). 同一个键以多种写法同时出现时, 按读取时生效的那个 (JSON 中最后出现的) 写出规范键.
- 改写的是已保存的 `project.json`. 页面中尚未保存的修改不会一并写入, 之后保存时同样写规范键名.
- `project.json` 不是合法 JSON (需要修复或还原才能读取) 时不能改用, 会提示先修正文件. 修复与还原只是尽可能读出关键信息, 按它们的结果改写可能改动键名以外的内容.
- 较早版本的 AutoJs6 以及 AutoJs4 与 AutoX 不识别部分规范键名. 例如 launchConfig 的 `logsVisible`, `slug` 与 build 段的 `id` 自 AutoJs6 6.6.2 起才能识别, [excludeDirs](#excludedirs) 自 6.7.0 起; AutoJs4 与 AutoX 只识别各自的写法 (见 [来自 AutoJs4 与 AutoX 的键](#来自-autojs4-与-autox-的键)). 需要与这些版本共用同一个项目时, 请保留原键名.
- 不改用也可以: 保留原键名时, 读取与打包的结果与改用后相同 (反向别名自 AutoJs6 6.8.1 起保存时也正确取反).

---

## 顶层字段

### name

- 类型: [string](dataTypes#string)
- 别名: `projectName`
- 运行与打包都必须填写.

项目名称. 打包时作为打包应用的应用名称, 输出的 APK 文件名为 `<name>_v<versionName>.apk`.

### versionName

- 类型: [string](dataTypes#string)
- 别名: `version`
- 打包时必须填写.

版本名称, 例如 `"1.0.0"`, 写入打包应用.

### versionCode

- 类型: [number](dataTypes#number) (整数)
- 默认值: `1`
- 打包时必须大于 0.

版本号, 写入打包应用. 项目配置页要求它在 32 位整数范围内. 覆盖安装打包应用时, Android 要求新版本号不小于已安装的版本号.

### packageName

- 类型: [string](dataTypes#string)
- 别名: `package`
- 打包时必须填写.

打包应用的包名, 例如 `"org.example.demo"`. 至少两段, 以 `.` 分隔, 每段以英文字母开头, 只含英文字母, 数字与下划线.

### main

- 类型: [string](dataTypes#string)
- 默认值: `"main.js"`
- 别名: `mainName`, `mainScript`, `mainScriptName`, `mainScriptFile`, `mainScriptFileName`, `mainFile`, `mainFileName`

主脚本路径, 相对于项目目录. 运行项目时以项目目录为工作目录运行主脚本. 打包时主脚本不能位于项目目录之外.

- 主脚本不在项目根目录时 (例如 `"src/main.js"`), 主脚本中以相对路径 `require` 的模块先在项目根目录下查找, 找不到时再到主脚本所在目录下查找 (AutoJs6 6.8.1 起).
- [type](#type) 为 `"node"` 时, 主脚本的扩展名可以是 `js`, `cjs`, `mjs`, `ts`, `cts` 或 `mts`.
- 主脚本为 `.py` 文件时必须同时声明 [type](#type) 为 `"python"`.
- 项目登记为 Agent 脚本时, 同时写了多个别名且取值不同的, 执行会被拒绝.

### type

- 类型: [string](dataTypes#string)
- 别名: `projectType`

项目类型. 未写时为普通的 AutoJs6 (Rhino 引擎) 项目.

| 取值 | 作用 |
| --- | --- |
| `"node"` | Node.js 项目 (不区分大小写). 运行时使用 Node.js 引擎, 打包时自动带入 Node.js Runtime |
| `"python"` | Python 项目. 主脚本为 `.py` 文件时必须声明; Python 项目不能打包 |
| `"bun"` | 打包时带入 Bun 运行时. 运行时是否使用 Bun 引擎由文件名 (如 `.bun.js`) 或 `"bun"` 指令决定, 不由此项决定 (参阅 [运行时 API](runtimeApis)) |
| `"quickjs"` | 打包时被拒绝, 打包应用不支持 QuickJS |

### assets

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`
- 别名: `asset`, `assetList`

目前没有任何功能读取此项, 只在保存时保留. 打包时整个项目目录 ([excludeDirs](#excludedirs) 中的目录除外) 都会进入打包应用, 不需要逐个列出资源文件.

### excludeDirs

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`
- 别名: `ignoredDirs` (AutoJs4, AutoX), `ignore`, `excludedDirs`

打包时排除的目录, 相对于项目目录, 末尾的 `/` 可以省略. 打包页保存时总会加入打包输出目录 `build`, 项目配置页的 "排除目录" 不自动加入. 使用别名 `excludedDirs` 时项目配置无法解析的问题已于 AutoJs6 6.7.0 修复 _[`issue #428`](https://github.com/SuperMonster003/AutoJs6/issues/428)_.

### launchConfig

- 类型: [object](dataTypes#object)
- 别名: `launch`

打包应用的启动配置, 见 [launchConfig](#launchconfig-1) 一节.

### build

- 类型: [object](dataTypes#object)
- 别名: `buildInfo`

打包信息, 见 [build](#build-1) 一节.

### icon

- 类型: [string](dataTypes#string)
- 别名: `iconPath`

图标图片的路径, 相对于项目目录. 打包时用它替换打包应用的启动器图标. 新建项目时为 `"res/logo.png"`.

### abis

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`
- 别名: `abi`, `abiList`

打包应用包含的 ABI 架构, 可选 `arm64-v8a`, `armeabi-v7a`, `x86_64`, `x86` 与 `armeabi`, 打包页与项目配置页也接受常见简写 (如 `arm64`, `v8a`, `arm64_v8a`, `armv7`; `arm64` 自 AutoJs6 6.8.1 起). 未写或为空时, 打包页预选本机支持的 ABI. 无效的名称在打包页显示为不可用, 打包至少需要一个 ABI (AutoJs6 6.6.0 起).

### libs

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`
- 别名: `lib`, `libList`

打包应用带入的扩展库, 写名称或简写均可, 不区分大小写 (AutoJs6 6.6.0 起). 可用名称与简写:

| 名称 | 简写 |
| --- | --- |
| `OpenCV` | `cv` |
| `MLKit OCR` | `mlkit`, `mlkitocr`, `mlkit-ocr`, `mlkit_ocr` |
| `Paddle OCR` | `paddle`, `paddleocr`, `paddle-ocr`, `paddle_ocr` |
| `Rapid OCR` | `rapid`, `rapidocr`, `rapid-ocr`, `rapid_ocr` |
| `OpenCC` | `cc` |
| `Pinyin` | `pin` |
| `Pinyin4j` | `pinyin4j`, `pinyin-4j`, `pinyin_4j` |
| `MLKit Barcode` | `barcode`, `mlkit-barcode`, `mlkit_barcode` |
| `MediaInfo` | `mediainfo`, `media-info`, `media_info` |
| `Image Quantization` | `imagequant`, `image-quant`, `image-quantization`, `image_quant`, `image_quantization` |
| `Bundled Libraries` | `bundled-libraries`, `bundled_libraries`, `bundledlibraries` |
| `Java Libraries` | `java-libraries`, `java_libraries`, `javalibraries` |
| `Node.js Runtime` | `node`, `nodejs`, `node.js`, `node-runtime`, `nodejs-runtime` |
| `Embedded Node.js` | `embedded-node`, `embedded-nodejs`, `embedded_nodejs` |
| `Runtime DEX Compilation` | `runtime-dex-compilation`, `runtime_dex_compilation`, `runtimedexcompilation`, `dex-compiler`, `dex_compiler`, `dexcompiler` |

终端模拟器 (Terminal Emulator) 总是带入, 不需要声明. [type](#type) 为 `"node"` 的项目总是带入 `Node.js Runtime`. 打包应用使用 images 等依赖 OpenCV 的功能时需要声明 `OpenCV`.

`Runtime DEX Compilation` 不是扩展库, 而是让打包应用在运行时把 class 文件转换为 DEX 的编译器, 对应打包页的 "运行时 DEX 编译" (AutoJs6 6.8.1 起, 需要 APK Builder Template 插件 1.3.0 及以上), 见 [运行时 DEX 编译](#运行时-dex-编译).

### locales

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: 未设置 (保留全部语言)

打包应用保留的界面语言, 对应打包页的 "保留语言" (AutoJs6 6.8.1 起, 需要 APK Builder Template 插件 1.3.0 及以上). 可用的值:

| 值 | 语言 | 不保留时约减少 |
| --- | --- | ---: |
| `zh-Hans` | 简体中文 | 0.08 MiB |
| `zh-Hant-HK` | 繁体中文 (香港) | 0.07 MiB |
| `zh-Hant-TW` | 繁体中文 (台湾) | 0.08 MiB |
| `en` | 英文 | 始终保留 |
| `fr` | 法文 | 0.12 MiB |
| `es` | 西班牙文 | 0.12 MiB |
| `ja` | 日文 | 0.13 MiB |
| `ko` | 韩文 | 0.12 MiB |
| `ru` | 俄文 | 0.16 MiB |
| `ar` | 阿拉伯文 | 0.13 MiB |

- 打包时移除其余语言的界面文字与语言文件, 系统的应用语言列表只列出保留的语言, 安装包随之变小. 每种语言减少的体积见上表, 为 AutoJs6 6.8.1 模板中该语言界面文字的字节数, 与所选 ABI 无关; 只保留简体中文与英文时约小 0.96 MiB. AutoJs6 6.8.1 起打包应用不再带只供 AutoJs6 使用的文字, 各语言的体积因此约为此前的三分之一. 只影响打包应用自带的界面文字, 不影响脚本中的文字.
- 英文与默认资源始终保留, 不写 `en` 也会保留. 设备语言不在保留的语言中时, 打包应用的界面显示英文.
- 未设置或为空数组时保留全部语言. 打包页选中全部语言时不写此项, 因此保持默认的项目 `project.json` 不变.
- 打包页载入时不区分大小写, 把 `_` 视同 `-`, 并识别 `zh-CN`, `zh-SG` (简体中文), `zh-HK`, `zh-MO` (繁体中文 (香港)) 与 `zh-TW` (繁体中文 (台湾)) 等写法来显示勾选状态; 在 "保留语言" 对话框中确定后写成上表中的值.
- 未经该对话框修改时按原文打包: 不在上表中的语言 (例如 `pt`) 被忽略, 打包成功的对话框中列出被忽略的语言; 每项须为 `语言[-文字][-地区]` 形式的语言标签且只用 `-` 连接, 写成 `zh_TW` 或 `zh-rTW` 等形式时打包失败 (错误信息为 "Project locales contains an invalid language tag.").

### node

- 类型: [object](dataTypes#object)

Node.js 项目的运行配置, 见 [node](#node-1) 一节 (AutoJs6 6.8.0 起).

### bun

- 类型: [object](dataTypes#object)

Bun 项目的运行配置, 见 [bun](#bun-1) 一节 (AutoJs6 6.8.0 起).

### agent

- 类型: [object](dataTypes#object)

把项目登记为 Agent 可调用的脚本, 见 [agent](#agent-1) 一节 (AutoJs6 6.8.0 起).

### permissions

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: 13 项, 见 [权限清单](#权限清单)
- 别名: `permission`, `permissionList`

打包应用声明的 Android 权限 (AutoJs6 6.6.3 起) _[`pr #391`](https://github.com/SuperMonster003/AutoJs6/pull/391)_ _[`issue #362`](https://github.com/SuperMonster003/AutoJs6/issues/362)_. 写了此项即替换默认清单, 详见 [权限清单](#权限清单).

### accessibilityService

- 类型: [boolean](dataTypes#boolean)
- 默认值: 未设置 (声明)

打包应用是否声明无障碍服务, 对应打包页 "系统服务" 中的 "无障碍服务" (AutoJs6 6.8.1 起, 需要 APK Builder Template 插件 1.3.0 及以上).

- 为 `false` 时打包应用不声明无障碍服务, 不出现在系统的无障碍设置中, 也就无法开启. 脚本使用依赖无障碍服务的功能 (例如 [auto](automator#automode), 选择器, 手势与控件操作) 时抛出错误, 说明本应用打包时未声明无障碍服务.
- 未设置, 为 `null` 或 `true` 时照常声明. 打包页勾选时不写此项, 取消勾选时写入 `false`.
- 适用于不做界面自动化的项目, 避免打包应用出现在无障碍设置中.

### notificationListenerService

- 类型: [boolean](dataTypes#boolean)
- 默认值: 未设置 (声明)

打包应用是否声明通知监听服务, 对应打包页 "系统服务" 中的 "通知监听服务" (AutoJs6 6.8.1 起, 需要 APK Builder Template 插件 1.3.0 及以上).

- 为 `false` 时打包应用不声明通知监听服务, 不出现在系统的通知使用权列表中. 脚本监听通知 (例如 [events.observeNotification](events#eventsobservenotification)) 时抛出错误, 说明本应用打包时未声明通知监听服务.
- 未设置, 为 `null` 或 `true` 时照常声明. 打包页勾选时不写此项, 取消勾选时写入 `false`.

### signatureScheme

- 类型: [string](dataTypes#string)
- 默认值: `"V1 + V2"`
- 别名: `signatureSchemes`, `signature`

APK 签名方案. 读取时提取其中的 `V1`, `V2`, `V3` 等 (不区分大小写), 去重并排序后以 `" + "` 连接, 例如 `"v2,v1"` 读作 `"V1 + V2"`; 没有可提取的内容时保留原值.

打包页可选 `"V1 + V2"`, `"V1 + V3"`, `"V1 + V2 + V3"`, `"V1"`, `"V2 + V3"` (Android 7.0 及以上), `"V2"` (Android 7.0 及以上) 与 `"V3"` (Android 9.0 及以上). 不在这些选项中的值, 打包页显示并保存为 `"V1 + V2"`; 项目配置页则保留原值, 显示为选中的项.

单独的 `"V1"` 只适合 targetSdk 低于 30 的应用. 打包应用的 targetSdk 不低于 30, 而 Android 11 及以上不能安装只有 V1 签名的 APK, 所以选择 `"V1"` 时打包失败. AutoJs6 6.8.1 起打包页的失败对话框说明这一原因, 并提示改选含 V2 的方案 (如 `"V1 + V2"`); 此前只显示笼统的签名校验失败.

### useFeatures

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`
- 别名: `useFeature`, `useFeatureList`, `features`, `feature`, `featureList`

为项目的脚本启用的特性. 目前只有 `"continuation"`, 启用后脚本顶层可以使用 [continuation.await](asyncAwait#与-continuation-的关系) 等待 Promise (参阅 [续体 (Continuation)](continuation)).

在 AutoJs6 中运行项目时生效. 打包应用也读取此项 (AutoJs6 6.8.1 起): 这项读取属于打包应用的运行时, 随 APK Builder Template 插件内含的 Runtime Kit 进入打包应用, 需要该 Runtime Kit 来自 AutoJs6 6.8.1 或更高版本. 用更早版本的插件打包时, 即使 AutoJs6 已是 6.8.1, 打包应用也不读取此项: 其中的脚本 `continuation.enabled` 为 `false`, 使用 continuation 等待时抛出异常. 已经打包好的应用不会随 AutoJs6 或插件升级而改变, 需要重新打包.

---

## launchConfig

打包应用的启动配置. 只对打包应用起作用, 在 AutoJs6 中运行项目时不读取. 打包页 "运行配置" 一节与 [项目配置页](#项目配置页) (AutoJs6 6.8.1 起) 都可以编辑全部 8 项.

logsVisible 与 runOnBoot 在打包应用首次启动, 覆盖安装或 [build.id](#buildid) 变化时复制到打包应用自己的设置中 (分别对应打包应用设置页的 "不显示主界面" 与 "开机时"). 此后以打包应用设置页的开关为准, 直到下一次覆盖安装.

### launchConfig.logsVisible

- 类型: [boolean](dataTypes#boolean)
- 默认值: `true`
- 别名: `showLogs`, `hideLogs` (AutoJs4, AutoX; 反向), `displayLogs`

启动时是否显示日志页面. 为 `true` 时打开日志页面并在其中运行主脚本; 为 `false` 时不显示任何界面 (启动页也不显示), 直接运行主脚本 (参阅 [疑难解答 > 打包应用不显示主界面](qa#打包应用不显示主界面)).

### launchConfig.splashVisible

- 类型: [boolean](dataTypes#boolean)
- 默认值: `true`
- 别名: `showSplash`, `hideSplash` (反向), `displaySplash` (AutoX)

启动时是否显示启动页. [logsVisible](#launchconfiglogsvisible) 为 `false` 时启动页也不显示.

### launchConfig.launcherVisible

- 类型: [boolean](dataTypes#boolean)
- 默认值: `true`
- 别名: `showLauncher`, `hideLauncher` (AutoX; 反向), `displayLauncher`

是否在启动器中显示应用图标. 为 `false` 时, 图标在打包应用首次启动后隐藏, 此后可以通过 [runOnBoot](#launchconfigrunonboot) 等方式运行脚本. [requiresSharedStorage](#launchconfigrequiressharedstorage) 为 `true` 且尚未获得共享存储访问时, 图标保持显示.

### launchConfig.logShortcutVisible

- 类型: [boolean](dataTypes#boolean)
- 默认值: `false`
- 别名: `showLogShortcut`, `hideLogShortcut` (反向), `displayLogShortcut`

长按启动器图标时是否显示 "日志" 快捷方式, 需要 Android 7.1 及以上 (AutoJs6 6.8.0 起) _[`issue #550`](https://github.com/SuperMonster003/AutoJs6/issues/550)_.

### launchConfig.settingsShortcutVisible

- 类型: [boolean](dataTypes#boolean)
- 默认值: `false`
- 别名: `showSettingsShortcut`, `hideSettingsShortcut` (反向), `displaySettingsShortcut`

长按启动器图标时是否显示 "设置" 快捷方式, 需要 Android 7.1 及以上 (AutoJs6 6.8.0 起) _[`issue #550`](https://github.com/SuperMonster003/AutoJs6/issues/550)_.

### launchConfig.runOnBoot

- 类型: [boolean](dataTypes#boolean)
- 默认值: `false`
- 别名: `bootRun`, `autoRunOnBoot`, `bootAutoStart`, `autoStartOnBoot`

开机后是否自动运行主脚本 (不显示界面) (AutoJs6 6.7.0 起). 需要 [permissions](#permissions) 含有 `android.permission.RECEIVE_BOOT_COMPLETED` (默认清单已含). AutoJs6 6.8.1 起, 此项为 `true` 时打包始终保留该权限, 自定义的 permissions 中没有它也一样. 部分系统还需要在系统设置中允许打包应用自启动.

打包应用未声明该权限时 (例如此项为 `false` 且自定义清单中没有该权限), 打包应用设置页中的 "开机时" 开关不可用, 说明文字为 "不可用: 应用未声明 RECEIVE_BOOT_COMPLETED 权限, 无法开机运行. 请重新打包应用以包含该权限", 见 [缺少权限时的表现](#缺少权限时的表现).

### launchConfig.requiresSharedStorage

- 类型: [boolean](dataTypes#boolean)
- 默认值: `false`

启动前是否要求共享存储访问 (AutoJs6 6.8.0 起). 为 `true` 时, 未获得访问权限的打包应用在运行脚本前弹出说明对话框: Android 11 及以上前往 "所有文件访问权限" 设置, 以下版本申请读写外部存储权限; 取消则不运行脚本. 开机运行时未获得权限会记录错误并放弃运行.

[permissions](#permissions) 中需要含有 `android.permission.MANAGE_EXTERNAL_STORAGE` (Android 11 及以上) 或读写外部存储权限, 否则对话框不显示前往设置的按钮 (参阅 [疑难解答 > 打包应用的共享存储权限](qa#打包应用的共享存储权限)).

### launchConfig.slug

- 类型: [string](dataTypes#string)
- 默认值: `"Powered by AutoJs6"`
- 别名: `slugText`, `splashText` (AutoX)

启动页上的标语文本, 为空字符串时不显示.

---

## build

打包信息, 由打包流程在每次打包完成后写回, 一般不需要手写. 打包应用据此判断项目是否更新: [build.id](#buildid) 变化时重新解压项目文件, 并重新复制 [launchConfig](#launchconfig-1) 中的部分设置.

### build.id

- 类型: [string](dataTypes#string)
- 别名: `build_id` (AutoJs4, AutoX)

构建 ID, 格式为 `<8 位十六进制>-<number>`, 由打包时间与打包序号计算.

### build.number

- 类型: [number](dataTypes#number) (整数)
- 默认值: `0`
- 别名: `build_number` (AutoJs4, AutoX)

打包序号, 项目每打包一次加 1.

### build.time

- 类型: [number](dataTypes#number) (整数)
- 默认值: `0`
- 别名: `build_time` (AutoJs4, AutoX)

打包时间, Unix 毫秒.

---

## node

Node.js 项目 ([type](#type) 为 `"node"`) 的运行配置 (AutoJs6 6.8.0 起). 段内的键名区分大小写. Node.js 运行时还会读取本段的其他键 (如 featureFlags, bridgeLimits), 这些键由 Node.js 运行时插件定义, 不在本页范围.

```json
{
    "name": "node-demo",
    "type": "node",
    "main": "main.mjs",
    "node": {
        "timeoutMs": 120000,
        "executionMode": "one_shot",
        "entryDirective": "nodejs ui",
        "permissions": ["ui", "toast", "files"]
    }
}
```

### node.backend

- 类型: [string](dataTypes#string)

保留字段, 目前没有作用.

### node.timeoutMs

- 类型: [number](dataTypes#number)
- 默认值: 不限

整次执行的期限, 单位为毫秒. 未写, 为 0 或负数时不限时. TypeScript 项目写正数时至少按 30000 计. 项目的启动描述文件写有期限时以启动描述文件为准. 打包应用同样读取此项 (参阅 [运行时 API](runtimeApis)).

### node.executionMode

- 类型: [string](dataTypes#string)
- 默认值: `"one_shot"`

执行模式: `"one_shot"` (单次执行), `"interactive_long_running"` (交互式常驻) 或 `"scheduled"` (定时任务). 也接受 `oneshot`, `long_running`, `longrunning`, `service`, `schedule`, `workmanager`, `work_manager` 等写法, 大小写与 `-` 不影响识别.

打包应用按此项运行, 与打包时生成的启动描述不一致时报错. 在 AutoJs6 中运行项目时以启动描述为准, 此项只作为诊断信息.

### node.entryDirective

- 类型: [string](dataTypes#string)
- 默认值: `"nodejs"`

入口指令, 由 `nodejs`, `ui` 与 `ui-thread` 组成, 例如 `"nodejs ui"` 或 `"nodejs ui ui-thread"`; 词之间可用空格, `,`, `;` 或 `|` 分隔, 不区分大小写. 含有其他词时报错. 打包应用使用此项, 与打包时生成的启动描述不一致时报错; 在 AutoJs6 中运行时使用主脚本文件自身的指令.

### node.permissions

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: 未声明 (不检查)

项目使用的 Node.js 桥接能力, 例如 `"ui"`, `"engines"`, `"files.write"`. 声明此项 (即使是空数组) 后, 脚本只能使用其中列出的能力; 未声明时不做这一检查. 能力名称不区分大小写, `:` 视同 `.`; 父能力包含其子能力 (`shell.root`, `files.write` 等少数敏感能力除外, 需要单独声明); 未知的名称只产生警告. 打包时按声明的能力为打包应用补充所需的 Android 权限.

同样的清单也可以写在 `node.bridgePermissions`, 或 `package.json` 的 `autojs6.permissions` 与 `autojs6.node.permissions` 中 (参阅 [运行时 API](runtimeApis), [ImGui](imgui)).

---

## bun

Bun 项目的运行配置 (AutoJs6 6.8.0 起). 段内的键名区分大小写.

```json
{
    "name": "bun-demo",
    "type": "bun",
    "main": "main.bun.js",
    "bun": {
        "timeoutMs": 180000,
        "hostCapabilities": ["ui.layout", "ui.compose"]
    }
}
```

### bun.timeoutMs

- 类型: [number](dataTypes#number)
- 默认值: `60000`

整次执行的期限, 单位为毫秒, 范围 1-600000, 超出范围时按边界值计. 执行参数 `bun.timeoutMillis` 优先于此项 (参阅 [运行时 API > 打包项目](runtimeApis#打包项目)).

### bun.hostCapabilities

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`

打包应用授予 Bun 脚本的宿主能力, 例如 `"ui.layout"`, `"files.control"`, `"agent.control"`. 打包与运行时都会校验, 未知或重复的名称报错. `execution.control` 自动授予, 不能写在此处. 声明 `notifications.post` 或 `shell.shizuku` 时, 打包会补充对应的 Android 权限.

在 AutoJs6 中运行时不读取此项, 以插件中心的授权开关为准.

---

## agent

把项目登记为 3-Stove Agent 可以调用的脚本 (AutoJs6 6.8.0 起). 登记后的脚本出现在 [ai.agent.catalog](ai#aiagentcatalogquery) 的结果中 (参阅 [AgentScriptEntry](agentScriptEntryType)). 单个脚本文件也可以用文件头的 `@agent` 注释登记.

```json
{
    "name": "清理下载目录旧安装包",
    "main": "main.js",
    "agent": {
        "id": "clean-download-installers",
        "description": "列出或删除下载目录中超过指定天数的安装包.",
        "parameters": {
            "type": "object",
            "properties": {
                "days": { "type": "integer", "description": "保留最近几天的文件", "minimum": 1, "default": 30 },
                "dryRun": { "type": "boolean", "description": "只列出, 不删除", "default": true }
            },
            "required": []
        },
        "risk": "sensitive",
        "confirm": "before-run",
        "timeoutMs": 60000,
        "examples": ["清理下载目录里一个月前的安装包"],
        "tags": ["files", "cleanup"]
    }
}
```

agent 段只允许下列 9 个键. 出现其他键或任何一项校验失败时, 项目不会被登记 (目录查询时忽略, 执行时报未登记). 读取登记信息时 `project.json` 不能超过 256 KiB.

### agent.id

- 类型: [string](dataTypes#string)
- 默认值: 由项目目录名生成

登记 ID, 只能由小写英文字母与数字组成, 以单个 `-` 连接, 例如 `"clean-download-installers"`. 未写时由项目目录名转换而来, 无法转换时为 `script-` 加一段十六进制摘要.

### agent.description

- 类型: [string](dataTypes#string)
- 必须填写, 不能为空.

用途说明, 供 Agent 选择脚本.

### agent.parameters

- 类型: [object](dataTypes#object)
- 默认值: 无参数

参数的 JSON Schema 子集:

- 根对象的 `type` 必须为 `"object"`, 只允许 `type`, `properties`, `required` 与 `additionalProperties` 四个键; `additionalProperties` 只能为 `false`.
- `required` 中的名称不能重复, 且必须在 `properties` 中定义.
- 参数名须符合 JavaScript 标识符的写法 (英文字母, 数字, `_` 与 `$`, 不以数字开头).
- 每个参数只允许 `type`, `description`, `enum`, `default`, `minimum`, `maximum`, `minLength`, `maxLength`. `type` 为 `"string"`, `"number"`, `"integer"` 或 `"boolean"`; `minimum` / `maximum` 只用于数值, `minLength` / `maxLength` 只用于字符串; `enum` 不能为空且不能有重复值; `default` 必须符合上述约束.

### agent.result

- 类型: [object](dataTypes#object)

结果说明, 任意 JSON 对象, 供 Agent 理解脚本回传的结果 (参阅 [ai.agent.result](ai#aiagentresultvalue)).

### agent.risk

- 类型: [string](dataTypes#string)
- 默认值: `"normal"`

风险等级: `"readonly"`, `"normal"` 或 `"sensitive"`.

### agent.confirm

- 类型: [string](dataTypes#string)
- 默认值: `"never"`

运行前是否需要用户确认: `"never"` 或 `"before-run"`. [risk](#agentrisk) 为 `"sensitive"` 时总是 `"before-run"`.

### agent.timeoutMs

- 类型: [number](dataTypes#number) (整数)
- 默认值: `60000`

执行超时, 单位为毫秒, 范围 1-300000.

### agent.examples

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`

示例目标, 每项为非空字符串, 供检索使用.

### agent.tags

- 类型: [string](dataTypes#string)[[]](dataTypes#array)
- 默认值: `[]`

检索标签, 每项为非空字符串.

---

## 权限清单

[permissions](#permissions) 决定打包应用声明哪些 Android 权限.

### 默认清单

未写 permissions 时, 打包应用声明以下 13 项. 保存一次 `project.json` 后, 这 13 项会被写入文件.

```text
android.permission.WAKE_LOCK
android.permission.INTERNET
android.permission.READ_EXTERNAL_STORAGE
android.permission.WRITE_EXTERNAL_STORAGE
android.permission.MANAGE_EXTERNAL_STORAGE
android.permission.POST_NOTIFICATIONS
android.permission.FOREGROUND_SERVICE
android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK
android.permission.FOREGROUND_SERVICE_MEDIA_PROJECTION
android.permission.FOREGROUND_SERVICE_SPECIAL_USE
android.permission.RECEIVE_BOOT_COMPLETED
android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS
android.permission.SYSTEM_ALERT_WINDOW
```

### 自定义清单是替换

写了 permissions 时, 清单整体替换默认清单, 不是在默认清单上追加: 打包应用只保留清单中列出的权限, 默认清单中没有列出的项会被去掉. 清单用于从打包模板已声明的权限中选择保留哪些, 不会为打包应用新增模板中没有的权限.

- [node.permissions](#nodepermissions) 与 [bun.hostCapabilities](#bunhostcapabilities) 声明的能力需要的 Android 权限, 打包时另行补充, 不必写进 permissions.
- 去掉某项权限后, 依赖它的功能在打包应用中无法使用. 例如 [runOnBoot](#launchconfigrunonboot) 需要 `RECEIVE_BOOT_COMPLETED` (AutoJs6 6.8.1 起 runOnBoot 为 `true` 时打包始终保留), Android 14 及以上版本的截图 ([images.requestScreenCapture](image#m-images-requestscreencapture-options)) 需要 `FOREGROUND_SERVICE_MEDIA_PROJECTION`, [requiresSharedStorage](#launchconfigrequiressharedstorage) 需要共享存储相关权限. 缺少前台服务权限时各功能的表现见 [缺少权限时的表现](#缺少权限时的表现).

### 始终保留的前台服务权限

AutoJs6 6.8.1 起, 无论 permissions 如何填写, 打包应用始终保留以下 2 项:

```text
android.permission.FOREGROUND_SERVICE
android.permission.FOREGROUND_SERVICE_SPECIAL_USE
```

原因: 打包应用的设置页有 "前台服务" 开关, 开启后运行前台服务需要这 2 项权限 (Android 9 及以上需要前一项; Android 14 及以上的前台服务类型为 specialUse, 还需要后一项). 此前, 自定义清单中没有这 2 项时, 在打包应用中开启 "前台服务" 会导致打包应用崩溃 _[`issue #594`](https://github.com/SuperMonster003/AutoJs6/issues/594)_.

- 打包页中这 2 项的复选框总是选中且不能取消, 说明文字的最后一行是 "始终保留: 打包后的应用需要此权限运行前台服务". 载入的 `project.json` 中没有这 2 项时, 复选框同样显示为选中, 在打包页保存后清单中包含它们.
- 默认清单中的其余 11 项仍可去掉.
- 使用 AutoJs6 6.8.1 之前的版本打包时, 请在自定义清单中手动加入这 2 项.
- 已经打包好的应用不会随 AutoJs6 升级而改变. 缺少这 2 项的应用, 需要重新打包才能使用前台服务.

打包应用缺少这 2 项权限时 (例如使用 AutoJs6 6.8.1 之前的版本打包), 开启 "前台服务" 不再崩溃: 开关保持关闭, 并提示一次 "前台服务未启动: 应用未声明 FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE 权限. 请重新打包应用以包含该权限" (只列出缺少的项). 这项检查属于打包应用的运行时, 随 APK Builder Template 插件内含的 Runtime Kit 进入打包应用, 需要该 Runtime Kit 来自 AutoJs6 6.8.1 或更高版本; 更早的 Runtime Kit 打包出的应用缺少权限时仍会崩溃.

两部分修复分别到达打包应用:

| 修复 | 所在位置 | 生效条件 |
| --- | --- | --- |
| 打包时保留这 2 项 | AutoJs6 (宿主) | 使用 AutoJs6 6.8.1 或更高版本打包, 与 APK Builder Template 插件的版本无关 |
| 缺少权限时不开启前台服务 | 打包应用的运行时 (Runtime Kit) | APK Builder Template 插件的 Runtime Kit 来自 AutoJs6 6.8.1 或更高版本 |

### 缺少权限时的表现

以下功能运行时要启动前台服务: Android 9 及以上需要 `FOREGROUND_SERVICE`, Android 14 及以上还需要表中对应类型的权限. 打包应用未声明这些权限时, AutoJs6 6.8.1 起不再启动前台服务, 而是报错并写明缺少的权限, 打包应用不会崩溃.

| 功能 | Android 14 及以上还需要 | 缺少权限时 |
| --- | --- | --- |
| 截图 ([images.requestScreenCapture](image#m-images-requestscreencapture-options)) | `FOREGROUND_SERVICE_MEDIA_PROJECTION` | 不弹出截图授权, images.requestScreenCapture 抛出异常 |
| 网页的后台录音与后台录像 ([后台网页录音](runtimeApis#后台网页录音)) | 按所用的设备: `FOREGROUND_SERVICE_CAMERA`, `FOREGROUND_SERVICE_MICROPHONE` | 网页的相机 / 麦克风请求被拒绝, 并经 `webCallbackError` 报告原因; view.startBackgroundRecording 返回的 Promise 被拒绝 |
| recorder 模块的录音 ([Node.js 录屏与音频](runtimeApis#nodejs-录屏与音频)) | `FOREGROUND_SERVICE_MICROPHONE` | 录音无法开始, 返回错误 |

错误信息为英文, 写出完整的权限名, 例如:

```text
Screen capture foreground service not started: the manifest of this app does not request android.permission.FOREGROUND_SERVICE_MEDIA_PROJECTION. For a packaged app, add it to "permissions" in project.json and build the app again
```

把错误信息中的权限加入 [permissions](#permissions) 后重新打包即可.

- `FOREGROUND_SERVICE_MEDIA_PROJECTION` 在默认清单中, 但不属于 [始终保留的前台服务权限](#始终保留的前台服务权限): 自定义清单中没有它时, 打包应用在 Android 14 及以上版本不能截图. 此前这种情况下仍会弹出截图授权, 同意后系统拒绝启动截图所需的前台服务, images.requestScreenCapture 抛出系统的 SecurityException _[`issue #594`](https://github.com/SuperMonster003/AutoJs6/issues/594)_.
- 相机与麦克风的前台服务权限不在默认清单中. 清单含 `CAMERA` / `RECORD_AUDIO` 时, APK Builder Template 插件同时保留对应的 `FOREGROUND_SERVICE_CAMERA` / `FOREGROUND_SERVICE_MICROPHONE` (见 [打包权限与平台边界](runtimeApis#打包权限与平台边界)), 一般不会遇到表中后两行的情况.
- 打包应用未声明 `RECEIVE_BOOT_COMPLETED` 时, 设置页中的 "开机时" 开关不可用并说明原因, 见 [launchConfig.runOnBoot](#launchconfigrunonboot).
- 脚本要从后台启动其他应用时 ([app.launch](app#启动失败或界面未打开-launch-failures) 等) 需要 `SYSTEM_ALERT_WINDOW` (在默认清单中), 并由用户在系统设置中授予 "显示在其他应用的上层"; 自定义清单中没有它时打包应用无法获得这项授权, 控制台警告写明缺少的权限并提示在打包页勾选后重新打包.
- 上述检查属于打包应用的运行时, 随 APK Builder Template 插件内含的 Runtime Kit 进入打包应用, 需要该 Runtime Kit 来自 AutoJs6 6.8.1 或更高版本, 已经打包好的应用需要重新打包. runOnBoot 为 `true` 时保留 `RECEIVE_BOOT_COMPLETED` 是打包时的处理, 在 AutoJs6 (宿主) 中, 与 APK Builder Template 插件的版本无关.

### 打包页的权限列表

打包页的 "需要的权限" 列出 72 项常用权限, 载入 `project.json` 时按以下规则匹配清单中的项:

- 不区分大小写.
- `android.permission.*` 可以只写最后一段, 且 `-` 与 `_` 等价, 例如 `"wake-lock"` 匹配 `android.permission.WAKE_LOCK`.
- `"shizuku"` 匹配 `moe.shizuku.manager.permission.API_V23`, `"termux"` 匹配 `com.termux.permission.RUN_COMMAND`.

在打包页保存后, 清单只含列表中勾选的项, 并写成完整的权限名. 列表之外的权限会被去掉, 需要它们时直接编辑 `project.json` 并且不在打包页中保存. [项目配置页](#项目配置页) 保留列表之外的权限 (AutoJs6 6.8.1 起). 简写只在打包页中识别, 建议直接写完整的权限名.

---

## 打包内容

打包页 "支持库" 之后的 "打包内容" 一段 (AutoJs6 6.8.1 起) 包含 "保留语言", "系统服务" 与 "运行时 DEX 编译" 三项, 分别对应 [locales](#locales), [accessibilityService](#accessibilityservice) 与 [notificationListenerService](#notificationlistenerservice), 以及 [libs](#libs) 中的 `Runtime DEX Compilation`.

- 各项只在已安装的 APK Builder Template 插件支持时显示 (插件 1.3.0 及以上). 插件不支持的项不显示, 三项都不支持时整段不显示. 用早于 1.3.0 的插件打包时这几项不起作用: 保留全部语言, 声明两项服务, 并自带 DEX 编译器.
- 三项都保持默认值时不写入 `project.json`, 已有项目的文件不变.
- 已有项目 (`project.json` 中没有这几项) 用插件 1.3.0 及以上重新打包时, 保留全部语言并声明两项服务, 与此前相同; 但不再带 DEX 编译器, 加载运行时才得到的 class jar 的项目需要勾选 "运行时 DEX 编译" (见 [运行时 DEX 编译](#运行时-dex-编译)).
- 打包配置的 "固定字段" 中有 "打包内容" 一项, 默认不固定: 套用配置时以 `project.json` 中的这几项为准.

AutoJs6 6.8.1 的模板比此前约小 16.6 MiB (universal 模板由 38.6 MiB 减至 22.0 MiB), 节省的部分与所选 ABI 无关:

- 默认不带 DEX 编译器, 约 6.4 MiB (见 [运行时 DEX 编译](#运行时-dex-编译)).
- 不再带只供 AutoJs6 使用的界面代码, 资源与文字, 约 4.8 MiB (参阅 [疑难解答 > 打包应用中没有的 AutoJs6 页面与类](qa#打包应用中没有的-autojs6-页面与类)).
- 不再带只供 AutoJs6 使用的其余代码与库 (伴生包, 文件管理, 打包与运行时编译, 插件中心, 各脚本运行时插件的接入代码, 以及部分模块中需要插件的实现等), 约 5.6 MiB (参阅 [疑难解答 > 打包应用中没有的 AutoJs6 页面与类](qa#打包应用中没有的-autojs6-页面与类) 与 [脚本化 Java > 打包应用不包含的库](scriptingJava#打包应用不包含的库)).

再取消部分语言时还能减少更多, 见 [locales](#locales).

### 保留语言

摘要显示 "全部语言" 或所选语言的名称. 点按后在对话框中多选, 对话框顶部的说明为 "英文始终保留, 未选的语言从应用资源中删除.", 英文固定勾选, "全部语言" 按钮恢复默认. 每种语言减少的体积见 [locales](#locales). 选中全部语言时不写 [locales](#locales), 否则按所选语言写入.

### 系统服务

摘要显示 "全部声明", "不声明: ..." 或 "均不声明". 点按后在原处展开 "无障碍服务" 与 "通知监听服务" 两个勾选项, 默认都勾选. 取消勾选的服务不会被打包应用声明: 打包应用不出现在系统的无障碍设置或通知使用权列表中, 脚本使用依赖它的功能时抛出错误 (见 [accessibilityService](#accessibilityservice) 与 [notificationListenerService](#notificationlistenerservice)). 此项只删去应用清单中的服务声明, 对安装包体积几乎没有影响.

### 运行时 DEX 编译

勾选后打包应用带上 DEX 编译器 (约 6.4 MiB, 与所选 ABI 无关), 使脚本能加载应用在运行时才得到的 class jar, 例如下载的或脚本写出的 jar. 勾选时在 [libs](#libs) 中写入 `Runtime DEX Compilation`, 默认不勾选.

- 用 APK Builder Template 插件 1.3.0 及以上打包的应用默认不带 DEX 编译器 (R8 / D8), 因此比此前约小 6.4 MiB.
- 项目内的 `.jar` 与 `.aar` 在打包时已转换为 DEX (AutoJs6 6.8.1 起), 打包应用用 [runtime.loadJar](runtime#m-loadjar) 与 [runtime.loadAar](runtime#m-loadaar) 加载它们不需要勾选. 已含 DEX 的 jar 与 `.dex` 文件也不需要.
- 未勾选时, 打包应用加载运行时才得到的 class jar 会抛出错误, 提示在打包页勾选 "运行时 DEX 编译" 后重新打包, 或把该 jar 放进项目随应用一起打包.
- 项目源码中出现 `loadJar(`, `loadAar(` 或 `loadDex(` 而未勾选时, 该项下方提示调用所在的文件; 点按打包时再提示一次, 可以继续打包或返回勾选. 预检只提示, 不会自动勾选.
- 已安装的插件早于 1.3.0 时打包页不显示此项, 打出的应用仍自带 DEX 编译器.
- 勾选了此项但插件所带的运行时缺少 DEX 编译器时, 应用按未勾选打包, 打包成功的对话框中提示在插件中心更新模板插件后重新打包.
- [runtime.loadDex](runtime#m-loaddex) 加载 `.dex` 文件不需要此项. [runtime.loadJarWithR8](runtime#m-loadjarwithr8) 在打包应用中不可用, 与此项无关.

---

## 别名与兼容

### 反向别名

以下 5 个别名与规范键含义相反, 读取时把值取反. 例如 `"hideLogs": true` 等同于 `"logsVisible": false`.

| 反向别名 | 规范键 |
| --- | --- |
| `hideLogs` | [logsVisible](#launchconfiglogsvisible) |
| `hideSplash` | [splashVisible](#launchconfigsplashvisible) |
| `hideLauncher` | [launcherVisible](#launchconfiglaunchervisible) |
| `hideLogShortcut` | [logShortcutVisible](#launchconfiglogshortcutvisible) |
| `hideSettingsShortcut` | [settingsShortcutVisible](#launchconfigsettingsshortcutvisible) |

保存 `project.json` 时保留原来的键名 (见 [保存时的行为](#保存时的行为)). AutoJs6 6.8.1 起, 写回反向别名时同样把值取反, 保存与打包前后含义不变. 这项修复在 AutoJs6 (宿主) 中, 与 APK Builder Template 插件的版本无关.

AutoJs6 6.8.1 之前的版本写回反向别名时没有取反 _[`issue #596`](https://github.com/SuperMonster003/AutoJs6/issues/596)_:

- 打包出的应用与写法相反, 第一次打包就是如此. 例如写了 `"hideLogs": true` 的项目, 打包应用仍显示日志页面; 写了 `"hideLogs": false` 的项目, 打包应用反而不显示日志页面.
- 每保存一次 (项目配置页保存, 打包页保存或打包, 打包完成后写回打包信息), `project.json` 中的值就翻转一次. 例如 `"hideLogs": true` 保存后变成 `"hideLogs": false`.

规避方式: 改用规范键 (如 `"logsVisible": false`, 可以手动修改, 也可以用项目配置页的 [改用规范键名](#改用规范键名) 一次改完, 改名时按当前的值取反), 并核对一次当前的值. 已被旧版本翻转过的值无法判断哪一次才是本意, AutoJs6 6.8.1 不会自动更正, 请按需要的效果重新填写. 用旧版本打包的应用, 改好后用 AutoJs6 6.8.1 重新打包并覆盖安装.

### 来自 AutoJs4 与 AutoX 的键

以下别名来自 AutoJs4 或 AutoX 的 `project.json`, AutoJs6 可以直接读取, 保存时保留原键名 (需要时可以 [改用规范键名](#改用规范键名)):

| 键 | 来源 | 对应的规范键 |
| --- | --- | --- |
| `ignoredDirs` | AutoJs4, AutoX | [excludeDirs](#excludedirs) |
| `hideLogs` (反向) | AutoJs4, AutoX | [launchConfig.logsVisible](#launchconfiglogsvisible) |
| `displaySplash` | AutoX | [launchConfig.splashVisible](#launchconfigsplashvisible) |
| `hideLauncher` (反向) | AutoX | [launchConfig.launcherVisible](#launchconfiglaunchervisible) |
| `splashText` | AutoX | [launchConfig.slug](#launchconfigslug) |
| `build_id` | AutoJs4, AutoX | [build.id](#buildid) |
| `build_number` | AutoJs4, AutoX | [build.number](#buildnumber) |
| `build_time` | AutoJs4, AutoX | [build.time](#buildtime) |

AutoJs4 的 `scripts` (为单个脚本设置的配置) 不受支持, 保存后会被删除.

---

## 常见问题

### 保存后 project.json 的内容变了

保存时 AutoJs6 按当前配置写出各键: 有默认值的键被写出 (原文件没有的加在末尾), 值为空的键被删除, 打包页还会加入 `build` 排除目录与完整的权限名 (见 [保存时的行为](#保存时的行为)). 未知键自 AutoJs6 6.8.1 起保留原值与原位置, 此前在保存后被删除.

### hideLogs 等配置每次保存后都会反过来

这是 AutoJs6 6.8.1 之前的问题: 写回反向别名时没有取反, 打包出的应用也与写法相反, 见 [反向别名](#反向别名). 改用 `logsVisible` 等规范键可以避免 (项目配置页的 [改用规范键名](#改用规范键名) 可以一次改完); 已被翻转的值不会自动改回, 需要核对一次.

### 打包应用开启 "前台服务" 后崩溃

自定义的 [permissions](#permissions) 中缺少前台服务权限. AutoJs6 6.8.1 起打包时始终保留这 2 项, 用它重新打包即可; 使用此前的版本时, 在清单中加入 `android.permission.FOREGROUND_SERVICE` 与 `android.permission.FOREGROUND_SERVICE_SPECIAL_USE` 后重新打包. 打包应用的运行时来自 AutoJs6 6.8.1 或更高版本时, 缺少权限不再崩溃, 开关保持关闭并提示原因 (见 [始终保留的前台服务权限](#始终保留的前台服务权限)).

### 打包应用同意截图授权后仍无法截图

Android 14 及以上版本中, 自定义的 [permissions](#permissions) 缺少 `android.permission.FOREGROUND_SERVICE_MEDIA_PROJECTION` 时, 打包应用调用 images.requestScreenCapture 仍会弹出截图授权, 同意后系统拒绝启动截图所需的前台服务, images.requestScreenCapture 抛出 SecurityException (信息含 "Starting FGS with type mediaProjection"). 在清单中加入该权限后重新打包即可. 打包应用的运行时来自 AutoJs6 6.8.1 或更高版本时, 缺少该权限时不再弹出截图授权, images.requestScreenCapture 直接抛出写明所缺权限的异常 (见 [缺少权限时的表现](#缺少权限时的表现)).

### 写进 permissions 的权限在打包页保存后不见了

打包页只保留其列表中勾选的权限, 见 [打包页的权限列表](#打包页的权限列表).

### 修改 launchConfig 后, 已安装的打包应用没有变化

logsVisible 与 runOnBoot 只在打包应用首次启动, 覆盖安装或 build.id 变化时复制到打包应用的设置, 之后以打包应用设置页的开关为准. 重新打包并覆盖安装, 或在打包应用的设置页中修改.

### 保存时提示键名冲突

同一个键以两种写法同时出现, 例如同时有 `packageName` 与 `package`, 或同时有 `logsVisible` 与 `hideLogs`. 删去其中一个后再保存.

### agent 段写了, 但项目没有出现在 Agent 脚本目录中

逐项检查: 键名是否为小写 `agent`; 文件是否为严格 JSON (没有注释和多余的逗号); agent 段是否只含 9 个允许的键; description 是否非空; id, risk, confirm, timeoutMs 与 parameters 是否符合 [agent](#agent-1) 一节的约束.

### 打包应用中 continuation 不可用

AutoJs6 6.8.1 起打包应用也读取 [useFeatures](#usefeatures). 仍不可用时, 检查打包时使用的 APK Builder Template 插件: 它内含的 Runtime Kit 需要来自 AutoJs6 6.8.1 或更高版本, 用更早版本的插件打包出的应用不读取 useFeatures (`continuation.enabled` 为 `false`). 升级插件后重新打包即可, 已经安装的打包应用不会自动改变. 不便重新打包时, 脚本可以改用 async 函数与 `await` (参阅 [async/await 与 continuation](asyncAwait)).

### 打包应用提示未声明无障碍服务或通知监听服务

打包时在 "系统服务" 中取消了对应的服务 ([accessibilityService](#accessibilityservice) 或 [notificationListenerService](#notificationlistenerservice) 为 `false`), 打包应用没有声明它, 也无法在系统设置中开启. 需要这些功能时在打包页重新勾选该服务, 重新打包并覆盖安装.

### 打包应用加载 jar 时提示 "运行时 DEX 编译"

打包应用不带 DEX 编译器, 无法转换运行时才得到的 class jar (见 [运行时 DEX 编译](#运行时-dex-编译)). 把该 jar 放进项目随应用一起打包 (打包时会预先转换), 或在打包页勾选 "运行时 DEX 编译" 后重新打包.

### assets 中列出的文件没有被打包

[assets](#assets) 不起作用, 打包时整个项目目录都会进入打包应用. 文件没有出现在打包应用中时, 检查它是否位于 [excludeDirs](#excludedirs) 列出的目录中.
