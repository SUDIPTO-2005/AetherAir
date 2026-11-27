import { AirQualitySnapshot } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Bot, Trash2, Activity } from "lucide-react";

interface ChatHeaderProps {
  airQuality: AirQualitySnapshot;
  onClear: () => void;
}

/**
 * Top header component displaying AI ground truth badges and clear action.
 */
export function ChatHeader({ airQuality, onClear }: ChatHeaderProps) {
  return (
    <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-between border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
          <Bot className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-sm font-bold flex items-center gap-2">
            AetherAir AI Assistant
            <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              Ground-Truth Calibrated
            </span>
          </h2>
          <p className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
            <Activity className="w-3 h-3 text-purple-400" />
            <span>
              Context: {airQuality.location.name} &bull; AQI {airQuality.aqi} &bull; PM2.5{" "}
              {airQuality.pollutants.pm2_5.value} µg/m³
            </span>
          </p>
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onClear}
        className="text-slate-400 hover:text-white hover:bg-slate-800/80 text-xs flex items-center gap-1.5 rounded-xl"
        aria-label="Clear chat conversation"
      >
        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Clear Chat</span>
      </Button>
    </div>
  );
}
