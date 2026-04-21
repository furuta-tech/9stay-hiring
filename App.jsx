import { useState, useCallback } from "react";

const OWN_POSITIONS = [
  {
    id: 1, name: "戸建て民泊 開業アシスタント", type: "正社員", area: "東京",
    location: "品川本社", salary: "月給 ¥280,000〜", salaryMin: 280000, salaryMax: 336000,
    hours: "10:00〜19:00（実働8時間）", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "民泊 運営 開業 ホテル スタッフ"
  },
  {
    id: 2, name: "戸建て民泊 運用アシスタント", type: "パート", area: "東京",
    location: "品川本社", salary: "時給 ¥1,300〜¥1,700", salaryMin: 1300, salaryMax: 1700,
    hours: "シフト制（週4日〜）", holidays: "シフト制",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "民泊 運営 アルバイト パート"
  },
  {
    id: 3, name: "バックオフィス担当（責任者候補）", type: "正社員", area: "東京",
    location: "品川本社", salary: "月給 ¥300,000〜（想定）", salaryMin: 300000, salaryMax: 400000,
    hours: "10:00〜19:00", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給、社会保険完備", searchKeywords: "バックオフィス 総務 管理部門 責任者"
  },
  {
    id: 4, name: "経理", type: "パート", area: "東京",
    location: "品川本社", salary: "時給 ¥1,500", salaryMin: 1500, salaryMax: 1500,
    hours: "シフト制（週4日）", holidays: "完全週休2日制",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "経理 アルバイト パート 簿記"
  },
  {
    id: 5, name: "APTホテル 開業担当", type: "正社員", area: "東京",
    location: "本社", salary: "月給 ¥280,000〜（想定）", salaryMin: 280000, salaryMax: 350000,
    hours: "10:00〜19:00", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給、社会保険完備", searchKeywords: "ホテル 開業 立ち上げ 運営"
  },
  {
    id: 6, name: "ホテル事業 運営統括", type: "正社員", area: "東京",
    location: "本社", salary: "年俸 ¥4,000,000〜¥9,000,000", salaryMin: 333000, salaryMax: 750000,
    hours: "10:00〜19:00（実働8時間）", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給、社会保険完備、ホテル優待", searchKeywords: "ホテル 運営統括 ディレクター マネージャー"
  },
  {
    id: 7, name: "支配人候補", type: "正社員", area: "福井",
    location: "テクノポート福井", salary: "月給 ¥350,000〜¥520,000", salaryMin: 350000, salaryMax: 520000,
    hours: "実働8時間/日、シフト制", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "ホテル 支配人 総支配人 マネージャー"
  },
  {
    id: 8, name: "フロント（テクノポート福井）", type: "正社員", area: "福井",
    location: "テクノポート福井", salary: "月給 ¥280,000〜", salaryMin: 280000, salaryMax: 280000,
    hours: "実働8時間/日、シフト制", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "ホテル フロント 受付 接客"
  },
  {
    id: 9, name: "フロント（フレアール和泉）", type: "正社員", area: "福井",
    location: "フレアール和泉", salary: "月給 ¥220,000〜", salaryMin: 220000, salaryMax: 220000,
    hours: "実働8時間/日、シフト制", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "ホテル フロント 受付 接客"
  },
  {
    id: 10, name: "プレイングマネージャー", type: "正社員", area: "福井",
    location: "福井駅前", salary: "月給 ¥300,000〜", salaryMin: 300000, salaryMax: 300000,
    hours: "実働8時間/日、シフト制", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給（月3万円）、社会保険完備", searchKeywords: "ホテル マネージャー 店長 運営"
  },
  {
    id: 11, name: "キッチン（スーシェフ）", type: "正社員", area: "福井",
    location: "テクノポート福井", salary: "月給 ¥250,000〜（想定）", salaryMin: 250000, salaryMax: 300000,
    hours: "実働8時間/日、シフト制", holidays: "完全週休2日制、年間休日115日",
    benefits: "交通費支給、社会保険完備", searchKeywords: "キッチン 調理 シェフ ホテル レストラン"
  },
];

const AREA_MAP = { "東京": "東京都", "福井": "福井県" };

function StatusBadge({ status }) {
  const colors = {
    "優位": { bg: "#0d3320", text: "#34d399", border: "#166534" },
    "同等": { bg: "#1a1a2e", text: "#94a3b8", border: "#334155" },
    "劣位": { bg: "#3b1019", text: "#fb7185", border: "#6b1c2a" },
    "要確認": { bg: "#2a1f00", text: "#fbbf24", border: "#6b5300" },
  };
  const c = colors[status] || colors["要確認"];
  return (
    <span style={{
      padding: "2px 10px", borderRadius: 4, fontSize: 11, fontWeight: 700,
      background: c.bg, color: c.text, border: `1px solid ${c.border}`, letterSpacing: 0.5,
    }}>{status}</span>
  );
}

function ComparisonCard({ label, ownValue, marketValue, status, icon }) {
  return (
    <div style={{
      background: "#111827", borderRadius: 8, padding: "14px 16px",
      border: "1px solid #1e293b", flex: "1 1 180px", minWidth: 180,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600, letterSpacing: 0.5 }}>{icon} {label}</span>
        <StatusBadge status={status} />
      </div>
      <div style={{ fontSize: 12, color: "#e2e8f0", marginBottom: 4 }}>
        <span style={{ color: "#60a5fa", fontWeight: 600 }}>自社:</span> {ownValue}
      </div>
      <div style={{ fontSize: 12, color: "#94a3b8" }}>
        <span style={{ color: "#a78bfa", fontWeight: 600 }}>市場:</span> {marketValue}
      </div>
    </div>
  );
}

function PositionAnalysis({ position, analysis, isLoading }) {
  if (isLoading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <div className="spinner" />
        <div style={{ color: "#64748b", fontSize: 13, marginTop: 16 }}>
          {position.name} の競合求人を分析中...
        </div>
      </div>
    );
  }
  if (!analysis) return null;
  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <ComparisonCard label="給与水準" ownValue={position.salary} marketValue={analysis.marketSalary} status={analysis.salaryStatus} icon="💰" />
        <ComparisonCard label="勤務時間" ownValue={position.hours} marketValue={analysis.marketHours} status={analysis.hoursStatus} icon="⏰" />
        <ComparisonCard label="休日・休暇" ownValue={position.holidays} marketValue={analysis.marketHolidays} status={analysis.holidaysStatus} icon="📅" />
        <ComparisonCard label="福利厚生" ownValue={position.benefits} marketValue={analysis.marketBenefits} status={analysis.benefitsStatus} icon="🎁" />
      </div>
      <div style={{ background: "#0c1425", borderRadius: 8, padding: 16, border: "1px solid #1e3a5f", marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#60a5fa", marginBottom: 8 }}>📊 総合評価</div>
        <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{analysis.summary}</div>
      </div>
      {analysis.competitors?.length > 0 && (
        <div style={{ background: "#111827", borderRadius: 8, padding: 16, border: "1px solid #1e293b" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#a78bfa", marginBottom: 10 }}>🔍 比較対象の主な競合求人</div>
          {analysis.competitors.map((comp, i) => (
            <div key={i} style={{ padding: "8px 12px", marginBottom: 6, background: "#1a1f2e", borderRadius: 6, borderLeft: "3px solid #4f46e5" }}>
              <div style={{ fontSize: 12, color: "#e2e8f0", fontWeight: 600 }}>{comp.company}</div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{comp.detail}</div>
            </div>
          ))}
        </div>
      )}
      {analysis.recommendations?.length > 0 && (
        <div style={{ background: "#0f1a12", borderRadius: 8, padding: 16, border: "1px solid #166534", marginTop: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#34d399", marginBottom: 10 }}>💡 改善提案</div>
          {analysis.recommendations.map((rec, i) => (
            <div key={i} style={{ fontSize: 12, color: "#a7f3d0", marginBottom: 6, paddingLeft: 12, borderLeft: "2px solid #166534", lineHeight: 1.6 }}>{rec}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function ApiKeyScreen({ onSubmit }) {
  const [key, setKey] = useState("");
  return (
    <div style={{
      minHeight: "100vh", background: "#0a0e1a", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Noto Sans JP', sans-serif",
    }}>
      <div style={{ background: "#111827", borderRadius: 12, padding: 40, border: "1px solid #1e293b", maxWidth: 460, width: "90%" }}>
        <h1 style={{
          fontSize: 20, fontWeight: 800, margin: "0 0 8px", textAlign: "center",
          background: "linear-gradient(135deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>9STAY 採用競合分析</h1>
        <p style={{ fontSize: 12, color: "#64748b", textAlign: "center", margin: "0 0 24px" }}>
          AI分析を利用するためにAPIキーを入力してください
        </p>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, display: "block", marginBottom: 6 }}>
            Anthropic API Key
          </label>
          <input
            type="password"
            value={key}
            onChange={e => setKey(e.target.value)}
            placeholder="sk-ant-..."
            style={{
              width: "100%", padding: "10px 14px", borderRadius: 6, border: "1px solid #334155",
              background: "#0a0e1a", color: "#e2e8f0", fontSize: 14, boxSizing: "border-box",
              outline: "none",
            }}
            onFocus={e => e.target.style.borderColor = "#4f46e5"}
            onBlur={e => e.target.style.borderColor = "#334155"}
          />
        </div>
        <button
          onClick={() => key.startsWith("sk-") && onSubmit(key)}
          disabled={!key.startsWith("sk-")}
          style={{
            width: "100%", padding: "10px 0", borderRadius: 6, border: "none", cursor: key.startsWith("sk-") ? "pointer" : "not-allowed",
            background: key.startsWith("sk-") ? "linear-gradient(135deg, #4f46e5, #7c3aed)" : "#1e293b",
            color: "#fff", fontSize: 14, fontWeight: 700,
          }}
        >ダッシュボードを開く</button>
        <div style={{ fontSize: 10, color: "#475569", textAlign: "center", marginTop: 16, lineHeight: 1.6 }}>
          ※ キーはブラウザのメモリにのみ保持されます<br />
          ※ ページを閉じると消去されます（サーバーには送信されません）<br />
          ※ キーの取得は <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener" style={{ color: "#60a5fa" }}>console.anthropic.com</a> から
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [apiKey, setApiKey] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [analysis, setAnalysis] = useState({});
  const [loading, setLoading] = useState({});
  const [filterArea, setFilterArea] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [lastUpdated, setLastUpdated] = useState({});
  const [batchLoading, setBatchLoading] = useState(false);

  const filteredPositions = OWN_POSITIONS.filter(p => {
    if (filterArea !== "all" && p.area !== filterArea) return false;
    if (filterType !== "all" && p.type !== filterType) return false;
    return true;
  });

  const analyzePosition = useCallback(async (position) => {
    if (!apiKey) return;
    setLoading(prev => ({ ...prev, [position.id]: true }));
    try {
      const areaLabel = AREA_MAP[position.area] || position.area;
      const prompt = `あなたは日本の採用市場に詳しいHRアナリストです。以下の自社求人について、Indeedなどの求人サイトでの競合求人と比較分析してください。

【自社求人情報】
- ポジション: ${position.name}
- 雇用形態: ${position.type}
- 勤務地: ${position.location}（${areaLabel}）
- 給与: ${position.salary}
- 勤務時間: ${position.hours}
- 休日: ${position.holidays}
- 福利厚生: ${position.benefits}
- 検索キーワード: ${position.searchKeywords}

以下のJSON形式のみで回答してください。他のテキストは一切不要です:
{
  "marketSalary": "市場相場の給与レンジ（具体的な金額）",
  "salaryStatus": "優位 or 同等 or 劣位 のいずれか",
  "marketHours": "市場の一般的な勤務時間",
  "hoursStatus": "優位 or 同等 or 劣位 のいずれか",
  "marketHolidays": "市場の一般的な休日条件",
  "holidaysStatus": "優位 or 同等 or 劣位 のいずれか",
  "marketBenefits": "市場で一般的な福利厚生",
  "benefitsStatus": "優位 or 同等 or 劣位 のいずれか",
  "summary": "総合的な競争力評価（3-4文）",
  "competitors": [
    {"company": "競合企業/求人例1", "detail": "条件の要約"},
    {"company": "競合企業/求人例2", "detail": "条件の要約"},
    {"company": "競合企業/求人例3", "detail": "条件の要約"}
  ],
  "recommendations": ["改善提案1","改善提案2","改善提案3"]
}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const textBlocks = data.content?.filter(b => b.type === "text").map(b => b.text).join("") || "";
      const jsonMatch = textBlocks.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setAnalysis(prev => ({ ...prev, [position.id]: parsed }));
        setLastUpdated(prev => ({ ...prev, [position.id]: new Date().toLocaleString("ja-JP") }));
      }
    } catch (err) {
      console.error("Analysis failed:", err);
      setAnalysis(prev => ({
        ...prev,
        [position.id]: {
          marketSalary: "取得エラー", salaryStatus: "要確認",
          marketHours: "取得エラー", hoursStatus: "要確認",
          marketHolidays: "取得エラー", holidaysStatus: "要確認",
          marketBenefits: "取得エラー", benefitsStatus: "要確認",
          summary: `エラー: ${err.message}。APIキーとネットワーク接続を確認してください。`,
          competitors: [], recommendations: [],
        },
      }));
    } finally {
      setLoading(prev => ({ ...prev, [position.id]: false }));
    }
  }, [apiKey]);

  const runBatchAnalysis = useCallback(async () => {
    setBatchLoading(true);
    for (const pos of filteredPositions) {
      if (analysis[pos.id]) continue;
      await analyzePosition(pos);
      await new Promise(r => setTimeout(r, 1500));
    }
    setBatchLoading(false);
  }, [filteredPositions, analysis, analyzePosition]);

  if (!apiKey) return <ApiKeyScreen onSubmit={setApiKey} />;

  const overallStats = {
    total: OWN_POSITIONS.length,
    analyzed: Object.keys(analysis).length,
    superior: Object.values(analysis).filter(a => a.salaryStatus === "優位").length,
    equal: Object.values(analysis).filter(a => a.salaryStatus === "同等").length,
    inferior: Object.values(analysis).filter(a => a.salaryStatus === "劣位").length,
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0e1a", color: "#e2e8f0",
      fontFamily: "'Noto Sans JP', 'SF Pro Display', -apple-system, sans-serif",
    }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .spinner { width: 36px; height: 36px; border: 3px solid #1e293b; border-top-color: #60a5fa; border-radius: 50%; margin: 0 auto; animation: spin 0.8s linear infinite; }
        button:hover { filter: brightness(1.1); }
        * { box-sizing: border-box; }
      `}</style>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
        <header style={{ padding: "28px 0 20px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{
                fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: -0.5,
                background: "linear-gradient(135deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>採用競合分析ダッシュボード</h1>
              <p style={{ fontSize: 12, color: "#64748b", margin: "4px 0 0" }}>9STAY × Indeed 競合求人 条件比較・モニタリング</p>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <button onClick={runBatchAnalysis} disabled={batchLoading} style={{
                padding: "8px 18px", borderRadius: 6, border: "none", cursor: batchLoading ? "not-allowed" : "pointer",
                background: batchLoading ? "#1e293b" : "linear-gradient(135deg, #4f46e5, #7c3aed)",
                color: "#fff", fontSize: 12, fontWeight: 700, opacity: batchLoading ? 0.6 : 1,
              }}>{batchLoading ? "⏳ 分析中..." : "🔄 未分析を一括取得"}</button>
              <button onClick={() => { setApiKey(""); setAnalysis({}); }} style={{
                padding: "8px 14px", borderRadius: 6, border: "1px solid #334155",
                background: "transparent", color: "#94a3b8", fontSize: 11, cursor: "pointer",
              }}>🔑 キー変更</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 18, flexWrap: "wrap" }}>
            {[
              { label: "対象ポジション", value: overallStats.total, color: "#60a5fa" },
              { label: "分析済み", value: overallStats.analyzed, color: "#a78bfa" },
              { label: "給与優位", value: overallStats.superior, color: "#34d399" },
              { label: "給与同等", value: overallStats.equal, color: "#94a3b8" },
              { label: "給与劣位", value: overallStats.inferior, color: "#fb7185" },
            ].map(kpi => (
              <div key={kpi.label} style={{
                background: "#111827", borderRadius: 8, padding: "10px 16px",
                border: "1px solid #1e293b", minWidth: 100, textAlign: "center", flex: "1 1 100px",
              }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
                <div style={{ fontSize: 10, color: "#64748b", fontWeight: 600 }}>{kpi.label}</div>
              </div>
            ))}
          </div>
        </header>
        <div style={{ display: "flex", gap: 10, padding: "14px 0", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>絞り込み:</span>
          {["all", "東京", "福井"].map(area => (
            <button key={area} onClick={() => setFilterArea(area)} style={{
              padding: "5px 14px", borderRadius: 20, border: "1px solid",
              borderColor: filterArea === area ? "#4f46e5" : "#1e293b",
              background: filterArea === area ? "#1e1b4b" : "transparent",
              color: filterArea === area ? "#a78bfa" : "#64748b", fontSize: 11, fontWeight: 600, cursor: "pointer",
            }}>{area === "all" ? "全エリア" : area}</button>
          ))}
          <span style={{ color: "#1e293b" }}>|</span>
          {["all", "正社員", "パート"].map(type => (
            <button key={type} onClick={() => setFilterType(type)} style={{
              padding: "5px 14px", borderRadius: 20, border: "1px solid",
              borderColor: filterType === type ? "#4f46e5" : "#1e293b",
              background: filterType === type ? "#1e1b4b" : "transparent",
              color: filterType === type ? "#a78bfa" : "#64748b", fontSize: 11, fontWeight: 600, cursor: "pointer",
            }}>{type === "all" ? "全雇用形態" : type}</button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 40 }}>
          {filteredPositions.map(pos => {
            const isSelected = selectedPosition?.id === pos.id;
            const hasAnalysis = !!analysis[pos.id];
            const salaryStatus = analysis[pos.id]?.salaryStatus;
            return (
              <div key={pos.id}>
                <div onClick={() => setSelectedPosition(isSelected ? null : pos)} style={{
                  padding: "14px 16px", borderRadius: isSelected ? "8px 8px 0 0" : 8, cursor: "pointer",
                  background: isSelected ? "#1e1b4b" : "#111827",
                  border: `1px solid ${isSelected ? "#4f46e5" : "#1e293b"}`,
                  borderBottom: isSelected ? "none" : undefined,
                  transition: "all 0.15s ease",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: isSelected ? "#c4b5fd" : "#e2e8f0" }}>{pos.name}</span>
                      <span style={{ fontSize: 10, padding: "1px 8px", borderRadius: 10, background: pos.area === "東京" ? "#172554" : "#1a2e05", color: pos.area === "東京" ? "#60a5fa" : "#84cc16", fontWeight: 600 }}>{pos.location}</span>
                      <span style={{ fontSize: 10, padding: "1px 8px", borderRadius: 10, background: "#1e1e1e", color: "#94a3b8" }}>{pos.type}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{pos.salary}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {hasAnalysis && <StatusBadge status={salaryStatus} />}
                    {!hasAnalysis && !loading[pos.id] && (
                      <button onClick={(e) => { e.stopPropagation(); analyzePosition(pos); setSelectedPosition(pos); }} style={{
                        padding: "5px 12px", borderRadius: 5, border: "1px solid #334155",
                        background: "transparent", color: "#60a5fa", fontSize: 11, cursor: "pointer", fontWeight: 600,
                      }}>分析する</button>
                    )}
                    {loading[pos.id] && <span style={{ fontSize: 11, color: "#64748b" }}>⏳</span>}
                    <span style={{ fontSize: 14, color: "#475569" }}>{isSelected ? "▲" : "▼"}</span>
                  </div>
                </div>
                {isSelected && (
                  <div style={{ background: "#0d1117", borderRadius: "0 0 8px 8px", border: "1px solid #1e293b", borderTop: "none", padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{lastUpdated[pos.id] ? `最終更新: ${lastUpdated[pos.id]}` : "未分析"}</div>
                      <button onClick={() => analyzePosition(pos)} disabled={loading[pos.id]} style={{
                        padding: "4px 12px", borderRadius: 5, border: "1px solid #334155",
                        background: "transparent", color: "#60a5fa", fontSize: 11, cursor: loading[pos.id] ? "not-allowed" : "pointer", fontWeight: 600,
                      }}>{loading[pos.id] ? "分析中..." : "🔄 再分析"}</button>
                    </div>
                    <PositionAnalysis position={pos} analysis={analysis[pos.id]} isLoading={loading[pos.id]} />
                    {!analysis[pos.id] && !loading[pos.id] && (
                      <div style={{ textAlign: "center", padding: 30 }}>
                        <div style={{ fontSize: 13, color: "#475569", marginBottom: 12 }}>「分析する」で競合求人との比較分析を開始</div>
                        <button onClick={() => analyzePosition(pos)} style={{
                          padding: "10px 28px", borderRadius: 6, border: "none",
                          background: "linear-gradient(135deg, #4f46e5, #7c3aed)", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer",
                        }}>🔍 競合分析を実行</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <footer style={{ padding: "16px 0", borderTop: "1px solid #1e293b", fontSize: 10, color: "#475569", textAlign: "center" }}>
          ※ 市場データはAI（Claude）による分析に基づく推定値です。正確な条件は各求人サイトでご確認ください。
        </footer>
      </div>
    </div>
  );
}
