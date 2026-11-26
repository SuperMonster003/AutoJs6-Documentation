# 图像 (Images)

<!-- runtime-support:begin images -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `images`, 全局 9 项 | `autojs6:images` | `autojs6:images` | `host.images` |
| 状态 | 已支持 91 项 | 已支持 91 项 | 已支持 91 项 | 需授权 91 项 |
| 授权 | - | - | - | `image.process` 76 项, `screen.capture` 8 项, `image.files` 7 项 |

差异项 (12 项): 下表列出入口, 状态或授权与同列多数 API 不同的 API, 未列出的 API 与同列多数一致.

| API | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- |
| `images.captureScreen`, `captureScreen` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `screen.capture` |
| `images.getScreenCaptureOptions` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `screen.capture` |
| `images.imread` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.load` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.loadAsync` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.quantizeToFile` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.read` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.requestScreenCapture`, `requestScreenCapture` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `screen.capture` |
| `images.requestScreenCaptureAsync`, `requestScreenCaptureAsync` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `screen.capture` |
| `images.save` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.saveImage` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `image.files` |
| `images.stopScreenCapture` | <span title="bridged">已支持</span> | <span title="bridged">已支持</span> | <span title="capability-gated">需授权</span> `screen.capture` |

返回对象 (7 个): 本页说明的对象的成员状态, 每个对象一行.

| 返回对象 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| `ImageFeatures` (10 项) | 已支持 10 项 | 不适用 10 项 (需要 Java 对象) | 不适用 10 项 (需要 Java 对象) | 不适用 10 项 (需要 Java 对象) |
| `Mat` (3 项) | 已支持 3 项 | 不适用 3 项 (需要 Java 对象) | 不适用 3 项 (需要 Java 对象) | 不适用 3 项 (需要 Java 对象) |
| `MatchingResult` (16 项) | 已支持 16 项 | 不适用 16 项 (需要 Java 对象) | 不适用 16 项 (需要 Java 对象) | 不适用 16 项 (需要 Java 对象) |
| `ObjectFrame` (15 项) | 已支持 15 项 | 不适用 15 项 (需要 Java 对象) | 不适用 15 项 (需要 Java 对象) | 不适用 15 项 (需要 Java 对象) |
| `PngQuantizationFileResult` (5 项) | 已支持 5 项 | 不适用 5 项 (需要 Java 对象) | 不适用 5 项 (需要 Java 对象) | 不适用 5 项 (需要 Java 对象) |
| `PngQuantizationResult` (5 项) | 已支持 5 项 | 不适用 5 项 (需要 Java 对象) | 不适用 5 项 (需要 Java 对象) | 不适用 5 项 (需要 Java 对象) |
| `ScreenCaptureOptions` (7 项) | 已支持 7 项 | 不适用 7 项 (需要 Java 对象) | 不适用 7 项 (需要 Java 对象) | 不适用 7 项 (需要 Java 对象) |

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`images` 模块提供图像读取, 编解码, 截图, 图像处理, 找色, 找图, 特征匹配和相似度计算等功能.

本页以 Rhino 的 `ImageWrapper` API 为基准. Node.js 与 Bun 的图像接口使用显式导入或客户端, 异步返回宿主图像句柄, 不提供 `ImageWrapper` / `Bitmap` 实例方法. 当前支持的操作, 字节传输与生命周期见 [运行时图像接口](runtimeApis#图像句柄与处理).

从 AutoJs6 6.8.0 起, 依赖 OpenCV 的方法需要外部 OpenCV 插件. 调用这些方法前, 需在插件中心安装, 启用并授权兼容插件. 插件不可用时, 方法将抛出插件加载异常.

本页多数名为 **image** 的参数同时接受 [ImageWrapper](imageWrapperType) 和图片路径 [string](dataTypes#string). 路径会按当前脚本的运行路径解析. 方法内部读取的临时图片会自动回收, 传入的普通 `ImageWrapper` 则不会自动回收, 除非它已通过 `oneShot()` 标记为一次性对象.

除 `captureScreen()` 返回的受截图模块管理的图片外, 不再使用的 `ImageWrapper` 应及时调用 [`recycle()`](imageWrapperType#m-recycle).

## OpenCV 与区域

### [m] images.initOpenCvIfNeeded()

**`6.8.0`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

按需初始化 OpenCV 运行环境. 依赖 OpenCV 的图像方法通常会自动调用此方法.

### [m] images.buildRegion(image, region)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 图片对象或图片路径
- **region** { [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType) | [null](dataTypes#null) | [undefined](dataTypes#undefined) }
- <ins>**returns**</ins> { [OpenCVRect](opencvRectType) } - 规范化后的区域

将区域限制在图片范围内. 数组格式为 `[ x, y, width, height ]`. `x` 和 `y` 默认为 `0`, `width` 和 `height` 默认延伸到图片边缘. 坐标和尺寸也支持屏幕度量值, 详见 [ScreenMetricNumberX](dataTypes#screenmetricnumberx) 和 [ScreenMetricNumberY](dataTypes#screenmetricnumbery).

负数, 反向尺寸或越界区域会抛出异常.

### [m] images.__buildRegion(region?, imageWidth?, imageHeight?)

**`6.8.0`**

- **[ region ]** { [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType) }
- **[ imageWidth ]** { [number](dataTypes#number) } - 图片宽度
- **[ imageHeight ]** { [number](dataTypes#number) } - 图片高度
- <ins>**returns**</ins> { [OpenCVRect](opencvRectType) | [null](dataTypes#null) } - 规范化后的区域, 或 `null`

> 注: `__buildRegion` 是供模块桥接层使用的内部兼容辅助成员, 不属于稳定公共 API. 普通脚本应使用 [images.buildRegion(image, region)](#m-images-buildregion-image-region).

按明确的图片尺寸规范化区域. `imageWidth` 或 `imageHeight` 缺失时返回 `null`. 此方法不解析屏幕度量比例值.

## 读取与编解码

### [m] images.read(path, isStrict?)

- **path** { [string](dataTypes#string) } - 图片路径
- **[ isStrict = false ]** { [boolean](dataTypes#boolean) } - 是否在读取失败时抛出异常
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) | [null](dataTypes#null) } - 解码后的图片, 或 `null`

读取本地图片. 当图片不存在或无法解码时, 默认返回 `null`; `isStrict` 为 `true` 时抛出异常.

### [m] images.imread(path)

**`6.6.0`**

- **path** { [string](dataTypes#string) } - 图片路径
- <ins>**returns**</ins> { [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) } - OpenCV 矩阵

使用 OpenCV 读取本地图片. 读取失败时可能返回空矩阵, 可使用 `Mat#empty()` 检查.

返回的矩阵是 AutoJs6 的 `org.autojs.autojs.core.opencv.Mat`, 继承 OpenCV `Mat` 的全部方法, 另有以下成员:

| 方法 | 说明 |
| --- | --- |
| `release()` | 释放原生内存; 重复调用无影响 |
| `isReleased()` | 是否已释放 |
| `convertTo(type, isRelease?)` | 转换为 `type` 类型 (如 `CvType.CV_8UC3`) 的新矩阵, 8UC4 与 8UC3 之间会同时转换颜色通道; `isRelease` 为 `true` 时转换后释放原矩阵 |

```js
let mat = images.imread('./1.png');
let bgr = mat.convertTo(org.opencv.core.CvType.CV_8UC3, true);
console.log(mat.isReleased()); // true
bgr.release();
```

### [m] images.load(src)

- **src** { [string](dataTypes#string) } - 图片 URL
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) | [null](dataTypes#null) } - 下载并解码的图片

同步加载网络图片. 网络失败时抛出异常, 无法取得有效位图时可能返回 `null`.

### [m] images.loadAsync(src)

**`6.7.0`** **`Async`**

- **src** { [string](dataTypes#string) } - 图片 URL
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [ImageWrapper](imageWrapperType) 或 [null](dataTypes#null)

异步加载网络图片. 网络或解码失败时 Promise 被拒绝.

```js
images.loadAsync("https://example.com/picture.png").then((image) => {
    try {
        console.log(image.size);
    } finally {
        image.recycle();
    }
});
```

<span id="m-images-copy-image"></span>

### [m] images.copy(image)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 深拷贝后的新图片

复制像素数据并返回具有独立生命周期的新图片.

### [m] images.fromBase64(base64)

- **base64** { [string](dataTypes#string) } - Base64 图片数据
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 解码后的图片

输入无法解码为图片时抛出异常.

### [m] images.toBase64(image, format?, quality?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ format = "png" ]** { [string](dataTypes#string) } - 编码格式
- **[ quality = 100 ]** { [number](dataTypes#number) } - `0` 至 `100` 的编码质量
- <ins>**returns**</ins> { [string](dataTypes#string) } - 不含换行的 Base64 数据

### [m] images.fromBytes(bytes)

- **bytes** { [JsByteArray](dataTypes#jsbytearray) | [ByteArray](dataTypes#bytearray) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 解码后的图片

<span id="m-images-tobytes-image-format-quality"></span>

### [m] images.toBytes(image, format?, quality?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ format = "png" ]** { [string](dataTypes#string) }
- **[ quality = 100 ]** { [number](dataTypes#number) } - `0` 至 `100` 的编码质量
- <ins>**returns**</ins> { [ByteArray](dataTypes#bytearray) } - 编码后的 Java 字节数组

`toBase64()` 和 `toBytes()` 支持 `png`, `jpg`, `jpeg`, `webp`, `webp_lossy`, `webp-lossy`, `webp_lossless` 和 `webp-lossless`. 后 4 种显式 WebP 模式要求 Android API 30 或更高.

### [m] images.readPixels(image)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 图片或图片路径
- <ins>**returns**</ins> {{
    - data: [JavaArray](dataTypes#javaarray)\<[number](dataTypes#number)\>;
    - width: [number](dataTypes#number);
    - height: [number](dataTypes#number);
- }}

读取图片的全部 ARGB 像素. `data` 按从左到右, 从上到下的顺序排列, 长度为 `width * height`.

传入路径时, 读取的临时图片在返回前自动回收; 传入 [ImageWrapper](imageWrapperType) 时, 图片保持可用, 由调用方负责回收.

```js
let img = images.captureScreen();
let { data, width, height } = images.readPixels(img);
console.log(colors.toHex(data[10 * width + 20])); /* 坐标 (20, 10) 处的像素. */
img.recycle();
```

### [m] images.matToImage(mat)

- **mat** { [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

使用矩阵创建包装图片. 返回对象接管矩阵数据的生命周期, 不应再独立释放同一矩阵.

## 保存与压缩

从 AutoJs6 6.8.0 起, 本节方法可使用外置 Image Quantization 插件执行有损调色板量化. 调用前需在插件中心安装, 启用并授权兼容插件.

数字 `quality` 保持原有行为: `format` 为 `"png"` 且规范化后的 `quality` 不为 `100` 时使用插件; PNG 质量为 `100` 以及其他图片格式不使用插件. 也可将 [`PngQuantizationOptions`](#pngquantizationoptions) 对象作为最后一个参数, 显式控制颜色数, 速度, 质量区间, 抖动, posterize 和 alpha. 选项对象仅支持 PNG, 并且无论质量值为何都会执行量化.

插件未安装, 被禁用, 未授权, 与当前 AutoJs6 或设备 ABI 不兼容, 或原生运行时加载失败时, 方法会抛出插件加载异常. 使用选项对象要求插件声明 options API version 1 或更高; [`images.quantize()`](#m-images-quantize-image-options) 的结果指标要求 version 2 或更高; [`images.quantizeToFile()`](#m-images-quantizetofile-image-path-options) 和 `preserveAlpha=false` 要求 version 3 或更高; 资源预算与取消要求 version 4 或更高. 旧插件仍可继续使用其支持的数字或具名参数路径, 但调用更高版本能力时会抛出可捕获的能力不支持异常.

`images.compress(image)` 和 `images.compressToBytes(image)` 的默认参数为 `"png"` 和 `60`, 因而省略 `format` 与 `quality` 时也依赖 Image Quantization 插件. `images.save(image, path)` 默认使用 PNG 质量 `100`, 不依赖此插件.

### PngQuantizationOptions

**`6.8.0`**

- **[ quality ]** { [number](dataTypes#number) } - 兼容数字 `quality` 的严格模式快捷值; 显式提供时同时作为 `minQuality` 与 `maxQuality` 的默认值
- **[ maxColors = 256 ]** { [number](dataTypes#number) } - 最大调色板颜色数, 原生边界钳制到 `2..256`
- **[ speed = 8 ]** { [number](dataTypes#number) } - 量化速度等级, 原生边界钳制到 `1..10`; 数值越小通常质量越高但耗时越长
- **[ minQuality = 0 ]** { [number](dataTypes#number) } - 最低质量, 原生边界钳制到 `0..100`; 显式提供 `quality` 时默认改用该值
- **[ maxQuality = quality ]** { [number](dataTypes#number) } - 最高质量, 原生边界钳制到 `0..100`; `quality` 省略时使用调用方法的默认质量
- **[ ditheringLevel = 0 ]** { [number](dataTypes#number) } - 抖动强度, 有限值在原生边界钳制到 `0..1`
- **[ posterizeBits = 0 ]** { [number](dataTypes#number) } - 最小 posterization 位数, 原生边界钳制到 `0..4`; `0` 表示关闭
- **[ preserveAlpha = true ]** { [boolean](dataTypes#boolean) } - 是否保留 alpha 通道; `false` 生成完全不透明且不含 `tRNS` 块的 PNG, 并要求 options API version 3
- **[ maxPixels = 16000000 ]** { [number](dataTypes#number) } - 允许的最大输入像素数, 必须大于 `0`; 显式设置时要求 options API version 4
- **[ maxMemoryBytes = 268435456 ]** { [number](dataTypes#number) } - 允许量化过程使用的最大附加工作内存字节数, 必须大于 `0`; 显式设置时要求 options API version 4

省略 `quality` 和 `minQuality` 时采用尽力而为策略 (`minQuality = 0`), 因而无法达到目标上限时仍返回当前颜色预算下的结果. `maxQuality` 在 `images.save()` 和 `images.quantize()` 中默认为 `100`, 在 `images.compress()` 与 `images.compressToBytes()` 中默认为 `60`. 显式提供 `quality` 会恢复严格的 `minQuality == maxQuality == quality` 语义; 也可仅显式设置 `minQuality` 建立自定义下限.

求值后的 `minQuality` 大于 `maxQuality` 时抛出参数异常; `ditheringLevel` 为 `NaN` 或无穷大时也抛出参数异常. 颜色预算无法满足显式质量下限时抛出 `PngQuantBridge.QualityTooLowException`, 其 `code` 为 `"PNG_QUANTIZATION_QUALITY_TOO_LOW"`; 这与 I/O 或原生内部失败相互独立.

options API version 3 会通过 Android 平台将 `ARGB_8888`, `RGB_565`, `ALPHA_8`, `RGBA_F16`, 带色域和硬件 Bitmap 自动归一化为非预乘 sRGB RGBA, 调用方无需预先转换配置. libimagequant 使用 gamma `0.0` 所代表的 sRGB 默认传递值 `0.45455`, 输出 PNG 显式包含 `sRGB` 块. `preserveAlpha=true` 时按调色板透明度写入 `tRNS`; 设为 `false` 时所有像素强制不透明.

options API version 4 对数字质量和具名选项路径默认应用 `16000000` 像素与 `256 MiB` 附加工作内存上限. 内存预算覆盖量化调用新建的像素转换缓冲, libimagequant 数据, 索引行, libpng 编码状态及返回字节数组, 不包含调用前已经存在的输入 Bitmap 和宿主其他内存. 超过像素或内存预算时抛出 `PngQuantBridge.ResourceLimitException`, 其 `code` 为 `"PNG_QUANTIZATION_RESOURCE_LIMIT"`; `reason` 为 `"PIXEL_LIMIT"`, `"MEMORY_LIMIT"` 或 `"ALLOCATION_FAILED"`, 并可读取 `actualPixels`, `maxPixels`, `requiredMemoryBytes` 与 `maxMemoryBytes`. 停止脚本时, 宿主会取消该脚本仍在执行的 v4 量化并按脚本中断处理.

### PngQuantizationResult

**`6.8.0`**

- **bytes** { [ByteArray](dataTypes#bytearray) } - 编码后的索引色 PNG 字节
- **size** { [number](dataTypes#number) } - `bytes.length`
- **quality** { [number](dataTypes#number) } - libimagequant 测得的实际质量, 范围为 `0..100`, 数值越高表示质量越好
- **quantizationError** { [number](dataTypes#number) } - 标准化均方误差 (MSE), 数值越低表示调色板误差越小, `0` 表示无误差
- **peakWorkingMemoryBytes** { [number](dataTypes#number) } - v4 统计的峰值附加工作内存字节数; 旧版插件返回 `-1`

### PngQuantizationFileResult

**`6.8.0`**

- **path** { [string](dataTypes#string) } - 解析后的输出路径
- **size** { [number](dataTypes#number) } - 已写入的 PNG 字节数
- **quality** { [number](dataTypes#number) } - libimagequant 测得的实际质量, 范围为 `0..100`, 数值越高表示质量越好
- **quantizationError** { [number](dataTypes#number) } - 标准化均方误差 (MSE), 数值越低表示调色板误差越小, `0` 表示无误差
- **peakWorkingMemoryBytes** { [number](dataTypes#number) } - v4 统计的峰值附加工作内存字节数; 旧版插件返回 `-1`

<span id="m-images-quantize-image-options"></span>

### [m] images.quantize(image, options?)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ options ]** { [PngQuantizationOptions](#pngquantizationoptions) }
- <ins>**returns**</ins> { [PngQuantizationResult](#pngquantizationresult) }

将图片量化为索引色 PNG, 同时返回编码字节, 实际质量和量化误差. 此方法要求插件声明 options API version 2 或更高. 其他保存与压缩方法保持原返回类型; 需要根据质量或输出体积决定是否替换原图时应使用本方法.

```js
let sourcePath = files.path("./source.png");
let outputPath = files.path("./quantized.png");
let result = images.quantize(images.read(sourcePath), {
    maxColors: 64,
    speed: 3,
    maxQuality: 90,
    ditheringLevel: 0.5,
});

console.log("quality=" + result.quality);
console.log("mse=" + result.quantizationError);
console.log("bytes=" + result.size);

if (result.quality >= 70 && result.size < new java.io.File(sourcePath).length()) {
    files.writeBytes(outputPath, result.bytes);
}
```

显式严格下限可用专用异常区分:

```js
try {
    images.quantize(image, {
        maxColors: 2,
        minQuality: 100,
        maxQuality: 100,
    });
} catch (e) {
    if (e.javaException instanceof org.autojs.autojs.runtime.api.PngQuantBridge.QualityTooLowException) {
        console.warn(e.javaException.code);
    } else {
        throw e;
    }
}
```

<span id="m-images-quantizetofile-image-path-options"></span>

### [m] images.quantizeToFile(image, path, options?)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **path** { [string](dataTypes#string) } - 输出 PNG 路径
- **[ options ]** { [PngQuantizationOptions](#pngquantizationoptions) }
- <ins>**returns**</ins> { [PngQuantizationFileResult](#pngquantizationfileresult) }

将图片量化为索引色 PNG 并直接写入文件, 同时返回解析后的路径, 输出大小, 实际质量和量化误差. 此方法要求插件声明 options API version 3 或更高. 父目录不存在时会自动创建, 已有文件会被覆盖; 文件创建或写入失败时抛出 I/O 异常.

编码阶段由 libpng 直接写入文件描述符, 不构造完整 PNG `byte[]`, 因而适合不需要在脚本内持有编码字节的输出流程. 量化过程仍需要保存输入 RGBA 像素, 索引像素和调色板等工作数据, 此方法不等同于恒定内存编码.

```js
let result = images.quantizeToFile("./source.png", "./quantized.png", {
    maxColors: 64,
    speed: 3,
    maxQuality: 90,
    preserveAlpha: true,
});

console.log("path=" + result.path);
console.log("quality=" + result.quality);
console.log("mse=" + result.quantizationError);
console.log("bytes=" + result.size);
```

<span id="m-images-save-image-path-format-quality"></span>

### [m] images.save(image, path, format?, qualityOrOptions?)

**`[6.6.3]`** **`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **path** { [string](dataTypes#string) } - 保存路径
- **[ format = "png" ]** { [string](dataTypes#string) }
- **[ qualityOrOptions = 100 ]** { [number](dataTypes#number) | [PngQuantizationOptions](#pngquantizationoptions) } - 编码质量或 PNG 量化选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否保存成功

保存图片并按需创建父目录. 已有文件会被覆盖. 支持的格式与 [`toBytes()`](#m-images-tobytes-image-format-quality) 相同.

PNG 的数字 `quality` 不为 `100` 或最后一个参数为选项对象时, 会使用上述外置插件执行有损量化. Android API 30 或更高版本的 `webp_lossless` 只接受数字质量 `100`; 其他格式不接受量化选项对象. 文件写入或父目录创建失败时抛出 I/O 异常.

### [m] images.saveImage(image, path, format?, qualityOrOptions?)

**`[6.6.3]`** **`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **path** { [string](dataTypes#string) }
- **[ format = "png" ]** { [string](dataTypes#string) }
- **[ qualityOrOptions = 100 ]** { [number](dataTypes#number) | [PngQuantizationOptions](#pngquantizationoptions) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

`images.save()` 的别名.

### [m] images.compress(image, format?, qualityOrOptions?)

**`[6.6.3]`** **`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ format = "png" ]** { [string](dataTypes#string) }
- **[ qualityOrOptions = 60 ]** { [number](dataTypes#number) | [PngQuantizationOptions](#pngquantizationoptions) } - 编码质量或 PNG 量化选项
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 重新编码并解码后的图片

压缩会改变编码体积或质量, 但不会按比例缩小图片尺寸. 默认 PNG 质量为 `60`, 因此仅传入 `image` 时会加载 Image Quantization 插件. 量化或编码后的数据无法解码为图片时抛出异常.

若要降低解码分辨率和内存占用, 使用 [`downsample()`](#m-images-downsample-src-reqwidth-reqheight-withalpha).

### [m] images.compressToBytes(image, format?, qualityOrOptions?)

**`6.6.3`** **`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ format = "png" ]** { [string](dataTypes#string) }
- **[ qualityOrOptions = 60 ]** { [number](dataTypes#number) | [PngQuantizationOptions](#pngquantizationoptions) } - 编码质量或 PNG 量化选项
- <ins>**returns**</ins> { [ByteArray](dataTypes#bytearray) } - 压缩后的 Java 字节数组

默认 PNG 质量为 `60`, 因此仅传入 `image` 时会加载 Image Quantization 插件.

```js
let bytes = images.compressToBytes(image, "png", {
    maxColors: 64,
    speed: 3,
    minQuality: 50,
    maxQuality: 90,
    ditheringLevel: 0.5,
    posterizeBits: 0,
});
```

<span id="m-images-downsample-src-reqwidth-reqheight-withalpha"></span>

### [m] images.downsample(src, reqWidth, reqHeight, withAlpha?)

**`6.6.3`**

- **src** { [ByteArray](dataTypes#bytearray) | [string](dataTypes#string) | [java.net.URL](https://docs.oracle.com/javase/8/docs/api/java/net/URL.html) | [android.net.Uri](https://developer.android.com/reference/android/net/Uri) | [android.graphics.Bitmap](https://developer.android.com/reference/android/graphics/Bitmap) | [ImageWrapper](imageWrapperType) } - 图片来源
- **reqWidth** { [number](dataTypes#number) } - 目标宽度
- **reqHeight** { [number](dataTypes#number) } - 目标高度
- **[ withAlpha = true ]** { [boolean](dataTypes#boolean) } - 是否保留透明通道
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 降采样后的图片

字符串可为运行时文件路径或 URI. 此方法在解码阶段选择采样尺寸, 适合降低大图的解码内存.

### [m] images.getSize(src)

- **src** { [ImageWrapper](imageWrapperType) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) | [android.graphics.Bitmap](https://developer.android.com/reference/android/graphics/Bitmap) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [OpenCVSize](opencvSizeType) }

图片路径只读取边界信息, 不解码完整位图.

### [m] images.getWidth(src)

- **src** { [ImageWrapper](imageWrapperType) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) | [android.graphics.Bitmap](https://developer.android.com/reference/android/graphics/Bitmap) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 图片宽度

### [m] images.getHeight(src)

- **src** { [ImageWrapper](imageWrapperType) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) | [android.graphics.Bitmap](https://developer.android.com/reference/android/graphics/Bitmap) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 图片高度

## 图像处理

<span id="m-clip"></span>
<span id="image_m_clip"></span>

### [m] images.clip(image, region)

**`Overload 1/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **region** { [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 剪切后的新图片

### [m] images.clip(image, x, y, width, height)

**`Overload 2/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **x** { [number](dataTypes#number) }
- **y** { [number](dataTypes#number) }
- **width** { [number](dataTypes#number) }
- **height** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 剪切后的新图片

### [m] images.pixel(image, x, y)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **x** { [number](dataTypes#number) } - 横坐标
- **y** { [number](dataTypes#number) } - 纵坐标
- <ins>**returns**</ins> { [ColorInt](dataTypes#colorint) } - ARGB 颜色整数

坐标超出图片范围时抛出异常.

### [m] images.invert(image)

**`6.6.0`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 反色后的新图片

反转 RGB 通道并保留原透明通道.

### [m] images.grayscale(image, dstCn?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ dstCn ]** { [number](dataTypes#number) } - 目标通道数
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 灰度化后的新图片

等价于使用颜色转换代码 `BGR2GRAY` 调用 [`cvtColor()`](#m-images-cvtcolor-image-code-dstcn).

### [m] images.isGrayscale(image)

**`6.6.0`**

- **image** { [ImageWrapper](imageWrapperType) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否为灰度图

单通道矩阵直接视为灰度图. 多通道矩阵仅当每个像素的各通道值均相同时返回 `true`.

### [m] images.threshold(image, threshold, maxVal, type?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **threshold** { [number](dataTypes#number) } - 阈值
- **maxVal** { [number](dataTypes#number) } - 最大值
- **[ type = "BINARY" ]** { [string](dataTypes#string) | [number](dataTypes#number) } - OpenCV 阈值类型
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

字符串类型可省略 `THRESH_` 前缀, 并忽略大小写.

### [m] images.inRange(image, lowerBound, upperBound)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **lowerBound** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **upperBound** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 二值化后的新图片

保留各通道均位于指定闭区间内的像素.

### [m] images.interval(image, color, threshold)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **threshold** { [number](dataTypes#number) } - 每个颜色通道的容差, 限制在 `0` 至 `255`
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 二值化后的新图片

### [m] images.adaptiveThreshold(image, maxValue, adaptiveMethod, thresholdType, blockSize, C)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **maxValue** { [number](dataTypes#number) }
- **adaptiveMethod** { [string](dataTypes#string) } - `MEAN_C` 或 `GAUSSIAN_C`
- **thresholdType** { [string](dataTypes#string) } - `BINARY` 或 `BINARY_INV`
- **blockSize** { [number](dataTypes#number) } - 邻域尺寸
- **C** { [number](dataTypes#number) } - 从邻域结果中减去的常量
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

`adaptiveMethod` 和 `thresholdType` 不带 OpenCV 常量前缀.

### [m] images.blur(image, size, anchor?, type?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **size** { [number](dataTypes#number) | [number](dataTypes#number)[] } - 核尺寸
- **[ anchor ]** { [number](dataTypes#number)[] | [OpenCVPoint](opencvPointType) } - 锚点
- **[ type = "DEFAULT" ]** { [string](dataTypes#string) | [number](dataTypes#number) } - OpenCV 边界类型
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

### [m] images.medianBlur(image, size)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **size** { [number](dataTypes#number) | [number](dataTypes#number)[] | [OpenCVSize](opencvSizeType) } - 正方形核尺寸
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

数组或 `OpenCVSize` 的宽度和高度必须相等. OpenCV 还要求核尺寸为大于 `1` 的奇数.

### [m] images.gaussianBlur(image, size, sigmaX?, sigmaY?, type?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **size** { [number](dataTypes#number) | [number](dataTypes#number)[] }
- **[ sigmaX = 0 ]** { [number](dataTypes#number) }
- **[ sigmaY = 0 ]** { [number](dataTypes#number) }
- **[ type = "DEFAULT" ]** { [string](dataTypes#string) | [number](dataTypes#number) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

### [m] images.bilateralFilter(image, d?, sigmaColor?, sigmaSpace?, borderType?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ d = 0 ]** { [number](dataTypes#number) } - 像素邻域直径
- **[ sigmaColor = 40 ]** { [number](dataTypes#number) } - 颜色空间标准差
- **[ sigmaSpace = 20 ]** { [number](dataTypes#number) } - 坐标空间标准差
- **[ borderType = "DEFAULT" ]** { [string](dataTypes#string) | [number](dataTypes#number) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

<span id="m-images-cvtcolor-image-code-dstcn"></span>

### [m] images.cvtColor(image, code, dstCn?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **code** { [string](dataTypes#string) } - OpenCV 颜色转换代码
- **[ dstCn ]** { [number](dataTypes#number) } - 目标通道数
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

`code` 不带 `COLOR_` 前缀, 例如 `BGR2GRAY` 或 `RGBA2BGR`.

<span id="m-images-resize-image-size-interpolation"></span>

### [m] images.resize(image, size, interpolation?)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **size** { [number](dataTypes#number)[] } - 包含 1 个或 2 个尺寸的数组
- **[ interpolation = "LINEAR" ]** { [string](dataTypes#string) | [number](dataTypes#number) } - OpenCV 插值方式
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

`[ width ]` 同时指定宽度和高度, `[ width, height ]` 分别指定两个尺寸. 每个尺寸必须为 `1` 至 `2147483647` 范围内的有限正数.

插值名称支持 `NEAREST`, `LINEAR`, `CUBIC`, `AREA`, `LANCZOS4`, `LINEAR_EXACT` 和 `NEAREST_EXACT`. 名称可带 `INTER_` 前缀, 也可使用对应的 OpenCV 整数常量.

`images.resize(image, width, height)` 不是有效重载.

### [m] images.scale(image, fx, fy, interpolation?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **fx** { [number](dataTypes#number) } - 水平缩放系数
- **fy** { [number](dataTypes#number) } - 垂直缩放系数
- **[ interpolation = "LINEAR" ]** { [string](dataTypes#string) | [number](dataTypes#number) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

插值参数的可选值与 [`resize()`](#m-images-resize-image-size-interpolation) 相同.

### [m] images.rotate(image, degree, centerX?, centerY?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **degree** { [number](dataTypes#number) } - 旋转角度
- **[ centerX = image.width / 2 ]** { [number](dataTypes#number) }
- **[ centerY = image.height / 2 ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

### [m] images.flip(image)

**`6.6.2`** **`Overload 1/3`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 水平翻转后的图片

### [m] images.flip(image, orientation)

**`6.6.2`** **`Overload 2/3`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **orientation** { [boolean](dataTypes#boolean) | [string](dataTypes#string) | [boolean](dataTypes#boolean)[] | [object](dataTypes#object) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

字符串支持 `horizontal`, `vertical`, `both` 及其缩写 `h`, `v`, `x`, `y`, `xy`. 数组格式为 `[ horizontal, vertical ]`. 对象可使用 `horizontal` 或 `h` 或 `x`, 以及 `vertical` 或 `v` 或 `y`.

### [m] images.flip(image, horizontal, vertical)

**`6.6.2`** **`Overload 3/3`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **horizontal** { [boolean](dataTypes#boolean) }
- **vertical** { [boolean](dataTypes#boolean) }
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

### [m] images.concat(imageA, imageB, direction?)

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ direction = "END" ]** { [string](dataTypes#string) | [number](dataTypes#number) } - 拼接方向
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) }

方向支持 Android Gravity 常量 `START`, `END`, `TOP` 和 `BOTTOM`, 或对应整数. 水平拼接时图片垂直居中, 垂直拼接时图片水平居中.

## 截图

<span id="screen-capture-session-sharing"></span>

### 屏幕捕获会话共享

**`6.8.1`**

Android 同一时刻只保留一个屏幕投影 (MediaProjection), 新投影启动时系统会停掉旧的. AutoJs6 6.8.1 起, 进程内的全部截图使用者默认共用一个屏幕捕获会话: 脚本, `engines.execScript` 等启动的子脚本, Node.js 与 Bun 脚本, 经 `web.enableDisplayCapture` 使用 getDisplayMedia 的网页, MCP Server / 3-Stove Agent 在无障碍截图不可用时的截图回退, 以及录屏.

- 第一个申请者弹出系统授权窗口并建立会话; 之后参数兼容的申请直接加入, 不弹窗, 也不再等待首帧延迟.
- 兼容判定: 申请者未显式指定的参数一律兼容, 因此无参的 `requestScreenCapture()` 可以加入任何非独占会话; 显式指定的 `orientation` (`none`, `portrait` 或 `landscape`; 默认的 `auto` 视为未指定) 与 `width` / `height` 必须与会话相同. Android 14 及以上版本的 "屏幕捕获范围" 设置值也须与建立会话时相同.
- 参数不兼容的申请者另建会话并再次弹出授权窗口, 系统随即停止原会话. 新申请者的控制台写明原因 (如 "方向 landscape 与当前会话的 auto 不同"), 原会话的参与者的控制台提示会话已被替换; 其下一次 `captureScreen()` 以默认参数自动重新申请, 因而通常直接加入新会话. 重新申请的次数不限.
- `isAsync: true` 的申请者独占会话: 已有会话时另建会话, 其他申请者遇到独占会话时同样另建会话. 两者交替申请时后来者胜, 与 6.8.0 相同.
- 同一时刻只允许一个录屏 ([video.record](video#m-record), Node.js / Bun 的 `screen_recorder.start` 等). 第二个录屏立即报错并注明正在录制的一方 (video.record 的错误码为 `LIMIT_EXCEEDED`), 不排队; 录制期间其他参与者的 `captureScreen()` 返回录制中的画面.
- 多个参与者同时截图时不相互排队: 各自取用会话中最新的一帧并同时复制, 同一时刻截图的参与者得到同一帧画面, 但每个参与者得到各自独立的图片, 回收其中一张不影响其他参与者. 画面持续变化时, 同时连续截图的参与者越多, 每张截图的耗时越高 (多份复制同时进行, 争用内存带宽, 视设备而定); 画面静止时与单个参与者基本相同.
- 参与者退出 ([stopScreenCapture()](#m-images-stopscreencapture), 脚本或执行结束, 网页关闭) 只离开会话, 其他参与者继续使用; 最后一个参与者离开后会话立即释放 (投影, 虚拟显示与前台服务一并停止), 之后的申请会再次弹出授权窗口.
- 截图期间 AutoJs6 的 "屏幕捕获器前台服务" 通知带有 "停止" 按钮: 点按后结束全部屏幕捕获会话, 效果与系统停止投影相同. 各参与者 (包括 Node.js / Bun 执行) 的控制台提示截图已从通知栏停止, 其下一次 `captureScreen()` 重新申请 (已授予 "投影媒体权限" 时不弹出授权窗口). 部分系统 (如 HyperOS) 没有停止屏幕捕获的系统入口, 可用此按钮停止.
- "屏幕捕获器前台服务" 通知的正文写明当前的捕获者: 脚本文件名, 网页标题, MCP 客户端名或插件名 (如 "当前捕获者: main.js"); 多个时写第一个与总数 (如 "当前捕获者: main.js 等 3 个"). 参与者加入或离开时更新通知内容, 不再次提醒. 已授予 "投影媒体权限" (不弹出授权窗口) 时, 可据此看出是谁在截图.
- Node.js 与 Bun 脚本以 `requireExistingPermission: true` 申请时加入其他脚本已有的兼容会话, 不弹窗; 没有会话, 会话是 isAsync 独占会话, 或共享已关闭时以 permission-denied 失败. 另建会话的原因与会话被替换的提示同样写入 Node.js / Bun 执行的控制台; 网页 (getDisplayMedia) 的原因只写入 logcat (标签 `ScreenCaptureSessions`).
- MCP Server / 3-Stove Agent 仍优先使用无障碍截图; 回退到屏幕捕获时加入已有会话, 不再弹出第二次授权窗口.
- 设置 > 脚本运行 > "屏幕捕获会话共享" (默认开启) 关闭后, 每个申请者各自申请权限并建立会话, 与 6.8.0 及之前版本相同 (多个申请者会相互打断). 更改对下一次申请生效, 不影响已有会话.

[getScreenCaptureOptions()](#m-images-getscreencaptureoptions) 返回值的 `isShared()` 与 `participants()` 可用于确认本脚本是否与他人共用会话.

两种减少授权窗口的方式作用不同, 可以同时使用:

| 方式 | 条件 | 效果 |
| --- | --- | --- |
| 屏幕捕获会话共享 | 无需额外权限, 默认开启 | 进程内多个使用者共用一次授权; 会话释放 (最后一个使用者退出) 后, 下一次申请仍会弹出授权窗口 |
| "投影媒体权限" | 由 ADB, Shizuku 或 Root 授予一次, 即 `appops set org.autojs.autojs6 PROJECT_MEDIA allow` | 系统授权窗口不再弹出, 包括会话释放后的再次申请与每次重新运行脚本 |

"投影媒体权限" 可在 AutoJs6 主页抽屉中开启 (需要 Shizuku 或 Root), 也可以用 ADB 或 [shizuku()](shizuku) 执行上述命令.

### [m] images.requestScreenCapture(options?)

**`Global`** **`Non-UI`** **`Overload 1/3`**

- **[ options ]** {{
    - orientation?: [string](dataTypes#string) | [number](dataTypes#number);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
    - isAsync?: [boolean](dataTypes#boolean);
    - async?: [boolean](dataTypes#boolean);
- }}
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否获得截图权限

请求屏幕捕获权限并等待用户选择. 默认选项为 `orientation = "auto"`, `width = -1`, `height = -1`, `isAsync = false`.

AutoJs6 6.8.1 起, 已有参数兼容的屏幕捕获会话 (其他脚本, 子脚本, Node.js / Bun 执行或网页建立的) 时直接加入, 立即返回 `true` 而不弹出授权窗口; 参数不兼容时另建会话, 见 [屏幕捕获会话共享](#screen-capture-session-sharing).

`orientation` 支持 `auto`, `none`, `portrait`, `landscape` 或对应整数 `0`, `-1`, `1`, `2`. `isAsync` 控制截图器是否持续异步产生帧, `async` 是其兼容别名.

此同步方法不能在 UI 线程调用. UI 模式应使用 [`requestScreenCaptureAsync()`](#m-images-requestscreencaptureasync-options).

### [m] images.requestScreenCapture(landscape)

**`Global`** **`Non-UI`** **`Overload 2/3`**

- **landscape** { [boolean](dataTypes#boolean) } - `true` 为横屏, `false` 为竖屏
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

### [m] images.requestScreenCapture(width, height)

**`Global`** **`Non-UI`** **`Overload 3/3`**

- **width** { [number](dataTypes#number) } - 捕获宽度
- **height** { [number](dataTypes#number) } - 捕获高度
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

此重载使用 `orientation = "none"`, 即不根据设备方向交换指定尺寸.

<span id="m-images-requestscreencaptureasync-options"></span>

### [m] images.requestScreenCaptureAsync(options?)

**`Global`** **`Async`** **`6.6.0`** **`Overload 1/3`**

- **[ options ]** {{
    - orientation?: [string](dataTypes#string) | [number](dataTypes#number);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
    - isAsync?: [boolean](dataTypes#boolean);
    - async?: [boolean](dataTypes#boolean);
- }}
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [boolean](dataTypes#boolean) 类型的授权结果

异步请求屏幕捕获权限. 参数和默认值与 `requestScreenCapture(options?)` 相同, 可在 UI 线程调用.

### [m] images.requestScreenCaptureAsync(landscape)

**`Global`** **`Async`** **`6.6.0`** **`Overload 2/3`**

- **landscape** { [boolean](dataTypes#boolean) }
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [boolean](dataTypes#boolean)

### [m] images.requestScreenCaptureAsync(width, height)

**`Global`** **`Async`** **`6.6.0`** **`Overload 3/3`**

- **width** { [number](dataTypes#number) }
- **height** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [boolean](dataTypes#boolean)

<span id="m-images-stopscreencapture"></span>

### [m] images.stopScreenCapture()

**`6.6.0`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

本脚本退出所在的屏幕捕获会话, 并将仍在等待的授权请求以 `false` 完成. 之后本脚本再次截图需要重新请求权限.

AutoJs6 6.8.1 起, 其他脚本或执行仍在使用该会话时会话继续保留, 最后一个参与者退出时才释放屏幕捕获资源, 见 [屏幕捕获会话共享](#screen-capture-session-sharing).

<span id="m-images-getscreencaptureoptions"></span>

### [m] images.getScreenCaptureOptions()

**`6.6.0`**

- <ins>**returns**</ins> { [ScreenCapturer.Options](#screencapturer-options) | [null](dataTypes#null) } - 本脚本所在屏幕捕获会话的选项

尚未获得截图权限, 已调用 stopScreenCapture, 或会话已被系统停止时返回 `null`.

AutoJs6 6.8.1 起, 返回值附带调用时刻的共享状态: `isShared()` (也可读取属性 `shared`) 表示是否有其他脚本, 执行或网页与本脚本共用会话, `participants()` 为会话当前的参与者数 (包括本脚本). 二者是调用时刻的快照, 之后有参与者加入或退出时不会更新. 参阅 [屏幕捕获会话共享](#screen-capture-session-sharing).

```js
requestScreenCapture();
let options = images.getScreenCaptureOptions();
console.log(`shared: ${options.shared}, participants: ${options.participants()}`);
```

Node.js 与 Bun 中的 getScreenCaptureOptions 返回普通对象 `{ width, height, orientation, shared, participants }`, 没有会话时返回 `null`.

<span id="m-capturescreen"></span>
<span id="image_m_capturescreen"></span>
<span id="m-images-capturescreen"></span>

### [m] images.captureScreen()

**`Global`** **`Overload 1/2`**

- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 当前屏幕图片

在后台脚本线程中, 若尚未请求权限, 此方法会先同步调用 `requestScreenCapture()`. UI 线程不会自动请求权限.

AutoJs6 6.8.1 起, 同一次执行中这样的自动申请被拒绝 (如在授权窗口中点按 "取消") 或超时后, 之后的 `captureScreen()` 不再弹出授权窗口, 直接抛出异常, 异常消息说明原因 (被拒绝或超时) 以及可以显式调用 `requestScreenCapture()` 重新申请. 显式申请不受此限制, 申请成功后自动申请恢复; 再次运行脚本 (新的一次执行) 时也重新允许自动申请.

截图模块会管理返回图片的缓存和更新, 通常不需要手动回收该对象. 若暂时取不到画面 (如屏幕关闭) 且已有可用的上一帧, 方法约 2.4 秒后返回上一帧的副本; 无任何有效帧时抛出异常.

AutoJs6 6.8.1 起, 此方法返回调用时屏幕的最新画面: 屏幕捕获会话保留最近的一帧, 画面持续变化时立即取用最新一帧; 画面静止 (系统没有产生新帧) 时最多只等待约两个刷新周期 (20 - 50 毫秒), 仍无新帧即返回最近一帧的副本, 不再每次等待新的一帧. 因此执行点击, 滑动或启动应用等操作后立即截图, 可能得到操作生效之前的画面; 需要某个操作之后的画面时, 先自行等待界面更新 (例如 `sleep()` 适当的时长, 或循环截图直到画面出现预期的变化) 再截图. 屏幕方向或尺寸改变, 开始或结束录屏, 以及屏幕点亮或熄灭之后的第一次截图会等待新的一帧, 不返回此前保留的画面. Node.js 与 Bun 脚本的 `images.captureScreen()` 同样如此. 多个脚本同时截图的行为见 [屏幕捕获会话共享](#screen-capture-session-sharing).

```js
requestScreenCapture();
click(500, 1000);
// 等待点击后的界面更新, 再截取其画面.
sleep(300);
let after = captureScreen();
```

本脚本的屏幕捕获会话被系统停止 (如通知栏的 "停止", 其他应用开始投影, 或参数不兼容的申请者另建会话) 后, 下一次调用以默认参数重新申请; 录屏期间返回录制中的画面. 参阅 [屏幕捕获会话共享](#screen-capture-session-sharing).

```js
requestScreenCapture();
let image = captureScreen();
console.log(`${image.width} x ${image.height}`);
```

### [m] images.captureScreen(path)

**`Global`** **`Overload 2/2`**

- **path** { [string](dataTypes#string) } - PNG 保存路径
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否保存成功

捕获当前屏幕并直接保存到指定路径.

### [m] images.on("screen_capture_available", listener)

**`Async`**

- **listener** { [Function](dataTypes#function) } - `(image: ImageWrapper) => void`
- <ins>**returns**</ins> { [object](dataTypes#object) } - 当前 `images` 对象

当截图请求使用 `isAsync = true` 时, 每个可用帧触发一次事件. 监听器收到的图片由调用方负责及时回收.

异步帧流独占屏幕捕获会话, 不与其他脚本共用; 其他申请者到来时另建会话, 异步会话随即被系统停止, 见 [屏幕捕获会话共享](#screen-capture-session-sharing).

同一帧还会依次触发兼容事件 `capture_available` 和 `screen_capture`. 三个事件传入同一个 `ImageWrapper`.

```js
images.on("screen_capture_available", (image) => {
    try {
        console.log(images.pixel(image, 0, 0));
    } finally {
        image.recycle();
    }
});

requestScreenCapture({
    orientation: "auto",
    isAsync: true,
});
```

## 找色

找色选项中的 `threshold` 默认为 `4`, 表示颜色通道差异阈值. 也可使用 `similarity`, 此时阈值按 `round(255 * (1 - similarity))` 换算. 同一选项对象不能同时包含 `threshold` 和 `similarity`.

### [m] images.detectColor(image, color, x, y, threshold?, algorithm?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **x** { [number](dataTypes#number) }
- **y** { [number](dataTypes#number) }
- **[ threshold = 4 ]** { [number](dataTypes#number) }
- **[ algorithm = "diff" ]** { [ColorDetectionAlgorithm](dataTypes#colordetectionalgorithm) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 指定位置是否匹配颜色

### [m] images.detectsColor(image, color, x, y, threshold?, algorithm?)

**`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **x** { [number](dataTypes#number) }
- **y** { [number](dataTypes#number) }
- **[ threshold = 4 ]** { [number](dataTypes#number) }
- **[ algorithm = "diff" ]** { [ColorDetectionAlgorithm](dataTypes#colordetectionalgorithm) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

已弃用的 `detectColor()` 别名.

### [m] images.detectMultiColors(image, x, y, firstColor, paths, options?)

**`6.6.0`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **x** { [number](dataTypes#number) } - 基准点横坐标
- **y** { [number](dataTypes#number) } - 基准点纵坐标
- **firstColor** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) } - 基准颜色
- **paths** { [number](dataTypes#number)[][] } - 相对颜色路径
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 指定基准点是否匹配整组颜色

`paths` 的每一项为 `[ dx, dy, color ]`, 坐标相对于 `(x, y)`.

### [m] images.detectsMultiColors(image, x, y, firstColor, paths, options?)

**`DEPRECATED`** **`6.6.0`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **x** { [number](dataTypes#number) }
- **y** { [number](dataTypes#number) }
- **firstColor** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **paths** { [number](dataTypes#number)[][] }
- **[ options ]** { [object](dataTypes#object) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

已弃用的 `detectMultiColors()` 别名.

### [m] images.findPointByColor(image, color, options?)

**`Overload 1/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) } - 首个匹配点

### [m] images.findPointByColor(image, color, x?, y?, width?, height?, threshold?)

**`Overload 2/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- **[ threshold = 4 ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

### [m] images.findColor(image, color, options?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ options ]** { [object](dataTypes#object) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByColor(image, color, options?)` 代替.

### [m] images.findColorInRegion(image, color, x?, y?, width?, height?, threshold?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- **[ threshold = 4 ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByColor()` 的位置参数重载代替.

### [m] images.findPointByColorExactly(image, color, x?, y?, width?, height?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

以阈值 `0` 查找完全匹配的颜色.

### [m] images.findColorEquals(image, color, x?, y?, width?, height?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByColorExactly()` 代替.

### [m] images.findPointsByColor(image, color, options?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType)[] } - 全部匹配点

### [m] images.findAllPointsForColor(image, color, options?)

**`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ options ]** { [object](dataTypes#object) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType)[] }

使用 `findPointsByColor()` 代替.

### [m] images.findPointByColors(image, firstColor, paths, options?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **firstColor** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **paths** { [number](dataTypes#number)[][] } - 每项为 `[ dx, dy, color ]`
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) } - 首个匹配模式的基准点

### [m] images.findMultiColors(image, firstColor, paths, options?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **firstColor** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **paths** { [number](dataTypes#number)[][] }
- **[ options ]** { [object](dataTypes#object) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByColors()` 代替.

### [m] images.findPointsByColors(image, firstColor, paths, options?)

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **firstColor** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **paths** { [number](dataTypes#number)[][] }
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType)[] } - 全部匹配模式的基准点

### [m] images.countPointsByColor(image, color, options?)

**`6.8.0`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **color** { [ColorInt](dataTypes#colorint) | [ColorHex](dataTypes#colorhex) | [ColorName](dataTypes#colorname) }
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - threshold?: [number](dataTypes#number);
    - similarity?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [number](dataTypes#number) } - 匹配像素的数量

统计图片 (或 `region` 区域) 中与指定颜色匹配的像素数量, 匹配规则与 [findPointsByColor](#m-images-findpointsbycolor-image-color-options) 相同 (RGB 各分量差值均不超过阈值).

结果直接由 OpenCV 掩码统计得到, 不会生成点数组, 适合判断某个区域是否 "大部分" 为某种颜色:

```js
let img = images.captureScreen();
let region = [ 100, 200, 300, 40 ];
let total = region[2] * region[3];
let ratio = images.countPointsByColor(img, "#ffffff", { region, threshold: 8 }) / total;
console.log(ratio > 0.9 ? "区域几乎为白色" : "区域不是白色");
img.recycle();
```

### [m] images.getMeanColor(image, region?)

**`6.8.0`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ region ]** { [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType) } - 统计区域, 默认为整张图片
- <ins>**returns**</ins> { [ColorInt](dataTypes#colorint) } - 平均颜色

计算图片 (或 `region` 区域) 各通道的平均值并合成为颜色整数. 灰度图返回不透明灰色, 无透明通道的图片 alpha 为 `255`.

```js
let img = images.captureScreen();
let mean = images.getMeanColor(img, [ 0, 0, 200, 100 ]);
console.log(colors.toHex(mean), colors.luminance(mean) > 0.5 ? "偏亮" : "偏暗");
img.recycle();
```

## 找图与特征匹配

### [m] images.findCircles(image, options?)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 灰度图或普通图片
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - dp?: [number](dataTypes#number);
    - minDst?: [number](dataTypes#number);
    - param1?: [number](dataTypes#number);
    - param2?: [number](dataTypes#number);
    - minRadius?: [number](dataTypes#number);
    - maxRadius?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [Circle](#circle)[] } - 检测到的圆

使用 OpenCV Hough 圆检测. 非灰度图片会先自动灰度化.

默认值为 `dp = 1`, `minDst = image.height / 8`, `param1 = 100`, `param2 = 100`, `minRadius = 0`, `maxRadius = 0`. 从 AutoJs6 6.8.0 起, 指定 `region` 时返回的 `x` 和 `y` 为原图坐标, 已包含区域偏移.

### [m] images.findPointByImage(image, template, options?)

**`Overload 1/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 待搜索图片
- **template** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 模板图片
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - weakThreshold?: [number](dataTypes#number);
    - threshold?: [number](dataTypes#number);
    - level?: [number](dataTypes#number);
    - scales?: [number](dataTypes#number) | [number](dataTypes#number)[];
- }}
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) } - 最佳匹配的左上角坐标

默认值为 `weakThreshold = 0.6`, `threshold = 0.9`, `level = -1`. `level = -1` 表示自动选择图像金字塔层数.

`scales` **`6.8.0`** 指定依次尝试的模板缩放比例 (含义与 [images.matchTemplate](#m-images-matchtemplate-image-template-options) 相同), 返回所有比例中相似度最高的匹配位置. 从 AutoJs6 6.8.0 起, 返回的坐标总是在原始分辨率上精确定位.

### [m] images.findPointByImage(image, template, x?, y?, width?, height?, threshold?)

**`Overload 2/2`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **template** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- **[ threshold = 0.9 ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

此重载仍使用 `weakThreshold = 0.6` 和 `level = -1`.

### [m] images.findImage(image, template, options?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **template** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ options ]** { [object](dataTypes#object) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByImage(image, template, options?)` 代替.

### [m] images.findImageInRegion(image, template, x?, y?, width?, height?, threshold?)

**`Global`** **`DEPRECATED`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **template** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ x = 0 ]** { [number](dataTypes#number) }
- **[ y = 0 ]** { [number](dataTypes#number) }
- **[ width = image.width - x ]** { [number](dataTypes#number) }
- **[ height = image.height - y ]** { [number](dataTypes#number) }
- **[ threshold = 0.9 ]** { [number](dataTypes#number) }
- <ins>**returns**</ins> { [OpenCVPoint](opencvPointType) | [null](dataTypes#null) }

使用 `findPointByImage()` 的位置参数重载代替.

### [m] images.matchTemplate(image, template, options?)

**`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 待搜索图片
- **template** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 模板图片
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - weakThreshold?: [number](dataTypes#number);
    - threshold?: [number](dataTypes#number);
    - level?: [number](dataTypes#number);
    - max?: [number](dataTypes#number);
    - scales?: [number](dataTypes#number) | [number](dataTypes#number)[];
    - useTransparentMask?: [boolean](dataTypes#boolean);
    - transparentMask?: [boolean](dataTypes#boolean);
- }}
- <ins>**returns**</ins> { [MatchingResult](#matchingresult) } - 匹配结果

默认值为 `weakThreshold = 0.6`, `threshold = 0.9`, `level = -1`, `max = 5`, `useTransparentMask = false`. `transparentMask` 是 `useTransparentMask` 的兼容别名, 仅在前者缺失时生效.

`max` 限制返回结果数量. 结果按相似度降序排列, 且不含区域相互重叠的重复项. 从 AutoJs6 6.8.0 起, 所有匹配都会在原始分辨率上精确定位 (此前在较粗的金字塔层级达到阈值的结果会直接返回, 坐标可能偏差数个像素).

`scales` (别名 `scale`) **`6.8.0`** 指定依次尝试的模板缩放比例, 可为单个数字或数组, 例如 `[ 0.8, 1, 1.25 ]`, 用于匹配在其他分辨率下截取的模板. 匹配结果的 [scale](#templatematch), [width](#templatematch) 与 [height](#templatematch) 反映实际采用的比例与尺寸, 无法放入图片的比例会被跳过. 比例须为正数.

开启透明遮罩后, 4 通道模板中 alpha 小于 `128` 的像素不参与比较, 适合带透明背景的图标模板. 图片与模板的通道数不同时 (如灰度图与彩色模板) 会自动转换为相同通道后再比较. 纯色模板 (各颜色通道几乎没有变化) 会自动改用平方差算法计算相似度, 不再因相关系数无定义而永远无法匹配.

```js
let result = images.matchTemplate("./screen.png", "./button.png", {
    region: [ 0, 0, 1080, 1200 ],
    threshold: 0.9,
    max: 5,
    scales: [ 0.9, 1, 1.1 ],
});
let best = result.best();
if (best !== null) {
    console.log(best.similarity, best.scale, best.rect);
    click(best.center.x, best.center.y);
}
```

### [m] images.detectAndComputeFeatures(image, options?)

**`6.6.0`** **`[6.8.0]`**

- **image** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **[ options ]** {{
    - region?: [number](dataTypes#number)[] | [AndroidRect](androidRectType) | [OpenCVRect](opencvRectType);
    - scale?: [number](dataTypes#number);
    - method?: [string](dataTypes#string) | [number](dataTypes#number);
    - maxFeatures?: [number](dataTypes#number);
    - grayscale?: [boolean](dataTypes#boolean);
- }}
- <ins>**returns**</ins> { [ImageFeatures](#imagefeatures) } - 特征描述对象

检测 `image` (或其 `region` 区域) 的关键点并计算描述子, 返回可反复用于 `matchFeatures()` 的特征对象.

`method` 支持 `SIFT` (默认, 精度高且对缩放和旋转稳定) 与 `ORB` (速度快, 二进制描述子), 或对应的内部整数常量.

`scale` 是检测前对区域应用的缩放比例, 取值范围 `(0, 8]`. 未指定或为 `0` 时自动确定: 不超过约 100 万像素的图片使用 `1`, 更大的图片按约 100 万像素且最长边不超过 `1600` 的规则缩小. 大于 `1` 的值会先放大图片, 适用于关键点不足的小图标 (如 `scale: 2`). 实际使用的比例可由 `ImageFeatures#scale` 读取.

`maxFeatures` 限制关键点数量 (按响应强度保留最优者). `0` 或未指定时使用方法默认值: `SIFT` 不限制, `ORB` 为 `20000`. 场景图纹理丰富时, 过小的上限会使目标区域的关键点被其他区域挤占而导致匹配失败.

检测始终在灰度图上进行 (SIFT 与 ORB 仅使用亮度信息), 1, 3, 4 通道图片均可直接传入, `grayscale` 仅为兼容保留. ORB 关键点的图像边界由 OpenCV 默认的 `31` 像素调整为 `15` 像素, 使小于 `63` 像素的图片也能检测到关键点.

纯色等没有关键点的图片返回 `count` 为 `0` 的特征对象, 参与匹配时结果为 `null` 而不抛出异常.

### [m] images.matchFeatures(scene, object, options?)

**`6.6.0`** **`[6.8.0]`**

- **scene** { [ImageFeatures](#imagefeatures) | [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 场景图片 (大图) 或其特征
- **object** { [ImageFeatures](#imagefeatures) | [ImageWrapper](imageWrapperType) | [string](dataTypes#string) } - 目标图片 (小图) 或其特征
- **[ options ]** {{
    - matcher?: [string](dataTypes#string) | [number](dataTypes#number);
    - threshold?: [number](dataTypes#number);
    - ransacThreshold?: [number](dataTypes#number);
    - minInliers?: [number](dataTypes#number);
    - drawMatches?: [string](dataTypes#string);
    - method?: [string](dataTypes#string) | [number](dataTypes#number);
    - scale?: [number](dataTypes#number);
    - maxFeatures?: [number](dataTypes#number);
- }}
- <ins>**returns**</ins> { [ObjectFrame](#c-images-objectframe) | [null](dataTypes#null) } - 目标四边形, 或 `null`

在场景中寻找目标, 返回目标四角在场景原图坐标系中的位置 (已还原 `region` 偏移与 `scale` 缩放).

两个参数均可直接传入图片或图片路径, 此时会按 `method`, `scale`, `maxFeatures` 选项即时检测特征并在匹配后自动回收. 传入的 [ImageFeatures](#imagefeatures) 不会被回收 (除非已标记为一次性对象), 可反复用于多次匹配.

匹配流程: 对目标的每个描述子在场景中取最近的两个描述子, 最近距离小于 `threshold` 倍次近距离时保留 (Lowe 比例测试); 保留的匹配不少于 `4` 对时用 RANSAC 估计单应矩阵, 重投影误差不超过 `ransacThreshold` (默认 `3` 像素) 的匹配为内点; 内点数不少于 `minInliers` (默认 `4`) 且目标四角的投影为凸的非退化四边形时返回 [ObjectFrame](#c-images-objectframe), 否则返回 `null`. 匹配数与内点数可由 `ObjectFrame#matches` 及 `ObjectFrame#inliers` 读取.

`threshold` 取值 `(0, 1]`, 越小越严格. 默认对 ORB 等二进制描述子为 `0.8`, 对 SIFT 等浮点描述子为 `0.7`.

`matcher` 是 `org.opencv.features2d.DescriptorMatcher` 的静态常量名 (不区分大小写, 可用 `-` 代替 `_`) 或常量值. 未指定时, 二进制描述子使用 `BRUTEFORCE_HAMMING`, 浮点描述子使用 `FLANNBASED`. 与描述子类型不兼容的指定 (如 ORB 搭配 `FLANNBASED`, SIFT 搭配 `BRUTEFORCE_HAMMING`) 会自动改为对应的默认值而不再抛出异常.

场景与目标须使用相同的检测方法, 否则抛出异常. 任一特征对象已回收时同样抛出异常.

`drawMatches` 可指定匹配示意图的 JPG 保存路径 (目标图与场景图并排并以连线标出匹配), 用于调试.

目标较小 (如小于 `100` 像素的图标) 时, 建议使用默认的 `SIFT` 并配合 `scale: 2` 放大目标以获取足够的关键点; `ORB` 因关键点边界限制更适合较大的目标.

```js
let scene = images.captureScreen();
let frame = images.matchFeatures(scene, "./icon.png");
if (frame !== null) {
    console.log(`center: ${frame.center}, angle: ${frame.angle.toFixed(1)}, inliers: ${frame.inliers}`);
    click(frame.centerX, frame.centerY);
}
scene.recycle();
```

## 相似度

除 `isEqual()` 外, 本节方法的图片参数接受 [ImageWrapper](imageWrapperType), 图片路径 [string](dataTypes#string) 或 [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html). 两张图片必须满足所选算法的尺寸和通道要求, 否则 OpenCV 或相似度实现会抛出异常.

### [m] images.psnr(imageA, imageB)

**`6.6.0`**

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 峰值信噪比

结果通常越大表示差异越小.

### [m] images.ssim(imageA, imageB)

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 结构相似性指数

结果通常越接近 `1` 表示结构越相似.

### [m] images.mssim(imageA, imageB)

**`6.6.0`**

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 平均结构相似性指数

结果通常越接近 `1` 表示结构越相似.

### [m] images.hist(imageA, imageB)

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 直方图相关性

### [m] images.mse(imageA, imageB)

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 均方误差

结果越小表示差异越小, 完全相同为 `0`. 8 位图像的最大值为 `65025` (即 `255 * 255`).

### [m] images.ncc(imageA, imageB)

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- <ins>**returns**</ins> { [number](dataTypes#number) } - 归一化互相关结果

结果通常越接近 `1` 表示相关性越高.

### [m] images.isEqual(imageA, imageB)

**`[6.8.0]`**

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) }
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 像素是否完全相同

尺寸或类型不同时返回 `false`. 从 AutoJs6 6.8.0 起逐通道精确比较, 任一通道 (含 alpha) 相差 `1` 也会返回 `false`.

### [m] images.getSimilarity(imageA, imageB, options?)

**`6.6.0`** **`[6.8.0]`**

- **imageA** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **imageB** { [ImageWrapper](imageWrapperType) | [string](dataTypes#string) | [Mat](https://docs.opencv.org/4.x/javadoc/org/opencv/core/Mat.html) }
- **[ options ]** {{
    - metric?: [string](dataTypes#string);
    - type?: [string](dataTypes#string);
- }}
- <ins>**returns**</ins> { [number](dataTypes#number) } - 所选算法的原始结果

`metric` 支持 `psnr`, `ssim`, `mssim`, `hist`, `mse` 和 `ncc`, 默认值为 `mssim`. `type` 是兼容别名, 仅在 `metric` 缺失时使用. 拼写 `pnsr` 会兼容为 `psnr`.

## 资源状态

### [m] images.isRecycled(...images)

- **...images** { ...([ImageWrapper](imageWrapperType))[] } - 待检查的图片
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否全部为已回收图片

无参数时返回 `true`. 任一参数不是 `ImageWrapper` 或尚未回收时返回 `false`.

### [m] images.recycle(...images)

- **...images** { ...([ImageWrapper](imageWrapperType))[] } - 待回收的图片
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否全部成功回收

已回收的图片视为成功. 无参数时返回 `true`. 任一参数不是 `ImageWrapper` 或回收时发生异常, 结果为 `false`.

单个图片也可直接调用 [`ImageWrapper#recycle()`](imageWrapperType#m-recycle).

## 类型

### Circle

圆检测结果.

- **x** { [number](dataTypes#number) } - 圆心横坐标
- **y** { [number](dataTypes#number) } - 圆心纵坐标
- **radius** { [number](dataTypes#number) } - 半径

<span id="screencapturer-options"></span>

### ScreenCapturer.Options

`images.getScreenCaptureOptions()` 返回的 Java 记录类型.

#### [m#] width()

- <ins>**returns**</ins> { [number](dataTypes#number) }

返回捕获宽度选项.

#### [m#] height()

- <ins>**returns**</ins> { [number](dataTypes#number) }

返回捕获高度选项.

#### [m#] orientation()

- <ins>**returns**</ins> { [number](dataTypes#number) } - `-1`, `0`, `1` 或 `2`

返回捕获方向选项.

#### [m#] density()

- <ins>**returns**</ins> { [number](dataTypes#number) } - 屏幕密度

返回创建虚拟显示时使用的屏幕密度.

#### [m#] isAsync()

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

返回截图器是否使用异步帧模式.

#### [m#] isShared()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

返回调用 getScreenCaptureOptions 时是否有其他脚本, 执行或网页与本脚本共用屏幕捕获会话. 也可读取属性 `shared`.

#### [m#] participants()

**`6.8.1`**

- <ins>**returns**</ins> { [number](dataTypes#number) }

返回调用 getScreenCaptureOptions 时屏幕捕获会话的参与者数, 包括本脚本.

<span id="c-images-objectframe"></span>

### [C] images.ObjectFrame

**`6.8.0`**

由 4 个 [OpenCVPoint](opencvPointType) 表示的特征匹配边框类. 四角与目标图片自身的四角一一对应, 因此旋转或透视变形的目标会得到旋转的边框, 可通过 `angle` 与 `bounds` 读取旋转角度及轴对齐外接矩形.

#### [c] images.ObjectFrame(topLeft, topRight, bottomLeft, bottomRight, matches?, inliers?)

- **topLeft** { [OpenCVPoint](opencvPointType) }
- **topRight** { [OpenCVPoint](opencvPointType) }
- **bottomLeft** { [OpenCVPoint](opencvPointType) }
- **bottomRight** { [OpenCVPoint](opencvPointType) }
- **[ matches = `0` ]** { [number](dataTypes#number) } - 通过比例测试的匹配数
- **[ inliers = `0` ]** { [number](dataTypes#number) } - RANSAC 内点数
- <ins>**returns**</ins> { [ObjectFrame](#c-images-objectframe) }

创建一个对象边框.

#### [p#] ObjectFrame#topLeft

**`READONLY`**

- { [OpenCVPoint](opencvPointType) }

#### [p#] ObjectFrame#topRight

**`READONLY`**

- { [OpenCVPoint](opencvPointType) }

#### [p#] ObjectFrame#bottomLeft

**`READONLY`**

- { [OpenCVPoint](opencvPointType) }

#### [p#] ObjectFrame#bottomRight

**`READONLY`**

- { [OpenCVPoint](opencvPointType) }

#### [p#] ObjectFrame#centerX

**`READONLY`**

- { [number](dataTypes#number) }

#### [p#] ObjectFrame#centerY

**`READONLY`**

- { [number](dataTypes#number) }

#### [p#] ObjectFrame#center

**`READONLY`**

- { [OpenCVPoint](opencvPointType) }

#### [p#] ObjectFrame#width

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 上边长度, 即目标在场景中的宽度

#### [p#] ObjectFrame#height

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 左边长度, 即目标在场景中的高度

#### [p#] ObjectFrame#angle

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 上边的旋转角度 (度), 取值 `(-180, 180]`

正值表示屏幕上的顺时针方向. 未旋转的目标约为 `0`.

#### [p#] ObjectFrame#bounds

**`6.8.0`** **`READONLY`**

- { [OpenCVRect](opencvRectType) } - 四角点的轴对齐外接矩形

#### [p#] ObjectFrame#points

**`6.8.0`** **`READONLY`**

- { [OpenCVPoint](opencvPointType)[] } - 场景坐标系中的内点

#### [p#] ObjectFrame#matches

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 通过比例测试的匹配数

#### [p#] ObjectFrame#inliers

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 支撑该边框的 RANSAC 内点数

内点数越多, 边框越可靠.

#### [m#] ObjectFrame#summary()

- <ins>**returns**</ins> { [string](dataTypes#string) } - 四角点, 中心点, 尺寸, 角度及匹配统计摘要

### MatchingResult

`images.matchTemplate()` 返回的匹配结果.

#### [p#] MatchingResult#matches

**`READONLY`**

- { [TemplateMatch](#templatematch)[] } - 匹配项数组

#### [p#] MatchingResult#points

**`READONLY`**

- { [OpenCVPoint](opencvPointType)[] } - 匹配点数组

#### [p#] MatchingResult#size

**`6.8.0`** **`READONLY`**

- { [number](dataTypes#number) } - 匹配数量

#### [m#] MatchingResult#isEmpty()

**`6.8.0`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否没有任何匹配

#### [m#] MatchingResult#isNotEmpty()

**`6.8.0`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否至少有一个匹配

#### [m#] MatchingResult#filter(predicate)

**`6.8.0`**

- **predicate** { [Function](dataTypes#function) } - `(match: TemplateMatch) => boolean`
- <ins>**returns**</ins> { [MatchingResult](#matchingresult) } - 仅包含使 `predicate` 返回真值的匹配的新结果

原 `MatchingResult` 不会被修改:

```js
let result = images.matchTemplate(img, template, { max: 20 });
let upperHalf = result.filter(m => m.center.y < img.height / 2);
console.log(upperHalf.size);
```

#### [m#] MatchingResult#first()

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

返回当前顺序中的第一项. 未经排序时, 结果按相似度降序排列, 第一项即最佳匹配.

#### [m#] MatchingResult#last()

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

返回当前顺序中的最后一项.

#### [m#] MatchingResult#leftmost()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

#### [m#] MatchingResult#rightmost()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

#### [m#] MatchingResult#topmost()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

#### [m#] MatchingResult#bottommost()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

#### [m#] MatchingResult#best()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

#### [m#] MatchingResult#worst()

**`[6.8.0]`**

- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) }

从 AutoJs6 6.8.0 起, 上述方向和相似度选择方法会按完整浮点值正确比较.

#### [m#] MatchingResult#findMax(comparator)

- **comparator** { java.util.Comparator<[TemplateMatch](#templatematch)> | [null](dataTypes#null) } - Java 比较器
- <ins>**returns**</ins> { [TemplateMatch](#templatematch) | [null](dataTypes#null) } - 按比较器排在最前的匹配; 没有匹配或比较器为 `null` 时为 `null`

`leftmost()`, `best()` 等方法的底层实现. 脚本中通常使用 `sortBy` 或上述方法.

#### [m#] MatchingResult#sortBy(direction)

**`Overload 1/2`**

- **direction** { [string](dataTypes#string) } - 排序方向
- <ins>**returns**</ins> { [MatchingResult](#matchingresult) } - 新的排序结果

方向由 `left`, `right`, `top`, `bottom`, `best`, `worst` 组成. 可使用 `-` 连接多个排序条件, 例如 `left-top`.

#### [m#] MatchingResult#sortBy(compareFn)

**`Overload 2/2`** **`[6.8.0]`**

- **compareFn** { [Function](dataTypes#function) } - `(a: TemplateMatch, b: TemplateMatch) => number`
- <ins>**returns**</ins> { [MatchingResult](#matchingresult) } - 新的排序结果

原 `MatchingResult` 不会被修改. 比较函数只需返回任意数字, 仅其符号有效 (从 AutoJs6 6.8.0 起, 返回小数不再抛出类型转换异常):

```js
let byX = result.sortBy((a, b) => a.point.x - b.point.x);
```

### TemplateMatch

**`[6.8.0]`**

- **point** { [OpenCVPoint](opencvPointType) } - 模板左上角坐标
- **similarity** { [number](dataTypes#number) } - 匹配相似度
- **width** { [number](dataTypes#number) } - 匹配区域宽度 (模板在匹配比例下的宽度) **`6.8.0`**
- **height** { [number](dataTypes#number) } - 匹配区域高度 (模板在匹配比例下的高度) **`6.8.0`**
- **scale** { [number](dataTypes#number) } - 产生该匹配的模板缩放比例, 未指定 `scales` 时为 `1` **`6.8.0`**
- **center** { [OpenCVPoint](opencvPointType) } - 匹配区域的中心点 **`6.8.0`**
- **rect** { [OpenCVRect](opencvRectType) } - 匹配区域对应的矩形 **`6.8.0`**

```js
let match = images.matchTemplate(img, template).best();
if (match !== null) {
    click(match.center.x, match.center.y);
}
```

### ImageFeatures

`images.detectAndComputeFeatures()` 返回的特征描述对象.

#### [p#] ImageFeatures#count

**`6.8.0`**

- { [number](dataTypes#number) } - 检测到的关键点数量

为 `0` 时 (如纯色图片) 匹配结果必为 `null`.

#### [p#] ImageFeatures#method

**`6.8.0`**

- { [string](dataTypes#string) } - 检测方法名称, 如 `"SIFT"` 或 `"ORB"`

#### [p#] ImageFeatures#scale

- { [number](dataTypes#number) } - 特征计算时实际使用的缩放比例

#### [p#] ImageFeatures#region

- { [OpenCVRect](opencvRectType) } - 特征对应的原图区域

匹配结果会使用此区域还原到原图坐标.

#### [p#] ImageFeatures#recycled

- { [boolean](dataTypes#boolean) } - 是否已回收

该字段与 `isRecycled()` 返回相同的资源状态.

#### [m#] ImageFeatures#isRecycled()

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) }

返回特征资源是否已回收.

#### [m#] ImageFeatures#recycle()

- <ins>**returns**</ins> { [void](dataTypes#void) }

释放特征点和描述符资源. 重复调用不会再次释放.

#### [m#] ImageFeatures#setOneShot(enabled)

- **enabled** { [boolean](dataTypes#boolean) }
- <ins>**returns**</ins> { [ImageFeatures](#imagefeatures) }

设置一次性资源标记并返回当前对象.

#### [m#] ImageFeatures#oneShot()

- <ins>**returns**</ins> { [ImageFeatures](#imagefeatures) }

将对象标记为一次性对象. 它被 `matchFeatures()` 使用后会自动回收.

#### [m#] ImageFeatures#shoot()

- <ins>**returns**</ins> { [void](dataTypes#void) }

仅当对象已标记为一次性时执行回收.
