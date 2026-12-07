---
title: 用户管理
---

> 版本要求：【导入用户】、角色设置与批量设置角色为专业版、企业版功能（X-Pack）；角色的多工作空间管理为企业版功能。

## 1 用户列表

进入 **系统管理 > 身份与权限 > 用户管理**，页面列出系统中的全部用户。

- **姓名**、**用户名**：用户的基本标识，用户名创建后不可修改。
- **启用状态**：显示【已启用】或【已禁用】，行尾开关可直接切换。
- **邮箱**、**手机号**：用户的联系方式。
- **角色**：用户拥有的角色，存在多个角色时折叠显示数量。
- **用户组**：用户所属的用户组。
- **用户来源**：用户的来源，如系统用户、本地文件。
- **创建时间**：用户的创建时间，支持排序。
- **操作**：启用开关、编辑、修改密码、删除。

表格上方支持按姓名、用户名、邮箱搜索，【启用状态】与【用户来源】支持表头筛选；右上角提供【导入用户】与【创建用户】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_list.png" alt="图 1  用户管理列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  用户管理列表</div>

## 2 创建用户

单击【创建用户】，在抽屉中填写用户信息。

### 2.1 基本信息

- **用户名**：必填，创建后不可修改。
- **姓名**：必填。
- **邮箱**：必填，需符合邮箱格式。
- **手机号**：选填，填写时需为 11 位手机号。
- **默认密码**：由系统生成，只读，可单击输入框右侧的复制按钮复制；建议用户首次登录后及时修改。

### 2.2 角色设置

- 单击【添加角色】可添加多行「角色 + 工作空间」，为一个用户设置多个角色。
- 每个用户至少设置 1 个角色；角色为工作空间管理员、普通用户或继承普通用户的自定义角色时，必须选择工作空间；系统管理员角色无需选择工作空间。

### 2.3 用户组

角色设置中包含普通用户或继承普通用户的自定义角色时显示，按所选工作空间列出可加入的用户组，支持多选；未进行角色设置时直接显示默认工作空间的用户组。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_create.png" alt="图 2  创建用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建用户</div>

## 3 编辑用户

在用户列表单击行尾的编辑按钮，打开【编辑用户】抽屉。用户名置灰不可修改，姓名、邮箱、手机号、角色与用户组可调整，单击【保存】生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_edit.png" alt="图 3  编辑用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  编辑用户</div>

## 4 设置角色

勾选一个或多个用户，页面底部出现批量操作栏，单击【设置角色】。

- **设置方式**：【追加】在原有角色基础上新增角色，【替换】以本次设置的角色覆盖原有角色。
- **角色与工作空间**：成对选择，可添加多行；角色为系统管理员时无需选择工作空间。
- 底部显示已选用户数，例如【已选 2/4】，单击【确定】后统一应用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_batch_role.png" alt="图 4  批量设置角色" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  批量设置角色</div>

## 5 修改密码

单击行尾的锁形按钮，打开【修改用户密码】对话框，输入【新密码】与【确认密码】后保存即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_password.png" alt="图 5  修改用户密码" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  修改用户密码</div>

## 6 删除用户

- 单个删除：单击行尾的删除按钮，确认框标题为「是否删除用户：用户名？」。
- 批量删除：勾选多个用户后单击底部的【删除】，确认后一并删除。
- 删除用户不会删除其创建的智能体、知识库、模型等资源。

:::important[规则]
系统内置 admin 用户与当前登录用户不可禁用，也不可删除。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_delete.png" alt="图 6  删除用户确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  删除用户确认</div>

## 7 查询用户

- 表格上方的搜索框可切换【姓名】【用户名】【邮箱】后输入关键字查询。
- 单击【启用状态】表头可按【已启用】【已禁用】筛选，单击【用户来源】表头可按来源筛选。
- 单击【创建时间】表头可对列表排序。

通过【导入用户】可下载模板并按模板上传 xlsx 文件，仅导入模板中的新增用户。
