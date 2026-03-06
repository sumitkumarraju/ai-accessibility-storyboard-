import React from "react";
import { AccessibilityScoreResult } from "../../models";

export function Dashboard({ score }: { score: AccessibilityScoreResult }) {
    return (
        <div className="dashboard">

            {/* SCORE CARD */}
            <div className="score-card">
                <span className="score-number">{score.overallScore}</span>
                <span className="grade-badge">Grade <strong>{score.grade}</strong></span>
            </div>

            {/* SUMMARY */}
            <div className="summary-grid">
                <div className="summary-card critical">
                    <span className="summary-label">Critical Issues</span>
                    <span className="summary-value">{score.totalCritical}</span>
                </div>
                <div className="summary-card warning">
                    <span className="summary-label">Warnings</span>
                    <span className="summary-value">{score.totalWarnings}</span>
                </div>
            </div>

            {/* WCAG VIOLATIONS */}
            <div className="data-section">
                <h3>WCAG Violations</h3>
                <div className="data-row">
                    <span>Level A</span>
                    <span className="data-value">{score.wcagBreakdown.A}</span>
                </div>
                <div className="data-row">
                    <span>Level AA</span>
                    <span className="data-value">{score.wcagBreakdown.AA}</span>
                </div>
                <div className="data-row">
                    <span>Level AAA</span>
                    <span className="data-value">{score.wcagBreakdown.AAA}</span>
                </div>
            </div>

            {/* PAGE SCORES */}
            <div className="data-section">
                <h3>Page Scores</h3>
                {score.pageScores.map((page: any) => (
                    <div key={page.pageIndex} className="data-row">
                        <span>Page {page.pageIndex + 1}</span>
                        <span className="data-value">{page.score}</span>
                    </div>
                ))}
            </div>

        </div>
    );
}
