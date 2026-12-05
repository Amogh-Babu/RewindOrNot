interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <section className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-12 sm:py-20 max-w-6xl w-full mx-auto">
      <div className="max-w-4xl">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-6">
          Interactive Study
        </p>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-normal tracking-[-0.03em] leading-[0.98] text-ink mb-8">
          To rewind,
          <br />
          or let it pass.
        </h1>

        <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed mb-12">
          Imagine wearing a watch that can turn what was just said around you
          into text. Step through ten everyday situations and decide what
          belongs in writing and what belongs only in memory.
        </p>

        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center justify-center bg-ink text-canvas border border-ink px-12 py-5 text-base sm:text-lg font-medium tracking-[0.03em] hover:bg-[#2c2c29] hover:border-[#2c2c29] transition-colors cursor-pointer"
        >
          Start
        </button>
      </div>
    </section>
  );
}
