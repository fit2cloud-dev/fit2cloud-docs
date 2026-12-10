---
title: 智能体概述
---

## 1 功能概述

智能体（Agent）是以大模型为核心，能够理解用户意图、调用知识库或工具并自动完成任务的应用。MaxKB 预置了默认配置和组件，可快速创建基础问答智能体，或对复杂业务流程进行高级编排，打造专属 AI 助手。智能体列表以卡片形式展示，支持按名称搜索、批量选择，并可从模板中心快速创建。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_71_import_menu.png" alt="图 1  创建智能体下拉菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建智能体下拉菜单</div>


- **文件夹管理**：智能体通过文件夹进行管理，根目录下可建立最多三级的子文件夹。每一级文件夹内均可创建相应的智能体。文件夹支持资源授权，普通用户仅可查看被授权的文件夹，授权文件夹时支持授权文件夹下已有的子资源。
- **状态功能**：智能体显示【**未发布**】、【**已发布**】或【**已上架**】状态（首次创建智能体保存为未发布状态），以及创建或上架时间。已上架的智能体可在门户中访问。
  

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_01_application_list.png" alt="图 2  智能体列表页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  智能体列表页面</div>


智能体创建完成，进入到智能体页面，查看智能体概览以及进行相关设置、对接。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_61_overview.png" alt="图 3  智能体概览页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  智能体概览页面</div>


**注意**：智能体接入以及对话用户为 X-Pack 功能。

两类智能体的差别在于「能做什么」，选择时可以先判断业务需求：只需基于知识库问答，用简易智能体；需要多步骤推理、条件分支、外部系统调用，用高级智能体。在创建下拉菜单中，简易智能体通过表单设置方式快速搭建，高级智能体使用低代码拖拉拽方式灵活编排，也支持导入创建。

#### 1.1 简易智能体

简易智能体面向「一问一答」的知识问答场景，开箱即用：关联一个或多个知识库后，回答基于检索结果生成并可追溯到原文段落；支持上传文档、图片等多模态资料，提问时也可上传图片进行识别；可配置开场白、推荐问题、模型参数与提示词控制回答风格与范围，并可一键生成公开访问链接、嵌入第三方系统或接入企业微信、钉钉、飞书等渠道。它适合企业知识问答、智能客服、培训学习助手与资料速查，但不支持多步骤流程编排、条件分支和外部工具调用；需要「先查订单、再判断是否超期、超期则走退款流程」这类逻辑时，应改用高级智能体。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_60_simple_settings.png" alt="图 4  简易智能体设置页" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  简易智能体设置页</div>

#### 1.2 高级智能体

高级智能体基于可视化工作流编排，把大模型、知识库、工具、条件判断、代码执行等节点串联成一条可执行的处理链路：以拖拽方式组合开始、AI 对话、知识库检索、条件分支、代码执行、HTTP 请求、指定回复、表单收集等节点，节点之间可传递上下文；支持接入 MCP 服务与自定义工具扩展外部能力，并可通过调试面板单步执行、查看节点输入输出定位问题。它适合多步骤业务办理、多系统联动、按意图或条件分流以及需要固定格式输出的场景。高级智能体与简易智能体是两条并存的创建路径，可先用简易智能体验证知识问答效果，业务流程复杂后再迁移为高级智能体。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_62_advanced_canvas.png" alt="图 5  高级智能体编排画布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  高级智能体编排画布</div>

## 2 模板中心

在【**模板中心**】可选择所需的智能体，仅需在编排界面配置模型、知识库等基础参数，即可快速完成智能体的工作流部署，实现典型业务场景的智能化落地。


为了丰富模板资源，推动产品生态持续发展，MaxKB 诚挚邀请广大社区用户参与模板中心的建设，共享技术成果；

**贡献路径**：参照官方提供的模板开发规范，开发适用于 MaxKB 的智能体或者知识库工作流模板；

**提交方式**：完成开发后，将模板提交至[GitHub官方仓库](https://github.com/1Panel-dev/MaxKB-toolstore)，项目团队将按流程审核，通过后即可上架至 MaxKB 模板中心，供全体社区用户使用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_11_template_center.png" alt="图 6  模板中心" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  模板中心</div>

:::tip[相关文档]
智能体的设置、资源授权、触发器、复制与导入导出等日常操作，见 [智能体操作](./app-operation.md)。
:::
