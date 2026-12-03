---
title: 工具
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

工具的创建入口统一在右上角【创建】下拉菜单中，支持创建工具、工作流、Skills、MCP、数据源，也支持导入已有的工具文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_create_menu.png" alt="图 2  创建入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建入口</div>

## 2 工具列表

在左侧导航栏单击【工具】进入工具页面，页面由左侧目录树、顶部工具栏与工具卡片区组成。

- **目录树**：固定提供【共享工具】与【全部工具】两个入口，下方为自建文件夹。单击目录树右上角的【+】可新建文件夹，文件夹支持创建子文件夹、编辑、移动到、资源授权与删除。
- **类型筛选**：可选全部、工具、Skills、工作流、MCP、数据源，用于按工具类型过滤列表。
- **搜索**：支持按名称、状态（已启用 / 已禁用）、创建者搜索工具。
- **批量选择**：进入批量选择模式，可对多个工具执行移动到、删除操作。
- **工具商店**：打开工具商店，按分类浏览并添加官方与社区工具。
- **创建**：展开创建下拉菜单。

工具卡片展示以下信息：

- **图标与名称**：创建工具时可自定义上传图标；来自工具商店的工具显示版本号。
- **创建者与创建时间**：便于追溯工具的来源。
- **描述**：创建工具时填写的描述，最多显示两行。
- **状态**：已启用 / 已禁用。

将鼠标悬停在卡片上，会出现启用开关与【更多】菜单，可对工具执行编辑、复制、配置启动参数、资源授权、触发器、查看关联资源、查看执行记录、移动到、导出、删除等操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_card_menu.png" alt="图 3  工具卡片操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  工具卡片操作菜单</div>

各操作的详细说明可参考：[工具操作](./tool_param)

## 3 创建工具

### 3.1 依赖安装

如果工具实现需要安装第三方依赖包，可在 MaxKB 容器中使用 pip 命令进行安装。

```
# 进入 MaxKB 容器中
docker exec -it maxkb bash

# pip 安装第三方依赖，如 pymysql，执行下面命令
pip install pymysql
```

### 3.2 工具创建

在工具页面单击【创建】-【工具】，打开创建工具抽屉，依次填写工具信息。

- **名称**：工具名称，必填，最多 64 个字符；名称前的图标即工具 Logo，创建后可自定义上传。
- **描述**：工具的详细说明及使用注意事项，最多 128 个字符，会显示在高级智能体的组件列表中。
- **启动参数**：工具运行所需的基础参数，例如 API Key、数据库连接信息等。启动参数与输入参数分离，在工作流中只需关注输入参数，同时避免关键信息泄露。需填写参数名、显示名称、组件类型与是否必填，可设置默认值。
- **输入参数**：工具对外暴露的入参，需填写参数名、数据类型、来源与是否必填，可自定义赋值，也可引用参数。
  - 数据类型支持 string、int、float、dict、array。
  - 来源分为引用参数与自定义，引用参数表示该参数值由调用方在编排时引用其他变量传入。
- **工具内容（Python）**：编写工具逻辑的 Python 代码，可直接引用输入变量；也可单击右侧的 AI 生成图标，根据工具名称、描述与参数自动生成代码。
- **输出参数**：Python 代码的返回值，固定为 `结果 {result}`，在调用该工具时显示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_edit.png" alt="图 4  工具编辑页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  工具编辑页面</div>

下图以演示工具「订单状态查询」为例，展示工具内容与输出参数区域。该工具的输入参数为 `order_no`，返回订单状态、签收时间以及是否在退货或保修范围内的判断数据。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_code.png" alt="图 5  工具内容与输出参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  工具内容与输出参数</div>

### 3.3 调试工具

代码编写完成后，单击抽屉底部的【调试】，打开调试抽屉。按提示填写启动参数与输入参数，然后单击【运行】，即可在【运行结果】区域查看执行状态与输出内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_debug.png" alt="图 6  工具调试" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  工具调试</div>

调试通过后单击【创建】或【保存】完成创建。新创建的工具默认为【已禁用】状态，需在工具卡片上打开启用开关后才会生效。

:::warning[注意]
禁用工具后，引用了该工具的智能体或工作流再次执行时会报错，请谨慎操作。工作流工具在发布前无法启用。
:::

### 3.4 在智能体中调用工具

已启用的工具可在高级智能体的【AI 对话】节点中调用：打开智能体编排页面，选中【AI 对话】节点，在【技能】区域单击【工具】右侧的【+】，勾选需要的工具后单击【确定】即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_call.png" alt="图 7  在智能体中添加工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  在智能体中添加工具</div>

也可在编排画布中添加独立的工具节点：单击画布左上角的【+】图标（鼠标悬停显示【添加组件】），在菜单中的【其他】分组选择【自定义工具】，或直接在搜索框输入「自定义工具」快速定位。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_add_node.png" alt="图 8  添加自定义工具节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  添加自定义工具节点</div>

添加节点后，在节点的设置面板中选择已启用的工具并配置输入参数，即可在工作流中调用该工具。

## 4 创建工作流

工作流工具通过可视化节点编排实现工具逻辑，适合需要多步骤处理、条件判断或组合调用其他组件的场景。

在工具页面单击【创建】-【工作流】，填写工作流名称与描述后单击【创建】。

- **名称**：工作流名称，必填，最多 64 个字符。
- **描述**：工作流的详细说明及使用注意事项，最多 128 个字符，会显示在高级智能体的组件列表中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/workflow_create.png" alt="图 9  创建工作流" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  创建工作流</div>

创建完成后自动进入工作流编排画布。画布中默认包含【基本信息】与【开始】两个节点，可通过画布左上角的【+】图标（添加组件）从【AI 能力】【知识库】【业务逻辑】【数据处理】【其他】等分组中添加节点，完成工作流的编排。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/workflow_canvas.png" alt="图 10  工作流编排画布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  工作流编排画布</div>

- **基本信息**：用于配置工作流工具的输入与输出参数，每个工作流工具仅有一个该节点。
  - 用户输入：工作流的输入参数，需填写参数名、显示名称、数据类型与是否必填，数据类型支持 string、int、float、dict、array、boolean。
  - 输出参数：工作流执行后返回的结果。
- **开始**：工作流执行的起点，所有后续节点均从此节点开始流转。基本信息中设置的输入参数会作为全局变量，可在下游节点中以 `{{global.参数名}}` 的形式引用。

画布顶部的操作包括【AI 生成】【模板中心】、默认模型设置、【调试】【保存】【发布】，以及【更多】菜单中的导出工作流、发布历史与自动保存开关。

编排完成后需单击【发布】，发布成功后才能启用该工作流工具。其他组件的使用可参照：[基本组件](../app/workflow_app#2-基本组件)

## 5 创建 Skills

Skills 以 ZIP 包的形式封装可复用的 Python 能力，适合将已经开发好的技能直接导入 MaxKB 中使用。

在工具页面单击【创建】-【Skills】，打开创建 Skill 抽屉。

- **名称**：Skill 名称，必填，最多 64 个字符。
- **描述**：Skill 的详细说明及使用注意事项，最多 128 个字符。
- **启动参数**：Skill 运行所需的基础参数，例如 API Key 等。
- **Skill 文件**：拖拽或选择 ZIP 文件上传，支持重新上传和下载，文件大小须小于 100 MB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/skill_create.png" alt="图 11  创建 Skill" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  创建 Skill</div>

创建成功的 Skill 默认为【已禁用】状态。开启后可在【AI 对话】节点的【技能】-【Skills】中引用。

## 6 创建 MCP

通过 MCP 可将外部 MCP 服务中的工具接入 MaxKB 统一调用。

在工具页面单击【创建】-【MCP】，打开创建 MCP 抽屉。

- **名称**：MCP 名称，必填，最多 64 个字符；名称前的图标即 MCP Logo，创建后可自定义上传。
- **描述**：MCP 的详细说明及使用注意事项，最多 128 个字符。
- **MCP 服务配置**：以 JSON 格式填写 MCP 服务配置，仅支持 SSE 与 Streamable HTTP 调用方式。可单击【测试连接】验证配置是否可用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/mcp_create.png" alt="图 12  创建 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  创建 MCP</div>

创建成功的 MCP 默认为【已禁用】状态。开启后可在【AI 对话】节点的【技能】-【MCP】中引用，也可在编排画布中通过【MCP 调用】节点调用。

## 7 创建数据源

数据源用于在工作流知识库中对接外部文件系统，实现文档的按需导入。

在工具页面单击【创建】-【数据源】，打开创建数据源抽屉。

- **名称**：数据源名称，必填，最多 64 个字符；名称前的图标即数据源 Logo，创建后可自定义上传。
- **描述**：数据源的详细说明及使用注意事项，最多 128 个字符。
- **启动参数**：数据源运行所需的基础参数，例如 Token、Secret 等。
- **输入参数**：数据源的入参，需填写参数名、数据类型、来源与是否必填。
- **工具内容（Python）**：数据源代码，默认提供 `get_form_list`、`get_file_list`、`download` 三个函数模板，分别用于返回表单字段、返回可选文件列表与下载选中的文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/datasource_create.png" alt="图 13  创建数据源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  创建数据源</div>

创建成功的数据源默认为【已禁用】状态。启用后可在【工作流知识库】的编排画布中添加数据源节点（【数据源】分组下的本地文件与 Web 站点），用于知识库文档的同步与导入。

## 8 从工具商店添加

工具商店是 MaxKB 提供的工具市场，可按分类浏览官方与社区贡献的工具、Skills、数据源与工作流模板，一键添加到当前工作空间。

在工具页面单击【工具商店】，打开工具商店弹窗。左侧为分类导航，包括联网搜索、数据库查询、接口工具、内容处理、消息推送、翻译工具、数据源、模型记忆、Skills、工作流模板等。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/store_list.png" alt="图 14  工具商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  工具商店</div>

将鼠标悬停在商店卡片上，可查看【详情】或单击【应用】。单击【应用】后在弹出的【添加工具】对话框中确认工具名称，单击【添加】即可将工具添加到当前工作空间。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/store_apply.png" alt="图 15  添加商店工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  添加商店工具</div>

添加完成后，需在工具卡片上通过【更多】-【启动参数】填写 API Key、数据库连接等信息，再打开启用开关，之后便可在高级智能体或工作流中调用。

为了丰富工具商店资源，推动产品生态持续发展，MaxKB 诚挚邀请广大社区用户参与工具贡献，共享技术成果：

- 贡献路径：开发者可以按照官方提供的工具开发规范开发适用于 MaxKB 的工具（例如 API 对接类、本地功能类工具等）；
- 提交方式：完成开发后，将工具代码提交至 [GitHub 官方工具仓库](https://github.com/1Panel-dev/MaxKB-toolstore)，项目团队将按流程审核，通过后即可上架至 MaxKB 工具商店，供全体社区用户使用；
- 共建开发生态：社区贡献的工具不仅能帮助更多用户解决实际问题，也将促进 MaxKB 工具生态的多样化发展，形成“用户需求-工具开发-生态完善” 的正向循环。
