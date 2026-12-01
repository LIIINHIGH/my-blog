export const PRACTICE_TOPICS = [
  { id: 'editing', group: 'creation', title: '剪辑', en: 'EDITING', description: '一段视频怎么剪，哪个镜头该留，我在这里记。', tags: ['短视频', '叙事剪辑', '调色', '合成特效'] },
  { id: 'ai', group: 'creation', title: 'AI 创作', en: 'AI CREATION', description: '用 AI 做图，也试着做视频。这里放效果和做法。', tags: ['图像生成', '视频生成', '工作流'] },
  { id: 'three-d', group: 'creation', title: '三维视觉', en: '3D VISUAL', description: '模型怎么搭，灯怎么打，最后再看渲出来怎么样。', tags: ['建模', '材质灯光', '渲染', '实时视觉'] },
  { id: 'printing', group: 'creation', title: '3D 打印', en: 'FABRICATION', description: '模型切好片，打出来看看。参数和实物放一起。', tags: ['模型准备', '切片参数', '打印实物', '后处理'] },
  { id: 'photography', group: 'creation', title: '摄影', en: 'PHOTOGRAPHY', description: '放些我拍的照片，顺便说说当时是怎么拍的。', tags: ['日常', '人像', '风光', '后期'] },
  { id: 'programming', group: 'computing', title: '编程', en: 'PROGRAMMING', description: '做点小工具，也搭网站。重复的活尽量交给脚本。', tags: ['网站开发', '脚本工具', '自动化'] },
  { id: 'reporting', group: 'computing', title: '报表开发', en: 'DATA & REPORTS', description: '先用 SQL 把数据理好，再看报表怎么排才清楚。', tags: ['SQL', 'FineReport', '数据可视化'] },
] as const;

export const PRACTICE_GROUPS = [{ id: 'creation', label: '创作' }, { id: 'computing', label: '计算机' }];
export const PORTFOLIO_GROUPS = [
  { id: 'three-d', title: '三维', en: 'THREE DIMENSIONS', description: '我做的模型和场景，渲完放这儿。' },
  { id: 'editing', title: '剪辑', en: 'MOVING IMAGE', description: '这里放我剪的片子。' },
  { id: 'photography', title: '摄影', en: 'STILL IMAGE', description: '我挑出来的几张照片。' },
] as const;
