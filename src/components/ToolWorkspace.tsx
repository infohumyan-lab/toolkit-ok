"use client";

import type { ToolItem as ToolDefinition } from "@/data/tools";
import ImageToolWorkspace from "@/components/ImageToolWorkspace";
import ToolWorkspaceCore from "@/components/ToolWorkspaceCore";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;

const imageModes = new Set(["compress", "resize", "crop", "webp"]);

export default function ToolWorkspace({ tool }: { tool: ToolItem }) {
  if (imageModes.has(tool.mode)) {
    return <ImageToolWorkspace tool={tool} />;
  }

  return <ToolWorkspaceCore tool={tool} />;
}
