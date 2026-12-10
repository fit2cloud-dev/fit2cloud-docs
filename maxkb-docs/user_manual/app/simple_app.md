---
title: 简易智能体
---


## 1 概述

简易智能体是通过表单方式配置的智能体，适合单轮问答、知识库检索和固定话术回复等标准场景。管理员只需填写模型、提示词、知识库与开场白等配置项即可完成搭建，无需编排工作流节点；与通过可视化画布搭建的高级智能体是两条并存的创建路径。

## 2 创建智能体

点击右上角【**创建**】下拉菜单中的【**简易智能体**】，在弹出的对话框中输入智能体名称与描述，点击【**创建**】，即可进入简易智能体设置页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_100_simple_create.png" alt="图 1  创建简易智能体" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建简易智能体</div>


## 3 基础设置

左侧为智能体设置项，右侧为调试预览界面。   

* **名称**：用户提问时对话框的标题和名字。    
* **描述**：对智能体场景及用途的描述。    
* **AI 模型**：在【**系统设置**】-【**模型管理**】中添加的大语言模型。
* **系统提示词**：大语言模型回答的角色或身份设定。
* **用户提示词**：引导模型生成特定输出的详细描述。提示词可以引用前置节点的参数输出，如可以引用前置知识库检索的检索结果和开始节点的问题变量。
* **历史聊天记录**：大模型提交当前会话中最后 N 条对话内容，如果为 0，则仅向大模型提交当前问题。
* **知识库**：关联知识库后，用户提问将在关联的知识库中检索分段。
* **开场白**：用户打开对话时，系统弹出的问候语。支持 Markdown 格式；[-]后的内容为快捷问题，一行一个。
* **技能**：支持调用 MCP、工具、Skills 和智能体，并可选择是否输出执行过程。
* **高级设置**：
    - **长期记忆**：开启后系统将自动从历史对话中提炼用户的偏好、背景、目标及规则约定等关键信息，按照用户维度持久化存储至数据库。支持按对话轮次或按时间周期触发记忆生成，后续可通过引用变量 \{memory\} 将当前用户的记忆内容注入系统提示词或对话上下文。
    - **输出思考**：对大语言模型的思考过程是否输出进行配置，可自定义思考过程的开始与结束标签。
    - **语音输入**：开启后将支持语音方式进行提问，需要语音识别模型支持。
    - **语音播放**：开启后可以通过语音进行播放回答，可以通过浏览器播放，也可以选择语音合成模型。

**智能体信息设置完成后，点击【**发布**】后，智能体设置才生效。**

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_101_simple_basic.png" alt="图 2  基础信息与模型设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  基础信息与模型设置</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_102_simple_prompt.png" alt="图 3  用户提示词与知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  用户提示词与知识库</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_103_simple_skill.png" alt="图 4  技能与高级设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  技能与高级设置</div>


## 4 提示词

提示词是在每次对话开始时固定注入的上下文指令，用于为模型确立身份、语气、知识边界及输出格式等前置规则，从而确保回复精准、风格一致且可控。

- **变量支持**：如 \{data\} 自动插入知识库片段，\{question\} 引用用户问题，实现精准、可控、低幻觉的智能回复。

- 典型配置示例
    - **角色锚定**：你是一位专业的数据分析专家，精通 MySQL数据库SQL语言，能够熟练运用 mcp-mysql 工具进行SQL验证和查询，还能使用 quickchart-server 工具绘制图表，并对相关数据进行深入分析和解释。
    - **输出格式**：请用 Markdown 表格呈现答案，并在末尾给出 20 字以内的总结。
    - **技能技能**：生成并验证SQL、绘制图表、数据的分析和解释
    - **风格语气**：保持亲切、简洁，避免使用专业术语。
    - **限制要求**：仅围绕与生成SQL、利用工具查询验证、生成图片以及数据的分析和解释相关的内容进行回答，拒绝回答不涉及这些内容的话题。

通过合理编排提示词，管理员可在不更换模型的前提下，实现多场景、多角色的快速切换，显著降低大模型幻觉风险并提升用户体验。

简易智能体的系统提示词支持基于用户输入的主题内容，自动生成高质量、结构完整的系统提示词，辅助用户快速构建适用于当前场景的提示文本。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_104_simple_gen_prompt.png" alt="图 5  生成系统提示词" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  生成系统提示词</div>


## 5 开场白

开场白兼具“自我介绍”与“操作提示”的双重作用，能够在零打扰的前提下，告诉用户“我是谁、能做什么、该怎么问”。合理设计的开场白可显著降低首次使用门槛，提升后续问答效率。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_105_opening_edit.png" alt="图 6  开场白内容编辑" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  开场白内容编辑</div>

开场白支持 Markdown，可插入粗体、链接、换行；`[-]` 开头的行会渲染为可点击的快捷问题。填写后右侧预览区实时呈现最终效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_106_opening_effect.png" alt="图 7  开场白效果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  开场白效果</div>

开场白还支持使用 &lt;html_rander&gt; 标签编写 HTML 代码，可实现大标题、分类标签、品牌配色等更丰富的视觉样式。其中 HTML 部分负责标题与分类标签的样式，快捷问题仍需使用 `[-]` 列表（一行一个），才会渲染为可点击的问题按钮。

使用 HTML 编写开场白后的效果可参考下图：

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto"}} src="/img/maxkb/app/v3_109_opening_html.png" alt="图 8  HTML 开场白效果参考" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  HTML 开场白效果参考</div>

可参考 [MaxKB 开场白参考模板（基于 HTML 编写）](https://kb.fit2cloud.com/?p=14db4420-5ed4-4e49-b500-c36c36883c2d)。


## 6 知识库检索

当用户提问后，系统优先在已关联的知识库中执行分段检索，随后将命中的内容注入提示词，再交由大模型生成答案。智能体设置时可以控制检索行为：

- 检索模式

    - **向量检索**：基于向量相似度，适合大数据量、语义匹配场景。
    - **全文检索**：基于文本相似度，适合小数据量、关键词匹配场景。
    - **混合检索**：同时启用向量 + 全文，兼顾精度与召回，适用于中等数据量。
- **相似度阈值**：仅返回高于设定分值（默认 0.600）的段落，过滤低相关结果。
- **召回分段数 TOP**：控制最多向大模型提交 N 条高相关段落，避免上下文过长。
- **最大引用字符数**：对入选段落再做字符截断，确保总长度不超过设定上限（默认 5000 字符）。
- **无引用知识库分段时**：可设置继续向 AI 提问，或指定统一回复，拒绝编造。
- **问题优化开关**：启用后，系统会先将用户问题改写为更利于检索的表述，再执行检索，提高命中率。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_107_retrieval_params.png" alt="图 9  检索参数设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  检索参数设置</div>


## 7 输出思考

**输出思考**：开启后，模型在生成最终答案前，会先输出一段置于标签内的推理过程，随后再给出正式回复。点击【**输出思考**】右侧的设置按钮，可自定义思考过程的开始与结束标签。

**注意**：部分模型只输出单标签，无法进行关闭控制，需对模型进行配置优化。如 DeepSeek-R1-Distill-Qwen-32B。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_108_think_tags.png" alt="图 10  思考过程标签设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  思考过程标签设置</div>
