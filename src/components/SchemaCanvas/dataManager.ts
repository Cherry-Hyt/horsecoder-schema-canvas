export type OrganizedAgent = { id: string; name: string; function: string };

const capabilities: (OrganizedAgent & { pattern: RegExp })[] = [
  { id: 'clean', name: '数据清洗 Agent', function: '检查缺失值、重复记录和异常格式，整理可分析的数据。', pattern: /清洗|去重|缺失|异常|质量|格式|clean|duplicate|missing/i },
  { id: 'query', name: '数据查询 Agent', function: '选择相关数据表，组织筛选、关联、聚合与查询。', pattern: /查询|筛选|查找|统计|多少|数量|总和|平均|占比|sql|query|count|sum|average/i },
  { id: 'analysis', name: '分析洞察 Agent', function: '比较指标、识别趋势与差异，并解释分析结论。', pattern: /分析|趋势|原因|对比|增长|下降|洞察|预测|相关|为什么|analy|trend|forecast/i },
  { id: 'chart', name: '可视化 Agent', function: '选择合适的图表形式，展示指标、分布和趋势。', pattern: /图表|可视化|画.{0,4}图|趋势图|折线|柱状|饼图|看板|chart|plot|visual|dashboard/i },
  { id: 'model', name: '数据建模 Agent', function: '梳理表字段、主外键及表间关系，提出结构调整建议。', pattern: /建模|模型|schema|字段|表结构|关联|主键|外键|关系|model/i },
];

export function organizeAgents(question: string): OrganizedAgent[] {
  if (!question.trim()) return [];
  const selected = capabilities.filter((agent) => agent.pattern.test(question)).map(({ id, name, function: description }) => ({ id, name, function: description }));
  if (!selected.length) selected.push({ id: 'analysis', name: '分析洞察 Agent', function: '理解问题并结合可用数据给出分析路径与结论。' });
  return [
    { id: 'manager', name: '数据经理', function: '理解当前问题，协调所需能力并整合回答。' },
    ...selected,
  ];
}

export function userQuestion(record: unknown): string {
  if (!record || typeof record !== 'object' || !('content' in record)) return '';
  const content = record.content;
  if (typeof content !== 'string') return '';
  try {
    const parsed: unknown = JSON.parse(content);
    if (parsed && typeof parsed === 'object' && 'message' in parsed && typeof parsed.message === 'string') return parsed.message;
  } catch { /* Plain text message. */ }
  return content;
}
