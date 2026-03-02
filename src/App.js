import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ReferenceLine, ComposedChart
} from "recharts";

const C = {
  bg: "#0A0F1E",
  card: "#111827",
  cardBorder: "#1E2A3A",
  accent: "#00D4AA",
  accentSoft: "#00D4AA22",
  blue: "#3B82F6",
  blueSoft: "#3B82F622",
  purple: "#8B5CF6",
  gold: "#F59E0B",
  goldSoft: "#F59E0B22",
  red: "#EF4444",
  redSoft: "#EF444422",
  text: "#F1F5F9",
  muted: "#64748B",
  border: "#1E293B",
};

const monthlyData = [
  { month: "Jul", revenue: 84000, expenses: 61000, profit: 23000, cashflow: 18000 },
  { month: "Aug", revenue: 91000, expenses: 64000, profit: 27000, cashflow: 22000 },
  { month: "Sep", revenue: 78000, expenses: 59000, profit: 19000, cashflow: 14000 },
  { month: "Oct", revenue: 102000, expenses: 68000, profit: 34000, cashflow: 29000 },
  { month: "Nov", revenue: 115000, expenses: 72000, profit: 43000, cashflow: 38000 },
  { month: "Dec", revenue: 128000, expenses: 79000, profit: 49000, cashflow: 43000 },
  { month: "Jan", revenue: 109000, expenses: 75000, profit: 34000, cashflow: 28000 },
  { month: "Feb", revenue: 121000, expenses: 80000, profit: 41000, cashflow: 35000 },
  { month: "Mar", revenue: 134000, expenses: 84000, profit: 50000, cashflow: 44000 },
  { month: "Apr", revenue: 119000, expenses: 81000, profit: 38000, cashflow: 31000 },
  { month: "May", revenue: 141000, expenses: 88000, profit: 53000, cashflow: 47000 },
  { month: "Jun", revenue: 156000, expenses: 93000, profit: 63000, cashflow: 56000 },
];

const baseForecastData = [
  { month: "Apr", actual: 119000, forecast: null, low: null, high: null, type: "actual" },
  { month: "May", actual: 141000, forecast: null, low: null, high: null, type: "actual" },
  { month: "Jun", actual: 156000, forecast: null, low: null, high: null, type: "actual" },
  { month: "Jul", actual: null, forecast: 162000, low: 148000, high: 176000, type: "forecast" },
  { month: "Aug", actual: null, forecast: 171000, low: 153000, high: 189000, type: "forecast" },
  { month: "Sep", actual: null, forecast: 165000, low: 145000, high: 185000, type: "forecast" },
  { month: "Oct", actual: null, forecast: 178000, low: 155000, high: 201000, type: "forecast" },
  { month: "Nov", actual: null, forecast: 192000, low: 165000, high: 219000, type: "forecast" },
  { month: "Dec", actual: null, forecast: 208000, low: 178000, high: 238000, type: "forecast" },
];

const baseForecastProfit = [
  { month: "Apr", actual: 38000, forecast: null, low: null, high: null },
  { month: "May", actual: 53000, forecast: null, low: null, high: null },
  { month: "Jun", actual: 63000, forecast: null, low: null, high: null },
  { month: "Jul", actual: null, forecast: 67000, low: 58000, high: 76000 },
  { month: "Aug", actual: null, forecast: 72000, low: 61000, high: 83000 },
  { month: "Sep", actual: null, forecast: 68000, low: 56000, high: 80000 },
  { month: "Oct", actual: null, forecast: 76000, low: 62000, high: 90000 },
  { month: "Nov", actual: null, forecast: 83000, low: 67000, high: 99000 },
  { month: "Dec", actual: null, forecast: 92000, low: 74000, high: 110000 },
];

const expenseBreakdown = [
  { name: "Payroll", value: 42, color: "#3B82F6" },
  { name: "Operations", value: 24, color: "#00D4AA" },
  { name: "Marketing", value: 18, color: "#F59E0B" },
  { name: "Overhead", value: 16, color: "#8B5CF6" },
];

const kpis = [
  { label: "Total Revenue", value: "$1,378,000", change: "+18.4%", up: true, sub: "vs prior 12 months" },
  { label: "Net Profit", value: "$474,000", change: "+22.1%", up: true, sub: "vs prior 12 months" },
  { label: "Profit Margin", value: "34.4%", change: "+1.8pts", up: true, sub: "industry avg: 28%" },
  { label: "Cash Position", value: "$218,000", change: "-$12,000", up: false, sub: "available runway: 84 days" },
];

const healthMetrics = [
  { label: "Current Ratio", value: 2.4, max: 4, good: true, note: "Healthy (target >2)" },
  { label: "Gross Margin", value: 68, max: 100, good: true, note: "Strong at 68%" },
  { label: "Operating Margin", value: 34, max: 100, good: true, note: "Above industry avg" },
  { label: "A/R Days", value: 38, max: 90, good: true, note: "Target <45 days" },
  { label: "Burn Rate Risk", value: 22, max: 100, good: true, note: "Low risk" },
  { label: "Debt-to-Equity", value: 65, max: 100, good: false, note: "Monitor closely" },
];

const recentTransactions = [
  { desc: "Client Invoice #1042 — Acme Corp", amount: "+$24,500", type: "income", date: "Jun 28" },
  { desc: "Software Subscriptions — Annual Renewal", amount: "-$8,200", type: "expense", date: "Jun 26" },
  { desc: "Client Invoice #1041 — Pinnacle Ltd", amount: "+$18,750", type: "income", date: "Jun 24" },
  { desc: "Payroll — June Period", amount: "-$41,000", type: "expense", date: "Jun 22" },
  { desc: "Client Invoice #1040 — Horizon LLC", amount: "+$31,000", type: "income", date: "Jun 20" },
  { desc: "Office Lease — June", amount: "-$6,500", type: "expense", date: "Jun 15" },
];

const INITIAL_GOALS = [
  { id: 1, label: "Annual Revenue Target", current: 1378000, target: 1800000, unit: "$", category: "Revenue", dueDate: "Dec 2025", status: "on-track" },
  { id: 2, label: "Net Profit Goal", current: 474000, target: 600000, unit: "$", category: "Profit", dueDate: "Dec 2025", status: "on-track" },
  { id: 3, label: "Profit Margin Target", current: 34.4, target: 40, unit: "%", category: "Margin", dueDate: "Dec 2025", status: "behind" },
  { id: 4, label: "Cash Reserve Goal", current: 218000, target: 300000, unit: "$", category: "Cash", dueDate: "Sep 2025", status: "at-risk" },
  { id: 5, label: "Reduce A/R Days", current: 38, target: 30, unit: "days", category: "Operations", dueDate: "Aug 2025", status: "on-track", reverse: true },
  { id: 6, label: "New Client Revenue", current: 84000, target: 150000, unit: "$", category: "Revenue", dueDate: "Dec 2025", status: "behind" },
];

const statusConfig = {
  "on-track": { color: C.accent, bg: C.accentSoft, label: "On Track", icon: "✓" },
  "behind":   { color: C.red,    bg: C.redSoft,    label: "Behind",   icon: "↓" },
  "at-risk":  { color: C.gold,   bg: C.goldSoft,   label: "At Risk",  icon: "!" },
  "achieved": { color: C.blue,   bg: C.blueSoft,   label: "Achieved", icon: "★" },
};

const fmt  = (v) => `$${(v / 1000).toFixed(0)}k`;
const fmtM = (v) => v >= 1000000 ? `$${(v / 1000000).toFixed(2)}M` : fmt(v);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{ background: "#1E293B", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px" }}>
      <p style={{ color: "#94A3B8", fontSize: 12, marginBottom: 6 }}>{label}</p>
      {payload.filter(p => p.value !== null && p.value !== undefined).map((p, i) => (
        <p key={i} style={{ color: p.color || C.accent, fontSize: 13, fontWeight: 600, margin: "2px 0" }}>
          {p.name}: {typeof p.value === "number" && p.value > 1000 ? fmt(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

function GoalCard({ goal }) {
  const pct = goal.reverse
    ? Math.min(Math.round(((goal.target * 2 - goal.current) / goal.target) * 50), 100)
    : Math.min(Math.round((goal.current / goal.target) * 100), 100);
  const sc = statusConfig[goal.status];
  const formatVal = (v) => {
    if (goal.unit === "$") return fmtM(v);
    return `${v}${goal.unit}`;
  };
  return (
    <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 14, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${sc.color}88, ${sc.color}22)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{goal.label}</div>
          <div style={{ fontSize: 11, color: C.muted }}>
            <span style={{ padding: "1px 7px", borderRadius: 10, background: "#1E293B", marginRight: 6, fontSize: 10 }}>{goal.category}</span>
            Due {goal.dueDate}
          </div>
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, background: sc.bg, color: sc.color, whiteSpace: "nowrap" }}>
          {sc.icon} {sc.label}
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 22, fontWeight: 800 }}>{formatVal(goal.current)}</span>
        <span style={{ fontSize: 12, color: C.muted }}>of {formatVal(goal.target)}</span>
      </div>
      <div style={{ height: 8, background: "#1E293B", borderRadius: 4, marginBottom: 6 }}>
        <div style={{ height: "100%", borderRadius: 4, width: `${pct}%`, background: `linear-gradient(90deg, ${sc.color}, ${sc.color}99)`, transition: "width 0.8s cubic-bezier(0.34,1.56,0.64,1)" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, color: C.muted }}>
          {goal.reverse ? `${goal.current - goal.target} above target` : `${formatVal(goal.target - goal.current)} remaining`}
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color: sc.color }}>{pct}%</span>
      </div>
    </div>
  );
}

function AddGoalModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ label: "", current: "", target: "", unit: "$", category: "Revenue", dueDate: "Dec 2025", status: "on-track", reverse: false });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const inp = { width: "100%", background: "#0D1625", border: "1px solid #1E293B", borderRadius: 8, padding: "8px 12px", color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" };
  const lbl = { fontSize: 12, color: C.muted, marginBottom: 5, display: "block" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "#00000088", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 16, padding: 28, width: 460, maxWidth: "95vw" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Add New Goal</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div style={{ gridColumn: "span 2" }}>
            <label style={lbl}>Goal Name</label>
            <input style={inp} placeholder="e.g. Annual Revenue Target" value={form.label} onChange={e => set("label", e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Current Value</label>
            <input style={inp} type="number" placeholder="0" value={form.current} onChange={e => set("current", e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Target Value</label>
            <input style={inp} type="number" placeholder="0" value={form.target} onChange={e => set("target", e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Unit</label>
            <select style={inp} value={form.unit} onChange={e => set("unit", e.target.value)}>
              <option value="$">$ (Dollar)</option>
              <option value="%">% (Percent)</option>
              <option value=" days"> Days</option>
              <option value="x">x (Ratio)</option>
            </select>
          </div>
          <div>
            <label style={lbl}>Category</label>
            <select style={inp} value={form.category} onChange={e => set("category", e.target.value)}>
              {["Revenue","Profit","Margin","Cash","Operations","Growth"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>Due Date</label>
            <input style={inp} placeholder="Dec 2025" value={form.dueDate} onChange={e => set("dueDate", e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Status</label>
            <select style={inp} value={form.status} onChange={e => set("status", e.target.value)}>
              <option value="on-track">On Track</option>
              <option value="behind">Behind</option>
              <option value="at-risk">At Risk</option>
              <option value="achieved">Achieved</option>
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, border: "1px solid #334155", background: "transparent", color: C.muted, cursor: "pointer" }}>Cancel</button>
          <button onClick={() => {
            if (!form.label || !form.current || !form.target) return;
            onAdd({ ...form, id: Date.now(), current: parseFloat(form.current), target: parseFloat(form.target) });
            onClose();
          }} style={{ padding: "9px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, border: "none", background: "linear-gradient(135deg, #00D4AA, #3B82F6)", color: "#fff", cursor: "pointer" }}>Add Goal</button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab]       = useState("overview");
  const [businessName, setBusinessName] = useState("Acme Corporation");
  const [editing, setEditing]           = useState(false);
  const [period, setPeriod]             = useState("12mo");
  const [goals, setGoals]               = useState(INITIAL_GOALS);
  const [showAddGoal, setShowAddGoal]   = useState(false);
  const [growthRate, setGrowthRate]     = useState(8);
  const [scenario, setScenario]         = useState("base");

  const tabs = ["overview", "cashflow", "expenses", "health", "goals", "forecast"];
  const sm   = { conservative: 0.72, base: 1, optimistic: 1.38 }[scenario];

  const applyScenario = (d) => ({
    ...d,
    forecast: d.forecast ? Math.round(d.forecast * (1 + (growthRate - 8) / 100) * sm) : null,
    low:      d.low      ? Math.round(d.low      * (1 + (growthRate - 8) / 100) * sm) : null,
    high:     d.high     ? Math.round(d.high     * (1 + (growthRate - 8) / 100) * sm) : null,
  });

  const forecastData   = baseForecastData.map(applyScenario);
  const forecastProfit = baseForecastProfit.map(applyScenario);

  const projectedH2Rev = forecastData.filter(d => d.type === "forecast").reduce((s, d) => s + (d.forecast || 0), 0);
  const projectedAnnualRev = projectedH2Rev + monthlyData.slice(0, 6).reduce((s, d) => s + d.revenue, 0);

  const onTrackCount = goals.filter(g => g.status === "on-track" || g.status === "achieved").length;

  const Card = ({ children, style = {} }) => (
    <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 14, padding: "22px", ...style }}>{children}</div>
  );

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: C.bg, minHeight: "100vh", color: C.text, paddingBottom: 40 }}>
      {showAddGoal && <AddGoalModal onAdd={g => setGoals(p => [...p, g])} onClose={() => setShowAddGoal(false)} />}

      {/* ── Header ── */}
      <div style={{ background: "linear-gradient(135deg,#0D1B2E,#0A0F1E)", borderBottom: "1px solid #1E293B", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#00D4AA,#3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800 }}>◈</div>
          <div>
            <div style={{ fontSize: 11, color: C.muted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>Financial Health Dashboard</div>
            {editing
              ? <input autoFocus value={businessName} onChange={e => setBusinessName(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={e => e.key === "Enter" && setEditing(false)} style={{ background: "transparent", border: "none", borderBottom: "1px solid #00D4AA", color: C.text, fontSize: 20, fontWeight: 700, outline: "none", width: 260 }} />
              : <div onClick={() => setEditing(true)} style={{ fontSize: 20, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>{businessName} <span style={{ fontSize: 12, color: C.muted }}>✏️</span></div>
            }
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 12, color: C.muted }}>Period:</div>
          {["3mo","6mo","12mo"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, border: "1px solid", borderColor: period === p ? C.accent : "#334155", background: period === p ? C.accentSoft : "transparent", color: period === p ? C.accent : C.muted, cursor: "pointer" }}>{p}</button>
          ))}
          <div style={{ marginLeft: 8, padding: "6px 14px", borderRadius: 20, background: "linear-gradient(135deg,#00D4AA,#3B82F6)", color: "#fff", fontSize: 12, fontWeight: 700 }}>📅 Jun 2025</div>
        </div>
      </div>

      {/* ── Nav ── */}
      <div style={{ padding: "0 32px", background: "#0D1625", borderBottom: "1px solid #1E293B", display: "flex", gap: 2, overflowX: "auto" }}>
        {tabs.map(t => {
          const label = t === "goals" ? `🎯 Goals (${onTrackCount}/${goals.length})` : t === "forecast" ? "📈 Forecast" : t.charAt(0).toUpperCase() + t.slice(1);
          return (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "14px 18px", fontSize: 13, fontWeight: 600, letterSpacing: 0.4, background: "transparent", border: "none", whiteSpace: "nowrap", borderBottom: activeTab === t ? `2px solid ${C.accent}` : "2px solid transparent", color: activeTab === t ? C.accent : C.muted, cursor: "pointer" }}>{label}</button>
          );
        })}
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 1400 }}>

        {/* ── KPI cards (always shown) ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 28 }}>
          {kpis.map(kpi => (
            <div key={kpi.label} style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 14, padding: "20px 22px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: kpi.up ? "linear-gradient(90deg,#00D4AA,#3B82F6)" : "linear-gradient(90deg,#EF4444,#F59E0B)" }} />
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 8, letterSpacing: 0.5 }}>{kpi.label}</div>
              <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1, marginBottom: 6 }}>{kpi.value}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: kpi.up ? C.accentSoft : C.redSoft, color: kpi.up ? C.accent : C.red }}>{kpi.up ? "▲" : "▼"} {kpi.change}</span>
                <span style={{ fontSize: 11, color: C.muted }}>{kpi.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ══════════════ OVERVIEW ══════════════ */}
        {activeTab === "overview" && (<>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 28 }}>
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div><div style={{ fontSize: 15, fontWeight: 700 }}>Revenue vs. Expenses</div><div style={{ fontSize: 12, color: C.muted }}>12-month trend</div></div>
                <div style={{ display: "flex", gap: 16, fontSize: 12 }}><span style={{ color: C.accent }}>● Revenue</span><span style={{ color: C.red }}>● Expenses</span><span style={{ color: C.blue }}>● Profit</span></div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00D4AA" stopOpacity={0.3}/><stop offset="95%" stopColor="#00D4AA" stopOpacity={0}/></linearGradient>
                    <linearGradient id="profG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B"/>
                  <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <YAxis tickFormatter={fmt} tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke={C.accent} fill="url(#revG)" strokeWidth={2} dot={false}/>
                  <Area type="monotone" dataKey="expenses" name="Expenses" stroke={C.red} fill="transparent" strokeWidth={2} strokeDasharray="4 2" dot={false}/>
                  <Area type="monotone" dataKey="profit" name="Profit" stroke={C.blue} fill="url(#profG)" strokeWidth={2} dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
            </Card>
            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Expense Breakdown</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 16 }}>Current period</div>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart><Pie data={expenseBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">{expenseBreakdown.map((e,i)=><Cell key={i} fill={e.color}/>)}</Pie><Tooltip formatter={v=>`${v}%`} contentStyle={{ background:"#1E293B", border:"none", borderRadius:8, fontSize:12 }}/></PieChart>
              </ResponsiveContainer>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
                {expenseBreakdown.map(e=>(
                  <div key={e.name} style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:e.color, flexShrink:0 }}/>
                    <span style={{ fontSize:12, color:C.muted }}>{e.name}</span>
                    <span style={{ fontSize:12, fontWeight:700, marginLeft:"auto" }}>{e.value}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Recent Transactions</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 18 }}>Latest activity</div>
              {recentTransactions.map((tx,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 12px", borderRadius:8, background: i%2===0?"#0D1625":"transparent" }}>
                  <div><div style={{ fontSize:12, fontWeight:600 }}>{tx.desc}</div><div style={{ fontSize:11, color:C.muted }}>{tx.date}</div></div>
                  <span style={{ fontSize:13, fontWeight:800, color: tx.type==="income"?C.accent:C.red }}>{tx.amount}</span>
                </div>
              ))}
            </Card>
            <Card>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Profit Margin Trend</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 18 }}>Month-over-month</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthlyData.map(m=>({...m, margin: Math.round((m.profit/m.revenue)*100)}))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B"/>
                  <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                  <YAxis tickFormatter={v=>`${v}%`} tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false} domain={[20,45]}/>
                  <Tooltip formatter={v=>`${v}%`} contentStyle={{ background:"#1E293B", border:"none", borderRadius:8, fontSize:12 }}/>
                  <Line type="monotone" dataKey="margin" name="Net Margin" stroke={C.gold} strokeWidth={3} dot={{ fill:C.gold, r:4 }}/>
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </>)}

        {/* ══════════════ CASHFLOW ══════════════ */}
        {activeTab === "cashflow" && (
          <Card>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div><div style={{ fontSize:15, fontWeight:700 }}>Monthly Cash Flow</div><div style={{ fontSize:12, color:C.muted }}>Operating cash generated each month</div></div>
              <div style={{ padding:"6px 14px", borderRadius:20, fontSize:12, fontWeight:700, background:C.accentSoft, color:C.accent }}>Avg: $33.8k / mo</div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false}/>
                <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tickFormatter={fmt} tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip content={<CustomTooltip/>}/>
                <Bar dataKey="cashflow" name="Cash Flow" radius={[4,4,0,0]}>{monthlyData.map((_,i)=><Cell key={i} fill={monthlyData[i].cashflow>35000?C.accent:C.blue}/>)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* ══════════════ EXPENSES ══════════════ */}
        {activeTab === "expenses" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <Card>
              <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Expense Categories</div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Allocation breakdown</div>
              {expenseBreakdown.map(e=>(
                <div key={e.name} style={{ marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}><span style={{ fontSize:13, fontWeight:600 }}>{e.name}</span><span style={{ fontSize:13, fontWeight:800, color:e.color }}>{e.value}%</span></div>
                  <div style={{ height:8, background:"#1E293B", borderRadius:4 }}><div style={{ height:"100%", borderRadius:4, width:`${e.value}%`, background:e.color }}/></div>
                </div>
              ))}
            </Card>
            <Card>
              <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Monthly Expense Trend</div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Total expenses over time</div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData} barSize={22}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false}/>
                  <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                  <YAxis tickFormatter={fmt} tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Bar dataKey="expenses" name="Expenses" fill={C.red} radius={[4,4,0,0]} opacity={0.8}/>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}

        {/* ══════════════ HEALTH ══════════════ */}
        {activeTab === "health" && (
          <Card>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Financial Health Indicators</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Key ratios and metrics at a glance</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:20 }}>
              {healthMetrics.map(m=>{
                const pct = Math.min((m.value/m.max)*100,100);
                return (
                  <div key={m.label}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                      <span style={{ fontSize:13, fontWeight:600 }}>{m.label}</span>
                      <span style={{ fontSize:13, fontWeight:800, color: m.good?C.accent:C.gold }}>{m.value}{m.max===100?"%":"x"}</span>
                    </div>
                    <div style={{ height:6, background:"#1E293B", borderRadius:3, marginBottom:6 }}>
                      <div style={{ height:"100%", borderRadius:3, width:`${pct}%`, background: m.good?"linear-gradient(90deg,#00D4AA,#3B82F6)":"linear-gradient(90deg,#F59E0B,#EF4444)" }}/>
                    </div>
                    <div style={{ fontSize:11, color: m.good?C.muted:C.gold }}>{m.note}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* ══════════════ GOALS ══════════════ */}
        {activeTab === "goals" && (<>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:24 }}>
            {[
              { label:"On Track", count: goals.filter(g=>g.status==="on-track").length,  color:C.accent, bg:C.accentSoft },
              { label:"Achieved", count: goals.filter(g=>g.status==="achieved").length,  color:C.blue,   bg:C.blueSoft   },
              { label:"At Risk",  count: goals.filter(g=>g.status==="at-risk").length,   color:C.gold,   bg:C.goldSoft   },
              { label:"Behind",   count: goals.filter(g=>g.status==="behind").length,    color:C.red,    bg:C.redSoft    },
            ].map(s=>(
              <div key={s.label} style={{ background:s.bg, border:`1px solid ${s.color}33`, borderRadius:12, padding:"16px 20px", display:"flex", alignItems:"center", gap:16 }}>
                <div style={{ fontSize:34, fontWeight:800, color:s.color }}>{s.count}</div>
                <div style={{ fontSize:13, color:s.color, fontWeight:600 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <div><div style={{ fontSize:15, fontWeight:700 }}>Business Goals Tracker</div><div style={{ fontSize:12, color:C.muted }}>Track progress toward your financial targets</div></div>
            <button onClick={() => setShowAddGoal(true)} style={{ padding:"9px 18px", borderRadius:10, fontSize:13, fontWeight:700, border:"none", background:"linear-gradient(135deg,#00D4AA,#3B82F6)", color:"#fff", cursor:"pointer" }}>+ Add Goal</button>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:16, marginBottom:28 }}>
            {goals.map(g => <GoalCard key={g.id} goal={g}/>)}
          </div>

          <Card>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Overall Goal Progress</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Completion rate across all active goals</div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {goals.map(g => {
                const pct = g.reverse
                  ? Math.min(Math.round(((g.target*2-g.current)/g.target)*50),100)
                  : Math.min(Math.round((g.current/g.target)*100),100);
                const sc = statusConfig[g.status];
                return (
                  <div key={g.id} style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:180, fontSize:12, fontWeight:600, flexShrink:0 }}>{g.label}</div>
                    <div style={{ flex:1, height:10, background:"#1E293B", borderRadius:5 }}>
                      <div style={{ height:"100%", borderRadius:5, width:`${pct}%`, background:`linear-gradient(90deg,${sc.color},${sc.color}88)` }}/>
                    </div>
                    <div style={{ width:44, fontSize:13, fontWeight:800, color:sc.color, textAlign:"right" }}>{pct}%</div>
                  </div>
                );
              })}
            </div>
          </Card>
        </>)}

        {/* ══════════════ FORECAST ══════════════ */}
        {activeTab === "forecast" && (<>
          {/* Controls */}
          <Card style={{ marginBottom:24, display:"flex", flexWrap:"wrap", gap:28, alignItems:"center" }}>
            <div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:8 }}>Growth Rate Assumption</div>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <input type="range" min={0} max={30} value={growthRate} onChange={e=>setGrowthRate(Number(e.target.value))} style={{ width:160, accentColor:C.accent }}/>
                <span style={{ fontSize:22, fontWeight:800, color:C.accent, minWidth:54 }}>{growthRate}%</span>
              </div>
            </div>
            <div style={{ width:1, height:44, background:C.border }}/>
            <div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:8 }}>Scenario</div>
              <div style={{ display:"flex", gap:8 }}>
                {[
                  { key:"conservative", color:C.gold,   bg:C.goldSoft   },
                  { key:"base",         color:C.blue,   bg:C.blueSoft   },
                  { key:"optimistic",   color:C.accent, bg:C.accentSoft },
                ].map(s=>(
                  <button key={s.key} onClick={()=>setScenario(s.key)} style={{ padding:"6px 14px", borderRadius:20, fontSize:12, fontWeight:600, border:"1px solid", textTransform:"capitalize", borderColor: scenario===s.key?s.color:"#334155", background: scenario===s.key?s.bg:"transparent", color: scenario===s.key?s.color:C.muted, cursor:"pointer" }}>{s.key}</button>
                ))}
              </div>
            </div>
            <div style={{ marginLeft:"auto", textAlign:"right" }}>
              <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>Projected Annual Revenue</div>
              <div style={{ fontSize:28, fontWeight:800, color:C.accent }}>{fmtM(projectedAnnualRev)}</div>
              <div style={{ fontSize:11, color:C.muted }}>Full-year forward estimate</div>
            </div>
          </Card>

          {/* Revenue forecast chart */}
          <Card style={{ marginBottom:24 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div><div style={{ fontSize:15, fontWeight:700 }}>Revenue Forecast</div><div style={{ fontSize:12, color:C.muted }}>Actuals + 6-month projection with confidence range</div></div>
              <div style={{ display:"flex", gap:16, fontSize:12 }}>
                <span style={{ color:C.accent }}>── Actual</span>
                <span style={{ color:C.blue }}>╌ Forecast</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={forecastData}>
                <defs>
                  <linearGradient id="rangeG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.18}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B"/>
                <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tickFormatter={fmt} tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip content={<CustomTooltip/>}/>
                <ReferenceLine x="Jun" stroke="#334155" strokeDasharray="4 2" label={{ value:"Today", fill:C.muted, fontSize:11 }}/>
                <Area type="monotone" dataKey="high" name="High Range"     stroke="transparent" fill="url(#rangeG)"/>
                <Area type="monotone" dataKey="low"  name="Low Range"      stroke="transparent" fill={C.bg}/>
                <Line type="monotone" dataKey="actual"   name="Actual Revenue"   stroke={C.accent} strokeWidth={3} dot={{ fill:C.accent, r:4 }} connectNulls={false}/>
                <Line type="monotone" dataKey="forecast" name="Forecast Revenue" stroke={C.blue}   strokeWidth={2} strokeDasharray="6 3" dot={{ fill:C.blue, r:4 }} connectNulls={false}/>
              </ComposedChart>
            </ResponsiveContainer>
          </Card>

          {/* Profit forecast chart */}
          <Card style={{ marginBottom:24 }}>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Profit Forecast</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>Projected net profit over the next 6 months</div>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={forecastProfit}>
                <defs>
                  <linearGradient id="profRG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#F59E0B" stopOpacity={0.18}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B"/>
                <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tickFormatter={fmt} tick={{ fill:C.muted, fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip content={<CustomTooltip/>}/>
                <ReferenceLine x="Jun" stroke="#334155" strokeDasharray="4 2"/>
                <Area type="monotone" dataKey="high" name="High Range" stroke="transparent" fill="url(#profRG)"/>
                <Area type="monotone" dataKey="low"  name="Low Range"  stroke="transparent" fill={C.bg}/>
                <Line type="monotone" dataKey="actual"   name="Actual Profit"   stroke={C.gold}   strokeWidth={3} dot={{ fill:C.gold,   r:4 }} connectNulls={false}/>
                <Line type="monotone" dataKey="forecast" name="Forecast Profit" stroke={C.purple} strokeWidth={2} strokeDasharray="6 3" dot={{ fill:C.purple, r:4 }} connectNulls={false}/>
              </ComposedChart>
            </ResponsiveContainer>
          </Card>

          {/* Summary table */}
          <Card>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>6-Month Forecast Summary</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:20 }}>
              {scenario.charAt(0).toUpperCase()+scenario.slice(1)} scenario · {growthRate}% growth rate assumption
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr>
                    {["Month","Forecast Revenue","Low Estimate","High Estimate","Est. Profit","MoM Change"].map(h=>(
                      <th key={h} style={{ padding:"10px 14px", textAlign:"left", color:C.muted, fontWeight:600, borderBottom:"1px solid #1E293B", fontSize:11, letterSpacing:0.5 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {forecastData.filter(d=>d.type==="forecast").map((d,i)=>{
                    const prev = i===0 ? 156000 : forecastData.filter(x=>x.type==="forecast")[i-1].forecast;
                    const mom  = Math.round(((d.forecast-prev)/prev)*100);
                    const estP = Math.round(d.forecast*0.36);
                    return (
                      <tr key={d.month} style={{ borderBottom:"1px solid #1E293B" }}>
                        <td style={{ padding:"12px 14px", fontWeight:700, color:C.accent }}>{d.month}</td>
                        <td style={{ padding:"12px 14px", fontWeight:700 }}>{fmt(d.forecast)}</td>
                        <td style={{ padding:"12px 14px", color:C.muted }}>{fmt(d.low)}</td>
                        <td style={{ padding:"12px 14px", color:C.muted }}>{fmt(d.high)}</td>
                        <td style={{ padding:"12px 14px", color:C.gold, fontWeight:600 }}>{fmt(estP)}</td>
                        <td style={{ padding:"12px 14px" }}>
                          <span style={{ color: mom>=0?C.accent:C.red, fontWeight:700 }}>{mom>=0?"▲":"▼"} {Math.abs(mom)}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr style={{ background:"#0D1625" }}>
                    <td style={{ padding:"12px 14px", fontWeight:800 }}>6-mo Total</td>
                    <td style={{ padding:"12px 14px", fontWeight:800, color:C.accent }}>{fmt(forecastData.filter(d=>d.type==="forecast").reduce((s,d)=>s+d.forecast,0))}</td>
                    <td colSpan={4} style={{ padding:"12px 14px", color:C.muted, fontSize:12 }}>Projected H2 revenue · {scenario} scenario</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </>)}

        {/* ── Footer ── */}
        <div style={{ marginTop:32, paddingTop:20, borderTop:"1px solid #1E293B", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
          <div style={{ fontSize:12, color:C.muted }}>Powered by <span style={{ color:C.accent, fontWeight:700 }}>Your Bookkeeping Co.</span> · Confidential Report</div>
          <div style={{ fontSize:12, color:C.muted }}>Data through June 30, 2025 · Generated {new Date().toLocaleDateString()}</div>
        </div>
      </div>
    </div>
  );
}
