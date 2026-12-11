---
title: 智能体操作
---
## 1 概述

智能体操作是指智能体创建完成后，围绕该智能体进行的日常管理行为。在智能体列表卡片右上角的更多操作中，可以进入**设置**、配置**触发器**、查看或修改 **MCP 服务配置**、进行**资源授权**、查看关联资源、复制、移动到文件夹、上架到门户、导出与删除智能体。

各操作按卡片操作菜单中的排列顺序展开说明。其中触发器涉及定时或事件触发，详见 [触发器](../trigger/trigger.md)；导入操作在智能体页面完成，与导出合并介绍。


## 2 去对话

在智能体面板中点击【**去对话**】按钮，即可跳转到问答页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_64_go_chat.png" alt="图 1  去对话按钮" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  去对话按钮</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_63_chat_interface.png" alt="图 2  问答界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  问答界面</div>

## 3 概览与设置

在卡片操作菜单中点击【**设置**】，进入智能体页面，默认显示【概览】页，可查看**基础信息**、**访问统计**并进行嵌入、访问限制、显示设置与 API 访问凭据等配置。点击左侧菜单的【设置】切换到设置页，即可对智能体进行编排与配置：**简易智能体**以表单方式设置模型、提示词与知识库等参数，**高级智能体**以拖拽方式编排工作流。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_65_card_menu.png" alt="图 3  智能体列表的设置菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  智能体列表的设置菜单</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_80_view_overview.png" alt="图 4  智能体概览页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  智能体概览页面</div>

概览页提供嵌入第三方、访问限制、显示设置、API 访问凭据四项功能，下面展开说明：

#### 3.1 嵌入第三方

MaxKB 智能体支持零编码嵌入到企业的第三方系统。在智能体概览页面点击【**嵌入第三方**】，可选择**全屏模式**、**浮窗模式**、**移动端模式**，复制对应的 iframe 代码嵌入到第三方系统中，即可在第三方系统中进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_86_view_embed.png" alt="图 5  嵌入第三方" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  嵌入第三方</div>

#### 3.2 访问限制

MaxKB 支持对智能体设置每个客户端提问次数限制、**身份认证**和**嵌入白名单防盗链**设置。其中身份认证为企业版功能，支持【账号登录】等登录方式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_87_view_access_limit.png" alt="图 6  访问限制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  访问限制</div>

开启【**身份认证**】后，需至少启用一种登录方式：

- 【**账号登录**】需管理员在【系统管理】中对【对话用户】以及【用户组】进行增删改。
- 【**默认登录方式**】支持选择访问时的默认登录方式，例如账号登录。
- 【**账号登录验证码设置**】可设置登录失败指定次数后启用验证码校验，连续失败指定次数后锁定账号指定时长，防范暴力破解。

身份验证开启后，通过**公开访问链接**（包括浮窗框、全屏/嵌入模式）访问智能体时需完成登录；智能体接入企业微信、公众号、钉钉、飞书则不受影响。

#### 3.3 显示设置

显示设置可自定义智能体 **Logo**、**对话背景**、**AI 回复头像**、**提问用户头像**、**浮窗入口图标**，并可设置图标默认位置是否可拖拽，左侧提供实时预览效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_88_view_display.png" alt="图 7  显示设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  显示设置</div>

#### 3.4 API 访问凭据

如果外部系统需要通过 API 的方式进行调用，需要查看 API 文档和当前智能体的 API Key。点击【**API Key**】，打开 API Key 的管理对话框，可查看 **Base URL**，并支持创建、启用/禁用、删除 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_89_view_apikey.png" alt="图 8  API 访问凭据" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  API 访问凭据</div>

## 4 触发器

在卡片操作菜单中点击【**触发器**】，可以为该智能体添加定时或事件触发的触发器。触发器的创建、配置与管理方法参见 [触发器](../trigger/trigger.md)。

## 5 MCP 服务配置

在卡片操作菜单中点击【**MCP 服务配置**】，弹窗会展示一段 JSON 配置，可将该智能体以 MCP 服务的方式提供给外部 MCP 客户端调用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_mcp_config.png" alt="图 9  MCP 服务配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  MCP 服务配置</div>

配置中各字段的含义如下：**agent 名称**为系统自动生成的智能体标识；**url** 为该智能体 MCP 服务的访问地址；**transport** 为传输方式，固定为 `streamable_http`；**headers** 中的 `Authorization` 为鉴权信息，需将 `<CHAT_USER_API_KEY>` 替换为对话用户的 API Key。将上述 JSON 复制到 MCP 客户端的 services 配置中，即可通过 MCP 协议调用该智能体。

:::warning[注意]
MCP 服务配置中的 URL 与 API Key 属于敏感信息，分享配置时请注意脱敏，避免泄露。
:::

## 6 资源授权

在卡片操作菜单中点击【**资源授权**】，可以将该智能体授权给相应的**用户组**或**用户**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_15_resource_auth.png" alt="图 10  资源授权配置窗口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  资源授权配置窗口</div>

## 7 查看关联资源

点击智能体面板的【**查看关联资源**】，可查看该智能体关联资源情况，支持根据**名称**、**创建者**和**类型**进行搜索。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_16_related.png" alt="图 11  智能体关联资源查看窗口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  智能体关联资源查看窗口</div>

## 8 复制

点击智能体面板的【**复制**】，设置复制后智能体的名称和描述后保存，即可复制智能体。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_17_copy.png" alt="图 12  复制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  复制</div>

## 9 移动到

在卡片操作菜单中点击【**移动到**】，可以将智能体移动到同一工作空间下智能体的其他文件夹中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_68_move_dialog.png" alt="图 13  移动到" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  移动到</div>

## 10 上架到门户

在卡片操作菜单中点击【**上架到门户**】，可将**已发布**的智能体上架到门户，上架后在门户中可见并使用。只有状态为【已发布】的智能体才会显示该菜单项，未发布的智能体需先发布。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_portal_menu.png" alt="图 14  上架到门户菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  上架到门户菜单</div>

智能体上架后，菜单项会变为【**从门户下架**】，点击即可将智能体从门户移除。

## 11 导出/导入

在卡片操作菜单中点击【**导出**】，可将智能体导出，导出后文件名称为：智能体名称`.mk`。此外还支持导出为 **Skill**，导出文件为 `.zip` 格式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_19_export.png" alt="图 15  智能体导出" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  智能体导出</div>

对于**高级编排**类型的智能体，导出内容为包括工作流中所有节点的参数设置以及函数内容，流程节点中所选择的**知识库**和**模型**信息不导出。

在智能体页面，点击【**导入智能体**】，即可导入智能体文件（文件后缀为 .mk）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_69_create_menu.png" alt="图 16  导入" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  导入</div>

:::warning[注意]
导入时需要目标环境中存在智能体所依赖的**知识库**、**模型**与**工具**，否则导入后相关节点会显示为异常状态，需要重新绑定。
:::

## 12 删除

在卡片操作菜单中点击【删除】，即可对智能体进行删除。点击删除后，会有二次确定弹框，点击确定后，智能体被删除。

**注意：智能体删除后不可恢复。**

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_55_delete_confirm.png" alt="图 17  删除" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  删除</div>

## 13 批量选择

在智能体列表顶部点击【批量选择】，可以批量勾选智能体进行移动或删除操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_70_batch_select.png" alt="图 18  批量选择" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  批量选择</div>