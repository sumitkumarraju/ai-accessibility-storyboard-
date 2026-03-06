import { PageNode, constants } from "express-document-sdk";
import { AccessibilityIssue } from "../../models";

export function analyzeImages(page: PageNode): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const elements = Array.from(page.allChildren);

    let imageCount = 0;

    for (const node of elements) {
        const nodeType = node.type;

        if (
            nodeType === constants.SceneNodeType.mediaContainer ||
            nodeType === constants.SceneNodeType.imageRectangle
        ) {
            imageCount++;

            // Check for alt text / accessible name
            const hasAltText = !!(node as any).altText || !!(node as any).accessibleName;

            if (!hasAltText) {
                issues.push({
                    type: "MISSING_ALT_TEXT",
                    severity: "Critical",
                    description: `Image element missing alt text (node type: ${nodeType})`
                });
            }
        }
    }

    return issues;
}
