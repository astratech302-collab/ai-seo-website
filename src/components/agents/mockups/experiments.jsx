import { MockStage } from "./kit";
import { TopHead, Chip } from "./dash";
import { HyperMockStyles, ExperimentMock } from "./personalize";

/**
 * Experimentation page mockups: pick a page -> prompt -> A/B test -> winner.
 * The store, prompt and numbers are fictional.
 */

const PROMPT = "Add a review bar at the top and make the button say “Add to bag”";

function Prompt() {
  return (
    <div className="ex-prompt">
      <span className="dash-eyebrow">Your prompt</span>
      <p>{PROMPT}</p>
    </div>
  );
}

function PickMock() {
  const pages = [
    { n: "Product page", p: "/products/metro-slim", on: true },
    { n: "Collection", p: "/collections/backpacks" },
    { n: "Home page", p: "/" },
    { n: "Landing page", p: "/pages/commute" },
  ];
  return (
    <MockStage>
      <div className="dash-card">
        <TopHead title="Choose a page" meta="yourstore.com" />
        <div className="dash-table">
          {pages.map((r) => (
            <div className="dash-tr ex-row" key={r.n}>
              <span className="dash-td-title">{r.n}</span>
              <span className="dash-td-muted">{r.p}</span>
              {r.on ? <Chip tone="orange">Selected</Chip> : <span />}
            </div>
          ))}
        </div>
      </div>
    </MockStage>
  );
}

function PromptMock() {
  return (
    <MockStage>
      <div className="dash-card">
        <TopHead title="Describe your change" meta="Product page · Metro Slim" />
        <Prompt />
        <div className="ex-actions">
          <span className="dash-btn-primary">Create version</span>
        </div>
      </div>
      <div className="dash-float" style={{ right: -14, bottom: -16, width: 180 }}>
        <Chip tone="green">✓ Version B ready</Chip>
        <p style={{ fontSize: 12, color: "var(--d-text2)", marginTop: 8 }}>Built from your prompt.</p>
      </div>
    </MockStage>
  );
}

function LaunchMock() {
  return (
    <MockStage>
      <div className="dash-card">
        <TopHead title="Launch test" meta="Product page · Metro Slim" right={<span className="dash-btn-primary">Launch</span>} />
        <div className="dash-table">
          {["Original", "Version B"].map((v) => (
            <div className="dash-tr ex-split" key={v}>
              <span className="dash-td-title">{v}</span>
              <span className="ex-track"><span /></span>
              <span className="dash-td-muted">50%</span>
            </div>
          ))}
        </div>
      </div>
    </MockStage>
  );
}

const EXPERIMENT_MOCKS = [PickMock, PromptMock, LaunchMock, ExperimentMock];
export default EXPERIMENT_MOCKS;

export function ExperimentMockStyles() {
  return (
    <>
      <HyperMockStyles />
      <style>{`
        .ex-prompt { margin: 14px; padding: 12px 14px; border: 1px solid var(--brand-200); background: var(--brand-tint); border-radius: 12px; }
        .ex-prompt p { font-size: 13.5px; line-height: 1.45; color: var(--ink); margin-top: 6px; }
        .ex-live { container-type: inline-size; }
        .ex-split-view { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 12px; padding: 14px; }
        .ex-side { display: flex; flex-direction: column; gap: 10px; }
        .ex-bar { flex: 1; min-height: 96px; border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; font-size: 13px; line-height: 1.5; color: var(--ink); transition: border-color .3s ease, background .3s ease; }
        .ex-bar.is-typing { border-color: var(--brand); background: var(--brand-tint); }
        .ex-placeholder { color: var(--ink-3); }
        .ex-caret { display: inline-block; width: 2px; height: 14px; margin-left: 1px; vertical-align: -2px; background: var(--brand); animation: exBlink .9s steps(1) infinite; }
        @keyframes exBlink { 50% { opacity: 0; } }
        .ex-action { text-align: center; font-size: 12.5px; font-weight: 600; border-radius: 9px; padding: 9px 8px; background: var(--surface-muted); color: var(--ink-2); transition: background .3s ease, color .3s ease, transform .3s ease; }
        .ex-action.is-live { background: var(--grad); color: var(--surface); transform: scale(1.02); }
        .ex-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        @container (max-width: 430px) { .ex-split-view { grid-template-columns: 1fr; } .ex-bar { min-height: 64px; } }
        .ex-page { border: 1px solid var(--line); border-radius: 12px; padding: 9px; display: flex; flex-direction: column; align-items: stretch; gap: 8px; transition: border-color .4s ease, box-shadow .4s ease; }
        .ex-page-top { display: flex; flex-wrap: wrap; gap: 4px; min-height: 22px; }
        .ex-page.is-new { border-color: var(--brand); }
        .ex-page.is-winner { box-shadow: var(--shadow-orange); }
        .ex-media { display: flex; flex-direction: column; height: 86px; }
        .ex-review { flex-shrink: 0; height: 0; overflow: hidden; white-space: nowrap; font-size: 11px; line-height: 26px; color: var(--brand-600); background: var(--brand-tint); border-radius: 7px; padding: 0 6px; transform: translateX(-12px); transition: height .5s ease, margin .5s ease, transform .5s ease; }
        .ex-review small { color: var(--ink-2); font-size: 10.5px; }
        .ex-review.is-in { height: 26px; margin-bottom: 6px; transform: none; }
        .ex-photo { flex: 1; border-radius: 8px; background: var(--surface-muted); }
        .ex-result { visibility: hidden; display: flex; flex-direction: column; gap: 5px; font-size: 11px; color: var(--ink-2); }
        .ex-result.is-in { visibility: visible; }
        .ex-result-row { display: flex; justify-content: space-between; gap: 6px; }
        .ex-result-row b { color: var(--ink); }
        .ex-line { height: 8px; border-radius: 99px; background: var(--surface-muted); }
        .ex-btn { margin-top: auto; text-align: center; font-size: 12px; font-weight: 600; color: var(--surface); background: var(--surface-ink); border-radius: 8px; padding: 7px; }
        .ex-row { grid-template-columns: 1fr 1.3fr 72px; }
        .ex-actions { display: flex; justify-content: flex-start; padding: 0 14px 14px; }
        .ex-split { grid-template-columns: 80px 1fr auto; }
        .ex-track { height: 8px; border-radius: 99px; background: var(--surface-muted); overflow: hidden; }
        .ex-track span { display: block; width: 50%; transition: width .15s linear; height: 100%; background: var(--grad); }
        @media (prefers-reduced-motion: reduce) { .ex-bar, .ex-action, .ex-page, .ex-review, .ex-track span { transition: none; } .ex-caret { animation: none; } }
      `}</style>
    </>
  );
}
