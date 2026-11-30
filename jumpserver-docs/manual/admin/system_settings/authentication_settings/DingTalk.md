---
title: 钉钉 (X-Pack)
---



- 使用`阿里钉钉`的用户作为 JumpServer 登录用户

## 1 创建钉钉应用

- 打开 [钉钉开发平台](https://developers.dingtalk.com/)，用管理员权限用户登录；
- 点击 `企业内部开发` — `创建应用`，应用类型：H5微应用、小程序都可以，开发方式：企业自主开发。
  ![钉钉创建应用](/img/jumpserver/V5_DingTalk_01.png)


- 在创建应用成功后可以查看到应用凭据。
  ![查看应用凭据](/img/jumpserver/V5_DingTalk_02.png)

## 2 配置 JumpServer 钉钉认证
- 在系统设置认证设置中的集成页面找到钉钉认证方式并且开启
![配置钉钉认证](/img/jumpserver/V5_DingTalk_03.png)

- 把钉钉获取到的应用凭据 `AgentId`、`AppKey`、`AppSecret` 对应的值填到 JumpServer 钉钉认证里面。
- 映射属性可以将钉钉中的元素映射成堡垒机中的对应用户元素
- 组织可以设置第一次直接使用钉钉登录用户的组织
- 填写完成后可以点击`提交`后可以`测试`确认状态。
  ![配置回调域名](/img/jumpserver/V5_DingTalk_04.png)

## 3 设置钉钉应用
### 安全设置

- 点击钉钉的 `安全设置` 模块页面，配置 `ip白名单` 和 `重定向url`；

  ![配置回调域名](/img/jumpserver/V5_DingTalk_05.png)

- 详细参数说明：

| 参数     | 说明                  |
|--------| --------------------- |
| ip白名单  | JumpServer 实际对外的公网地址。钉钉的白名单限制，你设置此 ip 后，只能通过此 ip 与钉钉 api 通信。 |
| 重定向url | http 或 https 开头的 JumpServer 链接地址。 |

### 3.3 配置权限管理

- 点击钉钉的 `权限管理` 模块页面，模糊搜索 `信息读`。
- 选中 `通讯录个人信息读权限` 和 `成员信息读权限`，点击批量申请。
  ![钉钉出口配置](/img/jumpserver/V5_DingTalk_06.png)

## 4 钉钉账号登陆 JumpServer

- 用户正常使用账号密码登录 JumpServer 后，在`个人信息`里面绑定钉钉账号，绑定完成后就可以使用钉钉账号登录 JumpServer。
  ![钉钉权限配置](/img/jumpserver/V5_DingTalk_07.png)
- 如果是第一次直接使用钉钉认证登录会按照配置的映射关系创建账号
  ![钉钉登陆](/img/jumpserver/V5_DingTalk_08.png)