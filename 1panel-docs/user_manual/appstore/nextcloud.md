---
title: Nextcloud
---

# 使用 1Panel 可视化安装 Nextcloud

**Nextcloud** 是一款开源的自托管云存储和协作平台，它提供了一系列功能，旨在帮助您管理和共享文件、日历、联系人、任务等，同时保护您的数据隐私。

## 1 打开应用商店

进入 1Panel 控制台后，点击左侧菜单的 **「应用商店」**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/appstores.png" alt="图 1 打开应用商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1 打开应用商店</div>

## 2 搜索 Nextcloud 并安装

在右上角搜索框输入 **Nextcloud**，点击应用卡片进入详情页，选择 **安装**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/nextcloud.png" alt="图 2 搜索 Nextcloud 并安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2 搜索 Nextcloud 并安装</div>

## 3 配置安装参数

 你可以根据需要配置

- **名称** (输入框内可自定义应用名称，默认为 nextcloud)
- **版本** (下拉选择所需的 Nextcloud 版本)
- **端口** (应用的访问端口，默认为 40069)
- **时区** (设置容器运行时区，默认为 Asia/Shanghai)
- **端口外部访问** (开启后，将允许从外部网络访问此应用端口)

确认设置无误后，点击 **确认** 按钮开始安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/nextcloud_install.png" alt="图 3 配置安装参数——安装 Nextcloud 的参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3 配置安装参数——安装 Nextcloud 的参数配置</div>

等待安装完成即可

## 4 访问 Nextcloud 服务

默认端口为 443，因此初次访问时，需要在浏览器地址栏使用 `https://IP:端口` 的格式

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/nextcloud_view.png" alt="图 4 访问 Nextcloud 服务界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4 访问 Nextcloud 服务界面</div>

可以在 **容器** 页面点击 **编辑** 修改端口配置

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/nextcloud_port.png" alt="图 5 访问 Nextcloud 服务容器端口映射" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5 访问 Nextcloud 服务容器端口映射</div>

修改为 80 端口即可

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/nextcloud_portchange.png" alt="图 6 访问 Nextcloud 服务——修改 Nextcloud 容器端口映射" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6 访问 Nextcloud 服务——修改 Nextcloud 容器端口映射</div>