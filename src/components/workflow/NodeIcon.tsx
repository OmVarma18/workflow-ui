import { Clock, Webhook, MousePointer, Globe, Mail, MessageSquare, Send, MessageCircle, Code, Settings, FunctionSquare, Sparkles, GitBranch, GitMerge, Shuffle, Repeat, ArrowRightCircle, CircleDot, type LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  schedule: Clock,
  webhook: Webhook,
  manual: MousePointer,
  http: Globe,
  email: Mail,
  slack: MessageSquare,
  telegram: Send,
  whatsapp: MessageCircle,
  code: Code,
  set: Settings,
  function: FunctionSquare,
  ai: Sparkles,
  if: GitBranch,
  switch: Shuffle,
  merge: GitMerge,
  loop: Repeat,
  respond: ArrowRightCircle,
  noOp: CircleDot,
};

interface NodeIconProps {
  type: string;
  size?: number;
  className?: string;
}

export function NodeIcon({ type, size = 16, className = "text-white" }: NodeIconProps) {
  const Icon = iconMap[type] || CircleDot;
  return <Icon size={size} className={className} />;
}
