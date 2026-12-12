---
title: 离线安装
---

## 1 部署要求


如果用于生产环境，离线安装是官方推荐的安装方式。

### 1.1 服务器配置


**部署服务器要求：**

* 操作系统：Ubuntu 22.04 / CentOS 7（内核版本要求 ≥ 3.10）
* CPU/内存：4C/8GB 以上
* 磁盘空间：100GB

**提示：Docker 版本太低可能会导致安装失败，建议使用安装包内的 Docker，或者使用 v26.0.0 版本及以上的 Docker。**

### 1.2 端口要求


离线部署 MaxKB 需要开通的访问端口说明如下：


<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  离线部署访问端口说明</div>

<div style={{display:"flex",justifyContent:"center"}}>
<table style={{display:"table",width:"100%",maxWidth:"100%",tableLayout:"fixed",borderCollapse:"collapse",borderSpacing:0,border:"1px solid #d9dee8"}}>
  <thead>
    <tr>
      <th style={{width:"20%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>端口</th>
      <th style={{width:"30%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>作用</th>
      <th style={{width:"50%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>22</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>SSH</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>安装、升级及管理使用</td>
    </tr>
    <tr>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>8080</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>Web 服务端口</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>默认 Web 服务访问端口，可根据实际情况进行更改</td>
    </tr>
  </tbody>
</table>
</div>

## 2 安装包下载


打开 [飞致云开源社区 MaxKB 社区版下载](https://community.fit2cloud.com/#/products/maxkb/downloads) 页面下载最新版本安装包，并上传至部署服务器（以 v3.0.0 为例说明安装部署过程）。

## 3 安装部署

### 3.1 解压安装包


以 root 用户通过 ssh 协议登录到部署服务器, 对安装包进行解压：
```
tar -zxvf maxkb-v3.0.0-x86_64-offline-installer.tar.gz
```

### 3.2 安装配置（可选）


MaxKB 安装目录、服务运行端口、数据库配置等信息可在安装包解压后中的 install.conf 文件进行配置。

```
# 基础配置
## 安装目录
MAXKB_BASE=/opt
## 服务端口
MAXKB_PORT=8080
## docker 网段设置
MAXKB_DOCKER_SUBNET=172.31.250.192/26

# 数据库配置
## 是否使用外部数据库
MAXKB_EXTERNAL_PGSQL=false
## 数据库地址
MAXKB_PGSQL_HOST=pgsql
## 数据库端口
MAXKB_PGSQL_PORT=5432
## 数据库库名
MAXKB_PGSQL_DB=maxkb
## 数据库用户名
MAXKB_PGSQL_USER=root
## 数据库密码
MAXKB_PGSQL_PASSWORD=Password123@postgres

# Redis配置
## 是否使用外部Redis
MAXKB_EXTERNAL_REDIS=false
## Redis地址
REDIS_HOST=redis
## Redis端口
REDIS_PORT=6379
## Redis数据库
REDIS_DB=0
## Redis密码
REDIS_PASSWORD=Password123@redis

# 镜像配置
## 镜像仓库
MAXKB_IMAGE_REPOSITORY=registry.fit2cloud.com/maxkb
## 镜像名称
MAXKB_IMAGE=maxkb
## 版本号
MAXKB_VERSION=v3.0.0
```

**注意**：

- 首次安装之前可以在 install.conf文件中的修改参数，安装时则根据修改后的参数执行安装。安装后如需再次修改配置参数，则需要在 $\{MAXKB_BASE\}/maxkb/.env（默认是 /opt/maxkb/.env）文件中进行修改，并且在修改完后需执行 `mkctl reload` 命令重新加载配置文件。
- MAXKB_PGSQL_PORT、REDIS_PORT 仅针对使用外部数据库时有效，如果是使用内置的数据库，请不要做修改。

### 3.3 执行安装脚本


```
# 进入安装包解压缩后目录  
cd maxkb-v3.0.0-x86_64-offline-installer

# 执行安装命令
bash install.sh
```

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/install.png" alt="图 1  安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  安装</div>

## 4 登录访问


待所有容器状态显示为`healthy`后，即可通过浏览器访问地址 `http://目标服务器 IP 地址:8080`，并使用默认的管理员用户和密码登录 MaxKB。

```
用户名：admin
默认密码：MaxKB@123..
```

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/login_v3.jpg" alt="图 2  登录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  登录</div>

## 5 离线升级 


**注意：升级前请先对数据[进行备份](/maxkb/installation/backup/)。**

离线升级与安装操作过程基本一样，即下载新版本安装包上传并解压后，再次执行安装命令进行升级。

```
# 进入新版本目录
cd maxkb-v3.x.y-x86_64-offline-installer

# 运行安装脚本
bash install.sh

# 查看 MaxKB 运行状态
mkctl status
```

    




