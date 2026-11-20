# 工作簿对象 (Workbook)

<!-- runtime-support:begin Workbook# -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `Workbook` 对象 | `autojs6:xlsx` | `autojs6:xlsx` | `host.xlsx` |
| 状态 | 已支持 30 项 | 已支持 30 项 | 已支持 30 项 | 需授权 30 项 |
| 授权 | - | - | - | `xlsx.control` 30 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

Workbook 是 [xlsx.open](xlsx#m-open) 与 [xlsx.create](xlsx#m-create) 返回的工作簿对象, 对应插件进程中一个打开的工作簿. 用它取得 [工作表](xlsxSheetType), 管理工作表, 注册样式, 重算公式并保存到文件.

每个方法都有同步形态与 `Async` 形态, 参数与结果一致, 规则同 [xlsx 模块](xlsx#同步-异步与进度): 同步形态阻塞当前脚本线程, `Async` 形态返回带 `cancel()` 的 [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise). 失败时抛出 (或拒绝为) [XlsxError](xlsx#c-xlsxerror). 只有 [saveAsync](#m-saveasync) 报告进度.

修改都作用于插件内存中的工作簿, 调用 [save](#m-save) 后才写入文件; 不保存就 [close](#m-close) 时丢弃全部修改. 同一工作簿的调用在插件中依次执行.

以 `stream` 模式打开的工作簿 ([mode](#p-mode) 为 `'stream'`) 只能读取: [info](#m-info), [sheetNames](#m-sheetnames), [sheet](#m-sheet) 与工作表的读取方法可用, 工作表操作, [createStyle](#m-createstyle), [recalc](#m-recalc) 与 [save](#m-save) 失败于 `READ_ONLY`. 见 [读取模式与大表](xlsx#读取模式与大表).

```js
let wb = xlsx.open('./sales.xlsx');
try {
    console.log(wb.toString()); // Workbook { format: xlsx, mode: full }
    console.log(wb.sheetNames()); // [ '一月', '二月' ]
    let sheet = wb.addSheet('汇总', { index: 1 });
    sheet.setRows(1, [['月份', '合计'], ['一月', { f: "SUM('一月'!C:C)" }], ['二月', { f: "SUM('二月'!C:C)" }]]);
    wb.save();
} finally {
    wb.close();
}
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">Workbook</p>

---

## [@] Workbook

**`6.8.1`**

工作簿对象. 不能用 `new` 构造, 只由 [xlsx.open](xlsx#m-open), [xlsx.create](xlsx#m-create) 及其 `Async` 形态产生.

每个打开的工作簿占用一个句柄, 每个脚本的工作簿与 [写出器](xlsxWriterType) 合计至多 16 个 (超出时失败于 `TOO_MANY_HANDLES`). 工作簿在插件中保持打开, 直到调用 [close](#m-close) 或脚本结束 (此时自动关闭, 不保存). 30 分钟内没有调用且没有进行中的操作时, 插件关闭该工作簿, 之后的调用失败于 `SESSION_CLOSED`.

## [p#] format

**`6.8.1`**

- { `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'` }

打开或新建时的文件格式. 以其他格式 [保存](#m-save) 不改变此属性.

## [p#] mode

**`6.8.1`**

- { `'full'` | `'stream'` }

打开时实际采用的载入方式. 选项 `mode` 为 `'auto'` 时为插件按表的大小选定的方式, [xlsx.create](xlsx#m-create) 新建的工作簿为 `'full'`. 见 [读取模式与大表](xlsx#读取模式与大表).

## [p#] isClosed

**`6.8.1`**

- { [boolean](dataTypes#boolean) }

是否已调用 [close](#m-close) 关闭.

## [m#] info

### wb.info()

**`6.8.1`**

- <ins>**returns**</ins> { [SheetFileInfo](xlsx#sheetfileinfo) }

读取工作簿信息. 字段同 [xlsx.info](xlsx#m-info), 其中 `mode` 为打开时实际采用的方式, 工作表的 `rows`, `cols` 与 `dimension` 反映当前 (含未保存的修改) 的内容, `sizeBytes` 为打开时文件的大小 (新建的工作簿为 `0`).

## [m#] infoAsync

### wb.infoAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetFileInfo](xlsx#sheetfileinfo)&gt; }

## [m#] sheetNames

### wb.sheetNames()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) }

按顺序返回全部工作表的名称, 包括隐藏的工作表.

## [m#] sheetNamesAsync

### wb.sheetNamesAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[string](dataTypes#string)[[]](dataTypes#array)&gt; }

## [m#] sheet

### wb.sheet(nameOrIndex)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- <ins>**returns**</ins> { [Sheet](xlsxSheetType) }

取得工作表对象. 工作表不存在时失败于 `SHEET_NOT_FOUND`. 同一工作表总是返回同一个对象.

工作表对象按名称指向工作表: [renameSheet](#m-renamesheet) 之后它的 `name` 随之改变, [removeSheet](#m-removesheet) 之后对它的调用失败于 `SHEET_NOT_FOUND`.

```js
let wb = xlsx.open('./report.xlsx');
let first = wb.sheet(1);
console.log(first === wb.sheet(first.name)); // true
wb.close();
```

## [m#] sheetAsync

### wb.sheetAsync(nameOrIndex)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Sheet](xlsxSheetType)&gt; }

## [m#] addSheet

### wb.addSheet(name, options?)

**`6.8.1`**

- **name** { [string](dataTypes#string) } - 新工作表的名称
- **[ options ]** {{ index?: [number](dataTypes#number) }} - `index` 为新工作表的位置 (从 1 计), 默认放在最后
- <ins>**returns**</ins> { [Sheet](xlsxSheetType) }

新建一个空的工作表并返回它. `index` 超出 1 至工作表数加 1 时失败于 `INVALID_ARGUMENT`.

工作表名称的规则 (同样用于 [renameSheet](#m-renamesheet) 与 [copySheet](#m-copysheet)): 1 至 31 个字符; 不含 `/`, `?`, `*`, `[`, `]`, `:` 与反斜杠; 不以 `'` 开头或结尾; 不区分大小写地与其他工作表不同名. 不符合时失败于 `INVALID_ARGUMENT`.

csv 与 tsv 工作簿可以添加工作表, 但保存为 csv 或 tsv 时只写出一个工作表, 见 [save](#m-save).

## [m#] addSheetAsync

### wb.addSheetAsync(name, options?)

**`6.8.1`** **`Async`**

- **name** { [string](dataTypes#string) } - 新工作表的名称
- **[ options ]** {{ index?: [number](dataTypes#number) }} - 新工作表的位置
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Sheet](xlsxSheetType)&gt; }

## [m#] removeSheet

### wb.removeSheet(nameOrIndex)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- <ins>**returns**</ins> { [void](dataTypes#void) }

删除工作表. 与 Excel 相同, 工作簿中引用该工作表的公式与定义名称先改为 `#REF!`. 不能删除唯一的工作表或最后一个可见的工作表 (失败于 `INVALID_ARGUMENT`). 之后对该工作表对象的调用失败于 `SHEET_NOT_FOUND` (消息为 "the sheet 'x' was removed").

## [m#] removeSheetAsync

### wb.removeSheetAsync(nameOrIndex)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] renameSheet

### wb.renameSheet(nameOrIndex, name)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **name** { [string](dataTypes#string) } - 新名称, 规则见 [addSheet](#m-addsheet)
- <ins>**returns**</ins> { [void](dataTypes#void) }

重命名工作表. 已取得的工作表对象的 `name` 随之改变. 只改变大小写 (例如 `'sheet1'` 改为 `'Sheet1'`) 也可以.

## [m#] renameSheetAsync

### wb.renameSheetAsync(nameOrIndex, name)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **name** { [string](dataTypes#string) } - 新名称
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] copySheet

### wb.copySheet(nameOrIndex, name)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 要复制的工作表名称, 或从 1 计的序号
- **name** { [string](dataTypes#string) } - 副本的名称, 规则见 [addSheet](#m-addsheet)
- <ins>**returns**</ins> { [Sheet](xlsxSheetType) } - 副本

复制工作表, 副本放在最后. 值, 公式, 样式与工作表的设置一并复制; xlsx 的副本带有自己的批注与表格 (表格名称加后缀 `_2` 等), 数据透视表与页眉页脚中的图片不复制.

## [m#] copySheetAsync

### wb.copySheetAsync(nameOrIndex, name)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 要复制的工作表名称, 或从 1 计的序号
- **name** { [string](dataTypes#string) } - 副本的名称
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[Sheet](xlsxSheetType)&gt; }

## [m#] moveSheet

### wb.moveSheet(nameOrIndex, index)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **index** { [number](dataTypes#number) } - 移动后的位置, 从 1 计
- <ins>**returns**</ins> { [void](dataTypes#void) }

把工作表移到第 `index` 个位置, 其他工作表依次顺延. `index` 超出 1 至工作表数时失败于 `INVALID_ARGUMENT`.

```js
let wb = xlsx.open('./report.xlsx');
wb.moveSheet('汇总', 1);
console.log(wb.sheet('汇总').index); // 1
wb.save();
wb.close();
```

## [m#] moveSheetAsync

### wb.moveSheetAsync(nameOrIndex, index)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **index** { [number](dataTypes#number) } - 移动后的位置, 从 1 计
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setSheetHidden

### wb.setSheetHidden(nameOrIndex, hidden)

**`6.8.1`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **hidden** { [boolean](dataTypes#boolean) } - `true` 隐藏, `false` 显示
- <ins>**returns**</ins> { [void](dataTypes#void) }

隐藏或显示工作表. 不能隐藏最后一个可见的工作表 (失败于 `INVALID_ARGUMENT`). 隐藏的是当前活动的工作表时, 打开文件时显示的工作表改为一个可见的工作表. 隐藏的工作表仍可读写, [info](#m-info) 中它的 `hidden` 为 `true`.

## [m#] setSheetHiddenAsync

### wb.setSheetHiddenAsync(nameOrIndex, hidden)

**`6.8.1`** **`Async`**

- **nameOrIndex** { [string](dataTypes#string) | [number](dataTypes#number) } - 工作表名称, 或从 1 计的序号
- **hidden** { [boolean](dataTypes#boolean) } - `true` 隐藏, `false` 显示
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] createStyle

### wb.createStyle(spec)

**`6.8.1`**

- **spec** { [StyleSpec](xlsx#stylespec) } - 样式规格
- <ins>**returns**</ins> { [number](dataTypes#number) } - 样式 id

在工作簿中登记一个样式, 返回它的 id. 这个 id 可以传给本工作簿的 [Sheet#set](xlsxSheetType#m-set), [Sheet#setRows](xlsxSheetType#m-setrows) 的 `style` 与 [Sheet#setStyle](xlsxSheetType#m-setstyle), 效果同直接传入该规格: 叠加在单元格已有的样式上, 只改规格中给出的键. 同一样式反复使用时, 先登记再传 id 比每次传规格对象更快.

读取选项 `cells: true` 得到的 [CellDetail](xlsx#celldetail) 的 `style` 是文件中已有样式的 id, 把它传给上述方法时整体替换单元格的样式, 可用于把一个单元格的样式复制到其他单元格.

样式 id 只在本工作簿中有效. 一个工作簿中不同样式的数目有上限, 见 [StyleSpec](xlsx#stylespec).

```js
let wb = xlsx.open('./report.xlsx');
let sheet = wb.sheet(1);
let warn = wb.createStyle({ font: { color: '#C00000', bold: true }, fill: '#FCE4D6' });
sheet.find('逾期').forEach(hit => sheet.setStyle(hit.ref, warn));
// 把 A1 的样式整体复制到 A2:A10.
sheet.setStyle('A2:A10', sheet.cell('A1', { cells: true }).style);
wb.save();
wb.close();
```

## [m#] createStyleAsync

### wb.createStyleAsync(spec)

**`6.8.1`** **`Async`**

- **spec** { [StyleSpec](xlsx#stylespec) } - 样式规格
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; }

## [m#] recalc

### wb.recalc()

**`6.8.1`**

- <ins>**returns**</ins> {{ formulas: [number](dataTypes#number); evaluated: [number](dataTypes#number); warnings: [string](dataTypes#string)[[]](dataTypes#array) }} - 公式单元格数, 得到新计算结果的个数, 警告 (英文)

重算全部工作表的全部公式, 更新缓存的计算结果, 之后读取公式单元格得到新的结果. 不论有无改动都计算. 不能计算的公式按 [公式](xlsx#公式) 中的规则处理并记入 `warnings`, 它们不计入 `evaluated`.

重算只改变内存中的工作簿, 需要 [save](#m-save) 才写入文件. 保存时插件本来就会在有值的改动后计算公式, 所以 `recalc` 主要用于在保存前读取计算结果, 或用于修正其他程序留下的缓存值.

```js
let wb = xlsx.open('./budget.xlsx');
let sheet = wb.sheet('明细');
sheet.set('B2', 1200);
let r = wb.recalc();
console.log(r.formulas, r.evaluated, r.warnings);
console.log(wb.sheet('汇总').cell('B1')); // 新的合计.
wb.save();
wb.close();
```

## [m#] recalcAsync

### wb.recalcAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ formulas: [number](dataTypes#number); evaluated: [number](dataTypes#number); warnings: [string](dataTypes#string)[[]](dataTypes#array) }}&gt; }

## [m#] save

### wb.save(output?, options?)

**`6.8.1`**

- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时保存回打开的文件
- **[ options ]** {{
    - format?: `'xlsx'` | `'xlsm'` | `'xls'` | `'ods'` | `'csv'` | `'tsv'`;
    - password?: [string](dataTypes#string) | [null](dataTypes#null);
    - evaluate?: [boolean](dataTypes#boolean);
- }} - 保存选项
- <ins>**returns**</ins> { [SheetResult](xlsx#sheetresult) }

把工作簿写入文件. 只给一个对象参数时, 它被视为 `options`, 即 `wb.save({ password: 'x' })` 保存回打开的文件.

- 输出: 省略 `output` 时保存回打开的文件. [xlsx.create](xlsx#m-create) 新建的工作簿没有文件, 必须给出 `output`, 否则失败于 `INVALID_ARGUMENT` (消息为 "save needs an output path for a workbook made by xlsx.create"). 文件先写到临时文件, 成功后才替换目标, 失败或取消时目标保持原样.
- 格式: 依次取 `format`, `output` 的扩展名, 工作簿打开时的格式, 最后为 `'xlsx'`.
- 密码: 省略 `password` 时沿用打开时的密码 (未加密的仍不加密); 为非空字符串时以它加密; 为 `''` 或 `null` 时去掉加密. 加密方式见 [加密与密码](xlsx#加密与密码).
- 计算: `evaluate` 默认 `true`, 有值的改动后保存时计算公式并写入缓存值; 为 `false` 时跳过计算, 并设置打开时重算. 见 [公式](xlsx#公式).

保存不改变工作簿本身: 之后的修改与保存仍基于内存中的工作簿, [format](#p-format) 也不变.

以其他格式保存:

- xlsx 与 xls 互存: 写出转换后的副本, 保留工作表 (顺序, 名称, 可见性, 活动工作表), 值, 公式与缓存结果, 富文本, 样式, 合并区域, 列宽, 行高, 冻结窗格, 自动筛选, 超链接, 批注, 图片, 数据有效性, 定义名称, 打印区域, 网格线, 从右到左与 1904 日期系统. 保存为 xls 时颜色换为调色板中最接近的颜色, 超出 65,536 行或 256 列, 或者需要超过 4,000 个样式时失败于 `LIMIT_EXCEEDED`; xls 无法容纳的公式 (较新的函数, 结构化引用) 保留缓存值; 条件格式, 表格 (单元格保留), 数据透视表, 图表等绘图, 工作表保护与宏不保留. 这些都在 `warnings` 中说明.
- xlsm: 打开的 xlsm 保存为 xlsm 时保留宏; 保存为 xlsx 时去掉宏并给出警告. 不含宏的工作簿 (包括新建的) 保存为 xlsm 失败于 `UNSUPPORTED`.
- ods (需要插件 1.1.0 及以上版本): 写出转换后的副本, 单元格数上限是 xlsx 整载上限的一半. 保留与丢弃的内容见 [ods](xlsx#ods), 丢弃的内容以一条 `ODS_LOSSY` 警告列出; 不能转换为 OpenFormula 的公式保留缓存值并给出 `ODS_FORMULA_KEPT_VALUE` 警告. ods 没有 "打开时重算" 的标记, 以 `evaluate: false` 保存时改动过的公式保留旧值并给出警告. 打开的 ods 保存为 xlsx 或 xls 时, 按内部模型写出, 载入时已丢弃的内容不会恢复.
- csv 与 tsv: 只写出第一个可见的工作表, 有多个工作表时给出警告; 不保存样式与版式, 公式写出其计算结果. 打开的 csv 或 tsv 沿用文件的编码, BOM 与行尾 (同一格式时还沿用分隔符), 其他工作簿写出带 BOM 的 UTF-8. 只在最后一行之后追加了行时, 原有内容按字节保留, 新行按文件的编码与分隔符追加. 输出总是明文: 打开时的密码被去掉并在 `warnings` 中说明, 显式给出非空的 `password` 失败于 `UNSUPPORTED`.

```js
let wb = xlsx.open('./data.xlsx', { password: 'old' });
try {
    wb.sheet(1).set('A1', '已核对');
    wb.save(); // 沿用密码 'old'.
    wb.save('./data-plain.xlsx', { password: null }); // 去掉加密的副本.
    let r = wb.save('./data.xls'); // 按扩展名保存为 xls.
    r.warnings.forEach(w => console.warn(w));
} finally {
    wb.close();
}
```

## [m#] saveAsync

### wb.saveAsync(output?, options?)

**`6.8.1`** **`Async`**

- **[ output ]** { [string](dataTypes#string) } - 输出路径, 省略时保存回打开的文件
- **[ options ]** {{ format?: [string](dataTypes#string); password?: [string](dataTypes#string) | [null](dataTypes#null); evaluate?: [boolean](dataTypes#boolean); onProgress?: [Function](dataTypes#function) }} - 保存选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[SheetResult](xlsx#sheetresult)&gt; }

与 [save](#m-save) 相同, 另外接受 `onProgress`. 进度的 `stage` 为 `'save'`, `current` 与 `total` 为已写出的行数与总行数, 写完后报告一次 `100`. 见 [Progress](xlsx#progress).

```js
let wb = xlsx.open('./big.xlsx');
wb.saveAsync('./big-copy.xls', {
    onProgress: p => console.log(p.stage, p.percent < 0 ? '?' : p.percent + '%'),
}).then(r => {
    console.log(r.path);
    wb.close();
}, e => {
    console.error(e.toString());
    wb.close();
});
```

## [m#] close

### wb.close()

**`6.8.1`**

- <ins>**returns**</ins> { [void](dataTypes#void) }

关闭工作簿, 释放插件中的资源与句柄名额, 未保存的修改被丢弃. 重复调用没有副作用. 之后对工作簿及其工作表对象的调用失败于 `SESSION_CLOSED`.

## [m#] closeAsync

### wb.closeAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] toString

### wb.toString()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string) } - 形如 `Workbook { format: xlsx, mode: full }`, 关闭后附加 `, closed`
