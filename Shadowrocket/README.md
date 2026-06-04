# Shadowrocket 原生模块

本目录提供 Shadowrocket 可直接导入的 `.sgmodule` 原生模块，无需经 Script-Hub 等工具转换。

## 使用方法

1. 打开 Shadowrocket → 「配置」→「模块」→ 右上角「+」；
2. 粘贴模块的 raw 订阅地址，例如：
   ```
   https://raw.githubusercontent.com/YuXilong/module_scripts/main/Shadowrocket/module/XimalayaVIP.sgmodule
   ```
3. 保存后启用该模块；
4. 在「设置」中开启 MITM 并安装 / 信任 CA 证书（模块依赖 HTTPS 解密）。

## 模块清单

| 模块 | 订阅文件 | 状态 |
|------|----------|------|
| 喜马拉雅VIP解锁 | `module/XimalayaVIP.sgmodule` | 模版（匹配规则与脚本逻辑待补充） |

## 模块格式说明

`.sgmodule` 由元信息头与若干配置段组成：

- `#!name` / `#!desc` / `#!category` 等：模块元信息；
- `[Script]`：脚本规则，`type=http-response/http-request`，`pattern` 为 URL 正则，`script-path` 指向 JS；
- `[MITM] hostname`：声明需要解密的域名。

> 提示：脚本逻辑放在仓库根目录的 `Scripts/` 下，模块通过 raw 链接引用，便于复用与单独更新。
