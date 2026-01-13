# 藤壶项目 (Barnacles Project)

## 🎯 项目概述

藤壶项目是一个采用**严谨开发规则与冲突预防策略**的全栈应用，包含前端Vue 3应用和后端Express API服务。

### 项目结构

```
barnacles-project/
├── barnacles-frontend/     # Vue 3前端应用
├── barnacles-backend/      # Express + TypeScript后端API
├── api-contract/           # 接口契约定义中心
├── quality-gates/          # 质量门禁配置
├── consistency-check/      # 一致性检查工具
├── .version-control/       # 版本控制规范
├── conflict-prevention/    # 冲突预防机制
├── monitoring/             # 质量监控仪表板
├── scripts/               # 开发工具脚本
└── package.json           # 根项目配置
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- Git >= 2.25.0

### 安装和设置

```bash
# 克隆项目
git clone <repository-url>
cd barnacles-project

# 安装依赖
npm run setup

# 设置Git钩子
npm run setup:hooks
```

### 开发模式

```bash
# 启动前端开发服务器
npm run dev:frontend

# 启动后端开发服务器  
npm run dev:backend

# 同时启动前后端
npm run dev
```

## 📋 开发规则

### 核心原则

1. **接口契约先行**: 所有API必须先定义后实现
2. **严格版本控制**: 遵循Git Flow分支策略
3. **自动化质量门禁**: 四层验证体系
4. **前后端一致性**: 类型共享和实时检查
5. **冲突预防**: 零容忍策略

### 开发流程

```mermaid
graph TD
    A[需求分析] --> B[接口契约定义]
    B --> C[生成共享类型]
    C --> D{并行开发}
    D --> E[前端实现]
    D --> F[后端实现]
    E --> G[实时验证]
    F --> G
    G --> H{验证通过?}
    H -->|是| I[提交前检查]
    H -->|否| J[立即修复]
    J --> G
    I --> K{所有检查通过?}
    K -->|是| L[创建PR]
    K -->|否| M[拒绝提交]
    M --> J
    L --> N[CI/CD流水线]
    N --> O{集成测试通过?}
    O -->|是| P[合并代码]
    O -->|否| Q[修复并重新提交]
    Q --> N
    P --> R[自动部署]
    R --> S[监控验证]
    S --> T[完成]
```

## 🔧 可用脚本

### 开发相关
```bash
npm run dev          # 启动开发环境
npm run build        # 构建项目
npm run test         # 运行测试
npm run lint         # 代码检查
npm run type-check   # 类型检查
```

### 质量验证
```bash
npm run validate:all     # 完整验证
npm run check:consistency # 一致性检查
npm run sync:interfaces  # 接口同步
```

### 工具脚本
```bash
npm run generate:types   # 生成类型定义
npm run fix:all         # 自动修复
npm run quality:report  # 质量报告
```

## 📊 质量监控

### 实时指标

- **类型安全度**: > 99%
- **测试覆盖率**: > 90%  
- **构建成功率**: 100%
- **API一致性**: 100%
- **冲突发生率**: < 1%

### 质量仪表板

运行 `npm run quality:dashboard` 查看实时质量监控。

## 🛡️ 冲突预防

### 架构约束

```yaml
layers:
  - presentation:    # 表现层（前端）
    allowed: [components, views, stores]
    forbidden: [database, file-system]
    
  - application:     # 应用层（共享）
    allowed: [types, contracts, utils]
    
  - domain:          # 领域层（后端）
    allowed: [services, models, repositories]
    forbidden: [ui-components, browser-api]
    
  - infrastructure:  # 基础设施层（后端）
    allowed: [database, storage, external-services]
```

### 依赖关系约束

```json
{
  "dependency-rules": {
    "frontend": {
      "can-depend-on": ["shared-types", "api-contract"],
      "cannot-depend-on": ["backend-services", "database"]
    },
    "backend": {
      "can-depend-on": ["shared-types", "api-contract", "database"],
      "cannot-depend-on": ["frontend-components", "ui-library"]
    }
  }
}
```

## 📝 提交规范

### 提交格式
```
<type>(<scope>): <description>

<body>

<footer>
```

### 提交类型
- `feat`: 新功能
- `fix`: Bug修复
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具

## 🔍 代码检查

### ESLint配置
- TypeScript严格模式
- Vue 3最佳实践
- 代码复杂度限制
- 安全规则检查

### TypeScript配置
- 严格类型检查
- 无隐式any
- 严格空值检查
- 精确可选属性

## 🚨 错误处理

### 开发环境错误
- 实时lint错误提示
- 类型错误即时反馈
- 构建失败详细日志

### 生产环境监控
- 错误追踪和报告
- 性能监控
- 用户行为分析

## 📈 性能优化

### 前端优化
- 代码分割和懒加载
- 图片优化和压缩
- 缓存策略优化

### 后端优化
- 数据库查询优化
- API响应缓存
- 连接池管理

## 🔒 安全措施

### 代码安全
- 依赖漏洞扫描
- 代码安全审查
- 敏感信息检测

### API安全
- JWT身份验证
- 请求速率限制
- 输入验证和清理

## 🤝 团队协作

### 代码审查
- 强制代码审查
- 审查清单检查
- 自动化审查工具

### 知识共享
- 文档化开发流程
- 代码规范文档
- 最佳实践指南

## 📚 文档资源

### 开发文档
- [接口契约规范](./api-contract/README.md)
- [版本控制规范](./.version-control/)
- [质量门禁配置](./quality-gates/)

### API文档
- [OpenAPI规范](./api-contract/openapi/)
- [类型定义](./api-contract/types/)
- [使用示例](./docs/examples/)

## 🆘 故障排除

### 常见问题

1. **依赖安装失败**
   ```bash
   npm clean-install
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **类型检查错误**
   ```bash
   npm run type-check
   npm run generate:types
   ```

3. **构建失败**
   ```bash
   npm run clean:all
   npm run setup:dependencies
   npm run build
   ```

### 获取帮助

- 查看详细日志: `npm run dev --verbose`
- 检查配置: 查看各目录下的README文件
- 报告问题: 创建GitHub Issue

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👥 贡献指南

欢迎贡献代码！请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解贡献流程。

---

**藤壶项目团队** - 致力于构建高质量、可维护的软件系统
