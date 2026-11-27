# 人工智能 (AI)

<!-- runtime-support:begin ai -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `ai` | `autojs6:ai` | `autojs6:ai` | `host.ai` |
| 状态 | 已支持 6 项 | 已支持 6 项 | 已支持 6 项 | 需授权 6 项 |
| 授权 | - | - | - | `ai.control` 6 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

返回对象 (1 个): 本页说明的对象的成员状态, 每个对象一行.

| 返回对象 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| `AiSession` (11 项) | 已支持 11 项 | 已支持 11 项 | 已支持 11 项 | 需授权 11 项 |

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

ai 模块通过 AI Provider 插件目标发起文本生成, 对话, 流式请求和持久会话. 官方 3-Stone AI 插件在同一目录中公开本地模型与用户配置的在线服务, 并负责目标配置, 在线凭据和实际推理. AutoJs6 宿主只负责可信插件发现, 协议协商, 精确目标路由, Binder 生命周期和错误规范化.

`ai` 与 `$ai` 指向同一个可调用模块对象. 省略 `plugin` 和 `target` 时, 所有生成方法均选择官方 3-Stone AI 插件声明的默认目标. 不会根据目标失败情况自动选择其他本地或在线目标.

目标配置与在线凭据在 3-Stone AI 插件自身的界面中设置, 可从插件的桌面图标或 "插件中心 > 3-Stone AI > 更多 > 设置 > 跳转到启动页" 打开. AutoJs6 宿主不读取也不传输这些配置或凭据.

## Node.js, Bun 和 Worker

Node.js 主线程和 CommonJS/ESM/嵌套 Worker 提供 `require('ai')`, `require('autojs6:ai')` 和对应 ESM 导入. 主线程的显式 `$autojs.ai` 指向同一封装. Node.js 项目需声明 `ai` 能力. Bun 通过 `createHostClient()` 返回的 `host.ai` 调用, 需要插件中心单独开启默认关闭的 `ai.control`; 打包项目需在 `hostCapabilities` 中声明该授权.

生成接口覆盖可调用 `ai`, ask, chat, stream, session, catalog 及会话的 ask/chat/stream/close. 参数解析, 目标选择, 生成设置和 Provider 错误复用宿主 AI 实现. 嵌套的 `ai.agent` 另提供任务控制和注册脚本通道, 使用下文的独立授权. 三种运行环境均不注入 Rhino 的全局 ai/$ai; Java EventEmitter 原型不属于此封装.

```js
"nodejs";
let ai = require('autojs6:ai');
try {
    let catalog = await ai.catalog();
    let target = catalog.targets.find(item => item.available && item.locality === 'local');
    if (!target) throw new Error('No available local AI model');
    let response = await ai.chat('Reply briefly.', { target: target.id, maxTokens: 64 });
    console.log(response.text, response.usage);
} finally {
    await ai.close();
}
```

```js
"bun";
let { createHostClient } = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
let host = await createHostClient();
try {
    let stream = host.ai.stream('Reply briefly.', { maxTokens: 64 });
    stream.on('delta', (text, chunk) => console.log(text, chunk.reasoning));
    await stream.ready;
    let response = await stream.result;
    console.log(response.finishReason);
} finally {
    await host.ai.close();
}
```

### 异步操作与取消

ask/chat/stream 接受第三个 `callOptions` 参数; session/catalog 接受第二个 `callOptions` 参数; 会话的 ask/chat/stream 接受第二个 `callOptions` 参数. 其中 signal 为 AbortSignal, timeoutMs 为整个封装操作的等待期限. `options.timeout` 仍是 Provider 请求期限, 默认 120000 毫秒; 两者独立. 预先取消的调用不会创建 Provider 操作. 实际推理仍受插件的并发准入, 目标能力和生成限制约束.

stream 立即返回事件对象, 保留 open/chunk/delta/usage/done/error/cancelled 事件, 以及 on/once/off/addListener/removeListener/removeAllListeners/listenerCount 方法. ready 在打开后兑现为该流, result 在完成后兑现为完整 AiResponse. 失败或取消会拒绝相应 Promise; cancel 返回流本身. chunk 先于同一片段的 delta, 分片传输保留完整 Unicode 字符. 事件监听函数抛出异常会取消该流并拒绝 result.

会话配置在创建时固定, 后续只发送新的用户提示词. `await session.close()` 关闭当前轮次及原生会话; 重复关闭无额外影响. isClosed/state 是本地生命周期快照, 会在收到原生终止结果或下一次操作发现关闭时更新. 取消会话中的生成也会关闭会话. `await ai.close()` 取消该封装的所有操作和会话, 后续调用可创建新客户端. Worker 退出仅清理其拥有的客户端; 父线程的独立客户端保持有效.

Bun 的单次 JSON 请求上限仍为 64 KiB. AI 长操作通过短请求轮询, 不占用普通的 1024 次累计调用额度; 授权, 请求/结果大小, 四个并发桥接请求和单次调用期限保持有效. 流式队列未及时读取而超限时返回 BACKPRESSURE 并取消对应操作. 本批不改变 Bun 原生运行时或 Android/ABI 兼容范围.

### 独立签名打包应用

运行时 AI 接口及打包授权需要宿主 build 5834 或以上和 3-Stone AI 1.5.0 / build 297 或以上. 原宿主入口继续使用签名权限. 独立签名应用声明普通入口权限 `org.autojs.permission.AI_RUNTIME`, 还必须由用户在 3-Stone AI 中明确确认该应用的访问. 声明入口权限本身不会获得模型或账户访问权.

确认界面显示请求应用的名称和包名. 授权绑定应用的 UID, 签名和首次安装时间; 同签名覆盖更新保留授权, 重装或身份改变后需重新确认. 授权允许使用本地模型和已保存的在线账户, 在线调用可能消耗付费额度; 不会把账户密钥交给脚本. 在 3-Stone AI 设置中的 "获授权的应用" 可移除授权并停止该应用正在进行的请求. 两个服务入口共用原有的单会话准入, 会话仍按调用 UID 校验.

#### ai.hasAccess(callOptions?)

**`Async`**

- **[ callOptions ]** {{ signal?: AbortSignal; timeoutMs?: [number](dataTypes#number) }} - 取消与等待期限
- <ins>**returns**</ins> { Promise<[boolean](dataTypes#boolean)> } - 当前应用是否已有访问授权

原宿主使用签名入口时返回 true. 打包应用只查询自己的插件授权状态. 此方法不加载模型或弹出确认界面.

#### ai.requestAccess(callOptions?)

**`Async`**

- **[ callOptions ]** {{ signal?: AbortSignal; timeoutMs?: [number](dataTypes#number) }} - 取消与等待期限
- <ins>**returns**</ins> { Promise<[boolean](dataTypes#boolean)> } - 请求后是否获授权

打开官方 3-Stone AI 插件的应用授权界面. 应在当前应用位于前台时调用, Android 后台启动限制仍适用. 已授权时直接返回 true; 拒绝, 返回或取消不会保存授权, 并返回 false. 未授权的目录或生成调用以 PERMISSION_DENIED 失败. Builder 从 Node 的 ai 或 Bun 的 ai.control 能力派生入口权限声明. 用户在插件设置撤销后不能开始新请求, 原 UID 仍可取消和关闭已有操作.

```js
let ai = require('autojs6:ai');
if (!await ai.hasAccess() && !await ai.requestAccess()) {
    throw new Error('AI access was not granted');
}
```

### Agent 任务与注册脚本

宿主 build 5850 起, Node.js 主线程及 CommonJS/ESM/嵌套 Worker 通过 `ai.agent` 调用 3-Stove Agent. Bun 使用 `host.ai.agent`. Node 项目声明独立的 `ai.agent` 能力; `ai` 不隐含此能力. Bun 在插件中心开启默认关闭的 `agent.control`, 打包项目在 `hostCapabilities` 中声明同名授权; `ai.control` 不隐含任务控制授权.

任务循环, 工具确认, 预设, 预算及模型选择继续由原有 Agent 实现负责. 选项沿用 [AgentRunOptions](agentRunOptionsType), 在任务提交前按宿主规则校验. `create` 保存可复用的 JSON 选项快照, 每次读取 assistant.options 都得到独立副本; run 的覆盖选项不能扩大基础工具范围, 脚本根目录或预算, 也不能放宽审慎确认策略.

| 接口 | 返回值 | 行为 |
|---|---|---|
| agent.run(goal, options?, callOptions?) | Promise&lt;[AgentRun](agentRunType)&gt; | 提交任务, 返回异步句柄 |
| agent.create(options) | [AgentAssistant](#aiagentcreateoptions) | 创建本地选项快照, assistant.run 返回 Promise&lt;AgentRun&gt; |
| agent.get(id, callOptions?) | Promise&lt;AgentRun \| null&gt; | 观察已有任务, 不取得退出时取消该任务的所有权 |
| agent.list(filter?, callOptions?) | Promise&lt;[AgentRunSummary](#aiagentlistfilter)[]&gt; | 按状态, 预设和时间筛选历史 |
| agent.catalog(query?, callOptions?) | Promise&lt;[AgentScriptEntry](agentScriptEntryType)[]&gt; | 查询登记脚本元数据 |
| agent.presets(callOptions?) | Promise&lt;string[]&gt; | 查询预设名称 |
| agent.status(callOptions?) | Promise&lt;object&gt; | 读取连接状态快照, 不主动连接 |
| agent.context() | Promise&lt;[AgentExecutionContext](#aiagentcontext) \| null&gt; | 读取本次注册脚本的上下文 |
| agent.result(value) | Promise&lt;boolean&gt; | 回传 JSON 结果, 执行结束前最后一次成功报告生效 |

callOptions 接受 signal 和 timeoutMs, 控制该次接口操作的等待和取消. run 的 callOptions 只控制任务提交及句柄取得; 任务取得句柄后的执行期限由 options.budget.maxDurationMs 控制. result/context 在非注册脚本中分别返回 false/null. Node Worker 共享其所属注册执行的上下文和结果槽; 不会把 Java 或 Rhino 对象传入工作线程.

#### 异步 AgentRun

句柄提供 id, goal, startedAt, detached, state, error 和 result, 以及 on/once/off/respond/confirm/cancel/join. state 是已收到事件的状态快照. result 在任务终止时兑现为 [AgentResult](agentResultType), 包括 failed/blocked/cancelled 等任务状态; 控制或连接失败时拒绝为带 code/message/hint 的 AgentError.

on/once/off 在当前 JS 线程登记或移除 state/progress/step/input/confirmation/done/error 监听并返回句柄. 事件载荷沿用 [Agent 事件](agentEventType), 分片传输保留 Unicode. 监听函数同步抛出异常时拒绝该观察句柄的 result, 并清理它拥有的普通任务. 异步监听函数应自行处理其 Promise 拒绝.

respond(requestId, value, callOptions?) 与 confirm(requestId, allowed, scope?, callOptions?) 返回 Promise&lt;boolean&gt;. 只有 interaction: 'script' 的当前待处理请求可由脚本应答; readOnly 事件不授予应答权. plan 输入仍使用 1 至 8 个非空步骤, 每项不超过 200 个字符. confirm 的 scope 为 once 或 run, 任务策略必须允许后者.

cancel(reason?, callOptions?) 返回 Promise&lt;AgentRun&gt;, 请求取消后仍通过 result 等待最终状态. join(timeoutMs?) 返回 Promise&lt;AgentResult&gt;, 不阻塞 JS 线程; 超时产生 JOIN_TIMEOUT, 任务继续运行. state/error/result 的对象快照不保留 Rhino 原型.

Worker 退出或 `await agent.close()` 释放其客户端和观察器, 取消它创建且未设置 detached 的任务. 通过 get 取得的观察句柄不使退出操作取消原任务. detached 任务可以继续由宿主和插件执行; 对 result 或 join 的等待仍可保持当前 JS 执行. 宿主死亡, 插件断开和任务预算继续适用, 不会重放已完成的动作. `await ai.close()` 同时关闭此 ai 封装的普通 Agent 任务及 AI 生成会话.

```js
"nodejs";
let ai = require('autojs6:ai');
try {
    let assistant = ai.agent.create({ tools: [], budget: { maxSteps: 4 } });
    let run = await assistant.run('Reply with a short greeting.');
    run.on('progress', event => console.log(event.message));
    let result = await run.join(60000);
    console.log(result.status, result.summary);
} finally {
    await ai.agent.close();
}
```

#### 打包应用的 Agent 授权

3-Stove Agent 继续通过已安装的 AutoJs6 宿主取得模型和设备能力. 独立签名应用的 Agent 任务委托给该宿主执行, 使用宿主的模型配置, 登记脚本及设备权限. catalog 查询宿主目录; result/context 属于当前脚本执行. 生成应用需要匹配的 Runtime Kit/Builder, 已安装的官方 AutoJs6 build 5850 或以上及已启用的 3-Stove Agent. 直接调用 ai.chat 等生成接口仍使用前一节的独立 AI 授权.

Builder 根据 ai.agent/agent.control 添加普通入口权限 `org.autojs.permission.AGENT_RUNTIME`. 用户还须在 AutoJs6 中明确授权该应用. hasAccess() 只查询当前应用的授权, requestAccess() 在前台打开确认界面并返回 Promise&lt;boolean&gt;; 拒绝或返回时为 false. Node/Bun 原宿主脚本不需要此额外应用确认, 项目能力与 Bun 授权开关仍生效.

授权绑定包名, UID, 当前签名和首次安装时间. 同身份覆盖更新保留授权, 重装或身份变化不继承授权. 委托应用的 get/list/status 只返回它自己的任务记录, 不公开其他应用的任务 ID. 在 AutoJs6 插件中心设置中的 "Agent 应用授权" 可撤销访问, 并停止该应用的普通和 detached 任务. 工具组, 预算及 Agent 确认规则仍然生效; 模型和在线凭据不会交给生成应用, 在线模型调用可能产生服务商费用.

```js
let ai = require('autojs6:ai');
if (!await ai.agent.hasAccess() && !await ai.agent.requestAccess()) {
    throw new Error('Agent application access was not granted');
}
let run = await ai.agent.run('Reply briefly.', { tools: [] });
console.log(await run.result);
```

Agent 的短请求轮询不计入 Bun 普通 1024 次累计调用额度, 仍受单次大小, 并发和期限限制. 本接口不改变 Bun 原生二进制或设备兼容范围.

---

<p style="font: bold 2em sans-serif; color: #FF7043">ai</p>

---

## [@] ai

### ai(input, options?)

**`6.8.0`** **`Async`**

- **input** { [string](dataTypes#string) | [AiMessage](#aimessage) | [AiMessage](#aimessage)[[]](dataTypes#array) | [AiRequest](#airequest) } - 提示词, 消息或完整请求
- **[ options = `{}` ]** { [AiOptions](#aioptions) } - 目标和生成选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为生成文本

发起文本生成请求. 此调用与 [ai.ask(input, options?)](#m-ask) 等价.

```js
ai('Reply with OK').then((text) => {
    console.log(text);
});
```

## [p+] agent

### ai.agent

**`6.8.0`** **`Getter`**

- { [object](dataTypes#object) } - Agent 任务控制, 登记脚本目录, 执行上下文与结果通道

下列签名以 Rhino 为准. Node.js/Bun/Worker 的异步返回值和应用授权见 [Agent 任务与注册脚本](#agent-任务与注册脚本).

`result` 与 `context` 要求宿主构建号不低于 `5287`; 任务控制方法自 `5293` 起提供, 当前 3-Stove Agent 插件要求宿主构建号不低于 `5298`. 任务循环由已启用的 3-Stove Agent 插件执行, 模型与设备能力经宿主代理提供. `catalog`, `result` 与 `context` 的宿主侧功能不要求插件在线.

插件中心是唯一的启用和禁用入口, 宿主抽屉不再提供独立的 Agent 开关. 首次安装官方插件后自动启用且不弹出启用确认; 用户明确禁用的插件在更新后保持禁用. 脚本与插件独立界面在需要时自动建立连接, 自动连接不代替插件中心的启用授权, 不增加开机自启, 不重放已结束或被中断的任务. `status()` 只读取当前状态, 因此首次使用前的 `detached` 不表示插件未启用.

打包应用: AutoJs6 6.8.1 起打包应用不再带 Rhino 的 `ai.agent` 与 3-Stove Agent 插件对接的实现, 无论设备上是否安装了 3-Stove Agent 插件, 打包应用中的 Rhino 脚本都不能提交或观察 Agent 任务. 打包应用中 `ai.agent` 仍然存在: [status](#aiagentstatus) 返回 `state` 为 `detached`, `queuedCount` 为 `0`, `errorCode` 为 `PACKAGED_APP_UNAVAILABLE` 的快照, `reason` 说明该功能只在 AutoJs6 中可用; [result](#aiagentresultvalue) 与 [context](#aiagentcontext) 与 AutoJs6 中相同; [run](#aiagentrungoal-options), [create](#aiagentcreateoptions) 与 [get](#aiagentgetid) 不论参数如何都抛出 `code` 为 `PACKAGED_APP_UNAVAILABLE` 的错误对象, [list](#aiagentlistfilter), [catalog](#aiagentcatalogquery) 与 [presets](#aiagentpresets) 返回以它拒绝的 Promise, 消息说明该功能只在 AutoJs6 中可用, 例如 `ai.agent.run: only available in AutoJs6, not in packaged applications.` (文字随打包应用的语言变化). Node.js 与 Bun 的 `ai.agent` 不受影响, 仍按 [打包应用的 Agent 授权](#打包应用的-agent-授权) 委托给已安装的 AutoJs6 执行.

在 3-Stove Agent 任务台点 "连接 AutoJs6" 时, 若 AutoJs6 未在运行而连接请求没有送达 (例如 ColorOS 不允许其他应用在后台启动 AutoJs6), 3-Stove Agent 1.4.1 起会打开 AutoJs6 完成连接 (需要 AutoJs6 6.8.1); 打开任务台时的自动连接不会切换到 AutoJs6.

3-Stove Agent 要求 Android 7.0 / API 24 或以上. 当前宿主模型代理使用 3-Stone AI 插件中的模型目录; 请先在该插件中配置在线模型或导入本地模型. 插件任务台与悬浮球共用界面中的模型选择, 脚本可通过任务选项指定目标. 其他 Provider 需要宿主另行集成, 不能仅通过 target 指定其组件.

目标可用仅表示当前允许调用, 不保证模型能完成具体任务或持续输出有效决策. 显式选择的模型调用失败时不会自动换用其他模型. 当前插件支持文本, 可选 OCR 与截图观察, 原生工具调用和受确认控制的动态脚本生成; 具体能力取决于模型与已启用的工具组. 插件界面, 脚本登记和配置示例见 [3-Stove Agent 使用说明](https://github.com/SuperMonster003/AutoJs6-Plugin-Three-Stove-Agent#readme).

### ai.agent.run(goal, options?)

- **goal** { [string](dataTypes#string) } - 非空自然语言目标, UTF-8 不超过 4 KiB
- **[ options = `{}` ]** { [AgentRunOptions](agentRunOptionsType) } - 模型, 工具范围, 预算与交互方式
- <ins>**returns**</ins> { [AgentRun](agentRunType) } - 同步返回的任务句柄

参数错误同步抛出. 插件已启用且兼容时, 此方法会在提交任务前按需连接并等待附着完成, 无需先打开插件界面. 插件未安装, 被禁用, 不兼容或连接失败时返回 `state: 'failed'` 的句柄, `error.code` 为 `PLUGIN_UNAVAILABLE`, `error.hint` 提供插件中心中的安装, 启用或更新引导; 此时 `result` Promise 拒绝. 不会自动重新启用用户禁用的插件或重放任务.

连接尚未建立时, 同步等待必须在脚本工作线程执行. Android 主线程需要处理服务连接回调, 因此不能在该线程阻塞等待首次连接; 从 UI 回调发起任务时应使用 `threads.start` 切换到工作线程.

```js
let run = ai.agent.run('查询当前设备型号和 Android 版本, 根据查询结果报告.', {
    tools: ['observe', 'user'],
});
run.on('progress', (event) => console.log(event.message));
run.result.then((result) => console.log(result.status, result.summary), console.error);
```

### ai.agent.create(options)

- **options** { [AgentRunOptions](agentRunOptionsType) } - 固定选项
- <ins>**returns**</ins> { [object](dataTypes#object) } - 包含 `run(goal, overrides?)` 和只读 `options` 的助手

创建助手不启动任务. 每次读取 `options` 得到独立快照. `run` 接受与 `ai.agent.run` 相同的目标和覆盖选项; 覆盖可改变模型等普通选项, 预算逐键合并且只能降低, 工具和脚本根范围只能缩小, 已固定的 `cautious` 不能改回 `default`. 插件仍独立校验全局权限和当前预算上限.

### ai.agent.get(id)

- **id** { [string](dataTypes#string) } - 任务 UUID
- <ins>**returns**</ins> { [AgentRun](agentRunType) | [null](dataTypes#null) } - 当前脚本的观察句柄, 任务不存在时为 null

同一脚本重复获取同一 ID 返回同一句柄. 获取其他脚本的任务不会转移任务归属; 观察脚本退出不会取消它. 已结束任务的 `result` 兑现历史结果. 需要访问插件时按需连接; 与 `run` 一样, 首次连接的同步等待应在脚本工作线程执行. 插件不可用或连接失败时抛出异常.

重新获取会发送当前状态与仍待处理的询问/确认, 不重放历史步骤或设备动作. 同一宿主进程启动的任务继续使用原有回调; 其他入口的活动任务通过有界快照轮询观察, 短暂的中间状态可能不会逐个重现. 宿主或插件进程退出后的任务不会自动恢复执行.

### ai.agent.list(filter?)

**`Async`**

- **[ filter = `{}` ]** { [object](dataTypes#object) } - 可选 `state`, `preset`, `since`, `until`, `limit`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现最近任务摘要数组

`state` 为一个任务状态或不重复的状态数组, `preset` 为预设名, `since` / `until` 为包含边界的 Unix 毫秒时间, `limit` 为 1 到 50 的整数, 默认 50. 按最近登记顺序返回, 每项含 `id`, `goal`, `state`, `startedAt`, `detached`, `preset`. 目标摘要可能被裁剪; 当前插件只保留有界历史, 不代表无限历史检索.

插件已启用时异步按需连接. 读取列表不会启动或恢复其中的任务.

### ai.agent.catalog(query?)

**`Async`**

- **[ query ]** { [string](dataTypes#string) } - 不超过 4 KiB 的目录查询文本
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现 [AgentScriptEntry](agentScriptEntryType) 数组

由宿主扫描当前工作目录和链路中经宿主批准的附加根. 插件已启用时异步按需连接以读取附加根; 插件不可用时仍可查询工作目录. 仅返回显式登记且有效的脚本元数据, 不执行脚本, 不返回脚本正文. 最多 500 项 / 256 KiB.

### ai.agent.presets()

**`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现可用预设名称数组

返回插件内置 `default` 和用户保存的预设名称. 插件已启用时异步按需连接, 无需用户提前建立连接.

在 3-Stove Agent 任务台的 "预设" 页面新建, 编辑, 复制, 删除或设为默认. 名称同时用于脚本调用和记忆作用域, 保存后保持不变; 更换名称可复制为新预设. 内置 `default` 可以编辑但不能删除. 删除当前默认预设后, 新任务恢复使用 `default`.

`run` 省略 `preset` 时使用插件当前选定的默认预设; 显式传入名称时只使用该预设. 入队时固定配置快照, 后续编辑或删除不改变已入队的任务. 不存在的预设会被插件拒绝, 不会自动替换为默认预设. AI Agent 构建号 60 起, 设置页可调整全局工具组, 预算和审慎模式, 预设与单次选项只能进一步收紧. 合并规则见 [AgentRunOptions](agentRunOptionsType).

### ai.agent.status()

- <ins>**returns**</ins> { [object](dataTypes#object) } - 当前链路状态快照

包含 `state`, `queuedCount`, 可选 `runningRunId`, `errorCode` 与 `reason`. `state` 为 `detached`, `attaching`, `attached`, `host_unavailable` 或 `failed`. 同步读取不会尝试启用或连接插件.

`errorCode` 为 `PLUGIN_UNAVAILABLE` 时, AutoJs6 6.8.1 起附带 `reason`, 说明最近一次连接未能建立的原因:

| reason | 含义 | 处理 |
|---|---|---|
| `NOT_INSTALLED` | 未安装 3-Stove Agent | 在插件中心安装 |
| `NOT_TRUSTED` | 插件未授权, 或签名未被确认 | 在插件中心授权; 签名未被识别时在 3-Stove Agent 中打开 AutoJs6 以确认 |
| `DISABLED` | 插件在插件中心被关闭, 或应用在系统设置中被停用 | 在插件中心启用, 并检查系统设置 |
| `NOT_ACTIVATED` | 插件处于停止状态 (例如安装后从未打开) | 打开一次 3-Stove Agent |
| `INCOMPATIBLE` | 插件与当前 AutoJs6 版本不兼容 | 将两者都更新到最新版本 |
| `NO_RESPONSE` | 插件服务无法绑定, 或连接期间插件进程退出 | 在系统设置中允许 3-Stove Agent 自启动和后台运行, 然后重试 |
| `REQUEST_DROPPED` | 插件发来的连接请求未通过身份校验, 或脚本目录设置无效 | 将 3-Stove Agent 更新到最新版本后重试 |

插件恢复可用后 `reason` 随之清除; `state` 为 `failed` 时保留到下一次连接. 未列出的取值按缺失处理. 同一原因也会在插件发来的连接请求未完成时写入全局日志.

在打包应用中 (AutoJs6 6.8.1 起), `errorCode` 固定为 `PACKAGED_APP_UNAVAILABLE`, `state` 固定为 `detached`, `reason` 为 `ai.agent: only available in AutoJs6, not in packaged applications.` (文字随打包应用的语言变化), 见 [ai.agent](#aiagent).

### ai.agent.result(value)

- **value** { [any](dataTypes#any) } - 可经 `JSON.stringify` 序列化为 JSON 的结果
- <ins>**returns**</ins> { [boolean](dataTypes#boolean) } - 本次结果是否已接收

向当前登记脚本的执行记录写入结构化结果. 序列化后的 UTF-8 JSON 不得超过 `64 KiB`. 多次调用以执行结束前最后一次成功上报为准, 调用本身不会结束脚本. `null` 是有效结果, 与没有调用此方法不同.

普通脚本缺少 Agent 执行上下文时返回 `false`, 并输出提示. 执行记录已经结束时不再接收结果. 有执行上下文时, 无法序列化的值, 循环引用或超限结果会抛出异常. JavaScript 的普通对象与数组按 `JSON.stringify` 的规则生成快照, 后续修改原对象不会改变已上报结果.

插件将执行结果交回模型作为观察. 只有任务恰好执行一次脚本, 未执行其他操作工具, 且模型最终用 `done` 收尾时, 任务结果才附带 `script` 字段. 查询脚本目录, 参数询问, 执行确认与进度报告不影响这一条件. `script` 包含 `id`, `path`, `executionId`, `result`; 结果过大时会保留前三个字段, 将 `result` 替换为带 `truncated` 与 `preview` 的摘要, 并标记 `resultTruncated: true`. 凭据字段会脱敏.

```js
/**
 * @agent
 * @description 统计传入的文本字符数
 * @param {string} text 文本
 * @risk readonly
 * @confirm never
 */
let agentContext = ai.agent.context();
let text = new java.lang.String(agentContext.parameters.text);
ai.agent.result({ characters: text.codePointCount(0, text.length()) });
```

### ai.agent.context()

- <ins>**returns**</ins> { [object](dataTypes#object) | [null](dataTypes#null) } - 当前登记脚本的上下文快照, 普通脚本返回 `null`

每次调用返回独立对象, 修改它不会改变原始参数或后续读取的上下文.

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| runId | [string](dataTypes#string) | 所属 Agent 任务 ID |
| parameters | [object](dataTypes#object) | 经登记参数校验并补齐默认值的有效参数 |
| presetName | [string](dataTypes#string) \| [null](dataTypes#null) | 调用方传入的预设名称, 未指定时为空字符串或 null |

登记脚本也可使用 `engines.myEngine().execArgv` 读取执行参数. 宿主内置的 `agent/统计剪贴板字数.js` 和 `agent/清理下载目录旧安装包/` 演示单文件与项目登记. 清理示例默认 `dryRun: true`, 只预览系统下载目录内的旧安装包, 设置 `dryRun: false` 后才会删除; 不递归子目录.

## [m] ask

### ask(input, options?)

**`6.8.0`** **`Async`**

- **input** { [string](dataTypes#string) | [AiMessage](#aimessage) | [AiMessage](#aimessage)[[]](dataTypes#array) | [AiRequest](#airequest) } - 提示词, 消息或完整请求
- **[ options = `{}` ]** { [AiOptions](#aioptions) } - 目标和生成选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [string](dataTypes#string) 类型的生成文本

发起非流式请求, 并仅返回响应中的文本结果. 结构化输出仍以完整 JSON 文本字符串兑现.

## [m] chat

### chat(input, options?)

**`6.8.0`** **`Async`**

- **input** { [string](dataTypes#string) | [AiMessage](#aimessage) | [AiMessage](#aimessage)[[]](dataTypes#array) | [AiRequest](#airequest) } - 提示词, 消息或完整请求
- **[ options = `{}` ]** { [AiOptions](#aioptions) } - 目标和生成选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [AiResponse](#airesponse)

发起非流式请求, 并返回包含精确目标, 用量, 完成原因和推理文本的完整响应.

```js
let messages = [
    { role: 'system', content: 'Answer with one short sentence.' },
    { role: 'user', content: 'Introduce AutoJs6.' },
];

ai.chat(messages).then((response) => {
    console.log(response.target.id, response.provider, response.model);
    console.log(response.text);
    console.log(response.usage);
});
```

## [m] stream

### stream(input, options?)

**`6.8.0`** **`Async`**

- **input** { [string](dataTypes#string) | [AiMessage](#aimessage) | [AiMessage](#aimessage)[[]](dataTypes#array) | [AiRequest](#airequest) } - 提示词, 消息或完整请求
- **[ options = `{}` ]** { [AiOptions](#aioptions) } - 目标和生成选项
- <ins>**returns**</ins> { [AiStream](#aistream) } - 流式请求对象

发起流式请求并立即返回事件对象. `open`, `delta`, `chunk`, `usage` 和 `done` 分别提供目标元数据, 增量, 用量与完整响应.

```js
let stream = ai.stream('Count from 1 to 3');

stream
    .on('delta', (text, chunk) => {
        console.log(text, chunk.reasoning);
    })
    .on('done', (response) => {
        console.log(response.finishReason, response.usage);
    })
    .on('error', (error) => {
        console.error(error.code, error.message);
    });
```

## [m] session

### session(options?)

**`6.8.0`** **`Async`**

- **[ options = `{}` ]** { [AiSessionOptions](#aisessionoptions) | [null](dataTypes#null) } - 持久目标会话选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [AiSession](#aisession)

规划并打开一个插件目标的多轮会话. 不传选项或传入 `null` 时选择官方 3-Stone AI 插件声明的默认目标.

会话固定插件, 目标, 提供商, 模型, backend, 采样参数, 输出上限和超时. 后续轮次复用插件持有的 Conversation 上下文; 本地目标还可复用其 KV cache. 每次 [ask](#m-aisessionaskprompt), [chat](#m-aisessionchatprompt) 或 [stream](#m-aisessionstreamprompt) 只接收当前的新用户提示词.

```js
ai.session({
    system: 'Remember facts from earlier turns.',
    maxTokens: 128,
}).then((session) => {
    return session.ask('The project code is Orion.')
        .then(() => session.chat('What is the project code?'))
        .then((response) => {
            console.log(response.text);
            session.close();
        }, (error) => {
            session.close();
            throw error;
        });
});
```

## [m] catalog

### catalog(options?)

**`6.8.0`** **`Async`**

- **[ options = `{}` ]** { [AiCatalogOptions](#aicatalogoptions) | [null](dataTypes#null) } - 插件目录选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [AiTargetCatalog](#aitargetcatalog)

读取一个 AI Provider 插件公开的完整目标目录. 不传选项或传入 `null` 时选择官方 3-Stone AI 插件. 此方法只读取目录, 不创建生成会话, 也不接受 `target` 或生成控制选项.

目录同时描述本地模型和插件管理的在线服务. `defaultTarget` 是插件声明的默认目标 ID; 每个 `targets` 元素的完整 `id` 均可传给 [AiOptions](#aioptions) 的 `target`.

```js
ai.catalog().then((catalog) => {
    console.log(catalog.generation, catalog.defaultTarget);
    catalog.targets.forEach((target) => {
        console.log(target.id, target.displayName, target.locality);
        console.log(target.configured, target.available);
        console.log(target.backendProfiles);
    });
});
```

## 请求输入

### AiMessage

- **role** { `'system'` | `'user'` | `'assistant'` } - 消息角色
- **content** { [string](dataTypes#string) } - 非空纯文本内容

消息对象不能包含其他字段. 消息数组必须非空并以 `user` 消息结束. 消息顺序会原样传给目标.

### AiRequest

- **messages** { [AiMessage](#aimessage)[[]](dataTypes#array) } - 非空且以 `user` 结束的消息数组

AiRequest 是至少包含 `messages` 属性的可进行 JSON 序列化对象. `messages` 之外的属性按内联 [AiOptions](#aioptions) 处理. 同时传入第二个 `options` 参数时, 第二个参数中的同名属性覆盖内联选项.

以下输入会被转换为消息数组:

- 字符串转换为一条 `user` 消息.
- 单个 `user` 消息对象转换为单元素消息数组.
- 消息数组保持原顺序.
- 包含 `messages` 的对象使用其 `messages` 属性.

输入必须可由 `JSON.stringify` 序列化. 当前公开接口不接受工具定义或工具消息, 因此完成响应中的 `toolCalls` 固定为空数组.

### AiOptions

- **[ plugin ]** { [AiPluginSelector](#aipluginselector) } - 插件选择器
- **[ target ]** { [string](dataTypes#string) | [null](dataTypes#null) } - [AiTarget](#aitarget) 的完整 `id`
- **[ timeout = `120000` ]** { [number](dataTypes#number) | [null](dataTypes#null) } - 整次请求的绝对超时, 单位为毫秒
- **[ temperature ]** { [number](dataTypes#number) | [null](dataTypes#null) } - 非负有限采样温度
- **[ topK ]** { [number](dataTypes#number) | [null](dataTypes#null) } - 正整数候选 token 数
- **[ topP ]** { [number](dataTypes#number) | [null](dataTypes#null) } - `0..1` 范围内的有限核采样概率
- **[ maxTokens ]** { [number](dataTypes#number) | [null](dataTypes#null) } - `1..2147483647` 范围内的最大输出 token 数
- **[ backend ]** { `'cpu'` | `'gpu'` | `'npu'` | [null](dataTypes#null) } - 显式 backend profile
- **[ reasoning = `false` ]** { [boolean](dataTypes#boolean) | [null](dataTypes#null) } - 是否请求推理输出
- **[ structuredJson = `false` ]** { [boolean](dataTypes#boolean) | [null](dataTypes#null) } - 是否启用原生 JSON Schema 约束解码
- **[ responseSchema ]** { [Object](dataTypes#object) | [null](dataTypes#null) } - JSON Schema 对象; 提供时会隐式启用结构化输出

省略 `plugin` 和 `target` 时选择官方 3-Stone AI 插件声明的默认目标. 只提供 `target` 时在官方插件中精确选择该目标. 只提供 `plugin` 时选择该插件声明的默认目标. 同时提供时, `target` 必须存在于所选插件的 [AiTargetCatalog](#aitargetcatalog) 中.

目标 ID 是形如 `local:...` 或 `profile:...` 的稳定字符串. 必须完整传递, 不能从显示名称或模型名称推测. 目标不存在, 未配置, 不可用或能力不匹配时请求失败, 不会改选其他目标.

`timeout` 必须是 `1000..600000` 范围内的整数. `null` 与省略等价. 所有生成方法与目录读取的默认值均为 `120000` 毫秒. 选项只接受本节列出的规范属性名, 其他属性会使请求以 `INVALID_REQUEST` 失败.

`reasoning: true` 要求目标目录包含 `reasoning` 能力. 推理文本通过 `response.reasoning` 或流式块的 `reasoning` 属性返回. 不支持该能力的目标会以 `TARGET_CAPABILITY_MISMATCH` 失败.

`responseSchema` 必须是 JSON 对象, UTF-8 序列化后不能超过 64 KiB. 单独提供 `responseSchema` 等价于同时启用 `structuredJson`. 启用 `structuredJson` 但省略 schema 时使用 `{ "type": "object" }`; `structuredJson: false` 不能与非空 `responseSchema` 同时使用. 目标必须同时公开 `structured-json` 能力和 `response-json-schema` 控制.

`backend` 省略或为 `null` 时由目标使用默认 backend. 显式指定时, 目标必须公开 `backend-profile` 控制, 且 [AiTarget](#aitarget) 的 `backendProfiles` 中必须包含可用的对应项. 不可用的 profile 会以 `BACKEND_UNAVAILABLE` 失败. 在线目标通常不公开 backend profile.

官方插件的 LiteRT-LM 本地目标可公开 CPU, GPU 和 NPU. GPU 只有在 ABI 和 OpenCL 运行时前置条件满足时可用. NPU 当前固定为 `unavailable`, 并以 `npu-runtime-not-packaged` 表示插件未打包所需运行时. 在线目标的 `backendProfiles` 为空数组.

结构化模式使用插件原生约束解码并按严格 JSON 验证完成结果. [ai](#ai) 和 [ask](#m-ask) 仍兑现 JSON 文本字符串, [chat](#m-chat) 及流式 `done` 事件在 `response.text` 中提供完整 JSON 文本. `delta` 和 `chunk` 可能尚未构成完整 JSON, 只能在完成后解析.

插件报告的 `durationMillis` 只覆盖生成调用, 不包含宿主发现, 绑定, 目录读取或回调分发时间. [ai.stream](#m-stream) 会在完成前发出累计 `usage` 事件, `done` 响应中也包含同一最终用量.

### AiSessionOptions

AiSessionOptions 包含 [AiOptions](#aioptions) 的全部属性, 并增加以下属性:

- **[ system ]** { [string](dataTypes#string) } - 仅在创建 Conversation 时发送的非空系统指令

目标, 采样参数, 输出上限, 超时, backend, 推理和结构化输出配置在会话创建后不能按轮次修改. 目标还必须公开 `persistent-session` 能力.

会话轮次只接受一个非空字符串并将其作为 `user` 消息. `system` 只进入首轮上下文, 后续 Binder 请求不再次携带系统指令或既有消息.

同一会话一次只允许一个活动轮次. 并发轮次以 `BUSY` 失败, 但不会关闭正在运行的轮次. 正常完成后会话保持可用; 生成失败, 超时, 协议错误, Binder 失效, 输出字节上限终止或流式取消会关闭整个会话. 关闭后需要重新调用 [ai.session](#m-session).

### AiCatalogOptions

- **[ plugin ]** { [AiPluginSelector](#aipluginselector) } - 插件选择器
- **[ timeout = `120000` ]** { [number](dataTypes#number) | [null](dataTypes#null) } - 目录读取的绝对超时, 单位为毫秒

目录选项只接受 `plugin` 和 `timeout`. 返回目录已经包含目标配置状态, 可用性, 能力, 控制, 限制, HTTPS origins 和 backend 探测结果.

### AiPluginSelector

AiPluginSelector 接受以下三种形式:

- `true`: 选择官方 3-Stone AI 插件及其固定提供商 ID.
- [AiOfficialPluginSelection](#aiofficialpluginselection): 选择官方插件, 可显式固定 `providerId`.
- [AiPluginSelection](#aipluginselection): 通过精确 Android 服务组件选择插件, 并固定 `providerId`.

`false`, `null`, 字符串及包含未知字段的对象均不是有效选择器.

### AiOfficialPluginSelection

- **[ providerId = `'autojs6.three-stone-ai'` ]** { [string](dataTypes#string) | [null](dataTypes#null) } - 官方插件提供商 ID

此对象不能包含 `component`. 空对象 `{}` 与 `true` 等价. `providerId` 为 `null` 时使用官方默认值. 目标不属于插件选择器; 需要精确目标时另行传入完整 `target` ID.

### AiPluginSelection

- **component** { [AiPluginComponent](#aiplugincomponent) } - Android 服务组件
- **providerId** { [string](dataTypes#string) } - 插件声明的精确提供商 ID

`providerId` 必须匹配 `^[a-z0-9][a-z0-9._-]{0,127}$`. 宿主不会改选其他组件或提供商. 需要精确目标时另行传入完整 `target` ID.

### AiPluginComponent

- **packageName** { [string](dataTypes#string) } - 插件 APK 的精确 Android 包名
- **className** { [string](dataTypes#string) } - 插件 AI Provider 服务的精确类名

宿主仅绑定此处指定的组件, 不使用隐式服务选择.

### 结构化 JSON 示例

以下示例从官方 3-Stone AI 目录中选择支持结构化输出的可用目标. `responseSchema` 会隐式启用 `structuredJson`, 因此可省略 `structuredJson: true`. 返回值仍是字符串, 需要在 Promise 兑现后调用 `JSON.parse`.

```js
let schema = {
    type: 'object',
    properties: {
        answer: { type: 'string' },
        ok: { type: 'boolean' },
    },
    required: ['answer', 'ok'],
};

ai.catalog().then((catalog) => {
    let target = catalog.targets.find((item) => {
        return item.configured &&
            item.available &&
            item.capabilities.includes('structured-json') &&
            item.supportedControls.includes('response-json-schema');
    });
    if (!target) {
        throw new Error('No structured JSON target is available');
    }
    return ai.ask('Return answer as OK and ok as true.', {
        target: target.id,
        responseSchema: schema,
        maxTokens: 64,
    });
}).then((text) => {
    console.log(JSON.parse(text));
});
```

### 精确目标路由示例

以下示例先读取官方插件目录, 再用完整目标 ID 发起带有消息历史的单次请求. 示例优先选择已配置且可用的在线目标; 没有在线目标时使用插件声明的默认目标.

```js
let messages = [
    { role: 'system', content: 'Answer with one short sentence.' },
    { role: 'assistant', content: 'Understood.' },
    { role: 'user', content: 'Introduce AutoJs6.' },
];

ai.catalog({ timeout: 30000 }).then((catalog) => {
    let selectedTarget = catalog.targets.find((target) => {
        return target.locality === 'remote' && target.configured && target.available;
    }) || catalog.targets.find((target) => {
        return target.id === catalog.defaultTarget;
    });
    if (!selectedTarget) {
        throw new Error('No usable AI target is available');
    }
    return ai.chat(messages, {
        target: selectedTarget.id,
        timeout: 30000,
        temperature: 0.7,
        topP: 0.9,
        maxTokens: 128,
    });
}).then((response) => {
    console.log(response.target.id, response.provider, response.model);
    console.log(response.text, response.finishReason);
    console.log(response.usage);
}).catch((error) => {
    console.error(error.route, error.code, error.message);
});
```

需要固定精确组件时使用完整选择器. 第三方 AI Provider 插件应替换包名, 类名和提供商 ID.

```js
let plugin = {
    component: {
        packageName: 'io.github.example.ai',
        className: 'io.github.example.ai.provider.ExampleAiProviderService',
    },
    providerId: 'example.ai-provider',
};

ai.catalog({ plugin: plugin }).then((catalog) => {
    if (!catalog.defaultTarget) {
        throw new Error('The plugin has no default target');
    }
    return ai.chat('Reply with OK', {
        plugin: plugin,
        target: catalog.defaultTarget,
    });
}).then((response) => {
    console.log(response.plugin, response.target.id, response.text);
});
```

## 返回对象

### AiResponse

- **text** { [string](dataTypes#string) } - 生成文本; 结构化模式下为完整 JSON 文本
- **reasoning** { [string](dataTypes#string) } - 推理文本; 未请求或不可用时为空字符串
- **toolCalls** { [Array](dataTypes#array) } - 空数组
- **usage** { [AiUsage](#aiusage) } - 最终用量
- **finishReason** { `'stop'` | `'length'` | `'tool_calls'` | `'content_filter'` | `'error'` | `'other'` } - 协议完成原因
- **message** { [null](dataTypes#null) } - 固定为 `null`
- **error** { [null](dataTypes#null) } - 固定为 `null`; 失败通过 Promise 拒绝或 `error` 事件报告
- **raw** { [null](dataTypes#null) } - 固定为 `null`
- **profile** { [AiTargetProfileReference](#aitargetprofilereference) | [null](dataTypes#null) } - 在线目标的插件管理档案引用; 本地目标为 `null`
- **target** { [AiTarget](#aitarget) } - 实际解析的完整目标元数据
- **plugin** { [AiPluginIdentity](#aipluginidentity) } - 实际绑定的插件身份
- **route** { `'plugin'` } - 插件路由标识
- **provider** { [string](dataTypes#string) } - 实际提供商 ID
- **model** { [string](dataTypes#string) } - 实际模型 ID

### AiStreamMetadata

- **route** { `'plugin'` } - 插件路由标识
- **provider** { [string](dataTypes#string) } - 实际提供商 ID
- **model** { [string](dataTypes#string) } - 实际模型 ID
- **target** { [AiTarget](#aitarget) } - 实际解析的完整目标元数据
- **profile** { [AiTargetProfileReference](#aitargetprofilereference) | [null](dataTypes#null) } - 在线目标的插件管理档案引用
- **plugin** { [AiPluginIdentity](#aipluginidentity) } - 实际绑定的插件身份

### AiStreamChunk

- **text** { [string](dataTypes#string) } - 当前文本增量; 结构化模式下可能尚不是完整 JSON
- **reasoning** { [string](dataTypes#string) } - 当前推理增量; 纯推理块中 `text` 为空字符串
- **toolCalls** { [Array](dataTypes#array) } - 空数组
- **usage** { [null](dataTypes#null) } - 固定为 `null`; 用量通过独立 `usage` 事件报告
- **finishReason** { [null](dataTypes#null) } - 固定为 `null`
- **done** { `false` } - 固定为 `false`; 正常完成通过 `done` 事件报告
- **raw** { [null](dataTypes#null) } - 固定为 `null`

### AiTargetCatalog

- **generation** { [string](dataTypes#string) } - 当前目录快照 generation
- **plugin** { [AiPluginIdentity](#aipluginidentity) } - 目录所属插件
- **defaultTarget** { [string](dataTypes#string) | [null](dataTypes#null) } - 插件声明的默认目标 ID
- **targets** { [AiTarget](#aitarget)[[]](dataTypes#array) } - 完整目标列表

`defaultTarget` 与 `targets` 中唯一的 `isDefault: true` 条目一致. generation 会反映目录配置或运行时探测变化, 调用方不应跨 generation 缓存可用性判断.

### AiTarget

- **id** { [string](dataTypes#string) } - `local:...` 或 `profile:...` 形式的稳定目标 ID
- **displayName** { [string](dataTypes#string) } - 面向用户的目标名称
- **provider** { [string](dataTypes#string) } - 目标提供商 ID
- **profile** { [string](dataTypes#string) | [null](dataTypes#null) } - 插件管理的在线档案 ID; 本地目标为 `null`
- **model** { [string](dataTypes#string) } - 模型 ID
- **locality** { `'local'` | `'remote'` | `'hybrid'` } - 数据处理位置
- **credentialMode** { `'none'` | `'plugin-managed'` } - 凭据归属; 凭据内容不会返回宿主或脚本
- **configured** { [boolean](dataTypes#boolean) } - 目标所需配置是否完整
- **available** { [boolean](dataTypes#boolean) } - 当前是否可规划生成
- **availability** { `'available'` | `'unavailable'` } - 协议可用性状态
- **isDefault** { [boolean](dataTypes#boolean) } - 是否为插件声明的默认目标
- **capabilities** { [string](dataTypes#string)[[]](dataTypes#array) } - 目标能力 ID
- **supportedControls** { [string](dataTypes#string)[[]](dataTypes#array) } - 目标接受的生成控制 ID
- **limits** {{ maximumContextBytes: [number](dataTypes#number); maximumOutputBytes: [number](dataTypes#number) }} - 协议字节上限
- **origins** { [string](dataTypes#string)[[]](dataTypes#array) } - 远程或混合目标声明的 HTTPS origins; 本地目标为空数组
- **backendProfiles** { [AiBackendProfile](#aibackendprofile)[[]](dataTypes#array) } - backend profile 及当前设备可用性

能力 ID 当前包括 `streaming`, `reasoning`, `tools`, `structured-json`, `usage` 和 `persistent-session`. 控制 ID 当前包括 `maximum-output-tokens`, `temperature`, `top-k`, `top-p`, `response-json-schema` 和 `backend-profile`. 调用方应按字符串集合判断, 不应假设每个目标都支持全部能力或控制.

目录中的字节上限来自插件协议, 不等同于 token 上限. `configured: false` 的目标必然不可用; 此类目标仍保留在目录中, 便于 UI 和脚本引导用户完成配置.

### AiPluginIdentity

- **provider** { [string](dataTypes#string) } - 插件提供商 ID
- **component** { [AiPluginComponent](#aiplugincomponent) } - 实际绑定的 Android 服务组件

### AiTargetProfileReference

- **id** { [string](dataTypes#string) } - 插件管理的在线档案 ID
- **provider** { [string](dataTypes#string) } - 目标提供商 ID
- **model** { [string](dataTypes#string) } - 模型 ID
- **target** { [string](dataTypes#string) } - 完整目标 ID

### AiBackendProfile

- **id** { `'cpu'` | `'gpu'` | `'npu'` } - 可传给 `backend` 的稳定 profile ID
- **availability** { `'available'` | `'unavailable'` } - 当前插件进程和设备的运行时前置条件状态
- **[ unavailableReason ]** { `'abi-unsupported'` | `'opencl-library-unavailable'` | `'npu-runtime-not-packaged'` } - 仅在 `unavailable` 时存在的稳定原因

`available` 不是特定模型必然能够初始化的保证. 它用于在生成前排除 ABI, 动态链接命名空间和未打包运行时等确定性问题; 最终兼容性仍由目标在对应 backend 上的初始化结果决定. backend 探测结果会参与目录 generation.

### AiUsage

- **inputTokens** { [number](dataTypes#number) | [null](dataTypes#null) } - 输入 token 数
- **outputTokens** { [number](dataTypes#number) | [null](dataTypes#null) } - 输出 token 数
- **totalTokens** { [number](dataTypes#number) | [null](dataTypes#null) } - token 总数
- **reasoningTokens** { [number](dataTypes#number) | [null](dataTypes#null) } - 推理 token 数
- **cachedInputTokens** { [number](dataTypes#number) | [null](dataTypes#null) } - 缓存输入 token 数
- **durationMillis** { [number](dataTypes#number) | [null](dataTypes#null) } - 插件实测生成耗时
- **raw** { [null](dataTypes#null) } - 固定为 `null`

协议要求上述五个 token 计数至少有一个非空. 各字段均为插件报告值; 宿主不会根据字符数估算或改写.

## AiSession

AiSession 表示一个由 AI Provider 插件持有的持久 Conversation. 在线目标的档案和凭据仍由插件管理. 会话保持打开时会占用插件的会话准入和目标资源, 不再使用时应调用 [close](#m-aisessionclose).

### [p#] AiSession#provider

**`6.8.0`** **`READONLY`**

- { [string](dataTypes#string) }

会话固定的目标提供商 ID.

### [p#] AiSession#model

**`6.8.0`** **`READONLY`**

- { [string](dataTypes#string) }

会话规划阶段解析并固定的模型 ID.

### [p#] AiSession#target

**`6.8.0`** **`READONLY`**

- { [string](dataTypes#string) }

会话规划阶段解析并固定的完整目标 ID.

### [p#] AiSession#profile

**`6.8.0`** **`READONLY`**

- { [string](dataTypes#string) | [null](dataTypes#null) }

在线目标的插件管理档案 ID; 本地目标为 `null`.

### [p#] AiSession#backend

**`6.8.0`** **`READONLY`**

- { `'cpu'` | `'gpu'` | `'npu'` | [null](dataTypes#null) }

会话固定的显式 backend profile. 未显式指定时为 `null`.

### [p#] AiSession#state

**`6.8.0`** **`READONLY`**

- { `'ready'` | `'closed'` }

当前会话状态. `ready` 表示会话可接受轮次, 但同一时间仍只允许一个活动轮次.

### [p#] AiSession#isClosed

**`6.8.0`** **`READONLY`**

- { [boolean](dataTypes#boolean) }

会话是否已经关闭或因终止错误失效.

### [m#] AiSession#ask(prompt)

**`6.8.0`** **`Async`**

- **prompt** { [string](dataTypes#string) } - 当前轮次的新用户提示词
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [string](dataTypes#string) 类型的生成文本

在保留既有 Conversation 上下文的同时发起一个非流式轮次, 并仅返回文本结果. 结构化会话返回完整 JSON 文本字符串. 此方法不接受消息数组或按轮次生成选项.

### [m#] AiSession#chat(prompt)

**`6.8.0`** **`Async`**

- **prompt** { [string](dataTypes#string) } - 当前轮次的新用户提示词
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) } - 兑现值为 [AiResponse](#airesponse)

在保留既有 Conversation 上下文的同时发起一个非流式轮次, 并返回完整响应.

### [m#] AiSession#stream(prompt)

**`6.8.0`** **`Async`**

- **prompt** { [string](dataTypes#string) } - 当前轮次的新用户提示词
- <ins>**returns**</ins> { [AiStream](#aistream) } - 当前轮次的流式请求对象

在保留既有 Conversation 上下文的同时发起一个流式轮次. 事件形状与普通流式请求相同.

调用返回对象的 `cancel()` 会关闭整个 AiSession, 因为取消后的插件 Conversation 不会继续复用. `error` 事件, 超时或协议错误也会使会话进入 `closed` 状态.

### [m#] AiSession#close()

**`6.8.0`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

关闭会话, 取消活动轮次并释放插件 Conversation, Binder 连接和目标资源. 重复调用不会产生额外效果.

## AiStream

- <ins>**extends**</ins> { [EventEmitter](eventEmitterType) }

AiStream 是单次流式 AI 请求的事件对象. 它继承 [EventEmitter](eventEmitterType) 的 `addListener`, `eventNames`, `listenerCount`, `listeners`, `prependListener`, `prependOnceListener`, `removeAllListeners`, `removeListener` 和 `setMaxListeners` 等方法.

### [p#] AiStream#state

**`6.8.0`** **`READONLY`**

- { `'created'` | `'open'` | `'done'` | `'error'` | `'cancelled'` }

当前流状态.

### [p#] AiStream#isDone

**`6.8.0`** **`READONLY`**

- { [boolean](dataTypes#boolean) }

流是否已经结束.

### [m#] AiStream#on(eventName, listener)

**`6.8.0`**

- **eventName** { [string](dataTypes#string) } - 事件名称
- **listener** { [Function](dataTypes#function) } - 事件监听器
- <ins>**returns**</ins> { [AiStream](#aistream) } - 当前流对象

注册持续事件监听器.

### [m#] AiStream#once(eventName, listener)

**`6.8.0`**

- **eventName** { [string](dataTypes#string) } - 事件名称
- **listener** { [Function](dataTypes#function) } - 单次事件监听器
- <ins>**returns**</ins> { [AiStream](#aistream) } - 当前流对象

注册仅执行一次的事件监听器.

### [m#] AiStream#cancel()

**`6.8.0`**

- <ins>**returns**</ins> { [AiStream](#aistream) } - 当前流对象

取消当前请求并终止流. 重复调用不会再次取消. 成功接受取消操作后触发 `cancelled` 事件.

## AiStream 事件

事件监听器参数:

| 事件 | 监听器参数 | 说明 |
| --- | --- | --- |
| `open` | `metadata` { [AiStreamMetadata](#aistreammetadata) } | 请求已打开 |
| `delta` | `text` { [string](dataTypes#string) }, `chunk` { [AiStreamChunk](#aistreamchunk) } | 收到文本或推理增量 |
| `chunk` | `chunk` { [AiStreamChunk](#aistreamchunk) } | 收到规范化增量对象 |
| `usage` | `usage` { [AiUsage](#aiusage) } | 收到最终累计用量 |
| `done` | `response` { [AiResponse](#airesponse) } | 流正常完成 |
| `error` | `error` { [AiError](#aierror) } | 流失败 |
| `cancelled` | 无 | 流被调用方取消 |

`delta` 的 `text` 参数对应 `chunk.text`. 当事件只包含推理增量时, `text` 可能为空字符串, 此时使用 `chunk.reasoning`. `chunk.usage` 固定为 `null`; 最终累计用量通过 `usage` 事件发出, 并再次出现在 `done` 响应中.

### AiError

- **name** { [string](dataTypes#string) } - 异常类名称
- **message** { [string](dataTypes#string) } - 稳定且不含敏感配置的错误消息
- **route** { `'plugin'` } - 插件路由标识
- **code** { [AiErrorCode](#aierrorcode) } - 稳定错误码

Promise 拒绝和流式 `error` 事件使用同一错误形状.

### AiErrorCode

| 错误码 | 含义 |
| --- | --- |
| `INVALID_REQUEST` | 输入, 选择器或选项无效 |
| `AI_PROVIDER_UNAVAILABLE` | 插件服务未安装或不可发现 |
| `AI_PROVIDER_DISABLED` | 插件组件被禁用 |
| `AI_PROVIDER_REJECTED` | 插件身份, 签名, 权限或协议协商被拒绝 |
| `BUSY` | 插件当前不接受新的并发请求 |
| `FUSED` | 插件连接因安全或协议违规被熔断 |
| `CANCELLED` | 请求被取消 |
| `TIMED_OUT` | 请求或会话轮次超时 |
| `BINDER_DIED` | 插件进程或 Binder 连接失效 |
| `TARGET_NOT_FOUND` | 完整目标 ID 不存在; 应重新读取 `ai.catalog()` |
| `TARGET_NOT_CONFIGURED` | 目标存在, 但插件管理配置不完整 |
| `TARGET_UNAVAILABLE` | 目标已配置, 但当前不可用 |
| `TARGET_CAPABILITY_MISMATCH` | 目标不满足流式, 推理, 结构化输出或持久会话等要求 |
| `BACKEND_UNAVAILABLE` | 显式 backend 不存在或当前不可用 |
| `SESSION_CLOSED` | 持久会话已经关闭 |
| `SESSION_REJECTED` | 插件拒绝创建会话或继续轮次 |
| `PROVIDER_FAILED` | 目标提供商执行失败 |
| `INTERNAL_FAILURE` | 宿主内部编排失败 |

错误码不会触发自动目标替换或路由回退. 对 `TARGET_NOT_FOUND`, `TARGET_NOT_CONFIGURED`, `TARGET_UNAVAILABLE`, `TARGET_CAPABILITY_MISMATCH` 和 `BACKEND_UNAVAILABLE`, 应重新检查目录中的目标状态, 能力, 控制和 backend profile 后显式重试.
