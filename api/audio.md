# 音频 (Audio)

<!-- runtime-support:begin audio -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `audio` | `autojs6:audio`, `$autojs.audio` | `autojs6:audio`, `$autojs.audio` | `host.audio` |
| 状态 | 已支持 20 项 | 已支持 20 项 | 已支持 20 项 | 需授权 20 项 |
| 授权 | - | - | - | `mediastudio.control` 20 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`audio` 模块用于在脚本中录音 (麦克风, 内录或两者混合), 以及借助 3-Slate Studio 插件加工音频: 裁剪, 拼接, 混音, 音量与淡入淡出, 格式转换与变速. 录屏与视频加工见 [视频 (Video)](video).

本模块自 AutoJs6 6.8.1 起提供. 录音 ([audio.record](#m-record)) 由 AutoJs6 自己完成, 不需要插件; 其余方法由 3-Slate Studio 插件 1.0.0 及以上版本执行. 插件的可用性, 参数约定, 默认输出, 任务与进度, 错误类型与限制和 [video](video) 模块相同, 两个模块共用同一张任务表, `audio.MediaStudioError` 与 `video.MediaStudioError` 为同一构造器:

- [准备工作](video#准备工作): 安装并启用 3-Slate Studio, 授予插件 "所有文件访问" 权限.
- [参数约定](video#参数约定): 必需参数之后的字符串为输出路径, 对象为选项, 两者顺序不限.
- [默认输出](video#默认输出): 加工结果默认写到 `/sdcard/Music/3-Slate Studio/`, 录音默认写到 `/sdcard/Music/AutoJs6/`.
- [任务, 进度与取消](video#任务-进度与取消), [错误代码](video#错误代码), [限制](video#限制).

打包应用: 与 [video](video) 模块相同, AutoJs6 6.8.1 起打包应用中的脚本只能录音, 不能加工音频, 无论设备上是否安装了 3-Slate Studio 插件. 打包应用中 [audio.record](#m-record) 与 AutoJs6 中相同, [audio.isAvailable](#m-isavailable) 返回 `false`, [audio.cancelAll](#m-cancelall) 返回 `0`, 其余方法抛出 (`Async` 形态以 Promise 拒绝, Node.js 与 Bun 中以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的 [MediaStudioError](#c-mediastudioerror), 消息说明该功能只在 AutoJs6 中可用, 例如 `audio.mix: only available in AutoJs6, not in packaged applications.` (文字随打包应用的语言变化).

本模块在 Rhino 中注册为全局名称 `audio`, 并提供 `$audio` 别名, 二者指向同一对象. 本页的签名与同步返回值描述 Rhino; Node.js 与 Bun 见 [video 模块的 Node.js 与 Bun](video#nodejs-与-bun).

```js
let mixed = audio.mix([
    '/sdcard/Music/voice.m4a',
    { src: '/sdcard/Music/bgm.mp3', volume: 0.3 },
]);
let out = audio.volume(mixed.path, { fadeOut: 3000 }, '/sdcard/Music/podcast.m4a');
console.log(out.path, out.durationMillis);
```

## 输入与输出格式

输入可以是设备系统能解码的音频文件 (如 MP3, AAC / M4A, FLAC, Ogg, WAV, AMR), 也可以是带音轨的视频文件 (取其音轨); 没有音轨的文件为 `UNSUPPORTED_FORMAT`.

输出格式由 `format` 选项或输出路径的扩展名决定, 都没有时为 M4A:

| 格式 | 编码 | 说明 |
| --- | --- | --- |
| `m4a` | AAC | 默认; 码率默认单声道 128 kbit/s, 立体声 192 kbit/s |
| `wav` | PCM 16 位 | 无损, 不接受 `bitRate` |
| `flac` | FLAC | 无损, 不接受 `bitRate` |
| `ogg` | Opus | 需要 Android 10 及以上, 更早的版本为 `UNSUPPORTED_FORMAT`; 采样率只能为 8000, 12000, 16000, 24000 或 48000, 默认 48000; 码率默认单声道 64 kbit/s, 立体声 96 kbit/s |

未指定的参数按输入决定: 声道数为输入的声道数 (WAV 之外至多 2 声道); 采样率 WAV 与 FLAC 保留输入的采样率, M4A 取 AAC 支持且不低于输入的采样率; 多个输入时按其中最高的采样率与最多的声道数. 设备缺少所需编码器时为 `UNSUPPORTED_FORMAT`.

## 录音

[audio.record](#m-record) 在 AutoJs6 进程中录音, 与 [video.record](video#m-record) 共用同一个录制内核.

- 音源 `source`: `mic` / `microphone` (默认), `playback` (内录, 录制其他应用播放的声音), `mixed` (麦克风与内录混在一条音轨). 三者都需要 AutoJs6 的麦克风权限; `playback` 与 `mixed` 另需 Android 10 及以上, 并像录屏一样需要截图会话, 先调用 [images.requestScreenCapture](image#m-images-requestscreencapture-options), 否则失败于 `PERMISSION_DENIED`. 不允许被录制的应用的声音为静音.
- 缺少麦克风权限时, AutoJs6 先弹出系统授权对话框并等待用户选择, 允许后照常开始录音. 用户拒绝, 或对话框无法弹出 (AutoJs6 没有前台界面且系统禁止从后台弹出界面, 如脚本在后台运行时) 时, 录音失败于 `PERMISSION_DENIED`, 此时需在系统设置中为 AutoJs6 授予麦克风权限. 对话框须在 5 秒内出现, 用户作答不限时, 脚本停止时等待随之结束.
- 格式为 M4A (AAC) 或 WAV (PCM 16 位), 省略 `format` 时随输出扩展名, 都没有时为 M4A. 麦克风默认 48 kHz 单声道 128 kbit/s, 内录与混合默认 48 kHz 立体声 192 kbit/s.
- 文件先以临时名写在目标旁边, 保存时才移入; 取消或失败的录音不留下文件. 显式输出已存在时为 `IO_ERROR`, 除非 `overwrite` 为 `true`.
- 脚本停止时正在进行的录音自动停止并保存.
- 插件的 "录音" 页面提供同样的录音功能, 并能生成等价的 `audio.record` 代码, 见 [3-Slate Studio](threeSlateStudio#录音).

```js
let rec = audio.record('/sdcard/Music/memo.m4a', { maxDuration: 60000, onStop: info => console.log('结束:', info.reason) });
sleep(5000);
let r = rec.stop();
console.log(r.path, r.durationMillis, r.audio.sampleRate);
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">audio</p>

---

## [m] isAvailable

### audio.isAvailable()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否装有兼容, 已启用且已授权的 3-Slate Studio 插件

同 [video.isAvailable](video#m-isavailable).

## [m] version

### audio.version()

**`6.8.1`** **`Non-UI`**

- <ins>**returns**</ins> { [MediaStudioVersion](video#mediastudioversion) } - 插件版本与契约版本

同 [video.version](video#m-version).

## [m] record

### audio.record(output?, options?)

**`6.8.1`** **`Non-UI`**

- **[ output ]** { [string](dataTypes#string) } - 输出文件路径, 以 `.m4a` 或 `.wav` 结尾; 省略时为 `/sdcard/Music/AutoJs6/audio-<yyyyMMdd-HHmmss>.m4a` (或 `.wav`)
- **[ options ]** { [AudioRecordOptions](#audiorecordoptions) } - 录音选项
- <ins>**returns**</ins> { [AudioRecording](#audiorecording) } - 录音句柄

开始录音, 录音开始后立即返回句柄, 规则见 [录音](#录音). 不需要插件.

```js
images.requestScreenCapture();
let rec = audio.record({ source: 'playback', format: 'wav' });
sleep(10000);
console.log(rec.stop().path);
```

## [m] probe

### audio.probe(src)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 音频或视频文件路径
- <ins>**returns**</ins> { [MediaInfo](video#mediainfo) } - 媒体信息

读取文件的时长, 编码, 采样率, 声道数与各轨道信息. 结果同 [video.probe](video#m-probe), 但文件没有音轨时为 `UNSUPPORTED_FORMAT`.

```js
let info = audio.probe('/sdcard/Music/a.flac');
console.log(info.audioCodec, info.sampleRate, info.channels, info.durationMillis);
```

## [m] probeAsync

### audio.probeAsync(src)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 音频或视频文件路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaInfo](video#mediainfo)

[audio.probe](#m-probe) 的异步形态, 可在 UI 线程使用.

## [m] trim

### audio.trim(src, options?, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **[ options ]** { [AudioTrimOptions](#audiotrimoptions) } - 裁剪范围与输出格式
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

保留一段时间的声音. `end` 晚于源结尾时截到结尾, `start` 不早于源结尾为 `INVALID_OPTIONS`.

```js
let r = audio.trim('/sdcard/Music/a.mp3', { start: 30000, duration: 15000, format: 'm4a' });
```

## [m] trimAsync

### audio.trimAsync(src, options?, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **[ options ]** { [AudioTrimOptions](#audiotrimoptions) } - 裁剪范围与输出格式
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.trim](#m-trim) 的异步形态.

## [m] concat

### audio.concat(sources, output?, options?)

**`6.8.1`** **`Non-UI`**

- **sources** { [string](dataTypes#string)[] } - 源文件路径, 按拼接顺序, 至多 256 个
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- **[ options ]** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

按顺序拼接多个音频. 采样率或声道数不同的输入统一为其中最高的采样率与最多的声道数.

```js
let r = audio.concat(['/sdcard/Music/intro.wav', '/sdcard/Music/body.m4a'], '/sdcard/Music/full.m4a');
```

## [m] concatAsync

### audio.concatAsync(sources, output?, options?)

**`6.8.1`** **`Async`**

- **sources** { [string](dataTypes#string)[] } - 源文件路径
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- **[ options ]** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.concat](#m-concat) 的异步形态.

## [m] mix

### audio.mix(inputs, output?, options?)

**`6.8.1`** **`Non-UI`**

- **inputs** { ([string](dataTypes#string) | [AudioMixInput](#audiomixinput))[] } - 2 - 16 个输入, 每个为路径或带音量与偏移的对象
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- **[ options ]** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

把多路声音混成一路. 每个输入可以设置音量 (`volume`, 线性倍数) 与在输出中的开始位置 (`at`); 输出时长为各输入结尾的最大值. 超过 16 个输入为 `LIMIT_EXCEEDED`.

混音分两遍处理: 各路相加后会削波时, 整体缩放到峰值 -1 dBFS, 并在 `warnings` 中报告峰值与缩放量 (例如 `the mix peaked at +6.02 dBFS; it was scaled by -7.02 dB to -1 dBFS to avoid clipping`); 不会削波时保持原电平, 不放大.

```js
let r = audio.mix([
    { src: '/sdcard/Music/voice.wav', volume: 1 },
    { src: '/sdcard/Music/bgm.m4a', volume: 0.25 },
    { src: '/sdcard/Music/ding.ogg', at: 4000 },
], '/sdcard/Music/mixed.m4a');
r.warnings.forEach(w => console.warn(w));
```

## [m] mixAsync

### audio.mixAsync(inputs, output?, options?)

**`6.8.1`** **`Async`**

- **inputs** { ([string](dataTypes#string) | [AudioMixInput](#audiomixinput))[] } - 2 - 16 个输入
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- **[ options ]** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.mix](#m-mix) 的异步形态.

## [m] volume

### audio.volume(src, options, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioVolumeOptions](#audiovolumeoptions) } - 增益, 归一化与淡入淡出, 至少给出一项
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

调整音量并添加淡入淡出. `gain` 与 `normalize` 互斥; 增益后削波时在 `warnings` 中报告削波的比例. 归一化与淡出需要先完整读一遍输入.

```js
let r = audio.volume('/sdcard/Music/a.wav', { normalize: -1, fadeIn: 1000, fadeOut: 2000 });
```

## [m] volumeAsync

### audio.volumeAsync(src, options, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioVolumeOptions](#audiovolumeoptions) } - 增益, 归一化与淡入淡出
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.volume](#m-volume) 的异步形态.

## [m] convert

### audio.convert(src, options, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

转换格式, 采样率, 声道数或码率. 输出格式由 `format` 或输出路径的扩展名给出, 两者都没有时为 `INVALID_OPTIONS`. 3-Slate Studio 1.1.0 计划增加 MP3 输出.

```js
let r = audio.convert('/sdcard/Music/a.wav', { format: 'flac' });
let small = audio.convert('/sdcard/Music/a.wav', { sampleRate: 16000, channels: 1 }, '/sdcard/Music/a-16k.ogg');
```

## [m] convertAsync

### audio.convertAsync(src, options, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioOutputOptions](#audiooutputoptions) } - 输出格式与参数
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.convert](#m-convert) 的异步形态.

## [m] speed

### audio.speed(src, options, output?)

**`6.8.1`** **`Non-UI`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioSpeedOptions](#audiospeedoptions) } - 速度选项, `factor` 必需
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [MediaStudioResult](video#mediastudioresult) } - 加工结果

以 0.25 - 8 倍的速度重新编码音频. `keepPitch` 默认为 `true`, 保持原音高; 为 `false` 时音高随速度变化.

```js
let r = audio.speed('/sdcard/Music/lecture.m4a', { factor: 1.5 });
```

## [m] speedAsync

### audio.speedAsync(src, options, output?)

**`6.8.1`** **`Async`**

- **src** { [string](dataTypes#string) } - 源文件路径
- **options** { [AudioSpeedOptions](#audiospeedoptions) } - 速度选项
- **[ output ]** { [string](dataTypes#string) } - 输出音频路径
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [MediaStudioResult](video#mediastudioresult)

[audio.speed](#m-speed) 的异步形态.

## [m] tasks

### audio.tasks()

**`6.8.1`** **`Non-UI`**

- <ins>**returns**</ins> { [MediaStudioTask](video#mediastudiotask)[] } - 本脚本的插件任务

同 [video.tasks](video#m-tasks), 两个模块返回同一张任务表.

## [m] cancelAll

### audio.cancelAll()

**`6.8.1`**

- <ins>**returns**</ins> { [number](dataTypes#number) } - 取消的任务数

取消本模块未完成的调用, 再取消本脚本中其他未完成的插件任务 (例如 video 的任务), 规则同 [video.cancelAll](video#m-cancelall). 不影响录音.

## [C] MediaStudioError

### new audio.MediaStudioError(message?, code?, taskId?)

**`6.8.1`**

- **[ message ]** { [string](dataTypes#string) } - 错误消息
- **[ code = 'INTERNAL_ERROR' ]** { [string](dataTypes#string) } - 错误代码, 见 [错误代码](video#错误代码)
- **[ taskId ]** { [number](dataTypes#number) } - 所属任务的 ID

与 [video.MediaStudioError](video#c-mediastudioerror) 为同一构造器.

## 选项 (Options)

### AudioRecordOptions

[audio.record](#m-record) 的选项.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `source` | [string](dataTypes#string) | `'mic'` / `'microphone'` (默认), `'playback'` 或 `'mixed'`, 见 [录音](#录音) |
| `format` | [string](dataTypes#string) | `'m4a'` 或 `'wav'`; 省略时随输出扩展名, 都没有时为 `m4a`; 与扩展名不一致时为 `INVALID_OPTIONS` |
| `sampleRate` | [number](dataTypes#number) | 采样率 8000 - 192000 Hz, 默认 48000 |
| `channels` | [number](dataTypes#number) | 声道数 1 或 2; 麦克风默认 1, 内录与混合默认 2 |
| `bitRate` | [number](dataTypes#number) | AAC 码率 16000 - 320000 bit/s; 麦克风默认 128000, 内录与混合默认 192000 |
| `maxDuration` | [number](dataTypes#number) | 最长时长 (毫秒), 0 (默认) 为不限, 至多 86400000 (24 小时); 到时自动停止并保存 |
| `overwrite` | [boolean](dataTypes#boolean) | 显式输出已存在时是否覆盖, 默认 `false` |
| `onStop` | [Function](dataTypes#function) | 录音结束时在脚本线程执行一次, 参数见 [RecordingStopInfo](video#recordingstopinfo); 设置后脚本在录音结束前保持运行 |

### AudioOutputOptions

输出格式与参数, 也是 [video.extractAudio](video#m-extractaudio) 的选项. 各加工方法的选项对象都可以包含这些键与 `onProgress`.

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `format` | [string](dataTypes#string) | `m4a`, `wav`, `flac` 或 `ogg`, 见 [输入与输出格式](#输入与输出格式) |
| `bitRate` | [number](dataTypes#number) | 码率 8000 - 512000 bit/s; 不用于 `wav` 与 `flac` |
| `sampleRate` | [number](dataTypes#number) | 8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100 或 48000 (`ogg` 只能为 8000, 12000, 16000, 24000 或 48000) |
| `channels` | [number](dataTypes#number) | 1 或 2 |
| `onProgress` | [Function](dataTypes#function) | 进度回调, 见 [任务, 进度与取消](video#任务-进度与取消) |

### AudioTrimOptions

[AudioOutputOptions](#audiooutputoptions) 的键, 另有:

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `start` | [number](dataTypes#number) | 开始时间, 默认 0 |
| `end` | [number](dataTypes#number) | 结束时间 (不含); 与 `duration` 二选一, 都省略时到结尾 |
| `duration` | [number](dataTypes#number) | 时长; 与 `end` 二选一 |

### AudioMixInput

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `src` | [string](dataTypes#string) | 输入文件路径, 必需 |
| `volume` | [number](dataTypes#number) | 线性音量倍数 0 - 16, 默认 1 (0.5 约为 -6 dB) |
| `at` | [number](dataTypes#number) | 在输出中的开始位置 (毫秒), 默认 0 |

### AudioVolumeOptions

[AudioOutputOptions](#audiooutputoptions) 的键, 另有以下键, 至少给出一项:

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `gain` | [number](dataTypes#number) | 线性增益倍数 0 - 16; 与 `normalize` 互斥 |
| `normalize` | [boolean](dataTypes#boolean) 或 [number](dataTypes#number) | 把峰值调整到目标电平: `true` 为 -1 dBFS, 数字为 -60 - 0 dBFS 的目标峰值; 与 `gain` 互斥 |
| `fadeIn` | [number](dataTypes#number) | 淡入时长 (毫秒), 默认 0 |
| `fadeOut` | [number](dataTypes#number) | 淡出时长 (毫秒), 默认 0 |

### AudioSpeedOptions

[AudioOutputOptions](#audiooutputoptions) 的键, 另有:

| 键 | 类型 | 说明 |
| --- | --- | --- |
| `factor` | [number](dataTypes#number) | 速度倍数 0.25 - 8, 必需 |
| `keepPitch` | [boolean](dataTypes#boolean) | 是否保持音高, 默认 `true` |

## 返回对象

加工结果 [MediaStudioResult](video#mediastudioresult), 媒体信息 [MediaInfo](video#mediainfo), 进度 [MediaStudioProgress](video#mediastudioprogress), 任务 [MediaStudioTask](video#mediastudiotask) 与版本 [MediaStudioVersion](video#mediastudioversion) 见 [video](video#返回对象) 模块.

### AudioRecording

[audio.record](#m-record) 返回的录音句柄.

| 成员 | 说明 |
| --- | --- |
| `id` | 录音 ID |
| `path` | 输出文件路径 |
| `stop()` | 停止并保存, 返回 [RecordingResult](video#recordingresult) |
| `cancel()` | 停止并丢弃, 不留下文件, 返回是否取消了正在进行的录音 |
| `status()` | 返回 [RecordingStatus](video#recordingstatus) (含 `format` 与不含暂停的 `recordedMillis`) |
