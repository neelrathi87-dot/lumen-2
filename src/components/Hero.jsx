import { useEffect, useState } from 'react';
import { HERO_PAIRS } from '../data/mockData';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Hero() {
  const [startIdx, setStartIdx] = useState(0);
  const [cycleSeed, setCycleSeed] = useState(0);
  const [noteTag, setNoteTag] = useState(HERO_PAIRS[0].tag);
  const [rawText, setRawText] = useState('');
  const [cleanText, setCleanText] = useState('');
  const [activePane, setActivePane] = useState('raw');

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    async function typeInto(setter, text, delayMs) {
      setter('');
      if (reduced) {
        setter(text);
        return true;
      }
      let out = '';
      for (const ch of text) {
        if (cancelled) return false;
        out += ch;
        setter(out);
        await wait(delayMs);
      }
      return !cancelled;
    }

    async function loop() {
      let i = startIdx;
      while (!cancelled) {
        const pair = HERO_PAIRS[i % HERO_PAIRS.length];
        setNoteTag(pair.tag);
        setCleanText('');
        setActivePane('raw');

        if (!(await typeInto(setRawText, pair.raw, 24))) return;
        await wait(reduced ? 100 : 400);
        if (cancelled) return;

        setActivePane('clean');
        if (!(await typeInto(setCleanText, pair.clean, 15))) return;
        setActivePane('none');
        await wait(3200);
        i += 1;
      }
    }

    loop();
    return () => {
      cancelled = true;
    };
  }, [startIdx, cycleSeed]);

  const handleNextExample = () => {
    setStartIdx((prev) => (prev + 1) % HERO_PAIRS.length);
    setCycleSeed((s) => s + 1);
  };

  return (
    <header className="hero section" id="top">
      <div className="container">
        <span className="sticker">CLEAR WRITING, STILL YOUR VOICE</span>
        <h1>
          Rough notes in.<br />
          <span className="highlight">Clear writing</span> out.
        </h1>
        <p className="hero-sub">
          Lumen turns messy thoughts, quick voice notes, and rushed drafts into polished emails,
          summaries, and study sheets &mdash; without sounding like a robot.
        </p>

        <div className="cta-row">
          <a className="btn btn-primary" href="#demo">Try the demo &rarr;</a>
          <a className="btn btn-secondary" href="#pricing">See pricing</a>
        </div>

        <div className="hero-demo" aria-label="Live before and after writing example">
          <div className="nb-card demo-pane">
            <div className="pane-head">
              <span className="tag">YOUR NOTES</span>
              <span className="mono-note">{noteTag}</span>
            </div>
            <div className={`type-area ${activePane === 'raw' ? 'is-typing' : ''}`}>{rawText}</div>
          </div>

          <div className="nb-card demo-pane demo-pane-output">
            <div className="pane-head">
              <span className="tag tag-mint">LUMEN</span>
              <button className="btn btn-xs btn-ghost" type="button" onClick={handleNextExample}>
                Next example ↻
              </button>
            </div>
            <div className={`type-area ${activePane === 'clean' ? 'is-typing' : ''}`}>{cleanText}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
