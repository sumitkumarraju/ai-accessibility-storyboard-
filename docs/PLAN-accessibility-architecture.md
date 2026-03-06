# AI Accessibility Storyboard - Architecture & Project Plan

## 1️⃣ Architecture Overview (Adobe Model Compliant)

### 🔹 Iframe Runtime (UI Layer)
- **Environment**: React + TypeScript, Add-on UI SDK
- **Constraints**: Full browser APIs, Network allowed, OAuth allowed
- **Responsibilities**: UI rendering, Dashboard, Heatmaps, Custom AI calls, Reporting, Event triggers

### 🔹 Document Sandbox (Secure Analysis Engine)
- **Environment**: QuickJS, Express Document SDK
- **Constraints**: No DOM, No fetch, No setTimeout
- **Responsibilities**: Document traversal, Element classification, Structure mapping, Rule detection

---

## 2️⃣ High-Level System Flow

```mermaid
sequenceDiagram
    participant User
    participant UI as Iframe (React App)
    participant Sandbox as Document Sandbox (QuickJS)
    participant AI as External AI Services

    User->>UI: Clicks "Run Audit"
    UI->>Sandbox: runtime.apiProxy(getDocumentStructure)
    Sandbox-->>UI: Returns JSON Analysis
    UI->>UI: Score calculation & Rendering
    alt Optional AI Enhancement
        UI->>AI: Send structural data
        AI-->>UI: Return suggestions (Alt text, Flow)
    end
    UI->>User: Display Dashboard / Heatmap
```

---

## 3️⃣ Folder Structure (Production-Grade)

```text
ai-accessibility-storyboard/
├── src/
│   ├── index.html
│   ├── manifest.json
│   ├── models/                     # Shared types only
│   │   ├── AccessibilityTypes.ts
│   │   ├── AnalysisResult.ts
│   │   └── ScoreModel.ts
│   ├── sandbox/                    # Document sandbox runtime
│   │   ├── code.ts
│   │   ├── analyzers/
│   │   │   ├── documentAnalyzer.ts
│   │   │   ├── pageAnalyzer.ts
│   │   │   ├── textAnalyzer.ts
│   │   │   ├── imageAnalyzer.ts
│   │   │   ├── headingAnalyzer.ts
│   │   │   ├── contrastAnalyzer.ts
│   │   │   └── readingOrderAnalyzer.ts
│   │   └── utils/
│   │       └── elementClassifier.ts
│   ├── ui/                         # Iframe runtime
│   │   ├── index.tsx
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ScoreCard.tsx
│   │   │   ├── PageHeatmap.tsx
│   │   │   ├── IssuesPanel.tsx
│   │   │   ├── ScreenReaderPreview.tsx
│   │   │   ├── ColorBlindPreview.tsx
│   │   │   └── FixSuggestionsPanel.tsx
│   │   ├── services/
│   │   │   ├── sandboxService.ts
│   │   │   ├── scoringService.ts
│   │   │   ├── aiService.ts
│   │   │   └── reportService.ts
│   │   ├── state/
│   │   │   └── useAuditStore.ts
│   │   └── styles/
│   │       └── theme.css
├── webpack.config.js
└── package.json
```

---

## 4️⃣ Feature Implementation Roadmap

### 🔷 PHASE 1 — Core Document Intelligence (Sandbox Only)
- Document traversal & Page mapping
- Element boundary classification
- Text/Image/Heading/Reading order detection
- **Output:** Deterministic structured analysis JSON

### 🔷 PHASE 2 — Accessibility Scoring Engine (UI Runtime)
- Rule weighting (Alt=-15, Contrast=-20, etc.)
- JSON aggregation into actionable scores
- Initial Dashboard UI construction

### 🔷 PHASE 3 — Simulation Engine
- Screen Reader chronological playback
- Visual impairment overlays (Color blindness, Low vision)

### 🔷 PHASE 4 — AI Layer (UI Only)
- Secure calls to Firefly / Adobe AI for context generation
- Missing alt-text prediction
- Copy and sequence suggestions

### 🔷 PHASE 5 — One-Click Remediation
- Safe write-operations back to sandbox
- Try/Catch encapsulated recovery functions

---

## 5️⃣ Security & Compliance Checklist
- [x] No DOM/Fetch inside Sandbox
- [x] AI Execution bound entirely to UI runtime
- [x] Explicit user confirmation for generation application
- [x] Ephemeral payload mapping (No persistent PII)

## 6️⃣ Performance Strategy
- **Batch Processing**: Run single deep traversal, not multiple shallow loops
- **Data Minimization**: Map only necessary spatial/text data over IPC bridge
- **UI State Caching**: Preserve latest audit locally to reduce document polling
