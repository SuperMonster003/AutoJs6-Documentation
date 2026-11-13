# PDF 文档对象 (PdfDocument)

<!-- runtime-support:begin PdfDocument# -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `PdfDocument` 对象 | `autojs6:pdf` | `autojs6:pdf` | `host.pdf` |
| 状态 | 已支持 25 项 | 已支持 25 项 | 已支持 25 项 | 需授权 25 项 |
| 授权 | - | - | - | `pdf.control` 25 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

PdfDocument 是 [pdf.open](pdf#m-open) 返回的文档对象, 对应插件进程中一份已打开的 PDF. 对同一文档多次读取信息, 文本, 搜索或渲染时, 用它可以省去每次调用重新打开与解析文件的开销, 也只需在打开时给一次密码.

每个方法都有同步形态与 `Async` 形态, 参数与结果完全一致, 规则同 [pdf 模块](pdf#同步-异步与进度): 同步形态阻塞当前脚本线程且不能在 UI 线程调用, `Async` 形态返回带 `cancel()` 的 [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise). 失败时抛出 (或拒绝为) [PdfError](pdf#c-pdferror).

文档已经打开, 因此方法不接受 `password` 选项 (给出时失败于 `INVALID_ARGUMENT`, 消息为 "PdfDocument.x takes no password; the document is already open"). 页码均按这份文档计, 从 1 起. 关闭后的调用失败于 `SESSION_CLOSED` (消息为 "the document is closed"); 文档关闭时仍在进行的调用同样以 `SESSION_CLOSED` 结束. 插件内同一文档的调用依次执行, 不同文档的调用可以并行.

```js
let doc = pdf.open('./manual.pdf');
console.log(doc.toString()); // PdfDocument { path: /storage/emulated/0/.../manual.pdf }
console.log(doc.pageCount, doc.pageSize(1));
console.log(doc.search('battery').length);
doc.close();
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">PdfDocument</p>

---

## [@] PdfDocument

**`6.8.1`**

文档对象. 不能用 `new` 构造, 只由 [pdf.open](pdf#m-open) 与 [pdf.openAsync](pdf#m-openasync) 产生. 每个脚本最多同时打开 8 个文档, AutoJs6 的全部脚本合计最多 32 个. 脚本退出时未关闭的文档自动关闭.

## [p#] path

**`6.8.1`**

- { [string](dataTypes#string) }

打开时解析得到的绝对路径.

## [p#] pageCount

**`6.8.1`**

- { [number](dataTypes#number) }

页数, 在打开时读取.

## [p#] isClosed

**`6.8.1`**

- { [boolean](dataTypes#boolean) }

是否已关闭.

## [m#] info

### doc.info()

**`6.8.1`**

- <ins>**returns**</ins> { [PdfInfo](pdf#pdfinfo) }

读取文档信息, 字段同 [pdf.info](pdf#m-info). 结果在首次读取后缓存, 之后的调用不再访问插件.

## [m#] infoAsync

### doc.infoAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfInfo](pdf#pdfinfo)&gt; }

## [m#] pageSize

### doc.pageSize(page)

**`6.8.1`**

- **page** { [number](dataTypes#number) } - 页码
- <ins>**returns**</ins> {{ width: [number](dataTypes#number); height: [number](dataTypes#number); rotation: [number](dataTypes#number) }} - 页面的宽与高 (磅) 及旋转角度

取 [info](#m-info) 中该页的尺寸, 即 `doc.info().pages[page - 1]`. 页码超出范围时失败于 `PAGE_OUT_OF_RANGE`.

```js
let doc = pdf.open('./slides.pdf');
let size = doc.pageSize(1);
console.log(size.width + 'x' + size.height + ' pt', size.rotation);
doc.close();
```

## [m#] pageSizeAsync

### doc.pageSizeAsync(page)

**`6.8.1`** **`Async`**

- **page** { [number](dataTypes#number) } - 页码
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ width: [number](dataTypes#number); height: [number](dataTypes#number); rotation: [number](dataTypes#number) }}&gt; }

## [m#] text

### doc.text(pagesOrOptions?)

**`6.8.1`**

- **[ pagesOrOptions ]** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) | {{
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - layout?: `'reading'` \| `'raw'`;
    - ocr?: [boolean](dataTypes#boolean) | `'always'`;
    - ocrDpi?: [number](dataTypes#number);
    - ocrOptions?: [Object](dataTypes#object);
    - onProgress?: [Function](dataTypes#function);
- }} } - [页码范围](pdf#页码与页码范围), 或提取选项
- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) } - 每页一项的文本数组, 带 `pages` 与 `sources`

与 [pdf.text](pdf#m-text) 相同, 参数可以直接是页码范围. `doc.text(3)` 只提取第 3 页, `doc.text()[0]` 是第 1 页的文本.

```js
let doc = pdf.open('./scanned.pdf');
let texts = doc.text({ pages: '1-3', ocr: true });
texts.forEach((text, i) => console.log(texts.pages[i], texts.sources[i], text.length));
doc.close();
```

## [m#] textAsync

### doc.textAsync(pagesOrOptions?)

**`6.8.1`** **`Async`**

- **[ pagesOrOptions ]** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) | [Object](dataTypes#object) } - 页码范围, 或提取选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[string](dataTypes#string)[[]](dataTypes#array)&gt; }

## [m#] outline

### doc.outline()

**`6.8.1`**

- <ins>**returns**</ins> { [PdfOutlineItem](pdf#pdfoutlineitem)[[]](dataTypes#array) }

读取目录 (书签) 树, 同 [pdf.outline](pdf#m-outline).

## [m#] outlineAsync

### doc.outlineAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfOutlineItem](pdf#pdfoutlineitem)[[]](dataTypes#array)&gt; }

## [m#] search

### doc.search(keyword, options?)

**`6.8.1`**

- **keyword** { [string](dataTypes#string) } - 关键词, 1 至 256 个字符
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); caseSensitive?: [boolean](dataTypes#boolean); wholeWord?: [boolean](dataTypes#boolean); limit?: [number](dataTypes#number) }} - 搜索选项
- <ins>**returns**</ins> { [PdfSearchHit](pdf#pdfsearchhit)[[]](dataTypes#array) }

在文本层中搜索, 同 [pdf.search](pdf#m-search).

## [m#] searchAsync

### doc.searchAsync(keyword, options?)

**`6.8.1`** **`Async`**

- **keyword** { [string](dataTypes#string) } - 关键词
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); caseSensitive?: [boolean](dataTypes#boolean); wholeWord?: [boolean](dataTypes#boolean); limit?: [number](dataTypes#number) }} - 搜索选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfSearchHit](pdf#pdfsearchhit)[[]](dataTypes#array)&gt; }

## [m#] render

### doc.render(page, options?)

**`6.8.1`**

- **page** { [number](dataTypes#number) } - 页码
- **[ options ]** {{ dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean) }} - 渲染选项
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

把一页渲染为图像, 同 [pdf.render](pdf#m-render). 返回的图像使用完毕后应调用其 `recycle()`.

```js
let doc = pdf.open('./slides.pdf');
for (let page = 1; page <= doc.pageCount; page++) {
    let img = doc.render(page, { width: 720 });
    images.save(img, './thumbs/' + page + '.png');
    img.recycle();
}
doc.close();
```

## [m#] renderAsync

### doc.renderAsync(page, options?)

**`6.8.1`** **`Async`**

- **page** { [number](dataTypes#number) } - 页码
- **[ options ]** {{ dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean) }} - 渲染选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[ImageWrapper](imageWrapperType)&gt; }

## [m#] renderToFile

### doc.renderToFile(page, output?, options?)

**`6.8.1`**

- **page** { [number](dataTypes#number) } - 页码
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出图片路径, 省略时使用 [默认输出](pdf#路径与输出)
- **[ options ]** {{ format?: `'png'` \| `'jpeg'` \| `'jpg'` \| `'webp'`; quality?: [number](dataTypes#number); dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean) }} - 渲染选项
- <ins>**returns**</ins> { [PdfRenderResult](pdf#pdfrenderresult) }

把一页渲染为图片文件, 同 [pdf.renderToFile](pdf#m-rendertofile).

## [m#] renderToFileAsync

### doc.renderToFileAsync(page, output?, options?)

**`6.8.1`** **`Async`**

- **page** { [number](dataTypes#number) } - 页码
- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出图片路径
- **[ options ]** {{ format?: `'png'` \| `'jpeg'` \| `'jpg'` \| `'webp'`; quality?: [number](dataTypes#number); dpi?: [number](dataTypes#number); scale?: [number](dataTypes#number); width?: [number](dataTypes#number); height?: [number](dataTypes#number); transparent?: [boolean](dataTypes#boolean) }} - 渲染选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfRenderResult](pdf#pdfrenderresult)&gt; }

## [m#] images

### doc.images(pagesOrOptions?)

**`6.8.1`**

- **[ pagesOrOptions ]** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) | {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) }} } - 页码范围, 或带 `pages` 的选项
- <ins>**returns**</ins> { [PdfImageInfo](pdf#pdfimageinfo)[[]](dataTypes#array) }

列出页面中的图片, 同 [pdf.images](pdf#m-images).

## [m#] imagesAsync

### doc.imagesAsync(pagesOrOptions?)

**`6.8.1`** **`Async`**

- **[ pagesOrOptions ]** { [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) | [Object](dataTypes#object) } - 页码范围, 或带 `pages` 的选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfImageInfo](pdf#pdfimageinfo)[[]](dataTypes#array)&gt; }

## [m#] extractImages

### doc.extractImages(outputDir?, options?)

**`6.8.1`**

- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录, 省略时使用 [默认输出](pdf#路径与输出)
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); namePattern?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 导出选项
- <ins>**returns**</ins> { [PdfPaths](pdf#pdfpaths) }

把图片写入输出目录, 同 [pdf.extractImages](pdf#m-extractimages).

## [m#] extractImagesAsync

### doc.extractImagesAsync(outputDir?, options?)

**`6.8.1`** **`Async`**

- **[ outputDir ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出目录
- **[ options ]** {{ pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); namePattern?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} - 导出选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfPaths](pdf#pdfpaths)&gt; }

## [m#] save

### doc.save(output?, options?)

**`6.8.1`**

- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径, 省略时使用 [默认输出](pdf#路径与输出) (操作名为 `save`)
- **[ options ]** {{
    - delete?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array);
    - order?: [number](dataTypes#number)[[]](dataTypes#array);
    - rotate?: [number](dataTypes#number) | {{ degrees: [number](dataTypes#number); pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array) }};
    - onProgress?: [Function](dataTypes#function);
- }} - 页面操作
- <ins>**returns**</ins> { [PdfResult](pdf#pdfresult) } - `{ path, pageCount, sizeBytes, warnings }`

在一次写出中组合多种页面操作. 所有页码都按这份文档原来的页码计, 依次执行:

1. `delete`: 删除这些页.
2. `pages`: 只保留这些页.
3. `order`: 按给出的顺序排列保留下来的页. 它必须是保留页原页码的一个排列, 否则失败于 `INVALID_ARGUMENT`.
4. `rotate`: 顺时针旋转 (90 的倍数). 为数字时作用于全部保留页; 为 `{ degrees, pages }` 时只作用于 `pages` 中的页.

不带任何选项时写出文档的副本. 删除了全部页时失败于 `INVALID_ARGUMENT`. 写出的文档不加密, 加密的文档须以所有者密码打开 (见 [加密文档与密码](pdf#加密文档与密码)).

```js
let doc = pdf.open('./scan.pdf');
let r = doc.save('./scan-clean.pdf', {
    delete: '1',
    order: [3, 2, 4],
    rotate: { degrees: 90, pages: 3 },
});
console.log(r.pageCount); // 3 (原文档 4 页), 依次为原第 3, 2, 4 页.
doc.close();
```

## [m#] saveAsync

### doc.saveAsync(output?, options?)

**`6.8.1`** **`Async`**

- **[ output ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 输出路径
- **[ options ]** {{ delete?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); pages?: [string](dataTypes#string) | [number](dataTypes#number) | [Array](dataTypes#array); order?: [number](dataTypes#number)[[]](dataTypes#array); rotate?: [number](dataTypes#number) | [Object](dataTypes#object); onProgress?: [Function](dataTypes#function) }} - 页面操作
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[PdfResult](pdf#pdfresult)&gt; }

## [m#] close

### doc.close()

**`6.8.1`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

关闭文档并释放插件侧的资源, 腾出一个打开名额. 重复调用无副作用, 之后的方法调用失败于 `SESSION_CLOSED`.

## [m#] toString

### doc.toString()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string) } - 形如 `PdfDocument { path: /sdcard/Documents/manual.pdf }`, 关闭后附加 `, closed`
