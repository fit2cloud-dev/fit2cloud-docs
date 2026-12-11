---
title: 文档
---

MaxKB 知识库文档支持上传、同步、生成问题、迁移、导出、删除、启用/禁用以及分段管理等操作。登录控制台后，在左侧选择 **知识库**，进入目标知识库，再选择左侧 **文档** 打开文档列表。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/document_list_nf.png" alt="图 1  知识库文档列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  知识库文档列表</div>

## 1 文档处理
### 1.1 上传与导入文档

对于通用型知识库，点击 **上传文档** 进入上传文档页面，可以拖拽文件或选择文件/文件夹进行上传。
支持的文件格式包括：TXT、Markdown、PDF、DOCX、HTML、XLS、XLSX、CSV、ZIP。如果选择文件夹，将通过文件后缀进行自动过滤，每次最多上传 50 个文件，且单个文件不超过 100 MB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/upload_document_nf.png" alt="图 2  上传文档" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  上传文档</div>

对于 Web 站点知识库，点击 **导入文档** 打开对话框，输入文档链接 URL 地址和选择器，即可同步对应内容。导入前需确认站点地址可访问；选择器用于限定抓取范围，避免导入无关内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/import_web_dataset_nf.png" alt="图 3  导入Web知识库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  导入Web知识库</div>

### 1.2 同步文档

Web 站点知识库支持对选中文档进行同步操作。同步时会重新获取文档地址的文本数据，并增量更新文档分段，仅新增或发生变化的内容会被更新，未变化的分段保持不变。仅 Web 站点知识库支持同步。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/sync_document_nf.png" alt="图 4  同步文档" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  同步文档</div>

### 1.3 生成问题

选中文档，点击 **生成问题** 按钮或执行生成问题操作，将通过 AI 模型（支持设置模型参数），根据文件内容总结生成对应的问题，并自动关联。可在弹窗中设置模型与参数；生成后可在问题列表中查看、编辑或删除问题。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/generate_question_dialog_nf.png" alt="图 5  生成问题配置弹窗" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  生成问题配置弹窗</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/generated_questions_nf.png" alt="图 6  生成的问题列表页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  生成的问题列表页面</div>

### 1.4 迁移文档

选中文档，点击 **迁移** 按钮，将文档迁移到其它知识库。在弹窗中选择目标知识库和目标位置，确认后文档及其分段会一并迁移。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/migrate_document_nf.png" alt="图 7  迁移文档" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  迁移文档</div>

### 1.5 导出 Excel/ZIP

选中文档，支持单个文档导出 Excel/导出 Zip 操作，将文档下载到本地客户端。Excel 适合查看文档与分段信息，ZIP 适合备份原始内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/export_excel_zip_menu_nf.png" alt="图 8  文档操作菜单导出Excel与Zip" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  文档操作菜单导出Excel与Zip</div>

批量勾选文档，支持多个文档批量导出 Excel/导出 Zip 操作，将文档下载到本地客户端。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/batch_export_excel_zip_nf.png" alt="图 9  批量导出Excel 与Zip菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  批量导出Excel 与Zip菜单</div>

### 1.6 删除文档

选中文档，点击删除按钮或执行删除操作，对选中文档进行删除。删除后文档及其关联数据不可恢复，请在确认不再使用后执行。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/document_delete_nf.png" alt="图 10  文档删除" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  文档删除</div>

### 1.7 启用与禁用文档

在文档列表中的状态列，可对文档执行启用或禁用操作。文档禁用后，当用户提问时系统不会检索该文档下的分段内容，需要重新启用后系统才会检索。禁用不会删除文档数据，仅暂停检索；需要恢复时切换为启用即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/document_enable_disable_nf.png" alt="图 11  文档禁用与启用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  文档禁用与启用</div>

## 2 分段管理
导入文档后，系统根据分段规则进行分段操作。点击文档列表中的文档，进入文档分段管理页面，可启用/禁用分段、编辑、上方插入、迁移、移动位置、删除以及为分段添加关联问题。分段是知识检索的最小单位，分段质量会直接影响召回效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/segment_management_nf.png" alt="图 12  分段管理" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  分段管理</div>

### 2.1 添加分段

点击 **添加分段** ，弹出添加分段对话框，填写分段标题、分段内容（支持 Markdown 样式编辑分段内容）和关联问题，点击 **提交** 后则新增一个分段。

**建议：** 为了能准确匹配到分段，建议为分段设置关联问题，这样会优先匹配关联问题，然后再映射分段内容，从而提高匹配效率和准确度。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/add_segment_nf.png" alt="图 13  添加分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  添加分段</div>

### 2.2 编辑分段

点击分段面板，在分段详情页面对已分段的信息进行编辑和关联问题操作。可修改分段标题、内容和关联问题；调整后建议重新检查召回效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/edit_segment_nf.png" alt="图 14  编辑分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  编辑分段</div>

### 2.3 迁移分段

在分段面板中可以对选中分段迁移到其它知识库的文档中。选择目标知识库和目标文档后提交，分段会保留原有内容与关联问题。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/migrate_segment_nf.png" alt="图 15  迁移分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  迁移分段</div>

### 2.4 移动位置

在分段面板中可以对选中分段进行移动到头部、末尾、上移或下移操作。移动仅调整分段顺序，不改变分段内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/move_segment_position_nf.png" alt="图 16  移动位置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  移动位置</div>

### 2.5 删除分段

在分段面板中可以对选中分段进行删除。删除前请确认该分段不再被引用；删除后不可恢复。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/dataset/delete_segment_nf.png" alt="图 17  删除分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  删除分段</div>
