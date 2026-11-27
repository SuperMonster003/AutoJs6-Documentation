# 闹钟 (Alarms)

<!-- runtime-support:begin alarms -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `alarms`, `alarms.holidays`, `alarms.ringtones`, `alarms.stopwatch`, `alarms.system`, `alarms.timers` | - | - | - |
| 状态 | 已支持 56 项 | 不适用 56 项 (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls alarms, events.broadcast between the scripts` | 不适用 56 项 (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls alarms, events.broadcast between the scripts` | 不适用 56 项 (仅限 Rhino 引擎), 等价写法: `engines.execScript of a Rhino script that calls alarms, events.broadcast between the scripts` |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

`alarms` 模块用于在脚本中管理 3-Chime Alarm 插件的闹钟: 新建, 查询, 修改与删除闹钟, 推算重复规则的响铃时刻, 处理正在响的闹钟, 监听响铃等事件, 以及把脚本登记到闹钟事件上, 由事件启动脚本. 子模块 [alarms.timers](#p-timers) 与 [alarms.stopwatch](#p-stopwatch) 使用插件的计时器与秒表. 子模块 [alarms.holidays](#p-holidays) 查询插件内置的节假日数据; 闹钟可以按节假日跳过, 只在节假日响或在每个工作日响 ([HolidayFilter](#holidayfilter)), 也可以在响铃之前由脚本决定这一次响不响以及怎么响 (`beforeRing` 事件, 见 [响铃前决定](#响铃前决定)). 闹钟还可以要求先完成算术题, 摇晃手机, 输入文字或由脚本确认才能关闭, 见 [关闭挑战](#关闭挑战). 子模块 [alarms.system](#p-system) 不需要插件, 它通过 Android 的 `AlarmClock` Intent 使用系统的时钟应用.

脚本可以读写用户在插件界面里建的闹钟, 用户也能在插件界面看到并修改脚本建的闹钟. 插件界面为每个闹钟标出创建来源与最后修改来源 (用户, 脚本, 插件工具或系统时钟 Intent), 对应 [Alarm](#alarm) 的 `source` 与 `updatedBy`.

从 AutoJs6 6.8.1 起, 本模块由外置 3-Chime Alarm 插件 (AutoJs6-Plugin-Three-Chime-Alarm) 1.0.0 及以上版本提供. 闹钟的存储, 排程与响铃都在插件中完成: AutoJs6 没有运行, 被强行停止甚至被卸载时, 闹钟照常响铃. 调用前需在插件中心安装并启用与当前 AutoJs6 兼容的插件. 插件缺失时方法抛出 `code` 为 `PLUGIN_UNAVAILABLE` 的 [AlarmError](#c-alarmerror); 插件被禁用或未授权时为 `PLUGIN_DISABLED`; 插件版本或契约不兼容, 或插件未声明调用所需的功能时为 `PLUGIN_INCOMPATIBLE`. 计时器与秒表需要插件 1.1.0 及以上版本, 在插件 1.0.x 上调用抛出 `PLUGIN_INCOMPATIBLE`, 消息提示把 3-Chime Alarm 升级到 1.1.0 或更高版本. 节假日 ([alarms.holidays](#p-holidays) 与 [AlarmOptions](#alarmoptions) 的 `holidays`) 与 `beforeRing` 事件需要插件 1.2.0 及以上版本, 在更早的插件上调用抛出 `PLUGIN_INCOMPATIBLE`, 消息提示升级到 1.2.0 或更高版本. 关闭挑战 ([AlarmOptions](#alarmoptions) 的 `dismiss`) 需要插件 1.3.0 及以上版本, 在更早的插件上给出非 `null` 的 `dismiss` 抛出 `PLUGIN_INCOMPATIBLE`, 消息提示升级到 1.3.0 或更高版本. [alarms.isAvailable](#m-isavailable) 可预先探测. 插件本身可以作为独立的闹钟应用使用: 在不满足版本要求的 AutoJs6 上, 插件中心不能启用它, 本模块与它的 [插件工具](plugins#插件工具) 不可用, 但插件界面与系统时钟 Intent 的接收照常可用.

打包应用: AutoJs6 6.8.1 起打包应用不再带本模块与 3-Chime Alarm 插件对接的实现, 无论设备上是否安装了 3-Chime Alarm 插件, 打包应用中的脚本都不能使用插件的闹钟, 计时器, 秒表, 节假日与铃声. 打包应用中 `alarms` 仍然存在: [alarms.system](#p-system) 与 [AlarmError](#c-alarmerror) 与 AutoJs6 中相同; [alarms.isAvailable](#m-isavailable) 返回 `false`, [alarms.currentEvent](#m-currentevent) 返回 `null`, [alarms.off](#m-off) 不移除任何监听 (打包应用中登记不了监听); 其余方法以及 [alarms.timers](#p-timers), [alarms.stopwatch](#p-stopwatch), [alarms.holidays](#p-holidays) 与 [alarms.ringtones](#p-ringtones) 的全部方法, 不论参数如何, 都抛出 (`holidays.refreshAsync` 以 Promise 拒绝) `code` 为 `PACKAGED_APP_UNAVAILABLE` 的 [AlarmError](#c-alarmerror), 消息说明该功能只在 AutoJs6 中可用, 例如 `alarms.add: only available in AutoJs6, not in packaged applications.` (文字随打包应用的语言变化).

本模块在 Rhino 中注册为全局名称 `alarms`, 并提供 `$alarms` 别名, 二者指向同一对象. Node.js, Bun 与 Node.js Worker 不提供本模块; 这些运行时可以用 [engines.execScript](engines#m-execscript) 运行一个调用 `alarms` 的 Rhino 脚本.

约定:

- 除 [holidays.refreshAsync](#m-holidaysrefreshasync) 返回 Promise 外, 方法都是同步的: 每次调用经 Binder 到达插件并等待应答. 一般调用至多等待 15 秒, 导入铃声文件至多等待 60 秒, 刷新节假日数据至多等待 120 秒, 超时抛出 `TIMEOUT`.
- 选项先由 AutoJs6 检查, 再由插件检查一次, 以插件的结论为准. 未知的选项键按名称以 `INVALID_OPTIONS` 拒绝, 不会被静默忽略; 类型或取值范围错误同样为 `INVALID_OPTIONS`; 超出长度, 条数或大小上限为 `LIMIT_EXCEEDED`; 重复规则不合法为 `INVALID_RULE`. 值为 `undefined` 的属性视为省略.
- 星期编号 `0` 至 `6` 依次为星期日到星期六, 与 `Date#getDay` 一致.
- 相对路径 (本地铃声文件, 登记的脚本) 按当前脚本的工作目录解析.
- 时刻 (`createdAt`, `nextTrigger`, `scheduledAt` 等) 均为 Unix 毫秒时间戳; 接受时刻的参数也接受 [Date](dataTypes#date) 对象.

```js
let a = alarms.add({ time: '07:30', repeat: [1, 2, 3, 4, 5], label: '起床' });
console.log(a.id, a.repeat, a.repeatText, new Date(a.nextTrigger));
```

## 准备工作

1. 在插件中心安装并启用 3-Chime Alarm (安装向导的 "工具" 分类).
2. 打开插件 (或调用 `alarms.openPlugin('permissions')`), 在权限页逐项处理:
   - 精确闹钟: Android 12 与 12L 需要用户在系统设置中允许 "闹钟和提醒", Android 13 起安装即授予. 缺少时, 会留下启用闹钟的 [add](#m-add), [update](#m-update) 与 [setEnabled](#m-setenabled) 抛出 `PERMISSION_REQUIRED`; 启动或继续计时器 ([timers.start](#m-timersstart), [timers.resume](#m-timersresume)) 与让计时器贪睡同样需要它.
   - 通知 (Android 13 起需要授权): 缺少时闹钟照常发声与振动, 但没有通知与响铃界面, 只能由脚本, 自动停止或删除闹钟结束这一轮响铃.
   - 全屏通知 (Android 14 起可能未授予): 缺少时以悬浮通知响铃, 点按通知打开响铃界面.
   - 电池优化, 后台限制与厂商自启动: 按页面说明设置, 避免系统清理插件后闹钟无法按时响铃. ColorOS 另有 "自动启动列表" 一行, 见 [ColorOS 的自动启动](#coloros-的自动启动).
3. 需要用 [alarms.bind](#m-bind) 登记脚本时, AutoJs6 本身也不应被系统禁止自启动.

[alarms.capabilities](#m-capabilities) 的 `permissions` 给出插件当前持有的精确闹钟, 通知与全屏通知权限. 缺少通知或全屏通知权限不会让任何调用失败.

## 响铃的可靠性

- 闹钟以精确闹钟排程. 设备重启, 系统时间或时区改变, 插件升级之后, 插件自动重新排程; 设备开机后首次解锁之前也会响铃.
- 时间按 "墙上时间 + 时区" 保存, 默认跟随设备时区, 也可以用 `timeZone` 固定时区. 夏令时跳过的时刻顺延到跳变后的第一刻, 重复出现的时刻只响第一次.
- 关机或系统推迟导致错过触发时刻时, 5 分钟内补响; 超过 5 分钟不响, 发出 `miss` 事件并留一条通知. 开机后发现的错过原因为 `off`, 其他为 `late`; 关机多天时每个闹钟只报一次.
- 多个闹钟同时到期时排队: 同一时间只有一个闹钟发声, 前一个贪睡, 关闭或自动停止后, 下一个开始发声并发出 `ring` 事件.
- 插件进程在响铃中被系统回收时, 进程再次启动后继续这一轮响铃, 再发一次 `ring` 事件, `occurrence` 不变.
- 插件被 "强行停止" 时, 系统会清除它的全部闹钟排程, 停止期间到点不响. 从启动器打开一次插件即恢复排程; 恢复时尚在 5 分钟窗口内的闹钟会补响.
- 小米 (MIUI, HyperOS) 可能在开机后多次结束插件进程, 实测到点时系统仍会拉起插件并按时响铃.

### ColorOS 的自动启动

ColorOS (OPPO, 一加, realme) 有两套互相独立的开关:

- 应用详情页中的 "允许自启动", "关联启动" 与 "后台活动".
- 设置 > 应用 > "自动启动" 列表.

只打开前者不够. "自动启动" 列表中 3-Chime Alarm 关闭时, 插件进程一旦被清理 (例如在最近任务中被划掉), 到点的闹钟广播会被系统拦下, 闹钟不响. 两处都要为 3-Chime Alarm 打开; 使用 [alarms.bind](#m-bind) 登记脚本时, 两处也要为 AutoJs6 打开, 否则 AutoJs6 被清理后无法被闹钟事件拉起. 插件权限页在 ColorOS 上有 "自动启动列表" 一行: 该列表页需要系统权限, 应用不能直接打开它, 因此点按后打开系统设置, 再进入 应用 > 自动启动. 实测设备为一加 OPD2413 (ColorOS 15.0.1.801).

此外:

- 在最近任务中锁定插件可避免被误划掉, 但不能代替 "自动启动" 列表.
- 不方便打开 "自动启动" 时, 可以在插件设置页打开 "保持后台运行" (默认关闭): 有启用的闹钟时, 插件保持一个最低重要性通知的前台服务, 进程不会被后台清理, 闹钟照常响铃, 耗电略有增加. 没有启用的闹钟时该服务自动停止.

## 事件

| 事件 | 时机 | 专有字段 |
| --- | --- | --- |
| `ring` | 开始发声, 包括贪睡后再响, 以及排队后开始发声 | `snoozeCount`, `challenge` |
| `snooze` | 贪睡 | `by`, `minutes`, `snoozeCount` |
| `dismiss` | 关闭; 正在响, 排队或贪睡中的闹钟被删除或禁用时也以 `dismiss` 结束这一轮 | `by`, `challenge` |
| `silence` | 无人处理, 响满 `autoSilenceMinutes` 后自动停止 | `ringMillis` |
| `miss` | 错过触发时刻且超过 5 分钟的补响窗口 | `reason` |
| `skip` | 这一次不响 | `reason`, `detail` |
| `change` | 闹钟被新建, 修改或删除 (任何来源) | `action`, `source` |
| `beforeRing` | 响铃之前 (默认提前 60 秒), 由脚本决定这一次响不响以及怎么响, 见 [响铃前决定](#响铃前决定); 需要插件 1.2.0 及以上版本 | `deadline`, 方法 `skip` 与 `ring` |

各字段见 [AlarmEvent](#alarmevent). 补充说明:

- `dismiss` 的 `by` 为 `'user'` (插件界面, 通知或系统时钟 Intent), `'script'`, `'tool'` (插件工具) 或 `'challenge'` (关闭挑战). `ring` 与 `dismiss` 的 `challenge` 见 [关闭挑战](#关闭挑战) (插件 1.3.0 起).
- `skip` 的 `reason` 为 `'skipNext'` (见 [alarms.skipNext](#m-skipnext)), `'holiday'` (被闹钟的节假日过滤去掉, 见 [HolidayFilter](#holidayfilter)) 或 `'script'` (`beforeRing` 中有脚本决定跳过, `detail` 为它给出的原因); 后两者需要插件 1.2.0 及以上版本. 被节假日过滤去掉的那一次不发 `beforeRing`; 本来就不响的日子 (`'only'` 模式的非节假日, `'workdays'` 模式的周末) 不发 `skip`.
- `change` 由任何来源的新建, 修改与删除触发 (脚本, 插件界面, 插件工具, 系统时钟 Intent). 没有实际改变的调用不发 `change`; 一次性闹钟响过后被插件自动禁用时也不发. `action` 为 `'remove'` 的事件带闹钟被删除前的 `label`.
- 插件 1.1.0 及更早版本不提供 `beforeRing`: 监听或登记该事件抛出 `PLUGIN_INCOMPATIBLE`, 消息提示把 3-Chime Alarm 升级到 1.2.0 或更高版本.
- 计时器 (插件 1.1.0 起) 与闹钟走同一条响铃路径, 也会排队, 但只发出 `ring`, `snooze`, `dismiss` 与 `silence`: 事件的 `kind` 为 `'timer'`, `alarmId` 为计时器 ID, `scheduledAt` 为到点的时刻. 计时器没有 `change`, `miss`, `skip` 与 `beforeRing` 事件, 见 [计时器](#p-timers).

`occurrence` 标识 "一轮响铃", 是插件生成的不透明字符串:

- 同一次计划响铃的 `skip`, `miss` 与第一次 `ring` 共用一个值.
- 贪睡后再响是新的一轮, 有新的值, 其 `scheduledAt` 为贪睡结束的时刻; `snooze`, `dismiss` 与 `silence` 带它们所结束那一轮的值.
- 每个 `change` 事件有自己的值.

## 脚本联动

有两种方式让脚本对闹钟事件作出反应, 两者互不依赖, 既登记又在监听的脚本两种都会收到:

- 实时监听: [alarms.on](#m-on) 与 [alarms.once](#m-once). 监听期间脚本保持运行, 事件在脚本线程上回调, 适合常驻脚本.
- 登记脚本: [alarms.bind](#m-bind) 把脚本文件登记到某个闹钟的事件上. 事件发生时 AutoJs6 启动该脚本, 即使它当时没有运行; AutoJs6 进程被系统回收后也会被插件的广播拉起. 绑定保存在 AutoJs6 中, 插件只知道哪些闹钟的哪些事件有绑定, 不知道脚本路径; 插件界面标出有绑定的闹钟, 用户可以在那里解除绑定.

被启动的脚本中, `engines.myEngine().execArgv.alarm` 是该事件的普通 JSON 对象 (形态见 [AlarmEvent](#alarmevent)), [alarms.currentEvent](#m-currentevent) 返回内容相同的对象; 事件为 `beforeRing` 时, `currentEvent()` 返回的对象另带 `skip` 与 `ring` 方法, 见 [响铃前决定](#响铃前决定).

```js
/* after-wake.js, 登记在闹钟的 dismiss 事件上. */
let e = alarms.currentEvent();
if (e !== null && e.type === 'dismiss') {
    toastLog(`${e.label} 已关闭 (${e.by})`);
}
```

登记的脚本按以下规则启动:

- 每个 (`occurrence`, 事件, 脚本) 只启动一次: 插件因进程重启重复发送的事件不会再次启动脚本; 贪睡后再响是新的一轮, 登记在 `ring` 上的脚本会再次启动. AutoJs6 只记住本进程最近 512 次启动.
- 脚本文件不存在时跳过并记一条日志.
- 设备开机后首次解锁之前, AutoJs6 不能运行脚本: 闹钟照常响铃, 登记的脚本不启动, 解锁后也不补启动.
- AutoJs6 被 "强行停止" 后, 系统不向它投递广播: 闹钟照常响铃, 登记的脚本不启动, 直到 AutoJs6 再次被打开. 进程只是被系统回收 (没有被强行停止) 时, 广播会拉起 AutoJs6 并启动脚本.
- 插件不重试也不排队, 以上情形中错过的启动不会补上. 原因记在插件日志中 (`adb logcat -s ChimeTrigger`): `locked` 表示设备尚未解锁, `unavailable` 表示 AutoJs6 未安装, 被强行停止, 被禁用或版本过低.

删除闹钟时:

- 无论由谁删除 (包括本脚本调用 [alarms.remove](#m-remove)), 登记在该闹钟 `change` 事件上的脚本都会以 `action` 为 `'remove'` 的事件启动一次, 然后 AutoJs6 删除该闹钟的全部绑定.
- [alarms.remove](#m-remove) 返回 `true` 后, [alarms.bindings](#m-bindings) 不再列出该闹钟的绑定. 插件的删除广播 10 秒内没有到达时 (例如插件进程被结束), AutoJs6 自行删除这些绑定, 此时 `change` 脚本不会启动.

计时器的绑定 (插件 1.1.0 起):

- [alarms.bind](#m-bind) 与 [Timer](#timer) 的 `bind` 接受计时器 ID, 事件只能是 `ring`, `snooze`, `dismiss` 与 `silence`, 写其他事件或 `leadSeconds` 抛出 `INVALID_OPTIONS`.
- 计时器被关闭 (`dismiss`) 或自动停止 (`silence`) 后即被删除: 登记在该事件上的脚本先启动, 然后 AutoJs6 删除该计时器的全部绑定.
- [timers.cancel](#m-timerscancel) 返回 `true` 后, [alarms.bindings](#m-bindings) 不再列出该计时器的绑定; 正在响或贪睡中的计时器先以 `dismiss` 结束, 登记在 `dismiss` 上的脚本照常启动. 插件的结束广播 10 秒内没有到达时, AutoJs6 自行删除这些绑定.

## 响铃前决定

插件 1.2.0 起, 闹钟可以在响铃之前先问脚本: 插件在应响时刻 (`scheduledAt`) 之前发出 `beforeRing` 事件, 提前量由 [BindOptions](#bindoptions) 的 `leadSeconds` 指定 (15 - 300 秒, 默认 60 秒); 脚本在截止时刻 (`deadline`, 默认为 `scheduledAt` 之前 5 秒) 之前调用事件的 `skip` 或 `ring` 作出决定. 计时器没有 `beforeRing`.

同一闹钟有多个含 `beforeRing` 的绑定时, 提前量取其中最小的 `leadSeconds` (没有写 `leadSeconds` 的绑定按 60 秒计), 每轮响铃只发出一次 `beforeRing`; 没有这样的绑定, 只有脚本实时监听 `beforeRing` 时, 提前量为 60 秒.

- 实时监听 `beforeRing` 的回调参数, 以及由 `beforeRing` 绑定启动的脚本中 [alarms.currentEvent](#m-currentevent) 的返回值, 带有 `skip(reason?)` 与 `ring(overrides?)` 两个方法. 它们不可枚举, 不出现在 `Object.keys` 与 `JSON.stringify` 的结果中. `execArgv.alarm` 是普通 JSON 对象, 没有这两个方法; 其他事件的对象也没有.
- `e.skip(reason?)`: 这一次不响. 插件发出 `skip` 事件, `reason` 为 `'script'`, `detail` 为给出的原因. `reason` 为字符串, 去掉首尾空白后至多 100 个字符, 超出抛出 `LIMIT_EXCEEDED`; 省略或为空字符串时不带原因.
- `e.ring(overrides?)`: 这一次照常响, 可以只为这一次改动 `label`, `sound`, `speak` 与 `vibrate`, 写法与范围同 [TimerOptions](#timeroptions) 的同名选项, 其他键抛出 `INVALID_OPTIONS`. 本地铃声文件先导入插件, 导入的时间计入截止时间. 省略 `overrides` 即明确表示照常响.
- 参数先检查, 错误时抛出 [AlarmError](#c-alarmerror), 不发出决定, 之后仍可再调用.
- 每个脚本对同一轮响铃 (`occurrence`) 只发出第一个决定: 发出时返回 `true`; 之后再调用 `skip` 或 `ring` 返回 `false`, 不再发出. 同一脚本中实时监听的回调参数与 `currentEvent()` 共用这条规则.
- 截止时刻及之后的调用返回 `false`, 不发出. 等待插件应答的时间 (至多 15 秒) 截到截止时刻为止, 到截止时刻仍未发出时同样返回 `false`. 其他失败 (例如插件进程退出) 抛出 `AlarmError`, 可以再试一次.
- 调用返回的 `true` 只表示插件已收到决定. 多个脚本作出决定时, 任何一个 `skip` 都让这一次不响; 没有 `skip` 时, 各个 `ring` 的改动按到达插件的顺序合并.

以下情形一律按闹钟原来的设置照常响铃:

- 到截止时刻仍没有脚本作出决定, 包括闹钟没有 `beforeRing` 的监听与绑定.
- AutoJs6 未安装, 被强行停止或被禁用, 或设备开机后尚未解锁, 登记的脚本无法启动.
- 脚本出错 (抛出异常) 或运行太久. AutoJs6 不在截止时刻停止脚本, 脚本出错时也不代为作出决定.
- 决定在截止时刻之后才到达插件.

```js
/* weather-brief.js, 登记在闹钟的 beforeRing 事件上: */
/* alarms.bind(id, './weather-brief.js', { events: ['beforeRing'], leadSeconds: 120 }). */
let e = alarms.currentEvent();
if (e !== null && e.type === 'beforeRing') {
    /* weather.json 由其他脚本定时写入, 例如 { "dayOff": false, "text": "小雨", "high": 18 }. */
    let w = JSON.parse(files.read('./weather.json'));
    if (w.dayOff) {
        e.skip('今天休息');
    } else {
        e.ring({ speak: { text: `早上好, 今天${w.text}, 最高 ${w.high} 度`, mode: 'after' } });
    }
}
```

```js
alarms.on('beforeRing', (e) => {
    if (e.label === '起床' && files.exists('./rest-today.flag')) {
        console.log(e.skip('休息日') ? '已决定跳过' : '未发出');
    }
});
```

## 关闭挑战

插件 1.3.0 起, 闹钟可以要求先完成一项挑战才能关闭, 由 [AlarmOptions](#alarmoptions) 的 `dismiss` 设置 (成员见 [DismissOptions](#dismissoptions)). 无论哪种挑战, 闹钟总有两条出路, 不会一直响下去:

- 自动停止: 设置了挑战而省略 `autoSilenceMinutes` 时, 取插件设置页的默认值与 30 分钟中较大的一个; 显式写出的值仍为 `1..60` 分钟. 到时停止并发出 `silence` 事件, 响铃界面始终显示剩余时间.
- 紧急关闭: 响铃界面在前台 (包括在锁屏上) 时, 4 秒内连按 5 次音量键 (加或减都算) 立即关闭闹钟, `dismiss` 事件的 `by` 为 `'user'`. 挑战生效期间音量键只用于计数, 不调节音量. 可以在插件设置页关闭此功能 (默认打开).

需要 AutoJs6 6.8.1 及以上版本与插件 1.3.0 及以上版本; 在更早的插件上给出非 `null` 的 `dismiss` 抛出 `PLUGIN_INCOMPATIBLE`, `dismiss: null` (清除挑战) 不受影响. 计时器没有关闭挑战.

| 挑战 (`challenge`) | 关闭条件 | 选项 |
| --- | --- | --- |
| `'none'` | 普通关闭 (默认) | - |
| `'math'` | 依次答对算术题, 答错时保留原题 | `math.difficulty`: `1` 为两位数加减, `2` 为一位数乘两位数再加两位数, `3` 为两位数乘两位数再加减三位数 (默认 `2`); `math.count`: 题数 `1..20` (默认 `3`) |
| `'shake'` | 摇晃手机达到次数 | `shake.count`: `1..300` (默认 `30`); 拿稳或倾斜手机不计数, 一次猛甩只计一次 |
| `'type'` | 输入指定文字, 忽略大小写与首尾空白 | `type.text`: 至多 200 个字符; 省略时每一轮从插件内置的句子中按界面语言选一句 |
| `'script'` | 由脚本调用 [alarms.dismiss](#m-dismiss) 关闭, 见 [脚本条件](#脚本条件) | `script.fallback`: 脚本无法执行时改用的挑战, `'none'`, `'math'`, `'shake'` 或 `'type'` (默认 `'none'`) |

- `allowSnooze` (默认 `true`) 为 `false` 时, 响铃界面, 通知与系统时钟的 `snoozeAlarm` 都不能贪睡; 脚本的 [alarms.snooze](#m-snooze) 与插件工具不受限制. 贪睡后再响是新的一轮, 挑战从头开始.
- 挑战生效时, 通知的 "关闭" 按钮与系统时钟的 `dismissAlarm` 不直接关闭闹钟, 而是打开响铃界面的挑战.
- 脚本的 [alarms.dismiss](#m-dismiss) 与插件工具在任何挑战下都能直接关闭闹钟. 插件工具可以设置 `'none'`, `'math'`, `'shake'` 与 `'type'`, 不能设置 `'script'`.
- 各子选项与 `challenge` 的取值无关, 都会保存, 例如 `{ challenge: 'none', shake: { count: 10 } }` 合法, 以后只改 `challenge` 即可启用摇晃. 省略的子选项不保存在闹钟中, 响铃时由插件取上表的默认值.

事件与 [alarms.ringing](#m-ringing) 中的 `challenge` 为 "此刻生效的挑战": 通常是闹钟设置的挑战; `script` 条件退回之后为退回的挑战, 退回 `'none'` 时视为没有挑战. 没有挑战时, 事件中不存在 `challenge`, [Ringing](#ringing) 的 `challenge` 为 `null`.

- `ring` 事件 (包括贪睡后再响) 的 `challenge` 为这一轮开始时生效的挑战, 即闹钟设置的挑战.
- `snooze` 与 `silence` 事件不带 `challenge`.
- [Ringing](#ringing) 的 `challenge`: 正在发声的一轮为生效的挑战, 排队与贪睡中的为闹钟设置的挑战.
- `dismiss` 事件的 `by` 与 `challenge`:

| 关闭方式 | `by` | `challenge` |
| --- | --- | --- |
| 完成挑战 (包括 `script` 退回之后的挑战) | `'challenge'` | 完成的挑战 |
| 脚本调用 [alarms.dismiss](#m-dismiss) | `'script'` | 生效的挑战, 等待脚本期间为 `'script'` |
| 插件工具 | `'tool'` | 生效的挑战 |
| 紧急关闭 | `'user'` | 生效的挑战 |
| 没有挑战时的普通关闭 (包括 `script` 退回 `'none'` 之后) | `'user'` | 不存在 |

```js
/* 工作日 7:00, 依次答对 5 道难度 3 的算术题才能关闭, 不允许贪睡. */
alarms.add({
    time: '07:00',
    repeat: [1, 2, 3, 4, 5],
    label: '起床',
    dismiss: { challenge: 'math', math: { difficulty: 3, count: 5 }, allowSnooze: false },
});
```

### 脚本条件

`challenge` 为 `'script'` 时, 响铃界面没有关闭按钮, 显示 "等待脚本关闭", 由脚本调用 [alarms.dismiss](#m-dismiss) 关闭闹钟. 调用的可以是登记在该闹钟 `ring` 事件上的脚本 ([alarms.bind](#m-bind)), 也可以是其他任何脚本, 例如以 [alarms.on](#m-on) 实时监听 `ring` 的常驻脚本. 自动停止与紧急关闭照常可用.

脚本无法执行时, 插件把这一轮改为 `script.fallback` 的挑战 (`'none'` 即恢复普通关闭), 立即在响铃界面生效, 这一轮不再回到等待脚本. 只要还有脚本实时监听 `ring`, 插件就一直等待 (`locked` 除外); 最后一个监听者结束时再按下表判断:

| 原因 | 情形 |
| --- | --- |
| `locked` | 设备开机后尚未解锁, AutoJs6 不能运行脚本 |
| `noScript` | 该闹钟没有含 `ring` 的绑定, 也没有脚本实时监听 `ring` |
| `unavailable` | AutoJs6 未安装, 被强行停止, 被禁用或没有应答; AutoJs6 6.8.0 不支持查询脚本状态, 在 6.8.0 上约 5 秒后退回 |
| `launchFailed` | 登记在 `ring` 上的脚本都没能启动 (文件不存在或启动出错) |
| `ended` | 启动的脚本都已结束 (包括出错与被停止) 而闹钟仍在响; AutoJs6 进程在此期间被结束时同样如此 |

- 登记的脚本启动后, 插件每 5 秒向 AutoJs6 查询一次这一轮启动的脚本是否仍在运行, 所以脚本结束后至多约 5 秒退回. AutoJs6 不检查脚本是否调用了 `alarms.dismiss`, 脚本可以先做别的事, 满足条件后再关闭.
- 插件因进程重启接续同一轮时, 已经启动的脚本不会再次启动, 插件继续查询它们.
- 退回的原因记在插件日志中, 不出现在事件里.

```js
/* wake-task.js, 登记在闹钟的 ring 事件上: 用户打开指定的应用后才关闭闹钟. */
/* 闹钟: alarms.add({ time: '06:30', dismiss: { challenge: 'script', script: { fallback: 'math' } } }). */
let e = alarms.currentEvent();
if (e !== null && e.type === 'ring') {
    let until = Date.now() + 20 * 60 * 1000;
    while (Date.now() < until) {
        /* currentPackage 可能依赖无障碍服务, 获取失败时返回空字符串. */
        if (currentPackage() === 'com.example.reader') {
            alarms.dismiss(e.alarmId);
            break;
        }
        sleep(3000);
    }
    /* 脚本到此结束; 闹钟仍在响时, 插件改用算术题 (原因 ended). */
}
```

## [m] isAvailable

### alarms.isAvailable()

**`6.8.1`**

- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 当前是否有兼容, 已启用且已授权的闹钟插件应答

探测插件可用性, 不抛出插件错误. 返回 `true` 不表示插件已获得精确闹钟或通知权限. [alarms.system](#p-system) 不需要插件, 不受它影响.

## [m] capabilities

### alarms.capabilities()

**`6.8.1`**

- <ins>**returns**</ins> { [AlarmCapabilities](#alarmcapabilities) } - 插件版本, 功能, 权限状态与限制值

返回所选插件的版本, 契约版本, 已实现的功能, 当前权限状态与契约限制值. 插件不可用时抛出 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE`.

```js
let caps = alarms.capabilities();
console.log(caps.pluginVersionName, caps.features.join(', '));
if (!caps.permissions.exactAlarm) {
    alarms.openPlugin('permissions');
}
```

## [m] openPlugin

### alarms.openPlugin(page?)

**`6.8.1`**

- **[ page = `'alarms'` ]** { `'alarms'` | `'timers'` | `'stopwatch'` | `'permissions'` | `'settings'` } - 要打开的页面
- <ins>**returns**</ins> { [void](dataTypes#void) }

打开插件界面: `'alarms'` 为闹钟列表, `'timers'` 为计时器页, `'stopwatch'` 为秒表页, `'permissions'` 为权限页, `'settings'` 为设置页. 插件 1.0.x 没有计时器与秒表页面, `'timers'` 与 `'stopwatch'` 打开闹钟列表. 其他值抛出 `INVALID_OPTIONS`; 插件没有可打开的界面时抛出 `UNSUPPORTED`. 方法返回时界面不一定已经显示.

## [m] add

### alarms.add(options)

**`6.8.1`**

- **options** { [AlarmOptions](#alarmoptions) } - 闹钟选项
- <ins>**returns**</ins> { [Alarm](#alarm) } - 新闹钟的快照

新建闹钟, 来源记为 `'script'`, 并发出 `change` 事件 (`action` 为 `'add'`). `time` 与 `at` 必须给出其一.

- 只写 `time` 不写 `date` 时, 插件补上日期, 快照的 `date` 显示补上的日期: 重复闹钟从今天开始; 一次性闹钟取下一个到达该时刻的日子 (今天该时刻已过时为明天). 日期按闹钟的 `timeZone` 计算, 未设置时按设备时区. 之后修改时刻, 重复规则或时区而不写 `date` 时, 日期重新计算.
- `sound.source` 为本地文件路径时, AutoJs6 先把文件导入插件 (见 [SoundOptions](#soundoptions)), 再新建闹钟; 新建失败时, 已导入的铃声仍保留在插件中, 可再次使用.
- 会留下启用的闹钟而插件没有精确闹钟权限 (Android 12 - 12L) 时抛出 `PERMISSION_REQUIRED`; 可以先以 `enabled: false` 新建.
- 闹钟总数已达 300, 或启用的闹钟已达 200 时抛出 `LIMIT_EXCEEDED`.

```js
let a = alarms.add({
    time: '07:30',
    repeat: [1, 2, 3, 4, 5],
    label: '起床',
    sound: { source: 'default', volume: 0.8, rampSeconds: 30 },
    vibrate: [0, 500, 500, 500],
    snooze: { minutes: 9, max: 3 },
});
console.log(a.repeatText, new Date(a.nextTrigger));
```

## [m] get

### alarms.get(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- <ins>**returns**</ins> { [Alarm](#alarm) | [null](dataTypes#null) } - 闹钟快照, ID 不存在时为 `null`

## [m] list

### alarms.list(filter?)

**`6.8.1`**

- **[ filter ]** { [AlarmFilter](#alarmfilter) } - 筛选条件, 省略时列出全部
- <ins>**returns**</ins> { [Alarm](#alarm)[[]](dataTypes#array) } - 闹钟快照, 按创建顺序

```js
alarms.list({ source: 'user', enabled: true }).forEach((x) => {
    console.log(x.time, x.label, x.repeatText);
});
```

## [m] update

### alarms.update(id, patch)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- **patch** { [AlarmOptions](#alarmoptions) } - 要修改的选项
- <ins>**returns**</ins> { [Alarm](#alarm) } - 修改后的快照

修改闹钟, 最后修改来源记为 `'script'`, 有实际改变时发出 `change` 事件 (`action` 为 `'update'`). ID 不存在时抛出 `NOT_FOUND`. `patch` 的写法:

- 省略的键保持原值.
- 值为 `null` 的键清除该选项, 回到插件默认值. 可清除的有 `label`, `tag`, `repeat`, `exclude`, `timeZone`, `holidays`, `sound`, `speak`, `snooze`, `autoSilenceMinutes` 与 `dismiss`; `time`, `date`, `at`, `enabled` 与 `vibrate` 不能为 `null`.
- 分组 (`sound`, `speak`, `snooze`, `dismiss`, `holidays`) 只写部分成员时, 与已保存的分组合并; 分组中值为 `null` 的成员被删除.
- 写 `time` 时去掉已保存的 `at`, 保留 `date`. 写 `at` 时去掉已保存的 `time` 与 `date`; 重复闹钟改用 `at` 时, 必须在同一个 `patch` 中把 `repeat` 设为 `null`, 否则抛出 `INVALID_OPTIONS`.
- 写布尔值的 `vibrate` 时去掉已保存的振动节奏.
- 空的 `patch` 抛出 `INVALID_OPTIONS`.
- 修改时刻, 重复规则, 日期或时区后, 若 [skipNext](#m-skipnext) 跳过的那次不再是将来的一次响铃, 跳过自动取消, 不发 `skip` 事件.

```js
let a = alarms.get('a_xxxx');
if (a !== null) {
    a = alarms.update(a.id, { time: '06:45', snooze: { minutes: 5 } });
    console.log(a.time, a.snooze);
}
```

## [m] remove

### alarms.remove(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否删除了闹钟, ID 不存在时为 `false`

删除闹钟并发出 `change` 事件 (`action` 为 `'remove'`). 正在响, 排队或贪睡中的闹钟以 `dismiss` 事件 (`by` 为 `'script'`) 结束这一轮. 该闹钟的绑定随后被删除, 见 [脚本联动](#脚本联动).

## [m] setEnabled

### alarms.setEnabled(id, enabled)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- **enabled** { [boolean](dataTypes#boolean) } - 是否启用
- <ins>**returns**</ins> { [Alarm](#alarm) } - 修改后的快照

启用或禁用闹钟. ID 不存在时抛出 `NOT_FOUND`.

- 状态未变时原样返回快照, 不发 `change`.
- 禁用时同时取消待跳过的一次与正在进行的贪睡; 正在响, 排队或贪睡中的闹钟以 `dismiss` 事件 (`by` 为 `'script'`) 结束这一轮.
- 启用一个日期由插件补上的一次性闹钟, 而该时刻已过时, 日期改为下一个到达该时刻的日子.
- 启用时插件没有精确闹钟权限 (Android 12 - 12L) 抛出 `PERMISSION_REQUIRED`.

## [m] skipNext

### alarms.skipNext(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- <ins>**returns**</ins> { [Alarm](#alarm) } - 修改后的快照

跳过重复闹钟的下一次响铃: `skipping` 变为 `true`, `nextTrigger` 改为其后的一次; 到被跳过的时刻发出 `skip` 事件 (`reason` 为 `'skipNext'`). 一次性闹钟的 `skipNext` 等同于禁用. 对已禁用, 已在跳过或不会再响的闹钟原样返回. ID 不存在时抛出 `NOT_FOUND`.

## [m] cancelSkip

### alarms.cancelSkip(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- <ins>**returns**</ins> { [Alarm](#alarm) } - 修改后的快照

在被跳过的时刻到来之前撤销 [skipNext](#m-skipnext). 没有待跳过的一次时原样返回. ID 不存在时抛出 `NOT_FOUND`.

## [m] upcoming

### alarms.upcoming(count?, filter?)

**`6.8.1`**

- **[ count = `1` ]** { [number](dataTypes#number) } - 条数, 范围 `1..100`
- **[ filter ]** { [AlarmFilter](#alarmfilter) } - 筛选条件
- <ins>**returns**</ins> { [Occurrence](#occurrence)[[]](dataTypes#array) } - 接下来的响铃, 按时间顺序

列出全部已启用闹钟中接下来的 `count` 次响铃, 已计入跳过与排除的日期: 被 [skipNext](#m-skipnext) 跳过的那次不列出; 贪睡中的闹钟在贪睡结束的时刻列出; 同一时刻的按闹钟的创建顺序排列.

```js
alarms.upcoming(5).forEach((o) => {
    console.log(new Date(o.at).toLocaleString(), o.label);
});
```

## [m] preview

### alarms.preview(options, count?)

**`6.8.1`**

- **options** { [AlarmOptions](#alarmoptions) } - 闹钟选项
- **[ count = `10` ]** { [number](dataTypes#number) } - 条数, 范围 `1..366`
- <ins>**returns**</ins> { [number](dataTypes#number)[[]](dataTypes#array) } - 接下来的响铃时刻 (时间戳)

不保存闹钟, 只按选项推算晚于现在的 `count` 次响铃时刻, 用于检验重复规则. 选项的检查与 [add](#m-add) 相同, 省略的 `date` 同样补为今天或下一个到达该时刻的日子; 本地铃声文件只检查不导入. 不会再响的规则返回空数组.

```js
alarms.preview({ time: '18:00', repeat: 'FREQ=MONTHLY;BYDAY=-1FR' }, 3).forEach((t) => {
    console.log(new Date(t).toLocaleString());
});
```

## [m] ringing

### alarms.ringing()

**`6.8.1`**

- <ins>**returns**</ins> { [Ringing](#ringing)[[]](dataTypes#array) } - 正在响铃的闹钟与计时器

依次列出正在发声的, 排队等待的与贪睡中的闹钟, 计时器 (插件 1.1.0 起) 也在其中, `kind` 为 `'timer'`. 没有时返回空数组.

## [m] dismiss

### alarms.dismiss(id?)

**`6.8.1`**

- **[ id ]** { [string](dataTypes#string) } - 闹钟或计时器 ID, 省略时处理全部
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否关闭了至少一个闹钟或计时器

关闭响铃, 发出 `dismiss` 事件 (`by` 为 `'script'`). 指定 `id` 时结束该闹钟这一轮 (发声, 排队或贪睡中); 省略时关闭全部正在发声与排队的闹钟, 并结束全部贪睡. 没有匹配的闹钟时返回 `false`. 一次性闹钟这一轮结束后自动禁用. 设置了 [关闭挑战](#关闭挑战) 的闹钟同样直接关闭, 事件的 `challenge` 为此刻生效的挑战; `challenge` 为 `'script'` 的闹钟正是由本方法关闭. 计时器 (插件 1.1.0 起) 同样处理, 关闭后即被删除.

## [m] snooze

### alarms.snooze(id?, minutes?)

**`6.8.1`**

- **[ id ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 闹钟 ID, 省略或为 `null` 时处理全部正在发声与排队的闹钟
- **[ minutes ]** { [number](dataTypes#number) } - 贪睡分钟数, 范围 `1..60`, 默认为闹钟的 `snooze.minutes`, 闹钟未设置时为插件设置中的默认值
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否让至少一个闹钟进入贪睡

停止发声, `minutes` 分钟后再响 (新的一轮), 发出 `snooze` 事件 (`by` 为 `'script'`). 以下情形不贪睡: 闹钟关闭了贪睡 (`snooze: false`), 贪睡次数已达 `max`, 已在贪睡中, 或插件没有精确闹钟权限而无法排程. 关闭挑战的 `allowSnooze: false` 只限制响铃界面, 通知与系统时钟 Intent, 不限制本方法. 没有闹钟进入贪睡时返回 `false`. 计时器 (插件 1.1.0 起) 同样可以贪睡, 它没有自己的贪睡选项, `minutes` 的默认值与每轮的次数上限取插件设置页的默认值.

```js
/* 让全部正在响的闹钟 5 分钟后再响. */
alarms.snooze(null, 5);
```

## [m] on

### alarms.on(event, listener)

**`6.8.1`**

- **event** { [AlarmEventName](#alarmevent) } - 事件名, 见 [事件](#事件)
- **listener** { [Function](dataTypes#function) } - 回调, 参数为 [AlarmEvent](#alarmevent)
- <ins>**returns**</ins> { [AlarmSubscription](#alarmsubscription) } - 订阅句柄

监听闹钟事件. 不限于本脚本建的闹钟, 用户与其他来源的闹钟同样触发.

- 第一个监听器在插件处登记完成后才返回, 因此插件不可用时立即抛出 `PLUGIN_UNAVAILABLE`, `PLUGIN_DISABLED` 或 `PLUGIN_INCOMPATIBLE`.
- 回调在脚本线程上依次执行. 有监听器期间脚本保持运行; 用句柄的 `off()`, [alarms.off](#m-off) 注销, 或在脚本结束时自动注销.
- 插件进程退出后, AutoJs6 在 1, 5 与 30 秒后, 以及下一次成功调用插件之后重新登记.
- 未知事件名抛出 `INVALID_OPTIONS`; 插件 1.1.0 及更早版本上监听 `beforeRing` 抛出 `PLUGIN_INCOMPATIBLE`, 消息提示升级到 1.2.0 或更高版本.
- `beforeRing` 回调的参数带 `skip` 与 `ring` 方法, 见 [响铃前决定](#响铃前决定).

```js
alarms.on('ring', (e) => {
    console.log(`${e.label} 响了, 已贪睡 ${e.snoozeCount} 次`);
});
let sub = alarms.on('change', (e) => console.log(e.action, e.alarmId, e.source));
setTimeout(() => sub.off(), 60 * 60 * 1000);
```

## [m] once

### alarms.once(event, listener)

**`6.8.1`**

- **event** { [AlarmEventName](#alarmevent) } - 事件名
- **listener** { [Function](dataTypes#function) } - 回调, 参数为 [AlarmEvent](#alarmevent)
- <ins>**returns**</ins> { [AlarmSubscription](#alarmsubscription) } - 订阅句柄

同 [alarms.on](#m-on), 但回调只执行一次, 之后自动注销.

```js
alarms.once('dismiss', (e) => toastLog(`${e.label} 已关闭`));
```

## [m] off

### alarms.off()

**`6.8.1`** **`Overload 1/4`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

移除本脚本的全部闹钟事件监听器. 最后一个监听器移除后脚本可以正常结束.

### alarms.off(event)

**`6.8.1`** **`Overload 2/4`**

- **event** { [AlarmEventName](#alarmevent) } - 事件名
- <ins>**returns**</ins> { [void](dataTypes#void) }

移除本脚本中该事件的全部监听器.

### alarms.off(listener)

**`6.8.1`** **`Overload 3/4`**

- **listener** { [Function](dataTypes#function) } - 监听器
- <ins>**returns**</ins> { [void](dataTypes#void) }

移除以该函数登记的全部监听器, 不论事件.

### alarms.off(event, listener)

**`6.8.1`** **`Overload 4/4`**

- **event** { [AlarmEventName](#alarmevent) } - 事件名
- **listener** { [Function](dataTypes#function) } - 监听器
- <ins>**returns**</ins> { [void](dataTypes#void) }

移除该事件上以该函数登记的监听器.

## [m] currentEvent

### alarms.currentEvent()

**`6.8.1`**

- <ins>**returns**</ins> { [AlarmEvent](#alarmevent) | [null](dataTypes#null) } - 启动本脚本的闹钟事件, 不是由闹钟事件启动时为 `null`

返回本脚本被 [alarms.bind](#m-bind) 的绑定启动时携带的事件, 内容与 `engines.myEngine().execArgv.alarm` 相同. 事件为 `beforeRing` 时, 返回的对象另带不可枚举的 `skip` 与 `ring` 方法 (见 [响铃前决定](#响铃前决定)), 其他事件为普通对象. 本方法不需要插件, 不调用插件.

## [m] bind

### alarms.bind(id, script, options?)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟或计时器 ID
- **script** { [string](dataTypes#string) } - 脚本路径, 相对路径按当前脚本的工作目录解析
- **[ options ]** { [BindOptions](#bindoptions) } - 登记选项
- <ins>**returns**</ins> { [Binding](#binding) } - 保存的绑定

把脚本登记到闹钟的事件上, 事件发生时 AutoJs6 启动该脚本, 规则见 [脚本联动](#脚本联动).

- 事件默认为 `['ring']`.
- 同一闹钟可以登记至多 5 个脚本, 第 6 个抛出 `LIMIT_EXCEEDED`. 再次登记同一脚本时替换它的事件与选项.
- 插件不认识该闹钟时抛出 `NOT_FOUND`, 不保存绑定.
- 计时器 ID (以 `t_` 开头) 需要插件 1.1.0 及以上版本, 事件只能是 `ring`, `snooze`, `dismiss` 与 `silence`, 见 [脚本联动](#脚本联动).
- 事件含 `beforeRing` 时需要插件 1.2.0 及以上版本, 更早的插件抛出 `PLUGIN_INCOMPATIBLE`; 提前量用 `leadSeconds` 指定, 被启动的脚本用 [alarms.currentEvent](#m-currentevent) 取得事件并作出决定, 见 [响铃前决定](#响铃前决定).
- 不检查脚本文件是否存在 (文件可以稍后再写入); 事件发生时文件不存在则跳过.
- 登记之后, 闹钟快照的 `hasBindings` 为 `true`.

```js
let a = alarms.add({ time: '07:30', repeat: [1, 2, 3, 4, 5], label: '起床' });
a.bind('./after-wake.js', { events: ['dismiss'] });
```

## [m] unbind

### alarms.unbind(id, script?)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 闹钟 ID
- **[ script ]** { [string](dataTypes#string) } - 脚本路径, 省略时解除该闹钟的全部绑定
- <ins>**returns**</ins> { [number](dataTypes#number) } - 解除的绑定数

解除绑定. 不需要插件.

## [m] bindings

### alarms.bindings(id?)

**`6.8.1`**

- **[ id ]** { [string](dataTypes#string) } - 闹钟 ID, 省略时列出全部绑定
- <ins>**returns**</ins> { [Binding](#binding)[[]](dataTypes#array) } - 绑定

列出 AutoJs6 保存的绑定. 不需要插件.

## [p+] timers

插件的计时器 (倒计时), 需要插件 1.1.0 及以上版本 (功能 `timers`), 插件 1.0.x 上调用抛出 `PLUGIN_INCOMPATIBLE`. 脚本操作的计时器就是插件计时器页中的那些: 脚本可以操作用户建的计时器, 用户也能在插件中暂停, 加时或取消脚本建的计时器.

- 至多同时存在 20 个计时器, 每个处于 `'running'` (运行中), `'paused'` (已暂停) 或 `'ringing'` (响铃中, 包括贪睡中) 状态. 运行中的计时器有一条常驻的倒计时通知, 可以在通知上暂停, 加 1 分钟或取消.
- 到点时计时器与闹钟走同一条响铃路径 (排队, 贪睡, 自动停止, 响铃界面), 发出 `kind` 为 `'timer'` 的 `ring` 事件, 见 [事件](#事件). 计时器被关闭 (`dismiss`) 或自动停止 (`silence`) 后即被删除.
- 响铃中 (包括贪睡中) 的计时器只能关闭, 贪睡或取消: 对它调用 [pause](#m-timerspause), [resume](#m-timersresume), [addTime](#m-timersaddtime) 或 [reset](#m-timersreset) 抛出 `INVALID_OPTIONS`.
- ID 不存在时, [get](#m-timersget) 返回 `null`, [cancel](#m-timerscancel) 返回 `false`, 其他方法抛出 `NOT_FOUND`.

时长 (`duration` 与 `millis`) 接受两种写法:

- 整数毫秒, 如 `90000`.
- 由整数小时 (`h`), 分钟 (`m`) 与秒 (`s`) 组成的字符串, 每个单位至多出现一次且按此顺序, 不分大小写, 可以有空格, 如 `'25m'`, `'1h30m'`, `'90s'`, `'1h 30m 15s'`. 小数 (`'1.5h'`), 不带单位的数字串 (`'90'`) 与其他单位 (`'1d'`) 抛出 `INVALID_OPTIONS`.

计时器的时长与剩余时间都必须在 1 秒至 100 小时 (`1000..360000000` 毫秒) 之内.

计时与重启:

- 计时器按开机时长时钟计时, 同一次开机内改动系统时间或时区不影响剩余时间.
- 设备重启后, 运行中的计时器按关机前记录的到点时刻 (墙上时间) 恢复, 关机期间计入. 开机时的系统时钟与关机前不完全一致, 跨重启的计时器因此会早响或晚响这一误差 (通常几秒), 开机后的网络校时不会纠正它. 没有经过重启的计时器不受影响.
- 恢复时 (重启后, 或插件进程不在而错过了到点) 已过到点不超过 5 分钟的计时器补响, `ring` 事件的 `scheduledAt` 为原来的到点时刻; 超过 5 分钟的不响, 插件留一条错过计时器的通知后删除它, 不发出事件, 它的绑定随之删除.
- 已暂停的计时器剩余时间不变.

```js
let t = alarms.timers.start('25m', { label: '番茄钟' });
alarms.once('ring', (e) => {
    if (e.kind === 'timer' && e.alarmId === t.id) toastLog(`${e.label} 时间到`);
});
```

## [m] timers.start

### alarms.timers.start(duration, options?)

**`6.8.1`**

- **duration** { [number](dataTypes#number) | [string](dataTypes#string) } - 时长, 整数毫秒或 `'25m'` 这样的字符串, 范围 1 秒至 100 小时, 见 [计时器](#p-timers)
- **[ options ]** { [TimerOptions](#timeroptions) } - 计时器选项
- <ins>**returns**</ins> { [Timer](#timer) } - 新计时器的快照

新建计时器并立即开始计时.

- 已有 20 个计时器时抛出 `LIMIT_EXCEEDED`.
- 插件没有精确闹钟权限 (Android 12 - 12L) 时抛出 `PERMISSION_REQUIRED`.
- `sound.source` 为本地文件路径时, AutoJs6 先确认插件提供计时器功能, 再把文件导入插件 (见 [SoundOptions](#soundoptions)), 然后新建计时器.

```js
let t = alarms.timers.start('1h 30m', { label: '烤箱', autoSilenceMinutes: 3 });
console.log(t.id, t.state, new Date(t.endsAt).toLocaleTimeString());
```

## [m] timers.get

### alarms.timers.get(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- <ins>**returns**</ins> { [Timer](#timer) | [null](dataTypes#null) } - 计时器快照, ID 不存在时为 `null`

## [m] timers.list

### alarms.timers.list()

**`6.8.1`**

- <ins>**returns**</ins> { [Timer](#timer)[[]](dataTypes#array) } - 全部计时器的快照, 按开始的先后排列

```js
alarms.timers.list().forEach((t) => {
    console.log(t.label, t.state, Math.round(t.remainingMillis / 1000));
});
```

## [m] timers.pause

### alarms.timers.pause(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- <ins>**returns**</ins> { [Timer](#timer) } - 修改后的快照

暂停运行中的计时器, 保留剩余时间. 已暂停的计时器原样返回.

## [m] timers.resume

### alarms.timers.resume(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- <ins>**returns**</ins> { [Timer](#timer) } - 修改后的快照

从剩余时间继续计时. 运行中的计时器原样返回. 插件没有精确闹钟权限 (Android 12 - 12L) 时抛出 `PERMISSION_REQUIRED`.

## [m] timers.addTime

### alarms.timers.addTime(id, millis)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- **millis** { [number](dataTypes#number) | [string](dataTypes#string) } - 增加的时间, 写法同时长; 可以为负 (如 `-60000` 或 `'-1m'`), 即减少
- <ins>**returns**</ins> { [Timer](#timer) } - 修改后的快照

增减计时器的剩余时间, 运行中与已暂停的计时器都可以. `durationMillis` (开始时长) 不变, [reset](#m-timersreset) 仍回到它. 增减后的剩余时间必须在 1 秒至 100 小时之内, 否则抛出 `INVALID_OPTIONS`, 计时器不变 (不会截到范围的边界).

```js
let t = alarms.timers.list().find((x) => x.label === '烤箱');
if (t !== undefined && t.state !== 'ringing') {
    t = t.addTime('5m');
    console.log(Math.round(t.remainingMillis / 1000));
}
```

## [m] timers.reset

### alarms.timers.reset(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- <ins>**returns**</ins> { [Timer](#timer) } - 修改后的快照

把剩余时间恢复为开始时长 (`durationMillis`) 并暂停, 不会自动重新开始; 需要时再调用 [resume](#m-timersresume).

## [m] timers.cancel

### alarms.timers.cancel(id)

**`6.8.1`**

- **id** { [string](dataTypes#string) } - 计时器 ID
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否删除了计时器, ID 不存在时为 `false`

删除计时器. 正在响或贪睡中的计时器先以 `dismiss` 事件 (`by` 为 `'script'`) 结束这一轮, 再被删除. 计时器的绑定随后被删除, 见 [脚本联动](#脚本联动).

## [p+] stopwatch

插件唯一的秒表, 需要插件 1.1.0 及以上版本 (功能 `stopwatch`), 插件 1.0.x 上调用抛出 `PLUGIN_INCOMPATIBLE`. 脚本操作的秒表就是插件秒表页中的那一个, 脚本与用户的操作互相可见.

- 秒表处于 `'idle'` (未开始或已重置), `'running'` (运行中) 或 `'paused'` (已暂停) 状态. 除 [lap](#m-stopwatchlap) 外的方法都返回 [StopwatchState](#stopwatchstate), 即调用时刻的状态, 不会自动更新.
- 秒表按开机时长时钟计时, 改动系统时间不影响已计时间.
- 设备重启后, 运行中的秒表转为暂停, 已计时间算到本次开机为止. 插件得不到关机的确切时刻, 关机期间因此会多计一些 (通常不到 1 分钟); 重启前改动过系统时间也不会让已计时间倒退. 已暂停与 `'idle'` 的秒表不受重启影响.
- 运行中的秒表有一条常驻通知, 可以在插件设置页关闭 (默认打开).

```js
alarms.stopwatch.start();
sleep(1500);
let lap = alarms.stopwatch.lap();
console.log(lap.index, lap.lapMillis, lap.totalMillis);
let s = alarms.stopwatch.pause();
console.log(s.state, s.elapsedMillis, s.laps.length);
```

## [m] stopwatch.state

### alarms.stopwatch.state()

**`6.8.1`**

- <ins>**returns**</ins> { [StopwatchState](#stopwatchstate) } - 秒表当前的状态

## [m] stopwatch.start

### alarms.stopwatch.start()

**`6.8.1`**

- <ins>**returns**</ins> { [StopwatchState](#stopwatchstate) } - 修改后的状态

开始计时: `'idle'` 的秒表从 0 开始, 已暂停的从暂停处继续 (同 [resume](#m-stopwatchresume)). 运行中时原样返回.

## [m] stopwatch.pause

### alarms.stopwatch.pause()

**`6.8.1`**

- <ins>**returns**</ins> { [StopwatchState](#stopwatchstate) } - 修改后的状态

暂停计时. 不在运行中时原样返回.

## [m] stopwatch.resume

### alarms.stopwatch.resume()

**`6.8.1`**

- <ins>**returns**</ins> { [StopwatchState](#stopwatchstate) } - 修改后的状态

从暂停处继续计时, 与 [start](#m-stopwatchstart) 相同. 运行中时原样返回.

## [m] stopwatch.lap

### alarms.stopwatch.lap()

**`6.8.1`**

- <ins>**returns**</ins> { [Lap](#lap) } - 新记的一圈

为运行中的秒表记一圈. 秒表不在运行中时抛出 `INVALID_OPTIONS`; 已记 100 圈时抛出 `LIMIT_EXCEEDED`.

## [m] stopwatch.reset

### alarms.stopwatch.reset()

**`6.8.1`**

- <ins>**returns**</ins> { [StopwatchState](#stopwatchstate) } - 修改后的状态

停止计时, 已计时间归零并清除全部计圈, 秒表回到 `'idle'`.

## [p+] holidays

插件内置的节假日数据, 需要插件 1.2.0 及以上版本 (功能 `holidays`), 在更早的插件上调用抛出 `PLUGIN_INCOMPATIBLE`, 消息提示把 3-Chime Alarm 升级到 1.2.0 或更高版本. 闹钟的节假日过滤 ([HolidayFilter](#holidayfilter)) 使用同一份数据.

- 数据由开源节假日数据集生成, 覆盖二百多个国家与地区及部分下级地区 (省, 州等). 插件内置发布时的数据快照并定期检查更新, 也可以用 [refresh](#m-holidaysrefresh) 立即检查; 来源, 版本与生成时间见 [info](#m-holidaysinfo), 各地区的数据年份见 [regions](#m-holidaysregions). 数据更新后, 插件按新数据重新排程闹钟.
- 节假日与补班日 (调休上班的日子) 是否准确, 完全取决于上游数据: 插件与 AutoJs6 不核对, 也不修正这些数据. 对准确性要求高时, 可以用 [list](#m-holidayslist) 检查当年的安排.
- 推算年份: 对有补班日的地区, 官方尚未公布安排的年份 (例如中国大陆通常在前一年年底公布次年的放假安排) 由数据集按规则推算. 推算年份照常用于判定与闹钟过滤, 但可能缺少调休与补班, 节日名称也可能带 "(estimated)" 后缀; 插件在 [capabilities](#m-capabilities) 的 `warnings` 中提示哪些地区从哪一年起是推算的.
- 闹钟的节假日过滤遇到完全没有数据的年份时, 该年只按星期规则响铃, 不会因为缺少数据而不响, `warnings` 中同样给出提示.

地区与日期参数的写法:

- 地区 (`region`) 为 ISO 3166-1 两位字母代码, 不分大小写, 如 `'CN'`, `'JP'`; 可以用 `-` 接节假日数据中的下级地区代码, 如 `'US-CA'`. 下级地区代码沿用数据的写法, 有些不是 ISO 代码, 可能含空格或非 ASCII 字符 (如 `'AU-NSW Western'`). AutoJs6 去掉首尾空白并把国家代码转为大写, 下级地区代码保持原样. 省略或为 `null` 时使用插件设置中的默认地区 (首次按系统区域推断). 格式错误抛出 `INVALID_OPTIONS`, 没有数据的地区抛出 `HOLIDAY_DATA_MISSING`.
- 日期 (`date`) 为 `'YYYY-MM-DD'` 字符串, [Date](dataTypes#date) 或时间戳, Date 与时间戳按设备时区取日期; 省略或为 `null` 时为设备时区的今天. 不存在的日期 (如 `'2026-02-30'`) 抛出 `INVALID_OPTIONS`.

```js
let region = 'CN';
if (alarms.holidays.isWorkday(new Date(), region)) {
    toastLog('今天上班');
}
```

## [m] holidays.regions

### alarms.holidays.regions()

**`6.8.1`**

- <ins>**returns**</ins> { [HolidayRegion](#holidayregion)[[]](dataTypes#array) } - 有节假日数据的国家与地区

列出节假日数据覆盖的国家与地区, 以及各自的数据年份与是否含补班日. 插件给出的其他字段原样保留.

```js
alarms.holidays.regions()
    .filter((r) => r.hasMakeupWorkdays)
    .forEach((r) => console.log(r.code, r.name, r.years.join(' - ')));
```

## [m] holidays.isHoliday

### alarms.holidays.isHoliday(date?, region?)

**`6.8.1`**

- **[ date ]** { [string](dataTypes#string) | [Date](dataTypes#date) | [number](dataTypes#number) | [null](dataTypes#null) } - 日期, 省略或为 `null` 时为今天
- **[ region ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 地区, 省略或为 `null` 时用插件的默认地区
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 该日是否为该地区的节假日

判断某天是否为节假日数据中的节假日. 普通的周末本身不算节假日, 补班日也不是节假日.

```js
console.log(alarms.holidays.isHoliday('2026-10-01', 'CN'));
```

## [m] holidays.isWorkday

### alarms.holidays.isWorkday(date?, region?)

**`6.8.1`**

- **[ date ]** { [string](dataTypes#string) | [Date](dataTypes#date) | [number](dataTypes#number) | [null](dataTypes#null) } - 日期, 省略或为 `null` 时为今天
- **[ region ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 地区, 省略或为 `null` 时用插件的默认地区
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 该日是否为该地区的工作日

判断某天是否为工作日. 工作日指不在该地区的周末且不是节假日的日子, 加上补班日. 周末按数据确定: 部分地区的周末不是星期六与星期日, 也可能随年份或下级地区变化. 与 [HolidayFilter](#holidayfilter) 的 `'workdays'` 使用同一规则.

```js
if (!alarms.holidays.isWorkday()) {
    console.log('今天在默认地区不用上班');
}
```

## [m] holidays.list

### alarms.holidays.list(region, year)

**`6.8.1`**

- **region** { [string](dataTypes#string) | [null](dataTypes#null) } - 地区, 为 `null` 时用插件的默认地区
- **year** { [number](dataTypes#number) } - 年份, 整数 `1..9999`
- <ins>**returns**</ins> { [HolidayEntry](#holidayentry)[[]](dataTypes#array) } - 该年的节假日与补班日

列出某地区一年中的节假日 (`type` 为 `'holiday'`) 与补班日 (`type` 为 `'workday'`). 两个参数都必须写, 要用默认地区时把 `region` 写为 `null`.

```js
alarms.holidays.list('CN', 2026).forEach((x) => {
    console.log(x.date, x.type === 'workday' ? '补班' : '放假', x.name);
});
```

## [m] holidays.info

### alarms.holidays.info()

**`6.8.1`**

- <ins>**returns**</ins> { [HolidayInfo](#holidayinfo) | [null](dataTypes#null) } - 插件当前使用的节假日数据, 插件还没有数据时为 `null`

返回插件当前使用的节假日数据的版本, 来源与生成时间. 不访问网络. 结果的 `version` 与 [capabilities](#m-capabilities) 返回的 `holidayDataVersion` 二者相同.

## [m] holidays.refresh

### alarms.holidays.refresh()

**`6.8.1`**

- <ins>**returns**</ins> { [HolidayInfo](#holidayinfo) | [null](dataTypes#null) } - 刷新后插件使用的节假日数据

立即让插件检查并下载节假日数据的更新, 阻塞到完成为止, 至多 120 秒, 超时抛出 `TIMEOUT`. 失败时抛出 [AlarmError](#c-alarmerror); 刷新中插件进程退出时抛出 `SESSION_CLOSED`. 不想阻塞脚本线程时用 [refreshAsync](#m-holidaysrefreshasync).

## [m] holidays.refreshAsync

### alarms.holidays.refreshAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为刷新后的 [HolidayInfo](#holidayinfo) 或 `null`

[refresh](#m-holidaysrefresh) 的 Promise 形式, 不阻塞脚本线程. 失败与参数错误都以 [AlarmError](#c-alarmerror) 拒绝. 脚本结束时取消尚未完成的刷新.

```js
alarms.holidays.refreshAsync()
    .then((info) => console.log('节假日数据', info === null ? '无' : info.version))
    .catch((e) => console.warn(e.code, e.message));
```

## [p+] ringtones

插件可用的铃声: 系统闹钟铃声与导入插件的铃声. 列出的 `uri` 可用作 [SoundOptions](#soundoptions) 的 `source`.

## [m] ringtones.list

### alarms.ringtones.list()

**`6.8.1`**

- <ins>**returns**</ins> { [Ringtone](#ringtone)[[]](dataTypes#array) } - 铃声

先列出系统闹钟铃声 (`RingtoneManager.TYPE_ALARM`, 系统默认闹钟铃声标为 `default`), 再按导入时间列出导入的铃声, 合计至多 500 个.

```js
alarms.ringtones.list().forEach((r) => console.log(r.title, r.source, r.uri));
```

## [m] ringtones.getDefault

### alarms.ringtones.getDefault()

**`6.8.1`**

- <ins>**returns**</ins> { [Ringtone](#ringtone) | [null](dataTypes#null) } - 系统默认闹钟铃声, 没有时为 `null`

## [C] AlarmError

### new alarms.AlarmError(message?, code?, hint?)

**`6.8.1`**

- **[ message = `''` ]** { [string](dataTypes#string) } - 错误消息
- **[ code = `'INTERNAL'` ]** { [string](dataTypes#string) } - 错误代码
- **[ hint = `null` ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 处理提示
- <ins>**returns**</ins> { [AlarmError](#c-alarmerror) }

本模块 (含 [alarms.system](#p-system)) 抛出的所有错误都是 `name` 为 `'AlarmError'` 的 JavaScript [Error](exceptions#error-对象), 可用 `instanceof alarms.AlarmError` 判断, 用 `code` 区分原因 (见 [错误代码](#错误代码)). `message` 不可枚举; `toString()` 返回形如 `AlarmError [NOT_FOUND]: ...` 的文本. AutoJs6 抛出的错误可能另带不可枚举的 `javaException` 属性 (原始 Java 异常). 不使用 `new` 调用也会构造新对象.

`hint` 告诉用户去哪里处理问题, 其余代码为 `null`:

| 代码 | `hint` |
| --- | --- |
| `PLUGIN_UNAVAILABLE`, `PLUGIN_INCOMPATIBLE` | 插件中心 > 安装向导 > 3-Chime Alarm (前两段为本地化名称) |
| `PLUGIN_DISABLED` | 插件中心 > 3-Chime Alarm |
| `PERMISSION_REQUIRED` | `alarms.openPlugin('permissions')` |
| `NO_HANDLER` | `alarms.system.handlers()` |

```js
try {
    alarms.add({ time: '07:30', label: '起床' });
} catch (e) {
    if (e instanceof alarms.AlarmError && e.code === 'PERMISSION_REQUIRED') {
        toastLog('请允许 3-Chime Alarm 使用精确闹钟');
        alarms.openPlugin('permissions');
    } else if (e instanceof alarms.AlarmError && e.hint !== null) {
        toastLog(e.hint);
    } else {
        throw e;
    }
}
```

## [p+] system

`alarms.system` 通过 Android `AlarmClock` Intent 使用系统的时钟应用, 不需要 3-Chime Alarm 插件. 闹钟由时钟应用保存, 不需要时在时钟应用中删除.

- 方法返回 `true` 只表示有应用接收了 Intent, 不保证时钟应用已建好闹钟或已执行操作.
- 不写 `package` 时把 Intent 交给系统解析: 有默认时钟应用时直接交给它, 有多个候选时由用户在选择器中选择. 写 `package` 时交给该应用中处理此动作的界面, 该应用不处理时抛出 `NO_HANDLER`.
- 没有任何应用能处理时抛出 `NO_HANDLER`; 设备的 Android 版本低于该动作所需时抛出 `UNSUPPORTED`; 选项错误为 `INVALID_OPTIONS`.
- 3-Chime Alarm 也接收这些 Intent. 用户把它设为默认时钟应用, 或在选择器中选了它时, `alarms.system` 建的闹钟进入 3-Chime Alarm, 来源记为 `'intent'`; 也可以写 `package: 'io.github.supermonster003.autojs6.plugin.three.chime.alarm'` 直接指定它. 插件 1.0.x 处理 `setAlarm`, `showAlarms`, `dismissAlarm` 与 `snoozeAlarm`, 不处理计时器的三个动作; 插件 1.1.0 起也处理 `setTimer`, `showTimers` 与 `dismissTimer`, 建的计时器出现在 [alarms.timers](#p-timers) 中. 插件 1.3.0 起, 设置了 [关闭挑战](#关闭挑战) 的闹钟收到 `dismissAlarm` 时打开响铃界面的挑战而不直接关闭, `allowSnooze` 为 `false` 时收到 `snoozeAlarm` 也不贪睡.

各时钟应用对这些 Intent 的支持不一, AutoJs6 不做兼容处理. 已知差异 (2026-11-05 实测, 未列出的项目未实测):

| 设备与时钟应用 | setAlarm (skipUi 默认 `true`) | dismissAlarm | dismissTimer | 其他 |
| --- | --- | --- | --- | --- |
| Sony XQ-AT72, Android 12, `com.android.deskclock` | 不显示界面直接保存 | 关闭匹配的闹钟 (`'label'` 模式实测) | 未实测 | 另装第三方时钟应用后, 不写 `package` 的请求会弹出选择器 |
| 一加 OPD2413, ColorOS 15, `com.coloros.alarmclock` | 不显示界面直接保存 | 接收, 但只打开闹钟列表, 不关闭闹钟 (尚未到点的与正在响的都一样) | 没有应用处理 (`NO_HANDLER`) | 打开的时钟界面会把 AutoJs6 送到后台 |
| 小米 Pad 23046RP50C, Android 15, `com.android.deskclock` | 不显示界面直接保存 | 接收, 但闹钟未被删除 (`'label'` 模式实测) | 没有应用处理 (`NO_HANDLER`) | [next](#m-systemnext) 可能返回其他应用早于当前时刻的陈旧闹钟信息 (实测为 `com.android.providers.calendar`) |
| 3-Chime Alarm 1.0.0 | 支持全部字段, 不显示界面直接保存; `skipUi: false` 或不带时刻时打开预填的编辑页 | 支持四种模式, 多个闹钟匹配时让用户选择 | 不处理 (1.0.x 没有计时器) | 建的闹钟来源为 `'intent'` |
| 3-Chime Alarm 1.1.0 | 同 1.0.0 | 同 1.0.0 | 关闭全部正在响与贪睡中的计时器, 不影响运行中的 | `setTimer` 立即开始计时 (插件接受 1 - 360000 秒); 已重置的计时器与请求的时长和标签都相同时重新开始它, 不另建; `skipUi` 为 `false` 时打开计时器页. `showTimers` 打开计时器页 |

`days` 与 `ringtone` 在上述系统时钟应用中未实测. 部分时钟应用忽略 `skipUi` 而显示确认界面, 或不支持 `days` 与 `ringtone`; 需要确定的行为时, 用 [handlers](#m-systemhandlers) 查出候选应用并以 `package` 指定.

## [m] system.setAlarm

### alarms.system.setAlarm(options)

**`6.8.1`**

- **options** {{
    - hour: [number](dataTypes#number);
    - minute: [number](dataTypes#number);
    - label?: [string](dataTypes#string);
    - days?: [number](dataTypes#number)[[]](dataTypes#array);
    - vibrate?: [boolean](dataTypes#boolean);
    - ringtone?: [string](dataTypes#string);
    - skipUi?: [boolean](dataTypes#boolean);
    - package?: [string](dataTypes#string);
- }} - 闹钟选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_SET_ALARM`.

- `hour` 为 `0..23`, `minute` 为 `0..59`, 都必须给出.
- `days` 为重复的星期编号 (`0` 星期日至 `6` 星期六), 不能为空数组; 省略即一次性闹钟.
- `ringtone` 为 `'silent'` (不出声) 或铃声 URI (如 [ringtones.list](#m-ringtoneslist) 给出的系统铃声 `uri`).
- `skipUi` 默认为 `true`, 即请求时钟应用不显示界面直接保存 (Android 的默认值为 `false`).
- `package` 为时钟应用的包名, 见上文.

```js
alarms.system.setAlarm({ hour: 6, minute: 50, label: '赶飞机', days: [1, 2, 3, 4, 5] });
```

## [m] system.setTimer

### alarms.system.setTimer(options)

**`6.8.1`**

- **options** {{ seconds: [number](dataTypes#number); label?: [string](dataTypes#string); skipUi?: [boolean](dataTypes#boolean); package?: [string](dataTypes#string) }} - 计时器选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_SET_TIMER`. `seconds` 为 `1..86400`, `skipUi` 默认为 `true`. 需要更长的计时器或要读回计时器状态时, 用 3-Chime Alarm 的 [alarms.timers](#p-timers).

## [m] system.showAlarms

### alarms.system.showAlarms(options?)

**`6.8.1`**

- **[ options ]** {{ package?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_SHOW_ALARMS`, 打开时钟应用的闹钟列表.

## [m] system.showTimers

### alarms.system.showTimers(options?)

**`6.8.1`** **`API>=26!`**

- **[ options ]** {{ package?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_SHOW_TIMERS`, 打开时钟应用的计时器列表.

## [m] system.dismissAlarm

### alarms.system.dismissAlarm(options?)

**`6.8.1`** **`API>=23!`**

- **[ options ]** {{
    - mode?: `'next'` | `'all'` | `'time'` | `'label'`;
    - hour?: [number](dataTypes#number);
    - minute?: [number](dataTypes#number);
    - label?: [string](dataTypes#string);
    - package?: [string](dataTypes#string);
- }} - 选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_DISMISS_ALARM`, 请时钟应用关闭闹钟. `mode` 省略时为 `'next'` (下一个闹钟); `'all'` 为全部闹钟; `'time'` 需要 `hour` 与 `minute`; `'label'` 需要 `label`. 其他组合 (例如 `'next'` 带 `label`) 抛出 `INVALID_OPTIONS`. 时钟应用是否真的关闭闹钟见上文的差异表.

## [m] system.snoozeAlarm

### alarms.system.snoozeAlarm(options?)

**`6.8.1`** **`API>=23!`**

- **[ options ]** {{ minutes?: [number](dataTypes#number); package?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_SNOOZE_ALARM`, 让正在响的闹钟贪睡. `minutes` 为 `1..60`, 省略时由时钟应用决定.

## [m] system.dismissTimer

### alarms.system.dismissTimer(options?)

**`6.8.1`** **`API>=28!`**

- **[ options ]** {{ package?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 是否有应用接收了 Intent

发送 `ACTION_DISMISS_TIMER`, 关闭已到点的计时器. 不少时钟应用不处理此动作, 此时抛出 `NO_HANDLER`.

## [m] system.next

### alarms.system.next()

**`6.8.1`**

- <ins>**returns**</ins> {{ triggerTime: [number](dataTypes#number); packageName: [string](dataTypes#string) | [null](dataTypes#null) }} | [null](dataTypes#null) - 系统中下一个闹钟, 没有时为 `null`

读取 `AlarmManager.getNextAlarmClock()`: 系统中任何应用以 `setAlarmClock` 排的下一个闹钟 (包括 3-Chime Alarm 的闹钟), `packageName` 为排程的应用. 个别设备上它可能是其他应用留下的, 早于当前时刻的陈旧信息, 使用前可与 `Date.now()` 比较.

```js
let next = alarms.system.next();
if (next !== null && next.triggerTime > Date.now()) {
    console.log(new Date(next.triggerTime).toLocaleString(), next.packageName);
}
```

## [m] system.handlers

### alarms.system.handlers(action?)

**`6.8.1`**

- **[ action = `'setAlarm'` ]** { `'setAlarm'` | `'setTimer'` | `'showAlarms'` | `'showTimers'` | `'dismissAlarm'` | `'snoozeAlarm'` | `'dismissTimer'` } - 动作, 与 alarms.system 的方法同名
- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) } - 能处理该动作的应用包名

```js
console.log(alarms.system.handlers('dismissAlarm'));
```

## 重复规则

`repeat` 接受三种写法, 都转为一条不带 `RRULE:` 前缀的规范 RRULE (RFC 5545) 保存, [Alarm](#alarm) 的 `repeat` 总是回读这一形式, `repeatText` 给出插件界面语言的可读描述:

- RRULE 字符串, 如 `'FREQ=MONTHLY;BYDAY=-1FR'`, 可带 `RRULE:` 前缀, 大小写不限, 只能有一行.
- 星期编号数组, 如 `[1, 2, 3, 4, 5]`, 即 `FREQ=WEEKLY` 加 `BYDAY`. 空数组抛出 `INVALID_RULE`.
- 结构化规则 [RepeatRule](#repeatrule).

规范形式的各部分依次为 `FREQ`, `INTERVAL` (为 1 时省略), `COUNT`, `UNTIL`, `BYMONTH`, `BYWEEKNO`, `BYYEARDAY`, `BYMONTHDAY`, `BYDAY` (星期一在前), `BYSETPOS`, `WKST` (为 `MO` 时省略), 列表排序并去重.

- 规则的起点是闹钟的 `date`, 响铃时刻由 `time` 决定, 排除的日期写在 `exclude` 中.
- 支持 `FREQ` 为 `DAILY`, `WEEKLY`, `MONTHLY`, `YEARLY`. 不支持 `SECONDLY`, `MINUTELY`, `HOURLY`, `BYHOUR`, `BYMINUTE`, `BYSECOND` (一个闹钟每天只有一个由 `time` 决定的响铃时刻), 也不支持写在规则中的 `DTSTART` (改用 `date`), `EXDATE` (改用 `exclude`), `RDATE` 与 `EXRULE`. 遇到时抛出 `INVALID_RULE`, 消息中写明不支持的部分.
- 不允许的组合: `COUNT` 与 `UNTIL` 同时出现; `BYWEEKNO` 或 `BYYEARDAY` 不配 `YEARLY`; `BYMONTHDAY` 配 `WEEKLY`; 带序数的 `BYDAY` (如 `2TU`) 不配 `MONTHLY` 或 `YEARLY`, 或与 `BYWEEKNO` 同用; 只有 `BYSETPOS` 而没有其他 `BY` 部分.
- 取值范围: `BYMONTH` 为 `1..12`; `BYMONTHDAY` 为 `1..31` 或 `-31..-1`; `BYYEARDAY` 为 `1..366` 或其负数; `BYWEEKNO` 为 `1..53` 或其负数; `BYDAY` 的序数在 `MONTHLY` 中为 `1..5` 或其负数, 在 `YEARLY` 中为 `1..53` 或其负数; `BYSETPOS` 为 `1..366` 或其负数. 负数从末尾倒数.
- 不存在的日期按 RFC 5545 跳过, 例如 `BYMONTHDAY=31` 在只有 30 天的月份不响; 想要 "每月最后一天" 用 `BYMONTHDAY=-1`.
- `UNTIL` 为 `yyyyMMdd` 或 `yyyyMMddTHHmmss[Z]`; 结构化规则的 `until` 写 `'YYYY-MM-DD'` 时转为 `yyyyMMdd`, 写 Date 或时间戳时转为 UTC 时刻.

常见写法:

| 需求 | `repeat` | 规范形式 |
| --- | --- | --- |
| 每天 | `'FREQ=DAILY'` 或 `{ freq: 'daily' }` | `FREQ=DAILY` |
| 周一至周五 | `[1, 2, 3, 4, 5]` | `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` |
| 周末 | `[0, 6]` | `FREQ=WEEKLY;BYDAY=SA,SU` |
| 每 3 天 (轮班, 起点为 `date`) | `{ freq: 'daily', interval: 3 }` | `FREQ=DAILY;INTERVAL=3` |
| 隔周星期一 | `'FREQ=WEEKLY;INTERVAL=2;BYDAY=MO'` | 同左 |
| 每月 15 日 | `'FREQ=MONTHLY;BYMONTHDAY=15'` | 同左 |
| 每月最后一天 | `{ freq: 'monthly', byMonthDay: [-1] }` | `FREQ=MONTHLY;BYMONTHDAY=-1` |
| 每月第 2 个星期二 | `'FREQ=MONTHLY;BYDAY=2TU'` | 同左 |
| 每月最后一个星期五 | `'FREQ=MONTHLY;BYDAY=-1FR'` | 同左 |
| 每月最后一个工作日 (周一至周五) | `'FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1'` | 同左 |
| 每年 3 月 8 日 | `{ freq: 'yearly', byMonth: [3], byMonthDay: [8] }` | `FREQ=YEARLY;BYMONTH=3;BYMONTHDAY=8` |
| 每天, 共 10 次 | `{ freq: 'daily', count: 10 }` | `FREQ=DAILY;COUNT=10` |
| 每天, 到 2026 年底为止 | `{ freq: 'daily', until: '2026-12-31' }` | `FREQ=DAILY;UNTIL=20261231` |

## 选项 (Options)

### AlarmOptions

[alarms.add](#m-add), [alarms.preview](#m-preview) 与 [alarms.update](#m-update) 的选项. 省略的 `sound.source`, `vibrate`, `snooze` (包括只省略 `minutes` 或 `max`) 与 `autoSilenceMinutes` 不保存在闹钟中, 响铃时取插件设置页的默认值 (出厂为默认铃声, 振动, 贪睡 10 分钟至多 3 次, 10 分钟后自动停止; 设置了关闭挑战的闹钟至少 30 分钟后自动停止); 改动设置只影响之后的响铃.

- **[ time ]** { [string](dataTypes#string) | {{ hour: [number](dataTypes#number); minute: [number](dataTypes#number); second?: [number](dataTypes#number) }} } - 响铃的墙上时间, `'07:30'`, `'07:30:15'` 或对象形式; 与 `at` 二选一
- **[ date ]** { [string](dataTypes#string) | [Date](dataTypes#date) | [number](dataTypes#number) } - 一次性闹钟的日期, 或重复规则的起始日, `'YYYY-MM-DD'`, Date 或时间戳 (按闹钟的时区取日期); 省略时由插件补上, 见 [add](#m-add)
- **[ at ]** { [Date](dataTypes#date) | [number](dataTypes#number) } - 一次性闹钟的绝对时刻; 与 `time` 二选一, 不能与 `date` 或 `repeat` 同用
- **[ repeat ]** { [string](dataTypes#string) | [RepeatRule](#repeatrule) | [number](dataTypes#number)[[]](dataTypes#array) } - 重复规则, 见 [重复规则](#重复规则); 省略即一次性闹钟
- **[ exclude ]** { ([string](dataTypes#string) | [Date](dataTypes#date) | [number](dataTypes#number))[[]](dataTypes#array) } - 不响铃的日期, 至多 366 个
- **[ timeZone ]** { [string](dataTypes#string) | [null](dataTypes#null) } - IANA 时区 ID, 如 `'Asia/Shanghai'`; 省略或为 `null` 时跟随设备时区
- **[ label ]** { [string](dataTypes#string) } - 标签, 至多 100 个字符
- **[ enabled = `true` ]** { [boolean](dataTypes#boolean) } - 是否启用
- **[ tag ]** { [string](dataTypes#string) } - 脚本自用的分组文字, 至多 100 个字符, [AlarmFilter](#alarmfilter) 可按它筛选
- **[ sound ]** { [SoundOptions](#soundoptions) } - 铃声
- **[ vibrate ]** { [boolean](dataTypes#boolean) | [number](dataTypes#number)[[]](dataTypes#array) } - 振动: `true` 按默认节奏 `[0, 600, 400]` 循环; 数组为自定义节奏, 写法同 [device.vibrate](device) (等待, 振动, 等待, 振动, ... 毫秒), 1 - 64 项, 不能为负且不能全为 0; `false` 不振动. 振动以闹钟用途发出, 勿扰模式下仍振动
- **[ speak ]** { [SpeakOptions](#speakoptions) } - 朗读
- **[ snooze ]** { [boolean](dataTypes#boolean) | {{ minutes?: [number](dataTypes#number); max?: [number](dataTypes#number) }} } - 贪睡: `false` 不允许贪睡; `true` 或对象允许贪睡, `minutes` 为每次贪睡的分钟数 (`1..60`), `max` 为一轮至多贪睡的次数 (`1..10`)
- **[ autoSilenceMinutes ]** { [number](dataTypes#number) } - 无人处理时响多久自动停止 (分钟), 范围 `1..60`; 停止时发出 `silence` 事件. 设置了关闭挑战而省略时, 取插件设置页的默认值与 30 分钟中较大的一个
- **[ holidays ]** { [HolidayFilter](#holidayfilter) | [null](dataTypes#null) } - 节假日过滤, `null` 为不过滤; 需要插件 1.2.0 及以上版本 (功能 `holidays`), 更早的插件上给出非 `null` 值时抛出 `PLUGIN_INCOMPATIBLE`
- **[ dismiss ]** { [DismissOptions](#dismissoptions) | [null](dataTypes#null) } - 关闭挑战, `null` 为不设挑战, 见 [关闭挑战](#关闭挑战); 需要插件 1.3.0 及以上版本 (功能 `challenges`), 更早的插件上给出非 `null` 值时抛出 `PLUGIN_INCOMPATIBLE`

### RepeatRule

结构化的重复规则, 各键对应 RRULE 的同名部分, 见 [重复规则](#重复规则).

- **freq** { `'daily'` | `'weekly'` | `'monthly'` | `'yearly'` } - 频率
- **[ interval = `1` ]** { [number](dataTypes#number) } - 每隔几个周期
- **[ count ]** { [number](dataTypes#number) } - 总次数, 与 `until` 二选一
- **[ until ]** { [string](dataTypes#string) | [Date](dataTypes#date) | [number](dataTypes#number) } - 截止日期或时刻
- **[ byMonth ]** { [number](dataTypes#number)[[]](dataTypes#array) } - 月份 `1..12`
- **[ byWeekNo ]** { [number](dataTypes#number)[[]](dataTypes#array) } - 一年中的第几周, 只用于 `'yearly'`
- **[ byYearDay ]** { [number](dataTypes#number)[[]](dataTypes#array) } - 一年中的第几天, 只用于 `'yearly'`
- **[ byMonthDay ]** { [number](dataTypes#number)[[]](dataTypes#array) } - 一月中的第几天, 负数从月末倒数 (`-1` 为最后一天)
- **[ byDay ]** { ([number](dataTypes#number) | [string](dataTypes#string))[[]](dataTypes#array) } - 星期: 编号 `0..6`, 或 RRULE 写法 `'MO'`, `'2TU'` (第 2 个星期二), `'-1FR'` (最后一个星期五)
- **[ bySetPos ]** { [number](dataTypes#number)[[]](dataTypes#array) } - 在每个周期的候选日中取第几个, 负数从末尾倒数
- **[ weekStart = `1` ]** { `0` | `1` } - 一周的第一天, `0` 为星期日, `1` 为星期一

### SoundOptions

- **[ source ]** { [string](dataTypes#string) } - 铃声来源:
    - `'default'`: 系统默认闹钟铃声 (省略时取插件设置的默认铃声, 出厂为它);
    - `'silent'`: 不出声, 只振动或只朗读;
    - 铃声 URI, 如 [ringtones.list](#m-ringtoneslist) 给出的 `uri`;
    - 本地音频文件路径或 `file://` URI: AutoJs6 以只读方式打开文件交给插件, 插件把它复制进自己的存储后使用 (之后删除原文件不影响响铃), 文件至多 20 MiB, 必须含可解码的音轨; 内容相同的文件只导入一次, 插件中至多保存 500 个导入的铃声. 导入后的 `source` 形如 `chime-ringtone://imported/<id>`.
- **[ volume ]** { [number](dataTypes#number) } - 独立音量 `0..1`; 省略时用当前的闹钟音量. 响铃期间临时调整闹钟音量, 结束后恢复用户原来的音量; `0` 为静音
- **[ rampSeconds = `0` ]** { [number](dataTypes#number) } - 渐强时长 (秒), `0..300`, `0` 不渐强

铃声无法播放时 (文件损坏, 权限丢失等), 插件依次退回到默认闹钟铃声, 默认来电铃声, 默认通知音, 最后用提示音, 闹钟总会出声.

### SpeakOptions

响铃时朗读文字. 朗读使用系统 TTS 引擎接口, 可以指定任一已安装的 TTS 引擎, 如 3-Macaw Speech.

- **text** { [string](dataTypes#string) } - 朗读的文字, 1 - 500 个字符, 不能只有空白
- **[ engine ]** { [string](dataTypes#string) } - TTS 引擎包名, 如 `'io.github.supermonster003.autojs6.plugin.three.macaw.speech'`; 省略时用系统默认引擎
- **[ language ]** { [string](dataTypes#string) } - 语言, BCP 47 标签, 如 `'zh-CN'`
- **[ rate ]** { [number](dataTypes#number) } - 语速, 大于 0
- **[ pitch ]** { [number](dataTypes#number) } - 音调, 大于 0
- **[ mode = `'after'` ]** { `'before'` | `'after'` | `'interleave'` | `'only'` } - 朗读与铃声的配合:
    - `'after'`: 铃声先响 5 秒再朗读, 朗读时铃声压低到 0.25 倍;
    - `'before'`: 先在无铃声时朗读, 读完再响铃, 之后的朗读同样压低铃声;
    - `'interleave'`: 铃声响一段 (`repeatInterval` 秒, 为 0 时 10 秒) 后停下朗读, 如此交替;
    - `'only'`: 只朗读, 不放铃声.
- **[ repeatInterval = `0` ]** { [number](dataTypes#number) } - 重复朗读的间隔 (秒), `0..3600`; 除 `'interleave'` 外, `0` 只读一次, 否则在上一次读完后间隔这么久再读

朗读不可用时照常发声: 指定的引擎未安装 (不会改用系统默认引擎), 引擎 10 秒内未就绪, 不支持该语言等情形放弃这一轮的朗读; 本身不出声的设置 (`'silent'`, `'only'`) 此时改为播放铃声.

### HolidayFilter

节假日过滤, 需要插件 1.2.0 及以上版本 (功能 `holidays`). 数据与地区写法见 [alarms.holidays](#p-holidays).

- **[ region ]** { [string](dataTypes#string) } - 地区, ISO 3166-1 两位字母代码, 可带下级地区, 如 `'CN'`, `'US-CA'`; 省略时用插件设置中的默认地区 (首次按系统区域推断)
- **mode** { `'skip'` | `'only'` | `'workdays'` } - 过滤方式:
    - `'skip'`: 从重复规则产生的日子里去掉节假日;
    - `'only'`: 只保留重复规则产生的日子里的节假日;
    - `'workdays'`: 不看星期规则, 每个工作日都响 (工作日的定义同 [holidays.isWorkday](#m-holidaysisworkday), 含补班日). 此时 `repeat` 只能省略 (即每个工作日) 或为间隔 1 的 `daily`, 否则抛出 `INVALID_OPTIONS`.

原本会响而被过滤去掉的那一次 (`'skip'` 模式下重复规则日子里的节假日, `'workdays'` 模式下不在周末的节假日) 不响, 插件发出 `reason` 为 `'holiday'` 的 `skip` 事件, 不发 `beforeRing`; 本来就不响的日子 (`'only'` 模式的非节假日, `'workdays'` 模式的周末) 不发 `skip`. [alarms.upcoming](#m-upcoming) 与 [alarms.preview](#m-preview) 的结果已计入过滤. 补班日是否准确完全取决于上游数据; 某年完全没有数据时, 该年只按星期规则响铃, 不会因为缺少数据而不响.

```js
/* 中国大陆的工作日 07:30 响, 节假日不响, 补班日照常响. */
alarms.add({ time: '07:30', label: '上班', holidays: { region: 'CN', mode: 'workdays' } });
```

### DismissOptions

关闭挑战, 需要插件 1.3.0 及以上版本 (功能 `challenges`), 见 [关闭挑战](#关闭挑战). 省略的成员不保存在闹钟中, 响铃时由插件取默认值; 各成员与 `challenge` 的取值无关, 都会保存. [alarms.update](#m-update) 的 `dismiss` 按成员合并到已保存的值上.

- **[ challenge = `'none'` ]** { `'none'` | `'math'` | `'shake'` | `'type'` | `'script'` } - 挑战
- **[ math ]** {{ difficulty?: [number](dataTypes#number); count?: [number](dataTypes#number) }} - 算术题的难度 (`1..3`, 默认 `2`) 与题数 (`1..20`, 默认 `3`)
- **[ shake ]** {{ count?: [number](dataTypes#number) }} - 摇晃次数 (`1..300`, 默认 `30`)
- **[ type ]** {{ text?: [string](dataTypes#string) }} - 需要输入的文字, 1 - 200 个字符且不能全为空白; 省略时每一轮从插件内置的句子中按界面语言选一句
- **[ script ]** {{ fallback?: `'none'` | `'math'` | `'shake'` | `'type'` }} - 脚本条件无法执行时改用的挑战 (默认 `'none'`), 见 [脚本条件](#脚本条件)
- **[ allowSnooze = `true` ]** { [boolean](dataTypes#boolean) } - 挑战期间是否允许在响铃界面, 通知与系统时钟 Intent 中贪睡; 脚本与插件工具的贪睡不受它限制

### AlarmFilter

[alarms.list](#m-list) 与 [alarms.upcoming](#m-upcoming) 的筛选条件, 各条件同时满足.

- **[ source ]** { [string](dataTypes#string) | [string](dataTypes#string)[[]](dataTypes#array) } - 创建来源, `'user'`, `'script'`, `'tool'` 或 `'intent'`, 数组为其中任一; 按创建来源而不是最后修改来源筛选
- **[ tag ]** { [string](dataTypes#string) } - 与 `tag` 完全相同
- **[ enabled ]** { [boolean](dataTypes#boolean) } - 启用状态
- **[ label ]** { [string](dataTypes#string) | [RegExp](dataTypes#regexp) } - 字符串为完全相同, 正则表达式为包含匹配 (由 AutoJs6 在结果上筛选)

### BindOptions

[alarms.bind](#m-bind) 的选项.

- **[ events = `['ring']` ]** { [AlarmEventName](#alarmevent) | [AlarmEventName](#alarmevent)[[]](dataTypes#array) } - 启动脚本的事件, 不能为空数组; 计时器只能是 `ring`, `snooze`, `dismiss` 与 `silence`
- **[ leadSeconds = `60` ]** { [number](dataTypes#number) } - `beforeRing` 的提前量 (秒), `15..300`, 即插件在应响时刻之前多久发出 `beforeRing`; 同一闹钟的多个绑定取其中最小的值; 只在 `events` 含 `beforeRing` 时允许写, 否则抛出 `INVALID_OPTIONS`. `beforeRing` 需要插件 1.2.0 及以上版本, 见 [响铃前决定](#响铃前决定)

### TimerOptions

[alarms.timers.start](#m-timersstart) 的选项, 需要插件 1.1.0 及以上版本. 各选项与 [AlarmOptions](#alarmoptions) 的同名选项写法与范围相同, 其他键抛出 `INVALID_OPTIONS`. 计时器没有贪睡选项: 贪睡的分钟数与每轮的次数上限取插件设置页的默认值. 省略的 `sound.source`, `vibrate` 与 `autoSilenceMinutes` 同样在响铃时取插件设置页的默认值.

- **[ label ]** { [string](dataTypes#string) } - 标签, 至多 100 个字符
- **[ sound ]** { [SoundOptions](#soundoptions) } - 铃声, 可以是本地音频文件
- **[ vibrate ]** { [boolean](dataTypes#boolean) | [number](dataTypes#number)[[]](dataTypes#array) } - 振动, 不能为 `null`
- **[ speak ]** { [SpeakOptions](#speakoptions) } - 朗读, 必须有 `text`
- **[ autoSilenceMinutes ]** { [number](dataTypes#number) } - 无人处理时响多久自动停止 (分钟), 范围 `1..60`

## 返回对象

### Alarm

闹钟快照, 即调用时刻插件保存的状态, 不会自动更新. 选项键总是存在, 未设置的为 `null` (`enabled` 默认为 `true`); 插件将来增加的键原样出现.

- **id** { [string](dataTypes#string) } - 闹钟 ID, 以 `a_` 开头, 由插件生成, 备份恢复后不变
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 标签
- **time** { [string](dataTypes#string) | [null](dataTypes#null) } - 响铃时间 `'HH:mm'`, 秒不为 0 时为 `'HH:mm:ss'`; 以 `at` 建的闹钟为 `null`
- **date** { [string](dataTypes#string) | [null](dataTypes#null) } - 日期 `'YYYY-MM-DD'`, 包括插件补上的日期
- **at** { [number](dataTypes#number) | [null](dataTypes#null) } - 一次性闹钟的绝对时刻
- **repeat** { [string](dataTypes#string) | [null](dataTypes#null) } - 规范 RRULE, 一次性闹钟为 `null`
- **repeatText** { [string](dataTypes#string) | [null](dataTypes#null) } - 重复规则的可读描述, 如 "每月最后一个星期五"
- **exclude** { [string](dataTypes#string)[[]](dataTypes#array) | [null](dataTypes#null) } - 排除的日期
- **timeZone** { [string](dataTypes#string) | [null](dataTypes#null) } - 固定的时区, 跟随设备时为 `null`
- **holidays** { [HolidayFilter](#holidayfilter) | [null](dataTypes#null) } - 节假日过滤
- **enabled** { [boolean](dataTypes#boolean) } - 是否启用
- **tag** { [string](dataTypes#string) | [null](dataTypes#null) } - 分组文字
- **sound** { [SoundOptions](#soundoptions) | [null](dataTypes#null) } - 铃声
- **vibrate** { [boolean](dataTypes#boolean) | [number](dataTypes#number)[[]](dataTypes#array) | [null](dataTypes#null) } - 振动, 有自定义节奏时为节奏数组
- **speak** { [SpeakOptions](#speakoptions) | [null](dataTypes#null) } - 朗读
- **snooze** { [boolean](dataTypes#boolean) | {{ minutes?: [number](dataTypes#number); max?: [number](dataTypes#number) }} | [null](dataTypes#null) } - 贪睡, 不允许贪睡时为 `false`
- **autoSilenceMinutes** { [number](dataTypes#number) | [null](dataTypes#null) } - 自动停止的分钟数
- **dismiss** { [DismissOptions](#dismissoptions) | [null](dataTypes#null) } - 关闭挑战, 只含已保存的成员; 没有设置时为 `null`, 见 [关闭挑战](#关闭挑战)
- **source** { `'user'` | `'script'` | `'tool'` | `'intent'` } - 创建来源: 插件界面, 脚本, 插件工具, 系统时钟 Intent
- **updatedBy** { `'user'` | `'script'` | `'tool'` | `'intent'` } - 最后修改来源
- **createdAt** { [number](dataTypes#number) } - 创建时刻
- **updatedAt** { [number](dataTypes#number) } - 最后修改时刻
- **nextTrigger** { [number](dataTypes#number) | [null](dataTypes#null) } - 下一次响铃的时刻 (贪睡中为贪睡结束的时刻, 已计入跳过与排除的日期); 禁用或不会再响时为 `null`
- **skipping** { [boolean](dataTypes#boolean) } - 是否已跳过下一次
- **hasBindings** { [boolean](dataTypes#boolean) } - 本 AutoJs6 中是否有脚本登记在这个闹钟上

快照带以下方法 (不可枚举), 各自以快照的 `id` 调用同名函数并返回其结果:

| 方法 | 等同于 |
| --- | --- |
| `update(patch)` | [alarms.update(id, patch)](#m-update) |
| `remove()` | [alarms.remove(id)](#m-remove) |
| `enable()` | [alarms.setEnabled(id, true)](#m-setenabled) |
| `disable()` | [alarms.setEnabled(id, false)](#m-setenabled) |
| `skipNext()` | [alarms.skipNext(id)](#m-skipnext) |
| `cancelSkip()` | [alarms.cancelSkip(id)](#m-cancelskip) |
| `bind(script, options?)` | [alarms.bind(id, script, options)](#m-bind) |
| `unbind(script?)` | [alarms.unbind(id, script)](#m-unbind) |

```js
let a = alarms.add({ time: '22:30', label: '睡觉' });
a = a.update({ label: '该睡了' });
a.disable();
```

### Occurrence

[alarms.upcoming](#m-upcoming) 的元素.

- **alarmId** { [string](dataTypes#string) } - 闹钟 ID
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 标签
- **at** { [number](dataTypes#number) } - 响铃时刻

### Ringing

[alarms.ringing](#m-ringing) 的元素.

- **id** { [string](dataTypes#string) } - 闹钟或计时器 ID
- **kind** { `'alarm'` | `'timer'` } - 类别, `'timer'` 为计时器 (插件 1.1.0 起)
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 标签
- **since** { [number](dataTypes#number) } - 这一轮开始的时刻
- **snoozed** { [boolean](dataTypes#boolean) } - 是否在贪睡中
- **snoozeCount** { [number](dataTypes#number) } - 本次计划响铃已贪睡的次数
- **challenge** { `'math'` | `'shake'` | `'type'` | `'script'` | [null](dataTypes#null) } - 关闭挑战: 正在发声的一轮为此刻生效的挑战, 排队与贪睡中的为闹钟设置的挑战, 没有挑战时为 `null` (插件 1.2.0 及更早版本总为 `null`), 见 [关闭挑战](#关闭挑战)

### Ringtone

[alarms.ringtones.list](#m-ringtoneslist) 的元素.

- **uri** { [string](dataTypes#string) } - 用作 `sound.source` 的 URI
- **title** { [string](dataTypes#string) } - 名称; 导入的铃声为文件名去掉扩展名
- **source** { `'system'` | `'imported'` } - 系统铃声或导入的铃声
- **default** { [boolean](dataTypes#boolean) } - 是否为系统默认闹钟铃声

### Binding

[alarms.bind](#m-bind) 与 [alarms.bindings](#m-bindings) 的结果.

- **alarmId** { [string](dataTypes#string) } - 闹钟 ID
- **script** { [string](dataTypes#string) } - 脚本的绝对路径
- **events** { [AlarmEventName](#alarmevent)[[]](dataTypes#array) } - 启动脚本的事件
- **[ leadSeconds ]** { [number](dataTypes#number) } - `beforeRing` 的提前量, 只在 `events` 含 `beforeRing` 时存在

### AlarmEvent

闹钟事件, 即 [alarms.on](#m-on) 回调的参数, `engines.myEngine().execArgv.alarm` 与 [alarms.currentEvent](#m-currentevent) 的值. 事件名 (`AlarmEventName`) 为 `'beforeRing'`, `'ring'`, `'snooze'`, `'dismiss'`, `'silence'`, `'miss'`, `'skip'` 与 `'change'`, 见 [事件](#事件).

- **type** { [string](dataTypes#string) } - 事件名
- **kind** { `'alarm'` | `'timer'` } - 类别, `'timer'` 为计时器 (插件 1.1.0 起), 只有 `ring`, `snooze`, `dismiss` 与 `silence`
- **alarmId** { [string](dataTypes#string) } - 闹钟 ID; 计时器的事件为计时器 ID
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 标签; `change` 的 `remove` 为删除前的标签
- **scheduledAt** { [number](dataTypes#number) | [undefined](dataTypes#undefined) } - 这一轮应响的时刻, 贪睡后再响为贪睡结束的时刻; `change` 没有此字段
- **firedAt** { [number](dataTypes#number) } - 事件发生的时刻
- **occurrence** { [string](dataTypes#string) } - 这一轮响铃的标识, 至多 128 个字符, 见 [事件](#事件)
- **[ snoozeCount ]** { [number](dataTypes#number) } - `ring`, `snooze`: 已贪睡的次数
- **[ by ]** { `'user'` | `'script'` | `'tool'` | `'challenge'` } - `snooze`, `dismiss`: 操作来源; `'challenge'` 只用于 `dismiss`, 表示用户完成了关闭挑战 (插件 1.3.0 起)
- **[ minutes ]** { [number](dataTypes#number) } - `snooze`: 贪睡分钟数
- **[ challenge ]** { `'math'` | `'shake'` | `'type'` | `'script'` } - `ring`, `dismiss`: 此刻生效的关闭挑战, 没有挑战时不存在 (插件 1.3.0 起), 见 [关闭挑战](#关闭挑战)
- **[ ringMillis ]** { [number](dataTypes#number) } - `silence`: 响了多久 (毫秒)
- **[ reason ]** { [string](dataTypes#string) } - `miss`: `'off'` 或 `'late'`; `skip`: `'skipNext'` (跳过下一次), `'holiday'` (被 [节假日过滤](#holidayfilter) 跳过) 或 `'script'` (脚本在 `beforeRing` 时调用了 `skip`), 后两者需要插件 1.2.0 及以上版本
- **[ detail ]** { [string](dataTypes#string) } - `skip` 且 `reason` 为 `'script'` 时, 脚本传给 `skip` 的原因; 脚本没有给出原因时不存在
- **[ action ]** { `'add'` | `'update'` | `'remove'` } - `change`: 变更类别
- **[ source ]** { `'user'` | `'script'` | `'tool'` | `'intent'` } - `change`: 变更来源
- **[ deadline ]** { [number](dataTypes#number) } - `beforeRing`: 作出决定的截止时刻; 插件没有给出时, 宿主按 `scheduledAt` 之前 5 秒处理, 见 [响铃前决定](#响铃前决定)

`beforeRing` 事件 (来自 [alarms.on](#m-on) 的回调或 [alarms.currentEvent](#m-currentevent)) 另带以下方法 (不可枚举, 不出现在 `Object.keys` 与 `JSON.stringify` 的结果中); 其他事件与 `engines.myEngine().execArgv.alarm` 是普通对象, 没有这些方法. 规则见 [响铃前决定](#响铃前决定).

| 方法 | 作用 |
| --- | --- |
| `skip(reason?)` | 这一次不响; `reason` 为字符串, 去掉首尾空白后至多 100 个字符, 写进随后 `skip` 事件的 `detail`. 决定已发出时返回 `true`, 不再发出时返回 `false` |
| `ring(overrides?)` | 这一次照常响, 可用 `overrides` 临时覆盖 `label`, `sound`, `speak` 与 `vibrate`, 写法同 [TimerOptions](#timeroptions). 返回值同 `skip` |

```js
alarms.on('miss', (e) => {
    console.warn(`错过 ${e.label} (${new Date(e.scheduledAt).toLocaleString()}), 原因 ${e.reason}`);
});
```

### AlarmSubscription

[alarms.on](#m-on) 与 [alarms.once](#m-once) 的返回值.

- **event** { [AlarmEventName](#alarmevent) } - 监听的事件名
- **off** { () => [void](dataTypes#void) } - 注销这个监听器; 重复调用无效果

### Timer

计时器快照, 即调用时刻插件保存的状态, 不会自动更新; 需要插件 1.1.0 及以上版本. 以下键总是存在, 未设置的选项为 `null`; 插件将来增加的键原样出现.

- **id** { [string](dataTypes#string) } - 计时器 ID, 以 `t_` 开头, 由插件生成
- **label** { [string](dataTypes#string) | [null](dataTypes#null) } - 标签
- **durationMillis** { [number](dataTypes#number) } - 开始时长 (毫秒), [addTime](#m-timersaddtime) 不改变它
- **remainingMillis** { [number](dataTypes#number) } - 调用时刻的剩余时间 (毫秒), 响铃中为 `0`
- **state** { `'running'` | `'paused'` | `'ringing'` } - 状态, `'ringing'` 包括贪睡中
- **endsAt** { [number](dataTypes#number) | [null](dataTypes#null) } - 到点的时刻, 只在运行中有值
- **sound** { [SoundOptions](#soundoptions) | [null](dataTypes#null) } - 铃声
- **vibrate** { [boolean](dataTypes#boolean) | [number](dataTypes#number)[[]](dataTypes#array) | [null](dataTypes#null) } - 振动, 有自定义节奏时为节奏数组
- **speak** { [SpeakOptions](#speakoptions) | [null](dataTypes#null) } - 朗读
- **autoSilenceMinutes** { [number](dataTypes#number) | [null](dataTypes#null) } - 自动停止的分钟数

快照带以下方法 (不可枚举), 各自以快照的 `id` 调用同名函数并返回其结果:

| 方法 | 等同于 |
| --- | --- |
| `pause()` | [alarms.timers.pause(id)](#m-timerspause) |
| `resume()` | [alarms.timers.resume(id)](#m-timersresume) |
| `addTime(millis)` | [alarms.timers.addTime(id, millis)](#m-timersaddtime) |
| `reset()` | [alarms.timers.reset(id)](#m-timersreset) |
| `cancel()` | [alarms.timers.cancel(id)](#m-timerscancel) |
| `bind(script, options?)` | [alarms.bind(id, script, options)](#m-bind) |

```js
let t = alarms.timers.start('10m', { label: '泡茶' });
t = t.pause();
t = t.addTime(-30000);
t.bind('./tea-ready.js', { events: ['dismiss'] });
t.resume();
```

### StopwatchState

[alarms.stopwatch](#p-stopwatch) 除 `lap` 外各方法的返回值, 是普通对象; 需要插件 1.1.0 及以上版本.

- **state** { `'idle'` | `'running'` | `'paused'` } - 状态
- **elapsedMillis** { [number](dataTypes#number) } - 调用时刻的已计时间 (毫秒)
- **laps** { [Lap](#lap)[[]](dataTypes#array) } - 已记的圈, 按记圈的顺序

### Lap

[alarms.stopwatch.lap](#m-stopwatchlap) 的返回值与 [StopwatchState](#stopwatchstate) 的 `laps` 的元素.

- **index** { [number](dataTypes#number) } - 第几圈, 从 `1` 开始
- **lapMillis** { [number](dataTypes#number) } - 本圈用时 (毫秒), 即与上一圈的间隔
- **totalMillis** { [number](dataTypes#number) } - 记圈时的已计时间 (毫秒)

### HolidayRegion

[alarms.holidays.regions](#m-holidaysregions) 返回的数组元素, 是普通对象; 需要插件 1.2.0 及以上版本. 插件给出的其他字段原样出现.

- **code** { [string](dataTypes#string) } - ISO 3166-1 两位字母代码
- **name** { [string](dataTypes#string) } - 国家或地区的名称
- **years** { [number](dataTypes#number)[[]](dataTypes#array) } - 数据覆盖的年份 `[第一年, 最后一年]`, 含推算年份
- **hasMakeupWorkdays** { [boolean](dataTypes#boolean) } - 该地区的数据是否含补班日
- **[ estimatedFrom ]** { [number](dataTypes#number) } - 从这一年起的数据是推算的, 只有有补班日的地区可能带此字段, 见 [holidays](#p-holidays)
- **[ subdivisions ]** { [object](dataTypes#object)[[]](dataTypes#array) } - 有单独数据的下级地区, 每项为 `{ code, name }`; 把 `code` 接在国家代码与 `-` 之后作为 `region`, 如 `'US-CA'`

### HolidayEntry

[alarms.holidays.list](#m-holidayslist) 返回的数组元素, 是普通对象; 需要插件 1.2.0 及以上版本.

- **date** { [string](dataTypes#string) } - 日期, `'YYYY-MM-DD'`
- **name** { [string](dataTypes#string) } - 节日名称, 按设备语言选择, 没有该语言时用数据中的其他语言; 推算年份的名称可能带 "(estimated)" 后缀; 补班日在数据中没有名称, 为空字符串
- **type** { `'holiday'` | `'workday'` } - `'holiday'` 为节假日, `'workday'` 为补班日

### HolidayInfo

[alarms.holidays.info](#m-holidaysinfo), [alarms.holidays.refresh](#m-holidaysrefresh) 与 [alarms.holidays.refreshAsync](#m-holidaysrefreshasync) 的结果, 是普通对象; 需要插件 1.2.0 及以上版本. 插件给出的其他字段原样出现.

- **version** { [string](dataTypes#string) } - 数据版本
- **source** { [string](dataTypes#string) } - 数据来源
- **updatedAt** { [number](dataTypes#number) } - 数据的生成时刻
- **[ estimated ]** { [object](dataTypes#object)[[]](dataTypes#array) } - 含推算年份的地区, 每项为 `{ region, years }`, `years` 为推算的年份范围 `[第一年, 最后一年]`

```js
let info = alarms.holidays.info();
if (info !== null) {
    console.log(`节假日数据 ${info.version}, 生成于 ${new Date(info.updatedAt).toLocaleString()}`);
    (info.estimated || []).forEach((x) => console.log(`${x.region}: ${x.years.join(' - ')} 年为推算`));
}
```

### AlarmCapabilities

[alarms.capabilities](#m-capabilities) 的返回值.

- **pluginVersionName** { [string](dataTypes#string) | [null](dataTypes#null) } - 插件版本名称
- **pluginVersionCode** { [number](dataTypes#number) } - 插件版本号
- **packageName** { [string](dataTypes#string) } - 插件包名
- **contractVersion** { [number](dataTypes#number) } - 闹钟插件契约版本, 现为 `1`
- **features** { [string](dataTypes#string)[[]](dataTypes#array) } - 插件实现的功能: `alarms` (闹钟, 插件 1.0.x 只有它), `timers` (计时器) 与 `stopwatch` (秒表) (插件 1.1.0 起), `holidays` (节假日) 与 `beforeRing` (响铃前决定) (插件 1.2.0 起), `challenges` (关闭挑战) (插件 1.3.0 起); 应按它判断能力, 不要假定所有功能都存在
- **permissions** {{ exactAlarm: [boolean](dataTypes#boolean); notifications: [boolean](dataTypes#boolean); fullScreen: [boolean](dataTypes#boolean) }} - 插件当前持有的精确闹钟, 通知与全屏通知权限
- **holidayDataVersion** { [string](dataTypes#string) | [null](dataTypes#null) } - 节假日数据版本, 与 [alarms.holidays.info](#m-holidaysinfo) 返回的 `version` 二者相同; 没有 `holidays` 功能时为 `null`
- **warnings** { [string](dataTypes#string)[[]](dataTypes#array) } - 需要用户注意的情况, 是英文句子, 没有时为空数组. 插件检查默认地区与已启用闹钟所用的节假日地区 (相同的句子只出现一次), 有三种情形: 地区无法解析 (代码未知, 或默认地区没有数据), 使用它的闹钟只按星期规则响铃; 某地区的数据不含当年 (句中给出数据覆盖的年份范围), 使用它的闹钟当年只按星期规则响铃; 某地区当年或次年是推算年份 (句中给出从哪一年起推算), 补班与调休尚未公布, 可能变化
- **limits** { [object](dataTypes#object) } - 契约限制值: `maxAlarms`, `maxEnabledAlarms`, `maxTimers`, `minTimerMillis`, `maxTimerMillis`, `maxStopwatchLaps`, `maxBindingsPerAlarm`, `maxLabelChars`, `maxTagChars`, `maxSpeakTextChars`, `maxRingtoneBytes`, `maxPreviewCount`, `maxUpcomingCount`, `maxExcludeDates`, `maxVibratePattern`, `minAutoSilenceMinutes`, `maxAutoSilenceMinutes`, `minSnoozeMinutes`, `maxSnoozeMinutes`, `maxSnoozeCount`, `maxRampSeconds`, `minLeadSeconds`, `maxLeadSeconds`, 数值见 [限制](#限制)

## 错误代码

| 代码 | 含义 |
| --- | --- |
| `PLUGIN_UNAVAILABLE` | 未安装 3-Chime Alarm, 或插件不应答 |
| `PLUGIN_DISABLED` | 插件已在插件中心停用或未授权 |
| `PLUGIN_INCOMPATIBLE` | 插件版本或契约版本不兼容, 或插件未声明该调用所需的功能 (例如插件 1.0.x 上的 [alarms.timers](#p-timers) 与 [alarms.stopwatch](#p-stopwatch), 插件 1.1.0 上的 [alarms.holidays](#p-holidays), `holidays` 选项与 `beforeRing` 事件, 消息提示升级到 1.2.0; 插件 1.2.0 上非 `null` 的 `dismiss` 选项, 消息提示升级到 1.3.0) |
| `PACKAGED_APP_UNAVAILABLE` | 脚本运行在打包应用中, 需要插件的部分只在 AutoJs6 中可用 (AutoJs6 6.8.1 起); [alarms.system](#p-system) 不受影响 |
| `PERMISSION_REQUIRED` | 调用会留下启用的闹钟或运行中的计时器, 或要让计时器贪睡, 而插件没有精确闹钟权限 (Android 12 - 12L); `hint` 为 `alarms.openPlugin('permissions')`. 缺少通知或全屏通知权限不会让调用失败 |
| `INVALID_OPTIONS` | 选项未知, 类型错误, 缺少必填项或超出取值范围 (包括计时器的时长); 对响铃中的计时器暂停, 继续, 加时或重置; 秒表不在运行中时记圈. 消息写明原因 |
| `INVALID_RULE` | 重复规则格式错误或使用了不支持的部分 |
| `NOT_FOUND` | 闹钟或计时器 ID 不存在 ([update](#m-update), [setEnabled](#m-setenabled), [skipNext](#m-skipnext), [cancelSkip](#m-cancelskip), [bind](#m-bind), [timers.pause](#m-timerspause), [timers.resume](#m-timersresume), [timers.addTime](#m-timersaddtime), [timers.reset](#m-timersreset)) |
| `LIMIT_EXCEEDED` | 超出 [限制](#限制) 中的长度, 大小或数量上限 |
| `NO_HANDLER` | 没有应用能处理该系统时钟 Intent (仅 [alarms.system](#p-system)) |
| `UNSUPPORTED` | 插件没有可打开的界面 ([openPlugin](#m-openplugin)), 插件未实现该功能, 或 Android 版本低于系统时钟动作所需 |
| `IO_FAILED` | 铃声文件不存在, 无法读取, 为空或没有可解码的音轨, 或插件无法保存数据 |
| `HOLIDAY_DATA_MISSING` | 请求的地区或年份没有节假日数据, 或省略地区而插件没有默认地区 ([alarms.holidays](#p-holidays) 的方法与 `holidays` 选项) |
| `TIMEOUT` | 插件未在时限内应答 (一般调用 15 秒, 导入铃声文件 60 秒, 刷新节假日数据 120 秒); `beforeRing` 的决定撞上截止时刻时返回 `false`, 不抛出 |
| `SESSION_CLOSED` | 调用期间插件进程退出, 或操作被取消 |
| `INTERNAL` | 其他内部错误 |

## 限制

| 项目 | 上限 |
| --- | --- |
| 闹钟 | 300 个, 其中启用的 200 个 |
| 计时器 | 20 个, 时长与剩余时间 1 秒 - 100 小时 |
| 秒表的计圈 | 100 圈 |
| 每个闹钟或计时器登记的脚本 | 5 个 |
| `label` / `tag` / `speak.text` | 100 / 100 / 500 个字符 |
| `exclude` 日期 / `vibrate` 节奏 | 366 个 / 64 项 |
| [preview](#m-preview) / [upcoming](#m-upcoming) 条数 | 366 / 100 (默认 10 / 1) |
| 铃声文件 / 导入的铃声 | 20 MiB / 500 个 |
| `autoSilenceMinutes` | 1 - 60 分钟 (默认 10, 设置了关闭挑战时至少 30) |
| 关闭挑战的算术题 / 摇晃 / 输入文字 | 1 - 20 题 / 1 - 300 次 / 200 个字符 |
| 贪睡 | 每次 1 - 60 分钟 (默认 10), 每轮至多 10 次 (默认 3) |
| `sound.rampSeconds` / `sound.volume` | 0 - 300 秒 / 0 - 1 |
| `speak.repeatInterval` | 0 - 3600 秒 |
| `beforeRing` 提前量 | 15 - 300 秒 (默认 60) |
| `beforeRing` 的决定 | 截止时刻默认为应响时刻之前 5 秒, `skip` 的原因至多 100 个字符 |
| 错过后的补响窗口 | 5 分钟 |
| [alarms.system.setTimer](#m-systemsettimer) 的 `seconds` | 1 - 86400 |

## 示例 (Examples)

### 工作日起床, 关闭后运行另一个脚本

```js
let a = alarms.add({
    time: '07:30',
    repeat: [1, 2, 3, 4, 5],
    label: '起床',
    sound: { source: 'default', volume: 0.8, rampSeconds: 30 },
    vibrate: [0, 500, 500, 500],
    snooze: { minutes: 9, max: 3 },
});
a.bind('./after-wake.js', { events: ['dismiss'] });
```

```js
/* after-wake.js */
let e = alarms.currentEvent();
if (e !== null && e.type === 'dismiss') {
    toastLog('早上好');
}
```

### 每月最后一个星期五与轮班

```js
/* 每月最后一个星期五 18:00. */
alarms.add({ time: '18:00', repeat: 'FREQ=MONTHLY;BYDAY=-1FR', label: '写月报' });

/* 轮班: 从 2026 年 11 月 4 日起每 3 天一次. */
alarms.add({ time: '06:10', date: '2026-11-04', repeat: { freq: 'daily', interval: 3 }, tag: 'shift' });
```

### 明天休息就跳过用户的闹钟

```js
/* restDay 由脚本自己判断, 例如读取日程文件. */
let restDay = files.exists('./rest-tomorrow.flag');
if (restDay) {
    alarms.list({ source: 'user', enabled: true }).forEach((x) => {
        if (x.repeat !== null) x.skipNext();
    });
}
```

### 用朗读代替铃声

```js
alarms.add({
    time: '08:55',
    repeat: [1, 2, 3, 4, 5],
    label: '例会',
    speak: { text: '五分钟后开例会', language: 'zh-CN', mode: 'only', repeatInterval: 30 },
    autoSilenceMinutes: 3,
});
```

### 处理缺少插件或权限

```js
if (!alarms.isAvailable()) {
    toastLog('请在插件中心安装并启用 3-Chime Alarm');
    exit();
}
try {
    alarms.add({ at: Date.now() + 10 * 60 * 1000, label: '泡面好了' });
} catch (e) {
    if (e instanceof alarms.AlarmError && e.hint !== null) {
        toastLog(`${e.code}: ${e.hint}`);
    } else {
        throw e;
    }
}
```

### 番茄钟: 计时器到点后运行另一个脚本

```js
let caps = alarms.capabilities();
if (caps.features.indexOf('timers') < 0) {
    toastLog('请把 3-Chime Alarm 升级到 1.1.0 或更高版本');
    exit();
}
let t = alarms.timers.start('25m', { label: '番茄钟', speak: { text: '休息一下', mode: 'after' } });
t.bind('./take-a-break.js', { events: ['dismiss', 'silence'] });
```

```js
/* take-a-break.js */
let e = alarms.currentEvent();
if (e !== null && e.kind === 'timer') {
    alarms.timers.start('5m', { label: '休息' });
}
```

### 系统时钟

```js
alarms.system.setAlarm({ hour: 6, minute: 50, label: '赶飞机' });
setTimeout(() => {
    let next = alarms.system.next();
    if (next !== null) console.log(new Date(next.triggerTime).toLocaleString(), next.packageName);
}, 1000);
```
