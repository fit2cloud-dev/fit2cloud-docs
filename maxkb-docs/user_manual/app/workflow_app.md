---
title: 高级智能体
---
## 1 概述

高级智能体是基于可视化工作流编排的智能体，可将 AI 大模型、知识库、业务逻辑、外部工具等节点通过连线自由组合成一条处理链路，并在画布中完成调试与发布。它适合多步骤推理、条件分支、外部系统调用等复杂业务场景，与通过表单配置的简易智能体是两条并存的创建路径。

在智能体列表中，高级智能体卡片右上角显示【**高级**】标识，便于与简易智能体区分。创建时可在下拉菜单中选择【**高级智能体**】，输入名称与描述，并根据需要选择模板快速开始。


<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_255_agent_list.png" alt="图 1  智能体列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  智能体列表</div>

点击【**创建**】，选择【**高级智能体**】，输入智能体名称与描述，可以根据需求选择模板，点击【**创建**】进入工作流编排页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_260_create_menu.png" alt="图 2  选择智能体类型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  选择智能体类型</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_256_create_dialog.png" alt="图 3  创建高级智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  创建高级智能体</div>

**注意：**

- 画布上的节点必须在工作流程中，不能有流程外的孤立节点，否则在发布时会校验失败。<br /> 
- 每个节点可以根据节点的用途进行重命名，双击节点名称即可重命名，但同一个工作流编排中节点名称不能重复。<br /> 
- 连线的后置节点可以引用前置节点的输出参数，如果节点名称变更，需要重新复制变量，参数引用方式是`\{\{节点名称.变量名称\}\}`。

进入编排页面后，画布默认展示【**基本信息**】与【**开始**】两个基础节点，顶部工具栏提供 AI 生成智能体、模板中心、默认模型设置、调试、发布等入口。其中 AI 生成智能体可根据需求描述自动搭建工作流，模板中心提供可复用的智能体模板，默认模型设置可为画布中的节点指定统一的默认模型，下面展开说明。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_257_canvas_default.png" alt="图 4  默认画布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  默认画布</div>

完成工作流程设计之后，使用画布底部的控制栏，可以对画布进行整体调整，包括画布缩放、移动与展开、节点收缩以及流程一键美化。

## 2 基础节点


每个工作流由【**基本信息**】与【**开始**】两个基础节点构成，且均不可删除、不可复制。

- **基本信息**：用于配置智能体基础数据：智能体名称、智能体描述、开场白、长期记忆、文件上传、用户输入、接口传参、会话变量、语音输入与语音播放等。每个智能体仅存在一个该节点。
- **开始**：工作流执行的起点，所有后续节点均从此节点开始流转。每个智能体仅存在一个该节点。

#### 1.1 基本信息


**节点说明**：用于配置智能体的基础信息，有且唯一，不能删除和复制。名称、描述、开场白为该节点的基础配置项，其余配置项以开关或新增按钮的形式逐项展开。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_202_basic_info.png" alt="图 5  基本信息节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  基本信息节点</div>


**长期记忆**：在开启长期记忆功能后，系统将自动从历史对话中提炼用户的偏好、背景、目标及规则约定等关键信息，按照用户维度持久化存储至数据库。开启后【**开始**】节点将增加长期记忆 \{memory\} 输出参数。

- **触发机制**：支持设置按对话轮次或按时间周期方式触发记忆生成。

    - **按轮次触发**：累计满 N 轮对话后，自动提炼这 N 轮对话并生成记忆，触发间隔即 N 的取值，默认为 10。
    - **定时触发**：按设定时间周期，自动提炼周期内的所有对话并生成记忆。
- **AI 模型**：可使用默认模型，也可选择自定义模型完成记忆提炼。
- **使用**：在后续对话中，管理员可通过引用变量 \{memory\} 将当前用户的记忆内容注入系统提示词或对话上下文，使智能体无需重复询问即可持续了解用户，有效提升对话的连贯性与个性化体验。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_203_long_memory.png" alt="图 6  长期记忆" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  长期记忆</div>


**文件上传**：开启后智能体将支持在对话时上传文件，【**开始**】节点将增加文档 \{document\}、图片 \{image\} 等输出参数。

- **文档**：PDF、DOC、DOCX、TXT、XLS、XLSX、MD、HTML、CSV；
- **图片**：JPG、JPEG、PNG、GIF、BMP；
- **音频**：MP3、WAV、OGG、AAC、M4A；
- **视频**：MP4、AVI、MKV、MOV、FLV、WMV；
- **其他文件**：其他自定义后缀文件，需自行解析。

**上传方式**：支持本地文件上传和 URL 地址上传两种上传方式。

**数量限制**：默认单次最多上传 3 个文件，单个文件不超过 50 MB，可在弹窗内按需调整，单个文件上限为 100 MB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_204_file_upload.png" alt="图 7  文件上传" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  文件上传</div>


**用户输入**：在会话开始时，需要在用户端提供的必要信息，例如，岗位角色、模型、知识库等，以便后续流程可以根据不同输入进行不同的流程设计。

- 用户输入添加参数的组件类型支持文本框、多行文本框、JSON 文本框、密码框、单选框、多选框、选项卡、单行选项卡、单行多选卡、滑块、开关、日期、文件上传、模型、知识库和树形选择器。
- 每个参数需配置参数名、显示名称、参数提示说明与是否必填，参数名将作为该参数在流程中的引用标识。
- 参数较多时，可点击用户输入区域的设置按钮，配置外置参数以及其余参数的收纳菜单标题，对话页面会将非外置的参数统一收纳到该菜单下展示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_205_user_input_setting.png" alt="图 8  用户输入参数收纳设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  用户输入参数收纳设置</div>

点击参数右侧的编辑按钮，可打开参数编辑弹窗，在【**基本信息**】标签页配置参数名、显示名称、参数提示说明、是否必填、组件类型、文本长度与默认值。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_206_param_edit_basic.png" alt="图 9  编辑参数-基本信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  编辑参数-基本信息</div>

【**显隐设置**】标签页用于配置联动规则，支持显示条件与隐藏条件两种模式：

- **显示条件**：满足所有 / 任意条件时，当前参数才展示；不满足则直接隐藏。
- **隐藏条件**：满足所有 / 任意条件时，当前参数直接隐藏；不满足则正常展示。
- **单条条件固定三段式下拉**：【**变量源**】→【**运算符**】→【**匹配值**】。

    - **变量源可选范围**：排序在本参数之前、已配置完成的其他用户输入参数。
    - **运算符全集**：等于/不等于/包含/不包含/为真/不为真/大于/大于等于/小于/小于等于。
    - **匹配值联动**：若源参数是单选 / 树形单选 / 多选，匹配值直接下拉展示该参数配置好的选项标签、选项值；若源参数是文本类，支持手动输入匹配内容，也支持变量引用语法 \{\{参数名\}\}。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_207_param_edit_visible.png" alt="图 10  编辑参数-显隐设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  编辑参数-显隐设置</div>


**接口传参**：在通过智能体公开访问链接时可配置的参数。添加接口参数后将会在公开访问 URL 自动增加接口参数，便于与第三方系统集成。

- 注意：token 字段作为内部字段，不能添加为参数。

**会话变量**：变量在当前对话流程中全程有效，用于实现节点间数据传递与逻辑判断。会话变量创建后，可在任意后置节点的参数中直接引用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_208_canvas_session_var.png" alt="图 11  会话变量的引用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  会话变量的引用</div>

上图中，基本信息节点创建了会话变量 chat，【**开始**】节点会同步输出该变量，后置的 HTTP 工具节点即可在请求头中直接引用 \{chat\}。

**语音输入**：开启后将支持以语音的方式进行问题的输入，需要使用语音识别模型。   

**语音播放**：开启后回答内容将以语音的方式进行播放，可以使用浏览器内置的播放，也可以使用语音合成模型进行播放。

#### 1.2 开始


作为工作流执行的起点，所有后续节点均从此节点开始流转。

**全局变量**：

- **当前时间 \{time\}**：当前对话的时间。
- **历史聊天记录 \{history_context\}**：对话的历史记录。
- **对话ID \{chat_id\}**：对话标识。
- **对话用户 ID \{chat_user_id\}**：对话用户标识。
- **对话用户类型 \{chat_user_type\}**：对话用户类型。
- **对话用户组 \{chat_user_group\}**：对话用户组。
- **对话用户 \{chat_user\}**：默认对话用户为游客。根据对话用户名字，在流程中还可以进一步进行逻辑判断。

**会话变量**：

- **会话变量名称\{会话变量参数\}**：在基本信息中创建的会话变量，如 chat。

**输出参数**：

- **用户问题 \{question\}**：客户端输入的提问信息。
- **长期记忆 \{memory\}**：开启长期记忆后输出当前用户的记忆内容。

其它参数输出，如果开启了文件上传，还可能输出的参数包括:

- **文档 \{document\}**：客户端上传的文档文件。
- **图片\{image\}**：客户端上传的图片文件。
- **音频\{audio\}**：客户端上传的音频文件。
- **视频\{video\}**：客户端上传的视频文件。
- **其它文件\{other\}**：客户端上传的其他文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_209_start_node.png" alt="图 12  开始节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  开始节点</div>


点击节点右侧的【+】按钮，即可打开组件面板，通过“点击”或“拖拽”方式将所需节点加入工作流。基础组件覆盖 AI 能力、知识库、业务逻辑、数据处理等。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_210_palette_ai.png" alt="图 13  基础组件" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  基础组件</div>

基础组件面板中，AI 能力包含 AI 对话、LLM、意图分类、文本转语音、语音转文本、图片生成、图片理解、文生视频、图生视频、视频理解、问题改写；下方知识库包含知识库检索、文档标签检索，再往下为业务逻辑与数据处理类节点。

## 3 基本组件

工作流编排页面左侧的组件面板按功能分为以下几类，点击对应分类查看各节点的详细说明：

- [AI 能力组件](./workflow/ai_ability.md)：AI 对话、意图识别、语音合成与识别、图片生成与理解、视频生成与理解、问题改写。
- [知识库组件](./workflow/knowledge.md)：知识库检索、知识库召回与重排。
- [业务逻辑组件](./workflow/business_logic.md)：条件分支、循环、指定回复、变量赋值。
- [数据处理组件](./workflow/data_process.md)：变量拆分与聚合、参数提取。
- [其他组件](./workflow/other.md)：MCP 调用、文档内容提取、自定义工具、工具、智能体。

## 4 智能生成与辅助功能

画布顶部工具栏提供 AI 生成、模板中心与默认模型设置三个辅助入口，用于在编排过程中快速搭建工作流、复用现成模板以及统一配置节点模型。

#### 4.1 AI 生成智能体

**功能说明**：无需逐节点手动拖拽，只需用自然语言描述业务目标，AI 即可自动规划工作流结构、选择并配置所需节点，生成一条可直接运行的工作流，适合快速验证想法或搭建常规业务场景。

在编排页面顶部单击【**AI 生成**】，右侧打开 AI 生成面板，在输入框中描述需求，例如“做一个需要时可以转人工服务的客服智能体”。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_261_ai_gen_entry.png" alt="图 14  AI 生成入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  AI 生成入口</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_262_ai_gen_demand.png" alt="图 15  描述生成需求" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  描述生成需求</div>

AI 根据需求梳理实现方案并给出核心链路，例如将客服场景拆分为转人工与业务咨询两条主线，分别说明所需的节点与判断逻辑。确认方案无误后开始搭建，AI 会逐步添加基本信息、开始、意图分类、知识库检索、条件分支等节点并自动连线，同时在面板中记录每一步的配置动作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_263_ai_gen_plan.png" alt="图 16  生成实现方案" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  生成实现方案</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_264_ai_gen_start.png" alt="图 17  开始搭建工作流" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  开始搭建工作流</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_265_ai_gen_build.jpg" alt="图 18  自动添加节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  自动添加节点</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_266_ai_gen_build2.jpg" alt="图 19  工作流搭建过程" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  工作流搭建过程</div>

搭建完成后 AI 会对工作流进行校验，通过后即可进入调试环节；若方案中有需要补充的细节，可继续在对话中说明，AI 会据此调整节点配置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_267_ai_gen_done.jpg" alt="图 20  搭建完成并校验" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 20  搭建完成并校验</div>

#### 4.2 模板中心

**功能说明**：模板中心沉淀了官方与社区贡献的智能体模板，覆盖知识库问答、表单收集、合同审核、数据分析等常见场景，可直接套用模板并按实际情况调整，避免从零编排。

单击工具栏中的【**模板中心**】打开模板列表，可按名称搜索，选择所需模板后即可基于该模板创建智能体，再进入编排页面配置模型、知识库等参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_268_template_center.png" alt="图 21  模板中心" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 21  模板中心</div>

#### 4.3 默认模型设置

**功能说明**：默认模型设置用于为当前工作流中的各类节点统一指定模型，避免逐个节点重复选择。

单击工具栏中的默认模型设置入口，右侧打开设置抽屉，可分别设置 AI 模型、语音合成、语音识别、向量模型、图片生成、文生视频、图生视频与重排模型。设置完成后选择【应用到所有节点】，即可将配置批量下发到工作流中对应的节点，也可只修改单个节点使用的模型。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_269_default_model.png" alt="图 22  默认模型设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 22  默认模型设置</div>
## 5 其它说明

#### 5.1 执行条件


MaxKB 工作流中支持多出多进，在这个情况下，汇集节点可以根据与前置节点的逻辑关系，选择执行条件。

- **所有**：需要等所有前置连线节点全部执行完成后，才可执行当前节点。
- **任一**：任一前置连线节点执行完成后，即可执行当前节点。

#### 5.2 禁用/启用


智能体编排画布支持节点禁用/启用功能。用户可以在不删除节点的前提下，临时禁用特定节点以调试流程或屏蔽部分逻辑，从而大幅提升工作流调试效率与编排灵活性。

- 点击节点右上角的【**更多**】菜单，选择【**启用状态**】开关即可禁用或启用该节点。
- 被禁用的节点及后置节点将不会被执行，恢复启用后则正常执行。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_249_node_enable.png" alt="图 23  节点启用状态" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 23  节点启用状态</div>

#### 5.3 调试


完成所有的编排设计后，可点击右上角【**调试**】按钮，先校验流程是否合规，校验通过后可在当前页面右侧的调试窗口进行对话测试。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_250_debug.png" alt="图 24  调试预览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 24  调试预览</div>


在调试对话框中进行提问，AI 回答完成后，回答下方会显示【**执行详情**】以及本次对话的 Tokens 消耗与耗时。点击【**执行详情**】后，页面右侧会展开执行详情面板，可查看每个流程节点的执行状态与耗时，点击节点可进一步查看该节点的输入输出等执行信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_251_exec_detail.png" alt="图 25  执行详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 25  执行详情</div>

#### 5.4 发布历史


智能体高级编排中，支持查看发布历史版本的工作流、时间和用户。点击右上角【**发布**】右侧的【**更多**】菜单，菜单中包含【**去对话**】【**发布历史**】【**自动保存**】三项。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_252_publish_menu.png" alt="图 26  更多菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 26  更多菜单</div>

选择【**发布历史**】后，页面右侧展开发布历史面板，按发布时间倒序列出各历史版本及其发布用户与发布时间，最新版本会带有【**最近发布**】标识。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_253_history_actions.png" alt="图 27  发布历史" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 27  发布历史</div>

点击某一历史版本右侧的【**更多**】菜单，可对该版本进行【**编辑**】【**恢复此版本**】【**更新说明**】。其中【**编辑**】用于修改版本名称，默认发布名称为发布的时间；【**恢复此版本**】会将当前画布恢复为该历史版本的工作流；【**更新说明**】可补充该版本的说明信息。

#### 5.5 自动保存


高级编排流程默认手动保存，也可在【**更多**】菜单中开启自动保存，开启自动保存后将每隔 1 分钟保存到本地，并在发布成功后将配置同步到后台数据库。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_254_auto_save.png" alt="图 28  自动保存" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 28  自动保存</div>

#### 5.6 发布


点击右上角【**发布**】后会先校验当前工作流是否符合规则，如果合规将成功发布，否则发布失败。发布时可填写标题与更新详情。发布成功后，所有节点配置修改才在问答页面中生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_259_publish.png" alt="图 29  发布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 29  发布</div>

可以点击【**去对话**】进行 AI 问答，也可以查看发布历史并进行版本恢复。
