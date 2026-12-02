---
title: MariaDB
---

# 使用 1Panel 可视化安装 MariaDB

**MariaDB** 是一个流行的开源关系型数据库管理系统（RDBMS），它是MySQL的一个分支，提供了丰富的功能和性能，适用于各种应用场景。

## 1 打开应用商店

进入 1Panel 控制台后，点击左侧菜单的 **「应用商店」**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/appstores.png" alt="图 1 打开应用商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1 打开应用商店</div>

## 2 搜索 MariaDB 并安装

在右上角搜索框输入 **MariaDB**，点击应用卡片进入详情页，选择 **安装**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb.png" alt="图 2 搜索 MariaDB 并安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2 搜索 MariaDB 并安装</div>

## 3 配置安装参数

 你可以根据需要配置

- **名称**（输入框默认应用名称）
- **版本**（选择所需版本）
- **Root 用户密码**（默认随机生成）
- **端口**（默认 3306，如果与现有服务冲突可调整）
- **端口外部访问** （开启后，允许从外部网络连接到此数据库端口）
确认设置无误后，点击 **确认** 按钮开始安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb_install.png" alt="图 3 配置安装参数——安装 MariaDB 的参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3 配置安装参数——安装 MariaDB 的参数配置</div>

等待安装完成即可

## 4 创建 MariaDB 数据库

安装完成后，点击左侧菜单的 **「数据库」**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb_view.png" alt="图 4 创建 MariaDB 数据库服务界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4 创建 MariaDB 数据库服务界面</div>

选择 **创建数据库**
根据需要修改相关信息

- **名称**（数据库名称）
- **用户名**（根据实际需求设置）
- **密码**（默认随机生成）
- **权限**（可选所有人或指定IP）

确认配置无误后，点击 **确认** 按钮开始创建。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb_creat.png" alt="图 5 创建 MariaDB 数据库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5 创建 MariaDB 数据库</div>

## 5 连接 MariaDB 数据库

获取数据库配置信息

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb_info.png" alt="图 6 连接 MariaDB 数据库——查看 MariaDB 服务参数信息" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6 连接 MariaDB 数据库——查看 MariaDB 服务参数信息</div>

使用本地工具连接数据库

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/mariadb_conn.png" alt="图 7 连接 MariaDB 数据库" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 7 连接 MariaDB 数据库</div>