---
title: 对接OpenAI
---

## 1 添加模型


选择模型供应商为`OpenAI`，并在模型添加对话框中输入如下必要信息：

* 模型名称： MaxKB 中自定义的模型名称。    
* 模型类型： 大语言模型/向量模型/语音识别/语音合成/视觉模型/图片生成。   
* 基础模型： 不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入，但需要与 OpenAI 支持的模型名称保持一致，否则无法通过校验。
* API 域名：国外 Open API 的域名是`https://api.openai.com/v1`，国内代理的 API 域名格式一般是`反向代理地址/v1`。
* API Key：访问 OpenAI 的 Key。

## 2 配置样例


OpenAI-大语言模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_llm.png" alt="图 1  OpenAI 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  OpenAI 大语言模型 配置样例图</div>


OpenAI-向量模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_embed.png" alt="图 2  OpenAI 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  OpenAI 向量模型 配置样例图</div>


OpenAI-语音识别模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_asr.png" alt="图 3  OpenAI 语音识别模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  OpenAI 语音识别模型 配置样例图</div>


OpenAI-语音合成配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_tts.png" alt="图 4  OpenAI 语音合成 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  OpenAI 语音合成 配置样例图</div>


OpenAI-视觉模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_vision.png" alt="图 5  OpenAI 视觉模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  OpenAI 视觉模型 配置样例图</div>


OpenAI-图片生成模型配置样例图示：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/openai_verison_gen.png" alt="图 6  OpenAI 图片生成模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  OpenAI 图片生成模型 配置样例图</div>
