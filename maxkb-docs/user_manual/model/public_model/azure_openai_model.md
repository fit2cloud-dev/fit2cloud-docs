---
title: 对接Azure OpenAI
---

## 1 添加模型


添加 Azure OpenAI 大模型之前，需要先在 [Azure AI Studio](https://ai.azure.com/) 中注册，并获取有关 API 域名、API Key、部署详细信息等内容，参考下图：

选择模型供应商为`Azure OpenAI`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。    
* 模型类型：大语言模型/向量模型/语音识别/语音合成/视觉模型/图片生成。   
* 基础模型：具体的基础模型由部署名决定，见上图。 
* API 版本：模型版本
* API 域名：Azure OpenAI 项目 API 服务 URL，见上图。
* API Key：Azure OpenAI 项目 API 服务认证验证信息，见上图。
* 部署名：Azure AI Studio 项目操场中模型的部署名称。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/Azure_APIKey.png" alt="图 1  Azure OpenAI API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  Azure OpenAI API Key</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/Azure_deployInfo.png" alt="图 2  Azure OpenAI DemployInfo" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  Azure OpenAI DemployInfo</div>

## 2 配置样例


Azure OpenAI-大语言模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/azure_model.png" alt="图 3  Azure OpenAI 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  Azure OpenAI 大语言模型 配置样例图</div>
