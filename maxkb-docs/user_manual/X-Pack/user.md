---
title: 用户管理
---

> 版本要求：【导入用户】、角色设置与批量设置角色为专业版、企业版功能（X-Pack）；角色的多工作空间管理为企业版功能。

## 1 用户列表

进入 **系统管理 > 身份与权限 > 用户管理**，页面列出系统中的全部用户。

表格展示用户的基本信息、角色、用户组与来源，行尾开关可直接切换启用状态，并提供编辑、修改密码与删除入口。用户名创建后不可修改。

表格上方支持按姓名、用户名、邮箱搜索，【启用状态】与【用户来源】支持表头筛选；右上角提供【导入用户】与【创建用户】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_list.png" alt="图 1  用户管理列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  用户管理列表</div>

## 2 创建用户

【创建用户】用于单个创建系统用户，用户名创建后不可修改。

- **打开创建入口**：单击页面右上角的【创建用户】。
- **填写基本信息**：填写用户名、姓名与邮箱，手机号选填且需为 11 位手机号；默认密码由系统生成，可单击输入框右侧的复制按钮复制。
- **设置角色**：单击【添加角色】设置「角色 + 工作空间」，可添加多行；每个用户至少设置 1 个角色，系统管理员无需选择工作空间。
- **选择用户组**：角色包含普通用户或继承普通用户的自定义角色时，可按所选工作空间选择【用户组】，支持多选。
- **提交创建**：单击【创建】完成，建议用户首次登录后修改默认密码。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_create.png" alt="图 2  创建用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建用户</div>

## 3 导入用户

【导入用户】用于批量创建系统用户，只新增、不更新，已存在的用户名、邮箱或姓名会被跳过。该功能为专业版、企业版功能（X-Pack），当前账号还需具备【用户管理】的【导入】权限。

- **打开导入入口**：单击用户管理页面右上角的【导入用户】。
- **选择用户来源**：可在 LDAP、企业微信、钉钉、飞书等已配置的来源与【本地文件】中选择。
- **设置角色**：选择【角色】；企业版还需选择角色所属的【工作空间】（系统管理员除外），角色为普通用户时可按需选择【用户组】。
- **准备导入文件**：选择【本地文件】时，先单击【下载模板】并按模板填写，再上传 xlsx 文件；用户名、姓名、邮箱必填，手机号与用户来源选填。
- **执行导入**：单击【导入】，完成后页面提示成功与跳过的用户数，列表自动刷新。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_import_source.png" alt="图 3  选择用户来源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  选择用户来源</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_import.png" alt="图 4  导入用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  导入用户</div>

## 4 编辑用户

在用户列表单击行尾的编辑按钮，打开【编辑用户】抽屉。用户名置灰不可修改，姓名、邮箱、手机号、角色与用户组可调整，单击【保存】生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_edit.png" alt="图 5  编辑用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  编辑用户</div>

## 5 设置角色

勾选一个或多个用户，页面底部出现批量操作栏，单击【设置角色】。

设置方式分为【追加】与【替换】：追加以原有角色为基础新增角色，替换以本次设置的角色覆盖原有角色。角色与工作空间成对选择，可添加多行，角色为系统管理员时无需选择工作空间；底部显示已选用户数，例如【已选 2/4】，单击【确定】后统一应用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_batch_role.png" alt="图 6  批量设置角色" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  批量设置角色</div>

## 6 修改密码

单击行尾的锁形按钮，打开【修改用户密码】对话框，输入【新密码】与【确认密码】后保存即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_password.png" alt="图 7  修改用户密码" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  修改用户密码</div>

## 7 删除用户

- 单个删除：单击行尾的删除按钮，确认框标题为「是否删除用户：用户名？」。
- 批量删除：勾选多个用户后单击底部的【删除】，确认后一并删除。
- 删除用户不会删除其创建的智能体、知识库、模型等资源。

:::important[规则]
系统内置 admin 用户与当前登录用户不可禁用，也不可删除。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_user_delete.png" alt="图 8  删除用户确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  删除用户确认</div>

## 8 查询用户

- 表格上方的搜索框可切换【姓名】【用户名】【邮箱】后输入关键字查询。
- 单击【启用状态】表头可按【已启用】【已禁用】筛选，单击【用户来源】表头可按来源筛选。
- 单击【创建时间】表头可对列表排序。
