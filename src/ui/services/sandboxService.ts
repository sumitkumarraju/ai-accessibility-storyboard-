// @ts-ignore
import addOnUISdk, { RuntimeType } from "https://express.adobe.com/static/add-on-sdk/sdk.js";
import { AnalysisResult } from "../../models/AccessibilityTypes";

export async function runAudit(): Promise<{ success: boolean; data?: AnalysisResult; error?: string }> {
    try {
        await addOnUISdk.ready;
        const { runtime } = addOnUISdk.instance;
        const sandboxProxy: any = await runtime.apiProxy(RuntimeType.documentSandbox);

        const result = await sandboxProxy.getDocumentStructure();

        if (result && result.error) {
            return { success: false, error: result.error };
        }

        return { success: true, data: result };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

export async function fetchReadingOrder(pageIndex: number): Promise<{ success: boolean; entries?: any[]; error?: string }> {
    try {
        await addOnUISdk.ready;
        const { runtime } = addOnUISdk.instance;
        const sandboxProxy: any = await runtime.apiProxy(RuntimeType.documentSandbox);

        const result = await sandboxProxy.getReadingOrder(pageIndex);

        if (result && result.success) {
            return { success: true, entries: result.entries };
        }

        return { success: false, error: result?.error || "Failed to fetch reading order" };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}
