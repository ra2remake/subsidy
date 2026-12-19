# 矿石补贴示例 MOD

`index.ts` 导出 `bonus`，包标识 `demo:subsidy`，默认关闭。依赖宿主在本局插入的 `ww:map`。声明 `increment` 操作，将 `settings.strategy.oreValue` 增加 10。在设置的 MOD 列表中启用或直接将对象传给 `catalog`。可复制本库，修改包名、标识和补丁，作为小型规则扩展。

## 构建与迁移

包名 `@ra2remake/subsidy`。声明的运行和类型依赖包括 `@ra2remake/engine`。使用 Node.js 22 以上版本和 npm。多库工作区先在根目录执行 `npm ci` 和 `npm run build`。单独迁移时保留源码层级，将内部依赖按包名放入目标 npm workspace，先构建依赖，再在本库运行 `npm run build`。`dist` 提供 ESM，导入路径使用 `.js`。

本库有独立的 Git 历史，允许通过 npm 发布代码和规则，官方地图正文与媒体不进入发布包。迁移时核对依赖版本和本地资源，发布前检查授权及 `npm pack --dry-run` 清单。
