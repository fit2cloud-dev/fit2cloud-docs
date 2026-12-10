---
title: 对接讯飞星火
---

## 1 添加模型


添加讯飞星火大模型之前，需要先在 [讯飞开放平台](https://www.xfyun.cn/) 中进行注册，并根据不同的模型类型在【控制台】创建不同应用，创建应用后，平台将自动生成 APP ID、API Secret、API Key 等信息。

选择模型供应商为`讯飞星火`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。  
* 模型类型：大语言模型/向量模型/语音识别/语音合成。   
* 基础模型：对应接口文档中的 domain，下拉选项是讯飞星火不同模型类型下的常用基础模型名称，支持自定义输入。    
* API 域名：每个基础模型对应的 API 域名不同，请根据所选基础模型输入对应的 API 域名，详情请参考[讯飞开放平台文档中心](https://www.xfyun.cn/doc/)。
* APP ID：讯飞开放平台中创建应用的标识。
* API Key：讯飞开放平台应用访问对应的 API Key。
* API Secret：讯飞开放平台应用访问对应的的 API Secret。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_app.png" alt="图 1  讯飞开放平台应用鉴权信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  讯飞开放平台应用鉴权信息</div>


添加[讯飞星辰 MaaS 平台](https://maas.xfyun.cn/modelService)模型时，选择模型 API 调用，创建模型服务，在模型服务列表中查看 API URL、APP ID、API Secret、API Key 等相关信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_app1.png" alt="图 2  讯飞星辰 MaaS 平台模型服务列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  讯飞星辰 MaaS 平台模型服务列表</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_maas.png" alt="图 3  MaxKB 添加讯飞模型对话框" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  MaxKB 添加讯飞模型对话框</div>

## 2 配置样例


讯飞星火-大语言模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_llm.png" alt="图 4  讯飞星火 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  讯飞星火 大语言模型 配置样例图</div>


讯飞星火-向量模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_embed.png" alt="图 5  讯飞星火 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  讯飞星火 向量模型 配置样例图</div>


讯飞星火-语音识别模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_iat.png" alt="图 6  讯飞星火 语音识别模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  讯飞星火 语音识别模型 配置样例图</div>


讯飞星火-语音合成模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xunfei_tts.png" alt="图 7  讯飞星火 语音合成模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  讯飞星火 语音合成模型 配置样例图</div>
