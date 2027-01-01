"use client";

import type { ToolItem as ToolDefinition } from "@/data/tools";
import EmailTemplateWorkspace from "@/components/EmailTemplateWorkspace";
import ImageToolWorkspace from "@/components/ImageToolWorkspace";
import ToolWorkspaceCore from "@/components/ToolWorkspaceCore";
import TempMailWorkspace from "@/components/TempMailWorkspace";
import PdfSplitWorkspace from "@/components/PdfSplitWorkspace";
import PdfMergeWorkspace from "@/components/PdfMergeWorkspace";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;

const imageModes = new Set(["compress", "resize", "crop", "webp"]);

export default function ToolWorkspace({ tool }: { tool: ToolItem }) {
  if (tool.mode === "email") {
    return <EmailTemplateWorkspace tool={tool} />;
  }

  if (tool.mode === "tempmail") {
    return <TempMailWorkspace tool={tool} />;
  }

  if (tool.mode === "pdfsplit") {
    return <PdfSplitWorkspace tool={tool} />;
  }

  if (tool.mode === "pdfmerge") {
    return <PdfMergeWorkspace tool={tool} />;
  }

  if (imageModes.has(tool.mode)) {
    return <ImageToolWorkspace tool={tool} />;
  }

  return <ToolWorkspaceCore tool={tool} />;
}
