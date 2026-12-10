---
title: AI 能力组件
---
## 1 概述

AI 能力组件用于在高级智能体的工作流中调用大模型并处理各类输入输出，包含 AI 对话、LLM、意图分类、文本转语音、语音转文本、图片生成、图片理解、文生视频、图生视频、视频理解与问题改写等节点。

通过这些节点可实现与大模型对话、按意图分流，以及语音、图片、视频等多模态内容的生成与识别。各节点位于组件面板的【**AI 能力**】分类中，拖拽到画布并配置参数后即可使用。



## 2 AI 对话


**节点说明**：如果智能体需要与 AI 大模型进行对话，则需要在编排中添加 AI 对话组件。

**节点设置**：添加节点后首先要选择 AI 模型，模型既可以直接指定，也可以引用用户输入中添加的模型参数，便于在同一条工作流中按场景切换模型。提示词分为系统提示词与用户提示词两类，各有侧重：

- **系统提示词**：用于设定模型回答的角色或身份，例如“# 角色：HTTP 响应处理专家”。
- **用户提示词**：用于描述希望模型生成的具体输出，可引用前置节点的参数输出，如引用前置 HTTP 工具节点的返回结果 \{HTTP工具.result\}。

点击提示词右上角的 AI 图标还能根据主题自动生成系统提示词，生成结果可直接使用，也可调整主题后重新生成。

**历史聊天记录**用于控制当前问题与多少轮历史对话一起送给大模型，例如设置为 1 时，当前问题和上一次对话内容会一并输入。上下文来源分为两种：

- 选择【**节点**】时，以上游 AI 对话节点的提示词与返回内容作为上下文。
- 选择【**工作流**】时，则以对话框中用户输入的问题和最终回复作为上下文。

**视觉**功能让节点支持多模态输入，用户可以在对话中同时传入文本、图片等内容，模型会综合这些信息进行理解与回答。该功能默认关闭，节点仅按纯文本大模型逻辑运行；开启后支持上传图片与视频素材，节点切换为多模态模型执行逻辑。需要注意，若所选模型不支持多模态能力，流程执行时会报错，因此要确认选用了支持多模态的大模型。

**技能**配置使智能体能够自动调用 MCP、工具、Skills 与其他智能体，并可通过【**输出执行过程**】决定是否在对话中展示技能调用过程。四类技能的接入方式各不相同：

- **MCP**：支持添加多个服务，可通过引用 MCP 或自定义 MCP Server Config 两种方式接入，大模型会根据提示词内容主动调用合适的工具。
- **工具**：可从共享工具与全部工具中勾选，系统会把工具能力封装为 MCP 服务并对接模型，由 AI 根据对话上下文智能判断是否调用。
- **Skills**：能根据用户提问意图自主分析需求并匹配适配技能，自动触发执行。
- **智能体**：可将其他已发布的智能体作为子能力引入，直接复用其问答结果。

**输出思考**用于控制是否在对话中展示模型的思考过程，默认的开始与结束标签为 `&lt;think&gt;`、`&lt;/think&gt;`；返回内容用于决定是否在对话中显示该节点返回的内容。

**参数输出**：可以选择是否显示异常捕获参数。

- **回答内容 \{answer\}**：根据角色、提示词等内容大语言模型返回的内容。 
- **思考过程 \{reasoning_content\}**：AI 模型的思考过程。
- **历史聊天记录 \{history_message\}**：根据设置的历史聊天记录次数，输出相应历史聊天记录。
- **异常信息 \{exception_message\}**：支持为异常分支配置专属执行流程，如自动重试、默认值兜底。

**注意**：MCP 工具的调用需要大语言模型支持函数调用，如果大语言模型不支持，则配置无效。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_211_ai_chat.png" alt="图 1  AI 对话" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  AI 对话</div>


提示词是在每次对话开始时固定注入的上下文指令，用于为模型确立身份、语气、知识边界及输出格式等前置规则，从而确保回复精准、风格一致且可控。

- **变量支持**：如 \{data\} 自动插入知识库片段，\{question\} 引用用户问题，实现精准、可控、低幻觉的智能回复。

AI 对话节点支持基于用户输入的主题内容，自动生成高质量、结构完整的系统提示词，辅助用户快速构建适用于当前场景的提示文本。生成结果可选择【**替换**】覆盖当前提示词，也可以【**重新生成**】或调整主题后再次生成。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_212_prompt_generate.png" alt="图 2  生成提示词" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  生成提示词</div>


技能中的 MCP 支持两种配置方式，选择【**引用 MCP**】时，直接从已添加的 MCP 服务中选择工具：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_213_mcp_reference.png" alt="图 3  引用 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  引用 MCP</div>

选择【**自定义**】时，需以 JSON 格式填写 MCP 服务配置，仅支持 SSE、Streamable HTTP 两种调用方式：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_214_mcp_custom.png" alt="图 4  自定义 MCP" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  自定义 MCP</div>

技能中的【**工具**】支持从共享工具与全部工具中勾选，勾选后系统自动将工具能力封装为 MCP 服务对接模型：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_215_skill_tool.png" alt="图 5  添加工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加工具</div>

技能中的【**Skills**】用于引用已安装的技能，模型会根据提问意图自动匹配并触发执行：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_216_skill_skills.png" alt="图 6  添加 Skills" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  添加 Skills</div>

技能中的【**智能体**】可将其他已发布的智能体作为子能力引入，直接复用其问答结果：

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_217_skill_agent.png" alt="图 7  添加智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  添加智能体</div>

## 3 LLM


**节点说明**：直接调用大语言模型完成一次推理，不携带对话角色与多轮上下文逻辑，适合在流程中做纯文本处理，如摘要、改写、分类、结构化输出等。

**节点设置**：

- **AI 模型**：大语言模型的名称以及参数控制。
- **系统提示词**：大语言模型回答的角色或身份设定。
- **用户提示词**：引导模型生成特定输出的详细描述。
- **上下文**：可引用前置节点的输出作为模型输入。
- **工具声明**：可为模型声明可调用的工具。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **回答内容 \{content\}**：模型返回的内容。
- **思考过程 \{reasoning_content\}**：模型的思考过程。
- 思考标记 \{reasoning_key\}、拒绝内容 \{refusal\}、是否拒答 \{is_refusal\}、Token 用量 \{usage\}、工具调用 \{tool_calls\}、结束原因 \{finish_reason\} 等结构化信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_258_llm_node.png" alt="图 8  LLM" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  LLM</div>

## 4 意图分类


**节点说明**：根据输入进行意图的分类识别。

**节点设置**：

- **AI 模型**：大语言模型的名称以及参数控制。
- **输入**：待进行意图识别的内容，一般为【**开始**】节点的用户问题。
- **历史聊天记录**：在当前对话中有关联的历史会话内容。例如，历史聊天记录为 1，表示当前问题以及上一次的对话内容一起输送给大模型。
- **意图分类**：每个意图分类的名称，可添加多个分类，最后一个分类默认为「其他」。

**参数输出**：

- **分类 \{category\}**：根据意图分类的类型，返回分类名称。 
- **理由 \{reason\}**：判断意图分类的理由。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_218_intent.png" alt="图 9  意图分类" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  意图分类</div>

## 5 文本转语音


**节点说明**：将文本转换为音频。

**节点设置**：

- **语音合成模型**：选择可用语音合成模型的名称。
- **文本内容**：选择待合成的文本内容，一般引用前置节点的回答内容。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **结果 \{result\}**：将文本转成的音频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_219_tts.png" alt="图 10  文本转语音" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  文本转语音</div>

## 6 语音转文本


**节点说明**：将音频文件转换为文本。

**节点设置**：

- **语音识别模型**：选择语音识别模型的名称。
- **语音文件**：即上传的音频文件，支持引用【**开始**】节点上传的音频，支持的格式包括：mp3、wav、ogg、aac。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **结果 \{result\}**：语音转换后的文本内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_220_asr.png" alt="图 11  语音转文本" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  语音转文本</div>

## 7 图片生成


**节点说明**：根据文本描述生成对应的图片。

**节点设置**：

- **图片生成模型**：图片生成模型名称。
- **提示词（正向）**：引导模型生成积极、建设性输出的文字输入。
- **提示词（负向）**：不应该包含在生成输出中的元素、主题或特征的描述。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **AI 回答内容 \{answer\}**：即图片生成模型根据文本输入生成的图片。
- **图片 \{image\}**：生成图片的详细信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_221_image_gen.png" alt="图 12  图片生成" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  图片生成</div>

## 8 图片理解


**节点说明**：对用户上传的图片文件进行分析和理解。

**节点设置**：

- **视觉模型**：图片理解模型名称。
- **系统提示词**：回答的角色或身份设定。
- **用户提示词**：引导模型生成特定输出的详细描述。
- **历史聊天记录**：在当前对话中有关联的历史会话内容。
    
    - **选择节点**：会使用当前图片理解节点的提示词信息和节点返回的内容作为上下文；
    - **选择工作流**：会使用对话框中用户输入的问题和最终回复的内容作为上下文。

- **图片**：待理解和分析的图片，可以选择用户上传的图片文件或 URL 地址。
- **输出思考**：是否输出模型思考过程。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **AI 回答内容\{answer\}**：根据上传的图片以及角色、提示词等信息图片理解模型返回的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_222_image_understand.png" alt="图 13  图片理解" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  图片理解</div>

## 9 文生视频


**节点说明**：根据文本描述生成对应的视频。

**节点设置**：

- **文生视频模型**：选择文生视频模型名称。
- **提示词（正向）**：引导模型生成积极、建设性输出的文字输入。
- **提示词（负向）**：不应该包含在生成输出中的元素、主题或特征的描述。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **视频 \{video\}**：根据文本生成的视频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_223_text2video.png" alt="图 14  文生视频" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  文生视频</div>

## 10 图生视频


**节点说明**：根据图片生成对应的视频。

**节点设置**：

- **图生视频模型**：选择图生视频模型名称。
- **提示词（正向）**：引导模型生成积极、建设性输出的文字输入。
- **提示词（负向）**：不应该包含在生成输出中的元素、主题或特征的描述。
- **首帧图片**：必填，待生成视频的图片，可以选择用户上传的图片文件或 URL 地址。
- **尾帧图片**：非必填，图生视频尾帧的图片，可以规范视频的生成。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **视频 \{video\}**：根据图片生成的视频内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_224_image2video.png" alt="图 15  图生视频" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  图生视频</div>

## 11 视频理解


**节点说明**：对用户上传的视频文件进行分析和理解。

**节点设置**：

- **视觉模型**：视觉模型名称。
- **系统提示词**：大语言模型回答的角色或身份设定。
- **用户提示词**：引导模型生成特定输出的详细描述。提示词可以引用前置节点的参数输出，如可以引用前置知识库检索的检索结果和开始节点的问题变量。
- **历史聊天记录**：在当前对话中有关联的历史会话内容。
    
    - **选择节点**：会使用当前视频理解节点的提示词信息和节点返回的内容作为上下文；
    - **选择工作流**：会使用对话框中用户输入的问题和最终回复的内容作为上下文。

- **视频**：待理解和分析的视频，可以选择用户上传的视频文件或 URL 地址。
- **输出思考**：是否输出模型思考过程。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **AI 回答内容\{answer\}**：根据上传的视频以及角色、提示词等信息视觉模型返回的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_225_video_understand.png" alt="图 16  视频理解" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  视频理解</div>

## 12 问题改写


**节点说明**：根据当前会话的历史聊天记录，以及在节点设置的大语言模型和提示词，对当前问题进行智能改写与优化。

**节点设置**：

- **AI 模型**：大语言模型的名称以及参数控制。
- **系统提示词**：大语言模型回答的角色或身份设定，默认内置问题优化提示词。
- **用户提示词**：引导模型生成特定输出的详细描述。
- **历史聊天记录**：在当前对话中有关联的历史会话内容。例如，历史聊天记录为 1，表示当前问题以及上一次的对话内容一起输送给大模型。
- **返回内容**：是否在对话中显示该节点返回的内容。

**参数输出**：

- **问题优化结果 \{answer\}**：通过大模型优化后的问题。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_226_question_rewrite.png" alt="图 17  问题改写" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  问题改写</div>
