---
title: 知识库共享资源
description: 系统管理员在共享资源中创建知识库并授权给指定工作空间，被授权工作空间可查看和使用。
---

## 1 功能概述

共享资源由系统管理员统一创建，并授权给指定工作空间复用，避免在多个工作空间中重复配置。共享资源分为知识库、工具和模型三类，该功能为企业版功能。

在左侧导航栏单击【系统管理 > 共享资源 > 知识库】进入共享知识库页面。页面顶部为搜索区与操作入口，下方以卡片形式展示全部共享知识库。

- 支持按名称、类型、创建者搜索，类型包括通用知识库、Web 知识库、飞书知识库和工作流知识库。
- 卡片展示知识库名称、创建者、创建时间、描述、文档数、字符数与图片数。
- 卡片右上角带【共享】标识，表示该知识库为共享资源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_dataset_list.png" alt="图 1  共享知识库列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  共享知识库列表</div>

## 2 创建共享知识库

单击【创建】，在下拉菜单中选择知识库类型：通用知识库、Web 知识库、飞书知识库、工作流知识库，或选择【导入创建】导入已有知识库。

### 2.1 创建通用知识库

选择【通用知识库】后，在弹窗中填写以下信息：

- **名称**：知识库名称，必填，最多 64 个字符。
- **描述**：知识库用途说明，必填，最多 256 个字符。
- **向量模型**：必填，仅可选择共享模型中的向量模型，新建时默认选中首个可用模型。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_dataset_create.png" alt="图 2  创建通用知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建通用知识库</div>

单击【创建】后进入该知识库的文档列表，可继续上传文档。

:::note[说明]
共享知识库可选的向量模型来自【系统管理 > 共享资源 > 模型】，工作空间中的模型不会出现在下拉列表中。
:::

## 3 共享知识库操作

单击卡片右下角的更多操作按钮，可执行向量化、生成问题、设置、授权工作空间和导出等操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_dataset_menu.png" alt="图 3  共享知识库操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  共享知识库操作菜单</div>

单击知识库卡片进入文档列表，可继续管理文档、图片、标签、工作流、召回测试、问题、自定义分词、对话用户授权、外部检索服务以及设置等内容。

## 4 授权工作空间

在知识库卡片菜单中选择【授权工作空间】，打开授权弹窗后配置可访问该知识库的工作空间。

### 4.1 授权类型

- **白名单**：仅已选择的工作空间可以使用该知识库，新建授权时默认选中。
- **黑名单**：除已选择的工作空间外，其他所有工作空间都可以使用该知识库。

### 4.2 选择工作空间

左侧按名称搜索并勾选工作空间，支持【全选】；右侧显示已选数量与已选列表，可单独移除，也可单击【清空】一次性取消。单击【保存】后授权立即生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_dataset_auth.png" alt="图 4  授权工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  授权工作空间</div>

:::important[规则]
白名单下未选择任何工作空间时，所有工作空间都无法看到该知识库；黑名单下未选择任何工作空间时，所有工作空间都可以查看该知识库。
:::

## 5 在授权工作空间中使用

被授权工作空间的用户进入【知识库】页面，在左侧选择【共享知识库】，即可查看已授权给当前工作空间的知识库，单击卡片打开文档列表并执行检索、对话等操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/shared_dataset_workspace.png" alt="图 5  工作空间中的共享知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  工作空间中的共享知识库</div>

被授权的工作空间仅能查看和使用共享知识库，不能创建、编辑和删除，也不能在共享知识库中调整文档与设置。
