---
title: 数据源
---

## 1 概述

数据源用于在工作流知识库中对接外部文件系统，例如企业网盘、文档管理系统或对象存储。导入文档时，数据源按目录与筛选条件列出可选文件，用户勾选后再下载并写入知识库。

数据源不会预先同步外部系统中的全部文档，适合文档数量大、需要按部门或目录分批导入的场景。数据源工具仅用于工作流知识库的编排与文档导入，不能作为智能体技能或普通工作流节点调用。

## 2 创建数据源

在工具页面单击【创建】-【数据源】，打开创建数据源抽屉。

- **名称**：必填。名称左侧为工具图标，可单击图标更换。
- **描述**：说明该数据源对接的系统与适用场景。
- **启动参数**：连接外部系统所需的基础参数，例如服务地址 `api_base`、访问令牌等。需填写参数名、显示名称、组件类型、默认值与是否必填，仅用于连接数据源，不会暴露给工具调用方。
- **输入参数**：数据源对外暴露的入参，需填写参数名、数据类型、来源与是否必填，使用工具时显示。
  - 数据类型支持 string、int、float、dict、array。
  - 来源分为【引用参数】与【自定义】，引用参数表示在知识库工作流节点中引用其他变量传入。
- **工具内容（Python）**：数据源的实现代码，默认提供 `get_form_list`、`get_file_list` 与 `download` 三个函数模板，使用工具时不显示。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/datasource_create.png" alt="图 1  创建数据源" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  创建数据源</div>

## 3 编写数据源代码

数据源的导入界面与文件下载由代码中的函数驱动：

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"16px 0 8px"}}>表 1  数据源函数说明</div>

| 函数 | 作用 | 调用方式 |
| --- | --- | --- |
| `get_form_list` | 返回导入界面的表单字段 | 平台固定调用，入参为当前节点 `node` 与启动参数 |
| `get_file_list` | 返回目录或文件列表 | 在树形字段的 `attrs.fetch_list_function` 中声明后，展开目录时调用 |
| `get_download_file_list` | 返回待下载的文件项 | 可选，定义后平台逐项调用 `download` |
| `download` | 下载文件并返回文件内容 | 导入时调用，需返回文件名与文件字节 |

`get_form_list` 的返回值需符合动态表单的字段结构。下例在导入界面中提供一个可逐级展开的文件树：

```
def get_form_list(node, **kwargs):
    return [
        {
            "field": "file_list",
            "label": "选择文件",
            "input_type": "TreeSelect",
            "required": True,
            "attrs": {
                "lazy": True,
                "fetch_list_function": "get_file_list",
            },
        }
    ]
```

`fetch_list_function` 的值为代码中的函数名，平台只允许调用 `get_form_list` 返回字段中声明过的函数。该函数接收 `current_node`（当前展开的目录节点），返回其下一级目录与文件。文件项需包含 `label`（显示名称）与 `value`（文件标识），可补充 `type`、`leaf` 等字段控制图标与层级：

```
FILE_INDEX = {
    "hr": ["员工手册.pdf", "考勤制度.pdf"],
    "finance": ["费用报销管理办法.pdf"],
}

def get_file_list(**kwargs):
    parent = (kwargs.get("current_node") or {}).get("value")
    if not parent:
        return [
            {"label": "人力资源部", "value": "hr", "type": "folder", "leaf": False},
            {"label": "财务部", "value": "finance", "type": "folder", "leaf": False},
        ]
    return [
        {"label": name, "value": f"{parent}/{name}", "type": "file", "leaf": True}
        for name in FILE_INDEX.get(parent, [])
    ]
```

定义 `get_download_file_list` 后，平台会先调用该函数获取待下载的文件项，再逐项调用 `download`。`download` 返回的 `name` 为写入知识库的文件名，`file_bytes` 为文件内容的 base64 字符串列表：

```
import base64

def get_download_file_list(**kwargs):
    return kwargs.get("file_list") or []

def download(**kwargs):
    item = kwargs.get("download_item") or {}
    content = read_file(item["value"])  # 从外部系统读取文件，返回 bytes
    return {
        "name": item["label"],
        "file_bytes": [base64.b64encode(content).decode()],
    }
```

:::note[说明]
未定义 `get_download_file_list` 时，平台会执行代码中的最后一个函数。为保证下载行为可控，建议按 `get_download_file_list` + `download` 的方式实现下载。
:::

## 4 使用数据源

1. 在工具卡片上打开启用开关。只有已启用的数据源才会出现在知识库工作流的数据源列表中。
2. 进入工作流知识库的编排画布，单击左上角【+】打开添加组件菜单，切换到【数据源】标签页，选择该数据源并添加节点。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/tool/datasource_call.png" alt="图 2  在工作流知识库中添加数据源节点" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 2  在工作流知识库中添加数据源节点</div>

3. 在节点设置中为输入参数赋值，可引用变量或直接填写；发布知识库工作流。
4. 在知识库的【文档】页面单击【导入文档】，在【选择数据源】步骤中选择该数据源，按表单选择目录并勾选文件。若知识库工作流配置了知识库输入参数，单击【下一步】填写后再单击【开始导入】。
5. 导入完成后可在【执行结果】中查看处理情况，单击【前往文档】返回文档列表。

知识库导入使用的是最近一次发布的知识库工作流，修改数据源节点后需重新发布才会生效。

## 5 注意事项

- 数据源启用后才会出现在工作流知识库的数据源列表中；已引用的数据源被禁用后，再次导入文档时会报错。
- 数据源代码在沙箱中执行，代码异常、外部接口超时或文件读取失败都会导致本次导入中断，可在执行结果中查看原因。
- 启动参数加密保存在 MaxKB 中，不会展示在导入界面；请勿将令牌等敏感信息写入代码或输入参数。
- 编辑数据源代码或启动参数会影响所有引用该数据源的知识库，修改前建议先在测试知识库中验证。
