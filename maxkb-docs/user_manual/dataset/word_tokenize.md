---
title: 自定义分词
---

## 1 功能概述

自定义分词功能允许管理员为知识库添加专业术语词典，避免专业术语在检索时被错误拆分，从而提升全文检索和混合检索的精准度与召回率。在知识库左侧展开 **检索优化** 并选择 **自定义分词**，即可进入自定义分词页面。页面以列表形式展示已添加的词语及其创建时间、更新时间，管理员可以根据业务需要随时补充和维护术语，让检索结果更贴合企业内部的表达方式。

## 2 功能价值

### 2.1 核心问题

在中文分词中，专业术语常常被错误拆分：

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  术语错误拆分示例</div>

<div style={{display:"flex",justifyContent:"center"}}>
<table style={{borderCollapse:"collapse",width:"90%",fontSize:"14px"}}>
  <thead>
    <tr>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>术语</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>错误拆分</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>正确处理</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>小米手机</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>小米、手机</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>小米手机（作为整体）</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>苹果手机</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>苹果、手机</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>苹果手机（作为整体）</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>人工智能</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>人工、智能</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>人工智能（作为整体）</td>
    </tr>
  </tbody>
</table>
</div>

通用分词器依据通用词库切分文本，像 **小米手机** 、 **苹果手机** 、**人工智能** 这样的完整术语会被拆成多个常见词。当用户以完整术语提问时，系统难以命中包含该术语的文档，回答的准确性和召回率都会受到影响。

### 2.2 应用价值

- **精准匹配**：确保专业术语作为完整单元进行检索，避免因分词切分造成的语义偏差。
- **召回率提升**：避免因术语拆分导致的漏检，让包含专业术语的文档更容易被检索到。
- **行业适配**：支持企业自定义行业术语词典，适配医疗、法律、制造等垂直领域的专有表达。

## 3 操作指南

### 3.1 创建词语

点击 **创建词语** 按钮，输入需要保留的专业术语，支持快速创建多个词语（一行一个）。在知识库左侧展开 **检索优化** 并选择 **自定义分词** 进入页面后，单击右上角的 **创建词语** 打开对话框，按行填写术语即可一次性提交多个词条；创建完成后，词语会显示在列表中，可继续重复操作补充其他术语。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 8px 24px rgba(16, 24, 40, 0.34)"}} src="/img/maxkb/dataset/create_word.png" alt="图 1  创建词语" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建词语</div>

### 3.2 执行分词索引

添加术语后，点击 **分词索引** 按钮，系统将重新生成文档的分词索引。执行前先勾选需要应用新词典的文档，再单击列表下方的 **分词索引** ；索引重建完成后，相关术语会作为完整词条参与检索。若后续继续新增或删除词语，需再次执行分词索引，使变更同步到检索结果中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/word_index.png" alt="图 2  执行分词索引" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  执行分词索引</div>

### 3.3 注意事项

- 自定义词语生效范围：仅对 **全文检索** 和 **混合检索** 生效，向量检索基于语义相似度，不受术语词典影响。
- 添加新术语后需重新执行分词索引才能生效，未重建索引的文档仍沿用旧的分词结果。
- 词语支持范围：建议使用纯中文术语，避免包含空格、特殊字符，以保证分词器能够准确识别。

## 4 技术原理

### 4.1 检索流程

用户提问 → 读取术语库 → 配置分词器 → 分词处理 → 匹配检索。系统在处理用户问题和知识库文档时都会加载自定义术语库，使术语以整体形式参与切分和匹配，从而减少因错误拆分带来的偏差。

### 4.2 适用检索模式

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 2  分词器适用检索模式说明</div>

<div style={{display:"flex",justifyContent:"center"}}>
<table style={{borderCollapse:"collapse",width:"90%",fontSize:"14px"}}>
  <thead>
    <tr>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>检索模式</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>是否生效</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>全文检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>✓</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>基于关键词匹配，使用分词器</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>混合检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>✓</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>全文检索部分使用分词器</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>向量检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>✗</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>基于语义相似度，不使用分词</td>
    </tr>
  </tbody>
</table>
</div>
