---
title: 智能体概览
---


创建完智能体后，进入概览页面可以查看基本信息与运行监控，并进行 Web 访问链接管理、嵌入第三方、访问限制、显示设置以及 API Key 管理。左侧导航还包含发布渠道、对话用户授权和对话日志等配置入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_02_simple_overview.png" alt="图 1  智能体概览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  智能体概览</div>

## 1 公开访问链接


Web 访问链接支持开关设置（启用/禁用）和重新生成。点击【去对话】或复制访问链接至浏览器即可进入问答页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_25_chat.png" alt="图 2  问答对话界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  问答对话界面</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/QA_asker.png" alt="图 3  问答提问界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  问答提问界面</div>


在问答后，可以点击右上角的导出按钮，可以选择将当前的对话记录导出为 Markdown、HTML 和 PDF 文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/QA_down.png" alt="图 4  问答导出对话" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  问答导出对话</div>


当选择导出为 PDF 时，支持选择导出为 PDF 或图片。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/QA_down1.png" alt="图 5  导出 PDF 或图片" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  导出 PDF 或图片</div>


支持复制、换个答案、赞同、反对和分享聊天记录。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/QA_share.png" alt="图 6  问答分享" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  问答分享</div>


对于已打开的公开链接，如果此时关闭当前公开链接或重新生成新的公开访问链接，此时访问将提示：抱歉，当前正在维护，无法提供服务，请稍后再试！

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/closed.png" alt="图 7  关闭服务" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  关闭服务</div>

## 2 嵌入第三方


MaxKB 智能体支持零编码嵌入到企业的第三方系统。     
在智能体概览页面点击【嵌入第三方】，复制iframe代码嵌入到第三方系统中，即可在第三方系统中进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_21_embed.png" alt="图 8  嵌入第三方" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  嵌入第三方</div>

## 3 访问限制


MaxKB 支持对智能体设置每个客户端提问次数限制、身份认证和嵌入白名单防盗链设置。其中身份认证为企业版功能，支持【密码验证】或【登录认证】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_22_access_limit.png" alt="图 9  客户端访问限制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  客户端访问限制</div>

选择【登录认证】后，需至少启用一种登录方式：

- 【对话用户】需管理员在【系统管理】中对【对话用户】以及【用户组】进行增删改。
- 【登录方式】需管理员在【系统管理】中配置【登录认证】，并在【对话用户】中开启单点登录和扫码登录后才会显示。
- 【账号登录验证码设置】可设置对话用户登录失败指定次数后启用验证码校验，防范暴力破解。

身份验证开启后，通过公开访问链接（包括浮窗框、全屏/嵌入模式）访问智能体时需输入验证密码或完成登录；智能体接入企业微信、公众号、钉钉、飞书则不受影响。若选择扫码登录（钉钉、飞书或企业微信），用户访问时将自动弹出对应平台的扫码界面。

## 4 显示设置


社区版本智能体支持图标位置、显示知识来源、显示执行详情、显示历史记录、允许分享对话记录、免责声明等设置。企业版提供更丰富的显示配置，包括对话框主题颜色、字体颜色、AI 回复头像与提问用户头像的显示和替换、浮窗入口图标及位置、引导图等。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_23_display.png" alt="图 10  智能体显示设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  智能体显示设置</div>

## 5 API 访问凭据


如果外部系统需要通过 API 的方式进行调用，需要查看 API 文档和当前智能体的 API Key，点击 【API Key 】，打开 API Key 的管理对话框，支持创建、启用/禁用、删除 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_24_apikey.png" alt="图 11  智能体 API 访问凭据" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  智能体 API 访问凭据</div>


## 6 运行监控

概览页面提供过去 7 天的运行监控，包括活跃用户、对话次数、Tokens 总数和用户满意度，并可查看活跃用户趋势、对话次数趋势，以及 Tokens 消耗和对话次数的 TOP 智能体、TOP 用户排行。

## 7 发布渠道

在左侧导航点击【发布渠道】，可将智能体发布到企业微信智能机器人、企业微信应用、钉钉应用、公众号、飞书应用、Slack 等渠道。各渠道默认显示【未配置】，点击对应渠道后按提示完成配置即可发布。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_03_simple_access.png" alt="图 12  发布渠道" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  发布渠道</div>

## 8 对话用户授权

在左侧导航点击【对话用户授权】，可以按用户组或用户维度授权对话用户。页面左侧展示用户组列表，右侧展示组内用户，支持按姓名搜索、自动授权开关，以及勾选用户后点击【保存】完成授权。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_04_simple_chatuser.png" alt="图 13  对话用户授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  对话用户授权</div>

## 9 对话日志

在左侧导航点击【对话日志】，可以查看过去一段时间的对话摘要与统计，支持按时间筛选、导出日志，以及配置日志清除策略。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_05_simple_oplog.png" alt="图 14  对话日志" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  对话日志</div>
