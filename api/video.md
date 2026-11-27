# 视频 (Video)

<!-- runtime-support:begin video -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `video`, `video.subtitles` | `autojs6:video`, `$autojs.video` | `autojs6:video`, `$autojs.video` | `host.video` |
| 状态 | 已支持 40 项 | 已支持 40 项 | 已支持 40 项 | 需授权 40 项 |
| 授权 | - | - | - | `mediastudio.control` 40 项 |

差异项 (4 项): 下表列出入口, 状态或授权与同列多数 API 不同的 API, 未列出的 API 与同列多数一致.

| API | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- |
| `video.subtitles.parse` | <span title="bridged">已支持</span>: `subtitles.parse` (`autojs6:video`) | <span title="bridged">已支持</span>: `subtitles.parse` (`autojs6:video`) | <span title="capability-gated">需授权</span> `mediastudio.control`: `host.video.subtitles.parse` |
| `video.subtitles.parseAsync` | <span title="bridged">已支持</span>: `subtitles.parseAsync` (`autojs6:video`) | <span title="bridged">已支持</span>: `subtitles.parseAsync` (`autojs6:video`) | <span title="capability-gated">需授权</span> `mediastudio.control`: `host.video.subtitles.parseAsync` |
| `video.subtitles.write` | <span title="bridged">已支持</span>: `subtitles.write` (`autojs6:video`) | <span title="bridged">已支持</span>: `subtitles.write` (`autojs6:video`) | <span title="capability-gated">需授权</span> `mediastudio.control`: `host.video.subtitles.write` |
| `video.subtitles.writeAsync` | <span title="bridged">已支持</span>: `subtitles.writeAsync` (`autojs6:video`) | <span title="bridged">已支持</span>: `subtitles.writeAsync` (`autojs6:video`) | <span title="capability-gated">需授权</span> `mediastudio.control`: `host.video.subtitles.writeAsync` |

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`video` 模块用于在脚本中录屏, 以及借助 3-Slate Studio 插件加工视频: 按时间裁剪, 拼接, 变速, 缩放 / 旋转 / 裁切 / 翻转, 文字与图片叠加, 抽帧与缩略图, 转 GIF, 抽取或去除音轨, 转码, 多轨时间线合成 (转场, 叠加与字幕) 以及字幕烧录. 音频的录制与加工见 [音频 (Audio)](audio).

本模块自 AutoJs6 6.8.1 起提供. 录屏 ([video.record](#m-record)) 由 AutoJs6 自己完成, 不需要插件. 其余加工方法由外置的 3-Slate Studio 插件 (AutoJs6-Plugin-Three-Slate-Studio) 1.0.0 及以上版本执行: AutoJs6 检查参数并补全默认输出路径, 再把请求交给插件, 插件在自己的进程中编解码并写出文件. 插件缺失时加工方法抛出 (或以 Promise 拒绝) `code` 为 `PLUGIN_UNAVAILABLE` 的 [MediaStudioError](#c-mediastudioerror), 其消息为插件中心的本地化缺插件提示; 插件被禁用或未授权时为 `PLUGIN_DISABLED`; 插件版本或契约不兼容时为 `PLUGIN_INCOMPATIBLE`. [video.isAvailable](#m-isavailable) 可预先探测. 插件的安装, 权限与界面见 [3-Slate Studio](threeSlateStudio).

打包应用: AutoJs6 6.8.1 起打包应用不再带本模块与 3-Slate Studio 插件对接的实现, 无论设备上是否安装了 3-Slate Studio 插件, 打包应用中的脚本都不能加工视频, 录屏不受影响. 打包应用中 `video` 仍然存在: [video.record](#m-record) 与 AutoJs6 中相同, [video.isAvailable](#m-isavailable) 返回 `false`, [video.cancelAll](#m-cancelall) 返回 `0`; [video.version](#m-version), [video.tasks](#m-tasks), 各加工方法与 [video.subtitles](#p-subtitles) 的方法抛出 (`Async` 形态以 Promise 拒绝, Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的 [MediaStudioError](#c-mediastudioerror), 消息说明该功能只在 AutoJs6 中可用, 例如 `video.trim: only available in AutoJs6, not in packaged applications.` (文字随打包应用的语言变化). Node.js 与 Bun 中 `isAvailable` 与 `cancelAll` 同样兑现 `false` 与 `0`. [audio](audio) 模块相同.

本模块在 Rhino 中注册为全局名称 `video`, 并提供 `$video` 别名, 二者指向同一对象. [audio](audio) 模块与它共用任务表, 错误类型与参数约定. 本页的签名与同步返回值描述 Rhino; Node.js 与 Bun 见 [Node.js 与 Bun](#nodejs-与-bun).

```js
let clip = video.trim('/sdcard/Movies/a.mp4', { start: 2000, duration: 5000 });
let gif = video.toGif(clip.path, { fps: 10, width: 480 });
console.log(gif.path, gif.sizeBytes);
```

## 准备工作

1. 在插件中心安装并启用 3-Slate Studio. 安装向导把它列在 "工具" 分类中.
2. 授予插件 "所有文件访问" 权限. 插件按脚本给出的路径直接读写文件, 默认输出目录也位于共享存储, 插件未获授权时加工失败于 `STORAGE_PERMISSION_DENIED`, 同时打开插件的授权页面 (每分钟至多一次). [video.frame](#m-frame) 不留下文件, 但同样需要该权限: 插件先把画面写成默认输出目录中的隐藏临时图片, 再由 AutoJs6 读取并删除. 输入与输出都位于插件私有目录 (`Android/data/io.github.supermonster003.autojs6.plugin.three.slate.studio/`) 时不需要该权限.
3. 录屏前先调用 [images.requestScreenCapture](image#m-images-requestscreencapture-options) 取得截图会话, 见 [video.record](#m-record).

## 参数约定

- 输入与输出都是文件路径. 相对路径按脚本工作目录解析 (与 [files.path](files#m-path) 相同), 不接受 `content://`, `file://` 等 URI.
- 必需参数之后的参数按类型识别: 字符串为输出路径, 对象为选项, `null` 与 `undefined` 表示使用默认输出. 输出路径与选项的先后顺序不限, 但各至多一个, 出现第二个字符串或第二个对象时以 `INVALID_OPTIONS` 拒绝. 本页按常见顺序书写签名, 例如 `video.trim(src, options?, output?)` 也可以写作 `video.trim(src, output, options)`.
- 选项像 `JSON.stringify` 一样序列化后交给插件, 回调函数 `onProgress` 被单独取出. 未知的选项键按名称以 `INVALID_OPTIONS` 拒绝, 类型或取值范围错误同样为 `INVALID_OPTIONS`, 错误消息写明键名; 输入个数, GIF 帧数等上限为 `LIMIT_EXCEEDED`. 时间以毫秒计, 除另有说明外须为整数.
- 显式输出路径的扩展名须与操作相符: 视频为 `.mp4`, [extractAudio](#m-extractaudio) 为 `.m4a`, `.wav`, `.flac` 或 `.ogg`, 图片为 `.png`, `.jpg` 或 `.jpeg`, GIF 为 `.gif` (不区分大小写), 否则为 `UNSUPPORTED_FORMAT`. 音频与图片的扩展名在省略 `format` 选项时决定输出格式, 两者同时给出时须一致. 输出文件已存在, 或者正被本脚本另一个未完成的任务使用时为 `IO_ERROR`.
- 编码视频的操作默认使用 H.264, `codec: 'h265'` 可选; 设备没有所需编码器时为 `UNSUPPORTED_FORMAT`. 视频码率省略时由插件按尺寸与帧率估算 (1080p 30 fps 的 H.264 约 8 Mbit/s, H.265 取其 0.6 倍).

## 默认输出

省略输出路径时, 输出写到以下位置, 与插件界面工具箱的默认目录相同. 表中的 `/sdcard` 指设备的主共享存储.

| 输出 | 目录 | 文件名 |
| --- | --- | --- |
| 视频加工结果 | `/sdcard/Movies/3-Slate Studio/` | `<源名>-<操作>-<yyyyMMdd-HHmmss>.mp4` |
| [extractAudio](#m-extractaudio) 与 [audio](audio) 的加工结果 | `/sdcard/Music/3-Slate Studio/` | `<源名>-<操作>-<yyyyMMdd-HHmmss>.m4a` (或 `format` 指定的扩展名) |
| [thumbnail](#m-thumbnail), [toGif](#m-togif) 与 [frames](#m-frames) | `/sdcard/Pictures/3-Slate Studio/` | 缩略图 `.jpg`, GIF `.gif`, 抽帧为同名文件夹 |
| 录屏 [video.record](#m-record) | `/sdcard/Movies/AutoJs6/` | `screen-<yyyyMMdd-HHmmss>.mp4` |
| 录音 [audio.record](audio#m-record) | `/sdcard/Music/AutoJs6/` | `audio-<yyyyMMdd-HHmmss>.m4a` (或 `.wav`) |

- `<源名>` 为第一个输入的文件主名, 没有单一来源的操作 ([concat](#m-concat), [compose](#m-compose), [audio.mix](audio#m-mix)) 为 `slate`; `<操作>` 为操作名, 例如 `trim`, `toGif`, `audioMix`.
- 名称已被占用 (已有同名文件或文件夹, 或是本脚本未完成任务的输出) 时依次追加 `-1`, `-2` 等序号.
- 加工结果在完成后登记到系统媒体库, 相册与音乐应用随即可见; [video.frame](#m-frame) 的临时图片与字幕文件不登记. 录制结果保存后同样经媒体扫描登记.
- 插件设置页的 "输出目录" 只影响插件界面的工具箱, 不改变脚本的默认输出.

## 任务, 进度与取消

- 同步形态阻塞当前线程直至任务结束, 不能在 UI 线程调用 (抛出 `INVALID_OPTIONS`). UI 模式中请使用对应的 `Async` 形态, 它返回 Promise, 可以在 UI 线程调用, 错误以 [MediaStudioError](#c-mediastudioerror) 拒绝 Promise.
- `options.onProgress(progress)` 接收 [MediaStudioProgress](#mediastudioprogress). 同步形态在调用线程上执行回调, `Async` 形态在脚本线程上执行; 同一任务的两次进度至少间隔 200 ms. 回调抛出的第一个错误在任务结束后抛出 (`Async` 形态以它拒绝 Promise).
- 插件同时编码至多 2 个任务 (插件设置页的 "任务并发数" 可改为 1), 其余排队; 同一脚本未完成的加工任务至多 4 个, 第 5 个失败于 `TASK_LIMIT`. 插件设置页的 "硬件编码器偏好" 同样作用于脚本的任务.
- 停止脚本或调用 [video.cancelAll](#m-cancelall) 会取消未完成的任务, 插件删除写到一半的输出, 调用以 `TASK_CANCELLED` 结束. 正在进行的录制在脚本停止时自动停止并保存.
- [video.tasks](#m-tasks) 列出本脚本的插件任务 (video 与 audio 共用一张表), 插件界面的 "任务" 页也显示它们.
- 结果的 `warnings` 数组给出不中断任务的提示: `OUTPUT_LARGE` (输出或某个输入超过 2 GiB), `DURATION_LONG` (超过 60 分钟), 以及自由文本, 例如裁剪改为重编码, 混音被整体缩放, 转场被 GPU 回退替换.
- AutoJs6 等待插件接受请求至多 10 秒 ([probe](#m-probe) 为 30 秒), 任务本身不限时长. 长任务运行满 10 秒后, 插件启动带进度通知的前台服务.

## 时间线 (Timeline)

[video.compose](#m-compose) 按一个时间线对象合成视频: 多条视频轨与音频轨, 片段间的转场, 文字与图片叠加, 以及字幕. 插件界面的时间线剪辑器导出时使用同一管线, 其工程文件 (`.slate.json`) 就是这个对象加上界面状态, 剪辑器的结果页给出等价的 `video.compose` 代码.

```js
let timeline = {
    width: 1280, height: 720, frameRate: 30, background: '#000000',
    video: [{
        clips: [
            { src: '/sdcard/Movies/a.mp4', start: 0, end: 8000 },
            { src: '/sdcard/Movies/b.mp4', start: 2000, end: 10000, transition: { type: 'dissolve', duration: 500 } },
        ],
    }],
    audio: [{
        clips: [{ src: '/sdcard/Music/bgm.m4a', end: 15500, volume: 0.4, fadeIn: 1000, fadeOut: 2000 }],
    }],
    overlays: [
        { type: 'text', text: 'Hello', from: 1000, to: 4000, x: '50%', y: '10%', fontSize: 48, stroke: '#000000' },
    ],
    subtitles: { src: '/sdcard/Movies/a.srt', style: { fontSize: 40 } },
};
let result = video.compose(timeline, { onProgress: p => console.log(p.stage, p.percent) });
console.log(result.path, result.durationMillis);
```

顶层键:

| 键 | 说明 |
| --- | --- |
| `width` / `height` | 输出尺寸, 16 - 8192, 向下取偶数. 省略时取第一条视频轨第一段经裁切与旋转后的尺寸 |
| `frameRate` | 输出帧率, 整数 1 - 120, 默认 30 |
| `background` | 无画面处的底色, 颜色写法同叠加的 `color`, 默认黑色 |
| `video` | 视频轨数组, 至多 8 条; 每条为 `{ clips: [...] }`. 数组顺序即叠放顺序, `video[0]` 在最下层 |
| `audio` | 音频轨数组, 至多 16 条; 每条为 `{ clips: [...] }` |
| `overlays` | 叠加物数组, 写法同 [video.overlay](#m-overlay) 的 `overlays`, 位于全部视频轨之上; 空数组表示无叠加 |
| `subtitles` | 字幕 `{ src, style? }` 或 `{ cues, style? }`, 写法同 [video.burnSubtitles](#m-burnsubtitles) (`style` 不含 `codec` / `bitRate`), 画在叠加物之上 |

整个时间线至少有一个视频片段, 片段 (视频与音频合计) 至多 256 个.

视频片段:

| 键 | 说明 |
| --- | --- |
| `src` | 源文件的绝对路径 (脚本中可写相对路径, AutoJs6 先解析为绝对路径), 必需 |
| `start` / `end` | 取用的源区间, `end` 不含; `start` 默认 0, `end` 省略时到源结尾 |
| `at` | 片段在时间线上的开始位置; 省略时紧接同一轨道的上一段 (首段为 0) |
| `speed` | 播放速度 0.25 - 8, 默认 1, 声音保持音高 |
| `volume` | 片段自带声音的音量, 线性倍数 0 - 16, 默认 1 |
| `transform` | `{ scale?, rotate?, crop?, flip?, fit? }`: `scale` 大于 0 且至多 8, 默认 1; `rotate` 为 90 的倍数 (顺时针); `crop` 为 `{ x?, y?, width, height }` (像素); `flip` 为 `none`, `horizontal`, `vertical` 或 `both`; `fit` 为 `contain` (默认), `cover` 或 `stretch` |
| `transition` | 与上一段之间的转场 `{ type, duration?, direction? }`, 见下表; 首段不能有转场 |

音频片段有 `src`, `start`, `end`, `at` 与 `volume` (含义同视频片段), 另有 `fadeIn` 与 `fadeOut` (淡入, 淡出的时长).

转场 (`transition.type`), 时长 `duration` 为 100 - 3000 ms, 默认 500:

| 类型 | 效果 | 与上一段重叠 |
| --- | --- | --- |
| `cut` | 直接切换, 忽略时长 | 否 |
| `fade` | 先淡出到黑场, 再淡入, 两侧各占时长的一半 | 否 |
| `dissolve` | 叠化 | 是 |
| `slide` | 推移, `direction` 为 `left` (默认), `right`, `up` 或 `down` | 是 |
| `wipe` | 擦除, `direction` 同上 | 是 |
| `zoom` | 上一段放大淡出, 本段由小放大 | 是 |
| `blur` | 模糊叠化 | 是 |

定位规则 (插件探测源文件之后检查):

- 同一轨道的片段不能重叠, 只有带重叠转场的片段在上一段结尾之前 `duration` 开始; 这种片段若显式给出 `at`, 必须恰好等于该位置. 转场不能长于前后任一片段.
- 片段之间的空档与全部轨道之外的时段显示 `background`, 并且无声. 输出时长为所有片段结尾的最大值.
- 叠加物与字幕的时间按时间线计算.
- 错误消息带有从 `timeline.` 起的字段路径, 例如 `timeline.video[0].clips[1].at (1000) must be 2500 ...`; 合成失败时不留下半成品文件.

GPU 回退: `fade`, `wipe` 与 `blur` 使用着色器, 设备的 GPU 处理失败时, 插件先把 `wipe` / `blur` 换成 `dissolve`, `fade` 换成 `cut` 重新导出, 仍失败则全部换成 `cut`, 每次替换都在结果的 `warnings` 中说明.

同时解码的来源: 带重叠转场的视频轨在转场期间同时解码前后两段, 因此一个时间线至多约有 8 x 2 + 16 = 32 个来源同时解码, 超出设备编解码器的能力时导出失败于 `CODEC_ERROR`, 消息给出估算的来源数并建议减少视频轨或重叠转场. 实测 Sony G8441 (Android 9), XQ-AT72 (Android 12) 与 XQ-DQ72 (Android 13) 上 6 条带重叠转场的视频轨加 16 条音频轨可以导出, 8 + 16 则失败.

合成的音轨与 [audio.mix](audio#m-mix) 一样分两遍处理: 各来源相加后会削波时整体缩放到 -1 dBFS, 并在 `warnings` 中报告峰值与缩放量; 不会削波时保持原电平.

## 字幕 (Subtitles)

[video.burnSubtitles](#m-burnsubtitles), 时间线的 `subtitles` 与 [video.subtitles](#p-subtitles) 使用同一套字幕规则.

- 字幕条目 (cue) 为 `{ start, end, text }`: 时间为整数毫秒, `end` 大于 `start`; `text` 为 1 - 1000 个字符, 不能只有空白, 可以含 SRT 标记 (`<b>`, `<i>`, `<u>`, `<font color>`), 换行用 `\n`. 一个数组至多 10000 条.
- 字幕文件至多 16 MiB, 编码为 UTF-8 (可带 BOM) 或带 BOM 的 UTF-16; 非法的 UTF-8 字节被替换并给出警告. 格式先按扩展名 (`.srt` / `.ass` / `.ssa`), 再按内容判断.
- SRT: 容忍缺少序号, 缺少空行, 以句点分隔的毫秒与 CRLF 换行; 没有文本或结尾不晚于开头的条目被跳过并给出警告, 时间重叠的条目保留.
- ASS (基础子集): 读取 `[Script Info]` 的 `PlayResX` / `PlayResY` 与 `WrapStyle`, `[V4+ Styles]` 或 `[V4 Styles]` (SSA 的对齐方式自动换算) 中的字体, 字号, 主色, 边框色, 背景色, 粗体, 斜体, `BorderStyle` (3 为底框), `Outline`, `Shadow`, `Alignment` 与边距, 以及 `Dialogue` 的时间, 样式与文本. 内联标签只认 `\b`, `\i`, `\c` / `\1c`, `\fs`, `\an` 与 `\pos`, 以及换行 `\N`, `\n` 与硬空格 `\h`; 绘图 (`\p`) 不显示, 卡拉 OK, 动画等其他标签被忽略, 汇总为一条警告. 3-Slate Studio 1.1.0 安装 FFmpeg 大库后, ASS 计划改用 libass 完整渲染.
- 默认样式 (SRT 与条目数组): 字号为画面高度的 1/18, 白字黑边, 底部居中, 上下与左右边距为画面的 5%. ASS 按自身样式渲染, 字号与位置按 `PlayResY` 缩放到输出尺寸; `style` 中给出的键覆盖每个样式.
- `style` 的键与文字叠加相同 (`font`, `fontSize`, `bold`, `italic`, `color`, `stroke`, `strokeWidth`, `shadow`, `shadowRadius`, `shadowDx`, `shadowDy`), 另有 `background` (每行文字后的底框颜色), `align` (锚点, 取值同叠加的 `anchor`, 默认 `bottom`), `marginV` 与 `marginH` (像素 0 - 4096 或百分比 `'0%'` - `'50%'`).
- 同一时刻显示的多条字幕不互相覆盖: 位于底部的按开始时间自下而上堆叠, 位于顶部的自上而下堆叠. 字幕画在叠加物之上.

## Node.js 与 Bun

Node.js 主线程与 Worker 通过 `require('autojs6:video')` / `require('autojs6:audio')` (或 `$autojs.video` / `$autojs.audio`) 使用本模块, Bun 通过 `host.video` / `host.audio` 使用 (Node.js Runtime 2.2.0, Bun Runtime 0.23.0 及以上). 成员, 参数, 选项, 结果与错误码同 Rhino, 但全部方法返回 Promise; 录制句柄的 `stop`, `cancel`, `status` 与 `capture` 也返回 Promise, `capture` 得到图片句柄, 由脚本回收. 参阅 [运行时 API](runtimeApis#执行方式).

- Node.js 按调用检查项目声明的能力: 加工方法, `tasks` 与 `cancelAll` 需要 `media`; `video.record` 需要 `screen_capture`, 录制声音时另需 `media` 与 `media.recording`; `audio.record` 需要 `media` 与 `media.recording`.
- Bun 需要授权 `mediastudio.control` (默认关闭). 录屏另需 `screen.capture` 与 `screen.record`, 录制麦克风需要 `screen.record.microphone`, 内录需要 `screen.capture` 与 `screen.record.playback`, 与 Bun 的 `host.screenRecorder` 是同一组开关.
- 录屏前同样要在同一次执行中先 `await images.requestScreenCapture()`. Node.js 的该调用受桥接调用 30 秒的等待上限约束: 用户 30 秒内没有在系统对话框中确认时, 调用以 `ERR_AUTOJS6_BRIDGE_TIMEOUT` 失败并关闭对话框, 应提示用户及时确认后重试. Bun 的 `host.images.requestScreenCapture` 可用 `timeoutMs` 指定等待时间, 参阅 [Bun 截图与录屏授权](runtimeApis#bun-截图与录屏授权).
- 带 `onStop` 的录制在结束前保持执行; 执行结束时 AutoJs6 保存仍在进行的录制, 并取消本次执行未完成的加工任务.

## FFmpeg 命令透传 (计划中)

3-Slate Studio 1.1.0 计划提供 FFmpeg 命令透传 (`video.ffmpeg`), FFmpeg 将作为按 ABI 下载的大库 (LGPL) 由插件安装, 同时增加 MP3, WebM 与 MKV 输出, 并以 libass 完整渲染 ASS 字幕. 当前版本 (1.0.0) 没有这些功能, 调用 `video.ffmpeg` 时该属性不存在.

第三方插件 `org.autojs.plugin.ffmpeg` (Garage, 由 `plugins.load` 加载后调用 `ffmpeg.inProcess.exec`) 的常见用法, 在 1.0.0 中可先按下表改用对应的方法. `video.ffmpeg` 发布后, 本节将补充命令透传的迁移写法.

| FFmpeg 用法 | 对应方法 |
| --- | --- |
| `-ss` / `-t` / `-to` 截取片段 | [video.trim](#m-trim), [audio.trim](audio#m-trim) |
| concat 拼接 | [video.concat](#m-concat), [audio.concat](audio#m-concat) |
| `setpts` / `atempo` 变速 | [video.speed](#m-speed), [audio.speed](audio#m-speed) |
| `scale`, `transpose`, `crop`, `hflip` / `vflip` | [video.transform](#m-transform) |
| `-c:v`, `-b:v`, `-r` 与音频参数的转码 | [video.transcode](#m-transcode), [audio.convert](audio#m-convert) |
| `drawtext` / `overlay` 水印 | [video.overlay](#m-overlay) |
| 按时间或间隔导出图片 | [video.frames](#m-frames), [video.thumbnail](#m-thumbnail) |
| 转 GIF | [video.toGif](#m-togif) |
| `-vn` 抽取音频, `-an` 去除音轨 | [video.extractAudio](#m-extractaudio), [video.removeAudio](#m-removeaudio) |
| `subtitles` 烧录字幕 | [video.burnSubtitles](#m-burnsubtitles) |
| `volume`, `loudnorm`, `afade` | [audio.volume](audio#m-volume) |
| `amix` 混音 | [audio.mix](audio#m-mix) |
| `xfade` 转场与多段合成 | [video.compose](#m-compose) |

---

<p style="font: bold 2em sans-serif; color: #FF7043">video</p>

---

## [m] isAvailable

### video.isAvailable()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否装有兼容, 已启用且已授权的 3-Slate Studio 插件

探测插件可用性, 不抛出插件错误, 可以在 UI 线程调用. 返回 `true` 不表示插件已获得 "所有文件访问" 权限. 录屏不需要插件, 不受它影响.

## [m] version

### video.version()

**`6.8.1`** **`Non-UI`**

- <ins>**returns**</ins> { [MediaStudioVersion](#mediastudioversion) } - 插件版本与契约版本

返回所选插件的包名, 版本与已实现的操作. 插件不可用时抛出 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE`.

```js
let v = video.version();
console.log(v.versionName, v.contractVersion, v.ops.join(', '));
```

## [m] record

### video.record(output?, options?)

**`6.8.1`** **`Non-UI`**

- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 文件路径, 省略时见 [默认输出](#默认输出)
- **[ options ]** { [VideoRecordOptions](#videorecordoptions) } - 录屏选项
- <ins>**returns**</ins> { [ScreenRecording](#screenrecording) } - 录屏句柄

开始录屏, 录制开始后立即返回句柄. 录屏由 AutoJs6 完成 (H.264 + AAC, MP4), 不需要插件.

- 需要截图会话: 先调用 [images.requestScreenCapture](image#m-images-requestscreencapture-options), 否则失败于 `PERMISSION_DENIED`. 录制期间 [images.captureScreen](image#m-images-capturescreen) 照常可用, 它返回录屏中的当前画面, 不额外申请授权.
- 同一时刻只能有一个录屏, 第二个失败于 `LIMIT_EXCEEDED`, 消息注明正在录制的一方. AutoJs6 进程内的脚本与 Node.js / Bun 执行默认共用一个屏幕捕获会话, 因此该限制也作用于其他脚本的录屏, 见 [屏幕捕获会话共享](image#screen-capture-session-sharing).
- 省略 `width` / `height` 时按设备编码器能力取默认尺寸: 截图尺寸向下取到编码器要求的对齐倍数, 超出编码器上限时等比缩小 (例如 720 x 1650 的屏幕在要求 16 对齐的编码器上录成 720 x 1648). 显式给出的尺寸不受支持时失败于 `INVALID_OPTIONS`, 消息给出最接近的可用尺寸.
- 录制声音 (`audio` 不为 `none`) 需要 AutoJs6 的麦克风权限, 缺少时先弹出系统授权对话框, 规则同 [audio.record](audio#录音); 内录 (`playback` / `mixed`) 需要 Android 10 及以上, 不允许被录制的应用的声音为静音.
- 文件先以临时名写在目标旁边, 保存时才移入, 因此取消或失败的录制不留下文件; 显式输出已存在时为 `IO_ERROR`.
- 脚本停止时正在进行的录屏自动停止并保存. `maxDuration` 到时自动停止并保存.

```js
images.requestScreenCapture();
let rec = video.record({ audio: 'none', frameRate: 30, onStop: info => console.log('结束:', info.reason) });
sleep(10000);
let clip = rec.stop();
console.log(clip.path, clip.width, clip.height, clip.durationMillis);
```

## [m] probe

### video.probe(src)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 媒体文件路径
- <ins>**returns**</ins> { [MediaInfo](#mediainfo) } - 媒体信息

读取视频或音频文件的时长, 尺寸, 旋转, 帧率, 码率, 编码与各轨道信息. 不支持的文件为 `UNSUPPORTED_FORMAT`, 插件无权读取时为 `STORAGE_PERMISSION_DENIED`.

```js
let info = video.probe('/sdcard/Movies/a.mp4');
console.log(info.width, info.height, info.durationMillis, info.videoCodec, info.audioCodec);
```

## [m] probeAsync

### video.probeAsync(src)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 媒体文件路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaInfo](#mediainfo)

[video.probe](#m-probe) 的异步形态, 可在 UI 线程使用.

## [m] trim

### video.trim(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTrimOptions](#videotrimoptions) } - 裁剪范围
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

保留源视频的一段时间. 插件优先免重编码裁剪 (只重编码到第一个关键帧), 失败时改用 H.264 重编码并在 `warnings` 中说明. `end` 晚于源结尾时截到结尾, `start` 不早于源结尾为 `INVALID_OPTIONS`.

```js
let r = video.trim('/sdcard/Movies/a.mp4', { start: 1000, end: 6000 }, '/sdcard/Movies/a-part.mp4');
```

## [m] trimAsync

### video.trimAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTrimOptions](#videotrimoptions) } - 裁剪范围
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.trim](#m-trim) 的异步形态.

## [m] concat

### video.concat(sources, options?, output?)

**`6.8.1`** **`Non-UI`**

- **sources** { [string](dataTypes#string)[] } - 源视频路径, 按拼接顺序, 至多 256 个
- **[ options ]** { [VideoConcatOptions](#videoconcatoptions) } - 尺寸与编码选项
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

按顺序拼接多个视频. 输出尺寸默认为第一段的显示尺寸, 尺寸不同的片段按 `fit` 缩放; 部分片段没有音轨时补静音.

```js
let r = video.concat(['/sdcard/Movies/a.mp4', '/sdcard/Movies/b.mp4'], { width: 1280, height: 720, fit: 'cover' });
```

## [m] concatAsync

### video.concatAsync(sources, options?, output?)

**`6.8.1`** **`Async`**

- **sources** { [string](dataTypes#string)[] } - 源视频路径
- **[ options ]** { [VideoConcatOptions](#videoconcatoptions) } - 尺寸与编码选项
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.concat](#m-concat) 的异步形态.

## [m] speed

### video.speed(src, options, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **options** { [VideoSpeedOptions](#videospeedoptions) } - 速度选项, `factor` 必需
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

以 0.25 - 8 倍的速度重新编码视频. `keepPitch` 默认为 `true`, 声音保持原音高.

```js
let r = video.speed('/sdcard/Movies/a.mp4', { factor: 2 });
```

## [m] speedAsync

### video.speedAsync(src, options, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **options** { [VideoSpeedOptions](#videospeedoptions) } - 速度选项
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.speed](#m-speed) 的异步形态.

## [m] transform

### video.transform(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTransformOptions](#videotransformoptions) } - 缩放, 旋转, 裁切与翻转
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

依次执行裁切, 顺时针旋转, 翻转与缩放. 尺寸只给 `width` 或 `height` 之一时保持宽高比, 两者都给时按 `fit` 适配.

```js
let r = video.transform('/sdcard/Movies/a.mp4', { crop: { x: 0, y: 0, width: 720, height: 720 }, rotate: 90, width: 480 });
```

## [m] transformAsync

### video.transformAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTransformOptions](#videotransformoptions) } - 缩放, 旋转, 裁切与翻转
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.transform](#m-transform) 的异步形态.

## [m] overlay

### video.overlay(src, overlays, output?, options?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **overlays** { [VideoOverlay](#videooverlay)[] } - 文字与图片叠加物, 1 - 64 个
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- **[ options ]** {{ codec?: [string](dataTypes#string); bitRate?: [number](dataTypes#number); onProgress?: [Function](dataTypes#function) }} - 编码选项与进度回调
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

在视频上一次绘制多个文字或图片叠加物, 每个叠加物可以限定出现的时间段与透明度. 字体文件与图片和输入文件一样检查存在与可读; 图片不能解码时为 `UNSUPPORTED_FORMAT`; 叠加物开始时间晚于视频结尾时在 `warnings` 中说明.

```js
let r = video.overlay('/sdcard/Movies/a.mp4', [
    { type: 'text', text: 'AutoJs6', x: '50%', y: '8%', fontSize: 48, stroke: '#000000' },
    { type: 'image', src: '/sdcard/Pictures/logo.png', x: '95%', y: '95%', anchor: 'bottom-right', width: '15%', alpha: 0.8 },
]);
```

## [m] overlayAsync

### video.overlayAsync(src, overlays, output?, options?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **overlays** { [VideoOverlay](#videooverlay)[] } - 文字与图片叠加物
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- **[ options ]** {{ codec?: [string](dataTypes#string); bitRate?: [number](dataTypes#number); onProgress?: [Function](dataTypes#function) }} - 编码选项与进度回调
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.overlay](#m-overlay) 的异步形态.

## [m] frames

### video.frames(src, options?, outputDir?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoFramesOptions](#videoframesoptions) } - 取帧方式与图片格式
- **[ outputDir ]** { [string](dataTypes#string) } - 输出文件夹路径, 省略时见 [默认输出](#默认输出)
- <ins>**returns**</ins> { [string](dataTypes#string)[] } - 写出的图片路径, 按取帧顺序

从视频中抽取多帧并保存为图片, 返回路径数组. 取帧方式四选一: `at` (一个时间点), `times` (多个时间点, 按给出的顺序), 或在 `start` - `end` 范围内按 `every` (间隔) 或 `count` (帧数, 每帧取所在时段的中点); `every` 与 `count` 同时给出时取间隔序列的前 `count` 帧. 单次至多 1000 帧, 超出为 `LIMIT_EXCEEDED`; 时间点晚于视频结尾为 `INVALID_OPTIONS`.

- 文件名为 `<源名>-<n>.<ext>`, `n` 从 1 起, 至少 4 位 (`a-0001.png`). 文件夹中已有同名文件时为 `IO_ERROR`, 不覆盖.
- 帧按视频的旋转信息摆正. 失败或取消时删除本任务写出的帧, 文件夹由本任务新建时一并删除.
- 关键帧间隔较长的视频抽帧较慢: 每一帧都要从前一个关键帧开始解码.

```js
let paths = video.frames('/sdcard/Movies/a.mp4', { every: 1000, count: 10, format: 'jpg', width: 640 });
paths.forEach(p => console.log(p));
```

## [m] framesAsync

### video.framesAsync(src, options?, outputDir?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoFramesOptions](#videoframesoptions) } - 取帧方式与图片格式
- **[ outputDir ]** { [string](dataTypes#string) } - 输出文件夹路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [string](dataTypes#string)[]

[video.frames](#m-frames) 的异步形态.

## [m] frame

### video.frame(src, at, options?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **at** { [number](dataTypes#number) } - 时间点 (毫秒)
- **[ options ]** { [VideoFrameOptions](#videoframeoptions) } - 图片格式与宽度
- <ins>**returns**</ins> { [ImageWrapper](imageWrapperType) } - 该时间点的画面

取视频某一时刻的画面, 返回图像对象, 可直接交给 [images](image) 模块处理, 用完后调用 `recycle()` 回收. 不接受输出路径.

插件把画面写成 `/sdcard/Movies/3-Slate Studio/` 中的隐藏临时图片 (不登记媒体库), AutoJs6 解码后立即删除, 因此本方法与默认输出一样需要插件的 "所有文件访问" 权限, 未授权时失败于 `STORAGE_PERMISSION_DENIED`. `format` 只接受 `png`, `jpg` 与 `jpeg`, 其他值为 `UNSUPPORTED_FORMAT`; 纯音频文件为 `UNSUPPORTED_FORMAT`.

```js
let img = video.frame('/sdcard/Movies/a.mp4', 1500);
console.log(img.getWidth(), img.getHeight());
img.recycle();
```

## [m] frameAsync

### video.frameAsync(src, at, options?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **at** { [number](dataTypes#number) } - 时间点 (毫秒)
- **[ options ]** { [VideoFrameOptions](#videoframeoptions) } - 图片格式与宽度
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [ImageWrapper](imageWrapperType)

[video.frame](#m-frame) 的异步形态.

## [m] thumbnail

### video.thumbnail(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoThumbnailOptions](#videothumbnailoptions) } - 时间点, 格式与宽度
- **[ output ]** { [string](dataTypes#string) } - 输出图片路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

生成一张缩略图. 时间点默认为时长的 1/3, 默认格式为 JPG (质量 85), 宽度默认为 320 与原宽中的较小者.

## [m] thumbnailAsync

### video.thumbnailAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoThumbnailOptions](#videothumbnailoptions) } - 时间点, 格式与宽度
- **[ output ]** { [string](dataTypes#string) } - 输出图片路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.thumbnail](#m-thumbnail) 的异步形态.

## [m] toGif

### video.toGif(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoToGifOptions](#videotogifoptions) } - 范围, 帧率, 宽度, 循环与抖动
- **[ output ]** { [string](dataTypes#string) } - 输出 GIF 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

把视频的一段转为 GIF 动画 (插件自带编码器, 每帧至多 256 色, 颜色更多时按中位切分生成调色板). 默认 10 fps, 宽度为 480 与原宽中的较小者, 无限循环. 单次至多 600 帧 (帧数 = 时长 x `fps`), 超出为 `LIMIT_EXCEEDED`, 可先裁剪或降低帧率.

```js
let gif = video.toGif('/sdcard/Movies/a.mp4', { start: 500, end: 2500, fps: 10, width: 320 });
```

## [m] toGifAsync

### video.toGifAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoToGifOptions](#videotogifoptions) } - 范围, 帧率, 宽度, 循环与抖动
- **[ output ]** { [string](dataTypes#string) } - 输出 GIF 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.toGif](#m-togif) 的异步形态.

## [m] extractAudio

### video.extractAudio(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [AudioOutputOptions](audio#audiooutputoptions) } - 输出格式与音频参数
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

把视频的声音保存为音频文件. 格式为 `m4a` (默认), `wav`, `flac` 或 `ogg` (Opus, Android 10 及以上). 输出 M4A 且未给出音频参数时直接复制 AAC 音轨, 不重新编码. 视频没有音轨时为 `UNSUPPORTED_FORMAT`.

## [m] extractAudioAsync

### video.extractAudioAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [AudioOutputOptions](audio#audiooutputoptions) } - 输出格式与音频参数
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.extractAudio](#m-extractaudio) 的异步形态.

## [m] removeAudio

### video.removeAudio(src, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

去除视频的全部音轨, 视频轨原样复制, 不重新编码. 没有选项 (除 `onProgress` 外).

## [m] removeAudioAsync

### video.removeAudioAsync(src, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.removeAudio](#m-removeaudio) 的异步形态.

## [m] transcode

### video.transcode(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTranscodeOptions](#videotranscodeoptions) } - 编码, 尺寸, 码率, 帧率与音频参数
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

以新的编码, 尺寸, 码率或帧率重新编码视频. `frameRate` 只降不升: 不低于源帧率时保留原帧率并在 `warnings` 中说明.

```js
video.transcodeAsync('/sdcard/Movies/big.mp4', { codec: 'h265', height: 720 }).then(r => toast(r.path));
```

## [m] transcodeAsync

### video.transcodeAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **[ options ]** { [VideoTranscodeOptions](#videotranscodeoptions) } - 编码, 尺寸, 码率, 帧率与音频参数
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.transcode](#m-transcode) 的异步形态.

## [m] compose

### video.compose(timeline, output?, options?)

**`6.8.1`** **`Non-UI`**

- **timeline** { [VideoTimeline](#时间线-timeline) } - 时间线对象
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- **[ options ]** {{ codec?: [string](dataTypes#string); bitRate?: [number](dataTypes#number); onProgress?: [Function](dataTypes#function) }} - 编码选项与进度回调
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

按 [时间线](#时间线-timeline) 合成视频. AutoJs6 先检查时间线的键, 类型, 取值范围与数量上限, 需要读取媒体的规则 (源时长, 片段重叠, 转场长度) 由插件在探测源文件后检查.

## [m] composeAsync

### video.composeAsync(timeline, output?, options?)

**`6.8.1`** **`Async`**

- **timeline** { [VideoTimeline](#时间线-timeline) } - 时间线对象
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- **[ options ]** {{ codec?: [string](dataTypes#string); bitRate?: [number](dataTypes#number); onProgress?: [Function](dataTypes#function) }} - 编码选项与进度回调
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.compose](#m-compose) 的异步形态.

## [m] burnSubtitles

### video.burnSubtitles(src, subtitles, style?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **subtitles** { [string](dataTypes#string) | [SubtitleCue](#subtitlecue)[] } - SRT / ASS 字幕文件路径, 或字幕条目数组
- **[ style ]** { [SubtitleStyle](#subtitlestyle) } - 字幕样式, 也可含编码选项 `codec`, `bitRate` 与回调 `onProgress`
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 加工结果

把字幕烧录进画面, 规则见 [字幕](#字幕-subtitles). 未识别的 ASS 标签与被跳过的条目在 `warnings` 中说明.

```js
let r = video.burnSubtitles('/sdcard/Movies/a.mp4', [
    { start: 0, end: 2000, text: '第一句' },
    { start: 2000, end: 4500, text: '<i>第二句</i>' },
], { fontSize: 42, color: '#FFEB3B', background: '#80000000' });
```

## [m] burnSubtitlesAsync

### video.burnSubtitlesAsync(src, subtitles, style?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源视频路径
- **subtitles** { [string](dataTypes#string) | [SubtitleCue](#subtitlecue)[] } - 字幕文件路径或字幕条目数组
- **[ style ]** { [SubtitleStyle](#subtitlestyle) } - 字幕样式与编码选项
- **[ output ]** { [string](dataTypes#string) } - 输出 MP4 路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.burnSubtitles](#m-burnsubtitles) 的异步形态.

## [p+] subtitles

字幕文件的读取与写出, 不需要视频.

## [m] subtitles.parse

### video.subtitles.parse(path)

**`6.8.1`** **`Non-UI`**

- **path** { [string](dataTypes#string) } - SRT / ASS 字幕文件路径
- <ins>**returns**</ins> { [SubtitleCue](#subtitlecue)[] } - 字幕条目, 按文件顺序

读取字幕文件, 返回纯文本的条目 (标记与样式已去掉). 条目数不受限制 (字幕文件至多 16 MiB).

```js
let cues = video.subtitles.parse('/sdcard/Movies/a.ass');
console.log(cues.length, cues[0].start, cues[0].text);
```

## [m] subtitles.parseAsync

### video.subtitles.parseAsync(path)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 字幕文件路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SubtitleCue](#subtitlecue)[]

[video.subtitles.parse](#m-subtitlesparse) 的异步形态.

## [m] subtitles.write

### video.subtitles.write(path, cues, format?)

**`6.8.1`** **`Non-UI`**

- **path** { [string](dataTypes#string) } - 输出字幕文件路径, 以 `.srt` 或 `.ass` 结尾
- **cues** { [SubtitleCue](#subtitlecue)[] } - 字幕条目, 1 - 10000 条
- **[ format ]** { `'srt'` | `'ass'` | {{ format?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} } - 格式, 省略时按扩展名决定
- <ins>**returns**</ins> { [MediaStudioResult](#mediastudioresult) } - 写出结果

把条目写成字幕文件. SRT 为 UTF-8 与 CRLF 换行; ASS 的分辨率为 1920 x 1080, `Default` 样式与烧录的默认样式一致. 不登记媒体库.

```js
let cues = video.subtitles.parse('/sdcard/Movies/a.srt');
video.subtitles.write('/sdcard/Movies/a.ass', cues);
```

## [m] subtitles.writeAsync

### video.subtitles.writeAsync(path, cues, format?)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 输出字幕文件路径
- **cues** { [SubtitleCue](#subtitlecue)[] } - 字幕条目
- **[ format ]** { `'srt'` | `'ass'` | {{ format?: [string](dataTypes#string); onProgress?: [Function](dataTypes#function) }} } - 格式
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](#mediastudioresult)

[video.subtitles.write](#m-subtitleswrite) 的异步形态.

## [m] tasks

### video.tasks()

**`6.8.1`** **`Non-UI`**

- <ins>**returns**</ins> { [MediaStudioTask](#mediastudiotask)[] } - 本脚本的插件任务

列出本脚本提交给插件的任务, 包括 [audio](audio) 的任务, 以及最近结束的任务. 插件不可用时抛出 `PLUGIN_UNAVAILABLE` 等插件错误.

## [m] cancelAll

### video.cancelAll()

**`6.8.1`**

- <ins>**returns**</ins> { [number](dataTypes#number) } - 取消的任务数

取消本模块未完成的调用, 再取消本脚本中其他未完成的插件任务 (例如 audio 的任务), 返回取消的数量. 被取消的调用以 `TASK_CANCELLED` 结束. 可以在 UI 线程调用, 此时插件一侧的取消在后台进行, 返回值只计本模块的调用; 插件缺失时只取消本地的调用, 不抛出错误. 不影响录制, 录制用句柄的 `stop()` 或 `cancel()` 结束.

## [C] MediaStudioError

### new video.MediaStudioError(message?, code?, taskId?)

**`6.8.1`**

- **[ message ]** { [string](dataTypes#string) } - 错误消息
- **[ code = 'INTERNAL_ERROR' ]** { [string](dataTypes#string) } - 错误代码, 见 [错误代码](#错误代码)
- **[ taskId ]** { [number](dataTypes#number) } - 所属任务的 ID

`video` 与 `audio` 模块的全部失败 (AutoJs6 的检查, 录制与插件任务) 都抛出本类的实例, `video.MediaStudioError` 与 `audio.MediaStudioError` 为同一构造器, 继承 `Error`. 实例的 `name` 为 `'MediaStudioError'`, `code` 为错误代码, `taskId` 只在失败属于某个插件任务时为数字, 否则为 `null`. `onProgress` 等脚本回调自己抛出的值保持原样.

```js
try {
    video.trim('/sdcard/Movies/a.mp4', { start: 0, end: 3000 });
} catch (e) {
    if (e instanceof video.MediaStudioError) {
        console.error(e.code, e.message);
    } else {
        throw e;
    }
}
```

## 选项 (Options)

### VideoRecordOptions

[video.record](#m-record) 的选项.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `width` / `height` | [number](dataTypes#number) | 视频尺寸, 偶数 2 - 8192, 须同时给出; 省略时见 [video.record](#m-record) |
| `frameRate` | [number](dataTypes#number) | 帧率 1 - 120, 默认 30 |
| `bitRate` | [number](dataTypes#number) | 视频码率 (bit/s), 默认 8000000 |
| `audio` | [string](dataTypes#string) 或 [boolean](dataTypes#boolean) 或 [Object](dataTypes#object) | 声音: `'none'` (默认, 也可写 `false` 或 `null`), `'mic'` / `'microphone'` (也可写 `true`), `'playback'` (内录), `'mixed'` (麦克风与内录混合), 或 `{ source, sampleRate?, channels?, bitRate? }` |
| `maxDuration` | [number](dataTypes#number) | 最长时长 (毫秒), 0 (默认) 为不限, 至多 86400000 (24 小时); 到时自动停止并保存, 停止原因为 `max-duration` |
| `onStop` | [Function](dataTypes#function) | 录制结束时在脚本线程执行一次, 参数见 [RecordingStopInfo](#recordingstopinfo); 设置后脚本在录制结束前保持运行 |

`audio` 对象的 `sampleRate` 为 8000 - 192000 Hz, 默认 48000; `channels` 为 1 或 2; `bitRate` 为 16000 - 320000 bit/s (AAC). 麦克风默认单声道 128 kbit/s, 内录与混合默认立体声 192 kbit/s.

### VideoTrimOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `start` | [number](dataTypes#number) | 开始时间, 默认 0 |
| `end` | [number](dataTypes#number) | 结束时间 (不含); 与 `duration` 二选一, 都省略时到结尾 |
| `duration` | [number](dataTypes#number) | 时长; 与 `end` 二选一 |
| `onProgress` | [Function](dataTypes#function) | 进度回调, 见 [任务, 进度与取消](#任务-进度与取消); 以下各选项对象均可包含 |

### VideoConcatOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `width` / `height` | [number](dataTypes#number) | 输出尺寸 16 - 8192, 默认为第一段的显示尺寸 |
| `fit` | [string](dataTypes#string) | 尺寸不同的片段如何适配: `contain` (默认, 留边), `cover` (裁去多余), `stretch` (拉伸) |
| `codec` | [string](dataTypes#string) | `h264` (默认) 或 `h265` |
| `bitRate` | [number](dataTypes#number) | 视频码率 100000 - 200000000 bit/s, 默认按尺寸与帧率估算 |

### VideoSpeedOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `factor` | [number](dataTypes#number) | 速度倍数 0.25 - 8, 必需 |
| `keepPitch` | [boolean](dataTypes#boolean) | 是否保持音高, 默认 `true` |
| `codec` / `bitRate` | | 同 [VideoConcatOptions](#videoconcatoptions) |

### VideoTransformOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `width` / `height` | [number](dataTypes#number) | 输出尺寸 16 - 8192; 与 `scale` 互斥 |
| `scale` | [number](dataTypes#number) | 缩放倍数, 大于 0 且至多 8; 与 `width` / `height` 互斥 |
| `rotate` | [number](dataTypes#number) | 顺时针旋转角度, 90 的倍数, 默认 0 |
| `crop` | {{ x?: [number](dataTypes#number); y?: [number](dataTypes#number); width: [number](dataTypes#number); height: [number](dataTypes#number) }} | 裁切区域 (像素, 按源画面), `x` / `y` 默认 0, `width` / `height` 至少 16 |
| `flip` | [string](dataTypes#string) | `none` (默认), `horizontal`, `vertical` 或 `both` |
| `fit` | [string](dataTypes#string) | 同时给出宽高时的适配方式, 同 [VideoConcatOptions](#videoconcatoptions) |
| `codec` / `bitRate` | | 同 [VideoConcatOptions](#videoconcatoptions) |

### VideoTranscodeOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `width` / `height` / `fit` | | 同 [VideoConcatOptions](#videoconcatoptions), 默认保持源尺寸 |
| `codec` / `bitRate` | | 同 [VideoConcatOptions](#videoconcatoptions) |
| `frameRate` | [number](dataTypes#number) | 帧率 1 - 120, 只降不升 |
| `audio` | {{ bitRate?: [number](dataTypes#number); sampleRate?: [number](dataTypes#number); channels?: [number](dataTypes#number) }} | 音频参数: `bitRate` 8000 - 512000 bit/s; `sampleRate` 为 8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100 或 48000; `channels` 为 1 或 2 |

### VideoOverlay

[video.overlay](#m-overlay) 与时间线 `overlays` 的叠加物. 文字 (`type: 'text'`) 与图片 (`type: 'image'`) 共用位置与时间键.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `type` | [string](dataTypes#string) | `text` 或 `image`, 必需 |
| `x` / `y` | [number](dataTypes#number) 或 [string](dataTypes#string) | 位置: 数字为像素 (-16384 - 16384), 字符串为画面宽 / 高的百分比 (`'-1000%'` - `'1000%'`), 默认 `'50%'` |
| `anchor` | [string](dataTypes#string) | 叠加物上与位置对齐的点: `center` (默认), `top-left`, `top`, `top-right`, `left`, `right`, `bottom-left`, `bottom`, `bottom-right` |
| `from` / `to` | [number](dataTypes#number) | 显示的时间段, `from` 含, `to` 不含; `from` 默认 0, `to` 省略时到结尾 |
| `alpha` | [number](dataTypes#number) | 不透明度 0 - 1, 默认 1 |

文字叠加另有:

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `text` | [string](dataTypes#string) | 文字, 1 - 1000 个字符, 必需; 可含 `\n` 换行 |
| `font` | [string](dataTypes#string) | `sans-serif` (默认), `serif`, `monospace`, 或字体文件 (TTF / OTF) 的绝对路径 |
| `fontSize` | [number](dataTypes#number) | 字号 (像素), 大于 0 且至多 1000, 默认 48 |
| `bold` / `italic` | [boolean](dataTypes#boolean) | 粗体 / 斜体, 默认 `false` |
| `color` | [string](dataTypes#string) 或 [number](dataTypes#number) | 文字颜色, 默认白色. 颜色可写 `#RGB`, `#RRGGBB`, `#AARRGGBB`, 颜色名或 ARGB 整数, 下同 |
| `stroke` / `strokeWidth` | | 描边颜色与宽度 (0 - 100 像素); 给出任一即描边, 颜色默认黑色, 宽度默认为字号的 1/16 |
| `shadow` / `shadowRadius` / `shadowDx` / `shadowDy` | | 阴影颜色, 半径 (0 - 100, 默认 4) 与偏移 (-100 - 100, 默认 2); 给出任一即加阴影, 颜色默认黑色 |
| `align` | [string](dataTypes#string) | 多行文字的对齐: `left`, `center` (默认), `right` |

图片叠加另有:

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `src` | [string](dataTypes#string) | 图片的绝对路径, 必需 |
| `scale` | [number](dataTypes#number) | 相对图片原尺寸的倍数, 大于 0 且至多 8; 与 `width` / `height` 互斥 |
| `width` / `height` | [number](dataTypes#number) 或 [string](dataTypes#string) | 显示尺寸: 像素或画面宽 / 高的百分比; 只给一边时保持宽高比 |

### VideoFramesOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `at` | [number](dataTypes#number) | 一个时间点; 与其他取帧键互斥 |
| `times` | [number](dataTypes#number)[] | 多个时间点, 至多 1000 个, 按给出的顺序取帧; 与其他取帧键互斥 |
| `start` / `end` | [number](dataTypes#number) | 配合 `every` / `count` 的范围, `start` 默认 0, `end` 默认到结尾 (不含) |
| `every` | [number](dataTypes#number) | 取帧间隔 (毫秒) |
| `count` | [number](dataTypes#number) | 帧数 1 - 1000 |
| `format` | [string](dataTypes#string) | `png` (默认), `jpg` 或 `jpeg` |
| `quality` | [number](dataTypes#number) | JPG 质量 1 - 100, 默认 90; 只用于 JPG |
| `width` | [number](dataTypes#number) | 图片宽度 16 - 8192, 等比缩放, 默认为原宽 |

### VideoFrameOptions

`format`, `quality` 与 `width`, 含义与默认值同 [VideoFramesOptions](#videoframesoptions).

### VideoThumbnailOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `at` | [number](dataTypes#number) | 时间点, 默认为时长的 1/3 |
| `format` | [string](dataTypes#string) | `jpg` (默认), `jpeg` 或 `png` |
| `quality` | [number](dataTypes#number) | JPG 质量 1 - 100, 默认 85 |
| `width` | [number](dataTypes#number) | 宽度 16 - 8192, 默认为 320 与原宽中的较小者 |

### VideoToGifOptions

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `start` / `end` | [number](dataTypes#number) | 范围, `start` 默认 0, `end` (不含) 默认到结尾, 超出结尾时截到结尾 |
| `fps` | [number](dataTypes#number) | 帧率, 整数 1 - 50, 默认 10 |
| `width` | [number](dataTypes#number) | 宽度 16 - 8192, 默认为 480 与原宽中的较小者 |
| `loop` | [boolean](dataTypes#boolean) 或 [number](dataTypes#number) | `true` (默认) 为无限循环, `false` 只播放一次, 整数 0 - 65535 为循环扩展中的重复次数 (0 为无限) |
| `dither` | [boolean](dataTypes#boolean) | 是否使用 Floyd-Steinberg 抖动, 默认 `false` |

### SubtitleCue

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `start` | [number](dataTypes#number) | 开始时间 (整数毫秒) |
| `end` | [number](dataTypes#number) | 结束时间 (整数毫秒), 大于 `start` |
| `text` | [string](dataTypes#string) | 文本, 1 - 1000 个字符, 可含 SRT 标记; [video.subtitles.parse](#m-subtitlesparse) 返回的是去掉标记的纯文本 |

### SubtitleStyle

字幕样式, 键与默认值见 [字幕](#字幕-subtitles). 用于 [video.burnSubtitles](#m-burnsubtitles) 时还可包含 `codec` / `bitRate` (同 [VideoConcatOptions](#videoconcatoptions)) 与 `onProgress`.

## 返回对象

### MediaStudioResult

加工方法的结果. 键按操作给出, 未知的值不出现.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `path` | [string](dataTypes#string) | 输出文件的绝对路径 |
| `durationMillis` | [number](dataTypes#number) | 时长 |
| `width` / `height` | [number](dataTypes#number) | 视频与图片的显示尺寸 (已按旋转摆正) |
| `sizeBytes` | [number](dataTypes#number) | 文件大小 |
| `mime` | [string](dataTypes#string) | 媒体类型, 例如 `video/mp4`, `audio/mp4`, `image/gif` |
| `codec` | [string](dataTypes#string) | 主要编码, 例如 `h264`, `aac` |
| `warnings` | [string](dataTypes#string)[] | 提示, 见 [任务, 进度与取消](#任务-进度与取消) |
| `taskId` | [number](dataTypes#number) | 插件任务 ID |

### MediaInfo

[video.probe](#m-probe) 与 [audio.probe](audio#m-probe) 的结果.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `path` / `sizeBytes` / `durationMillis` / `mime` | | 文件路径, 大小, 时长与容器类型 |
| `hasVideo` / `hasAudio` | [boolean](dataTypes#boolean) | 是否有视频轨 / 音轨 |
| `codec` | [string](dataTypes#string) | 视频编码, 无视频时为音频编码 |
| `bitRate` | [number](dataTypes#number) | 总码率 (bit/s) |
| `width` / `height` / `rotation` / `frameRate` / `videoCodec` | | 第一条视频轨的编码尺寸, 旋转角度, 帧率与编码 (有视频时) |
| `audioCodec` / `sampleRate` / `channels` | | 第一条音轨的编码, 采样率与声道数 (有音轨时) |
| `language` | [string](dataTypes#string) | 语言标记 (有时) |
| `tracks` | [Object](dataTypes#object)[] | 全部轨道, 每项含 `mime`, `codec`, `durationMillis` 等, 视频轨另有 `width`, `height`, `frameRate`, 音轨另有 `sampleRate`, `channels`, `bitRate`, `language` |

### ScreenRecording

[video.record](#m-record) 返回的录屏句柄.

| 成员 | 说明 |
| --- | --- |
| `id` | 录制 ID |
| `path` | 输出文件路径 |
| `stop()` | 停止并保存, 等编码器收尾后返回 [RecordingResult](#recordingresult) |
| `cancel()` | 停止并丢弃, 不留下文件, 返回是否取消了正在进行的录制 |
| `status()` | 返回 [RecordingStatus](#recordingstatus) |
| `capture()` | 返回录屏的当前画面 [ImageWrapper](imageWrapperType), 用完后回收 |

### RecordingStatus

| 键 | 说明 |
| --- | --- |
| `id` / `path` | 录制 ID 与输出路径 |
| `state` | `recording`, `stopped`, `cancelled` 或 `failed` |
| `width` / `height` / `frameRate` / `bitRate` | 实际使用的视频参数 (录屏) |
| `format` | `m4a` 或 `wav` (录音) |
| `audio` | 声音参数 `{ source, sampleRate, channels, bitRate }`, 无声时为 `null`; `source` 为 `microphone`, `playback` 或 `mixed` |
| `elapsedMillis` | 已经过的时间 |
| `recordedMillis` | 已录制的时长, 不含暂停 (录音) |
| `maxDurationMillis` | 最长时长, 0 为不限 |
| `error` | 失败原因, 未失败时为 `null` |

### RecordingResult

`stop()` 的返回值与 `onStop` 在保存成功时收到的值.

| 键 | 说明 |
| --- | --- |
| `id` / `path` | 录制 ID 与保存的文件路径 |
| `reason` | 停止原因: `stopped` (调用 `stop()` 或脚本停止), `max-duration` (到达最长时长), `max-size` (WAV 达到 4 GiB 上限) |
| `sizeBytes` / `durationMillis` / `mime` | 文件大小, 时长与媒体类型 |
| `width` / `height` / `frameRate` / `bitRate` / `videoCodec` / `audioCodec` | 视频参数 (录屏) |
| `format` / `elapsedMillis` | 格式与经过的时间 (录音) |
| `audio` | 声音参数, 同 [RecordingStatus](#recordingstatus) |

### RecordingStopInfo

`onStop(info)` 的参数. 保存成功时为 [RecordingResult](#recordingresult); 没有保存文件时为 `{ id, path, reason, error }`, `reason` 为 `cancelled` (调用 `cancel()`) 或 `recorder-error` (录制失败, `error` 为原因).

### MediaStudioProgress

| 键 | 说明 |
| --- | --- |
| `percent` | 进度 0 - 100, 不递减 |
| `stage` | 阶段: `queued`, `probing`, `decoding`, `encoding`, `muxing`, `writing` |
| `etaMillis` | 预计剩余时间, 未知时为 -1 |
| `taskId` | 插件任务 ID |

### MediaStudioTask

| 键 | 说明 |
| --- | --- |
| `taskId` | 任务 ID |
| `op` | 操作名, 例如 `trim`, `audioMix` |
| `state` | `queued`, `running`, `completed`, `failed` 或 `cancelled` |
| `percent` / `stage` | 最近的进度与阶段 |
| `output` | 输出路径 |
| `origin` | 提交方: `script` (脚本) 或 `studio` (插件界面) |
| `submittedAt` | 提交时间 (毫秒时间戳) |

### MediaStudioVersion

| 键 | 说明 |
| --- | --- |
| `packageName` | 插件包名 |
| `versionName` / `versionCode` | 插件版本 |
| `contractVersion` | 插件实现的契约版本, AutoJs6 6.8.1 要求为 2 |
| `ops` | 插件已实现的操作名数组 |

## 错误代码

| 代码 | 含义 |
| --- | --- |
| `PLUGIN_UNAVAILABLE` | 没有安装 3-Slate Studio, 或无法连接 |
| `PLUGIN_DISABLED` | 插件已安装, 但在插件中心被禁用或未授权 |
| `PLUGIN_INCOMPATIBLE` | 插件版本或契约与当前 AutoJs6 不兼容 |
| `PACKAGED_APP_UNAVAILABLE` | 脚本运行在打包应用中, 加工功能只在 AutoJs6 中可用 (AutoJs6 6.8.1 起); 录制不受影响 |
| `INVALID_OPTIONS` | 选项未知, 类型或取值范围错误, 缺少参数, 或同步方法在 UI 线程调用; 消息写明键名 |
| `LIMIT_EXCEEDED` | 超出上限 (输入个数, GIF 帧数, 抽帧数, 混音输入数, 时间线轨道与片段数, 字幕条目数), 共用屏幕捕获会话时的第二个录屏, 或请求过大 |
| `TASK_LIMIT` | 本脚本已有 4 个未完成的加工任务 |
| `UNSUPPORTED_FORMAT` | 输入或输出的容器, 编码或字幕格式不受支持, 设备缺少所需编码器, 输出扩展名与操作不符, 或 Android 9 及以下输出 OGG |
| `CODEC_ERROR` | 编解码或封装失败, 包括设备编解码器资源不足 |
| `IO_ERROR` | 输入不能读取, 输出不能写入 (文件不存在, 输出已存在, 输出被其他任务占用, 存储空间不足) |
| `STORAGE_PERMISSION_DENIED` | 插件没有 "所有文件访问" 权限 |
| `TASK_CANCELLED` | 任务被 `cancelAll`, 脚本停止或宿主断开取消 |
| `TASK_NOT_FOUND` | 没有该 ID 的任务 |
| `PERMISSION_DENIED` | 录制缺少截图会话, 或麦克风权限被拒绝或无法弹出授权对话框 |
| `INTERNAL_ERROR` | 其他错误, 包括插件进程退出, 应答异常与等待超时 |

3-Slate Studio 1.1.0 计划增加 `LIBRARY_MISSING` (未安装 FFmpeg 大库).

## 限制

| 项目 | 上限 |
| --- | --- |
| 同时编码 | 整个插件 2 个 (插件设置页可改为 1) |
| 每个脚本未完成的加工任务 | 4 个 |
| 每个请求的输入 | 256 个 |
| 叠加物 | 每次 64 个, 每个文字 1000 个字符 |
| 抽帧 | 每次 1000 张 |
| GIF | 600 帧, 1 - 50 fps |
| 时间线 | 视频轨 8 条, 音频轨 16 条, 片段 256 个, 帧率 1 - 120 |
| 字幕 | 每个数组 10000 条, 每条 1000 个字符, 字幕文件 16 MiB |
| 速度倍数 | 0.25 - 8 |
| 转场时长 | 100 - 3000 ms, 默认 500 |
| 宽度与高度 | 16 - 8192, 向下取偶数 (录屏为 2 - 8192 的偶数) |
| 视频码率 / 音频码率 / 帧率 | 100 kbit/s - 200 Mbit/s / 8 - 512 kbit/s / 1 - 120 |
| 时间 | 整数毫秒, 0 - 2^53 |
| 录制时长 | 24 小时 (`maxDuration`) |
| 提示阈值 | 2 GiB 或 60 分钟 (`warnings`, 不是错误) |
