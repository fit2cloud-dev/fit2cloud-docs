---
title: 知识库操作
---

## 1 知识库操作

MaxKB 知识库支持同步、重新向量化、生成问题、设置、分词索引、MCP服务配置、资源授权、查看关联资源、转移到、导出以及删除操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-more-menu.png" alt="图 1  知识库操作菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  知识库操作菜单</div>

### 1.1 同步 Web 知识库

当来源站点内容发生变化后，可通过同步使知识库与站点保持一致。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/web-doc-sync-menu.png" alt="图 2  Web 文档同步" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  Web 文档同步</div>


三种同步方式对来源变化与既有文档的处理策略不同，可按需选择：

- **增量同步**：跳过未更新的文档，更新有变化的文档，并清理来源中已不存在的文档。
- **替换同步**：重新获取来源文档并替换匹配的文档，保留未匹配的旧文档。
- **完整同步**：重新获取来源文档并重建该来源的文档，保留其他来源的文档。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/scheduled-sync.png" alt="图 3  同步方式" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  同步方式</div>

### 1.2 重新向量化

向量化将文档分段转换为向量，是知识库检索与问答的基础。更换向量模型或调整分段后，需要重新执行向量化，使变更对检索生效，该操作作用于整个知识库。页面提示 **提交成功**表示重新向量化完成。

:::warning[注意]
该操作无二次确认，选择后立即提交。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/vectorization.png" alt="图 4  向量化执行反馈" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  向量化执行反馈</div>

### 1.3 生成问题

通过 AI 模型（支持设置模型参数），根据提示词对文件内容总结生成对应的问题，并自动关联分段。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/generate-questions.png" alt="图 5  生成问题" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  生成问题</div>

### 1.4 分词索引

**分词索引** 用于使自定义术语库中的词汇在文档分词与检索阶段生效。自定义术语库配置完成后，需对知识库内已有文档重新执行该操作；操作提交后，页面顶部会显示 **提交成功** 提示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/word-segmentation-index.png" alt="图 6  分词索引" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  分词索引</div>

### 1.5 设置知识库

设置页用于调整知识库的基本信息与使用策略：**名称**、**描述** 与 **向量模型** 可修改；**知识库类型** 创建后不可更改，为只读展示；通用知识库还可配置 **每次上传最多文件数**、**上传的每个文档最大 (MB)** 与 **对话用户授权**。完成修改后单击 **保存**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-base-settings.png" alt="图 7  设置知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  设置知识库</div>

### 1.6 MCP服务配置

**MCP 服务配置** 用于将知识库接入支持 MCP 协议的外部客户端。配置弹窗提供一段 JSON 格式的连接信息：`knowledge` 为知识库标识，`url` 为 MCP 服务地址，`transport` 为传输方式（取值为 `streamable_http`），`headers` 中 `Authorization` 的取值为 `Bearer <CHAT_USER_API_KEY>`。将该配置填入支持 MCP 协议的客户端，即可按协议调用知识库的检索能力。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/mcp-service-configuration.png" alt="图 8  MCP服务配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  MCP服务配置</div>

### 1.7 资源授权

通过资源授权，可将知识库授予其他用户或用户组，并为其指定操作权限，便于多人协作使用同一知识库。

选择 **资源授权**后，打开授权对话框，可切换 **按用户组** 与 **按用户** 页签，或单击 **配置权限**。列表展示名称、用户组、成员数与操作权限，操作权限可选 **不授权**、**查看**、**管理** 或 **按用户角色**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/resource-authorization.png" alt="图 9  资源授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  资源授权</div>

### 1.8 查看关联资源

在知识库列表，点击知识库面板的 **查看关联资源** ，可查看该知识库关联资源情况，支持根据名称、创建者和类型进行搜索。

- 依赖：查看当前资源所依赖的其他资源（智能体、模型、知识库、工具）。
- 被依赖：查看当前资源被其他资源（智能体、模型、知识库、工具）依赖。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/related-resources.png" alt="图 10  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  查看关联资源</div>

### 1.9 转移到

知识库支持在文件夹之间移动，便于按业务或部门整理归类。知识库级操作为 **移动到**，文档级操作为 **迁移**。

在知识库卡片的更多菜单中选择 **移动到**，在弹窗中选择目标位置后单击 **确定**。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/move-to.png" alt="图 11  移动到" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  移动到</div>

### 1.10 导出文档 Excel/ZIP

可将知识库内的文档导出为 Excel 或 ZIP 文件，用于本地留存或迁移到其他环境。

在二级菜单中选择 **导出文档 Excel** 或 **导出文档 ZIP**，可将知识库内文档以对应格式导出。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/export-document-menu.png" alt="图 12  导出文档菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  导出文档菜单</div>

### 1.11 导出知识库

导出知识库会打包知识库的全部数据。删除或迁移前如需留存数据，可先执行本操作，删除操作参见 [1.12 删除知识库](#112-删除知识库)。

在更多菜单中选择 **导出 > 导出知识库**，导出整个知识库数据。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/export-knowledge-base.png" alt="图 13  导出知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  导出知识库</div>

### 1.12 删除知识库

删除知识库将移除其中全部文档与索引数据，且无法恢复。删除前建议先执行 [1.11 导出知识库](#111-导出知识库) 留存数据。

在更多菜单中选择 **删除**，确认框显示「是否删除知识库：`<知识库名称>`？删除后无法恢复，请谨慎操作。」单击 **删除** 完成删除，或单击 **取消** 放弃操作。

:::warning[警告]
删除后无法恢复，操作前请先执行 [1.11 导出知识库](#111-导出知识库) 留存数据。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/delete-knowledge-base.png" alt="图 14  删除知识库确认" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  删除知识库确认</div>
