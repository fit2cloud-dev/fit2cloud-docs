---
title: 触发器
---

## 1 触发器概述

MaxKB 支持根据业务需求配置定时或事件触发条件，使智能体、工具在指定时间或收到外部请求时自动执行，满足报表推送、工单处理等自动化场景。

- 定时触发：到达设定时间后执行任务，支持每日、每周、每月、按间隔四种周期，也可直接填写 Cron 表达式。
- 事件触发：即 Webhook 触发器。创建后系统生成事件 URL 与 Bearer Token，调用方发送 HTTP 请求（Header 携带 Token、Body 携带请求参数）即可触发任务。

一个触发器可同时关联多个智能体与工具任务，触发时按配置逐个执行。触发器创建后默认为禁用状态，需手动启用后才会生效。

社区版 admin 账号、专业版/企业版的工作空间管理员可对工作空间内的触发器进行全生命周期管理。

## 2 触发器列表

在左侧导航栏单击【触发器】进入触发器页面，页面由搜索区、触发器列表与操作列组成。

- 搜索：支持按名称、任务、创建者搜索触发器。
- 筛选：单击【类型】【启用状态】列头的筛选图标，可按触发器类型、启用状态过滤。
- 列表字段：

  - **名称**：触发器名称，名称前图标表示触发器类型。
  - **类型**：定时触发或事件触发。
  - **启用状态**：已启用 / 已禁用。
  - **描述**：创建触发器时填写的描述信息。
  - **下次执行时间**：定时触发器的下一次执行时间；事件触发器不显示。
  - **任务**：该触发器关联的智能体、工具数量，将鼠标悬停在标签上可查看具体任务。
  - **操作**：启用开关、编辑、执行记录、删除。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/trigger.png" alt="图 1  触发器页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  触发器页面</div>

## 3 创建触发器

在触发器页面单击【创建】，打开创建触发器抽屉。

### 3.1 创建定时触发器

1. 输入触发器名称，最多 64 个字符。
2. 输入触发器描述，最多 200 个字符，描述为可选填项。
3. 类型选择 **定时触发**。
4. 单击触发周期选择框，选择每日、每周、每月或按间隔后，继续选择具体执行时间。

   - 每日：选择执行整点，如每日 / 08:00。
   - 每周：选择星期与执行整点。
   - 每月：选择日期（1–31 日）与执行整点。
   - 按间隔：选择按小时或按分钟，并填写间隔数值。

   如需精确控制执行时间，可单击【触发周期】右侧的切换按钮，改为填写 Cron 表达式（分钟 小时 日期 月份 星期，共 5 段）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/timer_trigger.png" alt="图 2  选择触发周期" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  选择触发周期</div>

5. 在【任务执行】区域，单击【智能体】或【工具】分组右侧的添加图标，选择需要执行的智能体或工具，可添加多个。
6. 填写所选智能体或工具的输入参数，如智能体的【问题】，参数为必填项，未填写时无法创建。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/timer_trigger1.png" alt="图 3  配置定时触发任务" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  配置定时触发任务</div>

7. 单击【创建】完成创建，创建后的触发器默认为禁用状态。

### 3.2 创建事件触发器

1. 输入触发器名称与描述。
2. 类型选择 **事件触发**。
3. 复制系统生成的事件 URL 和 Bearer Token，供调用方发送请求时使用。

   - 单击事件 URL 右侧的复制图标可复制完整地址。
   - 单击 Bearer Token 右侧的刷新图标可重新生成 Token，重新生成后旧 Token 立即失效。

4. 在【请求参数】区域单击添加图标，配置调用方需要传入的参数，包括参数名、数据类型、描述与是否必填。参数名在同一个触发器内不可重复，是否必填开启后，调用方未传入该参数时触发将失败。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/webhook_trigger.png" alt="图 4  事件触发地址与请求参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  事件触发地址与请求参数</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/webhook_trigger1.png" alt="图 5  添加请求参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加请求参数</div>

请求参数的数据类型如下：

- **String**： 字符串，如订单编号、客户名称。
- **Int**： 整数，如数量、编号。
- **Float**： 浮点数，如金额、比例。
- **Boolean**： 布尔值，取值为 true 或 false。
- **Dict**： 对象，如一组结构化的订单信息。
- **Array**： 数组，如多条明细记录。

5. 在【任务执行】区域添加需要执行的智能体或工具，并配置入参。事件触发器的任务入参支持两种方式：选择 **自定义** 时手动输入固定内容；选择 **引用** 时从下拉列表中选择请求参数，任务执行时使用调用方传入的值。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/webhook_trigger2.png" alt="图 6  引用请求参数作为任务入参" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  引用请求参数作为任务入参</div>

6. 单击【创建】完成创建，创建后的触发器默认为禁用状态。

## 4 调用事件触发器

启用事件触发器后，调用方可向事件 URL 发送 POST 请求触发任务，请求 Body 为 JSON，字段名与【请求参数】中的参数名一致。

```bash
curl -X POST 'http://<MaxKB 服务地址>/admin/api/trigger/v1/webhook/<触发器 ID>' \
  -H 'Authorization: Bearer <Bearer Token>' \
  -H 'Content-Type: application/json' \
  -d '{"order_no": "MK20261202001"}'
```

请求成功后返回 true，触发器关联的全部任务将依次执行，执行结果可在【执行记录】中查看。

:::note[调用说明]
- 事件 URL 中的触发器 ID 由系统生成，请勿修改。
- 请求参数的字段名需与配置一致，取值类型需与配置的数据类型匹配，否则触发失败。
- 触发器处于禁用状态或已被删除时，请求返回 404；Bearer Token 不正确时鉴权失败。
:::

:::warning[Token 安全]
Bearer Token 等同于该事件触发器的调用凭证，请勿写入前端代码或对外公开。Token 泄露后应立即单击刷新图标重新生成。
:::

## 5 启用/禁用触发器

在触发器列表的操作列，可通过开关单独启用或禁用触发器，开关变为蓝色即表示已启用。

如需批量操作，勾选多个触发器后，页面底部会出现批量操作栏，显示已选数量，单击【启用】或【禁用】即可批量修改状态。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/active_trigger.png" alt="图 7  批量启用/禁用触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  批量启用/禁用触发器</div>

:::note[定时触发与事件触发的差异]
定时触发器的下次执行时间只在启用后计算；事件触发器没有执行时间计划，仅在被调用时执行。
:::

## 6 编辑触发器

在触发器列表的操作列单击编辑图标，打开编辑触发器抽屉，可修改触发器名称、描述、触发类型、触发周期或请求参数、关联任务及其入参。

修改完成后单击【保存】生效。已启用的触发器保存后按新配置继续执行，无需重新启用。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/edit_trigger1.png" alt="图 8  编辑触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  编辑触发器</div>

## 7 查看执行记录

在触发器列表的操作列单击执行记录图标，打开执行记录抽屉，可查看该触发器关联任务的执行情况，并支持按名称、状态、资源类型搜索。

- **触发任务**：被触发的智能体或工具名称。
- **类型**：智能体或工具。
- **状态**：成功、执行中、失败等。
- **耗时**：任务执行耗时，单位为秒。
- **执行时间**：任务触发时间。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/trigger_run_record.png" alt="图 9  执行记录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  执行记录</div>

单击某条记录的操作图标可查看执行详情，包括任务基本信息与各节点的执行耗时、执行状态。智能体任务的执行详情按工作流节点展示，工具任务则展示工具调用过程。单击底部【上一个】【下一个】可切换查看相邻的执行记录。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/trigger_run_record1.png" alt="图 10  执行详情" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  执行详情</div>

触发失败时，执行详情中会展示【触发器入参】与【错误信息】，可据此排查参数缺失、类型不匹配等问题。

## 8 删除触发器

在触发器列表的操作列单击删除图标，或勾选多个触发器后在底部批量操作栏单击【删除】，即可删除触发器。

删除前确认对话框中会提示“删除后将停止触发任务，并删除相关执行记录”，确认无误后单击【删除】。删除操作不可恢复。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/trigger/delete_trigger.png" alt="图 11  删除触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  删除触发器</div>
