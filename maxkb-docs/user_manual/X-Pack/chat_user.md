---
title: 对话用户
description: 在系统管理中创建和维护对话用户，配置用户组、状态与 Token 配额。
---

> 版本要求：【导入用户】、Token 配额为专业版、企业版功能（X-Pack）。

对话用户是登录门户或在智能体问答页面提问的用户。系统管理员可在【系统管理 > 对话端管理 > 对话用户】中创建、编辑、禁用和删除对话用户，并通过用户组控制其可访问的智能体与知识库；工作空间管理员可执行相同的用户与用户组管理操作，但不能导入用户或设置 Token 配额。

## 1 对话用户列表

页面顶部为搜索区，默认按姓名搜索，可切换为用户名或邮箱；列表支持按状态、用户来源筛选，创建时间可排序。列表中展示用户的基本信息与所属用户组，并显示用户来源、当前周期的配额使用量和到期时间。操作列提供状态开关、编辑和修改密码入口，更多菜单中可执行配额设置和删除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_list.png" alt="图 1  对话用户列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  对话用户列表</div>

## 2 创建与编辑对话用户

### 2.1 创建对话用户

在对话用户页面单击【创建用户】，在右侧抽屉中填写用户名、姓名、邮箱、手机号和用户组。用户名和姓名必填，用户名创建后不可修改；邮箱和手机号选填。默认密码由系统配置，只读展示，可复制；用户组为必选项，可选择一个或多个用户组。

单击【创建】提交，单击【取消】放弃创建。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_create.png" alt="图 2  创建对话用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建对话用户</div>

:::note[说明]
默认密码可复制后告知用户，用户首次登录后建议修改密码。
:::

### 2.2 编辑对话用户

在用户所在行的操作列单击编辑图标，打开【编辑用户】抽屉。用户名以只读形式展示，可修改姓名、邮箱、手机号和所属用户组，单击【保存】提交。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_edit.png" alt="图 3  编辑对话用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  编辑对话用户</div>

### 2.3 修改用户密码

本地创建的用户可在操作列单击锁形图标，打开【修改用户密码】对话框。输入【新密码】和【确认密码】后单击【保存】。第三方来源的用户不显示该入口，需在对应的认证源中修改密码。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_password.png" alt="图 4  修改用户密码" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  修改用户密码</div>

### 2.4 启用与禁用用户

操作列的状态开关控制用户是否可用。关闭开关后用户状态变为已禁用，无法登录门户；重新打开开关即可恢复使用。

## 3 Token 配额

在操作列单击更多图标，菜单中提供【配额设置】和【删除】。选择【配额设置】，或勾选多个用户后单击底部的【配额设置】，即可为对话用户限制 Tokens 使用量。配额按对话产生的输入与输出 Tokens 累计，支持不限额和按周期限制两种方式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_more_menu.png" alt="图 5  对话用户更多菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  对话用户更多菜单</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_quota_unlimited.png" alt="图 6  配额设置-不限额" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  配额设置-不限额</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_quota.png" alt="图 7  配额设置-按周期限制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  配额设置-按周期限制</div>

设置完成后，列表的【配额】列展示已用量与总量，【到期时间】列展示当前周期的结束时间。

:::warning[风险]
当前周期配额用尽后，该用户发起新对话将被拒绝，并提示“当前周期 Tokens 配额已用尽，请联系管理员。”周期结束后配额自动重置，已用量从 0 重新累计。
:::

## 4 批量维护

勾选一个或多个用户后，列表底部显示已选数量，并提供【设置用户组】【配额设置】【删除】操作，单击【取消】可清空选择。

### 4.1 批量设置用户组

单击【设置用户组】，在【设置用户组】对话框中选择设置方式并指定用户组。追加方式保留用户原有的用户组并加入所选用户组；替换方式清除用户原有的用户组，改为所选用户组。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_set_group.png" alt="图 8  批量设置用户组" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  批量设置用户组</div>

### 4.2 批量配额设置

单击【配额设置】，按第 3 节的规则为所选用户批量设置相同的配额。批量设置会覆盖所选用户原有的配额配置。

### 4.3 批量删除

单击【删除】，确认删除选中的用户。删除用户不会删除其创建的智能体、知识库和模型。

## 5 导入对话用户

仅系统管理员可导入对话用户。在对话用户页面单击【导入用户】，选择用户来源并完成导入。用户来源可选择【系统用户】从对应来源同步，或选择【本地文件】上传 xlsx 文件，也可先单击【下载模板】获取模板。导入的用户统一加入所选用户组，已存在的用户名或姓名不会重复导入。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/chat_user_import.png" alt="图 9  导入用户" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  导入用户</div>

## 6 用户组与资源授权

对话用户组用于在智能体与知识库中按组授权。用户属于多个用户组时，任一用户组被授权即可访问对应资源；用户被移出用户组后，对应授权自动失效。授权操作参见[智能体对话用户授权](./app_chatueser)和[知识库对话用户授权](./dataset_chatuser)。
