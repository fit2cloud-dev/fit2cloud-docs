---
title: 其他组件
---
## 1 概述

其他组件是高级智能体工作流中除 AI 能力、知识库、业务逻辑、数据处理之外的节点集合，包含 MCP 调用、文档内容提取、自定义工具、工具与智能体节点。

这些节点用于调用外部 MCP 服务、读取文档内容、复用已创建的工具，以及将其他智能体作为子流程引入，从而扩展工作流的能力边界。各节点位于组件面板的【**其他**】分类中。



## 2 MCP 调用


**节点说明**：通过 SSE/Streamable_HTTP 协议调用 MCP 服务中的工具。

**节点设置**：

- **MCP Server Config**：支持引用 MCP，也支持自定义 MCP 服务（使用 JSON 格式填写 MCP Server 配置参数）。
- **工具**：对应 MCP Server 下的工具列表。

**工具参数**：MCP 工具对应的请求参数，可自定义，也可引用变量。

**参数输出**：

- **结果 \{result\}**：MCP 工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"700px",width:"auto"}} src="/img/maxkb/app/v3_244_mcp_call.png" alt="图 1  MCP 调用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  MCP 调用</div>


```json
// MCP Server Config 格式参考如下
{
    "amap-maps": {
      "url": "http://IP:端口/MCPserver名称",
      "transport": "sse"  // 如果使用 Streamable_HTTP 协议，需将 sse 替换成 streamable_http
    }
}
```

## 3 文档内容提取


**节点说明**：对用户上传的文档进行内容提取与总结。

**节点设置**：

- **文档**：即用户上传的文档，需要在基本信息节点开启对文件上传的支持。

**参数输出**：

- **文档内容 \{content\}**：对用户上传文件进行的总结输出。
- **文档列表 \{document_list\}**：提取后的文档列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"700px",width:"auto"}} src="/img/maxkb/app/v3_245_doc_extract.png" alt="图 2  文档内容提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  文档内容提取</div>

## 4 自定义工具


在高级编排流程中，编写 Python 代码和添加参数创建工具作为流程中的一个处理节点，以灵活处理复杂需求，自定义工具的创建方式与工具一致，参见本文 [5 工具](#5-工具) 一节。

**节点设置**：

- **输入参数**：自定义工具的入参，可引用变量。
- **工具内容（Python）**：工具的执行代码。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **结果 \{result\}**：工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"700px",width:"auto"}} src="/img/maxkb/app/v3_246_custom_tool.png" alt="图 3  自定义工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  自定义工具</div>

## 5 工具

在高级编排流程中，可以添加工具中的工具作为组件节点，以灵活处理复杂需求。工具以 Python 代码实现具体的处理逻辑，适合接口对接、数据查询、信息提取等单一处理场景，创建完成后可直接在智能体的【**AI 对话**】节点或工作流画布中调用。

在工具页面单击【**创建**】-【**工具**】，打开创建工具抽屉，输入工具名称与描述，配置启动参数（工具运行所需的基础参数，如 API Key、数据库连接信息）与输入参数（工具对外暴露的入参），并编写工具内容（Python）。启动参数与输入参数分离，在工作流中只需关注输入参数，同时避免关键信息泄露。输入参数的数据类型支持 string、int、float、dict、array。工具的输出参数固定为 `结果 \{result\}`，在调用该工具时显示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_edit.png" alt="图 4  工具编辑页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  工具编辑页面</div>

组件面板中的【**工具**】分类通过函数方式灵活处理复杂需求，可将已创建的工具加入工作流。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_247_palette_tool_tab.png" alt="图 5  工具组件面板" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  工具组件面板</div>

**节点设置**：即工具的输入参数。

**参数输出**：即工具的返回结果。

## 6 智能体

在高级编排流程中，可以添加其它智能体（简单配置智能体和流程编排智能体）作为流程中的一个处理节点，直接快速利用子智能体的问答结果。组件面板中的【**智能体**】分类可一键引入其他已发布的智能体作为子流程，直接复用其问答结果，实现快速拼装与能力复用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_248_palette_agent_tab.png" alt="图 6  智能体组件面板" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  智能体组件面板</div>

**节点设置**：

- **用户问题**：对子智能体的提问信息。
- **返回内容**：开启后在对话过程中将子智能体的返回结果。

**参数输出**：

- **结果**：即子智能体的返回结果。
