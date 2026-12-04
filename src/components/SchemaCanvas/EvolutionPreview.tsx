'use client';

import { useState } from 'react';
import { CheckCircleOutlined, ClockCircleOutlined, ExperimentOutlined, HistoryOutlined, NodeIndexOutlined } from '@ant-design/icons';
import { organizeAgents } from './dataManager';
import styles from './evolution.module.css';

type Step = { title: string; detail: string };
type Scenario = { name: string; question: string; before: string; after: string; rationale: string; steps: Step[]; changes: Record<string, { added: string; removed: string; reason: string; feedback: string }> };

const scenarios: Scenario[] = [
  {
    name: '指标口径演进', question: '为什么本月收入与财务报表不一致？', before: 'v1 · 原始订单汇总', after: 'v2 · 统一收入口径',
    rationale: '演示：发现退款订单与未支付订单均被计入收入。先提出统一口径的调整建议，待人工核验后才能形成新版本。',
    steps: [{ title: '问题触发', detail: '收入对账出现差异' }, { title: '能力编排', detail: '查询 → 分析 → 建模' }, { title: '调整提议', detail: '排除退款与未支付订单' }, { title: '人工核验', detail: '确认财务口径' }, { title: '反馈沉淀', detail: '记录适用范围与例外' }],
    changes: {
      manager: { added: '跨表口径核验', removed: '无', reason: '单表汇总不足以解释财务差异', feedback: '待用户确认口径' },
      query: { added: '订单状态筛选', removed: '直接求和', reason: '排除退款及未支付订单', feedback: '核对筛选条件' },
      analysis: { added: '差异归因', removed: '无', reason: '需要定位收入差额来源', feedback: '核对差异金额' },
      model: { added: '指标口径映射', removed: '无', reason: '统一业务与财务字段定义', feedback: '待财务确认' },
    },
  },
  {
    name: '质量规则演进', question: '客户报表出现重复记录，应该怎样处理？', before: 'v1 · 原始客户记录', after: 'v2 · 待确认的质量规则',
    rationale: '演示：姓名相同不等于同一客户。系统先提出重复候选与证据，再由用户确认匹配规则；不自动删除数据。',
    steps: [{ title: '问题触发', detail: '报表疑似重复' }, { title: '能力编排', detail: '查询 → 清洗 → 分析' }, { title: '调整提议', detail: '建立重复候选清单' }, { title: '人工核验', detail: '确认客户标识' }, { title: '反馈沉淀', detail: '保留误判案例' }],
    changes: {
      manager: { added: '冲突升级规则', removed: '无', reason: '无法仅凭姓名确认客户身份', feedback: '等待业务方定义唯一标识' },
      clean: { added: '候选匹配与置信度', removed: '按姓名直接删除', reason: '同名客户可能是不同实体', feedback: '记录误判样本' },
      query: { added: '跨字段核对', removed: '无', reason: '联合邮箱、联系方式与客户编号', feedback: '人工复核候选' },
      analysis: { added: '误判率评估', removed: '无', reason: '衡量新规则的可靠性', feedback: '与人工核验结果对照' },
    },
  },
];

const stages = [ClockCircleOutlined, NodeIndexOutlined, ExperimentOutlined, CheckCircleOutlined, HistoryOutlined];

export default function EvolutionPreview({ question }: { question: string }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedAgent, setSelectedAgent] = useState('manager');
  const scenario = scenarios[scenarioIndex];
  const shownAgents = organizeAgents('查询 清洗 分析 建模').filter((agent) => scenario.changes[agent.id]);
  const active = shownAgents.find((agent) => agent.id === selectedAgent) ?? shownAgents[0];
  const change = scenario.changes[active.id];

  return <div className={styles.root}>
    <header className={styles.header}><div><span className={styles.eyebrow}>交互概念演示 · 非真实执行记录</span><h2>数据自进化轨迹</h2></div>
      <label className={styles.scenarioLabel}>演示场景<select value={scenarioIndex} onChange={(event) => { setScenarioIndex(Number(event.target.value)); setSelectedAgent('manager'); }}>
        {scenarios.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
      </select></label>
    </header>
    <p className={styles.currentQuestion}>当前会话问题：{question || '尚无问题'} <span>以下演示使用示例问题，不代表当前数据已发生变化。</span></p>
    <div className={styles.question}><span>示例问题</span><strong>{scenario.question}</strong></div>
    <ol className={styles.steps}>{scenario.steps.map((step, index) => { const Icon = stages[index]; return <li key={step.title}><Icon aria-hidden="true" /><strong>{step.title}</strong><small>{step.detail}</small></li>; })}</ol>
    <div className={styles.layout}>
      <section className={styles.version} aria-label="版本变化示意"><h3>数据版本</h3>
        <div className={styles.versionTrack}><span>{scenario.before}</span><span className={styles.arrow} aria-hidden="true">→</span><span>{scenario.after}</span></div>
        <p>{scenario.rationale}</p><div className={styles.status}>示例状态：待确认 · 未修改当前表</div>
      </section>
      <section className={styles.agentSection} aria-label="Agent 能力变化示意"><h3>Agent 能力轨迹</h3>
        <div className={styles.agentLayout}><nav aria-label="选择 Agent">{shownAgents.map((agent) => <button type="button" key={agent.id} className={active.id === agent.id ? styles.active : ''} aria-pressed={active.id === agent.id} onClick={() => setSelectedAgent(agent.id)}>{agent.name}</button>)}</nav>
          <div className={styles.agentDetail}><strong>{active.name}</strong><p>{active.function}</p>
            {change ? <dl><dt>新增能力（示意）</dt><dd>{change.added}</dd><dt>移除/替换（示意）</dt><dd>{change.removed}</dd><dt>触发依据</dt><dd>{change.reason}</dd><dt>反馈节点</dt><dd>{change.feedback}</dd></dl> : <p>此场景中没有该 Agent 的能力变更示例。</p>}
          </div></div>
      </section>
    </div>
    <footer>这是一种展示方案：正式版本需要关联问题、数据版本、Agent 执行日志、技能变更审批与用户反馈。临时调用能力不等于永久进化。</footer>
  </div>;
}
