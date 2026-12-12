---
title: V2 升级 V3
---

## 1 升级说明

MaxKB v2 升级到 v3 属于原地升级：不需要迁移工具，也不需要重装或新建环境。v3 镜像启动后会自动识别并升级原有持久化目录中的数据，知识库、文档、应用、用户与权限均会保留。

按当前的部署方式选择对应步骤：

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  两种升级方式对照</div>

<div style={{display:"flex",justifyContent:"center"}}>
<table style={{display:"table",width:"100%",maxWidth:"100%",tableLayout:"fixed",borderCollapse:"collapse",borderSpacing:0,border:"1px solid #d9dee8"}}>
  <thead>
    <tr>
      <th style={{width:"22%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>部署方式</th>
      <th style={{width:"30%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>适用场景</th>
      <th style={{width:"48%",padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle",background:"#f5f6f8",fontWeight:600}}>升级步骤</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>在线安装</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>通过 docker run 命令部署，镜像来自 registry.fit2cloud.com</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>拉取镜像后复用原持久化目录启动新容器，见 <a href="#2-在线升级">2 在线升级</a></td>
    </tr>
    <tr>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>离线安装</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>使用离线安装包部署，由 mkctl 与 install.conf 管理</td>
      <td style={{padding:"8px",border:"1px solid #d9dee8",textAlign:"left",verticalAlign:"middle"}}>下载 v3 安装包重新执行安装脚本，见 <a href="#3-离线升级">3 离线升级</a></td>
    </tr>
  </tbody>
</table>
</div>

**注意：升级前请先对数据[进行备份](/maxkb/installation/backup/)，并在升级完成后确认容器状态为 `healthy` 再登录使用。**

:::warning[仍在 v1 请先迁到 v2]
v3 不支持从 v1 直接升级。请先把 v1 升级到 **v1.10.10-lts** 及后续版本，再使用迁移工具迁移到 **v2.1.0**，之后按本页步骤升级到 v3。迁移工具与操作步骤见 [V2 文档中的迁移工具](/maxkb/v2/installation/migrate)。
:::

## 2 在线升级

适用于通过 `docker run` 部署的 MaxKB（容器名默认 `maxkb`）。

**（1）下载 v3 最新镜像**

```
docker pull registry.fit2cloud.com/maxkb/maxkb
```

**（2）查看并确认上一次数据持久化目录**

```
docker inspect maxkb
```

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/mount_pgsqldir2.png" alt="图 1  获取数据持久化目录" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  获取数据持久化目录</div>

在输出中记录 `Mounts` 里 `Destination` 为 `/opt/maxkb` 的 `Source`，即宿主机上的数据目录（上图为 `C:/maxkb`，Linux 下常见为 `/root/.maxkb` 或 `/opt/maxkb`）。

**（3）删除旧版本的 MaxKB 容器**

```
docker rm -f maxkb
```

该命令只删除容器，不删除宿主机上的数据目录。

**（4）用相同的数据目录启动 v3 容器**

```
docker run -d --name=maxkb --restart=always -p 8080:8080 -v ~/.maxkb:/opt/maxkb registry.fit2cloud.com/maxkb/maxkb
```

**注意**：`-v` 后面的宿主机目录必须与第（2）步记录的一致，否则启动后是一套空数据。Windows 部署时把 `~/.maxkb` 换成实际路径，例如 `C:/maxkb`。

**（5）确认升级结果**

```
docker ps
```

待所有容器状态显示为 `healthy` 后，通过浏览器访问 `http://目标服务器 IP 地址:8080` 登录，确认版本已为 v3、知识库与智能体数据完整。

## 3 离线升级

适用于使用离线安装包部署的 MaxKB（通过 `mkctl` 管理容器）。

**（1）下载并上传 v3 离线安装包**

打开 [飞致云开源社区 MaxKB 社区版下载](https://community.fit2cloud.com/#/products/maxkb/downloads) 页面下载最新版本离线安装包，并上传至部署服务器。

**（2）解压安装包**

```
tar -zxvf maxkb-v3.x.y-x86_64-offline-installer.tar.gz
```

**（3）执行安装脚本**

离线升级与安装操作过程基本一样，进入解压后的目录重新执行安装命令即可，原有的 `/opt/maxkb` 数据目录会被沿用。

```
# 进入新版本目录
cd maxkb-v3.x.y-x86_64-offline-installer

# 运行安装脚本
bash install.sh

# 查看 MaxKB 运行状态
mkctl status
```

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/install.png" alt="图 2  执行安装脚本" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  执行安装脚本</div>

**注意**：升级前修改过 `install.conf` 的环境变量（端口、外部数据库、外部 Redis 等），需要在新版本安装包里保持相同配置，否则容器会以默认配置启动。

**（4）确认升级结果**

`mkctl status` 显示所有容器为 `healthy` 后，登录页面确认版本已为 v3、业务数据完整。

## 4 升级后检查

- 登录后查看 **系统设置 → 关于**，确认版本号已为 v3。
- 抽查知识库文档数量、智能体的应用与对话日志是否完整。
- 若配置了外部数据库、外部 Redis 或自定义端口，确认新容器仍在使用相同配置。
- 升级完成后重新执行一次数据备份，保留 v3 环境的基线备份。
