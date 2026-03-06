import React from "react";
import { FixSuggestion } from "../services/suggestionService";

interface FixSuggestionsProps {
    suggestions: FixSuggestion[];
    issueCount: number;
}

const PRIORITY_STYLES: Record<string, { bg: string; border: string; label: string }> = {
    high: { bg: "#fef2f2", border: "#dc2626", label: "High Priority" },
    medium: { bg: "#fffbeb", border: "#f59e0b", label: "Medium" },
    low: { bg: "#f0fdf4", border: "#10b981", label: "Low" },
};

export function FixSuggestions({ suggestions, issueCount }: FixSuggestionsProps) {
    if (suggestions.length === 0) {
        return (
            <div className="fix-panel">
                <h3>AI Fix Suggestions</h3>
                <div className="fix-empty">
                    <span className="fix-empty-icon">✅</span>
                    <p>No issues detected — great job!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fix-panel">
            <h3>AI Fix Suggestions</h3>
            <p className="fix-summary">
                {suggestions.length} recommendation{suggestions.length > 1 ? "s" : ""} based on {issueCount} detected issue{issueCount > 1 ? "s" : ""}
            </p>

            <div className="fix-list">
                {suggestions.map((s, i) => {
                    const style = PRIORITY_STYLES[s.priority];
                    return (
                        <div
                            key={i}
                            className="fix-card"
                            style={{ background: style.bg, borderLeft: `4px solid ${style.border}` }}
                        >
                            <div className="fix-card-header">
                                <span className="fix-priority-badge" style={{ background: style.border }}>
                                    {style.label}
                                </span>
                                <span className="fix-wcag-ref">{s.wcagRef}</span>
                            </div>
                            <h4 className="fix-title">{s.title}</h4>
                            <p className="fix-description">{s.description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
