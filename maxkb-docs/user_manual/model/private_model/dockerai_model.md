---
title: 对接Docker AI
---

## 1 添加模型


选择模型供应商为`Docker AI`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。
* 模型类型：大语言模型/向量模型/重排模型。   
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入。      
* API 域名：Docker AI 服务地址， 如：http://192.168.20.242:9999/v1 。 
* API Key：若没有 API Key，输入任意字符即可。

## 2 配置样例


Docker AI-大语言模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/dockerai_llm.png" alt="图 1  Docker AI 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  Docker AI 大语言模型 配置样例图</div>


Docker AI-向量模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/dockerai_embedding.png" alt="图 2  Docker AI 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  Docker AI 向量模型 配置样例图</div>


Docker AI-重排模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/dockerai_reranker.png" alt="图 3  Docker AI 重排模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  Docker AI 重排模型 配置样例图</div>
