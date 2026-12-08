---
title: 智能体概览
---


创建完智能体后，进入概览页面可以查看基本信息与运行监控，并进行 Web 访问链接管理、嵌入第三方、访问限制、显示设置以及 API Key 管理。左侧导航还包含发布渠道、对话用户授权和对话日志等配置入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_80_view_overview.png" alt="图 1  智能体概览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  智能体概览</div>

## 1 公开访问链接


Web 访问链接支持开关设置（启用/禁用）和重新生成。点击右上角开关可启用或禁用 Web 访问，启用后会提示「已启用」。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_81_view_web_switch.png" alt="图 2  启用 Web 访问" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  启用 Web 访问</div>

点击【去对话】或复制访问链接至浏览器即可进入问答页面。问答页面右上角提供【导出 Markdown】、【导出 HTML】、【导出 PDF】三个导出入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_82_view_chat_export.png" alt="图 3  问答对话界面与导出" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  问答对话界面与导出</div>

点击【导出 PDF】后弹出导出预览窗口，可在窗口右下角选择【导出 PDF】或【导出图片】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_83_view_export_pdf.png" alt="图 4  导出 PDF 或图片" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  导出 PDF 或图片</div>

在回答内容下方，支持复制、赞同、反对、重新回答和分享聊天记录。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_84_view_msg_actions.png" alt="图 5  回答操作" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  回答操作</div>

对于已打开的公开链接，如果此时关闭当前公开链接或重新生成新的公开访问链接，访问时页面会提示 access_token 无效，并显示「暂时无法访问服务」。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_85_view_token_invalid.png" alt="图 6  关闭公开访问链接后的提示" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  关闭公开访问链接后的提示</div>

## 2 嵌入第三方


MaxKB 智能体支持零编码嵌入到企业的第三方系统。     
在智能体概览页面点击【嵌入第三方】，可选择全屏模式、浮窗模式、移动端模式，复制对应的 iframe 代码嵌入到第三方系统中，即可在第三方系统中进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_86_view_embed.png" alt="图 7  嵌入第三方" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  嵌入第三方</div>

## 3 访问限制


MaxKB 支持对智能体设置每个客户端提问次数限制、身份认证和嵌入白名单防盗链设置。其中身份认证为企业版功能，支持【账号登录】等登录方式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_87_view_access_limit.png" alt="图 8  访问限制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  访问限制</div>

开启【身份认证】后，需至少启用一种登录方式：

- 【账号登录】需管理员在【系统管理】中对【对话用户】以及【用户组】进行增删改。
- 【默认登录方式】支持选择访问时的默认登录方式，例如账号登录。
- 【账号登录验证码设置】可设置登录失败指定次数后启用验证码校验，连续失败指定次数后锁定账号指定时长，防范暴力破解。

身份验证开启后，通过公开访问链接（包括浮窗框、全屏/嵌入模式）访问智能体时需完成登录；智能体接入企业微信、公众号、钉钉、飞书则不受影响。

## 4 显示设置


显示设置可自定义智能体 Logo、对话背景、AI 回复头像、提问用户头像、浮窗入口图标，并可设置图标默认位置是否可拖拽，左侧提供实时预览效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_88_view_display.png" alt="图 9  显示设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  显示设置</div>

## 5 API 访问凭据


如果外部系统需要通过 API 的方式进行调用，需要查看 API 文档和当前智能体的 API Key，点击【API Key】，打开 API Key 的管理对话框，可查看 Base URL，并支持创建、启用/禁用、删除 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_89_view_apikey.png" alt="图 10  API 访问凭据" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  API 访问凭据</div>


## 6 运行监控

概览页面提供指定时间范围内的运行监控，包括活跃用户、对话次数、Tokens 总数和用户满意度四项指标，并可通过下方趋势图查看活跃用户、对话次数、Tokens 总数与用户满意度的变化情况。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_93_view_monitor.png" alt="图 11  运行监控" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  运行监控</div>

## 7 发布渠道

在左侧导航点击【发布渠道】，可将智能体发布到企业微信智能机器人、企业微信应用、钉钉应用、公众号、飞书应用、Slack 等渠道。各渠道默认显示【未配置】，点击对应渠道后按提示完成配置即可发布。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_03_simple_access.png" alt="图 12  发布渠道" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  发布渠道</div>

## 8 对话用户授权

在左侧导航点击【对话用户授权】，可以按用户组或用户维度授权对话用户。页面左侧展示用户组列表，右侧展示组内用户，支持按姓名搜索、自动授权开关，以及勾选用户后点击【保存】完成授权。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_90_view_chatuser.png" alt="图 13  对话用户授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  对话用户授权</div>

## 9 对话日志

在左侧导航点击【对话日志】，可以查看过去一段时间的对话摘要与统计，支持按时间筛选、导出日志，以及配置日志清除策略。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_30_log_list.png" alt="图 14  对话日志" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  对话日志</div>
