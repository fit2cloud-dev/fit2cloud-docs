---
title: 门户访问设置
description: 配置门户名称与 Logo、访问开关、登录方式和跨域策略。
---

> 版本要求：门户 Logo 的上传与更换、门户登录设置与第三方登录方式为专业版、企业版功能（X-Pack）。社区版门户仅支持对话用户账号登录。

门户是对话用户访问智能体与知识库的统一入口。系统管理员可在【系统管理 > 对话端管理 > 门户访问设置】中维护门户信息，并控制门户页面、API 与 MCP 服务的可用范围。门户的访问入口与上架规则参见 [门户概览](./portal_overview)，门户页面的使用方式参见 [门户使用](./portal_use)。

## 1 门户信息

页面左上角卡片展示门户 Logo 与名称，右侧的编辑图标可打开【编辑】对话框，用于修改门户名称和 Logo。名称必填；单击名称左侧的 Logo 可上传或更换图片。单击【保存】提交修改，右侧预览同步更新；单击【取消】放弃修改。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/portal_edit.png" alt="图 1  编辑门户信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  编辑门户信息</div>

## 2 访问设置

【访问设置】区域集中管理门户的各类访问入口，Web 访问、智能体对话 API、智能体 MCP 服务、知识库 MCP 服务和跨域设置均提供开关，用于控制对应入口是否开放。Web 访问开关控制门户页面链接是否可访问，开启后下方展示门户公开访问链接，格式为 `访问地址/chat/portal`，单击输入框右侧的复制图标可复制链接。

智能体对话 API、智能体 MCP 服务和知识库 MCP 服务三个开关，分别控制是否允许通过对话用户的 API Key 调用智能体对话、智能体 MCP 服务和知识库检索 MCP 服务。登录设置和跨域设置通过齿轮图标进入配置，跨域设置右侧的开关控制其是否生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/portal_setting.png" alt="图 2  门户访问设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  门户访问设置</div>

:::note[说明]
访问设置中的开关修改后立即保存并生效，无需额外单击保存按钮。
:::

## 3 登录设置

在【访问设置】区域单击【登录设置】右侧的齿轮图标，配置登录方式、默认登录方式以及账号登录的安全策略。登录方式可多选，至少选择一种，可选项包含账号登录及已启用的第三方认证方式；默认登录方式从已选择的登录方式中指定。账号登录验证码设置用于指定登录失败多少次后显示验证码，锁定账号设置用于指定登录失败多少次后锁定账号以及锁定时长（分钟）。

单击【保存】提交配置，单击【取消】放弃修改。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/portal_login_setting.png" alt="图 3  登录设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  登录设置</div>

## 4 跨域设置

在【访问设置】区域单击【跨域设置】右侧的齿轮图标，打开【跨域设置】对话框，在文本框中输入允许的跨域地址，一行一个，单击【保存】提交。右侧开关用于控制跨域设置是否生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/portal_cors.png" alt="图 4  跨域设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  跨域设置</div>

:::note[规则]
开启跨域设置后，若未填写任何跨域地址，则不限制跨域访问。
:::

## 5 门户预览

页面右侧为门户预览面板，展示门户名称、Logo、智能体入口和新建对话入口的展示效果。保存门户名称或 Logo 后，预览内容同步更新。
