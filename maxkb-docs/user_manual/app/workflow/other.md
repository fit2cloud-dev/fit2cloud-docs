---
title: 其他
---


## 1 MCP 调用


节点说明：通过 SSE/Streamable_HTTP 协议调用 MCP 服务中的工具。

节点设置：

- MCP Server Config：支持引用 MCP，也支持自定义 MCP 服务（使用 JSON 格式填写 MCP Server 配置参数）。
- 工具：对应 MCP Server 下的工具列表。

工具参数：MCP 工具对应的请求参数，可自定义，也可引用变量。

参数输出：

- 结果 \{result\}：MCP 工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",maxHeight:"700px",width:"auto"}} src="/img/maxkb/app/v3_244_mcp_call.png" alt="图 1  MCP 调用" />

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

## 2 文档内容提取


节点说明：对用户上传的文档进行内容提取与总结。

节点设置：

- 文档：即用户上传的文档，需要在基本信息节点开启对文件上传的支持。

参数输出：

- 文档内容 \{content\}：对用户上传文件进行的总结输出。
- 文档列表 \{document_list\}：提取后的文档列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_245_doc_extract.png" alt="图 2  文档内容提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  文档内容提取</div>

## 3 自定义工具


在高级编排流程中，编写 Python 代码和添加参数创建工具数作为流程中的一个处理节点，以灵活处理复杂需求，自定义工具与创建工具内容一致，详细说明见：[工具](../../tool/custom_tool.md#3-工具创建)。

节点设置：

- 输入参数：自定义工具的入参，可引用变量。
- 工具内容（Python）：工具的执行代码。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 结果 \{result\}：工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",maxHeight:"700px",width:"auto"}} src="/img/maxkb/app/v3_246_custom_tool.png" alt="图 3  自定义工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  自定义工具</div>
