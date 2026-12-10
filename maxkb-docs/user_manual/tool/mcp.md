---
title: MCP
---

## 1 概述

MCP（Model Context Protocol）是一种用于连接外部工具服务的开放协议。通过 MCP，可将外部 MCP 服务中已经实现好的工具接入 MaxKB，在智能体对话与工作流中直接调用，无需重复编写工具代码。

MaxKB 目前支持 SSE 与 Streamable HTTP 两种远程调用方式，不支持本地 stdio 启动命令。

## 2 创建 MCP

在工具页面单击【**创建**】-【**MCP**】，打开创建 MCP 抽屉，填写名称与描述。名称左侧为 MCP 图标，默认为 MCP 标识，可单击图标更换；描述用于说明该 MCP 提供的工具与适用场景。

在【**MCP 服务**】区域单击【**MCP 服务配置**】，填写 JSON 格式的服务配置，仅支持 SSE、Streamable HTTP 调用方式。页脚的【**测试连接**】可在保存前校验配置是否可用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/mcp_create.png" alt="图 1  创建 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建 MCP</div>

## 3 配置格式

MCP 服务配置为 JSON 对象：键为服务名称，可自定义；值为该服务的连接信息。例如接入 DeepWiki 的 MCP 服务：

```
{
  "deepwiki": {
    "url": "https://mcp.deepwiki.com/mcp",
    "transport": "streamable_http"
  }
}
```

- **`url`**：MCP 服务地址，必填，需填写完整的调用地址。
- **`transport`**：调用方式，仅支持 `sse` 与 `streamable_http`。使用 SSE 时填写 `sse`。
- 可在同一个 JSON 中配置多个服务，每个键对应一个 MCP 服务。
- 支持按服务要求补充 `headers`、`timeout`、`sse_read_timeout` 等连接参数。

配置不是合法 JSON 或不是 JSON 对象时，保存会提示“请输入有效的 JSON 对象作为 MCP 服务配置”。

## 4 测试连接

单击【**测试连接**】，系统按当前配置连接 MCP 服务并获取工具列表，验证通过后提示“连接成功”；地址不可达、协议不支持或配置有误时，测试会失败并提示错误。

建议先测试连接再单击【**创建**】。创建完成后，可在工具卡片的【**更多**】菜单中选择【**编辑**】修改配置，编辑抽屉同样支持测试连接；【**MCP 服务配置**】用于查看并复制当前配置。

## 5 启用与调用

新创建的 MCP 默认为【**已禁用**】状态，在工具卡片上打开启用开关后生效。

- **智能体**：选中【**AI 对话**】节点，在【**技能**】区域单击【**MCP**】右侧的【+】，打开【**MCP 设置**】对话框。
  - 【**引用 MCP**】：在下拉列表中勾选已启用的 MCP 工具。
  - 【**自定义**】：不引用已创建的 MCP 工具，直接填写 MCP 服务配置，适合临时接入。
- **工作流画布**：单击左上角【+】打开添加组件菜单，在【**其他**】分组中选择【**MCP 调用**】，在节点设置中选择 MCP 服务与具体工具，并填写工具参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/mcp_call_agent.png" alt="图 2  在智能体中引用 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  在智能体中引用 MCP</div>

【**MCP 调用**】节点的详细说明可参考：[MCP 调用](../app/workflow/other#2-mcp-调用)

## 6 注意事项

- MCP 服务配置仅支持 SSE 与 Streamable HTTP，`url` 不能为空；不支持 stdio 方式启动本地进程。
- 禁用 MCP 后，引用了该 MCP 的智能体或工作流再次执行时会报错。
- 编辑并保存 MCP 配置后立即生效，可能影响正在使用该 MCP 的资源，修改前建议先在测试智能体中验证。
- MCP 服务本身不可用、鉴权失败或工具参数不匹配时，调用会失败，可结合智能体调试或工作流执行记录排查。
