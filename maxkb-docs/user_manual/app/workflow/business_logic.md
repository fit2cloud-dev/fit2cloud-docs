---
title: 业务逻辑组件
---
## 1 概述

业务逻辑组件用于控制高级智能体工作流的执行流程与交互方式，包含条件分支、表单收集、指定回复与循环节点。

通过判断器按条件分流、表单收集结构化输入、指定回复输出固定内容、循环节点重复执行，可实现多步骤业务流程的编排。各节点位于组件面板的【**业务逻辑**】分类中。



## 2 条件分支


**节点说明**：根据不同的条件进行逻辑判断，每个判断分支后面必须有后置执行节点。该节点在组件面板中名为【**判断器**】，默认包含 IF 与 ELSE 两个分支，可继续添加条件与分支。

**判断器节点输出参数说明**：

- **分支名称\{branch_name\}**：每个判断分支的名称。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_230_condition.png" alt="图 1  判断器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  判断器</div>

## 3 表单收集


**节点说明**：通过表单的设计，以引导的方式主动获取必要的信息，一般智能体于需要多次询问的应答场景。

**节点设置**：

- **表单输出内容**：表单提示说明以及表单内容，可以单项输入，也可以输入多项信息。表单内容通过 \{form\} 占位符渲染。
- **表单配置**：通过添加不同的组件进行表单的设计。

**参数输出**：

- **表单全部内容\{form_data\}**：表单的全部内容。
- **提交答案\{answer\}**：各个表单项的参数化输出，随表单参数名称更新。

表单全部内容将作为固定的输出，对于各个表单项也都进行参数化输出。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_231_form.png" alt="图 2  表单收集" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  表单收集</div>

点击表单参数右侧的编辑按钮，可打开参数编辑弹窗，配置参数名、显示名称、参数提示说明、是否必填、组件类型、赋值方式与默认值。赋值方式支持自定义或引用变量。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_232_form_param.png" alt="图 3  表单参数编辑" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  表单参数编辑</div>


表单添加参数的组件类型支持文本框、多行文本框、JSON 文本框、密码框、单选框、多选框、选项卡、单行选项卡、单行多选卡、滑块、开关、日期、文件上传、模型、知识库和树形选择器。

表单参数支持引用变量或参数输入：

* 组件类型为【单选框、多选框、选项卡、单行选项卡、单行多选卡、JSON文本框】时，赋值方式中可选择自定义或引用变量，默认为：自定义。引用变量的格式可参考【**引用变量**】旁的提示信息。

* 【文本框、多行文本框、密码框】组件的默认值支持参数输入。参数格式参考：\{\{开始.question\}\}

* 【**显隐设置**】可通过本表单位置靠前的输入参数、全局 / 会话变量、前置节点输出变量的值，动态控制当前参数显示或隐藏。

## 4 指定回复


**节点说明**：按指定格式输出指定内容。适用于需要固定话术的场景，例如知识库未检索到关联内容时，直接回复预设提示语。

**节点设置**：

- **回复类型**：支持文本、HTML、工具、文件、图表等类型。
- **回复内容**：支持自定义或引用变量。

**输出参数**：   

* **回复内容\{answer\}**： 指定回复输出的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_233_direct_reply.png" alt="图 4  指定回复" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  指定回复</div>


回复类型选择【**HTML**】时，可在回复内容中使用 &lt;html_rander&gt; 标签包裹 HTML 片段或变量，由前端渲染为富文本内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_234_direct_reply_html.png" alt="图 5  HTML 类型回复" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  HTML 类型回复</div>

各回复类型的差异如下，其中【**工具**】类型要求回复内容为 JSON 对象或数组，元素字段为 id、name、arguments、content。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_235_reply_type.png" alt="图 6  回复类型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  回复类型</div>

## 5 循环节点


**节点说明**：通过设置循环类型和循环体，在满足特定条件前重复执行任务序列。添加循环节点后，会生成一个循环节点和对应的循环体画布。

**循环类型**：循环类型是循环节点的运行模式，支持设置为数组循环、指定次数循环和无限循环。

* **数组循环**：基于数组数据驱动循环，支持遍历数组中的每一项元素，依次执行任务，适用于“按数据量批量处理”的使用场景；
    * **循环数组**：选择待进行循环的数组内容。
* **指定次数循环**：按预设固定次数执行循环，用户可以直接设置任务重复运行的具体次数（如循环 5 次、10 次），可以满足“明确次数的重复操作”的使用需求；
    * **循环次数**：设置循环次数，如果小于 1，则设置为 1。
* **无限循环**：无固定终止条件，任务将持续重复执行，直至满足停止条件时终止，默认最大循环 500 次，适用于“需长期运行，并等待特定事件触发”的使用场景。
    
**输出参数**：在循环体中【**循环开始**】设置的循环变量，可以作为循环节点的输出参数，供各工作流节点调用。

**循环体**：循环体画布用于编排循环的逻辑，每次循环时，工作流会执行循环体画布中的工作流。

**循环开始**：作为循环执行的起点，循环体中所有后续节点均从此节点开始流转。

**节点设置**：

* **循环变量**：循环体中支持设置循环变量，该变量可作用于每一次循环。循环变量通常与变量赋值搭配使用，在每次循环结束后为中间变量设置一个新的值，并在下次循环中使用新的值。循环变量可以作为循环节点的输出参数，供循环体外工作流的节点调用。

**循环变量**：【**节点设置**】中添加的循环变量，支持在循环体中引用。

**输出参数**：

* **下标\{index\}**：数组中元素的位置。索引从 0 开始计数，表示第一次循环，1 表示第二次循环，2 表示第三次循环，以此类推。最后一次循环的索引为 n-1，其中 n 为循环次数。
* **循环元素\{item\}**：数组中的单个数据。数组由多个元素组成，每个元素可以是数字、字符、字符串等数据类型。
    
        例如：数组 array=[23,26,37,88,90]，array[0]的 index 是 0，item 为 23； array[4]的 index 是 4，item 为 90。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_236_loop_start.png" alt="图 7  循环开始" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  循环开始</div>


**Continue**：用于终止当前循环，执行下次循环。

**添加条件**：添加终止当前循环的条件，当满足条件时，终止当前循环，执行下次的循环。

**注意**：Continue 不能作为结束节点。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_237_continue.png" alt="图 8  Continue" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  Continue</div>


**Break**：终止当前循环，跳出循环体。

**添加条件**：添加终止当前循环的条件，当满足条件时，终止当前循环，跳出循环体，继续工作流。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_238_break.png" alt="图 9  Break" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  Break</div>


**注意**：

- 循环体内不支持添加循环节点，避免造成死循环；
- 循环类型为无限循环时，默认最大循环 1000 次，如需修改配置参数，则需要在 $\{MAXKB_BASE\}/maxkb/.env（默认是 /opt/maxkb/.env）文件中进行修改，并且在修改完后需执行 `mkctl reload` 命令重新加载配置文件。
