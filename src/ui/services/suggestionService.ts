import { AccessibilityIssue } from "../../models/AccessibilityTypes";

export interface FixSuggestion {
    issueType: string;
    priority: "high" | "medium" | "low";
    title: string;
    description: string;
    wcagRef: string;
    autoFixable: boolean;
}

const SUGGESTION_DB: Record<string, Omit<FixSuggestion, "issueType">> = {
    MISSING_ALT_TEXT: {
        priority: "high",
        title: "Add Alternative Text to Images",
        description: "Screen readers cannot describe images without alt text. Add descriptive alt text that conveys the image's purpose and content. For decorative images, use an empty alt attribute.",
        wcagRef: "WCAG 1.1.1 (Level A)",
        autoFixable: false,
    },
    EMPTY_HEADING: {
        priority: "medium",
        title: "Remove or Fill Empty Text Blocks",
        description: "Empty text blocks create confusion for screen readers, which announce them as blank content. Either add meaningful content or remove the empty element.",
        wcagRef: "WCAG 1.3.1 (Level A)",
        autoFixable: false,
    },
    BROKEN_HIERARCHY: {
        priority: "medium",
        title: "Fix Heading Hierarchy",
        description: "Headings should follow a logical order (H1 → H2 → H3). Skipping levels (e.g., H1 → H3) makes it harder for screen reader users to understand the document structure. Adjust font sizes to maintain sequential heading levels.",
        wcagRef: "WCAG 1.3.1 (Level A)",
        autoFixable: false,
    },
    LOW_CONTRAST: {
        priority: "high",
        title: "Increase Color Contrast",
        description: "Text must have sufficient contrast against its background. WCAG requires a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text. Darken the text or lighten the background.",
        wcagRef: "WCAG 1.4.3 (Level AA)",
        autoFixable: false,
    },
    MISSING_PAGE_TITLE: {
        priority: "low",
        title: "Add Text Content to Page",
        description: "Pages with only visual elements and no text are completely invisible to screen readers. Add descriptive text, labels, or captions so assistive technology users can understand the page content.",
        wcagRef: "WCAG 2.4.2 (Level A)",
        autoFixable: false,
    },
};

export function generateSuggestions(issues: AccessibilityIssue[]): FixSuggestion[] {
    const seen = new Set<string>();
    const suggestions: FixSuggestion[] = [];

    for (const issue of issues) {
        if (seen.has(issue.type)) continue;
        seen.add(issue.type);

        const template = SUGGESTION_DB[issue.type];
        if (template) {
            suggestions.push({ issueType: issue.type, ...template });
        }
    }

    // Sort by priority
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    return suggestions;
}
