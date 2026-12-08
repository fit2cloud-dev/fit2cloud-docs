---
title: 高级智能体
---

高级智能体通过可视化工作流，将 AI 模型、知识库、业务逻辑、外部工具等节点自由组合，进行调试与发布。在智能体列表中，高级智能体的卡片右上角会显示【高级】标识，与简易智能体、【简易智能体】创建方式区分。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_255_agent_list.png" alt="图 1  智能体列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  智能体列表</div>

点击【创建】，选择【高级智能体】，输入智能体名称与描述，可以根据需求选择模板，点击【创建】进入工作流编排页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_260_create_menu.png" alt="图 2  选择智能体类型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  选择智能体类型</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_256_create_dialog.png" alt="图 3  创建高级智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  创建高级智能体</div>

**注意：**

- 画布上的节点必须在工作流程中，不能有流程外的孤立节点，否则在发布时会校验失败。<br /> 
- 每个节点可以根据节点的用途进行重命名，双击节点名称即可重命名，但同一个工作流编排中节点名称不能重复。<br /> 
- 连线的后置节点可以引用前置节点的输出参数，如果节点名称变更，需要重新复制变量，参数引用方式是`\{\{节点名称.变量名称\}\}`。

进入编排页面后，画布默认展示【基本信息】与【开始】两个基础节点，右上角提供【AI 生成】【模板中心】【调试】【发布】等操作入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_257_canvas_default.png" alt="图 4  默认画布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  默认画布</div>

完成工作流程设计之后，使用画布底部的控制栏，可以对画布进行整体调整，包括画布缩放、移动与展开、节点收缩以及流程一键美化。

## 1 基础节点


每个工作流由【基本信息】与【开始】两个基础节点构成，且均不可删除、不可复制。

- 基本信息：用于配置智能体基础数据：智能体名称、智能体描述、开场白、长期记忆、文件上传、用户输入、接口传参、会话变量、语音输入与语音播放等。每个智能体仅存在一个该节点。
- 开始：工作流执行的起点，所有后续节点均从此节点开始流转。每个智能体仅存在一个该节点。

#### 1.1 基本信息


节点说明：用于配置智能体的基础信息，有且唯一，不能删除和复制。名称、描述、开场白为该节点的基础配置项，其余配置项以开关或新增按钮的形式逐项展开。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_202_basic_info.png" alt="图 5  基本信息节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  基本信息节点</div>


长期记忆：在开启长期记忆功能后，系统将自动从历史对话中提炼用户的偏好、背景、目标及规则约定等关键信息，按照用户维度持久化存储至数据库。开启后【开始】节点将增加长期记忆 \{memory\} 输出参数。

- 触发机制：支持设置按对话轮次或按时间周期方式触发记忆生成。

    - 按轮次触发：累计满 N 轮对话后，自动提炼这 N 轮对话并生成记忆，触发间隔即 N 的取值，默认为 10。
    - 定时触发：按设定时间周期，自动提炼周期内的所有对话并生成记忆。
- AI 模型：可使用默认模型，也可选择自定义模型完成记忆提炼。
- 使用：在后续对话中，管理员可通过引用变量 \{memory\} 将当前用户的记忆内容注入系统提示词或对话上下文，使智能体无需重复询问即可持续了解用户，有效提升对话的连贯性与个性化体验。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_203_long_memory.png" alt="图 6  长期记忆" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  长期记忆</div>


文件上传：开启后智能体将支持在对话时上传文件，【开始】节点将增加文档 \{document\}、图片 \{image\} 等输出参数。

- 文档：PDF、DOC、DOCX、TXT、XLS、XLSX、MD、HTML、CSV；
- 图片：JPG、JPEG、PNG、GIF、BMP；
- 音频：MP3、WAV、OGG、AAC、M4A；
- 视频：MP4、AVI、MKV、MOV、FLV、WMV；
- 其他文件：其他自定义后缀文件，需自行解析。

上传方式：支持本地文件上传和 URL 地址上传两种上传方式。

数量限制：默认单次最多上传 3 个文件，单个文件不超过 50 MB，可在弹窗内按需调整，单个文件上限为 100 MB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_204_file_upload.png" alt="图 7  文件上传" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  文件上传</div>


用户输入：在会话开始时，需要在用户端提供的必要信息，例如，岗位角色、模型、知识库等，以便后续流程可以根据不同输入进行不同的流程设计。

- 用户输入添加参数的组件类型支持文本框、多行文本框、JSON 文本框、密码框、单选框、多选框、选项卡、单行选项卡、单行多选卡、滑块、开关、日期、文件上传、模型、知识库和树形选择器。
- 每个参数需配置参数名、显示名称、参数提示说明与是否必填，参数名将作为该参数在流程中的引用标识。
- 参数较多时，可点击用户输入区域的设置按钮，配置外置参数以及其余参数的收纳菜单标题，对话页面会将非外置的参数统一收纳到该菜单下展示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_205_user_input_setting.png" alt="图 8  用户输入参数收纳设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  用户输入参数收纳设置</div>

点击参数右侧的编辑按钮，可打开参数编辑弹窗，在【基本信息】标签页配置参数名、显示名称、参数提示说明、是否必填、组件类型、文本长度与默认值。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_206_param_edit_basic.png" alt="图 9  编辑参数-基本信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  编辑参数-基本信息</div>

【显隐设置】标签页用于配置联动规则，支持显示条件与隐藏条件两种模式：

- 显示条件：满足所有 / 任意条件时，当前参数才展示；不满足则直接隐藏。
- 隐藏条件：满足所有 / 任意条件时，当前参数直接隐藏；不满足则正常展示。
- 单条条件固定三段式下拉：【变量源】→【运算符】→【匹配值】。

    - 变量源可选范围：排序在本参数之前、已配置完成的其他用户输入参数。
    - 运算符全集：等于/不等于/包含/不包含/为真/不为真/大于/大于等于/小于/小于等于。
    - 匹配值联动：若源参数是单选 / 树形单选 / 多选，匹配值直接下拉展示该参数配置好的选项标签、选项值；若源参数是文本类，支持手动输入匹配内容，也支持变量引用语法 \{\{参数名\}\}。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_207_param_edit_visible.png" alt="图 10  编辑参数-显隐设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  编辑参数-显隐设置</div>


接口传参：在通过智能体公开访问链接时可配置的参数。添加接口参数后将会在公开访问 URL 自动增加接口参数，便于与第三方系统集成。

- 注意：token 字段作为内部字段，不能添加为参数。

会话变量：变量在当前对话流程中全程有效，用于实现节点间数据传递与逻辑判断。会话变量创建后，可在任意后置节点的参数中直接引用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_208_canvas_session_var.png" alt="图 11  会话变量的引用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  会话变量的引用</div>

上图中，基本信息节点创建了会话变量 chat，【开始】节点会同步输出该变量，后置的 HTTP 工具节点即可在请求头中直接引用 \{chat\}。

语音输入：开启后将支持以语音的方式进行问题的输入，需要使用语音识别模型。   

语音播放：开启后回答内容将以语音的方式进行播放，可以使用浏览器内置的播放，也可以使用语音合成模型进行播放。

#### 1.2 开始


作为工作流执行的起点，所有后续节点均从此节点开始流转。

全局变量：

- 当前时间 \{time\}：当前对话的时间。
- 历史聊天记录 \{history_context\}：对话的历史记录。
- 对话ID \{chat_id\}：对话标识。
- 对话用户 ID \{chat_user_id\}：对话用户标识。
- 对话用户类型 \{chat_user_type\}：对话用户类型。
- 对话用户组 \{chat_user_group\}：对话用户组。
- 对话用户 \{chat_user\}：默认对话用户为游客。根据对话用户名字，在流程中还可以进一步进行逻辑判断。

会话变量：

- 会话变量名称\{会话变量参数\}：在基本信息中创建的会话变量，如 chat。

输出参数：

- 用户问题 \{question\}：客户端输入的提问信息。
- 长期记忆 \{memory\}：开启长期记忆后输出当前用户的记忆内容。

其它参数输出，如果开启了文件上传，还可能输出的参数包括:

- 文档 \{document\}：客户端上传的文档文件。
- 图片\{image\}：客户端上传的图片文件。
- 音频\{audio\}：客户端上传的音频文件。
- 视频\{video\}：客户端上传的视频文件。
- 其它文件\{other\}：客户端上传的其他文件。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_209_start_node.png" alt="图 12  开始节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  开始节点</div>


点击节点右侧的【+】按钮，即可打开组件面板，通过“点击”或“拖拽”方式将所需节点加入工作流。组件按功能分为三大类，具体说明如下：

- **基础组件**：覆盖 AI 能力、知识库、业务逻辑、数据处理等。
- **工具**：通过函数方式灵活处理复杂需求。
- **智能体**：一键引入其他已发布的智能体作为子流程，直接复用其问答结果，实现快速拼装与能力复用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_210_palette_ai.png" alt="图 13  基础组件" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  基础组件</div>

基础组件面板中，AI 能力包含 AI 对话、LLM、意图分类、文本转语音、语音转文本、图片生成、图片理解、文生视频、图生视频、视频理解、问题改写；下方知识库包含知识库检索、文档标签检索，再往下为业务逻辑与数据处理类节点。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_247_palette_tool_tab.png" alt="图 14  工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  工具</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_248_palette_agent_tab.png" alt="图 15  智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  智能体</div>

## 2 基本组件

### 2.1 AI 能力

#### 2.1.1  AI 对话


节点说明：如果智能体需要与 AI 大模型进行对话，则需要在编排中添加 AI 对话组件。

节点设置：

- AI 模型：支持引用变量或自定义选择模型，引用变量来源是用户输入中添加的模型参数。
- 系统提示词：大语言模型回答的角色或身份设定，例如“# 角色：HTTP 响应处理专家”。
- 用户提示词：引导模型生成特定输出的详细描述。提示词可以引用前置节点的参数输出，如引用前置 HTTP 工具节点的返回结果 \{HTTP工具.result\}。点击提示词右上角的 AI 图标可自动生成系统提示词。
- 历史聊天记录：在当前对话中有关联的历史会话内容。例如，历史聊天记录为 1，表示当前问题以及上一次的对话内容一起输送给大模型。
    
    - 选择节点：会使用当前 AI 对话节点的提示词信息和节点返回的内容作为上下文；
    - 选择工作流：会使用对话框中用户输入的问题和最终回复的内容作为上下文。
- 视觉：高级智能体的 AI 对话节点全面支持多模态输入；用户在对话过程中可以同时传入文本、图片等多种形式的内容，模型将综合多模态信息进行理解与回答。
      
     - 默认状态：功能关闭，节点仅以纯文本大模型逻辑运行，无多模态解析能力；
     - 开启后：支持对话上传图片、视频素材，节点将切换为多模态模型执行逻辑；
     - 注意事项：若开启视觉功能，但所选模型不支持多模态能力，流程执行时会触发报错，请确保选用多模态大模型。

- 技能：智能体支持自动调用 MCP、工具、Skills 和智能体，并可通过【输出执行过程】决定是否在对话中展示技能调用过程。

    - MCP：支持添加多个 MCP，通过引用 MCP 和自定义 MCP Server Config 配置两种方式实现对 MCP 的调用，大模型会根据提示词内容主动调用合适的工具。
    - 工具：可以根据实际场景灵活选用自定义工具，系统自动将工具能力封装为 MCP 服务并对接模型，AI 能够根据对话上下文智能判断是否调用工具。
    - Skills：支持基于用户提问意图，自主分析需求并匹配适配 Skills 技能，自动触发 Skills 技能执行。
    - 智能体：可以添加其它智能体，直接快速调用子智能体的问答结果。
- 输出思考：对于模型反馈思考过程的设置与开启，默认开始和结束标签是 `&lt;think&gt;`、`&lt;/think&gt;` 。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：可以选择是否显示异常捕获参数。

- 回答内容 \{answer\}：根据角色、提示词等内容大语言模型返回的内容。 
- 思考过程 \{reasoning_content\}：AI 模型的思考过程。
- 历史聊天记录 \{history_message\}：根据设置的历史聊天记录次数，输出相应历史聊天记录。
- 异常信息 \{exception_message\}：支持为异常分支配置专属执行流程，如自动重试、默认值兜底。

**注意**：MCP 工具的调用需要大语言模型支持函数调用，如果大语言模型不支持，则配置无效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_211_ai_chat.png" alt="图 16  AI 对话" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  AI 对话</div>


提示词是在每次对话开始时固定注入的上下文指令，用于为模型确立身份、语气、知识边界及输出格式等前置规则，从而确保回复精准、风格一致且可控。

- 变量支持：如 \{data\} 自动插入知识库片段，\{question\} 引用用户问题，实现精准、可控、低幻觉的智能回复。

AI 对话节点支持基于用户输入的主题内容，自动生成高质量、结构完整的系统提示词，辅助用户快速构建适用于当前场景的提示文本。生成结果可选择【替换】覆盖当前提示词，也可以【重新生成】或调整主题后再次生成。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_212_prompt_generate.png" alt="图 17  生成提示词" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  生成提示词</div>


技能中的 MCP 支持两种配置方式，选择【引用 MCP】时，直接从已添加的 MCP 服务中选择工具：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_213_mcp_reference.png" alt="图 18  引用 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  引用 MCP</div>

选择【自定义】时，需以 JSON 格式填写 MCP 服务配置，仅支持 SSE、Streamable HTTP 两种调用方式：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_214_mcp_custom.png" alt="图 19  自定义 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  自定义 MCP</div>

技能中的【工具】支持从共享工具与全部工具中勾选，勾选后系统自动将工具能力封装为 MCP 服务对接模型：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_215_skill_tool.png" alt="图 20  添加工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 20  添加工具</div>

技能中的【Skills】用于引用已安装的技能，模型会根据提问意图自动匹配并触发执行：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_216_skill_skills.png" alt="图 21  添加 Skills" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 21  添加 Skills</div>

技能中的【智能体】可将其他已发布的智能体作为子能力引入，直接复用其问答结果：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_217_skill_agent.png" alt="图 22  添加智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 22  添加智能体</div>

#### 2.1.2  LLM


节点说明：直接调用大语言模型完成一次推理，不携带对话角色与多轮上下文逻辑，适合在流程中做纯文本处理，如摘要、改写、分类、结构化输出等。

节点设置：

- AI 模型：大语言模型的名称以及参数控制。
- 系统提示词：大语言模型回答的角色或身份设定。
- 用户提示词：引导模型生成特定输出的详细描述。
- 上下文：可引用前置节点的输出作为模型输入。
- 工具声明：可为模型声明可调用的工具。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 回答内容 \{content\}：模型返回的内容。
- 思考过程 \{reasoning_content\}：模型的思考过程。
- 思考标记 \{reasoning_key\}、拒绝内容 \{refusal\}、是否拒答 \{is_refusal\}、Token 用量 \{usage\}、工具调用 \{tool_calls\}、结束原因 \{finish_reason\} 等结构化信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_258_llm_node.png" alt="图 23  LLM" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 23  LLM</div>

#### 2.1.3 意图分类


节点说明：根据输入进行意图的分类识别。

节点设置：

- AI 模型：大语言模型的名称以及参数控制。
- 输入：待进行意图识别的内容，一般为【开始】节点的用户问题。
- 历史聊天记录：在当前对话中有关联的历史会话内容。例如，历史聊天记录为 1，表示当前问题以及上一次的对话内容一起输送给大模型。
- 意图分类：每个意图分类的名称，可添加多个分类，最后一个分类默认为「其他」。

参数输出：

- 分类 \{category\}：根据意图分类的类型，返回分类名称。 
- 理由 \{reason\}：判断意图分类的理由。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_218_intent.png" alt="图 24  意图分类" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 24  意图分类</div>

#### 2.1.4 文本转语音


节点说明：将文本转换为音频。

节点设置：

- 语音合成模型：选择可用语音合成模型的名称。
- 文本内容：选择待合成的文本内容，一般引用前置节点的回答内容。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 结果 \{result\}：将文本转成的音频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_219_tts.png" alt="图 25  文本转语音" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 25  文本转语音</div>

#### 2.1.5 语音转文本


节点说明：将音频文件转换为文本。

节点设置：

- 语音识别模型：选择语音识别模型的名称。
- 语音文件：即上传的音频文件，支持引用【开始】节点上传的音频，支持的格式包括：mp3、wav、ogg、aac。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 结果 \{result\}：语音转换后的文本内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_220_asr.png" alt="图 26  语音转文本" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 26  语音转文本</div>

#### 2.1.6 图片生成


节点说明：根据文本描述生成对应的图片。

节点设置：

- 图片生成模型：图片生成模型名称。
- 提示词（正向）：引导模型生成积极、建设性输出的文字输入。
- 提示词（负向）：不应该包含在生成输出中的元素、主题或特征的描述。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- AI 回答内容 \{answer\}：即图片生成模型根据文本输入生成的图片。
- 图片 \{image\}：生成图片的详细信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_221_image_gen.png" alt="图 27  图片生成" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 27  图片生成</div>

#### 2.1.7 图片理解


节点说明：对用户上传的图片文件进行分析和理解。

节点设置：

- 视觉模型：图片理解模型名称。
- 系统提示词：回答的角色或身份设定。
- 用户提示词：引导模型生成特定输出的详细描述。
- 历史聊天记录：在当前对话中有关联的历史会话内容。
    
    - 选择节点：会使用当前图片理解节点的提示词信息和节点返回的内容作为上下文；
    - 选择工作流：会使用对话框中用户输入的问题和最终回复的内容作为上下文。

- 图片：待理解和分析的图片，可以选择用户上传的图片文件或 URL 地址。
- 输出思考：是否输出模型思考过程。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- AI 回答内容\{answer\}：根据上传的图片以及角色、提示词等信息图片理解模型返回的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_222_image_understand.png" alt="图 28  图片理解" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 28  图片理解</div>

#### 2.1.8 文生视频


节点说明：根据文本描述生成对应的视频。

节点设置：

- 文生视频模型：选择文生视频模型名称。
- 提示词（正向）：引导模型生成积极、建设性输出的文字输入。
- 提示词（负向）：不应该包含在生成输出中的元素、主题或特征的描述。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 视频 \{video\}：根据文本生成的视频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_223_text2video.png" alt="图 29  文生视频" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 29  文生视频</div>

#### 2.1.9 图生视频


节点说明：根据图片生成对应的视频。

节点设置：

- 图生视频模型：选择图生视频模型名称。
- 提示词（正向）：引导模型生成积极、建设性输出的文字输入。
- 提示词（负向）：不应该包含在生成输出中的元素、主题或特征的描述。
- 首帧图片：必填，待生成视频的图片，可以选择用户上传的图片文件或 URL 地址。
- 尾帧图片：非必填，图生视频尾帧的图片，可以规范视频的生成。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 视频 \{video\}：根据图片生成的视频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_224_image2video.png" alt="图 30  图生视频" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 30  图生视频</div>

#### 2.1.10 视频理解


节点说明：对用户上传的视频文件进行分析和理解。

节点设置：

- 视觉模型：视觉模型名称。
- 系统提示词：大语言模型回答的角色或身份设定。
- 用户提示词：引导模型生成特定输出的详细描述。提示词可以引用前置节点的参数输出，如可以引用前置知识库检索的检索结果和开始节点的问题变量。
- 历史聊天记录：在当前对话中有关联的历史会话内容。
    
    - 选择节点：会使用当前视频理解节点的提示词信息和节点返回的内容作为上下文；
    - 选择工作流：会使用对话框中用户输入的问题和最终回复的内容作为上下文。

- 视频：待理解和分析的视频，可以选择用户上传的视频文件或 URL 地址。
- 输出思考：是否输出模型思考过程。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- AI 回答内容\{answer\}：根据上传的视频以及角色、提示词等信息视觉模型返回的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_225_video_understand.png" alt="图 31  视频理解" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 31  视频理解</div>

#### 2.1.11 问题改写


节点说明：根据当前会话的历史聊天记录，以及在节点设置的大语言模型和提示词，对当前问题进行智能改写与优化。

节点设置：

- AI 模型：大语言模型的名称以及参数控制。
- 系统提示词：大语言模型回答的角色或身份设定，默认内置问题优化提示词。
- 用户提示词：引导模型生成特定输出的详细描述。
- 历史聊天记录：在当前对话中有关联的历史会话内容。例如，历史聊天记录为 1，表示当前问题以及上一次的对话内容一起输送给大模型。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 问题优化结果 \{answer\}：通过大模型优化后的问题。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_226_question_rewrite.png" alt="图 32  问题改写" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 32  问题改写</div>

### 2.2 知识库

#### 2.2.1  知识库检索
  

节点说明：如果智能体需要关联知识库，则需要在编排中添加知识库检索节点，选择知识库、设置检索参数、选择检索的问题。

节点设置：

- 检索范围：待检索的知识库或知识库列表范围。
    - 手动：添加关联知识库。
    - 引用变量：选择工作流中已存在的「知识库列表」或「文档列表」变量。
- 检索参数：包括检索模式、相似度阈值、引用分段数量以及最大引用字符数。
- 检索问题：一般是开始节点的用户问题。
- 检索图片：可指定待检索的图片内容。
- 结果显示在知识来源中：默认关闭，开启后可以在回答结果中显示知识来源。

参数输出：

- 检索结果的分段列表 \{paragraph_list\}：数组类型，指根据检索问题、检索参数进行检索后命中的分段列表，包含了分段的所有属性；       
- 满足直接回答的分段列表 \{is_hit_handling_method_list\}：数组类型，指根据检索问题、检索参数进行检索后命中的分段中满足直接回答的所有分段列表，包含了分段的所有属性；       
- 检索结果 \{data\}：字符串类型，指根据检索问题、检索参数进行检索后命中的分段内容；       
- 满足直接回答的分段内容 \{directly_return\}：字符串类型，指根据检索问题、检索参数进行检索后命中的分段中满足直接回答的所有分段内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_227_dataset_search.png" alt="图 33  知识库检索" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 33  知识库检索</div>

#### 2.2.2 文档标签检索


节点说明：根据设置的文档标签筛选条件检索出符合条件的文档。

节点设置：

- 检索范围：待检索的知识库或知识库列表范围。
    - 手动：添加关联知识库。
    - 引用变量：选择工作流中已存在的「知识库列表」或「文档列表」变量。
- 检索设置：
    - 自动：选定检索问题，系统按问题自动匹配文档标签。
    - 手动：添加标签条件作为过滤条件，需添加对应标签内容，条件支持引用变量。
- 检索问题：自动模式下用于匹配标签的问题。

参数输出：

- 知识库列表 \{knowledge_list\}：数组类型，指符合标签条件的知识库列表。
- 文档列表 \{document_list\}：数组类型，指符合标签条件的文档列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_228_doc_tag_search.png" alt="图 34  文档标签检索" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 34  文档标签检索</div>


该节点配合【知识库检索】节点进行分段内容检索，进一步缩小检索范围，使检索结果更加准确。

#### 2.2.3 多路召回


节点说明：根据需要重排的内容、检索问题以及检索参数进行多路召回。

节点设置：

- 重排内容：待重排的多个内容，一般是多个不同知识库的检索结果。
- 检索参数：包括 Score 阈值、召回分段数 TOP、最大引用字符数。
- 检索问题：根据检索问题进行重排，一般为用户问题或问题优化后的结果。
- 重排模型：需要使用的重排模型名称。
- 结果显示在知识来源中：默认关闭，开启后可以在回答结果中显示知识来源。

参数输出：

- 重排结果列表 \{result_list\}：数组类型，指重排后的结果列表。
- 重排结果 \{result\}：字符串类型，指根据检索参数后的重排结果。
- 满足直接回答的分段列表 \{is_hit_handling_method_list\}：数组类型，指根据检索参数后的检索列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_229_rerank.png" alt="图 35  多路召回" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 35  多路召回</div>

### 2.3 业务逻辑

#### 2.3.1  条件分支


节点说明：根据不同的条件进行逻辑判断，每个判断分支后面必须有后置执行节点。该节点在组件面板中名为【判断器】，默认包含 IF 与 ELSE 两个分支，可继续添加条件与分支。

判断器节点输出参数说明：

- 分支名称\{branch_name\}：每个判断分支的名称。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_230_condition.png" alt="图 36  判断器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 36  判断器</div>

#### 2.3.2  表单收集


节点说明：通过表单的设计，以引导的方式主动获取必要的信息，一般智能体于需要多次询问的应答场景。

节点设置：

- 表单输出内容：表单提示说明以及表单内容，可以单项输入，也可以输入多项信息。表单内容通过 \{form\} 占位符渲染。
- 表单配置：通过添加不同的组件进行表单的设计。

参数输出：

- 表单全部内容\{form_data\}：表单的全部内容。
- 提交答案\{answer\}：各个表单项的参数化输出，随表单参数名称更新。

表单全部内容将作为固定的输出，对于各个表单项也都进行参数化输出。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_231_form.png" alt="图 37  表单收集" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 37  表单收集</div>

点击表单参数右侧的编辑按钮，可打开参数编辑弹窗，配置参数名、显示名称、参数提示说明、是否必填、组件类型、赋值方式与默认值。赋值方式支持自定义或引用变量。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_232_form_param.png" alt="图 38  表单参数编辑" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 38  表单参数编辑</div>


表单添加参数的组件类型支持文本框、多行文本框、JSON 文本框、密码框、单选框、多选框、选项卡、单行选项卡、单行多选卡、滑块、开关、日期、文件上传、模型、知识库和树形选择器。

表单参数支持引用变量或参数输入：

* 组件类型为【单选框、多选框、选项卡、单行选项卡、单行多选卡、JSON文本框】时，赋值方式中可选择自定义或引用变量，默认为：自定义。引用变量的格式可参考【引用变量】旁的提示信息。

* 【文本框、多行文本框、密码框】组件的默认值支持参数输入。参数格式参考：\{\{开始.question\}\}

* 【显隐设置】可通过本表单位置靠前的输入参数、全局 / 会话变量、前置节点输出变量的值，动态控制当前参数显示或隐藏。

#### 2.3.3  指定回复


节点说明：指定输出文本内容，在知识库查询到的相关内容满足直接回答的要求，可以输出检索内容，也可以在知识库没有查询到关联内容时，指定回复内容。

节点设置：

- 回复类型：支持文本、HTML、工具、文件、图表等类型。
- 回复内容：支持自定义或引用变量。

输出参数：   

* 回复内容\{answer\}： 指定回复输出的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_233_direct_reply.png" alt="图 39  指定回复" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 39  指定回复</div>


回复类型选择【HTML】时，可在回复内容中使用 &lt;html_rander&gt; 标签包裹 HTML 片段或变量，由前端渲染为富文本内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_234_direct_reply_html.png" alt="图 40  HTML 类型回复" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 40  HTML 类型回复</div>

各回复类型的差异如下，其中【工具】类型要求回复内容为 JSON 对象或数组，元素字段为 id、name、arguments、content。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_235_reply_type.png" alt="图 41  回复类型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 41  回复类型</div>

#### 2.3.4 循环节点


节点说明：通过设置循环类型和循环体，在满足特定条件前重复执行任务序列。添加循环节点后，会生成一个循环节点和对应的循环体画布。

循环类型：循环类型是循环节点的运行模式，支持设置为数组循环、指定次数循环和无限循环。

* 数组循环：基于数组数据驱动循环，支持遍历数组中的每一项元素，依次执行任务，适用于“按数据量批量处理”的使用场景；
    * 循环数组：选择待进行循环的数组内容。
* 指定次数循环：按预设固定次数执行循环，用户可以直接设置任务重复运行的具体次数（如循环 5 次、10 次），可以满足“明确次数的重复操作”的使用需求；
    * 循环次数：设置循环次数，如果小于 1，则设置为 1。
* 无限循环：无固定终止条件，任务将持续重复执行，直至满足停止条件时终止，默认最大循环 500 次，适用于“需长期运行，并等待特定事件触发”的使用场景。
    
输出参数：在循环体中【循环开始】设置的循环变量，可以作为循环节点的输出参数，供各工作流节点调用。

循环体：循环体画布用于编排循环的逻辑，每次循环时，工作流会执行循环体画布中的工作流。

**循环开始**：作为循环执行的起点，循环体中所有后续节点均从此节点开始流转。

节点设置：

* 循环变量：循环体中支持设置循环变量，该变量可作用于每一次循环。循环变量通常与变量赋值搭配使用，在每次循环结束后为中间变量设置一个新的值，并在下次循环中使用新的值。循环变量可以作为循环节点的输出参数，供循环体外工作流的节点调用。

循环变量：【节点设置】中添加的循环变量，支持在循环体中引用。

输出参数：

* 下标\{index\}：数组中元素的位置。索引从 0 开始计数，表示第一次循环，1 表示第二次循环，2 表示第三次循环，以此类推。最后一次循环的索引为 n-1，其中 n 为循环次数。
* 循环元素\{item\}：数组中的单个数据。数组由多个元素组成，每个元素可以是数字、字符、字符串等数据类型。
    
        例如：数组 array=[23,26,37,88,90]，array[0]的 index 是 0，item 为 23； array[4]的 index 是 4，item 为 90。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_236_loop_start.png" alt="图 42  循环开始" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 42  循环开始</div>


**Continue**：用于终止当前循环，执行下次循环。

添加条件：添加终止当前循环的条件，当满足条件时，终止当前循环，执行下次的循环。

**注意**：Continue 不能作为结束节点。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_237_continue.png" alt="图 43  Continue" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 43  Continue</div>


**Break**：终止当前循环，跳出循环体。

添加条件：添加终止当前循环的条件，当满足条件时，终止当前循环，跳出循环体，继续工作流。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_238_break.png" alt="图 44  Break" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 44  Break</div>


**注意**：

- 循环体内不支持添加循环节点，避免造成死循环；
- 循环类型为无限循环时，默认最大循环 1000 次，如需修改配置参数，则需要在 $\{MAXKB_BASE\}/maxkb/.env（默认是 /opt/maxkb/.env）文件中进行修改，并且在修改完后需执行 `mkctl reload` 命令重新加载配置文件。

### 2.4 数据处理

#### 2.4.1 变量赋值


节点说明：更新全局变量的值。

节点设置：

- 变量：待赋值的目标变量，支持会话变量。
- 赋值：给变量赋值的相关内容，可选择自定义或引用变量，并指定值类型（string、num、json、bool）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_239_var_set.png" alt="图 45  变量赋值" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 45  变量赋值</div>

#### 2.4.2 变量聚合


节点说明：将多个变量整合为一个参数进行输出。

节点设置：

* 聚合策略：
    * 返回每组的第一个非空值：取每组首个非空项作为该组结果，其余舍弃。
    * 返回每组变量的数组（Array）：将同组内所有变量按字段名组装，保留完整结构输出。
    * 返回每组变量的字典（Dict）：将同组内所以变量按字典类型组装，需输入 Key 值。
* 分组：添加需要聚合为同个参数的变量，可修改分组名称，可添加多个分组。
 
输出参数：

* 显示名称\{变量\}：聚合后的参数名称，随聚合变量更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_240_var_aggregate.png" alt="图 46  变量聚合" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 46  变量聚合</div>


变量聚合的主要功能是将多个变量整合为一个参数进行输出，能减少流程中变量传递的复杂度。常见用法是在判断分支后汇合，将不同分支的输出聚合为同一个参数，供后置节点统一引用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_241_var_aggregate_canvas.png" alt="图 47  变量聚合在流程中的位置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 47  变量聚合在流程中的位置</div>

#### 2.4.3 变量拆分


节点说明：用 JSON Path 表达式把输入的 JSON 变量一次拆成多个独立变量。

节点设置：

* 输入变量：选择工作流中待拆分的 JSON 变量。
* 拆分变量：设置拆分后的变量名称、显示名称以及 JSON Path 表达式。JSON Path 表达式参考格式：`$.store.book `。

输出参数：

* 结果\{result\}：输出所有拆分变量的内容。
* 显示名称\{拆分变量\}：单个拆分变量的内容，随拆分变量更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_242_var_split.png" alt="图 48  变量拆分" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 48  变量拆分</div>

#### 2.4.4 参数提取


节点说明：从非结构化文本或半结构化文本中提取结构化参数。

节点设置：

* AI 模型：大语言模型，用于提取结构化参数。
* 输入变量：结构化文本或非结构化文本。
* 提取参数：设置提取参数、显示名称、参数类型以及描述。

输出参数：

* 结果\{result\}：输出所有提取参数的内容。
* 提取参数\{参数名\}：单个提取参数的内容，随提取参数更新。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_243_param_extract.png" alt="图 49  参数提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 49  参数提取</div>


参数提取主要利用 AI 模型，从非结构化文本或半结构化文本中提取结构化参数。使用场景如处理合同文档时，可使用该自动提取“签订时间”“金额”“服务内容”等关键参数。

### 2.5 其他

#### 2.5.1 MCP 调用


节点说明：通过 SSE/Streamable_HTTP 协议调用 MCP 服务中的工具。

节点设置：

- MCP Server Config：支持引用 MCP，也支持自定义 MCP 服务（使用 JSON 格式填写 MCP Server 配置参数）。
- 工具：对应 MCP Server 下的工具列表。

工具参数：MCP 工具对应的请求参数，可自定义，也可引用变量。

参数输出：

- 结果 \{result\}：MCP 工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_244_mcp_call.png" alt="图 50  MCP 调用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 50  MCP 调用</div>


```json
// MCP Server Config 格式参考如下
{
    "amap-maps": {
      "url": "http://IP:端口/MCPserver名称",
      "transport": "sse"  // 如果使用 Streamable_HTTP 协议，需将 sse 替换成 streamable_http
    }
}
```

#### 2.5.2 文档内容提取


节点说明：对用户上传的文档进行内容提取与总结。

节点设置：

- 文档：即用户上传的文档，需要在基本信息节点开启对文件上传的支持。

参数输出：

- 文档内容 \{content\}：对用户上传文件进行的总结输出。
- 文档列表 \{document_list\}：提取后的文档列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_245_doc_extract.png" alt="图 51  文档内容提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 51  文档内容提取</div>

#### 2.5.3 自定义工具


在高级编排流程中，编写 Python 代码和添加参数创建工具数作为流程中的一个处理节点，以灵活处理复杂需求，自定义工具与创建工具内容一致，详细说明见：[工具](../tool/custom_tool.md#3-工具创建)。

节点设置：

- 输入参数：自定义工具的入参，可引用变量。
- 工具内容（Python）：工具的执行代码。
- 返回内容：是否在对话中显示该节点返回的内容。

参数输出：

- 结果 \{result\}：工具执行返回结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_246_custom_tool.png" alt="图 52  自定义工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 52  自定义工具</div>

### 2.6 工具


在高级编排流程中，可以添加工具中的工具作为组件节点，以灵活处理复杂需求，工具的创建详细说明见：[工具](../tool/custom_tool.md)。组件面板中的【工具】分类见上图 14。

节点设置：即工具的输入参数。

参数输出：即工具的返回结果。

### 2.7 智能体


在高级编排流程中，可以添加其它智能体（简单配置智能体和流程编排智能体）作为流程中的一个处理节点，直接快速利用子智能体的问答结果。组件面板中的【智能体】分类见上图 15。

节点设置：

- 用户问题：对子智能体的提问信息。
- 返回内容：开启后在对话过程中将子智能体的返回结果。

参数输出：

- 结果：即子智能体的返回结果。

## 3 其它说明

### 3.1 执行条件


MaxKB 工作流中支持多出多进，在这个情况下，汇集节点可以根据与前置节点的逻辑关系，选择执行条件。

- 所有：需要等所有前置连线节点全部执行完成后，才可执行当前节点。
- 任一：任一前置连线节点执行完成后，即可执行当前节点。

### 3.2 禁用/启用


智能体编排画布支持节点禁用/启用功能。用户可以在不删除节点的前提下，临时禁用特定节点以调试流程或屏蔽部分逻辑，从而大幅提升工作流调试效率与编排灵活性。

- 点击节点右上角的【更多】菜单，选择【启用状态】开关即可禁用或启用该节点。
- 被禁用的节点及后置节点将不会被执行，恢复启用后则正常执行。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_249_node_enable.png" alt="图 53  节点启用状态" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 53  节点启用状态</div>

### 3.3 调试


完成所有的编排设计后，可点击右上角【调试】按钮，先校验流程是否合规，校验通过后可在当前页面右侧的调试窗口进行对话测试。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_250_debug.png" alt="图 54  调试预览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 54  调试预览</div>


在调试对话框中进行提问，AI 回答完成后，回答下方会显示【执行详情】以及本次对话的 Tokens 消耗与耗时。点击【执行详情】后，页面右侧会展开执行详情面板，可查看每个流程节点的执行状态与耗时，点击节点可进一步查看该节点的输入输出等执行信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_251_exec_detail.png" alt="图 55  执行详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 55  执行详情</div>

### 3.4 发布历史


智能体高级编排中，支持查看发布历史版本的工作流、时间和用户。点击右上角【发布】右侧的【更多】菜单，菜单中包含【去对话】【发布历史】【自动保存】三项。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_252_publish_menu.png" alt="图 56  更多菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 56  更多菜单</div>

选择【发布历史】后，页面右侧展开发布历史面板，按发布时间倒序列出各历史版本及其发布用户与发布时间，最新版本会带有【最近发布】标识。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_253_history_actions.png" alt="图 57  发布历史" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 57  发布历史</div>

点击某一历史版本右侧的【更多】菜单，可对该版本进行【编辑】【恢复此版本】【更新说明】。其中【编辑】用于修改版本名称，默认发布名称为发布的时间；【恢复此版本】会将当前画布恢复为该历史版本的工作流；【更新说明】可补充该版本的说明信息。

### 3.5 自动保存


高级编排流程默认手动保存，也可在【更多】菜单中开启自动保存，开启自动保存后将每隔 1 分钟保存到本地，并在发布成功后将配置同步到后台数据库。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_254_auto_save.png" alt="图 58  自动保存" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 58  自动保存</div>

### 3.6 发布


点击右上角【发布】后会先校验当前工作流是否符合规则，如果合规将成功发布，否则发布失败。发布时可填写标题与更新详情。发布成功后，所有节点配置修改才在问答页面中生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_259_publish.png" alt="图 59  发布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 59  发布</div>

可以点击【去对话】进行 AI 问答，也可以查看发布历史并进行版本恢复。
