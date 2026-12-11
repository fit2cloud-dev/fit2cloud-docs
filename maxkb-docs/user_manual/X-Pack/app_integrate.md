---
title: 发布渠道
---


在智能体的【发布渠道】中，可将智能体接入企业微信智能机器人、企业微信应用、公众号、钉钉应用、飞书应用等第三方渠道，实现企业内部员工或外部公众的对话访问。各渠道默认显示【未配置】，点击对应渠道即可进入配置。
    
### 1 企业微信智能机器人


企业微信智能机器人支持在**企业微信内部群聊**中 @智能机器人进行问答对话。在智能体的【发布渠道】中点击【企业微信智能机器人】，进入配置抽屉。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_03_simple_access.png" alt="图 1  发布渠道列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  发布渠道列表</div>

配置抽屉提供两种连接方式：

- **使用长连接**：无需域名或公网 IP 即可接收消息并返回结果，推荐优先使用。
- **使用 URL 回调**：通过配置回调地址接收消息并返回结果，需要企业微信可访问的公网地址。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_conn_mode_select.png" alt="图 2  企业微信智能机器人配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  企业微信智能机器人配置</div>

#### 1.1 使用长连接

长连接模式无需域名或公网 IP，也不需要在防火墙放通回调端口，适合没有固定域名或公网 IP 的场景。该模式下只需在企业微信侧获取 Bot ID 与 Secret，无需填写回调地址。

**1. 企业微信侧配置为 API 模式的长连接**

在企业微信管理后台进入机器人设置页面，模式选择【API 模式】，连接方式选择【使用长连接】，复制页面中的 Bot ID。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_apimode_longconn.png" alt="图 3  企业微信 API 模式长连接" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  企业微信 API 模式长连接</div>

**2. 在 MaxKB 中填写 Bot ID 与 Secret**

返回 MaxKB 的【企业微信智能机器人配置】抽屉，【连接方式】选择【使用长连接】，填入上一步获取的 Bot ID 与 Secret，点击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_longconn_config.png" alt="图 4  MaxKB 长连接配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  MaxKB 长连接配置</div>

**3. 核对生效状态与授权能力**

在企业微信侧【编辑智能机器人】页面的【API 配置】中，确认【连接方式】已选中【使用长连接】，且 Bot ID 与 Secret 与 MaxKB 中填写的一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_apimode_longconn_check.png" alt="图 5  核对连接方式与凭证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  核对连接方式与凭证</div>

同时需关注【使用模式】下方的【可使用权限】，确认【消息】能力已授权；若显示未授权，点击【去授权】完成消息收发能力授权，否则机器人无法正常回复消息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_apimode_permission.png" alt="图 6  可使用权限授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  可使用权限授权</div>

**4. 验证对话**

配置生效后，在企业微信中 @智能机器人提问，即可收到智能体的回复。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_longconn_dialog.png" alt="图 7  长连接模式对话效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  长连接模式对话效果</div>

#### 1.2 使用 URL 回调

在 MaxKB 配置抽屉中选择【使用 URL 回调】，填写企业微信侧随机生成的 Token 与 EncodingAESKey，页面下方会生成【回调地址】，点击右侧复制图标即可复制。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_urlback_config.png" alt="图 8  使用 URL 回调配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  使用 URL 回调配置</div>

在企业微信管理后台的机器人 API 配置中同样选择【使用 URL 回调】，将上一步复制的【回调地址】粘贴到【URL】输入框；【Token】与【Encoding-AESKey】可点击右侧【随机获取】生成，回填到 MaxKB 配置抽屉中对应字段，两侧保持一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_urlback_wecom_side.png" alt="图 9  企业微信侧填写回调地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  企业微信侧填写回调地址</div>

**注意**：

- 使用 URL 回调时，回调地址必须是企业微信可访问的公网地址。如果部署环境使用 IP 地址或非标准端口，企业微信的 URL 校验通常无法通过；建议使用**域名 + 80/443 端口**（通过反向代理转发），或改用**长连接模式**。
- 在企业微信后台保存 API 接收配置前，需先在 MaxKB 中完成配置并保存，否则保存时会提示回调地址请求不通过。

### 2 企业微信应用


企业微信应用对接后，可在【企业微信】-【工作台】中打开对应应用与智能体对话。配置前需在企业微信管理后台创建应用并获取凭证，再到 MaxKB 的【发布渠道】中完成配置。

**1. 获取企业 ID**

在[企业微信管理后台](https://work.weixin.qq.com/wework_admin/frame#apps)点击【我的企业】，在企业信息页面底部查看【企业 ID】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_corp_id.png" alt="图 10  企业 ID" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  企业 ID</div>

**2. 创建企业微信应用**

在【应用管理】中点击【创建应用】，设置应用 logo、应用名称和应用介绍，并选择可见范围后点击【创建应用】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_create.png" alt="图 11  创建企业微信应用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  创建企业微信应用</div>

**3. 获取 AgentId 与 Secret**

进入刚创建的应用详情页，记录页面的【AgentId】。点击【Secret】右侧的【查看】，再点击【发送】，Secret 会由「企业微信团队」下发，在企业微信中查看即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_detail.png" alt="图 12  应用详情与 AgentId" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  应用详情与 AgentId</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_secret.png" alt="图 13  查看 Secret" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  查看 Secret</div>

**4. 在 MaxKB 中填写应用信息**

在智能体的【发布渠道】中点击【企业微信应用】的【配置】，填写【企业 ID】【Agent ID】【Secret】【Token】【EncodingAESKey】后点击【保存】。页面下方会自动生成【回调地址】，复制该地址备用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_config.png" alt="图 14  MaxKB 企业微信应用配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  MaxKB 企业微信应用配置</div>

**5. 在企业微信中配置接收消息**

回到应用详情页，在【接收消息】中点击【设置 API 接收】，将上一步复制的【回调地址】粘贴到【URL】；【Token】与【EncodingAESKey】可点击【随机获取】生成，并将生成结果回填到 MaxKB 配置抽屉中，保持两侧一致；按需勾选需要接收的消息事件类型后点击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_api_receive.png" alt="图 15  企业微信 API 接收消息设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  企业微信 API 接收消息设置</div>

**注意**：在企业微信侧保存 API 接收配置前，必须先在 MaxKB 中完成配置并保存，否则会提示回调地址验证不通过。

**6. 配置企业可信 IP**

在应用详情页的【企业可信 IP】中点击【设置】，将 MaxKB 服务的 IP 地址加入可信 IP 列表；多个 IP 之间使用英文分号分隔。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wecom_app_trusted_ip.png" alt="图 16  配置企业可信 IP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  配置企业可信 IP</div>

以上步骤完成后，即可在企业微信【工作台】中打开该应用与智能体对话。

### 3 微信公众号


对接后，可直接通过微信公众号实现问答对话。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/public_account_dialog.png" alt="图 17  公众号问答对话效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  公众号问答对话效果</div>


在智能体接入中点击【公众号】的【配置】按钮，配置信息中会自动生成回调 URL，并需要复制到【微信开发者平台-我的业务与服务-公众号-基础信息-域名与消息推送配置-消息推送】的 URL 中，除此之外的其它信息，将在微信开发者平台中生成并获取。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wechat_official_config_empty.png" alt="图 18  公众号配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  公众号配置</div>


获取 APP ID、APP Secret、Token 和消息加解密密钥：在微信开发者平台-我的业务与服务-公众号-【基础信息】中获取 APP ID，在【基础信息-开发密钥】中获取 APP Secret，并在【基础信息-域名与消息推送配置-消息推送】中配置 Token 和消息加解密密钥。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/public_account_basicinfo.png" alt="图 19  微信开发者平台公众号基础信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  微信开发者平台公众号基础信息</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/public_account_setting1.png" alt="图 20  编辑消息推送" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 20  编辑消息推送</div>


将获取的【开发者 ID（APP ID）】【开发者密码（APP Secret）】【令牌（TOKEN）】和【消息加解密密钥】填写到 MaxKB 的【公众号号配置】抽屉中，并点击【保存】。抽屉下方会自动生成【回调地址】，复制该地址备用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_wechat_official_config.png" alt="图 21  MaxKB 公众号号配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 21  MaxKB 公众号号配置</div>


将【基础信息-域名与消息推送配置-消息推送】的 URL 设置为 MaxKB 公众号配置窗口中的回调地址 URL，并填写 Token、EncodingAESKey 和消息加密方式，点击【确定】即可启用消息推送。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/public_account_setting_url.png" alt="图 22  配置消息推送 URL" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 22  配置消息推送 URL</div>


开启客服接口权限：在【接口管理-接口权限与额度-服务端接口】的客服消息中，确认「发送客服消息」接口已获得权限；若显示无权限，需完成账号主体认证后重新查看。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/public_account_enable_api.png" alt="图 23  客服接口权限" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 23  客服接口权限</div>


设置 IP 白名单：进入【基础信息-开发密钥-API IP 白名单】的【设置名单】中，添加 MaxKB 服务器的 IP 地址。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/public_account_ip.png" alt="图 24  API IP 白名单设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 24  API IP 白名单设置</div>


根据以上步骤完成配置后，即可在公众号中发送消息进行对话。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/public_account_dialog.png" alt="图 25  公众号消息对话演示" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 25  公众号消息对话演示</div>

### 4 钉钉应用

接入钉钉后，可在群聊中 @机器人，进行问答对话。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/ding_dialog1_nf.png" alt="图 26  钉钉机器人对话" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 26  钉钉机器人对话</div>

在智能体的【发布渠道】中点击【钉钉应用】，进入配置抽屉。【连接方式】支持【使用长连接】与【使用 URL 回调】两种：长连接无需域名或 IP 即可接收消息并返回结果；URL 回调则通过配置回调地址接收消息并返回结果。

<strong>本版本推荐使用长连接方式</strong>，无需为钉钉单独准备公网回调地址，配置步骤如下。

#### 4.1 使用长连接

**1. 创建钉钉智能体应用**

登录 [钉钉开放平台](https://open-dev.dingtalk.com/)，在【应用开发】-【钉钉应用】中点击右上角【创建智能体应用】，填写名称、简介并上传机器人图标后，点击【创建】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_create_app.png" alt="图 27  创建钉钉智能体应用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 27  创建钉钉智能体应用</div>

创建完成后会自动生成应用凭证，请妥善保存【Client ID】与【Client Secret】；关闭弹窗后仍可在应用的【凭证与基础信息】中查看。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_create_success.png" alt="图 28  创建成功并获取凭证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 28  创建成功并获取凭证</div>

**2. 在 MaxKB 中填写 Client ID 与 Client Secret**

返回 MaxKB 的【钉钉应用配置】抽屉，【连接方式】选择【使用长连接】，填入上一步获取的 Client ID 与 Client Secret，点击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_longconn_config.png" alt="图 29  MaxKB 钉钉长连接配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 29  MaxKB 钉钉长连接配置</div>

**3. 验证对话**

保存后即可在钉钉群聊中 @机器人 或与机器人一对一对话。首次使用时机器人会先返回【思考中，请稍等！】，随后输出智能体回复内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_longconn_dialog.png" alt="图 30  钉钉长连接对话效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 30  钉钉长连接对话效果</div>

#### 4.2 使用 URL 回调
在 MaxKB 配置抽屉中选择【使用 URL 回调】，页面会生成回调 URL，需要在钉钉开放平台中配置为机器人【消息接收地址】；其它凭证信息在钉钉开放平台中获取。

**1. 创建钉钉智能体应用**
登录 [钉钉开放平台](https://open-dev.dingtalk.com/)，在【应用开发】-【钉钉应用】中点击【创建智能体应用】，填写名称、简介并上传机器人图标后，点击【创建】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_create_app.png" alt="图 31  创建钉钉智能体应用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 31  创建钉钉智能体应用</div>
创建完成后会自动生成应用凭证，请妥善保存【Client ID】与【Client Secret】；关闭弹窗后仍可在应用的【凭证与基础信息】中查看。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_create_success.png" alt="图 32  创建成功并获取凭证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 32  创建成功并获取凭证</div>
**2. 在 MaxKB 中填写 Client ID 与 Client Secret**
返回 MaxKB 的【钉钉应用配置】抽屉，【连接方式】选择【使用 URL 回调】，填入上一步获取的 Client ID 与 Client Secret，复制页面生成的回调 URL，点击【保存】。
**3. 配置机器人的消息接收地址**
在钉钉开放平台进入创建好的智能体应用，选择【机器人】，将【消息接收模式】设置为【HTTP 模式】，把 MaxKB 生成的回调 URL 粘贴到【消息接收地址】中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_http_mode.png" alt="图 33  配置 HTTP 模式与消息接收地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 33  配置 HTTP 模式与消息接收地址</div>
**4. 发布版本**
在应用左侧【版本管理与发布】中点击【创建版本】，填写版本号与版本描述，选择应用范围后点击【保存】。应用在测试阶段仅对指定范围可见，保存后才能正式发布。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_version_detail.png" alt="图 34  创建版本并选择应用范围" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 34  创建版本并选择应用范围</div>

创建完成后可在版本列表中查看版本状态，状态为【已上线】即表示版本已发布。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_version_list.png" alt="图 35  版本管理与发布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 35  版本管理与发布</div>
**5. 验证对话**
完成配置后，即可在钉钉群聊中 @机器人 或与机器人一对一对话，首次使用时机器人会先返回【思考中，请稍等！】，随后输出智能体回复内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_ding_cb_dialog.png" alt="图 36  钉钉对话效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 36  钉钉对话效果</div>

### 5 飞书应用

接入飞书后，可在飞书客户端中找到对应智能体，进行问答对话。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_pc_dialog.jpg" alt="图 37  飞书智能体对话效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 37  飞书智能体对话效果</div>

在智能体的【发布渠道】中点击【飞书应用】，进入配置抽屉。【连接方式】支持【使用长连接】与【使用 URL 回调】两种：

- **使用长连接**：使用飞书 WebSocket 长连接，无需配置订阅地址即可接收消息并返回结果。
- **使用 URL 回调**：通过配置事件订阅回调地址接收消息并返回结果，需要飞书可访问的公网地址。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_longconn_config.png" alt="图 38  MaxKB 飞书应用配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 38  MaxKB 飞书应用配置</div>

#### 5.1 使用长连接

**1. 创建飞书智能体应用**

登录 [飞书开放平台](https://open.feishu.cn/app/)，在开发者后台点击【创建飞书智能体应用】，设置头像与名称后，点击【立即创建】。飞书会为智能体应用预置所需的权限与事件配置，无需再进入【权限管理】逐项手动开通。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_create_app_v3.png" alt="图 39  创建飞书智能体应用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 39  创建飞书智能体应用</div>

创建成功后会展示 App ID 与 App Secret，智能体服务接入成功后即可开始使用，请妥善保管这两个凭证，避免他人操控应用造成数据泄露。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_create_success.png" alt="图 40  创建成功并获取凭证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 40  创建成功并获取凭证</div>

**2. 在 MaxKB 中填写 App ID 与 App Secret**

返回 MaxKB 的【飞书应用配置】抽屉，【连接方式】选择【使用长连接】，填入上一步获取的 App ID 与 App Secret，点击【保存】。长连接模式下无需填写 Verification Token 与回调地址。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_longconn_config.png" alt="图 41  MaxKB 长连接配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 41  MaxKB 长连接配置</div>

**3. 验证对话**

保存后在飞书客户端中搜索`MaxKB 小助手`，点击【添加】后进行一对一对话。首次提问时机器人会先返回【思考中，请稍等！】，随后输出智能体回复内容。

#### 5.2 使用 URL 回调

在 MaxKB 配置抽屉中选择【使用 URL 回调】，除 App ID 与 App Secret 外，还需填写 Verification Token，页面下方会生成【回调地址】，点击右侧复制图标即可复制。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_urlback_config.png" alt="图 42  使用 URL 回调配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 42  使用 URL 回调配置</div>
获取 Verification Token：在【事件与回调】-【加密策略】中，Encrypt Key 默认未开启，可直接使用；复制【Verification Token】下方的值，填入 MaxKB 配置抽屉。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_verify_token_v3.png" alt="图 43  获取 Verification Token" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 43  获取 Verification Token</div>


配置事件订阅：在【事件与回调】-【事件配置】中，【订阅方式】选择【将事件发送至开发者服务器】，将 MaxKB 生成的【回调地址】粘贴到【请求地址】中，点击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_feishu_event_config_v3.png" alt="图 44  配置事件订阅请求地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 44  配置事件订阅请求地址</div>

接收消息等事件已由飞书随智能体应用一并预置，无需在【已添加事件】区域手动添加。


发布智能体：点击【创建版本】，填写版本信息后，点击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/feishu_app_create1.png" alt="图 45  飞书创建发布版本" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 45  飞书创建发布版本</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/feishu_app_create2.png" alt="图 46  飞书填写版本信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 46  飞书填写版本信息</div>


确认发布后，智能体状态将更新为`已启用`。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/feishu_app_enabled.png" alt="图 47  飞书智能体已启用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 47  飞书智能体已启用</div>
