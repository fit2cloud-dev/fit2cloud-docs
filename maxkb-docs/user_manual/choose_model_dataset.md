---
title: 问答页面自主选择模型或知识库
---


在 MaxKB v2.8.0 及以上版本，高级智能体的用户输入功能中新增模型与知识库组件。用户在问答页面对话时，可以自主选择配置的模型及待检索的知识库，从而有效提升对话的精准度与灵活性。

## 模型切换配置


在高级智能体工作流中，在基本信息中添加用户输入参数，选择组件类型为模型，设置模型类型后，配置可选择的模型和默认模型。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/system/add_parameter_nf.png" alt="图 1  添加模型用户输入参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  添加模型用户输入参数</div>


可在 AI 对话或其他需要添加模型的组件中，切换 AI 模型为引用变量，选择全局变量中已创建的用户输入参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/set_model_nf.png" alt="图 2  设置模型参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  设置模型参数</div>


保存工作流后，在问答页面中，用户可以随时切换不同模型进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/switch_model_nf.png" alt="图 3  切换模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  切换模型</div>

## 知识库切换配置


在高级智能体工作流中，在基本信息中添加用户输入参数，选择组件类型为知识库，设置可选知识库和默认知识库（可多选）。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/system/add_parameter_dataset_nf.png" alt="图 4  添加知识库用户输入参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  添加知识库用户输入参数</div>


可在文档标签检索、知识库检索组件中，切换知识库为引用变量，选择用户全局变量中已创建的用户输入参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/set_dataset_nf.png" alt="图 5  设置知识库参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  设置知识库参数</div>


保存工作流后，在问答页面中，用户可以随时切换不同知识库进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/system/switch_dataset_nf.png" alt="图 6  切换知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  切换知识库</div>
