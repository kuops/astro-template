---
title: "Markdown 测试"
description: "测试书籍中的 Markdown 增强渲染效果，包含大量章节以验证 TOC 滚动。"
order: 5
---

## Callout 提示框

> [!NOTE]
> 这是一条注释提示，用于补充说明重要但非关键的信息。

> [!TIP]
> 这是一条小贴士，提供有助于更好使用功能的建议。

> [!WARNING]
> 这是一条警告信息，提醒你注意可能出问题的地方。

> [!CAUTION]
> 这是一条危险警告，提醒你操作可能导致严重后果。

> [!INFO]
> 这是一条信息提示，用于提供额外的上下文信息。

## 上标和下标

### 上标用法

数学公式：E = mc^2^

序数词：1^st^、2^nd^、3^rd^、4^th^

温度：100°C

### 下标用法

化学分子式：H~2~O、CO~2~、H~2~SO~4~

变量下标：x~1~ + x~2~ = x~3~

### 混合使用

水分子 H~2~O 在 100°C 时沸腾。

## 高亮文本

这是 ==重要内容== 请注意。

也可以 ==整段高亮== 使用。

混合使用：**加粗** 和 ==高亮== 和 _斜体_ 和 ~~删除线~~

## 删除线

~~这段文字已废弃~~，请使用新版本。

## 任务列表

- [x] 已完成任务
- [x] 另一个已完成任务
- [ ] 未完成任务
- [ ] 另一个待办事项
- [ ] 还有一个待办事项

## 折叠块

HTML 原生 `<details>/<summary>` 写法，连续排列会自动成组：

<details>
<summary>什么是折叠块</summary>

点击标题展开或收起内容，适合收纳补充说明与长表格。

</details>

<details>
<summary>组内支持什么</summary>

展开区支持完整 Markdown：代码块、列表、表格均可。

</details>

<details>
<summary>如何成组</summary>

多个折叠块连续排列（中间不隔其他内容）即自动包进同一圆角卡片组。

</details>

折叠块里可以放提示块。下面两个默认展开，方便对照：提示块的左右和正文对齐，右边不出卡片；提示块紧跟在标题下面时，标题下没有分隔线，两者之间留一格间距。

<details open>
<summary>折叠块里的提示块</summary>

前面有一段正文，用来对照左右边线。

> [!NOTE]
> 不折叠的提示块，放在折叠块里。

> [!TIP]- 默认折叠的提示块
> 放在折叠块里，点开才看到这一行。

</details>

<details open>
<summary>提示块排在最前面</summary>

> [!WARNING]
> 这条提示块紧跟在标题下面，上面没有分隔线，和标题之间留一格间距。

后面是普通段落。

</details>

## 表格

### 基础表格

| 功能 | 语法       | 示例     |
| ---- | ---------- | -------- |
| 上标 | `x^2^`     | x^2^     |
| 下标 | `H~2~O`    | H~2~O    |
| 高亮 | `==text==` | ==text== |

### 宽表格

| 命令              | 说明            | 参数      | 默认值 | 是否必须 |
| ----------------- | --------------- | --------- | ------ | -------- |
| `npm run dev`     | 启动开发服务器  | `--port`  | 4321   | 否       |
| `npm run build`   | 构建项目        | 无        | 无     | 是       |
| `npm run preview` | 预览构建结果    | `--port`  | 4321   | 否       |
| `npm run lint`    | ESLint 检查     | 无        | 无     | 是       |
| `npm run format`  | Prettier 格式化 | `--write` | true   | 是       |

## Mermaid 流程图

```mermaid
graph LR
    A[开始] --> B{判断}
    B -->|是| C[操作 A]
    B -->|否| D[操作 B]
    C --> E[结束]
    D --> E
```

### 形状、子图与新箭头

`@{ shape: …, label: … }` 可以选用几十种扩展形状，下面是其中的几种。连线支持圆头（`--o`）、叉头（`--x`）和双向箭头（`<-->`）。

```mermaid
flowchart LR
    subgraph proc["目标进程"]
        S@{ shape: sm-circ, label: "开始" } --> IN@{ shape: manual-input, label: "用户输入" }
        IN --> F@{ shape: fr-rect, label: "调用函数" }
        F --> DB@{ shape: cyl, label: "内存" }
        F --> D@{ shape: diam, label: "是否为零" }
    end
    D --o C@{ shape: console, label: "调试器窗口" }
    D --x E@{ shape: fr-circ, label: "结束" }
    C <--> DB
```

### 边的编号与逐步动画

给边编上号之后，可以让一个点按顺序沿着边移动，用来说明一次调用的先后过程。`stepNumbers: true` 会在边上显示序号。读者的系统开启了“减少动态效果”时，移动的点和行进时的高亮会隐藏，只留下带序号的静态图。

```mermaid
---
config:
  flowchart:
    stepNumbers: true
---
flowchart LR
    调用者 e1@--> 被调函数
    被调函数 e2@--> 返回值
    返回值 e3@--> 调用者
    e1@{ step: 1 }
    e2@{ step: 2 }
    e3@{ step: 3 }
```

### 边上带字的编号

边上有字，序号要让开。它先放在边的四分之一处，放不下才往别处挪，不压节点，也不压字。手绘风的边是两笔连成的一条线，Mermaid 按线的长度取点，会把序号放到边的起点或终点上去；渲染器画完以后，按边的两个端点重摆一遍。下面三个序号应该都在各自那条边的靠左四分之一处，贴着线：

```mermaid
---
config:
  look: handDrawn
  flowchart:
    stepNumbers: true
---
flowchart LR
    调用者 e1@-->|"调用"| 被调函数
    被调函数 e2@-->|"算出"| 返回值
    返回值 e3@-->|"带回去"| 调用者

    e1@{ step: 1 }
    e2@{ step: 2 }
    e3@{ step: 3 }
```

## Mermaid 时序图

```mermaid
sequenceDiagram
    participant 用户
    participant 前端
    participant 后端
    participant 数据库
    用户->>前端: 发起请求
    前端->>后端: API 调用
    后端->>数据库: 查询数据
    数据库-->>后端: 返回结果
    后端-->>前端: JSON 响应
    前端-->>用户: 渲染页面
```

## 代码块

### JavaScript

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));
```

### Python

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)
```

### Bash

```bash
#!/bin/bash
echo "Building project..."
npm run build
echo "Deploy complete!"
```

### 限高滚动（scroll）

围栏加 `scroll` 限高滚动（默认 30rem），`scroll=值` 自定义高度。

```bash scroll
echo "开始构建..."
echo "编译模块 alpha"
echo "编译模块 beta"
echo "编译模块 gamma"
echo "编译模块 delta"
echo "编译模块 epsilon"
echo "编译模块 zeta"
echo "编译模块 eta"
echo "编译模块 theta"
echo "编译模块 iota"
echo "编译模块 kappa"
echo "编译模块 lambda"
echo "编译模块 mu"
echo "构建完成！"
```

`scroll=140`：

```bash scroll=140
echo "第一行"
echo "第二行"
echo "第三行"
echo "第四行"
echo "第五行"
echo "第六行"
echo "第七行"
echo "第八行"
echo "第九行"
echo "第十行"
```

### 标出某几行

在语言后面写 `{2}`、`{1,3}`，对应的行高亮。也可以把记号写在该行末尾的注释里，写了记号的注释不会显示。`highlight` 高亮这一行，`word:名字` 给这个词加框：

```c {1} file=sum.c
int sum(int a, int b) {
    return a + b; // [!code highlight]
}

int twice(int n) {
    return sum(n, n); // [!code word:sum]
}
```

`++` 和 `--` 标出改动前后的行：

```c
    return a - b; // [!code --]
    return a + b; // [!code ++]
```

`focus` 让标了记号的行保持醒目，其余的行变暗：

```c
int main(void) {
    int x = 1;
    int y = 2;
    int z = x + y; // [!code focus]
    return z; // [!code focus]
}
```

`error` 和 `warning` 给那一行标色：

```c
int main(void) {
    int x = 0;
    return 10 / x; // [!code error]
    return x; // [!code warning]
}
```

## 图片

![示例图片](https://picsum.photos/seed/book-test/600/300)

### 跟随主题的示意图

正文里引用站内的 SVG，构建时直接写进页面，不再是一个 `<img>`。图里用 CSS 变量写的颜色，会跟着站点的主题走。点右上角的按钮切换主题，下面这张图会跟着变；点图可以放大，放大后的也是当前主题的颜色：

![一个强调色的方块和两行字，颜色取自页面的 CSS 变量](markdown-test-images/theme-aware.svg)

图注会成为这张图的无障碍名称。只有 Markdown 的图片语法会触发内联，用 HTML 写的 `<img>` 原样保留。

## 引用

> 这是一段引用文本。
>
> 引用可以包含多个段落。
>
> > 引用也可以嵌套。

## 列表

### 有序列表

1. 第一步：安装依赖
2. 第二步：配置项目
3. 第三步：启动开发服务器
4. 第四步：编写代码
5. 第五步：构建部署

### 无序列表

- 前端框架：React、Vue、Svelte、Astro
- 后端语言：Node.js、Python、Go、Rust
- 数据库：PostgreSQL、MySQL、MongoDB、Redis

### 步骤指引（Steps）

`<!--steps-->` 包住有序列表，渲染为"编号圆圈 + 连接竖线"的步骤条，步骤体内可嵌套标签组等任意元素。

MDX 里这两个标记改写成 `<Steps />` 和 `<StepsEnd />`，写法见 [MDX 测试](/books/getting-started/mdx-test)。

<!--steps-->

1. **创建项目**

   使用包管理器初始化：

   <!--tab:npm-->

   ```bash
   npm create astro@latest
   ```

   <!--tab:pnpm-->

   ```bash
   pnpm create astro@latest
   ```

   <!--tabs-end-->

2. **编写内容**

   在 `src/data/` 下新增 Markdown 文件即可。

3. **构建部署**

   ```bash
   npm run build
   ```

<!--steps-end-->

## 链接

访问 [GitHub](https://github.com) 了解更多。

## 脚注

这里引用一个脚注[^1]。也可以引用多个[^2]。

[^1]: 这是脚注的内容。

[^2]: 这是第二个脚注的内容，可以包含更多文字。

## 数学与物理公式

### 常用数学符号

圆的面积公式：A = πr^2^

勾股定理：a^2^ + b^2^ = c^2^

二次方程求根公式判别式：Δ = b^2^ − 4ac

### 化学方程式

光合作用：6CO~2~ + 6H~2~O → C~6~H~12~O~6~ + 6O~2~

甲烷燃烧：CH~4~ + 2O~2~ → CO~2~ + 2H~2~O

硫酸：H~2~SO~4~ 分子量为 98

### 物理单位

力的单位：N = kg·m/s^2^

能量：E = hν（普朗克公式）

电压：V = IR（欧姆定律）

### LaTeX 独立公式

用 LaTeX 写，`$$` 各占一行。公式在构建时排好，页面不加载脚本。

$$
\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

公式里可以放中文，也可以用等宽字体：

$$
x + \sim x = \underbrace{\mathtt{1111\,1111}}_{\text{每一位都是 1}}
$$

### 太长的公式

公式比正文列宽的时候，在加减号处折行：

$$
(a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7 + a_8 + a_9 + a_{10})^2 = \sum_{i=1}^{10} a_i^2 + 2 \sum_{i < j} a_i a_j
$$

整块折不了的长公式，窗口窄到放不下它时，在公式里横向滚动，不会把页面撑宽。下面这条的下括号就是这样，窗口够宽时它不滚动，把窗口拉窄到手机那么宽就能看到：

$$
x + \sim x = \underbrace{\mathtt{1111\,1111\,1111\,1111\,1111\,1111\,1111\,1111\,1111\,1111\,1111\,1111}}_{\text{四十八位全是 1}}
$$

### LaTeX 行内公式

写在一行文字里的 `$$ … $$` 是行内公式，比如 $$a^2 + b^2 = c^2$$ 这样，前后不用空行。

### 单个美元符保持原样

单个 `$` 不触发公式。价格是 $5，另一件是 $10。GDB 的输出里也有美元符，比如 $1 = -2，寄存器是 $rax。

代码块里的 `$$` 不受影响：

```text
$$ x + 1 $$
```

行内代码 `$$x + 1$$` 也不受影响。

### 公式放在别的容器里

列表项里：

- 二的十次方：

  $$
  2^{10} = 1024
  $$

提示块里：

> [!NOTE] 提示块里的公式
>
> $$
> E = mc^2
> $$

折叠块里：

<details>
<summary>折叠块里的公式</summary>

$$
\int_0^\infty e^{-x^2} \, dx = \frac{\sqrt{\pi}}{2}
$$

</details>

### 写错的公式

下面这条故意少了一个花括号。构建不会失败，页面上显示红色的源码，鼠标停上去是错误说明。

公式写错了，终端里会报一条警告，带文件路径和公式。开头的 `$$` 后面写上 `expect-error`，表示这条是故意写错的，就不报了：

$$ expect-error
\frac{a}{b} + \sqrt{c
$$

## 嵌套结构测试

### 引用嵌套

> 外层引用
>
> > 内层引用
> >
> > > 更深层的引用

### 列表嵌套

1. 第一层级
   1. 第二层级
      1. 第三层级
   2. 第二层级另一个
2. 第一层级另一个

### 列表中的代码

- 安装步骤：
  1. 克隆仓库：`git clone https://github.com/example/repo.git`
  2. 进入目录：`cd repo`
  3. 安装依赖：`npm install`

- 配置文件示例：

  ```json
  {
    "name": "my-project",
    "version": "1.0.0"
  }
  ```

## 更多 Mermaid 图表

配色跟随站点的深浅模式。画风可以在图的开头用 frontmatter 指定，手绘（`handDrawn`）只对流程图、状态图、类图、实体关系图这类图生效，下面这张状态图就是；时序图、甘特图、饼图、时间线保持原来的线条。

### 状态图

```mermaid
---
config:
  look: handDrawn
---
stateDiagram-v2
    direction LR
    [*] --> 待机
    待机 --> 运行 : 按下开始
    运行 --> 待机 : 按下停止
    运行 --> [*]
```

### 甘特图

```mermaid
gantt
    title 项目开发计划
    dateFormat YYYY-MM-DD
    section 设计
    需求分析     :a1, 2026-01-01, 7d
    UI 设计      :a2, after a1, 5d
    section 开发
    前端开发     :b1, after a2, 14d
    后端开发     :b2, after a2, 14d
    section 测试
    集成测试     :c1, after b1, 7d
    上线部署     :c2, after c1, 3d
```

### 类图

```mermaid
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
    }
    class Dog {
        +String breed
        +fetch()
    }
    class Cat {
        +String color
        +purr()
    }
    Animal <|-- Dog
    Animal <|-- Cat
```

## 行内 HTML 测试

键盘快捷键：<kbd>Ctrl</kbd> + <kbd>C</kbd> 复制，<kbd>Ctrl</kbd> + <kbd>V</kbd> 粘贴。

缩写：<abbr title="HyperText Markup Language">HTML</abbr> 是网页的基础。

## 分隔线

---

## 转义字符

\*不是斜体\*

\_不是斜体\_

\~不是下标\~

\^不是上标\^

\==不是高亮\==

\#不是标题

## 可折叠 Callout

> [!TIP]+ 点击展开（默认展开）
> 这是一个可以折叠/展开的 callout，默认展开状态。

> [!WARNING]- 默认折叠的警告
> 这是一个默认折叠的 callout，需要点击才能看到内容。

## 更多表格

### 对齐方式

| 左对齐       |    居中对齐    |       右对齐 |
| :----------- | :------------: | -----------: |
| 第一行左对齐 | 第一行居中对齐 | 第一行右对齐 |
| 第二行左对齐 | 第二行居中对齐 | 第二行右对齐 |
| 第三行左对齐 | 第三行居中对齐 | 第三行右对齐 |

### 包含图片的表格

| 名称   | 图示                                     | 说明       |
| ------ | ---------------------------------------- | ---------- |
| 示例 A | ![A](https://picsum.photos/seed/a/50/50) | 第一种示例 |
| 示例 B | ![B](https://picsum.photos/seed/b/50/50) | 第二种示例 |

## 最终总结

本测试页面覆盖了以下所有增强语法：

1. Callout 提示框（6 种类型 + 可折叠）
2. 上标和下标（数学、化学、物理）
3. 高亮文本
4. 删除线
5. 任务列表
6. 多种表格（基础、宽表格、对齐、含图片）
7. Mermaid 图表（流程图、时序图、甘特图、类图）
8. 代码块（JavaScript、Python、Bash）
9. 图片
10. 引用嵌套
11. 列表嵌套
12. 链接
13. 脚注
14. 行内 HTML
15. 分隔线
16. 转义字符

## 代码标签组

同一主题的多语言示例可以用标签组展示——代码块前一行加
`<!--tab:标签名-->` 注释标记，连续多个自动成组：

<!--tab:TypeScript-->

```ts
const site = {
  name: "TypeScript",
  static: true,
};
```

<!--tab:JavaScript-->

```js
const site = {
  name: "JavaScript",
  static: true,
};
```

<!--tabs-end-->

被普通段落隔开的标签组各自独立；单个标记的代码块按普通代码块渲染。

MDX 里不能写 HTML 注释，标记改写成 `<Tab label="标签名" />` 和 `<TabsEnd />`，写法见 [MDX 测试](/books/getting-started/mdx-test)。
