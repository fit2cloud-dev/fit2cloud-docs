---
title: 门户概览
description: 了解 MaxKB 门户的访问入口、智能体上架规则与访问控制。
---

## 1 功能概述

门户是对话用户访问智能体的统一入口。用户在门户中浏览已上架且可访问的智能体、发起新对话，并按智能体分组查看历史对话记录。门户支持匿名访问，也支持对话用户登录后使用个人账号访问被授权的智能体。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_applications.png" alt="图 1  门户智能体页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  门户智能体页面</div>

:::note[说明]
门户名称默认为“智能体门户”，门户名称与 Logo 可在【系统管理 > 对话端管理 > 门户访问设置】中修改。社区版门户仅支持对话用户账号登录；门户 Logo 的更换与登录设置（登录方式、默认登录方式、安全策略）为专业版、企业版功能。
:::

## 2 门户入口

登录 MaxKB 后，可单击顶部导航栏的【门户】在新标签页打开门户；也可使用门户公开访问链接 `访问地址/chat/portal`，链接可在【门户访问设置】的 Web 访问区域复制后分享。门户页面需要开启 Web 访问开关，关闭后页面无法访问；无门户访问权限的账号不显示【门户】按钮。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_access_entry.png" alt="图 2  门户入口与访问地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  门户入口与访问地址</div>

## 3 智能体上架

门户只展示已发布并已上架到门户的智能体。未发布、未上架到门户的智能体不会出现在门户中；已上架的智能体还需要当前访问用户具备访问权限，未登录用户仅能访问允许公开访问的智能体。

上架操作在智能体列表卡片或【系统管理 > 资源管理 > 智能体】的更多操作中执行。仅已发布的智能体显示【上架到门户】，上架后智能体状态显示为【已上架】，并记录上架时间；在相同菜单中单击【从门户下架】可停止在门户中展示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/resource_opt_app.png" alt="图 3  上架到门户菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  上架到门户菜单</div>

## 4 访问控制

门户在【系统管理 > 对话端管理 > 门户访问设置】中集中管理访问入口：Web 访问控制门户页面链接是否可访问；智能体对话 API、智能体 MCP 服务与知识库 MCP 服务分别控制是否允许通过对话用户的 API Key 调用对应服务；登录设置用于配置登录方式、默认登录方式与账号安全策略；跨域设置用于配置允许跨域访问的地址，并由右侧开关控制是否生效。

开关修改后立即保存并生效，无需额外单击保存。详细配置方式参见 [门户访问设置](./portal_access)。门户页面的具体操作参见 [门户使用](./portal_use)。
