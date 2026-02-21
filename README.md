# 项目来源

from lexical-playground

github: https://github.com/facebook/lexical/tree/0.40.0__release

项目代码目录 packages/lexical-playground

# 项目创建

```shell
% pnpm create vite
.../19c80a680e6-1606                     |   +1 +
.../19c80a680e6-1606                     | Progress: resolved 1, reused 0, downloaded 1, added 1, done
│
◇  Project name:
│  lexical-playground-study
│
◇  Select a framework:
│  React
│
◇  Select a variant:
│  TypeScript + React Compiler
│
◇  Use Vite 8 beta (Experimental)?:
│  No
│
◇  Install with pnpm and start now?
│  Yes
│
◇  Scaffolding project in /Users/yuqing/Documents/web/lexical-workspace/lexical-playground-study...
│
◇  Installing dependencies with pnpm...

   ╭──────────────────────────────────────────╮
   │                                          │
   │   Update available! 10.13.1 → 10.30.1.   │
   │   Changelog: https://pnpm.io/v/10.30.1   │
   │     To update, run: pnpm add -g pnpm     │
   │                                          │
   ╰──────────────────────────────────────────╯

Packages: +178
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 227, reused 134, downloaded 44, added 178, done

dependencies:
+ react 19.2.4
+ react-dom 19.2.4

devDependencies:
+ @eslint/js 9.39.3 (10.0.1 is available)
+ @types/node 24.10.13 (25.3.0 is available)
+ @types/react 19.2.14
+ @types/react-dom 19.2.3
+ @vitejs/plugin-react 5.1.4
+ babel-plugin-react-compiler 1.0.0
+ eslint 9.39.3 (10.0.1 is available)
+ eslint-plugin-react-hooks 7.0.1
+ eslint-plugin-react-refresh 0.4.26 (0.5.0 is available)
+ globals 16.5.0 (17.3.0 is available)
+ typescript 5.9.3
+ typescript-eslint 8.56.0
+ vite 7.3.1

╭ Warning ───────────────────────────────────────────────────────────────────────────────────╮
│                                                                                            │
│   Ignored build scripts: esbuild.                                                          │
│   Run "pnpm approve-builds" to pick which dependencies should be allowed to run scripts.   │
│                                                                                            │
╰────────────────────────────────────────────────────────────────────────────────────────────╯

Done in 2s using pnpm v10.13.1
```

# 项目代码

```shell
git clone https://github.com/facebook/lexical.git -b 0.40.0__release
cd lexical
cp -r packages/lexical-playground/src ../../lexical-workspace/lexical-playground-study
cp -r packages/lexical-playground/index.html ../../lexical-workspace/lexical-playground-study
cp -r packages/lexical-playground/viteCopyExcalidrawAssets.ts ../../lexical-workspace/lexical-playground-study
cp -r packages/lexical-playground/public/logo.svg ../../lexical-workspace/lexical-playground-study/public

```

## vite.config.ts

```ts
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import viteCopyExcalidrawAssets from "./viteCopyExcalidrawAssets"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    ...viteCopyExcalidrawAssets(),
  ],
})
```

## package.json

```json
{
  "name": "lexical-demo",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@atlaskit/drag-and-drop-indicator": "^0.11.1",
    "@atlaskit/pragmatic-drag-and-drop": "^1.7.7",
    "@excalidraw/excalidraw": "^0.18.0",
    "@floating-ui/react": "^0.27.16",
    "@lexical/clipboard": "0.40.0",
    "@lexical/code": "0.40.0",
    "@lexical/code-shiki": "0.40.0",
    "@lexical/file": "0.40.0",
    "@lexical/hashtag": "0.40.0",
    "@lexical/html": "0.40.0",
    "@lexical/link": "0.40.0",
    "@lexical/list": "0.40.0",
    "@lexical/mark": "0.40.0",
    "@lexical/markdown": "0.40.0",
    "@lexical/overflow": "0.40.0",
    "@lexical/plain-text": "0.40.0",
    "@lexical/react": "0.40.0",
    "@lexical/rich-text": "0.40.0",
    "@lexical/selection": "0.40.0",
    "@lexical/table": "0.40.0",
    "@lexical/text": "0.40.0",
    "@lexical/utils": "0.40.0",
    "@lexical/yjs": "0.40.0",
    "date-fns": "^4.1.0",
    "katex": "^0.16.10",
    "lexical": "0.40.0",
    "lodash-es": "^4.17.21",
    "prettier": "^3.6.2",
    "react": "^19.2.0",
    "react-day-picker": "^9.7.0",
    "react-dom": "^19.2.0",
    "react-error-boundary": "^6.0.0",
    "y-websocket": "^1.5.4",
    "yjs": ">=13.5.42"
  },
  "devDependencies": {
    "@babel/plugin-transform-flow-strip-types": "^7.24.7",
    "@babel/preset-react": "^7.24.7",
    "@eslint/js": "^9.39.1",
    "@prettier/sync": "^0.6.1",
    "@rollup/plugin-babel": "^6.0.4",
    "@rollup/plugin-commonjs": "^25.0.7",
    "@types/lodash": "^4.14.182",
    "@types/lodash-es": "^4.14.182",
    "@types/node": "^24.10.1",
    "@types/react": "^19.2.7",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "babel-plugin-react-compiler": "^1.0.0",
    "eslint": "^9.39.1",
    "eslint-plugin-jsx-a11y": "^6.10.2",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "eslint-plugin-sort-keys-fix": "^1.1.2",
    "globals": "^16.5.0",
    "rollup-plugin-copy": "^3.5.0",
    "typescript": "~5.9.3",
    "typescript-eslint": "^8.48.0",
    "vite": "^7.3.1",
    "vite-plugin-static-copy": "^2.3.0"
  }
}
```

# 运行

```shell
pnpm i
pnpm dev
```

# 报错解决

## 问题1

```
[plugin:vite:import-analysis] Failed to resolve import "lodash" from "src/plugins/VersionsPlugin/index.tsx". Does the file exist?
/Users/yuqing/Documents/web/lexical-workspace/lexical-playground-study/src/plugins/VersionsPlugin/index.tsx:26:14
8  |  import { $getYChangeState, CLEAR_DIFF_VERSIONS_COMMAND__EXPERIMENTAL, DIFF_VERSIONS_COMMAND__EXPERIMENTAL } from "@le...
9  |  import { $getNodeByKeyOrThrow, COMMAND_PRIORITY_CRITICAL, COMMAND_PRIORITY_EDITOR, createCommand, LexicalCommand, Tex...
10 |  import _ from "lodash";


解决办法:
删除 src/plugins/VersionsPlugin/index.tsx 的 import _ from 'lodash'; 
为什么原本项目没问题？？是什么依赖导致的吗？
```

## 问题2
```
Uncaught SyntaxError: The requested module '/src/appSettings.ts' does not provide an export named 'Settings' (at setupEnv.ts:9:27)

解决办法:
tsconfig.app.json  和  tsconfig.node.json 设置  verbatimModuleSyntax = false
```

# 效果预览

![项目效果预览](./notes/snapshots/%E9%A1%B9%E7%9B%AE%E6%88%AA%E5%9B%BE.png)
