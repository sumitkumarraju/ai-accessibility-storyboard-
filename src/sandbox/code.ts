import addOnSandboxSdk from "add-on-sdk-document-sandbox";
import { editor } from "express-document-sdk";
import { analyzeDocument } from "./analyzers/documentAnalyzer";
import { buildReadingOrder } from "./analyzers/readingOrderAnalyzer";

const { runtime } = addOnSandboxSdk.instance;

runtime.exposeApi({
    async getDocumentStructure() {
        try {
            return await analyzeDocument();
        } catch (error: any) {
            console.error("Error reading document:", error.message);
            return { error: error.message };
        }
    },

    async getReadingOrder(pageIndex: number) {
        try {
            const pages = Array.from(editor.documentRoot.pages);
            const page = pages[pageIndex] || pages[0];
            return { success: true, entries: buildReadingOrder(page) };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    }
});

