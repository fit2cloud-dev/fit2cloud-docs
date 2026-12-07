---
title: 工作空间
---

> 版本要求：工作空间为企业版（X-Pack）功能。

工作空间是 MaxKB 的组织单元，用于集中管理人员、资源与角色。

- 工作空间之间相互隔离，公共资源可通过共享资源进行分享。
- 创建工作空间没有数量限制。

## 1 工作空间列表

进入 **系统管理 > 身份与权限 > 工作空间**，左侧列出全部工作空间，右侧展示所选工作空间的成员。

- 左侧支持按名称搜索；单击工作空间名称切换当前空间。
- 右侧顶部显示空间名称与成员数量，下方为成员表格，列为**姓名**、**用户名**、**角色**、**操作**。
- 表格上方支持按姓名搜索，并可单击【添加成员】为当前空间添加成员。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_workspace_list.png" alt="图 1  工作空间列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工作空间列表</div>

## 2 创建与重命名

- 创建工作空间：单击【工作空间】面板右上角的【+】，输入【工作空间名称】（必填），单击【创建】。
- 重命名工作空间：单击目标工作空间右侧的【...】>【重命名】，修改名称后单击【保存】；默认工作空间也支持重命名。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_workspace_create.png" alt="图 2  创建工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建工作空间</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_workspace_rename.png" alt="图 3  重命名工作空间" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  重命名工作空间</div>

## 3 删除工作空间

单击目标工作空间右侧的【...】>【删除】，确认框标题为「是否删除工作空间：工作空间名称？」，删除后该空间下的成员都会被移除。

:::important[规则]
系统内置的默认工作空间不可删除，仅支持重命名。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_workspace_delete.png" alt="图 4  删除工作空间确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  删除工作空间确认</div>

## 4 成员管理

单击【添加成员】，在抽屉中选择成员与角色：

- **成员**、**角色**均支持多选，单击【添加成员】可继续添加一行，一次为多个成员设置不同角色。
- 角色下拉不包含系统管理员，仅提供工作空间管理员、普通用户及自定义角色。
- 单击【添加】后成员加入当前工作空间，并在表格中按角色分别展示。

移除成员时单击行尾的移除按钮，确认框标题为「是否移除成员：姓名？」，移除后该用户不再属于当前工作空间；勾选多个成员后可批量移除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_workspace_member_add.png" alt="图 5  添加工作空间成员" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加工作空间成员</div>
