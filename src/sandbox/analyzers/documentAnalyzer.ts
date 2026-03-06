import { AnalysisResult } from "../../models";
import { analyzePage } from "./pageAnalyzer";
import { editor } from "express-document-sdk";

export async function analyzeDocument(): Promise<AnalysisResult> {
    const pages = Array.from(editor.documentRoot.pages);

    return {
        pageCount: pages.length,
        pages: pages.map((page, index) => analyzePage(page, index))
    };
}
