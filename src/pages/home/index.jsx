import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import CONTENT from './content.js';
import './site.css';
import logoLight from '../../../public/vireel-logo-light.png';
import logoDark from '../../../public/vireel-logo-dark.png';

// --- Animation helpers ---
const ease = [0.25, 0.1, 0.25, 1];

const cardV = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', stiffness: 280, damping: 24 },
  },
};

function Reveal({ children, delay = 0, y = 28, className, style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

function StaggerGrid({ children, className, style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
    >
      {children}
    </motion.div>
  );
}

// --- Components ---

function Brand() {
  return (
    <div className="brand">
      <img src={logoLight} alt="VIREEL" className="brand-logo" />
    </div>
  );
}

function Banner({ c }) {
  return (
    <div className="banner">
      <span className="b-icon">🧭</span>
      <span>{c.banner}</span>
      <a href="#quiz" className="b-cta">{c.bannerCta} <span>→</span></a>
    </div>
  );
}

function NavDropdown({ items }) {
  return (
    <div className="nav-dropdown">
      {items.map((item, i) => {
        const available = item.status === 'disponible' || item.status === 'available';
        return available ? (
          <Link key={i} to="/formation-bourse-bvmac" className="nav-dropdown-item">
            <span className="nav-dropdown-icon">{item.icon}</span>
            <span className="nav-dropdown-label">{item.label}</span>
            <span className="nav-dropdown-badge nav-dropdown-badge--available">{item.status}</span>
          </Link>
        ) : (
          <a key={i} href="#formations" className="nav-dropdown-item nav-dropdown-item--soon">
            <span className="nav-dropdown-icon">{item.icon}</span>
            <span className="nav-dropdown-label">{item.label}</span>
            <span className="nav-dropdown-badge">{item.status}</span>
          </a>
        );
      })}
    </div>
  );
}

function Header({ c, lang, setLang }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = () => setDropdownOpen(false);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [dropdownOpen]);

  return (
    <div className="nav-wrap">
      <div className="nav">
        <Brand />
        <nav className="nav-links">
          {c.nav.links.map((l, i) =>
            l.hasMenu ? (
              <div
                key={i}
                className="nav-has-dropdown"
                onClick={(e) => { e.stopPropagation(); setDropdownOpen((v) => !v); }}
              >
                <span className={`nav-links-item ${dropdownOpen ? 'active' : ''}`}>
                  {l.label} <span className={`nav-chevron ${dropdownOpen ? 'nav-chevron--open' : ''}`}>▾</span>
                </span>
                {dropdownOpen && <NavDropdown items={c.nav.menu} />}
              </div>
            ) : (
              <a key={i} href={l.href}>{l.label}</a>
            )
          )}
        </nav>
        <div className="nav-right">
          <div className="lang-toggle" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
            <span className={lang === 'fr' ? 'on' : ''}>FR</span>
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
          </div>
          <a href="#contact" className="btn btn-red nav-cta-desktop" style={{ padding: '10px 18px', fontSize: 13 }}>
            {c.nav.cta} <span className="arr">→</span>
          </a>
          <button className="nav-burger" aria-label="Menu" onClick={() => setDrawerOpen(true)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="nav-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="nav-drawer-inner" onClick={(e) => e.stopPropagation()}>
            <div className="nav-drawer-head">
              <Brand />
              <button className="nav-drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Fermer">✕</button>
            </div>
            <nav className="nav-drawer-links">
              {c.nav.links.map((l, i) => (
                <a key={i} href={l.href} onClick={() => setDrawerOpen(false)}>{l.label}</a>
              ))}
              <div className="nav-drawer-formations">
                {c.nav.menu.map((item, i) => {
                  const available = item.status === 'disponible' || item.status === 'available';
                  return available ? (
                    <Link key={i} to="/formation-bourse-bvmac" className="nav-drawer-formation" onClick={() => setDrawerOpen(false)}>
                      <span>{item.icon} {item.label}</span>
                      <span className="nav-dropdown-badge nav-dropdown-badge--available">{item.status}</span>
                    </Link>
                  ) : (
                    <a key={i} href="#formations" className="nav-drawer-formation nav-drawer-formation--soon" onClick={() => setDrawerOpen(false)}>
                      <span>{item.icon} {item.label}</span>
                      <span className="nav-dropdown-badge">{item.status}</span>
                    </a>
                  );
                })}
              </div>
            </nav>
            <div className="nav-drawer-foot">
              <div className="lang-toggle" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
                <span className={lang === 'fr' ? 'on' : ''}>FR</span>
                <span className={lang === 'en' ? 'on' : ''}>EN</span>
              </div>
              <a href="#contact" className="btn btn-red" onClick={() => setDrawerOpen(false)}>
                {c.nav.cta} <span className="arr">→</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Hero({ c, lang }) {
  const h = c.hero;
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="eyebrow">{h.eyebrow}</span>
            <h1 className="hero-h1">
              {lang === 'fr' ? (
                <>Bien investir commence par <em>une bonne formation</em>.</>
              ) : (
                <>Smart investing starts with <em>proper training</em>.</>
              )}
            </h1>
            <p className="hero-sub">{h.sub}</p>
            <p className="hero-sub">{h.sub2}</p>
            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease, delay: 0.25 }}
            >
              <a href="#formations" className="btn btn-red">
                {h.cta1} <span className="arr">→</span>
              </a>
            </motion.div>
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {h.stats.map((s, i) => (
                <motion.div
                  className="hero-stat"
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.5 + i * 0.07 }}
                >
                  <div className="n">
                    {s.num}
                    {s.unit && <span className="u">{s.unit}</span>}
                  </div>
                  <div className="l">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — visual */}
          <motion.div
            style={{ position: 'relative', paddingTop: 16 }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.1 }}
          >
            <div className="hero-visual">
              <div className="frame">
                <img className="frame-img" src="/founder-portrait.jpg" alt="Vireel, fondateur de Umdeny Capital" />
                <span className="frame-label">{h.reelLabel}</span>
                <div className="frame-caption">{h.reelCaption}</div>
              </div>
            </div>
            <motion.div
              className="float-card f1"
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.6 }}
            >
              <div className="ic">★</div>
              <div>
                <div className="num">+ 1M USD</div>
                <div className="lb">{h.stats[0].label} · 2019 →</div>
              </div>
            </motion.div>
            <motion.div
              className="float-card f2"
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.75 }}
            >
              <div className="ic">🛡</div>
              <div>
                <div className="num">100 % régulé</div>
                <div className="lb">COSUMAF · FCA · CySEC</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About({ c, lang }) {
  const a = c.about;
  return (
    <section className="section bg-white" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="about-photo">
              <img className="about-photo-img" src="/founder-alt.jpg" alt="Vireel, fondateur, en conférence" />
              <div className="about-photo-cap">
                <span>Vireel · Fondateur · en conférence</span>
                <em>Praticien, pas théoricien</em>
              </div>
            </div>
            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <span className="pill"><span className="dot"></span>10+ {lang === 'fr' ? 'pays traversés' : 'countries'}</span>
              <span className="pill"><span className="dot"></span>14 {lang === 'fr' ? "ans d'expérience cumulée" : 'years cumulated expertise'}</span>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="eyebrow">{a.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>Une équipe d'experts,<br /><em>une mission claire.</em></>
                : <>Expert team,<br /><em>clear mission.</em></>
              }
            </h2>
            <p className="about-lead">{a.lead}</p>
            {a.paragraphs.map((p, i) => <p className="about-para" key={i}>{p}</p>)}
            <div className="country-row">
              {a.countries.map((co) => (
                <span className="pill" key={co}><span className="dot"></span>{co}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={20}>
          <figure className="team-band">
            <img src="/team.jpg" alt="L'équipe Umdeny Capital" />
            <figcaption>
              <span className="tb-label">L'équipe Umdeny Capital</span>
              <span className="tb-sub">Finance · structuration d'investissement · marchés africains &amp; internationaux</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08} y={16}>
          <div className="reg-card">
            <div>
              <h4>{a.partnersTitle}</h4>
              <div className="partners">
                {a.partners.map((p) => <span className="partner" key={p}>{p}</span>)}
              </div>
            </div>
            <div>
              <h4>{a.regulationsAfrica}</h4>
              <div className="reg-list">
                {a.regulationsAfricaList.map((r) => <span key={r}>{r}</span>)}
              </div>
            </div>
            <div>
              <h4>{a.regulationsIntl}</h4>
              <div className="reg-list">
                {a.regulationsIntlList.map((r) => <span key={r}>{r}</span>)}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Opportunities({ c, lang }) {
  const o = c.opportunities;
  return (
    <section className="section bg-warm" id="opportunities">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{o.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>L'opportunité est là.<em>{o.h2Italic} ?</em></>
                : <>The opportunity is there.<em>{o.h2}</em></>
              }
            </h2>
          </div>
          <p className="sec-lead">{o.lead}</p>
        </Reveal>

        <StaggerGrid className="opp-cards">
          {o.cards.map((card, i) => (
            <motion.article className="opp-card" key={i} variants={cardV}>
              <span className="opp-tag">{card.tag}</span>
              <h3 className="opp-title"><span className="ic">{card.icon}</span><span>{card.title}</span></h3>
              <p className="opp-body">{card.body}</p>
              <div className="opp-highlight">
                <span className="n">{card.highlight}</span>
                <span className="l">{card.highlightLabel}</span>
              </div>
              <p className="opp-body" style={{ fontSize: 14 }}>{card.subBody}</p>
              <p className="opp-tail">{card.tail}</p>
            </motion.article>
          ))}
        </StaggerGrid>

        <Reveal y={20}>
          <div className="stories-head">
            <h3>{o.tradingTitle}</h3>
            <p>{o.tradingLead}</p>
          </div>
        </Reveal>
        <StaggerGrid className="stories-grid">
          {o.stories.map((s, i) => (
            <motion.article className="story" key={i} variants={cardV}>
              <div className="story-avatar">{s.name[0]}</div>
              <div>
                <div className="story-head">
                  <div>
                    <div className="story-name">{s.name}</div>
                    <div className="story-meta">{s.age} · {s.city}</div>
                  </div>
                  <span className="story-tag">{s.tag}</span>
                </div>
                <p className="story-body">{s.body}</p>
                <div className="story-metric">
                  <span className="m">{s.metric}</span>
                  <span className="l">{s.metricLabel}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerGrid>
        <Reveal y={12}><div className="opp-foot">{o.footerLine}</div></Reveal>
      </div>
    </section>
  );
}

function Risks({ c, lang }) {
  const r = c.risks;
  return (
    <section className="section risks">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{r.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>Ces mêmes opportunités peuvent devenir<br /><em>{r.h2Italic}.</em></>
                : <>These same opportunities can become <em>{r.h2Italic}.</em></>
              }
            </h2>
          </div>
          <p className="sec-lead">{r.lead}</p>
        </Reveal>
        <StaggerGrid className="risk-grid">
          {r.stats.map((s, i) => (
            <motion.div className="risk" key={i} variants={cardV}>
              <div className="risk-n">{s.num}</div>
              <div className="risk-src">{s.source}</div>
              <p className="risk-text">{s.text}</p>
            </motion.div>
          ))}
        </StaggerGrid>
        <Reveal y={24}>
          <div className="verity">
            <div>
              <h3>{r.verityTitle}</h3>
              <p style={{ marginTop: 14 }}>{r.verityBody}</p>
              <p>{r.verityClose}</p>
            </div>
            <div className="verity-rule">{r.verityRule}</div>
          </div>
        </Reveal>
        <Reveal y={16}>
          <div className="risks-tagline">
            {lang === 'fr'
              ? <>La formation n'est pas une option. C'est votre <em>première ligne de défense</em> — et votre meilleure stratégie de rendement.</>
              : <>Training isn't optional. It's your <em>first line of defence</em> — and your best return strategy.</>
            }
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Formations({ c, lang }) {
  const f = c.formations;
  const bourse = f.cards[0];
  const others = f.cards.slice(1);
  return (
    <section className="section bg-warm" id="formations">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{f.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>Apprenez les stratégies qui fonctionnent —<br />de praticiens <em>{f.h2Italic}.</em></>
                : <>Learn the strategies that work —<br />from practitioners <em>{f.h2Italic}.</em></>
              }
            </h2>
          </div>
          <p className="sec-lead">{f.lead}</p>
        </Reveal>

        <Reveal y={12}>
          <div className="formats-row">
            <span className="lbl">{f.formatLabel}</span>
            <div className="formats-grid">
              {f.formats.map((x) => <span className="fmt" key={x}>{x}</span>)}
            </div>
          </div>
        </Reveal>

        <Reveal y={24}>
          <div className="formation-bourse">
            <div className="formation-bourse-left">
              <span className="stamp">● {bourse.tag}</span>
              <div className="ic">{bourse.icon}</div>
              <h3>{bourse.title}</h3>
              <div className="sub">{bourse.subtitle}</div>
              <p className="body">{bourse.body}</p>
              <div className="curriculum">
                {bourse.curriculum.map((it, i) => (
                  <div className="item" key={i}>
                    <span className="check">✓</span>
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="formation-bourse-right">
              <h4>{bourse.bonusTitle}</h4>
              <div className="bonus-grid">
                {bourse.bonus.map((b, i) => (
                  <div className="bonus-item" key={i}>
                    <div className="b-ic">{['🛡', '%', '🎯'][i]}</div>
                    <div>
                      <div className="b-t">{b.t}</div>
                      <div className="b-d">{b.d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <h4 style={{ marginTop: 8 }}>{lang === 'fr' ? 'Tarification' : 'Pricing'}</h4>
              <div className="pricing-table">
                {bourse.pricingTable.map((p, i) => (
                  <div className="price-row" key={i}>
                    <div>
                      <div className="price-label">{p.label}</div>
                      <div className="price-xaf">
                        {p.xafCross && <span style={{ textDecoration: 'line-through', marginRight: 6, color: '#aaa' }}>{p.xafCross}</span>}
                        {p.xaf}
                      </div>
                    </div>
                    {p.crossPrice && <div className="price-cross">{p.crossPrice}</div>}
                    <div className="price-main">{p.price}<span className="suf">{p.suffix}</span></div>
                  </div>
                ))}
              </div>
              <div className="payment-row">
                <span className="lbl">{bourse.paymentLabel} :</span>
                {bourse.payment.map((p) => <span className="pm" key={p}>{p}</span>)}
              </div>
              <div className="form-ctas">
                <Link to="/formation-bourse-bvmac" className="btn btn-red">{bourse.cta} <span className="arr">→</span></Link>
                <a href="#contact" className="btn btn-ghost">{bourse.cta2} <span className="arr">→</span></a>
              </div>
            </div>
          </div>
        </Reveal>

        <StaggerGrid className="formation-soon">
          {others.map((card, i) => (
            <motion.article className="formation-card" key={i} variants={cardV}>
              <span className="stamp">{card.tag}</span>
              <div className="ic">{card.icon}</div>
              <div>
                <h3>{card.title}</h3>
                <div className="sub">{card.subtitle}</div>
              </div>
              <p className="body">{card.body}</p>
              <div className="curriculum-light">
                {card.curriculum.map((it, j) => <div className="item" key={j}>{it}</div>)}
              </div>
              <a href="#contact" className="btn btn-ghost">{card.cta} <span className="arr">→</span></a>
            </motion.article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

function GalleryCard({ item, containerRef, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, root: containerRef, margin: '0px 0px -40px 0px' });
  return (
    <motion.figure
      ref={ref}
      className="g-card"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
      animate={inView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 340, damping: 22 } }}
    >
      <img src={item.src} alt={item.label} loading="lazy" width={item.w} height={item.h} />
      <span className="g-zoom" aria-hidden="true">⌖</span>
      <figcaption className="g-cap">
        <span className="g-tag">{item.tag}</span>
        <span className="g-label">{item.label}</span>
      </figcaption>
    </motion.figure>
  );
}

function Gallery({ c, lang }) {
  const g = c.gallery;
  const [active, setActive] = useState(null);
  const items = g.items;
  const containerRef = useRef(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % items.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, items.length]);

  return (
    <section className="section gallery" id="galerie">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{g.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>VIREEL, ce sont d'abord <em>{g.h2Italic}.</em></>
                : <>VIREEL is, first of all, <em>{g.h2Italic}.</em></>
              }
            </h2>
          </div>
          <p className="sec-lead">{g.lead}</p>
        </Reveal>

        <Reveal y={16}>
          <div className="gallery-stats">
            {g.stats.map((s, i) => (
              <div className="g-stat" key={i}>
                <div className="n">{s.num}</div>
                <div className="l">{s.label}</div>
              </div>
            ))}
            <span className="gallery-hint">{g.hint}</span>
          </div>
        </Reveal>

        <div className="gallery-scroll" ref={containerRef}>
          <div className="gallery-grid">
            {items.map((it, i) => (
              <GalleryCard key={i} item={it} containerRef={containerRef} onClick={() => setActive(i)} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActive(null)}
          >
            <button className="lb-close" onClick={() => setActive(null)} aria-label="Fermer">✕</button>
            <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + items.length) % items.length); }} aria-label="Précédent">‹</button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                className="lb-fig lb-fig-wide"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              >
                <img src={items[active].src} alt={items[active].label} />
                <figcaption>
                  <span>{items[active].label}</span>
                  <span className="lb-count">{active + 1} / {items.length}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % items.length); }} aria-label="Suivant">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Testimonials({ c, lang }) {
  const t = c.testimonials;
  const [active, setActive] = useState(null);
  const items = t.items;

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % items.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, items.length]);

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>Ce qu'ils <em>{t.h2Italic}.</em></>
                : <>What they <em>{t.h2Italic}.</em></>
              }
            </h2>
          </div>
          <p className="sec-lead">{t.lead}</p>
        </Reveal>

        <div className="h-scroll-wrap">
          <button className="h-scroll-btn h-scroll-btn--prev" onClick={() => document.getElementById('testi-scroll').scrollBy({ left: -320, behavior: 'smooth' })} aria-label="Précédent">‹</button>
          <div className="testi-scroll" id="testi-scroll">
            {items.map((it, i) => (
              <motion.figure
                className="testi-shot-card"
                key={i}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px 0px -80px' }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.07 }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 340, damping: 22 } }}
              >
                <div className="testi-shot">
                  <img src={it.src} alt={it.label} loading="lazy" width={it.w} height={it.h} />
                  <span className="proof-zoom" aria-hidden="true">⌖</span>
                  <span className="testi-channel">{it.channel}</span>
                </div>
                <figcaption className="testi-shot-cap">
                  <span className="ts-quote">{it.label}</span>
                  <span className="ts-who"><span className="dot"></span>{it.who}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <button className="h-scroll-btn h-scroll-btn--next" onClick={() => document.getElementById('testi-scroll').scrollBy({ left: 320, behavior: 'smooth' })} aria-label="Suivant">›</button>
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActive(null)}
          >
            <button className="lb-close" onClick={() => setActive(null)} aria-label="Fermer">✕</button>
            <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + items.length) % items.length); }} aria-label="Précédent">‹</button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                className="lb-fig"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              >
                <img src={items[active].src} alt={items[active].label} />
                <figcaption>
                  <span>{items[active].who} · {items[active].label}</span>
                  <span className="lb-count">{active + 1} / {items.length}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % items.length); }} aria-label="Suivant">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Proofs({ c, lang }) {
  const p = c.proofs;
  const [active, setActive] = useState(null);
  const shown = p.items;

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % shown.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + shown.length) % shown.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, shown.length]);

  return (
    <section className="section proofs" id="proofs">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">{p.eyebrow}</span>
            <h2 className="sec-h2">
              {lang === 'fr'
                ? <>Des retraits réels, <em>{p.h2Italic}.</em></>
                : <>Real, <em>{p.h2Italic}</em> withdrawals.</>
              }
            </h2>
          </div>
          <p className="sec-lead">{p.lead}</p>
        </Reveal>

        <div className="proofs-bar single">
          <span className="proofs-hint">{p.hint}</span>
        </div>

        <div className="h-scroll-wrap">
          <button className="h-scroll-btn h-scroll-btn--prev" onClick={() => document.getElementById('proofs-scroll').scrollBy({ left: -300, behavior: 'smooth' })} aria-label="Précédent">‹</button>
          <div className="proofs-scroll" id="proofs-scroll">
            {shown.map((it, i) => (
              <motion.figure
                className="proof-card"
                key={i}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px 0px -80px' }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.07 }}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 340, damping: 22 } }}
              >
                <div className="proof-shot">
                  <img src={it.src} alt={it.label} loading="lazy" width={it.w} height={it.h} />
                  <span className="proof-zoom" aria-hidden="true">⌖</span>
                  <span className="proof-tag pay">{it.tag}</span>
                </div>
                <figcaption className="proof-cap">
                  <span className="dot"></span>{it.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <button className="h-scroll-btn h-scroll-btn--next" onClick={() => document.getElementById('proofs-scroll').scrollBy({ left: 300, behavior: 'smooth' })} aria-label="Suivant">›</button>
        </div>

        <p className="proofs-disclaimer">{p.disclaimer}</p>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActive(null)}
          >
            <button className="lb-close" onClick={() => setActive(null)} aria-label="Fermer">✕</button>
            <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + shown.length) % shown.length); }} aria-label="Précédent">‹</button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                className="lb-fig"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              >
                <img src={shown[active].src} alt={shown[active].label} />
                <figcaption>
                  <span>{shown[active].label}</span>
                  <span className="lb-count">{active + 1} / {shown.length}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % shown.length); }} aria-label="Suivant">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Quiz({ c, lang }) {
  const q = c.quiz;
  return (
    <section className="section bg-white" id="quiz">
      <div className="container">
        <Reveal y={32}>
          <div className="quiz-band">
            <div>
              <span className="eyebrow">{q.eyebrow}</span>
              <h2>
                {lang === 'fr' ? (
                  <>Vous pensez vous connaître en tant qu'investisseur. <em>{q.h2Italic} ?</em></>
                ) : (
                  <>You think you know yourself as an investor. <em>{q.h2Italic}?</em></>
                )}
              </h2>
              <p>{q.lead}</p>
              <ul className="quiz-points">
                {q.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="quiz-card">
              <div className="ic">🧭</div>
              <h4>{lang === 'fr' ? 'Quiz patrimonial' : 'Wealth profile quiz'}</h4>
              <p>{q.body}</p>
              <p style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>{q.result}</p>
              <a href="https://business.umdeny.com/quiz?utm_source=vireel&utm_medium=site&utm_campaign=quiz" className="btn btn-red" style={{ width: '100%' }}>
                {q.cta} <span className="arr">→</span>
              </a>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--mute)', textAlign: 'center' }}>
                {q.ctaSub}
              </div>
            </div>
            <div className="quiz-tail">
              <span>{c.hero.cta2}</span>
              <a href="https://umdeny.com" className="btn btn-light">
                {lang === 'fr' ? "Nos véhicules d'investissement" : 'Our investment vehicles'} <span className="arr">↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ c }) {
  const f = c.footer;
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              <img src={logoDark} alt="VIREEL" className="brand-logo brand-logo-footer" />
            </div>
            <p style={{ maxWidth: 320, fontSize: 13.5, color: 'rgba(255,255,255,0.7)' }}>
              {f.tagline}
            </p>
          </div>
          {f.cols.map((col, i) => (
            <div key={i}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.text}><a href={l.href}>{l.text}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-disclaim">
          <p>{f.disclaimer}</p>
        </div>
        <div className="footer-legal">
          <span>{f.legal}</span>
          <a href="https://umdeny.com" target="_blank" rel="noopener noreferrer">MERIAZ · Cream Corporate</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [lang, setLang] = useState('fr');
  const c = CONTENT[lang];

  return (
    <div className="site-root v1">
      <Banner c={c} />
      <Header c={c} lang={lang} setLang={setLang} />
      <Hero c={c} lang={lang} />
      <About c={c} lang={lang} />
      <Opportunities c={c} lang={lang} />
      <Risks c={c} lang={lang} />
      <Formations c={c} lang={lang} />
      <Gallery c={c} lang={lang} />
      <Testimonials c={c} lang={lang} />
      <Proofs c={c} lang={lang} />
      <Quiz c={c} lang={lang} />
      <Footer c={c} />
    </div>
  );
}
