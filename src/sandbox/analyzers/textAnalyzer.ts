import { PageNode, constants } from "express-document-sdk";
import { AccessibilityIssue } from "../../models";

export function analyzeText(page: PageNode): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const elements = Array.from(page.allChildren);

    for (const node of elements) {
        if (node.type === constants.SceneNodeType.text) {
            try {
                const textContent = (node as any).allTextContent || "";
                if (!textContent || textContent.trim().length === 0) {
                    issues.push({
                        type: "EMPTY_HEADING",
                        severity: "Warning",
                        description: `Empty text block detected on page ${page.name || "unnamed"}`
                    });
                }
            } catch {
                // Node doesn't support text content reading
            }
        }
    }

    return issues;
}
