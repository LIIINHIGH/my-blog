/**
 * 技术栈 / 创作方向索引。这里描述领域与工具，不表达熟练度、从业年限或项目履历。
 * 工具名称可直接在此增删；三维与视频工具目前来自原作品配置的候选工具库。
 */
export interface StackField {
  key: 'compute' | 'motion' | 'spatial';
  code: string;
  title: string;
  english: string;
  description: string;
  tools: string[];
  output: string;
}

export const STACK_FIELDS: StackField[] = [
  {
    key: 'compute',
    code: 'A / 01',
    title: '计算机与 AI',
    english: 'CODE & INTELLIGENCE',
    description: '从代码到工作流，让想法成为可以运行的东西。',
    tools: ['TypeScript', 'Astro', 'AI 工作流', '自动化'],
    output: '工具 · 网站 · 实验',
  },
  {
    key: 'motion',
    code: 'B / 02',
    title: '视频剪辑',
    english: 'EDIT & MOTION',
    description: '在画面、声音与节奏之间，找到恰好的表达。',
    tools: ['DaVinci Resolve', '剪辑叙事', '合成', '调色'],
    output: '短片 · 叙事 · 动态影像',
  },
  {
    key: 'spatial',
    code: 'C / 03',
    title: '三维与实时渲染',
    english: 'SPACE & REALTIME',
    description: '用几何、材质与光，构建屏幕里的另一种现实。',
    tools: ['Blender', 'Unreal Engine', 'Substance', 'Niagara'],
    output: '场景 · 材质 · 视觉特效',
  },
];
