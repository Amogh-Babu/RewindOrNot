import { Loader2 } from 'lucide-react';

export function ProcessingScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between px-5 py-4 text-[#F5F5F3] select-none">
      <div className="w-full flex items-center justify-between text-[11px]">
        <span className="text-[#8E8E8A] uppercase tracking-[0.12em]">
          Watch
        </span>
        <span className="tnum font-medium">9:41</span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <Loader2
          className="w-5 h-5 text-[#F5F5F3] animate-spin"
          aria-hidden="true"
        />
        <span className="text-xs text-[#C8C8C2]">Transcribing...</span>
      </div>

      <div className="h-4" />
    </div>
  );
}
