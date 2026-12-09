---
title: 智能体操作
---


本页说明智能体的日常操作：单个智能体的去对话、设置、资源授权、查看关联资源、触发器、转移、复制、导入导出与删除，以及列表页的批量选择。

## 1 去对话

在智能体面板中点击【去对话】按钮，即可跳转到问答页面。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_64_go_chat.png" alt="图 1  去对话按钮" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  去对话按钮</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_63_chat_interface.png" alt="图 2  问答界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  问答界面</div>

## 2 设置

在智能体列表卡片右上角的更多操作中点击【设置】，即可进入智能体设置页面，对智能体进行配置。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_65_card_menu.png" alt="图 3  智能体列表的设置菜单" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  智能体列表的设置菜单</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_60_simple_settings.png" alt="图 4  智能体设置页面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  智能体设置页面</div>

设置页分为以下几项：

### 2.1 嵌入第三方

MaxKB 智能体支持零编码嵌入到企业的第三方系统。在智能体概览页面点击【嵌入第三方】，可选择全屏模式、浮窗模式、移动端模式，复制对应的 iframe 代码嵌入到第三方系统中，即可在第三方系统中进行问答。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_86_view_embed.png" alt="图 5  嵌入第三方" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  嵌入第三方</div>

### 2.2 访问限制

MaxKB 支持对智能体设置每个客户端提问次数限制、身份认证和嵌入白名单防盗链设置。其中身份认证为企业版功能，支持【账号登录】等登录方式。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_87_view_access_limit.png" alt="图 6  访问限制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6  访问限制</div>

开启【身份认证】后，需至少启用一种登录方式：

- 【账号登录】需管理员在【系统管理】中对【对话用户】以及【用户组】进行增删改。
- 【默认登录方式】支持选择访问时的默认登录方式，例如账号登录。
- 【账号登录验证码设置】可设置登录失败指定次数后启用验证码校验，连续失败指定次数后锁定账号指定时长，防范暴力破解。

身份验证开启后，通过公开访问链接（包括浮窗框、全屏/嵌入模式）访问智能体时需完成登录；智能体接入企业微信、公众号、钉钉、飞书则不受影响。

### 2.3 显示设置

显示设置可自定义智能体 Logo、对话背景、AI 回复头像、提问用户头像、浮窗入口图标，并可设置图标默认位置是否可拖拽，左侧提供实时预览效果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_88_view_display.png" alt="图 7  显示设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7  显示设置</div>

### 2.4 API 访问凭据

如果外部系统需要通过 API 的方式进行调用，需要查看 API 文档和当前智能体的 API Key。点击【API Key】，打开 API Key 的管理对话框，可查看 Base URL，并支持创建、启用/禁用、删除 API Key。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_89_view_apikey.png" alt="图 8  API 访问凭据" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8  API 访问凭据</div>

## 3 资源授权

在卡片操作菜单中点击【资源授权】，可以将该智能体授权给相应的用户组或用户。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_15_resource_auth.png" alt="图 9  资源授权配置窗口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9  资源授权配置窗口</div>

## 4 查看关联资源

点击智能体面板的【查看关联资源】，可查看该智能体关联资源情况，支持根据名称、创建者和类型进行搜索。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_16_related.png" alt="图 10  智能体关联资源查看窗口" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 10  智能体关联资源查看窗口</div>

## 5 触发器

在卡片操作菜单中点击【触发器】，可以为该智能体添加定时或事件触发的触发器。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_14_trigger.png" alt="图 11  触发器" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 11  触发器</div>


在触发器页面点击【添加】，打开"创建触发器"抽屉。V3 支持两种触发类型：定时触发（按设定时间执行）与事件触发（Webhook，收到 HTTP 请求时执行）。

- 触发器名称：触发器的名称，便于识别不同触发器及其触发条件。
- 描述：触发器详细说明以及使用注意事项。
- 类型：
    - 定时触发：可按照每月、每周、每日或间隔时间执行任务，也可根据 Cron 表达式触发执行任务。
    - 事件触发：即 Webhook 触发器，创建事件触发器时，系统会自动生成 URL 和 Bearer Token，支持调用方发送 HTTP 请求（Header 带 Token）并携带请求参数，触发相应的工作流。
- 任务执行：触发器执行的任务，需输入相应参数内容。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_66_trigger_timing.png" alt="图 12  智能体定时触发器配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 12  智能体定时触发器配置</div>

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_67_trigger_event.png" alt="图 13  智能体事件触发器配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 13  智能体事件触发器配置</div>

## 6 转移到

在卡片操作菜单中点击【移动到】，可以将智能体移动到同一工作空间下智能体的其他文件夹中。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_68_move_dialog.png" alt="图 14  转移到" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 14  转移到</div>

## 7 复制

点击智能体面板的【复制】，设置复制后智能体的名称和描述后保存，即可复制智能体。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_17_copy.png" alt="图 15  复制" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 15  复制</div>

## 8 导出/导入

智能体支持导出操作，导出后文件名称为：智能体名称`.mk`。此外还支持导出为 Skill，导出文件为 `.zip` 格式。

对于高级编排类型的智能体，导出内容为包括工作流中所有节点的参数设置以及函数内容，流程节点中所选择的知识库和模型信息不导出。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_19_export.png" alt="图 16  智能体导出" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 16  智能体导出</div>


在智能体页面，点击【导入智能体】，即可导入智能体文件（文件后缀为 .mk）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_69_create_menu.png" alt="图 17  导入" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 17  导入</div>

:::warning[注意]
导入时需要目标环境中存在智能体所依赖的知识库、模型与工具，否则导入后相关节点会显示为异常状态，需要重新绑定。
:::

## 9 删除

在卡片操作菜单中点击【删除】，即可对智能体进行删除。点击删除后，会有二次确定弹框，点击确定后，智能体被删除。

**注意：智能体删除后不可恢复。**

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_55_delete_confirm.png" alt="图 18  删除" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 18  删除</div>

## 10 批量选择


在智能体列表顶部点击【批量选择】，可以批量勾选智能体进行移动或删除操作。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/app/v3_70_batch_select.png" alt="图 19  批量选择" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 19  批量选择</div>
