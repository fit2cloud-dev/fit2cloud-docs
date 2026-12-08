---
title: 对接Xorbits Inference
---

## 1 添加模型


选择模型供应商为`Xorbits Inference`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。     
* 模型类型：大语言模型/向量模型/重排模型/语音识别/语音合成/视觉模型/图片生成。   
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入。  

大语言模型和重排模型需要输入 API 域名和 API Key，向量模型需要输入 API 域名。

* API 域名：Xorbits Inference 服务地址，例如：http://192.168.20.242:9997 。 
* API Key：若没有 API Key，输入任意字符即可。

## 2 配置样例


Xorbits Inference-大语言模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_llm.png" alt="图 1  Xorbits Inference 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  Xorbits Inference 大语言模型 配置样例图</div>


Xorbits Inference-向量模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_embed.png" alt="图 2  Xorbits Inference 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  Xorbits Inference 向量模型 配置样例图</div>


Xorbits Inference-重排模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_reranker.png" alt="图 3  Xorbits Inference 重排模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  Xorbits Inference 重排模型 配置样例图</div>


Xorbits Inference-语音识别模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_asr.png" alt="图 4  Xorbits Inference 语音识别模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  Xorbits Inference 语音识别模型 配置样例图</div>


Xorbits Inference-语音合成模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_tts.png" alt="图 5  Xorbits Inference 语音合成模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  Xorbits Inference 语音合成模型 配置样例图</div>


Xorbits Inference-视觉模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_version.png" alt="图 6  Xorbits Inference 视觉模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  Xorbits Inference 视觉模型 配置样例图</div>


Xorbits Inference-图片生成模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/xinfo_version_gen.png" alt="图 7  Xorbits Inference 图片生成模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  Xorbits Inference 图片生成模型 配置样例图</div>
