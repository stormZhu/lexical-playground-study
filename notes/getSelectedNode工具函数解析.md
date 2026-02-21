# getSelectedNode 工具函数解析

## 函数作用

从 `RangeSelection`（范围选区）中获取"主要"节点，用于判断当前选区的格式状态或执行操作。

## 源码

```tsx
export function getSelectedNode(
  selection: RangeSelection,
): TextNode | ElementNode {
  const anchor = selection.anchor;
  const focus = selection.focus;
  const anchorNode = selection.anchor.getNode();
  const focusNode = selection.focus.getNode();
  if (anchorNode === focusNode) {
    return anchorNode;
  }
  const isBackward = selection.isBackward();
  if (isBackward) {
    return $isAtNodeEnd(focus) ? anchorNode : focusNode;
  } else {
    return $isAtNodeEnd(anchor) ? anchorNode : focusNode;
  }
}
```

## 核心概念

### 选区端点

```
选区由两个端点组成：
- anchor: 选区起始点（用户开始选择的位置）
- focus: 选区结束点（用户松开鼠标的位置）
```

### 选区方向

```
正向选择:
文本: |H|e|l|l|o| |W|o|r|l|d|
        ↑ anchor         ↑ focus
      (节点A)          (节点B)

反向选择:
文本: |H|e|l|l|o| |W|o|r|l|d|
        ↑ focus          ↑ anchor
      (节点A)          (节点B)
```

## 逻辑解析

### 情况1：单节点选区

```tsx
if (anchorNode === focusNode) {
  return anchorNode;
}
```

起点和终点在同一个节点内，直接返回该节点。

### 情况2：跨节点选区

```tsx
const isBackward = selection.isBackward();

if (isBackward) {
  // 反向选择：从右往左拖
  return $isAtNodeEnd(focus) ? anchorNode : focusNode;
} else {
  // 正向选择：从左往右拖
  return $isAtNodeEnd(anchor) ? anchorNode : focusNode;
}
```

**核心目标：** 返回选区"开始位置"所在的节点，无论用户是从左往右还是从右往左选择。

## `$isAtNodeEnd` 辅助函数

判断光标是否在节点末尾：

```
节点内容: "Hello"
offset:   0 1 2 3 4 5
          H e l l o |

offset === 5 → 在节点末尾
offset < 5    → 不在节点末尾
```

## 决策表格

| 情况 | 条件 | 返回值 |
|------|------|--------|
| 单节点选区 | `anchorNode === focusNode` | `anchorNode` |
| 正向跨节点 | `!isBackward && $isAtNodeEnd(anchor)` | `anchorNode` |
| 正向跨节点 | `!isBackward && !$isAtNodeEnd(anchor)` | `focusNode` |
| 反向跨节点 | `isBackward && $isAtNodeEnd(focus)` | `anchorNode` |
| 反向跨节点 | `isBackward && !$isAtNodeEnd(focus)` | `focusNode` |

## 实际应用场景

```tsx
// 在 FloatingTextFormatToolbarPlugin 中使用
const node = getSelectedNode(selection);

// 判断是否在链接内
const parent = node.getParent();
if ($isLinkNode(parent) || $isLinkNode(node)) {
  setIsLink(true);
}

// 判断是否是文本节点
setIsText($isTextNode(node) || $isParagraphNode(node));
```

## 设计思想

1. **统一处理方向** - 无论正向还是反向选择，都返回选区开始位置的节点
2. **简化调用方** - 调用者无需关心选区方向，直接获取"主要节点"
3. **格式判断基础** - 为格式化工具栏提供当前选区的代表性节点
