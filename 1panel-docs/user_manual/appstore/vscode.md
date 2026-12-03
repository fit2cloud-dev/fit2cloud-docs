---
title: VS Code
---

# 使用 1Panel 可视化安装 VS Code

**code-server** 是一款强大的开源工具，它将 Visual Studio Code (VS Code)带入了基于Web的在线环境。它使您可以通过Web浏览器远程访问和使用VS Code的功能，而无需在本地安装VS Code应用程序。

## 1 打开应用商店

进入 1Panel 控制台后，点击左侧菜单的 **「应用商店」**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/appstores.png" alt="图 1 打开应用商店" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1 打开应用商店</div>

## 2 搜索 VS Code 并安装

在右上角搜索框输入 **VS Code**，点击应用卡片进入详情页，选择 **安装**。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/vs-code.png" alt="图 2 搜索 VS Code 并安装" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2 搜索 VS Code 并安装</div>

## 3 配置安装参数

 你可以根据需要配置

- **名称** (输入框内可自定义应用名称，默认为 code-server)
- **版本** (下拉选择所需的 code-server 版本)
- **端口** (应用的访问端口，默认为 40031)
- **网页访问密码** (设置 code-server 的登录密码)
- **Sudo 密码** (设置应用内 `sudo` 命令的密码)
- **端口外部访问** (开启后，将允许从外部网络访问此应用端口)

确认设置无误后，点击 **确认** 按钮开始安装。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/vs-code_install.png" alt="图 3 配置安装参数——安装 VS Code 的参数配置" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 3 配置安装参数——安装 VS Code 的参数配置</div>

等待安装完成即可

## 4 访问 VS Code 服务

安装完成后，确认 1Panel 配置默认访问地址，已配置过可忽略

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/setting_ip.png" alt="图 4 访问 VS Code 服务界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 4 访问 VS Code 服务界面</div>

返回应用商店，点击 **跳转** 即可访问 VS Code 服务

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/vs-code_jump.png" alt="图 5 访问 VS Code 服务——打开 VS Code 服务地址" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 5 访问 VS Code 服务——打开 VS Code 服务地址</div>

输入安装时设置的访问密码即可

<img style={{display:"block",margin:"16px auto",maxWidth:"100%"}} src="/img/1panel/app/vs-code_view.png" alt="图 6 访问 VS Code 服务界面" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 6 访问 VS Code 服务界面</div>