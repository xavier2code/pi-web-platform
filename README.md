# pi-web-platform

打包发行仓库：**原样上游 `@jmfederico/pi-web`（零源码侵入） + 预装平台插件 + 安全默认配置**。

## 定位与原则

1. **不侵入上游源码**：直接消费锁定版本的 `@jmfederico/pi-web` 官方发行包，所有平台能力通过 PI WEB 官方 Plugin API v5（来自主仓 `code-phalanx/packages/pi-web-platform-plugin`）接入。
2. **双形态输出**：
   - **开发桌面端运行时包**：由 `code-phalanx/apps/desktop-launcher`（Layer 1 Go 托盘壳）内置拉起，HTTP/WS 门禁由 Layer 1 本地认证反向代理负责，本包只提供 `pi-web-server` / `pi-web-sessiond` 与平台插件。
   - **PM 云端托管容器基础包**：供 `code-phalanx/containers/pm-pi-runner` 镜像构建使用。
3. **升级上游零冲突**：跟进上游新版本时仅更新 `package.json` 中 `@jmfederico/pi-web` 的锁定版本号并跑通插件契约回归测试。

## 目录结构

```text
pi-web-platform/
├── package.json                 # 锁定 @jmfederico/pi-web 版本与打包脚本
├── config/
│   ├── defaults.desktop.json    # 开发桌面端安全默认配置（供 PI_WEB_DEFAULTS_CONFIG 注入）
│   └── defaults.pm-cloud.json   # PM 云端容器安全默认配置
└── scripts/
    └── bundle-manifest.mjs      # 生成供桌面端与容器消费的发行清单与校验信息
```
