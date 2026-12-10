---
title: 工作流
---

知识库工作流支持通过拖拽节点的方式自主编排从不同数据源到知识库写入的全流程，满足用户个性化知识管理需求。在知识库左侧选择 **工作流**，即可进入工作流页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/workflow-entry.png" alt="图 1  工作流入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工作流入口</div>

## 1 工作流转换

通用型知识库与 Web 站点知识库可转换为工作流知识库。转换后，可使用工具中的数据源和工具，通过拖拽节点自主编排知识库处理流程；新的处理方式将应用到后续导入的所有文档。

:::warning[注意]
转换后不可撤回。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/convert-general-knowledge-base.png" alt="图 2  通用知识库转换为工作流知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  通用知识库转换为工作流知识库</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/convert-web-knowledge-base.png" alt="图 3  Web 知识库转换为工作流知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  Web 知识库转换为工作流知识库</div>

## 2 编排调试

工作流知识库的基本流程为 **数据源 -> 文档解析 -> 文档分段 -> 知识库写入**，各节点可拖拽组合，并按业务需要调整节点参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/workflow-knowledge-base-canvas.png" alt="图 4  工作流知识库的工作流编排" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  工作流知识库的工作流编排</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/converted-knowledge-base-canvas.png" alt="图 5  通用知识库转换为工作流后的编排" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  通用知识库转换为工作流后的编排</div>

### 2.1 数据源

数据源为工作流起始节点，负责获取原始数据。内置数据源支持 **本地文件** 与 **Web 站点**，也可通过工具扩展接入其他企业级数据源。

<img style={{display:"block",margin:"16px auto",maxWidth:"400px",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/data-source-node.png" alt="图 6  数据源节点配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  数据源节点配置</div>

### 2.2 文档解析

文档解析将原始数据转换为纯文本或结构化文本，支持 TXT、Markdown、DOCX、XLSX、CSV、PDF、ZIP 等主流格式，也可通过工具接入 OCR、MinerU 等专业解析工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/document-extraction-node.png" alt="图 7  文档解析节点配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  文档解析节点配置</div>

### 2.3 文档分段

文档分段按语义或规则将长文本切分为可检索单元，支持智能分段、高级分段与 **QA 问答对** 分段；删除 **文档分段** 节点即可实现不分段入库。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/document-segmentation-node.png" alt="图 8  文档分段节点配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  文档分段节点配置</div>

### 2.4 知识库写入

知识库写入为工作流终结节点，完成数据持久化与向量化。经过文档解析、文档分段等节点后，内容将自动写入知识库并执行向量化操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"500px",maxHeight:"400px",width:"auto",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/knowledge-base-write-node.png" alt="图 9  知识库写入节点配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  知识库写入节点配置</div>

### 2.5 调试与发布

编排完成后，单击 **调试**，系统将按流程执行工作流。在 **执行详情** 中可查看各节点运行状态，确认数据源获取、文档解析、分段结果与写入均符合预期后，单击 **发布** 使工作流正式生效。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/debug-dialog.png" alt="图 10  调试对话框" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  调试对话框</div>
