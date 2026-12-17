# 📋 Changelog

## [2.0.0-beta.6](https://github.com/mhaibaraai/movk-nuxt/compare/v2.0.0-beta.5...v2.0.0-beta.6) (2026-12-17)

### 🐛 Bug Fixes

* **vue:** 补齐运行时组件显式导入避免外部项目解析失败 ([70c346d](https://github.com/mhaibaraai/movk-nuxt/commit/70c346de033e98ef88385fec0be3463de1e00fc9))

### 📝 Documentation

* **skills:** 同步 movk-nuxt 2.0.0-beta.5 技能清单 ([a66f42d](https://github.com/mhaibaraai/movk-nuxt/commit/a66f42dc4559a72fda2d8f0de6ec828ed731b01d))
* 更新首页 og-image 截图 ([f67ff44](https://github.com/mhaibaraai/movk-nuxt/commit/f67ff44a0f5661825baf8b9e20ad9a2c230ef02d))

## [2.0.0-beta.5](https://github.com/mhaibaraai/movk-nuxt/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2026-12-17)

### ✨ Features

* **api:** 新增 Vue 模式 API 集成并同步双模式文档 ([d9ae10d](https://github.com/mhaibaraai/movk-nuxt/commit/d9ae10d96df2cd2c12b631a88cd0456aa234b784))

### 👷 CI

* 为 dev:prepare 步骤注入 GITHUB_TOKEN ([dc1788a](https://github.com/mhaibaraai/movk-nuxt/commit/dc1788a880038686c6ef6b2a0eeb04654d95c332))

## [2.0.0-beta.4](https://github.com/mhaibaraai/movk-nuxt/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2026-12-15)

### ✨ Features

* **api:** 完善接口参数契约与错误诊断并精简实现 ([077d865](https://github.com/mhaibaraai/movk-nuxt/commit/077d8659c01594bc145acd462afd214f255f1db1))

### 🐛 Bug Fixes

* **docs:** 优化构建期技能拉取逻辑避免 403 限流 ([e9d3786](https://github.com/mhaibaraai/movk-nuxt/commit/e9d37866ac96be151ce27a764b5b51b5f5c28a87))

### 📝 Documentation

* **nuxt:** 统一技能来源并修正文档 ([07e891d](https://github.com/mhaibaraai/movk-nuxt/commit/07e891da60ab7e40c34aba4d6f9d4edbc7f95a2f))

### 💄 Styles

* **docs:** 同步技能拉取脚本换行格式 ([499e72a](https://github.com/mhaibaraai/movk-nuxt/commit/499e72aa31f9622765278e09c6d3a2425870886f))
* **docs:** 统一 HeaderLogo 样式并移除 Logo 组件 ([924f244](https://github.com/mhaibaraai/movk-nuxt/commit/924f2444815799a4094ec04ad1a1c893e8d479a8))

### 🔧 Chores

* **deps:** lock file maintenance ([6b6d658](https://github.com/mhaibaraai/movk-nuxt/commit/6b6d658b7245922def74dd7560be6f19a64f9dda))

## [2.0.0-beta.3](https://github.com/mhaibaraai/movk-nuxt/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2026-12-08)

### 🐛 Bug Fixes

* **data-table:** 修复索引列排序后仍显示原始行号的问题 ([d2ecfa8](https://github.com/mhaibaraai/movk-nuxt/commit/d2ecfa84772c0e43508603b72f4fa49fde4bd7b0))

### 📝 Documentation

* 更新文档站点图标与 Logo 资源 ([cbf3244](https://github.com/mhaibaraai/movk-nuxt/commit/cbf324485c89a97bd860496c17727564daa04e27))

### 🔧 Chores

* **deps:** lock file maintenance ([9a578a8](https://github.com/mhaibaraai/movk-nuxt/commit/9a578a896b1a5bb73a11af6261d05cde8eb2bec2))
* **deps:** update ai sdk ([5fe9ecc](https://github.com/mhaibaraai/movk-nuxt/commit/5fe9ecc682a3810ec71fb60922c0eaf94e4e1714))
* **deps:** update all non-major dependencies ([ec45008](https://github.com/mhaibaraai/movk-nuxt/commit/ec45008aeeb1b257e8c0578344dbac49217346b2))
* **deps:** update dependency @nuxtjs/i18n to ^10.8.0 ([9ef0eac](https://github.com/mhaibaraai/movk-nuxt/commit/9ef0eac5a061a76658b5c2cee1be903b42ef98dd))
* **docs:** 更新 @movk/nuxt-docs 至 3.0.9 并补充高亮插件 ([2626895](https://github.com/mhaibaraai/movk-nuxt/commit/262689558505ca0087fd268f97cdb2eb5430054a))

## [2.0.0-beta.2](https://github.com/mhaibaraai/movk-nuxt/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2026-12-03)

### 🐛 Bug Fixes

* **zod:** 修复 Nitro 服务端打包中 zod 语言包路径解析异常 ([abfddf7](https://github.com/mhaibaraai/movk-nuxt/commit/abfddf7950e0158eb0074db696c49b6ac13b932d))

### 📝 Documentation

* **api:** 精简并重构 API 架构设计文档 ([29fb759](https://github.com/mhaibaraai/movk-nuxt/commit/29fb7593725a552a94138c2b93fe2256b9531d17))

### 🔧 Chores

* **deps:** lock file maintenance ([e4903d8](https://github.com/mhaibaraai/movk-nuxt/commit/e4903d84e10b1cd379ab2e45487145ec055182ad))
* **deps:** update ai sdk ([b6754f1](https://github.com/mhaibaraai/movk-nuxt/commit/b6754f1b8c40eec83422dfe0cb88b33a3b3fba2b))
* **deps:** update all non-major dependencies ([6dc3b80](https://github.com/mhaibaraai/movk-nuxt/commit/6dc3b80f3691bc5b56b0973d8607e9aabb7793d5))
* **deps:** update nuxt ([228a968](https://github.com/mhaibaraai/movk-nuxt/commit/228a968d36734d12ea6839799f0958748fff2b76))
* 更新项目与文档域名至 mhaibaraai.me ([4818bc8](https://github.com/mhaibaraai/movk-nuxt/commit/4818bc8f6fbbfe2b1f9e228fd40337de59019d3b))

## [2.0.0-beta.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.8.3...v2.0.0-beta.1) (2026-11-27)

这是 Movk Nuxt 2.0 的首个 Beta，面向使用 Nuxt UI v4 的 Nuxt 和 Vue + Vite 项目。可用 `pnpm add @movk/nuxt@beta` 试用。Movk Nuxt 2.0 正式版计划在 Nuxt UI v5 发布后推出。

本版新增异步表单选项、筛选条件 URL 同步和表格 CSV 导出。Nuxt 模式下，普通请求、上传下载和流式请求共用端点配置与错误处理。

### ⚠ BREAKING CHANGES

* **运行环境**要求 Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`，Nuxt 模式要求 Nuxt `^4.6.4`，Nuxt UI 最低版本为 `4.13.0`。升级前请同时检查本地、CI 和部署环境。([环境要求](https://nuxt.mhaibaraai.cn/docs/getting-started/migration#环境与-api))
* **已移除的组件**包括六个输入包装组件，以及 `MPillGroup`、`MColorChooser`、`MSlideVerify`、`MPopconfirm` 和相应的类型、主题配置。使用已移除 AutoForm 控件类型的 Schema 需要改用内置控件，或通过 `defineControl` 注册自定义控件。([组件与控件替换清单](https://nuxt.mhaibaraai.cn/docs/getting-started/migration#移除的组件))
* **AutoForm** 推荐从已弃用的 `:state` 迁移到 `v-model`。AutoForm 和 SearchForm 的 `reset()` 恢复基线并补齐 Schema 默认值，`clear()` 仅保留默认值。SearchForm 使用 `v-model:expanded` 控制展开，默认提交会修剪字符串并移除空值，保留 `0` 和 `false`。([表单迁移](https://nuxt.mhaibaraai.cn/docs/getting-started/migration#表单表格与语言))
* **DataTable** 的操作确认改用 `confirmLabel`、`cancelLabel`、`confirmButton` 和 `cancelButton`。自定义 `paginationUi.text` 需改用整句模板。([表格迁移](https://nuxt.mhaibaraai.cn/docs/getting-started/migration#表单表格与语言))
* **组件默认文案**与 `useDateFormatter` 跟随 `UApp`，缺省回退英文。需要保留中文文案时，给 `UApp` 设置 `zh_cn`。通过 `movk:zod:config` 配置的 `customError` 仅作用于当前应用的 AutoForm 和 SearchForm。([语言迁移](https://nuxt.mhaibaraai.cn/docs/getting-started/migration#表单表格与语言))
* **迁移 API 请求选项**时，将 `skipBusinessCheck: true` 和 `skipUnwrap: true` 分别改为 `businessCheck: false` 和 `unwrap: false`，并将 `$api` 的请求级开关及 `toast` 移到选项顶层。端点直接返回裸数组或裸对象时，请同时关闭校验和解包。通过 `ApiError.data?.kind` 判断错误类型，通过 `data.response` 读取原响应。错误钩子改为 `movk:api:error(context, error)`，重试结束后最多上报一次。上传超时选项改为 `timeout`。([API 迁移表](https://nuxt.mhaibaraai.cn/docs/api#从-v1-迁移到-v2))
* **会话认证**方面，启用 `nuxt-auth-utils` 会话的项目需要按 v0.6 迁移。生产环境设置 `NUXT_APP_SECRET`，移除旧的 `NUXT_SESSION_PASSWORD` 和 `runtimeConfig.session.password`，并安排用户重新登录。([完整迁移指南](https://nuxt.mhaibaraai.cn/docs/getting-started/migration))

### ✨ Features

* **AutoForm** 支持异步选项 `asyncItems`、数组项移动与复制、布尔切换按钮 `toggle` 和单选或多选按钮组 `toggleGroup`。支持嵌套字段的条件显示、隐藏值策略，以及通过 `isDirty` 和 `dirtyFields` 查看相对基线的改动。([c7a53b4](https://github.com/mhaibaraai/movk-nuxt/commit/c7a53b4f23030d83edb8219386c5ce9af1217f1d), [c07e333](https://github.com/mhaibaraai/movk-nuxt/commit/c07e33394d11a133b42ebaf842ae3a8d5857d15e), [2df748c](https://github.com/mhaibaraai/movk-nuxt/commit/2df748cb90620ce4ab26212a48cbd1a7b6325cb3))
* **SearchForm** 可通过 `syncQuery` 将筛选条件写入 URL，并在浏览器前进或后退时恢复条件。可监听 `query-restore` 刷新列表。([812f235](https://github.com/mhaibaraai/movk-nuxt/commit/812f23537a615dff871db2a682abbafdd96c2a97))
* **DataTable** 新增列设置、状态持久化、加载骨架屏与 CSV 导出。服务端分页场景可通过 `exportServerCsv()` 把列、排序和筛选条件交给调用方，全量导出由服务端处理。([430c246](https://github.com/mhaibaraai/movk-nuxt/commit/430c246fe03062c4bd5f7a13317d5f0cbd677d62), [e5cc852](https://github.com/mhaibaraai/movk-nuxt/commit/e5cc852ff6ba93519f273df60b713ad7d3b135ce))
* **Tree** 支持只选择叶子节点的 `leaf` 策略、远程搜索与防抖，以及通过 `reload()` 重新加载节点。([0b7f19d](https://github.com/mhaibaraai/movk-nuxt/commit/0b7f19d70d1cfa40bb23ad030da9d95239a13184))
* **DatePicker** 新增 `v-model:open` 和 `open()` / `close()`，修复负时区以及月、年模式的显示。([985aa8a](https://github.com/mhaibaraai/movk-nuxt/commit/985aa8a66b47557b8dbf688028bf94228adcbc7a))
* **本地化**提供中英文组件文案和 `extendMovkLocale`，可按需开启 Zod 校验文案本地化。([dfdab5d](https://github.com/mhaibaraai/movk-nuxt/commit/dfdab5d40cda049e8a1a9b34fc444175ae08233e), [03ce56e](https://github.com/mhaibaraai/movk-nuxt/commit/03ce56e90c2869b2c2ed68fd99f9d3002009fde9))
* **API** 可按端点分别配置业务码校验和数据解包，也可按请求覆盖。上传下载沿用端点请求头与请求钩子，SSE 和 AI Chat 传输继续按流读取。([bfdb32f](https://github.com/mhaibaraai/movk-nuxt/commit/bfdb32f3867194a2f9350c562f0cdf7eb262c4bb))

### 🐛 Bug Fixes

* **API** 修复 SSR 拦截器丢失 Nuxt 上下文导致认证和 Toast 失效的问题。401 被自定义钩子接管后跳过默认错误提示。([f9b9846](https://github.com/mhaibaraai/movk-nuxt/commit/f9b9846da8405dc2a333ae3b7d184da090d4927d), [954d9e2](https://github.com/mhaibaraai/movk-nuxt/commit/954d9e266161dda4cbf80a0cb7ee03bea9b50fbe))
* **AutoForm** 修复数组字段路径错位、缺少删除按钮和动态控件属性的字面量推断问题。**SearchForm** 修复响应式布局的水合问题。([f4cb3ee](https://github.com/mhaibaraai/movk-nuxt/commit/f4cb3ee5f7129b1bf95e9fc979c3f44a9637cbbd), [cdf9172](https://github.com/mhaibaraai/movk-nuxt/commit/cdf91729a15dd1a3c894525cc3e5f7ca93928c6e), [6b78b49](https://github.com/mhaibaraai/movk-nuxt/commit/6b78b494c47c5a9609337239fee59aafcf770f3e))
* **DataTable** 修复同行记录更新后操作列仍读取旧数据的问题，以及已选计数、树形选中和无限滚动的问题。**Tree** 修复远程搜索与选中状态。([1d07ed0](https://github.com/mhaibaraai/movk-nuxt/commit/1d07ed050ef612b589e6be50be37ef0a191f0c07), [21586b7](https://github.com/mhaibaraai/movk-nuxt/commit/21586b70f364bba7ca56ae4ee4a411efbb835ee0), [f2b8c63](https://github.com/mhaibaraai/movk-nuxt/commit/f2b8c637b2da8bfd986466e0bd775f8d0cb88536))
* **主题**修复缺少站点名时的存储前缀以及主题选择按钮的色点。**MessageBox** 修复自定义组件前缀下的 `useMessageBox()` 调用。([0f406e0](https://github.com/mhaibaraai/movk-nuxt/commit/0f406e0848431ddbd55bd4383df53dfcd8b7d4b8), [d14acfa](https://github.com/mhaibaraai/movk-nuxt/commit/d14acfa9195a3ba2012dab61b3cb9264c95879bf), [af8ba08](https://github.com/mhaibaraai/movk-nuxt/commit/af8ba082e9d45633e131acaaf2b672850e7ab5a4))

### ⚡ Performance Improvements

* **AutoForm** 按需加载内置日期控件。([ee934cb](https://github.com/mhaibaraai/movk-nuxt/commit/ee934cb33b3919e6b5819b56b01dd903311a123f))

### 📝 Documentation

* 新增中英文 v2 迁移指南、AI 辅助迁移清单和 API 架构指南。文档按能力域重组，并为旧路径提供重定向。([迁移指南](https://nuxt.mhaibaraai.cn/docs/getting-started/migration), [API 架构指南](https://nuxt.mhaibaraai.cn/docs/api/architecture))
* 重做双语首页，增加可交互的工作坊示例，并更新 MCP 和 Agent Skill 的接入说明。([文档首页](https://nuxt.mhaibaraai.cn/), [AI 集成](https://nuxt.mhaibaraai.cn/docs/getting-started/ai))

### 📦 Build System

* 将 `@nuxt/kit` 声明为运行依赖，修复 Nuxt 模块和 Vue + Vite 插件在隔离项目中的安装。发布流程验证这两类消费项目，并复用通过验证的压缩包。([2d63e32](https://github.com/mhaibaraai/movk-nuxt/commit/2d63e325ea726026b52470eaf7042b248c0def1c))

## [1.8.3](https://github.com/mhaibaraai/movk-nuxt/compare/v1.8.2...v1.8.3) (2026-10-16)

### ✨ Features

* **api:** 仅在启用会话认证时注册 nuxt-auth-utils ([4304cba](https://github.com/mhaibaraai/movk-nuxt/commit/4304cbaded0f9f09e10cfc1648e5122c4484e960))

### 🐛 Bug Fixes

* **api:** 上传下载请求支持 401 未授权处理 ([2fb595e](https://github.com/mhaibaraai/movk-nuxt/commit/2fb595e3d293714e11f5127cce731869e7a6057f))
* **api:** 修复 401 未进入未授权处理 ([72c5b7c](https://github.com/mhaibaraai/movk-nuxt/commit/72c5b7c2b98c1fa55a9cda64578d35ee2bec0731))

### 📝 Documentation

* **api:** 补充业务码 401 与上传下载的未授权处理说明 ([ee70faa](https://github.com/mhaibaraai/movk-nuxt/commit/ee70faae0e0ca1e9d67655e25cdb4900f86590c0))
* **api:** 说明 nuxt-auth-utils 按需注册与 NUXT_SESSION_PASSWORD 要求 ([9ee8067](https://github.com/mhaibaraai/movk-nuxt/commit/9ee806798a7d0fb9a9b688499e743daaeb253aed))

## [1.8.2](https://github.com/mhaibaraai/movk-nuxt/compare/v1.8.1...v1.8.2) (2026-10-12)

### ✨ Features

* **vite:** dev 模式检测 UnoCSS 未分层 reset 并给出警告 ([3898107](https://github.com/mhaibaraai/movk-nuxt/commit/3898107c7be6d8970d4d610538d5763f12e9a3b0))

### 🐛 Bug Fixes

* **api:** useApiFetch 的 method 不再受本地 Nitro 路由类型收窄 ([72fabeb](https://github.com/mhaibaraai/movk-nuxt/commit/72fabeb3e2a445da68a3116a15aa3733049b8d02))
* **deps:** 将 reka-ui 对齐 @nuxt/ui 锁定版本 2.10.5 ([bc6b165](https://github.com/mhaibaraai/movk-nuxt/commit/bc6b165618a683a6e2930f92b26d3ba9291853b3))
* **playground:** 规避 vue-tsc 3.3.12 模板内联 URL 导致插槽作用域丢失 ([69dbdcd](https://github.com/mhaibaraai/movk-nuxt/commit/69dbdcdcb93969226b5c5ec6c918b06e0710ba37))
* **theme:** 适配 Nuxt 4.6 app.config 类型合并机制 ([8a3e7ad](https://github.com/mhaibaraai/movk-nuxt/commit/8a3e7ad789a9e63c27f0714176ecee9507e0686c))
* **vite:** app-config 注入改用包内 defu 绝对路径 ([6e37c2c](https://github.com/mhaibaraai/movk-nuxt/commit/6e37c2cffdfc945041f24199ace721c37fb2fbe7))

### 📝 Documentation

* **releases:** 按 @movk/nuxt-docs 2.4 精简版本发布页配置 ([1b85b83](https://github.com/mhaibaraai/movk-nuxt/commit/1b85b83b085f2a6bc28a93f761cdd53c4b09c385))
* **vue:** 新增与 UnoCSS 及已有全局样式共存说明 ([25603c0](https://github.com/mhaibaraai/movk-nuxt/commit/25603c07622bd5146ccb498bf0c95f58bf078df2))

### 👷 CI

* **release:** 新增基于 tag 的 npm 发布工作流 ([4cd36c2](https://github.com/mhaibaraai/movk-nuxt/commit/4cd36c2da963798aff75c09a141547a8dd0a5dcb))

### 🔧 Chores

* **deps:** update all non-major dependencies ([237c769](https://github.com/mhaibaraai/movk-nuxt/commit/237c769ea159bd0291e216ad1812b527dab5a7ec))
* **deps:** update all non-major dependencies ([6ed4b2c](https://github.com/mhaibaraai/movk-nuxt/commit/6ed4b2cd70d4552b1fde9b6f58b36be65e21f2f2))
* **deps:** update devdependency vitest to v5 ([6242789](https://github.com/mhaibaraai/movk-nuxt/commit/62427895d14b7e45b658193ca185035d90bc1457))
* **deps:** update pnpm to v12 ([ee21ba7](https://github.com/mhaibaraai/movk-nuxt/commit/ee21ba77a4fa81f102cd0cb7cca9ee7312934eda))
* **deps:** update vueuse monorepo to v15 ([366a38a](https://github.com/mhaibaraai/movk-nuxt/commit/366a38adb3b9332393ef7a8b7980df96a03555a9))
* **deps:** 升级 nuxt 至 ^4.6.1 ([d92ab91](https://github.com/mhaibaraai/movk-nuxt/commit/d92ab91a2044083cf749429a838b6df5eb64bb43))
* **deps:** 更新依赖并适配 @movk/nuxt-docs 2.4 ([bb6b9c8](https://github.com/mhaibaraai/movk-nuxt/commit/bb6b9c87401faf315d2f20d26bb775b249fff731))
* **deps:** 更新非主要版本依赖并调整文档站 AI 模型 ([582d28f](https://github.com/mhaibaraai/movk-nuxt/commit/582d28f47f784b4ee8c70a7f431c8c842fb670ab))
* **renovate:** 禁用 h3 major 升级 ([015588a](https://github.com/mhaibaraai/movk-nuxt/commit/015588aaaf019f8c605acf6b78804a1b627060a6))

## [1.8.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.8.0...v1.8.1) (2026-08-20)

### ✨ Features

* **data-table:** 支持按列 id 的表头与单元格插槽 ([4b6a059](https://github.com/mhaibaraai/movk-nuxt/commit/4b6a059284db5e2e59c776da00f58d4715c0c820))

### 📝 Documentation

* **data-table:** 补充表头与单元格插槽章节 ([39ce3ce](https://github.com/mhaibaraai/movk-nuxt/commit/39ce3cebaa1a067726c761a701c09f309ed288b7))

### ✅ Tests

* **data-table:** 补充表头插槽解析用例 ([f350b90](https://github.com/mhaibaraai/movk-nuxt/commit/f350b904ee7648e7155995b517a538d04897effd))

## [1.8.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.7.2...v1.8.0) (2026-08-19)

### ✨ Features

* **ai:** 新增 createChatTransport 桥接 AI SDK 传输层 ([d1ece7d](https://github.com/mhaibaraai/movk-nuxt/commit/d1ece7dcb8c8e5da85b899239f5a3d03069500bc))
* **api:** $api.stream 与 useApiStream 接入 SSE 流式请求 ([afb808c](https://github.com/mhaibaraai/movk-nuxt/commit/afb808c479fcbff2b9b38004b96a3ebc1ee15a44))

### ♻️ Code Refactoring

* **api:** SSE 请求默认发通配 Accept ([557a142](https://github.com/mhaibaraai/movk-nuxt/commit/557a14206231570849afbc8519cee569c6cbf25b))

## [1.7.2](https://github.com/mhaibaraai/movk-nuxt/compare/v1.7.1...v1.7.2) (2026-08-19)

### ✨ Features

* **api:** Toast 支持方法白名单与请求级文案隐式开启 ([be5c2cd](https://github.com/mhaibaraai/movk-nuxt/commit/be5c2cd40fdf5770edaec0bb83f91ce3f40158d5))

### 📝 Documentation

* **api:** 补充 Toast 方法白名单与开关优先级说明 ([f8bec13](https://github.com/mhaibaraai/movk-nuxt/commit/f8bec1308c206f8ed604bfeeee7540032c285cbc))

### ✅ Tests

* **api:** 覆盖 Toast 方法白名单与文案隐式开启 ([fbd2862](https://github.com/mhaibaraai/movk-nuxt/commit/fbd2862a5c20c85f5c772b496e60c1c5b11beed1))

### 🔧 Chores

* **deps:** lock file maintenance ([e1fe6ca](https://github.com/mhaibaraai/movk-nuxt/commit/e1fe6ca7bc00b71e988d965c185e568f6a8adb4c))
* **deps:** update all non-major dependencies ([355502a](https://github.com/mhaibaraai/movk-nuxt/commit/355502aadb502b6680d20f55066c03685647076a))
* **deps:** update nuxt framework to ^4.5.2 ([bc33244](https://github.com/mhaibaraai/movk-nuxt/commit/bc332447aa520f5acda5a25ab18227942e57f5cb))
* **deps:** 锁定 reka-ui 至 2.10.1 ([d0b20db](https://github.com/mhaibaraai/movk-nuxt/commit/d0b20db4a9685491dd3633f2a2f59ae09f5c47d2))
* **playground:** 新增 Toast 方法白名单演示 ([a0dd0dd](https://github.com/mhaibaraai/movk-nuxt/commit/a0dd0ddb871e3cc505dab77a6eac951f7fd7633c))

## [1.7.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.7.0...v1.7.1) (2026-08-05)

### 🐛 Bug Fixes

* **css:** 样式引入检查跳过 prepare 实例 ([15751ac](https://github.com/mhaibaraai/movk-nuxt/commit/15751ac026bfcfd38cb325acd832c04392f417fe))
* **module:** 让 ui.fonts 默认关闭真正生效 ([f54af29](https://github.com/mhaibaraai/movk-nuxt/commit/f54af29bf166830d9f11a4e43247a6391c2af96c))

### 📝 Documentation

* **agents:** 补充 moduleDependencies defaults 的作用边界 ([0b09d50](https://github.com/mhaibaraai/movk-nuxt/commit/0b09d502f7d1724fa072746dde3e5b67d00798be))

## [1.7.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.6.0...v1.7.0) (2026-08-05)

### ⚠ BREAKING CHANGES

* **theme:** useTheme() 不再返回 link、font、fonts。字体样式表已由
  模块在构建期注入，移除 app.vue 中 useHead 的 link 即可。theme.fonts 选项
  移除，theme.font 改为接受 string | { name, href }。
* **css:** 项目需在 main.css 中写 @import "@movk/nuxt"（置于
  @import "tailwindcss" 之后），并在 nuxt.config.ts 的 css 中注册该文件。
  @movk/nuxt 内部已引入 @nuxt/ui，无需再单独 @import "@nuxt/ui"。
  漏引时模块在构建期告警。

### ✨ Features

* **icon:** 构建期注入 movk 自有图标到 client bundle ([e9e5eba](https://github.com/mhaibaraai/movk-nuxt/commit/e9e5eba059fa6229dcb6fee27a51d43c10516025))
* **theme:** Vue 模式构建期注入字体样式表 ([a5340f9](https://github.com/mhaibaraai/movk-nuxt/commit/a5340f9d3bb6137bc837d39a6292aff51d6e9ff4))

### 🐛 Bug Fixes

* **playground:** 补齐 .ts 中的图标扫描 ([675c631](https://github.com/mhaibaraai/movk-nuxt/commit/675c631357212586341972323eb8b23242edd7a5))

### 📝 Documentation

* **agents:** 新增「图标注入约定」并校正目录表 ([c7a65b3](https://github.com/mhaibaraai/movk-nuxt/commit/c7a65b385af3da2e2095ab1a6450253b5272f39c))
* **agents:** 新增「样式入口约定」并校正目录表 ([39586a2](https://github.com/mhaibaraai/movk-nuxt/commit/39586a2f45a59f04d1de64d95a4668e44928d4a2))
* **icon:** 补充图标集与图标包说明 ([c5432f4](https://github.com/mhaibaraai/movk-nuxt/commit/c5432f422b08361fe287a7a6d235bd83d12ca602))
* **theme:** 补充 Vue 模式字体行为说明 ([e70f51f](https://github.com/mhaibaraai/movk-nuxt/commit/e70f51fe175b91d732de7c2ec69b682f0c2474dd))
* **theme:** 重写字体章节 ([54f3036](https://github.com/mhaibaraai/movk-nuxt/commit/54f303655ab5fa7ba2e01be809515889e69479f9))
* 修正样式引入写法 ([05ba3b6](https://github.com/mhaibaraai/movk-nuxt/commit/05ba3b6136d148a0b5871673a0fc821e0f18eca9))
* 清理字体运行时切换的残留描述 ([345f260](https://github.com/mhaibaraai/movk-nuxt/commit/345f26017fea74baeecb7187a652250950d7557b))

### ♻️ Code Refactoring

* **css:** 模块样式改由项目 CSS 引入 ([4ee8904](https://github.com/mhaibaraai/movk-nuxt/commit/4ee8904a511d840e5e276fbab3d1438658bbdcdc))
* **playground:** 样式入口适配单 Tailwind root ([96b34a9](https://github.com/mhaibaraai/movk-nuxt/commit/96b34a95469f794a35819cfefee18380050c2f62))
* **playground:** 适配字体构建期注入 ([0e2f9b6](https://github.com/mhaibaraai/movk-nuxt/commit/0e2f9b6739b659b131da944590a4330b217727e6))
* **theme:** 字体降为构建期配置 ([4811df5](https://github.com/mhaibaraai/movk-nuxt/commit/4811df565b2beeb93ee11c28f054544e7adfa00c))

### ✅ Tests

* **icon:** 覆盖图标扫描、可解析性过滤与缺失提示 ([69ba4df](https://github.com/mhaibaraai/movk-nuxt/commit/69ba4df6b71b3330ab7aa4fc03f2423771b83d16))
* **theme:** 覆盖 Vue 模式字体样式表注入 ([bbe55aa](https://github.com/mhaibaraai/movk-nuxt/commit/bbe55aa5aa64340865d1d6ef5f6cab54efa50aee))
* **theme:** 覆盖构建期字体注入与契约一致性 ([4708995](https://github.com/mhaibaraai/movk-nuxt/commit/4708995123c9ff75ad3667d2f8f6c02458218fac))

### 📦 Build System

* **deps:** 升级依赖版本 ([e1ab360](https://github.com/mhaibaraai/movk-nuxt/commit/e1ab3608bd4cbf4a31c6be83f6d96089d52bf473))
* **deps:** 将 [@iconify-json](https://github.com/iconify-json) 图标集移到开发依赖 ([1b05055](https://github.com/mhaibaraai/movk-nuxt/commit/1b050554827c2596e2e30035e2c5da2123fdd3ff))
* **deps:** 移除未使用的 unifont ([d4ddcea](https://github.com/mhaibaraai/movk-nuxt/commit/d4ddcead6c5bcde424b9b3a789de48db00596721))
* **docs:** 文档站部署迁移至 Vercel，移除 Docker 部署配置 ([65993c3](https://github.com/mhaibaraai/movk-nuxt/commit/65993c3f50d8c41e7e71eaf52209c5b5cf55f2bf))

### 🔧 Chores

* **deps:** lock file maintenance ([9728db1](https://github.com/mhaibaraai/movk-nuxt/commit/9728db1fc5651cb9cdc424f93f8ce92124b1c07d))
* **deps:** 升级依赖版本并锁定 typescript 范围 ([13b8c61](https://github.com/mhaibaraai/movk-nuxt/commit/13b8c618d4fea3b64d7af459e0d930989aa78e8b))
* **docs:** 移除与模块默认值重复的 theme 配置 ([89542eb](https://github.com/mhaibaraai/movk-nuxt/commit/89542eb320ce8c90ffa2ec77f51f488319b8da57))
* **playground:** 精简重复配置并固定 compatibilityDate ([353de15](https://github.com/mhaibaraai/movk-nuxt/commit/353de15bf640da746e0f50d08285b8e00a09a2d7))

## [1.6.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.5.1...v1.6.0) (2026-07-30)

### ⚠ BREAKING CHANGES

* **theme:** 未配置 movk.theme.font 的项目不再自动应用 Alibaba PuHuiTi，
  将回落到 Tailwind 默认字体栈。需保持原有外观的项目应显式声明 theme.font 及
  fonts 中对应的条目。
* **theme:** 未配置 movk.theme.radius 的项目不再由模块注入 --ui-radius，
  改为沿用 @nuxt/ui 默认值或项目 CSS 的声明。依赖模块强制注入该变量的项目应显式
  声明 theme.radius。

### ✨ Features

* **theme:** 圆角默认值改由 theme.radius 声明，交还项目 CSS 控制权 ([8985884](https://github.com/mhaibaraai/movk-nuxt/commit/8985884fda1309c63ebef67eee814ad310e2c2d3))
* **theme:** 字体默认值改由 theme.font 声明，交还项目 CSS 控制权 ([313d4b0](https://github.com/mhaibaraai/movk-nuxt/commit/313d4b06578f0ba69484115e9659e93e1cd7d27d))

### 🐛 Bug Fixes

* **api:** ApiToast 继承 Partial<Toast> 允许省略字段 ([94a0c1e](https://github.com/mhaibaraai/movk-nuxt/commit/94a0c1e758a95fa6e86a93f1a828268529d36137))
* **api:** 请求级 toast show 可覆盖全局关闭 ([8b02ac0](https://github.com/mhaibaraai/movk-nuxt/commit/8b02ac045b78588414f0a4cd8ad78e9677bca8b6))
* **auto-form:** 修复 controlProps 在消费端丢失类型提示 ([8b8c44d](https://github.com/mhaibaraai/movk-nuxt/commit/8b8c44da89926bf00be4ab57521ab55079f3f54a))
* **form-control:** 显式标注 useFieldControl 返回类型修复声明发射报错 ([5940cb7](https://github.com/mhaibaraai/movk-nuxt/commit/5940cb7c35dd94fdd6745b62027eb1d56aa90dde))
* **playground:** 重新注册项目样式入口 ([0ca8417](https://github.com/mhaibaraai/movk-nuxt/commit/0ca8417c4ae1d059befb783e4a48f0beae035d18))

### 📝 Documentation

* **api:** 补充 toast 开关优先级与请求级开启说明 ([5c29ad4](https://github.com/mhaibaraai/movk-nuxt/commit/5c29ad40785c0c1083e35cf5ca30bc7530cb92e7))
* **theme:** 补充圆角优先级说明与 theme.radius 配置 ([e251b52](https://github.com/mhaibaraai/movk-nuxt/commit/e251b522ab56a586857b3e690e2bcfb7ebfd1cfd))
* **theme:** 补充字体优先级说明与 theme.font 配置 ([9b6e610](https://github.com/mhaibaraai/movk-nuxt/commit/9b6e6103b71d2facb833af79f59ee15f1a378496))

### ✅ Tests

* **theme:** 补充圆角解析单测 ([e2731c7](https://github.com/mhaibaraai/movk-nuxt/commit/e2731c7282438957340fc1a08380047aca385796))
* **theme:** 补充字体解析单测 ([6ef2e61](https://github.com/mhaibaraai/movk-nuxt/commit/6ef2e61a883d8f67c479e4e44929157819e9edef))

### 🔧 Chores

* **release:** v1.6.0 ([bcd8cc4](https://github.com/mhaibaraai/movk-nuxt/commit/bcd8cc484eeb81f9367cc485c5a7621f442d9b78))

## [1.6.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.5.1...v1.6.0) (2026-07-30)

### ⚠ BREAKING CHANGES

* **theme:** 未配置 movk.theme.font 的项目不再自动应用 Alibaba PuHuiTi，
  将回落到 Tailwind 默认字体栈。需保持原有外观的项目应显式声明 theme.font 及
  fonts 中对应的条目。
* **theme:** 未配置 movk.theme.radius 的项目不再由模块注入 --ui-radius，
  改为沿用 @nuxt/ui 默认值或项目 CSS 的声明。依赖模块强制注入该变量的项目应显式
  声明 theme.radius。

### ✨ Features

* **theme:** 圆角默认值改由 theme.radius 声明，交还项目 CSS 控制权 ([8985884](https://github.com/mhaibaraai/movk-nuxt/commit/8985884fda1309c63ebef67eee814ad310e2c2d3))
* **theme:** 字体默认值改由 theme.font 声明，交还项目 CSS 控制权 ([313d4b0](https://github.com/mhaibaraai/movk-nuxt/commit/313d4b06578f0ba69484115e9659e93e1cd7d27d))

### 🐛 Bug Fixes

* **api:** ApiToast 继承 Partial<Toast> 允许省略字段 ([94a0c1e](https://github.com/mhaibaraai/movk-nuxt/commit/94a0c1e758a95fa6e86a93f1a828268529d36137))
* **api:** 请求级 toast show 可覆盖全局关闭 ([8b02ac0](https://github.com/mhaibaraai/movk-nuxt/commit/8b02ac045b78588414f0a4cd8ad78e9677bca8b6))
* **auto-form:** 修复 controlProps 在消费端丢失类型提示 ([8b8c44d](https://github.com/mhaibaraai/movk-nuxt/commit/8b8c44da89926bf00be4ab57521ab55079f3f54a))
* **playground:** 重新注册项目样式入口 ([0ca8417](https://github.com/mhaibaraai/movk-nuxt/commit/0ca8417c4ae1d059befb783e4a48f0beae035d18))

### 📝 Documentation

* **api:** 补充 toast 开关优先级与请求级开启说明 ([5c29ad4](https://github.com/mhaibaraai/movk-nuxt/commit/5c29ad40785c0c1083e35cf5ca30bc7530cb92e7))
* **theme:** 补充圆角优先级说明与 theme.radius 配置 ([e251b52](https://github.com/mhaibaraai/movk-nuxt/commit/e251b522ab56a586857b3e690e2bcfb7ebfd1cfd))
* **theme:** 补充字体优先级说明与 theme.font 配置 ([9b6e610](https://github.com/mhaibaraai/movk-nuxt/commit/9b6e6103b71d2facb833af79f59ee15f1a378496))

### ✅ Tests

* **theme:** 补充圆角解析单测 ([e2731c7](https://github.com/mhaibaraai/movk-nuxt/commit/e2731c7282438957340fc1a08380047aca385796))
* **theme:** 补充字体解析单测 ([6ef2e61](https://github.com/mhaibaraai/movk-nuxt/commit/6ef2e61a883d8f67c479e4e44929157819e9edef))

## [1.5.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.5.0...v1.5.1) (2026-07-27)

### ✨ Features

* **api:** auth 支持从 public runtimeConfig 读取令牌 ([af60f72](https://github.com/mhaibaraai/movk-nuxt/commit/af60f7217c03263e34a06a2abd39bdf458887453))
* **api:** 端点支持 publicHeaders 公开请求头 ([aa73020](https://github.com/mhaibaraai/movk-nuxt/commit/aa730205cf0e4f5d1cb0ffff1bbdd6a5b4073050))

### 📝 Documentation

* **api:** 补充 publicHeaders 与 public runtimeConfig 令牌来源 ([d1194e3](https://github.com/mhaibaraai/movk-nuxt/commit/d1194e3ba0d349cdd82766d6bda2f8fbbda06a07))

### ✅ Tests

* **api:** 覆盖 API 配置公私拆分行为 ([cf806c8](https://github.com/mhaibaraai/movk-nuxt/commit/cf806c89265d126afd17e5f8b299bc5da5db0225))

### 🔧 Chores

* **deps:** update actions/setup-node action to v7 ([c65f827](https://github.com/mhaibaraai/movk-nuxt/commit/c65f827ef085f369c3aaf8fad5f493677cca3be9))
* **deps:** update all non-major dependencies ([52d57b0](https://github.com/mhaibaraai/movk-nuxt/commit/52d57b09e77c619d6f68810c6863b6e92d1afebb))
* **deps:** update all non-major dependencies ([b574ae7](https://github.com/mhaibaraai/movk-nuxt/commit/b574ae75a07463e382b6b55e95087b18c7c8065f))
* **deps:** update devdependency @release-it/conventional-changelog to v12 ([c05b59c](https://github.com/mhaibaraai/movk-nuxt/commit/c05b59c3a7459cc8fdc365cd0eefa8d57fc1c0c6))
* **deps:** update devdependency release-it to v21 ([96e4be6](https://github.com/mhaibaraai/movk-nuxt/commit/96e4be6ff6ee26319afc4ef4e636fe2c9235b601))
* **deps:** update nuxt framework to ^4.5.0 ([851c3b3](https://github.com/mhaibaraai/movk-nuxt/commit/851c3b3ea7880bde1c8ce6cac465af864a7dfc68))
* **deps:** update nuxt framework to ^4.5.1 ([bcf366c](https://github.com/mhaibaraai/movk-nuxt/commit/bcf366cffe4c2822ad4f9c63edbb5cf0871c38cb))
* **deps:** 升级依赖版本并将 pnpm 升级至 11.16.0 ([4119de6](https://github.com/mhaibaraai/movk-nuxt/commit/4119de60b0c6c9a0fa0d61422fe8a6983c51c5cc))
* **deps:** 升级依赖版本并将 pnpm 升级至 11.17.0 ([e1f3f94](https://github.com/mhaibaraai/movk-nuxt/commit/e1f3f94363faa634521c05eb1c6776cda341b824))

## [1.5.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.4.2...v1.5.0) (2026-07-17)

### ⚠ BREAKING CHANGES

* **components:** 移除 MStarRating 组件及 StarRatingProps、StarRatingEmits 类型导出，
AutoForm 不再支持 type: 'starRating'。评分字段改用 @nuxt/ui 的 InputRating：
afz.number({ component: UInputRating, controlProps: { step: 0.5, length: 10 } })，
需 @nuxt/ui >= 4.10.0。

### ✨ Features

* **docs:** 文档站国际化支持 ([6116a53](https://github.com/mhaibaraai/movk-nuxt/commit/6116a53f21f21ad362b63092d42801c87d963331))

### 🐛 Bug Fixes

* **theme:** 修复图标集覆盖导致 star 图标丢失 ([eeb1a2f](https://github.com/mhaibaraai/movk-nuxt/commit/eeb1a2f3df077bd038c6a9f5bd9c60319237eda9))

### 📝 Documentation

* **tree:** 添加 v1.4.2 版本徽标 ([4fc2d92](https://github.com/mhaibaraai/movk-nuxt/commit/4fc2d922af7ca960976fb09e105c1cf31ddae811))

### ♻️ Code Refactoring

* **components:** 移除 StarRating，改用 @nuxt/ui InputRating ([5445490](https://github.com/mhaibaraai/movk-nuxt/commit/544549044c71c053d381f8d8f5f96db448b17b7c))

### 📦 Build System

* **deps:** 对齐 @nuxt/ui 至 4.10 并升级 @movk/nuxt-docs 至 2.0.5 ([c257398](https://github.com/mhaibaraai/movk-nuxt/commit/c25739833e43014a4dd28057036a0ed9952e02e3))

### 🔧 Chores

* **deps:** update actions/cache action to v6 ([1cc357b](https://github.com/mhaibaraai/movk-nuxt/commit/1cc357b240b85ac142355dd363026475252ebe44))
* **deps:** update all non-major dependencies ([9b32617](https://github.com/mhaibaraai/movk-nuxt/commit/9b32617f72423e9cab3b4ca7a7174ce6a1ce98f9))
* **deps:** 更新依赖版本并升级 pnpm 至 11.13.1 ([b1e4b7b](https://github.com/mhaibaraai/movk-nuxt/commit/b1e4b7b93e0b97484c6d5bea78ec8a4c26f686bd))
* 忽略 Playwright MCP 输出目录 ([dca5a82](https://github.com/mhaibaraai/movk-nuxt/commit/dca5a826f2e0ad4a3c6d8ff87edd83dd68ddd20b))

## [1.4.2](https://github.com/mhaibaraai/movk-nuxt/compare/v1.4.1...v1.4.2) (2026-06-26)

### ✨ Features

* **data-table:** 列宽支持 minSize/maxSize 自适应与自管拖拽 ([a97fc6b](https://github.com/mhaibaraai/movk-nuxt/commit/a97fc6b837d5758d543b9927d82436d83538a66b))
* **tree:** 为根容器、空状态与工具栏补充 data-slot 标记 ([d0851e3](https://github.com/mhaibaraai/movk-nuxt/commit/d0851e384842971eb68063138c4eb1d4cf65f326))

### 🐛 Bug Fixes

* **api:** useApiFetch 用户钩子与内置拦截器组合而非覆盖 ([c7cb08a](https://github.com/mhaibaraai/movk-nuxt/commit/c7cb08aceb814920d2e542d41e56e7c1386c2478))
* **api:** useApiFetch 缓存键深解包 query 与 body 内嵌套 ref ([a96f5bf](https://github.com/mhaibaraai/movk-nuxt/commit/a96f5bf58a0609cfbb1b81a773a1f6f52daedd66))
* **auto-form:** calendarDate 按 controlProps 推导输出类型并恢复 prop 补全 ([e3d1f65](https://github.com/mhaibaraai/movk-nuxt/commit/e3d1f65cf136a76b78b4785f5bf1a2092ce266dc))
* **tree:** 声明 class prop 使根容器正确继承用户透传 class ([6f532e5](https://github.com/mhaibaraai/movk-nuxt/commit/6f532e5071a7af87d895546ae6d05d7e6bce3c7c))

### 📝 Documentation

* **auto-form:** 补充异步 items 须用函数式 controlProps 的提示 ([cb9a2c3](https://github.com/mhaibaraai/movk-nuxt/commit/cb9a2c3693d80c7c083a243be0af2e2c15062628))
* **data-table:** 函数式列示例补充地址列固定宽度 ([00e0462](https://github.com/mhaibaraai/movk-nuxt/commit/00e04621f6e01adcb0adb34adaa392e9cedb0e14))
* **data-table:** 补充列宽规则文档与 playground 示例 ([db8f88a](https://github.com/mhaibaraai/movk-nuxt/commit/db8f88a214edddfba37984807da11c9510f690b6))
* 新增英文 README 与语言切换 ([6155fc6](https://github.com/mhaibaraai/movk-nuxt/commit/6155fc6f72a7a5457a05acbc91af088cedd20cac))

### ✅ Tests

* **data-table:** 补充列宽解析与边界用例 ([9117012](https://github.com/mhaibaraai/movk-nuxt/commit/91170127c716b2b88504b4437ed0502014deb154))

## [1.4.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.4.0...v1.4.1) (2026-06-24)

### 🐛 Bug Fixes

* **tree:** disabled 子树注入级联禁用并按点路径搜索取值 ([511ff22](https://github.com/mhaibaraai/movk-nuxt/commit/511ff222b9f392067da60880162499737f3f0dd6))
* **tree:** 修复 labelKey 点路径与 item-label 默认接管，补全 color 演示 ([68b6e8d](https://github.com/mhaibaraai/movk-nuxt/commit/68b6e8d3d0614eb47de16954bebdfe4e1718662f))
* **tree:** 节点级 disabled 级联子树并复用 getPath，补图标 props 示例 ([a03ec21](https://github.com/mhaibaraai/movk-nuxt/commit/a03ec211802c4a8761817a08185050a3e4e2b078))
* **tree:** 补全 checkable 节点 leading 图标与 disabled 门控 ([860a9c2](https://github.com/mhaibaraai/movk-nuxt/commit/860a9c284e918afba797b8508ed4c5c421c81c85)), closes [#item-leading](https://github.com/mhaibaraai/movk-nuxt/issues/item-leading)

## [1.4.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.3.1...v1.4.0) (2026-06-23)

### ✨ Features

* **search-form:** reset/clear 事件携带可清空字段载荷 ([a934b1d](https://github.com/mhaibaraai/movk-nuxt/commit/a934b1d52ddd1ba48ea0479057d168f7767b83f5))
* **tree:** 新增 MTree 树形组件 ([3575f16](https://github.com/mhaibaraai/movk-nuxt/commit/3575f1674b8468918ff1921b7f92633f0ecfa5b3))

### 🐛 Bug Fixes

* **api:** 修复上传/下载 composable data 泛型拆包导致的类型错误 ([3f05e80](https://github.com/mhaibaraai/movk-nuxt/commit/3f05e80c789eb849d482e08c41c3b0390630e28a))
* **data-table:** 修复固定列缺少不透明背景与滚动边界阴影 ([5c0a78a](https://github.com/mhaibaraai/movk-nuxt/commit/5c0a78a3d094de968a67cef7813cd2ee96159ebf))
* **module:** 向 componentDetection 声明组件层使用的 @nuxt/ui 组件 ([0989f06](https://github.com/mhaibaraai/movk-nuxt/commit/0989f0600a43903673da1317b97352f431e5842b))
* **search-form:** 重置/清空载荷基于待写入 state 构造 ([2425e6c](https://github.com/mhaibaraai/movk-nuxt/commit/2425e6c4ca7b43e206b21c2bb77c6cbd7b01fef9))
* **types:** 适配 @nuxt/ui 4.9 SlotClass 类型变更 ([50a7c6e](https://github.com/mhaibaraai/movk-nuxt/commit/50a7c6e3272ed60dbcfb9982a549f7d08ec87e57))

### 📝 Documentation

* **data-table:** 调整 resizable 示例列宽与容器宽度 ([741745c](https://github.com/mhaibaraai/movk-nuxt/commit/741745c6fdbc7227db60a2dedd2731de865dc238))
* **tree:** 新增 Tree 组件文档与示例 ([6ede92f](https://github.com/mhaibaraai/movk-nuxt/commit/6ede92f47fe4af69c1c754f50ccdbaa879b7bb28))
* **tree:** 澄清 propagateSelect/bubbleSelect 注释语义 ([7b4658e](https://github.com/mhaibaraai/movk-nuxt/commit/7b4658e54bcdb9a978308cb394ceab43663c2868))

### ♻️ Code Refactoring

* **tree:** 抽取展开/选中纯函数至 runtime/utils 并补全文档示例 ([fdbe81c](https://github.com/mhaibaraai/movk-nuxt/commit/fdbe81c2d7a45ae5317ebc45910f444476be5a61))

### ✅ Tests

* **tree:** 补充 domain 纯函数用例 ([782a493](https://github.com/mhaibaraai/movk-nuxt/commit/782a493fef191a4b31717a482bb7444717a2e590))
* **tree:** 补充懒加载内部 key 字段用例 ([97f2f90](https://github.com/mhaibaraai/movk-nuxt/commit/97f2f901a28b30a89d4ae9d1c9c2205e956b3c48))

### 🔧 Chores

* **deps:** update actions/checkout action to v7 ([1c54296](https://github.com/mhaibaraai/movk-nuxt/commit/1c54296cd2f0d8bb367c2feb59af803130de74f7))
* **deps:** 接入含 Tree 工具的 @movk/core 预览版 ([bbcd04a](https://github.com/mhaibaraai/movk-nuxt/commit/bbcd04af1f44901392f5de8b53da38b7ddc149f9))
* **deps:** 锁定 reka-ui 版本为 2.9.10 ([21c29ee](https://github.com/mhaibaraai/movk-nuxt/commit/21c29eeceaa2811c01b17eb1c502d0c5738248f0))
* **docs:** 补充 vite 预构建依赖 ([307a947](https://github.com/mhaibaraai/movk-nuxt/commit/307a9478160a88ef8217c8b03a028c137a8fa2c5))
* **playground:** 启用 componentDetection 并补充 vite 预构建依赖 ([5f89850](https://github.com/mhaibaraai/movk-nuxt/commit/5f898509a68cb3972f844200527ef9b4064d0d2a))
* **playground:** 补充 vite 预构建依赖 ([bc9d1f3](https://github.com/mhaibaraai/movk-nuxt/commit/bc9d1f380fa1f6b3ab5db5d059a92613f8c0b014))

## [1.3.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.3.0...v1.3.1) (2026-06-17)

### ✨ Features

* **auto-form:** 新增 omitFields 函数，支持从 schema 中剔除隐藏字段 ([8da015f](https://github.com/mhaibaraai/movk-nuxt/commit/8da015fb0d98d197c14a57bedec723fde17cc666))
* **docs:** 替换站点 Logo 与 favicon 并随主题动态切换 ([b8e7d5b](https://github.com/mhaibaraai/movk-nuxt/commit/b8e7d5bc91531fa10e25a020b4de8536ff299bf4))

### 🐛 Bug Fixes

* **auto-form:** 收宽 calendarDate 控件类型修复声明发射 TS2883 ([8a27adf](https://github.com/mhaibaraai/movk-nuxt/commit/8a27adfa29cd592448eae59e02b20846c7ff8b30))
* **auto-form:** 清空单选控件后 optional 字段校验报错 ([822d7e5](https://github.com/mhaibaraai/movk-nuxt/commit/822d7e5e567edd233e5673d4e2d9248f3bc8a018))
* **data-table:** resizable 列保持自适应并修正特殊列勾选框对齐 ([7df715c](https://github.com/mhaibaraai/movk-nuxt/commit/7df715cdd77d802e94be5313cc11bb52e707dba7))
* **data-table:** resizable 恢复列自适应并修复点击拖动线即变宽 ([f4fc4ff](https://github.com/mhaibaraai/movk-nuxt/commit/f4fc4ff40b3b2949521ba19203f81595bf7c1a43))
* **data-table:** 消除 resizable 拖拽起始的列宽抖动 ([e8fa9ae](https://github.com/mhaibaraai/movk-nuxt/commit/e8fa9ae230a27b7639fbd6a61765682f1f108fdb))
* **data-table:** 重做 resizable 列宽，权威化布局消除点击变宽与抖动 ([76ecc0a](https://github.com/mhaibaraai/movk-nuxt/commit/76ecc0ad21d4a6d7bccc31370f8120823e6b84ec))
* **date-formatter:** 修复 fromISO 无法解析带时区偏移的 ISO 字符串 ([3160098](https://github.com/mhaibaraai/movk-nuxt/commit/3160098e756add507763ea5b4204690693a5ad70))

### ♻️ Code Refactoring

* **theme:** 为 useTheme 显式标注返回类型 ([1c2abea](https://github.com/mhaibaraai/movk-nuxt/commit/1c2abea4bd543ec9630bb904454fc031187576d4))

### 🔧 Chores

* **deps:** lock file maintenance ([0d8753e](https://github.com/mhaibaraai/movk-nuxt/commit/0d8753ecfdc95a1637bf6a063fd1dd3a1a8b0591))
* **deps:** update all non-major dependencies to ^20.10.2 ([6ed6148](https://github.com/mhaibaraai/movk-nuxt/commit/6ed61480ecb255f107f43abee8dc3c3666642d03))
* **deps:** 升级 Nuxt 和相关依赖到 4.4.8，移除 cross-env ([ee97023](https://github.com/mhaibaraai/movk-nuxt/commit/ee970238335b20fe468884e0562003be30c851bd))

## [1.3.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.2.0...v1.3.0) (2026-06-07)

### ⚠ BREAKING CHANGES

- `@movk/nuxt` 不再导出 `ResolvedEndpointConfig`、`MovkApiFullConfig`、`EndpointPrivateConfig`、`ApiFetchContext`；如有直接消费请改为读取 `MovkApiPublicConfig` 或 `ModuleOptions`。

### ✨ Features

- **DataTable 组件系统全新上线**（基于 TanStack Table 的全功能表格）
	- 列配置：函数式动态列、`truncate`、列宽拖拽调整、固定列阴影、水平滚动状态检测。
	- 特殊列系统：选择列（单/多选三种 strategy）、展开列、操作列（`DataTableAction` API，异步 loading、溢出菜单、`useMessageBox` 确认）、行固定。
	- 树形数据：展开 `v-model`、`expandedOptions`、三种勾选 strategy、`selectOnRowClick`，表头支持一键全部展开/收起。
	- 分页能力：手动/自动分页、加载更多、无限滚动，并补充分页主题。
	- 数组形态 keys API（列可见性 / 行选中 / 展开状态）、状态变更回调，并再导出 TanStack 状态类型。
- **Vite/Vue 双模式兼容层**
	- 通过 `@movk/nuxt/vite` + `@movk/nuxt/vue-plugin`，在纯 Vue + Vite 项目中复用独立 UI 组件、主题与非服务端 Composables（不含 API 域）。
- **新增独立组件**
	- MessageBox：声明式 + 编程式 `useMessageBox`，支持 `v-model:open` 与 SemanticColor/neutral 主题。
	- Popconfirm：接入 tailwind-variants 样式系统。
	- PillGroup：新增 `activeVariant` 与容器视觉变体。
	- ColorChooser 重写并接入主题系统，支持多格式颜色切换与改进的输入体验。
	- DatePicker 增强选择器格式与快捷操作。
- **AutoForm 增强**
	- 新增 `valueFormat` 选项、FieldGroup 编排、字段控件状态继承。
	- 注册 PillGroup 与 UListbox 默认控件，透传全局 `size` 与 `validateOn`。
- **API 与请求扩展**
	- 端点名类型化与声明合并、自动生成 useFetch 缓存 key、新增 `skipUnwrap` 选项。
	- toast 配置收敛为 `ApiToast` 并复用 Nuxt UI `Toast` 类型。
- **主题系统增强**
	- 支持 `dir` 文本方向配置与主题选择器配置；主色默认值由 `sky` 改为 `blue`。
- **类型导出**：组件 Props/Emits 接口经 `index.ts` 统一公开导出。
- **AI 集成**：新增 movk-nuxt Agent Skill 单技能包。

### 🐛 Bug Fixes

- 修复 AutoForm 表单 state 无法回写父级。
- 修复 DataTable 多项交互：手动分页 pageCount/rowCount 不响应、selection indeterminate 状态、固定列阴影与分组列 sticky 错位、列宽锁定策略等。
- 修复 SlideVerify size 切换未触发重算、SearchForm 折叠按钮样式合并 undefined 类，以及声明可移植性问题（内联组件 props、导出 `ApiToast`）。

### ♻️ Code Refactoring

- runtime 领域目录重组（按域划分 `domains/`），模块目录结构与主题系统重构。
- 统一组件 Props 接口命名规范，统一主题扩展机制并拆分列解析模块。

### 📝 Documentation

- 文档体系按 AutoForm / DataTable / API / Composables 四大能力域整体重构。
- 新增 DataTable 全套文档；组件文档对齐书写规范并补齐英文 `seo` frontmatter。
- MCP 与 Skills 文档重构，新增 DataTable 章节资源，MCP 描述统一为英文。

### 🔧 Chores

- 升级 `@nuxt/ui` 至 4.8.x，调整 Node.js 版本要求至 `^20.19.0 || >=22.12.0`，依赖升级与 lockfile 去重。

## [1.2.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.1.2...v1.2.0) (2026-04-06)

### ⚠ BREAKING CHANGES

- 移除 `useApiAuth` composable，认证流程统一通过 `nuxt-auth-utils` 与 API 插件拦截器处理。
- API 文档分组重构为独立 `4.api` 章节，原有部分文档路径已调整。
- playground 目录升级为多实例结构（`playgrounds/play`、`playgrounds/dashboard`），旧 `playground/` 路径不再作为主入口。

### ✨ Features

- **AutoForm 能力增强**
	- 基于 Zod v4 原生 `meta()` 重构元数据链路。
	- 新增并统一输入增强控件：`AsPhoneNumberInput`、`WithFloatingLabel`。
	- 增强字符串字段控件映射与类型推导，自定义控件示例与文档同步升级。
- **SearchForm 组件上线**
	- 新增可折叠搜索表单组件，支持 `actions` 操作区、`v-model`、响应式列布局与按钮行为定制。
- **主题与字体系统升级**
	- `theme` 与 `fonts` 模块新增 `enabled` 开关。
	- 引入字体 provider 机制（含 Alibaba PuHuiTi），并完善主题示例与配置体验。
- **API 与请求扩展**
	- 新增 `useLazyApiFetch`。
	- 引入全局 API Hook 扩展点（请求、响应、错误、未授权），便于业务侧统一拦截与扩展。

### ♻️ Code Refactoring

- AutoForm 运行时逻辑重组到 `src/runtime/auto-form/*`，渲染器与元数据处理职责拆分更清晰。
- 模块初始化与元信息推断流程优化，自动读取宿主 `package.json` 以补全站点元数据。
- 项目结构重组为模块 + 文档 + 多 playground 协同架构，便于示例验证与场景化演示。

### 📝 Documentation

- 文档目录按“组件 / AutoForm / API / Composables / Best Practices”重排，导航与示例关联更清晰。
- MCP 资源与工具重构：新增 API 与最佳实践资源检索能力，移除冗余文档查询接口。
- 新增并完善 `SearchForm`、`AsPhoneNumberInput`、`WithFloatingLabel` 等组件文档与示例。

### 🐛 Bug Fixes

- 修复 `useApiFetch` 调试日志序列化 `Headers` 产生的告警问题。
- 修复 401 后会话状态同步与未授权处理链路。
- 修复 `SlideVerify` 拖拽初始化与动画同步异常。

## [1.1.2](https://github.com/mhaibaraai/movk-nuxt/compare/v1.1.1...v1.1.2) (2026-01-19)

### ♻️ Code Refactoring

* 重构模块导出配置和类型系统 ([e2ad3e8](https://github.com/mhaibaraai/movk-nuxt/commit/e2ad3e875f446def70c3871b16ba81bccb34e058))

### 🔧 Chores

* **deps:** lock file maintenance ([7144ed2](https://github.com/mhaibaraai/movk-nuxt/commit/7144ed22b37bbf1829597db9bc36f19dcd9e3183))

## [1.1.1](https://github.com/mhaibaraai/movk-nuxt/compare/v1.1.0...v1.1.1) (2026-01-17)

### ✨ Features

* 优化 AI Chat 建议问题分类和内容 ([277e216](https://github.com/mhaibaraai/movk-nuxt/commit/277e2162b335ca19bdf8413c0df9ee6835f1c024))
* 实现主题图标集动态切换功能 ([31bf76d](https://github.com/mhaibaraai/movk-nuxt/commit/31bf76dbcfbe98761403e0095f1a8776a9289a22))
* 添加 @movk/nuxt MCP 服务器支持 ([242d4b9](https://github.com/mhaibaraai/movk-nuxt/commit/242d4b9f5b0a9ea4759032966ccc8da27355707b))
* 添加 MCP 安装徽章和浏览器重定向 ([c379693](https://github.com/mhaibaraai/movk-nuxt/commit/c379693b82b9620afc7bb69a06e3cbc3ebe7d670))

### 📝 Documentation

* 修正 ThemePicker 文档中的 Changelog 前缀路径 ([fb9d3c3](https://github.com/mhaibaraai/movk-nuxt/commit/fb9d3c38ac8f0a1dfc5b5a1abfd4230612a0711d))
* 增强文档元数据和 MCP 使用说明 ([a4f1214](https://github.com/mhaibaraai/movk-nuxt/commit/a4f12143c693a9afec677741d89d69f50c732ce0))
* 添加 ThemePicker 组件使用文档和示例 ([7956bf9](https://github.com/mhaibaraai/movk-nuxt/commit/7956bf9945d3c5a596cff30c100c144eb7f6eb22))

### 🔧 Chores

* 在初始化钩子中添加类型检查命令 ([850990e](https://github.com/mhaibaraai/movk-nuxt/commit/850990e268cf4c9f96f80e2a5b98a68aa33c968c))
* 添加 Phosphor 和 Tabler 图标库依赖 ([d702334](https://github.com/mhaibaraai/movk-nuxt/commit/d702334f409b0adfa0cf8ab478d2e3dc7cb90338))

## [1.1.0](https://github.com/mhaibaraai/movk-nuxt/compare/v1.0.0...v1.1.0) (2025-01-17)

### ✨ Features

* **auto-form:** 新增 SlideVerify 滑块验证组件，支持文字渐变动画效果，并集成为 AutoForm 控件 ([0569cbb](https://github.com/mhaibaraai/movk-nuxt/commit/0569cbbcf6b6bc5eee3cc674b8a46b0bd87417b8))
* **theme:** 添加主题自定义系统核心功能，包含 ThemePicker 主题选择器组件，并集成到 playground ([73edc58](https://github.com/mhaibaraai/movk-nuxt/commit/73edc58b2c7bb16c110d385a67fd68150ca3ccb5))
* **docs:** 增强 AI Chat 功能配置与 UI 主题 ([9248e7a](https://github.com/mhaibaraai/movk-nuxt/commit/9248e7ac2f949019e7b0bf1a614f2f475d250d34))

### 🐛 Bug Fixes

* 改进 DEFAULT_CONTROLS 类型定义以增强类型推导 ([30cefdf](https://github.com/mhaibaraai/movk-nuxt/commit/30cefdfba4c32f443e50be68b700994da7a40a2f))

### 📝 Documentation

* 优化配置和 AutoForm 文档结构 ([7704dd8](https://github.com/mhaibaraai/movk-nuxt/commit/7704dd81ba3e50ea4fc6562e97b2f6925d1603da))
* 优化 API 文档格式和内容结构 ([96fd571](https://github.com/mhaibaraai/movk-nuxt/commit/96fd57115c0ebf944bbcb3e5912eb7c10e837c90))
* 更新 API 模块配置文档 ([8254bc1](https://github.com/mhaibaraai/movk-nuxt/commit/8254bc16f2e9674077413da845d6b181bac81872))

### 💄 Styles

* 设置 AutoForm 提交按钮为块级按钮 ([1979b15](https://github.com/mhaibaraai/movk-nuxt/commit/1979b150a6e6a377513bc918a77abf92ce461808))

### ♻️ Code Refactoring

* **api:** 优化配置架构，区分公共和私有配置 ([413bf43](https://github.com/mhaibaraai/movk-nuxt/commit/413bf43a6e7ec7b728aeb034ae6f722209fd095f))
* 增强 AutoForm 组件类型安全性 ([49e06cd](https://github.com/mhaibaraai/movk-nuxt/commit/49e06cd855d85974fb887c9261cb77ce260a2530))
* 优化 TypeScript 配置与代码清理 ([73eed3c](https://github.com/mhaibaraai/movk-nuxt/commit/73eed3ce7b0308fc66936dc090ee443ff39645fa))

### 🔧 Chores

* **deps:** 更新所有非主版本依赖 ([be05a35](https://github.com/mhaibaraai/movk-nuxt/commit/be05a353e399390c7230a24e06fdd543a22e0b10))
* 升级 @movk/nuxt-docs 至 1.7.4 并更新 Node 版本要求 ([59f48f4](https://github.com/mhaibaraai/movk-nuxt/commit/59f48f4b3fa44c375ef4f9b12817ee3daf5e8d4f))
* 优化 TypeScript 项目配置结构 ([afe40f4](https://github.com/mhaibaraai/movk-nuxt/commit/afe40f4965c9989f51a95bdfa39ce4b5f277d000))
* 简化构建脚本和依赖配置 ([65dfa47](https://github.com/mhaibaraai/movk-nuxt/commit/65dfa47acdcfddb063ae4731fecead5ec3085b53))
* 清理废弃文件并新增 AGENTS.md ([4ee8e94](https://github.com/mhaibaraai/movk-nuxt/commit/4ee8e9433b872553099d15f394f921de33c26c71))

## [1.0.0](https://github.com/mhaibaraai/movk-nuxt/compare/v0.1.1...v1.0.0) (2025-12-24)

### ⚠ BREAKING CHANGES

* **api:** useApiAuth 移除 logout() 和 refreshUser()，改用 nuxt-auth-utils 原生的 clear() 方法
* **useApiFetch:** UseApiFetchOptions 类型签名变更，移除 auth、onRequest 等钩子选项，认证由 api.factory 插件统一处理
* **api:** API 实例方法签名变更,不再提供 get/post/put/patch/delete 等方法,改用 $fetch 实例。

**主要改动:**

- **useApiFetch 重构**:基于 Nuxt 官方推荐的 [Custom useFetch Recipe](https://nuxt.com/docs/4.x/guide/recipes/custom-usefetch),使用自定义 $fetch 实例
- **新增 useClientApiFetch**:仅客户端执行版本,设置 `server: false` + `lazy: true`
- **响应处理分离**:新增 `api-helpers.ts` 工具,集中处理响应拦截、Toast 提示、数据解包、业务状态码检查
- **ApiInstance 简化**:移除 get/post/put/patch/delete 方法,仅保留 $fetch、use、download、upload、getConfig
- **模块声明修正**:修复 module.ts 中 `@nuxt/schema` 为 `nuxt/schema`

**技术细节:**

- 在 $fetch 实例的 `onResponse` 中检查业务状态码并抛出错误
- 使用 `createApiResponseHandler` 创建响应处理器,传递给 `useFetch`
- 新增 `skipBusinessCheck` 选项,允许跳过业务状态码检查
- 优化认证逻辑:提取 `getTokenFromSession` 和 `handleUnauthorized`
- 优化 Toast 逻辑:统一 `showToast` 函数,支持配置优先级合并

**迁移指南:**

```ts
// ❌ 旧方式
const { $api } = useNuxtApp()
const data = await $api.get('/users')

// ✅ 新方式
const { data } = await useApiFetch('/users')

// ✅ 或直接使用 $fetch
const { $api } = useNuxtApp()
const data = await $api.$fetch('/users')
```

### ✨ Features

* **api:** 添加自定义 API Fetch 框架 ([419b575](https://github.com/mhaibaraai/movk-nuxt/commit/419b575983f1fb0d1014e8bbcefe7508718f30f3))
* **api:** 重构 useApiFetch 基于 useFetch 和自定义 $fetch 实例 ([3bffbd8](https://github.com/mhaibaraai/movk-nuxt/commit/3bffbd85e20d51386ec2b2ae24394dbb871336b7))
* **auth:** ✨ 增加 UserSession.token 类型并将 token 存储在 session 公开字段 ([36ab58f](https://github.com/mhaibaraai/movk-nuxt/commit/36ab58f74a12808fa86085bf4cd30ab7918b25c3))
* **docs:** 添加 Sandbox 嵌入式编辑器组件 ([77fc3c4](https://github.com/mhaibaraai/movk-nuxt/commit/77fc3c40e15c2724617619434bd90c022cdcbd98))
* **playground:** 添加 UseApiFetch 示例页面 ([231e7bc](https://github.com/mhaibaraai/movk-nuxt/commit/231e7bc8e43451ab94d6aef8a8f60babb42f1900))
* **playground:** 重构导航结构并新增 composables 示例页面 ([bdddd20](https://github.com/mhaibaraai/movk-nuxt/commit/bdddd20226de88bbdacc27235c7a247bee65ff48))

### 🐛 Bug Fixes

* **module:** 使用 schema.parse 确保 API 配置类型正确 ([361e56d](https://github.com/mhaibaraai/movk-nuxt/commit/361e56d6d779a446c8fcb8ae83369c57d635228f))
* **useApiFetch:** 修复 useClientApiFetch 立即执行问题 ([b31fb3f](https://github.com/mhaibaraai/movk-nuxt/commit/b31fb3f80e665c0cbfed622461cf38ab5e7e5003))

### 📝 Documentation

* **api:** 完善 useApiFetch 文档 ([4c372c0](https://github.com/mhaibaraai/movk-nuxt/commit/4c372c057fa79996b1db88d42ad3ac27d0795d07))
* **api:** 添加 useApiFetch 使用文档 ([ba6a62d](https://github.com/mhaibaraai/movk-nuxt/commit/ba6a62d2224e7d378d4e76d43fe2fcc914b158a1))
* 删除过时的 API 文档和示例文件 ([8d0db8d](https://github.com/mhaibaraai/movk-nuxt/commit/8d0db8d523b6238e7e07c6145facc0b0e072644b))
* 更新 CLAUDE.md 文档以反映最新架构 ([94a6884](https://github.com/mhaibaraai/movk-nuxt/commit/94a68845ce90eff7b73dbde7f23f9a41601145c8))
* 添加示例文档章节 ([2052cdd](https://github.com/mhaibaraai/movk-nuxt/commit/2052cdd0f7aa7f01ac13f994431b39f82bf69857))
* 重构文档结构并新增 API 相关文档 ([4185868](https://github.com/mhaibaraai/movk-nuxt/commit/4185868045a761f813f06c5613134a92f6a6b373))

### ♻️ Code Refactoring

* **api:** 简化 API 模块类型和认证流程 ([b0c67e3](https://github.com/mhaibaraai/movk-nuxt/commit/b0c67e3ccc8b43d4697dd9b4a443870596d2843c))
* **api:** 重构  插件工厂 ([720b78b](https://github.com/mhaibaraai/movk-nuxt/commit/720b78b236c6e0cce80f077f32e50739491a306b))
* **api:** 重构 API 模块类型定义和 Schema ([edf18ac](https://github.com/mhaibaraai/movk-nuxt/commit/edf18ac3d4c32d927e85f042240364e5a736ffd4))
* **api:** 重构 API 配置架构并新增上传下载组件 ([f27096f](https://github.com/mhaibaraai/movk-nuxt/commit/f27096f9b340879808b6a6519fb306357b912d68))
* **api:** 重构 useApiFetch 基于 useAsyncData + $api ([8776235](https://github.com/mhaibaraai/movk-nuxt/commit/8776235f4a9bcd378f1caa98cc50d457b7485b5b))
* **docs:** 使用 @movk/nuxt-docs 内置 Vercel Analytics 配置 ([5bfd0cd](https://github.com/mhaibaraai/movk-nuxt/commit/5bfd0cd92ac2fcd478add739c9d2b08a15dfd2a9))
* **schemas:** ♻️ 使用 zod 默认值统一管理 API 模块配置 ([0d6a807](https://github.com/mhaibaraai/movk-nuxt/commit/0d6a80757481c1b487d2aa791c6b91e96c3190c6))
* **test:** 优化测试策略并清理 mock 文件 ([6c057fe](https://github.com/mhaibaraai/movk-nuxt/commit/6c057fea8a9c52d7c3030d7781e467641193ce40))
* **test:** 使用真实的 @movk/core 包替代 mock ([895057b](https://github.com/mhaibaraai/movk-nuxt/commit/895057b45279401799178941fcff656a43594657))
* **useApiFetch:** 重构 API 请求模块架构 ([277ea7c](https://github.com/mhaibaraai/movk-nuxt/commit/277ea7ccda2a2bbd27befd337ffb010909ed371c))

### ✅ Tests

* 创建并修正 composables 全面测试用例 ([ff33407](https://github.com/mhaibaraai/movk-nuxt/commit/ff33407bd945179dd7d238128271c68bfcbba086)), closes [#components](https://github.com/mhaibaraai/movk-nuxt/issues/components)
* 新增 useApiFetch 单元测试和 vitest 配置 ([1163257](https://github.com/mhaibaraai/movk-nuxt/commit/1163257eae7b78598195d3bbd95caed60c57424d))

### 🔧 Chores

* 🔧 更新文档、示例与自动生成的类型 ([6e8f3f7](https://github.com/mhaibaraai/movk-nuxt/commit/6e8f3f7366bfcb1c7359b7533a71add8913834c7))
* **test:** 清理测试文档并优化代码格式 ([d857ffd](https://github.com/mhaibaraai/movk-nuxt/commit/d857ffd7aa6356edc57e7a04f8c5f5191ff4dea4))
* 优化项目依赖配置 ([ffe9dba](https://github.com/mhaibaraai/movk-nuxt/commit/ffe9dba63324238b7e2d92bc2514167287bdfd1d))
* 更新项目配置和依赖 ([d396693](https://github.com/mhaibaraai/movk-nuxt/commit/d396693cf71c24c905305df3cc58082cf0e44f5e))
* 统一使用 pnpm 命令替代 nr 别名 ([79bfc63](https://github.com/mhaibaraai/movk-nuxt/commit/79bfc637601605c9a141464cfe30e4e3b3b559c4))

## [0.1.1](https://github.com/mhaibaraai/movk-nuxt/compare/v0.1.0...v0.1.1) (2025-12-02)

### 📝 Documentation

* 优化安装指南中的依赖说明 ([99232d9](https://github.com/mhaibaraai/movk-nuxt/commit/99232d9d085a1f55cb12b92b398693e0ead0254e))
* 修复安装文档格式并补充 pnpm 配置说明 ([ecfff31](https://github.com/mhaibaraai/movk-nuxt/commit/ecfff31dcac3f0af7cda001d7a7b736ae54d4fa6))
* 新增 LLM 集成文档 ([767ef16](https://github.com/mhaibaraai/movk-nuxt/commit/767ef16518bae4e035f51e339c2bd8176482f3e4))
* 更新 README 中的安装命令 ([2a34693](https://github.com/mhaibaraai/movk-nuxt/commit/2a34693f5f227d565e104410440a12764557c102))

### ♻️ Code Refactoring

* 移除未使用的主 CSS 文件 ([11e3aea](https://github.com/mhaibaraai/movk-nuxt/commit/11e3aeac976968f428b38fa5b287e702195fe8a7))

### 🔧 Chores

* **deps:** 升级 vitest 版本至 ^4.0.14 ([f134a09](https://github.com/mhaibaraai/movk-nuxt/commit/f134a095897c60b9932d4c705eb39c55574bb151))
* **deps:** 更新模块依赖版本并调整依赖位置 ([0fedff4](https://github.com/mhaibaraai/movk-nuxt/commit/0fedff4f1053a44a8ff96d6c1c9bfc13cd178957))
* **deps:** 添加 @nuxt/ui 到 peerDependencies ([6e6954d](https://github.com/mhaibaraai/movk-nuxt/commit/6e6954de1f50c89d2531460f443c83a8134c5f96))
* **deps:** 添加 tailwindcss 依赖，版本为 4.1.17 ([5fd7a1a](https://github.com/mhaibaraai/movk-nuxt/commit/5fd7a1a9b5c3a158bd3277490de15dbf221eff98))
* **deps:** 添加 zod peerDependency 声明 ([e847b90](https://github.com/mhaibaraai/movk-nuxt/commit/e847b901fb90f130eeabf3141074318afef52b26))
* 优化发布流程自动执行 npm publish ([8ae5409](https://github.com/mhaibaraai/movk-nuxt/commit/8ae5409fb98b211bc222f9a4a8a5a79766b94be2))
* 更新 Node.js 版本要求为 ^20.x || ^22.x ([3d933d9](https://github.com/mhaibaraai/movk-nuxt/commit/3d933d9bbecf7c1bd8b048113a0373258a5c86a2))
* 更新项目配置 ([2490bb1](https://github.com/mhaibaraai/movk-nuxt/commit/2490bb1b93280054efbb34d5ea936b8e1f75fb9b))

## 0.1.0 (2025-12-02)

### ⚠ BREAKING CHANGES

* 项目从 @movk/nuxt-docs 文档主题完全转型为 @movk/nuxt 模块生态系统，现有文档主题用户需要重新评估迁移方案。
* - 删除了 src/runtime/core.ts 文件，核心工具函数迁移到 @movk/core 包
- 更新所有导入路径从 '#movk/core' 到 '@movk/core'
- playground 示例中的图标从 'i-tabler-mail' 更新为 'i-lucide-mail'

影响范围：
- src/runtime/components/AutoForm.vue
- src/runtime/components/auto-form-renderer/AutoFormRendererArray.vue
- src/runtime/composables/useAutoForm.ts
- src/runtime/internal/useAutoFormProvider.ts
- src/runtime/types/auto-form.ts
- src/runtime/utils/field-utils.ts
- src/runtime/utils/reactive-utils.ts
- src/runtime/utils/schema-introspector.ts
- playground/app/pages/auto-form/controls/input-menu.vue
- playground/app/pages/auto-form/examples/login.vue
* 升级了文档依赖版本和 better-sqlite3 版本，文档系统将使用新的版本特性。
* 动态插槽类型定义已更新，组件需要相应调整
* 上下文API变更，使用 useAutoFormInjector 替代 inject
* 对象工厂API调整，移除了部分高级用法

* ✨ feat: 增强 AutoForm 类型系统，支持插槽额外参数传递 ([3e30379](https://github.com/mhaibaraai/movk-nuxt/commit/3e303799b9d65309ff75d3f8ba642821a88e3b42))
* ✨ feat: 条件渲染支持和上下文系统重构 ([2ed2f49](https://github.com/mhaibaraai/movk-nuxt/commit/2ed2f49351b18d38c49bd277b7e5ee8e670f8028))
* ♻️ refactor: 简化对象工厂实现并优化类型定义 ([a275996](https://github.com/mhaibaraai/movk-nuxt/commit/a275996d251b933e675068d1a1413b62cf6a3b01))

### ✨ Features

* **api:** 更新 API 配置与请求处理，新增文件下载功能 ([4fdb67a](https://github.com/mhaibaraai/movk-nuxt/commit/4fdb67afeb75e3d324b8679c9fe2cdfe9407199c))
* **auth:** 集成 Nuxt UI 并重构登录表单组件 ([a3e2258](https://github.com/mhaibaraai/movk-nuxt/commit/a3e2258e3ad725f66711fd6503980e5f2578c217))
* **auto-form:** 修复对象字段的 hidden 属性处理 ([4b5dcdc](https://github.com/mhaibaraai/movk-nuxt/commit/4b5dcdcdc7669682c7471c5aacc89ea1f6c81bff))
* **auto-form:** 删除不再使用的文件并优化组件结构 ([fe8a2cd](https://github.com/mhaibaraai/movk-nuxt/commit/fe8a2cd6b743fef013474cad977d05c1f24242f0))
* **auto-form:** 增强嵌套字段的折叠功能 ([b0137e3](https://github.com/mhaibaraai/movk-nuxt/commit/b0137e3583d0276dac001bd7b2585ba615c6f830))
* **auto-form:** 增强表单控件映射与插槽支持 ([3aa72f3](https://github.com/mhaibaraai/movk-nuxt/commit/3aa72f3acc1587577acf010781290a86a76994e5))
* **auto-form:** 增强表单配置与验证功能 ([1a8d263](https://github.com/mhaibaraai/movk-nuxt/commit/1a8d2639103d1497910cd584731c4bb20d88d791))
* **auto-form:** 实现三段优先级控件解析与类型安全增强 ([d968fa9](https://github.com/mhaibaraai/movk-nuxt/commit/d968fa9e58a1d9495751d41c10804b8e3a5e6c20))
* **auto-form:** 支持全局字段元数据配置与嵌套字段提示优化 ([36fcc58](https://github.com/mhaibaraai/movk-nuxt/commit/36fcc5812b838749f1e9f448af3a4b6ccf20fac7))
* **auto-form:** 支持控件条件渲染与自定义类型注册 ([784fc57](https://github.com/mhaibaraai/movk-nuxt/commit/784fc57f78a261e41e8a8789a4606d1e164936dc))
* **auto-form:** 添加 AutoForm 组件及相关功能 ([4f564f9](https://github.com/mhaibaraai/movk-nuxt/commit/4f564f94f632b65b2144b7e65eb99de50c91920b))
* **auto-form:** 添加响应式schema支持和动态属性解析 ([6635bd1](https://github.com/mhaibaraai/movk-nuxt/commit/6635bd15eb7aa01aed6da50d2d2e89b38e0264e8))
* **auto-form:** 添加字段过渡动画支持并优化条件渲染逻辑 ([dda976e](https://github.com/mhaibaraai/movk-nuxt/commit/dda976e8216756d4cedc222b1d5b6ced5477027d))
* **auto-form:** 添加对象字段的 UAccordion 折叠面板包装功能 ([80a9ac1](https://github.com/mhaibaraai/movk-nuxt/commit/80a9ac1f1915ebb547c4df37be60a59a165166fc))
* **auto-form:** 添加错误信息显示支持与优化字段配置 ([7173c6c](https://github.com/mhaibaraai/movk-nuxt/commit/7173c6c50d8a3c299e88f6154f881caac10ff286))
* **auto-form:** 重构控件映射与类型系统 ([bbfd8e6](https://github.com/mhaibaraai/movk-nuxt/commit/bbfd8e6e4fbb066e261a6125d50fde710a03eff2))
* **auto-form:** 重构组件架构并添加层级表单支持 ([9661f7d](https://github.com/mhaibaraai/movk-nuxt/commit/9661f7d31e64f7cb5ebbeb4281fc133aa69dfb15))
* AutoForm 支持自定义提交按钮属性 ([7dec62a](https://github.com/mhaibaraai/movk-nuxt/commit/7dec62af5c5f5c83f1db9dbfcf05e1d5940dc7af))
* **components:** 为 StarRating 组件添加键盘导航和无障碍支持 ([fa2e776](https://github.com/mhaibaraai/movk-nuxt/commit/fa2e776afbeddbe911bf48b47f0af64074183ef2))
* **components:** 为 StarRating 组件添加键盘导航和无障碍支持 ([b8cf419](https://github.com/mhaibaraai/movk-nuxt/commit/b8cf419aee83cc6265b5ec5eb1965c052b7e730b))
* **docs:** 新增 ColorChooser 和 StarRating 字段示例组件 ([323bb06](https://github.com/mhaibaraai/movk-nuxt/commit/323bb066a08debd69594bcf5651ac94ec8ae1294))
* **docs:** 新增 components 分类及示例组件 ([914e568](https://github.com/mhaibaraai/movk-nuxt/commit/914e568b23832f11b048fe4ff72b62cb886326b3))
* **docs:** 新增 Object 字段类型示例组件 ([81de8b9](https://github.com/mhaibaraai/movk-nuxt/commit/81de8b9efb64ea802f85124b7714ee1b15709f88))
* implement AutoFormArrayRenderer component ([3004848](https://github.com/mhaibaraai/movk-nuxt/commit/300484805657fb65d5e258e46750536a611429a0))
* **theme:** 实现动态主题同步与图标适配功能 ([6c15bca](https://github.com/mhaibaraai/movk-nuxt/commit/6c15bcad27e8c6ef9c5ea3d71eebd9af1709a3b8))
* 支持 inputDate 和 inputTime 日期输入控件 ([90cefe0](https://github.com/mhaibaraai/movk-nuxt/commit/90cefe02ce471c0fd1f1bfc253de0d648f0530c4))
* 新增 inputDate、inputTime 和 ISO 日期时间字段支持 ([e1be52e](https://github.com/mhaibaraai/movk-nuxt/commit/e1be52e0ab20d11d875a0bc8563014f37fe6a802))
* 添加完整基础示例页面 ([13608cc](https://github.com/mhaibaraai/movk-nuxt/commit/13608cc119edd8d6bfdb50eef39f71688b4610f2))
* 添加完整的 README 项目介绍 ([46880c0](https://github.com/mhaibaraai/movk-nuxt/commit/46880c048e6b1a2a414a7014ef31b82c58085f66))
* 重构项目从文档主题到模块生态系统 ([e1894d5](https://github.com/mhaibaraai/movk-nuxt/commit/e1894d57c7ebac75c612193a23d4f785932b3606))

### 🐛 Bug Fixes

* **docs:** 修复 StarRating 示例组件的垂直布局 ([baec6be](https://github.com/mhaibaraai/movk-nuxt/commit/baec6bef49c75abd077791cd5e3d3e477190848d))
* **docs:** 修正构建脚本使用正确的 pnpm workspace 命令 ([09ea17a](https://github.com/mhaibaraai/movk-nuxt/commit/09ea17a64f395af26752ba342c65dd7e4ae3e74f))
* 修复 enum 字段控件属性合并逻辑 ([66ed695](https://github.com/mhaibaraai/movk-nuxt/commit/66ed69506f6bf2c93ac2a20a7358fe82975687e5))
* 修复 toDate 方法的跨时区兼容性问题 ([1d219a9](https://github.com/mhaibaraai/movk-nuxt/commit/1d219a99b832519b7de472e9b145a234d36b478c))
* 修复 useDateFormatter 时区配置问题 ([23d8beb](https://github.com/mhaibaraai/movk-nuxt/commit/23d8beb8615c38067b50c393999a1c805f45b1af))
* 修复移动端表单布局响应式问题 ([c50eac4](https://github.com/mhaibaraai/movk-nuxt/commit/c50eac4f17132a6e475987de617578f6b097c3e8))

### 📝 Documentation

* **auto-form:** 重构文档结构,优化内容组织 ([59528cc](https://github.com/mhaibaraai/movk-nuxt/commit/59528cc47db6706a73d53f03fe727c5abdccca94))
* **components:** 补充 StarRating 组件键盘导航文档 ([1ea979d](https://github.com/mhaibaraai/movk-nuxt/commit/1ea979db6eefce1e1f7ff0c2f390b8810d3b9d22))
* **examples:** 优化示例组件布局和展示效果 ([50eff8b](https://github.com/mhaibaraai/movk-nuxt/commit/50eff8b0ced8831f3d31e806d59e0bd6873cb021))
* 优化字段类型文档排版结构 ([1c3fa2f](https://github.com/mhaibaraai/movk-nuxt/commit/1c3fa2fe7c42d21d65b2eb9e2a770a7224efc6d6))
* 优化文档内容和示例展示 ([50e188b](https://github.com/mhaibaraai/movk-nuxt/commit/50e188bf857c27b6be91133b1f6d690f773bc9a0))
* 优化文档格式并添加 changelog 组件 ([0bdaae5](https://github.com/mhaibaraai/movk-nuxt/commit/0bdaae59634dc42754c38e08be43d0843e64d8ec))
* 优化文档站点配置 ([5d1f1b3](https://github.com/mhaibaraai/movk-nuxt/commit/5d1f1b3901ffc22e63538198da043f28f810672d))
* 完善 Enum、Array、Object 字段 API 参数文档 ([71cf3f2](https://github.com/mhaibaraai/movk-nuxt/commit/71cf3f2664f2ca67e80e16ad78589f2f85fa65a4))
* 完善 String 和 Number 字段类型文档 ([b268ef1](https://github.com/mhaibaraai/movk-nuxt/commit/b268ef14bf29ccc32d5ac976d78c2bf13b8b142f))
* 完善项目快速开始和安装指南 ([6e52d49](https://github.com/mhaibaraai/movk-nuxt/commit/6e52d49854fc192870d3961bb592c55a6af54f5e))
* 撰写 AutoForm 核心概念文档 ([1476c16](https://github.com/mhaibaraai/movk-nuxt/commit/1476c162435328229bf1b425ee67b6c0b5190534))
* 新增日期时间字段完整示例和文档 ([b44ce01](https://github.com/mhaibaraai/movk-nuxt/commit/b44ce0161926582ca6c537777a59558245838fa1))
* 更新文档使用新的日期字段 API ([40c2f51](https://github.com/mhaibaraai/movk-nuxt/commit/40c2f51003671925aafd604a2e7f820da26bca68))
* 更新文档导航链接指向核心概念页面 ([edf6558](https://github.com/mhaibaraai/movk-nuxt/commit/edf6558fe30b02ece6821dc82ad392c58a5403b7))
* 更新文档站点 OG 图片 ([844a12d](https://github.com/mhaibaraai/movk-nuxt/commit/844a12dfe4ec4ab84f0ea80ee1c739da953fa396))
* 更新文档站点 OG 图片 ([a2e4490](https://github.com/mhaibaraai/movk-nuxt/commit/a2e449073ce41179e3a2ef5245dd6ade7942c3b8))
* 添加文档站点 OG 图片 ([8656135](https://github.com/mhaibaraai/movk-nuxt/commit/86561358f8827fcac31355f394a6319c7b1dfcb4))
* 精简文档内容并优化配置 ([3636c8b](https://github.com/mhaibaraai/movk-nuxt/commit/3636c8ba359009118b362d5ca6c62b59503bc374))
* 补充所有字段类型文档和示例组件 ([1f77316](https://github.com/mhaibaraai/movk-nuxt/commit/1f773160e52013e2d5b3363d68bdabde1d308353))
* 重构文档体系,优化内容组织和架构说明 ([3ae7f4d](https://github.com/mhaibaraai/movk-nuxt/commit/3ae7f4db18bfa3148676ed5cc542d3abbfd50488))
* 重构文档结构和示例组件 ([efe41cd](https://github.com/mhaibaraai/movk-nuxt/commit/efe41cd3df42ddbf9990b59cce6f895af6b24a87))

### 💄 Styles

* 优化 UI 配置和布局样式 ([fef5b18](https://github.com/mhaibaraai/movk-nuxt/commit/fef5b1892a2ec0594d08d92605986b4e14a7aa41))
* 更新文档主题配置 ([810b78b](https://github.com/mhaibaraai/movk-nuxt/commit/810b78b7653d7a14cdfa82a8ba2877cb50627601))
* 移除 AutoFormRendererNested 中未使用的类型导入 ([0f0a26b](https://github.com/mhaibaraai/movk-nuxt/commit/0f0a26bc8627eb93b40c02c73f2e722070aa5078))

### ♻️ Code Refactoring

* **auto-form:** 优化字段上下文缓存与响应式值解析逻辑 ([babb2bd](https://github.com/mhaibaraai/movk-nuxt/commit/babb2bd1904825e58975c187f9f6439d6f3bcac7))
* **auto-form:** 优化字段渲染逻辑，移除冗余属性 ([2b078f0](https://github.com/mhaibaraai/movk-nuxt/commit/2b078f0703a72eb1e1d7205766e88e8ef5def25a))
* **auto-form:** 优化数组和嵌套组件的渲染逻辑 ([fe8e2c3](https://github.com/mhaibaraai/movk-nuxt/commit/fe8e2c312f8bc659def17663624cf4bce9142ae5))
* **auto-form:** 优化表单模式和插槽结构 ([96ad242](https://github.com/mhaibaraai/movk-nuxt/commit/96ad242caca40b579a460c4f2bfc6771f567e013))
* **auto-form:** 重构字段上下文处理和响应式值解析逻辑 ([5264546](https://github.com/mhaibaraai/movk-nuxt/commit/5264546712d62a501fe7b856ce55f08933579fe7))
* **auto-form:** 重构嵌套字段渲染与折叠面板实现 ([7789eca](https://github.com/mhaibaraai/movk-nuxt/commit/7789eca3215b62d2eebe3e66922df86a7d1a2659))
* **auto-form:** 重构嵌套字段渲染机制，使用 UCollapsible 替代 UAccordion ([ed9fe08](https://github.com/mhaibaraai/movk-nuxt/commit/ed9fe08a01e6d60b9635b802adb9701b79da6bbe))
* **auto-form:** 重构控件解析和可见性逻辑 ([26f3185](https://github.com/mhaibaraai/movk-nuxt/commit/26f318587416ee9e24ec0e6b7c114b7d39370246))
* **auto-form:** 重构类型定义与控件创建逻辑 ([396c084](https://github.com/mhaibaraai/movk-nuxt/commit/396c0848df2b1c0c4f615e0558fe2dddcb539c71))
* **auto-form:** 重构表单类型定义和API调用方式 ([e85ca5b](https://github.com/mhaibaraai/movk-nuxt/commit/e85ca5bc250d16ba10dd082b3de429cd780b9e6c))
* **components:** 优化组件代码格式 ([9bdda32](https://github.com/mhaibaraai/movk-nuxt/commit/9bdda32d1f8fd480cc9706fc7f8be09016945235))
* **docs:** 优化文档配置和组件结构 ([7e83d25](https://github.com/mhaibaraai/movk-nuxt/commit/7e83d2579fa172d66cba3129c21f13b3dd2ee036))
* **docs:** 优化示例组件和文档结构 ([03e8b0b](https://github.com/mhaibaraai/movk-nuxt/commit/03e8b0bd7249a94e40de27dee17dcb1822cb9c23))
* **docs:** 简化文档导航结构 ([81204dd](https://github.com/mhaibaraai/movk-nuxt/commit/81204ddbbd96f83ea9dcbd86b1f5a695f31f1292))
* **docs:** 重构文档目录结构 ([7b2ca46](https://github.com/mhaibaraai/movk-nuxt/commit/7b2ca46f149c2304d9c14a6db2e0909c49f1acc1))
* **module:** 重构模块依赖管理与类型系统 ([15b0ced](https://github.com/mhaibaraai/movk-nuxt/commit/15b0ced2a0055421d7b62ae001e1ff79a22a17b1))
* 优化 release-it 配置 ([0da7bf7](https://github.com/mhaibaraai/movk-nuxt/commit/0da7bf78151cb009b826822b3167aeb4df8fde25))
* 优化文档配置和结构 ([2d13e79](https://github.com/mhaibaraai/movk-nuxt/commit/2d13e79239f678dc720cb05eb467f93a55e71bd5))
* 将组件 Props 类型定义提取到独立文件 ([d4a6c1e](https://github.com/mhaibaraai/movk-nuxt/commit/d4a6c1eb945501d406262251dc36c4147dc722d7))
* 提取独立的 Zod AutoForm 元数据类型定义 ([b29b9c8](https://github.com/mhaibaraai/movk-nuxt/commit/b29b9c8bde71023c179041a94630059ff43e08db))
* 移除不必要的异步组件和类型注释 ([0298cf2](https://github.com/mhaibaraai/movk-nuxt/commit/0298cf2d27752d167c0b53029e47e10c17cc4702))
* 迁移核心工具到 @movk/core 包，更新导入路径 ([f96826f](https://github.com/mhaibaraai/movk-nuxt/commit/f96826f3fbce24e3f25d7a2b10670cc780069c4c))
* 重组控件默认值分类，补充文档资源引用 ([04cd211](https://github.com/mhaibaraai/movk-nuxt/commit/04cd2115eae0197520701eb1ac22b5e0eb43fa38))

### ✅ Tests

* add useDateFormatter tests and fix vitest coverage dependency ([29434f2](https://github.com/mhaibaraai/movk-nuxt/commit/29434f258d15a6ee0a60a99839f9c37040071fcb))

### 👷 CI

* 优化 GitHub Actions 配置 ([32a4504](https://github.com/mhaibaraai/movk-nuxt/commit/32a45044f909751d2fe8acd97a46205daea0bb51))
* 在 CI 流程中添加 dev:prepare 步骤 ([5bd590c](https://github.com/mhaibaraai/movk-nuxt/commit/5bd590c90c3650744b44c7ea47eacd0955264026))

### 🔧 Chores

* **deps:** 更新 pnpm 及相关依赖版本 ([fbd0af4](https://github.com/mhaibaraai/movk-nuxt/commit/fbd0af494e68ab6b83a172e56a1d82fa0913a723))
* **deps:** 更新依赖锁定文件 ([5216d3c](https://github.com/mhaibaraai/movk-nuxt/commit/5216d3c51b6c61af06e6fbca013b9118dcda792e))
* **deps:** 更新依赖项，升级多个包至最新版本并调整样式导入 ([4c18709](https://github.com/mhaibaraai/movk-nuxt/commit/4c18709171e06e5096e103423020e2a8920a5b9d))
* **deps:** 更新核心依赖至最新版本 ([8356070](https://github.com/mhaibaraai/movk-nuxt/commit/8356070370d8c80d67fb7a327b141fc7b776dc20))
* **docs:** 在文档构建前自动执行 dev:prepare ([6a45426](https://github.com/mhaibaraai/movk-nuxt/commit/6a454261971ce63e37fd0e5b424d64dcc0ade459))
* 优化 changelog 生成配置 ([c51a95b](https://github.com/mhaibaraai/movk-nuxt/commit/c51a95b32da0d1db44bc23c8a044e85b26f8e4f7))
* 升级 @movk/core 到 v1.0.1 ([b09af2c](https://github.com/mhaibaraai/movk-nuxt/commit/b09af2c0b9f7adc2d3b344bf4b8d37fce99efec9))
* 升级 @movk/nuxt-docs 到 1.3.5 版本 ([eafb1f1](https://github.com/mhaibaraai/movk-nuxt/commit/eafb1f1fcb299b41543c4e59a1c07edf57ba0aea))
* 升级 @movk/nuxt-docs 到 v1.3.6，better-sqlite3 到 v12.4.6 ([d43fd0d](https://github.com/mhaibaraai/movk-nuxt/commit/d43fd0db210384191f8dbf6ad79f7da9bda4c0f2))
* 升级 pnpm 到 10.23.0 版本并更新依赖 ([0ec4e3c](https://github.com/mhaibaraai/movk-nuxt/commit/0ec4e3c45563cc8f595ad0db385ed226c2f8e209))
* 升级依赖并优化配置 ([8bc34d5](https://github.com/mhaibaraai/movk-nuxt/commit/8bc34d5761ecbbfd6c7e958cdc24961a73666880))
* 升级文档主题依赖并优化命令 ([ab30382](https://github.com/mhaibaraai/movk-nuxt/commit/ab303824803b9eb3773ea5fc9374bfece2877462))
* 更新 @movk/core 依赖至 0.0.5，优化 API 请求处理 ([74af1b9](https://github.com/mhaibaraai/movk-nuxt/commit/74af1b91ea5ff4f8eb8086c7680dea493221cad0))
* 更新 ESLint 配置，调整 pnpm 工作区和 VSCode 设置，添加新的样式文件和组件 ([dbf4044](https://github.com/mhaibaraai/movk-nuxt/commit/dbf40442a68cef192962c1e17a74d0eb358f9e5a))
* 更新 pnpm 依赖版本并优化 AutoForm 组件 ([8cce090](https://github.com/mhaibaraai/movk-nuxt/commit/8cce090b8acbd69e3df5c6a740aee7b87fc4a528))
* 更新 pnpm 依赖版本并优化 AutoForm 组件 ([88a7f1e](https://github.com/mhaibaraai/movk-nuxt/commit/88a7f1e9f88019d9b45451f851afab050419c94b))
* 更新依赖和清理临时文件 ([50467e0](https://github.com/mhaibaraai/movk-nuxt/commit/50467e078c8c1c4081ec31fccd77f2e4c7a62990))
* 更新依赖版本 ([0e96499](https://github.com/mhaibaraai/movk-nuxt/commit/0e96499b9a6713f450e0f6fce6e5d2b7524cbe92))
* 更新依赖版本并优化 AutoForm 组件 ([9272183](https://github.com/mhaibaraai/movk-nuxt/commit/9272183614838ca5f502faadfb927d49e5660442))
* 更新依赖项并优化 API 配置 ([1bb0322](https://github.com/mhaibaraai/movk-nuxt/commit/1bb03221e07a13aa522f902da2eef74ba6efecb8))
* 更新项目依赖包 ([2680945](https://github.com/mhaibaraai/movk-nuxt/commit/2680945197b4ff0788649415e405843b7b403c0b))
* 更新项目元信息并清理临时文件 ([f41ad3f](https://github.com/mhaibaraai/movk-nuxt/commit/f41ad3f784c24b74dedda47d1145797b7319c33f))
* 添加 .claude 目录到 .gitignore ([58eef65](https://github.com/mhaibaraai/movk-nuxt/commit/58eef6534b3449c3de321db1ec8b4333e177b8b9))
* 清空快速开始文档，准备后续补充内容 ([caa3eff](https://github.com/mhaibaraai/movk-nuxt/commit/caa3effb0e9f1fc4a8a15b261baf50c152911937))
* 移除 taze 依赖及相关脚本 ([319c246](https://github.com/mhaibaraai/movk-nuxt/commit/319c246e8f2290c792873c2ba63a805d6b9c8320))
* 移除不再使用的组合函数和优化 API 配置 ([5a10a48](https://github.com/mhaibaraai/movk-nuxt/commit/5a10a48b9c2f937391aac5fbaee89db5f748a231))
* 简化 playground 的 TypeScript 配置 ([fe80a7a](https://github.com/mhaibaraai/movk-nuxt/commit/fe80a7afdf535092d78d124abe11665357ca1768))
* 调整 release-it 依赖与配置 ([0d61429](https://github.com/mhaibaraai/movk-nuxt/commit/0d61429531ca5769b845a38851605cf7342b8df4))
