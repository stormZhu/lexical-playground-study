# FloatingTextFormatToolbarPlugin 解析

## 整体功能

浮动文本格式化工具栏插件。当用户在编辑器中选中文本时，会在选区附近弹出一个工具栏，提供加粗、斜体、下划线、链接等格式化功能。

## 组件结构

```
FloatingTextFormatToolbarPlugin (导出组件)
└── useFloatingTextFormatToolbar (自定义 Hook)
    └── TextFormatFloatingToolbar (UI 组件，通过 Portal 渲染)
```

## 关键知识点

### 1. Portal 渲染

```tsx
return createPortal(
  <TextFormatFloatingToolbar {...props} />,
  anchorElem,  // 渲染目标 DOM 节点，默认为 document.body
);
```

**为什么使用 Portal？**
- 工具栏需要脱离编辑器 DOM 层级，避免被父元素的 `overflow: hidden` 裁剪
- 方便定位到选区位置，不受编辑器容器限制

### 2. 选区状态监听

```tsx
// 监听浏览器选区变化
document.addEventListener('selectionchange', updatePopup);

// 监听 Lexical 编辑器选区变化
editor.registerCommand(
  SELECTION_CHANGE_COMMAND,
  () => { $updateTextFormatFloatingToolbar(); return false; },
  COMMAND_PRIORITY_LOW,
);
```

**双重监听的原因：**
- `selectionchange` - 捕获浏览器原生选区变化
- `SELECTION_CHANGE_COMMAND` - 捕获 Lexical 内部选区变化

### 3. 格式状态管理

```tsx
const [isBold, setIsBold] = useState(false);
const [isItalic, setIsItalic] = useState(false);
const [isUnderline, setIsUnderline] = useState(false);
// ... 更多格式状态

// 读取当前选区的格式状态
setIsBold(selection.hasFormat('bold'));
setIsItalic(selection.hasFormat('italic'));
```

**支持的格式：**

| 格式 | 说明 |
|------|------|
| bold | 加粗 |
| italic | 斜体 |
| underline | 下划线 |
| strikethrough | 删除线 |
| subscript | 下标 |
| superscript | 上标 |
| uppercase | 大写 |
| lowercase | 小写 |
| capitalize | 首字母大写 |
| code | 行内代码 |
| link | 链接 |

### 4. 浮动定位

```tsx
const rangeRect = getDOMRangeRect(nativeSelection, rootElement);
setFloatingElemPosition(rangeRect, popupCharStylesEditorElem, anchorElem, isLink);
```

**定位流程：**
1. 获取选区的 DOM 矩形位置 (`getDOMRangeRect`)
2. 计算工具栏应该显示的位置 (`setFloatingElemPosition`)
3. 设置工具栏的 `top` 和 `left` 样式

### 5. 拖拽交互处理

```tsx
function mouseMoveListener(e: MouseEvent) {
  if (e.buttons === 1 || e.buttons === 3) {  // 鼠标左键按下
    popupCharStylesEditorRef.current.style.pointerEvents = 'none';
  }
}

function mouseUpListener(e: MouseEvent) {
  popupCharStylesEditorRef.current.style.pointerEvents = 'auto';
}
```

**为什么需要这个处理？**

当用户拖拽选择文本时，工具栏会挡住鼠标事件。通过动态设置 `pointer-events: none`，让鼠标事件穿透工具栏，实现正常的拖拽选择。

```
正常状态: pointer-events: auto  → 工具栏可点击
拖拽中:   pointer-events: none  → 鼠标事件穿透，可选择工具栏下方的文本
```

### 6. IME 输入检测

```tsx
if (editor.isComposing()) {
  return;  // 输入法编辑中，不显示工具栏
}
```

**作用：** 使用中文输入法等 IME 输入时，避免工具栏干扰输入过程。

### 7. 显示条件判断

```tsx
// 不显示工具栏的情况
if (
  !$isRangeSelection(selection) ||           // 非范围选区
  !rootElement.contains(nativeSelection.anchorNode) ||  // 选区不在编辑器内
  $isCodeHighlightNode(selection.anchor.getNode()) ||   // 在代码高亮节点内
  selection.getTextContent() === '' ||       // 选区无内容
  selection.isCollapsed()                    // 选区折叠（光标状态）
) {
  setIsText(false);
  return;
}
```

## 设计模式

### 自定义 Hook 封装

将状态管理和渲染逻辑封装在 `useFloatingTextFormatToolbar` Hook 中：

```tsx
function useFloatingTextFormatToolbar(editor, anchorElem, setIsLinkEditMode) {
  // 状态管理
  const [isBold, setIsBold] = useState(false);
  // ...

  // 副作用
  useEffect(() => { /* 监听选区变化 */ }, []);
  
  // 条件渲染
  if (!isText) return null;
  
  return createPortal(<TextFormatFloatingToolbar ... />, anchorElem);
}
```

**优点：**
- 关注点分离：Hook 负责状态，组件负责 UI
- 可复用：Hook 可以在不同组件中使用
- 可测试：逻辑和 UI 分开测试

### 命令模式

通过 `editor.dispatchCommand` 执行格式化操作：

```tsx
editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
editor.dispatchCommand(TOGGLE_LINK_COMMAND, 'https://');
```

**优点：**
- 解耦 UI 和业务逻辑
- 支持撤销/重做
- 可被其他插件监听和拦截

## 工具栏按钮结构

```tsx
<button
  type="button"
  onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}
  className={'popup-item spaced ' + (isBold ? 'active' : '')}
  title="Bold"
  aria-label="Format text as bold"
>
  <i className="format bold" />
</button>
```

**关键属性：**
- `className` - 动态添加 `active` 类表示当前格式状态
- `title` - 鼠标悬停提示
- `aria-label` - 无障碍访问标签
- `<i>` - 图标元素，通过 CSS 显示图标
