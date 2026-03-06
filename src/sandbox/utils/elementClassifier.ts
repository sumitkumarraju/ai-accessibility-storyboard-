import { Node } from "express-document-sdk";

export function getElementType(node: Node): string {
    return node.type;
}
