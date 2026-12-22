<p align="center">
  <img src="docs/assets/app-icon.png" width="96" height="96" alt="值物 WorthIt 图标" />
</p>

<h1 align="center">值物 · WorthIt</h1>

<p align="center">
  <strong>看见每一件物品的真实日均成本 — 资产清单、订阅账单、速比价与购买力换算</strong><br />
  <sub>Local-First Personal Asset ROI, Subscription Manager &amp; Smart Price Comparator for Android &amp; Windows</sub>
</p>

<p align="center">
  <a href="https://qim777.github.io/worthitem/"><img src="https://img.shields.io/badge/官网_Website-qim777.github.io%2Fworthitem-2B7FFF?style=flat-square" alt="Website" /></a>
  <a href="https://github.com/qim777/worthitem/releases/latest"><img src="https://img.shields.io/github/v/release/qim777/worthitem?style=flat-square&color=10B981&label=Latest" alt="Latest Release" /></a>
  <a href="https://github.com/qim777/worthitem/releases/latest"><img src="https://img.shields.io/github/downloads/qim777/worthitem/total?style=flat-square&color=6366F1&label=Downloads" alt="Downloads" /></a>
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20Windows-111827?style=flat-square" alt="Platform" />
</p>

<p align="center">
  <a href="https://qim777.github.io/worthitem/">🌐 产品官网</a> ·
  <a href="https://github.com/qim777/worthitem/releases/latest">📥 下载最新版</a> ·
  <a href="https://qim777.github.io/worthitem/privacy.html">🔒 隐私政策</a> ·
  <a href="https://qim777.github.io/worthitem/terms.html">📄 用户协议</a> ·
  <a href="https://github.com/qim777/worthitem/issues">💬 问题反馈</a>
</p>

---

## ✨ 核心特性

| 模块 | 能力亮点 |
| --- | --- |
| **📦 资产清单与 TCO 折旧** | 记录购入价、延保/配件等衍生支出，自动计算**总投入（TCO）、单次使用成本、日均摊销与回本进度**，支持一键 `+1` 使用打卡、保修提醒与转卖/退役生命周期管理。 |
| **📅 订阅管家与账单追踪** | 集中管理月付/季付/年付订阅，支持**多币种自动汇率换算**、家庭组/拼车均摊、即将到期提醒与历史续费流水，彻底清理“吃灰”自动扣款。 |
| **⚖️ 三段式比价工作台** | **购买力换算**（把消费金额直观换算成咖啡杯数、工时、黄金克数或股票份额）+ **临时速比价**（自动归一化 `ml/L`、`g/斤/kg`、满减/折扣/赠品，并支持多品日均成本 PK 与商品口令解析）+ **市场行情模板**。 |
| **📊 洞察日历与分析** | 使用活跃热力图、月度订阅账单日历、高频使用排行与消费结构分析，全面适配浅色 / 深色模式。 |
| **💻 Windows 桌面工作台 & MCP** | 专为宽屏优化的侧边栏 + 表格/双栏工作台（快捷键 `Ctrl+F`），并内置本地回环 **MCP Server**，支持接入 Claude Desktop / Cursor 等 AI 助手查询资产与订阅。 |
| **🎨 个性化视觉定制** | 静瓷轻磨砂设计语言，支持自定义主题种子色、浅/深色跟随系统、各标签页独立背景图与中英双语切换。 |
| **🔐 本地优先与隐私可控** | 默认完全离线运行，不强制登录；可选云端同步与自有 **WebDAV** 网盘备份；支持标准系统密码管理器 **Autofill**、一键 JSON 数据导出与云端账号彻底注销。 |

---

## 📸 界面预览

### 移动端（浅色 / 深色）

<p align="center">
  <img src="docs/assets/shots/mobile-assets-light.png" width="31%" alt="资产清单首页" />
  <img src="docs/assets/shots/mobile-asset-detail.png" width="31%" alt="资产详情与 TCO" />
  <img src="docs/assets/shots/mobile-subscriptions.png" width="31%" alt="订阅管理与多币种" />
</p>
<p align="center">
  <img src="docs/assets/shots/mobile-quick-compare.png" width="31%" alt="临时速比价单价折算" />
  <img src="docs/assets/shots/mobile-compare-power.png" width="31%" alt="购买力换算对比" />
  <img src="docs/assets/shots/mobile-insights-dark.png" width="31%" alt="深色模式洞察日历" />
</p>

### Windows 桌面端（宽屏双栏工作台）

<p align="center">
  <img src="docs/assets/shots/desktop-assets-light.png" width="49%" alt="Windows 桌面端资产工作台" />
  <img src="docs/assets/shots/desktop-compare-dark.png" width="49%" alt="Windows 桌面端深色速比价工作台" />
</p>

---

## 📥 下载与安装

前往 [**Releases 最新版本页**](https://github.com/qim777/worthitem/releases/latest)（或在 [**产品官网**](https://qim777.github.io/worthitem/#download) 按当前设备自动匹配下载）：

| 平台 | 推荐安装包 | 说明 |
| --- | --- | --- |
| **Android（主流 64 位手机）** | `app-arm64-v8a-global-release.apk` | **首选**，体积最小，适配近 8 年绝大部分安卓手机 |
| **Android（全架构通用）** | `app-global-release.apk` | 不确定手机架构时选这个，包含全部 ABI |
| **Android（旧 32 位 / 模拟器）** | `app-armeabi-v7a-global-release.apk` / `app-x86_64-global-release.apk` | 兼容老旧 32 位设备或 x86_64 安卓模拟器 |
| **Windows 10 / 11 (x64)** | `WorthIt-*-windows-x64.zip` | 绿色便携包，**解压整个文件夹后**双击 `fistflutterapp.exe` 即可运行，无需安装 |

> 提示：应用内置中 / 英双语切换，全球版（WorthIt）默认支持跟随系统语言或在「通用设置」中自由切换中文 / English 与主结算币种。

---

## 💬 反馈与合规

- **Bug 反馈 / 功能建议**：[提交 GitHub Issue](https://github.com/qim777/worthitem/issues) 或联系 QQ：`1081589315`
- **隐私政策**：[https://qim777.github.io/worthitem/privacy.html](https://qim777.github.io/worthitem/privacy.html)
- **用户协议**：[https://qim777.github.io/worthitem/terms.html](https://qim777.github.io/worthitem/terms.html)
