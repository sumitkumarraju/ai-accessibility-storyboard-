import { useState, useCallback } from "react";
import { AnalysisResult, AccessibilityScoreResult } from "../../models";

export function useAuditStore() {
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [score, setScore] = useState<AccessibilityScoreResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    return {
        result,
        score,
        isLoading,
        setResult,
        setScore,
        setIsLoading
    };
}
