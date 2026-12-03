# 语音 (Speech)

<!-- runtime-support:begin speech -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `speech`, `speech.models`, `speech.resident`, `speech.speaker` | `autojs6:speech`, `$autojs.speech` | `autojs6:speech`, `$autojs.speech` | `host.speech` |
| 状态 | 已支持 46 项 | 已支持 43 项, 不适用 3 项 | 已支持 43 项, 不适用 3 项 | 需授权 43 项, 不适用 3 项 |
| 授权 | - | - | - | `speech.control` 43 项 |

差异项 (26 项): 下表列出入口, 状态或授权与同列多数 API 不同的 API, 未列出的 API 与同列多数一致.

| API | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- |
| `speech.models.getDefault` | <span title="bridged">已支持</span>: `models.getDefault` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.getDefault` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.getDefault` |
| `speech.models.importFile` | <span title="bridged">已支持</span>: `models.importFile` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.importFile` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.importFile` |
| `speech.models.install` | <span title="bridged">已支持</span>: `models.install` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.install` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.install` |
| `speech.models.installAsync` | <span title="bridged">已支持</span>: `models.installAsync` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.installAsync` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.installAsync` |
| `speech.models.list` | <span title="bridged">已支持</span>: `models.list` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.list` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.list` |
| `speech.models.refreshCatalog` | <span title="bridged">已支持</span>: `models.refreshCatalog` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.refreshCatalog` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.refreshCatalog` |
| `speech.models.remove` | <span title="bridged">已支持</span>: `models.remove` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.remove` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.remove` |
| `speech.models.setDefault` | <span title="bridged">已支持</span>: `models.setDefault` (`autojs6:speech`) | <span title="bridged">已支持</span>: `models.setDefault` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.models.setDefault` |
| `speech.resident.disable` | <span title="bridged">已支持</span>: `resident.disable` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.disable` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.disable` |
| `speech.resident.enable` | <span title="bridged">已支持</span>: `resident.enable` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.enable` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.enable` |
| `speech.resident.enabled` | <span title="bridged">已支持</span>: `resident.enabled` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.enabled` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.enabled` |
| `speech.resident.get` | <span title="bridged">已支持</span>: `resident.get` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.get` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.get` |
| `speech.resident.off` | <span title="bridged">已支持</span>: `resident.off` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.off` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.off` |
| `speech.resident.on` | <span title="bridged">已支持</span>: `resident.on` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.on` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.on` |
| `speech.resident.pause` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` |
| `speech.resident.paused` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` |
| `speech.resident.resume` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` | <span title="not-portable: rhino-only">不适用</span> (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls speech.resident.pause / resume and keeps running while the resident wake word should stay paused, events.broadcast between the scripts` |
| `speech.resident.set` | <span title="bridged">已支持</span>: `resident.set` (`autojs6:speech`) | <span title="bridged">已支持</span>: `resident.set` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.resident.set` |
| `speech.speaker.enroll` | <span title="bridged">已支持</span>: `speaker.enroll` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.enroll` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.enroll` |
| `speech.speaker.enrollAsync` | <span title="bridged">已支持</span>: `speaker.enrollAsync` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.enrollAsync` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.enrollAsync` |
| `speech.speaker.identify` | <span title="bridged">已支持</span>: `speaker.identify` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.identify` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.identify` |
| `speech.speaker.identifyAsync` | <span title="bridged">已支持</span>: `speaker.identifyAsync` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.identifyAsync` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.identifyAsync` |
| `speech.speaker.list` | <span title="bridged">已支持</span>: `speaker.list` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.list` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.list` |
| `speech.speaker.remove` | <span title="bridged">已支持</span>: `speaker.remove` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.remove` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.remove` |
| `speech.speaker.verify` | <span title="bridged">已支持</span>: `speaker.verify` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.verify` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.verify` |
| `speech.speaker.verifyAsync` | <span title="bridged">已支持</span>: `speaker.verifyAsync` (`autojs6:speech`) | <span title="bridged">已支持</span>: `speaker.verifyAsync` (`autojs6:speech`) | <span title="capability-gated">需授权</span> `speech.control`: `host.speech.speaker.verifyAsync` |

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`speech` 模块用于在脚本中使用 3-Macaw Speech 插件的离线语音能力: 麦克风听写, 音频文件或 PCM 数据识别, 语音活动检测, 唤醒词检测, 神经网络语音合成, 说话人识别, 音频文件的说话人分离, 语种识别与音频标签, 以及插件模型的下载与管理. 全部识别, 分析与合成都在设备上完成, 音频不会上传.

从 AutoJs6 6.8.0 起, 本模块由外置 3-Macaw Speech 插件 (AutoJs6-Plugin-Three-Macaw-Speech) 1.0.0 及以上版本提供, 宿主不保留任何识别或合成实现. 调用前需在插件中心安装并启用与当前 AutoJs6 兼容的插件. 插件缺失时方法抛出 (或以 Promise 拒绝) `code` 为 `PLUGIN_UNAVAILABLE` 的 [SpeechError](#c-speecherror), 其消息为插件中心的本地化缺插件提示; 插件被禁用或未授权时为 `PLUGIN_DISABLED`; 插件版本或契约不兼容, 或插件未声明所需功能时为 `PLUGIN_INCOMPATIBLE`. [speech.isAvailable](#m-isavailable) 可预先探测.

本模块在 Rhino 中注册为全局名称 `speech`, 并提供 `$speech` 别名, 二者指向同一对象. 本页的签名与同步返回值描述 Rhino. Node.js, Bun 与 Node.js Worker 提供显式导入的异步接口, 参阅 [Runtime APIs 的语音识别与模型管理](runtimeApis#nodejs--bun--worker-的语音识别与模型管理); 这些运行时不注入 speech/$speech 全局.

音频文件以路径指定, 相对路径按脚本工作目录解析 (与 [files.path](files#m-path) 相同), 也可使用绝对路径; 不接受 `content://`, `file://`, `http://` 等 URI. 输入文件由 AutoJs6 以只读方式打开后交给插件, 合成输出由 AutoJs6 暂存, 检查后再改名为目标文件. 插件不会得到任何路径.

传给插件的选项会像 `JSON.stringify` 一样序列化, 函数与 `undefined` 值被忽略 (`onProgress` 回调除外). 未知的选项键按名称以 `INVALID_OPTIONS` 拒绝, 类型或取值范围错误同样为 `INVALID_OPTIONS`; 会话时长, 热词, 关键词与文本长度等契约上限在调用到达插件前即以 `LIMIT_EXCEEDED` 拒绝. 可能等待较长时间的同步方法 ([recognize](#m-recognize), [detectVoice](#m-detectvoice), [synthesize](#m-synthesize), [diarize](#m-diarize), [detectLanguage](#m-detectlanguage), [tag](#m-tag), [speaker.enroll](#m-speakerenroll), [speaker.verify](#m-speakerverify), [speaker.identify](#m-speakeridentify), [models.install](#m-modelsinstall), [models.importFile](#m-modelsimportfile), [models.refreshCatalog](#m-modelsrefreshcatalog)) 不能在 UI 线程调用 (抛出 `INVALID_OPTIONS`), UI 模式中请使用对应的 `Async` 形态. 停止脚本会取消尚未完成的调用. AutoJs6 不把识别出的文字写入日志.

```js
let session = speech.listen({ maxDurationMillis: 10000 });
session.on('final', e => console.log(e.text));
session.on('end', e => console.log(e.reason, session.result()));
```

## 准备工作

1. 在插件中心安装并启用 3-Macaw Speech. 插件为每种 ABI 提供安装包, 另有适用于全部设备的 `universal` 安装包.
2. 打开插件界面, 在首页状态卡中授予麦克风权限. 录音在插件进程内完成, 因此麦克风权限由插件自己持有, AutoJs6 的麦克风权限不能代替. [speech.capabilities](#m-capabilities) 的 `microphoneGranted` 表示插件当前是否持有该权限.
3. 在插件界面或通过 [speech.models.install](#m-modelsinstall) 下载需要的识别, 唤醒词, 合成或分析 (说话人, 分割, 语种识别, 音频标签) 模型. 语音活动检测模型随插件内置.

插件缺少麦克风权限时, 打开麦克风会话会失败于 `PERMISSION_DENIED`, 其消息给出授权界面 `MicrophonePermissionActivity` 的组件名. 该界面受 AutoJs6 插件权限保护, 只能由 AutoJs6 打开, 脚本可以直接启动它弹出系统授权对话框:

```js
if (speech.capabilities().microphoneGranted === false) {
    app.startActivity({
        packageName: 'io.github.supermonster003.autojs6.plugin.three.macaw.speech',
        className: 'io.github.supermonster003.autojs6.plugin.three.macaw.speech.service.MicrophonePermissionActivity',
    });
}
```

## 模型目录与许可

模型分为八类 (`kind`): `asr` (语音识别), `kws` (唤醒词检测), `tts` (语音合成) 与 `vad` (语音活动检测), 以及 3-Macaw Speech 1.3.0 (目录版本 3) 起的 `speaker` (说话人声纹, 用于 [说话人识别](#p-speaker) 与 [说话人分离](#m-diarize)), `segment` (说话人分割, 用于说话人分离), `langid` (语种识别) 与 `tagger` (音频标签). 语音活动检测模型 `vad.silero.v5` 随插件内置, 始终处于已安装状态且不能删除. 其他模型体积较大, 不随 APK 提供, 由插件从 AutoJs6 共享资源仓库 (AutoJs6-Shared-Assets) 的不可变发布下载, 镜像不可用时回退到 sherpa-onnx 的上游发布地址; 两条路径都要逐个文件校验 SHA-256 后才启用. 模型保存在插件私有存储中, 插件不申请存储权限. 模型目录带签名, 可通过 [speech.models.refreshCatalog](#m-modelsrefreshcatalog) 更新, 目录版本只增不减.

每类模型有一个默认模型, 方法省略 `model` 选项时使用它. 默认模型依次取: 以 [speech.models.setDefault](#m-modelssetdefault) 或插件界面设定且仍完好安装的模型, 目录推荐的已安装模型, 目录顺序中第一个已安装模型, 按 ID 排序的第一个导入模型. 某类没有任何已安装模型时, 使用该类模型的调用失败于 `MODEL_MISSING`.

插件 1.0.0 内置的模型目录 (目录版本 1) 如下. 实际可用的模型以 [speech.models.list](#m-modelslist) 的结果为准.

| 模型 ID | 类型 | 语言 | 安装后约 | 许可 | 可商用 |
| --- | --- | --- | --- | --- | --- |
| `asr.sense-voice.zh-en-ja-ko-yue.2024-07-17.int8` | asr, `sense-voice` (离线, 推荐) | zh, en, ja, ko, yue | 229 MiB | FunASR 模型许可 1.1 | 是 |
| `asr.zipformer-streaming.zh-en.2023-02-20.int8` | asr, `online-transducer` (流式, 推荐) | zh, en | 190 MiB | Apache-2.0 | 是 |
| `asr.zipformer-streaming.en.2023-06-26.int8` | asr, `online-transducer` (流式, 推荐) | en | 67 MiB | Apache-2.0 | 是 |
| `asr.zipformer-streaming.zh.2025-06-30.int8` | asr, `online-transducer` (流式) | zh | 160 MiB | 未声明 | 否 |
| `kws.zipformer.zh-en.2025-12-20` | kws, `kws-transducer` (推荐) | zh, en | 8 MiB | Apache-2.0 | 是 |
| `tts.vits.melo.zh-en` | tts, `vits`, 1 个说话人, 44.1 kHz (推荐) | zh, en | 169 MiB | MIT | 是 |
| `tts.vits.icefall.zh-aishell3` | tts, `vits`, 174 个说话人, 8 kHz (推荐) | zh | 31 MiB | 未声明 | 未知 |
| `tts.kokoro.multi-lang.v1_1` | tts, `kokoro`, 103 个说话人, 24 kHz | zh, en | 387 MiB | Apache-2.0 与 GPL-3.0-or-later | 是 |
| `tts.vits.piper.en-us-lessac-medium` | tts, `vits`, 1 个说话人, 22.05 kHz | en | 77 MiB | MIT 与 GPL-3.0-or-later | 否 |
| `tts.matcha.icefall.zh-baker` | tts, `matcha`, 1 个说话人, 22.05 kHz | zh | 77 MiB | 未声明与 MIT | 否 |
| `vad.silero.v5` | vad, `silero` (内置) | - | 2 MiB | MIT | 是 |

3-Macaw Speech 1.2.0 (目录版本 2) 与 1.3.0 (目录版本 3) 的目录另增以下模型, 最后一栏为最早提供该模型的插件版本. 1.2.0 起目录还有标点模型 (`punct`), 它们只供插件给识别结果补标点, 不出现在 [speech.models.list](#m-modelslist) 中.

| 模型 ID | 类型 | 语言 | 安装后约 | 许可 | 可商用 | 插件版本 |
| --- | --- | --- | --- | --- | --- | --- |
| `asr.zipformer-streaming.fr.2023-04-14.int8` | asr, `online-transducer` (流式, 推荐) | fr | 123 MiB | Apache-2.0 | 是 | 1.2.0 |
| `asr.zipformer-streaming.ru.2025-08-16.int8` | asr, `online-transducer` (流式, 推荐) | ru | 27 MiB | Apache-2.0 | 是 | 1.2.0 |
| `asr.zipformer-streaming.ko.2024-06-16.int8` | asr, `online-transducer` (流式) | ko | 134 MiB | Apache-2.0 | 否 | 1.2.0 |
| `tts.vits.piper.fr-fr-siwis-medium.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | fr | 35 MiB | MIT 与 GPL-3.0-or-later | 否 | 1.2.0 |
| `tts.vits.piper.es-es-davefx-medium.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | es | 35 MiB | MIT 与 GPL-3.0-or-later | 否 | 1.2.0 |
| `tts.vits.piper.de-de-thorsten-medium.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | de | 35 MiB | MIT 与 GPL-3.0-or-later | 否 | 1.2.0 |
| `tts.vits.piper.ru-ru-denis-medium.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | ru | 35 MiB | MIT 与 GPL-3.0-or-later | 否 | 1.2.0 |
| `asr.nemo-transducer.es.2026-05-03.int8` | asr, `offline-transducer` (离线, 推荐) | es | 130 MiB | CC-BY-4.0 | 是 | 1.3.0 |
| `asr.zipformer-streaming.ar-en-id-ja-ru-th-vi-zh.2025-02-10.int8` | asr, `online-transducer` (流式) | ar, en, id, ja, ru, th, vi, zh | 323 MiB | Apache-2.0 | 未知 | 1.3.0 |
| `tts.kokoro.multi-lang.v1_0.int8` | tts, `kokoro`, 49 个说话人, 24 kHz | en, zh, es, fr, hi, it, pt | 161 MiB | Apache-2.0 与 GPL-3.0-or-later | 是 | 1.3.0 |
| `tts.vits.piper.ar-jo-sa-dii-high.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | ar | 35 MiB | CC-BY-NC-SA-4.0 与 GPL-3.0-or-later | 否 | 1.3.0 |
| `tts.vits.piper.ar-jo-sa-miro-v2-high.int8` | tts, `vits`, 1 个说话人, 22.05 kHz | ar | 35 MiB | CC-BY-NC-ND-4.0 与 GPL-3.0-or-later | 否 | 1.3.0 |
| `tts.vits.mimic3.ko-ko-kss-low` | tts, `vits`, 1 个说话人, 22.05 kHz | ko | 77 MiB | CC0-1.0 与 GPL-3.0-or-later | 否 | 1.3.0 |
| `speaker.eres2net.3dspeaker.en-voxceleb` | speaker, `speaker-embedding` (推荐) | en, zh | 25 MiB | Apache-2.0 | 是 | 1.3.0 |
| `segment.pyannote.3-0` | segment, `pyannote-segmentation` (推荐) | - | 6 MiB | MIT | 否 | 1.3.0 |
| `langid.whisper.tiny.int8` | langid, `whisper-langid` (推荐) | Whisper 的 99 种语言 | 98 MiB | MIT | 未知 | 1.3.0 |
| `langid.whisper.base.int8` | langid, `whisper-langid` | Whisper 的 99 种语言 | 152 MiB | MIT | 未知 | 1.3.0 |
| `tagger.ced.mini.int8` | tagger, `ced` (推荐) | - | 10 MiB | CC-BY-4.0 与 CC-BY-SA-4.0 | 是 | 1.3.0 |

- `asr.zipformer-streaming.zh.2025-06-30.int8`, `asr.zipformer-streaming.ko.2024-06-16.int8` 与 `tts.vits.piper.ar-jo-sa-miro-v2-high.int8` 不经镜像分发, 只从 sherpa-onnx 的上游发布安装.
- 流式模型 (`online-transducer`) 逐字给出部分结果; 离线模型 (`sense-voice`, `offline-transducer`) 由语音活动检测切段后逐段识别, 部分结果按段给出. 两类模型在会话上触发同样的事件.
- 热词 (`hotwords`) 只对带 `bpe.vocab` 的流式模型生效 (目录中为 `asr.zipformer-streaming.zh-en.2023-02-20.int8`), 其他模型收到热词时忽略并给出警告.
- `asr.nemo-transducer.es.2026-05-03.int8` 只识别西班牙语, 结果自带标点与大小写. `asr.zipformer-streaming.ar-en-id-ja-ru-th-vi-zh.2025-02-10.int8` 自行判断语种, 不能指定语言, 句首偶尔被识别成其他语言, 结果不带标点; 其权重为 Apache-2.0, 但训练数据未公开, 因此可商用一栏为 "未知".
- 说话人, 分割, 语种识别与音频标签模型只供 [speech.speaker](#p-speaker), [speech.diarize](#m-diarize), [speech.detectLanguage](#m-detectlanguage) 与 [speech.tag](#m-tag) 使用, 见 [离线分析](#离线分析). 说话人分离同时使用一个分割模型和一个说话人模型. `segment.pyannote.3-0` 的权重为 MIT 许可, 但训练数据中的 MSDWild 仅限研究用途, 因此可商用一栏为 "否"; Whisper 的权重为 MIT 许可, 训练数据未公开, 因此为 "未知". 音频标签只有英文标签.
- `tts.kokoro.multi-lang.v1_1` 的 0 - 2 号说话人为英文, 3 号及以后为中文, 默认说话人为 3 号. `tts.kokoro.multi-lang.v1_0.int8` 的说话人按语言划分: 0 - 19 号美式英语, 20 - 27 号英式英语, 28, 29 与 53 号西班牙语, 30 号法语, 31 - 34 号印地语, 35, 36 号意大利语, 42 - 44 号巴西葡萄牙语, 45 - 52 号中文 (也能读英文); 37 - 41 号为日语说话人, 不开放, 指定它们时调用失败于 `INVALID_OPTIONS`; 默认说话人为 3 号. 其他模型的默认说话人为 0 号.

每个模型对象的 `license` 给出许可表达式 (`spdx`) 与是否可商用 (`commercialUse`). 仅限非商业用途或未声明许可的模型 (目录中可商用一栏为 "否" 或 "未知" 的条目, 其 `commercialUse` 为 `false`) 须先接受许可才能安装: 脚本以 `acceptLicense: true` 调用 [speech.models.install](#m-modelsinstall) 或 [speech.models.importFile](#m-modelsimportfile), 或者用户在插件界面的许可提示中确认. 接受记录按模型版本与许可表达式保存在插件中, 之后再次安装同一版本无需重复接受; 否则调用失败于 `MODEL_LICENSE_NOT_ACCEPTED`. `acceptLicense` 只表示接受许可条款, 不改变模型许可本身, 使用者需自行遵守.

插件源码采用 MPL-2.0 许可. 插件内的语音运行时 sherpa-onnx (Apache-2.0) 静态链接了 eSpeak NG 等 GPL-3.0-or-later 组件, 因此插件 APK 整体按 GPL-3.0-or-later 传播. 第三方组件与许可全文见插件的 "关于" 页面.

## 模型更新

3-Macaw Speech 1.4.0 起, 模型对象带 [updateAvailable](speechModelInfoType#p-updateavailable) 与 [latestVersionCode](speechModelInfoType#p-latestversioncode). 目录不会自动刷新: 调用 [speech.models.refreshCatalog](#m-modelsrefreshcatalog) 或在插件首页刷新后, 已安装的模型有更高版本时 `updateAvailable` 为 `true`, 首页的模型卡片也标出 "可更新".

调用 [speech.models.install](#m-modelsinstall) 或在首页点击更新, 模型更新到目录的最新版本:

- 新版下载到独立目录, 校验通过后才切换. 下载失败, 校验失败或取消时旧版不受影响.
- 新版本的许可与首次安装一样处理, 接受记录按版本保存, 见 [模型目录与许可](#模型目录与许可).
- 模型正在使用时也能更新: 运行中的会话, 常驻唤醒与系统语音合成引擎用内存中的旧版做完, 之后开始的任务使用新版, 旧版文件在最后一个使用者结束后删除.

```js
speech.models.refreshCatalog();
speech.models.list({ installed: true })
    .filter(m => m.updateAvailable)
    .forEach(m => speech.models.install(m.id));
```

## 麦克风会话与后台收音

麦克风由插件在其自身进程中采集, 音频不经过 AutoJs6. AutoJs6 绑定插件时传递自身的前台能力, 插件在麦克风会话 ([speech.listen](#m-listen) 与 [speech.wake](#m-wake)) 期间还会启动带录音通知的麦克风前台服务, 会话结束即停止. 因此:

- 在 AutoJs6 界面可见时 (或 AutoJs6 的无障碍服务已绑定时) 打开的会话, 之后 AutoJs6 退到后台或熄屏也能继续收音.
- AutoJs6 已在后台且没有麦克风能力时打开的会话, Android 不允许插件录音或启动麦克风前台服务. 会话仍会打开, 但触发 `code` 为 `PERMISSION_DENIED` 的 `warning` 事件, 并且收到的是静音; 会话不会因此结束, AutoJs6 重新回到前台等插件重新获得麦克风能力后恢复收音, 其间 `timeoutMillis` 可能先结束会话. 需要在后台收音的脚本应在 AutoJs6 可见时打开会话.
- 其他应用 (录音机, 输入法的语音输入, 通话等) 同时在录音时, 插件也可能收到静音或打不开麦克风, 见 [与其他应用同时录音](#与其他应用同时录音).
- Android 14 及以上, 插件在开始会话时会短暂显示一个透明界面以启动麦克风前台服务.

插件只有一个麦克风. 整个插件同一时刻只运行一个麦克风会话 (听写或唤醒), 不论它由哪个脚本, 哪个应用 (例如 3-Stone AI 或 3-Stove Agent 的常驻监听) 或插件自己的界面打开; 第二个麦克风会话立即失败于 `SESSION_BUSY`, 不会排队等待. 例外是后台持有者: 3-Macaw Speech 1.6.0 起, 插件的常驻唤醒与以 `background: true` 打开的唤醒会话不独占麦克风, 其他会话到来时它们暂停让出, 见 [会话仲裁](#会话仲裁). 以 `source: 'external'` 打开的 PCM 会话与文件识别不占用麦克风, 外部 PCM 会话每个调用方应用最多同时 4 个.

脚本退出时, 仍打开的会话被静默取消 (不再触发事件), 插件随即停止录音并释放麦克风.

### 唤醒会话的临时接管

插件自己的听写入口, 即 [数字助理](#数字助理), [系统语音输入](#系统语音输入) 弹层, [系统识别服务](#系统识别服务) 与插件界面的 "试听试说" 页, 开始收音时若麦克风正被唤醒会话占用 (脚本的 [speech.wake](#m-wake), 或其他应用经插件打开的唤醒会话), 会临时接管麦克风:

- 唤醒会话保持打开但静默: 接管期间不报告 `wake` 命中 (避免说话内容误触唤醒词), 不结束, 也不触发其他事件; 接管方结束后自动恢复检测.
- 接管对脚本透明, 唤醒会话的状态与属性不变. 以 `background: true` 打开的唤醒会话不会被临时接管, 而是与常驻唤醒一起暂停并收到 `paused` / `resumed` 事件, 见 [会话仲裁](#会话仲裁).
- 唤醒命中后已按 `thenListen` 转入听写的轮次, 以及 [speech.listen](#m-listen) 的听写会话, 不会被接管; 此时这些入口显示 "麦克风正被占用" 的说明.
- 接管期间打开新的麦克风会话同样失败于 `SESSION_BUSY`.

### 会话仲裁

3-Macaw Speech 1.6.0 起 (需要 AutoJs6 6.8.1 及以上), 麦克风会话分为两类: 前台会话独占麦克风; 后台持有者只在麦克风空闲时收音, 前台会话到来时自动暂停让出, 不让它失败, 该会话结束后按各自开始的先后顺序恢复. 后台持有者是插件的常驻唤醒 (插件设置页或 [speech.resident](#p-resident) 开启) 与以 `background: true` 打开的 [speech.wake](#m-wake) 会话, 其余都是前台会话.

| 会话 | 类别 | 其他会话到来时 | 它到来时 |
| --- | --- | --- | --- |
| 插件的常驻唤醒 | 后台 | 暂停, 前台会话结束后按开始顺序恢复 | 排到后台队列末尾; 前台会话正在收音时以暂停状态开始 |
| 后台脚本唤醒 (`background: true`) | 后台 | 同上, 并触发 `paused` 与 `resumed` 事件 | 同上; 打开时已暂停的会话在 `ready` 之后立即触发 `paused` |
| 前台脚本唤醒 (不带 `background`) | 前台 | 插件界面可临时接管 (见上节), 其他麦克风会话失败于 `SESSION_BUSY` | 后台持有者全部暂停, 原因为 `wake` |
| [speech.listen](#m-listen) 与 `thenListen` 轮次 | 前台 | 不会被接管, 其他麦克风会话失败于 `SESSION_BUSY` | 后台持有者全部暂停, 原因为 `listen` |
| 插件界面 (数字助理, 系统语音输入, 系统识别服务, 试听试说, 声纹录音) | 前台 | 不会被接管, 脚本的麦克风会话失败于 `SESSION_BUSY` | 后台持有者全部暂停, 原因为 `plugin`; 前台脚本唤醒被临时接管 |
| 脚本暂停的唤醒 ([wakeSession.pause](speechWakeSessionType#m-pause), [speech.resident.pause](#m-residentpause)) | 不占麦克风 | 不受影响: 其他会话开始或结束都不会恢复它, 只有它自己的 `resume()` 能恢复 | 暂停期间不收音, 其他麦克风会话不会因它失败于 `SESSION_BUSY`; `resume()` 后按原来的类别重新仲裁 |
| 为其他应用让出的唤醒 (`autoYield`, 见 [与其他应用同时录音](#与其他应用同时录音)) | 原来的类别 | 本插件的其他会话不算其他应用, 照本表仲裁 | 其他应用正在录音时以让出状态开始; 其他应用全部停止录音 2 秒后恢复, 此时仲裁仍要它暂停则继续暂停 |

- 后台持有者同时收音, 共用插件的一路录音, 各自检测自己的关键词. 后台脚本唤醒会话在整个插件中同时至多 4 个 (常驻唤醒另计), 第 5 个失败于 `SESSION_BUSY`.
- `paused` 事件的 `reason` 为让它暂停的会话类别: `'listen'` (听写会话或 `thenListen` 轮次), `'wake'` (前台脚本唤醒), `'plugin'` (插件界面); `resumed` 事件的 `reason` 为刚结束的会话类别. 3-Macaw Speech 1.7.0 起还有 `'script'` (脚本调用了 `pause()` / `resume()`) 与 `'app'` (为其他应用让出), 这两种原因在前台唤醒会话上也会触发事件. 几种原因同时存在时, 全部解除才恢复收音, 事件只在开始或停止收音时触发一次. 暂停期间不报告 `wake`, 会话不结束, 状态仍为 `'active'`, 插件的麦克风前台服务保持; 恢复后从头检测, 暂停之前听到的半个关键词不会与之后的声音拼成命中.
- 后台会话命中后转入的 `thenListen` 轮次是前台听写: 从命中起占用麦克风, 其他后台持有者暂停 (原因 `'listen'`), 期间打开的麦克风会话失败于 `SESSION_BUSY`; 轮次结束后其他后台持有者恢复, 该会话继续检测. 两个后台持有者在同一段音频上都命中时, 先开始轮次的一方会让另一方暂停, 另一方的这次命中可能不报告.
- 不带 `background` 的唤醒会话行为不变: 它是前台会话, 打开期间脚本的 [speech.listen](#m-listen) 失败于 `SESSION_BUSY`.

`SESSION_BUSY` 只在前台会话 (或后台会话的 `thenListen` 轮次) 正在收音时出现, 不排队. 脚本需要在长驻唤醒的同时听写时, 可选:

- 用 `thenListen` 让命中直接转入一轮听写, 不另开 [speech.listen](#m-listen).
- 打开听写前用 [wakeSession.stop](speechWakeSessionType#m-stop) 结束唤醒会话, 听写的 `end` 事件之后再重新打开.
- 以 `background: true` 打开唤醒会话, 听写期间它自动暂停, 结束后自动恢复.
- 先调用 [wakeSession.pause](speechWakeSessionType#m-pause) (3-Macaw Speech 1.7.0 起), 听写结束后再 `resume()`; 唤醒会话不必重新打开.

只为等待一个唤醒词去运行脚本时, 推荐使用插件的常驻唤醒, 把该词的动作设为 "运行脚本" (插件设置页, 或 [speech.resident.set](#m-residentset)), 而不是让脚本一直持有 `speech.wake`: 常驻唤醒有省电模式, 命中时由 AutoJs6 在后台运行指定脚本, 不需要脚本常驻.

```js
let wake = speech.wake('小六小六', { background: true });
wake.on('paused', e => console.log('暂停:', e.reason));
wake.on('resumed', e => console.log('恢复:', e.reason));
wake.on('wake', () => {
    // 听写期间唤醒会话自动暂停, 听写结束后恢复.
    let session = speech.listen({ timeoutMillis: 8000 });
    session.on('final', r => console.log('指令:', r.text));
});
```

### 与其他应用同时录音

Android 允许几个应用同时录音. Android 10 及以上, 系统让在前台的应用 (例如正在用的录音机, 输入法的语音输入) 录到声音, 在后台录音的插件收到的是静音; Android 9 及以下, 后开始录音的一方打不开麦克风, 所以插件的唤醒开着时其他应用录不到声音. 3-Macaw Speech 1.7.0 起, 插件能分辨这些情况, 并可以暂停或自动让出麦克风:

- 报错: 插件打不开麦克风或被静音, 而此时有其他应用在录音, 错误代码为 `MICROPHONE_BUSY` (AutoJs6 6.8.1 及以上): 打不开时会话失败 (`error`, 随后 `end`); 被静音时触发 `warning` 事件, 会话继续, 每被静音一次报告一次. 没有其他应用在录音时仍是 `ENGINE_FAILED` / `PERMISSION_DENIED`. AutoJs6 6.8.0 不认识这个代码, 插件对它仍报 `ENGINE_FAILED` / `PERMISSION_DENIED`, 只在消息中写明另一个应用正在录音 (`Another app is recording`). 麦克风被插件自己的另一个会话占用时仍是 `SESSION_BUSY`.
- 暂停: 唤醒会话的 [pause](speechWakeSessionType#m-pause) / [resume](speechWakeSessionType#m-resume), 以及常驻唤醒的 [speech.resident.pause](#m-residentpause) / [resume](#m-residentresume), 暂停时停止录音, 把麦克风让给其他应用 (AutoJs6 6.8.1 及以上, 插件声明 `speechPause`). 适合脚本自己要用其他应用录音或语音输入的场合: 先暂停, 用完再恢复.
- 自动让出: 插件设置页的 "别的应用录音时让出麦克风" (默认开启) 让常驻唤醒在其他应用开始录音时暂停, 其他应用全部停止录音 2 秒后恢复. 脚本的唤醒会话由 [SpeechWakeOptions](#speechwakeoptions) 的 `autoYield` 决定: 不传时 `background: true` 的会话跟随该开关, 其他唤醒会话不让出. 插件自己的会话不算其他应用; 听写 ([speech.listen](#m-listen) 与 `thenListen` 轮次) 和插件自己的入口从不自动让出. 常驻唤醒的自动让出只在插件内完成, AutoJs6 6.8.0 上同样有效; `autoYield` 选项需要 AutoJs6 6.8.1 及以上, 插件声明 `speechAutoYield`.
- 关闭自动让出: 在插件设置页关掉 "别的应用录音时让出麦克风", 或调用 `speech.resident.set({ autoYield: false })` (写入同一个开关); 脚本的唤醒会话传 `autoYield: false`. 不让出时, 常驻唤醒在其他应用录音期间照常录音: Android 10 及以上它收到静音, 这段时间听不到唤醒词; Android 9 及以下其他应用打不开麦克风. 不让出的脚本唤醒会话按上面的 "报错" 一条报告.
- 让出与暂停期间会话不结束, 状态仍为 `'active'`, 不报告 `wake`; 唤醒会话触发 `paused` / `resumed` 事件, `reason` 为 `'app'` (为其他应用让出) 或 `'script'` (脚本暂停). 恢复后从头检测, 暂停之前听到的半个关键词不会与之后的声音拼成命中.
- Android 9 及以下的限制: 插件录音期间其他应用打不开麦克风, 插件也看不到它的尝试, 所以只在会话开始或恢复时让出 (那时其他应用已经在录音). 要在中途让出, 由脚本调用 `pause()`.

```js
// 常驻唤醒在脚本录音期间暂停, 录完恢复.
speech.resident.pause();
try {
    // ... 打开录音机或其他需要麦克风的应用 ...
} finally {
    speech.resident.resume();
}

// 后台唤醒会话: 其他应用录音时自动让出.
let wake = speech.wake('小六小六', { background: true, autoYield: true });
wake.on('paused', e => console.log('暂停:', e.reason)); // 'app' 表示其他应用正在录音
wake.on('resumed', e => console.log('恢复:', e.reason));
wake.on('error', err => {
    if (err.code === 'MICROPHONE_BUSY') console.log('另一个应用正在录音');
});
```

## 引擎预热与保留

首次 [speech.listen](#m-listen) 或 [speech.wake](#m-wake) 要先加载模型, 插件进程刚启动或模型已被 "空闲模型释放" 设置释放 (默认空闲 5 分钟) 时, 会话的 `ready` 可能晚到数秒. 3-Macaw Speech 1.6.0 起 (需要 AutoJs6 6.8.1 及以上, 插件声明 `speechPrepare` 功能) 有三种办法:

- [speech.prepare](#m-prepare) 在需要之前加载引擎并持有租约, 之后的会话直接使用已加载的引擎.
- 会话选项 `keepLoaded` 让会话所用的引擎在会话结束后继续保留 (`true` 保留到 [speech.release](#m-release) 或脚本退出, 数字为会话结束后再保留的分钟数, `1..1440`); 会话的 `ready` 事件带该租约的 `leaseId`.
- 插件设置页的 "空闲模型释放" 选择 "不释放", 对所有调用方生效; 内存紧张或系统回收时仍会释放.

租约只阻止按空闲时间释放. 同一 AutoJs6 的全部脚本合计最多持有 16 个租约 (含带 `keepLoaded` 的会话), 超出失败于 `LIMIT_EXCEEDED`; 脚本退出时它的全部租约自动归还. 每个保留的模型约占用与其安装大小相当的内存.

## 离线分析

[speech.diarize](#m-diarize) (说话人分离), [speech.detectLanguage](#m-detectlanguage) (语种识别) 与 [speech.tag](#m-tag) (音频标签) 分析一个完整的音频文件, 一次调用得到结果, 不做流式处理. 它们需要插件分别声明 `diarization`, `languageId` 与 `audioTagging` 功能 (3-Macaw Speech 1.3.0 及以上, 契约版本 `2`); 较早的插件以 `PLUGIN_INCOMPATIBLE` 拒绝调用. 所需模型未安装时失败于 `MODEL_MISSING`, 可在插件首页或通过 [speech.models.install](#m-modelsinstall) 下载, 见 [模型目录与许可](#模型目录与许可).

- 只接受音频文件路径, 不接受 PCM 数据. 文件的格式要求与上限同 [speech.recognize](#m-recognize) 的文件路径: WAV 以外的格式需要 `audioDecode` 功能, 文件不超过 200 MiB 且时长不超过 30 分钟.
- `options.onProgress(done, total)` 以音频毫秒报告进度, `total` 为文件的音频时长, 回调在脚本线程上执行; 回调抛出的第一个错误在分析结束后抛出 (`Async` 形态以它拒绝 Promise).
- AutoJs6 为每次进度及最终完成各等待 10 分钟, 不限制总时长; 10 分钟内没有进度时失败于 `TIMEOUT`. 插件同一时刻只运行一个分析, 后到的请求排队等待, 排队期间插件仍会定期报告进度.
- 结果中的时间相对音频开头, 单位为毫秒; `durationMillis` 为解码后的音频时长, `modelId` 为所用的模型 (说话人分离为分割模型). 分数保留四位小数.
- 脚本停止时取消尚未完成的分析 (插件以 `SESSION_CANCELLED` 结束该操作). 说话人分离的计算阶段无法中途停止, 插件在后台算完后丢弃结果, 其间新的分析请求排队等待.
- 同步形态阻塞当前脚本线程, 不能在 UI 线程调用; `Async` 形态返回 Promise, 错误以 [SpeechError](#c-speecherror) 拒绝, 回调在脚本线程执行.

参阅示例代码 "3-Macaw Speech > 说话人分离", "3-Macaw Speech > 语种识别" 与 "3-Macaw Speech > 音频标签".

## 字词时间戳

[speech.recognize](#m-recognize), [speech.recognizeAsync](#m-recognizeasync) 与 [speech.listen](#m-listen) 的选项 `timestamps: true` (AutoJs6 6.8.1 及以上, 插件声明 `speechTimestamps` 功能, 3-Macaw Speech 1.7.0 起) 让识别结果的每个语音段 ([segments](speechRecognitionResultType#p-segments)) 与会话的每个 `final` 事件带上 `words` 数组, 给出每个字词的开始与结束时间, 可用于制作字幕或高亮正在说的字词. [speech.wake](#m-wake) 在 `thenListen` 对象中设置该选项, 每轮听写的 `final` 同样带 `words`.

- `words` 的元素为 `{ text, startMillis, endMillis }`, 单位为毫秒, 与所在语音段或 `final` 的 `startMillis` / `endMillis` 使用同一时间轴 (文件识别相对音频开头, 会话相对会话的音频开头). 元素按顺序排列, 时间不会倒退, 且都在所在语音段之内.
- 切分方式: 汉字与日文假名每字一个元素; 以空格分词的语言 (英文, 法文, 俄文, 韩文等) 每词一个元素; 泰文等不以空格分词的文字按模型的切分边界. 标点附在前一个元素末尾, 左括号与左引号等附在后一个元素开头.
- 元素的 `text` 保留前导空格, 因此依次连接全部元素的 `text` 恰好等于所在语音段的 `text`; 显示单个字词时可按需 `trim()`.
- 开始时间取自识别模型. 结束时间为下一个元素的开始时间 (最后一个元素为所在语音段的结束时间), 是推算值, 与实际发音的结束可能相差约 0.3 秒, 适合字幕与高亮, 不适合精确剪切音频.
- 插件模型目录中的识别模型 (流式 Zipformer, SenseVoice 与 NeMo Transducer) 都提供时间. 使用不提供时间的模型, 或某个语音段的时间与文字对不上时, 相应的语音段不带 `words`, 并给出一次 `code` 为 `FEATURE_UNAVAILABLE` 的警告 (识别结果的 `warnings`, 或会话的 `warning` 事件), 因此使用前应检查 `words` 是否存在.
- 插件较旧 (未声明 `speechTimestamps`) 时照常识别, 结果不带 `words`, 并给出 `FEATURE_UNAVAILABLE` 警告 (识别结果的 `warnings`, 或会话开始时的 `warning` 事件), 消息提示更新插件. AutoJs6 6.8.0 不认识该选项, 以 `INVALID_OPTIONS` 拒绝调用.
- `partial` 事件不带 `words`. 识别结果过大 (超过 256 KiB) 时先省略各段的 `words`, 仍然过大再省略各段的文字, 并在 `warnings` 中加入 `LIMIT_EXCEEDED`.

```js
let result = speech.recognize('./talk.wav', { timestamps: true });
result.segments.forEach((seg) => {
    (seg.words || []).forEach(w => console.log(w.startMillis, w.endMillis, w.text.trim()));
});
```

参阅示例 [生成字幕文件](#生成字幕文件).

---

<p style="font: bold 2em sans-serif; color: #FF7043">speech</p>

---

## [m] isAvailable

### speech.isAvailable()

**`6.8.0`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 当前是否有兼容, 已启用且已授权的语音插件应答

探测插件可用性, 不抛出插件错误. 返回 `true` 不表示所需模型已安装或插件已获得麦克风权限.

## [m] capabilities

### speech.capabilities()

**`6.8.0`**

- <ins>**returns**</ins> { [SpeechCapabilities](#speechcapabilities) } - 当前插件的能力快照

返回所选插件声明的能力与实时查询结果的合并. 插件不可用时抛出 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE`.

```js
let caps = speech.capabilities();
console.log(caps.versionName, caps.features.join(', '));
console.log('麦克风权限:', caps.microphoneGranted);
```

## [m] listen

### speech.listen(options?)

**`6.8.0`**

- **[ options ]** { [SpeechListenOptions](#speechlistenoptions) } - 听写选项
- <ins>**returns**</ins> { [SpeechSession](speechSessionType) } - 听写会话

打开一个听写会话. 插件打开会话后立即返回, 模型在插件中加载, 加载完成后会话触发 `ready` 事件; 识别结果以 `partial`, `final` 等事件在打开会话的脚本线程到达, `end` 是唯一的终结事件. 会话打开期间脚本保持运行, 直至 `end` 事件; 不需要也不应使用 `sleep` 循环等待.

默认 (`source: 'mic'`) 从插件的麦克风收音, 需要插件声明 `asrStreaming` 功能; `source: 'external'` 打开外部 PCM 会话, 由脚本以 [session.feed](speechSessionType#m-feed) 输入音频, 需要 `asr` 功能.

打开失败时同步抛出: `SESSION_BUSY` (麦克风正被另一个会话占用, 或外部 PCM 会话已达上限), `PERMISSION_DENIED` (插件没有麦克风权限), `MODEL_MISSING` (未安装所需模型; 也可能在打开后以 `error` 事件报告), 以及参数错误.

```js
let session = speech.listen({ silenceEndMillis: 1500, timeoutMillis: 10000 });
session.on('partial', e => console.log('...', e.text));
session.on('final', e => files.append('./dictation.txt', e.text + '\n'));
session.on('warning', w => console.warn(w.code, w.message));
session.on('end', e => console.log('结束:', e.reason));
```

## [m] recognize

### speech.recognize(source, options?)

**`6.8.0`** **`Non-UI`**

- **source** { [string](dataTypes#string) | [ArrayBuffer](dataTypes#arraybuffer) | [TypedArray](dataTypes#typedarray) | [ByteArray](dataTypes#bytearray) } - 音频文件路径或 PCM 数据
- **[ options ]** { [SpeechRecognizeOptions](#speechrecognizeoptions) } - 识别选项
- <ins>**returns**</ins> { [SpeechRecognitionResult](speechRecognitionResultType) } - 识别结果

识别一段音频, 阻塞当前脚本线程直至得到结果. 需要插件声明 `asr` 功能.

- 文件路径须指向音频文件. WAV (PCM 8 / 16 / 24 / 32 位整数或浮点采样, 任意采样率与声道数) 由插件直接读取; 插件声明 `audioDecode` 功能时 (3-Macaw Speech 1.2.0 起), 还接受设备系统能解码的其他格式, 如 MP3, AAC (含 M4A), Ogg (Vorbis, Opus), FLAC 与 AMR, 以及视频文件 (MP4, WebM 等) 的第一条音轨. 插件按块解码, 重采样并混为单声道, 不把整段音频读入内存. 文件不超过 200 MiB 且时长不超过 30 分钟.
- AutoJs6 先检查文件存在, 可读与大小. 文件不以 `RIFF` / `WAVE` 头开始而插件未声明 `audioDecode` 时失败于 `UNSUPPORTED_FORMAT`, 消息提示更新插件; 文件没有音轨, 设备缺少该编码的解码器 (例如多数设备没有 AC-3 解码器) 或文件损坏时, 插件同样以 `UNSUPPORTED_FORMAT` 失败, 消息写明原因. 被截断的文件识别其中完整的部分.
- PCM 数据为单声道 PCM16 LE, 采样率由 `options.sampleRate` 指定. 可传入 `ArrayBuffer`, `Int16Array` 等类型化数组视图, 或 Java `byte[]` (例如 `files.readBytes` 的结果); 大端字节序的 `Int16Array` 会被转换为小端. 不接受普通 JavaScript 数字数组. AutoJs6 把 PCM 包装为临时 WAV 文件交给插件, 调用结束后删除.
- 默认使用默认识别模型, 一次调用最多等待 10 分钟.
- `options.timestamps` 为 `true` 时各语音段带字词时间 `words` (AutoJs6 6.8.1 及以上, 3-Macaw Speech 1.7.0 起), 见 [字词时间戳](#字词时间戳).

```js
let result = speech.recognize('./record.wav', { language: 'zh' });
console.log(result.text);
result.segments.forEach(s => console.log(s.startMillis, s.endMillis, s.text));
```

## [m] recognizeAsync

### speech.recognizeAsync(source, options?)

**`6.8.0`** **`Async`**

- **source** { [string](dataTypes#string) | [ArrayBuffer](dataTypes#arraybuffer) | [TypedArray](dataTypes#typedarray) | [ByteArray](dataTypes#bytearray) } - 音频文件路径或 PCM 数据
- **[ options ]** { [SpeechRecognizeOptions](#speechrecognizeoptions) } - 识别选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechRecognitionResult](speechRecognitionResultType)

[speech.recognize](#m-recognize) 的异步形态, 参数与结果相同, 可在 UI 线程使用. 错误以 [SpeechError](#c-speecherror) 拒绝 Promise, 回调在脚本线程执行.

## [m] detectVoice

### speech.detectVoice(source, options?)

**`6.8.0`** **`Non-UI`**

- **source** { [string](dataTypes#string) | [ArrayBuffer](dataTypes#arraybuffer) | [TypedArray](dataTypes#typedarray) | [ByteArray](dataTypes#bytearray) } - 与 [recognize](#m-recognize) 相同的音频来源
- **[ options ]** { [SpeechVadOptions](#speechvadoptions) } - 语音活动检测选项
- <ins>**returns**</ins> { [SpeechVoiceSegments](#speechvoicesegments) } - 检测到的语音段

检测一段音频中包含语音的时间段, 不做识别. 需要插件声明 `vad` 功能. 本方法同步执行, 没有 `Async` 形态.

```js
let { segments, durationMillis } = speech.detectVoice('./record.wav');
console.log(`${segments.length} 段语音, 共 ${durationMillis} ms`);
```

## [m] wake

### speech.wake(keywords, options?)

**`6.8.0`**

- **keywords** { [string](dataTypes#string) | [SpeechKeyword](#speechkeyword) | ([string](dataTypes#string) | [SpeechKeyword](#speechkeyword))[[]](dataTypes#array) } - 一个关键词, 或关键词数组
- **[ options ]** { [SpeechWakeOptions](#speechwakeoptions) } - 唤醒选项
- <ins>**returns**</ins> { [SpeechWakeSession](speechWakeSessionType) } - 唤醒会话

打开一个唤醒词会话, 从插件的麦克风持续检测关键词, 每次命中触发 `wake` 事件. 需要插件声明 `kws` 功能; 使用 `thenListen` 时还需要 `asrStreaming` 功能. 唤醒会话占用插件唯一的麦克风, 与 [listen](#m-listen) 的打开失败情形相同.

关键词直接写原文, 无需训练模型: 1 - 50 个, 不能重复, 每个不超过 128 个字符. 中文按常用读音转换为拼音 (声母与带调韵母), 英文单词按模型自带的音素词典转换; 空白与标点分隔单词. 数字, 词典中没有的英文单词与无法转换的字符以 `INVALID_OPTIONS` 拒绝. 由空格分隔的模型 token 原样使用, 可借此为多音字指定读音, 例如 `'x iǎo l iù'`.

设置 `thenListen` 后, 每次命中自动转入一轮听写: `wake` 事件的 `listen` 字段是该轮的 [SpeechSession](speechSessionType), 在 `wake` 监听器中为它注册事件; 该轮结束后恢复关键词检测. 唤醒会话被插件自己的听写入口临时接管时保持静默, 见 [唤醒会话的临时接管](#唤醒会话的临时接管).

设置 `background: true` (AutoJs6 6.8.1 及以上, 插件声明 `speechBackgroundWake` 功能, 3-Macaw Speech 1.6.0 起) 时, 会话与插件的常驻唤醒一起作为后台持有者: 其他麦克风会话到来时暂停让出, 触发 `paused` 事件, 结束后恢复并触发 `resumed` 事件, 不让其他会话失败于 `SESSION_BUSY`, 见 [会话仲裁](#会话仲裁). 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝该选项.

3-Macaw Speech 1.7.0 起 (AutoJs6 6.8.1 及以上), 会话可以用 [pause](speechWakeSessionType#m-pause) / [resume](speechWakeSessionType#m-resume) 暂停与恢复 (插件声明 `speechPause`), 并可用 `autoYield` 选项在其他应用录音时自动让出麦克风 (插件声明 `speechAutoYield`), 见 [与其他应用同时录音](#与其他应用同时录音). 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝这两个方法与 `autoYield: true`; `autoYield: false` 与较早插件的表现相同, 不会被拒绝.

```js
let wake = speech.wake(['小六小六', { keyword: 'hey macaw', threshold: 0.3 }], {
    thenListen: { silenceEndMillis: 1200 },
});
wake.on('wake', e => {
    console.log('唤醒:', e.keyword);
    e.listen.on('final', r => console.log('指令:', r.text));
});
```

## [m] prepare

### speech.prepare(options?)

**`6.8.1`** **`Non-UI`**

- **[ options ]** { [SpeechPrepareOptions](#speechprepareoptions) } - 预热选项
- <ins>**returns**</ins> { [SpeechLease](#speechlease) } - 租约

在第一个会话之前加载模型的引擎, 并以本脚本的租约持有, 见 [引擎预热与保留](#引擎预热与保留). 持有期间插件不按 "空闲模型释放" 设置释放这些引擎, 之后的 [speech.listen](#m-listen) 或 [speech.wake](#m-wake) 无需再等模型加载. 阻塞当前脚本线程直至加载完成 (至多 2 分钟), 不能在 UI 线程调用.

需要插件声明 `speechPrepare` 功能 (3-Macaw Speech 1.6.0 及以上, 契约版本 `3`); 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝, 不加载任何内容.

- `kind: 'asr'` (默认) 加载该模型默认听写会话所用的引擎 (不带热词, 开启标点, 按 `language` 选变体), `kind: 'kws'` 加载唤醒会话所用的引擎; 不预热语音合成. 省略 `model` 时使用该类别的默认模型.
- 引擎已加载时立即返回, `loadMillis` 为 `0`, 仍另发一个租约.
- 同一 AutoJs6 的全部脚本合计最多 16 个租约 (含带 `keepLoaded` 的会话), 超出失败于 `LIMIT_EXCEEDED`.
- 租约在 [speech.release](#m-release) 时或脚本退出时归还. 插件进程重启后旧租约失效, `release` 对它返回 `false`.
- 模型未安装或类别不符时失败于 `MODEL_MISSING` 或 `INVALID_OPTIONS`.

```js
let lease = speech.prepare({ kind: 'kws' });
console.log(lease.modelId, lease.loadMillis);
let wake = speech.wake('小六小六');
```

## [m] prepareAsync

### speech.prepareAsync(options?)

**`6.8.1`**

- **[ options ]** { [SpeechPrepareOptions](#speechprepareoptions) } - 预热选项
- <ins>**returns**</ins> { [Promise](dataTypes#promise)<[SpeechLease](#speechlease)> } - 以租约兑现的 Promise

[speech.prepare](#m-prepare) 的异步形态, 可在 UI 线程调用; 错误以 [SpeechError](#c-speecherror) 拒绝.

```js
speech.prepareAsync().then(lease => console.log('已预热:', lease.modelId));
```

## [m] release

### speech.release(leaseId)

**`6.8.1`** **`Overload 1/2`**

- **leaseId** { [string](dataTypes#string) } - [speech.prepare](#m-prepare) 返回的 `leaseId`, 或带 `keepLoaded` 的会话 `ready` 事件中的 `leaseId`
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 插件是否仍持有该租约

归还本脚本的一个租约. 租约不属于本脚本, 已归还, 已到期或插件进程已重启时返回 `false`, 不抛出.

### speech.release()

**`6.8.1`** **`Overload 2/2`**

- <ins>**returns**</ins> { [number](dataTypes#number) } - 插件仍持有的租约个数

归还本脚本的全部租约. 本脚本没有租约时不联系插件, 返回 `0`.

```js
let lease = speech.prepare();
// ... 若干次 speech.listen() ...
speech.release(lease.leaseId);
```

## [m] synthesize

### speech.synthesize(text, path, options?)

**`6.8.0`** **`Non-UI`**

- **text** { [string](dataTypes#string) } - 待合成文本, 非空白, 最多 8000 个字符 (UTF-16 单元)
- **path** { [string](dataTypes#string) } - 输出 WAV 文件路径
- **[ options ]** { [SpeechSynthesizeOptions](#speechsynthesizeoptions) } - 合成选项
- <ins>**returns**</ins> { [SpeechSynthesisResult](#speechsynthesisresult) } - 合成结果

把文本合成为 WAV 文件 (模型采样率的单声道 PCM16), 阻塞当前脚本线程直至完成. 需要插件声明 `tts` 功能.

插件按句切分文本并逐句合成, 每句报告一次进度. AutoJs6 在目标文件夹中创建隐藏的暂存文件 (`.speech-<uuid>.wav.part`) 交给插件写入, 完成后检查大小与 WAV 文件头, 再改名为目标文件 (已存在时被替换); 缺失的父目录会被创建. 合成失败, 取消或超时时删除暂存文件, 目标路径不会留下半成品. 输出文件不超过 100 MiB, 否则失败于 `LIMIT_EXCEEDED`. AutoJs6 为每次进度及最终完成各等待 10 分钟, 不限制总时长; 10 分钟内没有进度时取消合成并失败于 `TIMEOUT`.

单说话人模型收到其他说话人时忽略该选项, 并在结果的 `warnings` 中给出 `INVALID_OPTIONS` 警告.

```js
let r = speech.synthesize('任务已完成', './done.wav', { model: 'tts.vits.icefall.zh-aishell3', speaker: 10 });
console.log(r.path, r.durationMillis, r.sampleRate);
media.playMusic(r.path);
```

## [m] synthesizeAsync

### speech.synthesizeAsync(text, path, options?)

**`6.8.0`** **`Async`**

- **text** { [string](dataTypes#string) } - 待合成文本
- **path** { [string](dataTypes#string) } - 输出 WAV 文件路径
- **[ options ]** { [SpeechSynthesizeOptions](#speechsynthesizeoptions) } - 合成选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechSynthesisResult](#speechsynthesisresult)

[speech.synthesize](#m-synthesize) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [m] speak

### speech.speak(text, options?)

**`6.8.0`** **`Async`**

- **text** { [string](dataTypes#string) } - 待朗读文本, 非空白
- **[ options ]** { [SpeechSpeakOptions](#speechspeakoptions) } - 朗读选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [TtsResult](tts#ttsresult)

使用 3-Macaw Speech 注册的系统 TTS 引擎朗读文本. 本方法等价于 [tts(text, options)](tts) 并把引擎固定为插件包名, 返回值即 `tts()` 返回的 Promise, 不返回 [TtsUtterance](tts#ttsutterance).

- 语音由 `model` 与 `speaker` 决定, 选择规则见 [使用 3-Macaw Speech 引擎](tts#使用-3-macaw-speech-引擎); `speed` 转为 `tts` 的 `rate`.
- 不接受 `engine`, `voice`, `rate` 与 `speechRate`, 也不接受不带 `model` 的 `speaker`; 说话人不能含 `/`. 这些参数错误同步抛出 `INVALID_OPTIONS`.
- 给出 `model` 时, `language` / `locale` / `lang` 只用于在未给 `speaker` 时选择该模型的说话人, 不交给 `tts`. 其余选项 (如 `pitch`, `volume`, `queue`, `usage`) 原样交给 `tts` 并由其校验, 取值与默认值见 [TtsOptions](tts#ttsoptions).
- 播放所用的音频用途由 `usage` (别名 `audioUsage`) 决定, 可用 `media` (默认), `accessibility`, `assistant`, `navigation`, `alarm`, `notification` 与 `voiceCommunication`, 系统按用途选择音量与输出. 例如 `alarm` 按闹钟音量播放, 媒体音量调到 0 时也能听到; `notification` 按通知音量播放. 兑现值的 `usage` 为实际使用的用途. 自 AutoJs6 6.8.0 起可用.
- 插件包中没有 TTS 引擎服务 (插件未安装) 时, Promise 以 `PLUGIN_UNAVAILABLE` 的 [SpeechError](#c-speecherror) 拒绝. 该检查只查询包信息, 插件中心的启用状态不影响系统引擎.
- 其他失败与 `tts()` 相同, 以 [TtsError](tts#ttserror) 拒绝, 例如指定的模型未安装时为 `CONFIGURATION`.

```js
speech.speak('任务已完成').then(r => console.log(r.voice));
speech.speak('Task completed', { model: 'tts.kokoro.multi-lang.v1_1' });
speech.speak('你好', { model: 'tts.vits.icefall.zh-aishell3', speaker: 'SSB0005', speed: 1.2 });
```

按闹钟音量播报 (媒体音量为 0 时也能听到):

```js
speech.speak('起床时间到了', { usage: 'alarm' }).then(r => console.log(r.usage)); // alarm
```

## [m] diarize

### speech.diarize(file, options?)

**`6.8.0`** **`Non-UI`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechDiarizeOptions](#speechdiarizeoptions) } - 说话人分离选项
- <ins>**returns**</ins> { [SpeechDiarization](#speechdiarization) } - 说话人分离结果

说话人分离: 找出音频中 "谁在什么时候说话". 结果按时间顺序列出每段说话的开始与结束时间及说话人编号; 说话人从 `0` 起按首次出现的顺序编号, 只区分不同的声音, 不表示身份. `identify: true` 时另用 [speech.speaker](#p-speaker) 注册的声纹为每位说话人取名.

需要插件声明 `diarization` 功能, 并已安装一个分割模型 (`segment`) 与一个说话人模型 (`speaker`), 缺少任一时失败于 `MODEL_MISSING`. 说话段超过 10000 段时失败于 `LIMIT_EXCEEDED`. 文件, 进度与等待时限等规则见 [离线分析](#离线分析).

已知人数时传入 `speakers` 结果更准; 省略或为 `0` 时由插件按 `threshold` 自动计数.

```js
let result = speech.diarize('./meeting.wav', {
    speakers: 2,
    onProgress: (done, total) => console.log(`${Math.round(done / total * 100)}%`),
});
console.log(`${result.speakers} 位说话人`);
result.segments.forEach(s => console.log(s.speaker, s.startMillis, s.endMillis));
```

## [m] diarizeAsync

### speech.diarizeAsync(file, options?)

**`6.8.0`** **`Async`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechDiarizeOptions](#speechdiarizeoptions) } - 说话人分离选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechDiarization](#speechdiarization)

[speech.diarize](#m-diarize) 的异步形态, 参数与结果相同, 可在 UI 线程使用; `onProgress` 同样在脚本线程执行.

```js
speech.diarizeAsync('./meeting.wav', { identify: true }).then((result) => {
    result.names.forEach(n => console.log(n.speaker, n.name === null ? '未认出' : n.name, n.score));
});
```

## [m] detectLanguage

### speech.detectLanguage(file, options?)

**`6.8.0`** **`Non-UI`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechDetectLanguageOptions](#speechdetectlanguageoptions) } - 语种识别选项
- <ins>**returns**</ins> { [SpeechLanguageDetection](#speechlanguagedetection) } - 语种识别结果

语种识别: 判断音频中说的是哪种语言. 插件先用语音活动检测取出语音, 切成每段至多 30 秒的窗口, 对前 `windows` 个窗口 (默认 3 个) 逐句判断语种, 语音不足 1.25 秒的短句并入相邻的句子. 说话时长最长的语种为结果, 平票时取先出现的. 语言代码为 Whisper 的语言代码, 如 `'zh'`, `'en'`, `'ja'`. `segments` 给出每句的结果, 一段录音里说了几种语言时可以逐句看出来; 一句话中途换语言时只得到其中一种.

3-Macaw Speech 1.3.0 不按句判断: 每个窗口只判一种语言, `segments` 为每个窗口的结果, 结果取窗口数最多的语种, 同一窗口里说了几种语言时只得到其中一种.

需要插件声明 `languageId` 功能, 并已安装语种识别模型 (`langid`). 文件中没有语音时失败于 `AUDIO_TOO_SHORT`. 其他规则见 [离线分析](#离线分析).

```js
let r = speech.detectLanguage('./voice.mp3', { windows: 5 });
console.log(r.language, JSON.stringify(r.candidates));
```

## [m] detectLanguageAsync

### speech.detectLanguageAsync(file, options?)

**`6.8.0`** **`Async`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechDetectLanguageOptions](#speechdetectlanguageoptions) } - 语种识别选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechLanguageDetection](#speechlanguagedetection)

[speech.detectLanguage](#m-detectlanguage) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [m] tag

### speech.tag(file, options?)

**`6.8.0`** **`Non-UI`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechTagOptions](#speechtagoptions) } - 音频标签选项
- <ins>**returns**</ins> { [SpeechTagging](#speechtagging) } - 音频标签结果

音频标签: 识别音频中的声音类别, 如人声, 音乐, 动物, 车辆与警报. 插件按 10 秒的窗口打分, 使用 AudioSet 的 527 个英文标签; 每个标签取其得分最高的窗口, 按分数从高到低返回前 `topK` 个 (默认 5 个). `timeline: true` 时另返回每个窗口的前 `topK` 个标签.

需要插件声明 `audioTagging` 功能, 并已安装音频标签模型 (`tagger`). 其他规则见 [离线分析](#离线分析).

```js
let r = speech.tag('./street.wav', { topK: 3, timeline: true });
r.labels.forEach(l => console.log(l.label, l.score, l.startMillis));
r.timeline.forEach(w => console.log(w.startMillis, w.labels.map(l => l.label).join(', ')));
```

## [m] tagAsync

### speech.tagAsync(file, options?)

**`6.8.0`** **`Async`**

- **file** { [string](dataTypes#string) } - 音频文件路径
- **[ options ]** { [SpeechTagOptions](#speechtagoptions) } - 音频标签选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechTagging](#speechtagging)

[speech.tag](#m-tag) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [p+] models

**`6.8.0`**

`speech.models` 管理插件的模型目录与已安装模型. 模型保存在插件中, AutoJs6 只转发调用并为 [importFile](#m-modelsimportfile) 读取脚本指定的归档. 模型对象见 [SpeechModelInfo](speechModelInfoType). 下载, 导入, 删除与设定默认模型需要插件声明 `models` 功能.

## [m] models.list

### speech.models.list(filter?)

**`6.8.0`**

- **[ filter ]** { [SpeechModelFilter](#speechmodelfilter) } - 过滤条件
- <ins>**returns**</ins> { [SpeechModelInfo](speechModelInfoType)[[]](dataTypes#array) } - 模型对象数组, 最多 512 个

列出目录中的模型, 已导入的模型与内置模型. 未给出过滤条件时返回全部.

```js
speech.models.list({ kind: 'asr' }).forEach(m => {
    console.log(m.id, m.installed ? '已安装' : m.sizeBytes, m.license.spdx);
});
```

## [m] models.install

### speech.models.install(id, options?)

**`6.8.0`** **`Non-UI`**

- **id** { [string](dataTypes#string) } - 目录中的模型 ID
- **[ options ]** { [SpeechInstallOptions](#speechinstalloptions) } - 安装选项
- <ins>**returns**</ins> { [SpeechModelInfo](speechModelInfoType) } - 安装后的模型对象

下载并安装目录中的模型, 阻塞当前脚本线程直至完成. 下载不设超时. `onProgress(done, total)` 以字节报告进度, 在脚本线程上执行, `total` 未知时为 `0`; `total` 为归档大小与安装大小之和, 即下载与解包两段 (镜像归档未压缩时约为下载大小的两倍; 插件界面分两段显示), `done / total` 仍是准确的总进度; 回调抛出的第一个错误在安装结束后抛出. 模型已安装较旧的版本时, 调用把它更新到目录的最新版本, 失败时旧版不变, 见 [模型更新](#模型更新).

仅限非商业用途或未声明许可的模型需要 `acceptLicense: true`, 见 [模型目录与许可](#模型目录与许可). 失败时的错误代码: `MODEL_MISSING` (目录中没有该 ID), `MODEL_LICENSE_NOT_ACCEPTED`, `MODEL_DOWNLOAD_FAILED`, `MODEL_CHECKSUM_MISMATCH`, `IO_FAILED` (例如空间不足), `SESSION_CANCELLED` (脚本停止或插件界面取消).

```js
speech.models.install('kws.zipformer.zh-en.2025-12-20', {
    onProgress: (done, total) => console.log(done, '/', total),
});
```

## [m] models.installAsync

### speech.models.installAsync(id, options?)

**`6.8.0`** **`Async`**

- **id** { [string](dataTypes#string) } - 目录中的模型 ID
- **[ options ]** { [SpeechInstallOptions](#speechinstalloptions) } - 安装选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [SpeechModelInfo](speechModelInfoType)

[speech.models.install](#m-modelsinstall) 的异步形态, 可在 UI 线程使用; `onProgress` 同样在脚本线程执行.

## [m] models.importFile

### speech.models.importFile(path, options?)

**`6.8.0`** **`Non-UI`**

- **path** { [string](dataTypes#string) } - 脚本可读的模型归档路径
- **[ options ]** { [SpeechImportOptions](#speechimportoptions) } - 导入选项
- <ins>**returns**</ins> { [SpeechModelInfo](speechModelInfoType) } - 导入后的模型对象

从本地归档 (`tar`, `tar.bz2` 或 `zip`) 导入模型, 阻塞当前脚本线程直至完成. `onProgress(done, total)` 以字节报告进度.

- 插件先按大小与 SHA-256 把归档中的文件与目录条目逐一比对. 包含某个目录模型的全部文件时, 以该目录模型的身份登记 (`source` 为 `'catalog'`), 同样受许可规则约束.
- `options.id` 为目录模型 ID 时, 归档必须包含该模型的全部文件, 否则失败于 `MODEL_CHECKSUM_MISMATCH`.
- 与任何目录条目都不一致时, 以 "用户导入" 身份登记 (`source` 为 `'imported'`), 此时 `id`, `kind`, `modelType`, `name` 与 `languages` 都必须给出, 否则失败于 `INVALID_OPTIONS`. 导入模型的 ID 由 2 - 64 个小写字母, 数字, `.`, `_` 或 `-` 组成, 且不能采用目录 ID 的 `<kind>.<名称>` 形式.
- 格式错误, 被截断或不安全的归档失败于 `UNSUPPORTED_FORMAT`; 文件不存在或不可读时失败于 `IO_FAILED`.

## [m] models.remove

### speech.models.remove(id)

**`6.8.0`**

- **id** { [string](dataTypes#string) } - 模型 ID
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否实际删除

删除已安装的模型. 模型正被会话使用时失败于 `SESSION_BUSY`; 内置的 `vad.silero.v5` 不能删除 (`INVALID_OPTIONS`).

## [m] models.setDefault

### speech.models.setDefault(kind, id)

**`6.8.0`**

- **kind** { `'asr'` | `'tts'` | `'kws'` | `'vad'` | `'speaker'` | `'segment'` | `'langid'` | `'tagger'` } - 模型类别, 见 [模型目录与许可](#模型目录与许可)
- **id** { [string](dataTypes#string) } - 已安装的模型 ID
- <ins>**returns**</ins> { [SpeechModelInfo](speechModelInfoType) } - 设定后的模型对象

设定某类的默认模型. 模型须已安装且属于该类别, 否则失败于 `MODEL_MISSING` 或 `INVALID_OPTIONS`. 默认模型对插件界面, 系统 TTS 引擎与系统语音入口同样生效.

## [m] models.getDefault

### speech.models.getDefault(kind)

**`6.8.0`**

- **kind** { `'asr'` | `'tts'` | `'kws'` | `'vad'` | `'speaker'` | `'segment'` | `'langid'` | `'tagger'` } - 模型类别
- <ins>**returns**</ins> { [SpeechModelInfo](speechModelInfoType) | [null](dataTypes#null) } - 该类的默认模型, 没有已安装模型时为 `null`

## [m] models.refreshCatalog

### speech.models.refreshCatalog()

**`6.8.0`** **`Non-UI`**

- <ins>**returns**</ins> {{ version: [number](dataTypes#number); updated: [boolean](dataTypes#boolean) }} - 当前目录版本, 以及本次是否更新了目录

从 AutoJs6-Shared-Assets 下载带签名的模型目录并校验签名, 只接受版本更高的目录. 等待上限为 2 分钟. 下载失败时为 `IO_FAILED`, 签名不符时为 `MODEL_CHECKSUM_MISMATCH`. 没有异步形态.

## [p+] speaker

**`6.8.0`**

`speech.speaker` 管理说话人的声纹: 用录音注册说话人, 判断一段录音是否出自某位说话人 (验证), 以及在全部已注册的说话人中找出最像的一位 (辨认). 需要插件声明 `speaker` 功能 (3-Macaw Speech 1.3.0 及以上, 契约版本 `2`), 并已安装一个说话人模型; 较早的插件以 `PLUGIN_INCOMPATIBLE` 拒绝每个调用, 没有说话人模型时为 `MODEL_MISSING`.

- 声纹只保存在插件的私有存储中, 在插件首页也可以查看与删除. 任何结果都不含声纹向量, 脚本只得到名字, 样本数与分数. 插件最多保存 50 位说话人, 注册第 51 个名字时失败于 `LIMIT_EXCEEDED`.
- 录音的格式要求与 [speech.recognize](#m-recognize) 的文件路径相同; 每段不超过 60 秒 (`LIMIT_EXCEEDED`), 其中的有效语音不足 1 秒时失败于 `AUDIO_TOO_SHORT`. 每段 2 - 10 秒为宜.
- 说话人名字去掉首尾空白后为 1 - 64 个字符 (超出为 `LIMIT_EXCEEDED`), 不能为空或含控制字符 (包括换行, `INVALID_OPTIONS`), 按原样比较.
- `score` 为录音与声纹的余弦相似度, 保留四位小数, 不低于阈值即视为匹配. `threshold` 取 0 - 1; 省略时使用插件按说话人模型给出的默认值 (3-Macaw Speech 1.3.0 的默认说话人模型为 `0.5`).
- 同步形态阻塞当前脚本线程, 不能在 UI 线程调用; `Async` 形态返回 Promise, 错误以 [SpeechError](#c-speecherror) 拒绝, 回调在脚本线程执行.

参阅示例代码 "3-Macaw Speech > 说话人识别".

## [m] speaker.enroll

### speech.speaker.enroll(name, files, options?)

**`6.8.0`** **`Non-UI`**

- **name** { [string](dataTypes#string) } - 说话人名字
- **files** { [string](dataTypes#string) | [string](dataTypes#string)[[]](dataTypes#array) } - 录音文件路径, 或 1 - 10 个路径的数组
- **[ options ]** {{ replace?: [boolean](dataTypes#boolean); model?: [string](dataTypes#string) }} - 注册选项
- <ins>**returns**</ins> {{ name: [string](dataTypes#string); samples: [number](dataTypes#number); durationMillis: [number](dataTypes#number); modelId: [string](dataTypes#string) }} - 说话人名字, 累计样本数, 本次用到的语音时长 (毫秒), 以及声纹所用的说话人模型

用录音注册说话人, 多段录音的声纹取平均. 名字已注册时, 新样本并入原有的声纹; `replace: true` 先丢弃原有的样本. `model` 指定说话人模型, 省略时使用默认的说话人模型; 已注册的名字只能并入同一模型的样本, 换用其他模型时须同时给出 `replace: true`, 否则失败于 `INVALID_OPTIONS`. 文件数超过 10 个时失败于 `LIMIT_EXCEEDED`.

```js
let enrolled = speech.speaker.enroll('小明', ['./own-1.wav', './own-2.wav'], { replace: true });
console.log(enrolled.name, enrolled.samples, enrolled.durationMillis);
```

## [m] speaker.enrollAsync

### speech.speaker.enrollAsync(name, files, options?)

**`6.8.0`** **`Async`**

- **name** { [string](dataTypes#string) } - 说话人名字
- **files** { [string](dataTypes#string) | [string](dataTypes#string)[[]](dataTypes#array) } - 录音文件路径, 或 1 - 10 个路径的数组
- **[ options ]** {{ replace?: [boolean](dataTypes#boolean); model?: [string](dataTypes#string) }} - 注册选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值与 [speech.speaker.enroll](#m-speakerenroll) 的返回值相同

[speech.speaker.enroll](#m-speakerenroll) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [m] speaker.verify

### speech.speaker.verify(name, file, options?)

**`6.8.0`** **`Non-UI`**

- **name** { [string](dataTypes#string) } - 已注册的说话人名字
- **file** { [string](dataTypes#string) } - 待验证的录音文件路径
- **[ options ]** {{ threshold?: [number](dataTypes#number) }} - 验证选项
- <ins>**returns**</ins> {{ name: [string](dataTypes#string); score: [number](dataTypes#number); matched: [boolean](dataTypes#boolean); threshold: [number](dataTypes#number) }} - 说话人名字, 相似度分数, 是否匹配, 以及实际使用的阈值

判断录音是否出自该说话人. 名字未注册时失败于 `SPEAKER_NOT_FOUND`.

```js
let r = speech.speaker.verify('小明', './test.wav', { threshold: 0.55 });
console.log(r.matched ? '是本人' : '不是本人', r.score);
```

## [m] speaker.verifyAsync

### speech.speaker.verifyAsync(name, file, options?)

**`6.8.0`** **`Async`**

- **name** { [string](dataTypes#string) } - 已注册的说话人名字
- **file** { [string](dataTypes#string) } - 待验证的录音文件路径
- **[ options ]** {{ threshold?: [number](dataTypes#number) }} - 验证选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值与 [speech.speaker.verify](#m-speakerverify) 的返回值相同

[speech.speaker.verify](#m-speakerverify) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [m] speaker.identify

### speech.speaker.identify(file, options?)

**`6.8.0`** **`Non-UI`**

- **file** { [string](dataTypes#string) } - 待辨认的录音文件路径
- **[ options ]** {{ threshold?: [number](dataTypes#number); topK?: [number](dataTypes#number) }} - 辨认选项, `topK` 为 1 - 10 的整数, 默认为 `3`
- <ins>**returns**</ins> {{ name: [string](dataTypes#string) | [null](dataTypes#null); score: [number](dataTypes#number); matched: [boolean](dataTypes#boolean); threshold: [number](dataTypes#number); candidates: {{ name: [string](dataTypes#string); score: [number](dataTypes#number) }}[] }} - 辨认结果

在用当前说话人模型注册的全部说话人中找出与录音最像的一位. `candidates` 按分数从高到低列出至多 `topK` 位说话人; 最高分不低于阈值时 `name` 为该说话人且 `matched` 为 `true`, 否则 `name` 为 `null`.

```js
let who = speech.speaker.identify('./test.wav', { topK: 3 });
console.log(who.name === null ? '不是已注册的人' : who.name, JSON.stringify(who.candidates));
```

## [m] speaker.identifyAsync

### speech.speaker.identifyAsync(file, options?)

**`6.8.0`** **`Async`**

- **file** { [string](dataTypes#string) } - 待辨认的录音文件路径
- **[ options ]** {{ threshold?: [number](dataTypes#number); topK?: [number](dataTypes#number) }} - 辨认选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值与 [speech.speaker.identify](#m-speakeridentify) 的返回值相同

[speech.speaker.identify](#m-speakeridentify) 的异步形态, 参数与结果相同, 可在 UI 线程使用.

## [m] speaker.list

### speech.speaker.list()

**`6.8.0`**

- <ins>**returns**</ins> {{ name: [string](dataTypes#string); samples: [number](dataTypes#number); updatedAt: [number](dataTypes#number); modelId: [string](dataTypes#string) }}[] - 按名字排序的已注册说话人, `updatedAt` 为最后一次注册的时间戳 (毫秒)

列出全部已注册的说话人, 包括在插件首页注册的. 没有异步形态.

## [m] speaker.remove

### speech.speaker.remove(name)

**`6.8.0`**

- **name** { [string](dataTypes#string) } - 说话人名字
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否实际删除了声纹

删除该说话人的声纹. 名字未注册时返回 `false`. 没有异步形态.

## [p+] resident

**`6.8.1`**

`speech.resident` 读写插件的常驻唤醒: 插件在后台持续检测最多 10 个唤醒词, 每个词命中时执行各自的动作 (打开弹层, 运行脚本, 发广播或只通知). 需要插件声明 `speechResident` 功能 (3-Macaw Speech 1.6.0 及以上, 契约版本 `3`); 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝每个调用 ([enabled](#p-residentenabled) 与 [paused](#p-residentpaused) 除外, 它们返回 `false`). 常驻唤醒是后台持有者, 脚本的麦克风会话到来时它暂停让出, 见 [会话仲裁](#会话仲裁); 3-Macaw Speech 1.7.0 起, 脚本还可以用 [pause](#m-residentpause) 暂停它, 其他应用录音时它也会自动让出, 见 [与其他应用同时录音](#与其他应用同时录音).

规则 ([SpeechResidentRule](#speechresidentrule)) 的动作:

- `'open'` - 打开插件的语音弹层 (默认); 插件不能从后台打开界面时发 "点此说话" 通知.
- `'script'` - 由 AutoJs6 在后台运行 `script` 指定的脚本 (AutoJs6 6.8.1 及以上; 更早的 AutoJs6 经 "运行脚本" 界面运行, 不能从后台打开界面时发 "点击运行脚本" 通知). 脚本的 `execArgv` 含 `keyword`, `matchedText`, `arguments`, `timeMillis` 与 `source` (`'resident-wake'`).
- `'broadcast'` - 向 AutoJs6 发送广播 `org.autojs.plugin.speech.action.RESIDENT_HIT` (extras 为 `keyword`, `matchedText`, `timeMillis`), 可用 [tasks.addIntentTask](tasks) 接收; 插件设置页打开 "广播也发给其他应用" 时同时发一条隐式广播, 任何应用都可能收到唤醒词.
- `'notify'` - 只发通知.

## [m] resident.get

### speech.resident.get()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechResidentConfig](#speechresidentconfig) } - 常驻唤醒的开关与规则 (按顺序); 3-Macaw Speech 1.7.0 起还有 `paused` 与 `autoYield`

## [m] resident.set

### speech.resident.set(config)

**`6.8.1`**

- **config** { [SpeechResidentConfig](#speechresidentconfig) | ([string](dataTypes#string) | [SpeechResidentRule](#speechresidentrule))[[]](dataTypes#array) } - `{ rules }`, `{ autoYield }`, `{ rules, autoYield }` 或规则数组; 字符串表示动作为 `'open'` 的规则
- <ins>**returns**</ins> { [SpeechResidentConfig](#speechresidentconfig) } - 保存后的配置

`autoYield` (3-Macaw Speech 1.7.0 起, 插件声明 `speechAutoYield`) 写入插件设置页的 "别的应用录音时让出麦克风" 开关, 只给 `autoYield` 时规则不变; 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝带 `autoYield` 的调用 (不论取值). 给出 `rules` 时整体替换常驻唤醒的规则. 至多 10 条, 关键词去掉首尾空白后为 1 - 32 个字符且不重复, `'script'` 动作必须给出 `script` (相对路径按脚本工作目录解析, 保存为绝对路径), `arguments` 至多 1024 个字符; 不合规为 `INVALID_OPTIONS`, 超过 10 条为 `LIMIT_EXCEEDED`, 唤醒词模型无法拼写的词为 `INVALID_OPTIONS`. 换了词时运行中的常驻唤醒立即以新词重开; 只改动作时下一次命中生效.

```js
speech.resident.set([
    '小六小六',
    { keyword: '打开备忘', action: 'script', script: './memo.js', arguments: 'quick' },
]);
```

## [m] resident.enable

### speech.resident.enable()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechResidentSwitch](#speechresidentswitch) } - 开关结果

打开常驻唤醒. 先做插件设置页的检查: 插件没有麦克风权限时失败于 `PERMISSION_DENIED`; 没有唤醒词模型, 规则无法拼写, 或 3-Stone AI / 3-Stove Agent 的常驻监听已开启时失败于 `RESIDENT_UNAVAILABLE`. Android 不允许插件从后台启动麦克风前台服务时, 开关仍被记下, 返回 `{ started: false, restartNeeded: true }`, 插件发 "点此恢复常驻唤醒" 通知, 下次打开插件或点按通知时开始监听.

## [m] resident.disable

### speech.resident.disable()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechResidentSwitch](#speechresidentswitch) } - 开关结果

关闭常驻唤醒, 立即停止监听.

## [p] resident.enabled

### speech.resident.enabled

**`6.8.1`** **`READONLY`**

- { [boolean](dataTypes#boolean) }

常驻唤醒是否开启. 没有插件应答, 插件不提供该功能或查询失败时为 `false`, 读取从不抛出.

## [m] resident.pause

### speech.resident.pause()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechResidentPause](#speechresidentpause) } - 暂停后的状态

暂停常驻唤醒: 插件停止录音, 释放麦克风, 但不改动插件设置页的常驻开关, 也不保存. 需要插件声明 `speechPause` (3-Macaw Speech 1.7.0 起), 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝. 常驻唤醒没有开启时也可以暂停, 之后开启时以暂停状态开始.

暂停属于调用它的脚本: 几个脚本都暂停时, 全部恢复 (或退出) 后常驻唤醒才恢复. 脚本退出, AutoJs6 进程结束或插件进程重启时, 该脚本的暂停自动解除. 重复调用无副作用.

```js
speech.resident.pause();
// ... 需要其他应用使用麦克风的操作 ...
speech.resident.resume();
```

## [m] resident.resume

### speech.resident.resume()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechResidentPause](#speechresidentpause) } - 恢复后的状态; 其他脚本仍在暂停时 `paused` 仍为 `true`

解除本脚本对常驻唤醒的暂停. 没有暂停过时无副作用. 需要插件声明 `speechPause`.

## [p] resident.paused

### speech.resident.paused

**`6.8.1`** **`READONLY`**

- { [boolean](dataTypes#boolean) }

常驻唤醒是否被脚本暂停 (任一脚本). 为其他应用自动让出或为其他会话暂停时不算. 没有插件应答, 插件不提供该功能或查询失败时为 `false`, 读取从不抛出.

## [m] resident.on

### speech.resident.on(event, listener)

**`6.8.1`**

- **event** { `'hit'` } - 事件名
- **listener** { [Function](dataTypes#function) } - 命中回调, 参数为 [SpeechResidentHit](#speechresidenthit), 在脚本线程上执行
- <ins>**returns**</ins> { [undefined](dataTypes#undefined) }

监听常驻唤醒的命中. 无论该词的动作为何都会投递; 弹层可见时被忽略的命中与说话人检查拒绝的命中不投递. 有监听器期间脚本保持运行.

```js
speech.resident.on('hit', hit => console.log('常驻唤醒:', hit.keyword, hit.action));
```

## [m] resident.off

### speech.resident.off(event, listener?)

**`6.8.1`**

- **event** { `'hit'` } - 事件名
- **[ listener ]** { [Function](dataTypes#function) } - 要移除的监听器, 省略时移除全部
- <ins>**returns**</ins> { [undefined](dataTypes#undefined) }

移除命中监听器. 最后一个监听器移除后脚本可以正常退出.

## [C] SpeechError

### new speech.SpeechError(message?, code?)

**`6.8.0`**

- **[ message = `''` ]** { [string](dataTypes#string) } - 错误消息
- **[ code = `'INTERNAL'` ]** { [string](dataTypes#string) } - 错误代码
- <ins>**returns**</ins> { [SpeechError](#c-speecherror) }

语音模块抛出的所有错误, Promise 的拒绝值, 以及会话 `error` 事件的参数, 都是 `name` 为 `'SpeechError'` 的 JavaScript [Error](exceptions#error-对象), 可用 `instanceof speech.SpeechError` 判断, 用 `code` 区分原因. `message` 与 `code` 会转换为字符串; `message` 不可枚举, `JSON.stringify` 只输出 `code`. `toString()` 返回形如 `SpeechError [MODEL_MISSING]: ...` 的文本. AutoJs6 抛出的错误可能另带不可枚举的 `javaException` 属性 (原始 Java 异常). 不使用 `new` 调用也会构造新对象.

```js
try {
    speech.recognize('./record.wav', { model: 'asr.zipformer-streaming.en.2023-06-26.int8' });
} catch (e) {
    if (e instanceof speech.SpeechError && e.code === 'MODEL_MISSING') {
        speech.models.install('asr.zipformer-streaming.en.2023-06-26.int8');
    } else {
        throw e;
    }
}
```

## 选项 (Options)

### SpeechListenOptions

[speech.listen](#m-listen) 的选项, 也是 [SpeechWakeOptions](#speechwakeoptions) 中 `thenListen` 对象的形态.

- **[ model ]** { [string](dataTypes#string) } - 识别模型 ID, 默认为默认识别模型
- **[ language ]** { [string](dataTypes#string) } - 语言提示, 如 `'zh'`, `'en'`, `'ja'`, `'ko'`, `'yue'`; 只有 SenseVoice 使用它, 其他模型忽略; SenseVoice 不认识的语言改为自动识别并给出警告
- **[ source = `'mic'` ]** { `'mic'` | `'external'` } - 音频来源, 麦克风或脚本输入的 PCM
- **[ sampleRate = `16000` ]** { [number](dataTypes#number) } - 外部 PCM 的采样率, 只接受 `16000`
- **[ vad = `true` ]** { [boolean](dataTypes#boolean) } - 是否启用语音活动检测; 流式模型只把语音部分送入识别器, 离线模型按语音段切分
- **[ silenceEndMillis = `1200` ]** { [number](dataTypes#number) } - 结束一句话的静音时长, 范围 `1..60000` 毫秒
- **[ maxDurationMillis = `300000` ]** { [number](dataTypes#number) } - 会话时长上限, 正整数, 最大 `1800000` (30 分钟, 超出为 `LIMIT_EXCEEDED`)
- **[ timeoutMillis = `15000` ]** { [number](dataTypes#number) } - 没有语音或新文字时自动结束的时长, 范围 `0..1800000`, `0` 表示不限
- **[ hotwords = `[]` ]** { [string](dataTypes#string)[[]](dataTypes#array) } - 热词, 去重后最多 200 个, 每个不超过 128 个字符
- **[ punctuation = `true` ]** { [boolean](dataTypes#boolean) } - 是否加标点: 模型自带标点 (SenseVoice) 时保留; 流式模型的结果由插件中已安装的标点模型补上标点 (3-Macaw Speech 1.2.0 起, 中文与英文, 英文同时恢复大小写), 没有覆盖该语言的标点模型时保持原样; `false` 去掉所有标点
- **[ timestamps = `false` ]** { [boolean](dataTypes#boolean) } - 是否在每个 `final` 事件中给出字词时间 `words`, 也可以写在 [SpeechWakeOptions](#speechwakeoptions) 的 `thenListen` 中. AutoJs6 6.8.1 及以上, 需要插件声明 `speechTimestamps` (3-Macaw Speech 1.7.0 起), 插件较旧时照常识别并给出警告, 见 [字词时间戳](#字词时间戳)
- **[ keepLoaded = `false` ]** { [boolean](dataTypes#boolean) | [number](dataTypes#number) } - 会话结束后保留引擎: `true` 保留到 [speech.release](#m-release) 或脚本退出, 数字为会话结束后再保留的分钟数, 范围 `1..1440` (超出为 `LIMIT_EXCEEDED`); 会话的 `ready` 事件带租约的 `leaseId`. 只能写在选项顶层, 写在 `thenListen` 中为 `INVALID_OPTIONS`. AutoJs6 6.8.1 及以上, 需要插件声明 `speechPrepare`, 见 [引擎预热与保留](#引擎预热与保留)

`timeoutMillis` 与 `maxDurationMillis` 按插件已处理的音频时长计算, 而不是墙钟时间: 麦克风会话按实时计算, 外部 PCM 会话按已输入的音频计算 (暂停输入时不会超时). `timeoutMillis` 从最近一次语音或新文字起算. 到达时会话以 `end` 结束, 原因分别为 `'timeout'` 与 `'maxDuration'`. 插件在静音达到 `silenceEndMillis` 或连续说话满 20 秒时结束一句话.

### SpeechRecognizeOptions

[speech.recognize](#m-recognize) 与 [speech.recognizeAsync](#m-recognizeasync) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 识别模型 ID, 默认为默认识别模型
- **[ language ]** { [string](dataTypes#string) } - 语言提示, 同 [SpeechListenOptions](#speechlistenoptions)
- **[ hotwords = `[]` ]** { [string](dataTypes#string)[[]](dataTypes#array) } - 热词, 最多 200 个
- **[ punctuation = `true` ]** { [boolean](dataTypes#boolean) } - 是否加标点, 同 [SpeechListenOptions](#speechlistenoptions)
- **[ vad = `true` ]** { [boolean](dataTypes#boolean) } - 是否先按语音活动检测切段
- **[ sampleRate = `16000` ]** { [number](dataTypes#number) } - PCM 数据的采样率, 范围 `8000..192000`; 文件识别以文件自身的采样率为准, 忽略此项
- **[ timestamps = `false` ]** { [boolean](dataTypes#boolean) } - 是否在每个语音段中给出字词时间 `words`. AutoJs6 6.8.1 及以上, 需要插件声明 `speechTimestamps` (3-Macaw Speech 1.7.0 起), 插件较旧时照常识别并给出警告, 见 [字词时间戳](#字词时间戳)

### SpeechVadOptions

[speech.detectVoice](#m-detectvoice) 的选项. 省略的阈值与时长使用模型默认值.

- **[ model ]** { [string](dataTypes#string) } - 语音活动检测模型 ID, 默认为 `vad.silero.v5`
- **[ threshold ]** { [number](dataTypes#number) } - 判定为语音的阈值, 范围 `0..1`
- **[ minSpeechMillis ]** { [number](dataTypes#number) } - 最短语音段, 范围 `0..1800000` 毫秒
- **[ minSilenceMillis ]** { [number](dataTypes#number) } - 分隔语音段的最短静音, 范围 `0..1800000` 毫秒
- **[ sampleRate = `16000` ]** { [number](dataTypes#number) } - PCM 数据的采样率, 范围 `8000..192000`

### SpeechKeyword

唤醒关键词的对象形式.

- **keyword** { [string](dataTypes#string) } - 关键词原文或模型 token, 非空白, 最多 128 个字符
- **[ boost ]** { [number](dataTypes#number) } - 关键词增益, 范围 `-100..100`
- **[ threshold ]** { [number](dataTypes#number) } - 触发阈值, 范围 `0..1`, 默认使用模型的阈值; 越低越容易触发

### SpeechWakeOptions

[speech.wake](#m-wake) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 唤醒词模型 ID, 默认为默认唤醒词模型
- **[ minIntervalMillis = `1500` ]** { [number](dataTypes#number) } - 两次命中之间的最小间隔, 范围 `0..600000` 毫秒
- **[ thenListen ]** { [boolean](dataTypes#boolean) | [SpeechListenOptions](#speechlistenoptions) } - 命中后自动转入听写; `true` 使用默认听写选项, 对象形式的 `source` 只能为 `'mic'`
- **[ keepLoaded = `false` ]** { [boolean](dataTypes#boolean) | [number](dataTypes#number) } - 会话结束后保留唤醒词引擎, 同 [SpeechListenOptions](#speechlistenoptions) 的 `keepLoaded`
- **[ background = `false` ]** { [boolean](dataTypes#boolean) } - 作为后台持有者打开: 其他麦克风会话到来时暂停让出, 结束后恢复, 触发 `paused` / `resumed` 事件, 见 [会话仲裁](#会话仲裁). AutoJs6 6.8.1 及以上, 需要插件声明 `speechBackgroundWake`
- **[ autoYield ]** { [boolean](dataTypes#boolean) } - 其他应用录音时是否自动让出麦克风, 见 [与其他应用同时录音](#与其他应用同时录音). 不传时 `background: true` 的会话跟随插件设置页的 "别的应用录音时让出麦克风" 开关, 其他会话不让出. `thenListen` 的听写选项不接受它. AutoJs6 6.8.1 及以上, `true` 需要插件声明 `speechAutoYield`

### SpeechPrepareOptions

[speech.prepare](#m-prepare) 与 [speech.prepareAsync](#m-prepareasync) 的选项.

- **[ kind = `'asr'` ]** { `'asr'` | `'kws'` } - 预热听写引擎或唤醒词引擎
- **[ model ]** { [string](dataTypes#string) } - 模型 ID, 默认为该类别的默认模型
- **[ language ]** { [string](dataTypes#string) } - 语言提示, 同 [SpeechListenOptions](#speechlistenoptions); 只对 `'asr'` 有效

### SpeechSynthesizeOptions

[speech.synthesize](#m-synthesize) 与 [speech.synthesizeAsync](#m-synthesizeasync) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 合成模型 ID, 默认为默认合成模型
- **[ speaker ]** { [number](dataTypes#number) | [string](dataTypes#string) } - 说话人编号, 或模型 `speakers.txt` 中的说话人名称 (如 AISHELL-3 的 `'SSB0005'`); 默认为模型的默认说话人
- **[ speed = `1` ]** { [number](dataTypes#number) } - 语速, 范围 `0.5..2`
- **[ format = `'wav'` ]** { `'wav'` } - 输出格式, 只支持 WAV

### SpeechSpeakOptions

[speech.speak](#m-speak) 的选项: 以下三项, 加上 [TtsOptions](tts#ttsoptions) 中除 `engine`, `voice`, `rate` (及别名 `speechRate`) 以外的选项.

- **[ model ]** { [string](dataTypes#string) } - 合成模型 ID; 省略时由引擎按文本语言选择语音
- **[ speaker ]** { [number](dataTypes#number) | [string](dataTypes#string) } - 说话人编号或名称, 需要同时给出 `model`, 不能含 `/`
- **[ speed ]** { [number](dataTypes#number) } - 语速, 范围 `0.5..2`, 转为 `tts` 的 `rate`

### SpeechModelFilter

[speech.models.list](#m-modelslist) 的过滤条件.

- **[ kind ]** { `'asr'` | `'tts'` | `'kws'` | `'vad'` | `'speaker'` | `'segment'` | `'langid'` | `'tagger'` } - 模型类别
- **[ language ]** { [string](dataTypes#string) } - 模型支持的语言
- **[ installed ]** { [boolean](dataTypes#boolean) } - 只列出已安装 (`true`) 或未安装 (`false`) 的模型

### SpeechInstallOptions

[speech.models.install](#m-modelsinstall) 与 [speech.models.installAsync](#m-modelsinstallasync) 的选项.

- **[ acceptLicense = `false` ]** { [boolean](dataTypes#boolean) } - 接受仅限非商业用途或未声明许可的模型的许可
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调 `(done: number, total: number) => void`, 单位为字节, 返回值被忽略

### SpeechImportOptions

[speech.models.importFile](#m-modelsimportfile) 的选项. 与目录条目一致的归档只需 `acceptLicense` 与 `onProgress`.

- **[ id ]** { [string](dataTypes#string) } - 目录模型 ID (要求归档包含该模型), 或导入模型的新 ID
- **[ kind ]** { `'asr'` | `'kws'` | `'tts'` } - 导入模型的类别, 以 "用户导入" 身份登记时只能是这三类, 其他值失败于 `INVALID_OPTIONS`. `vad`, `speaker`, `segment`, `langid` 与 `tagger` 类只有目录模型: 经 [speech.models.install](#m-modelsinstall) 下载, 或导入与目录条目一致的归档
- **[ modelType ]** { [string](dataTypes#string) } - 导入模型的类型, 如 `'online-transducer'`, `'sense-voice'`, `'offline-transducer'`, `'kws-transducer'`, `'vits'`, `'matcha'`, `'kokoro'`
- **[ name ]** { [string](dataTypes#string) } - 显示名称, 最多 128 个字符
- **[ languages ]** { [string](dataTypes#string)[[]](dataTypes#array) } - 支持的语言, 1 - 32 个语言标签
- **[ acceptLicense = `false` ]** { [boolean](dataTypes#boolean) } - 同 [SpeechInstallOptions](#speechinstalloptions)
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调, 单位为字节

### SpeechDiarizeOptions

[speech.diarize](#m-diarize) 与 [speech.diarizeAsync](#m-diarizeasync) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 分割模型 ID (`segment` 类), 默认为默认分割模型
- **[ speakerModel ]** { [string](dataTypes#string) } - 说话人模型 ID (`speaker` 类), 默认为默认说话人模型
- **[ speakers = `0` ]** { [number](dataTypes#number) } - 已知的说话人数, `0..20` 的整数; `0` 表示由插件自动计数
- **[ threshold ]** { [number](dataTypes#number) } - 自动计数时的聚类阈值, 范围 `0..2`, 越大越容易把相近的声音归为同一位说话人; 默认使用插件按说话人模型给出的值 (3-Macaw Speech 1.3.0 的默认说话人模型为 `0.85`)
- **[ identify = `false` ]** { [boolean](dataTypes#boolean) } - 是否用 [speech.speaker](#p-speaker) 注册的声纹为每位说话人取名, 结果见 [SpeechDiarization](#speechdiarization) 的 `names`
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调 `(done: number, total: number) => void`, 单位为音频毫秒, 返回值被忽略

### SpeechDetectLanguageOptions

[speech.detectLanguage](#m-detectlanguage) 与 [speech.detectLanguageAsync](#m-detectlanguageasync) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 语种识别模型 ID (`langid` 类), 默认为默认语种识别模型
- **[ windows = `3` ]** { [number](dataTypes#number) } - 判断的语音窗口数, `1..60` 的整数; 每个窗口至多 30 秒语音, 60 个窗口可覆盖 30 分钟
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调, 单位为音频毫秒

### SpeechTagOptions

[speech.tag](#m-tag) 与 [speech.tagAsync](#m-tagasync) 的选项.

- **[ model ]** { [string](dataTypes#string) } - 音频标签模型 ID (`tagger` 类), 默认为默认音频标签模型
- **[ topK = `5` ]** { [number](dataTypes#number) } - 返回的标签数, `1..20` 的整数; 也是 `timeline` 中每个窗口的标签数
- **[ timeline = `false` ]** { [boolean](dataTypes#boolean) } - 是否另返回每个 10 秒窗口的标签
- **[ onProgress ]** { [Function](dataTypes#function) } - 进度回调, 单位为音频毫秒

## 返回对象

### SpeechCapabilities

[speech.capabilities](#m-capabilities) 的返回值.

- **contractVersion** { [number](dataTypes#number) } - 语音插件契约版本, 3-Macaw Speech 1.2.0 及更早为 `1`, 1.3.0 起为 `2`, 1.6.0 起与 AutoJs6 6.8.1 及以上为 `3`
- **features** { [string](dataTypes#string)[[]](dataTypes#array) } - 插件实现的功能, 取自 `asr` (文件识别与外部 PCM 会话), `asrStreaming` (麦克风听写与 `thenListen`), `vad` (语音活动检测), `kws` (唤醒词), `tts` (合成到文件), `ttsSystemEngine` (系统 TTS 引擎), `models` (模型管理), `audioDecode` (WAV 以外的音频文件, 3-Macaw Speech 1.2.0 起), `speaker` ([说话人识别](#p-speaker), 3-Macaw Speech 1.3.0 起), `diarization` ([说话人分离](#m-diarize), 1.3.0 起), `languageId` ([语种识别](#m-detectlanguage), 1.3.0 起), `audioTagging` ([音频标签](#m-tag), 1.3.0 起), `speechPrepare` ([引擎预热与保留](#引擎预热与保留), 1.6.0 起), `speechResident` ([常驻唤醒](#p-resident), 1.6.0 起), `speechBackgroundWake` ([后台唤醒](#会话仲裁), 1.6.0 起), `speechTimestamps` ([字词时间戳](#字词时间戳), 1.7.0 起); 契约版本 `3` 的四项需要 AutoJs6 6.8.1 及以上
- **catalogVersion** { [number](dataTypes#number) } - 插件当前的模型目录版本
- **engineName** { [string](dataTypes#string) | [null](dataTypes#null) } - 语音运行时名称, 如 `'sherpa-onnx'`
- **engineVersion** { [string](dataTypes#string) | [null](dataTypes#null) } - 语音运行时版本
- **ttsEnginePackage** { [string](dataTypes#string) | [null](dataTypes#null) } - 系统 TTS 引擎所在的包名
- **microphoneGranted** { [boolean](dataTypes#boolean) | [null](dataTypes#null) } - 插件当前是否持有麦克风权限, 实时查询失败时为 `null`
- **packageName** { [string](dataTypes#string) } - 插件包名
- **versionName** { [string](dataTypes#string) | [null](dataTypes#null) } - 插件版本名称
- **versionCode** { [number](dataTypes#number) } - 插件版本号

应根据 `features` 的实际内容判断能力, 不要假定所有功能都存在.

### SpeechLease

[speech.prepare](#m-prepare) 的返回值.

- **leaseId** { [string](dataTypes#string) } - 租约 ID, 以 `lease-` 开头, 交给 [speech.release](#m-release)
- **modelId** { [string](dataTypes#string) } - 已加载的模型 ID
- **loadMillis** { [number](dataTypes#number) } - 本次加载用时 (毫秒), 引擎已加载时为 `0`

### SpeechResidentConfig

[speech.resident.get](#m-residentget) 与 [speech.resident.set](#m-residentset) 的返回值, 也是 `set` 接受的对象形式.

- **enabled** { [boolean](dataTypes#boolean) } - 常驻唤醒是否开启 (`set` 不接受此字段)
- **rules** { [SpeechResidentRule](#speechresidentrule)[[]](dataTypes#array) } - 规则, 按顺序
- **[ paused ]** { [boolean](dataTypes#boolean) } - 是否被脚本暂停, 见 [resident.pause](#m-residentpause) (`set` 不接受此字段). 3-Macaw Speech 1.7.0 起
- **[ autoYield ]** { [boolean](dataTypes#boolean) } - 插件设置页的 "别的应用录音时让出麦克风" 开关. 3-Macaw Speech 1.7.0 起; `set` 可以只给此字段

### SpeechResidentRule

常驻唤醒的一条规则.

- **keyword** { [string](dataTypes#string) } - 唤醒词, 1 - 32 个字符
- **[ action = `'open'` ]** { `'open'` | `'script'` | `'broadcast'` | `'notify'` } - 命中时的动作, 见 [resident](#p-resident)
- **[ script ]** { [string](dataTypes#string) } - `'script'` 动作运行的脚本路径
- **[ arguments ]** { [string](dataTypes#string) } - 交给脚本的参数字符串 (`execArgv.arguments`), 至多 1024 个字符

### SpeechResidentPause

[speech.resident.pause](#m-residentpause) 与 [speech.resident.resume](#m-residentresume) 的返回值.

- **paused** { [boolean](dataTypes#boolean) } - 常驻唤醒是否仍被暂停 (任一脚本)

### SpeechResidentSwitch

[speech.resident.enable](#m-residentenable) 与 [speech.resident.disable](#m-residentdisable) 的返回值.

- **started** { [boolean](dataTypes#boolean) } - 是否已开始监听
- **restartNeeded** { [boolean](dataTypes#boolean) } - 开关已打开但 Android 不允许从后台开始监听, 需要打开插件或点按 "点此恢复" 通知

### SpeechResidentHit

[speech.resident.on](#m-residenton) 的 `hit` 事件参数.

- **keyword** { [string](dataTypes#string) } - 命中的唤醒词
- **[ matchedText ]** { [string](dataTypes#string) } - 唤醒词模型报告的词
- **action** { `'open'` | `'script'` | `'broadcast'` | `'notify'` } - 该词的动作
- **timeMillis** { [number](dataTypes#number) } - 命中时刻 (Unix 毫秒)

### SpeechVoiceSegments

[speech.detectVoice](#m-detectvoice) 的返回值.

- **segments** {{ startMillis: [number](dataTypes#number); endMillis: [number](dataTypes#number) }}[] - 语音段, 时间相对音频开头, 单位为毫秒
- **durationMillis** { [number](dataTypes#number) } - 音频总时长, 单位为毫秒

### SpeechSynthesisResult

[speech.synthesize](#m-synthesize) 与 [speech.synthesizeAsync](#m-synthesizeasync) 的结果.

- **path** { [string](dataTypes#string) } - 输出文件的绝对路径
- **sampleRate** { [number](dataTypes#number) } - 采样率, 与模型一致
- **durationMillis** { [number](dataTypes#number) } - 音频时长, 单位为毫秒
- **modelId** { [string](dataTypes#string) } - 实际使用的模型
- **speakerId** { [number](dataTypes#number) } - 实际使用的说话人编号
- **sizeBytes** { [number](dataTypes#number) } - 输出文件的字节数
- **warnings** {{ code: [string](dataTypes#string); message: [string](dataTypes#string) }}[] - 非致命问题, 没有时为空数组

### SpeechDiarization

[speech.diarize](#m-diarize) 与 [speech.diarizeAsync](#m-diarizeasync) 的结果.

- **segments** {{ startMillis: [number](dataTypes#number); endMillis: [number](dataTypes#number); speaker: [number](dataTypes#number) }}[] - 按时间顺序排列的说话段, `speaker` 为说话人编号 (从 `0` 起, 按首次出现的顺序)
- **speakers** { [number](dataTypes#number) } - 说话人数
- **durationMillis** { [number](dataTypes#number) } - 音频时长, 单位为毫秒
- **modelId** { [string](dataTypes#string) } - 实际使用的分割模型
- **names** {{ speaker: [number](dataTypes#number); name: [string](dataTypes#string) | [null](dataTypes#null); score: [number](dataTypes#number) | [null](dataTypes#null) }}[] | [undefined](dataTypes#undefined) - 只在 `identify: true` 时存在, 每位说话人一项. `name` 为声纹最接近的已注册说话人, 分数低于该说话人模型的阈值时为 `null`; `score` 为与该声纹的余弦相似度, 无法比较时 (例如该说话人的语音不足 1 秒) 为 `null`

### SpeechLanguageDetection

[speech.detectLanguage](#m-detectlanguage) 与 [speech.detectLanguageAsync](#m-detectlanguageasync) 的结果.

- **language** { [string](dataTypes#string) } - 说话时长最长的语种, 平票时取先出现的
- **candidates** {{ language: [string](dataTypes#string); score: [number](dataTypes#number) }}[] - 听到的全部语种, 按时长从多到少排列; `score` 为该语种占说话时长的比例 (`0..1`)
- **segments** {{ startMillis: [number](dataTypes#number); endMillis: [number](dataTypes#number); language: [string](dataTypes#string) }}[] - 每句的时间与语种; 并入短句的句子其时间包含句间的静音. 3-Macaw Speech 1.3.0 为每个窗口一项
- **durationMillis** { [number](dataTypes#number) } - 音频时长, 单位为毫秒
- **modelId** { [string](dataTypes#string) } - 实际使用的模型

### SpeechTagging

[speech.tag](#m-tag) 与 [speech.tagAsync](#m-tagasync) 的结果.

- **labels** {{ label: [string](dataTypes#string); mid: [string](dataTypes#string); score: [number](dataTypes#number); startMillis: [number](dataTypes#number); endMillis: [number](dataTypes#number) }}[] - 得分最高的前 `topK` 个标签, 按分数从高到低排列. `label` 为 AudioSet 的英文标签 (如 `'Speech'`, `'Music'`), `mid` 为 AudioSet 本体 ID (如 `'/m/09x0r'`), `score` 为 `0..1` 的概率, 时间为该标签得分最高的窗口
- **durationMillis** { [number](dataTypes#number) } - 音频时长, 单位为毫秒
- **modelId** { [string](dataTypes#string) } - 实际使用的模型
- **timeline** {{ startMillis: [number](dataTypes#number); endMillis: [number](dataTypes#number); labels: {{ label: [string](dataTypes#string); mid: [string](dataTypes#string); score: [number](dataTypes#number) }}[] }}[] | [undefined](dataTypes#undefined) - 只在 `timeline: true` 时存在, 每个 10 秒窗口一项, 含该窗口得分最高的前 `topK` 个标签

## 错误代码

| 代码 | 含义 |
| --- | --- |
| `PLUGIN_UNAVAILABLE` | 未安装 3-Macaw Speech, 或插件不应答 |
| `PLUGIN_DISABLED` | 插件已在插件中心停用或未授权 |
| `PLUGIN_INCOMPATIBLE` | 插件版本或契约版本不兼容, 或插件未声明该调用所需的功能 |
| `PERMISSION_DENIED` | 插件没有麦克风权限 (打开会话时抛出); 作为会话的 `warning` 时表示收到的是静音或麦克风前台服务被拒绝, 会话继续 |
| `MODEL_MISSING` | 指定的模型未安装或不存在, 或该类没有已安装模型 |
| `MODEL_DOWNLOAD_FAILED` | 模型下载失败 (镜像与上游均失败) |
| `MODEL_CHECKSUM_MISMATCH` | 下载或导入的文件校验失败, 或目录签名不符 |
| `MODEL_LICENSE_NOT_ACCEPTED` | 模型须先接受许可 |
| `INVALID_OPTIONS` | 参数, 选项或模型类别不正确, 或同步形态在 UI 线程调用 |
| `UNSUPPORTED_FORMAT` | 音频格式不受支持 (插件只读 WAV, 文件没有音轨, 设备缺少解码器或文件损坏), 或归档格式不受支持 |
| `LIMIT_EXCEEDED` | 超过契约上限; 也用于脚本未及时消费会话事件 |
| `SESSION_BUSY` | 麦克风正被另一个前台会话占用 (后台持有者不会导致它, 见 [会话仲裁](#会话仲裁)), 外部 PCM 会话或后台唤醒会话已达上限, 或模型正被使用而无法删除 |
| `MICROPHONE_BUSY` | 其他应用正在录音, 插件打不开麦克风 (会话失败) 或被静音 (作为 `warning`, 会话继续), 见 [与其他应用同时录音](#与其他应用同时录音) (AutoJs6 6.8.1 与 3-Macaw Speech 1.7.0 起) |
| `SESSION_CLOSED` | 会话已结束, 插件进程退出, 或脚本正在退出 |
| `SESSION_CANCELLED` | 操作被取消 |
| `ENGINE_FAILED` | 识别或合成引擎失败 |
| `IO_FAILED` | 文件读写失败或下载出错 |
| `TIMEOUT` | 插件未在时限内应答 |
| `SPEAKER_NOT_FOUND` | 说话人名字未注册 (契约版本 `2`) |
| `AUDIO_TOO_SHORT` | 说话人录音中的有效语音不足 1 秒, 或语种识别的文件中没有语音 (契约版本 `2`) |
| `FEATURE_UNAVAILABLE` | 插件未声明契约版本 `3` 的功能 (`speechPrepare`, `speechResident`, `speechBackgroundWake`, `speechPause`, `speechAutoYield`), 或插件只支持契约版本 `2` 及更早; 消息写明缺少的功能 (AutoJs6 6.8.1 起). 也作为警告代码: 要求了 `timestamps` 而插件或模型不提供字词时间, 见 [字词时间戳](#字词时间戳) |
| `RESIDENT_UNAVAILABLE` | 常驻唤醒无法打开: 没有唤醒词模型, 规则无法拼写, 或其他应用的常驻监听已开启 (AutoJs6 6.8.1 起) |
| `LEASE_NOT_FOUND` | 插件不持有该租约; [speech.release](#m-release) 把它转为返回 `false`, 脚本一般不会看到 (AutoJs6 6.8.1 起) |
| `INTERNAL` | 其他内部错误 |

## 限制

| 项目 | 上限 |
| --- | --- |
| 前台麦克风会话 (听写或唤醒), 整个插件 | 1 |
| 后台唤醒会话 (`background: true`), 整个插件, 常驻唤醒另计 | 4 |
| 租约 ([speech.prepare](#m-prepare) 与 `keepLoaded` 会话), 同一 AutoJs6 | 16 |
| `keepLoaded` 的分钟数 | 1440 |
| 常驻唤醒的规则 | 10 条, 每个词 32 个字符, `arguments` 1024 个字符 |
| 外部 PCM 会话, 每个调用方应用 | 4 |
| 一次 `feed` 的字节数 | 1 MiB |
| 识别, 检测或分析的音频文件 | 200 MiB, 30 分钟 |
| 会话时长 (`maxDurationMillis`) | 30 分钟 |
| 合成文本 | 8000 个字符 (UTF-16 单元) |
| 合成输出文件 | 100 MiB |
| 唤醒会话的关键词 | 50 个 |
| 一次说话人分离的说话段 | 10000 段 |
| 说话人分离的 `speakers` | 20 |
| 语种识别的 `windows` | 60 个窗口 |
| 音频标签的 `topK` | 20 个 |
| 热词 | 200 个 |
| 关键词, 热词, 模型 ID 或说话人的长度 | 128 个字符 |
| 一次列出的模型 | 512 个 |

## 插件的系统入口

以下入口由 3-Macaw Speech 提供给 Android 系统与其他应用, 不是脚本 API, 在此一并说明以便脚本作者与集成方了解它们与脚本会话的关系. 它们与脚本共用插件唯一的麦克风: 脚本的听写会话占用麦克风时, 这些入口显示 "麦克风正被占用" 的说明; 它们收音时, 脚本打开麦克风会话失败于 `SESSION_BUSY`; 唤醒会话则被临时接管 (见 [唤醒会话的临时接管](#唤醒会话的临时接管)).

### 系统 TTS 引擎

插件把已安装的合成模型注册为 Android 系统 TTS 引擎, 可在系统的文字转语音设置中选为首选引擎, 也可以由 AutoJs6 的 [tts](tts) 模块及其他应用指定使用. 语音名称与选择规则见 [使用 3-Macaw Speech 引擎](tts#使用-3-macaw-speech-引擎).

### 系统语音输入

插件导出一个应答 `android.speech.action.RECOGNIZE_SPEECH` 的界面, 其他应用 (例如 3-Stove Agent 的麦克风按钮) 发出语音输入请求时, 在底部弹层中说一句话, 识别出的文字直接交回该应用. 该入口不受插件权限保护, 任何应用都可以调用; 它只返回识别出的文字, 不返回音频, 不修改模型或设置, 也不启动下载.

- 第一句话结束 (静音端点, 或点按 "停止") 即返回 `RESULT_OK`, `RecognizerIntent.EXTRA_RESULTS` 中恰好 1 条文字, 不返回置信度.
- 静音时长取插件设置中的端点灵敏度; 调用方给出 `EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS` 时优先使用 (限制在 300 - 5000 毫秒). 开始收音后 8 秒内没有语音返回 `RESULT_NO_MATCH`, 一句话最长 60 秒.
- `EXTRA_LANGUAGE` 只用于选择识别模型: 默认识别模型覆盖该语言时使用它, 否则使用覆盖该语言的其他已安装识别模型 (目录推荐的优先, 覆盖五种以上语言的模型排在其他模型之后), 都不覆盖时仍用默认识别模型. SenseVoice 与八语流式模型始终自动识别语种.
- `EXTRA_PROMPT` 显示为弹层标题; `EXTRA_BIASING_STRINGS` (Android 13 及以上) 作为热词交给支持热词的模型; `EXTRA_MAX_RESULTS` 被接受但只返回 1 条; 其他 extra 被忽略.
- 返回码: 用户取消为 `RESULT_CANCELED`; 没有语音或结果为空为 `RESULT_NO_MATCH`; 麦克风权限被拒绝, 麦克风被占用或录音失败为 `RESULT_AUDIO_ERROR`; 没有识别模型, 模型加载或引擎失败为 `RESULT_SERVER_ERROR`.
- 插件设置 "识别" 组中的 "作为系统语音输入" 开关可停用该入口. 设备上还有其他语音输入应用时, Android 会让用户选择.

### 数字助理

用户可以把 3-Macaw Speech 选为默认数字助理应用: 打开插件设置, 点按 "识别" 组中的 "数字助理" (该行同时显示插件当前是否为默认助理), 在系统打开的设置页中选择 3-Macaw Speech (各系统的页面名称略有不同). 插件不能代替用户做此选择.

- 之后长按电源键或 Home 键, 或使用助理手势, 即打开底部弹层听写; 部分厂商的电源键或手势可能只能唤起自家助理. 听写的结束, 模型选择与引导规则与 [系统语音输入](#系统语音输入) 相同.
- 听写结束后弹层显示可编辑的识别文字, 以及每个接收语音指令的应用 (见 [语音指令入口](#语音指令入口)) 的按钮, "复制文本", "重说" 与 "关闭". 只有用户点按某个应用按钮时才发送, 没有默认目标, 也不根据说话内容自动选择. 没有任何接收应用时, 助理仍可用于听写并复制.
- 不读取屏幕内容: 系统不会把当前应用的界面结构或截图交给插件, 除识别文字外不向目标附带任何内容.
- 平时不在后台收音: 只在弹层显示时录音, 没有常驻通知与常亮的麦克风指示灯. 插件不保存识别历史.
- 锁屏时可以开始听写; 点按应用按钮或 "复制文本" 时先请求解锁, 解锁成功后才发送或复制, 取消解锁则留在弹层.

### 语音指令入口

希望接收数字助理识别文字的应用, 导出一个应答 `org.autojs.plugin.action.VOICE_COMMAND` 的 Activity:

```xml
<activity
    android:name=".VoiceCommandActivity"
    android:exported="true"
    android:label="@string/voice_command_label">
    <intent-filter>
        <action android:name="org.autojs.plugin.action.VOICE_COMMAND" />
        <category android:name="android.intent.category.DEFAULT" />
    </intent-filter>
</activity>
```

- 插件以 `queryIntentActivities` 发现已安装且已启用的接收方 (不按包名写死), 按钮文字与图标取该 Activity 的 label 与 icon, 按 label 排序. 3-Macaw Speech 自身不应答该 action.
- 发送时使用显式组件 (包名与类名) 与 `FLAG_ACTIVITY_NEW_TASK`. extras 只有两项: `android.intent.extra.TEXT` (`Intent.EXTRA_TEXT`, 识别文字, 必有, 已去除首尾空白, 最多 16384 个字符) 与 `org.autojs.plugin.extra.VOICE_LANGUAGE` (所用识别模型检测到的语言, 或模型唯一支持的语言, BCP 47 标签, 可缺).
- 该 action 不受任何权限保护, 与系统分享入口同级, 任何应用都能发出同样的 Intent. 接收方必须把文字当作不可信输入, 自行决定安全语义. 例如 3-Stove Agent 只把文字放入可审阅的任务草稿, 由用户点按开始后才执行.

```kotlin
val text = intent.getStringExtra(Intent.EXTRA_TEXT)?.trim().orEmpty()
val language = intent.getStringExtra("org.autojs.plugin.extra.VOICE_LANGUAGE")
```

### 系统识别服务

插件还提供系统语音识别服务 (`android.speech.RecognitionService`), 组件名为 `io.github.supermonster003.autojs6.plugin.three.macaw.speech/.recognition.MacawRecognitionService`. 其他应用可以在 `SpeechRecognizer.createSpeechRecognizer(context, component)` 中直接指定它.

不指定组件的 `SpeechRecognizer` 使用系统设置的默认识别服务, 它是否随数字助理切换取决于 Android 版本: Android 11 及以下把 3-Macaw Speech 选为数字助理时, 一般会一并设为默认识别服务; Android 12 起需要在系统的语音输入设置中另行选择 (部分手机没有这项设置).

- 支持 `startListening`, `stopListening` 与 `cancel`. 回调顺序为 `onReadyForSpeech`, `onBeginningOfSpeech`, 调用方要求时的部分结果, `onEndOfSpeech`, 然后恰好一次 `onResults` (1 条结果) 或 `onError`; 取消后不再回调. `onRmsChanged` 按语音活动状态近似.
- 语言与热词的处理同 [系统语音输入](#系统语音输入).
- 错误码: 调用方或插件没有麦克风权限为 `ERROR_INSUFFICIENT_PERMISSIONS`, 麦克风被听写占用为 `ERROR_RECOGNIZER_BUSY`, 录音失败为 `ERROR_AUDIO`, Intent 中的选项无效或调用方自带音频 (`EXTRA_AUDIO_SOURCE`) 为 `ERROR_CLIENT`, 没有模型及其他失败为 `ERROR_SERVER`, 超时前没有语音为 `ERROR_SPEECH_TIMEOUT`, 其他没有文字的结束为 `ERROR_NO_MATCH`.
- 调用方自身须持有麦克风权限; Android 12 及以上录音归属于调用方.
- "作为系统语音输入" 开关不影响识别服务.

## 示例 (Examples)

### 听写到文件

```js
let session = speech.listen({ silenceEndMillis: 1500, maxDurationMillis: 60000 });
session.on('final', e => files.append('./dictation.txt', e.text + '\n'));
session.on('error', e => console.error(e.code, e.message));
session.on('end', e => toast(`听写结束 (${e.reason})`));
```

### 唤醒词后交给 3-Stove Agent

```js
let wake = speech.wake(['小六小六'], { thenListen: { silenceEndMillis: 1200 } });
wake.on('wake', e => {
    e.listen.on('final', r => {
        console.log('指令:', r.text);
        ai.agent.run(r.text);
    });
});
```

### 识别脚本生成的 PCM

```js
// pcm 为 16 kHz 单声道 PCM16 LE 的 Int16Array, 每次 feed 最多 1 MiB.
let session = speech.listen({ source: 'external' });
session.on('ready', () => {
    session.feed(pcm);
    session.stop();
});
session.on('final', e => console.log(e.text));
session.on('end', e => console.log(e.reason, session.result()));
```

### 生成字幕文件

```js
// 识别音频文件, 把结果写成 SRT 字幕: 一条字幕约 20 个字符, 不跨语音段.
let result = speech.recognize('./talk.wav', { timestamps: true });
let pad = (n, width) => ('000' + n).slice(-width);
let time = ms => `${pad(Math.floor(ms / 3600000), 2)}:${pad(Math.floor(ms / 60000) % 60, 2)}:${pad(Math.floor(ms / 1000) % 60, 2)},${pad(ms % 1000, 3)}`;
let cues = [];
result.segments.forEach((seg) => {
    // 没有 words 的语音段 (模型或插件不提供时间) 整段作为一条字幕.
    let words = seg.words || [{ text: seg.text, startMillis: seg.startMillis, endMillis: seg.endMillis }];
    let cue = null;
    words.forEach((w) => {
        cue = cue || { start: w.startMillis, text: '' };
        cue.text += w.text;
        cue.end = w.endMillis;
        if (cue.text.trim().length >= 20) {
            cues.push(cue);
            cue = null;
        }
    });
    if (cue) cues.push(cue);
});
let srt = cues.map((c, i) => `${i + 1}\n${time(c.start)} --> ${time(c.end)}\n${c.text.trim()}\n`).join('\n');
files.write('./talk.srt', srt);
```

### 处理缺少模型或权限

```js
try {
    let session = speech.listen();
    session.on('end', e => console.log(session.result()));
} catch (e) {
    if (!(e instanceof speech.SpeechError)) throw e;
    switch (e.code) {
        case 'MODEL_MISSING':
            speech.models.install('asr.sense-voice.zh-en-ja-ko-yue.2024-07-17.int8');
            break;
        case 'PERMISSION_DENIED':
            console.log('请在 3-Macaw Speech 中授予麦克风权限');
            break;
        default:
            throw e;
    }
}
```
