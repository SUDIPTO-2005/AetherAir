import { RefObject } from "react";
import { Bot, User, CheckCircle2 } from "lucide-react";
import { clsx } from "clsx";
import { ChatMessage } from "../types";

interface ChatMessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

/**
 * Scrollable list of chat message bubbles with action cards and animated loading indicator.
 */
export function ChatMessageList({ messages, isLoading, messagesEndRef }: ChatMessageListProps) {
  return (
    <div
      className="flex-1 p-5 overflow-y-auto space-y-5 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
      aria-live="polite"
      aria-relevant="additions text"
    >
      {messages.map((msg) => {
        const isUser = msg.sender === "user";
        return (
          <div
            key={msg.id}
            className={clsx(
              "flex gap-3 max-w-[85%] text-xs",
              isUser ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div
              className={clsx(
                "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold shadow-xs",
                isUser
                  ? "bg-gradient-to-tr from-purple-600 to-teal-600 text-white"
                  : "bg-slate-800 text-purple-400 border border-slate-700"
              )}
              aria-hidden="true"
            >
              {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className="space-y-1.5 flex-1">
              <div
                className={clsx(
                  "p-4 rounded-2xl leading-relaxed whitespace-pre-wrap text-[13px]",
                  isUser
                    ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white rounded-tr-none shadow-md shadow-purple-600/10"
                    : "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-200/80 dark:border-slate-700/80 shadow-xs"
                )}
              >
                {msg.text}

                {msg.actionItems && msg.actionItems.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-700 space-y-2">
                    <strong className="block text-xs font-bold text-purple-800 dark:text-purple-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                      <span>Evidence-Grounded Actions:</span>
                    </strong>
                    {msg.actionItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-xs space-y-1"
                      >
                        <div className="font-bold text-slate-800 dark:text-slate-200">
                          &bull; {item.action}
                        </div>
                        <div className="text-slate-500 text-[11px] font-mono">
                          Evidence: {item.evidence}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={clsx(
                  "flex items-center gap-2 text-[10px] text-slate-400 font-medium px-1",
                  isUser && "justify-end"
                )}
              >
                {!isUser && msg.isFallback && (
                  <span className="font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-900">
                    AI fallback mode
                  </span>
                )}
                <span>{msg.timestamp}</span>
              </div>
            </div>
          </div>
        );
      })}

      {isLoading && (
        <div className="flex gap-3 text-xs mr-auto">
          <div className="w-8 h-8 rounded-xl bg-slate-800 text-purple-400 flex items-center justify-center shrink-0 border border-slate-700">
            <Bot className="w-4 h-4" />
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-tl-none flex items-center gap-2.5 text-slate-500 shadow-xs">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" />
            </div>
            <span className="text-xs font-medium">
              Analyzing air quality metrics and tailoring response...
            </span>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
