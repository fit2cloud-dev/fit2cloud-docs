---
title: 对话用户认证
description: 为对话用户配置 LDAP、CAS、OIDC、OAuth2 与扫码登录等第三方认证方式。
---

> 版本要求：对话用户认证为专业版、企业版功能（X-Pack）。

对话用户认证用于为门户端的对话用户接入第三方身份认证。系统管理员可在【系统管理 > 对话端管理 > 对话用户认证】中配置认证方式，页面以标签页形式提供 LDAP、CAS、OIDC、OAuth2 和扫码登录五类方式，各类方式分别保存各自的配置。

## 1 LDAP 认证

LDAP 标签页用于对接 LDAP 目录服务，需要填写目录服务地址、绑定账号的 DN 与密码、对话用户所在的 OU 以及筛选用户的过滤器。属性映射以 JSON 形式描述 LDAP 属性与对话用户字段的对应关系，例如将 `cn` 映射为昵称、将 `mail` 映射为邮箱。填写完成后可单击【测试连接】用当前配置尝试连接，连接可用时提示连接成功；单击【保存】提交配置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_ldap.png" alt="图 1  LDAP 认证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  LDAP 认证</div>

:::note[说明]
【测试连接】仅校验当前填写的内容能否连通 LDAP 服务，不会保存配置。
:::

## 2 CAS 认证

CAS 标签页需要填写 CAS 服务端的 ldpUri、票据验证地址和回调地址，其中票据验证地址一般为 CAS 服务的 serviceValidate 端点。回调地址默认为 `访问地址/chat/api/auth/cas`，需与 CAS 服务端登记的回调地址保持一致。单击【保存】提交配置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_cas.png" alt="图 2  CAS 认证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  CAS 认证</div>

## 3 OIDC 认证

OIDC 标签页需要填写授权端地址、Token 端地址和用户信息端地址，Scope 与 State 按身份提供方的要求填写，State 可以留空；客户端 ID 与客户端密钥由身份提供方分配。字段映射用于指定身份提供方返回的用户信息中哪些字段对应对话用户的用户名与邮箱，默认映射为 `preferred_username` 与 `email`。回调地址默认为 `访问地址/chat/api/auth/oidc`，需在身份提供方登记后使用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_oidc.png" alt="图 3  OIDC 认证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  OIDC 认证</div>

## 4 OAuth2 认证

OAuth2 标签页的配置项与 OIDC 相近，包括授权端地址、Token 端地址、用户信息端地址、连接范围、客户端 ID、客户端密钥、字段映射和回调地址，不包含 State。其中连接范围即授权请求中申请的权限范围，字段映射用于把用户信息中的字段对应到对话用户的用户名、昵称与邮箱。回调地址默认为 `访问地址/chat/api/auth/oauth2`。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_oauth2.png" alt="图 4  OAuth2 认证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  OAuth2 认证</div>

## 5 扫码登录

扫码登录标签页以卡片形式列出企业微信、钉钉和飞书三个平台，单击卡片或卡片右侧的按钮即可打开对应平台的配置抽屉。卡片右侧的按钮在未配置时显示【未配置】，配置并校验通过后显示为【配置】，卡片上同时展示【有效】标签。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_scan.png" alt="图 5  扫码登录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  扫码登录</div>

配置抽屉中填写平台应用的凭据：企业微信需要 Corp ID、Agent ID 和 App Secret，钉钉需要 Corp ID、App Key 和 App Secret，飞书需要 App Key 和 App Secret。回调地址由系统按当前访问地址自动生成，只读展示，可单击输入框右侧的复制图标复制后填入对应平台的应用配置。单击【校验】验证凭据是否可用，单击【保存】提交配置，单击【取消】放弃修改。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/chat-management/dialog_user_auth_scan_drawer.png" alt="图 6  企业微信扫码配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  企业微信扫码配置</div>

:::note[规则]
扫码登录的启用开关在凭据校验通过后才会显示，切换开关后立即保存并生效，无需单击【保存】。
:::

## 6 认证方式的启用

LDAP、CAS、OIDC、OAuth2 四类方式在各自标签页打开启用开关并单击【保存】后生效，扫码登录则在凭据校验通过后直接通过开关控制启停。只有已启用的认证方式才会出现在【门户访问设置】的登录方式选项中，需在登录设置中勾选，门户登录页才会向对话用户展示该方式；关闭开关后，门户不再提供该方式的登录入口。

:::warning[风险]
启用第三方认证前请确认身份提供方已能正常访问，并妥善保管绑定账号、客户端密钥与应用 Secret，密钥泄露可导致目录或用户信息被非法读取。
:::
