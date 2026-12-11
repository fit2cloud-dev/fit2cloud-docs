---
title: 身份验证
---


支持通过身份验证的方式对智能体进行访问限制，进一步保障信息安全 可设置【密码验证】或【登录认证】。

选择【登录认证】后，需至少启用一种登录方式。

- 【对话用户】需管理员在【系统管理 】中对【对话用户】以及【用户组】里增删改用户组及用户。
- 【登录方式】需管理员在【系统管理】中配置 【登录认证】，以及在【对话用户】中开启单点登录和扫码登录后才会显示。
- 【账号登录验证码设置】智能体管理者可以设置对话用户登录失败指定次数后启用验证码校验的功能，当用户连续登录失败次数达到预设阈值时，系统会自动触发验证码校验机制，有效防范暴力破解等安全风险。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/chat_authentication2_nf.png" alt="图 1  登录认证配置项" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  登录认证配置项</div>


智能体身份验证开启后，通过公开访问链接时(包括浮窗框)需要输入验证密码才可以进入问答页面。

**说明：** 身份验证开启后，通过公开访问链接访问智能体时都需要输入验证密码，包括演示以及全屏/浮窗模式嵌入，而智能体接入到企业微信、公众号、钉钉、飞书则不受影响。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/app_password1.png" alt="图 2  身份验证输入密码" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  身份验证输入密码</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/app_password3.png" alt="图 3  身份验证扫码登录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  身份验证扫码登录</div>


如选择扫码登录方式（如钉钉、飞书或企业微信），当用户访问小助手进行对话时，系统将自动弹出所选平台的扫码界面。用户完成扫码后即可快速登录并开始对话

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/QR_code.png" alt="图 4  登录扫码二维码" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  登录扫码二维码</div>
