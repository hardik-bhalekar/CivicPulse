import { CheckCircle2, ShieldCheck, Map } from "lucide-react";

interface OperationalEmptyStateProps {
  title: string;
  description: string;
  type?: 'clear' | 'ready' | 'none';
}

export default function OperationalEmptyState({ title, description, type = 'none' }: OperationalEmptyStateProps) {
  let Icon = Map;
  let color = "text-[#374151]";
  
  if (type === 'clear') {
    Icon = CheckCircle2;
    color = "text-[#10B981]";
  } else if (type === 'ready') {
    Icon = ShieldCheck;
    color = "text-[#3B82F6]";
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center h-full">
      <Icon className={`w-10 h-10 mb-4 ${color}`} />
      <h3 className="text-xs font-bold uppercase tracking-widest text-[#E5E7EB] mb-2">{title}</h3>
      <p className="text-[10px] text-[#9CA3AF] max-w-xs">{description}</p>
    </div>
  );
}
