import { useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  rewindRevivalAddOns,
  rewindRevivalEmail,
  rewindRevivalFaqs,
  rewindRevivalFormats,
  rewindRevivalHero,
  rewindRevivalHeroAlt,
  rewindRevivalMailto,
  rewindRevivalPackages,
  rewindRevivalPromises,
  rewindRevivalQuoteMailto,
  rewindRevivalServices,
  rewindRevivalSteps,
  rewindRevivalTrust,
  rewindRevivalJsonLd,
} from './data/rewindRevival';
import './RewindRevival.css';

export default function RewindRevival() {
  const [qty, setQty] = useState(5);
  const [tierPrice, setTierPrice] = useState(79);
  const year = new Date().getFullYear();

  const selectedPackage = rewindRevivalPackages.find((item) => item.price === tierPrice) ?? rewindRevivalPackages[1];
  const estimate = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(qty * selectedPackage.price),
    [qty, selectedPackage.price],
  );
  const quoteHref = rewindRevivalQuoteMailto({
    tapes: qty,
    service: `${selectedPackage.name} — $${selectedPackage.price}/tape`,
    amount: estimate,
  });

  useEffect(() => {
    const id = 'rewind-revival-jsonld';
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement('script');
      tag.id = id;
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.text = rewindRevivalJsonLd();
    return () => tag?.remove();
  }, []);

  function clampQty(value: number) {
    if (!Number.isFinite(value)) return 1;
    return Math.max(1, Math.min(500, Math.round(value)));
  }

  return (
    <div className="rewind-revival">
      <Analytics />
      <header className="nav">
        <div className="wrap navin">
          <a className="brand" href="/rewind-revival">
            REWIND <span>REVIVAL</span>
          </a>
          <nav className="links" aria-label="Rewind Revival">
            <a href="#services">Services</a>
            <a href="#process">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a className="site-home" href="/">
              JimWashkau.com
            </a>
          </nav>
          <a className="btn" href="#quote">
            Get an estimate
          </a>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <div className="eyebrow">Video preservation · Restoration · Storytelling</div>
              <h1>
                Your memories deserve <em>a second life.</em>
              </h1>
              <p>
                Those family tapes hold more than old footage. They hold voices, milestones, and moments you thought were
                gone. We bring them into today, carefully and beautifully.
              </p>
              <div className="actions">
                <a className="btn" href="#quote">
                  Start your project
                </a>
                <a className="btn outline" href="#process">
                  See how it works
                </a>
              </div>
              <p className="hero-note">{rewindRevivalFormats}</p>
            </div>
            <div className="hero-art">
              <img src={rewindRevivalHero} alt={rewindRevivalHeroAlt} />
            </div>
          </div>
        </section>
        <div className="trust">
          <div className="wrap trustin">
            {rewindRevivalTrust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <section id="services">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">More than a transfer</div>
              <h2>Preserve it. Restore it. Share it.</h2>
              <p>
                Start with a clean digital copy, then choose the level of restoration and storytelling that makes sense for
                your footage.
              </p>
            </div>
            <div className="services">
              {rewindRevivalServices.map((item) => (
                <article className="service" key={item.num}>
                  <div className="num">{item.num}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="darkband" id="process">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">Simple from start to finish</div>
              <h2>Four steps. A lifetime of memories.</h2>
              <p>We keep the process clear, personal, and careful at every stage.</p>
            </div>
            <div className="steps">
              {rewindRevivalSteps.map((item) => (
                <div className="step" key={item.num}>
                  <b>{item.num}</b>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="pricing" id="pricing">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">Straightforward starting prices</div>
              <h2>Choose the level of revival.</h2>
              <p>Per-tape starting prices. Final quotes depend on tape length, condition, format, and the work requested.</p>
            </div>
            <div className="pricegrid">
              {rewindRevivalPackages.map((item) => (
                <article className={`pricecard${item.featured ? ' featured' : ''}`} key={item.id}>
                  <div className="popular">{item.featured ? 'Most requested' : '\u00a0'}</div>
                  <h3>{item.name}</h3>
                  <div className="price">
                    ${item.price} <small>{item.priceNote}</small>
                  </div>
                  <p>{item.summary}</p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className="btn" href="#quote" onClick={() => setTierPrice(item.price)}>
                    {item.cta}
                  </a>
                </article>
              ))}
            </div>
            <p className="fine">
              *Story Edit pricing is a starting point and may change with footage length and editing complexity.{' '}
              {rewindRevivalAddOns.join(', ')} are quoted as add-ons.
            </p>
          </div>
        </section>
        <section id="quote">
          <div className="wrap">
            <div className="section-head">
              <div className="kicker">Plan your project</div>
              <h2>Get a quick starting estimate.</h2>
              <p>Use the calculator as a guide, then request a review for a firm quote.</p>
            </div>
            <div className="calculator">
              <div>
                <h3>How many tapes are waiting to be rediscovered?</h3>
                <p>
                  Choose a service level and enter an approximate quantity. Damaged, moldy, unusually long, or hard-to-play
                  tapes may require a separate assessment.
                </p>
                <p>
                  <strong>No obligation.</strong> This is an estimate, not a confirmed order.
                </p>
              </div>
              <div className="calcbox">
                <div className="field">
                  <label htmlFor="qty">Number of tapes</label>
                  <input
                    id="qty"
                    type="number"
                    min={1}
                    max={500}
                    step={1}
                    value={qty}
                    onChange={(event) => setQty(clampQty(Number(event.target.value) || 1))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="tier">Service level</label>
                  <select
                    id="tier"
                    value={tierPrice}
                    onChange={(event) => setTierPrice(Number(event.target.value))}
                  >
                    {rewindRevivalPackages.map((item) => (
                      <option key={item.id} value={item.price}>
                        {item.name} — ${item.price}/tape
                        {item.id === 'story-edit' ? ' starting' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="estimate">
                  <span>Starting estimate</span>
                  <strong id="total">{estimate}</strong>
                </div>
                <p className="fine">Shipping, media, add-ons, and special handling are not included.</p>
                <a className="btn" href={quoteHref}>
                  Request this quote
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="promise">
          <div className="wrap promise-grid">
            <div>
              <div className="kicker">Care comes first</div>
              <h2>Your tapes are irreplaceable. We treat them that way.</h2>
              <p>
                Digitizing is only part of the job. Clear handling, privacy, and honest expectations matter just as much as
                picture quality.
              </p>
            </div>
            <div className="promise-list">
              {rewindRevivalPromises.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="wrap restoration">
            <div>
              <div className="kicker">A modern finish, not a fake past</div>
              <h2>Better viewing. Same memories.</h2>
              <p>
                Old footage can benefit from careful cleanup, but no process can recreate detail that was never captured. We
                aim for natural, faithful results rather than an over-processed look.
              </p>
              <p>
                Restoration options may include deinterlacing, noise reduction, color balancing, stabilization, and
                resolution enhancement where the source supports it.
              </p>
            </div>
            <div className="panel">
              <img src={rewindRevivalHero} alt="Rewind Revival concept board for restoration and sharing services" />
            </div>
          </div>
        </section>
        <section id="faq">
          <div className="wrap faq">
            <div className="section-head">
              <div className="kicker">Good to know</div>
              <h2>Frequently asked questions</h2>
            </div>
            {rewindRevivalFaqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="cta" id="contact">
          <div className="wrap ctain">
            <h2>Some moments are too important to leave on a shelf.</h2>
            <a className="btn" href={rewindRevivalMailto}>
              Contact Rewind Revival
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <div>
            <strong className="brand">
              REWIND <span>REVIVAL</span>
            </strong>
            <br />
            Give your memories a second life.
          </div>
          <div>
            Las Vegas, Nevada · Local drop-off and mail-in service planned
            <br />
            <a href={rewindRevivalMailto}>{rewindRevivalEmail}</a>
          </div>
          <div>
            © {year} Rewind Revival · <a href="/">JimWashkau.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
