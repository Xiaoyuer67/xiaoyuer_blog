# Xiaoyuer

一个以内容为中心的个人技术博客，基于 [Astro](https://astro.build/) 和开源主题 [Chiri](https://github.com/the3ash/astro-chiri) 构建。

## 页面

- 首页：个人简介、文章列表、项目列表
- 文章：Markdown / MDX 技术笔记
- 项目：暂时留空的占位页面，后续仅记录真实经历
- 关于：技术方向与工程观
- RSS：`/rss.xml`
- Atom：`/atom.xml`

## 内容目录

```text
src/content/posts/   文章
src/content/about/   首页简介与关于页面
src/pages/projects/  项目占位页面
```

新增文章：

```bash
pnpm new "文章标题"
```

也可以直接在 `src/content/posts/` 新建 Markdown 文件。

## 本地开发

```bash
pnpm install
pnpm dev
```

访问：<http://localhost:4321>

## 构建

```bash
pnpm build
pnpm preview
```

构建产物位于 `dist/`。

## Cloudflare Pages

```text
Framework preset: Astro
Build command: pnpm build
Build output directory: dist
Node.js version: 22
```

站点地址配置在 `src/config.ts`。

## 内容脱敏

公开内容中避免出现真实公司名称、内部系统名称、真实流量规模、敏感业务数据、未公开架构图和内部接口信息。

## License

代码基于 Chiri 修改并遵循 MIT License。主题版权归原作者及贡献者所有。
