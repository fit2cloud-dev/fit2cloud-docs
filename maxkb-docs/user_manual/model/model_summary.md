---
title: 模型概述
description: 介绍 MaxKB 模型页面的供应商分类、模型列表字段、添加模型与搜索方式，并列出各供应商支持的模型类型。
---

## 1 功能概述

MaxKB 支持与多种供应商的模型对接，既包括阿里云百炼、火山引擎、千帆大模型、DeepSeek、OpenAI 等云厂商的在线模型服务，也包括 Ollama、vLLM、Xorbits Inference、本地模型等私有部署的模型服务。模型的类型覆盖大语言模型、向量模型、重排模型、语音识别、语音合成、视觉模型、图片生成、图生视频、文生视频九类，可满足对话问答、知识库向量化、多路召回重排、语音交互与多媒体生成等场景。

【模型】页面用于统一管理当前工作空间的模型，为知识库、智能体和工作流提供模型能力。

- 共享模型：系统管理员在【系统管理 > 共享资源】中创建共享模型后，可授权给指定工作空间使用。
- 全部模型：工作空间内创建的模型，创建者可通过资源授权将模型共享给其他成员。

:::note[版本说明]
共享模型为企业版 X-Pack 与专业版功能，社区版的模型页面仅显示【全部模型】。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_view.png" alt="图 1  模型列表页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  模型列表页面</div>

## 2 模型列表

在左侧导航栏单击【模型】进入模型页面，页面左侧为供应商分类，右侧为模型卡片列表。

- 共享模型：系统管理员创建的共享模型，仅可查看和使用，不能编辑或删除。
- 全部模型：当前工作空间的全部模型，可按供应商筛选，也是添加模型的默认入口。
- 公有模型：云厂商提供的在线模型服务，展开后显示阿里云百炼、火山引擎、千帆大模型、腾讯云、讯飞星火、智谱 AI、OpenAI 等供应商。
- 私有模型：私有部署的模型服务，展开后显示本地模型、Ollama、vLLM、Xorbits Inference、Docker AI 等供应商。

模型卡片展示以下信息：

- **模型名称**：创建模型时自定义的名称，名称过长时鼠标悬停可查看完整名称。
- **创建者与创建时间**：模型所属用户及创建日期。
- **模型类型**：大语言模型、向量模型、重排模型、语音识别等。
- **基础模型**：供应商侧的实际模型名称，本地模型显示模型文件的绝对路径。
- **更多操作**：鼠标悬停在卡片上，卡片右下角显示省略号图标，展开后可执行模型操作。

页面右上角的搜索框支持按模型名称、模型类型、创建者查询，其中模型类型为下拉选择，创建者支持输入用户昵称模糊匹配。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/search_model.png" alt="图 2  按模型类型搜索模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  按模型类型搜索模型</div>

## 3 添加模型

添加模型分为选择供应商、填写模型信息两个步骤，页面顶部的步骤条会标识当前所处的步骤。

### 3.1 选择供应商

在模型页面单击【添加模型】，进入选择供应商步骤。可先在下拉框中选择模型类型，仅展示支持该类型的供应商；单击目标供应商卡片进入下一步。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/create_model_provider.png" alt="图 3  选择供应商" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  选择供应商</div>

### 3.2 填写模型信息

在添加模型步骤中填写供应商要求的配置信息，以 OpenAI 大语言模型为例：

- **模型名称**： MaxKB 中自定义的模型名称，长度不超过 64 个字符。
- **模型类型**： 选择大语言模型、向量模型、语音识别、语音合成、视觉模型、图片生成等类型，可选范围由供应商决定；模型类型在保存后不可修改。
- **API URL**： 供应商的接口地址，OpenAI 默认为 `https://api.openai.com/v1`。
- **API Key**： 供应商签发的密钥，保存后以掩码形式显示。
- **基础模型**： 从下拉列表中选择，也可直接输入模型名称后按回车自定义添加，名称需与供应商支持的模型名称保持一致，否则调用失败。
- **获取模型**： 单击后按已填写的凭证拉取供应商的模型列表；未获取到官方列表时展示内置的常用模型列表。

单击【获取模型】前需先填写该供应商要求的凭证字段，凭证不完整时不会发起拉取。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/create_model.png" alt="图 4  填写模型信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  填写模型信息</div>

选择基础模型后，页面下方展开【高级设置】，用于维护该模型对外开放的调用参数，例如 `temperature`、`max_tokens`。参数的新增、修改与删除请参见[模型操作](./model_param)。

## 4 模型操作

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，可对模型执行编辑、模型参数设置、资源授权、查看关联资源与删除操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/edit_model.png" alt="图 5  模型更多操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  模型更多操作菜单</div>

各操作的具体步骤请参见[模型操作](./model_param)。

## 5 支持的供应商及模型

各供应商支持的模型类型如下表：

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  各供应商支持的模型类型</div>

| 供应商 | 大语言模型 | 向量模型 | 重排模型 | 语音识别 | 语音合成 | 视觉模型 | 图片生成 | 文生视频 | 图生视频 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 阿里云百炼 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Anthropic | ✓ |   |   |   |   | ✓ |   |   |   |
| Amazon Bedrock | ✓ | ✓ | ✓ |   |   | ✓ |   |   |   |
| Azure OpenAI | ✓ | ✓ |   | ✓ | ✓ | ✓ | ✓ |   |   |
| DeepSeek | ✓ |   |   |   |   |   |   |   |   |
| Gemini | ✓ | ✓ |   | ✓ |   | ✓ | ✓ | ✓ | ✓ |
| Kimi | ✓ |   |   |   |   |   |   |   |   |
| OpenAI | ✓ | ✓ |   | ✓ | ✓ | ✓ | ✓ |   |   |
| Regolo | ✓ | ✓ |   |   |   |   | ✓ |   |   |
| SILICONFLOW | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |   |   |
| 腾讯云 | ✓ | ✓ |   | ✓ |   | ✓ | ✓ | ✓ | ✓ |
| 火山引擎 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 千帆大模型 | ✓ | ✓ | ✓ |   |   | ✓ | ✓ |   | ✓ |
| 讯飞星火 | ✓ | ✓ |   | ✓ | ✓ | ✓ |   |   |   |
| 智谱 AI | ✓ |   |   |   |   | ✓ | ✓ |   |   |
| 本地模型 |   | ✓ | ✓ |   |   |   |   |   |   |
| Ollama | ✓ | ✓ | ✓ |   |   | ✓ |   |   |   |
| vLLM | ✓ | ✓ | ✓ | ✓ |   | ✓ |   |   |   |
| Xorbits Inference | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |   |   |
| Docker AI | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |   |   |
| MiniMax | ✓ |   |   |   | ✓ |   | ✓ | ✓ | ✓ |
