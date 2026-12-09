---
title: 门户使用
description: 在门户中浏览智能体、发起对话、管理历史对话、分享与导出，并登录账号或接入 API。
---

## 1 智能体列表

智能体页面只展示已发布、已上架到门户，并且已公开或已授权给当前账号的智能体；未登录时仅展示允许公开访问的智能体。没有匹配结果或没有可访问的智能体时，页面显示对应的空状态提示。

## 2 智能体对话

智能体配置开场白后，消息区会先展示开场白，单击引导问题即可发送。对话生成过程中可单击停止按钮中断。单击左侧栏【新建对话】会在当前智能体下新建对话，尚未进入任何智能体时会先打开【选择智能体】抽屉。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_chat.png" alt="图 1  门户对话页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  门户对话页面</div>

## 3 输入与附件

附件、URL 上传与语音输入入口由智能体配置决定，未开启时对应入口不显示。附件支持图片、文档、音频与视频，可拖拽或粘贴上传；单次数量、单个文件大小与支持格式由智能体配置决定，仅本地上传时会显示在附件按钮的悬浮提示中。

开启 URL 上传后，附件按钮打开上传浮层，可按行填写文件地址、选择文件类型后提交，也可通过【本地上传】选择本地文件。开启语音输入后，输入区显示麦克风图标，录音后转为文字。智能体配置了用户输入参数时，填写后随问题一并提交。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_input_attachment.png" alt="图 2  URL 上传与语音输入入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  URL 上传与语音输入入口</div>

入口是否出现由智能体配置决定。在智能体工作流的【基本信息】节点中，开启【文件上传】并选择【本地上传】与【URL 上传】；需要语音输入时，开启【语音输入】，选择【默认模型】或【自定义】后指定语音识别模型。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_input_agent_setting.png" alt="图 3  智能体侧开启文件上传与语音输入" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  智能体侧开启文件上传与语音输入</div>

## 4 历史对话

历史对话按登录账号区分，未登录时归属当前匿名身份。分组和条目右侧的更多操作分别提供新建/清空与分享/重命名/删除；清空只影响所选范围，且清空后无法恢复。

全部智能体的历史对话超过 20 条时，每个分组最多展示最近 5 条，其余记录通过【查看更多】打开的【历史对话】抽屉查看。抽屉支持切换智能体、按对话摘要搜索并分页加载，条目同样支持分享、重命名与删除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_history_group_menu.png" alt="图 4  历史对话分组操作" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  历史对话分组操作</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_history_item_menu.png" alt="图 5  历史对话条目操作" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  历史对话条目操作</div>

:::warning[风险]
清空历史对话后无法恢复，操作前请确认所选范围是该智能体还是全部智能体。
:::

## 5 回答操作

回答下方提供反馈入口，赞同或反对会展开反馈面板，选择原因后提交，再次单击同一按钮可取消评价。【知识来源】与【执行详情】是否显示，取决于智能体【概览 > 显示设置】中的对应开关，以及本次回答是否有引用分段或工具调用；朗读入口取决于是否启用语音播放。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_answer_setting.png" alt="图 6  回答相关显示设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  回答相关显示设置</div>

## 6 分享与导出

智能体开启允许分享对话记录时，回答下方与顶部右侧均提供【分享】入口。单击后进入分享选择模式，按问答轮次勾选要分享的内容，底部显示【已选 N/M】，单击【复制链接】创建并复制分享链接，提示“分享链接已复制”；单击【取消】退出分享模式。打开分享链接即可查看所选问答，无需登录门户。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_share.png" alt="图 7  分享对话" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  分享对话</div>

单击页面右上角的导出图标，可将当前对话导出为 Markdown、HTML 或 PDF。选择【导出 PDF】时先打开【导出预览】，预览以图片方式展示导出内容，可滚动查看，底部提供【导出 PDF】与【导出图片】两个按钮；导出文件名默认为当前对话标题。回答生成中或对话未加载完成时，导出入口不可用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_export_menu.png" alt="图 8  对话导出菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  对话导出菜单</div>

:::warning[风险]
分享链接无需登录即可打开，分享前请确认所选问答不包含敏感信息。
:::

## 7 登录与账号

> 版本要求：门户登录设置与第三方登录方式为专业版、企业版功能（X-Pack）；社区版门户仅支持对话用户账号登录。

未登录用户通过左侧栏底部的【立即登录】进入门户登录页；专业版、企业版按【门户访问设置 > 登录设置】中选择的登录方式展示账号登录或扫码登录，默认登录方式决定初始展示的登录方式，社区版仅提供账号登录。登录成功后返回进入登录页之前的门户页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_login.png" alt="图 9  门户登录页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  门户登录页面</div>

登录后可通过左侧栏底部的账户菜单查看 Tokens 用量（专业版、企业版）、修改密码、打开 API Key、切换界面语言或退出登录。修改密码需填写新密码与确认密码（6~20 个字符），修改成功后需重新登录。

登录方式与账号安全策略在【系统管理 > 对话端管理 > 门户访问设置】的【登录设置】中配置；第三方认证方式需先在【系统管理 > 对话端管理 > 对话用户认证】中启用，才会出现在登录方式选项中。配置方式参见 [门户访问设置](./portal_access)。

## 8 API Key 与 MCP 服务

左侧栏底部账户菜单中的【API Key】打开当前对话用户的 API Key 与 MCP 服务配置。每个对话用户仅有一个 API Key，绑定当前对话用户且与其同权；输入框以掩码展示，仅保留末 4 位，单击复制图标可获取完整 Key；单击【重新生成】图标后旧 Key 立即失效，已配置旧 Key 的 MCP 客户端需要同步更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_api_key_mcp.png" alt="图 10  API Key 与 MCP 服务配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  API Key 与 MCP 服务配置</div>

【MCP 服务配置】按服务类型提供两份配置：【智能体对话】暴露当前用户可访问的全部智能体，服务名为 `maxkb_agent`；【知识库检索】暴露其可访问的全部知识库，服务名为 `maxkb_knowledge`。两份配置均以 `streamable_http` 传输，`Authorization` 使用 `Bearer <CHAT_USER_API_KEY>` 占位；悬停代码块后单击右上角的复制图标，会自动替换为当前 API Key 并复制完整配置，可直接粘贴到支持 Streamable HTTP 的 MCP 客户端。

调用受【门户访问设置 > 访问设置】中的【智能体对话 API】【智能体 MCP 服务】【知识库 MCP 服务】三个开关控制。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/portal/portal_access_switch.png" alt="图 11  门户访问设置中的 API 与 MCP 服务开关" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  门户访问设置中的 API 与 MCP 服务开关</div>

:::note[说明]
API Key 与账号同权，请妥善保管，不要写入公开代码仓库或前端页面。
:::
