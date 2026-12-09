---
title: 召回测试
---

在知识库左侧展开 **检索优化** 并选择 **召回测试**，进入召回测试页面。左侧导航用于切换知识库内的功能，右侧是召回测试的工作区：左半部分配置检索参数，右半部分展示查询结果。

## 1 测试准备

### 1.1 入口页面

页面右侧首先是 **检索参数** 区域，包含检索模式、相似度高于、召回分段数 TOP。测试内容输入框位于参数区下方，未输入内容时 **测试** 按钮不可用；输入后按钮才可点击。结果区在初始状态下显示空状态提示“召回的知识显示在这里”。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/recall_entry.png" alt="图 1  召回测试入口页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  召回测试入口页面</div>

### 1.2 检索参数

检索模式提供三种选择：

- **向量检索**：基于向量相似度检索，适合知识库数据量较大的场景。
- **全文检索**：基于文本相似度检索，适合知识库数据量较小的场景。
- **混合检索**：同时基于向量相似度和文本相似度检索，适合知识库数据量中等的场景。

**相似度高于** 用于控制召回门槛，进入页面时默认为 **0.600**；**召回分段数 TOP** 控制最多返回的分段数量，默认为 **5**。切换检索模式后，相似度高于会被重置，执行测试前需重新确认该值。

单击 **测试** 后，结果区会显示 **本次查询** 和 **查询结果**。每条召回结果以卡片形式展示序号、文本向量得分、内容表格和来源文档。

## 2 检索模式

图片查询仅支持向量检索或混合检索，全文检索不支持图片查询。

### 2.1 向量检索

选择 **向量检索**，保持相似度高于 **0.600**、召回分段数 TOP **5**，输入测试内容“折扣”并单击 **测试**。结果区显示 1 条召回结果，文本向量得分为 **0.777**，表格展示产品 SKU、列表价、最低折扣三列，来源文档为 **产品折扣说明.md**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/vector_search.png" alt="图 2  文本-向量检索页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  文本-向量检索页面</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/image_vector_search.png" alt="图 3  图片-向量检索页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  图片-向量检索页面</div>

### 2.2 全文检索

选择 **全文检索**，同样设置相似度高于 **0.600**、召回分段数 TOP **5**，输入“折扣”并测试。结果区显示“未召回相关知识，请调整检索参数内容”，说明该查询的匹配程度未达到当前阈值。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/full_text_search.png" alt="图 4  文本-全文检索页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  文本-全文检索页面</div>

若把相似度高于调低到 **0**，同一查询可召回 1 条结果，文本向量得分为 **0.231**。这说明全文检索本身能够匹配到内容，只是在 **0.600** 的阈值下被过滤掉了。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/full_text_low_threshold.png" alt="图 5  文本-全文检索低阈值结果" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  文本-全文检索低阈值结果</div>

### 2.3 混合检索

选择 **混合检索**，设置相似度高于 **0.600**、召回分段数 TOP **5**，输入“折扣”并测试。结果区显示 1 条召回结果，文本向量得分为 **0.868**，表格字段与向量检索一致，来源文档同为 **产品折扣说明.md**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/hybrid_search.png" alt="图 6  文本-混合检索页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  文本-混合检索页面</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/image_hybrid_search.png" alt="图 7  图片-混合检索页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  图片-混合检索页面</div>

## 3 结果对比

在测试内容“折扣”、相似度高于 **0.600**、召回分段数 TOP **5** 的条件下，三种模式的表现如下：

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  召回测试结果对比</div>

<div style={{display:"flex",justifyContent:"center"}}>
<table style={{borderCollapse:"collapse",width:"90%",fontSize:"14px"}}>
  <thead>
    <tr>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>检索模式</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>召回结果</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>文本向量得分</th>
      <th style={{textAlign:"center",verticalAlign:"middle"}}>说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>向量检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>1 条</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>0.777</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>召回来源为产品折扣说明.md</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>全文检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>0 条</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>-</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>匹配结果低于 0.600 阈值，未展示</td>
    </tr>
    <tr>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>混合检索</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>1 条</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>0.868</td>
      <td style={{textAlign:"center",verticalAlign:"middle"}}>召回来源为产品折扣说明.md</td>
    </tr>
  </tbody>
</table>
</div>
