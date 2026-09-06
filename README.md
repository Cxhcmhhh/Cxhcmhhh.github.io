# Academic Personal Homepage

一个简洁、响应式的学术个人主页，适合部署到 GitHub Pages。页面包含个人简介、教育经历、论文发表和学术服务。

## 填写个人资料

绝大多数内容都集中在 [`app/profile.ts`](app/profile.ts)：

1. 替换姓名、英文名、姓名缩写、研究简介和研究方向。
2. 在 `education` 中补充本科、硕士和博士经历。
3. 参照文件里的注释示例填写 `publications` 与 `services`。
4. 在 `links` 中加入邮箱、Google Scholar、GitHub、CV 等链接。
5. 资料完成后把 `isDraft` 改成 `false`。

个人照片是可选的。将照片放到 `public/profile.jpg`，再把：

```ts
photo: "",
```

改为：

```ts
photo: "/profile.jpg",
```

如果需要放简历，可将 `cv.pdf` 放到 `public/`，然后添加：

```ts
{ label: "CV", href: "/cv.pdf" }
```

## 本地预览

需要 Node.js 22.13 或更高版本：

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

静态网站会生成到 `dist/client`。

## 发布到 GitHub Pages

推荐创建名为 `<你的 GitHub 用户名>.github.io` 的仓库，这样主页地址就是：

```text
https://<你的 GitHub 用户名>.github.io/
```

然后将本项目推送到仓库的 `main` 分支，并在 GitHub 中打开：

```text
Settings → Pages → Build and deployment → Source → GitHub Actions
```

仓库已经包含自动发布工作流。此后每次推送到 `main`，GitHub 都会重新构建并发布主页。普通项目仓库也可使用，工作流会自动处理 `/<仓库名>/` 路径。
