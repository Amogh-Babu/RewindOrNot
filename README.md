# "To Rewind or Not?" — Live Rewind Ethical Simulator

An interactive single-page ethical dilemma simulator modeled after MIT's Moral Machine. Experience wearing a speculative **Apple Watch Series 12** running **Live Rewind** (a continuously rolling 15-second Secure Exclave audio buffer) to explore the tension between corporate/technical privacy and interpersonal/bystander surveillance.

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Other Scripts

- `npm run build` — Type-checks with `tsc --noEmit` and creates a production bundle in `dist/`.
- `npm run preview` — Serves the production build locally.
- `npm run typecheck` — Runs TypeScript type-checking only.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket and import it into Vercel.
2. Vercel auto-detects **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. No environment variables or backend services are required.

## Editing Scenarios

All scenario content lives in [`src/data/scenarios.ts`](src/data/scenarios.ts) and conforms to a strict TypeScript interface (`Scenario`, `DialogueLine`, `UserDecision`).

### Timing & Buffer Rules

- **`delayMs`** is the interval (in milliseconds) after the previous line before this line appears. Use ~`800` ms for the first line and `2200–2800` ms for subsequent lines.
- **Last line = climax/trigger line.** After the final line appears, the simulator pauses briefly (`1.2s`) and opens the 6-second decision window.
- **`inBuffer`** should be `true` for lines whose cumulative timestamp is within `15000` ms of the final line's cumulative timestamp, and `false` for earlier lines that have already rolled out of the 15-second Secure Exclave buffer. (In dev mode, `validateScenarios()` warns in the console if any line's `inBuffer` flag disagrees with the 15-second calculation.)
- **`watchTranscript.rawText`** should contain only the in-buffer lines separated by `\n`, with **no speaker names** attached.
- **`outcomes[decision].ethicalNote`** should be a single concise sentence (it is reused as the takeaway in the Final Audit table).
