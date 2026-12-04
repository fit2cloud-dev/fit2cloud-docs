---
title: 对话用户组
description: 创建对话用户组并维护成员，用于智能体与知识库的批量授权。
---

对话用户组用于对对话用户分类管理。系统管理员和工作空间管理员可在【系统管理 > 对话端管理 > 对话用户组】中创建用户组、维护成员，并在智能体与知识库中按用户组批量授权。

## 1 用户组页面

页面左侧为用户组列表，支持按名称搜索，单击名称即可切换；列表右上角的加号用于创建用户组，名称右侧的更多菜单提供【重命名】和【删除】。右侧展示当前选中用户组的成员，标题中显示成员数，成员表支持按姓名或用户名搜索，并可按用户来源筛选。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_group.png" alt="图 1  对话用户组页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  对话用户组页面</div>

## 2 创建与重命名用户组

在用户组列表右上角单击加号，打开【创建用户组】对话框，输入【用户组名称】后单击【创建】。用户组名称必填。

在用户组名称的更多菜单中选择【重命名】，打开【重命名用户组】对话框，修改名称后单击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_group_create.png" alt="图 2  创建用户组" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建用户组</div>

:::note[规则]
系统内置一个【默认用户组】，该用户组可以重命名，但不可删除。
:::

## 3 管理成员

### 3.1 添加成员

在用户组页面单击【添加成员】，打开【添加成员】对话框，在【对话用户】下拉框中选择一个或多个用户，单击【添加】。

下拉框支持输入姓名搜索。用户加入用户组后，按该用户组在智能体与知识库中的授权状态获得访问权限；对应资源启用自动授权时，新加入的成员自动获得授权。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_group_add_member.png" alt="图 3  添加成员" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  添加成员</div>

### 3.2 移除成员

在成员所在行的操作列单击移除图标，确认后将成员移出当前用户组。勾选多个成员后，单击列表底部的【移除】可批量移除。

:::warning[风险]
成员移除后，通过该用户组继承的资源权限将被回收。若用户仍属于其他已授权用户组，则对应授权继续有效。
:::

## 4 删除用户组

在用户组名称的更多菜单中选择【删除】，在确认对话框中单击【删除】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_group_delete.png" alt="图 4  删除用户组" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  删除用户组</div>

删除用户组后，组内成员将被移出该用户组，通过该用户组继承的资源权限同时被回收。

## 5 用户组授权

用户组创建后，可在智能体或知识库的【对话用户授权】页面按用户组授权，并选择是否对新增成员自动授权。具体操作参见[智能体对话用户授权](./app_chatueser)和[知识库对话用户授权](./dataset_chatuser)。
