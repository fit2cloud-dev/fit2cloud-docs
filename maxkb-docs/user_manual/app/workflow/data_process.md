---
title: 数据处理组件
---
## 1 概述

数据处理组件用于在高级智能体的工作流中加工与转换变量，包含变量赋值、变量聚合、变量拆分与参数提取节点。

通过这些节点可更新全局变量、合并或拆分变量内容，并从文本中提取结构化参数，为下游节点提供所需数据。各节点位于组件面板的【**数据处理**】分类中。



## 2 变量赋值


**节点说明**：更新全局变量的值。

**节点设置**：

- **变量**：待赋值的目标变量，支持会话变量。
- **赋值**：给变量赋值的相关内容，可选择自定义或引用变量，并指定值类型（string、num、json、bool）。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_239_var_set.png" alt="图 1  变量赋值" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  变量赋值</div>

## 3 变量聚合


**节点说明**：将多个变量整合为一个参数进行输出。

**节点设置**：

* **聚合策略**：
    * **返回每组的第一个非空值**：取每组首个非空项作为该组结果，其余舍弃。
    * 返回每组变量的数组（Array）：将同组内所有变量按字段名组装，保留完整结构输出。
    * 返回每组变量的字典（Dict）：将同组内所以变量按字典类型组装，需输入 Key 值。
* **分组**：添加需要聚合为同个参数的变量，可修改分组名称，可添加多个分组。
 
**输出参数**：

* **显示名称\{变量\}**：聚合后的参数名称，随聚合变量更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_240_var_aggregate.png" alt="图 2  变量聚合" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  变量聚合</div>


变量聚合的主要功能是将多个变量整合为一个参数进行输出，能减少流程中变量传递的复杂度。常见用法是在判断分支后汇合，将不同分支的输出聚合为同一个参数，供后置节点统一引用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_241_var_aggregate_canvas.png" alt="图 3  变量聚合在流程中的位置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  变量聚合在流程中的位置</div>

## 4 变量拆分


**节点说明**：用 JSON Path 表达式把输入的 JSON 变量一次拆成多个独立变量。

**节点设置**：

* **输入变量**：选择工作流中待拆分的 JSON 变量。
* **拆分变量**：设置拆分后的变量名称、显示名称以及 JSON Path 表达式。JSON Path 表达式参考格式：`$.store.book `。

**输出参数**：

* **结果\{result\}**：输出所有拆分变量的内容。
* **显示名称\{拆分变量\}**：单个拆分变量的内容，随拆分变量更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_242_var_split.png" alt="图 4  变量拆分" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  变量拆分</div>

## 5 参数提取


**节点说明**：从非结构化文本或半结构化文本中提取结构化参数。

**节点设置**：

* **AI 模型**：大语言模型，用于提取结构化参数。
* **输入变量**：结构化文本或非结构化文本。
* **提取参数**：设置提取参数、显示名称、参数类型以及描述。

**输出参数**：

* **结果\{result\}**：输出所有提取参数的内容。
* **提取参数\{参数名\}**：单个提取参数的内容，随提取参数更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_243_param_extract.png" alt="图 5  参数提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  参数提取</div>


参数提取主要利用 AI 模型，从非结构化文本或半结构化文本中提取结构化参数。使用场景如处理合同文档时，可使用该自动提取“签订时间”“金额”“服务内容”等关键参数。
