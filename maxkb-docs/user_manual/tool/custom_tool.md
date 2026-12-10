---
title: 工具
---

## 1 概述

工具以 Python 代码实现具体的处理逻辑，适合接口对接、数据查询、信息提取等单一处理场景。创建完成后可直接在智能体的【**AI 对话**】节点或工作流画布中调用。

## 2 依赖安装

如果工具实现需要安装第三方依赖包，可在 MaxKB 容器中使用 pip 命令进行安装。

```
# 进入 MaxKB 容器中
docker exec -it maxkb bash

# pip 安装第三方依赖，如 pymysql，执行下面命令
pip install pymysql
```

## 3 调试工具

代码编写完成后，单击抽屉底部的【**调试**】，打开调试抽屉。按提示填写启动参数与输入参数，然后单击【**运行**】，即可在【**运行结果**】区域查看执行状态与输出内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_debug.png" alt="图 1  工具调试" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  工具调试</div>

调试通过后单击【**创建**】或【**保存**】完成创建。新创建的工具默认为【**已禁用**】状态，需在工具卡片上打开启用开关后才会生效。

:::warning[注意]
禁用工具后，引用了该工具的智能体或工作流再次执行时会报错，请谨慎操作。工作流工具在发布前无法启用。
:::

## 4 在智能体中调用工具

已启用的工具可在高级智能体的【**AI 对话**】节点中调用：打开智能体编排页面，选中【**AI 对话**】节点，在【**技能**】区域单击【**工具**】右侧的【+】，勾选需要的工具后单击【**确定**】即可。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_call.png" alt="图 2  在智能体中添加工具" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  在智能体中添加工具</div>

也可在编排画布中添加独立的工具节点：单击画布左上角的【+】图标（鼠标悬停显示【**添加组件**】），在菜单中的【**其他**】分组选择【**自定义工具**】，或直接在搜索框输入「自定义工具」快速定位。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/tool_add_node.png" alt="图 3  添加自定义工具节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  添加自定义工具节点</div>

添加节点后，在节点的设置面板中选择已启用的工具并配置输入参数，即可在工作流中调用该工具。
