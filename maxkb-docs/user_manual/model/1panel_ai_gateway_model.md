---
title: 对接1Panel AI 网关
---

## 1 添加模型


对接 1Panel AI 网关之前，需要先在 1Panel 的 `AI` &gt; `AI 网关` &gt; `API Key` 页面获取外部连接地址和 API Key，参考下图：

选择模型供应商为`OpenAI`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。
* 模型类型：大语言模型。
* 基础模型：1Panel AI 网关中可用的模型名称。
* API 域名：1Panel AI 网关的外部连接地址，例如 `http://&lt;1Panel 服务器 IP&gt;:4000/v1`。
* API Key：1Panel AI 网关 API Key 页面创建的 Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/1panel_ai_gateway_api_keys.jpg" alt="图 1  1panel_ai_gateway_model API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  1panel_ai_gateway_model API Key</div>

## 2 配置样例


OpenAI-大语言模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_llm.png" alt="图 2  OpenAI 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  OpenAI 大语言模型 配置样例图</div>
