---
title: 1Panel 安装
---

## 1 安装 1Panel


关于 1Panel 的安装部署与基础功能介绍，请参考 [1Panel 官方文档](/1panel/) 。在完成了 1Panel 的安装部署后，根据提示网址打开浏览器进入 1Panel，界面如下。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/1panel.jpg" alt="图 1  1Panel 管理界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  1Panel 管理界面</div>

## 2 安装 MaxKB 


进入应用商店应用列表，在【AI/大模型】分类下找到 MaxKB 应用进行安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/1panel_maxkb.jpg" alt="图 2  1Panel 应用商店中的 MaxKB 应用" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  1Panel 应用商店中的 MaxKB 应用</div>


在安装页面配置 MaxKB 应用参数：

- 名称：要创建的 MaxKB 应用的名称。   
- 版本：选择 MaxKB 的版本。   
- 端口：MaxKB 应用的服务端口。   
- 容器名称：MaxKB 应用容器名称。    
- CPU 限制：MaxKB 应用可以使用的 CPU 核心数。   
- 内存限制：MaxKB 应用可以使用的内存大小。    
- 端口外部访问：MaxKB 应用可以使用 IP:PORT 进行访问（MaxKB 应用必须勾选外部端口访问）。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/maxkb_setting.jpg" alt="图 3  MaxKB 应用安装参数设置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3  MaxKB 应用安装参数设置</div>


点击确认开始安装，页面自将动跳转到已安装应用列表，等待 MaxKB 应用状态变为已启动。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/maxkb-start.jpg" alt="图 4  maxkb启动" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4  maxkb启动</div>

## 3 访问 MaxKB 


安装成功后，通过浏览器访问如下页面登录 MaxKB：   

```
地址: http://目标服务器IP地址:服务运行端口（默认 8080）     
用户名: admin    
密码: MaxKB@123..
``` 

为了安全，admin 第一次登录时将要求修改默认密码，修改密码后，重新登录系统即可使用 MaxKB。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/maxkb/index/login_v3.jpg" alt="图 5  登录成功" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5  登录成功</div>
