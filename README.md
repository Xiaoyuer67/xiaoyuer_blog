# 小鱼儿的技术行履

基于 [Astrofy](https://github.com/manuelernestog/astrofy) 改造的新中式武侠风个人作品集博客。

站点目标：

- 个人介绍 / 行履
- 脱敏项目 / 项目案卷
- 技术文章 / 技术手札
- 在线简历 / Resume

## 本地开发

```bash
pnpm install
pnpm dev
```

默认本地地址：

```txt
http://localhost:4321
```

## 构建

```bash
pnpm build
pnpm preview
```

构建产物位于：

```txt
dist/
```

## Cloudflare Pages 部署

推荐配置：

```txt
Framework preset: Astro
Build command: pnpm build
Build output directory: dist
Node.js version: 20 或 22
```

免费公网地址建议使用：

```txt
https://xiaoyuer67.pages.dev
```

## 内容目录

```txt
src/content/projects/  项目案卷
src/content/blog/      技术手札
src/pages/about.astro  关于我
src/pages/resume.astro 在线简历
```

## 脱敏原则

项目内容请避免出现：

- 真实公司名称
- 内部系统名称
- 真实流量规模
- 敏感业务数据
- 未公开架构图
- 内部接口、表名、任务名

建议使用「某内容业务」「某核心链路」「某数据处理任务」等泛化描述。
