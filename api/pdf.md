# PDF 文档 (PDF)

<!-- runtime-support:begin pdf -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `pdf` | `autojs6:pdf`, `$autojs.pdf` | `autojs6:pdf`, `$autojs.pdf` | `host.pdf` |
| 状态 | 已支持 61 项 | 已支持 61 项 | 已支持 61 项 | 需授权 61 项 |
| 授权 | - | - | - | `pdf.control` 61 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`pdf` 模块用于在脚本中读取 PDF 文档的信息, 目录 (书签), 文本与图片, 搜索关键词, 把页面渲染为图像或图片文件, 合并, 拆分, 提取, 删除, 重排与旋转页面, 从图片, 文本或 HTML 生成 PDF, 加密与解密, 填写表单, 加水印, 页码与页眉页脚, 为扫描件生成可搜索 PDF, 压缩, 修改文档信息与目录, 以及打开插件的查看器并接收翻页事件. 没有文本层的扫描页可借助已安装的 OCR 插件识别文字.

从 AutoJs6 6.8.1 起, 本模块由外置 3-Paper PDF 插件 (AutoJs6-Plugin-Three-Paper-PDF) 1.0.0 及以上版本提供. 调用前需在插件中心安装并启用与当前 AutoJs6 兼容的插件; 表单, 水印与页码, 可搜索 PDF, 压缩与文档属性的方法需要插件 1.1.0 及以上版本, 见 [插件版本](#插件版本). 插件缺失, 被禁用或版本不兼容时, 方法抛出 (或以 Promise 拒绝) `code` 为 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE` 的 [PdfError](#c-pdferror). [pdf.isAvailable](#m-isavailable) 可预先探测. 由 AutoJs6 打包的应用同样可以使用本模块, 前提是运行它的设备已安装 3-Paper PDF 1.0.0 及以上版本, 应用由 AutoJs6 6.8.1 及以上版本打包, 且带有 `org.autojs.plugin.pdf.permission.RUNTIME` 权限 (由打包流程自动加入, 不需要修改 `project.json`). 打包应用经插件单独的服务与查看器入口调用, 打开的文档与查看器会话只允许创建它们的应用调用.

本模块在 Rhino 中注册为全局名称 `pdf`, 并提供 `$pdf` 别名, 二者指向同一对象. 本页的签名与同步返回值描述 Rhino. Node.js, Bun 与 Node.js Worker 提供显式导入的异步接口, 参阅 [Runtime APIs 的 pdf](runtimeApis#nodejs-bun-worker-的-pdf).

```js
let path = '/sdcard/Documents/report.pdf';
let info = pdf.info(path);
console.log(info.pageCount, info.title);
let texts = pdf.text(path, { pages: '1-2' });
texts.forEach((text, i) => console.log('第 ' + texts.pages[i] + ' 页:', text.slice(0, 80)));
console.log(pdf.extract(path, '1-3').path); // /sdcard/Documents/3-Paper PDF/report-extract-20261113-153000.pdf
```

## 准备工作

1. 在插件中心安装并启用 3-Paper PDF.
2. 授予 AutoJs6 存储权限. 输入与输出文件都由 AutoJs6 打开, 再以文件描述符交给插件, 插件不会得到任何路径, 也不需要自己的存储权限. AutoJs6 无法读写某个文件时调用失败于 `IO_ERROR`.
3. 需要识别扫描页时, 另装一个 OCR 插件 (ML Kit OCR, Paddle OCR 或 Rapid OCR), 见 [文字识别 (OCR)](#文字识别-ocr).

## 插件版本

以下方法需要 3-Paper PDF 1.1.0 及以上版本 (AutoJs6 6.8.1 起提供), 它们的 `Async` 形态与 [PdfDocument](pdfDocumentType) 的同名方法同样如此:

- 表单: [forms](#m-forms), [fillForm](#m-fillform), 见 [表单](#表单)
- 水印与页码: [watermark](#m-watermark), [stamp](#m-stamp), 见 [水印与页码](#水印与页码)
- 可搜索 PDF: [makeSearchable](#m-makesearchable), [addTextLayer](#m-addtextlayer), 见 [可搜索 PDF](#可搜索-pdf)
- 压缩: [compress](#m-compress), 见 [压缩](#压缩)
- 文档属性: [setInfo](#m-setinfo), [setOutline](#m-setoutline), 见 [文档属性](#文档属性)

已安装的插件为 1.0.x 时, 这些方法失败于 `UNSUPPORTED`, 消息以 "需要 3-Paper PDF 1.1.0 或更高版本. 请在插件中心更新后重试." 开头 (随 AutoJs6 的界面语言), 不写出任何文件; 其他方法照常可用. [PdfInfo](#pdfinfo) 的 `formFieldCount` 与 `xfa` 也只在 1.1.0 及以上版本返回; 写出文件的结果的 `warningCodes` 在 1.0.x 时各项为 `null`, 见 [提示代码](#提示代码).

## 路径与输出

输入文件以路径指定, 相对路径按脚本工作目录解析 (与 [files.path](files#m-path) 相同), 也可使用绝对路径. 不接受 `content://`, `file://` 等 URI (`INVALID_ARGUMENT`, 消息为 "must be a file path, URIs are not accepted"). 路径为空白, 是目录或不存在时, 调用分别失败于 `INVALID_ARGUMENT`, `INVALID_ARGUMENT` 与 `FILE_NOT_FOUND`.

写出文件的方法有一个可选的输出参数 (`output` 或 `outputDir`), 按值的类型判断是否给出:

- 字符串: 输出路径, 相对路径同样按脚本工作目录解析.
- `null` 或 `undefined`: 使用默认输出, 但占用这个参数位置, 后面可以继续传选项.
- 其他值 (数字, 数组, 对象): 视为省略输出, 该值属于下一个参数. 例如 `pdf.rotate(path, 90)` 与 `pdf.rotate(path, null, 90)` 相同.

默认输出位于 `/sdcard/Documents/3-Paper PDF/` (外部存储的 Documents 目录), 文件名为 `<源名>-<操作>-<yyyyMMdd-HHmmss>.<扩展名>`, 重名时依次追加 `-1`, `-2` 等; 输出目录 ([split](#m-split), [extractImages](#m-extractimages)) 的名称不带扩展名. 源名为输入文件名去掉扩展名: [merge](#m-merge) 与 [fromImages](#m-fromimages) 取第一个输入, [fromText](#m-fromtext) 为 `text`, 以 HTML 字符串调用的 [fromHtml](#m-fromhtml) 为 `html`, 名称为空时为 `pdf`. 操作名为方法名, 只有 [renderToFile](#m-rendertofile) 为 `render-p<页码>`, [extractImages](#m-extractimages) 为 `images`, [PdfDocument#save](pdfDocumentType#m-save) 为 `save`.

输出的写入方式:

- 显式给出的输出文件已存在时被覆盖, 输出也可以是输入文件本身.
- 结果先写入同目录的隐藏文件 `.<文件名>.<随机串>.part`, 完成后改名为目标文件; 调用失败或被取消时删除该文件, 目标路径下不会留下不完整的文件.
- 输出路径是已存在的目录时失败于 `INVALID_ARGUMENT`. 父目录不存在时自动创建, 无法创建时失败于 `IO_ERROR`.
- 输出目录不存在时自动创建, 已存在但是文件时失败于 `INVALID_ARGUMENT`.

[split](#m-split) 与 [extractImages](#m-extractimages) 的 `namePattern` 选项决定目录中各文件的名称:

- 占位符 `{name}` 为源名, `{index}` 为序号 (从 1 计), `{page}` 为页码. split 的部分不对应单一页码, 其中的 `{page}` 展开为空.
- 不能为空白, 不能含 `/`, `\` 或 NUL. 展开后的不安全字符 (`\ / : * ? " < > |` 与控制字符) 替换为 `_`, 文件名截断到 120 个字符, 并自动补上扩展名.
- 展开后有重名 (不区分大小写) 时失败于 `INVALID_ARGUMENT`, 消息提示加入 `{index}` 或 `{page}`.

## 页码与页码范围

页码从 1 计. 接受页码范围的参数与 `pages` 选项可以是:

- 字符串: 以逗号分隔的 `N`, `N-M` (N <= M) 或 `N-` (到最后一页), 例如 `'1-3,5,8-'`, 空白被忽略.
- 数字: 单独一页.
- 数组: 每项为页码或上述字符串, 例如 `[1, 3, '5-7']`.

范围不能为空, 结束页不能小于起始页 (`INVALID_ARGUMENT`); 超出文档页数时失败于 `PAGE_OUT_OF_RANGE`. 选中的页按升序且不重复处理. 省略 `pages` 表示全部页.

## 同步, 异步与进度

每个方法都有同步形态 `x(...)` 与异步形态 `xAsync(...)`, 二者参数与结果完全一致.

- 同步形态阻塞当前脚本线程直至插件返回结果或调用失败. 同步形态不能在 UI 线程调用 (失败于 `INVALID_ARGUMENT`), UI 模式中请使用 `Async` 形态. 停止脚本会取消尚未完成的调用.
- 异步形态立即返回 [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise), 回调在脚本线程执行. 参数错误同样以 Promise 拒绝体现, 不同步抛出. 返回的 Promise 带有不可枚举, 只读的 `cancel()` 方法: 调用仍在进行时返回 `true` 并取消任务, 之后 Promise 以 `CANCELLED` 拒绝; 调用已结束时返回 `false`.
- 传给插件的参数会像 `JSON.stringify` 一样序列化, 函数被忽略 (`onProgress` 除外), 无法表示为 JSON 的值失败于 `INVALID_ARGUMENT`. `options` 必须是对象, 未知的选项键以 `INVALID_ARGUMENT` 拒绝 (消息形如 "unknown option 'options.key'"). 参数个数超过签名时同样失败于 `INVALID_ARGUMENT` (消息形如 "pdf.info takes at most 2 arguments, got 3"), 末尾的 `null` 与 `undefined` 不计入.

报告进度的调用 (写出 PDF 的方法, [extractImages](#m-extractimages), [PdfDocument#save](pdfDocumentType#m-save) 以及 [text](#m-text) 的 OCR 分支) 接受选项 `onProgress`, 它收到 [PdfProgress](#pdfprogress) 对象. 同步形态在调用线程等待结果的间隙执行它, 异步形态在脚本线程执行它. [makeSearchable](#m-makesearchable) 先报告识别 (`stage` 为 `'ocr'`) 再报告写出, [compress](#m-compress) 写出后还有检查阶段 `'verifying'`. `onProgress` 抛出错误时任务被取消, 调用以该错误结束, 不保留输出.

```js
let promise = pdf.mergeAsync(['./a.pdf', './b.pdf'], './ab.pdf', {
    onProgress: p => console.log(p.stage, p.percent + '%'),
});
promise.then(r => console.log(r.path, r.pageCount)).catch(e => console.error(e.toString()));
setTimeout(() => promise.cancel(), 5000);
```

## 加密文档与密码

打开加密文档时用选项 `password` 传入用户密码或所有者密码 (至多 127 个字符). 未给密码时失败于 `PASSWORD_REQUIRED`, 密码错误时失败于 `WRONG_PASSWORD`. 读取 (信息, 文本, 搜索, 渲染, 图片) 用用户密码即可, 不受文档权限位的限制.

页面操作 ([merge](#m-merge), [split](#m-split), [extract](#m-extract), [delete](#m-delete), [reorder](#m-reorder), [rotate](#m-rotate), [PdfDocument#save](pdfDocumentType#m-save)) 与插件 1.1.0 的写出方法 ([fillForm](#m-fillform), [watermark](#m-watermark), [stamp](#m-stamp), [addTextLayer](#m-addtextlayer), [makeSearchable](#m-makesearchable), [compress](#m-compress), [setInfo](#m-setinfo), [setOutline](#m-setoutline)) 写出的文档不加密. 加密的源文档须以所有者密码打开: 只给用户密码时这些操作失败于 `PERMISSION_DENIED` ([makeSearchable](#m-makesearchable) 在识别完成, 开始写出时才失败). 需要保护结果时再对它调用 [encrypt](#m-encrypt).

## 文字识别 (OCR)

扫描件的页面只有图像, 没有文本层, [text](#m-text) 对这类页面返回空字符串. 识别它们的文字有三种做法, 都需要已安装的 OCR 插件 (ML Kit OCR, Paddle OCR 或 Rapid OCR):

1. 一步完成: [pdf.text](#m-text) 或 [PdfDocument#text](pdfDocumentType#m-text) 带选项 `ocr`. `ocr: true` 只识别范围内文本层缺失或为空白的页, `ocr: 'always'` 识别范围内的每一页. 每页以 `ocrDpi` (默认 300, 1 至 2400) 渲染后交给 OCR 引擎, 各行以 `\n` 连接, 结果按页序合并, 其 `sources` 对识别的页标为 `'ocr'`, 其他页为 `'text'`. 进度的 `stage` 为 `'ocr'`, 每识别一页推进一次.
2. 手动: [pdf.render](#m-render) 把页面渲染为 [ImageWrapper](imageWrapperType) (OCR 建议 300 dpi), 交给 [ocr.recognizeText](ocr#m-recognizetext) 取文字, 或交给 [ocr.detect](ocr#m-detect) 取每段文字及其位置, 用完调用图像的 `recycle()` 释放. 适合需要文字位置, 只识别部分区域或先做预处理的场合.
3. 写回文档: [makeSearchable](#m-makesearchable) (需要插件 1.1.0) 识别后把文字写为不可见的文本层, 生成可搜索 PDF, 之后读取文字不必再识别; 手动识别的结果可用 [addTextLayer](#m-addtextlayer) 写回. 见 [可搜索 PDF](#可搜索-pdf).

`ocrOptions` 选择 OCR 引擎, 只能与 `ocr: true` 或 `'always'` 同时使用 (否则失败于 `INVALID_ARGUMENT`, 消息为 "'options.ocrOptions' needs ocr: true or 'always'"):

- **mode** { `'auto'` \| `'mlkit'` \| `'paddle'` \| `'rapid'` } - 引擎种类, `'auto'` 任选可用的引擎. 省略时沿用 [ocr.mode](ocr#p-mode) (其值为 `'auto'` 时任选).
- **engineId** / **engine** / **variant** / **profile** { [string](dataTypes#string) } - 精确指定引擎实例, 含义与 [OcrOptions](ocrOptionsType) 中的同名键相同.

[makeSearchable](#m-makesearchable) 接受同样的 `ocrOptions`, 不需要 `ocr` 选项.

只有存在需要识别的页时才查找 OCR 引擎, 文本层完整的文档不需要 OCR 插件. 找不到可用引擎时调用失败于 `OCR_UNAVAILABLE`, 消息说明原因.

```js
let path = '/sdcard/Documents/scanned.pdf';

/* 一步完成: 只识别没有文本层的页. */
let texts = pdf.text(path, { ocr: true, onProgress: p => console.log(p.stage, p.percent + '%') });
texts.forEach((text, i) => console.log(texts.pages[i], texts.sources[i], text));

/* 手动: 渲染第 1 页后识别, 并取得文字位置. */
let img = pdf.render(path, 1, { dpi: 300 });
try {
    console.log(ocr.recognizeText(img).join('\n'));
    ocr.detect(img).forEach(block => console.log(block.label, block.bounds));
} finally {
    img.recycle();
}
```

3-Paper PDF 插件仓库的样例 `samples/pdf-ocr-manual.js` 演示了这两种做法并对照二者的结果.

## 表单

[forms](#m-forms) 列出文档的表单 (AcroForm) 字段, [fillForm](#m-fillform) 按字段名填写并写出副本. 字段名是全限定名 (例如 `applicant.name`), 以 [forms](#m-forms) 返回的 `name` 为准; 单选按钮组算一个字段. 各类型 (`type`) 接受的值:

| type | 接受的值 | 说明 |
| --- | --- | --- |
| `text` | 字符串 | 数字按其文本填写. 字段限定了长度 (`maxLength`) 时按字符 (码点) 计数, 超出时失败于 `INVALID_ARGUMENT`. 单行字段的外观把换行显示为空格, 存储的值不变. 密码字段的外观显示为星号, 值按 PDF 规范以明文存储 |
| `checkbox` | 布尔值 | `true` 勾选, `false` 取消勾选 |
| `radio` | 字符串 | 选项的值 (`options` 中的 `value`), 不在选项中时失败于 `INVALID_ARGUMENT`, 消息至多列出 10 个选项 |
| `combo` | 字符串 | 可编辑的下拉框接受选项以外的值, 其他下拉框只接受选项的值; 给出数组时失败于 `INVALID_ARGUMENT` |
| `list` | 字符串或字符串数组 | 单选列表给出多个值时失败于 `INVALID_ARGUMENT`; 读回的值按选项顺序排列 (填 `['b', 'g']` 可能读回 `['g', 'b']`) |
| `button`, `signature` | 不接受 | 按钮与签名字段不能填写, 只读字段 (`readOnly`) 同样不能, 给出时失败于 `INVALID_ARGUMENT` |

可以填写的字段都接受 `null`: 恢复字段的默认值 (`defaultValue`), 没有默认值时清空.

- 未知的字段名默认失败于 `INVALID_ARGUMENT` (消息至多列出 5 个名称); 选项 `ignoreMissing: true` 时改为在 `warnings` 中说明, 其余字段照常填写.
- 所有值在修改文档之前校验, 任何一个值不合法时调用失败, 不写出文件. `required` (必填) 只是字段的标记, [fillForm](#m-fillform) 不检查必填字段是否有值.
- `flatten: true` 把全部字段扁平化: 字段的外观并入页面内容, 字段不再存在, 之后不能再修改. 字段名数组只扁平化所列的字段.
- 字段的外观 (阅读器显示的样子) 由插件生成. 表单字体能显示的值 (如拉丁文字) 使用表单自己的字体; 显示不了的值 (如中文, 表情) 改用系统字体绘制, 字形与表单字体不同, 文字仍可选中与搜索. 插件不设置 `NeedAppearances` 标志 (该标志要求阅读器自行重绘字段), 源文件已设置的保持原样.
- 表单中的 JavaScript (格式化, 校验, 计算) 不会执行, 依赖脚本计算的字段保持原值, `warnings` 中有说明.
- 富文本字段只写入纯文本值, 原有的富文本值不更新 (在 Acrobat 中编辑该字段时可能显示旧内容); [forms](#m-forms) 也不返回富文本值.
- 梳状字段 (每格一个字符) 中改用系统字体绘制的值 (如中文) 按普通单行显示.
- 文档中有已签名的签名字段时, 填写其他字段会使签名失效, `warnings` 中有说明.
- XFA 表单: [PdfInfo](#pdfinfo) 的 `xfa` 为 `'static'` 时照常填写 AcroForm 字段, 并删除 XFA 数据, 使阅读器显示填写的值 (`warnings` 中有说明); 为 `'dynamic'` 时 [fillForm](#m-fillform) 失败于 `UNSUPPORTED`.
- 加密的文档须以所有者密码打开, 见 [加密文档与密码](#加密文档与密码).
- `values` 不能用 `onProgress` 作字段名: 这个名称会被当作进度回调 (选项 `onProgress`) 取走, Rhino, Node.js 与 Bun 相同.

Android 14 (API 34) 及以下的系统渲染器不绘制表单控件. 在这些设备上, [render](#m-render), [renderToFile](#m-rendertofile), 插件的查看器 ([view](#m-view)) 与文件管理器的预览都不显示尚未扁平化的表单值, 但其他阅读器能正常显示. 需要在这些设备上查看或打印填写结果时, 使用 `flatten`.

```js
let path = './application.pdf';
pdf.forms(path).forEach((field) => {
    console.log(field.name, field.type, JSON.stringify(field.value), field.options ? field.options.map(o => o.value) : '');
});
let result = pdf.fillForm(path, './application-filled.pdf', {
    'applicant.name': '张三',
    'applicant.agree': true,
    'applicant.city': 'Shanghai',
}, { flatten: true });
console.log(result.filled, result.warnings);
```

## 水印与页码

[watermark](#m-watermark) 在页面上加一个文字或图片水印, [stamp](#m-stamp) 加页码, 页眉, 页脚以及任意多个文字与图片印章 (每次至多 64 个印章, 其中图片至多 16 个).

每个水印或印章的放置方式:

- `pages`: 加在哪些页, 见 [页码与页码范围](#页码与页码范围), 省略时为全部页.
- `position`: 九个位置名 `'top-left'`, `'top-center'`, `'top-right'`, `'center-left'`, `'center'`, `'center-right'`, `'bottom-left'`, `'bottom-center'`, `'bottom-right'` 之一, 或 `[x, y]` (磅, 从页面显示时的左上角起算, 指印章方框的左上角, 每个坐标 -14400 至 14400). 默认为 `'center'`. 使用位置名时, 贴着页边的一侧向内缩进 `margin` (默认 36 磅, 即 0.5 英寸, 0 至 14400), 居中的行或列不缩进.
- `offsetX` / `offsetY`: 在上述位置上再平移的磅数, 向右与向下为正, -14400 至 14400.
- `rotation`: 绕印章中心逆时针旋转的角度, -36000 至 36000.
- `opacity`: 不透明度, 0 至 1.
- `tile`: 为 `true` 时把印章 (旋转后) 铺满整页, 相邻两份相隔 `gapX` / `gapY` 磅 (默认 72, 0 至 14400). 每个印章在每页至多平铺 4096 份, 超出时失败于 `LIMIT_EXCEEDED`, 可加大印章或间距.
- `layer`: `'over'` (默认) 画在页面内容之上, `'under'` 画在页面内容之下. 扫描件的页面是整页图像, 画在下面会被完全遮住.

文字印章:

- `text`: 文字, 至多 4096 个字符. 可使用占位符 `{page}` (页码), `{total}` (总页数), `{date}` (写出时的日期, 格式 `yyyy-MM-dd`, 设备时区) 与 `{name}` (源文件名, 不含 `.pdf`).
- `fontSize`: 字号 (磅), 大于 0, 至多 1000. 水印与 `items` 中的文字省略时自动选择, 使最宽的一行为页面显示宽度的一半 (逐页计算).
- `color`: `'#RRGGBB'` 或 `'#AARRGGBB'`. 文字水印默认为灰色 `'#808080'`, 其他文字默认为黑色.
- `bold` / `italic`: 粗体与斜体.
- `fontPath`: TrueType 或 OpenType 字体文件的路径, 用于本次调用的全部文字; 省略时使用系统字体.

图片印章:

- `image`: 图片文件的路径. 支持 PNG, JPEG 与 WebP, 文件至多 64 MiB, 解码后至多 16,000,000 像素 (`LIMIT_EXCEEDED`); 系统无法解码时失败于 `INVALID_ARGUMENT`. 一次调用中路径相同的图片只嵌入一次.
- 大小: `width` 与 `height` (磅, 大于 0, 至多 14400) 都给出时照用; 只给出一个时按图片的宽高比算出另一个; 都没有时为 `scale` (大于 0, 至多 100) 乘以像素尺寸 (一像素一磅, 即 72 dpi); 三者都没有时为像素尺寸, 超出页面时等比缩小.
- JPEG 图片原样嵌入, 不重新编码; PNG 与 WebP 图片解码后以无损方式重新编码嵌入, 透明部分保留. 不处理照片的 EXIF 方向信息, 竖拍的照片可能显示为横向.

长度的上限 14400 磅即 200 英寸. 以上数值超出范围时失败于 `INVALID_ARGUMENT`, 消息指出是哪个选项, 例如 `'options.items[0].rotation' must be -36000.0 to 36000.0`.

[watermark](#m-watermark) 的默认值: 位于页面中央, 不透明度 0.3; 文字水印逆时针旋转 45 度, 图片水印不旋转.

[stamp](#m-stamp) 的选项:

- `pageNumbers`: `true` 在每页底部居中加 `'{page} / {total}'`. 也可以是对象, 键为 `format` (默认 `'{page} / {total}'`), `position` (默认 `'bottom-center'`), `start` 以及下述样式键. `start` 是加页码的第一页显示的数字 (1 至 1,000,000), 之后逐页递增; 例如封面不加页码, 正文从 1 开始编号: `{ pages: '2-', start: 1 }`.
- `header` / `footer`: 页眉与页脚. 字符串居中显示; 对象可分别给出 `left`, `center` 与 `right` 三段文字及下述样式键.
- 样式键 (`pageNumbers`, `header` 与 `footer` 可用): `pages`, `fontSize`, `color`, `opacity`, `bold`, `italic`, `offsetX`, `offsetY`, `margin`, `layer`, 取值范围与上文的同名键相同.
- 顶层的 `fontSize` (默认 10, 大于 0, 至多 1000), `color`, `margin` (0 至 14400) 与 `pages` 是 `pageNumbers`, `header` 与 `footer` 的默认值, 不作用于 `items`.
- 印章的 `margin` 默认 36 磅, 与 [fromText](#m-fromtext) 和 [fromHtml](#m-fromhtml) 生成文档的默认页边距相同. 对这样生成的文档用默认值加页码, 页眉或页脚时, 文字会贴着每页的最后一行 (或第一行) 正文; 生成时加大 `margin` (例如 72), 或给印章较小的 `margin` 可以避免.
- `items`: 印章数组. 每项的 `type` 为 `'text'` 或 `'image'`, 其余为上述放置方式与文字或图片的键; 文字印章另有 `pageOffset`, 加到它显示的 `{page}` 上. 文字的键用于图片印章 (或反之) 时失败于 `INVALID_ARGUMENT`.
- 至少要给出 `pageNumbers`, `header`, `footer` 与非空 `items` 中的一项.

```js
let path = './report.pdf';
pdf.watermark(path, './report-draft.pdf', { text: '草稿' });
pdf.stamp('./report-draft.pdf', './report-final.pdf', {
    pageNumbers: { pages: '2-', start: 1, format: '- {page} -' },
    header: { pages: '2-', left: '{name}', right: '{date}' },
    items: [{ type: 'image', image: './logo.png', width: 72, position: 'top-left', pages: 1 }],
});
```

## 可搜索 PDF

扫描件只有图像, 不能搜索, 也不能选中文字. [makeSearchable](#m-makesearchable) 识别这些页面并写入一层不可见的文字 (文本层): 页面的外观不变, 但可以搜索, 选中与复制, [text](#m-text) 与 [search](#m-search) 也能读到这些文字. 识别需要已安装的 OCR 插件, 引擎的选择与 [文字识别 (OCR)](#文字识别-ocr) 相同.

- 默认只识别没有文字 (提取结果为空白或缺失) 的页, 已有文字的页跳过, 计入结果的 `skippedPages`. `force: true` 时识别范围内的每一页并照样写入, `skippedPages` 为 0.
- `pages` 限定处理的页, `ocrDpi` (默认 300, 1 至 2400) 为识别时的渲染分辨率, `ocrOptions` 选择 OCR 引擎 (不需要 `ocr` 选项).
- 只有存在要识别的页时才查找 OCR 引擎, 找不到时失败于 `OCR_UNAVAILABLE`.
- 进度先报告识别 (`stage` 为 `'ocr'`, `total` 为要识别的页数), 再报告写入的各阶段. 取消在页与页之间生效.
- 结果在 [PdfResult](#pdfresult) 之外带有 `ocrPages` (识别的页数, 含识别后没有文字的页), `layerPages` (写入文本层的页数), `skippedPages` 与 `lines` (写入的行数).
- 加密的文档须以所有者密码打开 (选项 `password`). 只给用户密码时识别照常进行, 写出时才失败于 `PERMISSION_DENIED`.

已有识别结果时 (例如自己调用 [ocr.detect](ocr#m-detect), 或经过人工校对), 用 [addTextLayer](#m-addtextlayer) 直接写入. `layers` 为数组, 每项对应一页:

- **page** - 页码
- **width** / **height** - 识别所用图像的像素尺寸
- **lines** - 行的数组, 每行为 `{ text, bounds }`, `bounds` 是该行在图像中的像素区域 `[left, top, right, bottom]` 或 `{ left, top, right, bottom }`

插件按图像与页面的比例换算位置, 识别时使用任何分辨率都可以. 同一页出现两次时失败于 `INVALID_ARGUMENT`, 全部页合计至多 200,000 行. 已有文字的页默认跳过 (`force: true` 时照写). `layers` 可以是空数组: 照常写出源文档的副本, 三个计数都为 0.

两个方法写入的文本层有以下限制:

- 每行按水平方向写入, 行内字符的位置按字宽比例估算, 搜索命中的矩形可能与图像中的字略有偏移. 竖排与倾斜的行同样按水平处理.
- 从右到左的文字 (阿拉伯文, 希伯来文) 按逻辑顺序写入, 提取出来也是逻辑顺序.
- 文本层使用一个很小的内嵌字体, 常见文档中不超过 2 KiB, 至多约 3 KiB.
- 一个文档中不同的补充平面字符 (如表情) 超过 2048 个时, 其余写为 U+FFFD, 并在 `warnings` 中说明.

```js
let path = './scanned.pdf';

/* 一步完成: 识别没有文字的页并写入文本层. */
let result = pdf.makeSearchable(path, './scanned-searchable.pdf');
console.log(result.ocrPages, result.layerPages, result.skippedPages, result.lines);

/* 自己识别第 1 页后写入. */
let img = pdf.render(path, 1, { dpi: 300 });
let layer;
try {
    let lines = ocr.detect(img).map(block => ({
        text: block.label,
        bounds: [block.bounds.left, block.bounds.top, block.bounds.right, block.bounds.bottom],
    }));
    layer = { page: 1, width: img.getWidth(), height: img.getHeight(), lines: lines };
} finally {
    img.recycle();
}
pdf.addTextLayer(path, './scanned-p1.pdf', [layer]);
```

## 压缩

[compress](#m-compress) 减小 PDF 的体积, 主要依靠降低图片的分辨率:

- 预设 `preset`: `'low'` (96 dpi, 质量 60), `'medium'` (默认, 150 dpi, 质量 75), `'high'` (220 dpi, 质量 85). `imageDpi` (36 至 1200) 与 `imageQuality` (1 至 100) 可以单独给出, 优先于预设.
- 图片的有效分辨率按像素数与它在各页上最大的显示尺寸计算. 高于 `imageDpi` 的图片缩小到 `imageDpi`, 以 JPEG (质量 `imageQuality`) 重新编码; 带透明蒙版的图片同比缩小蒙版 (无损). 重新编码后不比原图小时保留原图. 多页共用的图片只处理一次.
- 不处理的图片计入结果的 `images.skipped`: 1 位黑白图 (CCITT, JBIG2), 模板蒙版, JPEG 2000, 内联图片, 以及灰度与 RGB 以外颜色空间的图片 (如 CMYK, 索引色). 灰度的 JPEG 重新编码后变为 RGB.
- 另外压缩未压缩的数据流, 丢弃不再引用的对象, 并以对象流写出 (`objectStreams`, 默认 `true`). 写出后插件重新载入检查, 对象流的写法未通过检查时改用常规写法, 结果的 `objectStreams` 为 `false`, `warnings` 中有说明.
- `removeMetadata: true` 删除 XMP 元数据, 文档信息 (`producer` 除外) 与页面缩略图.
- 输出不比源文件小时照样写出, `warnings` 中有说明. 结果同时给出 `sizeBytes` 与 `sourceBytes` (源文件大小), 由脚本决定是否保留.
- 进度阶段依次为 `'opening'`, `'processing'` (按页), `'writing'` 与 `'verifying'`; 较快的文档可能不出现后两个阶段.

```js
let result = pdf.compress('./photos.pdf', './photos-small.pdf', { preset: 'low' });
console.log(result.sourceBytes + ' -> ' + result.sizeBytes, JSON.stringify(result.images));
if (result.sourceBytes !== null && result.sizeBytes >= result.sourceBytes) {
    files.remove(result.path); // 没有变小, 不保留.
}
```

## 文档属性

[setInfo](#m-setinfo) 修改文档信息, [setOutline](#m-setoutline) 替换目录 (书签). 二者都写出副本, 输出可以是源文件本身.

- `info` 的键为 `title`, `author`, `subject`, `keywords` 与 `creator`, 值为字符串 (至多 32,767 个字符) 或 `null` (删除该项); 未给出的键保持不变, 其他键失败于 `INVALID_ARGUMENT`. `producer` 与修改日期由插件在写出时设置. 文档带有 XMP 元数据时同步修改其中对应的项; XMP 无法解析时将其删除, 并在 `warnings` 中说明.
- `items` 为目录树, 形状与 [outline](#m-outline) 的返回值相同, 可以读出后修改再写回. 每项为 `{ title, page, children }`, `level` 被忽略; `page` 为 `null`, `0` 或省略时该项没有目标页 (用作分组), 超出页数时失败于 `PAGE_OUT_OF_RANGE`. 至多 10,000 项, 深度至多 32 层 (`LIMIT_EXCEEDED`).
- `items` 为空数组或 `null` 时删除目录. `pdf.setOutline(path, null)` 中的 `null` 是 `items`, 结果写到默认输出.

[outline](#m-outline) 一次读取的目录有大小限制 (约 320,000 个字符, 标题较短时约 7,500 项): 目录更大时只返回前面的部分, 不分页, 返回的数组的 `truncated` 为 `true`. 用它读出再写回这样的目录会丢失后面的项, 因此写回前先检查 `truncated`.

```js
let path = './manual.pdf';
pdf.setInfo(path, path, { title: '使用手册', author: 'AutoJs6', keywords: null });
let items = pdf.outline(path);
if (!items.truncated) {
    items.push({ title: '附录', page: pdf.info(path).pageCount, children: [] });
    pdf.setOutline(path, path, items);
}
```

## 提示代码

写出文件的方法 (结果为 [PdfResult](#pdfresult) 或 [PdfPaths](#pdfpaths)) 用 `warnings` 说明跳过, 替换或改变了什么, 内容为插件给出的英文. 从 3-Paper PDF 1.1.0 起, 这些结果另有 `warningCodes`: 与 `warnings` 等长, 同一下标为同一条说明的固定代码, 便于脚本按代码显示自己的文字, 或据此决定后续处理.

- 插件为 1.0.x, 或某条说明没有代码时, 对应的项为 `null`.
- 以后的插件版本可能给出下表以外的代码; 遇到不认识的代码时, 改用 `warnings` 中同一下标的原文.
- `warnings` 的内容不随代码改变. [PdfDocument](pdfDocumentType) 的同名方法与 [save](pdfDocumentType#m-save) 给出相同的代码, Node.js 与 Bun 的结果也相同.

| 代码 | 方法 | 说明 |
| --- | --- | --- |
| `IMAGES_UNDECODABLE` | [compress](#m-compress) | 有图片无法解码 (如 JPEG 2000, 损坏的数据流), 保持原样 |
| `IMAGES_TOO_LARGE` | [compress](#m-compress) | 有图片太大, 无法在设备上解码, 保持原样 |
| `OBJECT_STREAMS_NOT_USED` | [compress](#m-compress) | 对象流的写法未通过检查或写出失败, 改用常规写法, 结果的 `objectStreams` 为 `false` |
| `OUTPUT_NOT_SMALLER` | [compress](#m-compress) | 输出不比源文件小, 照样写出 |
| `OUTLINE_DAMAGED` | [extract](#m-extract), [delete](#m-delete), [reorder](#m-reorder), [rotate](#m-rotate), [split](#m-split), [doc.save](pdfDocumentType#m-save) | 源文件的目录已损坏, 输出不带目录 |
| `OUTLINE_NOT_ADJUSTED` | [extract](#m-extract), [delete](#m-delete), [reorder](#m-reorder), [rotate](#m-rotate), [split](#m-split), [doc.save](pdfDocumentType#m-save) | 目录无法对应到新的页面, 输出不带目录 |
| `OWNER_PASSWORD_RANDOM` | [encrypt](#m-encrypt) | 没有给出 `ownerPassword` 而撤销了权限, 插件设置了随机的所有者密码; 此后无法解除这份文件的安全设置 |
| `USER_PASSWORD_IS_OWNER` | [encrypt](#m-encrypt) | 两个密码相同, 用户密码以所有者身份打开, 权限不生效 |
| `NOT_ENCRYPTED` | [decrypt](#m-decrypt) | 输入没有加密, 原样另存 |
| `FIELDS_IGNORED` | [fillForm](#m-fillform) | `ignoreMissing` 为 `true` 时忽略了文档中没有的字段名 |
| `FORM_SCRIPTS_NOT_RUN` | [fillForm](#m-fillform) | 表单中的 JavaScript (格式化, 校验, 计算) 没有执行, 依赖它们的字段保持原值 |
| `SIGNATURES_INVALIDATED` | [fillForm](#m-fillform) | 已签名的签名字段因填写而失效 |
| `XFA_REMOVED` | [fillForm](#m-fillform) | 删除了静态 XFA 表单数据, 使阅读器显示填写的值 |
| `REMOTE_RESOURCES_BLOCKED` | [fromHtml](#m-fromhtml) | 有外部网络内容没有加载 |
| `FIT_PAGE_SIZE_USED_A4` | [fromText](#m-fromtext), [fromHtml](#m-fromhtml) | `pageSize` 为 `'fit'`, 按 A4 处理 |
| `IMAGE_DOWNSAMPLED` | [fromImages](#m-fromimages) | 超过 16,000,000 像素的图片降采样后嵌入, 每张图片一条 |
| `XMP_REMOVED` | [setInfo](#m-setinfo) | XMP 元数据无法解析, 已删除 |
| `CHARACTERS_REPLACED` | [addTextLayer](#m-addtextlayer), [makeSearchable](#m-makesearchable) | 不同的补充平面字符 (如表情) 超过 2048 个, 其余写为 U+FFFD |

```js
let texts = {
    OUTPUT_NOT_SMALLER: '压缩后没有变小',
    IMAGES_UNDECODABLE: '有图片无法解码, 保持原样',
};
let result = pdf.compress('./photos.pdf');
result.warnings.forEach((warning, i) => {
    console.warn(texts[result.warningCodes[i]] || warning);
});
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">pdf</p>

---

## [m] open

### pdf.open(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项, `password` 为加密文档的密码
- <ins>**returns**</ins> { [PdfDocument](pdfDocumentType) } - 已打开的文档

在插件进程中打开文档并返回 [PdfDocument](pdfDocumentType), 同一文档上的多次读取不必重复打开与解析. 文档保持打开直到 [close](pdfDocumentType#m-close) 被调用或脚本退出 (脚本退出时自动关闭). 每个脚本最多同时打开 8 个文档, 超出时失败于 `LIMIT_EXCEEDED`.

打开失败的常见代码: `FILE_NOT_FOUND`, `INVALID_PDF` (不是 PDF 或文件已损坏), `PASSWORD_REQUIRED`, `WRONG_PASSWORD`, `IO_ERROR`.

```js
let doc = pdf.open('./report.pdf');
try {
    console.log(doc.pageCount, doc.pageSize(1));
    console.log(doc.text('1-2'));
} finally {
    doc.close();
}
```

## [m] openAsync

### pdf.openAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfDocument](pdfDocumentType)&gt; }

## [m] info

### pdf.info(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [PdfInfo](#pdfinfo) } - 文档信息

读取页数, 各页尺寸, 元数据, PDF 版本, 加密状态与权限. 字段见 [PdfInfo](#pdfinfo).

```js
let info = pdf.info('./report.pdf');
console.log(info.pageCount, info.pages[0].width + 'x' + info.pages[0].height);
console.log(info.title, info.author, info.version, info.encrypted, info.permissions.print);
```

## [m] infoAsync

### pdf.infoAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfInfo](#pdfinfo)&gt; }

## [m] text

### pdf.text(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - layout?: `'reading'` \| `'raw'`;
    - ocr?: [boolean](dataTypes#boolean) | `'always'`;
    - ocrDpi?: [number](dataTypes#number);
    - ocrOptions?: [Object](dataTypes#object);
    - onProgress?: [Function](dataTypes#function);
    - password?: [string](dataTypes#string);
- }} - 提取选项
- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) } - 每页一项的文本数组

提取 `pages` (默认全部页) 的文本, 返回字符串数组, 每个选中的页一项, 按页序排列. 数组另带两个不可枚举, 只读的属性: `pages` 为各项对应的页码数组, `sources` 为各项的来源数组 (`'text'` 为文本层, `'ocr'` 为识别结果).

- `layout` 为 `'reading'` (默认) 时按页面位置排序, 得到阅读顺序的文本; 为 `'raw'` 时按内容流中的顺序输出.
- `ocr`, `ocrDpi`, `ocrOptions` 见 [文字识别 (OCR)](#文字识别-ocr). 不带 `ocr` 时没有文本层的页返回空字符串.
- `onProgress` 只在 OCR 分支报告进度.

```js
let texts = pdf.text('./report.pdf', { pages: [1, '3-4'] });
console.log(texts.length, texts.pages); // 3 [1, 3, 4]
console.log(texts.join('\n\n'));
```

## [m] textAsync

### pdf.textAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); layout?: `'reading'` \| `'raw'`; ocr?: [boolean](dataTypes#boolean) | `'always'`; ocrDpi?: [number](dataTypes#number); ocrOptions?: [Object](dataTypes#object); onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 提取选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[string](dataTypes#string)[[]](dataTypes#array)&gt; }

## [m] outline

### pdf.outline(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [PdfOutlineItem](#pdfoutlineitem)[[]](dataTypes#array) } - 目录 (书签) 树, 另带 `truncated`

读取文档的目录 (书签) 树, 没有目录时返回空数组. 每项为 `{ title, page, level, children }`, 见 [PdfOutlineItem](#pdfoutlineitem). 返回值可以修改后交给 [setOutline](#m-setoutline) 写回 (需要插件 1.1.0).

一次读取的目录有大小限制 (约 320,000 个字符, 标题较短时约 7,500 项): 目录更大时只返回前面的部分, 不分页. 返回的数组另带一个不可枚举, 只读的属性 `truncated` ([boolean](dataTypes#boolean)): 目录因此只返回了前面的部分时为 `true`, 否则为 `false`. 它不影响 `length`, `Object.keys`, `for...in` 与 `JSON.stringify`, 且只属于返回的这个数组: `concat`, `slice`, `map` 等得到的新数组不带它.

```js
function print(items, indent) {
    items.forEach(item => {
        console.log(indent + item.title + (item.page ? ' ... ' + item.page : ''));
        print(item.children, indent + '  ');
    });
}
let items = pdf.outline('./manual.pdf');
print(items, '');
if (items.truncated) {
    console.warn('目录太大, 只读到了前面的部分');
}
```

## [m] outlineAsync

### pdf.outlineAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfOutlineItem](#pdfoutlineitem)[[]](dataTypes#array)&gt; }

## [m] search

### pdf.search(path, keyword, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **keyword** { [string](dataTypes#string) } - 关键词, 1 至 256 个字符
- **[ options ]** {{
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - caseSensitive?: [boolean](dataTypes#boolean);
    - wholeWord?: [boolean](dataTypes#boolean);
    - limit?: [number](dataTypes#number);
    - password?: [string](dataTypes#string);
- }} - 搜索选项
- <ins>**returns**</ins> { [PdfSearchHit](#pdfsearchhit)[[]](dataTypes#array) } - 命中数组

在文本层中搜索关键词, 按页序返回命中. `caseSensitive` (默认 `false`) 区分大小写, `wholeWord` (默认 `false`) 只匹配整个单词, `limit` 为最多返回的命中数 (1 至 1000, 默认 1000). 命中字段见 [PdfSearchHit](#pdfsearchhit).

```js
pdf.search('./report.pdf', 'revenue', { pages: '1-10', limit: 20 }).forEach((hit) => {
    console.log(hit.page, hit.rect, hit.context);
});
```

## [m] searchAsync

### pdf.searchAsync(path, keyword, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **keyword** { [string](dataTypes#string) } - 关键词
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); caseSensitive?: [boolean](dataTypes#boolean); wholeWord?: [boolean](dataTypes#boolean); limit?: [number](dataTypes#number); password?: [string](dataTypes#string) }} - 搜索选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfSearchHit](#pdfsearchhit)[[]](dataTypes#array)&gt; }

## [m] render

### pdf.render(path, page, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **page** { [number](dataTypes#number) } - 页码, 从 1 计
- **[ options ]** {{
    - dpi?: [number](dataTypes#number);
    - scale?: [number](dataTypes#number);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
    - transparent?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
- }} - 渲染选项
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 页面图像

把一页渲染为 [ImageWrapper](imageWrapperType). 尺寸最多指定一项, 同时给出多项时失败于 `INVALID_ARGUMENT`:

- `dpi`: 分辨率, 1 至 2400. 都不指定时为 144 dpi.
- `scale`: 相对 72 dpi 的倍数 (`1` 表示每磅一个像素), 乘以 72 后须在 `dpi` 的范围 1 至 2400 内, 即约 0.0139 至 33.33.
- `width` 或 `height`: 目标宽度或高度 (像素), 另一边按页面比例计算.

尺寸按页面显示时 (旋转之后) 的方向计算. 位图超过 16,000,000 像素时失败于 `LIMIT_EXCEEDED`, 消息给出不超限的最大 `dpi`; 内存放不下时同样为 `LIMIT_EXCEEDED`. 页面默认画在白色背景上, `transparent: true` 保留透明背景. 返回的图像使用完毕后应调用其 `recycle()`.

```js
let img = pdf.render('./report.pdf', 1, { width: 1080 });
console.log(img.getWidth(), img.getHeight());
images.save(img, './page-1.png');
img.recycle();
```

## [m] renderAsync

### pdf.renderAsync(path, page, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **page** { [number](dataTypes#number) } - 页码
- **[ options ]** {{ dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string) }} - 渲染选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[ImageWrapper](imageWrapperType)&gt; }

## [m] renderToFile

### pdf.renderToFile(path, page, output?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **page** { [number](dataTypes#number) } - 页码, 从 1 计
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出图片路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - format?: `'png'` \| `'jpeg'` \| `'jpg'` \| `'webp'`;
    - quality?: [number](dataTypes#number);
    - dpi?: [number](dataTypes#number);
    - scale?: [number](dataTypes#number);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
    - transparent?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
- }} - 渲染选项
- <ins>**returns**</ins> { [PdfRenderResult](#pdfrenderresult) } - `{ path, width, height, format, sizeBytes }`

把一页渲染并编码为图片文件, 不经过脚本的内存. `format` 默认 `'png'`; `quality` 为 1 至 100 (默认 90), 用于 `'jpeg'` 与 `'webp'`. 尺寸与背景选项同 [render](#m-render). 默认输出的扩展名为 `png`, `jpg` 或 `webp`.

```js
let r = pdf.renderToFile('./report.pdf', 2, './page-2.jpg', { format: 'jpeg', dpi: 200 });
console.log(r.path, r.width + 'x' + r.height, r.sizeBytes);
```

## [m] renderToFileAsync

### pdf.renderToFileAsync(path, page, output?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **page** { [number](dataTypes#number) } - 页码
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出图片路径
- **[ options ]** {{ format?: `'png'` \| `'jpeg'` \| `'jpg'` \| `'webp'`; quality?: [number](dataTypes#number); dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string) }} - 渲染选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfRenderResult](#pdfrenderresult)&gt; }

## [m] images

### pdf.images(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); password?: [string](dataTypes#string) }} - 范围与密码
- <ins>**returns**</ins> { [PdfImageInfo](#pdfimageinfo)[[]](dataTypes#array) } - 图片清单

列出页面中绘制的图片, 不写出文件. 每页的图片按首次绘制的顺序排列 (同一图片在一页中只列一次, 表单中的图片也包括在内; 内联图片每次出现都列出). 字段见 [PdfImageInfo](#pdfimageinfo), 其中 `index` 为页内序号, 从 0 计.

```js
let list = pdf.images('./catalog.pdf', { pages: '1-5' });
list.forEach(i => console.log(i.page, i.index, i.width + 'x' + i.height, i.format));
```

## [m] imagesAsync

### pdf.imagesAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); password?: [string](dataTypes#string) }} - 范围与密码
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfImageInfo](#pdfimageinfo)[[]](dataTypes#array)&gt; }

## [m] extractImages

### pdf.extractImages(path, outputDir?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - namePattern?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
    - password?: [string](dataTypes#string);
- }} - 导出选项
- <ins>**returns**</ins> { [PdfPaths](#pdfpaths) } - `{ paths, warnings, warningCodes }`

把 [images](#m-images) 列出的图片写入输出目录, 每张一个文件. 以 JPEG (`DCTDecode`) 存储的图片原样写出为 `.jpg`, 其他图片解码后无损编码为 `.png`. `namePattern` 默认 `'{name}-p{page}-{index}'`, 其中 `{index}` 为页内序号加 1 (从 1 计), 规则见 [路径与输出](#路径与输出). 超过 16,000,000 像素的图片失败于 `LIMIT_EXCEEDED`, 无法解码的编码 (如 JPEG 2000) 失败于 `UNSUPPORTED`; 任一图片失败时整个调用失败, 已写出的文件被删除.

```js
let r = pdf.extractImages('./catalog.pdf', './catalog-images', { pages: '2-3', namePattern: 'img-{page}-{index}' });
console.log(r.paths.length, r.paths[0]); // ./catalog-images/img-2-1.jpg
```

## [m] extractImagesAsync

### pdf.extractImagesAsync(path, outputDir?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); namePattern?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 导出选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfPaths](#pdfpaths)&gt; }

## [m] merge

### pdf.merge(inputs, output?, options?)

**`6.8.1`**

- **inputs** { [string](dataTypes#string)[[]](dataTypes#array) } - 输入 PDF 路径, 1 至 1000 个
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - outline?: `'merge'` \| `'none'`;
    - passwords?: ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array);
    - displayNames?: ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array);
    - onProgress?: [Function](dataTypes#function);
- }} - 合并选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

按顺序合并多个 PDF. 只有一个输入时写出它的规范化副本.

- `outline` 为 `'merge'` (默认) 时, 结果的目录为每个输入建一个书签项, 指向该输入的第一页, 输入原有的目录放在其下; 为 `'none'` 时不保留目录.
- `passwords` 每个输入一项, `null` 表示该输入没有密码. 加密的输入须用所有者密码, 见 [加密文档与密码](#加密文档与密码).
- `displayNames` 每个输入一项, 为该输入书签项的标题; `null` 项为该输入的文件名 (去掉 `.pdf`), 空白项回退为该输入的文档标题, 文档没有标题时为 `Document <n>` (从 1 计). 不写此选项时各项都取文件名; 这些文件名使选项超过大小上限时被省略, 标题改为文档标题.
- `passwords` 或 `displayNames` 的项数与输入个数不同时失败于 `INVALID_ARGUMENT`; 脚本给出的 `displayNames` 使选项超过大小上限 (约 63 KiB) 时失败于 `LIMIT_EXCEEDED`.

```js
let r = pdf.merge(['./cover.pdf', './body.pdf', './appendix.pdf'], './book.pdf', {
    displayNames: ['封面', null, '附录'],
});
console.log(r.path, r.pageCount);
```

## [m] mergeAsync

### pdf.mergeAsync(inputs, output?, options?)

**`6.8.1`** **`Async`**

- **inputs** { [string](dataTypes#string)[[]](dataTypes#array) } - 输入 PDF 路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ outline?: `'merge'` \| `'none'`; passwords?: ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array); displayNames?: ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array); onProgress?: [Function](dataTypes#function) }} - 合并选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] split

### pdf.split(path, outputDir?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录, 省略时使用 [默认输出](#路径与输出)
- **options** {{
    - ranges?: ([string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array))[[]](dataTypes#array);
    - every?: [number](dataTypes#number);
    - namePattern?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
    - password?: [string](dataTypes#string);
- }} - 拆分选项
- <ins>**returns**</ins> { [PdfPaths](#pdfpaths) } - `{ paths, warnings, warningCodes }`

把文档拆分为多个 PDF 写入输出目录. `ranges` 与 `every` 必须且只能给出一个: `ranges` 每项为一个部分的 [页码范围](#页码与页码范围) (1 至 1000 项), `every` 为每个部分的页数. 部分数超过 1000 时失败于 `LIMIT_EXCEEDED`. `namePattern` 默认 `'{name}-{index}'`, `{index}` 为部分的序号 (从 1 计), `{page}` 展开为空, 规则见 [路径与输出](#路径与输出).

```js
let r = pdf.split('./book.pdf', './chapters', { ranges: ['1-12', '13-30', '31-'] });
console.log(r.paths); // ['./chapters/book-1.pdf', './chapters/book-2.pdf', './chapters/book-3.pdf']
pdf.split('./scan.pdf', { every: 2 }); // 默认输出目录.
```

## [m] splitAsync

### pdf.splitAsync(path, outputDir?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录
- **options** {{ ranges?: [Array](dataTypes#array); every?: [number](dataTypes#number); namePattern?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 拆分选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfPaths](#pdfpaths)&gt; }

## [m] extract

### pdf.extract(path, pages, options?)

**`6.8.1`** **`Overload 1/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要保留的 [页码范围](#页码与页码范围)
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

只保留 `pages` 中的页, 写到 [默认输出](#路径与输出).

```js
console.log(pdf.extract('./report.pdf', '1-3,5').path);
```

### pdf.extract(path, output, pages, options?)

**`6.8.1`** **`Overload 2/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, `null` 表示默认输出
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要保留的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) }

只保留 `pages` 中的页, 写到 `output`. 由于页码范围也可以是字符串, 第二个参数为字符串时, 只有其后还有一个不是对象也不是 `null` 的参数, 它才被当作输出; 因此 `pdf.extract(path, '1-3')` 与 `pdf.extract(path, '1-3', { password })` 中的 `'1-3'` 都是页码范围.

```js
pdf.extract('./report.pdf', './summary.pdf', '1-2');
```

## [m] extractAsync

### pdf.extractAsync(path, pages, options?)

**`6.8.1`** **`Async`** **`Overload 1/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要保留的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

### pdf.extractAsync(path, output, pages, options?)

**`6.8.1`** **`Async`** **`Overload 2/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要保留的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] delete

### pdf.delete(path, pages, options?)

**`6.8.1`** **`Overload 1/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要删除的 [页码范围](#页码与页码范围)
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

删除 `pages` 中的页, 写到 [默认输出](#路径与输出). 删除全部页时失败于 `INVALID_ARGUMENT`.

```js
console.log(pdf.delete('./scan.pdf', [2, 4]).pageCount);
```

### pdf.delete(path, output, pages, options?)

**`6.8.1`** **`Overload 2/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, `null` 表示默认输出
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要删除的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) }

删除 `pages` 中的页, 写到 `output`. 第二个参数为字符串时的判断同 [extract](#m-extract).

```js
pdf.delete('./scan.pdf', './scan.pdf', '1'); // 删除封面页并写回原文件.
```

## [m] deleteAsync

### pdf.deleteAsync(path, pages, options?)

**`6.8.1`** **`Async`** **`Overload 1/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要删除的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

### pdf.deleteAsync(path, output, pages, options?)

**`6.8.1`** **`Async`** **`Overload 2/2`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **output** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **pages** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) } - 要删除的页码范围
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] reorder

### pdf.reorder(path, output?, order, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **order** { [number](dataTypes#number)[[]](dataTypes#array) } - 新的页序, 为全部页码的一个排列
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

按 `order` 重排页面: 结果的第 i 页为原文档的第 `order[i - 1]` 页. `order` 不是全部页码的排列 (缺页, 重复或超出范围) 时失败于 `INVALID_ARGUMENT`.

```js
pdf.reorder('./slides.pdf', './slides-reversed.pdf', [4, 3, 2, 1]);
```

## [m] reorderAsync

### pdf.reorderAsync(path, output?, order, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **order** { [number](dataTypes#number)[[]](dataTypes#array) } - 新的页序
- **[ options ]** {{ onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] rotate

### pdf.rotate(path, output?, degrees, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **degrees** { [number](dataTypes#number) } - 顺时针旋转的角度, 90 的倍数, -36000 至 36000
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项, `pages` 默认全部页
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

把 `pages` 中的页顺时针旋转 `degrees` 度 (负数为逆时针), 在页面原有的旋转上叠加. 角度不是 90 的倍数时失败于 `INVALID_ARGUMENT`.

```js
pdf.rotate('./scan.pdf', 90, { pages: '2,4' });
pdf.rotate('./scan.pdf', './scan-fixed.pdf', -90);
```

## [m] rotateAsync

### pdf.rotateAsync(path, output?, degrees, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **degrees** { [number](dataTypes#number) } - 顺时针旋转的角度
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); onProgress?: [Function](dataTypes#function); password?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] fromImages

### pdf.fromImages(paths, output?, options?)

**`6.8.1`**

- **paths** { [string](dataTypes#string)[[]](dataTypes#array) } - 图片路径, 1 至 1000 个
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - pageSize?: `'fit'` \| `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array);
    - margin?: [number](dataTypes#number);
    - fit?: `'contain'` \| `'cover'`;
    - orientation?: `'auto'` \| `'portrait'` \| `'landscape'`;
    - quality?: [number](dataTypes#number) | `'lossless'`;
    - onProgress?: [Function](dataTypes#function);
- }} - 版式选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

每张图片生成一页, 顺序同 `paths`. 图片为 Android 能解码的格式 (如 JPEG, PNG, WebP), 每张至多 64 MiB; 无法解码的输入失败于 `INVALID_PDF`.

- `pageSize`: `'fit'` (默认) 使页面尺寸等于图片尺寸; `'A4'` 与 `'Letter'` (不区分大小写) 为标准纸张; 也可为 `[宽, 高]` (磅, 1 至 14400).
- `margin`: 页边距 (磅, 0 至 10000), 默认 0.
- `fit`: 图片在版心中的缩放方式, `'contain'` (默认) 完整显示, `'cover'` 铺满版心并裁去超出部分.
- `orientation`: 固定纸张的方向, `'auto'` (默认) 跟随图片的横竖.
- `quality`: JPEG 图片原样嵌入, 不重新编码; 其他图片按 `quality` (1 至 100, 默认 90) 编码为 JPEG, 为 `'lossless'` 时无损嵌入.

超过 16,000,000 像素的图片降采样后嵌入, 页面仍按原尺寸排版, 并在 `warnings` 中说明.

```js
let shots = files.listDir('./shots', name => name.endsWith('.png')).sort().map(name => './shots/' + name);
let r = pdf.fromImages(shots, './shots.pdf', { pageSize: 'A4', margin: 24 });
console.log(r.pageCount, r.warnings);
```

## [m] fromImagesAsync

### pdf.fromImagesAsync(paths, output?, options?)

**`6.8.1`** **`Async`**

- **paths** { [string](dataTypes#string)[[]](dataTypes#array) } - 图片路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ pageSize?: `'fit'` \| `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array); margin?: [number](dataTypes#number); fit?: `'contain'` \| `'cover'`; orientation?: `'auto'` \| `'portrait'` \| `'landscape'`; quality?: [number](dataTypes#number) | `'lossless'`; onProgress?: [Function](dataTypes#function) }} - 版式选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] fromText

### pdf.fromText(text, output?, options?)

**`6.8.1`**

- **text** { [string](dataTypes#string) } - 正文, 可以为空字符串
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - pageSize?: `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array);
    - margin?: [number](dataTypes#number);
    - fontSize?: [number](dataTypes#number);
    - fontPath?: [string](dataTypes#string);
    - lineSpacing?: [number](dataTypes#number);
    - title?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 版式选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

把纯文本排版为 PDF, 自动换行与分页. 正文的 UTF-8 编码至多 16 MiB, 超出时失败于 `LIMIT_EXCEEDED`.

- `pageSize` 默认 `'A4'`; 给出 `'fit'` 时按 A4 处理并在 `warnings` 中说明; `[宽, 高]` 的每边为 1 至 14400 磅.
- `margin` 默认 36 磅, 0 至 10000; `fontSize` 默认 12 磅, 大于 0, 至多 1000; `lineSpacing` 为行距倍数, 默认 1, 大于 0, 至多 10.
- `fontPath` 为 TrueType 或 OpenType 字体文件的路径; 省略时使用系统默认字体, 中日韩等文字由系统字体回退显示.
- `title` 写入文档信息的标题.

```js
let r = pdf.fromText(files.read('./notes.txt'), './notes.pdf', { fontSize: 14, title: '读书笔记' });
console.log(r.pageCount);
```

## [m] fromTextAsync

### pdf.fromTextAsync(text, output?, options?)

**`6.8.1`** **`Async`**

- **text** { [string](dataTypes#string) } - 正文
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ pageSize?: `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array); margin?: [number](dataTypes#number); fontSize?: [number](dataTypes#number); fontPath?: [string](dataTypes#string); lineSpacing?: [number](dataTypes#number); title?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 版式选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] fromHtml

### pdf.fromHtml(htmlOrPath, output?, options?)

**`6.8.1`**

- **htmlOrPath** { [string](dataTypes#string) } - HTML 字符串, 或 HTML 文件的路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - pageSize?: `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array);
    - margin?: [number](dataTypes#number);
    - baseUrl?: [string](dataTypes#string);
    - timeout?: [number](dataTypes#number);
    - javaScript?: [boolean](dataTypes#boolean);
    - onProgress?: [Function](dataTypes#function);
- }} - 版式选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

在插件的 WebView 中排版 HTML 并打印为 PDF. 参数含 `<` 时视为 HTML, 否则视为文件路径; HTML 的 UTF-8 编码至多 16 MiB. 文档标题取页面的 `<title>`.

- `pageSize` 默认 `'A4'`, 给出 `'fit'` 时按 A4 处理并在 `warnings` 中说明; `[宽, 高]` 的每边为 1 至 14400 磅. `margin` 默认 36 磅, 0 至 10000.
- `javaScript` 默认 `true`, 为 `false` 时不执行页面中的脚本.
- `timeout` 为等待页面加载的毫秒数 (正整数), 超时失败于 `TIMEOUT`; 默认不限时.
- 插件不加载任何外部内容: `http`, `https`, `ftp` 与 `ws` 请求以空内容应答并计入 `warnings`, `file` 与 `content` URL 被禁用, 页面也不能导航到其他地址. 图片, 样式与字体等资源请以 `data:` URL 内嵌. `baseUrl` 只用于解析页面中的相对引用.
- 设备没有可用的 WebView 等原因使插件无法生成时失败于 `UNSUPPORTED`.

```js
let html = '<html><head><title>周报</title></head><body><h1>本周进度</h1><p>完成 3 项, 剩余 1 项.</p></body></html>';
let r = pdf.fromHtml(html, './weekly.pdf', { timeout: 30000, javaScript: false });
console.log(r.path, r.pageCount, r.warnings);
```

## [m] fromHtmlAsync

### pdf.fromHtmlAsync(htmlOrPath, output?, options?)

**`6.8.1`** **`Async`**

- **htmlOrPath** { [string](dataTypes#string) } - HTML 字符串或文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ pageSize?: `'A4'` \| `'Letter'` | [number](dataTypes#number)[[]](dataTypes#array); margin?: [number](dataTypes#number); baseUrl?: [string](dataTypes#string); timeout?: [number](dataTypes#number); javaScript?: [boolean](dataTypes#boolean); onProgress?: [Function](dataTypes#function) }} - 版式选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] encrypt

### pdf.encrypt(path, output?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **options** {{
    - userPassword?: [string](dataTypes#string);
    - ownerPassword?: [string](dataTypes#string);
    - permissions?: [string](dataTypes#string)[[]](dataTypes#array) | [Object](dataTypes#object);
    - keyLength?: `128` \| `256`;
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 加密选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

以 AES 加密文档. `userPassword` (打开文档所需的密码) 与 `ownerPassword` (所有者密码, 可解除限制) 至少给出一个, 各至多 127 个字符; `keyLength` 默认 256, 为 128 时使用 AES-128. 插件不支持 AES-256 (未声明 `crypto.aes256` 特性) 时 `keyLength: 256` 失败于 `UNSUPPORTED`.

- `permissions` 为用户密码打开时保留的权限: 权限名数组 (只授予所列权限), 或以权限名为键的布尔对象 (未列出的保持授予, `false` 撤销). 权限名为 `print`, `copy`, `modify`, `annotate`, `fillForms`, `extractForAccessibility`, `assemble`, `printHighQuality`, 未知名称失败于 `INVALID_ARGUMENT`. 省略时授予全部权限.
- 未给 `ownerPassword` 且撤销了权限时, 插件设置一个随机的所有者密码, 使权限生效, 并在 `warnings` 中说明; 此后无法解除这份文件的安全设置. 两个密码相同又撤销了权限时, 权限不起作用, `warnings` 同样说明.
- 输入已加密时用 `password` 打开, 且须以所有者身份打开, 否则失败于 `PERMISSION_DENIED`; 原有的加密设置被整体替换.

```js
pdf.encrypt('./contract.pdf', './contract-locked.pdf', {
    userPassword: '1234',
    ownerPassword: 'owner-secret',
    permissions: { copy: false, modify: false },
});
```

## [m] encryptAsync

### pdf.encryptAsync(path, output?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **options** {{ userPassword?: [string](dataTypes#string); ownerPassword?: [string](dataTypes#string); permissions?: [string](dataTypes#string)[[]](dataTypes#array) | [Object](dataTypes#object); keyLength?: `128` \| `256`; password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 加密选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] decrypt

### pdf.decrypt(path, output?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 解密选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

去掉文档的加密, 写出不加密的副本. 需要所有者密码: 只给用户密码时失败于 `PERMISSION_DENIED`. 输入未加密时原样另存, 并在 `warnings` 中说明.

```js
pdf.decrypt('./contract-locked.pdf', './contract-open.pdf', { password: 'owner-secret' });
```

## [m] decryptAsync

### pdf.decryptAsync(path, output?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 解密选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] forms

### pdf.forms(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [PdfFormField](#pdfformfield)[[]](dataTypes#array) } - 表单字段

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

列出文档的表单 (AcroForm) 字段, 没有表单时返回空数组. 每项见 [PdfFormField](#pdfformfield), 各类型的取值见 [表单](#表单). 字段很多时 AutoJs6 分批读取后合并, 总是返回全部字段.

```js
pdf.forms('./application.pdf').forEach(f => console.log(f.name, f.type, f.required, JSON.stringify(f.value)));
```

## [m] formsAsync

### pdf.formsAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ password?: [string](dataTypes#string) }} - 打开选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfFormField](#pdfformfield)[[]](dataTypes#array)&gt; }

## [m] fillForm

### pdf.fillForm(path, output?, values, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **values** { [Object](dataTypes#object) } - 以字段名为键的值, 见 [表单](#表单)
- **[ options ]** {{
    - flatten?: [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array);
    - ignoreMissing?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 填写选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes, filled }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

按字段名填写表单并写出副本, 结果的 `filled` 为填写的字段数. 各类型接受的值, `null` 的含义, 外观, XFA 与签名的处理见 [表单](#表单).

- `flatten`: `true` 扁平化全部字段, 字段名数组只扁平化所列字段; 扁平化的字段不能再修改.
- `ignoreMissing`: 为 `true` 时, 文档中没有的字段名只在 `warnings` 中说明, 不使调用失败.
- `values` 的字段名不能为 `onProgress` (会被当作进度回调).

```js
let result = pdf.fillForm('./application.pdf', {
    'applicant.name': '张三',
    'applicant.agree': true,
});
console.log(result.path, result.filled);
```

## [m] fillFormAsync

### pdf.fillFormAsync(path, output?, values, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **values** { [Object](dataTypes#object) } - 以字段名为键的值
- **[ options ]** {{ flatten?: [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array); ignoreMissing?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 填写选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] watermark

### pdf.watermark(path, output?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **options** {{
    - text?: [string](dataTypes#string);
    - image?: [string](dataTypes#string);
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - position?: [string](dataTypes#string) | [number](dataTypes#number)[[]](dataTypes#array);
    - offsetX?: [number](dataTypes#number);
    - offsetY?: [number](dataTypes#number);
    - rotation?: [number](dataTypes#number);
    - opacity?: [number](dataTypes#number);
    - tile?: [boolean](dataTypes#boolean);
    - gapX?: [number](dataTypes#number);
    - gapY?: [number](dataTypes#number);
    - layer?: `'over'` \| `'under'`;
    - margin?: [number](dataTypes#number);
    - fontSize?: [number](dataTypes#number);
    - color?: [string](dataTypes#string);
    - bold?: [boolean](dataTypes#boolean);
    - italic?: [boolean](dataTypes#boolean);
    - fontPath?: [string](dataTypes#string);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
    - scale?: [number](dataTypes#number);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 水印选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

在页面上加一个文字或图片水印并写出副本. `text` 与 `image` 必须给出其中之一. 文字的键 (`fontSize`, `color`, `bold`, `italic`, `fontPath`) 只用于文字水印, 图片的键 (`width`, `height`, `scale`) 只用于图片水印, 用错时失败于 `INVALID_ARGUMENT`.

默认位于页面中央, 不透明度 0.3; 文字水印逆时针旋转 45 度, 为灰色, 字号使最宽的一行为页面宽度的一半; 图片水印不旋转. 各键的含义见 [水印与页码](#水印与页码).

```js
pdf.watermark('./contract.pdf', './contract-copy.pdf', { text: '副本 {date}', opacity: 0.2, tile: true, gapX: 120, gapY: 160 });
pdf.watermark('./contract.pdf', null, { image: './seal.png', width: 120, position: 'bottom-right', pages: 1 });
```

## [m] watermarkAsync

### pdf.watermarkAsync(path, output?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **options** {{ text?: [string](dataTypes#string); image?: [string](dataTypes#string); pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); position?: [string](dataTypes#string) | [number](dataTypes#number)[[]](dataTypes#array); offsetX?: [number](dataTypes#number); offsetY?: [number](dataTypes#number); rotation?: [number](dataTypes#number); opacity?: [number](dataTypes#number); tile?: [boolean](dataTypes#boolean); gapX?: [number](dataTypes#number); gapY?: [number](dataTypes#number); layer?: `'over'` \| `'under'`; margin?: [number](dataTypes#number); fontSize?: [number](dataTypes#number); color?: [string](dataTypes#string); bold?: [boolean](dataTypes#boolean); italic?: [boolean](dataTypes#boolean); fontPath?: [string](dataTypes#string); width?: [number](dataTypes#number); height?: [number](dataTypes#number); scale?: [number](dataTypes#number); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 水印选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] stamp

### pdf.stamp(path, output?, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **options** {{
    - pageNumbers?: [boolean](dataTypes#boolean) | [Object](dataTypes#object);
    - header?: [string](dataTypes#string) | [Object](dataTypes#object);
    - footer?: [string](dataTypes#string) | [Object](dataTypes#object);
    - items?: [Object](dataTypes#object)[[]](dataTypes#array);
    - fontSize?: [number](dataTypes#number);
    - color?: [string](dataTypes#string);
    - margin?: [number](dataTypes#number);
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - fontPath?: [string](dataTypes#string);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 印章选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

加页码, 页眉, 页脚与文字或图片印章并写出副本. 至少要给出 `pageNumbers`, `header`, `footer` 与非空 `items` 中的一项; `items` 至多 64 个, 其中图片至多 16 个.

- `pageNumbers`: `true` 在每页底部居中加 `{page} / {total}`; 对象可指定 `format`, `position`, `start` (第一页显示的数字) 与样式.
- `header` / `footer`: 字符串居中显示, 对象可分别给出 `left`, `center` 与 `right`.
- 顶层的 `fontSize` (默认 10), `color`, `margin` 与 `pages` 是页码, 页眉与页脚的默认值, 不作用于 `items`. `fontPath` 用于本次调用的全部文字.

各键的详细含义见 [水印与页码](#水印与页码).

```js
pdf.stamp('./report.pdf', './report-numbered.pdf', {
    pageNumbers: { pages: '2-', start: 1 },
    footer: { left: '{name}', right: '{date}', fontSize: 8 },
});
```

## [m] stampAsync

### pdf.stampAsync(path, output?, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **options** {{ pageNumbers?: [boolean](dataTypes#boolean) | [Object](dataTypes#object); header?: [string](dataTypes#string) | [Object](dataTypes#object); footer?: [string](dataTypes#string) | [Object](dataTypes#object); items?: [Object](dataTypes#object)[[]](dataTypes#array); fontSize?: [number](dataTypes#number); color?: [string](dataTypes#string); margin?: [number](dataTypes#number); pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); fontPath?: [string](dataTypes#string); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 印章选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] addTextLayer

### pdf.addTextLayer(path, output?, layers, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **layers** { [Object](dataTypes#object)[[]](dataTypes#array) } - 各页的文字与位置, 见 [可搜索 PDF](#可搜索-pdf)
- **[ options ]** {{ force?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写入选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes, layerPages, skippedPages, lines }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

把已有的识别结果写为不可见的文本层并写出副本, 页面外观不变, 文字可以搜索与选中. `layers` 的每项为 `{ page, width, height, lines }`, `lines` 的每项为 `{ text, bounds }`, `bounds` 是行在 `width` x `height` 图像中的像素区域. 已有文字的页默认跳过 (计入 `skippedPages`), `force: true` 时照写. `layers` 可以是空数组, 此时照常写出副本.

结果的 `layerPages` 为写入的页数, `lines` 为写入的行数. 限制见 [可搜索 PDF](#可搜索-pdf).

```js
pdf.addTextLayer('./scanned.pdf', './scanned-text.pdf', [{
    page: 1, width: 2480, height: 3508,
    lines: [{ text: '第一行文字', bounds: [200, 300, 1400, 360] }],
}]);
```

## [m] addTextLayerAsync

### pdf.addTextLayerAsync(path, output?, layers, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **layers** { [Object](dataTypes#object)[[]](dataTypes#array) } - 各页的文字与位置
- **[ options ]** {{ force?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写入选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] compress

### pdf.compress(path, output?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - preset?: `'low'` \| `'medium'` \| `'high'`;
    - imageDpi?: [number](dataTypes#number);
    - imageQuality?: [number](dataTypes#number);
    - removeMetadata?: [boolean](dataTypes#boolean);
    - objectStreams?: [boolean](dataTypes#boolean);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 压缩选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes, sourceBytes, images, objectStreams }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

降低图片分辨率, 压缩数据流并写出副本. 预设 `preset` 默认 `'medium'` (150 dpi, 质量 75), `imageDpi` (36 至 1200) 与 `imageQuality` (1 至 100) 优先于预设. 处理的规则与跳过的图片见 [压缩](#压缩).

结果的 `sourceBytes` 为源文件大小, `images` 为 `{ total, recompressed, skipped }` (图片总数, 重新编码与跳过的数目), `objectStreams` 表示是否以对象流写出. 输出不比源文件小时照样写出, `warnings` 中有说明.

```js
let result = pdf.compress('./photos.pdf', { preset: 'low', removeMetadata: true });
console.log(result.sourceBytes, result.sizeBytes, result.images.recompressed);
```

## [m] compressAsync

### pdf.compressAsync(path, output?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ preset?: `'low'` \| `'medium'` \| `'high'`; imageDpi?: [number](dataTypes#number); imageQuality?: [number](dataTypes#number); removeMetadata?: [boolean](dataTypes#boolean); objectStreams?: [boolean](dataTypes#boolean); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 压缩选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] setInfo

### pdf.setInfo(path, output?, info, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **info** {{ title?: [string](dataTypes#string) | [null](dataTypes#null); author?: [string](dataTypes#string) | [null](dataTypes#null); subject?: [string](dataTypes#string) | [null](dataTypes#null); keywords?: [string](dataTypes#string) | [null](dataTypes#null); creator?: [string](dataTypes#string) | [null](dataTypes#null) }} - 要修改的文档信息
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写出选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

修改文档信息并写出副本. 值为 `null` 时删除该项, 未给出的键保持不变, 其他键失败于 `INVALID_ARGUMENT`; 每个值至多 32,767 个字符. `producer` 与修改日期由插件设置. 文档带有 XMP 元数据时同步修改, 见 [文档属性](#文档属性).

```js
pdf.setInfo('./report.pdf', './report.pdf', { title: '季度报告', subject: null });
```

## [m] setInfoAsync

### pdf.setInfoAsync(path, output?, info, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **info** {{ title?: [string](dataTypes#string) | [null](dataTypes#null); author?: [string](dataTypes#string) | [null](dataTypes#null); subject?: [string](dataTypes#string) | [null](dataTypes#null); keywords?: [string](dataTypes#string) | [null](dataTypes#null); creator?: [string](dataTypes#string) | [null](dataTypes#null) }} - 要修改的文档信息
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写出选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] setOutline

### pdf.setOutline(path, output?, items, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **items** { [PdfOutlineItem](#pdfoutlineitem)[[]](dataTypes#array) | [null](dataTypes#null) } - 新的目录树, 空数组或 `null` 删除目录
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写出选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

以 `items` 整体替换文档的目录 (书签) 并写出副本. 每项为 `{ title, page, children }`, 与 [outline](#m-outline) 的返回值形状相同 (`level` 被忽略); `page` 为 `null`, `0` 或省略时该项没有目标页. 至多 10,000 项, 深度至多 32 层. 只有两个参数时 `pdf.setOutline(path, null)` 的 `null` 是 `items`.

```js
pdf.setOutline('./manual.pdf', './manual.pdf', [
    { title: '第一章', page: 1, children: [{ title: '1.1 安装', page: 2 }] },
    { title: '第二章', page: 9 },
]);
```

## [m] setOutlineAsync

### pdf.setOutlineAsync(path, output?, items, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **items** { [PdfOutlineItem](#pdfoutlineitem)[[]](dataTypes#array) | [null](dataTypes#null) } - 新的目录树
- **[ options ]** {{ password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 写出选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }

## [m] makeSearchable

### pdf.makeSearchable(path, output?, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](#路径与输出)
- **[ options ]** {{
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - force?: [boolean](dataTypes#boolean);
    - ocrDpi?: [number](dataTypes#number);
    - ocrOptions?: [Object](dataTypes#object);
    - password?: [string](dataTypes#string);
    - onProgress?: [Function](dataTypes#function);
- }} - 识别选项
- <ins>**returns**</ins> { [PdfResult](#pdfresult) } - `{ path, pageCount, sizeBytes, warnings, warningCodes, ocrPages, layerPages, skippedPages, lines }`

需要 3-Paper PDF 1.1.0 及以上版本, 见 [插件版本](#插件版本).

用已安装的 OCR 插件识别扫描页, 写入不可见的文本层并写出副本. 默认只识别没有文字的页, `force: true` 识别范围内的每一页. `ocrDpi` 默认 300 (1 至 2400), `ocrOptions` 与 [text](#m-text) 的同名选项相同. 没有可用的 OCR 引擎时失败于 `OCR_UNAVAILABLE`.

结果的 `ocrPages` 为识别的页数, `layerPages` 为写入文本层的页数, `skippedPages` 为因已有文字跳过的页数, `lines` 为写入的行数. 详见 [可搜索 PDF](#可搜索-pdf).

```js
let result = pdf.makeSearchable('./scanned.pdf', { onProgress: p => console.log(p.stage, p.percent + '%') });
console.log(result.path, result.ocrPages, result.lines);
```

## [m] makeSearchableAsync

### pdf.makeSearchableAsync(path, output?, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); force?: [boolean](dataTypes#boolean); ocrDpi?: [number](dataTypes#number); ocrOptions?: [Object](dataTypes#object); password?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 识别选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](#pdfresult)&gt; }
## [m] view

### pdf.view(path, options?)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{
    - page?: [number](dataTypes#number);
    - search?: [string](dataTypes#string);
    - password?: [string](dataTypes#string);
- }} - 查看选项
- <ins>**returns**</ins> { [PdfViewSession](pdfViewSessionType) } - 查看器会话

打开插件的查看器显示文档, 返回 [PdfViewSession](pdfViewSessionType). `page` 为起始页 (默认第 1 页, 超出范围时失败于 `PAGE_OUT_OF_RANGE`), `search` 为打开后立即搜索并高亮的关键词 (1 至 256 个字符). 翻页以 `page` 事件在脚本线程到达, 会话结束时收到 `close` 事件; 会话打开期间脚本保持运行.

查看器由 AutoJs6 启动, 需要 AutoJs6 处于前台 (有可见的界面, 系统为 Android 10 以下, 或 AutoJs6 有悬浮窗权限), 否则失败于 `UI_REQUIRES_FOREGROUND`. 查看器无法打开时直接抛出, 例如启动失败为 `PLUGIN_UNAVAILABLE`. 查看器同时只显示一个会话: 之后的 `view` (无论来自哪个脚本) 使之前的会话以 `replaced` 结束. 事件, 方法与关闭原因见 [PdfViewSession](pdfViewSessionType).

```js
let session = pdf.view('./manual.pdf', { page: 3, search: 'battery' });
session.on('page', e => console.log('page', e.page, '/', e.pageCount));
session.on('close', e => console.log('closed:', e.reason));
```

## [m] viewAsync

### pdf.viewAsync(path, options?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - PDF 文件路径
- **[ options ]** {{ page?: [number](dataTypes#number); search?: [string](dataTypes#string); password?: [string](dataTypes#string) }} - 查看选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfViewSession](pdfViewSessionType)&gt; }

## [m] isAvailable

### pdf.isAvailable()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有兼容且已启用的 3-Paper PDF 插件

探测插件. 插件缺失, 被禁用或不兼容时返回 `false`, 不抛出异常.

```js
if (!pdf.isAvailable()) {
    toastLog('请在插件中心安装并启用 3-Paper PDF');
    exit();
}
```

## [m] isAvailableAsync

### pdf.isAvailableAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[boolean](dataTypes#boolean)&gt; }

## [C] PdfError

### new pdf.PdfError(message, code?, cause?)

**`6.8.1`**

- **message** { [string](dataTypes#string) } - 错误消息
- **[ code = `'INTERNAL'` ]** { [string](dataTypes#string) } - 错误代码
- **[ cause ]** { [any](dataTypes#any) } - 原因
- <ins>**returns**</ins> { [PdfError](#c-pdferror) }

PDF 模块抛出的所有错误 (含 Promise 的拒绝原因) 都是 `name` 为 `'PdfError'` 的 JavaScript [Error](exceptions#error-对象), 可用 `instanceof pdf.PdfError` 判断. `message` 与 `cause` 不可枚举, `JSON.stringify` 只输出 `code`. 底层有 Java 异常时, `cause` 为它的文本. 脚本也可自行构造, 不带 `new` 调用时效果相同.

```js
try {
    pdf.info('./missing.pdf');
} catch (e) {
    if (e instanceof pdf.PdfError) {
        console.log(e.code); // FILE_NOT_FOUND
        console.log(e.toString()); // PdfError [FILE_NOT_FOUND]: ...
    }
}
```

## [p#] name

**`6.8.1`**

- { `'PdfError'` }

## [p#] code

**`6.8.1`**

- { [string](dataTypes#string) }

错误代码:

| code | 含义 |
| --- | --- |
| PLUGIN_UNAVAILABLE | 未安装 3-Paper PDF, 绑定失败, 查看器无法启动, 或插件进程在调用期间退出 |
| PLUGIN_DISABLED | 插件已安装但在插件中心被禁用 |
| PLUGIN_INCOMPATIBLE | 插件身份, 契约版本或要求的 AutoJs6 版本不匹配 |
| INVALID_ARGUMENT | 参数形态, 个数或取值不合法, 未知的选项键, 输出是目录, 名称模板重名, 或同步形态在 UI 线程调用 |
| FILE_NOT_FOUND | 输入文件不存在 |
| INVALID_PDF | 不是 PDF 或文件已损坏, 或 [fromImages](#m-fromimages) 的输入不是可解码的图片 |
| PASSWORD_REQUIRED | 文档已加密而未给密码 |
| WRONG_PASSWORD | 密码错误 |
| PERMISSION_DENIED | 操作需要所有者密码 (页面操作, 插件 1.1.0 的写出方法, [encrypt](#m-encrypt) 与 [decrypt](#m-decrypt) 的加密输入) |
| PAGE_OUT_OF_RANGE | 页码超出文档页数 |
| LIMIT_EXCEEDED | 超出 [限制](#限制) 中的任一上限, 或位图内存不足 |
| SESSION_CLOSED | 文档或查看器会话已关闭, 或脚本正在退出 |
| UI_REQUIRES_FOREGROUND | [view](#m-view) 时 AutoJs6 不在前台 |
| OCR_UNAVAILABLE | [text](#m-text) 或 [makeSearchable](#m-makesearchable) 需要识别的页没有可用的 OCR 引擎 |
| STORAGE_PERMISSION_DENIED | 插件缺少存储权限 (只出现在插件自己的界面, 脚本调用不会遇到) |
| CANCELLED | 调用被 `cancel()`, 停止脚本或 `onProgress` 抛出的错误取消 |
| TIMEOUT | [fromHtml](#m-fromhtml) 的页面加载超过 `timeout` |
| UNSUPPORTED | 插件或设备不支持该操作, 例如插件为 1.0.x 时调用 1.1.0 的方法 (见 [插件版本](#插件版本)), 没有 WebView, 不支持 AES-256, 图片编码无法解码, 或填写动态 XFA 表单 |
| IO_ERROR | 文件读写失败, 或无法创建输出目录 |
| INTERNAL | 其他未归类错误 |

AutoJs6 先检查输入文件, 再判断插件是否可用: 输入文件不存在时先报 `FILE_NOT_FOUND` (输入是目录时为 `INVALID_ARGUMENT`, 无法读取时为 `IO_ERROR`), 即使插件同时缺失, 被禁用或不兼容; 输入文件可以读取后才报 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE`. 不读取输入文件的方法 (如 [fromText](#m-fromtext)) 直接报插件可用性的代码. 要单独判断插件是否可用, 使用 [pdf.isAvailable](#m-isavailable).

## [p#] cause

**`6.8.1`**

- { [string](dataTypes#string) | [undefined](dataTypes#undefined) }

底层失败的文本 (Java 异常的类名与消息), 没有时不存在. 不可枚举.

## [m#] toString

### pdfError.toString()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string) } - 形如 `PdfError [CODE]: message`

## 返回对象

### PdfInfo

[pdf.info](#m-info) 与 [PdfDocument#info](pdfDocumentType#m-info) 的返回值.

- **pageCount** { [number](dataTypes#number) } - 页数
- **pages** {{ width: [number](dataTypes#number); height: [number](dataTypes#number); rotation: [number](dataTypes#number) }[[]](dataTypes#array)} - 各页的宽与高 (磅, 1/72 英寸) 及旋转角度 (0, 90, 180 或 270)
- **title** / **author** / **subject** / **keywords** / **creator** / **producer** { [string](dataTypes#string) | [null](dataTypes#null) } - 文档信息, 缺失时为 `null`
- **creationDate** / **modificationDate** { [string](dataTypes#string) | [null](dataTypes#null) } - 带时区偏移的 ISO 8601 日期时间, 缺失时为 `null`
- **version** { [string](dataTypes#string) | [null](dataTypes#null) } - PDF 版本, 如 `'1.7'`
- **encrypted** { [boolean](dataTypes#boolean) } - 是否加密
- **permissions** { [Object](dataTypes#object) } - 当前打开身份拥有的权限, 键为 `print`, `copy`, `modify`, `annotate`, `fillForms`, `extractForAccessibility`, `assemble`, `printHighQuality`, 值为布尔值; 未加密或以所有者密码打开时全部为 `true`
- **sizeBytes** { [number](dataTypes#number) | [null](dataTypes#null) } - 文件大小 (字节)
- **formFieldCount** { [number](dataTypes#number) } - 表单字段数 (单选按钮组算一个), 插件 1.1.0 起返回
- **xfa** { `'static'` \| `'dynamic'` } - 表单为 XFA 表单时的类型, 不是时不存在; 插件 1.1.0 起返回

### PdfOutlineItem

[outline](#m-outline) 的返回值, 也可以作为 [setOutline](#m-setoutline) 的 `items` (此时 `level` 被忽略).

- **title** { [string](dataTypes#string) } - 书签标题
- **page** { [number](dataTypes#number) | [null](dataTypes#null) } - 目标页码, 书签没有页目标时为 `null`
- **level** { [number](dataTypes#number) } - 层级, 顶层为 0
- **children** { [PdfOutlineItem](#pdfoutlineitem)[[]](dataTypes#array) } - 子书签

### PdfFormField

[forms](#m-forms) 与 [PdfDocument#forms](pdfDocumentType#m-forms) 返回的表单字段, 取值规则见 [表单](#表单).

- **name** { [string](dataTypes#string) } - 全限定名, 即 [fillForm](#m-fillform) 使用的字段名
- **type** { `'text'` \| `'checkbox'` \| `'radio'` \| `'combo'` \| `'list'` \| `'button'` \| `'signature'` } - 类型
- **value** / **defaultValue** { [string](dataTypes#string) | [boolean](dataTypes#boolean) | [string](dataTypes#string)[[]](dataTypes#array) | [null](dataTypes#null) } - 当前值与默认值: 文字字段, 单选按钮组与下拉框为字符串, 复选框为布尔值, 列表为字符串数组, 没有值时为 `null` (复选框为 `false`)
- **options** {{ value: [string](dataTypes#string); label: [string](dataTypes#string) }[[]](dataTypes#array)} - 单选按钮组, 下拉框与列表的选项, 其他类型不存在; 没有显示文字的选项 `label` 与 `value` 相同
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 字段的替代名称 (阅读器中的提示文字), 没有时为 `null`
- **readOnly** / **required** { [boolean](dataTypes#boolean) } - 是否只读, 是否标记为必填
- **multiline** / **password** { [boolean](dataTypes#boolean) } - 是否多行, 是否为密码字段, 只在文字字段存在
- **maxLength** { [number](dataTypes#number) | [null](dataTypes#null) } - 最大长度 (字符数), 没有限制时为 `null`, 只在文字字段存在
- **multiSelect** { [boolean](dataTypes#boolean) } - 是否可多选, 只在列表存在
- **signed** { [boolean](dataTypes#boolean) } - 是否已签名, 只在签名字段存在
- **page** { [number](dataTypes#number) | [null](dataTypes#null) } - 第一个控件所在的页码, 没有挂在页面上的控件时为 `null`
- **rect** { [number](dataTypes#number)[[]](dataTypes#array) | [null](dataTypes#null) } - 第一个控件的区域 `[left, top, right, bottom]`, 坐标与 [PdfSearchHit](#pdfsearchhit) 相同, 没有时为 `null`
- **widgets** {{ page: [number](dataTypes#number); rect: [number](dataTypes#number)[[]](dataTypes#array) | [null](dataTypes#null) }[[]](dataTypes#array)} - 字段的全部控件, 同一字段可以出现在多页

### PdfSearchHit

- **page** { [number](dataTypes#number) } - 页码
- **rect** { [number](dataTypes#number)[[]](dataTypes#array) } - 命中区域 `[left, top, right, bottom]`, 为 `rects` 的并集
- **rects** { [number](dataTypes#number)[[]](dataTypes#array)[[]](dataTypes#array) } - 命中的各部分 (跨行的命中有多个矩形)
- **context** { [string](dataTypes#string) } - 命中前后的文字

矩形以磅为单位, 从页面显示时 (旋转之后) 的左上角起算. 按 `dpi` 渲染的图像中, 像素坐标为磅值乘以 `dpi / 72`.

### PdfImageInfo

- **page** { [number](dataTypes#number) } - 页码
- **index** { [number](dataTypes#number) } - 页内序号, 从 0 计
- **width** / **height** { [number](dataTypes#number) } - 图片的像素尺寸
- **format** { `'jpeg'` \| `'png'` } - [extractImages](#m-extractimages) 写出的格式

### PdfResult

写出 PDF 的方法的返回值.

- **path** { [string](dataTypes#string) } - 输出文件路径
- **pageCount** { [number](dataTypes#number) } - 输出的页数
- **sizeBytes** { [number](dataTypes#number) | [null](dataTypes#null) } - 输出文件大小 (字节)
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 跳过或替换了某些内容时的说明 (英文), 没有时为空数组
- **warningCodes** { ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array) } - 与 `warnings` 等长, 每条说明的固定代码, 没有代码 (如插件为 1.0.x) 时为 `null`, 见 [提示代码](#提示代码)

部分方法的结果另有以下属性:

- **filled** { [number](dataTypes#number) } - [fillForm](#m-fillform) 填写的字段数
- **ocrPages** { [number](dataTypes#number) } - [makeSearchable](#m-makesearchable) 识别的页数, 含识别后没有文字的页
- **layerPages** / **skippedPages** / **lines** { [number](dataTypes#number) } - [addTextLayer](#m-addtextlayer) 与 [makeSearchable](#m-makesearchable) 写入文本层的页数, 因已有文字跳过的页数与写入的行数
- **sourceBytes** { [number](dataTypes#number) | [null](dataTypes#null) } - [compress](#m-compress) 的源文件大小 (字节)
- **images** {{ total: [number](dataTypes#number); recompressed: [number](dataTypes#number); skipped: [number](dataTypes#number) }} - [compress](#m-compress) 遇到的图片总数, 重新编码与跳过的数目
- **objectStreams** { [boolean](dataTypes#boolean) } - [compress](#m-compress) 是否以对象流写出

### PdfPaths

[split](#m-split) 与 [extractImages](#m-extractimages) 的返回值.

- **paths** { [string](dataTypes#string)[[]](dataTypes#array) } - 写出的文件路径, 按序号排列
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 说明 (英文), 没有时为空数组
- **warningCodes** { ([string](dataTypes#string) | [null](dataTypes#null))[[]](dataTypes#array) } - 与 `warnings` 等长, 每条说明的固定代码, 没有代码时为 `null`, 见 [提示代码](#提示代码)

### PdfRenderResult

[renderToFile](#m-rendertofile) 的返回值.

- **path** { [string](dataTypes#string) } - 图片文件路径
- **width** / **height** { [number](dataTypes#number) } - 像素尺寸
- **format** { [string](dataTypes#string) } - `'png'`, `'jpeg'` 或 `'webp'`
- **sizeBytes** { [number](dataTypes#number) | [null](dataTypes#null) } - 文件大小 (字节)

### PdfProgress

`onProgress` 收到的对象.

- **opId** { [number](dataTypes#number) } - 插件中的操作编号, 宿主侧的步骤为 0
- **percent** { [number](dataTypes#number) } - 进度百分比, 0 至 100
- **stage** { `'opening'` \| `'processing'` \| `'writing'` \| `'verifying'` \| `'ocr'` } - 当前阶段
- **current** / **total** { [number](dataTypes#number) } - 当前阶段已完成与总共的项数 (页, 输入或图片)

## 限制

| 项目 | 上限 |
| --- | --- |
| 同时打开的文档 ([pdf.open](#m-open)) | 每个脚本 8, AutoJs6 全部脚本合计 32 |
| 查看器会话 | 1 (之后的 [view](#m-view) 替换之前的会话) |
| [merge](#m-merge) 与 [fromImages](#m-fromimages) 的输入 | 1000 个 |
| [split](#m-split) 的部分 | 1000 个 |
| [search](#m-search) 的命中 (`limit`) | 1000 个 |
| 关键词 ([search](#m-search) 与 [view](#m-view) 的 `search`) | 256 个字符 |
| 渲染位图, 提取的图片 | 16,000,000 像素 |
| `dpi` 与 `ocrDpi` | 1 至 2400 |
| [fromText](#m-fromtext) 的正文, [fromHtml](#m-fromhtml) 的 HTML | 16 MiB (UTF-8) |
| [fromImages](#m-fromimages) 的单张图片 | 64 MiB |
| 密码 | 127 个字符 |
| 选项序列化后的大小 | 64 KiB |
| [fillForm](#m-fillform) 的 `values`, [addTextLayer](#m-addtextlayer) 的 `layers`, [stamp](#m-stamp) 的印章, [setInfo](#m-setinfo) 与 [setOutline](#m-setoutline) 的数据 | 16 MiB (UTF-8 JSON) |
| [stamp](#m-stamp) 的印章 (`items`) | 64 个, 其中图片 16 个 |
| 水印与印章的文字 | 4096 个字符 |
| 平铺 (`tile`) | 每个印章每页 4096 份 |
| 水印与印章的图片 | 64 MiB, 16,000,000 像素 |
| [addTextLayer](#m-addtextlayer) 的行 | 全部页合计 200,000 行 |
| [setInfo](#m-setinfo) 的每个值 | 32,767 个字符 |
| [setOutline](#m-setoutline) 的目录 | 10,000 项, 深度 32 层 |
| [outline](#m-outline) 一次读取的目录 | 约 320,000 个字符 (之后的项不返回, 返回值的 `truncated` 为 `true`) |
| [compress](#m-compress) 的 `imageDpi` 与 `imageQuality` | 36 至 1200, 1 至 100 |
| [namePattern](#路径与输出) 展开后的文件名 | 120 个字符 (超出部分截断) |

## 示例 (Examples)

### 读取信息与目录

```js
let path = './manual.pdf';
let info = pdf.info(path);
console.log(info.pageCount + ' 页, PDF ' + info.version + (info.encrypted ? ', 已加密' : ''));
console.log(info.title || '(无标题)', '/', info.author || '(无作者)');
pdf.outline(path).forEach(item => console.log(item.title, item.page));
```

### 多次读取同一文档

```js
let doc = pdf.open('./manual.pdf');
try {
    for (let page = 1; page <= doc.pageCount; page++) {
        let size = doc.pageSize(page);
        let text = doc.text(page)[0];
        console.log(page, size.width + 'x' + size.height, text.length + ' 字');
    }
    doc.search('warranty').forEach(hit => console.log(hit.page, hit.context));
} finally {
    doc.close();
}
```

### 页面整理

```js
let src = './scan.pdf';
let kept = pdf.delete(src, './work/1.pdf', '1'); // 删除第 1 页.
let turned = pdf.rotate(kept.path, './work/2.pdf', 180, { pages: '2-' });
let merged = pdf.merge([turned.path, './appendix.pdf'], './scan-final.pdf');
console.log(merged.path, merged.pageCount);
```

### 截图转 PDF 并加密

```js
let shots = files.listDir('./shots', name => /\.(png|jpe?g)$/i.test(name)).sort().map(name => './shots/' + name);
let made = pdf.fromImages(shots, './shots.pdf', { pageSize: 'A4', margin: 18 });
pdf.encrypt(made.path, made.path, { userPassword: '2468', permissions: ['print'] });
console.log(pdf.info(made.path, { password: '2468' }).permissions);
```

### 异步调用与取消

```js
let job = pdf.splitAsync('./big.pdf', './parts', {
    every: 50,
    onProgress: p => console.log(p.stage, p.current + '/' + p.total),
});
job.then(r => console.log(r.paths.length, '个部分'))
    .catch(e => console.error(e.code === 'CANCELLED' ? '已取消' : e.toString()));
setTimeout(() => job.cancel(), 10000);
```
