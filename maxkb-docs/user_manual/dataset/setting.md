---
title: 设置
---

知识库设置用于配置知识库的基本信息、同步规则与文档处理策略。不同知识库类型支持的配置项有所不同。

## 1 基础设置

在知识库左侧菜单选择 **设置 > 基础设置**，可修改知识库的基本信息、向量模型以及 Web 根地址等配置。基础设置适用于各类知识库，其中 Web 根地址与选择器仅 Web 知识库需要填写。

- **名称**：知识库的名称，必填项。
- **描述**：知识库的说明信息，必填项。
- **向量模型**：用于对文档分段进行向量化处理的模型，必填项。更换模型后需重新执行向量化，使变更对检索生效。
- **知识库类型**：创建后不可更改，用于区分知识库的数据来源。可选通用型知识库、Web 站点知识库、飞书知识库与工作流知识库。
- **Web 根地址**：Web 知识库抓取的站点根节点地址，系统会自动获取该地址及其子级页面的文本数据。
- **选择器**：指定从 Web 页面中提取正文的元素范围，例如填写 `article` 表示只抓取 article 元素内的内容，未填写时默认获取 body 数据。
- **对话用户授权**：开启后，仅允许授权的对话用户检索当前知识库。

完成修改后单击 **保存**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/basic_settings.png" alt="图 1  基础设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  基础设置</div>

## 2 定时同步

定时同步仅工作流知识库与 Web 知识库支持。在知识库左侧菜单选择 **设置 > 定时同步**，页面包含 **同步设置** 与 **同步日志** 两个页签。在 **同步设置** 页签中配置定时同步规则，开启后系统将按设定周期自动同步知识库中的文档。

- **启用定时同步**：控制定时同步是否生效的开关。
- **同步周期**：设置自动同步的执行时间，可按每日等周期指定具体时刻。
- **同步方式**：定义来源变化与既有文档的处理策略，提供以下三种方式：
  - **增量同步**：跳过未更新的文档，更新有变化的文档，并清理来源中已不存在的文档。
  - **替换同步**：重新获取来源文档并替换匹配的文档，保留未匹配的旧文档。
  - **完整同步**：重新获取来源文档并重建该来源的文档，保留其他来源的文档。

配置完成后单击 **保存**。切换至 **同步日志** 页签可查看同步执行记录。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/sync_settings.png" alt="图 2  定时同步" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  定时同步</div>

## 3 文档处理策略

文档处理策略为 Web 知识库特有功能。在知识库左侧菜单选择 **设置 > 文档处理策略**，可配置分段规则、图片处理与索引增强，这些配置决定 Web 知识库抓取的文档如何被切分、补充描述并建立检索关联。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/document_processing_strategy.png" alt="图 3  文档处理策略" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  文档处理策略</div>
