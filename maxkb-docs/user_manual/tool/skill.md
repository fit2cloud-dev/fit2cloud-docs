---
title: Skills
---

## 1 概述

Skills 以 ZIP 压缩包的形式封装可复用的技能：压缩包中包含技能说明文件与脚本，MaxKB 在运行时将其解压到沙箱的 `/skills` 目录，由智能体根据技能说明按需加载和执行。

适合将已按 Agent Skills 规范开发好的技能直接导入 MaxKB，复用其中的脚本、模板与调用流程，无需改写成工具代码。

## 2 创建 Skill

在工具页面单击【创建】-【Skills】，打开创建 Skill 抽屉。

- **名称**：必填。名称左侧为工具图标，可单击图标更换。
- **描述**：说明该技能的用途与使用注意事项。
- **启动参数**：技能运行所需的基础参数，例如 API Key、服务地址。需填写参数名、显示名称、组件类型、默认值与是否必填。
- **Skill 文件**：必填，仅支持 `.zip` 文件，大小须小于 100 MB。上传后会显示文件名与大小，可单击【更换文件】重新上传，也可单击删除图标移除；编辑已有 Skill 时，可单击文件右侧的下载图标获取当前压缩包。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/skill_create.png" alt="图 1  创建 Skill" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建 Skill</div>

## 3 Skill 压缩包结构

压缩包解压后，包含 `SKILL.md` 的目录即被视为一个技能，`SKILL.md` 同级可放置脚本、模板等文件：

```
text-summary/
├── SKILL.md
└── scripts/
    └── summarize.py
```

`SKILL.md` 由 YAML frontmatter 与正文组成。frontmatter 声明技能元数据，正文写清技能的使用方式，供模型在调用时阅读：

```
---
name: text-summary
description: "把长文本拆分为最多 N 条要点摘要，用户需要压缩长文或提炼要点时使用。"
---

# 文本摘要

读取用户提供的文本，按要点输出摘要，最多返回 N 条。
```

- `name`：技能标识，仅支持小写字母、数字与连字符，且需与所在目录名一致。
- `description`：说明技能能做什么、什么场景下使用，模型据此判断是否加载该技能。
- 正文与脚本中使用相对路径引用同目录下的其他文件。

:::warning[注意]
压缩包需保留顶层技能目录，不要将 `SKILL.md` 直接放在压缩包根目录。压缩包内不要包含 `__MACOSX` 目录、绝对路径或以 `..` 开头的路径，也不要混入说明文件或无关目录，以免平台扫描到无效的技能定义。
:::

## 4 启动参数

创建或编辑 Skill 时填写的启动参数会以 `KEY=VALUE` 的形式写入每个技能目录下的 `.env` 文件，技能脚本可按需读取：

```
import os

def load_env(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            if "=" in line and not line.startswith("#"):
                key, value = line.strip().split("=", 1)
                os.environ.setdefault(key, value)
```

启动参数属于工具配置，不会显示在使用界面；参数值会加密保存在 MaxKB 中。

## 5 调用 Skills

新创建的 Skill 默认为【已禁用】状态，在工具卡片上打开启用开关后生效；若启动参数未填写且未设置默认值，启用时会先弹出启动参数填写抽屉。

在编排画布中选中【AI 对话】节点，在【技能】区域单击【Skills】右侧的【+】，勾选需要的 Skill 后单击【确定】即可。执行时，模型根据 `SKILL.md` 的描述判断是否加载该技能，并在沙箱中运行技能目录内的脚本。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/skill_call_agent.png" alt="图 2  在智能体中添加 Skill" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  在智能体中添加 Skill</div>

:::note[说明]
Skills 通过【AI 对话】节点的技能区域调用，不能作为独立节点添加到工作流画布。如需在画布中执行 Python 逻辑，请使用[工具](./custom_tool)或[工作流](./workflow_tool)。
:::

## 6 注意事项

- 仅支持上传 ZIP 格式，文件大小须小于 100 MB；压缩包损坏或路径非法会导致技能不可用。
- 更换压缩包会立即改变技能内容，引用该技能的智能体在下次执行时即使用新版本，建议先在测试智能体中验证。
- 禁用技能后，引用了该技能的智能体再次执行时会报错。
- 如需参考技能包的组织方式，可在智能体卡片上单击【更多】-【导出】-【导出为 Skills】，导出 MaxKB 生成的技能包。
