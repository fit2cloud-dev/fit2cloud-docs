---
title: 导入创建
---

## 1 概述

导入创建用于将已导出的工具文件重新导入到工作空间，实现工具的备份恢复与跨工作空间复用。工具页面右上角【创建】下拉菜单中提供【导入创建】入口。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px"}} src="/img/maxkb/tool/tool_create_menu.png" alt="图 1  创建入口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建入口</div>

## 2 导入工具

在工具页面单击【创建】-【导入创建】，选择后缀为 `.tool` 的文件并打开，导入成功后工具会自动出现在当前目录下，并提示导入成功。

:::warning[注意]
导入的工具默认处于【已禁用】状态，需要配置启动参数并手动启用后才能调用。如果导入的文件格式不合法，系统会提示文件格式不支持。
:::

## 3 导出工具

在工具卡片的【更多】菜单中选择【导出】，浏览器会下载一个后缀为 `.tool` 的文件，可用于备份或在其他工作空间中复用。

导出与导入的完整说明可参考：[移动到、导出与删除](/maxkb/user_manual/tool/tool_param/#6-移动到导出与删除)
