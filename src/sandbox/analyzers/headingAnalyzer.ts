import { PageNode, constants } from "express-document-sdk";
import { AccessibilityIssue, HeadingNode } from "../../models";

function getTextInfo(node: any): { text: string; fontSize: number } | null {
    try {
        const text = node.allTextContent || node.text || "";
        const fontSize = node.fontSize || node.characterSize || 16;
        return { text: String(text).trim(), fontSize: Number(fontSize) };
    } catch {
        return null;
    }
}

function inferHeadingLevel(fontSize: number): number {
    if (fontSize >= 36) return 1;
    if (fontSize >= 28) return 2;
    if (fontSize >= 22) return 3;
    if (fontSize >= 18) return 4;
    if (fontSize >= 14) return 5;
    return 6;
}

export function analyzeHeadings(page: PageNode): { issues: AccessibilityIssue[], structure: HeadingNode[] } {
    const structure: HeadingNode[] = [];
    const issues: AccessibilityIssue[] = [];
    const elements = Array.from(page.allChildren);

    let lastLevel = 0;

    for (const node of elements) {
        if (node.type === constants.SceneNodeType.text) {
            const info = getTextInfo(node);
            if (!info || info.text.length === 0) continue;

            if (info.fontSize >= 18) {
                const level = inferHeadingLevel(info.fontSize);
                structure.push({ level, text: info.text.substring(0, 80) });

                if (lastLevel > 0 && level > lastLevel + 1) {
                    issues.push({
                        type: "BROKEN_HIERARCHY",
                        severity: "Warning",
                        description: `Heading hierarchy skips from H${lastLevel} to H${level}: "${info.text.substring(0, 40)}"`
                    });
                }

                lastLevel = level;
            }
        }
    }

    return { issues, structure };
}

