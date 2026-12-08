---
title: 资源授权
---

> 版本要求：【按用户角色】权限选项为专业版、企业版功能（X-Pack）；工作空间切换为企业版功能。

资源授权用于管理用户与用户组对工作空间内资源的访问权限。系统管理员可对所有工作空间授权；工作空间管理员仅能选择自己管理的工作空间。

## 1 授权对象

进入 **系统管理 > 身份与权限 > 资源授权**，页面顶部选择工作空间，左侧切换【按用户组】【按用户】。

- **按用户组**：列出当前工作空间的用户组及成员数量，单击用户组后为其配置资源权限。
- **按用户**：列出当前工作空间的成员及角色，可搜索后选择成员单独授权。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_authorization_group.png" alt="图 1  按用户组授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  按用户组授权</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_authorization_user.png" alt="图 2  按用户授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  按用户授权</div>

## 2 资源权限配置

右侧【资源权限配置】按资源类型分为【智能体】【知识库】【工具】【模型】四个页签，表格按文件夹层级列出资源。

- **名称**：资源的文件夹与名称，目录可展开收起。
- **操作权限**：每行单选，选择后立即保存，无需额外提交。

操作权限包含四个选项：

- **不授权**：默认状态，不授予该资源任何权限。
- **查看**：仅能查看和使用该资源。
- **管理**：可对该资源进行删改操作。
- **按用户角色**：根据用户角色中的权限授权用户对该资源的操作权限。

表格右上方支持按名称、权限筛选资源。

## 3 批量配置权限

勾选多个资源后，单击【配置权限】，在弹窗中选择权限并单击【确定】，所选资源统一应用该权限。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/identity_authorization_configure.png" alt="图 3  批量配置权限" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  批量配置权限</div>

:::note[说明]
对目录设置【不授权】时，该目录下的所有子资源会一并设为【不授权】；对子资源授权时，若其上级目录为【不授权】，上级目录会自动设为【查看】。
:::
