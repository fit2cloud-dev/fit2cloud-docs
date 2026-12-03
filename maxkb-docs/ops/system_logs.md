---
title: 查看系统日志
description: 介绍 MaxKB 系统日志的存放目录、日志文件分类，以及通过日志文件与 Docker 容器查看日志的方法。
---

## 1 功能简介

MaxKB 以容器方式部署，应用及内置服务的运行日志统一写入数据目录下的 `logs` 文件夹。当服务启动失败、知识库检索异常或接口报错时，可通过日志定位原因。本文介绍日志的存放位置、各日志文件的用途，以及查看日志的常用方法。

## 2 前提条件

- 已使用具备服务器权限的账号登录 MaxKB 所在主机。
- 已确认 MaxKB 的数据目录。离线安装由 `install.conf` 中的 `MAXKB_BASE` 决定，默认为 `/opt`，即 `/opt/maxkb`；在线 `docker run` 常见挂载为 `~/.maxkb:/opt/maxkb`。如已自定义，请按实际路径替换本文示例。
- 使用 Docker 方式查看日志时，主机已安装 Docker，且当前账号可执行 `docker` 命令。

## 3 日志文件目录

日志位于宿主机数据目录的 `logs` 子目录，离线安装默认为 `/opt/maxkb/logs`；修改过 `MAXKB_BASE` 后为 `${MAXKB_BASE}/maxkb/logs`，在线安装常见为 `~/.maxkb/logs`。容器内对应路径同为 `/opt/maxkb/logs`（由源码中的 `LOG_DIR` 决定）。

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  日志文件说明</div>

<table style={{display:'table', width:'100%', maxWidth:'100%', tableLayout:'fixed', borderCollapse:'collapse', borderSpacing:'0', border:'1px solid #d9dee8'}}>
<thead>
<tr><th style={{width:'24%', padding:'8px', textAlign:'left'}}>组件</th><th style={{width:'34%', padding:'8px', textAlign:'left'}}>日志文件</th><th style={{width:'42%', padding:'8px', textAlign:'left'}}>说明</th></tr>
</thead>
<tbody>
<tr><td style={{padding:'8px'}}>MaxKB 应用</td><td style={{padding:'8px'}}><code>maxkb.log</code></td><td style={{padding:'8px'}}>主运行日志，记录接口请求与业务处理过程</td></tr>
<tr><td style={{padding:'8px'}}>MaxKB 应用</td><td style={{padding:'8px'}}><code>drf_exception.log</code></td><td style={{padding:'8px'}}>接口层异常堆栈</td></tr>
<tr><td style={{padding:'8px'}}>MaxKB 应用</td><td style={{padding:'8px'}}><code>unexpected_exception.log</code></td><td style={{padding:'8px'}}>未捕获异常堆栈</td></tr>
<tr><td style={{padding:'8px'}}>Web 服务</td><td style={{padding:'8px'}}><code>gunicorn.log</code></td><td style={{padding:'8px'}}>Web 服务进程输出</td></tr>
<tr><td style={{padding:'8px'}}>异步任务</td><td style={{padding:'8px'}}><code>celery_default.log</code><br /><code>celery_model.log</code></td><td style={{padding:'8px'}}>异步任务与模型处理进程输出</td></tr>
<tr><td style={{padding:'8px'}}>本地模型服务</td><td style={{padding:'8px'}}><code>local_model.log</code></td><td style={{padding:'8px'}}>向量化、重排等本地模型服务输出</td></tr>
<tr><td style={{padding:'8px'}}>内置 Redis</td><td style={{padding:'8px'}}><code>redis.log</code></td><td style={{padding:'8px'}}>Redis 运行日志</td></tr>
</tbody>
</table>

日志按天归档到 `/opt/maxkb/logs/<日期>/` 子目录，默认保留 7 天。`maxkb.log` 等应用日志在每日零点滚动，`gunicorn.log` 等服务日志在每日 23:59 归档并清空当前文件。保留天数由 `MAXKB_LOG_RETENTION_DAYS` 控制。

## 4 查看日志文件

1. 查看日志目录下的文件列表：

```sh
ls -lh /opt/maxkb/logs
```

2. 实时跟踪主日志，排查进行中的问题时使用，按 `Ctrl + C` 结束：

```sh
tail -f /opt/maxkb/logs/maxkb.log
```

3. 查看最近的异常堆栈：

```sh
tail -n 200 /opt/maxkb/logs/drf_exception.log
tail -n 200 /opt/maxkb/logs/unexpected_exception.log
```

4. 检索错误关键字：

```sh
grep -n "ERROR" /opt/maxkb/logs/maxkb.log | tail -n 50
```

5. 数据目录未挂载到默认路径时，可直接进入容器查看：

```sh
docker exec -it maxkb ls -lh /opt/maxkb/logs
```

:::warning[及时留存日志]
日志会按策略滚动并清理。排查重要问题时，请先将相关日志复制到其他目录留存。
:::

## 5 查看容器日志

应用日志会同时输出到容器标准输出，可直接使用 Docker 命令查看。

1. 查看最近的日志：

```sh
docker logs --tail 100 maxkb
```

2. 实时跟踪容器日志，按 `Ctrl + C` 结束：

```sh
docker logs -f maxkb
```

3. 按时间范围查看，例如查看最近 30 分钟的日志：

```sh
docker logs --since 30m maxkb
```

:::note[容器日志的留存范围]
`docker logs` 输出的内容随容器生命周期存在，容器重建（如升级、重新部署）后历史输出不再保留。需要长期留存，请导出宿主机日志目录下的日志文件。
:::

## 6 调整日志级别与留存

默认日志级别为 `INFO`。临时排查问题时可调整为 `DEBUG`，环境变量变更后须重建容器才会生效：

```sh
docker rm -f maxkb

docker run -d --name=maxkb --restart=always \
  -p 8080:8080 \
  -v /opt/maxkb:/opt/maxkb \
  -e MAXKB_LOG_LEVEL=DEBUG \
  registry.fit2cloud.com/maxkb/maxkb
```

需要延长日志保留时间时，在启动参数中增加 `-e MAXKB_LOG_RETENTION_DAYS=15`，按实际天数调整。

:::note[DEBUG 级别的影响]
`DEBUG` 级别会记录更详细的过程信息，日志文件增长较快。问题排查完成后，请及时改回 `INFO`。
:::
