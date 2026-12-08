---
title: 用户组
---

> 版本要求：工作空间切换为企业版功能（X-Pack）。

用户组用于对用户进行分组管理，便于批量授权与资源分配。用户组按工作空间管理，同一工作空间内的用户组相互独立。

## 1 用户组列表

进入 **系统管理 > 身份与权限 > 用户组**，页面顶部选择工作空间后，左侧列出该空间下的用户组，右侧展示所选用户组的成员。

- 左侧支持按名称搜索，单击用户组名称切换当前用户组。
- 右侧顶部显示用户组名称与成员数量，下方为成员表格，列为**姓名**、**用户名**、**角色**、**用户来源**、**操作**。
- 表格上方支持按姓名搜索，【用户来源】支持表头筛选，并可单击【添加成员】添加组内成员。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_list.png" alt="图 1  用户组列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  用户组列表</div>

## 2 创建与重命名

- 创建用户组：单击【用户组】面板右上角的【+】，输入【用户组名称】（必填），单击【保存】。
- 重命名用户组：单击目标用户组右侧的【...】>【重命名】，修改名称后单击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_create.png" alt="图 2  创建用户组" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建用户组</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_rename.png" alt="图 3  重命名用户组" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  重命名用户组</div>

## 3 成员管理

用户组成员取自当前工作空间下的成员。

- 添加成员：单击【添加成员】，在【用户名/姓名】下拉中搜索并多选成员，单击【添加】后加入当前用户组。
- 移除成员：单击行尾的移除按钮，确认框标题为「是否移除成员：姓名？」，移除后该用户不再属于当前用户组，通过该用户组继承的资源权限将被回收。
- 勾选多个成员后可批量移除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_member_add.png" alt="图 4  添加用户组成员" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  添加用户组成员</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_member_remove.png" alt="图 5  移除用户组成员确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  移除用户组成员确认</div>

## 4 删除用户组

单击目标用户组右侧的【...】>【删除】，确认框标题为「是否删除用户组：用户组名称？」，删除后成员将被移出该用户组，通过该用户组继承的资源权限也会被回收。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_group_delete.png" alt="图 6  删除用户组确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  删除用户组确认</div>
