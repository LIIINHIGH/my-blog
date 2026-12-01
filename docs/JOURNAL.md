# 照片与实践日志

首页有三个独立栏目：自媒体账号、会干点啥、作品集。普通文章仍保留在 `/posts/`，不再在首页显示精选文章。

## 发布照片＋描述

在项目目录运行（也可以直接把照片和描述交给 Codex）：

```powershell
npm.cmd run journal -- --topic printing --subtopic "打印实物" --title "今天打印的小物件" --text "材料、参数、过程与结果……" --image "D:\照片\成品.jpg" --publish
```

- `--image` 可重复，支持 JPG、PNG、WebP、AVIF，每张最大 15 MB。图片会复制到站点，原文件不改动。
- 不加 `--publish` 只保存到本地，检查后再构建部署。`--dry-run` 只检查参数并预览文本，不写文件。
- 这是静态站的本地发布入口，不是网页上的在线上传表单；请勿把私密照片或联系方式放入公开日志。
- 新记录自动进入对应项目页，最新一篇有图的日志会成为该项目的半透明封面。
- 已完成且希望收入作品集的记录，添加 `--portfolio three-d`、`editing` 或 `photography`。未指定时只出现在实践日志。

## 领域标识

| topic | 方向 | 子项目示例 |
| --- | --- | --- |
| editing | 剪辑 | 短视频、叙事剪辑、调色、合成特效 |
| ai | AI 创作 | 图像生成、视频生成、工作流 |
| three-d | 三维视觉 | 建模、材质灯光、渲染、实时视觉 |
| printing | 3D 打印 | 模型准备、切片参数、打印实物、后处理 |
| photography | 摄影 | 日常、人像、风光、后期 |
| programming | 编程 | 网站开发、脚本工具、自动化 |
| reporting | 报表开发 | SQL、FineReport、数据可视化 |

日志保存在 `src/content/journal/*.md`，支持 Markdown 长文。草稿设置 `draft: true` 后不会出现在页面、计数与作品集。模板为 `template.md`，不公开。分类和子标签在 `src/config/practice.ts` 维护。没有真实内容时显示空状态，不用示例作品填充。
