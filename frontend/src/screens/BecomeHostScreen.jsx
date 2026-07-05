import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';

const WHY = [
  { icon: 'sparkle',    title: 'Editorial placement', body: 'Your property is presented with serious photography and prose written by people who have stayed there.' },
  { icon: 'compass',    title: 'Quality guests',      body: 'Travellers who choose Nestoria are looking for considered stays. Cancellation rates run under 4%.' },
  { icon: 'shield',     title: '10% flat fee',        body: 'No listing fee, no per-stay surcharge, no surge pricing. The maths is predictable.' },
  { icon: 'calendar',   title: 'Monthly payouts',     body: 'Paid on the 1st, net of refunds. Bank transfer or UPI.' },
];

const STEPS = [
  { n: 1, title: 'Submission', body: 'Share the details of your property with us. Our editorial team reviews every application and responds within a week.' },
  { n: 2, title: 'Curation',   body: 'We visit your property (or arrange specialized remote photography), craft your editorial listing, and prepare your digital presence.' },
  { n: 3, title: 'Launch',     body: 'Your property goes live. You retain full control of bookings and pricing through our minimalist Host workspace.' },
];

export default function BecomeHostScreen() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container-wide">
          <div className="hero-grid">
            <div className="fade-up">
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-line" />
                <span className="eyebrow">Host with us</span>
              </div>
              <h1 className="h-display hero-title">
                For properties<br/>
                <em>with character,</em><br/>
                and hosts with vision.
              </h1>
              <p className="hero-sub">
                We partner with independent hoteliers and homeowners who treat hospitality as an art form. We reject mass listings and algorithmic races to the bottom. We offer a curated collection of stays worth travelling for.
              </p>
              <div className="row mt-6" style={{ gap: 12, flexWrap: 'wrap' }}>
                <Link to="/login?role=host" className="btn btn-accent btn-lg">
                  Submit your property <Icon name="arrow-right" size={14} />
                </Link>
                <a href="#how" className="btn btn-ghost btn-lg">The process</a>
              </div>
            </div>
            <div className="fade-up d2">
              <div className="hero-image-frame">
                <Photo hue="forest" src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80&auto=format&fit=crop" alt="Resort" />
                <div className="hero-photo-meta">
                  <div>
                    <div className="serif" style={{ fontSize: 22, lineHeight: 1.1 }}>Mandrem Saltwater House</div>
                    <div className="mono mt-2">Mandrem · Goa</div>
                  </div>
                  <div className="mono">est. 2018</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS & WHY */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden', padding: '120px 0' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <Photo hue="ocean" src="https://images.unsplash.com/photo-1499696954203-b827e8574e0d?q=80&w=2000&auto=format&fit=crop" alt="Resort" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(24, 18, 14, 0.75)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}/>
        </div>

        <div className="container-wide" style={{ position: 'relative', zIndex: 1, color: 'white' }}>
          <div className="stats-grid mb-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: 48 }}>
            <div><div className="stat-num" style={{ color: 'white' }}>10%</div><div className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Flat commission</div></div>
            <div><div className="stat-num" style={{ color: 'white' }}>4<span style={{fontSize:24,opacity:.5}}>%</span></div><div className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Cancellation rate</div></div>
            <div><div className="stat-num" style={{ color: 'white' }}>24h</div><div className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Avg payout time</div></div>
            <div><div className="stat-num" style={{ color: 'white' }}>4.8</div><div className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Avg guest rating</div></div>
          </div>

          <div className="section-head">
            <div className="section-title">
              <div className="eyebrow mb-3" style={{ color: 'rgba(255,255,255,0.85)' }}>— The collective</div>
              <h2 className="h-1" style={{ color: 'white' }}>Elevating independent hospitality.</h2>
            </div>
          </div>
          <div className="grid-features-4 mt-8">
            {WHY.map((w) => (
              <div key={w.title} className="card-flat" style={{ padding: 32, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                <span style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.1)', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={w.icon} size={20} />
                </span>
                <h3 className="serif mt-6" style={{ fontSize: 22, lineHeight: 1.2 }}>{w.title}</h3>
                <p className="mt-3" style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <div className="section-head">
            <div className="section-title">
              <div className="eyebrow mb-3">— Onboarding</div>
              <h2 className="h-1">A seamless transition.</h2>
            </div>
          </div>
          <div className="grid-features-3">
            {STEPS.map((s) => (
              <div key={s.n} className="card-flat" style={{ padding: 32, position: 'relative' }}>
                <div className="serif" style={{ fontSize: 64, lineHeight: 1, color: 'var(--accent)', opacity: 0.85 }}>0{s.n}</div>
                <h3 className="serif mt-3" style={{ fontSize: 24, lineHeight: 1.2 }}>{s.title}</h3>
                <p className="text-muted mt-3" style={{ fontSize: 14, lineHeight: 1.65 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="section" style={{ background: 'var(--bg-inset)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ maxWidth: 880, textAlign: 'center' }}>
          <div className="eyebrow mb-3">— From a host</div>
          <p className="serif" style={{ fontSize: 36, lineHeight: 1.25, color: 'var(--ink)', maxWidth: 760, margin: '0 auto' }}>
            "The guests from Nestoria don't arrive with a checklist. They arrive seeking an experience, and they respect the space exactly as we do."
          </p>
          <div className="row mt-6" style={{ justifyContent: 'center', gap: 12 }}>
            <span className="avatar">A</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>Ayesha Khan</div>
              <div className="text-muted" style={{ fontSize: 12 }}>Kashmir Zenith Villa · Host since 2024</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-wide">
          <div className="card cta-card">
            <div>
              <div className="eyebrow mb-3">— Join us</div>
              <h2 className="h-1" style={{ maxWidth: 580 }}>Become a founding host.</h2>
              <p className="section-sub mt-3" style={{ maxWidth: 480 }}>
                Sign up, fill in the wizard, upload your photographs. We take it from there.
              </p>
            </div>
            <div className="stack" style={{ '--gap': '12px' }}>
              <Link to="/login?role=host" className="btn btn-accent btn-lg">
                Apply to host <Icon name="arrow-right" size={14} />
              </Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">Talk to a human first</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
