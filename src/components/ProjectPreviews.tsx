import type { ComponentType, ReactNode } from 'react'

type PreviewKind = 'retroboard' | 'procuresense' | 'emi'

function BrowserPreview({ kind, children }: { kind: PreviewKind; children: ReactNode }) {
  const art = kind === 'retroboard'
    ? <svg viewBox="0 0 120 90"><rect x="12" y="18" width="96" height="58" rx="5" /><path d="M12 34h96M44 34v42M76 34v42M23 27h9m8 0h9m8 0h9m8 0h9m8 0h9" /></svg>
    : kind === 'procuresense'
      ? <svg viewBox="0 0 120 90"><path d="M12 76h96M20 66V51h13v15m10 0V36h13v30m10 0V45h13v21m10 0V24h13v42m10 0V15h13v51" /><path d="m18 42 24-13 21 8 24-21 20 8" /></svg>
      : <svg viewBox="0 0 120 90"><circle cx="58" cy="46" r="32" /><path d="M58 27v38m11-29c-2-7-19-8-21 0-2 8 19 8 21 16 2 9-18 12-23 3M89 28v-8h13v8m-16 3h19v35H79V38" /></svg>

  return (
    <div className={`project-preview-scene project-preview-${kind}`}>
      <span className="project-preview-outline-number" aria-hidden="true">{kind === 'retroboard' ? '01' : kind === 'procuresense' ? '02' : '03'}</span>
      <span className="project-preview-orbit" aria-hidden="true" />
      <span className="project-preview-line-art" aria-hidden="true">{art}</span>
      <div className="project-browser-frame">
        <div className="project-browser-bar">
          <span className="project-browser-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="project-browser-address">{kind}.local / overview</span>
          <span className="project-preview-label">UI PREVIEW</span>
        </div>
        <div className="project-browser-content">{children}</div>
      </div>
    </div>
  )
}

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="project-ui-metric"><small>{label}</small><strong>{value}</strong>{note && <span>{note}</span>}</div>
}

function MiniBars({ values, labels }: { values: number[]; labels: string[] }) {
  return <div className="project-ui-bars">{values.map((value, index) => <div className="project-ui-bar-column" key={`${labels[index]}-${index}`}><span><i style={{ height: `${value}%` }} /></span><small>{labels[index]}</small></div>)}</div>
}

function MiniLineChart() {
  return <svg className="project-ui-line-chart" viewBox="0 0 420 120" role="img" aria-label="Collections trend over six months"><path d="M12 101H408M12 69H408M12 37H408" /><path className="project-ui-line" d="M18 88 C55 79 61 91 96 67 S151 78 180 55 S236 66 269 43 S324 59 351 30 S386 36 402 19" /><path className="project-ui-line-fill" d="M18 88 C55 79 61 91 96 67 S151 78 180 55 S236 66 269 43 S324 59 351 30 S386 36 402 19V110H18Z" /></svg>
}

function MiniDonut({ left = '68%', right = '32%' }: { left?: string; right?: string }) {
  return <div className="project-ui-donut"><div><strong>{left}</strong><small>principal</small></div><span><i>{right}</i></span></div>
}

function TinyTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="project-ui-table-wrap"><table className="project-ui-table"><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`}>{cellIndex === row.length - 1 && ['Paid', 'Pending', 'Overdue', 'Low', 'Medium', 'High', 'On track', 'Review'].includes(cell) ? <span className={`project-ui-status status-${cell.toLowerCase().replace(' ', '-')}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div>
}

export function RetroBoardPreview1() {
  const columns = [
    { title: 'Went Well', cards: [['Clear sprint goals', '♥ 8'], ['Fast code reviews', '♥ 6'], ['Great team pairing', '♥ 5']] },
    { title: 'Needs Work', cards: [['QA started too late', '♥ 9'], ['Scope changed mid-sprint', '♥ 6'], ['Docs fell behind', '♥ 4']] },
    { title: 'Action Items', cards: [['Add QA to planning', 'Owner: Maya · ♥ 5'], ['Review scope on day 1', 'Owner: Arun · ♥ 4'], ['Update setup guide', 'Owner: Leo · ♥ 3']] },
  ]
  return <BrowserPreview kind="retroboard"><div className="project-ui-heading"><div><small>SPRINT RETROSPECTIVE · SPRINT 18</small><strong>Product launch retro</strong></div><span className="project-ui-timer">18:42</span><div className="project-ui-avatars"><i>MK</i><i>AR</i><i>LS</i><b>+2</b></div></div><div className="retro-board-columns">{columns.map((column) => <section key={column.title}><header>{column.title}<small>{column.cards.length}</small></header>{column.cards.map(([text, meta]) => <article key={text}><span>{text}</span><small>{meta}</small></article>)}</section>)}</div></BrowserPreview>
}

export function RetroBoardPreview2() {
  return <BrowserPreview kind="retroboard"><div className="project-ui-heading"><div><small>TEAM HEALTH · LAST 6 SESSIONS</small><strong>Team pulse</strong></div><span className="project-ui-score"><strong>82</strong><small>/ 100</small></span></div><div className="retro-health-layout"><div className="retro-health-chart"><div className="project-ui-chart-legend"><span>Team health</span><small>+8 this quarter</small></div><MiniLineChart /><div className="project-ui-chart-labels"><small>R12</small><small>R13</small><small>R14</small><small>R15</small><small>R16</small><small>R17</small></div></div><div className="retro-issues"><small>RECURRING ISSUES</small><p><b>01</b> Late QA handoff <i>4×</i></p><p><b>02</b> Unclear scope <i>3×</i></p><p><b>03</b> Meeting overload <i>2×</i></p></div></div></BrowserPreview>
}

export function RetroBoardPreview3() {
  return <BrowserPreview kind="retroboard"><div className="project-ui-heading"><div><small>SESSION SUMMARY · 12 JUN</small><strong>What the team agreed</strong></div><span className="project-ui-total-votes">TOP VOTED</span></div><div className="retro-summary-list"><article><span className="project-ui-votes">♥ 12</span><div><strong>Bring QA into sprint planning</strong><small>Action item · improve handoff</small></div><label>Owner <b>Maya K.</b></label><label>Due <b>18 Jun</b></label></article><article><span className="project-ui-votes">♥ 9</span><div><strong>Keep scope stable after kickoff</strong><small>Team agreement · sprint 19</small></div><label>Owner <b>Arun R.</b></label><label>Due <b>20 Jun</b></label></article><article><span className="project-ui-votes">♥ 7</span><div><strong>Write release notes together</strong><small>Action item · every release</small></div><label>Owner <b>Leo S.</b></label><label>Due <b>24 Jun</b></label></article></div></BrowserPreview>
}

export function ProcureSensePreview1() {
  return <BrowserPreview kind="procuresense"><div className="project-ui-heading"><div><small>SUPPLY CHAIN INTELLIGENCE</small><strong>Procurement overview</strong></div><span className="project-ui-date">Q2 · 2026</span></div><div className="project-ui-metrics four"><Metric label="TOTAL SUPPLIERS" value="128" note="+8 this month"/><Metric label="HIGH RISK" value="07" note="2 need review"/><Metric label="AVG. DELAY" value="2.4d" note="−0.6 days"/><Metric label="COST SAVED" value="$42.8k" note="this quarter"/></div><div className="procure-charts"><div className="project-ui-chart-card"><small>SUPPLIER PERFORMANCE</small><MiniBars values={[48, 72, 58, 88, 67, 94, 76]} labels={['A','B','C','D','E','F','G']}/></div><div className="project-ui-chart-card risk-chart"><small>RISK DISTRIBUTION</small><div className="risk-donut"><b>128<small>suppliers</small></b></div><p><i /> Low 72% <i /> Medium 22% <i /> High 6%</p></div></div></BrowserPreview>
}

export function ProcureSensePreview2() {
  return <BrowserPreview kind="procuresense"><div className="project-ui-heading"><div><small>RISK MONITORING</small><strong>Supplier risk register</strong></div><span className="project-ui-search">⌕ &nbsp; Search suppliers</span></div><TinyTable headers={['SUPPLIER', 'RISK SCORE', 'DELAY PROB.', 'STATUS']} rows={[
    ['Northstar Components', '18 / 100', '08%', 'Low'], ['Meridian Supply Co.', '32 / 100', '14%', 'Low'], ['Apex Industrial', '67 / 100', '42%', 'Medium'], ['Vertex Materials', '84 / 100', '71%', 'High'], ['Pioneer Logistics', '48 / 100', '29%', 'Medium'],
  ]}/><div className="project-ui-table-foot">Showing 5 of 128 suppliers <span>Updated 10 min ago</span></div></BrowserPreview>
}

export function ProcureSensePreview3() {
  return <BrowserPreview kind="procuresense"><div className="project-ui-heading"><div><small>SMART MATCH · 3 RECOMMENDATIONS</small><strong>Recommended suppliers</strong></div><span className="project-ui-date">Based on your order</span></div><div className="procure-recommendations">{[
    ['01', 'Northstar Components', '96%', 'Low risk · 3 day lead time', '$18.40 / unit'], ['02', 'Meridian Supply Co.', '91%', 'Low risk · 5 day lead time', '$17.95 / unit'], ['03', 'Apex Industrial', '84%', 'Medium risk · 4 day lead time', '$16.80 / unit'],
  ].map(([rank, name, match, note, cost]) => <article key={rank}><span className="project-ui-rank">{rank}</span><div><strong>{name}</strong><small>{note}</small></div><b>{match}<small> match</small></b><span className="project-ui-rec-cost">{cost}</span></article>)}</div></BrowserPreview>
}

export function EmiManagementPreview1() {
  return <BrowserPreview kind="emi"><div className="project-ui-heading"><div><small>LOAN PORTFOLIO · JUNE 2026</small><strong>Repayment overview</strong></div><span className="project-ui-date">This month⌄</span></div><div className="project-ui-metrics four"><Metric label="ACTIVE LOANS" value="08" note="Across 3 customers"/><Metric label="OUTSTANDING" value="₹4.82L" note="Total balance"/><Metric label="EMI DUE THIS MONTH" value="₹18,450" note="4 installments"/><Metric label="OVERDUE" value="01" note="Needs attention"/></div><div className="emi-dashboard-bottom"><div className="project-ui-chart-card"><div className="project-ui-chart-legend"><small>MONTHLY COLLECTIONS</small><b>₹1.24L <i>+8.2%</i></b></div><MiniLineChart/><div className="project-ui-chart-labels"><small>JAN</small><small>FEB</small><small>MAR</small><small>APR</small><small>MAY</small><small>JUN</small></div></div><div className="emi-upcoming"><div className="project-ui-chart-legend"><small>UPCOMING EMIs</small><small>VIEW ALL →</small></div><p><b>AK</b><span>Ananya Krishnan<small>Home loan · 18 Jun</small></span><strong>₹6,200</strong></p><p><b>RV</b><span>Rahul Varma<small>Education loan · 24 Jun</small></span><strong>₹8,750</strong></p><p><b>PM</b><span>Priya Menon<small>Vehicle loan · 28 Jun</small></span><strong>₹3,500</strong></p></div></div></BrowserPreview>
}

export function EmiManagementPreview2() {
  return <BrowserPreview kind="emi"><div className="project-ui-heading"><div><small>PAYMENT PLANNER</small><strong>EMI calculator</strong></div><span className="project-ui-date">New calculation</span></div><div className="emi-calculator-layout"><div className="emi-calc-fields"><label>LOAN AMOUNT<span>₹ 5,00,000</span><i><b style={{ width: '68%' }}/></i></label><label>INTEREST RATE<span>10.5% <small>per annum</small></span><i><b style={{ width: '54%' }}/></i></label><label>LOAN TENURE<span>48 <small>months</small></span><i><b style={{ width: '62%' }}/></i></label><div className="project-ui-mock-button">Calculate EMI <span>↗</span></div></div><div className="emi-result-card"><small>YOUR MONTHLY PAYMENT</small><strong>₹12,450</strong><span>for 48 months</span><MiniDonut left="72%" right="28%"/><p><i /> Principal <b>₹5,00,000</b></p><p><i /> Interest <b>₹97,600</b></p></div></div></BrowserPreview>
}

export function EmiManagementPreview3() {
  return <BrowserPreview kind="emi"><div className="project-ui-heading"><div><small>HOME LOAN · LOAN ID HL-2048</small><strong>Repayment schedule</strong></div><span className="project-ui-date">Export schedule ↓</span></div><TinyTable headers={['MONTH', 'EMI', 'PRINCIPAL', 'INTEREST', 'BALANCE', 'STATUS']} rows={[
    ['Jan 2026', '₹12,450', '₹8,075', '₹4,375', '₹4,91,925', 'Paid'], ['Feb 2026', '₹12,450', '₹8,145', '₹4,305', '₹4,83,780', 'Paid'], ['Mar 2026', '₹12,450', '₹8,216', '₹4,234', '₹4,75,564', 'Paid'], ['Apr 2026', '₹12,450', '₹8,288', '₹4,162', '₹4,67,276', 'Pending'], ['May 2026', '₹12,450', '₹8,360', '₹4,090', '₹4,58,916', 'Overdue'],
  ]}/><div className="project-ui-table-foot">Showing installments 1–5 of 48 <span>Next due 18 Jun 2026</span></div></BrowserPreview>
}

export const PROJECT_PREVIEW_COMPONENTS = {
  retroboard: [RetroBoardPreview1, RetroBoardPreview2, RetroBoardPreview3],
  procuresense: [ProcureSensePreview1, ProcureSensePreview2, ProcureSensePreview3],
  emi: [EmiManagementPreview1, EmiManagementPreview2, EmiManagementPreview3],
} satisfies Record<PreviewKind, ComponentType[]>

export type ProjectPreviewKind = PreviewKind
