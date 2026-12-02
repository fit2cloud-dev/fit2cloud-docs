---
title: 工具操作
---

## 1 概述

工具创建完成后，日常的维护操作均在工具页面的卡片上完成，无需进入编辑页面即可调整工具状态、配置授权、设置触发器、查看关联资源与执行记录。

- 启用/禁用：将鼠标悬停在卡片上，通过卡片右下角的启用开关快速切换工具状态。
- 更多菜单：将鼠标悬停在卡片上，通过卡片右下角的【更多】菜单执行复制、启动参数、资源授权、触发器、查看关联资源、查看执行记录、移动到、导出、删除等操作。
- 批量操作：单击页面顶部的【批量选择】可对多个工具批量执行移动到或删除。
- 文件夹归类：通过【移动到】或直接拖拽卡片，将工具归类到左侧目录树的文件夹中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_more_menu.png" alt="图 1  工具卡片【更多】菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工具卡片【更多】菜单</div>

【更多】菜单中的选项会随工具类型与用户权限不同而变化：

- **编辑**：打开该工具的编辑页面，修改名称、描述、参数与代码。
- **复制**：以当前工具为模板快速创建一个新工具。
- **启动参数**：仅当工具配置了启动参数时显示。
- **MCP 服务配置**：仅 MCP 类型的工具显示，用于查看配置。
- **资源授权**：将工具授权给指定用户组或用户。
- **触发器**：为该工具添加定时或事件触发器。
- **查看关联资源**：查看该工具的依赖与被依赖关系。
- **查看执行记录**：查看工具被智能体或触发器调用的情况。
- **移动到**：将工具移动到其他文件夹。
- **导出**：将工具导出为 `.tool` 文件。
- **删除**：删除该工具，删除后不可恢复。

:::note[说明]
工具处于【已禁用】状态时，引用了该工具的智能体或工作流再次执行会报错，调整状态前请先确认关联资源。
:::

## 2 配置启动参数

对于依赖外部服务凭证的工具（例如需要 API Key 的联网搜索工具），添加后需先配置启动参数。

在工具卡片的【更多】菜单中选择【启动参数】，打开启动参数抽屉，按字段提示填写参数值后单击【保存】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_init_param.png" alt="图 2  配置启动参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  配置启动参数</div>

如果在启动参数未配置的情况下直接打开启用开关，系统会自动弹出启动参数抽屉，此时底部的保存按钮显示为【保存并启用】，保存后工具立即启用。

## 3 复制工具

在工具卡片的【更多】菜单中选择【复制】，打开复制工具抽屉。工具的名称、描述、启动参数、输入参数与代码会一并复制，名称默认为「原工具名称 副本」。

修改完成后单击【创建】，即可快速创建一个与原工具相似的新工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_copy.png" alt="图 3  复制工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  复制工具</div>

## 4 资源授权

在工具卡片的【更多】菜单中选择【资源授权】，可将该工具授权给指定的用户组或用户。

- **按用户组**：勾选用户组后设置操作权限，支持不授权、查看、管理、按用户角色四种权限。
- **按用户**：切换到【按用户】页签，可对具体用户单独授权。

单击【配置权限】保存授权结果。被授权用户登录后即可在工作空间中查看和使用这些工具。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_auth.png" alt="图 4  资源授权" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  资源授权</div>

## 5 配置触发器

在工具卡片的【更多】菜单中选择【触发器】，打开触发器弹窗，可查看该工具已关联的触发器，支持编辑与删除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_trigger.png" alt="图 5  工具触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  工具触发器</div>

单击右上角【添加】，打开创建触发器抽屉。任务执行区域会自动带入当前工具，只需填写工具的输入参数。

- **触发器名称**：必填，最多 64 个字符。
- **描述**：最多 200 个字符，用于说明触发场景。
- **类型**：定时触发或事件触发。定时触发支持每日、每周、每月、按间隔及 Cron 表达式；事件触发由调用方通过 Webhook 调用。
- **任务执行**：本工具及执行时传入的参数。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_trigger_add.png" alt="图 6  为工具创建触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  为工具创建触发器</div>

触发器的周期配置、Webhook 调用方式与执行记录可参考：[触发器](../trigger/trigger)

## 6 查看关联资源

在工具卡片的【更多】菜单中选择【查看关联资源】，打开查看关联资源抽屉，可查看工具与其他资源的依赖关系。

- **依赖**：该工具运行时依赖的其他资源。
- **被依赖**：引用了该工具的智能体、工作流等资源。默认展示【被依赖】页签。

支持按名称搜索，并可按类型筛选。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_relations.png" alt="图 7  查看关联资源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  查看关联资源</div>

删除工具前建议先通过该页面确认工具是否已被智能体引用。

## 7 查看执行记录

在工具卡片的【更多】菜单中选择【查看执行记录】，打开执行记录抽屉，可查看工具的调用情况。

- **触发来源**：调用该工具的智能体或触发器，支持按触发来源搜索。
- **类型**：调用方类型，如智能体、工具。
- **状态**：成功、失败等。
- **耗时**：本次执行的耗时。
- **执行时间**：调用发生的时间。

单击记录右侧的详情图标，可查看该次执行的输入参数与输出结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_record.png" alt="图 8  查看执行记录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  查看执行记录</div>

## 8 移动到

在工具卡片的【更多】菜单中选择【移动到】，打开移动到对话框，选择目标文件夹后单击【确定】，即可将工具移动到同一工作空间下的其他文件夹。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_move.png" alt="图 9  移动到指定文件夹" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  移动到指定文件夹</div>

也可直接拖拽工具卡片到左侧目录树中的目标文件夹完成移动。

## 9 导出与导入

**导出**：在工具卡片的【更多】菜单中选择【导出】，浏览器会下载一个后缀为 `.tool` 的文件，可用于备份或在其他工作空间中复用。

**导入**：在工具页面单击【创建】-【导入创建】，选择后缀为 `.tool` 的文件并打开，导入成功后工具会自动出现在当前目录下，并提示导入成功。

:::warning[注意]
导入的工具默认处于【已禁用】状态，需要配置启动参数并手动启用后才能调用。如果导入的文件格式不合法，系统会提示文件格式不支持。
:::

## 10 删除工具

在工具卡片的【更多】菜单中选择【删除】，确认对话框中会提示「是否删除工具：工具名称？」，确认无误后单击【删除】。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_delete.png" alt="图 10  删除工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  删除工具</div>

:::warning[注意]
工具删除后不可恢复。如果智能体或工作流引用了该工具，编排页面会显示该工具不可用的提示，需重新替换工具节点。
:::

## 11 批量选择

在工具页面顶部单击【批量选择】，工具卡片左上角会出现复选框，可勾选多个工具。底部批量操作栏显示「已选 N/总数」，并提供【全选】【移动到】【删除】【取消】操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/op_batch.png" alt="图 11  批量选择工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  批量选择工具</div>

当使用【批量选择】时，页面会隐藏【工具商店】与【创建】按钮，单击【取消选择】即可退出批量选择模式。
