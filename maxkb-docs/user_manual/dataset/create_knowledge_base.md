---
title: 创建知识库
---

## 1 创建知识库

打开 **知识库** 页面，页面右上角的 **创建** 是统一的新建入口，单击后在下拉菜单中选择 **创建知识库**，即可进入创建知识库页面。该页面首先要求选择知识库类型，不同类型对应不同的数据来源和后续配置项：离线文件选择通用型，在线站点选择 Web 站点，飞书云文档选择飞书，需要自定义数据处理流程则选择工作流知识库。   
知识库类型：

- 通用型知识库：对离线文档上传管理，支持的文本文档格式包括 Markdown、TXT、PDF、DOCX、HTML，以及 Excel、CSV 格式的 QA 问答对。  
- Web 站点知识库：用于获取在线静态文本数据管理，输入 Web 根地址后自动同步根地址及子级地址的文本数据。
- 飞书知识库：支持对接飞书的云文档和表格文档，将飞书文档内容导入到 MaxKB 中进行管理。
- 工作流知识库：允许用户通过拖拽节点的方式自主编排从不同数据源到知识库写入的全流程，满足企业个性化知识管理需求。

此外，**导入知识库** 是 **创建** 下拉菜单中的另一入口，不属于上述四种类型。它支持将其他环境导出的知识库文件导入当前环境，用于跨环境迁移或备份恢复；导入后需重新指定 **向量模型** 并保存，**名称** 与 **描述** 沿用导出时的内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/create-knowledge-type.png" alt="图 1  创建知识库类型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建知识库类型</div>

### 1.1 通用型知识库

选择知识库类型为通用型，输入知识库名称、知识库描述，选择向量模型。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/create-general-knowledge-base.png" alt="图 2  创建通用知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建通用知识库</div>

创建知识库后，支持新建文档和上传离线文档。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/upload-document.png" alt="图 3  上传文档" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  上传文档</div>

离线文档通过拖拽或选择文件方式进行上传。 上传文档要求：

- 文本文件：TXT、Markdown 、PDF、DOCX、HTML、XLS、XLSX、CSV、ZIP；
- 表格：XLS、XLSX、CSV、ZIP；
- QA 问答对：XLS、XLSX、CSV、ZIP；  


**特别提醒** ：
- 默认每次最多上传 50 个文件，每个文件不超过 100 MB，可配置，上传文件数量最多为 1000，单个文档最大 1000 MB；
- 支持选择文件夹，上传文件夹下符合要求的文件。
- ZIP 文件包括两种形式：
  - Markdown 文档 + 图片文件，MarkDown 文档中引入对应的图片，并将两者打包在 ZIP 中。
  - XLS/XLSX 文件 + 图片文件，XLS/XLSX 文件中引入对应的图片，并将两者打包在 ZIP 中。


**文本文件上传**

选择文件后，上传区会显示文件名、大小与上传状态；全部成功后单击 **下一步**，继续配置文档处理策略。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/upload-text-file.png" alt="图 4  上传文本文件" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  上传文本文件</div>


:::warning[注意]
只有文本文件支持文档处理策略
:::

文档处理策略：

- **选择分段规则**，支持智能分段以及高级分段两种方式：
  - 智能分段：按照 Markdown 格式进行逐级下钻式分段（最多支持 6 级标题），每段最大字符数为 4096 个；
  - 高级分段：支持自定义设置分段标识符、分段长度及自动清洗。分段标识还支持使用正则表达式处理复杂结构文档。
- **视觉增强（图片处理）** ​：开启后系统识别文档中的图片并交给视觉模型或工具处理，把返回内容写入图片描述，使图片里的信息也能被分段、检索和问答使用。
- **分段标题设置为问题索引（索引增强）** ​：开启后自动把每个分段的标题登记为该分段的关联问题，用户提问时优先匹配关联问题再映射到分段，提高检索命中率。
- **分段预览**：根据分段规则和设置，查看分段效果。


<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/document-segmentation.png" alt="图 5  文档分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  文档分段</div>

选择 **高级分段** 后，可指定 **分段标识**、**分段长度** 与 **子块长度**，并开启 **自动清洗** 去除重复多余符号、空行与制表符。配置完成后可 **生成预览** 或直接 **开始导入**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/advanced-segmentation.png" alt="图 6  高级分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  高级分段</div>

导入前通过 **生成预览** 查看切分结果。预览按分段列出每段正文，并显示分段总数与字符数；可逐段编辑或删除，确认无误后再单击 **开始导入**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/segment-preview.png" alt="图 7  分段预览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  分段预览</div>


**表格文件上传** 

表格文件上传成功后点击开始导入即可。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/upload-table-file.png" alt="图 8  上传表格文件" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  上传表格文件</div>


**QA 问答对上传**

QA 问答对上传成功后同样点击开始导入。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/upload-qa-pair.png" alt="图 9  上传问答对" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  上传问答对</div>


导入完成后返回 **文档** 列表，**文件状态** 列显示各文档的处理结果，**启用状态** 列显示文档是否已启用；列表同时给出字符数与分段数，便于确认解析结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/display-file-status.png" alt="图 10  显示文件状态" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  显示文件状态</div>

点击对应的文件可查看分段结果，**表格** 按"每条记录=一个分段"自动切；**问答对** 按模板每条问答自动切；两者都按 sheet 拆成文档，都不需要手动设分段参数。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/table-segmentation-result.png" alt="图 11  表格分段结果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  表格分段结果</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/qa-pair-segmentation-result.png" alt="图 12  问答对分段结果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  问答对分段结果</div>


对于 **文本文件** 导入后可打开 **分段详情** 查看单个分段的正文，并在 **关联问题** 面板补充用户可能使用的提问表述，例如将分段标题添加为关联问题。详情底部同时记录该分段的 **召回次数** 与 **最后一次召回时间**，便于了解分段被检索命中的情况。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/set-title-as-related-question.png" alt="图 13  设置标题为关联问题" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  设置标题为关联问题</div>


### 1.2 Web 站点知识库

选择创建知识库类型为 Web 站点，输入知识库名称、知识库描述，选择向量模型并输入 Web 根地址。

- Web 根地址：为在线静态网页站点的根节点地址，系统会自动获取 Web 根地址及子级地址的数据资料。以 MaxKB V2 在线文档为例，可在 Web 根地址为：https://docs.fit2cloud.com/maxkb/
- 选择器：针对 Web 页面的数据可以设置定获取某个div内的数据，默认获取 body 数据。如MaxKB在线文档仅获取中间正文部分，可以右键检查网页，定位到中间内容区域，确认正文由 article 元素承载，则 选择器 输入为：article。
- 文档处理策略：可参考图 5
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/create-web-knowledge-base.png" alt="图 14  创建 Web 知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  创建 Web 知识库</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/maxkb-site-data-extraction-preview.png" alt="图 15  MaxKB 站点数据抽取预览" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  MaxKB 站点数据抽取预览</div>

抓取完成后，站点页面按配置的规则生成文档并显示在 **文档** 列表中，可查看 **文件状态**、**启用状态**、**字符数**、**分段** 与 **标签**。来源站点内容变化后，可在该页面执行同步以保持知识库与站点一致（参见 [同步 Web 知识库](knowledge_base_operation.md#11-同步-web-知识库)）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/web-site-knowledge-base-document-list.png" alt="图 16  Web 站点知识库文档列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  Web 站点知识库文档列表</div>

### 1.3 飞书知识库

支持通过飞书文档构建知识库，目前支持飞书的云文档和表格文档。  
注意：对飞书文档的支持是通过飞书机器人并配置对应的文档权限实现，并在群组中通过将机器人设置为协作者。

#### 1.3.1 创建应用

首先在 [飞书开发平台](https://open.feishu.cn/app/)的 **企业自建应用** 中，点击 **创建企业自建应用** ，填写应用信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_create_app.png" alt="图 17  飞书创建" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  飞书创建</div>

#### 1.3.2 添加权限

打开 **权限管理** ，复制下面的权限配置并粘贴到 **API权限-权限配置** 输入框，全选筛选出来的权限项，点击 **确认开通权限** 。

`docs:document:export,docx:document:readonly,drive:drive,space:document:retrieve`

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_doc_access.png" alt="图 18  飞书文档权限" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  飞书文档权限</div>

#### 1.3.3 获取必要信息

获取APP ID、APP Secret和 Folder Token。
进入创建好的飞书应用，打开 **凭证与基础信息** 页面，获取APP ID和APP Secret。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_app_info.png" alt="图 19  飞书应用信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  飞书应用信息</div>

#### 1.3.4 应用发布

点击 **创建版本** ，填写版本信息后，点击 **保存** ，待管理员审核后进行群组设置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_app_release.png" alt="图 20  飞书应用发布" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 20  飞书应用发布</div>

#### 1.3.5 添加协作者

在飞书文档的文件夹中，添加对应的协作者。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_add_collaborator.png" alt="图 21  添加协作者" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 21  添加协作者</div>


#### 1.3.6 创建飞书文档知识库

在创建知识库时，知识库类型选择为 **飞书** ，并配置相应参数：

- App ID：飞书应用唯一标识。
- App Secret：飞书应用凭证。
- Folder Token：是飞书云空间中每个文件夹的唯一标识，用于区分和操作特定的文件夹飞书中的文件夹。选中文件夹，在链接信息中即可获取。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_folder.png" alt="图 22  飞书文件夹" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 22  飞书文件夹</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_kb_create.png" alt="图 23  飞书知识库创建" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 23  飞书知识库创建</div>

在飞书知识库中，点击 **导入文档** ，选择飞书文件夹下面需要上传的文档，点击开始导入，即可以将飞书文档导入到 MaxKB 中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_doc_select.png" alt="图 24  飞书文档可选列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 24  飞书文档可选列表</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/feishu_doc_import.png" alt="图 25  飞书文档选中导入" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 25  飞书文档选中导入</div>

### 1.4 工作流知识库

工作流知识库支持通过节点拖拽方式自主编排从数据源到知识库写入的全流程，适配企业个性化知识管理需求。选择知识库类型为 **工作流知识库**，填写 **名称**、**描述**，并选择 **向量模型**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/create-workflow-knowledge-base.png" alt="图 26  创建工作流知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 26  创建工作流知识库</div>

#### 1.4.1 工作流编排

知识库工作流编排的基本流程为 **数据源 -> 文档解析 -> 文档分段 -> 知识库写入**，各节点可拖拽组合，并按业务需要调整节点参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/set-up-workflow-knowledge-base.png" alt="图 27  设置工作流知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 27  设置工作流知识库</div>

**数据源**：工作流起始节点，负责获取原始数据。按规范开发数据源工具即可接入工作流，无需等待系统版本更新。内置数据源支持 **本地文件** 与 **Web 站点**，也可通过工具扩展接入其他企业级数据源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/data-source.png" alt="图 28  数据源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 28  数据源</div>

**文档解析**：将原始数据转换为纯文本或结构化文本。系统支持 TXT、Markdown、DOCX、XLSX、CSV、PDF、ZIP 等主流格式自动解析，也可通过工具介入 OCR、MinerU 等专业解析工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/document-content-extraction.png" alt="图 29  文档内容提取" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 29  文档内容提取</div>

**文档分段**：按语义或规则将长文本切分为可检索单元，支持分段入库、不分段入库与引用第三方分段工具。分段入库包含智能分段、高级分段与 **QA 问答对** 分段；删除 **文档分段** 节点即可实现不分段入库。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/workflow-document-segmentation.png" alt="图 30  文档分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 30  文档分段</div>

**知识库写入**：工作流终结节点，完成数据持久化与向量化。经过文档解析、文档分段等节点后，内容将自动写入知识库并执行向量化操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-base-write.png" alt="图 31  知识库写入" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 31  知识库写入</div>

#### 1.4.2 调试发布

编排完成后，单击 **调试**，系统将按流程执行工作流。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/debug.png" alt="图 32  调试" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 32  调试</div>

在 **执行详情** 中可查看各节点运行状态，例如数据源是否成功获取文档、解析工具是否正常提取内容、分段结果是否符合预期、写入是否成功。调试无误后单击 **发布**，使工作流正式生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/execution-details.png" alt="图 33  执行详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 33  执行详情</div>

#### 1.4.3 导入文档

工作流发布后，可在文档列表中执行 **导入文档**，该操作与工作流页面的 **调试** 功能一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/import-document.png" alt="图 34  导入文档" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 34  导入文档</div>

### 1.5 导入知识库

支持将其他环境导出的知识库导入当前环境，点击右上角 **创建** 下拉按钮，选择 **导入知识库**，在打开的文件选择框中选择需要导入的知识库文件，单击 **打开**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/select-knowledge-base-file.png" alt="图 35  选择知识库文件" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 35  选择知识库文件</div>

导入的知识库需要重新指定 **向量模型**。导入后进入该知识库的 **设置** 页面，**名称** 与 **描述** 沿用导出时的内容，可按需修改；在 **向量模型** 下拉框中选择合适的模型，单击 **保存**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/select-vector-model.png" alt="图 36  选择向量模型" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 36  选择向量模型</div>

保存后返回 **全部知识库** 列表，新增的知识库显示在列表中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-base-import-success.png" alt="图 37  知识库导入成功" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 37  知识库导入成功</div>
