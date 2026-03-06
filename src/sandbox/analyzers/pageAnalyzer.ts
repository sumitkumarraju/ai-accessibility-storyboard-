import { PageAnalysis } from "../../models";
import { PageNode, constants } from "express-document-sdk";
import { analyzeText } from "./textAnalyzer";
import { analyzeImages } from "./imageAnalyzer";
import { analyzeHeadings } from "./headingAnalyzer";
import { analyzeReadingOrder } from "./readingOrderAnalyzer";

export function analyzePage(page: PageNode, index: number): PageAnalysis {
    const elements = Array.from(page.allChildren);
    const headings = analyzeHeadings(page);
    const textIssues = analyzeText(page);
    const imageIssues = analyzeImages(page);
    const readingIssues = analyzeReadingOrder(page);

    const allIssues = [...textIssues, ...imageIssues, ...headings.issues, ...readingIssues];

    return {
        pageIndex: index,
        issues: allIssues,
        headingStructure: headings.structure,
        imagesMissingAlt: imageIssues.filter(i => i.type === "MISSING_ALT_TEXT").length,
        emptyTextBlocks: textIssues.filter(i => i.type === "EMPTY_HEADING").length,
        elementCount: elements.length
    };
}

