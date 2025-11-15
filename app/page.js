import Image from 'next/image';

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Features />
      <Pricing />
      <FAQs />
      <CTA />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="container header">
      <div className="logo">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24">
          <path d="M4 7h10a4 4 0 1 1 0 8H9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M9 7v10M9 17h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>MergeMate</span>
      </div>
      <nav>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#faqs">FAQs</a>
        <a className="btn ghost" href="#cta">Sign in</a>
        <a className="btn" href="#cta">Try free</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container grid-2">
        <div className="stack gap-5">
          <span className="badge">New ? Fastest PDF merger online</span>
          <h1 className="title">Merge PDFs in seconds</h1>
          <p className="lead">Drag, drop, reorder, and merge unlimited PDFs with pixel?perfect fidelity. Your files never leave our secure edge until you hit download.</p>
          <div className="actions">
            <a className="btn xl" href="#cta">Start merging ? Free</a>
            <a className="btn xl ghost" href="#how">See how it works</a>
          </div>
          <ul className="bullets">
            <li>Bank?grade TLS ? GDPR compliant</li>
            <li>No sign?up required ? Works in your browser</li>
          </ul>
        </div>
        <div className="card preview">
          <div className="preview-drop">
            <div className="dropzone">
              <span className="drop-icon">?</span>
              <p>Drop PDFs here or click to upload</p>
            </div>
            <div className="timeline">
              <div className="page" /><div className="page" /><div className="page" />
              <div className="page dim" /><div className="page dim" />
            </div>
            <button className="btn full">Merge PDFs</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="trust">
      <div className="container">
        <p className="trust-copy">Trusted by teams at</p>
        <div className="logos">
          <span>Stripe</span><span>Shopify</span><span>Notion</span><span>Adobe</span><span>HubSpot</span>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <h2>How it works</h2>
        <div className="cards">
          <div className="card">
            <h3>1. Add files</h3>
            <p>Drag & drop or upload multiple PDFs from any device.</p>
          </div>
          <div className="card">
            <h3>2. Reorder</h3>
            <p>Arrange pages or entire files with simple drag?and?drop.</p>
          </div>
          <div className="card">
            <h3>3. Merge & download</h3>
            <p>Click merge to get a single, optimized PDF ready to share.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { title: 'Lightning?fast', body: 'Edge?optimized pipeline merges large PDFs in seconds.' },
    { title: 'Pixel?perfect', body: 'Preserves fonts, links, forms, and annotations without artifacts.' },
    { title: 'Private by design', body: 'Files auto?delete after processing. No training on your data.' },
    { title: 'Works everywhere', body: 'Modern browser support. No installs, no plugins.' },
    { title: 'Team?ready', body: 'SSO, audit logs, and roles for your workspace.' },
    { title: 'Automation', body: 'Zapier and API to merge PDFs programmatically.' }
  ];
  return (
    <section className="section" id="features">
      <div className="container">
        <h2>Everything you need to merge PDFs</h2>
        <div className="grid-3">
          {items.map((f) => (
            <div key={f.title} className="card feature">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <h2>Simple, fair pricing</h2>
        <div className="grid-3">
          <div className="card price">
            <h3>Free</h3>
            <p className="price-tag">$0</p>
            <ul>
              <li>50 merges / month</li>
              <li>Up to 50MB per file</li>
              <li>Basic reorder tools</li>
            </ul>
            <a className="btn full" href="#cta">Get started</a>
          </div>
          <div className="card price highlight">
            <div className="ribbon">Most popular</div>
            <h3>Pro</h3>
            <p className="price-tag">$9<span>/mo</span></p>
            <ul>
              <li>Unlimited merges</li>
              <li>Up to 1GB per file</li>
              <li>Page?level editing</li>
              <li>Priority processing</li>
            </ul>
            <a className="btn full" href="#cta">Start free trial</a>
          </div>
          <div className="card price">
            <h3>Team</h3>
            <p className="price-tag">$49<span>/mo</span></p>
            <ul>
              <li>5 seats included</li>
              <li>SSO & audit logs</li>
              <li>API & automation</li>
            </ul>
            <a className="btn full" href="#cta">Contact sales</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQs() {
  const qas = [
    { q: 'Are my files secure?', a: 'Yes. Files are encrypted in transit and auto?deleted after processing.' },
    { q: 'Do you keep my PDFs?', a: 'No. We only keep them temporarily to complete the merge.' },
    { q: 'Will formatting be preserved?', a: 'Absolutely. Fonts, links, and forms remain intact.' },
    { q: 'Do I need to install anything?', a: 'No installs. It runs in your browser on any device.' },
  ];
  return (
    <section className="section" id="faqs">
      <div className="container">
        <h2>FAQs</h2>
        <div className="faqs">
          {qas.map((qa) => (
            <details key={qa.q} className="card">
              <summary>{qa.q}</summary>
              <p>{qa.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="container">
        <h2>Merge your first PDF in under 30 seconds</h2>
        <p>No credit card required. Cancel anytime.</p>
        <div className="actions">
          <a className="btn xl" href="#">Try it free</a>
          <a className="btn xl ghost" href="#pricing">See pricing</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="logo">
          <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
            <path d="M4 7h10a4 4 0 1 1 0 8H9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M9 7v10M9 17h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>MergeMate</span>
        </div>
        <div className="cols">
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faqs">FAQs</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <div>
            <h4>Get help</h4>
            <a href="#">Support</a>
            <a href="#">Status</a>
            <a href="#">Contact</a>
          </div>
        </div>
        <p className="fine">? {new Date().getFullYear()} MergeMate, Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
