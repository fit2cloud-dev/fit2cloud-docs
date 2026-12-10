---
title: 对话日志
---


## 1 概述

对话日志记录了所有用户会话中的问答详情，包括用户对 AI 回答的反馈信息，维护人员可以通过查看对话日志详情并参考用户反馈进一步修正答案。

在对话日志页面，支持按时间范围（过去 7 天、30 天、90 天、过去半年或自定义）筛选，并可按照摘要或用户反馈进行搜索。页面还提供导出、清除策略等操作入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_30_log_list.png" alt="图 1  对话日志列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  对话日志列表</div>

## 2 日志详情


日志详情展示每个用户真实的问答场景。点击日志列表中的摘要，可查看该次对话的详细内容，包括用户提问、AI 回答的依据（引用的知识库内容）、补充说明，以及知识来源、执行详情、Tokens 消耗等信息。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_31_log_detail.png" alt="图 2  对话日志详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  对话日志详情</div>

## 3 清除策略


点击【**清除策略**】，可设置对话记录与对话上传附件的保留天数。设置后系统将创建自动清除任务，按设定天数清理过期数据。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_33_log_clear.png" alt="图 3  日志清除策略" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  日志清除策略</div>

## 4 日志导出


在对话日志页面点击【**导出**】，可将筛选后的对话日志导出，便于离线查看详细的对话情况。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_35_log_export.png" alt="图 4  日志导出" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  日志导出</div>
