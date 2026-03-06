import { AnalysisResult } from "../../models/AccessibilityTypes";
import { AccessibilityScoreResult, PageScore } from "../../models/ScoreModel";

const BASE_WEIGHTS: Record<string, number> = {
    MISSING_ALT_TEXT: 15,
    EMPTY_HEADING: 5,
    BROKEN_HIERARCHY: 12,
    LOW_CONTRAST: 20
};

const SEVERITY_MULTIPLIER: Record<string, number> = {
    Critical: 1.5,
    Warning: 1,
    Info: 0.5
};

const WCAG_MAP: Record<string, { level: "A" | "AA" | "AAA", criterion: string }> = {
    MISSING_ALT_TEXT: { level: "A", criterion: "1.1.1 Non-text Content" },
    LOW_CONTRAST: { level: "AA", criterion: "1.4.3 Contrast (Minimum)" },
    BROKEN_HIERARCHY: { level: "AA", criterion: "2.4.6 Headings and Labels" },
    EMPTY_HEADING: { level: "A", criterion: "4.1.2 Name, Role, Value" }
};

const MAX_PAGE_SCORE = 100;

export function calculateAccessibilityScore(
    analysis: AnalysisResult
): AccessibilityScoreResult {

    let totalCritical = 0;
    let totalWarnings = 0;
    const wcagBreakdown = { A: 0, AA: 0, AAA: 0 };

    const pageScores: PageScore[] = [];

    for (const page of analysis.pages) {

        let deduction = 0;
        let criticalCount = 0;
        let warningCount = 0;

        for (const issue of page.issues) {

            const wcag = WCAG_MAP[issue.type];
            if (wcag) {
                wcagBreakdown[wcag.level]++;
            }

            const baseWeight = BASE_WEIGHTS[issue.type] || 5;
            const severityFactor = SEVERITY_MULTIPLIER[issue.severity] || 1;

            deduction += baseWeight * severityFactor;

            if (issue.severity === "Critical") {
                criticalCount++;
                totalCritical++;
            } else if (issue.severity === "Warning") {
                warningCount++;
                totalWarnings++;
            }
        }

        const frequencyPenalty = 1 + (page.issues.length / 20);
        deduction = deduction * frequencyPenalty;

        const pageScore = Math.max(MAX_PAGE_SCORE - deduction, 0);

        pageScores.push({
            pageIndex: page.pageIndex,
            score: Math.round(pageScore),
            criticalIssues: criticalCount,
            warnings: warningCount
        });
    }

    const overallScore =
        pageScores.reduce((sum, p) => sum + p.score, 0) /
        (pageScores.length || 1);

    return {
        overallScore: Math.round(overallScore),
        grade: getGrade(overallScore),
        pageScores,
        totalCritical,
        totalWarnings,
        wcagBreakdown
    };
}

function getGrade(score: number): "A" | "B" | "C" | "D" | "F" {
    if (score >= 90) return "A";
    if (score >= 75) return "B";
    if (score >= 60) return "C";
    if (score >= 45) return "D";
    return "F";
}
