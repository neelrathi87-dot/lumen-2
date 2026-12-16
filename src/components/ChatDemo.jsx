import { useEffect, useState } from 'react';
import { CHAT_REPLIES } from '../data/mockData';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ChatDemo() {
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    if (!selectedPrompt) return undefined;

    let cancelled = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fullReply = CHAT_REPLIES[selectedPrompt] || '';

    async function streamReply() {
      setIsComplete(false);
      setCopyStatus('');
      setReplyText('');
      setIsTyping(!reduced);

      if (!reduced) {
        await wait(850);
        if (cancelled) return;
      }

      setIsTyping(false);

      if (reduced) {
        setReplyText(fullReply);
        setIsComplete(true);
        return;
      }

      let built = '';
      for (const word of fullReply.split(' ')) {
        if (cancelled) return;
        built += (built ? ' ' : '') + word;
        setReplyText(built);
        await wait(38);
      }

      if (!cancelled) setIsComplete(true);
    }

    streamReply();
    return () => {
      cancelled = true;
    };
  }, [selectedPrompt]);

  const handleCopy = async () => {
    if (!replyText) return;
    try {
      await navigator.clipboard.writeText(replyText);
      setCopyStatus('Copied ✓');
    } catch {
      setCopyStatus('Select text to copy');
    }
  };

  return (
    <section className="section section-tinted" id="demo">
      <div className="container">
        <div className="section-head">
          <span className="sticker sticker-mint">INTERACTIVE DEMO</span>
          <h2>Try Lumen</h2>
          <p className="section-sub">Pick a prompt and watch Lumen respond word by word.</p>
        </div>

        <div className="nb-card chat-box">
          <div className="prompt-row" role="group" aria-label="Sample prompts">
            {Object.keys(CHAT_REPLIES).map((prompt) => (
              <button
                key={prompt}
                type="button"
                className={selectedPrompt === prompt ? 'is-active' : ''}
                onClick={() => setSelectedPrompt(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="chat-log" aria-live="polite">
            {!selectedPrompt ? (
              <p className="mono-note chat-hint">Choose a prompt above to start a simulated reply.</p>
            ) : (
              <>
                <div className="chat-bubble is-user">{selectedPrompt}</div>
                <div className="chat-bubble is-assistant">
                  {isTyping ? (
                    <span className="typing-dots" aria-label="Lumen is typing">
                      <span />
                      <span />
                      <span />
                    </span>
                  ) : (
                    replyText
                  )}
                </div>
              </>
            )}
          </div>

          <div className="chat-footer" hidden={!isComplete}>
            <button className="btn btn-xs btn-secondary" type="button" onClick={handleCopy}>
              Copy response
            </button>
            <span className="mono-note">{copyStatus}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
