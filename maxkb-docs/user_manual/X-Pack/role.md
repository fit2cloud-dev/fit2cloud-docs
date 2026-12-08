---
title: 角色管理
---

> 版本要求：角色管理为专业版、企业版功能（X-Pack）；成员管理中的工作空间设置仅企业版提供。

角色是用户在系统中的身份，用于批量管理权限。角色管理页面左侧按角色类型分组列出全部角色，右侧展示所选角色的【权限配置】与【成员】。

## 1 角色列表

- 左侧按内置角色类型分组：**系统管理员**、**工作空间管理员**、**普通用户**；自定义角色归入其继承角色所在的分组。
- 内置角色名称后带【系】标识，权限只读（不能修改权限）；自定义角色支持重命名、编辑与删除。
- 顶部显示当前角色名称、继承角色与成员数量，右侧切换【权限配置】【成员】。
- 单击角色名称右上角的【+】创建角色，搜索框可按角色名称过滤。

内置角色的权限范围：

- **系统管理员**：拥有系统管理全部功能权限，可管理用户、角色、工作空间、用户组与资源授权。
- **工作空间管理员**：可管理所属工作空间的成员、用户组与空间内资源，不能创建用户、角色或工作空间。
- **普通用户**：仅能访问所属工作空间，维护自己创建或被授权的资源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_list.png" alt="图 1  角色管理" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  角色管理</div>

## 2 创建角色

单击角色列表右上角的【+】，在【创建角色】对话框中填写：

- **角色名称**：必填。
- **继承角色**：可选【系统管理员】【工作空间管理员】【普通用户】，决定该自定义角色的权限范围。

新建的自定义角色默认不勾选任何权限，需要在【权限配置】中逐项设置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_create.png" alt="图 2  创建角色" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建角色</div>

## 3 权限配置

选择角色后默认进入【权限配置】，权限矩阵按「分类 > 模块名称 > 操作对象」组织，右侧逐项勾选具体权限。

- 表头复选框可勾选全部权限，行尾复选框可勾选当前模块的全部权限。
- 内置角色的权限矩阵置灰只读，不能修改。
- 自定义角色修改勾选后，单击右下角【保存】生效。
- 继承普通用户的自定义角色不显示【分类】列，直接按【模块名称】分组展示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_builtin.png" alt="图 3  内置角色权限" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  内置角色权限</div>

## 4 成员管理

单击【成员】，列出当前角色下的成员，列为**姓名**、**用户名**、**工作空间**、**操作**。同一用户加入多个工作空间时会出现多条记录。

- 添加成员：单击【添加成员】，选择成员与工作空间，两者均支持多选，可单击【添加成员】继续添加一行；系统管理员角色无需选择工作空间。
- 移除成员：单击行尾的移除按钮，确认框标题为「是否移除成员：姓名？」，移除后该用户在该工作空间不再拥有此角色。
- 内置系统管理员角色中的 admin 用户不可移除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_member.png" alt="图 4  角色成员列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  角色成员列表</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_member_add.png" alt="图 5  添加角色成员" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加角色成员</div>

## 5 重命名与删除

- 重命名：单击自定义角色右侧的【...】，选择【重命名】，修改角色名称后保存。
- 删除：单击【...】>【删除】，确认框标题为「是否删除角色：角色名称？」，删除后该角色下的成员都会被移除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_role_delete.png" alt="图 6  删除角色确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  删除角色确认</div>
