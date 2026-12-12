---
title: 通过 API KEY 进行对话
---


MaxKB 创建的应用支持通过 OpenAI SDK 格式以及提供系统 SDK 接入，专业版在社区版本基础上提供平台级别的完整 SDK，详细情况见：[系统API](/maxkb/user_manual/X-Pack/system_API/)。

## 1 标准OpenAI API格式


MaxKB 应用兼容 OpenAI API 格式，在 OpenAI API 原有调用方式的基础上替换为 MaxKB 应用提供的 Base URL 以及 API Key 即可。在智能体【概览】页面的【后端 API 访问】区域点击【API Key】，在弹出的窗口中即可查看 Base URL，点击【创建】可生成 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/v3_api_overview.png" alt="图 1  后端 API 访问区域" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  后端 API 访问区域</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/v3_apikey_dialog.png" alt="图 2  查看 Base URL 并创建 API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  查看 Base URL 并创建 API Key</div>


**注意：**
     
- openai url 的格式为： Base URL/chat/completions
     
- openai Authorization 的格式为：Bearer API Key


``` 
# 将 url 和 Authorization 替换为 MaxKB 应用实际真实的 Base URL 和 API Key。

curl https://maxkb.fit2cloud.com/chat/api/xxxxxxxx-3fdf-7941-a6f4-0572478f57f6/chat/completions \
    -H "Content-Type: application/json"  \
    -H "Authorization: Bearer agent-xxxxxxxxxx987f1bc06ab16e0ef"   \
    -d '{
        "model": "gpt-3.5-turbo",
        "messages": [
            {
              "role": "你是杭州飞致云信息科技有限公司旗下产品 MaxKB 知识库问答系统的智能小助手，你的工作是帮助 MaxKB 用户解答使用中遇到的问题，用户找你回答问题时，你要把主题放在 MaxKB 知识库问答系统身上。",
              "content": "MaxKB 是什么？"
            }
        ]
    }'
```

## 2 系统 API

### 2.1 打开 API 文档

在应用【概览】中，点击访问 MaxKB API 地址，在 API Key 中创建 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/open_api_doc_nf.png" alt="图 3  打开 API 文档入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  打开 API 文档入口</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/open_api_doc1_nf.png" alt="图 4  打开 API 文档详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  打开 API 文档详情</div>

### 2.2 API Key 认证

点击【Authorize】，输入已创建的 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/api_auth_nf.png" alt="图 5  API 认证" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  API 认证</div>

### 2.3 获取会话信息

通过调用 open 接口，可以生成会话 id。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/api_chatid_nf.png" alt="图 6  会话ID" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  会话ID</div>

### 2.4 进行会话

调用对话接口，填入已获取的会话 id，输入问题等参数信息，即可进行对话。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/api_chat_nf.png" alt="图 7  调用对话接口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  调用对话接口</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/api_chat1_nf.png" alt="图 8  对话请求响应示例" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  对话请求响应示例</div>
