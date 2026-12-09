---
title: 对接阿里云百炼
---

## 1 添加模型


选择模型供应商为`阿里云百炼`，并在模型添加对话框中输入如下必要信息：

* 模型名称：MaxKB 中自定义的模型名称。
* 模型类型：大语言模型/向量模型/重排模型/语音识别/语音合成/视觉模型/图片生成/文生视频/图生视频。   
* 基础模型：不同类型模型下的基础模型名称，下拉选项是常用的一些基础模型名称，支持自定义输入。
* API 域名：模型服务 API 服务访问地址，目前当模型类型是大语言模型时需要输入。
* API Key：模型服务 API 服务访问密钥。

**注意**：不同的大语言模型对应的 API 域名不一样，具体请查看对应基础模型的 API 调用示例。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/aliyun_bailian_apikey.png" alt="图 1  阿里云百炼 API Key" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  阿里云百炼 API Key</div>

## 2 配置样例


阿里云百炼-大语言模型配置样例图示如下。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_llm.png" alt="图 2  阿里云百炼 大语言模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  阿里云百炼 大语言模型 配置样例图</div>


阿里云百炼-向量模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_embed.png" alt="图 3  阿里云百炼 向量模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  阿里云百炼 向量模型 配置样例图</div>


阿里云百炼-重排模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_reranker.png" alt="图 4  阿里云百炼 重排模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  阿里云百炼 重排模型 配置样例图</div>


阿里云百炼语音识别模型支持实时语音识别-Fun-ASR/Gummy/Paraformer、录音文件识别-千问和 Qwen-Omni 全模态非实时模型。具体模型名称可查看[阿里云百炼官方文档](https://help.aliyun.com/zh/model-studio/qwen-speech-recognition?spm=a2c4g.11186623.help-menu-2400256.d_0_3_3_3.7d011e212E2YgO&scm=20140722.H_2979031._.OR_help-T_cn~zh-V_1)。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_asr_support.png" alt="图 5  阿里云百炼 语音识别模型支持范围" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  阿里云百炼 语音识别模型支持范围</div>


阿里云百炼-语音识别模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_asr.png" alt="图 6  阿里云百炼 语音识别模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  阿里云百炼 语音识别模型 配置样例图</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_asr1.png" alt="图 7  阿里云百炼 语音识别模型参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  阿里云百炼 语音识别模型参数配置</div>


阿里云百炼-语音合成模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_tts.png" alt="图 8  阿里云百炼 语音合成模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  阿里云百炼 语音合成模型 配置样例图</div>


阿里云百炼-视觉模型模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_vision.png" alt="图 9  阿里云百炼 视觉模型模型 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  阿里云百炼 视觉模型模型 配置样例图</div>


阿里云百炼-图片生成模型默认图像尺寸为 1024 * 1024，图片数量 1 张，风格为 &lt;auto&gt;，即由模型随机输出图像风格，配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_vision_gen1.png" alt="图 10  阿里云百炼 图片生成模型默认图像尺寸为 1024 * 1024，图片数量 1 张，风格为 &lt;auto&gt;，即由模型随机输出图像风格， 配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  阿里云百炼 图片生成模型 配置样例图</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_vision_gen2.png" alt="图 11  阿里云百炼 图片生成模型配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  阿里云百炼 图片生成模型参数配置</div>


阿里云百炼-文生视频模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_text2video.png" alt="图 12  阿里云百炼 文生视频模型参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  阿里云百炼 文生视频 配置样例图</div>


阿里云百炼-图生视频模型配置样例图示如下：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/bailian_picture2video.png" alt="图 13  阿里云百炼 图生视频配置样例图" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  阿里云百炼 图生视频模型 配置样例图</div>
