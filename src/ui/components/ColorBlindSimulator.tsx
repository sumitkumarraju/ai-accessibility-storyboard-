import React, { useState } from "react";

type VisionMode = "normal" | "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";

const VISION_MODES: { key: VisionMode; label: string; description: string }[] = [
    { key: "normal", label: "Normal Vision", description: "Standard color perception" },
    { key: "protanopia", label: "Protanopia", description: "Red-blind (~1% of males)" },
    { key: "deuteranopia", label: "Deuteranopia", description: "Green-blind (~6% of males)" },
    { key: "tritanopia", label: "Tritanopia", description: "Blue-blind (rare)" },
    { key: "achromatopsia", label: "Achromatopsia", description: "Total color blindness (very rare)" },
];

const FILTER_MATRIX: Record<VisionMode, string> = {
    normal: "",
    protanopia: "0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0",
    deuteranopia: "0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0",
    tritanopia: "0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 0, 1, 0",
    achromatopsia: "0.299, 0.587, 0.114, 0, 0, 0.299, 0.587, 0.114, 0, 0, 0.299, 0.587, 0.114, 0, 0, 0, 0, 0, 1, 0",
};

interface ColorBlindSimulatorProps {
    issues: { type: string; description: string }[];
}

export function ColorBlindSimulator({ issues }: ColorBlindSimulatorProps) {
    const [mode, setMode] = useState<VisionMode>("normal");

    const contrastIssues = issues.filter(i => i.type === "LOW_CONTRAST");

    return (
        <div className="cb-simulator">
            <h3>Color Blind Simulation</h3>

            {/* Mode Selector */}
            <div className="cb-modes">
                {VISION_MODES.map(vm => (
                    <button
                        key={vm.key}
                        className={`cb-mode-btn ${mode === vm.key ? "active" : ""}`}
                        onClick={() => setMode(vm.key)}
                    >
                        {vm.label}
                    </button>
                ))}
            </div>

            {/* Preview Palette */}
            <div className="cb-preview">
                <svg width="100%" height="60" style={{ borderRadius: 8 }}>
                    <defs>
                        <filter id="cbFilter">
                            {mode !== "normal" && (
                                <feColorMatrix type="matrix" values={FILTER_MATRIX[mode]} />
                            )}
                        </filter>
                    </defs>
                    <g filter={mode !== "normal" ? "url(#cbFilter)" : undefined}>
                        <rect x="0" y="0" width="20%" height="60" fill="#DC2626" />
                        <rect x="20%" y="0" width="20%" height="60" fill="#F59E0B" />
                        <rect x="40%" y="0" width="20%" height="60" fill="#10B981" />
                        <rect x="60%" y="0" width="20%" height="60" fill="#2563EB" />
                        <rect x="80%" y="0" width="20%" height="60" fill="#7C3AED" />
                    </g>
                </svg>
            </div>

            {/* Description */}
            <p className="cb-description">
                {VISION_MODES.find(v => v.key === mode)?.description}
            </p>

            {/* Contrast Issues */}
            {contrastIssues.length > 0 && (
                <div className="cb-issues">
                    <h4>Contrast Issues ({contrastIssues.length})</h4>
                    {contrastIssues.map((issue, i) => (
                        <div key={i} className="cb-issue-item">{issue.description}</div>
                    ))}
                </div>
            )}

            {contrastIssues.length === 0 && (
                <p className="cb-pass">No contrast issues detected.</p>
            )}
        </div>
    );
}
