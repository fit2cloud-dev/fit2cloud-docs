---
title: 图片
description: 介绍如何在 MaxKB 知识库中上传图片、配置视觉增强并查看导入结果。
slug: /maxkb/knowledge-base/images
---

图片功能适用于通用知识库与工作流知识库，不适用Web知识库。

## 1 功能简介

图片功能用于将图片资料纳入知识库管理，支持批量上传图片，并可通过视觉增强识别图片内容、补充图片描述，使图片能够被智能体检索使用。图片上传后可在列表中查看文件状态、字符数、标签及召回情况，并可随时启用或禁用，灵活控制图片是否参与检索。

需要说明的是，图片资料能否以图片形式参与向量化，取决于知识库所选的向量模型。建议为图片知识库选择**多模态**向量模型；若所选模型不是多模态模型，则仅支持文本向量化，无法进行图片向量化。

## 2 图片导入与处理

图片管理用于将图片资料导入知识库，并可通过视觉增强识别图片内容、补充图片描述，供智能体检索使用。

在知识库页面选择目标知识库，进入目标知识库后，在左侧选择 **图片**，打开图片列表页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/image_list_page.png" alt="图 1  图片列表页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  图片列表页面</div>

### 2.1 上传图片

在图片列表页面单击 **上传图片**，打开上传图片抽屉。列表页支持按名称搜索，并可查看图片名称、文件状态、启用状态、字符数、标签、召回处理、召回次数、创建者及操作等信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/upload_image_button.png" alt="图 2  上传图片按钮" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  上传图片按钮</div>

上传图片分为两步：**上传图片** 与 **图片处理**。在上传步骤，可将文件拖动至上传区域，也可单击 **选择文件** 或 **选择文件夹** 选取本地文件。支持格式为 JPG、JPEG、PNG、WEBP、BMP；每次最多上传 50 个文件，每个文件不超过 100 MB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/upload_image.png" alt="图 3  上传图片" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  上传图片</div>

文件选择完成后，上传区域会显示已完成数量与成功状态，单击 **下一步** 进入图片处理步骤。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/upload_image_success.png" alt="图 4  上传完成" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  上传完成</div>



### 2.2 图片处理

进入 **图片处理** 步骤后，可按需开启 **视觉增强**。该功能会识别图片内容，将图片按照策略发给模型或工具处理，并将返回内容写入图片的描述中。若不需要自动生成描述，保持关闭即可直接导入。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/image_process.png" alt="图 5  图片处理" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  图片处理</div>

视觉增强开关，默认关闭；开启后需选择增强策略和视觉模型。增强策略支持 **模型增强** 与 **工具增强**，选择模型增强时需指定视觉模型。单击 **生成预览** 可查看处理效果；确认无误后单击 **开始导入** 完成上传。若需修改文件，可单击 **上一步** 返回上传步骤。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/visual_enhancement_enabled.png" alt="图 6  开启视觉增强" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  开启视觉增强</div>


### 2.3 导入结果

导入完成后，返回图片列表页面，新上传的图片会显示在列表中，文件状态显示为 **成功**。列表中的 **启用状态** 可通过状态列开关切换。图片禁用后，当用户提问时系统不会检索该图片；需要恢复时重新开启即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/image_list_after_import.png" alt="图 7  导入后的图片列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  导入后的图片列表</div>

## 3 注意事项

1. 图片单次导入最多 50 个文件，单文件不超过 100 MB。超出限制时请分批处理。

2. 图片列表中同样提供标签入口，可为图片添加标签以便检索与筛选，操作方式与 [为文档添加标签](./tag.md#14-添加标签) 一致。
