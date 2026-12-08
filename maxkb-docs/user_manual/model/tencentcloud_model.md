---
title: 对接腾讯云
---

## 1 添加模型


添加腾讯知识引擎原子能力之前，需要先在腾讯云开通知识引擎原子能力服务并新建API Key。

选择模型供应商为`腾讯云`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。     
* 模型类型：大语言模型。   
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入。
* API URL：`https://api.lkeap.cloud.tencent.com/v1/chat/completions`。
* API Key：在控制台新建的OpenAI API KEY。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/tencent_atomicpower_apikey.png" alt="图 1  腾讯云 API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  腾讯云 API Key</div>

## 2 配置样例


腾讯云知识引擎原子能力-大语言模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/tencent_atomicpower_llm.png" alt="图 2  腾讯云知识引擎原子能力 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  腾讯云知识引擎原子能力 大语言模型 配置样例图</div>
