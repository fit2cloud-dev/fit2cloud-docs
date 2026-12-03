---
title: 共享资源
description: 在 MaxKB 企业版中创建共享知识库、共享工具与共享模型，并按工作空间授权使用
---

## 1 功能概述

共享资源用于集中维护跨工作空间复用的知识库、工具与模型。系统管理员在【共享资源】中创建并授权，被授权的工作空间只能查看和使用，不能编辑或删除。

- 共享知识库：知识内容集中维护，向多个工作空间提供统一的知识来源。
- 共享工具：自定义工具、工作流、Skills、MCP 与数据源统一托管，供各工作空间调用。
- 共享模型：模型接入配置集中管理，避免各工作空间重复填写密钥。

共享资源入口为 **系统管理 > 共享资源**，下分【知识库】【工具】【模型】三个子页面。三个页面的结构一致：顶部为搜索与操作按钮，主体为资源卡片列表；区别在于知识库、工具页使用【创建】按钮，模型页使用【添加模型】按钮。

:::note[版本说明]
共享资源为企业版（X-Pack）功能，需具备对应权限位才可见；社区版不显示该菜单。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_knowledge_list.png" alt="图 1  共享知识库列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  共享知识库列表</div>

## 2 授权工作空间

### 2.1 授权入口

在资源卡片的更多菜单中选择【授权工作空间】，打开授权弹窗。弹窗左侧选择工作空间，右侧显示已选结果，支持按名称搜索、全选与清空；确认后单击【保存】立即生效。

### 2.2 白名单与黑名单

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  授权类型说明</div>

| 授权类型 | 含义 | 授权工作空间为空时 |
|---|---|---|
| 白名单 | 仅被选中的工作空间可以使用该资源 | 所有工作空间都不可见 |
| 黑名单 | 除被选中的工作空间外，其他工作空间都可以使用 | 所有工作空间都可见 |

授权类型默认为白名单。切换类型只改变生效范围，已选的工作空间列表保持不变。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_authorized_workspace.png" alt="图 2  授权工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  授权工作空间</div>

### 2.3 查看关联资源

资源卡片菜单中的【查看关联资源】用于确认影响范围。抽屉分【依赖】与【被依赖】两个页签：前者列出当前资源引用的对象，后者列出引用了当前资源的对象，列表展示名称、描述、类型、工作空间与创建者。

删除或修改资源前，建议先通过该抽屉确认关联情况。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_related_resources.png" alt="图 3  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  查看关联资源</div>

## 3 共享知识库

### 3.1 创建共享知识库

单击【创建】，按知识来源选择类型：通用知识库、Web 知识库、飞书知识库、工作流知识库，或通过【导入创建】上传已有知识库压缩包。创建流程与工作空间内创建知识库一致。

:::important[规则]
共享知识库的向量模型只能从共享模型中选择，因此需先在【共享资源 > 模型】中准备好向量模型。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_knowledge_create_menu.png" alt="图 4  创建共享知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  创建共享知识库</div>

以通用知识库为例，填写名称、描述并选择向量模型后即可创建。顶部的【模板中心】可直接套用内置知识库模板。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_knowledge_create.png" alt="图 5  创建通用共享知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  创建通用共享知识库</div>

### 3.2 列表与资源操作

卡片展示知识库名称、共享标签、创建者与创建时间，以及文档数、字符数、图片数。顶部搜索支持按名称、类型与创建者筛选，类型可选通用知识库、Web 知识库、飞书知识库、工作流知识库。

卡片菜单按资源类型提供操作：

- **同步**：Web 知识库、飞书知识库可手动同步来源内容。
- **向量化**：对未向量化的文档重新执行向量化。
- **生成问题**：按文档分段批量生成关联问题。
- **分词索引**：重建关键词索引，提升召回效果。
- **设置**：进入知识库基础设置。
- **MCP 服务配置**：生成知识库的 MCP 服务调用配置，供外部系统检索。
- **授权工作空间**：调整可使用该知识库的工作空间。
- **查看关联资源**：确认引用关系。
- **导出**、**删除**：导出知识库内容，或删除整个共享知识库。

### 3.3 共享知识库详情

单击卡片进入详情页，左侧菜单分为【资料库】（文档、图片、标签管理）、【工作流】、【检索优化】（召回测试、问题、自定义分词）、【授权与集成】（对话用户授权、外部检索服务）与【设置】，界面与工作空间内的知识库一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_knowledge_detail.png" alt="图 6  共享知识库详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  共享知识库详情</div>

被授权工作空间的成员在【知识库 > 共享知识库】分类下可以看到该知识库，并用于智能体与工作流的检索；文档上传、设置修改等编辑操作仍由系统管理员在共享资源中完成。

## 4 共享工具

### 4.1 创建共享工具

单击【创建】，可选择工具、工作流、Skills、MCP、数据源五类，或使用【导入创建】。名称、描述、参数与代码的填写方式与工作空间内创建工具一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_create.png" alt="图 7  创建共享工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  创建共享工具</div>

### 4.2 列表与资源操作

列表顶部可按类型切换，检索条件为名称、状态与创建者。卡片展示工具名称、共享标签、创建者、描述与启用状态，状态开关可直接启用或禁用工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_list.png" alt="图 8  共享工具列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  共享工具列表</div>

卡片菜单按工具类型提供操作：

- **编辑**、**复制**：修改工具内容，或复制出一份新工具。
- **工作流**：仅工作流类工具显示，进入工作流编排画布。
- **启动参数**：工具定义了启动参数时显示。
- **MCP 服务配置**：仅 MCP 类工具显示。
- **授权工作空间**、**查看关联资源**：与知识库一致。
- **执行记录**：查看工具或工作流的调用记录。
- **导出**、**删除**：导出工具配置，或删除共享工具。

被授权的工作空间在【工具 > 共享工具】中可以直接调用，工具的代码与参数由系统管理员统一维护。

## 5 共享模型

### 5.1 添加共享模型

在【共享资源 > 模型】单击【添加模型】，先选择供应商，再填写模型名称、模型类型与基础模型。模型类型涵盖大语言模型、向量模型、重排模型、语音识别、语音合成、视觉模型、图片生成、图生视频、文生视频。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_create.png" alt="图 9  添加共享模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  添加共享模型</div>

### 5.2 列表与资源操作

左侧按【全部模型】、【公有模型】、【私有模型】分组浏览，公有模型为云厂商接入，私有模型为本地部署；搜索支持按模型名称、模型类型与创建者筛选。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_list.png" alt="图 10  共享模型列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  共享模型列表</div>

卡片菜单提供【编辑】、【模型参数设置】、【授权工作空间】、【查看关联资源】与【删除】。重排模型不支持参数调整，不显示【模型参数设置】。

被授权的工作空间在【模型 > 共享模型】中可以直接选用共享模型，用于知识库向量化与智能体编排。

:::warning[风险]
删除共享资源会同时影响所有被授权的工作空间，正在使用该资源的智能体、知识库或工作流可能无法继续运行。删除前请先用【查看关联资源】确认引用范围。
:::

## 6 与工作空间资源的区别

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 2  共享资源能力对照</div>

| 能力 | 系统管理员 | 被授权工作空间 |
|---|---|---|
| 创建、编辑、删除共享资源 | 支持 |  |
| 授权工作空间、查看关联资源 | 支持 |  |
| 查看资源内容、检索与调用 | 支持 | 支持 |
| 上传文档、修改参数、调整设置 | 支持 |  |

共享资源不属于任何工作空间，工作空间中看到的是授权后的引用，因此在工作空间内不能对共享资源执行删除、转移等操作。
