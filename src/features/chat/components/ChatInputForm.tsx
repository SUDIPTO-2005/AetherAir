import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

interface ChatInputFormProps {
  input: string;
  setInput: (value: string) => void;
  isLoading: boolean;
  onSubmit: (text: string) => void;
}

/**
 * Text entry form for querying the AI assistant.
 */
export function ChatInputForm({ input, setInput, isLoading, onSubmit }: ChatInputFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(input);
      }}
      className="p-3.5 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex gap-2.5 items-center"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask AetherAir about jogging, kids' recess, indoor tips, commute..."
        className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-purple-600 focus:bg-white dark:focus:bg-slate-800 transition-colors min-h-[44px]"
        aria-label="Ask AetherAir assistant a question"
        disabled={isLoading}
      />
      <Button
        type="submit"
        disabled={!input.trim() || isLoading}
        className="px-5 min-h-[44px] rounded-2xl font-bold shadow-sm"
        aria-label="Send message"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
