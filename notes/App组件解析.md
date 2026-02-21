# App 组件解析

## 整体结构

App 组件是 Lexical Playground 的入口组件，负责初始化编辑器并提供全局上下文。

## 关键知识点

### 1. 设置状态获取

```tsx
const {
  settings: {isCollab, emptyEditor, measureTypingPerf},
} = useSettings();
```

- `isCollab` - 是否启用协作模式（多人实时编辑）
- `emptyEditor` - 是否初始化为空编辑器
- `measureTypingPerf` - 是否测量打字性能

### 2. 编辑器扩展定义

```tsx
const app = useMemo(
  () =>
    defineExtension({
      $initialEditorState: isCollab ? null : emptyEditor ? undefined : $prepopulatedRichText,
      html: buildHTMLConfig(),
      name: '@lexical/playground',
      namespace: 'Playground',
      nodes: PlaygroundNodes,
      theme: PlaygroundEditorTheme,
    }),
  [emptyEditor, isCollab],
);
```

**关键配置项：**

| 配置项 | 说明 |
|--------|------|
| `$initialEditorState` | 编辑器初始内容，协作模式为 null，空编辑器为 undefined，否则预填充内容 |
| `html` | HTML 导入/导出配置 |
| `name` | 扩展名称标识 |
| `namespace` | 编辑器命名空间，用于区分多个编辑器实例 |
| `nodes` | 自定义节点类型集合 |
| `theme` | 编辑器主题样式配置 |

### 3. 组件层级结构

```
LexicalCollaboration          ← 协作功能包装器
└── LexicalExtensionComposer  ← 编辑器核心容器
    └── SharedHistoryContext  ← 历史记录上下文（撤销/重做）
        └── TableContext      ← 表格功能上下文
            └── ToolbarContext ← 工具栏状态上下文
                ├── header    ← 页面头部（Logo）
                ├── Editor    ← 编辑器主体
                ├── Settings  ← 设置面板
                └── Plugins   ← 条件加载的插件
```

### 4. 条件渲染插件

```tsx
{isDevPlayground ? <DocsPlugin /> : null}
{isDevPlayground ? <PasteLogPlugin /> : null}
{isDevPlayground ? <TestRecorderPlugin /> : null}
{measureTypingPerf ? <TypingPerfPlugin /> : null}
```

- 开发环境下加载文档、粘贴日志、测试录制插件
- 性能测量模式下加载打字性能插件

## 设计模式

### Context Provider 嵌套

采用 Context Provider 嵌套模式，从外到内依次提供：
1. 协作能力
2. 编辑器实例
3. 历史记录
4. 表格功能
5. 工具栏状态

这种设计确保了每个层级都能访问到正确的作用域数据。

### useMemo 优化

`defineExtension` 使用 `useMemo` 包裹，只在 `emptyEditor` 或 `isCollab` 变化时重新计算，避免不必要的重新创建。

#### 为什么使用 useMemo？

**问题场景：** 当 App 组件因其他状态变化（如 `measureTypingPerf` 改变）重新渲染时，`defineExtension()` 会被重新执行，创建一个新的扩展对象。

**潜在风险：**
1. **性能浪费** - `defineExtension` 内部可能包含复杂计算，每次渲染都执行会造成性能损耗
2. **引用变化** - 新对象意味着新引用，可能触发子组件不必要的重新渲染
3. **编辑器重初始化** - `LexicalExtensionComposer` 接收到新的 extension 可能导致编辑器重新初始化

**useMemo 的作用：**
```tsx
const app = useMemo(
  () => defineExtension({...}),
  [emptyEditor, isCollab],  // 依赖数组
);
```
- 只有当依赖项 `emptyEditor` 或 `isCollab` 变化时，才重新计算
- 其他状态变化不会触发重新创建，保持引用稳定

#### useMemo vs useCallback

| 特性 | useMemo | useCallback |
|------|---------|-------------|
| **返回值** | 计算后的**值** | 函数**引用** |
| **用途** | 缓存计算结果 | 缓存函数定义 |
| **适用场景** | 复杂计算、对象创建、数组过滤等 | 传递给子组件的回调函数 |

**代码对比：**

```tsx
// useMemo - 缓存计算结果
const app = useMemo(
  () => defineExtension({...}),
  [emptyEditor, isCollab],
);

// useCallback - 缓存函数引用
const handleAddVersion = useCallback(() => {
  if (!yDoc) return;
  setVersions([...versions, createSnapshot(yDoc)]);
}, [yDoc, versions]);
```

**记忆口诀：**
- `useMemo` = 缓存**值**（memoized value）
- `useCallback` = 缓存**函数**（memoized callback）

**本质关系：** `useCallback(fn, deps)` 等价于 `useMemo(() => fn, deps)`
