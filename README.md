# 星序 ORBIT

[在线测试](https://lzwanan.github.io/orbit-mbti/) · [人格图鉴](https://lzwanan.github.io/orbit-mbti/#types) · [星座解析](https://lzwanan.github.io/orbit-mbti/#zodiac) · [备用站点](https://orbit-mbti.gallantantelope64.chatgpt.site/)

星序 ORBIT（`orbit-mbti`）提供中文荣格四维人格自测、生日星座解析与综合人格报告。使用 React、TypeScript 和 Vite 开发，构建后可部署到静态托管服务。

![用代码绘制的星序星球](public/saturn.webp)

## 功能

- 初级 32 题、中级 92 题、高级 144 题。每档包含上一档全部问题，完成后可补答升级。
- 五点双极选择。支持键盘数字 1–5、方向键回看、答题卡跳转、自动保存、暂停和恢复。
- 16 型人格图鉴，每型约千字，含工作、学习、亲密关系、分歧、压力恢复、相近类型对照和一周练习。可展开全文或[整页阅读单一类型](https://lzwanan.github.io/orbit-mbti/#types/INTJ)。图鉴链接不含个人分数或答卷。
- 原始和综合报告均提供四维作答详解。可按题号核对选择原文，区分两端抵消与中间选项。高级报告单列情境题结果。可下载 PNG 海报与报告全文。
- 输入生日月日或选择星盘符号，浏览十二星座、火土风水四元素、相处提示和临界日说明。
- 在结果页选择「结合星座分析」，按生日或直接选择太阳星座。也可以从[测试记录](https://lzwanan.github.io/orbit-mbti/#history)打开旧答卷。综合报告可以逐题核对依据，包含决策与关系场景、例外和一周练习，可下载为文本。
- 仅在浏览器 localStorage 中存储每档当前进度与最近 20 份答卷。生成综合报告时在对应答卷保存星座编号，支持更换、移除和逐条删除记录。生日仅在本次页面内使用，无需账号，无分析脚本。
- 原生 SVG 与程序化星球插图，跟随系统减少动态效果设置，无外部字体或图片请求。

## 本地启动

推荐 Node.js 24 或更新版本。使用 npm 安装锁定依赖。

```sh
npm ci
npm run dev
```

`npm test` 验证计分、日期、16 型长文、48 条场景解读和综合报告（覆盖 3 档 × 16 型 × 12 星座）。开发服务器启动后，在已安装 Chrome 的环境执行 `npm run test:browser` 跑通从 32 题到 144 题的浏览器流程。可用 `ORBIT_URL` 指定其他测试地址。截图、综合报告与测试海报写入本地忽略目录 `.qa`。

`npm run art` 可重新渲染星球素材。修改生成脚本后再运行即可。

## 构建与部署

执行 `npm run build` 后将 `dist/` 上传至静态托管服务。默认使用相对资源路径和哈希路由，适配仓库子路径。页脚提供构建时打包的源码，文件白名单在 `vite.config.ts` 中维护。构建环境配置 `VITE_REPO_URL` 可将页脚改为仓库链接。

GitHub Pages 部署可在仓库 Settings → Pages 选择 GitHub Actions，随后在 Actions 中手动运行 Publish ORBIT to GitHub Pages。工作流先运行单元测试，再构建并部署。

## 题库与使用限制

本项目为独立自测，与 MBTI® 官方测评机构无隶属关系。32 题译自 OEJTS 1.2，后续加入公开题池改编和原创题。详见[逐题溯源、计分和限制](docs/questions.md)。结果供自我探索，星座解读供娱乐。

代码使用 [MIT](LICENSE) 许可。题库另按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授权。包含此题库的完整站点不可直接用于商业用途。
