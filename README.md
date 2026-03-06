# AI Accessibility Storyboard ♿🎨

**AI Accessibility Storyboard** is an intelligent Adobe Express Web Add-on designed to ensure that digital designs are inclusive and accessible to everyone. By analyzing document structure, components, and color choices, it detects accessibility violations, provides an overall accessibility score, and simulates how different users might perceive your design.

## 🚀 Key Features

*   **🔍 Deep Accessibility Analysis:** Scans your Adobe Express document for:
    *   **Color Contrast (WCAG 2.1):** Ensures text and interactive elements pass AA/AAA contrast ratios against their backgrounds.
    *   **Typography & Readability:** Checks font sizes, line heights, and proper heading structures (H1, H2, etc.).
    *   **Semantic Structure:** Analyzes reading order (Z-pattern, F-pattern) and visual grouping of elements.
*   **📊 Comprehensive Scoring System:** Provides a real-time accessibility health score along with visual heatmaps to pinpoint exact problem areas in the design.
*   **👁️ Simulation Modes:**
    *   **Color Blindness Simulators:** See your design through the eyes of users with Protanopia, Deuteranopia, Tritanopia, or Achromatopsia.
    *   **Screen Reader Preview:** Simulates how assistive technologies interpret and navigate your design.
*   **💡 AI-Assisted Fixes:** Offers intelligent, actionable suggestions and step-by-step guidance on how to fix identified issues, directly within the UI.

## 🛠️ Tech Stack

*   **Frameworks & Libraries:** [React 18](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
*   **UI Components:** Adobe Spectrum Web Components (`@swc-react`)
*   **Design Platform:** [Adobe Express Web Add-on SDK](https://developer.adobe.com/express/add-ons/docs/)
*   **State Management:** React Hooks/Custom Stores
*   **Bundler:** Webpack

## 📂 Project Structure

```text
ai-accessibility-storyboard/
├── src/
│   ├── sandbox/               # Document sandbox API (Express document interaction)
│   │   ├── analyzers/         # Contrast, Heading, Image, and Layout Analyzers
│   │   ├── utils/             # Element Classification utilities
│   │   └── code.ts            # Sandbox entry point
│   ├── ui/                    # React frontend application
│   │   ├── components/        # Dashboards, ScoreCards, Simulators, and Panes
│   │   ├── services/          # Core logic (Scoring, Suggestions, Reports)
│   │   ├── styles/            # CSS Modules / Theme definitions
│   │   ├── state/             # Zustand or context-based state management
│   │   └── index.tsx          # UI entry point
│   └── manifest.json          # Adobe Add-on configuration manifest
├── webpack.config.js          # Webpack build instructions
├── package.json               # Scripts and dependencies
└── tsconfig.json              # TypeScript configuration
```

## 🏎️ Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v16 or higher recommending v18+)
*   npm or yarn
*   An active [Adobe Developer Account](https://developer.adobe.com/)

### Installation

1.  **Clone this repository:**
    ```bash
    git clone https://github.com/sumitkumarraju/ai-accessibility-storyboard-.git
    cd ai-accessibility-storyboard
    ```

2.  **Install project dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Development Server

1.  Ensure you have your local SSL certificates initialized (required by Adobe Express):
    ```bash
    npx @adobe/ccweb-add-on-scripts ssl
    ```
2.  Start the development server:
    ```bash
    npm start
    ```
3.  Navigate to [Adobe Express](https://new.express.adobe.com/), open a design, and go to **Add-ons > Testing** to connect and load your local add-on.

### Building for Production

Compile and bundle the add-on for release or distribution:

```bash
npm run build
npm run package
```
*The final `.zip` package will be generated inside the `dist` directory.*

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AccessibleFeature`)
3. Commit your Changes (`git commit -m 'Add AccessibleFeature'`)
4. Push to the Branch (`git push origin feature/AccessibleFeature`)
5. Open a Pull Request

## 📝 License

Distributed under the MIT License.
