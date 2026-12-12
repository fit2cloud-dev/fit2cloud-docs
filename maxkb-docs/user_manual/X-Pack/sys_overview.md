---
title: 系统概述
description: 介绍 MaxKB 系统概述页的工作空间筛选、资源统计、运行监控与排行榜 TOP5，并汇总各管理页面的入口。
---

## 1 功能概述

系统管理是 MaxKB 面向系统管理员的管理入口，用于跨工作空间汇总资源与运行数据，并维护身份与权限、资源、共享资源、对话端、系统设置与操作日志。

概览页为系统管理首页，包含【资源】【监控】【排行榜 TOP5】三个区域，为**企业版（X-Pack）功能**，账号需具备系统首页查看权限。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px"}} src="/img/maxkb/system/system_overview.png" alt="图 1  系统概述页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  系统概述页面</div>

## 2 页面说明

页面顶部默认选中【全部工作空间】，切换后三个区域同时刷新，监控的智能体筛选重置为【全部智能体】。资源卡片仅作统计，不能单击跳转，资源维护在【资源管理】中完成。

监控与排行榜的时间范围相互独立，默认均为过去 7 天；监控中【活跃用户】右侧的红色数值为同期新增用户数。

排行榜按 Tokens 消耗与对话次数取前 5 名。单击卡片右上角【详情】可切换榜单类型、调整时间范围或按名称搜索；具备导出权限时，可用【导出】将当前筛选条件下的完整榜单导出为 Excel。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px"}} src="/img/maxkb/system/system_overview_ranking.png" alt="图 2  排行榜 TOP5" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  排行榜 TOP5</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px"}} src="/img/maxkb/system/system_overview_ranking_detail.png" alt="图 3  排行榜详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  排行榜详情</div>

概览页只做汇总，具体配置在左侧导航中完成：[身份与权限](/maxkb/user_manual/X-Pack/user/)、[资源管理](/maxkb/user_manual/X-Pack/resource_agent/)、[共享资源](/maxkb/user_manual/X-Pack/shared_resources/)、[对话端管理](/maxkb/user_manual/X-Pack/chat_user/)、[系统设置](/maxkb/user_manual/X-Pack/login_auth/)、[操作日志](/maxkb/user_manual/X-Pack/operation_log/)。
