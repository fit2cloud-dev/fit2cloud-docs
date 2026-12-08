---
title: 问题
---


MaxKB 知识库管理权限用户可以收集用户可能提出的相关问题，创建问题并关联知识库文档中的内容，维护知识库常见问题列表，以提高问答的准确度。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/problem_list.png" alt="图 1  问题列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  问题列表</div>

## 1 创建问题


在问题列表页面单击 **创建问题**，打开创建问题对话框，在输入框中逐行填写问题，每行将作为一条独立的问题保存。填写完成后单击 **创建** 即可完成添加。
<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.45)"}} src="/img/maxkb/dataset/create_problem.png" alt="图 2  创建问题" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  创建问题</div>

## 2 关联分段


单击问题操作列的 **关联分段** 按钮，问题添加完成后，可以与文档中的分段进行关联，当用户提问时会优先匹配问题库来查询相关的分段，从而提升回答的准确性。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.45)"}} src="/img/maxkb/dataset/problem_segmentation.png" alt="图 3  问题关联分段" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  问题关联分段</div>

## 3 问题详情


在问题列表中单击相关问题，打开问题详情面板，查看该问题关联的原始分段内容。面板中展示问题文本与对应的分段内容，可对分段内容进行修改，也可单击 **取消关联** 解除当前问题与分段的关联关系；关联多个分段时，可通过 **上一个**、 **下一个** 切换查看。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/problem_detail.png" alt="图 4  问题详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  问题详情</div>

## 4 删除问题


问题支持单个或批量删除。单击问题行操作列的删除图标可删除单条问题；勾选多条问题后，页面底部会显示已选数量，单击 **删除** 即可批量移除。删除后，该问题将不再出现在关联分段中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/problem_del.png" alt="图 5  问题删除" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  问题删除</div>
