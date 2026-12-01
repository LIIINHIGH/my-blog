export const PRACTICE_TOPICS = [
  { id: 'editing', group: 'creation', title: '剪辑', en: 'EDITING', description: '从素材、节奏到叙事，把片段组织成一段完整表达。', tags: ['短视频', '叙事剪辑', '调色', '合成特效'] },
  { id: 'ai', group: 'creation', title: 'AI 创作', en: 'AI CREATION', description: '记录图像与视频生成中的尝试、迭代和制作流程。', tags: ['图像生成', '视频生成', '工作流'] },
  { id: 'three-d', group: 'creation', title: '三维视觉', en: '3D VISUAL', description: '从建模、材质与灯光，到渲染和实时画面。', tags: ['建模', '材质灯光', '渲染', '实时视觉'] },
  { id: 'printing', group: 'creation', title: '3D 打印', en: 'FABRICATION', description: '让屏幕里的形状落到手上，记录打印过程与实物。', tags: ['模型准备', '切片参数', '打印实物', '后处理'] },
  { id: 'photography', group: 'creation', title: '摄影', en: 'PHOTOGRAPHY', description: '观察光线、构图与日常，把照片和拍摄过程放在一起。', tags: ['日常', '人像', '风光', '后期'] },
  { id: 'programming', group: 'computing', title: '编程', en: 'PROGRAMMING', description: '小工具、网站与自动化，把问题拆成可以运行的东西。', tags: ['网站开发', '脚本工具', '自动化'] },
  { id: 'reporting', group: 'computing', title: '报表开发', en: 'DATA & REPORTS', description: '从数据整理、SQL 到报表与可视化，记录实现与复盘。', tags: ['SQL', 'FineReport', '数据可视化'] },
] as const;

export const PRACTICE_GROUPS = [{ id: 'creation', label: '创作' }, { id: 'computing', label: '计算机' }];
export const PORTFOLIO_GROUPS = [
  { id: 'three-d', title: '三维', en: 'THREE DIMENSIONS', description: '模型、场景与光影的最终呈现。' },
  { id: 'editing', title: '剪辑', en: 'MOVING IMAGE', description: '节奏、叙事与动态影像。' },
  { id: 'photography', title: '摄影', en: 'STILL IMAGE', description: '把值得停留的一瞬留在画面里。' },
] as const;
