<div align="center">

# 🤖 AI Switch Hub

**AI CLI工具统一管理平台 - 智能路由、成本监控、一键切换**

[![npm version](https://img.shields.io/npm/v/aiswitch-hub.svg)](https://www.npmjs.com/package/aiswitch-hub)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)

[简体中文](#简体中文) | [繁體中文](#繁體中文) | [English](#english)

</div>

---

## 简体中文

### 🎉 项目介绍

**AI Switch Hub** 是一个专为开发者打造的AI CLI工具统一管理平台。随着AI编程助手工具（Claude Code、Gemini CLI、OpenAI Codex等）的爆发式增长，开发者往往需要在多个AI工具之间频繁切换，管理不同的API密钥、配置参数和使用成本。

本项目灵感来源于2025年AI CLI工具的爆发趋势，旨在解决以下痛点：
- 🔀 **多工具切换繁琐** - 每个AI工具都有独立的命令和配置
- 🔑 **API密钥管理混乱** - 多个密钥分散在不同位置
- 💰 **成本难以监控** - 无法实时了解各工具的API调用成本
- 🎯 **任务匹配不精准** - 不同任务适合不同的AI工具，但手动选择效率低

**自研差异化亮点**：
- 🧠 **智能路由引擎** - 根据任务描述自动匹配最优AI工具
- 💰 **实时成本监控** - 精细化追踪每个工具的Token消耗和费用
- 🎛️ **统一配置管理** - 一站式管理所有AI工具的API密钥和参数
- ⚡ **快捷别名系统** - 支持自定义命令别名，提升操作效率

### ✨ 核心特性

| 特性 | 描述 | 状态 |
|------|------|------|
| 🤖 **多工具集成** | 内置Claude、Gemini、Codex、Aider、Ollama等主流AI CLI工具 | ✅ |
| 🧠 **智能路由** | 基于任务类型自动选择最适合的AI工具 | ✅ |
| 💰 **成本追踪** | 实时监控API调用成本，支持月度预算告警 | ✅ |
| 🎛️ **统一配置** | 集中管理所有AI工具的API密钥和参数 | ✅ |
| ⚡ **快捷操作** | 支持自定义别名，一键切换默认工具 | ✅ |
| 🔍 **环境诊断** | 自动检测已安装的AI工具和环境状态 | ✅ |
| 📊 **使用统计** | 详细的调用次数、Token用量、成本分析 | ✅ |
| 🛡️ **隐私安全** | 本地存储配置，API密钥加密保存 | ✅ |

### 🚀 快速开始

#### 环境要求
- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### 安装步骤

```bash
# 全局安装
npm install -g aiswitch-hub

# 或使用 npx
npx aiswitch-hub init
```

#### 初始化配置

```bash
# 初始化AI Switch Hub
aiswitch init

# 查看所有可用的AI工具
aiswitch list
```

#### 配置AI工具

```bash
# 配置 Claude Code
aiswitch config claude

# 配置 Gemini CLI
aiswitch config gemini

# 配置 OpenAI Codex
aiswitch config codex
```

#### 设置默认工具

```bash
# 设置 Claude 为默认工具
aiswitch use claude

# 或使用快捷别名
aiswitch use c
```

#### 运行AI工具

```bash
# 使用默认工具
aiswitch "帮我写一个快速排序算法"

# 指定工具运行
aiswitch -p gemini "解释React Hooks原理"

# 使用智能路由
aiswitch -t "修复这个bug" "function bug() {...}"
```

### 📖 详细使用指南

#### 命令列表

| 命令 | 别名 | 描述 |
|------|------|------|
| `aiswitch init` | - | 初始化配置 |
| `aiswitch list` | `ls` | 列出所有AI工具 |
| `aiswitch use <alias>` | - | 设置默认工具 |
| `aiswitch config <alias>` | - | 配置指定工具 |
| `aiswitch cost` | `c` | 查看成本监控 |
| `aiswitch route <action>` | - | 智能路由管理 |
| `aiswitch doctor` | - | 环境诊断 |
| `aiswitch [args]` | - | 运行默认工具 |

#### 智能路由规则

内置智能路由规则，根据任务描述自动匹配最优工具：

| 规则 | 匹配模式 | 路由目标 |
|------|----------|----------|
| 代码生成任务 | `code\|program\|function\|bug\|fix` | Codex |
| 对话聊天任务 | `chat\|talk\|explain\|help` | Claude |
| 快速简单任务 | `quick\|simple\|short\|summary` | Gemini |

```bash
# 查看路由规则
aiswitch route list

# 测试路由匹配
aiswitch route test "write a function"

# 启用/禁用智能路由
aiswitch route toggle
```

#### 成本监控

```bash
# 查看成本面板
aiswitch cost

# 示例输出：
# 月度预算: $12.50 / $100.00
# [████░░░░░░░░░░░░░░░░░░░░░░░░] 12.5%
#
# 使用统计:
#   claude:
#     调用次数: 156
#     Token用量: 45,230
#     总成本: $8.50
```

#### 自定义别名

```bash
# 添加自定义别名
aiswitch alias add myai claude

# 使用别名
aiswitch use myai
```

### 💡 设计思路与迭代规划

#### 技术选型原因
- **TypeScript** - 类型安全，提升代码可维护性
- **Commander.js** - 成熟的CLI框架，支持子命令和选项
- **Inquirer.js** - 交互式命令行提示，提升用户体验
- **Chalk** - 终端颜色输出，增强可读性
- **Node.js 16+** - 支持现代ES特性，性能优异

#### 架构设计
```
aiswitch-hub/
├── src/
│   ├── cli.ts          # CLI入口
│   ├── core/
│   │   ├── config.ts   # 配置管理
│   │   ├── router.ts   # 智能路由
│   │   ├── cost-tracker.ts # 成本追踪
│   │   └── providers.ts # 提供商定义
│   ├── commands/       # 命令实现
│   └── types/          # 类型定义
```

#### 后续迭代计划
- [ ] 支持更多AI工具（DeepSeek、Perplexity等）
- [ ] 插件系统，支持自定义扩展
- [ ] Web UI管理面板
- [ ] 团队协作功能
- [ ] 历史记录搜索
- [ ] 自动更新检测

### 📦 打包与部署指南

#### 本地开发

```bash
# 克隆仓库
git clone https://github.com/yourusername/aiswitch-hub.git
cd aiswitch-hub

# 安装依赖
npm install

# 开发模式
npm run dev

# 运行测试
npm test

# 构建
npm run build
```

#### 发布到npm

```bash
# 登录npm
npm login

# 发布
npm publish
```

### 🤝 贡献指南

欢迎提交Issue和Pull Request！

#### 提交规范
- `feat:` 新增功能
- `fix:` 修复问题
- `docs:` 文档更新
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具相关

#### 开发流程
1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

### 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 繁體中文

### 🎉 專案介紹

**AI Switch Hub** 是一個專為開發者打造的 AI CLI 工具統一管理平台。隨著 AI 編程助手工具（Claude Code、Gemini CLI、OpenAI Codex 等）的爆發式增長，開發者往往需要在多個 AI 工具之間頻繁切換，管理不同的 API 金鑰、配置參數和使用成本。

本專案靈感來源於 2025 年 AI CLI 工具的爆發趨勢，旨在解決以下痛點：
- 🔀 **多工具切換繁瑣** - 每個 AI 工具都有獨立的命令和配置
- 🔑 **API 金鑰管理混亂** - 多個金鑰分散在不同位置
- 💰 **成本難以監控** - 無法即時了解各工具的 API 呼叫成本
- 🎯 **任務匹配不精準** - 不同任務適合不同的 AI 工具，但手動選擇效率低

**自研差異化亮點**：
- 🧠 **智慧路由引擎** - 根據任務描述自動匹配最優 AI 工具
- 💰 **即時成本監控** - 精細化追蹤每個工具的 Token 消耗和費用
- 🎛️ **統一配置管理** - 一站式管理所有 AI 工具的 API 金鑰和參數
- ⚡ **快捷別名系統** - 支援自訂命令別名，提升操作效率

### ✨ 核心特性

| 特性 | 描述 | 狀態 |
|------|------|------|
| 🤖 **多工具整合** | 內建 Claude、Gemini、Codex、Aider、Ollama 等主流 AI CLI 工具 | ✅ |
| 🧠 **智慧路由** | 基於任務類型自動選擇最適合的 AI 工具 | ✅ |
| 💰 **成本追蹤** | 即時監控 API 呼叫成本，支援月度預算告警 | ✅ |
| 🎛️ **統一配置** | 集中管理所有 AI 工具的 API 金鑰和參數 | ✅ |
| ⚡ **快捷操作** | 支援自訂別名，一鍵切換預設工具 | ✅ |
| 🔍 **環境診斷** | 自動檢測已安裝的 AI 工具和環境狀態 | ✅ |
| 📊 **使用統計** | 詳細的呼叫次數、Token 用量、成本分析 | ✅ |
| 🛡️ **隱私安全** | 本地儲存配置，API 金鑰加密保存 | ✅ |

### 🚀 快速開始

#### 環境要求
- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### 安裝步驟

```bash
# 全域安裝
npm install -g aiswitch-hub

# 或使用 npx
npx aiswitch-hub init
```

#### 初始化配置

```bash
# 初始化 AI Switch Hub
aiswitch init

# 查看所有可用的 AI 工具
aiswitch list
```

#### 配置 AI 工具

```bash
# 配置 Claude Code
aiswitch config claude

# 配置 Gemini CLI
aiswitch config gemini

# 配置 OpenAI Codex
aiswitch config codex
```

#### 設定預設工具

```bash
# 設定 Claude 為預設工具
aiswitch use claude

# 或使用快捷別名
aiswitch use c
```

#### 執行 AI 工具

```bash
# 使用預設工具
aiswitch "幫我寫一個快速排序演算法"

# 指定工具執行
aiswitch -p gemini "解釋 React Hooks 原理"

# 使用智慧路由
aiswitch -t "修復這個 bug" "function bug() {...}"
```

### 📖 詳細使用指南

#### 命令列表

| 命令 | 別名 | 描述 |
|------|------|------|
| `aiswitch init` | - | 初始化配置 |
| `aiswitch list` | `ls` | 列出所有 AI 工具 |
| `aiswitch use <alias>` | - | 設定預設工具 |
| `aiswitch config <alias>` | - | 配置指定工具 |
| `aiswitch cost` | `c` | 查看成本監控 |
| `aiswitch route <action>` | - | 智慧路由管理 |
| `aiswitch doctor` | - | 環境診斷 |
| `aiswitch [args]` | - | 執行預設工具 |

### 💡 設計思路與迭代規劃

#### 技術選型原因
- **TypeScript** - 型別安全，提升程式碼可維護性
- **Commander.js** - 成熟的 CLI 框架，支援子命令和選項
- **Inquirer.js** - 互動式命令列提示，提升使用者體驗
- **Chalk** - 終端顏色輸出，增強可讀性

#### 後續迭代計劃
- [ ] 支援更多 AI 工具（DeepSeek、Perplexity 等）
- [ ] 外掛系統，支援自訂擴展
- [ ] Web UI 管理面板
- [ ] 團隊協作功能

### 📄 開源協議

本專案採用 [MIT License](LICENSE) 開源協議。

---

## English

### 🎉 Introduction

**AI Switch Hub** is a unified management platform for AI CLI tools, designed specifically for developers. With the explosive growth of AI programming assistants (Claude Code, Gemini CLI, OpenAI Codex, etc.), developers often need to switch between multiple AI tools frequently, managing different API keys, configuration parameters, and usage costs.

Inspired by the 2025 AI CLI tool explosion trend, this project addresses the following pain points:
- 🔀 **Frequent tool switching** - Each AI tool has independent commands and configurations
- 🔑 **Messy API key management** - Multiple keys scattered in different locations
- 💰 **Difficult cost monitoring** - Unable to track API call costs in real-time
- 🎯 **Inaccurate task matching** - Different tasks suit different AI tools, but manual selection is inefficient

**Key Differentiators**:
- 🧠 **Smart Routing Engine** - Automatically matches the optimal AI tool based on task description
- 💰 **Real-time Cost Monitoring** - Fine-grained tracking of Token consumption and costs
- 🎛️ **Unified Configuration** - One-stop management of all AI tool API keys and parameters
- ⚡ **Quick Alias System** - Supports custom command aliases for improved efficiency

### ✨ Core Features

| Feature | Description | Status |
|---------|-------------|--------|
| 🤖 **Multi-tool Integration** | Built-in Claude, Gemini, Codex, Aider, Ollama and more | ✅ |
| 🧠 **Smart Routing** | Auto-selects the best AI tool based on task type | ✅ |
| 💰 **Cost Tracking** | Real-time API cost monitoring with budget alerts | ✅ |
| 🎛️ **Unified Config** | Centralized management of all AI tool API keys | ✅ |
| ⚡ **Quick Aliases** | Custom aliases for one-click tool switching | ✅ |
| 🔍 **Environment Check** | Auto-detects installed AI tools and environment | ✅ |
| 📊 **Usage Statistics** | Detailed call counts, Token usage, cost analysis | ✅ |
| 🛡️ **Privacy & Security** | Local config storage, encrypted API key saving | ✅ |

### 🚀 Quick Start

#### Requirements
- **Node.js** >= 16.0.0
- **npm** >= 8.0.0

#### Installation

```bash
# Global install
npm install -g aiswitch-hub

# Or use npx
npx aiswitch-hub init
```

#### Initialize

```bash
# Initialize AI Switch Hub
aiswitch init

# List all available AI tools
aiswitch list
```

#### Configure AI Tools

```bash
# Configure Claude Code
aiswitch config claude

# Configure Gemini CLI
aiswitch config gemini

# Configure OpenAI Codex
aiswitch config codex
```

#### Set Default Tool

```bash
# Set Claude as default
aiswitch use claude

# Or use shortcut alias
aiswitch use c
```

#### Run AI Tools

```bash
# Use default tool
aiswitch "help me write a quicksort algorithm"

# Specify tool
aiswitch -p gemini "explain React Hooks"

# Use smart routing
aiswitch -t "fix this bug" "function bug() {...}"
```

### 📖 Detailed Usage Guide

#### Command Reference

| Command | Alias | Description |
|---------|-------|-------------|
| `aiswitch init` | - | Initialize configuration |
| `aiswitch list` | `ls` | List all AI tools |
| `aiswitch use <alias>` | - | Set default tool |
| `aiswitch config <alias>` | - | Configure a tool |
| `aiswitch cost` | `c` | View cost dashboard |
| `aiswitch route <action>` | - | Smart routing management |
| `aiswitch doctor` | - | Environment diagnosis |
| `aiswitch [args]` | - | Run default tool |

#### Smart Routing Rules

Built-in routing rules automatically match the best tool based on task description:

| Rule | Pattern | Target |
|------|---------|--------|
| Code Generation | `code\|program\|function\|bug\|fix` | Codex |
| Chat Tasks | `chat\|talk\|explain\|help` | Claude |
| Quick Tasks | `quick\|simple\|short\|summary` | Gemini |

```bash
# List routing rules
aiswitch route list

# Test routing
aiswitch route test "write a function"

# Toggle smart routing
aiswitch route toggle
```

#### Cost Monitoring

```bash
# View cost dashboard
aiswitch cost

# Example output:
# Monthly Budget: $12.50 / $100.00
# [████░░░░░░░░░░░░░░░░░░░░░░░░] 12.5%
#
# Usage Stats:
#   claude:
#     Calls: 156
#     Tokens: 45,230
#     Cost: $8.50
```

### 💡 Design & Roadmap

#### Tech Stack
- **TypeScript** - Type safety and maintainability
- **Commander.js** - Mature CLI framework with subcommands
- **Inquirer.js** - Interactive prompts for better UX
- **Chalk** - Terminal colors for enhanced readability

#### Architecture
```
aiswitch-hub/
├── src/
│   ├── cli.ts          # CLI entry
│   ├── core/
│   │   ├── config.ts   # Config management
│   │   ├── router.ts   # Smart routing
│   │   ├── cost-tracker.ts # Cost tracking
│   │   └── providers.ts # Provider definitions
│   ├── commands/       # Command implementations
│   └── types/          # Type definitions
```

#### Roadmap
- [ ] Support more AI tools (DeepSeek, Perplexity, etc.)
- [ ] Plugin system for custom extensions
- [ ] Web UI management panel
- [ ] Team collaboration features
- [ ] History search
- [ ] Auto-update detection

### 📦 Build & Deploy

#### Local Development

```bash
# Clone repo
git clone https://github.com/yourusername/aiswitch-hub.git
cd aiswitch-hub

# Install dependencies
npm install

# Development mode
npm run dev

# Run tests
npm test

# Build
npm run build
```

#### Publish to npm

```bash
# Login to npm
npm login

# Publish
npm publish
```

### 🤝 Contributing

Issues and Pull Requests are welcome!

#### Commit Convention
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `refactor:` Code refactoring
- `test:` Tests
- `chore:` Build/tools

#### Development Flow
1. Fork this repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push branch (`git push origin feature/amazing-feature`)
5. Create Pull Request

### 📄 License

This project is licensed under the [MIT License](LICENSE).
