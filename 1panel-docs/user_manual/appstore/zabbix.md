---
title: Zabbix
---

# 使用 1Panel 可视化安装 Zabbix

**Zabbix** 是一款企业级开源分布式监控解决方案，可用于监控网络设备、服务器、服务及其他 IT 资源的性能和可用性。

:::caution[注意]
    下面提到的IP无特殊配置的话要填 **docker网段** 分配的 **容器IP** 需要前往 **容器管理** 页面查看具体的容器IP


:::
## 1 安装 Zabbix Server

### 1.1 打开应用商店

登录 1Panel 控制台后，点击左侧菜单的 **「应用商店」**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/appstores.png" alt="图 1 打开应用商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1 打开应用商店</div>

### 1.2 搜索并安装

在右上角搜索框输入 **Zabbix**，点击 **Zabbix Server** 应用卡片进入详情页，选择 **安装**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix.png" alt="图 2 搜索并安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2 搜索并安装</div>

### 1.3 配置安装参数

根据实际需求配置以下参数：

- **名称**：可自定义应用名称（默认为 `zabbix-server`）
- **版本**：选择需要安装的 Zabbix 版本
- **HTTP 端口**：访问 Zabbix 的端口（默认为 8080）
- **数据接收端口**：用于接收监控数据（默认为 10051）
- **数据库服务**：选择存储数据的数据库服务（支持 MySQL）
- **字符集**：数据库字符集（默认为 utf8mb4）
- **排序规则**：建议选择 **utf8mb4_bin** 这种区分大小写的排序规则
- **Root 密码**：默认为 MySQL 应用安装时设置的 Root 密码
- **数据库**：为 Zabbix 创建的数据库名称
- **数据库用户**：用于连接数据库的用户名
- **数据库密码**：数据库用户的密码

配置完成后，点击 **确认** 开始安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-server_install.png" alt="图 3 配置安装参数——安装 Zabbix Server Server 的参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3 配置安装参数——安装 Zabbix Server Server 的参数配置</div>

### 1.4 访问 Zabbix Server 服务

- 进入应用商店「已安装」页面，点击 **跳转** 即可访问 Zabbix Server
- 默认登录账户：
    - 用户名：`Admin`
    - 密码：`zabbix`

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-server_jump.png" alt="图 4 访问 Zabbix Server 服务——打开 Zabbix Server 服务地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4 访问 Zabbix Server 服务——打开 Zabbix Server 服务地址</div>

首次进入系统，可以根据以下步骤切换为中文界面：

进入 **Administration** > **General** > **GUI**，在 **Default language** 中选择 **Chinese (zh_CN)**，然后点击 **Update** 保存。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-language.png" alt="图 5 访问 Zabbix Server 服务界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5 访问 Zabbix Server 服务界面</div>

### 1.5 添加监控主机

- 在 Zabbix Server 页面，点击 **数据采集** > **主机**  
- 列表中默认的 **Zabbix Server** 主机可视情况删除  
- 右上角点击 **创建主机**，填写主机信息：
    - **主机名称**：安装 Agent 时的 **监控主机名称** 要与这里保持一致
    - **模版**：选择 **Templates Operating systems** > **Linux by Zabbix agent**
    - **主机群组**：建议选择 **Linux servers**、**Zabbix servers**
    - **接口**：选择 **Agent**，添加正确的 **IP 地址** 和 **端口**

配置完成后点击 **添加** 保存。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-hosts-add.png" alt="图 6 添加监控主机——添加监控主机" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6 添加监控主机——添加监控主机</div>

## 2 安装 Zabbix Agent

### 2.1 搜索并安装

回到应用商店列表，在右上角输入 **Zabbix**，点击 **Zabbix Agent** 应用卡片进入详情页，选择 **安装**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix.png" alt="图 7 搜索并安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7 搜索并安装</div>

### 2.2 配置安装参数

根据实际需求配置以下参数：

- **名称**：可自定义应用名称（默认为 `zabbix-agent`）
- **版本**：选择需要安装的 Agent 版本
- **Agent 端口**：Agent 上报数据使用的端口（默认为 10050）
- **监控主机名称**：需与服务端配置的主机名称一致
- **服务端地址**：Zabbix Server 的地址
- **服务端端口**：Zabbix Server 的端口（默认为 10051）

配置完成后，点击 **确认** 开始安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-agent_install.png" alt="图 8 配置安装参数——安装 Zabbix Agent 的参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 8 配置安装参数——安装 Zabbix Agent 的参数配置</div>

### 2.3 查看 Agent 主机状态

进入 **数据采集** > **主机** 页面，查看 Agent 主机状态，若 **可用性** 列为绿色，表示 Agent 已成功连接到 Server。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/zabbix-agent-status.png" alt="图 9 查看 Agent 主机状态Agent 主机在线状态" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 9 查看 Agent 主机状态Agent 主机在线状态</div>
