---
title: 对接Ollama
---

## 1 添加模型


**说明：** Ollama 允许用户在本地计算机上运行和部署大型语言模型。在添加 Ollama 模型之前需要先自行安装部署 Ollama 并运行模型。

可详参考：[Ollama 离线部署LLM模型](../../../faq/Offline_install_OllamaModel)。


模型供应商为`Ollama`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。    
* 模型类型：大语言模型/向量模型/视觉模型/重排模型。    
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入，但需要与 Ollama 支持的模型名称保持一致，否则无法通过校验。如果本地没有此模型，系统将自动下载。 

大语言模型还需要输入 API 域名和API Key，向量模型需要输入API 域名。

* API 域名：为 Ollama 服务地址连接信息，例如：http://42.92.198.53:11434 。     
* API Key：若没有配置API Key，可以输入任意字符。

点击【添加】，校验通过则添加成功，便可以在应用的 AI 模型列表选择该模型。

## 2 配置样例


ollama-大语言模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/ollama_model.png" alt="图 1  ollama 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  ollama 大语言模型 配置样例图</div>


ollama-向量模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/ollama_embedding_model.png" alt="图 2  ollama 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  ollama 向量模型 配置样例图</div>


ollama-视觉模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/ollama_vision.png" alt="图 3  ollama 视觉模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  ollama 视觉模型 配置样例图</div>


ollama-重排模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/ollama_reranker.png" alt="图 4  ollama 重排模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  ollama 重排模型 配置样例图</div>
