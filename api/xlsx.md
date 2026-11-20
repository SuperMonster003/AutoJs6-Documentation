# 表格 (Xlsx)

<!-- runtime-support:begin xlsx -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `xlsx` | `autojs6:xlsx`, `$autojs.xlsx` | `autojs6:xlsx`, `$autojs.xlsx` | `host.xlsx` |
| 状态 | 已支持 46 项 | 已支持 46 项 | 已支持 46 项 | 需授权 46 项 |
| 授权 | - | - | - | `xlsx.control` 46 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`xlsx` 模块用于在脚本中读写电子表格: 读取工作簿信息与单元格数据, 整体写出或在末尾追加行, 打开工作簿后编辑工作表, 行列, 单元格, 样式, 合并单元格, 超链接, 批注, 图片, 条件格式与数据有效性, 用流式写出器生成大表, 以及在格式之间转换, 合并, 拆分, 去重, 重算公式, 加密与解密, 探测 csv 的编码与分隔符, 按模板填充数据, 把表格画成图片, 添加与读取图表, 打开插件的表格查看器并接收选中事件. 支持的格式为 xlsx, xlsm, xls, ods, csv 与 tsv.

从 AutoJs6 6.8.1 起, 本模块由外置 3-Tally Sheet 插件 (AutoJs6-Plugin-Three-Tally-Sheet) 1.0.0 及以上版本提供. 调用前需在插件中心安装并启用与当前 AutoJs6 兼容的插件; 模板填充, 表格转图片, 图表与 ods 需要插件 1.1.0 及以上版本, 见 [插件版本](#插件版本). 插件缺失, 被禁用或版本不兼容时, 方法抛出 (或以 Promise 拒绝) `code` 为 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE` 的 [XlsxError](#c-xlsxerror), 消息以 "3-Tally Sheet 插件不可用. 请在插件中心安装, 启用或更新后重试." 开头. [xlsx.isAvailable](#m-isavailable) 可预先探测. 由 AutoJs6 打包的应用同样可以使用本模块, 前提是运行它的设备已安装 3-Tally Sheet 1.0.0 及以上版本, 应用由 AutoJs6 6.8.1 及以上版本打包, 且带有 `org.autojs.plugin.xlsx.permission.RUNTIME` 权限. 打包流程自动加入该权限: Rhino 项目总会加入, Node.js 项目 (声明了 `files` 能力或未强制能力) 与 Bun 项目 (授予了 `xlsx.control`) 也会加入, 无需在 `project.json` 的 [permissions](projectConfig#permissions) 中手动添加. 打包应用经插件单独的服务与查看器入口调用, 打开的工作簿, 写出器与查看器会话只允许创建它们的应用调用.

本模块在 Rhino 中注册为全局名称 `xlsx`, 并提供 `$xlsx` 别名, 二者指向同一对象. 本页的签名与同步返回值描述 Rhino. Node.js, Bun 与 Node.js Worker 提供显式导入的异步接口, 参阅 [Runtime APIs 的 xlsx](runtimeApis#nodejs-bun-worker-的-xlsx).

```js
let path = '/sdcard/Documents/sales.xlsx';
let info = xlsx.info(path);
info.sheets.forEach(s => console.log(s.name, s.rows + ' 行', s.cols + ' 列'));
let items = xlsx.read(path, { header: true, limit: 3 });
items.forEach(item => console.log(JSON.stringify(item)));
let result = xlsx.write('./summary.xlsx', [['城市', '销量'], ['杭州', 120], ['苏州', 95]], {
    header: true, columnWidths: 'auto', freeze: 1,
});
console.log(result.path, result.sheets[0].rows); // ./summary.xlsx 的绝对路径, 3
```

## 准备工作

1. 在插件中心安装并启用 3-Tally Sheet. 1.0.0 要求 AutoJs6 6.8.1 (版本号 6641) 及以上版本, 版本不满足时调用失败于 `PLUGIN_INCOMPATIBLE`.
2. 授予 AutoJs6 存储权限. 输入与输出文件都由 AutoJs6 打开, 再以文件描述符交给插件, 插件不会得到任何路径, 也不需要自己的存储权限. AutoJs6 没有权限读写某个文件时调用失败于 `STORAGE_PERMISSION_DENIED`, 其他读写失败为 `IO_ERROR`.
3. 使用 [view](#m-view) 时, AutoJs6 需要处于前台 (有可见的界面, 系统为 Android 10 以下, 或 AutoJs6 有悬浮窗权限).

## 插件版本

以下功能需要 3-Tally Sheet 1.1.0 及以上版本 (AutoJs6 6.8.1 起提供), 方法的 `Async` 形态同样如此:

- 模板填充: [fill](#m-fill), 见 [模板填充](#模板填充)
- 表格转图片: [renderImage](#m-renderimage) 与 [Sheet#renderImage](xlsxSheetType#m-renderimage), 见 [表格转图片](#表格转图片)
- 图表: [Sheet#addChart](xlsxSheetType#m-addchart), [Sheet#charts](xlsxSheetType#m-charts), [Sheet#removeChart](xlsxSheetType#m-removechart), [Sheet#updateChart](xlsxSheetType#m-updatechart) 与 [Writer#addChart](xlsxWriterType#m-addchart), 见 [图表](#图表)
- ods 文件: 读写, 转换, 加密与解密 ods 的各方法, 见 [ods](#ods)

已安装的插件为 1.0.x 时, 这些调用在发给插件之前即失败于 `UNSUPPORTED`, 消息写明需要的插件版本 (形如 "xlsx.fill needs 3-Tally Sheet 1.1.0 or later (xlsx contract version 2); the installed plugin speaks contract version 1"), 不写出任何文件; 其他方法照常可用. 插件缺少某项能力时 (例如不能读写 ods, 或不能写出加密的 ods), 消息同样写明需要 1.1.0 及以上版本.

## 路径与输出

输入文件以路径指定, 相对路径按脚本工作目录解析 (与 [files.path](files#m-path) 相同), 也可使用绝对路径. 不接受 `content://` URI (失败于 `INVALID_ARGUMENT`, 消息形如 "'read path' must be a file path; content:// URIs are not accepted"). 路径不是已存在的普通文件时失败于 `FILE_NOT_FOUND`.

文件格式由扩展名与文件头共同判断: `.xlsx`, `.xlsm`, `.xls`, `.ods`, `.csv` 与 `.tsv` 按扩展名识别, 内容与扩展名不符或无法识别时失败于 `INVALID_FILE`; 扩展名不常见时可用选项 `format` 指定 (`'xlsx'`, `'xlsm'`, `'xls'`, `'ods'`, `'csv'` 或 `'tsv'`, 不区分大小写, 其他值失败于 `UNSUPPORTED_FORMAT`). tsv 是以制表符分隔的 csv. ods 需要插件 1.1.0 及以上版本, 模板扩展名 `.ots` 不被识别, 见 [ods](#ods).

[write](#m-write), [writeAll](#m-writeall), [append](#m-append), [createWriter](#m-createwriter) 与 [Workbook#save](xlsxWorkbookType#m-save) 的目标路径必须给出, 格式取选项 `format`, 其次取目标的扩展名, 都没有时失败于 `UNSUPPORTED_FORMAT`. [fill](#m-fill) 的输出格式取选项 `format`, 其次取输出路径的扩展名, 都没有时 (输出为 `null`) 与模板相同, 见 [模板填充](#模板填充); [renderImage](#m-renderimage) 的输出是图片文件, 见 [表格转图片](#表格转图片).

[convert](#m-convert), [toCsv](#m-tocsv), [merge](#m-merge), [split](#m-split), [dedupe](#m-dedupe), [encrypt](#m-encrypt) 与 [decrypt](#m-decrypt) 的第二个参数是可选的输出路径 (split 为输出目录):

- 字符串: 输出路径, 相对路径同样按脚本工作目录解析.
- `null` 或 `undefined`: 使用默认输出, 但占用这个参数位置, 后面可以继续传选项.
- 对象且后面没有第三个参数: 视为省略输出, 该对象是选项. 例如 `xlsx.dedupe(path, { columns: [1] })` 与 `xlsx.dedupe(path, null, { columns: [1] })` 相同.

[recalc](#m-recalc) 的输出由选项 `output` 给出. [fill](#m-fill) 的输出是必需的第二个参数, 为 `null` 或 `undefined` 时使用默认输出. [renderImage](#m-renderimage) 的输出可以省略, 省略时返回图像对象而不写出文件. 默认输出位于 `/sdcard/Documents/3-Tally Sheet/` (外部存储的 Documents 目录), 文件名为 `<源名>-<操作>-<yyyyMMdd-HHmmss>.<扩展名>`, 重名时依次追加 `-2`, `-3` 等; split 的默认输出目录同样命名, 不带扩展名. 源名为输入文件名去掉扩展名 ([merge](#m-merge) 取第一个输入, fill 取模板), 为空时为 `sheet`. 操作名为方法名 (`convert`, `toCsv`, `merge`, `split`, `dedupe`, `recalc`, `encrypt`, `decrypt`, `fill`), 扩展名为输出格式.

输出的写入方式:

- 显式给出的输出文件已存在时被覆盖, 输出也可以是输入文件本身. [write](#m-write) 与 [writeAll](#m-writeall) 总是写出一个新文件, 替换目标路径上已有的文件.
- 结果先写入同目录的隐藏文件 `.<文件名>.<时间戳>.tmp`, 完成后改名为目标文件; 调用失败或被取消时删除该文件, 目标路径下不会留下不完整的文件.
- 输出路径是已存在的目录时失败于 `INVALID_ARGUMENT`. 父目录不存在时自动创建, 无法创建时失败于 `IO_ERROR`.
- split 的输出目录不存在时自动创建. 目录中已有同名文件时, 新文件依次追加 `-2`, `-3` 等, 不覆盖已有文件.

## 行列编号与数据模型

行号与列号都从 1 计 (第 1 行, 第 1 列即 `A1`).

- 列可以写作字母 (`'A'`, `'AA'`, 不区分大小写, 1 至 3 个字母) 或数字 (1 至 16384).
- 单元格引用为 A1 形式, 如 `'B4'`.
- 范围为 A1 形式的单个单元格, 矩形 (`'A1:D20'`), 整列 (`'B:B'`, `'B:D'`) 或整行 (`'3:3'`, `'3:5'`). 两个角可以任意顺序书写, 会被规范为左上与右下. 格式不对或超出格式上限 (xlsx 为 1,048,576 行, 16,384 列; xls 为 65,536 行, 256 列) 时失败于 `RANGE_INVALID`.
- 工作表以名称或从 1 计的序号指定 (选项 `sheet`), 省略时为第一个可见的工作表. 工作表不存在时失败于 `SHEET_NOT_FOUND`. 名称至多 31 个字符.

读取得到的行默认为数组的数组, 每行是一个数组, 行内缺失的列补 `null`. 选项 `header: true` 把范围的第一行作为表头, 其余各行返回以表头文字为键的对象; 表头重复的键依次加后缀 `_2`, `_3` 等, 第 n 个空表头的键为 `__EMPTY_n` (从 1 计).

单元格的值 (CellValue):

| 单元格 | 读到的值 | 写入时 |
| --- | --- | --- |
| 数字 | [number](dataTypes#number) | 数字写为数字单元格. `NaN` 与无穷大失败于 `INVALID_ARGUMENT` |
| 文本 | [string](dataTypes#string) | 字符串写为文本. 以 `=` 开头的字符串只有在选项 `formulas: true` 时才作为公式 |
| 布尔 | [boolean](dataTypes#boolean) | 布尔值写为布尔单元格 |
| 日期与时间 | [Date](dataTypes#date) | [Date](dataTypes#date) 写为日期单元格, 数字格式默认 `yyyy-mm-dd hh:mm:ss`, 可用选项 `dateFormat` 改变 |
| 空单元格 | [null](dataTypes#null) | `null` 或 `undefined` 清除值, 保留已有样式 |
| 错误 | 错误文本, 如 `'#DIV/0!'` | - |
| 公式 | 缓存的计算结果 | `{ f: 'SUM(A1:A3)' }` 写入公式 (`=` 可省略) |

日期按设备当前时区解释: 读取时把单元格的日期与时间视为设备本地时间, 写入时存入 `Date` 在设备时区下的本地日期与时间, 二者在同一设备上往返不变. 工作簿使用 1904 日期系统时同样按其标志换算, [info](#m-info) 的 `dateSystem` 报告它.

选项 `formatted: true` 让各单元格返回显示文本 (按数字格式与公式结果格式化的字符串). 选项 `cells: true` 让各单元格返回 [CellDetail](#celldetail) 对象, 其中带有值, 公式, 类型, 显示文本与样式 id.

## 读取模式与大表

[open](#m-open) 与读取类方法的选项 `mode` 决定插件如何载入工作簿:

- `'auto'` (默认): 单元格总数不超过整载上限时整体载入, 否则以流式读取.
- `'full'`: 整体载入. 超过整载上限时失败于 `LIMIT_EXCEEDED`.
- `'stream'`: 流式读取, 内存占用与表的大小无关.

整载上限取以下两者的较小值:

- 1,000,000 个单元格.
- 插件进程剩余 Java 堆的 90% 能容纳的单元格数 (按每个单元格约 750 字节估算). 剩余内存不足时, 较小的表也会改为流式读取; `mode: 'full'` 则失败于 `LIMIT_EXCEEDED`, 消息提到剩余的 Java 堆. 流式读取不受这一限制.

csv 与 tsv 按开头 64 KB 的样本估算单元格数, 再按同样的规则选择模式. ods 的整载上限是上述上限的一半, 流式读取见 [ods](#ods).

流式打开的工作簿只能按行顺序读取:

- [Sheet#read](xlsxSheetType#m-read), [Sheet#eachRow](xlsxSheetType#m-eachrow), [Sheet#cell](xlsxSheetType#m-cell), [Sheet#find](xlsxSheetType#m-find) 与信息查询可用.
- 所有修改, [Workbook#save](xlsxWorkbookType#m-save) 与 [Workbook#recalc](xlsxWorkbookType#m-recalc) 失败于 `READ_ONLY`; 读取条件格式与数据有效性失败于 `UNSUPPORTED`.
- [Sheet#charts](xlsxSheetType#m-charts) 失败于 `UNSUPPORTED`, 添加, 修改与删除图表失败于 `READ_ONLY`. [Sheet#renderImage](xlsxSheetType#m-renderimage) 可用, 只画出值, 不画样式, 图片与图表.
- 共享公式的单元格在 `cells: true` 时不带 `f`.

读取大表时, 使用 [Sheet#eachRow](xlsxSheetType#m-eachrow) 分批处理 (每批至多 1000 行), 或用 `range`, `from` / `to` 与 `limit` 只取需要的行; 生成大表时, 使用 [createWriter](#m-createwriter) 逐行写出 (插件只在内存中保留最近 100 行). 行数据在 AutoJs6 与插件之间分块传递, 每块至多 1000 行或 512 KiB, 单行超过 32 MiB 时失败于 `LIMIT_EXCEEDED`.

## 同步, 异步与进度

除 [isAvailable](#m-isavailable) 外, 每个方法都有同步形态 `x(...)` 与异步形态 `xAsync(...)`, 二者参数与结果一致. 默认没有超时, 调用一直等待到插件返回结果, 失败或被取消.

- 同步形态阻塞当前脚本线程直至插件返回结果或调用失败. 在 UI 线程调用会阻塞界面, UI 模式中请使用 `Async` 形态. 停止脚本会取消尚未完成的调用.
- 异步形态立即返回 [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise), 回调在脚本线程执行. 参数错误同样以 Promise 拒绝体现, 不同步抛出. 返回的 Promise 带有不可枚举, 只读的 `cancel()` 方法: 调用仍在进行时返回 `true` 并取消任务, 之后 Promise 以 `CANCELLED` 拒绝; 调用已结束时返回 `false`.
- `options` 必须是对象, 未知的选项键失败于 `INVALID_ARGUMENT` (消息形如 "read does not know the option 'x'; known: ..."). 参数个数不在签名范围内时同样失败于 `INVALID_ARGUMENT` (消息形如 "... takes at most 3 argument(s), got 4").

报告进度的调用接受选项 `onProgress`, 它在脚本线程收到 [Progress](#progress) 对象, 至多每 100 毫秒一次. 报告进度的有 [write](#m-write), [writeAll](#m-writeall), [append](#m-append), [convert](#m-convert), [toCsv](#m-tocsv), [merge](#m-merge), [split](#m-split), [dedupe](#m-dedupe), [recalc](#m-recalc), [encrypt](#m-encrypt), [decrypt](#m-decrypt), [sniff](#m-sniff), [fill](#m-fill), [renderImage](#m-renderimage), [Workbook#saveAsync](xlsxWorkbookType#m-saveasync), [Sheet#renderImageAsync](xlsxSheetType#m-renderimageasync) 与 [Writer#closeAsync](xlsxWriterType#m-closeasync) 的 `Async` 形态; 其他 `Async` 方法接受但不使用 `onProgress`. 同步形态不接受 `onProgress` (失败于 `INVALID_ARGUMENT`, 消息形如 "'write' does not take 'onProgress'; writeAsync reports progress").

```js
let job = xlsx.mergeAsync(['./a.xlsx', './b.xlsx'], './ab.xlsx', {
    mode: 'rows',
    onProgress: p => console.log(p.stage, p.percent < 0 ? '?' : p.percent + '%'),
});
job.then(r => console.log(r.path, r.sheets[0].rows)).catch(e => console.error(e.toString()));
setTimeout(() => job.cancel(), 5000);
```

每个脚本同时至多持有 16 个打开的工作簿与写出器 (合计, 超出时失败于 `TOO_MANY_HANDLES`), 插件同时至多执行 2 个耗时操作 (写出, 转换, 合并等), 其余排队等待.

## csv 与编码

csv 与 tsv 按 RFC 4180 读写: 字段可用双引号包围, 引号内可以有分隔符与换行, 引号本身写作两个双引号. 读取时的工作表名称为文件名去掉扩展名 (截断到 31 个字符), 为空时为 `Sheet1`.

读取时的编码:

- 给出选项 `encoding` (Java 字符集名称, 如 `'UTF-8'`, `'GBK'`, `'GB18030'`, `'Big5'`, `'Shift_JIS'`, `'UTF-16LE'`) 时直接使用, 不做探测; 未知的名称失败于 `INVALID_ARGUMENT`. `'UTF-16'` 读取时按 BOM 的字节序.
- 否则依次判断: 文件开头的 BOM (UTF-8, UTF-16LE, UTF-16BE); 按零字节的比例识别不带 BOM 的 UTF-16; 样本是否为严格合法的 UTF-8 (纯 ASCII 视为 UTF-8); 统计探测 (GBK 文本得到 GB18030, 以及 Big5, Shift_JIS, windows-125x 等).
- 以上都没有结论时 (例如很短的 GBK 文件), 使用插件设置页 "CSV" 分组中的 "读取默认编码" (默认 GB18030; 读取设置失败时同样为 GB18030). 很短但合法的 UTF-8 文件仍按 UTF-8 读取.

分隔符: 给出选项 `delimiter` (单个字符) 时直接使用; 否则在开头 64 KB 中对 `,`, `;`, 制表符与 `|` 按各行列数的一致性评分选出 (考虑引号). tsv 默认使用制表符. [sniff](#m-sniff) 返回探测得到的编码, 分隔符与有无 BOM, 不读取全部内容.

读取时的值:

- `parseNumbers` (默认 `true`): 能解析为数字的字段转为数字. 带多余前导零的 (如 `'007'`, 但 `'0'` 与 `'0.5'` 可以) 或有效数字超过 15 位的 (如身份证号与长订单号) 保持字符串, 以免丢失精度.
- `parseBooleans` (默认 `false`): 为 `true` 时把 `TRUE` 与 `FALSE` 转为布尔值.
- 日期不做转换, 保持字符串.

写出时默认使用 UTF-8 并带 BOM (Excel 据此识别 UTF-8), 分隔符为 `,` (tsv 为制表符). 选项 `encoding`, `bom: false` 与 `delimiter` 可以改变; `'UTF-16'` 写出为带 BOM 的 UTF-16LE. 插件设置页的 "写出默认编码" 与 "写出时带 BOM" 只决定插件工具箱的初始选项, 不影响脚本. csv 与 tsv 只能保存一个工作表 (写入多个时失败于 `UNSUPPORTED`), 不保存样式, 公式与版式: [write](#m-write) 与 [writeAll](#m-writeall) 给出版式选项或 `password` 时, 以及 [append](#m-append) 给出版式选项时, 失败于 `INVALID_ARGUMENT`; [createWriter](#m-createwriter) 写入的样式与公式只在结果的 `warnings` 中说明.

在 Excel 中打开 GB18030 (或 GBK) 编码的 csv 时需要注意: 较新的 Excel (16.0 build 16924 起) 双击打开不带 BOM 的 csv 时按 UTF-8 解码, GB18030 文件中的中文因此显示为乱码. 需要让 Excel 正确显示时, 在 Excel 中使用 "数据 > 从文本/CSV" 导入并把文件原始格式选为 "936: 简体中文 (GB2312)", 或者改为写出带 BOM 的 UTF-8 (写出的默认值).

```js
let probe = xlsx.sniff('./legacy.csv');
console.log(probe.encoding, JSON.stringify(probe.delimiter), probe.hasBom); // GB18030 "," false
let rows = xlsx.read('./legacy.csv', { header: true, encoding: probe.encoding });
xlsx.convert('./legacy.csv', './legacy-utf8.csv', { encoding: 'UTF-8', bom: true });
```

## 公式

读取时公式单元格返回其缓存的计算结果; `cells: true` 时 [CellDetail](#celldetail) 的 `f` 为公式文本 (不带 `=`), `formatted: true` 时为显示文本. 流式读取的共享公式单元格不带 `f`.

写入公式有两种方式: 值为 `{ f: 'SUM(B2:B9)' }` 对象 (`=` 可省略), 或者以 `=` 开头的字符串并给出选项 `formulas: true`. 公式有语法错误时失败于 `FORMULA_ERROR`, 错误的 `sheet` 与 `ref` 指出位置.

Excel 2007 以后新增的函数按 Excel 的方式存储, 读回的公式文本带有 `_xlfn.` 前缀:

- xlsx 与 xlsm: Excel 2010 及以后新增的函数 (例如 `STDEV.S`, `IFS`, `CONCAT`, `XLOOKUP`) 写入时加上 `_xlfn.` 前缀 (`FILTER`, `SORT` 等动态数组函数为 `_xlfn._xlws.`), 读回为 `_xlfn.IFS(...)` 形式; Excel 2007 已有的函数 (例如 `IFERROR`, `SUMIFS`, `COUNTIFS`, `AVERAGEIF`, `AVERAGEIFS`) 不加前缀. 条件格式 (含色阶, 数据条与图标集的数值点) 与数据有效性中的公式同样如此; 3-Tally Sheet 1.0.x 写入 xlsx 的这些规则公式不加前缀.
- xls: Excel 2007 及以后新增的函数都以带 `_xlfn.` 的名称存储, 例如写入 `IFERROR(A1,0)` 后读回 `_xlfn.IFERROR(A1,0)`. 条件格式, 数据有效性与定义名称中的公式同样如此. Excel 2003 分析工具库的函数 (例如 `EOMONTH`) 在 xls 中仍为加载项函数.
- 读回的带前缀公式可以原样写回, 插件按同一个函数识别; 写入时不必自己加前缀. Excel 打开文件时显示的公式不带前缀.

保存时的计算:

- 有值的改动 (写入行, 设置单元格, 行列或工作表操作) 后保存时, 插件计算公式并写入缓存值, 使其他程序不必重算即可读到结果. 只改样式, 工作表属性, 规则或版式时不计算. 选项 `evaluate: false` 跳过计算, 并让 Excel 打开文件时重算.
- 插件不能计算的函数 (例如 `INFO`, `CELL`, `N`, `DATEDIF`) 与无法解析的公式: 保留公式, 清空缓存值, 设置打开时重算, 并在 `warnings` 中说明.
- 引用其他工作簿的公式不计算, 保留原缓存值并给出警告.
- 循环引用 (及依赖它的公式) 的缓存值为 `#VALUE!`, 并给出警告; 其他 Excel 错误 (`#REF!`, `#DIV/0!`, `#N/A` 等) 照常作为结果.
- 引用链过深导致计算失败时失败于 `FORMULA_ERROR`, 消息建议使用 `evaluate: false`.

[xlsx.recalc](#m-recalc) 与 [Workbook#recalc](xlsxWorkbookType#m-recalc) 不论有无改动都重算全部公式. [createWriter](#m-createwriter) 写出的公式不计算, 文件被设置为打开时重算. 警告文本由计算引擎生成, 为英文.

## 加密与密码

xlsx, xlsm, xls 与 ods 可以加密, csv 与 tsv 不能. ods 的加密见 [ods](#ods), Excel 不能打开任何加密的 ods.

- 打开加密文件时用选项 `password` 传入密码. 未给密码时失败于 `PASSWORD_REQUIRED`, 密码错误时失败于 `WRONG_PASSWORD`. 对未加密的文件给出的密码被忽略.
- [info](#m-info) 与 [Workbook#info](xlsxWorkbookType#m-info) 的 `encrypted` 只在以密码打开了加密文件时为 `true`.
- 保存 ([Workbook#save](xlsxWorkbookType#m-save), [append](#m-append), [recalc](#m-recalc), [convert](#m-convert), [dedupe](#m-dedupe), [split](#m-split) 等) 时沿用打开时的密码. xlsx 与 xlsm 总是以 Agile 加密 (AES-256, SHA-512) 保存; xls 沿用原加密方式, 新加密的 xls 使用 RC4 CryptoAPI; ods 以 AES-256-CBC 保存.
- [Workbook#save](xlsxWorkbookType#m-save) 的 `password` 为非空字符串时以它重新加密, 为 `''` 或 `null` 时去掉加密.
- 输出为 csv 或 tsv 时总是明文, 结果的 `warnings` 说明去掉了加密; 此时显式给出非空的输出密码失败于 `UNSUPPORTED` (save) 或 `INVALID_ARGUMENT` ([merge](#m-merge) 的 `outputPassword`).
- [write](#m-write), [writeAll](#m-writeall) 与 [createWriter](#m-createwriter) 的 `password` 加密新文件. 写出器只能加密 xlsx.
- [merge](#m-merge) 以 `passwords` 为各输入分别给出密码, 以 `outputPassword` 决定输出的密码, 见该方法.
- [encrypt](#m-encrypt) 与 [decrypt](#m-decrypt) 为已有文件加上或去掉密码.

## 样式与版式

### StyleSpec

样式规格对象, 用于 [Sheet#setStyle](xlsxSheetType#m-setstyle), [Workbook#createStyle](xlsxWorkbookType#m-createstyle), [Sheet#set](xlsxSheetType#m-set) 与 [Sheet#setRows](xlsxSheetType#m-setrows) 的 `style`, [Writer#addRow](xlsxWriterType#m-addrow) 的 `style`, 以及 [LayoutOptions](#layoutoptions) 的 `styles`. 各键都可省略, 设置到已有样式上时只改给出的键, 未知的键失败于 `INVALID_ARGUMENT`.

- **font** {{
    - name?: [string](dataTypes#string);
    - size?: [number](dataTypes#number);
    - bold?: [boolean](dataTypes#boolean);
    - italic?: [boolean](dataTypes#boolean);
    - underline?: [boolean](dataTypes#boolean) | `'none'` | `'single'` | `'double'` | `'singleAccounting'` | `'doubleAccounting'`;
    - strike?: [boolean](dataTypes#boolean);
    - color?: [string](dataTypes#string);
- }} - 字体. `size` 为磅值 (大于 0, 至多 409), `underline: true` 等同 `'single'`
- **fill** { [string](dataTypes#string) } - 填充颜色 `'#RRGGBB'`, `'none'` 去掉填充
- **border** { [string](dataTypes#string) | [Object](dataTypes#object) } - 四边相同的线型名称, 或 `{ top, bottom, left, right }`, 每边为线型名称或 `{ style, color }`. 线型为 `none`, `thin`, `medium`, `thick`, `dashed`, `dotted`, `double`, `hair`, `mediumDashed`, `dashDot`, `mediumDashDot`, `dashDotDot`, `mediumDashDotDot`, `slantedDashDot`
- **align** { `'general'` | `'left'` | `'center'` | `'right'` | `'fill'` | `'justify'` | `'centerAcross'` | `'distributed'` } - 水平对齐
- **valign** { `'top'` | `'middle'` | `'bottom'` | `'justify'` | `'distributed'` } - 垂直对齐
- **wrap** { [boolean](dataTypes#boolean) } - 自动换行
- **numFmt** { [string](dataTypes#string) } - 数字格式, 如 `'0.00'`, `'#,##0'`, `'0%'`, `'yyyy-mm-dd'`
- **indent** { [number](dataTypes#number) } - 缩进, 0 至 250 (xls 为 0 至 15)
- **rotation** { [number](dataTypes#number) } - 文字角度, -90 至 90, 或 255 (竖排)

颜色写作 `'#RRGGBB'`. xls 只有调色板颜色, 写入时换为调色板中最接近的颜色. 一个工作簿中不同样式的数目有上限 (xlsx 64,000 个, xls 4,000 个), 超出时失败于 `LIMIT_EXCEEDED`. 同一样式反复使用时, 先用 [Workbook#createStyle](xlsxWorkbookType#m-createstyle) 得到样式 id 再传入, 比每次传规格对象更快.

### LayoutOptions

[write](#m-write), [writeAll](#m-writeall) 与 [append](#m-append) 接受的版式选项. 版式作用于本次写入的行 (追加时为追加的行) 与工作表已用的列, 按以下顺序应用:

- **styles** {{
    - body?: [StyleSpec](#stylespec);
    - columns?: [Object](dataTypes#object);
    - header?: [StyleSpec](#stylespec);
- }} - 样式. 先把 `body` 应用到表头行以外的各行, 再把 `columns` (键为列字母或列号, 值为样式规格) 应用到各列 (含表头行), 最后把 `header` 应用到表头行 (只在写入了表头行时). 样式叠加在单元格已有的样式上, 以 `dateFormat` 写入的日期在 `body` 下保留其数字格式
- **columnWidths** { `'auto'` | [Array](dataTypes#array) | [Object](dataTypes#object) } - 列宽 (字符数, 至多 255). `'auto'` 按内容调整写入的各列; 数组按第 1 列起的顺序给出, `null` 跳过该列; 对象的键为列字母或列号. 单列的宽度为数字或 `'auto'`
- **rowHeights** { [Object](dataTypes#object) } - 行高 (磅, 至多 409), 键为工作表行号, 如 `{ 1: 24 }`
- **merges** { [string](dataTypes#string) | [string](dataTypes#string)[[]](dataTypes#array) } - 要合并的 A1 范围
- **freeze** { [number](dataTypes#number) | {{ rows?: [number](dataTypes#number); cols?: [number](dataTypes#number) }} } - 冻结窗格, 数字表示冻结的行数
- **autoFilter** { [boolean](dataTypes#boolean) | [string](dataTypes#string) } - 自动筛选. `true` 作用于本次写入的区域, 字符串为 A1 范围

`rowHeights`, `merges`, `freeze` 与字符串形式的 `autoFilter` 使用工作表坐标. csv 与 tsv 目标不接受版式选项 (`INVALID_ARGUMENT`). 打开的工作簿以 [Sheet](xlsxSheetType) 的 [setStyle](xlsxSheetType#m-setstyle), [setColumnWidth](xlsxSheetType#m-setcolumnwidth), [merge](xlsxSheetType#m-merge), [freeze](xlsxSheetType#m-freeze) 等方法设置同样的内容.

```js
xlsx.write('./report.xlsx', [
    ['商品', '数量', '单价', '金额'],
    ['钢笔', 3, 1.5, { f: 'B2*C2' }],
    ['笔记本', 2, 12, { f: 'B3*C3' }],
], {
    header: true,
    styles: {
        header: { font: { bold: true }, fill: '#DDEBF7', align: 'center' },
        columns: { C: { numFmt: '0.00' }, D: { numFmt: '0.00' } },
    },
    columnWidths: 'auto', freeze: { rows: 1 }, autoFilter: true,
});
```

## 条件格式与数据有效性

xlsx 与 xlsm 支持全部规则; xls 的条件格式只支持 `cellIs` 与 `expression` (其他类型与带 `numFmt` 的样式失败于 `UNSUPPORTED`), 规则读回时 `stopIfTrue` 总为 `true`, 数据有效性支持全部类型. ods 可以在工作簿中编辑全部规则, 但读入时只保留 `cellIs` 与 `expression` 两类条件格式, 不保留数据有效性, 保存为 ods 时其他类型的条件格式与全部数据有效性被舍弃, 见 [ods](#ods) 的有损清单. csv 与 tsv 不含规则: 添加失败于 `UNSUPPORTED`, 读取返回空数组, 清除返回 0. 以 `stream` 模式打开的工作簿添加或清除规则失败于 `READ_ONLY`, 读取失败于 `UNSUPPORTED`.

[Sheet#addConditionalFormat](xlsxSheetType#m-addconditionalformat) 与 [Sheet#addValidation](xlsxSheetType#m-addvalidation) 的范围为一个 A1 范围. 读回的规则 ([Sheet#conditionalFormats](xlsxSheetType#m-conditionalformats), [Sheet#validations](xlsxSheetType#m-validations)) 形如 `{ range, rule }`, 其中 `range` 可以是以空格分隔的多个矩形 (例如经 [Sheet#clearRules](xlsxSheetType#m-clearrules) 拆分后, 或文件本来如此). 无法映射的规则读回为 `{ type: 'unknown', description }`.

一个单元格至多有一条数据有效性, 添加时先把其单元格从已有的数据有效性中去掉 (与 Excel 相同); 条件格式可以重叠, 按 `priority` 排序.

### ConditionalFormatRule

条件格式规则. 公共键:

- **type** { [string](dataTypes#string) } - 规则类型, 见下
- **[ priority ]** { [number](dataTypes#number) } - 优先级, 正整数, 小者优先. 省略时排在最后; 给出时该优先级及之后的规则依次顺延
- **[ stopIfTrue = false ]** { [boolean](dataTypes#boolean) } - 成立时不再应用后面的规则
- **style** { [Object](dataTypes#object) } - 差异样式, 用于 `cellIs`, `expression`, `top10`, `duplicateValues` 与 `uniqueValues`. 只接受 `font.color`, `font.bold`, `font.italic`, `fill`, `border` 与 `numFmt`, 写法同 [StyleSpec](#stylespec)

各类型:

- `cellIs`: 单元格值比较. `operator` 为 `'between'` (默认), `'notBetween'`, `'eq'`, `'ne'`, `'gt'`, `'lt'`, `'ge'`, `'le'` (也接受 `'greaterThan'` 等 OOXML 名称, 读回为短名); `value` 必填, `value2` 用于 `between` 与 `notBetween`. 操作数可为数字, 布尔值, 日期, 以 `=` 开头的公式或文本.
- `expression`: `formula` 为条件公式 (`=` 可省略, 读回不带 `=`).
- `top10`: `rank` 默认 10 (`percent` 为 `true` 时 1 至 100, 否则 1 至 1000), `bottom` 取最小的若干项, `percent` 按百分比.
- `duplicateValues` 与 `uniqueValues`: 重复值与唯一值.
- `colorScale`: `colors` 为 2 或 3 个颜色, `points` 为对应的阈值 (默认最小值与最大值, 三色时中间为第 50 百分位).
- `dataBar`: `color` 默认 `'#638EC6'`, `showValue` (默认 `true`) 是否显示数值, `points` 为两个阈值 (默认最小值与最大值).
- `iconSet`: `set` 为图标集名称 (默认 `'3TrafficLights1'`), 可选 `3Arrows`, `3ArrowsGray`, `3Flags`, `3TrafficLights1`, `3TrafficLights2`, `3Signs`, `3Symbols`, `3Symbols2`, `4Arrows`, `4ArrowsGray`, `4RedToBlack`, `4Rating`, `4TrafficLights`, `5Arrows`, `5ArrowsGray`, `5Rating`, `5Quarters`; `reverse` 反转图标顺序, `showValue` 是否显示数值, `points` 的个数等于图标数 (默认按百分比均分, 三个图标为 0, 33, 67). 阈值的 `gte` (默认 `true`) 表示图标从该值本身 (`>=`) 开始, 为 `false` 时从大于它 (`>`) 开始.

阈值写作 `'min'`, `'max'` 或 `{ type, value }`, `type` 为 `'num'`, `'percent'`, `'percentile'` 或 `'formula'`.

### ValidationRule

数据有效性规则. 各类型:

- `list`: 下拉列表. `values` 为字符串数组 (合计至多 255 个字符), 或 `formula` 为来源范围 (如 `'Sheet2!$A$1:$A$9'`); `showDropdown` (默认 `true`) 是否显示下拉箭头.
- `whole`, `decimal`, `date`, `time`, `textLength`: 整数, 小数, 日期, 时间与文本长度. `operator` 同 `cellIs` (默认 `'between'`); `between` 与 `notBetween` 用 `min` 与 `max`, `eq` 与 `ne` 用 `value`, `gt` 与 `ge` 用 `min`, `lt` 与 `le` 用 `max` (单个操作数时也可写 `value`). `date` 接受 `'yyyy-mm-dd'` 与序列号, 读回为 `'yyyy-mm-dd'`; `time` 接受 `'HH:mm'`, `'HH:mm:ss'` 与一天中的小数, 读回为 `'HH:mm:ss'`.
- `custom`: `formula` 为自定义公式.
- `any`: 任何值, 只用于显示输入提示.

公共键:

- **[ allowBlank = true ]** { [boolean](dataTypes#boolean) } - 是否允许空值
- **[ prompt ]** {{ title?: [string](dataTypes#string); text?: [string](dataTypes#string) }} - 选中单元格时的输入提示, 默认关闭
- **[ error ]** {{ title?: [string](dataTypes#string); text?: [string](dataTypes#string); style?: [string](dataTypes#string) }} - 输入无效时的提示, 默认开启. `style` 为 `'stop'` (默认), `'warning'` 或 `'info'`

`prompt` 与 `error` 给 `false` 表示关闭, 读回时关闭的一项为 `false`. 标题至多 32 个字符, 输入提示至多 255 个字符, 错误提示至多 225 个字符. 公式在改动前先解析, 文件格式存不下的公式失败于 `INVALID_ARGUMENT`.

```js
let wb = xlsx.open('./report.xlsx');
try {
    let sheet = wb.sheet(1);
    sheet.addConditionalFormat('D2:D100', { type: 'cellIs', operator: 'gt', value: 20, style: { font: { color: '#C00000', bold: true } } });
    sheet.addConditionalFormat('B2:B100', { type: 'dataBar', color: '#5B9BD5' });
    sheet.addValidation('B2:B100', { type: 'whole', operator: 'between', min: 0, max: 999, error: { title: '数量', text: '请输入 0 至 999 的整数' } });
    sheet.addValidation('E2:E100', { type: 'list', values: ['待发货', '已发货', '已签收'] });
    sheet.validations().forEach(v => console.log(v.range, v.rule.type));
    wb.save();
} finally {
    wb.close();
}
```

## ods

ods (OpenDocument 电子表格, LibreOffice 等程序的默认格式) 需要插件 1.1.0 及以上版本. 文件按扩展名 `.ods` 与包内的 `mimetype` 条目识别, 模板扩展名 `.ots` 不被识别. 插件把 ods 转换为与 xlsx 相同的内部模型处理, 保存时再转换回 ods, 因此读取, [open](#m-open) 后编辑与保存, [create](#m-create), [write](#m-write), [writeAll](#m-writeall), [append](#m-append), [convert](#m-convert), [toCsv](#m-tocsv), [merge](#m-merge), [split](#m-split), [dedupe](#m-dedupe), [recalc](#m-recalc), [encrypt](#m-encrypt), [decrypt](#m-decrypt), [fill](#m-fill), [renderImage](#m-renderimage) 与 [view](#m-view) 都接受 ods. 只有 [createWriter](#m-createwriter) 不能写出 ods (失败于 `UNSUPPORTED`, 消息建议先写出 xlsx 再用 convert 转换).

载入:

- 整载上限是 xlsx 整载上限 (见 [读取模式与大表](#读取模式与大表)) 的一半, 因为转换期间 ods 的文档模型与内部模型同时占用内存. `mode: 'full'` 超过上限时失败于 `LIMIT_EXCEEDED`, 消息建议使用 `'stream'`; `'auto'` 超过上限或整载时内存不足会改为流式读取.
- 流式读取只读出值, 公式的缓存结果与转换后的公式文本, 不读取样式. 工作表名称, 隐藏状态, 合并区域与冻结窗格与整载相同. ods 用一个元素表示连续重复的行, 列或单元格, 流式读取按实际次数展开有内容的重复; 整载时重复超过 10000 次的组被丢弃, 计入有损清单.
- 载入时丢弃的内容在 [info](#m-info) 与 [Workbook#info](xlsxWorkbookType#m-info) 的 `warnings` 中以一条 `ODS_LOSSY` 警告列出. 流式读取的警告只会有改名的工作表 (`renamed sheets`).

保存:

- 保存为 ods 的单元格数上限同样是 xlsx 整载上限的一半, 超过时失败于 `LIMIT_EXCEEDED`, 消息建议保存为 xlsx.
- 可以覆盖保存打开的 ods 文件. ods 存不下的内容被丢弃, 结果的 `warnings` 以一条 `ODS_LOSSY` 警告列出.
- 公式以 OpenFormula 写出. 不能转换的公式保留其缓存值, 并给出 `ODS_FORMULA_KEPT_VALUE` 警告 (消息形如 "ODS_FORMULA_KEPT_VALUE: 2 formulas could not be converted and keep their cached values, the first at Sheet1!C5").
- ods 没有 "打开时重算" 的标记. 改动公式后以 `evaluate: false` 保存时, 改动过的公式在文件中保留旧值, 结果的 `warnings` 给出一条以 "the formulas changed since they were last evaluated keep their old values in the ods file" 开头的警告, 建议以 `evaluate: true` 保存.

警告以代码开头, 形如 `ODS_LOSSY: number formats 3, charts 1`, 其后是丢弃的种类与个数, 文字为英文.

读入时保留的内容:

- 值: 数字, 日期 (格式为 `yyyy-mm-dd`, 不是午夜时为 `yyyy-mm-dd hh:mm:ss`), 时间 (格式为 `[h]:mm:ss`), 百分比 (`0.00%`), 货币 (`#,##0.00`), 布尔值与文本.
- 公式: OpenFormula 转换为 Excel 公式, 读回的规则与 xlsx 相同. 不能转换的公式保留缓存值, 并给出 `ODS_FORMULA_KEPT_VALUE` 警告.
- 样式: 粗体, 斜体, 下划线, 删除线, 字体名称, 字号与颜色, 填充, 边框, 对齐, 自动换行, 列的默认样式.
- 结构: 合并区域, 列宽与行高, 隐藏的工作表, 行与列, 冻结窗格, 标签颜色, 批注, 图片 (PNG 与 JPEG, 其他格式转为 PNG), `cellIs` 与 `expression` 条件格式, 以及图表 (见 [图表](#图表)).

读入时丢弃的种类 (`ODS_LOSSY` 中的名称):

| 名称 | 内容 |
| --- | --- |
| `number formats` | 值类型默认格式以外的数字格式 |
| `hyperlinks` | 超链接 |
| `data validations` | 数据有效性 |
| `named ranges` | 命名范围 |
| `auto filters` | 自动筛选 |
| `conditional formats` | `cellIs` 与 `expression` 以外的条件格式 |
| `pictures` | 无法读取的图片 |
| `charts` | 无法读取的图表 (例如股价图, 曲面图) |
| `chart details` | 图表中无法保留的部分 (例如填充的雷达图) |
| `embedded objects` | 图片与图表以外的嵌入对象 |
| `cells in groups repeated over 10000 times` | 重复超过 10000 次的行, 列与单元格组 |
| `renamed sheets` | Excel 不允许的名称或重名而被改名的工作表 |

保存为 ods 时保留的内容:

- 值: 数字, 文本, 布尔值, 日期, 日期时间与时长, 百分比; 错误值写为其文本.
- 样式: 字体, 纯色填充, 边框, 对齐, 自动换行, 文本格式 `@`.
- 结构: 合并区域 (与之前的合并区域重叠的被丢弃), 批注, 列宽, 隐藏的行与列, 行高, 图片 (锚定在其左上角单元格), 冻结窗格, 标签颜色, 隐藏的工作表, `cellIs` 与 `expression` 条件格式, 以及图表.

保存为 ods 时丢弃的种类: 值类型默认格式以外的数字格式 (`number formats`), 富文本分段 (`rich text`), 错误值的类型 (`error values`, 写为文本), 被合并区域覆盖的单元格中的值 (`values in cells covered by merges`), 重叠的合并区域 (`overlapping merges`), 超链接, 数据有效性, 命名范围, 自动筛选, 其他类型的条件格式, 图片以外的绘图 (`drawings other than pictures`), 无法写出的图表 (`charts`) 与部分内容 (`chart details`), 以及工作表保护 (`sheet protections`).

加密:

- 读取 ODF 1.1 的 Blowfish CFB (PBKDF2), ODF 1.2 / 1.3 的 AES-256-CBC (PBKDF2), 以及 AES-256-GCM (Argon2id). 未给密码时失败于 `PASSWORD_REQUIRED`, 密码错误时失败于 `WRONG_PASSWORD`, 不认识的算法失败于 `UNSUPPORTED`.
- 加密写出使用 ODF 1.2 的 AES-256-CBC, 密钥由 PBKDF2 (SHA-256, 100,000 次迭代) 导出, LibreOffice 可以打开. Excel 不能打开任何加密的 ods.
- [encrypt](#m-encrypt), [decrypt](#m-decrypt), `password` 与 `outputPassword` 对 ods 的用法与 xlsx 相同.

```js
let info = xlsx.info('./budget.ods');
console.log(info.format, info.mode, JSON.stringify(info.warnings || []));
let r = xlsx.convert('./budget.ods', './budget.xlsx');
console.log(r.path, r.warnings.join('; '));
let back = xlsx.convert('./budget.xlsx', './budget-copy.ods');
back.warnings.filter(w => w.startsWith('ODS_')).forEach(w => console.log(w));
```

## 模板填充

[fill](#m-fill) 把数据填入模板工作簿的占位符, 写出新文件 (需要插件 1.1.0 及以上版本). 模板为 xlsx, xlsm, xls 或 ods, 输出格式取选项 `format`, 其次取输出路径的扩展名 (同样只能是这四种), 都没有时 (输出为 `null`) 与模板相同. 模板的样式, 合并区域, 图片, 图表, 条件格式与数据有效性都会保留并随数据展开.

占位符写在单元格文本中, 路径用 `.` 访问属性, 用 `[n]` 访问数组元素 (例如 `list[0].id`), 用 `["..."]` 访问含 `.` 的键 (例如 `map["a.b"]`), 也可以用循环变量作下标 (例如 `items[$index]`).

| 语法 | 作用 |
| --- | --- |
| `{{path}}` | 填入值 |
| `{{#path}}` ... `{{/path}}` | 行块: 按数组的每一项复制若干行 |
| `{{>path}}` ... `{{/path}}` | 列块: 按数组的每一项复制若干列 |
| `{{?path}}` ... `{{/path}}` | 条件: 值为真时保留, 否则删除 |
| `{{^path}}` ... `{{/path}}` | 反向条件: 值为假时保留 |
| `{{?>path}}` / `{{^>path}}` ... `{{/path}}` | 列条件 |
| `{{image:path}}` | 填入图片 |
| `{{$index}}`, `{{$number}}`, `{{$first}}`, `{{$last}}`, `{{.}}` | 循环变量: 从 0 计与从 1 计的序号, 是否第一项与最后一项, 当前项本身 |
| `\{{` | 字面的 `{{` |

值:

- 单元格中只有一个占位符时按值的类型写入: 数字, 布尔值, [Date](dataTypes#date) (保留单元格已有的日期格式, 没有时使用选项 `dateFormat`, 都没有时为 `yyyy-mm-dd hh:mm:ss`), `null` (清除值, 保留样式), `{ f: '...' }` (公式) 或文本.
- 与其他文字混排时转为文本: 日期按 `dateFormat`, 默认在午夜时为 `yyyy-mm-dd`, 否则为 `yyyy-mm-dd hh:mm:ss`; 整数不带 `.0`; `null` 为空字符串. 单元格中的富文本分段保留.

块与条件:

- 结束标记重复开始标记的路径. 行块: 开始标记所在的行, 结束标记所在的行以及二者之间的行组成块, 两个标记在同一行时为单行块. 块可以嵌套, 至多 4 层; 同级的块不能共用一行. 块内的路径先在当前项中查找, 找不到时再到外层查找. 数组为空时删除块的行.
- 列块: 两个标记在同一行, 不能嵌套或重叠. 写在行块之内时组成交叉表, 每行按各项中最多的个数展开, 多出的单元格被清空.
- 条件: 两个标记在不同单元格时按行保留或删除 (`{{?>path}}` 与 `{{^>path}}` 按列); 在同一单元格时只保留或去掉其间的文字, 其中不能有块. 假值为 `false`, `null`, `0`, `''`, 空数组与缺失的值.
- 工作表名称写作 `{{#path}}名称模板` 时, 按数组的每一项复制该工作表, 名称模板中的占位符用当前项填入. 名称中的 `[]:*?/\` 与首尾的 `'` 换成 `_`, 截断到 31 个字符, 重名时依次追加 " (2)", " (3)" 等; 数组为空时删除该工作表.

图片:

- 图片占位符独占一个单元格, 只能与块和条件的标记同处. 值为图片文件的路径, 或者 `{ path, width, height, fit }` 对象. 图片填满该单元格或它所在的合并区域; 给出 `width` 与 `height` (像素) 时从单元格左上角起占据该大小.
- `fit` 为 `'contain'` (默认, 保持比例缩放并居中), `'cover'` (保持比例铺满并裁去溢出部分) 或 `'stretch'` (拉伸铺满). xls 不支持 `'cover'`, 按 `'contain'` 绘制并给出 `TEMPLATE_IMAGE_FAILED` 警告.
- AutoJs6 在数据中查找以 png, jpg, jpeg, gif, bmp, webp, heic 或 heif 结尾且文件存在的字符串, 作为图片交给插件, 至多 64 个 (超出时失败于 `LIMIT_EXCEEDED`).
- 图片读取失败时单元格留空, 并给出 `TEMPLATE_IMAGE_FAILED` 警告 (每个引用一次); `missing: 'error'` 时失败于 `INVALID_ARGUMENT`, `missing: 'keep'` 时保留占位符文本. 值为 `null` 时单元格留空.

展开时的引用:

- 引用块内单元格的公式, 图表系列, 命名范围, 条件格式与数据有效性随块展开; 块内的相对引用按每一项平移.
- 引用整个落在被删除的行或列中时, 改为指向工作表的最后一行或最后一列, 因此空块的 `SUM` 结果为 0 而不是 `#REF!`.

缺失的值由选项 `missing` 决定: `'blank'` (默认) 填入空值, `'keep'` 保留占位符文本, `'error'` 失败于 `INVALID_ARGUMENT` (消息形如 "template: the data has no 'x' (Sheet1!A1)"). `'blank'` 与 `'keep'` 时每个缺失的路径给出一次 `TEMPLATE_MISSING_VALUE` 警告. 模板警告至多 100 条, 其余合计为一条 "N more template warnings were dropped".

其他规则:

- 占位符写法有误 (例如 `{{` 没有对应的 `}}`, 块的标记不配对) 时失败于 `INVALID_ARGUMENT`, 错误的 `sheet` 与 `ref` 指出位置.
- `evaluate` 默认为 `true`, 填充后计算公式, 规则同 [公式](#公式).
- 加密的模板以 `password` 打开. `outputPassword` 省略时输出沿用模板的加密, 为 `null` 或 `''` 时输出为明文, 为非空字符串时以它加密.
- 模板为 ods 时, 读入模板的 `ODS_LOSSY` 警告排在 `warnings` 最前; 输出为 ods 时另有保存的 `ODS_LOSSY` 警告.

```js
let data = {
    title: '十一月销售',
    rows: [
        { name: '杭州', amount: 120, photo: '/sdcard/Pictures/hz.jpg' },
        { name: '苏州', amount: 95, photo: '/sdcard/Pictures/sz.jpg' },
    ],
};
// 模板的 A1 为 {{title}}.
// 模板的 A3:D3 依次为 {{#rows}}{{$number}}, {{name}}, {{amount}}, {{image:photo}}{{/rows}}, 组成单行块.
// 模板的 B4 为 合计, C4 为 =SUM(C3:C3), 填充后成为 =SUM(C3:C4).
let r = xlsx.fill('./template.xlsx', './november.xlsx', data);
console.log(r.path, r.warnings.length);
```

## 表格转图片

[renderImage](#m-renderimage) 与 [Sheet#renderImage](xlsxSheetType#m-renderimage) 把工作表的一个范围画成 PNG, JPEG 或 WebP 图片 (需要插件 1.1.0 及以上版本). 文件来源画出保存在文件中的内容, Sheet#renderImage 画出工作簿在内存中的状态 (包括未保存的改动); renderImage 也可以直接画出脚本给出的行.

默认值:

- 范围: 从 A1 到最后一个有内容的单元格, 开头的空行与空列也画出. 整列范围 (如 `'A:C'`) 止于最后一个有内容的行, 整行范围 (如 `'1:5'`) 止于最后一个有内容的列; 只有显式给出的有限范围会画出已用范围以外的空白单元格. 范围写法不对时失败于 `RANGE_INVALID`, 工作表不存在时失败于 `SHEET_NOT_FOUND`.
- `scale` 为 `1` (取值 0.25 至 4), 1 dp 对应 1 像素.
- 不画行号与列标 (`headers: false`), 画网格线 (`gridLines: true`), 白色背景.
- 画出图片与图表, 跳过隐藏的行与列. 未设置行高的行按 15 磅绘制.
- 无法绘制的对象画为占位框, 并给出 `RENDER_PLACEHOLDER` 警告; 不支持的图表类型另给出 `CHART_UNSUPPORTED_TYPE` 警告.
- 流式打开的工作簿只画出值, 不画样式, 图片与图表.

图片格式取选项 `format` (`'png'`, `'jpg'` 或 `'webp'`, `'jpeg'` 视为 `'jpg'`), 其次取输出路径的扩展名, 都没有时为 PNG. `quality` 为 JPEG 与 WebP 的质量, 0 至 100, 默认 90. JPEG 不透明, 透明的部分画在白色上; `background` 接受 `'#RRGGBB'` 或 `'#AARRGGBB'`, `'#00000000'` 在 JPEG 中为白色, 在 PNG 与 WebP 中透明. Android 11 及以上版本的 WebP 为有损压缩.

尺寸上限与分页:

- 一张图片至多 16,000,000 个像素, 每边至多 16,384 像素. 没有给出 `pages` 而超出时失败于 `LIMIT_EXCEEDED`, 错误的 [maxScale](#p-maxscale) 为能放下的最大 `scale` (精确到 0.01), 消息中也会给出 (形如 "...; the largest scale that fits is 0.5"); 缩到 0.25 仍放不下时没有 `maxScale`, 消息说明 "even scale 0.25 does not fit". 设备无法分配位图时同样失败于 `LIMIT_EXCEEDED` (消息形如 "no memory for a bitmap of W x H pixels").
- `pages: true` 或 `{ maxRows, maxHeight, repeatRows }` 按行把范围分为多页, 每页都不超过上述上限. `maxRows` 为每页至多的行数 (至少 1), `maxHeight` 为每页至多的高度 (像素, 1 至 16,384). 分页只在行之间进行, 不会切开合并区域; 高于一页的合并区域失败于 `LIMIT_EXCEEDED`. 末尾隐藏的行并入最后一页.
- `repeatRows` 为每页顶部重复的行数, 默认为冻结的行数 (冻结线落在合并区域中间时不重复). 显式给出时必须小于范围的行数, 且不能止于合并区域中间. 重复的行画在第 2 页起的顶部, 不计入该页的 `range`.
- 分页的图片写在输出路径的目录中, 命名为 `主名-序号.扩展名` (序号从 1 计), 重名时改名; 全部页面画完后才移动到位, 失败时不留下任何页面. 至多 200 页, 超出时失败于 `LIMIT_EXCEEDED`.

输出:

- 给出输出路径时写出文件, 返回 [RenderResult](#renderresult), 分页时返回 [PagedRenderResult](#pagedrenderresult).
- 省略输出时返回 [ImageWrapper](imageWrapperType) 图像对象, 只能是一页 PNG: 同时给出 `pages` 失败于 `INVALID_ARGUMENT` (消息为 "'pages' needs an output path; an Image holds one page"), `format` 不是 PNG 时同样失败于 `INVALID_ARGUMENT`. 用完后调用 `recycle()` 回收.

画出脚本给出的行时, 行的写法同 [write](#m-write), 只画出值, 工作表名为 `Sheet1`. `columns` 的写法同 [view](#m-view) (列字母, 列号, 或 `{ key, title, width, align }`). 给出 `columns` 的 `title`, 或 `header: true` 时, 第一行以粗体画出, 并视为冻结的行. `title` 为画在表格上方的标题行, 高 28 dp 乘以 `scale`, 每页都画出. `sheet` 与 `password` 只用于文件, `title`, `columns` 与 `header` 只用于行, 用错时失败于 `INVALID_ARGUMENT`.

进度的阶段名为 `renderImage`, 按页报告.

```js
let img = xlsx.renderImage('./report.xlsx', { range: 'A1:F20', scale: 2 });
try {
    console.log(img.width, img.height);
    img.saveTo('./report.png');
} finally {
    img.recycle();
}
let paged = xlsx.renderImage('./big.xlsx', './big.png', { pages: { maxRows: 50 } });
paged.pages.forEach(p => console.log(p.index, p.path, p.range));
```

## 图表

图表需要插件 1.1.0 及以上版本. [Sheet#addChart](xlsxSheetType#m-addchart) 与 [Writer#addChart](xlsxWriterType#m-addchart) 按 [ChartSpec](#chartspec) 添加图表, [Sheet#charts](xlsxSheetType#m-charts) 返回 [ChartInfo](#chartinfo) 数组, [Sheet#updateChart](xlsxSheetType#m-updatechart) 修改图表, [Sheet#removeChart](xlsxSheetType#m-removechart) 删除图表.

- 图表类型: `'column'` (柱形图), `'bar'` (条形图), `'line'` (折线图), `'pie'` (饼图), `'doughnut'` (圆环图), `'area'` (面积图), `'scatter'` (散点图), `'radar'` (雷达图) 与 `'bubble'` (气泡图).
- 只有 xlsx, xlsm 与 ods 能保存图表. 在 xls, csv 与 tsv 上添加, 读取, 修改或删除图表失败于 `UNSUPPORTED`. 流式打开的工作簿读取图表失败于 `UNSUPPORTED`, 添加, 修改与删除失败于 `READ_ONLY`.
- 不写出三维图表. 文件中已有的三维图表按平面读取与绘制, [ChartInfo](#chartinfo) 的 `threeD` 为 `true`. 股价图, 曲面图等其他类型读回为 `type: 'other'`, `supported: false`, 绘制为占位框并给出 `CHART_UNSUPPORTED_TYPE` 警告, 修改它们失败于 `UNSUPPORTED`.
- 图表以从 1 计的序号指定, 按绘图顺序排列; 删除一个图表后, 其后的图表序号依次减一.
- 一个图表至多 255 个系列. 未给出颜色时使用 Office 默认调色板 (或文件主题的强调色).

[表格转图片](#表格转图片) 画出的内容: 标题, 图例, 坐标轴 (自动刻度与给出的最小值, 最大值), 网格线, 数据标签, 颜色, 堆积与百分比堆积, 平滑线与数据点标记, 圆环的内径, 气泡大小, 以及叠加的组合图. 不画三维效果, 渐变, 趋势线与误差线, 次坐标轴画在主坐标轴上. 系列的值优先取图表中缓存的值, 没有时取单元格的值.

### ChartSpec

添加或修改图表的规格.

- **type** { `'column'` | `'bar'` | `'line'` | `'pie'` | `'doughnut'` | `'area'` | `'scatter'` | `'radar'` | `'bubble'` } - 图表类型, 必需
- **[ title ]** { [string](dataTypes#string) } - 标题
- **[ categories ]** { [string](dataTypes#string) } - 分类轴的 A1 范围. 散点图与气泡图使用系列的 `x`
- **series** {{
    - name?: [string](dataTypes#string);
    - values: [string](dataTypes#string);
    - x?: [string](dataTypes#string);
    - size?: [string](dataTypes#string);
    - color?: [string](dataTypes#string);
- }}[[]](dataTypes#array) - 系列, 1 至 255 个. `name` 为单元格引用或文字, `values` 为值的 A1 范围 (可以带工作表名, 如 `'Sheet2!B2:B9'`), `x` 为散点图与气泡图的横坐标范围, `size` 为气泡大小的范围, `color` 为 `'#RRGGBB'`
- **[ anchor ]** { [string](dataTypes#string) | {{ from: [string](dataTypes#string); width?: [number](dataTypes#number); height?: [number](dataTypes#number) }} } - 位置: 单元格范围 (如 `'E2:L20'`), 或左上角单元格与宽高 (像素, 默认 480 x 288). 省略时大小为 480 x 288 像素, 从第 2 行开始, 左边在规格引用的本表最右列再向右两列 (只引用其他工作表时按本表已用范围的最右列, 空表从 B 列开始), 与已有图表重叠时移到其下方
- **[ stacked = false ]** { [boolean](dataTypes#boolean) | `'percent'` } - 堆积 (`true`) 或百分比堆积, 只用于柱形图, 条形图, 面积图与折线图
- **[ legend = `'right'` ]** { `'right'` | `'top'` | `'bottom'` | `'left'` | `false` } - 图例位置, `false` 不显示
- **[ dataLabels = false ]** { [boolean](dataTypes#boolean) } - 显示数据标签
- **[ axes ]** {{ x?: {{ title?: [string](dataTypes#string); min?: [number](dataTypes#number); max?: [number](dataTypes#number) }}; y?: {{ title?: [string](dataTypes#string); min?: [number](dataTypes#number); max?: [number](dataTypes#number) }} }} - 坐标轴的标题与范围. 饼图与圆环图没有坐标轴
- **[ smooth = false ]** { [boolean](dataTypes#boolean) } - 平滑线, 只用于折线图与散点图
- **[ holeSize = 50 ]** { [number](dataTypes#number) } - 圆环图的内径百分比, 0 至 100
- **[ varyColors ]** { [boolean](dataTypes#boolean) } - 各数据点使用不同颜色, 饼图与圆环图默认 `true`, 其他类型默认 `false`

未知的键, 以及该类型不接受的键 (例如给饼图 `axes`, 给柱形图 `smooth: true`) 失败于 `INVALID_ARGUMENT`. [Sheet#updateChart](xlsxSheetType#m-updatechart) 的规格只含要改的键, 规则见该方法.

### ChartInfo

[Sheet#charts](xlsxSheetType#m-charts) 返回的图表信息.

- **index** { [number](dataTypes#number) } - 从 1 计的序号
- **name** { [string](dataTypes#string) } - 图表名称
- **type** { [string](dataTypes#string) } - 图表类型, 同 [ChartSpec](#chartspec) 的 `type`, 不支持的类型为 `'other'`
- **threeD** { [boolean](dataTypes#boolean) } - 文件中是否为三维图表
- **title** { [string](dataTypes#string) | [null](dataTypes#null) } - 标题
- **anchor** { [string](dataTypes#string) } - 所占的单元格范围 (A1 写法)
- **categories** { [string](dataTypes#string) | [null](dataTypes#null) } - 分类轴的范围
- **series** { [object](dataTypes#object)[[]](dataTypes#array) } - 系列, 每项含 `name`, `values`, `x` 与 `size`, 没有的为 `null`
- **supported** { [boolean](dataTypes#boolean) } - 能否修改与完整绘制

```js
let wb = xlsx.open('./sales.xlsx');
try {
    let sheet = wb.sheet(1);
    let ref = sheet.addChart({
        type: 'column',
        title: '月销量',
        categories: 'A2:A13',
        series: [{ name: 'B1', values: 'B2:B13' }, { name: 'C1', values: 'C2:C13', color: '#ED7D31' }],
        anchor: 'E2:L20',
        legend: 'bottom',
    });
    sheet.updateChart(ref.index, { stacked: true, dataLabels: true });
    sheet.charts().forEach(c => console.log(c.index, c.type, c.anchor, c.series.length));
    wb.save();
} finally {
    wb.close();
}
```

## 选项

### OpenOptions

打开表格文件的选项, 用于 [info](#m-info), [sheetNames](#m-sheetnames), [read](#m-read), [readAll](#m-readall) 与 [open](#m-open).

- **[ password ]** { [string](dataTypes#string) } - 加密文件的密码, 见 [加密与密码](#加密与密码)
- **[ format ]** { `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'` } - 扩展名无法判断格式时指定
- **[ mode = `'auto'` ]** { `'auto'` | `'full'` | `'stream'` } - 载入方式, 见 [读取模式与大表](#读取模式与大表). [info](#m-info) 与 [sheetNames](#m-sheetnames) 不接受此键
- **[ encoding ]** { [string](dataTypes#string) } - csv 的编码, 默认自动探测, 见 [csv 与编码](#csv-与编码)
- **[ delimiter ]** { [string](dataTypes#string) } - csv 的分隔符 (一个字符), 默认自动探测
- **[ parseNumbers = true ]** { [boolean](dataTypes#boolean) } - csv 中形如数字的字段转为数字
- **[ parseBooleans = false ]** { [boolean](dataTypes#boolean) } - csv 中的 `true` / `false` 转为布尔值

### ReadOptions

读取行的选项, 用于 [read](#m-read), [readAll](#m-readall) 与 [Sheet#read](xlsxSheetType#m-read). [read](#m-read) 与 [readAll](#m-readall) 同时接受 [OpenOptions](#openoptions) 的键.

- **[ sheet ]** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称或从 1 计的序号, 默认第一个可见的工作表. 只用于 [read](#m-read)
- **[ range ]** { [string](dataTypes#string) } - 读取的 A1 范围, 默认为工作表的已用范围
- **[ from ]** { [number](dataTypes#number) } - 第一个数据行的工作表行号
- **[ to ]** { [number](dataTypes#number) } - 最后一个数据行的工作表行号
- **[ header = false ]** { [boolean](dataTypes#boolean) } - 范围的第一行作为表头, 其余各行返回对象
- **[ cells = false ]** { [boolean](dataTypes#boolean) } - 各单元格返回 [CellDetail](#celldetail)
- **[ formatted = false ]** { [boolean](dataTypes#boolean) } - 各单元格返回显示文本
- **[ blankRows ]** { [boolean](dataTypes#boolean) } - 是否返回空行, 数组行默认 `true`, 对象行默认 `false`
- **[ trim = false ]** { [boolean](dataTypes#boolean) } - 去掉字符串值与表头名的首尾空白
- **[ limit ]** { [number](dataTypes#number) } - 至多返回的行数, `0` 返回空数组

说明:

- `header: true` 时表头总是范围的第一行, `from` 与 `to` 只限制其后的数据行.
- 空行指没有任何值的行. 返回的空行止于最后一个有数据的行; 给出 `range` 时, 范围开头的空行同样返回.
- `cells` 与 `formatted` 不能同时为 `true`, 否则失败于 `INVALID_ARGUMENT`.
- 流式读取且文件没有记录已用范围时 (部分程序生成的 xlsx, 以及流式读取的 csv), 每行按自身的宽度从 A 列返回, 各行长度可能不同.

### WriteOptions

写入的选项, 用于 [write](#m-write) 与 [writeAll](#m-writeall). 带 `*` 的键也用于 [append](#m-append).

- **[ sheet ]** { [string](dataTypes#string) } - 工作表名称, 默认 `'Sheet1'`. 只用于 [write](#m-write) *
- **[ header ]** { [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array) } - 表头, 见下文 *
- **[ format ]** { `'xlsx'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'` } - 目标格式, 默认按目标的扩展名. 不能新建 xlsm (失败于 `UNSUPPORTED`)
- **[ dateFormat = `'yyyy-mm-dd hh:mm:ss'` ]** { [string](dataTypes#string) } - 写入日期使用的数字格式 *
- **[ formulas = false ]** { [boolean](dataTypes#boolean) } - 以 `=` 开头的字符串按公式写入 *
- **[ evaluate ]** { [boolean](dataTypes#boolean) } - 保存前是否计算公式, 见 [公式](#公式)
- **[ password ]** { [string](dataTypes#string) } - 加密输出 (只用于 xlsx, xlsm, xls 与 ods) *
- **[ encoding = `'UTF-8'` ]** { [string](dataTypes#string) } - csv 输出的编码 *
- **[ delimiter ]** { [string](dataTypes#string) } - csv 输出的分隔符, csv 默认 `,`, tsv 为制表符 *
- **[ bom = true ]** { [boolean](dataTypes#boolean) } - csv 输出是否写入 BOM
- **[ styles ]** { [Object](dataTypes#object) } - 样式, 见 [LayoutOptions](#layoutoptions) *
- **[ columnWidths ]** { `'auto'` | [Array](dataTypes#array) | [Object](dataTypes#object) } - 列宽, 见 [LayoutOptions](#layoutoptions) *
- **[ rowHeights ]** { [Object](dataTypes#object) } - 行高, 见 [LayoutOptions](#layoutoptions) *
- **[ merges ]** { [string](dataTypes#string) | [string](dataTypes#string)[[]](dataTypes#array) } - 要合并的范围, 见 [LayoutOptions](#layoutoptions) *
- **[ freeze ]** { [number](dataTypes#number) | [Object](dataTypes#object) } - 冻结窗格, 见 [LayoutOptions](#layoutoptions) *
- **[ autoFilter ]** { [boolean](dataTypes#boolean) | [string](dataTypes#string) } - 自动筛选, 见 [LayoutOptions](#layoutoptions) *
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调, 只用于 `Async` 形态, 见 [同步, 异步与进度](#同步-异步与进度) *

`header` 的取值:

- 字符串数组: 作为第一行写入; 对象行按这些名称依次取值, 没有对应键的名称留空, 不在其中的键被忽略.
- 省略: 行是对象时, 以第一个对象行的键作为表头写入第一行, 之后的对象行按这些键取值; 行是数组时不写表头.
- `true`: 同省略. 行是数组时没有可写的表头, 不写.
- `false`: 不写表头行, 对象行仍按第一个对象行的键的顺序取值.

## [m] info

### xlsx.info(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项, 不接受 `mode`
- <ins>**returns**</ins> { [SheetFileInfo](#sheetfileinfo) } - 文件信息

读取格式, 工作表清单 (名称, 序号, 末行与末列, 已用范围, 是否隐藏), 文件大小, 是否加密与日期系统; csv 还给出探测到的编码, 分隔符与是否带 BOM. 字段见 [SheetFileInfo](#sheetfileinfo).

```js
let info = xlsx.info('./sales.xlsx');
console.log(info.format, info.mode, info.encrypted, info.dateSystem);
info.sheets.forEach(s => console.log(s.index, s.name, s.rows + ' x ' + s.cols, s.dimension, s.hidden));
```

## [m] infoAsync

### xlsx.infoAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项, 不接受 `mode`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetFileInfo](#sheetfileinfo)&gt; }

## [m] sheetNames

### xlsx.sheetNames(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项, 不接受 `mode`
- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) } - 工作表名称

按工作簿中的顺序返回全部工作表的名称, 包括隐藏的工作表. csv 与 tsv 只有一个工作表.

```js
console.log(xlsx.sheetNames('./sales.xlsx')); // ['一月', '二月', '三月']
```

## [m] sheetNamesAsync

### xlsx.sheetNamesAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项, 不接受 `mode`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[string](dataTypes#string)[[]](dataTypes#array)&gt; }

## [m] read

### xlsx.read(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) & [ReadOptions](#readoptions) } - 打开与读取选项
- <ins>**returns**</ins> { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行

读取一个工作表 (默认第一个可见的工作表) 的行. 默认返回数组的数组, `header: true` 时返回对象数组, 值的类型见 [行列编号与数据模型](#行列编号与数据模型).

结果一次性放入脚本内存. 大表请用 `range`, `from` / `to` 与 `limit` 只取需要的行, 或用 [open](#m-open) 打开后以 [Sheet#eachRow](xlsxSheetType#m-eachrow) 分批读取.

```js
let rows = xlsx.read('./sales.xlsx', { sheet: '一月', header: true, range: 'A1:D200' });
rows.forEach(r => console.log(r['产品'], r['数量']));

let head = xlsx.read('./data.csv', { limit: 10 }); // 前 10 行, 数组的数组.
let text = xlsx.read('./sales.xlsx', { formatted: true, from: 2, to: 5 }); // 显示文本.
```

## [m] readAsync

### xlsx.readAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) & [ReadOptions](#readoptions) } - 打开与读取选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array)&gt; }

## [m] readAll

### xlsx.readAll(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) & [ReadOptions](#readoptions) } - 打开与读取选项, 不接受 `sheet`
- <ins>**returns**</ins> { [object](dataTypes#object) } - 以工作表名称为键, 各工作表的行为值

按工作簿中的顺序读取每个工作表 (包括隐藏的工作表), 读取选项作用于每个工作表.

```js
let all = xlsx.readAll('./sales.xlsx', { header: true });
Object.keys(all).forEach(name => console.log(name, all[name].length));
```

## [m] readAllAsync

### xlsx.readAllAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 表格文件路径
- **[ options ]** { [OpenOptions](#openoptions) & [ReadOptions](#readoptions) } - 打开与读取选项, 不接受 `sheet`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[object](dataTypes#object)&gt; }

## [m] write

### xlsx.write(path, rows, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行, 每行是数组 (从 A 列起) 或对象
- **[ options ]** { [WriteOptions](#writeoptions) } - 写入选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) } - `{ path, format, sheets, sizeBytes, warnings }`

新建一个只含一个工作表的文件, 目标路径上已有的文件被替换. 格式取 `format`, 其次取目标的扩展名. 新文件没有可保留的宏, 目标为 xlsm 时失败于 `UNSUPPORTED`; xlsm 只能由 [open](#m-open) 打开后保存为 xlsm. 单元格对象 (`{ v, f, style }`), 日期与公式的写法见 [行列编号与数据模型](#行列编号与数据模型) 与 [公式](#公式), 样式与版式见 [样式与版式](#样式与版式).

目标为 csv 或 tsv 时只能写入值: 带版式键或 `password` 时失败于 `INVALID_ARGUMENT`, 见 [csv 与编码](#csv-与编码). 行先在脚本中转换再分块发给插件, 生成很大的表时请用 [createWriter](#m-createwriter) 逐行写出.

```js
let rows = [
    { 产品: '苹果', 数量: 12, 单价: 3.5, 日期: new Date(2026, 10, 1) },
    { 产品: '香蕉', 数量: 30, 单价: 2.8, 日期: new Date(2026, 10, 2) },
];
let r = xlsx.write('./fruit.xlsx', rows, {
    sheet: '入库',
    dateFormat: 'yyyy-mm-dd',
    columnWidths: 'auto',
    freeze: { rows: 1 },
    styles: { header: { font: { bold: true }, fill: '#DDEBF7' } },
});
console.log(r.path, r.sheets[0].rows); // ... 3

xlsx.write('./fruit.csv', rows); // csv: 表头取对象的键, UTF-8 带 BOM.
xlsx.write('./plain.xlsx', [['a', 1], ['b', 2]], { header: ['名称', '值'] });
```

## [m] writeAsync

### xlsx.writeAsync(path, rows, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行
- **[ options ]** { [WriteOptions](#writeoptions) } - 写入选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] writeAll

### xlsx.writeAll(path, sheets, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **sheets** { [object](dataTypes#object) } - 以工作表名称为键, 各工作表的行为值, 至少一项
- **[ options ]** { [WriteOptions](#writeoptions) } - 写入选项, 不接受 `sheet`
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

新建一个含多个工作表的文件, 工作表按对象键的顺序排列, 选项作用于每个工作表. csv 与 tsv 只能容纳一个工作表, 给出多个时失败于 `UNSUPPORTED`.

```js
xlsx.writeAll('./summary.xlsx', {
    '一月': [['产品', '数量'], ['苹果', 12]],
    '二月': [['产品', '数量'], ['苹果', 20]],
}, { freeze: { rows: 1 } });
```

## [m] writeAllAsync

### xlsx.writeAllAsync(path, sheets, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **sheets** { [object](dataTypes#object) } - 以工作表名称为键, 各工作表的行为值
- **[ options ]** { [WriteOptions](#writeoptions) } - 写入选项, 不接受 `sheet`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] append

### xlsx.append(path, rows, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 追加的行
- **[ options ]** {{
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - header?: [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array);
    - createIfMissing?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
    - dateFormat?: [string](dataTypes#string);
    - formulas?: [boolean](dataTypes#boolean);
    - encoding?: [string](dataTypes#string);
    - delimiter?: [string](dataTypes#string);
    - styles?, columnWidths?, rowHeights?, merges?, freeze?, autoFilter?: 见 [LayoutOptions](#layoutoptions);
    - onProgress?: [Function](dataTypes#function);
- }} - 追加选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

把行追加到工作表 (默认第一个可见的工作表) 已用范围的末行之后, 保存回原文件.

- 工作表为空时, 与 [write](#m-write) 一样按 `header` 写入表头行. 工作表已有内容时, 对象行按工作表第一行的文字对应各列, 第一行没有的键被忽略, `header` 不再起作用.
- 目标文件以 `full` 模式载入, 超出整载上限时失败于 `LIMIT_EXCEEDED`, 此时请用 [createWriter](#m-createwriter) 重新生成.
- `createIfMissing` 为 `true` 时, 文件不存在则按 [write](#m-write) 新建, `sheet` 为名称且工作表不存在则新建该工作表; 为 `false` (默认) 时这两种情况分别失败于 `FILE_NOT_FOUND` 与 `SHEET_NOT_FOUND`.
- `password` 为加密目标的密码, 保存时沿用. `encoding` 与 `delimiter` 用于读取 csv 目标, 追加的行沿用文件原有的编码与分隔符.
- 版式键只作用于本次追加的行: 列宽, 行高, 合并与筛选按追加区块的位置计算, 工作表原本为空时区块的第一行算作表头行. 目标为 csv 或 tsv 时不接受版式键 (失败于 `INVALID_ARGUMENT`).

```js
xlsx.append('./log.xlsx', [[new Date(), 'start', 1]], { sheet: '日志', createIfMissing: true, dateFormat: 'yyyy-mm-dd hh:mm' });
xlsx.append('./fruit.xlsx', [{ 产品: '橙子', 数量: 8, 单价: 4.2 }], { sheet: '入库' });
```

## [m] appendAsync

### xlsx.appendAsync(path, rows, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 追加的行
- **[ options ]** { [object](dataTypes#object) } - 追加选项, 同 [append](#m-append)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] open

### xlsx.open(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项
- <ins>**returns**</ins> { [Workbook](xlsxWorkbookType) }

打开工作簿, 返回 [Workbook](xlsxWorkbookType) 对象, 用于按工作表读取, 修改单元格, 样式与规则, 管理工作表并保存. 工作簿在插件中保持打开, 直到调用 [Workbook#close](xlsxWorkbookType#m-close) 或脚本结束, 期间占用一个句柄 (每个脚本至多 16 个, 见 [同步, 异步与进度](#同步-异步与进度)).

`mode` 的含义见 [读取模式与大表](#读取模式与大表). csv 与 tsv 整载后同样可以修改并保存.

```js
let wb = xlsx.open('./fruit.xlsx');
try {
    let sheet = wb.sheet('入库');
    sheet.set('E1', '金额');
    for (let r = 2; r <= sheet.rows; r++) {
        sheet.set('E' + r, { f: 'B' + r + '*C' + r });
    }
    wb.save();
} finally {
    wb.close();
}
```

## [m] openAsync

### xlsx.openAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 文件路径
- **[ options ]** { [OpenOptions](#openoptions) } - 打开选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Workbook](xlsxWorkbookType)&gt; }

## [m] create

### xlsx.create(options?)

**`6.8.1`**

- **[ options ]** {{
    - format?: `'xlsx'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - sheet?: [string](dataTypes#string);
- }} - `format` 为新工作簿的格式, 默认 `'xlsx'` (`'ods'` 需要插件 1.1.0 及以上版本); `sheet` 为第一个工作表的名称, 默认 `'Sheet1'`
- <ins>**returns**</ins> { [Workbook](xlsxWorkbookType) }

在内存中新建一个只含一个工作表的工作簿 (`mode` 为 `'full'`), 占用一个句柄. 新工作簿没有路径, 调用 [Workbook#save](xlsxWorkbookType#m-save) 时必须给出输出路径. 新文件没有可保留的宏, `format: 'xlsm'` 失败于 `UNSUPPORTED`. csv 与 tsv 文件只容纳一个工作表, 以它们保存多工作表的工作簿时只写出一个工作表并给出警告.

```js
let wb = xlsx.create({ sheet: '成绩' });
let sheet = wb.sheet(1);
sheet.setRows(1, [['姓名', '分数'], ['甲', 92], ['乙', 78]]);
sheet.setStyle('A1:B1', { font: { bold: true }, fill: '#FFF2CC' });
sheet.addConditionalFormat('B2:B3', { type: 'cellIs', operator: 'lt', value: 80, style: { font: { color: '#C00000' } } });
wb.save('./score.xlsx');
wb.close();
```

## [m] createAsync

### xlsx.createAsync(options?)

**`6.8.1`** **`Async`**

- **[ options ]** { [object](dataTypes#object) } - 同 [create](#m-create)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Workbook](xlsxWorkbookType)&gt; }

## [m] createWriter

### xlsx.createWriter(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **[ options ]** {{
    - sheet?: [string](dataTypes#string);
    - header?: [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array);
    - format?: `'xlsx'` | `'csv'` | `'tsv'`;
    - encoding?: [string](dataTypes#string);
    - delimiter?: [string](dataTypes#string);
    - bom?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
    - columnWidths?, freeze?, autoFilter?: 见 [LayoutOptions](#layoutoptions);
- }} - 写出选项
- <ins>**returns**</ins> { [Writer](xlsxWriterType) }

创建逐行写出的写出器 [Writer](xlsxWriterType), 用于生成很大的表. 插件只在内存中保留最近写出的 100 行, 内存占用与行数无关. 写出器占用一个句柄; 调用 [Writer#close](xlsxWriterType#m-close) 后文件才出现在目标路径, 调用 [Writer#abort](xlsxWriterType#m-abort) 或脚本结束时丢弃已写的内容.

- `sheet` 为第一个工作表的名称, 默认 `'Sheet1'`. 之后可用 [Writer#addSheet](xlsxWriterType#m-addsheet) 开始新的工作表 (只限 xlsx).
- `header`, `encoding`, `delimiter` 与 `bom` 的含义同 [WriteOptions](#writeoptions). `header` 为 `false` 时不写表头行, 对象行仍按第一个对象行的键的顺序取值.
- `password` 加密输出, 只用于 xlsx.
- `columnWidths`, `freeze` 与 `autoFilter` 的写法同 [LayoutOptions](#layoutoptions), 作用于第一个工作表. `columnWidths: 'auto'` 按写出的前 100,000 行的内容调整列宽, 需要 `header` 为字符串数组以确定列数, 否则失败于 `INVALID_ARGUMENT`.
- 写出器只写 xlsx, csv 与 tsv: xls 失败于 `UNSUPPORTED_FORMAT` (请用 [create](#m-create) 新建后保存为 xls), xlsm 失败于 `UNSUPPORTED`.
- 写出的公式不计算, 文件被设置为打开时重算.

```js
let w = xlsx.createWriter('./big.xlsx', { header: ['序号', '值'], freeze: { rows: 1 }, columnWidths: 'auto' });
try {
    for (let i = 1; i <= 200000; i++) {
        w.addRow([i, Math.random()]);
    }
    let r = w.close();
    console.log(r.path, r.sheets[0].rows); // ... 200001
} catch (e) {
    w.abort();
    throw e;
}
```

## [m] createWriterAsync

### xlsx.createWriterAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 目标文件路径
- **[ options ]** { [object](dataTypes#object) } - 同 [createWriter](#m-createwriter)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Writer](xlsxWriterType)&gt; }

## [m] convert

### xlsx.convert(input, output?, options?)

**`6.8.1`**

- **input** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出, 见 [路径与输出](#路径与输出)
- **[ options ]** {{
    - format?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - sourceFormat?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - password?: [string](dataTypes#string);
    - encoding?: [string](dataTypes#string);
    - sourceEncoding?: [string](dataTypes#string);
    - delimiter?: [string](dataTypes#string);
    - bom?: [boolean](dataTypes#boolean);
    - parseNumbers?: [boolean](dataTypes#boolean);
    - formatted?: [boolean](dataTypes#boolean);
    - onProgress?: [Function](dataTypes#function);
- }} - 转换选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

在 xlsx, xlsm, xls, ods, csv 与 tsv 之间转换 (ods 见 [ods](#ods)). 输出格式取 `format`, 其次取输出路径的扩展名, 都没有时失败于 `UNSUPPORTED_FORMAT` (省略输出时必须给出 `format`). `sourceFormat` 用于源文件扩展名无法判断格式的情形.

- 工作簿之间: 能整载的工作簿连同样式, 合并, 公式与工作表设置一起转换; 超出整载上限时只复制值, 并给出警告. 只有 xlsm 能转为 xlsm (否则失败于 `UNSUPPORTED`), xlsm 转为其他格式时去掉宏.
- 工作簿转 csv 或 tsv: 只写出 `sheet` 指定的工作表 (默认第一个可见的), 还有其他工作表时给出警告 (每个工作表一个文件请用 [split](#m-split)). 输出默认为带 BOM 的 UTF-8, `encoding`, `delimiter` 与 `bom` 可改变它; `formatted: true` 时写入显示文本而不是原始值.
- csv 或 tsv 转工作簿: 源文件的编码取 `sourceEncoding`, 其次取 `encoding`, `delimiter` 描述源文件的分隔符, 省略时自动探测 (见 [csv 与编码](#csv-与编码)); `parseNumbers` (默认 `true`) 把形如数字的字段写为数字; 列宽按内容自动设置.
- csv 与 tsv 之间 (包括源与输出格式相同的转码, 例如 csv 转 csv): `encoding`, `delimiter` 与 `bom` 描述输出; `sourceEncoding` 指定源文件的编码, 省略时自动探测; 源文件的分隔符自动探测.
- 加密的源文件需要 `password`. 输出为工作簿时沿用该密码, 为 csv 或 tsv 时输出明文并给出警告.

```js
xlsx.convert('./report.xls', './report.xlsx');
xlsx.convert('./report.xlsx', './report.csv', { sheet: '汇总', formatted: true });
xlsx.convert('./gbk.csv', './utf8.csv', { sourceEncoding: 'GBK', encoding: 'UTF-8' });
let r = xlsx.convert('./data.tsv', { format: 'xlsx' }); // 默认输出
console.log(r.path);
```

## [m] convertAsync

### xlsx.convertAsync(input, output?, options?)

**`6.8.1`** **`Async`**

- **input** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [convert](#m-convert)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] toCsv

### xlsx.toCsv(input, output?, options?)

**`6.8.1`**

- **input** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出
- **[ options ]** {{
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - password?: [string](dataTypes#string);
    - encoding?: [string](dataTypes#string);
    - sourceEncoding?: [string](dataTypes#string);
    - delimiter?: [string](dataTypes#string);
    - bom?: [boolean](dataTypes#boolean);
    - formatted?: [boolean](dataTypes#boolean);
    - onProgress?: [Function](dataTypes#function);
- }} - 选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

转换为 csv, 相当于输出格式固定为 csv 的 [convert](#m-convert), 不看输出路径的扩展名. 选项的含义同 [convert](#m-convert); 源文件是 csv 或 tsv 时, `sourceEncoding` 指定源文件的编码, 省略时自动探测.

```js
xlsx.toCsv('./report.xlsx', './report-gbk.csv', { encoding: 'GBK', bom: false });
```

## [m] toCsvAsync

### xlsx.toCsvAsync(input, output?, options?)

**`6.8.1`** **`Async`**

- **input** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [toCsv](#m-tocsv)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] merge

### xlsx.merge(inputs, output?, options?)

**`6.8.1`**

- **inputs** { [string](dataTypes#string)[[]](dataTypes#array) } - 2 至 64 个源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出
- **[ options ]** {{
    - mode?: `'sheets'` | `'rows'`;
    - header?: [boolean](dataTypes#boolean);
    - sheetNames?: [string](dataTypes#string)[[]](dataTypes#array);
    - passwords?: ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array);
    - outputPassword?: [string](dataTypes#string) | [null](dataTypes#null);
    - format?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - onProgress?: [Function](dataTypes#function);
- }} - 合并选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

把多个文件合并为一个. 输入少于 2 个时失败于 `INVALID_ARGUMENT`, 多于 64 个时失败于 `LIMIT_EXCEEDED`. 插件先校验全部输入与密码, 然后才开始写出. 输出格式取 `format`, 其次取输出路径的扩展名, 再次取第一个输入的格式.

`mode: 'sheets'` (默认) 按工作表合并:

- 各输入的每个工作表按输入顺序复制到输出, 连同样式, 合并, 公式与工作表设置; csv 与 tsv 输入成为一个工作表.
- 工作表名称重复时, 后来的工作表改名 (追加 ` (2)`, ` (3)` 等), 同一输入中引用它的公式随之改写, 并给出警告.
- `sheetNames` 为每个输入的工作表命名, 项数必须等于输入个数; 含多个工作表的输入依次使用该名称, 该名称加 ` (2)` 等.
- 单元格合计超过整载上限时只复制值, 并给出警告.
- 输出为 xlsm 时保留第一个 xlsm 输入的宏, 没有 xlsm 输入时失败于 `UNSUPPORTED`. 输出为 csv 或 tsv 时失败于 `UNSUPPORTED` (请改用 `mode: 'rows'`).

`mode: 'rows'` 按行合并:

- 各输入第一个可见的工作表按值依次追加: 值保留类型, 公式只保留缓存的结果, 不带样式. 输入内部的空行保留.
- `header` (默认 `true`): 各输入的第 1 行是表头, 输出只保留一行表头, 列按表头文字 (去掉首尾空白) 对应; 之前没有的表头文字在末尾新增一列, 并给出警告; 没有表头文字的列保持原位置. `header: false` 时每一行都追加, 列保持原位置.
- 输出为 csv 或 tsv 时为带 BOM 的 UTF-8. 输出为 xlsm 时失败于 `UNSUPPORTED` (值中没有宏).

密码:

- `passwords` 按输入顺序给出各输入的密码, 项数必须等于输入个数, `''` 或 `null` 表示该输入没有密码.
- `outputPassword` 为非空字符串时以它加密工作簿输出 (输出为 csv 或 tsv 时失败于 `INVALID_ARGUMENT`); 为 `null` 或 `''` 时输出不加密. 省略时, 工作簿输出以第一个带密码打开的输入的密码加密, csv 与 tsv 输出为明文, 两种情况都给出警告.

```js
xlsx.merge(['./1月.xlsx', './2月.xlsx', './3月.xlsx'], './一季度.xlsx', { sheetNames: ['1月', '2月', '3月'] });
xlsx.merge(['./a.csv', './b.csv'], './ab.xlsx', { mode: 'rows' });
xlsx.merge(['./secret.xlsx', './plain.xlsx'], './all.xlsx', { passwords: ['p@ss', null], outputPassword: null });
```

## [m] mergeAsync

### xlsx.mergeAsync(inputs, output?, options?)

**`6.8.1`** **`Async`**

- **inputs** { [string](dataTypes#string)[[]](dataTypes#array) } - 2 至 64 个源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [merge](#m-merge)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] split

### xlsx.split(path, outputDir?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ outputDir ]** { [string](dataTypes#string) } - 输出目录, 省略时使用默认输出目录, 见 [路径与输出](#路径与输出)
- **[ options ]** {{
    - by?: `'sheet'` | { rows: [number](dataTypes#number) } | { column: [string](dataTypes#string) | [number](dataTypes#number) };
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - header?: [boolean](dataTypes#boolean);
    - namePattern?: [string](dataTypes#string);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 拆分选项
- <ins>**returns**</ins> { [SplitResult](#splitresult) }

把一个文件拆分为多个文件, 写入输出目录.

- `by: 'sheet'` (默认): 每个工作表一个文件, 隐藏的工作表在输出中设为可见.
- `by: { rows: n }`: `sheet` 指定的工作表 (默认第一个可见的) 每 n 个数据行一个文件.
- `by: { column: 'C' }`: 按该列的值分组, 每个不同的值一个文件, 按值首次出现的顺序; 空单元格归入 `(blank)`.
- `header` (默认 `true`): 按行或按列拆分时, 第 1 行是表头, 在每个文件顶部重复. `header: false` 时第 1 行按普通数据行处理. 按工作表拆分时不使用该选项.
- 能整载的工作簿连同样式, 合并, 规则与工作表设置复制; 公式所读的行或工作表不全在同一输出中时只保留缓存值, 并给出警告. 流式打开的工作簿与 csv, tsv 按值复制.
- 加密的源文件需要 `password`, 工作簿输出沿用该密码.
- 至多 256 个输出, 超出时失败于 `LIMIT_EXCEEDED`.

文件名由 `namePattern` 生成, 可用的占位符:

- `{name}`: 源文件名去掉扩展名.
- `{index}`: 输出的序号, 从 1 计.
- `{value}`: 工作表名称, 行范围 (如 `2-101`) 或列值; 去掉首尾空白后至多 100 个字符, 为空时为 `(blank)`.

默认为 `{name}-{value}` (按工作表或按列) 与 `{name}-{index}` (按行). 其他 `{单词}` 失败于 `INVALID_ARGUMENT`. 模式带扩展名时由它决定输出格式, 否则沿用源文件的格式 (不含宏的 xlsm 改为 xlsx, 并给出警告). 文件名中不允许的字符替换为 `_`, 名称连同扩展名至多 255 字节, 重名的文件依次追加 `-2`, `-3` 等.

```js
let r = xlsx.split('./sales.xlsx', './by-region', { by: { column: 'B' }, namePattern: '{value}.xlsx' });
r.outputs.forEach(o => console.log(o.name, o.sheets[0].rows));

xlsx.split('./huge.csv', './parts', { by: { rows: 50000 } }); // huge-1.csv, huge-2.csv ...
```

## [m] splitAsync

### xlsx.splitAsync(path, outputDir?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ outputDir ]** { [string](dataTypes#string) } - 输出目录
- **[ options ]** { [object](dataTypes#object) } - 同 [split](#m-split)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SplitResult](#splitresult)&gt; }

## [m] dedupe

### xlsx.dedupe(path, output?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出 (与源文件同格式)
- **[ options ]** {{
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - columns?: [string](dataTypes#string) | [number](dataTypes#number) | ([string](dataTypes#string) | [number](dataTypes#number))[[]](dataTypes#array);
    - keep?: `'first'` | `'last'`;
    - header?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 去重选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) } - 另带 `removed`, 即删除的行数

删除一个工作表 (`sheet`, 默认第一个可见的) 中的重复行, 以源文件的格式写出.

- 键为 `columns` 所列各列的值, 省略时为全部列. 值按类型比较: 数字与写成该数字的文本不同, `1.0` 与 `1` 不同; csv 字段按原文比较.
- `keep: 'first'` (默认) 保留第一次出现的行, `'last'` 保留最后一次出现的行.
- `header` (默认 `true`) 时第 1 行总是保留. 键单元格全为空的行总是保留.
- 其余行保持顺序向上合拢, 其他工作表原样复制. 能整载的工作簿保留样式, 合并, 规则与工作表设置 (跨越被删行的合并区域随之收缩); 去重工作表上的公式, 以及读取它的公式, 保留缓存值并给出警告, 因为它们的引用会指向别的行. 超出整载上限时按值复制, 并给出警告.
- csv 与 tsv 保留原有的编码, 分隔符, BOM 与换行符.

```js
let r = xlsx.dedupe('./contacts.xlsx', './contacts-unique.xlsx', { columns: ['B', 'C'] });
console.log('删除了 ' + r.removed + ' 行');
```

## [m] dedupeAsync

### xlsx.dedupeAsync(path, output?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [dedupe](#m-dedupe)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] recalc

### xlsx.recalc(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ options ]** {{
    - output?: [string](dataTypes#string);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - `output` 为输出路径, 省略时使用默认输出 (与源文件同格式); 写回源文件时给出源文件路径
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

重新计算工作簿中的全部公式, 把结果写入缓存值后保存. 工作簿以整载方式打开, 超出整载上限时失败于 `LIMIT_EXCEEDED`. 无法计算的公式的处理与警告见 [公式](#公式).

```js
let r = xlsx.recalc('./budget.xlsx', { output: './budget.xlsx' });
r.warnings.forEach(w => console.warn(w));
```

## [m] recalcAsync

### xlsx.recalcAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ options ]** { [object](dataTypes#object) } - 同 [recalc](#m-recalc)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] encrypt

### xlsx.encrypt(path, output?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出 (与源文件同格式)
- **options** {{
    - password: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - `password` 为新密码, 必须给出
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

为 xlsx, xlsm, xls 或 ods 文件加上密码: xlsx 与 xlsm 使用 Agile 加密 (AES-256, SHA-512), xls 使用 RC4 CryptoAPI, ods 使用 AES-256-CBC (见 [ods](#ods)). 未给出 `password` 时失败于 `INVALID_ARGUMENT`; 文件已加密时失败于 `INVALID_ARGUMENT` (请先 [decrypt](#m-decrypt)); csv 与 tsv 失败于 `UNSUPPORTED`. xls 加密需要整载工作簿, 超出整载上限时失败于 `LIMIT_EXCEEDED`.

## [m] encryptAsync

### xlsx.encryptAsync(path, output?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **options** { [object](dataTypes#object) } - 同 [encrypt](#m-encrypt)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] decrypt

### xlsx.decrypt(path, output?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时使用默认输出 (与源文件同格式)
- **options** {{
    - password: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - `password` 为当前密码, 必须给出
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

去掉 xlsx, xlsm, xls 或 ods 文件的密码, 写出明文副本. 未给出 `password` 时失败于 `INVALID_ARGUMENT`, 密码错误时失败于 `WRONG_PASSWORD`. 文件本来没有加密时原样复制, 并给出警告. csv 与 tsv 失败于 `UNSUPPORTED`.

```js
xlsx.encrypt('./salary.xlsx', './salary-locked.xlsx', { password: 'p@ss' });
let rows = xlsx.read('./salary-locked.xlsx', { password: 'p@ss' });
xlsx.decrypt('./salary-locked.xlsx', './salary-plain.xlsx', { password: 'p@ss' });
```

## [m] decryptAsync

### xlsx.decryptAsync(path, output?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出路径
- **options** { [object](dataTypes#object) } - 同 [decrypt](#m-decrypt)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

## [m] sniff

### xlsx.sniff(path)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 文件路径
- <ins>**returns**</ins> { [SniffResult](#sniffresult) }

探测文件的格式, 以及 csv 与 tsv 的编码与分隔符, 不读取整个文件. 规则见 [csv 与编码](#csv-与编码). 工作簿文件的 `encoding` 与 `delimiter` 为 `null`, `confidence` 为 `1`. 以制表符分隔的 csv 文件报告为 `'tsv'`.

```js
let s = xlsx.sniff('./unknown.csv');
console.log(s.format, s.encoding, s.delimiter, s.confidence);
let rows = xlsx.read('./unknown.csv', { encoding: s.encoding, delimiter: s.delimiter });
```

## [m] sniffAsync

### xlsx.sniffAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 文件路径
- **[ options ]** {{
    - onProgress?: [Function](dataTypes#function);
- }} - 只接受 `onProgress`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SniffResult](#sniffresult)&gt; }

## [m] view

### xlsx.view(pathOrRows, options?)

**`6.8.1`**

- **pathOrRows** { [string](dataTypes#string) | [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 文件路径, 或要显示的行
- **[ options ]** {{
    - title?: [string](dataTypes#string);
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - header?: [boolean](dataTypes#boolean);
    - columns?: ([string](dataTypes#string) | [number](dataTypes#number))[[]](dataTypes#array) | ColumnSpec[[]](dataTypes#array);
    - selectable?: [boolean](dataTypes#boolean) | `'row'` | `'cell'` | `'none'`;
    - password?: [string](dataTypes#string);
    - format?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - encoding?: [string](dataTypes#string);
    - delimiter?: [string](dataTypes#string);
- }} - 查看器选项
- <ins>**returns**</ins> { [SheetViewSession](xlsxViewSessionType) }

在 3-Tally Sheet 的表格查看器中显示文件或脚本给出的行, 返回查看器会话 [SheetViewSession](xlsxViewSessionType), 通过它接收用户的选择, 更新显示的内容或关闭查看器.

- `title` 为查看器标题, 默认为文件名.
- `sheet` 为初始显示的工作表, 只用于文件.
- `header: true` 时, 行数据的第一个数组行作为列标题显示, 不占数据行. 对象行总以属性名为列标题.
- `columns` 为要显示的列及其顺序: 列字母或列号组成的数组; 或者 `{ key, title, width, align }` 对象组成的数组, 其中 `key` 为列字母, 列号或对象行的属性名 (显示文件时只能是列字母或列号), `title` 为列标题, `width` 为列宽 (dp, 0 隐藏该列), `align` 为 `'left'`, `'center'` 或 `'right'`.
- `selectable` 为用户可选中的对象: `true` 或 `'row'` 选行, `'cell'` 选单元格, `false` 或 `'none'` (默认) 不可选. 用户的选择以会话的 `select` 事件送达.
- `password`, `format`, `encoding` 与 `delimiter` 用于打开文件, 含义同 [OpenOptions](#openoptions).

查看器在插件中运行, 打开时 AutoJs6 需要在前台, 否则失败于 `UI_REQUIRES_FOREGROUND`; 查看器 60 秒内未能显示时, 会话以 `timeout` 结束. 本脚本上一个查看器会话仍在显示时再次调用 `view`, 新会话直接接手已显示的查看器, AutoJs6 在后台也可以; 旧会话以原因 `replaced` 结束. 详见 [SheetViewSession](xlsxViewSessionType).

```js
let session = xlsx.view([['姓名', '分数'], ['甲', 92], ['乙', 78]], { title: '成绩', header: true, selectable: true });
session.on('select', e => {
    toastLog(e.values.join(', '));
    session.close({ finish: true });
});
```

## [m] viewAsync

### xlsx.viewAsync(pathOrRows, options?)

**`6.8.1`** **`Async`**

- **pathOrRows** { [string](dataTypes#string) | [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 文件路径, 或要显示的行
- **[ options ]** { [object](dataTypes#object) } - 同 [view](#m-view)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetViewSession](xlsxViewSessionType)&gt; }

## [m] fill

### xlsx.fill(template, output, data, options?)

**`6.8.1`**

- **template** { [string](dataTypes#string) } - 模板文件路径 (xlsx, xlsm, xls 或 ods)
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, `null` 或 `undefined` 时使用默认输出; 格式见下文
- **data** { [object](dataTypes#object) } - 填入的数据
- **[ options ]** {{
    - password?: [string](dataTypes#string);
    - outputPassword?: [string](dataTypes#string) | [null](dataTypes#null);
    - missing?: `'blank'` | `'keep'` | `'error'`;
    - evaluate?: [boolean](dataTypes#boolean);
    - dateFormat?: [string](dataTypes#string);
    - format?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'`;
    - onProgress?: [Function](dataTypes#function);
- }} - 填充选项
- <ins>**returns**</ins> { [SheetResult](#sheetresult) }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](#插件版本).

把 `data` 填入模板的占位符, 写出到 `output`, 模板文件本身不变. 占位符的语法与规则见 [模板填充](#模板填充).

- 输出格式取 `format` (`'xlsx'`, `'xlsm'`, `'xls'` 或 `'ods'`, 不区分大小写; `'csv'`, `'tsv'` 与其他值失败于 `UNSUPPORTED_FORMAT`). `format` 优先于扩展名, 输出路径可以带其他扩展名或不带扩展名, 文件按 `format` 写出. 没有 `format` 时取 `output` 的扩展名, 必须是 xlsx, xlsm, xls 或 ods, 否则失败于 `UNSUPPORTED_FORMAT` (消息形如 "'fill output' must be an xlsx, xlsm, xls or ods file, got 'csv'"); 模板的格式同样取其扩展名, 不受 `format` 影响. 输出为 `null` 时写到默认输出 (见 [路径与输出](#路径与输出)), 文件名形如 `<模板名>-fill-<yyyyMMdd-HHmmss>.<扩展名>`, 扩展名为 `format`, 没有时为模板的扩展名.
- `data` 必须是对象, 序列化为 JSON 后至多 64 MiB. 其中能作为图片的字符串 (见 [模板填充](#模板填充) 的图片一节) 至多 64 个.
- `password` 打开加密的模板; `outputPassword` 省略时沿用模板的加密, 为 `null` 或 `''` 时输出明文.
- `missing` 决定缺失值的处理, 默认 `'blank'`. `evaluate` 默认 `true`. `dateFormat` 为日期单元格没有日期格式时使用的数字格式, 也是混排文本中日期的格式.
- 结果的 `warnings` 含 `TEMPLATE_MISSING_VALUE`, `TEMPLATE_IMAGE_FAILED`, 公式计算与 ods 的警告.

```js
let r = xlsx.fill('./invoice-template.xlsx', null, {
    no: 'A-1024',
    date: new Date(),
    items: [
        { name: '键盘', qty: 2, price: 199 },
        { name: '鼠标', qty: 1, price: 89 },
    ],
});
console.log(r.path);
r.warnings.forEach(w => console.warn(w));
```

## [m] fillAsync

### xlsx.fillAsync(template, output, data, options?)

**`6.8.1`** **`Async`**

- **template** { [string](dataTypes#string) } - 模板文件路径
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **data** { [object](dataTypes#object) } - 填入的数据
- **[ options ]** { [object](dataTypes#object) } - 同 [fill](#m-fill), 进度按工作表报告
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](#sheetresult)&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](#插件版本).

## [m] renderImage

### xlsx.renderImage(pathOrRows, output?, options?)

**`6.8.1`**

- **pathOrRows** { [string](dataTypes#string) | [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 文件路径, 或要画出的行
- **[ output ]** { [string](dataTypes#string) } - 图片的输出路径, 省略时返回图像对象
- **[ options ]** {{
    - range?: [string](dataTypes#string);
    - scale?: [number](dataTypes#number);
    - headers?: [boolean](dataTypes#boolean);
    - gridLines?: [boolean](dataTypes#boolean);
    - background?: [string](dataTypes#string);
    - format?: `'png'` | `'jpg'` | `'jpeg'` | `'webp'`;
    - quality?: [number](dataTypes#number);
    - pages?: [boolean](dataTypes#boolean) | {{ maxRows?: [number](dataTypes#number); maxHeight?: [number](dataTypes#number); repeatRows?: [number](dataTypes#number) }};
    - sheet?: [string](dataTypes#string) | [number](dataTypes#number);
    - password?: [string](dataTypes#string);
    - title?: [string](dataTypes#string);
    - columns?: ([string](dataTypes#string) | [number](dataTypes#number))[[]](dataTypes#array) | ColumnSpec[[]](dataTypes#array);
    - header?: [boolean](dataTypes#boolean);
    - onProgress?: [Function](dataTypes#function);
- }} - 绘制选项
- <ins>**returns**</ins> { [RenderResult](#renderresult) | [PagedRenderResult](#pagedrenderresult) | [ImageWrapper](imageWrapperType) }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](#插件版本).

把文件的一个工作表范围, 或脚本给出的行, 画成图片. 默认值, 尺寸上限, 分页与格式见 [表格转图片](#表格转图片).

- `output` 与 `options` 的省略规则同 [convert](#m-convert): 第二个参数是对象且没有第三个参数时, 它是选项.
- `range` 为要画出的 A1 范围, 默认从 A1 到最后一个有内容的单元格. `scale` 为缩放倍数 (0.25 至 4, 默认 `1`). `headers` 画出行号与列标, `gridLines` 画出网格线 (默认 `true`), `background` 为背景色 (默认白色).
- `format` 与 `quality` 决定图片格式与质量; `pages` 按行分页.
- `sheet` 与 `password` 只用于文件; `title`, `columns` 与 `header` 只用于行.
- 给出 `output` 时返回 [RenderResult](#renderresult) (分页时为 [PagedRenderResult](#pagedrenderresult)); 省略时返回一页 PNG 的 [ImageWrapper](imageWrapperType), 用完后调用 `recycle()`.

```js
let r = xlsx.renderImage([['城市', '销量'], ['杭州', 120], ['苏州', 95]], './sales.png', {
    title: '十一月销量', header: true, scale: 2,
});
console.log(r.path, r.width + ' x ' + r.height);
```

## [m] renderImageAsync

### xlsx.renderImageAsync(pathOrRows, output?, options?)

**`6.8.1`** **`Async`**

- **pathOrRows** { [string](dataTypes#string) | [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 文件路径, 或要画出的行
- **[ output ]** { [string](dataTypes#string) } - 图片的输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [renderImage](#m-renderimage), 进度按页报告
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[RenderResult](#renderresult) | [PagedRenderResult](#pagedrenderresult) | [ImageWrapper](imageWrapperType)&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](#插件版本).

## [m] isAvailable

### xlsx.isAvailable()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

插件已安装, 已启用且版本满足要求时返回 `true`, 否则返回 `false`. 不抛出异常, 没有 `Async` 形态. 见 [准备工作](#准备工作).

```js
if (!xlsx.isAvailable()) {
    toastLog('请先安装并启用 3-Tally Sheet 插件');
    exit();
}
```

## [C] XlsxError

### new xlsx.XlsxError(message?, code?)

**`6.8.1`**

- **[ message = `''` ]** { [string](dataTypes#string) } - 错误消息
- **[ code = `'INTERNAL'` ]** { [string](dataTypes#string) } - 错误码, 见 [code](#p-code)
- <ins>**returns**</ins> { [XlsxError](#c-xlsxerror) }

表格模块的错误类型. 同步形态的失败以 `XlsxError` 抛出, `Async` 形态的失败以 `XlsxError` 拒绝 Promise. 宿主对参数的检查失败同样转为 `INVALID_ARGUMENT` 的 `XlsxError`; 只有脚本自己的回调 (例如 `onProgress` 与查看器会话的事件监听器) 抛出的值原样传出.

`XlsxError` 不带 `new` 调用也会创建实例, 脚本可以用它抛出与模块一致的错误. 错误消息为英文.

```js
try {
    xlsx.read('./secret.xlsx');
} catch (e) {
    if (e instanceof xlsx.XlsxError && e.code === 'PASSWORD_REQUIRED') {
        let rows = xlsx.read('./secret.xlsx', { password: '1234' });
        console.log(rows.length);
    } else {
        throw e;
    }
}
```

## [p#] name

- { [string](dataTypes#string) }

固定为 `'XlsxError'`, 定义在原型上.

## [p#] message

- { [string](dataTypes#string) }

错误消息, 不可枚举. 至多 4 KiB, 超出部分被截断.

## [p#] code

- { [string](dataTypes#string) }

错误码:

| code | 含义 |
|------|------|
| `PLUGIN_UNAVAILABLE` | 没有安装 3-Tally Sheet, 无法连接插件, 或插件进程在调用期间退出 |
| `PLUGIN_DISABLED` | 插件在插件中心被关闭 |
| `PLUGIN_INCOMPATIBLE` | 插件版本, 契约版本或插件要求的 AutoJs6 版本不匹配 |
| `INVALID_ARGUMENT` | 参数的类型, 个数或取值不合法, 未知的选项键, 输出路径是目录, 加密已加密的文件等 |
| `FILE_NOT_FOUND` | 输入文件不存在, 或 [append](#m-append) 的目标不存在且没有 `createIfMissing` |
| `INVALID_FILE` | 文件损坏, 不是表格文件, 或内容与扩展名不符 |
| `UNSUPPORTED_FORMAT` | 无法确定格式, 或该操作不支持此格式 (例如写出器写 xls) |
| `PASSWORD_REQUIRED` | 文件已加密而没有给出密码 |
| `WRONG_PASSWORD` | 密码错误 |
| `SHEET_NOT_FOUND` | 工作表不存在 |
| `RANGE_INVALID` | 单元格引用或范围的写法不对, 或超出格式的行列上限 |
| `LIMIT_EXCEEDED` | 超出整载上限, 剩余内存, 拆分输出数, 合并输入数, 单行大小, 图片的像素与页数, 填充的图片数等限制, 见 [限制](#限制) |
| `TOO_MANY_HANDLES` | 当前脚本已持有 16 个打开的工作簿与写出器 |
| `READ_ONLY` | 修改或保存以流式方式打开的工作簿 (包括添加, 修改与删除图表) |
| `FORMULA_ERROR` | 公式语法错误, 或计算时引用链过深 |
| `SESSION_CLOSED` | 工作簿, 写出器或查看器会话已经关闭 (包括空闲 30 分钟后被插件关闭) |
| `UI_REQUIRES_FOREGROUND` | 调用 [view](#m-view) 时 AutoJs6 不在前台 |
| `STORAGE_PERMISSION_DENIED` | AutoJs6 没有读写该文件的权限 |
| `CANCELLED` | 被 `cancel()` 取消, 或脚本停止 |
| `TIMEOUT` | 契约保留, 脚本的调用没有超时, 不会遇到 |
| `UNSUPPORTED` | 操作不适用于这类文件, 例如新建 xlsm, 加密 csv, 以 csv 输出合并的多个工作表, 写出器写 ods, 在 xls 上使用图表; 或者已安装的插件为 1.0.x 而调用了需要 1.1.0 的功能, 见 [插件版本](#插件版本) |
| `IO_ERROR` | 读写文件失败, 或无法创建输出目录 |
| `INTERNAL` | 其他未归类的错误 |

## [p#] cause

- { [string](dataTypes#string) }

底层原因的说明, 已知时才有.

## [p#] sheet

- { [string](dataTypes#string) }

出错的工作表名称, 已知时才有.

## [p#] ref

- { [string](dataTypes#string) }

出错的单元格或范围 (A1 写法), 已知时才有.

## [p#] maxScale

- { [number](dataTypes#number) }

[renderImage](#m-renderimage), [renderImageAsync](#m-renderimageasync) 与 [Sheet#renderImage](xlsxSheetType#m-renderimage) 没有给出 `pages`, 图片超出单张的上限 (见 [表格转图片](#表格转图片)) 而失败于 `LIMIT_EXCEEDED` 时, 能放下的最大 `scale` (0.25 至 4, 精确到 0.01). 缩到 0.25 仍放不下, 或者是其他失败时, 没有该属性.

```js
try {
    xlsx.renderImage('./ledger.xlsx', './ledger.png', { scale: 2 });
} catch (e) {
    if (e instanceof xlsx.XlsxError && e.maxScale !== undefined) {
        xlsx.renderImage('./ledger.xlsx', './ledger.png', { scale: e.maxScale });
    } else {
        throw e;
    }
}
```

## [m#] toString

### toString()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string) }

返回 `'XlsxError [' + code + ']: ' + message`, 例如以 `XlsxError [WRONG_PASSWORD]: ` 开头的字符串.

## 返回对象

### SheetFileInfo

[info](#m-info) 与 [Workbook#info](xlsxWorkbookType#m-info) 的结果.

- **format** { `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'` } - 文件格式
- **mode** { `'full'` | `'stream'` } - 载入方式. [info](#m-info) 按 `'auto'` 的规则判断, [Workbook#info](xlsxWorkbookType#m-info) 为打开时实际采用的方式
- **sheets** { [object](dataTypes#object)[[]](dataTypes#array) } - 工作表清单, 每项含:
    - **name** { [string](dataTypes#string) } - 名称
    - **index** { [number](dataTypes#number) } - 从 1 计的序号
    - **rows** { [number](dataTypes#number) } - 最后一个有内容的行号, 空表为 `0`
    - **cols** { [number](dataTypes#number) } - 最后一个有内容的列号, 空表为 `0`
    - **dimension** { [string](dataTypes#string) } - 已用范围, 例如 `'A1:F120'`, 空表没有此键
    - **hidden** { [boolean](dataTypes#boolean) } - 是否隐藏
- **sizeBytes** { [number](dataTypes#number) } - 文件大小 (字节)
- **encrypted** { [boolean](dataTypes#boolean) } - 是否加密
- **dateSystem** { `1900` | `1904` } - 日期系统, 见 [行列编号与数据模型](#行列编号与数据模型)
- **encoding** { [string](dataTypes#string) } - 只用于 csv 与 tsv: 编码
- **delimiter** { [string](dataTypes#string) } - 只用于 csv 与 tsv: 分隔符
- **hasBom** { [boolean](dataTypes#boolean) } - 只用于 csv 与 tsv: 是否带 BOM
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 载入时的警告, 例如读入 ods 时的 `ODS_LOSSY` (见 [ods](#ods)). 没有警告时没有此键

### SheetResult

写入与文件工具 ([write](#m-write), [convert](#m-convert), [merge](#m-merge), [fill](#m-fill), [Workbook#save](xlsxWorkbookType#m-save), [Writer#close](xlsxWriterType#m-close) 等) 的结果.

- **path** { [string](dataTypes#string) } - 输出文件的绝对路径
- **format** { [string](dataTypes#string) } - 输出格式
- **sheets** { [object](dataTypes#object)[[]](dataTypes#array) } - 输出的工作表, 每项含 `name`, `rows` 与 `cols`
- **sizeBytes** { [number](dataTypes#number) } - 输出文件的大小 (字节)
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 警告 (英文), 例如只写了一个工作表, 丢弃了不能保留的内容. 插件 1.1.0 起新增的警告以代码开头, 形如 `ODS_LOSSY: charts 1`, 代码有 `ODS_LOSSY`, `ODS_FORMULA_KEPT_VALUE`, `CHART_UNSUPPORTED_TYPE`, `TEMPLATE_MISSING_VALUE`, `TEMPLATE_IMAGE_FAILED` 与 `RENDER_PLACEHOLDER`
- **removed** { [number](dataTypes#number) } - 只用于 [dedupe](#m-dedupe): 删除的重复行数

### SplitResult

[split](#m-split) 的结果.

- **paths** { [string](dataTypes#string)[[]](dataTypes#array) } - 各输出文件的绝对路径
- **outputs** { [object](dataTypes#object)[[]](dataTypes#array) } - 与 `paths` 一一对应, 每项含 `name` (按 `namePattern` 生成的文件名, 重名时实际文件名以 `paths` 为准), `format`, `sheets` (同 [SheetResult](#sheetresult)) 与 `sizeBytes`
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 警告

### SniffResult

[sniff](#m-sniff) 的结果.

- **format** { [string](dataTypes#string) } - 探测到的格式
- **encoding** { [string](dataTypes#string) | [null](dataTypes#null) } - 文本文件的编码, 工作簿为 `null`
- **delimiter** { [string](dataTypes#string) | [null](dataTypes#null) } - 文本文件的分隔符, 工作簿为 `null`
- **hasBom** { [boolean](dataTypes#boolean) } - 是否带 BOM
- **confidence** { [number](dataTypes#number) } - 编码判断的可信度, `0` 到 `1`, 工作簿为 `1`

### RenderResult

[renderImage](#m-renderimage) 与 [Sheet#renderImage](xlsxSheetType#m-renderimage) 写出一张图片时的结果.

- **path** { [string](dataTypes#string) } - 图片的绝对路径
- **format** { `'png'` | `'jpg'` | `'webp'` } - 图片格式
- **range** { [string](dataTypes#string) } - 画出的范围 (A1 写法)
- **width** { [number](dataTypes#number) } - 宽度 (像素)
- **height** { [number](dataTypes#number) } - 高度 (像素)
- **sizeBytes** { [number](dataTypes#number) } - 文件大小 (字节)
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 警告, 例如 `RENDER_PLACEHOLDER` 与 `CHART_UNSUPPORTED_TYPE`

### PagedRenderResult

给出 `pages` 时 [renderImage](#m-renderimage) 与 [Sheet#renderImage](xlsxSheetType#m-renderimage) 的结果.

- **paths** { [string](dataTypes#string)[[]](dataTypes#array) } - 各页图片的绝对路径, 按页序
- **format** { `'png'` | `'jpg'` | `'webp'` } - 图片格式
- **pages** { [object](dataTypes#object)[[]](dataTypes#array) } - 各页的信息, 每项含 `index` (从 1 计), `path`, `range` (不含顶部重复的行), `width`, `height` 与 `sizeBytes`
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 警告

### CellDetail

读取选项 `cells: true` 时每个单元格的形态.

- **v** { [any](dataTypes#any) } - 值, 规则同 [行列编号与数据模型](#行列编号与数据模型)
- **f** { [string](dataTypes#string) } - 公式 (不含 `=`), 没有公式时没有此键
- **t** { `'n'` | `'s'` | `'b'` | `'d'` | `'e'` | `'z'` } - 类型: 数字, 字符串, 布尔, 日期, 错误值, 空
- **text** { [string](dataTypes#string) } - 显示文本
- **style** { [number](dataTypes#number) } - 样式 id, 默认样式为 `0`. 可传给同一工作簿的 [Sheet#setStyle](xlsxSheetType#m-setstyle) 等方法
- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **merged** { [string](dataTypes#string) } - 只用于 [Sheet#cell](xlsxSheetType#m-cell): 所在的合并区域, 不在合并区域时没有此键

### Progress

`onProgress` 收到的进度.

- **opId** { [string](dataTypes#string) } - 本次操作的标识
- **percent** { [number](dataTypes#number) } - 百分比 `0` 到 `100`, 总量未知时为 `-1`
- **stage** { [string](dataTypes#string) } - 阶段名称, 例如 `'save'`, `'split'`
- **current** { [number](dataTypes#number) } - 已处理的数量 (通常为行数)
- **total** { [number](dataTypes#number) } - 总量, 未知时为 `-1`

操作完成前至多报告一次 `100`. 进度可能一次也不报告 (例如很小的文件).

## 限制

| 项目 | 上限 |
|------|------|
| 每个脚本打开的工作簿与写出器 | 16 个 (插件合计 64 个) |
| 插件同时执行的耗时操作 | 2 个, 其余排队 |
| 整载的单元格数 | 1,000,000 个, 另受插件剩余 Java 堆的 90% 限制 |
| 空闲的工作簿与写出器 | 30 分钟没有调用且没有进行中的操作时被关闭 |
| 单行大小 | 32 MiB |
| 选项对象 | 序列化后 64 KiB |
| [merge](#m-merge) 的输入 | 2 到 64 个 |
| [split](#m-split) 的输出 | 256 个 |
| [Sheet#find](xlsxSheetType#m-find) 的结果 | 默认 100 个, 至多 1000 个 |
| 工作表名称 | 31 个字符 |
| xlsx / xlsm 的行列 | 1,048,576 行, 16,384 列 (XFD) |
| xls 的行列 | 65,536 行, 256 列 (IV) |
| 模板填充的数据 | 序列化后 64 MiB |
| 模板填充的图片 | 64 个 |
| 模板块的嵌套 | 4 层 |
| 模板警告 | 100 条, 其余合计为一条 |
| 图片的像素 (一张或一页) | 16,000,000 个, 每边 16,384 像素 |
| 图片的页数 | 200 页 |
| 图片的缩放倍数 | 0.25 至 4 |
| 图表的系列 | 255 个 |
| ods 的整载与保存 | xlsx 整载上限的一半 |
| 查看器显示等待 | 60 秒 |
| 进度回调间隔 | 至少 100 毫秒 |
| 调用超时 | 无 |

## 示例 (Examples)

### 读取并筛选

```js
let rows = xlsx.read('./sales.xlsx', { header: true, trim: true });
let big = rows.filter(r => r['金额'] >= 1000);
console.log('大额订单 ' + big.length + ' 笔');
big.forEach(r => console.log(r['客户'], r['金额']));
```

### 写出带版式的报表

```js
let rows = [
    { 产品: '苹果', 数量: 120, 单价: 4.5 },
    { 产品: '香蕉', 数量: 80, 单价: 3.2 },
];
let r = xlsx.write('./report.xlsx', rows, {
    sheet: '报表',
    columnWidths: 'auto',
    freeze: 1,
    autoFilter: true,
    styles: { header: { font: { bold: true }, fill: '#DDEBF7' }, columns: { C: { numFmt: '0.00' } } },
});
console.log(r.path);
```

### 追加日志

```js
xlsx.append('./log.csv', [[new Date(), 'start', 1]], { createIfMissing: true });
console.log(xlsx.read('./log.csv').length);
```

### 流式写出与读取大表

```js
let w = xlsx.createWriter('./big.xlsx', { header: ['序号', '值'] });
try {
    for (let i = 1; i <= 300000; i++) {
        w.addRow([i, i * 2]);
    }
    w.close();
} catch (e) {
    w.abort();
    throw e;
}
let wb = xlsx.open('./big.xlsx', { mode: 'stream' });
try {
    let sum = 0;
    wb.sheet(1).eachRow((rows, startRow) => {
        rows.forEach(row => { sum += row[1]; });
    }, { from: 2 });
    console.log(sum);
} finally {
    wb.close();
}
```

### csv 编码

```js
let s = xlsx.sniff('./old.csv');
console.log(s.encoding, s.delimiter, s.confidence);
xlsx.convert('./old.csv', './old-utf8.csv', { encoding: 'UTF-8', sourceEncoding: 'GBK' });
let rows = xlsx.read('./old-utf8.csv', { header: true });
console.log(rows[0]);
```

### 异步与取消

```js
let job = xlsx.convertAsync('./big.xlsx', './big.csv', {
    onProgress: p => console.log(p.stage, p.percent),
});
let timer = setTimeout(() => job.cancel(), 10000);
job.then(r => {
    clearTimeout(timer);
    console.log('完成: ' + r.path);
}).catch(e => {
    clearTimeout(timer);
    console.error(e.code === 'CANCELLED' ? '已取消' : e.toString());
});
```

### 填充模板后转为图片

```js
if (!xlsx.isAvailable()) exit();
let filled = xlsx.fill('./weekly-template.xlsx', './weekly.xlsx', { week: 47, rows: [{ item: '巡检', done: true }] });
let shot = xlsx.renderImage(filled.path, './weekly.png', { scale: 2, gridLines: false });
console.log(shot.path, shot.width, shot.height, shot.warnings.length);
```

### 在查看器中选择一行

```js
let rows = [['名称', '数量'], ['苹果', 120], ['香蕉', 80]];
let session = xlsx.view(rows, { title: '选择产品', header: true, selectable: true });
session.on('select', e => {
    toastLog('选择了 ' + e.values[0]);
    session.close({ finish: true });
});
session.on('close', e => console.log('查看器结束: ' + e.reason));
```
