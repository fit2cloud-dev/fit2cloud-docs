---
title: 模型共享资源
description: 系统管理员在共享资源中添加模型并授权给指定工作空间，被授权工作空间可查看和使用。
---

> 版本要求：共享资源为企业版功能（X-Pack）。

## 1 功能概述

共享资源由系统管理员统一创建，并授权给指定工作空间复用。共享资源分为知识库、工具和模型三类。

在左侧导航栏单击【系统管理 > 共享资源 > 模型】进入共享模型页面。页面左侧按公有模型、私有模型分组展示供应商，右侧展示当前供应商下的共享模型卡片。

- 支持按模型名称、模型类型、创建者搜索。
- 卡片展示模型名称、创建者、创建时间、模型类型与基础模型。
- 卡片右上角带【共享】标识，表示该模型为共享资源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_list.png" alt="图 1  共享模型列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  共享模型列表</div>

## 2 添加共享模型

### 2.1 选择供应商

单击【添加模型】。当前选中【全部模型】时，先在抽屉中选择供应商；已选中某个供应商时，直接进入添加模型页面。

抽屉中可按模型类型筛选供应商，供应商分两列展示，单击供应商卡片进入下一步。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_provider.png" alt="图 2  选择供应商" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  选择供应商</div>

### 2.2 填写模型信息

进入添加模型页面后填写以下信息：

- **模型名称**：必填。
- **模型类型**：必填，可选大语言模型、向量模型、重排模型、语音识别、语音合成、视觉模型、图片生成、图生视频、文生视频，具体可选类型由供应商决定。
- **基础模型**：必填，可单击【获取模型】从供应商拉取模型列表，也可直接输入模型名称。
- **供应商凭证**：按供应商要求填写 API 域名、API Key 等鉴权信息。
- **高级设置**：填写基础模型后可展开，调整模型参数。

保存后，模型会出现在共享模型列表中。

## 3 共享模型操作

单击卡片右下角的更多操作按钮，可执行编辑、模型参数设置、授权工作空间和删除等操作。单击卡片可直接打开编辑抽屉。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_menu.png" alt="图 3  共享模型操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  共享模型操作菜单</div>

## 4 授权工作空间

在模型卡片菜单中选择【授权工作空间】，打开授权弹窗后配置可访问该模型的工作空间。

- **白名单**：仅已选择的工作空间可以使用该模型，新建授权时默认选中。
- **黑名单**：除已选择的工作空间外，其他所有工作空间都可以使用该模型。
- 左侧按名称搜索并勾选工作空间，支持【全选】；右侧显示已选数量与已选列表，可单独移除或单击【清空】。
- 单击【保存】后授权立即生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_model_auth.png" alt="图 4  授权工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  授权工作空间</div>

:::note[规则]
白名单下未选择任何工作空间时，所有工作空间都无法看到该模型；黑名单下未选择任何工作空间时，所有工作空间都可以使用该模型。
:::

## 5 在授权工作空间中使用

被授权工作空间的用户进入【模型】页面，在左侧选择【共享模型】，即可查看已授权给当前工作空间的模型。共享模型可作为对话模型、向量模型、重排模型等，被智能体和知识库直接选用。

共享模型在工作空间侧仅用于查看和使用，卡片不提供添加、编辑、删除等维护操作。
