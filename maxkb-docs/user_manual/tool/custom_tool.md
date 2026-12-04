---
title: 工具
---

## 1 概述

工具以 Python 代码实现具体的处理逻辑，适合接口对接、数据查询、信息提取等单一处理场景。创建完成后可直接在智能体的【AI 对话】节点或工作流画布中调用。

## 2 依赖安装

如果工具实现需要安装第三方依赖包，可在 MaxKB 容器中使用 pip 命令进行安装。

```
# 进入 MaxKB 容器中
docker exec -it maxkb bash

# pip 安装第三方依赖，如 pymysql，执行下面命令
pip install pymysql
```

## 3 工具创建

在工具页面单击【创建】-【工具】，打开创建工具抽屉，依次填写工具信息。

- **名称**：工具名称，必填；名称前的图标即工具 Logo，创建后可自定义上传。
- **描述**：工具的详细说明及使用注意事项，会显示在高级智能体的组件列表中。
- **启动参数**：工具运行所需的基础参数，例如 API Key、数据库连接信息等。启动参数与输入参数分离，在工作流中只需关注输入参数，同时避免关键信息泄露。需填写参数名、显示名称、组件类型与是否必填，可设置默认值。
- **输入参数**：工具对外暴露的入参，需填写参数名、数据类型、来源与是否必填，可自定义赋值，也可引用参数。
  - 数据类型支持 string、int、float、dict、array。
  - 来源分为引用参数与自定义，引用参数表示该参数值由调用方在编排时引用其他变量传入。
- **工具内容（Python）**：编写工具逻辑的 Python 代码，可直接引用输入变量；也可单击右侧的 AI 生成图标，根据工具名称、描述与参数自动生成代码。
- **输出参数**：Python 代码的返回值，固定为 `结果 {result}`，在调用该工具时显示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_edit.png" alt="图 1  工具编辑页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工具编辑页面</div>

下图以演示工具「订单状态查询」为例，展示工具内容与输出参数区域。该工具的输入参数为 `order_no`，返回订单状态、签收时间以及是否在退货或保修范围内的判断数据。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_code.png" alt="图 2  工具内容与输出参数" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  工具内容与输出参数</div>

## 4 调试工具

代码编写完成后，单击抽屉底部的【调试】，打开调试抽屉。按提示填写启动参数与输入参数，然后单击【运行】，即可在【运行结果】区域查看执行状态与输出内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_debug.png" alt="图 3  工具调试" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  工具调试</div>

调试通过后单击【创建】或【保存】完成创建。新创建的工具默认为【已禁用】状态，需在工具卡片上打开启用开关后才会生效。

:::warning[注意]
禁用工具后，引用了该工具的智能体或工作流再次执行时会报错，请谨慎操作。工作流工具在发布前无法启用。
:::

## 5 在智能体中调用工具

已启用的工具可在高级智能体的【AI 对话】节点中调用：打开智能体编排页面，选中【AI 对话】节点，在【技能】区域单击【工具】右侧的【+】，勾选需要的工具后单击【确定】即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_call.png" alt="图 4  在智能体中添加工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  在智能体中添加工具</div>

也可在编排画布中添加独立的工具节点：单击画布左上角的【+】图标（鼠标悬停显示【添加组件】），在菜单中的【其他】分组选择【自定义工具】，或直接在搜索框输入「自定义工具」快速定位。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_add_node.png" alt="图 5  添加自定义工具节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  添加自定义工具节点</div>

添加节点后，在节点的设置面板中选择已启用的工具并配置输入参数，即可在工作流中调用该工具。
