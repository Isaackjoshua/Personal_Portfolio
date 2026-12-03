import type { ComponentType } from "react";
import {
  siAnthropic,
  siCanva,
  siCelery,
  siElectron,
  siFastapi,
  siFlutter,
  siGithub,
  siHuggingface,
  siLinux,
  siNginx,
  siNodedotjs,
  siOnnx,
  siPostgresql,
  siPrisma,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siStreamlit,
  siSupabase,
  siTensorflow,
  siTypescript,
  siVercel,
} from "simple-icons";
import {
  ArrowsClockwiseIcon,
  ArrowsLeftRightIcon,
  BrainIcon,
  BroomIcon,
  ChartBarIcon,
  ChartLineIcon,
  ChatTextIcon,
  ChatsCircleIcon,
  CopyIcon,
  CubeIcon,
  DeviceMobileIcon,
  DevicesIcon,
  EyeIcon,
  FileTextIcon,
  FunctionIcon,
  ImageIcon,
  MagnifyingGlassIcon,
  PhoneIcon,
  PlugsConnectedIcon,
  PuzzlePieceIcon,
  RobotIcon,
  SelectionAllIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  StethoscopeIcon,
  TableIcon,
  TagIcon,
  UsersThreeIcon,
  VirusIcon,
  WrenchIcon,
} from "@phosphor-icons/react/ssr";
import type { IconProps } from "@phosphor-icons/react";

/** Brand logos (Simple Icons). Drawn monochrome so they take the tag's colour. */
const brands = {
  anthropic: siAnthropic,
  canva: siCanva,
  celery: siCelery,
  electron: siElectron,
  fastapi: siFastapi,
  flutter: siFlutter,
  github: siGithub,
  huggingface: siHuggingface,
  linux: siLinux,
  nginx: siNginx,
  nodedotjs: siNodedotjs,
  onnx: siOnnx,
  postgresql: siPostgresql,
  prisma: siPrisma,
  python: siPython,
  pytorch: siPytorch,
  react: siReact,
  scikitlearn: siScikitlearn,
  streamlit: siStreamlit,
  supabase: siSupabase,
  tensorflow: siTensorflow,
  typescript: siTypescript,
  vercel: siVercel,
} as const;

/** Generic concepts (Phosphor, regular weight). */
const glyphs = {
  "arrows-clockwise": ArrowsClockwiseIcon,
  "arrows-left-right": ArrowsLeftRightIcon,
  brain: BrainIcon,
  broom: BroomIcon,
  "chart-bar": ChartBarIcon,
  "chart-line": ChartLineIcon,
  "chat-text": ChatTextIcon,
  "chats-circle": ChatsCircleIcon,
  copy: CopyIcon,
  cube: CubeIcon,
  "device-mobile": DeviceMobileIcon,
  devices: DevicesIcon,
  eye: EyeIcon,
  "file-text": FileTextIcon,
  function: FunctionIcon,
  image: ImageIcon,
  "magnifying-glass": MagnifyingGlassIcon,
  phone: PhoneIcon,
  "plugs-connected": PlugsConnectedIcon,
  "puzzle-piece": PuzzlePieceIcon,
  robot: RobotIcon,
  "selection-all": SelectionAllIcon,
  "sliders-horizontal": SlidersHorizontalIcon,
  sparkle: SparkleIcon,
  stethoscope: StethoscopeIcon,
  table: TableIcon,
  tag: TagIcon,
  "users-three": UsersThreeIcon,
  virus: VirusIcon,
  wrench: WrenchIcon,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconName = keyof typeof brands | keyof typeof glyphs;

export function TechIcon({ name, size }: { name: IconName; size: number }) {
  if (name in brands) {
    const icon = brands[name as keyof typeof brands];
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ flex: "none" }}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Glyph = glyphs[name as keyof typeof glyphs];
  return <Glyph aria-hidden="true" size={size} style={{ flex: "none" }} />;
}
