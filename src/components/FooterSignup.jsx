import { useState } from 'react';

export default function FooterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ message: '', kind: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (/^\S+@\S+\.\S+$/.test(cleaned)) {
      setStatus({ message: "You're on the list! Check your inbox soon.", kind: 'is-ok' });
      setEmail('');
    } else {
      setStatus({ message: 'Please enter a valid email address.', kind: 'is-err' });
    }
  };

  return (
    <footer className="site-footer" id="join">
      <div className="container">
        <div className="nb-card signup-card">
          <h2>Get early access</h2>
          <p className="section-sub">Join the list for launch news and early desktop access.</p>
          <form className="signup-form" onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              placeholder="you@example.com"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="btn btn-primary" type="submit">Notify me</button>
          </form>
          <p className={`signup-status ${status.kind}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </div>
        <p className="copyright">© 2026 Lumen. A fictional AI writing product for demonstration.</p>
      </div>
    </footer>
  );
}
