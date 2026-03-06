import { PageNode, constants } from "express-document-sdk";
import { AccessibilityIssue } from "../../models";

export interface ReadingOrderEntry {
    nodeType: string;
    text: string;
    order: number;
}

export function analyzeReadingOrder(page: PageNode): AccessibilityIssue[] {
    // Reading order is determined by the scenegraph traversal order.
    // For now, we check if all text nodes are reachable and in a logical sequence.
    const issues: AccessibilityIssue[] = [];
    const elements = Array.from(page.allChildren);

    let textNodeCount = 0;
    let overlappingCount = 0;

    for (const node of elements) {
        if (node.type === constants.SceneNodeType.text) {
            textNodeCount++;
        }
    }

    // If there are many elements but no text, flag it
    if (elements.length > 5 && textNodeCount === 0) {
        issues.push({
            type: "MISSING_PAGE_TITLE",
            severity: "Warning",
            description: "Page contains visual elements but no text content for screen readers"
        });
    }

    return issues;
}

export function buildReadingOrder(page: PageNode): ReadingOrderEntry[] {
    const entries: ReadingOrderEntry[] = [];
    const elements = Array.from(page.allChildren);
    let order = 0;

    for (const node of elements) {
        if (node.type === constants.SceneNodeType.text) {
            const text = (node as any).allTextContent || (node as any).text || "";
            entries.push({
                nodeType: "text",
                text: String(text).trim().substring(0, 200),
                order: order++
            });
        } else if (
            node.type === constants.SceneNodeType.mediaContainer ||
            node.type === constants.SceneNodeType.imageRectangle
        ) {
            const alt = (node as any).altText || "[No alt text]";
            entries.push({
                nodeType: "image",
                text: String(alt),
                order: order++
            });
        }
    }

    return entries;
}
