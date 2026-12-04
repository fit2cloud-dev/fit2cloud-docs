---
title: 工具共享资源
description: 系统管理员在共享资源中创建工具并授权给指定工作空间，被授权工作空间可查看和使用。
---

## 1 功能概述

共享资源由系统管理员统一创建，并授权给指定工作空间复用。共享资源分为知识库、工具和模型三类，该功能为企业版功能。

在左侧导航栏单击【系统管理 > 共享资源 > 工具】进入共享工具页面。页面顶部为类型筛选与搜索区，下方以卡片形式展示全部共享工具。

- 支持按名称、状态、创建者搜索，并可选择工具类型：工具、Skills、工作流、MCP、数据源。
- 卡片展示工具名称、创建者、创建时间、描述与启用状态。
- 卡片右上角带【共享】标识，表示该工具为共享资源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_list.png" alt="图 1  共享工具列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  共享工具列表</div>

## 2 创建共享工具

单击【创建】，在下拉菜单中选择工具类型：工具、工作流、Skills、MCP、数据源，或选择【导入创建】导入工具包。

### 2.1 创建工具

选择【工具】后，在抽屉中填写以下信息：

- **名称**：工具名称，必填，最多 64 个字符。
- **描述**：工具用途说明，最多 128 个字符。
- **启动参数**：使用工具前需要配置的参数，可设置显示名称、组件类型、默认值与是否必填。
- **输入参数**：使用工具时显示，需指定参数的数据类型、来源与是否必填。
- **工具内容（Python）**：使用工具时不显示，编写工具的执行逻辑。
- **输出参数**：定义工具返回结果的字段。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_create.png" alt="图 2  创建工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建工具</div>

单击【调试】可测试工具的执行结果，单击【创建】完成创建。

### 2.2 创建其他类型

- **工作流**：在弹窗中填写名称与描述后进入工作流编排页面。工作流工具需完成发布后才能启用。
- **Skills**：上传技能包并填写名称、描述等信息。
- **MCP**：填写 MCP 服务名称、描述与服务配置。
- **数据源**：配置数据源连接信息。

## 3 共享工具操作

单击卡片右下角的更多操作按钮，可执行编辑、复制、授权工作空间和查看执行记录等操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_menu.png" alt="图 3  共享工具操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  共享工具操作菜单</div>

## 4 授权工作空间

在工具卡片菜单中选择【授权工作空间】，打开授权弹窗后配置可访问该工具的工作空间。

- **白名单**：仅已选择的工作空间可以使用该工具，新建授权时默认选中。
- **黑名单**：除已选择的工作空间外，其他所有工作空间都可以使用该工具。
- 左侧按名称搜索并勾选工作空间，支持【全选】；右侧显示已选数量与已选列表，可单独移除或单击【清空】。
- 单击【保存】后授权立即生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_tool_auth.png" alt="图 4  授权工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  授权工作空间</div>

图 4 为黑名单授权示例，已勾选的市场部不能使用该工具，其余工作空间均可使用。

:::important[规则]
白名单下未选择任何工作空间时，所有工作空间都无法看到该工具；黑名单下未选择任何工作空间时，所有工作空间都可以使用该工具。
:::

## 5 在授权工作空间中使用

被授权工作空间的用户进入【工具】页面，在左侧选择【共享工具】，即可查看已授权给当前工作空间的工具及其启用状态，并在智能体中调用这些工具。

共享工具在工作空间侧仅用于查看和使用，卡片不提供创建、编辑、删除等维护操作。
