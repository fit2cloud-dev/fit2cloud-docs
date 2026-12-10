---
title: 知识库操作
---

## 1 知识库操作

MaxKB 知识库支持同步、重新向量化、生成问题、设置、分词索引、MCP服务配置、资源授权、查看关联资源、转移到、导出以及删除操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-more-menu.png" alt="图 1  知识库操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  知识库操作菜单</div>

### 1.1 同步 Web 知识库

同步用于让知识库跟随来源站点更新，避免继续使用已经过期的网页内容；选择不同的同步方式，可以在更新范围与保留既有文档之间取舍，使检索结果与站点现状保持一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/web-doc-sync-menu.png" alt="图 2  Web 文档同步" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  Web 文档同步</div>


三种同步方式对来源变化与既有文档的处理策略不同，可按需选择：

- **增量同步**：跳过未更新的文档，更新有变化的文档，并清理来源中已不存在的文档。
- **替换同步**：重新获取来源文档并替换匹配的文档，保留未匹配的旧文档。
- **完整同步**：重新获取来源文档并重建该来源的文档，保留其他来源的文档。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/scheduled-sync.png" alt="图 3  同步方式" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  同步方式</div>

### 1.2 重新向量化

向量化把文档分段转换为可检索的向量，是知识库检索与问答的基础。更换向量模型或调整分段后重新执行，可让变更真正作用于检索，避免继续使用旧向量而返回过时或不相关的结果。该操作以整个知识库为范围；页面提示 **提交成功** 表示重新向量化完成。

:::warning[注意]
该操作无二次确认，选择后立即提交。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/vectorization.png" alt="图 4  向量化执行反馈" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  向量化执行反馈</div>

### 1.3 生成问题

生成问题通过 AI 模型（支持设置模型参数）按提示词为分段生成用户可能提出的问题，并自动关联到对应分段，相当于为检索增加“问题侧”入口。用户提问时可先匹配相近问题再映射到分段，从而提升相似度检索的匹配度和命中率，缓解提问表述与文档原文对不上的问题。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/generate-questions.png" alt="图 5  生成问题" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  生成问题</div>

### 1.4 分词索引

**分词索引** 让自定义术语库中的词汇在文档分词与检索阶段按预期生效，避免专业术语被拆错，提升全文检索的召回准确度。自定义术语库配置完成后，需对知识库内已有文档重新执行该操作；操作提交后，页面顶部会显示 **提交成功** 提示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/word-segmentation-index.png" alt="图 6  分词索引" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  分词索引</div>

### 1.5 设置知识库

设置页用于集中调整知识库的基本信息、向量模型与上传策略，使知识库的展示、检索和存储行为符合实际使用需求。设置页中，**名称**、**描述** 与 **向量模型** 可修改；**知识库类型** 创建后不可更改，为只读展示；通用知识库还可配置 **每次上传最多文件数**、**上传的每个文档最大 (MB)** 与 **对话用户授权**。完成修改后单击 **保存**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-base-settings.png" alt="图 7  设置知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  设置知识库</div>

### 1.6 MCP服务配置

通过 MCP 服务配置，可将知识库的检索能力以 MCP 服务开放给外部客户端，让其他应用或智能体直接复用企业知识，无需重复建设知识库。配置弹窗提供一段 JSON 格式的连接信息：`knowledge` 为知识库标识，`url` 为 MCP 服务地址，`transport` 为传输方式（取值为 `streamable_http`），`headers` 中 `Authorization` 的取值为 `Bearer <CHAT_USER_API_KEY>`。将该配置填入支持 MCP 协议的客户端，即可按协议调用知识库的检索能力。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/mcp-service-configuration.png" alt="图 8  MCP服务配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  MCP服务配置</div>

### 1.7 资源授权

资源授权可按用户或用户组分配知识库的查看、管理权限，让需要的人能够协作使用同一知识库，同时避免未授权用户访问敏感知识。授权时可将知识库授予其他用户或用户组，并为其指定操作权限。

选择 **资源授权**后，打开授权对话框，可切换 **按用户组** 与 **按用户** 页签，或单击 **配置权限**。列表展示名称、用户组、成员数与操作权限，操作权限可选 **不授权**、**查看**、**管理** 或 **按用户角色**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/resource-authorization.png" alt="图 9  资源授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  资源授权</div>

### 1.8 查看关联资源

查看关联资源可梳理知识库与其他资源之间的依赖关系，在修改、迁移或删除前快速评估影响范围，避免误改或误删仍被引用的资源。在知识库列表，点击知识库面板的 **查看关联资源** ，可查看该知识库关联资源情况，支持根据名称、创建者和类型进行搜索。

- 依赖：查看当前资源所依赖的其他资源（智能体、模型、知识库、工具）。
- 被依赖：查看当前资源被其他资源（智能体、模型、知识库、工具）依赖。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/related-resources.png" alt="图 10  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  查看关联资源</div>

### 1.9 转移到

移动到可将知识库放入合适的文件夹，按业务或部门重新归类，便于查找和授权，同时不改变知识库内的文档与配置。知识库级操作为 **移动到**，文档级操作为 **迁移**。

在知识库菜单中选择 **移动到**，在弹窗中选择目标位置后单击 **确定**。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/move-to.png" alt="图 11  移动到" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  移动到</div>

### 1.10 导出文档 Excel/ZIP

导出文档可将知识库内的文档清单或原始文件保存到本地，便于盘点、归档、备份或迁移到其他环境，避免数据只能留在当前系统中。

在二级菜单中选择 **导出文档 Excel** 或 **导出文档 ZIP**，可将知识库内文档以对应格式导出。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/export-document-menu.png" alt="图 12  导出文档菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  导出文档菜单</div>

### 1.11 导出知识库

导出知识库会打包保存整个知识库的数据，用于备份、迁移或在其他环境恢复，降低删除、搬迁或环境切换时的数据丢失风险。删除或迁移前如需留存数据，可先执行本操作，删除操作参见 [1.12 删除知识库](#112-删除知识库)。


<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/export-knowledge-base.png" alt="图 13  导出知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  导出知识库</div>

### 1.12 删除知识库

删除知识库会移除其全部文档与索引数据，释放空间并清理无效资源。删除后无法恢复，删除前建议先执行 [1.11 导出知识库](#111-导出知识库) 留存数据。

在菜单中选择 **删除**，确认框显示「是否删除知识库：`<知识库名称>`？删除后无法恢复，请谨慎操作。」单击 **删除** 完成删除，或单击 **取消** 放弃操作。

:::warning[警告]
删除后无法恢复，操作前请先执行 [1.11 导出知识库](#111-导出知识库) 留存数据。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/delete-knowledge-base.png" alt="图 14  删除知识库确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  删除知识库确认</div>

### 1.13 其他操作

**模板中心**：可复用官方或社区沉淀的知识库工作流模板，只需配置模型、知识库等基础参数即可完成部署，减少从零编排的成本，加快典型业务场景落地。在工作流知识库中可直接从 **模板中心** 选择所需的知识库工作流；为丰富模板资源，MaxKB 邀请社区用户参照官方模板开发规范开发智能体或知识库工作流模板，提交至 [GitHub 官方仓库](https://github.com/1Panel-dev/MaxKB-toolstore)，审核通过后上架至模板中心供全体用户使用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/template-center.png" alt="图 15  模版中心" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  模版中心</div>

**导入/导出工作流**：支持在工作流知识库中导出与导入，让配置可以在环境之间迁移或备份；导出的文件后缀为 `.kbwf`，导入时选择相应后缀的文件即可复用整套编排。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/export-workflow.png" alt="图 16  导出工作流" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  导出工作流</div>

**执行记录**：留存每次导入文档的执行结果，可按发起人或状态搜索指定记录，便于定位失败原因并实现对导入操作的全链路追溯。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/execution-record.png" alt="图 17  执行记录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  执行记录</div>

**发布历史**：展示工作流的历次发布版本、发布时间与发布用户，便于对比变更并在出现问题时追溯配置来源。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/publish-history.png" alt="图 18  发布历史" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  发布历史</div>

**自动保存**：降低编辑过程中因忘记保存或意外中断造成的配置丢失风险。默认手动保存，也可开启自动保存；开启后每隔 1 分钟保存到本地，并在发布成功后将配置同步到后台数据库。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/auto-save.png" alt="图 19  自动保存" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  自动保存</div>
