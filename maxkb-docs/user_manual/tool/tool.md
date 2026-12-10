---
title: 工具概述
---

## 1 功能概述

MaxKB 支持用户根据自身的业务需求，通过各种工具获取和查询数据、逻辑判断、信息提取或其它场景的操作，并在智能体编排时进行调用，以满足各种复杂的业务需求。

- 共享工具：系统管理员在【共享资源】中创建共享工具后，可以授权给指定工作空间使用。
- 全部工具：当前工作空间中创建的工具，其他用户经[**资源授权**](../X-Pack/authorization_resources)后可以查看、使用和维护。

工具通过文件夹进行分类管理，支持创建多级子文件夹，并可拖拽调整文件夹与工具的归属。文件夹支持资源授权，授权文件夹时支持同时授权文件夹下已有的子资源。

:::note[功能说明]
共享工具为企业版 X-Pack 功能，社区版不显示【共享工具】目录。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_list.png" alt="图 1  工具列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工具列表</div>

## 2 工具列表

在左侧导航栏单击【工具】进入工具页面。目录树固定提供【共享工具】与【全部工具】两个入口，下方为自建文件夹，可将工具拖拽归类到文件夹中。

将鼠标悬停在卡片上，会出现启用开关与【更多】菜单，可对工具执行编辑、复制、配置启动参数、资源授权、触发器、查看关联资源、查看执行记录、移动到、导出、删除等操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_card_menu.png" alt="图 2  工具卡片操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  工具卡片操作菜单</div>

各操作的详细说明可参考：[工具操作](./tool_param)

## 3 创建入口

工具的创建入口统一在页面右上角【创建】下拉菜单中，支持创建工具、工作流、Skills、MCP、数据源，也支持导入已有的工具文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_create_menu.png" alt="图 3  创建入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  创建入口</div>

各创建类型的适用场景如下：

| 创建类型 | 适用场景 | 参考文档 |
| --- | --- | --- |
| 工具 | 使用 Python 编写工具逻辑，适合接口对接、数据查询等单一处理场景 | [工具](./custom_tool) |
| 工作流 | 通过可视化节点编排工具逻辑，适合多步骤处理、条件判断或组合调用其他组件 | [工作流](./workflow_tool) |
| Skills | 以 ZIP 包导入已开发好的 Python 技能 | [Skills](./skill) |
| MCP | 接入外部 MCP 服务中的工具 | [MCP](./mcp) |
| 数据源 | 对接外部文件系统，用于工作流知识库的文档按需导入 | [数据源](./datasource) |
| 导入创建 | 导入后缀为 `.tool` 的工具文件，实现工具复用 | [导入创建](./import_create) |

## 4 工具商店

工具商店是 MaxKB 提供的工具市场，可按分类浏览官方与社区贡献的工具、Skills、数据源与工作流模板，一键添加到当前工作空间。

在工具页面单击【工具商店】，打开工具商店弹窗。左侧为分类导航，包括联网搜索、数据库查询、接口工具、内容处理、消息推送、翻译工具、数据源、模型记忆、Skills、工作流模板等。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/store_list.png" alt="图 4  工具商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  工具商店</div>

将鼠标悬停在商店卡片上，可查看【详情】或单击【应用】。单击【应用】后在弹出的【添加工具】对话框中确认工具名称，单击【添加】即可将工具添加到当前工作空间。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/store_apply.png" alt="图 5  添加商店工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加商店工具</div>

添加完成后，需在工具卡片上通过【更多】-【启动参数】填写 API Key、数据库连接等信息，再打开启用开关，之后便可在高级智能体或工作流中调用。

:::note
为了丰富工具商店资源，推动产品生态持续发展，MaxKB 诚挚邀请广大社区用户参与工具贡献，共享技术成果：

- 贡献路径：开发者可以按照官方提供的工具开发规范开发适用于 MaxKB 的工具（例如 API 对接类、本地功能类工具等）；
- 提交方式：完成开发后，将工具代码提交至 [GitHub 官方工具仓库](https://github.com/1Panel-dev/MaxKB-toolstore)，项目团队将按流程审核，通过后即可上架至 MaxKB 工具商店，供全体社区用户使用；
- 共建开发生态：社区贡献的工具不仅能帮助更多用户解决实际问题，也将促进 MaxKB 工具生态的多样化发展，形成“用户需求-工具开发-生态完善” 的正向循环。
:::
