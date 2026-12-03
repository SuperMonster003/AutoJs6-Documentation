# 唤醒会话 (SpeechWakeSession)

SpeechWakeSession 是 [speech.wake](speech#m-wake) 返回的唤醒词会话对象, 是 [EventEmitter](eventEmitterType) 的实例: 3-Macaw Speech 插件从麦克风持续检测关键词, 每次命中以 `wake` 事件在打开会话的脚本线程到达. 设置 `thenListen` 后, 每次命中自动转入一轮听写, 该轮的 [SpeechSession](speechSessionType) 由 `wake` 事件的 `listen` 字段交给脚本, 该轮结束后恢复关键词检测.

会话打开期间脚本保持运行, 直至 `end` 事件; `end` 是唯一的终结事件, 各听写轮次的 `end` 只是普通事件. 脚本退出时未结束的会话被静默取消, 插件随即释放麦克风. 唤醒会话占用插件唯一的麦克风; 插件自己的听写入口 (数字助理, 系统语音输入, 系统识别服务, 试听试说) 收音期间, 唤醒会话保持打开但静默, 见 [唤醒会话的临时接管](speech#唤醒会话的临时接管).

`on` / `once` 返回自身以便链式调用.

```js
let wake = speech.wake(['小六小六', 'hey macaw'], { thenListen: true });
wake.on('wake', e => {
    console.log('唤醒:', e.keyword);
    e.listen.on('final', r => console.log('指令:', r.text));
}).on('end', e => console.log('唤醒会话结束:', e.reason));
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">SpeechWakeSession</p>

---

## [@] SpeechWakeSession

**`6.8.0`**

会话对象. 不能用 `new` 构造, 只由 [speech.wake](speech#m-wake) 产生.

## [p#] keywords

**`6.8.0`**

- { [string](dataTypes#string)[[]](dataTypes#array) }

脚本所写的关键词原文 (对象形式取其 `keyword`), 顺序与调用时一致.

## [p#] id

**`6.8.0`**

- { [string](dataTypes#string) | [null](dataTypes#null) }

插件分配的会话 ID, 来自 `ready` 事件, 之前为 `null`.

## [p#] modelId

**`6.8.0`**

- { [string](dataTypes#string) | [null](dataTypes#null) }

唤醒词模型 ID, 来自 `ready` 事件, 之前为 `null`.

## [p#] startedAt

**`6.8.0`**

- { [number](dataTypes#number) }

请求打开会话时的时间戳 (自 1970-01-01 UTC 起的毫秒数).

## [p#] state

**`6.8.0`**

- { `'pending'` | `'active'` | `'ended'` }

`ready` 事件之前为 `'pending'`, 之后为 `'active'`, 结束后为 `'ended'`. 被临时接管期间仍为 `'active'`.

## [p#] reason

**`6.8.0`**

- { [string](dataTypes#string) | [null](dataTypes#null) }

结束后为 `end` 事件的原因, 之前为 `null`; 脚本退出时的静默取消为 `'script-exit'`.

## [p#] isEnded

**`6.8.0`**

- { [boolean](dataTypes#boolean) }

会话是否已结束 (含脚本退出时的静默取消).

## [m#] isActive

### wakeSession.isActive()

**`6.8.0`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 会话是否尚未结束

## [m#] stop

### wakeSession.stop()

**`6.8.0`**

- <ins>**returns**</ins> { [SpeechWakeSession](#speechwakesession) } - 自身

结束唤醒会话及正在进行的听写轮次, `end` 的原因为 `'stopped'`. 重复调用或结束后调用无副作用. 只想结束当前听写轮次而继续检测关键词时, 对该轮的 [SpeechSession](speechSessionType) 调用 `stop` 或 `cancel`.

唤醒会话没有听写会话的 `cancel`, `feed` 与 `result`.

## [m#] pause

### wakeSession.pause()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechWakeSession](#speechwakesession) } - 自身

暂停会话: 插件停止录音并释放麦克风, 会话不结束, 状态仍为 `'active'`, 不报告 `wake`, 触发 `paused` 事件 (`reason` 为 `'script'`). 正在进行的 `thenListen` 轮次先像 `stop()` 一样结束 (照常给出定稿), 再暂停. 暂停期间其他会话开始或结束都不会恢复它, 其他麦克风会话也不会因它失败于 `SESSION_BUSY`, 所以暂停之后可以 [speech.listen](speech#m-listen), 也可以让其他应用录音. 需要插件声明 `speechPause` (3-Macaw Speech 1.7.0 起), 较早的插件以 `FEATURE_UNAVAILABLE` 拒绝. 重复调用或结束后调用无副作用. 见 [与其他应用同时录音](speech#与其他应用同时录音).

## [m#] resume

### wakeSession.resume()

**`6.8.1`**

- <ins>**returns**</ins> { [SpeechWakeSession](#speechwakesession) } - 自身

解除 [pause](#m-pause), 重新开始检测, 触发 `resumed` 事件 (`reason` 为 `'script'`); 恢复后从头检测. 此时麦克风被其他会话占用或会话正为其他应用让出时, 等那一方结束后才开始检测, `resumed` 也在那时触发. 没有暂停过或结束后调用无副作用. 需要插件声明 `speechPause`.

```js
let wake = speech.wake('小六小六');
wake.pause();
let session = speech.listen({ timeoutMillis: 8000 });
session.on('end', () => wake.resume());
```

## [m#] on

### wakeSession.on(event, listener)

**`6.8.0`**

- **event** { [string](dataTypes#string) } - 事件名
- **listener** { [Function](dataTypes#function) } - 监听器
- <ins>**returns**</ins> { [SpeechWakeSession](#speechwakesession) } - 自身

注册监听器. `once` 形态相同, 只触发一次. 其余成员见 [EventEmitter](eventEmitterType).

## [m#] toString

### wakeSession.toString()

**`6.8.0`**

- <ins>**returns**</ins> { [string](dataTypes#string) } - 形如 `SpeechWakeSession { keywords: [小六小六], state: active }`

## 事件 (Events)

| 事件 | 回调参数 | 说明 |
| --- | --- | --- |
| `ready` | `({ sessionId, modelId, leaseId? })` | 模型已加载, 开始检测; 以 `keepLoaded` 打开时带租约的 `leaseId` (AutoJs6 6.8.1 起) |
| `wake` | `({ keyword, score, timestampMillis, listen? })` | 检测到关键词 |
| `warning` | `({ code, message })` | 非致命问题, 会话继续 |
| `paused` | `({ reason })` | 会话停止收音 (为其他麦克风会话或其他应用让出, 或脚本调用了 `pause()`), 会话继续 (AutoJs6 6.8.1 起) |
| `resumed` | `({ reason })` | 让出或暂停结束, 重新开始检测 (AutoJs6 6.8.1 起) |
| `error` | `(err: SpeechError)` | 会话失败, 随后以原因 `'error'` 触发 `end` |
| `end` | `({ reason })` | 会话已结束, 不再有事件 |

`wake` 事件的字段:

- **keyword** { [string](dataTypes#string) } - 命中的关键词, 与脚本所写的原文一致
- **score** { [number](dataTypes#number) } - 3-Macaw Speech 使用的 sherpa-onnx 1.13.8 不报告命中置信度, 此值为该关键词的触发阈值 (其 `threshold`, 未指定时为模型默认值)
- **timestampMillis** { [number](dataTypes#number) } - 插件报告命中时的时间戳 (自 1970-01-01 UTC 起的毫秒数)
- **[ listen ]** { [SpeechSession](speechSessionType) } - 设置 `thenListen` 时为本次命中后的听写轮次, 其 `round` 从 `0` 递增

使用 `thenListen` 时, 应在 `wake` 监听器中为 `listen` 注册事件: 该轮的事件在 `wake` 监听器返回后才开始投递, 因此不会错过 `ready` 等早期事件. 听写轮次进行期间不检测关键词, 也不会被插件自己的听写入口临时接管.

- `warning` 的常见代码为 `PERMISSION_DENIED` 与 `MICROPHONE_BUSY` (其他应用正在录音, 插件被静音; 开着自动让出时改为让出, 不报告), 含义同 [SpeechSession](speechSessionType#事件-events).
- `end` 的原因: `'stopped'`, `'error'` (插件侧失败或插件进程退出), `'overflow'` (脚本积压的事件超过 512 条或 8 MiB, 先触发 `code` 为 `LIMIT_EXCEEDED` 的 `error`).
- 被临时接管期间不触发任何事件; 接管结束后自动恢复检测, 不会补发接管期间的命中.
- `paused` 与 `resumed` 成对出现. 为其他麦克风会话让出 (原因 `'listen'`, `'wake'`, `'plugin'`) 只发生在以 `background: true` 打开的会话上 (3-Macaw Speech 1.6.0 起): `'listen'` (听写会话或后台会话的 `thenListen` 轮次), `'wake'` (不带 `background` 的唤醒会话), `'plugin'` (插件界面). 3-Macaw Speech 1.7.0 起所有唤醒会话还有 `'script'` (调用了 [pause](#m-pause) / [resume](#m-resume)) 与 `'app'` (开着 `autoYield`, 为其他应用让出). `resumed` 的 `reason` 为刚解除的原因; 几种原因同时存在时, 全部解除才恢复, 事件只在停止或开始收音时各触发一次. 暂停期间不报告 `wake`, 状态仍为 `'active'`; 打开时麦克风已被占用 (或其他应用正在录音) 的会话在 `ready` 之后立即触发 `paused`. 见 [会话仲裁](speech#会话仲裁) 与 [与其他应用同时录音](speech#与其他应用同时录音).

事件对象都是普通 JavaScript 对象, `error` 事件的参数为 [SpeechError](speech#c-speecherror).
