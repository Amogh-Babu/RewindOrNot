interface AmbientScreenProps {
  isReady: boolean;
  isDeciding: boolean;
  waveActive: boolean;
  singlePressHint: boolean;
}

const BAR_HEIGHTS = [12, 22, 32, 40, 30, 20, 12];
const BAR_DELAYS = ['0ms', '90ms', '180ms', '60ms', '210ms', '120ms', '30ms'];

export function AmbientScreen({
  isReady,
  isDeciding,
  waveActive,
  singlePressHint,
}: AmbientScreenProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between px-5 py-4 text-[#F5F5F3] select-none">
      <div className="w-full flex items-center justify-between text-[11px]">
        <span className="text-[#8E8E8A] uppercase tracking-[0.12em]">
          Watch
        </span>
        <span className="tnum font-medium">9:41</span>
      </div>

      <div className="flex flex-col items-center justify-center gap-4">
        <div
          className="flex items-center justify-center gap-[5px] h-12"
          aria-hidden="true"
        >
          {BAR_HEIGHTS.map((height, idx) => (
            <span
              key={idx}
              className={`w-[3px] rounded-full transition-all duration-300 ${
                isDeciding
                  ? 'bg-[#F5F5F3]'
                  : waveActive
                    ? 'bg-[#F5F5F3] animate-wave'
                    : 'bg-[#F5F5F3]/25'
              }`}
              style={{
                height: `${
                  waveActive
                    ? height
                    : isDeciding
                      ? Math.max(10, Math.round(height * 0.45))
                      : 8
                }px`,
                animationDelay: waveActive ? BAR_DELAYS[idx] : undefined,
              }}
            />
          ))}
        </div>
      </div>

      <div className="w-full text-center min-h-[24px] flex items-center justify-center">
        {singlePressHint ? (
          <span className="text-[11px] text-[#F5F5F3]">
            Double-press crown to record
          </span>
        ) : isDeciding ? (
          <span className="text-[11px] text-[#F5F5F3]">Ready to record</span>
        ) : isReady ? (
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#8E8E8A]">
            Standby
          </span>
        ) : (
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#8E8E8A]">
            Listening
          </span>
        )}
      </div>
    </div>
  );
}
