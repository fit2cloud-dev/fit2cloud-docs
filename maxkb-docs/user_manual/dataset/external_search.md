---
title: 外部检索服务
---

如果想在其他应用或智能体中复用当前知识库的检索能力，可以使用外部检索服务。开启后，对话用户凭借自己的 APIKey 就能通过 API 或 MCP 调用知识库检索，而不必在 MaxKB 页面内发起对话。

## 1 开启 API 服务

使用外部检索前，需要先在页面上打开 **API 服务** 开关。

- 开关关闭时，外部应用无法通过 APIKey 调用接口检索当前知识库。
- 开关打开后，对话用户可以使用自己的 APIKey 调用检索接口，也可以按第 3 章的配置接入 MCP 客户端。

开启后，每次调用都需要在请求头中携带对话用户的 APIKey（以 `Bearer` 方式传递），系统校验通过后才会返回检索结果。

<img style={{display:"block",margin:"16px auto",maxWidth:"100%",borderRadius:"8px",boxShadow:"0 4px 16px rgba(16, 24, 40, 0.12)"}} src="/img/maxkb/dataset/external_search_v3.png" alt="图 1  外部检索服务" />

<div style={{textAlign:"center",color:"#8a8f99",fontSize:"13px",margin:"6px 0 20px"}}>图 1  外部检索服务</div>

## 2 通过 API 调用检索

开启 API 服务后，可以参考以下示例发起检索请求。把 `<CHAT_USER_API_KEY>` 换成对话用户的 APIKey；如果需要按图片检索，再把 `<UPLOADED_IMAGE_UUID>` 换成上传图片后得到的标识。

```bash
curl -X POST http://192.168.1.100:8080/chat/api/v3/knowledge/01a23ef2-dds58-72f3-9002-9c1d63fa5299/retrieve \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer <CHAT_USER_API_KEY>' \
-d '{"query_text": "如何使用知识库？", "image_list": [], "top_number": 5, "similarity": 0, "search_mode": "embedding"}'
# image_list: [{"file_id": "<UPLOADED_IMAGE_UUID>"}]
```

在请求体中，可以按需要调整以下参数：

- **query_text**：输入要检索的问题文本。
- **image_list**：需要按图片检索时，传入上传图片得到的文件标识；只做文本检索时传空数组即可。
- **top_number**：返回的检索结果条数，数值越大返回的内容越多。
- **similarity**：相似度阈值，用于过滤相似度较低的结果。
- **search_mode**：指定检索方式，这里使用 `embedding`，按语义相似度检索。

调用成功后，会返回知识库中与问题匹配的检索结果，可以拿这些结果供自己的应用或智能体使用。

## 3 在 MCP 客户端中使用

如果使用的客户端支持 MCP，可以把以下内容加入 MCP 服务配置，让客户端直接检索当前知识库。配置前同样把 `<CHAT_USER_API_KEY>` 换成对话用户的 APIKey。

```json
{
  "knowledge_01a23ef2-dds58-72f3-9002-9c1d63fa5299": {
    "url": "http://192.168.1.100:8080/chat/api/v3/knowledge/01a23ef2-dds58-72f3-9002-9c1d63fa5299/mcp",
    "transport": "streamable_http",
    "headers": {
      "Authorization": "Bearer <CHAT_USER_API_KEY>"
    }
  }
}
```

配置时需要填写：

- **knowledge_&lt;知识库 ID&gt;**：这个 MCP 服务的名称，与知识库 ID 对应。
- **url**：MCP 服务的地址。
- **transport**：填写 MCP 客户端与服务端的通信方式，此处填写 `streamable_http`。
- **headers.Authorization**：填入对话用户的 APIKey，以 `Bearer` 方式传递，用于鉴权。
