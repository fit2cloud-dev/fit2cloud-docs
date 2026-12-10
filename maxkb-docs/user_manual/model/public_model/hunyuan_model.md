---
title: 对接腾讯混元
---

## 1 添加模型


添加腾讯混元大模型之前，需要先在腾讯云开通腾讯混元服务并新建秘钥。

选择模型供应商为`腾讯混元`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。     
* 模型类型：大语言模型/向量模型/语音识别/视觉模型/图片生成。   
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入。         
* APPID：【腾讯云-控制台-访问管理-API 密钥管理】中获取。 
* SecretId：【腾讯云-控制台-访问管理-API 密钥管理】中获取。
* SecretKey：【腾讯云-控制台-访问管理-API 密钥管理】新建密钥时下载的 SecretKey。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/tencent_apikey.png" alt="图 1  腾讯混元 API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  腾讯混元 API Key</div>

## 2 配置样例


腾讯混元-大语言模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/hunyuan_LLM.png" alt="图 2  腾讯混元 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  腾讯混元 大语言模型 配置样例图</div>


腾讯混元-向量模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/hunyuan_embed.png" alt="图 3  腾讯混元 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  腾讯混元 向量模型 配置样例图</div>


腾讯混元-语音识别配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/hunyuan_asr.png" alt="图 4  腾讯混元 语音识别 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  腾讯混元 语音识别 配置样例图</div>


腾讯混元-视觉模型模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/hunyuan_vision.png" alt="图 5  腾讯混元 视觉模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  腾讯混元 视觉模型 配置样例图</div>


腾讯混元-图片生成模型默认图像尺寸为 768 * 768，图片数量 1 张，风格为201，即日系动漫风格，默认配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/hunyuan_vision_gen1.png" alt="图 6  腾讯混元 图片生成模型默认图像尺寸为 768 * 768，图片数量 1 张，风格为201，即日系动漫风格，默认 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  腾讯混元 图片生成模型 配置样例图</div>
