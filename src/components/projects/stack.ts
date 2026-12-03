import type { IconName } from "@/components/portfolio/icons";
import type { Chip } from "@/components/portfolio/primitives";

/**
 * Monochrome icon for each stack entry in src/lib/data/projects.ts. Entries
 * without one render as a plain chip, so a new stack item never breaks a page.
 */
const stackIcons: Record<string, IconName> = {
  Python: "python",
  PyTorch: "pytorch",
  "HuggingFace Transformers": "huggingface",
  "ONNX Runtime": "onnx",
  Flutter: "flutter",
  Electron: "electron",
  TypeScript: "typescript",
  React: "react",
  Claude: "anthropic",
  GPT: "sparkle",
  Kimi: "sparkle",
  "Local models": "cube",
  "LLM tool-use": "wrench",
  "System diagnostics": "stethoscope",
  "Cross-platform": "devices",
  "Machine Learning": "brain",
  "Epidemiological modelling": "virus",
  "Modular architecture": "puzzle-piece",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  Celery: "celery",
  "Selcom API": "plugs-connected",
};

export function stackChips(stack: readonly string[], limit?: number): Chip[] {
  const items = limit ? stack.slice(0, limit) : stack;
  return items.map((label) => ({ label, icon: stackIcons[label] }));
}
