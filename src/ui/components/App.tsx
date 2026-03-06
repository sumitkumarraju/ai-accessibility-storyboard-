import React, { useState } from "react";
import { runAudit, fetchReadingOrder } from "../services/sandboxService";
import { calculateAccessibilityScore } from "../services/scoringService";
import { AccessibilityScoreResult } from "../../models";
import { AnalysisResult } from "../../models/AccessibilityTypes";
import { Dashboard } from "./Dashboard";
import { ScreenReaderPreview } from "./ScreenReaderPreview";
import { ColorBlindSimulator } from "./ColorBlindSimulator";
import { FixSuggestions } from "./FixSuggestions";
import { generateSuggestions } from "../services/suggestionService";

type TabKey = "dashboard" | "screenreader" | "colorblind" | "fixes";

const TABS: { key: TabKey; label: string; icon: string }[] = [
    { key: "dashboard", label: "Dashboard", icon: "📊" },
    { key: "screenreader", label: "Screen Reader", icon: "🔊" },
    { key: "colorblind", label: "Color Blind", icon: "👁" },
    { key: "fixes", label: "AI Fixes", icon: "🔧" },
];

export default function App() {
    const [scoreData, setScoreData] = useState<AccessibilityScoreResult | null>(null);
    const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
    const [readingOrder, setReadingOrder] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<TabKey>("dashboard");

    async function handleRunAudit() {
        setLoading(true);
        setError(null);

        try {
            const auditResult = await runAudit();

            if (auditResult.success && auditResult.data) {
                const scoreResult = calculateAccessibilityScore(auditResult.data);
                setScoreData(scoreResult);
                setAnalysisData(auditResult.data);

                const roResult = await fetchReadingOrder(0);
                if (roResult.success) {
                    setReadingOrder(roResult.entries || []);
                }
            } else {
                setError(auditResult.error || "Analysis failed. Make sure your document has content.");
            }
        } catch (err: any) {
            setError(err.message || "Unexpected error during analysis.");
        }

        setLoading(false);
    }

    const allIssues = analysisData
        ? analysisData.pages.reduce<any[]>((acc, p) => acc.concat(p.issues), [])
        : [];

    return (
        <div className="app-container">

            <div className="header">
                <h1>AI Accessibility Storyboard</h1>
                <button onClick={handleRunAudit} disabled={loading}>
                    {loading ? "Analyzing..." : "Run Audit"}
                </button>
            </div>

            {/* Error State */}
            {error && <div className="error-banner">⚠️ {error}</div>}

            {/* Loading State */}
            {loading && (
                <div className="loading-container">
                    <div className="loading-spinner" />
                    <span className="loading-text">Scanning document for accessibility issues...</span>
                </div>
            )}

            {/* Empty State */}
            {!loading && !scoreData && !error && (
                <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <div className="empty-title">Ready to Analyze</div>
                    <div className="empty-subtitle">Click "Run Audit" to scan your document for accessibility issues</div>
                </div>
            )}

            {/* Results */}
            {!loading && scoreData && (
                <>
                    <div className="tab-nav">
                        {TABS.map(tab => (
                            <button
                                key={tab.key}
                                className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
                                onClick={() => setActiveTab(tab.key)}
                            >
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>

                    {activeTab === "dashboard" && <Dashboard score={scoreData} />}
                    {activeTab === "screenreader" && <ScreenReaderPreview entries={readingOrder} />}
                    {activeTab === "colorblind" && <ColorBlindSimulator issues={allIssues} />}
                    {activeTab === "fixes" && <FixSuggestions suggestions={generateSuggestions(allIssues)} issueCount={allIssues.length} />}
                </>
            )}

        </div>
    );
}
