---
title: 模型管理
description: 介绍 MaxKB 模型的编辑、模型参数设置、资源授权、查看关联资源与删除操作。
---

## 1 编辑

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，在展开的更多操作菜单中选择【编辑】，可修改已创建模型的配置信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_edit_entry.png" alt="图 1  模型编辑入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  模型编辑入口</div>

编辑抽屉中可修改模型名称、API URL、API Key 与基础模型：模型类型在添加模型时已确定，不可修改；已保存的 API Key 以掩码形式显示，修改后单击【保存】生效；基础模型可重新选择，也可直接输入模型名称后按回车自定义添加。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_edit.png" alt="图 2  编辑模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  编辑模型</div>

## 2 模型参数设置

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，选择【模型参数设置】，可查看和维护该模型对外开放的调用参数。

模型的调用参数决定调用该模型时传给供应商的入参，用于控制输出效果，例如 `temperature` 影响输出的随机性、`max_tokens` 限制单次输出长度。参数配置在模型上作为默认值，智能体、工作流等场景调用该模型时默认使用这里的设置，调整模型行为只需修改模型，不必逐个修改使用方。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_para_setting.png" alt="图 3  模型参数设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  模型参数设置</div>

单击参数表右上角的【+】新增参数，或单击操作列的编辑、删除图标修改已有参数。新增参数时填写参数名（接口调用中的字段名，例如 `temperature`）、显示名称（界面中的名称，例如「温度」）与参数提示说明，选择组件类型并按需开启【是否必填】。

组件类型支持文本框、多行文本框、JSON 文本框、密码框、单选框、多选框、选项卡、滑块、开关、日期、文件上传、模型、知识库、树形选择器等；选择滑块、单选框等类型后，需继续设置是否带输入框、取值范围、步长值与默认值。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_add_para.png" alt="图 4  添加模型参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  添加模型参数</div>

:::note[重排模型]
重排模型的更多操作菜单中不显示【模型参数设置】。
:::

## 3 资源授权

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，选择【资源授权】，可将该模型授权给指定的用户组或用户，被授权的对象即可在其工作空间内查看或管理该模型。

授权时可按用户组或按用户：按用户组以用户组为单位授权，适用于团队统一授权；按用户以单个用户为单位授权。每个用户组或用户可设置不授权、查看、管理、按用户角色四种操作权限。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_resource.png" alt="图 5  资源授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  资源授权</div>

## 4 查看关联资源

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，选择【查看关联资源】，可查看该模型与其他资源之间的依赖关系，支持按名称、创建者搜索。

对话框按【依赖】与【被依赖】展示关联关系：前者是当前模型所依赖的其他资源，后者是依赖当前模型的其他资源，例如使用该向量模型的知识库。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/model_relate_sresource.png" alt="图 6  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  查看关联资源</div>

## 5 删除

将鼠标悬停在模型卡片上，单击卡片右下角的省略号图标，选择【删除】，在弹出的确认框中单击【删除】完成删除。模型已被其他资源引用时，确认框会提示关联的资源数量。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/model/delete_model.png" alt="图 7  删除模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  删除模型</div>

:::warning[删除风险]
模型删除后无法恢复，依赖该模型的智能体、知识库与工作流将无法正常调用，删除前请先通过【查看关联资源】确认引用情况。
:::
