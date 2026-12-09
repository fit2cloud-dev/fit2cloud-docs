// MaxKB 侧边栏
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  "maxkb": [
    {
      "type": "doc",
      "id": "product_landing",
      "label": "概览",
      "key": "doc:product_landing"
    },
    {
      "type": "doc",
      "id": "index",
      "label": "产品介绍",
      "key": "doc:产品介绍"
    },
    {
      "type": "doc",
      "id": "quick_start",
      "label": "快速入门",
      "key": "doc:快速入门"
    },
    {
      "type": "doc",
      "id": "changelog",
      "label": "更新日志",
      "key": "doc:更新日志"
    },
    {
      "type": "link",
      "label": "购买指南",
      "href": "https://maxkb.cn/price",
      "key": "link:购买指南"
    },
    {
      "type": "doc",
      "id": "system_arch",
      "label": "系统架构",
      "key": "doc:系统架构"
    },
    {
      "type": "category",
      "label": "安装部署",
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "installation/offline_installtion",
          "label": "离线安装",
          "className": "sidebar-item-badge-rec",
          "key": "doc:安装部署/离线安装"
        },
        {
          "type": "doc",
          "id": "installation/online_installtion",
          "label": "在线安装",
          "key": "doc:安装部署/在线安装"
        },
        {
          "type": "doc",
          "id": "installation/1panel_installtion",
          "label": "1Panel 安装",
          "key": "doc:安装部署/1Panel 安装"
        },
        {
          "type": "doc",
          "id": "installation/aliyun",
          "label": "阿里云安装",
          "key": "doc:安装部署/阿里云安装"
        },
        {
          "type": "doc",
          "id": "installation/migrate",
          "label": "V2 升级 V3",
          "className": "sidebar-item-badge-hot",
          "key": "doc:安装部署/迁移工具"
        },
        {
          "type": "doc",
          "id": "installation/cli",
          "label": "命令行工具",
          "key": "doc:安装部署/命令行工具"
        },
        {
          "type": "doc",
          "id": "installation/backup",
          "label": "备份还原",
          "key": "doc:安装部署/备份还原"
        }
      ],
      "key": "cat:安装部署"
    },
    {
      "type": "category",
      "label": "功能手册",
      "collapsed": true,
      "items": [
        {
          "type": "category",
          "label": "首页",
          "collapsed": true,
          "items": [
            {
              "type": "doc",
              "id": "user_manual/index/index",
              "label": "概览",
              "key": "doc:功能手册/首页/概览"
            }
          ],
          "key": "cat:功能手册/首页"
        },
        {
          "type": "category",
          "label": "模型",
          "collapsed": true,
          "items": [
            {
              "type": "doc",
              "id": "user_manual/model/model_summary",
              "label": "模型概述",
              "key": "doc:功能手册/模型/模型概述"
            },
            {
              "type": "category",
              "label": "模型对接",
              "collapsed": true,
              "items": [
                {
                  "type": "category",
                  "label": "公有模型",
                  "collapsed": true,
                  "items": [
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/bailian_model",
                      "label": "对接阿里云百炼",
                      "key": "doc:功能手册/模型/模型对接/对接阿里云百炼"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/anthropic_model",
                      "label": "对接Anthropic",
                      "key": "doc:功能手册/模型/模型对接/对接Anthropic"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/amazon_bedrock_model",
                      "label": "对接Amazon Bedrock",
                      "key": "doc:功能手册/模型/模型对接/对接Amazon Bedrock"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/azure_openai_model",
                      "label": "对接Azure OpenAI",
                      "key": "doc:功能手册/模型/模型对接/对接Azure OpenAI"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/deepseek_model",
                      "label": "对接DeepSeek",
                      "key": "doc:功能手册/模型/模型对接/对接DeepSeek"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/gemini_model",
                      "label": "对接Gemini",
                      "key": "doc:功能手册/模型/模型对接/对接Gemini"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/kimi_model",
                      "label": "对接Kimi",
                      "key": "doc:功能手册/模型/模型对接/对接Kimi"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/openai_model",
                      "label": "对接OpenAI",
                      "key": "doc:功能手册/模型/模型对接/对接OpenAI"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/1panel_ai_gateway_model",
                      "label": "对接1Panel AI 网关",
                      "key": "doc:功能手册/模型/模型对接/对接1Panel AI 网关"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/Regolo_model",
                      "label": "对接Regolo",
                      "key": "doc:功能手册/模型/模型对接/对接Regolo"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/siliconflow_model",
                      "label": "对接SILICONFLOW",
                      "key": "doc:功能手册/模型/模型对接/对接SILICONFLOW"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/tencentcloud_model",
                      "label": "对接腾讯云",
                      "key": "doc:功能手册/模型/模型对接/对接腾讯云"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/hunyuan_model",
                      "label": "对接腾讯混元",
                      "key": "doc:功能手册/模型/模型对接/对接腾讯混元"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/doubao_model",
                      "label": "对接火山引擎",
                      "key": "doc:功能手册/模型/模型对接/对接火山引擎"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/qianfan_model",
                      "label": "对接百度千帆",
                      "key": "doc:功能手册/模型/模型对接/对接百度千帆"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/spark_model",
                      "label": "对接讯飞星火",
                      "key": "doc:功能手册/模型/模型对接/对接讯飞星火"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/zhipu_model",
                      "label": "对接智谱AI",
                      "key": "doc:功能手册/模型/模型对接/对接智谱AI"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/public_model/minimax",
                      "label": "对接MiniMax",
                      "key": "doc:功能手册/模型/模型对接/对接MiniMax"
                    }
                  ],
                  "key": "cat:功能手册/模型/模型对接/公有模型"
                },
                {
                  "type": "category",
                  "label": "私有模型",
                  "collapsed": true,
                  "items": [
                    {
                      "type": "doc",
                      "id": "user_manual/model/private_model/local_model",
                      "label": "对接本地大模型",
                      "key": "doc:功能手册/模型/模型对接/对接本地大模型"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/private_model/ollama_model",
                      "label": "对接Ollama",
                      "key": "doc:功能手册/模型/模型对接/对接Ollama"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/private_model/vllm_model",
                      "label": "对接vLLM",
                      "key": "doc:功能手册/模型/模型对接/对接vLLM"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/private_model/X-Infer_model",
                      "label": "对接Xorbits Inference",
                      "key": "doc:功能手册/模型/模型对接/对接Xorbits Inference"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/model/private_model/dockerai_model",
                      "label": "对接Docker AI",
                      "key": "doc:功能手册/模型/模型对接/对接Docker AI"
                    }
                  ],
                  "key": "cat:功能手册/模型/模型对接/私有模型"
                }
              ],
              "key": "cat:功能手册/模型/模型对接"
            },
            {
              "type": "doc",
              "id": "user_manual/model/model_param",
              "label": "模型管理",
              "key": "doc:功能手册/模型/模型管理"
            }
          ],
          "key": "cat:功能手册/模型"
        },
        {
          "type": "category",
          "label": "工具",
          "collapsed": true,
          "items": [
            {
              "type": "doc",
              "id": "user_manual/tool/tool",
              "label": "工具概览",
              "key": "doc:功能手册/工具/工具概览"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/custom_tool",
              "label": "工具",
              "key": "doc:功能手册/工具/工具"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/workflow_tool",
              "label": "工作流",
              "key": "doc:功能手册/工具/工作流"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/skill",
              "label": "Skills",
              "key": "doc:功能手册/工具/Skills"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/mcp",
              "label": "MCP",
              "key": "doc:功能手册/工具/MCP"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/datasource",
              "label": "数据源",
              "key": "doc:功能手册/工具/数据源"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/import_create",
              "label": "导入创建",
              "key": "doc:功能手册/工具/导入创建"
            },
            {
              "type": "doc",
              "id": "user_manual/tool/tool_param",
              "label": "工具操作",
              "key": "doc:功能手册/工具/工具操作"
            }
          ],
          "key": "cat:功能手册/工具"
        },
        {
          "type": "category",
          "label": "知识库",
          "collapsed": true,
          "key": "cat:功能手册/知识库",
          "items": [
            {
              "type": "doc",
              "id": "user_manual/dataset/overview",
              "label": "知识库概述",
              "key": "doc:功能手册/知识库/知识库概述"
            },
            {
              "type": "doc",
              "id": "user_manual/dataset/create_knowledge_base",
              "label": "创建知识库",
              "key": "doc:功能手册/知识库/创建知识库"
            },
            {
              "type": "doc",
              "id": "user_manual/dataset/knowledge_base_operation",
              "label": "知识库操作",
              "key": "doc:功能手册/知识库/知识库操作"
            },
            {
              "type": "category",
              "label": "资料库",
              "collapsed": true,
              "key": "cat:功能手册/知识库/资料库",
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/dataset/doclist",
                  "label": "文档",
                  "key": "doc:功能手册/知识库/资料库/文档"
                },
                {
                  "type": "doc",
                  "id": "user_manual/dataset/image",
                  "label": "图片",
                  "key": "doc:功能手册/知识库/资料库/图片"
                },
                {
                  "type": "doc",
                  "id": "user_manual/dataset/tag",
                  "label": "标签管理",
                  "key": "doc:功能手册/知识库/资料库/标签管理"
                }
              ]
            },
            {
              "type": "doc",
              "id": "user_manual/dataset/workflow",
              "label": "工作流",
              "key": "doc:功能手册/知识库/工作流"
            },
            {
              "type": "category",
              "label": "检索优化",
              "collapsed": true,
              "key": "cat:功能手册/知识库/检索优化",
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/dataset/hit-testing",
                  "label": "召回测试",
                  "key": "doc:功能手册/知识库/检索优化/召回测试"
                },
                {
                  "type": "doc",
                  "id": "user_manual/dataset/problem",
                  "label": "问题",
                  "key": "doc:功能手册/知识库/检索优化/问题"
                },
                {
                  "type": "doc",
                  "id": "user_manual/dataset/word_tokenize",
                  "label": "自定义分词",
                  "key": "doc:功能手册/知识库/检索优化/自定义分词"
                }
              ]
            },
            {
              "type": "category",
              "label": "授权与集成",
              "collapsed": true,
              "key": "cat:功能手册/知识库/授权与集成",
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/dataset_chatuser",
                  "label": "对话用户授权",
                  "key": "doc:功能手册/知识库/授权与集成/对话用户授权"
                },
                {
                  "type": "doc",
                  "id": "user_manual/dataset/external_search",
                  "label": "外部检索服务",
                  "key": "doc:功能手册/知识库/授权与集成/外部检索服务"
                }
              ]
            },
            {
              "type": "doc",
              "id": "user_manual/dataset/setting",
              "label": "设置",
              "key": "doc:功能手册/知识库/设置"
            }
          ]
        },
        {
          "type": "category",
          "label": "智能体",
          "collapsed": true,
          "items": [
            {
              "type": "doc",
              "id": "user_manual/app/app",
              "label": "智能体概述",
              "key": "doc:功能手册/智能体/智能体概述"
            },
            {
              "type": "category",
              "label": "智能体创建",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/app/simple_app",
                  "label": "简易智能体",
                  "key": "doc:功能手册/智能体/智能体创建/简易智能体"
                },
                {
                  "type": "category",
                  "label": "高级智能体",
                  "collapsed": true,
                  "key": "cat:功能手册/智能体/智能体创建/高级智能体",
                  "items": [
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow_app",
                      "label": "高级智能体概述",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/高级智能体概述"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/ai_ability",
                      "label": "AI 能力",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/AI 能力"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/knowledge",
                      "label": "知识库",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/知识库"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/business_logic",
                      "label": "业务逻辑",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/业务逻辑"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/data_process",
                      "label": "数据处理",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/数据处理"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/other",
                      "label": "其他",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/其他"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/tool",
                      "label": "工具",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/工具"
                    },
                    {
                      "type": "doc",
                      "id": "user_manual/app/workflow/agent",
                      "label": "智能体",
                      "key": "doc:功能手册/智能体/智能体创建/高级智能体/智能体"
                    }
                  ]
                }
              ],
              "key": "cat:功能手册/智能体/智能体创建"
            },
            {
              "type": "doc",
              "id": "user_manual/app/app-operation",
              "label": "智能体操作",
              "key": "doc:功能手册/智能体/智能体操作"
            },
            {
              "type": "doc",
              "id": "user_manual/X-Pack/app_integrate",
              "label": "发布渠道",
              "key": "doc:功能手册/智能体/发布渠道"
            },
            {
              "type": "doc",
              "id": "user_manual/X-Pack/app_chatueser",
              "label": "对话用户授权",
              "key": "doc:功能手册/智能体/对话用户授权"
            },
            {
              "type": "doc",
              "id": "user_manual/app/log",
              "label": "对话日志",
              "key": "doc:功能手册/智能体/对话日志"
            }
          ],
          "key": "cat:功能手册/智能体"
        },
        {
          "type": "doc",
          "id": "user_manual/trigger/trigger",
          "label": "触发器",
          "key": "doc:功能手册/触发器"
        },
        {
          "type": "category",
          "label": "门户管理",
          "className": "sidebar-item-badge-new",
          "collapsed": true,
          "key": "cat:功能手册/门户管理",
          "items": [
            {
              "type": "doc",
              "id": "user_manual/X-Pack/portal_overview",
              "label": "门户概览",
              "key": "doc:功能手册/门户管理/门户概览"
            },
            {
              "type": "doc",
              "id": "user_manual/X-Pack/portal_use",
              "label": "门户使用",
              "key": "doc:功能手册/门户管理/门户使用"
            }
          ]
        },
        {
          "type": "category",
          "label": "系统管理",
          "collapsed": true,
          "key": "cat:功能手册/系统管理",
          "items": [
            {
              "type": "doc",
              "id": "user_manual/X-Pack/sys_overview",
              "label": "概览",
              "key": "doc:功能手册/系统管理/概览"
            },
            {
              "type": "category",
              "label": "身份与权限",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/user",
                  "label": "用户管理",
                  "key": "doc:功能手册/系统管理/身份与权限/用户管理"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/role",
                  "label": "角色管理",
                  "key": "doc:功能手册/系统管理/身份与权限/角色管理"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/workspace",
                  "label": "工作空间",
                  "key": "doc:功能手册/系统管理/身份与权限/工作空间"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/user_group",
                  "label": "用户组",
                  "key": "doc:功能手册/系统管理/身份与权限/用户组"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/authorization_resources",
                  "label": "资源授权",
                  "key": "doc:功能手册/系统管理/身份与权限/资源授权"
                }
              ],
              "key": "cat:功能手册/系统管理/身份与权限"
            },
            {
              "type": "category",
              "label": "资源管理",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/resource_agent",
                  "label": "智能体",
                  "key": "doc:功能手册/系统管理/资源管理/智能体"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/resource_dataset",
                  "label": "知识库",
                  "key": "doc:功能手册/系统管理/资源管理/知识库"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/resource_tool",
                  "label": "工具",
                  "key": "doc:功能手册/系统管理/资源管理/工具"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/resource_model",
                  "label": "模型",
                  "key": "doc:功能手册/系统管理/资源管理/模型"
                }
              ],
              "key": "cat:功能手册/系统管理/资源管理"
            },
            {
              "type": "category",
              "label": "共享资源",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/shared_dataset",
                  "label": "知识库",
                  "key": "doc:功能手册/系统管理/共享资源/知识库"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/shared_tool",
                  "label": "工具",
                  "key": "doc:功能手册/系统管理/共享资源/工具"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/shared_model",
                  "label": "模型",
                  "key": "doc:功能手册/系统管理/共享资源/模型"
                }
              ],
              "key": "cat:功能手册/系统管理/共享资源"
            },
            {
              "type": "category",
              "label": "对话端管理",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/chat_user",
                  "label": "对话用户",
                  "key": "doc:功能手册/系统管理/对话端管理/对话用户"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/dialog_user_group",
                  "label": "对话用户组",
                  "key": "doc:功能手册/系统管理/对话端管理/对话用户组"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/dialog_user_auth",
                  "label": "对话用户认证",
                  "key": "doc:功能手册/系统管理/对话端管理/对话用户认证"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/portal_access",
                  "label": "门户访问设置",
                  "key": "doc:功能手册/系统管理/对话端管理/门户访问设置"
                }
              ],
              "key": "cat:功能手册/系统管理/对话端管理"
            },
            {
              "type": "category",
              "label": "系统设置",
              "collapsed": true,
              "items": [
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/login_auth",
                  "label": "系统用户认证",
                  "key": "doc:功能手册/系统管理/系统设置/系统用户认证"
                },
                {
                  "type": "doc",
                  "id": "user_manual/X-Pack/theme_settings",
                  "label": "外观设置",
                  "key": "doc:功能手册/系统管理/系统设置/外观设置"
                },
                {
                  "type": "doc",
                  "id": "user_manual/email",
                  "label": "邮箱设置",
                  "key": "doc:功能手册/系统管理/系统设置/邮箱设置"
                }
              ],
              "key": "cat:功能手册/系统管理/系统设置"
            },
            {
              "type": "doc",
              "id": "user_manual/X-Pack/operation_log",
              "label": "操作日志",
              "key": "doc:功能手册/系统管理/操作日志"
            }
          ]
        },
        {
          "type": "doc",
          "id": "user_manual/Customlanguage",
          "label": "自定义语言包",
          "key": "doc:功能手册/自定义语言包"
        },
        {
          "type": "doc",
          "id": "user_manual/X-Pack/system_API",
          "label": "系统API",
          "key": "doc:功能手册/系统API"
        }
      ],
      "key": "cat:功能手册"
    },
    {
      "type": "category",
      "label": "运维指南",
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "ops/config_files",
          "label": "配置文件说明",
          "key": "doc:运维指南/配置文件说明"
        },
        {
          "type": "doc",
          "id": "ops/system_logs",
          "label": "查看系统日志",
          "key": "doc:运维指南/查看系统日志"
        }
      ],
      "key": "cat:运维指南"
    },
    {
      "type": "category",
      "label": "常见问题",
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "faq/community_faq",
          "label": "常见问题",
          "key": "doc:常见问题/常见问题"
        },
        {
          "type": "doc",
          "id": "faq/install_configuration",
          "label": "安装部署",
          "key": "doc:常见问题/安装部署"
        },
        {
          "type": "doc",
          "id": "faq/system_management",
          "label": "系统管理",
          "key": "doc:常见问题/系统管理"
        },
        {
          "type": "doc",
          "id": "faq/function_library",
          "label": "工具",
          "key": "doc:常见问题/工具"
        },
        {
          "type": "doc",
          "id": "faq/knowledge_base",
          "label": "知识库",
          "key": "doc:常见问题/知识库"
        },
        {
          "type": "doc",
          "id": "faq/apply_setting",
          "label": "智能体",
          "key": "doc:常见问题/智能体"
        }
      ],
      "key": "cat:常见问题"
    },
    {
      "type": "category",
      "label": "实践教程",
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "user_manual/choose_model_dataset",
          "label": "问答页面自主选择模型或知识库",
          "key": "doc:实践教程/问答页面自主选择模型或知识库"
        },
        {
          "type": "doc",
          "id": "user_manual/chat_to_API",
          "label": "通过 API KEY 进行对话",
          "key": "doc:实践教程/通过 API KEY 进行对话"
        },
        {
          "type": "doc",
          "id": "faq/Offline_install_OllamaModel",
          "label": "Ollama 离线部署 LLM 模型",
          "key": "doc:实践教程/Ollama 离线部署 LLM 模型"
        },
        {
          "type": "doc",
          "id": "faq/GPU_runOllama",
          "label": "Ollama 使用 GPU 运行 LLM 模型",
          "key": "doc:实践教程/Ollama 使用 GPU 运行 LLM 模型"
        },
        {
          "type": "doc",
          "id": "faq/wps_contract_review",
          "label": "WPS合同审核助手的设计与实现",
          "key": "doc:实践教程/WPS合同审核助手的设计与实现"
        },
        {
          "type": "doc",
          "id": "faq/maxkb_multimodal_workflow",
          "label": "通过知识库工作流构建MaxKB图、音、视多模态知识",
          "key": "doc:实践教程/通过知识库工作流构建MaxKB图、音、视多模态知识"
        },
        {
          "type": "doc",
          "id": "faq/doc_segment",
          "label": "知识库文档如何合理分段",
          "key": "doc:实践教程/知识库文档如何合理分段"
        },
        {
          "type": "doc",
          "id": "user_manual/workbuddy_maxkb_skills",
          "label": "WorkBuddy + MaxKB 技能",
          "key": "doc:实践教程/WorkBuddy + MaxKB 技能"
        }
      ],
      "key": "cat:实践教程"
    },
    {
      "type": "category",
      "label": "MaxKB Skills 技能",
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "Skills/MaxKB_Skills",
          "label": "MaxKB Skills",
          "key": "doc:MaxKB Skills 技能/MaxKB Skills"
        }
      ],
      "key": "cat:MaxKB Skills 技能"
    },
    {
      "type": "doc",
      "id": "contact",
      "label": "联系我们",
      "key": "doc:联系我们"
    }
  ]
};

export default sidebars;
