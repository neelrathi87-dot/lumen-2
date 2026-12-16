import { useEffect, useState } from 'react';
import { FAQS, QUOTES } from '../data/mockData';

export default function TestimonialsAndFaq() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(-1);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [quoteIdx]);

  const activeQuote = QUOTES[quoteIdx];

  const stepQuote = (delta) => {
    setQuoteIdx((prev) => (prev + delta + QUOTES.length) % QUOTES.length);
  };

  return (
    <>
      <section className="section section-tinted" id="testimonials">
        <div className="container">
          <div className="section-head">
            <span className="sticker">STORIES</span>
            <h2>Loved by writers</h2>
          </div>

          <div className="nb-card quote-card">
            <blockquote>“{activeQuote.text}”</blockquote>
            <p className="quote-author">{activeQuote.author}</p>
            <div className="quote-nav">
              <button
                className="btn btn-xs btn-ghost"
                type="button"
                aria-label="Previous quote"
                onClick={() => stepQuote(-1)}
              >
                &larr;
              </button>
              <div className="quote-dots" role="tablist" aria-label="Select testimonial">
                {QUOTES.map((q, idx) => (
                  <button
                    key={q.author}
                    type="button"
                    aria-label={`Quote ${idx + 1}`}
                    className={idx === quoteIdx ? 'is-active' : ''}
                    onClick={() => setQuoteIdx(idx)}
                  />
                ))}
              </div>
              <button
                className="btn btn-xs btn-ghost"
                type="button"
                aria-label="Next quote"
                onClick={() => stepQuote(1)}
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <span className="sticker">QUESTIONS</span>
            <h2>Quick answers</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => (
              <details key={item.q} className="nb-card faq-item" open={openFaqIdx === idx}>
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenFaqIdx((prev) => (prev === idx ? -1 : idx));
                  }}
                >
                  {item.q}
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
