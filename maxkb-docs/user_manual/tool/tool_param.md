---
title: 工具操作
---

## 1 概述

工具创建完成后，日常维护均在工具页面的卡片上完成：将鼠标悬停在卡片上即可切换启用状态，通过【更多】菜单可执行编辑、复制、配置启动参数、资源授权、触发器、查看关联资源、查看执行记录、移动到、导出与删除等操作，也可进入批量选择模式或直接拖拽卡片调整归属。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_more_menu.png" alt="图 1  工具卡片【更多】菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工具卡片【更多】菜单</div>

:::note[说明]
工具处于【已禁用】状态时，引用了该工具的智能体或工作流再次执行会报错，调整状态前请先确认关联资源。
:::

## 2 配置启动参数

依赖外部服务凭证的工具（例如需要 API Key 的联网搜索工具）需先配置启动参数：在【更多】菜单中选择【启动参数】，按字段提示填写后保存。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_init_param.png" alt="图 2  配置启动参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  配置启动参数</div>

未配置启动参数时直接启用工具，系统会自动弹出该抽屉，底部按钮显示为【保存并启用】。

## 3 资源授权

在【更多】菜单中选择【资源授权】，可按用户组或按用户分配权限，支持不授权、查看、管理、按用户角色四种，单击【配置权限】保存后，被授权用户即可在工作空间中查看和使用该工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_auth.png" alt="图 3  资源授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  资源授权</div>

## 4 配置触发器

在【更多】菜单中选择【触发器】，可查看并管理该工具已关联的触发器。单击【添加】新建触发器，任务执行区域会自动带入当前工具，只需填写触发器名称、描述、类型（定时或事件）与工具输入参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_trigger_add.png" alt="图 4  为工具创建触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  为工具创建触发器</div>

定时触发支持每日、每周、每月、按间隔及 Cron 表达式，事件触发由调用方通过 Webhook 调用。周期配置与调用方式详见：[触发器](../trigger/trigger.md)

## 5 关联资源与执行记录

【查看关联资源】可查看工具依赖与被依赖的其他资源，支持按名称搜索与类型筛选，删除工具前建议先确认是否已被智能体或工作流引用。

【查看执行记录】可按触发来源查看工具的调用状态、耗时与执行时间，单击记录右侧的详情图标可查看当次执行的输入参数与输出结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_relations.png" alt="图 5  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  查看关联资源</div>

## 6 移动到、导出与删除

在【更多】菜单中选择【移动到】可选择目标文件夹，也可直接拖拽卡片完成移动。【导出】会下载一个 `.tool` 文件，配合【创建】-【导入创建】可在其他工作空间复用，导入的工具默认禁用，需配置启动参数并手动启用。【删除】需在确认对话框中确认，删除后不可恢复。

:::warning[注意]
工具删除后不可恢复。如果智能体或工作流引用了该工具，编排页面会显示该工具不可用的提示，需重新替换工具节点。
:::

## 7 批量选择

单击页面顶部【批量选择】勾选多个工具，底部操作栏会显示已选数量，可批量执行移动或删除；单击【取消选择】退出该模式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_batch.png" alt="图 6  批量选择工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  批量选择工具</div>
