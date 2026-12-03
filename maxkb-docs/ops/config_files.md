---
title: 配置文件说明
description: 介绍 MaxKB 的环境变量、配置文件位置，以及修改后如何生效。
---

## 1 功能简介

MaxKB 以单个容器运行。运行参数有两种维护方式：环境变量（离线安装写入数据目录下的 `maxkb.env`）或 `config.yml`。日常修改的是宿主机安装目录中的文件，不需要进入容器。调整后需按对应方式重载或重启才会生效。

## 2 配置文件位置

离线安装和在线安装的配置入口不同。安装后的可修改文件都在宿主机数据目录 `${MAXKB_BASE}/maxkb` 下，默认 `/opt/maxkb`。

- **离线安装**：安装前修改安装包内的 `install.conf`；安装后修改宿主机上的 `/opt/maxkb/conf/maxkb.env`（应用参数）。若还有 `/opt/maxkb/.env`（Compose 编排变量），数据库地址等参数可能两边都有，修改时需保持一致。
- **在线安装**：通过 `docker run -e` 或 `--env-file` 传入环境变量。
- **可选**：设置 `MAXKB_CONFIG_TYPE=FILE` 时使用 `/opt/maxkb/conf/config.yml`，离线安装默认不使用。

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  主要目录与配置文件</div>

<table style={{display:'table', width:'100%', maxWidth:'100%', tableLayout:'fixed', borderCollapse:'collapse', borderSpacing:'0', border:'1px solid #d9dee8'}}>
<thead>
<tr><th style={{width:'24%', padding:'8px', textAlign:'left'}}>目录 / 文件</th><th style={{width:'40%', padding:'8px', textAlign:'left'}}>宿主机路径（默认）</th><th style={{width:'36%', padding:'8px', textAlign:'left'}}>说明</th></tr>
</thead>
<tbody>
<tr><td style={{padding:'8px'}}>数据目录</td><td style={{padding:'8px'}}><code>/opt/maxkb</code></td><td style={{padding:'8px'}}>宿主机安装目录，升级与迁移须保留</td></tr>
<tr><td style={{padding:'8px'}}><code>install.conf</code></td><td style={{padding:'8px'}}>安装包解压目录/install.conf</td><td style={{padding:'8px'}}>安装参数，仅安装前生效</td></tr>
<tr><td style={{padding:'8px'}}><code>maxkb.env</code></td><td style={{padding:'8px'}}><code>/opt/maxkb/conf/maxkb.env</code></td><td style={{padding:'8px'}}>应用参数文件</td></tr>
<tr><td style={{padding:'8px'}}><code>.env</code></td><td style={{padding:'8px'}}><code>/opt/maxkb/.env</code></td><td style={{padding:'8px'}}>Compose 编排变量（若存在）</td></tr>
<tr><td style={{padding:'8px'}}><code>config.yml</code></td><td style={{padding:'8px'}}><code>/opt/maxkb/conf/config.yml</code></td><td style={{padding:'8px'}}>可选，FILE 模式下的运行参数</td></tr>
<tr><td style={{padding:'8px'}}><code>redis.conf</code></td><td style={{padding:'8px'}}><code>/opt/maxkb/conf/redis.conf</code></td><td style={{padding:'8px'}}>内置 Redis 配置，首次启动自动生成</td></tr>
<tr><td style={{padding:'8px'}}>PostgreSQL 数据</td><td style={{padding:'8px'}}><code>/opt/maxkb/data/postgresql</code></td><td style={{padding:'8px'}}>含 <code>pgdata</code> 子目录</td></tr>
<tr><td style={{padding:'8px'}}>Redis 数据</td><td style={{padding:'8px'}}><code>/opt/maxkb/data/redis</code></td><td style={{padding:'8px'}}>RDB 与 AOF 文件</td></tr>
<tr><td style={{padding:'8px'}}>对象存储数据</td><td style={{padding:'8px'}}><code>/opt/maxkb/data/seaweedfs</code></td><td style={{padding:'8px'}}>知识库文件、附件等</td></tr>
<tr><td style={{padding:'8px'}}>日志</td><td style={{padding:'8px'}}><code>/opt/maxkb/logs</code></td><td style={{padding:'8px'}}>应用与内置服务日志</td></tr>
<tr><td style={{padding:'8px'}}>本地扩展</td><td style={{padding:'8px'}}><code>/opt/maxkb/local</code></td><td style={{padding:'8px'}}>外置语言包、初始化脚本</td></tr>
</tbody>
</table>

`install.conf` 位于安装包解压目录，其余文件位于宿主机数据目录。修改过 `MAXKB_BASE` 时，按 `${MAXKB_BASE}/maxkb/...` 替换。

## 3 修改与生效

### 3.1 离线安装

安装前修改安装包内的 `install.conf`，安装脚本按该文件生成运行配置；安装完成后 `install.conf` 不再生效。

安装后在宿主机上修改运行参数：

```sh
cp /opt/maxkb/conf/maxkb.env /opt/maxkb/conf/maxkb.env.bak.$(date +%F)
vi /opt/maxkb/conf/maxkb.env
mkctl reload
```

若安装目录下还有 `/opt/maxkb/.env`，它是 Compose 编排变量；数据库地址等参数可能同时出现在两个文件中，修改时需保持一致。修改过 `MAXKB_BASE` 时，把 `/opt/maxkb` 换成 `${MAXKB_BASE}/maxkb`。

:::warning[install.conf 仅在安装前生效]
已安装环境修改 `install.conf` 不会生效，请修改 `maxkb.env`（及 `.env`）后执行 `mkctl reload`。
:::

### 3.2 在线安装

在线安装没有 `maxkb.env`，参数通过 `-e` 或 `--env-file` 传入，容器创建后不能再改。使用 `--env-file` 时，修改宿主机上的 env 文件后同样需要重建容器：

```sh
docker rm -f maxkb

docker run -d --name=maxkb --restart=always \
  -p 8080:8080 \
  -v ~/.maxkb:/opt/maxkb \
  -e MAXKB_LOG_LEVEL=DEBUG \
  registry.fit2cloud.com/maxkb/maxkb
```

:::warning[重建前确认挂载路径]
重建容器只删除容器本身，数据目录不受影响。执行 `docker rm` 前先用 `docker inspect maxkb` 确认 `-v` 的宿主机路径，避免新容器挂载到空目录。
:::

### 3.3 配置文件模式（可选）

设置 `MAXKB_CONFIG_TYPE=FILE` 时，使用宿主机数据目录下的 `conf/config.yml`（默认 `/opt/maxkb/conf/config.yml`）。该文件默认不存在，需创建；已存在则直接编辑。配置文件中的键名不带 `MAXKB_` 前缀。

```sh
vi /opt/maxkb/conf/config.yml
```

```yaml
DB_HOST: 127.0.0.1
DB_PORT: 5432
LOG_LEVEL: INFO
LOG_RETENTION_DAYS: 7
```

修改后重启容器；离线安装执行 `mkctl reload`。

```sh
docker restart maxkb
```

:::note[配置文件读取顺序]
`conf` 目录按 `config_example.yml`、`config.yaml`、`config.yml` 的顺序读取，命中第一个文件即停止。使用 `config.yml` 时，请确认同目录不存在前两个文件，否则修改不会生效。
:::

## 4 参数说明

表中参数名即环境变量名；离线安装在宿主机的 `maxkb.env` 中修改，在线安装通过 `-e` 传入。

### 4.1 应用与日志参数

包含配置读取方式、日志输出与留存，以及会话、上传和工作进程参数。

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 2  应用与日志参数</div>

<table style={{display:'table', width:'100%', maxWidth:'100%', tableLayout:'fixed', borderCollapse:'collapse', borderSpacing:'0', border:'1px solid #d9dee8'}}>
<thead>
<tr><th style={{width:'34%', padding:'8px', textAlign:'left'}}>参数名称</th><th style={{width:'22%', padding:'8px', textAlign:'left'}}>默认值</th><th style={{width:'44%', padding:'8px', textAlign:'left'}}>说明</th></tr>
</thead>
<tbody>
<tr><td style={{padding:'8px'}}>MAXKB_CONFIG_TYPE</td><td style={{padding:'8px'}}>ENV</td><td style={{padding:'8px'}}>配置来源：<code>ENV</code> 读取环境变量，<code>FILE</code> 读取 <code>conf/config.yml</code></td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_LOG_LEVEL</td><td style={{padding:'8px'}}>INFO</td><td style={{padding:'8px'}}>日志级别，可选 <code>DEBUG</code>、<code>INFO</code>、<code>WARNING</code>、<code>ERROR</code></td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_LOG_RETENTION_DAYS</td><td style={{padding:'8px'}}>7</td><td style={{padding:'8px'}}>归档日志保留天数</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_SECRET_KEY</td><td style={{padding:'8px'}}>启动时随机生成</td><td style={{padding:'8px'}}>会话签名密钥；不固定时，容器重启后登录状态失效</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_SESSION_TIMEOUT</td><td style={{padding:'8px'}}>28800</td><td style={{padding:'8px'}}>登录会话超时时间，单位为秒</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DATA_UPLOAD_MAX_MEMORY_SIZE</td><td style={{padding:'8px'}}>104857600</td><td style={{padding:'8px'}}>上传与分段导入的内存上限，单位为字节，默认 100 MiB</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_CORE_WORKER</td><td style={{padding:'8px'}}>按 CPU 自动计算</td><td style={{padding:'8px'}}>Web 工作进程数</td></tr>
</tbody>
</table>

### 4.2 数据库、缓存与存储参数

包含数据库、缓存、对象存储和向量库的连接参数。

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 3  数据库、缓存与存储参数</div>

<table style={{display:'table', width:'100%', maxWidth:'100%', tableLayout:'fixed', borderCollapse:'collapse', borderSpacing:'0', border:'1px solid #d9dee8'}}>
<thead>
<tr><th style={{width:'34%', padding:'8px', textAlign:'left'}}>参数名称</th><th style={{width:'22%', padding:'8px', textAlign:'left'}}>默认值</th><th style={{width:'44%', padding:'8px', textAlign:'left'}}>说明</th></tr>
</thead>
<tbody>
<tr><td style={{padding:'8px'}}>MAXKB_DB_HOST</td><td style={{padding:'8px'}}>127.0.0.1</td><td style={{padding:'8px'}}>PostgreSQL 地址，使用外置库时填写实际地址</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DB_PORT</td><td style={{padding:'8px'}}>5432</td><td style={{padding:'8px'}}>PostgreSQL 端口</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DB_NAME</td><td style={{padding:'8px'}}>maxkb</td><td style={{padding:'8px'}}>数据库名称</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DB_USER</td><td style={{padding:'8px'}}>root</td><td style={{padding:'8px'}}>数据库用户名</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DB_PASSWORD</td><td style={{padding:'8px'}}>Password123@postgres</td><td style={{padding:'8px'}}>数据库密码</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_DB_MAX_OVERFLOW</td><td style={{padding:'8px'}}>80</td><td style={{padding:'8px'}}>数据库连接池溢出上限</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_REDIS_HOST</td><td style={{padding:'8px'}}>127.0.0.1</td><td style={{padding:'8px'}}>Redis 地址，使用外置缓存时填写实际地址</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_REDIS_PORT</td><td style={{padding:'8px'}}>6379</td><td style={{padding:'8px'}}>Redis 端口</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_REDIS_DB</td><td style={{padding:'8px'}}>0</td><td style={{padding:'8px'}}>Redis 库序号</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_REDIS_PASSWORD</td><td style={{padding:'8px'}}>Password123@redis</td><td style={{padding:'8px'}}>Redis 密码</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_REDIS_MAX_CONNECTIONS</td><td style={{padding:'8px'}}>100</td><td style={{padding:'8px'}}>Redis 最大连接数</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_S3_ENDPOINT</td><td style={{padding:'8px'}}>http://127.0.0.1:8333</td><td style={{padding:'8px'}}>对象存储地址，使用外置 S3 时填写实际地址</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_S3_BUCKET</td><td style={{padding:'8px'}}>maxkb</td><td style={{padding:'8px'}}>对象存储桶名称</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_S3_ACCESS_KEY</td><td style={{padding:'8px'}}>seaweedfsadmin</td><td style={{padding:'8px'}}>对象存储访问密钥</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_S3_SECRET_KEY</td><td style={{padding:'8px'}}>seaweedfsadmin</td><td style={{padding:'8px'}}>对象存储密钥</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_VECTOR_STORE_NAME</td><td style={{padding:'8px'}}></td><td style={{padding:'8px'}}>向量库类型；留空时按是否配置 <code>MAXKB_MILVUS_URI</code> 自动判断</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_MILVUS_URI</td><td style={{padding:'8px'}}></td><td style={{padding:'8px'}}>Milvus 连接地址，配置后启用 Milvus</td></tr>
<tr><td style={{padding:'8px'}}>MAXKB_MILVUS_TOKEN</td><td style={{padding:'8px'}}></td><td style={{padding:'8px'}}>Milvus 鉴权令牌</td></tr>
<tr><td style={{padding:'8px'}}>POSTGRES_MAX_CONNECTIONS</td><td style={{padding:'8px'}}>1000</td><td style={{padding:'8px'}}>内置 PostgreSQL 最大连接数，变量名不带 <code>MAXKB_</code> 前缀</td></tr>
</tbody>
</table>

:::note[内置依赖说明]
内置 PostgreSQL、Redis、SeaweedFS 仅在容器内运行，默认不对外暴露端口。使用外置服务时，将上表对应地址改为外部地址即可。使用配置文件模式时，`DB_PASSWORD`、`REDIS_PASSWORD` 须与内置服务实际密码（`POSTGRES_PASSWORD`、`REDIS_PASSWORD`）保持一致，否则应用无法连接内置服务。
:::
