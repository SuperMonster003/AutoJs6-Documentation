# 工作表对象 (Sheet)

<!-- runtime-support:begin Sheet# -->
<!-- 本段由 generator/runtime-support.js 根据 AutoJs6 运行时覆盖矩阵生成, 不要手动修改; 数据源 ksp -->

| 运行时支持 | Rhino | Node.js 主线程 | Node.js Worker | Bun |
| --- | --- | --- | --- | --- |
| 入口 | `Sheet` 对象 | `autojs6:xlsx` | `autojs6:xlsx` | `host.xlsx` |
| 状态 | 已支持 74 项 | 已支持 74 项 | 已支持 74 项 | 需授权 74 项 |
| 授权 | - | - | - | `xlsx.control` 74 项 |

各 API 在同一运行时中的入口, 状态与授权一致, 没有差异项.

Node.js 与 Bun 的导入方式, 异步返回值与授权检查见 [运行时 API](runtimeApis#执行方式).

<!-- runtime-support:end -->

Sheet 是 [Workbook#sheet](xlsxWorkbookType#m-sheet), [Workbook#addSheet](xlsxWorkbookType#m-addsheet) 与 [Workbook#copySheet](xlsxWorkbookType#m-copysheet) 返回的工作表对象, 指向打开的工作簿中的一个工作表. 用它读取行与单元格, 写入值与公式, 插入与删除行列, 排序, 设置样式与版式, 添加批注, 超链接, 图片, 条件格式与数据有效性, 画成图片, 以及添加与修改图表.

每个方法都有同步形态与 `Async` 形态, 参数与结果一致, 规则同 [xlsx 模块](xlsx#同步-异步与进度); 除 [renderImageAsync](#m-renderimageasync) 外, 工作表的方法都不报告进度. 失败时抛出 (或拒绝为) [XlsxError](xlsx#c-xlsxerror), 与单元格有关时错误的 `sheet` 与 `ref` 指出位置.

修改作用于插件内存中的工作簿, 调用 [Workbook#save](xlsxWorkbookType#m-save) 后才写入文件. 行号与列号从 1 计, 列可以写作字母或数字, 范围为 A1 形式, 见 [行列编号与数据模型](xlsx#行列编号与数据模型). csv 与 tsv 工作簿也能设置样式与版式, 但保存为 csv 或 tsv 时只写出值, 见 [Workbook#save](xlsxWorkbookType#m-save).

以 `stream` 模式打开的工作簿中, 属性与 [read](#m-read), [eachRow](#m-eachrow), [cell](#m-cell), [find](#m-find), [merges](#m-merges) 与 [renderImage](#m-renderimage) 可用; 各修改方法 (包括 [addChart](#m-addchart), [updateChart](#m-updatechart) 与 [removeChart](#m-removechart)) 失败于 `READ_ONLY`, [conditionalFormats](#m-conditionalformats), [validations](#m-validations) 与 [charts](#m-charts) 失败于 `UNSUPPORTED`. 见 [读取模式与大表](xlsx#读取模式与大表).

```js
let wb = xlsx.open('./scores.xlsx');
try {
    let sheet = wb.sheet('成绩');
    console.log(sheet.toString(), sheet.dimension); // Sheet { name: 成绩 } A1:C31
    sheet.append([['合计', null, { f: 'SUM(C2:C31)' }]]);
    sheet.sort('C', { desc: true, hasHeader: true, range: 'A1:C31' });
    sheet.setStyle('A1:C1', { font: { bold: true }, fill: '#DDEBF7' });
    sheet.freeze(1);
    wb.save();
} finally {
    wb.close();
}
```

---

<p style="font: bold 2em sans-serif; color: #FF7043">Sheet</p>

---

## [@] Sheet

**`6.8.1`**

工作表对象. 不能用 `new` 构造, 只由 [Workbook](xlsxWorkbookType) 的方法产生. 同一工作表总是对应同一个对象.

工作表对象按名称指向工作表: [Workbook#renameSheet](xlsxWorkbookType#m-renamesheet) 之后 [name](#p-name) 随之改变; 工作表被 [Workbook#removeSheet](xlsxWorkbookType#m-removesheet) 删除后, 对它的调用与属性读取失败于 `SHEET_NOT_FOUND` (消息形如 "the sheet 'x' was removed"). 工作簿关闭后的调用失败于 `SESSION_CLOSED`.

## [p#] name

**`6.8.1`**

- { [string](dataTypes#string) }

工作表名称. 只读, 改名后随之改变.

## [p#] index

**`6.8.1`**

- { [number](dataTypes#number) }

从 1 计的序号. 只读.

`index`, [rows](#p-rows), [cols](#p-cols) 与 [dimension](#p-dimension) 是实时属性: 每次读取都向插件查询一次, 反映当前 (含未保存的修改) 的内容. 在循环中反复使用时, 先存入变量.

在 Node.js 与 Bun 中这四个属性同样每次读取都查询一次, 但读取结果是 Promise, 用 `await sheet.rows` 取得数值, 查询排在同一工作簿之前的调用之后执行. 见 [运行时 API](runtimeApis#workbook-sheet-与逐行读取).

## [p#] rows

**`6.8.1`**

- { [number](dataTypes#number) }

最后一个有内容的行号, 空表为 `0`. 只读.

## [p#] cols

**`6.8.1`**

- { [number](dataTypes#number) }

最后一个有内容的列号, 空表为 `0`. 只读.

## [p#] dimension

**`6.8.1`**

- { [string](dataTypes#string) | [null](dataTypes#null) }

已用范围, 例如 `'A1:F120'`, 空表为 `null`. 只读.

## [m#] read

### sheet.read(options?)

**`6.8.1`**

- **[ options ]** { [ReadOptions](xlsx#readoptions) } - 读取选项, 不接受 `sheet`
- <ins>**returns**</ins> { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行

读取本工作表的行. 默认返回数组的数组, `header: true` 时返回对象数组, 规则同 [xlsx.read](xlsx#m-read). 结果一次性放入脚本内存, 大表请用 [eachRow](#m-eachrow).

```js
let rows = sheet.read({ header: true, range: 'A1:D50' });
```

## [m#] readAsync

### sheet.readAsync(options?)

**`6.8.1`** **`Async`**

- **[ options ]** { [ReadOptions](xlsx#readoptions) } - 读取选项, 不接受 `sheet`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array)&gt; }

## [m#] eachRow

### sheet.eachRow(callback, options?)

**`6.8.1`**

- **callback** { (rows: [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array), startRow: [number](dataTypes#number)) => [boolean](dataTypes#boolean) | [void](dataTypes#void) } - 逐批接收行的回调
- **[ options ]** {{
    - batch?: [number](dataTypes#number);
    - from?: [number](dataTypes#number);
    - to?: [number](dataTypes#number);
    - range?: [string](dataTypes#string);
    - header?: [boolean](dataTypes#boolean);
    - cells?: [boolean](dataTypes#boolean);
    - formatted?: [boolean](dataTypes#boolean);
    - blankRows?: [boolean](dataTypes#boolean);
    - trim?: [boolean](dataTypes#boolean);
- }} - 读取选项
- <ins>**returns**</ins> { [number](dataTypes#number) } - 交给回调的行数

分批读取本工作表的行, 每批调用一次 `callback`. 内存占用与表的大小无关, 适合读取大表.

- `rows` 为本批的行, 形态同 [read](#m-read); `startRow` 为本批第一行的工作表行号.
- `callback` 返回 `false` 时停止读取, 返回其他值 (或不返回) 时继续.
- `batch` 为每批的行数, 1 至 1000, 默认 1000. 其他选项同 [ReadOptions](xlsx#readoptions), 不接受 `sheet` 与 `limit`.
- 回调在脚本线程执行. 回调抛出的错误使本次调用以该错误失败.
- `callback` 不是函数时失败于 `INVALID_ARGUMENT`.

```js
let total = 0;
let count = sheet.eachRow((rows, startRow) => {
    rows.forEach(r => total += r['金额'] || 0);
    console.log('已读到第 ' + (startRow + rows.length - 1) + ' 行');
}, { header: true, batch: 500 });
console.log(count, total);
```

## [m#] eachRowAsync

### sheet.eachRowAsync(callback, options?)

**`6.8.1`** **`Async`**

- **callback** { (rows: [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array), startRow: [number](dataTypes#number)) => [boolean](dataTypes#boolean) | [void](dataTypes#void) } - 逐批接收行的回调
- **[ options ]** { [object](dataTypes#object) } - 读取选项, 同 [eachRow](#m-eachrow)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; } - 交给回调的行数

`callback` 同样在脚本线程执行, 每批的回调完成后才交出下一批.

## [m#] cell

### sheet.cell(ref, options?)

**`6.8.1`** **`Overload 1/2`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **[ options ]** {{ cells?: [boolean](dataTypes#boolean); formatted?: [boolean](dataTypes#boolean) }} - 读取选项
- <ins>**returns**</ins> { [any](dataTypes#any) | [CellDetail](xlsx#celldetail) } - 单元格的值

读取一个单元格. 默认返回值 (规则同 [行列编号与数据模型](xlsx#行列编号与数据模型)), 空单元格为 `null`; `formatted: true` 返回显示文本; `cells: true` 返回 [CellDetail](xlsx#celldetail), 单元格在合并区域内时带 `merged`. `cells` 与 `formatted` 不能同时为 `true`.

```js
console.log(sheet.cell('B2')); // 3
console.log(sheet.cell(2, 'C', { formatted: true })); // 1.50
let detail = sheet.cell('A1', { cells: true });
console.log(detail.t, detail.style, detail.merged);
```

### sheet.cell(row, col, options?)

**`6.8.1`** **`Overload 2/2`**

- **row** { [number](dataTypes#number) } - 行号
- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 列字母或列号
- **[ options ]** {{ cells?: [boolean](dataTypes#boolean); formatted?: [boolean](dataTypes#boolean) }} - 读取选项
- <ins>**returns**</ins> { [any](dataTypes#any) | [CellDetail](xlsx#celldetail) } - 单元格的值

以行号与列指定单元格, 其他同上.

## [m#] cellAsync

### sheet.cellAsync(ref, options?)

**`6.8.1`** **`Async`** **`Overload 1/2`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **[ options ]** {{ cells?: [boolean](dataTypes#boolean); formatted?: [boolean](dataTypes#boolean) }} - 读取选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[any](dataTypes#any) | [CellDetail](xlsx#celldetail)&gt; }

### sheet.cellAsync(row, col, options?)

**`6.8.1`** **`Async`** **`Overload 2/2`**

- **row** { [number](dataTypes#number) } - 行号
- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 列字母或列号
- **[ options ]** {{ cells?: [boolean](dataTypes#boolean); formatted?: [boolean](dataTypes#boolean) }} - 读取选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[any](dataTypes#any) | [CellDetail](xlsx#celldetail)&gt; }

## [m#] set

### sheet.set(ref, value)

**`6.8.1`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **value** { [any](dataTypes#any) | {{ v?: [any](dataTypes#any); f?: [string](dataTypes#string); style?: [number](dataTypes#number) | [StyleSpec](xlsx#stylespec) }} } - 值, 或带公式与样式的对象
- <ins>**returns**</ins> { [void](dataTypes#void) }

写入一个单元格.

- `value` 为数字, 字符串, 布尔值, [Date](dataTypes#date) 或 `null` 时按字面写入, 规则同 [行列编号与数据模型](xlsx#行列编号与数据模型). 字符串总是写为文本, 以 `=` 开头也不作为公式. `null` 与 `undefined` 清除值, 保留样式.
- `value` 为对象时只接受 `v`, `f` 与 `style` 三个键 (其他键失败于 `INVALID_ARGUMENT`): `f` 写入公式 (`=` 可省略), 同时给出的 `v` 作为公式的缓存结果; `style` 为样式 id 或 [StyleSpec](xlsx#stylespec), 效果同 [setStyle](#m-setstyle).
- 公式为空或无法解析时失败于 `FORMULA_ERROR`. 公式在保存时按 `evaluate` 计算, 见 [公式](xlsx#公式).

```js
sheet.set('A1', '标题');
sheet.set('B2', new Date());
sheet.set('D2', { f: 'B2*C2', style: { numFmt: '0.00' } });
sheet.set('E2', '=1+1'); // 文本 "=1+1".
```

## [m#] setAsync

### sheet.setAsync(ref, value)

**`6.8.1`** **`Async`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **value** { [any](dataTypes#any) | {{ v?: [any](dataTypes#any); f?: [string](dataTypes#string); style?: [number](dataTypes#number) | [StyleSpec](xlsx#stylespec) }} } - 值, 或带公式与样式的对象
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setRows

### sheet.setRows(startRow, rows, options?)

**`6.8.1`**

- **startRow** { [number](dataTypes#number) } - 写入的第一行的行号
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行
- **[ options ]** {{
    - style?: [number](dataTypes#number) | [StyleSpec](xlsx#stylespec);
    - dateFormat?: [string](dataTypes#string);
    - formulas?: [boolean](dataTypes#boolean);
- }} - 写入选项
- <ins>**returns**</ins> { [number](dataTypes#number) } - 写入的行数

从 `startRow` 行的 A 列起写入多行, 覆盖原有的值.

- 行的写法同 [xlsx.write](xlsx#m-write): 数组行按列顺序写入, 单元格可以是 `{ f: '...' }` 公式. 对象行按第一个对象行的键的顺序写入各列, 不写表头行.
- `style` 为样式 id 或 [StyleSpec](xlsx#stylespec), 叠加到写入的每个单元格上.
- `dateFormat` 为写入日期的数字格式, 默认 `yyyy-mm-dd hh:mm:ss`.
- `formulas: true` 时以 `=` 开头的字符串作为公式写入.

```js
sheet.setRows(2, [
    ['钢笔', 3, 1.5, { f: 'B2*C2' }],
    ['笔记本', 2, 12, { f: 'B3*C3' }],
], { style: { font: { name: '微软雅黑' } } });
```

## [m#] setRowsAsync

### sheet.setRowsAsync(startRow, rows, options?)

**`6.8.1`** **`Async`**

- **startRow** { [number](dataTypes#number) } - 写入的第一行的行号
- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行
- **[ options ]** { [object](dataTypes#object) } - 写入选项, 同 [setRows](#m-setrows)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; }

## [m#] append

### sheet.append(rows)

**`6.8.1`**

- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行
- <ins>**returns**</ins> { [number](dataTypes#number) } - 写入的行数 (含新写的表头行)

在最后一个有内容的行之后追加行, 不接受选项.

- 数组行按列顺序从 A 列写入.
- 对象行: 工作表已有内容时, 按第 1 行的文本把对象的键对应到列 (对不上的键被忽略); 工作表为空时, 先以第一个对象行的键写入表头行.

需要样式, 日期格式或公式选项时, 用 [rows](#p-rows) 求出起始行再调用 [setRows](#m-setrows).

```js
sheet.append([{ 日期: new Date(), 事件: '启动' }]);
sheet.setRows(sheet.rows + 1, [['=NOW()', '检查']], { formulas: true });
```

## [m#] appendAsync

### sheet.appendAsync(rows)

**`6.8.1`** **`Async`**

- **rows** { [any](dataTypes#any)[[]](dataTypes#array)[[]](dataTypes#array) | [object](dataTypes#object)[[]](dataTypes#array) } - 行
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; }

## [m#] insertRows

### sheet.insertRows(at, count?)

**`6.8.1`**

- **at** { [number](dataTypes#number) } - 插入位置的行号
- **[ count = 1 ]** { [number](dataTypes#number) } - 插入的行数
- <ins>**returns**</ins> { [void](dataTypes#void) }

在第 `at` 行之前插入 `count` 个空行. 与 Excel 一样, 位置下方的单元格及其公式, 工作簿中对它们的引用, 合并区域, 批注, 超链接, 图片, 条件格式, 数据有效性, 以及 xlsx 工作表的自动筛选与表格随之下移; 跨越插入位置的合并区域, 表格或图片随之增大. 条件格式与数据有效性公式中的引用像单元格公式一样随之调整, 其他工作表中指向本表的规则公式也随之更新. 以下行为从 3-Tally Sheet 1.1.0 起: xls 工作表的数据有效性随之移动, 此前留在原处; xlsx 工作表的数据有效性公式与其他工作表中指向本表的规则公式随之调整, 此前保持不变.

插入会把有内容的单元格挤出工作表时失败于 `LIMIT_EXCEEDED`; 拆开数组公式时失败于 `INVALID_ARGUMENT`.

## [m#] insertRowsAsync

### sheet.insertRowsAsync(at, count?)

**`6.8.1`** **`Async`**

- **at** { [number](dataTypes#number) } - 插入位置的行号
- **[ count = 1 ]** { [number](dataTypes#number) } - 插入的行数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] deleteRows

### sheet.deleteRows(at, count?)

**`6.8.1`**

- **at** { [number](dataTypes#number) } - 删除的第一行的行号
- **[ count = 1 ]** { [number](dataTypes#number) } - 删除的行数
- <ins>**returns**</ins> { [void](dataTypes#void) }

删除自第 `at` 行起的 `count` 行, 下方的内容上移, 移动规则同 [insertRows](#m-insertrows); 跨越删除位置的合并区域, 表格或图片随之缩小, 对已删除单元格的引用变为 `#REF!`. 拆开数组公式或单独删除表格的标题行时失败于 `INVALID_ARGUMENT`.

## [m#] deleteRowsAsync

### sheet.deleteRowsAsync(at, count?)

**`6.8.1`** **`Async`**

- **at** { [number](dataTypes#number) } - 删除的第一行的行号
- **[ count = 1 ]** { [number](dataTypes#number) } - 删除的行数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] insertColumns

### sheet.insertColumns(at, count?)

**`6.8.1`**

- **at** { [string](dataTypes#string) | [number](dataTypes#number) } - 插入位置的列字母或列号
- **[ count = 1 ]** { [number](dataTypes#number) } - 插入的列数
- <ins>**returns**</ins> { [void](dataTypes#void) }

在 `at` 列之前插入 `count` 个空列, 右侧的内容与列宽右移, 规则同 [insertRows](#m-insertrows).

条件格式与数据有效性公式中的跨表引用像 Excel 那样保留列偏移 (xlsx 与 xls 相同): 在规则所在的工作表插入列时, D6:D8 上的 `D6>Other!B6` 变为 E6:E8 上的 `E6>Other!C6`, 所指的单元格随之改变; 插入或删除行以及删除列时所指的单元格不变; 在引用指向的工作表上插入或删除行列时, 引用跟随所指的单元格. 单元格公式中的跨表引用不受影响, 始终指向原来的单元格.

## [m#] insertColumnsAsync

### sheet.insertColumnsAsync(at, count?)

**`6.8.1`** **`Async`**

- **at** { [string](dataTypes#string) | [number](dataTypes#number) } - 插入位置的列字母或列号
- **[ count = 1 ]** { [number](dataTypes#number) } - 插入的列数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] deleteColumns

### sheet.deleteColumns(at, count?)

**`6.8.1`**

- **at** { [string](dataTypes#string) | [number](dataTypes#number) } - 删除的第一列的列字母或列号
- **[ count = 1 ]** { [number](dataTypes#number) } - 删除的列数
- <ins>**returns**</ins> { [void](dataTypes#void) }

删除自 `at` 列起的 `count` 列, 右侧的内容与列宽左移, 规则同 [deleteRows](#m-deleterows).

```js
sheet.insertColumns('B'); // 在 B 列之前插入一列, 原 B 列变为 C 列.
sheet.deleteColumns(5, 2); // 删除 E 列与 F 列.
```

## [m#] deleteColumnsAsync

### sheet.deleteColumnsAsync(at, count?)

**`6.8.1`** **`Async`**

- **at** { [string](dataTypes#string) | [number](dataTypes#number) } - 删除的第一列的列字母或列号
- **[ count = 1 ]** { [number](dataTypes#number) } - 删除的列数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] clear

### sheet.clear(range?)

**`6.8.1`**

- **[ range ]** { [string](dataTypes#string) } - 清除的 A1 范围, 省略时为整个工作表
- <ins>**returns**</ins> { [void](dataTypes#void) }

像 Excel 的 "全部清除" 那样清空范围: 值, 公式, 样式, 批注, 超链接以及范围内的合并区域. 图片保留, 行列不移动.

## [m#] clearAsync

### sheet.clearAsync(range?)

**`6.8.1`** **`Async`**

- **[ range ]** { [string](dataTypes#string) } - 清除的 A1 范围, 省略时为整个工作表
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] sort

### sheet.sort(col, options?)

**`6.8.1`**

- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 排序依据的列字母或列号, 须在范围内
- **[ options ]** {{
    - desc?: [boolean](dataTypes#boolean);
    - hasHeader?: [boolean](dataTypes#boolean);
    - range?: [string](dataTypes#string);
- }} - 排序选项
- <ins>**returns**</ins> { [void](dataTypes#void) }

按一列的值对范围内的行排序.

- `range` 为排序的 A1 范围, 默认为工作表的已用范围. `hasHeader: true` (默认 `false`) 时范围的第一行保持不动. `desc: true` (默认 `false`) 时降序.
- 升序时依次为数字, 文本 (不区分大小写), 布尔值, 错误值; 空单元格总在最后. 依据相同的行保持原有顺序.
- 范围内的值, 公式 (相对引用随行移动), 样式, 批注与超链接随行移动, 范围外的内容不动.
- 范围内有合并区域或数组公式时失败于 `INVALID_ARGUMENT`; `col` 不在范围内时同样失败于 `INVALID_ARGUMENT`.

```js
sheet.sort('C', { desc: true, hasHeader: true }); // 按 C 列降序, 保留表头.
```

## [m#] sortAsync

### sheet.sortAsync(col, options?)

**`6.8.1`** **`Async`**

- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 排序依据的列字母或列号, 须在范围内
- **[ options ]** {{ desc?: [boolean](dataTypes#boolean); hasHeader?: [boolean](dataTypes#boolean); range?: [string](dataTypes#string) }} - 排序选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setStyle

### sheet.setStyle(range, style)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - A1 范围
- **style** { [StyleSpec](xlsx#stylespec) | [number](dataTypes#number) } - 样式规格或样式 id
- <ins>**returns**</ins> { [number](dataTypes#number) } - 样式 id

把样式应用到范围内的每个单元格 (缺少的单元格会被创建), 返回该样式的 id, 可再传给 [set](#m-set), [setRows](#m-setrows) 与本方法.

- 样式规格与 [Workbook#createStyle](xlsxWorkbookType#m-createstyle) 得到的 id 叠加在单元格已有的样式上, 只改规格中给出的键.
- [CellDetail](xlsx#celldetail) 的 `style` (文件中已有样式的 id) 整体替换单元格的样式.
- 范围至多 1,000,000 个单元格, 超出时失败于 `LIMIT_EXCEEDED` (例如整列 `'B:B'` 有 1,048,576 个单元格). 设置整列时请给出实际用到的行.

```js
sheet.setStyle('A1:D1', { font: { bold: true }, align: 'center', border: 'thin' });
sheet.setStyle('C2:D' + sheet.rows, { numFmt: '#,##0.00' });
```

## [m#] setStyleAsync

### sheet.setStyleAsync(range, style)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - A1 范围
- **style** { [StyleSpec](xlsx#stylespec) | [number](dataTypes#number) } - 样式规格或样式 id
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; }

## [m#] setColumnWidth

### sheet.setColumnWidth(col, width)

**`6.8.1`**

- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 列字母或列号
- **width** { [number](dataTypes#number) | `'auto'` } - 列宽 (字符数, 0 至 255), 或 `'auto'`
- <ins>**returns**</ins> { [void](dataTypes#void) }

设置列宽. `'auto'` 按该列的显示文本调整宽度 (至多测量 100,000 行), 没有文本的列保持原宽. 宽度超出范围时失败于 `INVALID_ARGUMENT`.

## [m#] setColumnWidthAsync

### sheet.setColumnWidthAsync(col, width)

**`6.8.1`** **`Async`**

- **col** { [string](dataTypes#string) | [number](dataTypes#number) } - 列字母或列号
- **width** { [number](dataTypes#number) | `'auto'` } - 列宽 (字符数, 0 至 255), 或 `'auto'`
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setRowHeight

### sheet.setRowHeight(row, height)

**`6.8.1`**

- **row** { [number](dataTypes#number) } - 行号
- **height** { [number](dataTypes#number) } - 行高 (磅, 0 至 409)
- <ins>**returns**</ins> { [void](dataTypes#void) }

设置行高. 高度超出范围时失败于 `INVALID_ARGUMENT`.

## [m#] setRowHeightAsync

### sheet.setRowHeightAsync(row, height)

**`6.8.1`** **`Async`**

- **row** { [number](dataTypes#number) } - 行号
- **height** { [number](dataTypes#number) } - 行高 (磅, 0 至 409)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] merge

### sheet.merge(range)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - 要合并的 A1 范围, 至少两个单元格
- <ins>**returns**</ins> { [void](dataTypes#void) }

合并单元格. 各单元格的值保持不变 (显示的是左上角单元格). 范围只有一个单元格, 或与已有的合并区域重叠时失败于 `INVALID_ARGUMENT`.

```js
sheet.merge('A1:D1');
sheet.setStyle('A1', { align: 'center', font: { size: 16, bold: true } });
```

## [m#] mergeAsync

### sheet.mergeAsync(range)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - 要合并的 A1 范围, 至少两个单元格
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] unmerge

### sheet.unmerge(range)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - A1 范围
- <ins>**returns**</ins> { [void](dataTypes#void) }

取消与范围相交的全部合并区域. 没有相交的合并区域时不做任何事.

## [m#] unmergeAsync

### sheet.unmergeAsync(range)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - A1 范围
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] merges

### sheet.merges()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string)[[]](dataTypes#array) } - 合并区域的 A1 范围

返回本工作表的全部合并区域, 如 `[ 'A1:D1', 'B3:B5' ]`.

## [m#] mergesAsync

### sheet.mergesAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[string](dataTypes#string)[[]](dataTypes#array)&gt; }

## [m#] freeze

### sheet.freeze(rows, cols?)

**`6.8.1`**

- **rows** { [number](dataTypes#number) } - 冻结的顶部行数
- **[ cols = 0 ]** { [number](dataTypes#number) } - 冻结的左侧列数
- <ins>**returns**</ins> { [void](dataTypes#void) }

冻结窗格. `freeze(0)` 取消冻结.

```js
sheet.freeze(1); // 冻结表头行.
sheet.freeze(1, 2); // 冻结第 1 行与 A, B 两列.
```

## [m#] freezeAsync

### sheet.freezeAsync(rows, cols?)

**`6.8.1`** **`Async`**

- **rows** { [number](dataTypes#number) } - 冻结的顶部行数
- **[ cols = 0 ]** { [number](dataTypes#number) } - 冻结的左侧列数
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] autoFilter

### sheet.autoFilter(range)

**`6.8.1`**

- **range** { [string](dataTypes#string) | `true` } - A1 范围; `true` 或 `'*'` 表示已用范围
- <ins>**returns**</ins> { [void](dataTypes#void) }

在范围上设置自动筛选, 替换已有的自动筛选. 范围为已用范围而工作表为空时不做任何事.

## [m#] autoFilterAsync

### sheet.autoFilterAsync(range)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) | `true` } - A1 范围; `true` 或 `'*'` 表示已用范围
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setHyperlink

### sheet.setHyperlink(ref, url, options?)

**`6.8.1`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **url** { [string](dataTypes#string) } - 链接目标
- **[ options ]** {{ label?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [void](dataTypes#void) }

为单元格设置超链接, 替换已有的超链接. 链接类型由 `url` 决定:

- `mailto:` 开头: 邮件链接.
- 其他带协议的地址 (如 `https://...`): 网址. 地址不是合法的 URI 时失败于 `INVALID_ARGUMENT`.
- `#Sheet!A1` 或 `Sheet!A1` (工作表名可加单引号, 如 `#'一月 明细'!A1`, 也可以是范围 `Sheet!A1:B2`): 工作簿内的位置.
- 其他: 文件路径.

带 `label` 时单元格显示该文本, `label` 为 `''` 时清空单元格的文字; 不带 `label` 时, 空单元格显示 `url`, 有内容的单元格保持原内容. 单元格在自身样式上叠加蓝色下划线字体 (同 Excel 的超链接样式).

```js
sheet.setHyperlink('A2', 'https://example.com/', { label: '主页' });
sheet.setHyperlink('B2', "#'汇总'!A1", { label: '查看汇总' });
```

## [m#] setHyperlinkAsync

### sheet.setHyperlinkAsync(ref, url, options?)

**`6.8.1`** **`Async`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **url** { [string](dataTypes#string) } - 链接目标
- **[ options ]** {{ label?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] setComment

### sheet.setComment(ref, text, options?)

**`6.8.1`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **text** { [string](dataTypes#string) } - 批注文本, `''` 删除批注
- **[ options ]** {{ author?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [void](dataTypes#void) }

设置单元格批注的文本与作者, 没有批注时新建 (批注框与 Excel 一样位于单元格右侧, 占三列四行). `text` 为 `''` 时删除批注.

## [m#] setCommentAsync

### sheet.setCommentAsync(ref, text, options?)

**`6.8.1`** **`Async`**

- **ref** { [string](dataTypes#string) } - 单元格的 A1 引用
- **text** { [string](dataTypes#string) } - 批注文本, `''` 删除批注
- **[ options ]** {{ author?: [string](dataTypes#string) }} - 选项
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] addImage

### sheet.addImage(path, options)

**`6.8.1`**

- **path** { [string](dataTypes#string) } - 图片文件路径, 规则同 [路径与输出](xlsx#路径与输出)
- **options** {{
    - from: [string](dataTypes#string);
    - to?: [string](dataTypes#string);
    - width?: [number](dataTypes#number);
    - height?: [number](dataTypes#number);
- }} - 位置与大小
- <ins>**returns**</ins> { [void](dataTypes#void) }

在工作表中插入图片.

- `from` (必需) 为图片左上角所在的单元格.
- `to` 为图片铺满的右下角单元格 (含该单元格); 或用 `width` 与 `height` 给出像素大小, 只给一个时保持宽高比; 都不给时保持图片的原尺寸.
- PNG 与 JPEG 原样嵌入, 其他格式 (如 WebP, GIF, BMP) 转为 PNG 后嵌入. 无法解码时失败于 `UNSUPPORTED_FORMAT`, 超过 5000 万像素时失败于 `LIMIT_EXCEEDED`.

```js
sheet.addImage('./logo.png', { from: 'F1', width: 120 });
sheet.addImage('./chart.jpg', { from: 'A10', to: 'H30' });
```

## [m#] addImageAsync

### sheet.addImageAsync(path, options)

**`6.8.1`** **`Async`**

- **path** { [string](dataTypes#string) } - 图片文件路径
- **options** { [object](dataTypes#object) } - 位置与大小, 同 [addImage](#m-addimage)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] addConditionalFormat

### sheet.addConditionalFormat(range, rule)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - 规则作用的 A1 范围
- **rule** { [ConditionalFormatRule](xlsx#conditionalformatrule) } - 条件格式规则
- <ins>**returns**</ins> { [void](dataTypes#void) }

添加一条条件格式. 各格式支持的规则见 [条件格式与数据有效性](xlsx#条件格式与数据有效性).

```js
sheet.addConditionalFormat('C2:C100', { type: 'cellIs', operator: 'lt', value: 60, style: { font: { color: '#C00000' } } });
```

## [m#] addConditionalFormatAsync

### sheet.addConditionalFormatAsync(range, rule)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - 规则作用的 A1 范围
- **rule** { [ConditionalFormatRule](xlsx#conditionalformatrule) } - 条件格式规则
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] conditionalFormats

### sheet.conditionalFormats()

**`6.8.1`**

- <ins>**returns**</ins> {{ range: [string](dataTypes#string); rule: [ConditionalFormatRule](xlsx#conditionalformatrule) }}[[]](dataTypes#array) - 条件格式

读取本工作表的全部条件格式. `range` 可以是以空格分隔的多个矩形. 无法映射的规则读回为 `{ type: 'unknown', description }`. 以 `stream` 模式打开的工作簿失败于 `UNSUPPORTED`, csv 与 tsv 返回空数组.

## [m#] conditionalFormatsAsync

### sheet.conditionalFormatsAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ range: [string](dataTypes#string); rule: [ConditionalFormatRule](xlsx#conditionalformatrule) }}[[]](dataTypes#array)&gt; }

## [m#] addValidation

### sheet.addValidation(range, rule)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - 规则作用的 A1 范围
- **rule** { [ValidationRule](xlsx#validationrule) } - 数据有效性规则
- <ins>**returns**</ins> { [void](dataTypes#void) }

添加一条数据有效性. 一个单元格至多有一条数据有效性, 添加时先把范围内的单元格从已有的数据有效性中去掉 (与 Excel 相同).

```js
sheet.addValidation('D2:D100', { type: 'list', values: ['待办', '进行中', '完成'] });
```

## [m#] addValidationAsync

### sheet.addValidationAsync(range, rule)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - 规则作用的 A1 范围
- **rule** { [ValidationRule](xlsx#validationrule) } - 数据有效性规则
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

## [m#] validations

### sheet.validations()

**`6.8.1`**

- <ins>**returns**</ins> {{ range: [string](dataTypes#string); rule: [ValidationRule](xlsx#validationrule) }}[[]](dataTypes#array) - 数据有效性

读取本工作表的全部数据有效性, 规则同 [conditionalFormats](#m-conditionalformats).

## [m#] validationsAsync

### sheet.validationsAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ range: [string](dataTypes#string); rule: [ValidationRule](xlsx#validationrule) }}[[]](dataTypes#array)&gt; }

## [m#] clearRules

### sheet.clearRules(range)

**`6.8.1`**

- **range** { [string](dataTypes#string) } - A1 范围
- <ins>**returns**</ins> { [number](dataTypes#number) } - 改动或删除的规则数

从本工作表的条件格式与数据有效性中去掉范围内的单元格: 完全落在范围内的规则被删除, 部分落在范围内的规则缩小 (其 `range` 可能拆为多个矩形). 返回改动或删除的规则数, 每条只计一次. csv 与 tsv 返回 `0`.

```js
sheet.clearRules('A1:Z1000');
```

## [m#] clearRulesAsync

### sheet.clearRulesAsync(range)

**`6.8.1`** **`Async`**

- **range** { [string](dataTypes#string) } - A1 范围
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[number](dataTypes#number)&gt; }

## [m#] find

### sheet.find(keyword, options?)

**`6.8.1`**

- **keyword** { [string](dataTypes#string) } - 查找的文本或正则表达式, 不能为空
- **[ options ]** {{
    - regex?: [boolean](dataTypes#boolean);
    - caseSensitive?: [boolean](dataTypes#boolean);
    - range?: [string](dataTypes#string);
    - limit?: [number](dataTypes#number);
    - offset?: [number](dataTypes#number);
- }} - 查找选项
- <ins>**returns**</ins> {{ sheet: [string](dataTypes#string); ref: [string](dataTypes#string); row: [number](dataTypes#number); col: [number](dataTypes#number); text: [string](dataTypes#string) }}[[]](dataTypes#array) - 匹配的单元格

在显示文本中查找, 按行优先的顺序返回匹配的单元格 (工作表名, A1 引用, 行号, 列号与显示文本). 空单元格不参与匹配.

- 默认匹配包含 `keyword` 的文本; `regex: true` 时 `keyword` 为正则表达式 (Java 语法, 匹配文本的任意部分), 无效时失败于 `INVALID_ARGUMENT`.
- 默认不区分大小写, `caseSensitive: true` 时区分.
- `range` 为查找的 A1 范围, 默认为整个工作表.
- `limit` 为至多返回的个数, 1 至 1000, 默认 100; `offset` 为跳过的匹配数, 默认 0. 结果的总大小有上限, 返回的个数可能少于 `limit`, 可增大 `offset` 继续查找.

```js
let hits = sheet.find('逾期', { range: 'E:E' });
hits.forEach(h => console.log(h.ref, h.text));
let ids = sheet.find('^[A-Z]{2}[0-9]{4}$', { regex: true, caseSensitive: true, limit: 1000 });
```

## [m#] findAsync

### sheet.findAsync(keyword, options?)

**`6.8.1`** **`Async`**

- **keyword** { [string](dataTypes#string) } - 查找的文本或正则表达式, 不能为空
- **[ options ]** { [object](dataTypes#object) } - 查找选项, 同 [find](#m-find)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[object](dataTypes#object)[[]](dataTypes#array)&gt; } - 匹配的单元格, 形态同 [find](#m-find)

## [m#] renderImage

### sheet.renderImage(output?, options?)

**`6.8.1`**

- **[ output ]** { [string](dataTypes#string) } - 图片的输出路径, 省略时返回图像对象
- **[ options ]** {{
    - range?: [string](dataTypes#string);
    - scale?: [number](dataTypes#number);
    - headers?: [boolean](dataTypes#boolean);
    - gridLines?: [boolean](dataTypes#boolean);
    - background?: [string](dataTypes#string);
    - format?: `'png'` | `'jpg'` | `'jpeg'` | `'webp'`;
    - quality?: [number](dataTypes#number);
    - pages?: [boolean](dataTypes#boolean) | {{ maxRows?: [number](dataTypes#number); maxHeight?: [number](dataTypes#number); repeatRows?: [number](dataTypes#number) }};
- }} - 绘制选项
- <ins>**returns**</ins> { [RenderResult](xlsx#renderresult) | [PagedRenderResult](xlsx#pagedrenderresult) | [ImageWrapper](imageWrapperType) }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

把本工作表在内存中的状态 (包括未保存的改动) 画成图片. 选项, 默认值, 尺寸上限, 分页与输出同 [xlsx.renderImage](xlsx#m-renderimage), 见 [表格转图片](xlsx#表格转图片); 没有 `sheet`, `password`, `title`, `columns` 与 `header` 选项, 给出时失败于 `INVALID_ARGUMENT`. 第一个参数是对象且没有第二个参数时, 它是选项.

xls, csv, tsv 与 ods 工作簿同样可以画出. 以 `stream` 模式打开的工作簿只画出值.

```js
let wb = xlsx.open('./scores.xlsx');
try {
    let sheet = wb.sheet(1);
    sheet.setStyle('A1:C1', { fill: '#FFF2CC' });
    let r = sheet.renderImage('./preview.png', { range: 'A1:C20', headers: true });
    console.log(r.width, r.height);
} finally {
    wb.close();
}
```

## [m#] renderImageAsync

### sheet.renderImageAsync(output?, options?)

**`6.8.1`** **`Async`**

- **[ output ]** { [string](dataTypes#string) } - 图片的输出路径
- **[ options ]** { [object](dataTypes#object) } - 同 [renderImage](#m-renderimage), 另可给出 `onProgress`, 进度的阶段名为 `renderImage`, 按页报告
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[RenderResult](xlsx#renderresult) | [PagedRenderResult](xlsx#pagedrenderresult) | [ImageWrapper](imageWrapperType)&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

## [m#] addChart

### sheet.addChart(spec)

**`6.8.1`**

- **spec** { [ChartSpec](xlsx#chartspec) } - 图表规格
- <ins>**returns**</ins> {{ index: [number](dataTypes#number); name: [string](dataTypes#string) }} - 新图表的序号 (从 1 计) 与名称

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

在本工作表添加一个图表. 规格的写法与默认值见 [ChartSpec](xlsx#chartspec), 支持的格式与类型见 [图表](xlsx#图表). 规格不合要求, 包括范围写法不对或引用的工作表不存在, 都失败于 `INVALID_ARGUMENT`, 消息指出是哪个键; xls, csv 与 tsv 工作簿失败于 `UNSUPPORTED`.

```js
let ref = sheet.addChart({
    type: 'line',
    title: '每日访问',
    categories: 'A2:A31',
    series: [{ name: 'B1', values: 'B2:B31' }],
    anchor: { from: 'D2', width: 640, height: 360 },
    smooth: true,
});
console.log(ref.index, ref.name);
```

## [m#] addChartAsync

### sheet.addChartAsync(spec)

**`6.8.1`** **`Async`**

- **spec** { [ChartSpec](xlsx#chartspec) } - 图表规格
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ index: [number](dataTypes#number); name: [string](dataTypes#string) }}&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

## [m#] charts

### sheet.charts()

**`6.8.1`**

- <ins>**returns**</ins> { [ChartInfo](xlsx#chartinfo)[[]](dataTypes#array) } - 本工作表的图表, 按序号排列

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

读取本工作表的全部图表. 没有图表时返回空数组. xls, csv 与 tsv 工作簿, 以及以 `stream` 模式打开的工作簿失败于 `UNSUPPORTED`.

## [m#] chartsAsync

### sheet.chartsAsync()

**`6.8.1`** **`Async`**

- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[ChartInfo](xlsx#chartinfo)[[]](dataTypes#array)&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

## [m#] removeChart

### sheet.removeChart(index)

**`6.8.1`**

- **index** { [number](dataTypes#number) } - 图表的序号, 从 1 计
- <ins>**returns**</ins> { [void](dataTypes#void) }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

删除一个图表, 其后的图表序号依次减一. 序号超出范围 (或工作表没有图表) 时失败于 `INVALID_ARGUMENT`.

## [m#] removeChartAsync

### sheet.removeChartAsync(index)

**`6.8.1`** **`Async`**

- **index** { [number](dataTypes#number) } - 图表的序号, 从 1 计
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;[void](dataTypes#void)&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

## [m#] updateChart

### sheet.updateChart(index, spec)

**`6.8.1`**

- **index** { [number](dataTypes#number) } - 图表的序号, 从 1 计
- **spec** { [object](dataTypes#object) } - 要改的键, 写法同 [ChartSpec](xlsx#chartspec), 所有键都可省略
- <ins>**returns**</ins> {{ index: [number](dataTypes#number); name: [string](dataTypes#string) }} - 图表的序号与名称

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

修改一个图表. 给出的键取代现值, 没有给出的保留:

- `type`, `title`, `legend`, `dataLabels`, `stacked`, `smooth`, `holeSize` 与 `varyColors` 直接取代; `title: ''` 删除标题.
- `series` 整体取代, 新系列沿用原来的分类 (或散点图的 `x`); `categories` 取代每个系列的分类.
- `axes` 按坐标轴, 按字段合并, 例如 `{ y: { max: 100 } }` 只改纵轴的最大值.
- `anchor` 移动图表或改变其大小.
- 值为 `null` 的键恢复默认值.
- 改变 `type` 时, 新类型不接受的原有选项 (例如改为饼图时的堆积与坐标轴) 自动去掉; 规格中显式给出新类型不接受的键时失败于 `INVALID_ARGUMENT`.

序号超出范围时失败于 `INVALID_ARGUMENT`; 不支持的图表 ([ChartInfo](xlsx#chartinfo) 的 `supported` 为 `false`) 失败于 `UNSUPPORTED`.

```js
sheet.updateChart(1, { type: 'bar', legend: false, axes: { x: { min: 0 } } });
sheet.updateChart(2, { title: '', anchor: 'H2:N18' });
```

## [m#] updateChartAsync

### sheet.updateChartAsync(index, spec)

**`6.8.1`** **`Async`**

- **index** { [number](dataTypes#number) } - 图表的序号, 从 1 计
- **spec** { [object](dataTypes#object) } - 要改的键, 同 [updateChart](#m-updatechart)
- <ins>**returns**</ins> { [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)&lt;{{ index: [number](dataTypes#number); name: [string](dataTypes#string) }}&gt; }

需要 3-Tally Sheet 1.1.0 及以上版本, 见 [插件版本](xlsx#插件版本).

## [m#] toString

### sheet.toString()

**`6.8.1`**

- <ins>**returns**</ins> { [string](dataTypes#string) } - 形如 `Sheet { name: 成绩 }`, 工作表被删除后附加 `, removed`
