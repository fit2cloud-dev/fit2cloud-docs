---
title: 操作日志
description: 在 MaxKB 系统管理中筛选、搜索、导出操作日志，并设置日志保留天数。
---

## 1 功能概述

MaxKB 记录用户对知识库、模型、智能体、工具等资源的操作，系统管理员可在【系统管理 > 操作日志】中集中查看，用于安全审计与问题回溯。

- 按时间范围、操作菜单、工作空间、状态筛选日志。
- 按操作详情、操作用户、IP 地址搜索日志。
- 查看每条操作对应的 API 详情，导出日志并设置保留天数。

:::note[规则]
操作日志为专业版、企业版功能，社区版不显示【操作日志】菜单；账号还需具备操作日志的查看权限。
:::

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/operation_log_list.png" alt="图 1  操作日志列表" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  操作日志列表</div>

## 2 日志列表

日志默认按操作时间倒序排列，每页默认显示 20 条，可在分页区切换每页条数，列表字段如下。

- **操作菜单**：操作所属模块，例如知识库、智能体、工具、用户管理、系统 API Key。
- **操作详情**：具体动作及作用对象，例如发布智能体【示例智能体】、登录【admin】。
- **操作用户**：触发该次操作的账号。
- **工作空间**：操作所属的工作空间；登录等不属于具体工作空间的操作显示 `-`。
- **状态**：成功或失败，分别以绿色、红色圆点标识。
- **IP 地址**：发起操作的客户端 IP。
- **操作时间**：单击表头可在时间正序、倒序之间切换。
- **操作**：单击图标查看该次操作的 API 详情。

:::note[说明]
【工作空间】列及其筛选项仅企业版提供，专业版不显示该列。
:::

## 3 筛选与搜索

### 3.1 时间范围

页面右上角的时间选择器默认取【过去 7 天】，可切换为【过去 30 天】【过去 90 天】【过去半年】，或选择【自定义】后指定开始日期与结束日期。

### 3.2 表头筛选

单击表头的漏斗图标展开筛选面板，勾选后单击【确定】生效。

- **操作菜单**：多选，可勾选【全部】，选项由系统已有的操作记录动态生成。
- **工作空间**：多选，支持输入关键字过滤工作空间（企业版）。
- **状态**：全部、成功、失败，单选。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/operation_log_filter.png" alt="图 2  按操作菜单筛选操作日志" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  按操作菜单筛选操作日志</div>

### 3.3 关键字搜索

搜索框左侧可选择搜索字段，包括操作详情、操作用户、IP 地址。切换字段后输入关键字并回车，列表即按该字段模糊匹配。

## 4 查看 API 详情

单击某行【操作】列的图标，弹出【API 详情】窗口，展示该次操作对应的请求路径、查询参数与请求体，可据此定位调用的接口和传入参数。请求参数中的敏感字段以脱敏形式展示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/operation_log_api_detail.png" alt="图 3  操作日志的 API 详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  操作日志的 API 详情</div>

## 5 导出日志

单击右上角【导出】，将当前筛选条件下的日志导出为 `log.xlsx`，导出范围与列表中选定的时间范围、筛选条件一致。

:::note[说明]
需要导出全量日志时，先将时间范围调至覆盖全部记录的范围，再执行导出。
:::

## 6 清除策略

单击右上角【清除策略】，设置日志的保留天数：默认保留 180 天，可输入 1 至 100000 之间的整数，单击【确定】保存。保存后，超过保留天数的操作日志将被自动清除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/system/operation_log_clean_strategy.png" alt="图 4  操作日志清除策略" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  操作日志清除策略</div>

:::warning[风险]
日志清除后不可恢复，缩短保留天数前请先导出需要留存的日志。
:::
