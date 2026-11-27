import { Lightbulb } from "lucide-react";

interface ChatPromptPillsProps {
  prompts: string[];
  onSelectPrompt: (prompt: string) => void;
}

/**
 * Interactive quick prompt chips for common clean-air inquiries with modern horizontal pills.
 */
export function ChatPromptPills({ prompts, onSelectPrompt }: ChatPromptPillsProps) {
  return (
    <div className="bg-slate-50/90 dark:bg-slate-900/60 p-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
      <div className="flex items-center gap-1.5 shrink-0 px-2 py-1 rounded-lg bg-purple-500/10 text-purple-700 dark:text-purple-300 font-bold text-[11px]">
        <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Suggested:</span>
      </div>
      {prompts.map((prompt, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelectPrompt(prompt)}
          className="shrink-0 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 hover:border-purple-500 hover:text-purple-700 dark:hover:text-purple-300 text-[11px] font-medium text-slate-700 dark:text-slate-300 transition-all shadow-2xs hover:shadow-xs active:scale-95"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
