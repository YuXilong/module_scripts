# module_scripts

代理客户端模块与脚本集合，目前以 **Shadowrocket 原生模块** 为主。

## 目录结构

```
module_scripts/
├── Shadowrocket/
│   ├── README.md          # 模块使用说明与订阅地址
│   └── module/            # .sgmodule 原生模块文件
└── Scripts/               # 模块引用的 JS 脚本逻辑（按 App 分目录）
    └── Ximalaya/
```

## 模块列表

| 模块 | 文件 | 说明 | 状态 |
|------|------|------|------|
| 喜马拉雅VIP解锁 | `Shadowrocket/module/XimalayaVIP.sgmodule` | 解锁喜马拉雅 VIP / 付费内容 | 模版（逻辑待补充） |

## 设计原理

所有模块统一基于「MITM 解密 → 正则匹配 URL → 脚本改写请求 / 响应 → 回写」的链路：

1. `[MITM] hostname` 声明需要解密的 HTTPS 域名；
2. `[Script]` 用正则匹配目标接口，区分 `http-request` / `http-response`；
3. `script-path` 指向 `Scripts/` 下的 JS，在脚本内改写 JSON 字段后通过 `$done` 回写。

## 免责声明

本仓库仅供学习与技术研究，请勿用于商业或侵权用途，使用产生的后果由使用者自行承担。
