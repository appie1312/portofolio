import { useMemo, useState } from 'react'
import './gmos.css'

const initialTransactions = [
  { name: 'Albert Heijn', category: 'Boodschappen', date: 'Vandaag', amount: -42.85, icon: 'basket2' },
  { name: 'Salaris', category: 'Inkomen', date: 'Gisteren', amount: 3412.60, icon: 'briefcase' },
  { name: 'Spotify', category: 'Abonnementen', date: '24 okt', amount: -12.99, icon: 'music-note-beamed' },
  { name: 'NS Reizigers', category: 'Vervoer', date: '23 okt', amount: -104, icon: 'train-front' },
]

const planning = [
  { day: 'Vandaag', items: [['Albert Heijn', 'Boodschappen', -42.85], ['Koffiebar Noord', 'Eten & drinken', -4.50]] },
  { day: 'Morgen · 30 okt', items: [['Zorgverzekering', 'Vaste last', -148.95]] },
  { day: '1 november', items: [['Huur', 'Wonen', -1245], ['Spotify', 'Abonnement', -12.99]] },
  { day: '5 november', items: [['Salaris', 'Inkomen', 3412.60]] },
]

const euro = (amount) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(amount)

function Icon({ name, className = '' }) { return <i className={`bi bi-${name} ${className}`} aria-hidden="true" /> }

export default function GmosApp() {
  const [screen, setScreen] = useState('Overzicht')
  const [dark, setDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false)
  const [transactions, setTransactions] = useState(initialTransactions)
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState('')
  const [dismissed, setDismissed] = useState(false)
  const [onboarded, setOnboarded] = useState(true)
  const nav = [{ name: 'Overzicht', icon: 'square.grid.2x2' }, { name: 'Planning', icon: 'calendar3' }, { name: 'Terugkerend', icon: 'arrow-repeat' }, { name: 'Transacties', icon: 'list-ul' }]
  const visibleTransactions = useMemo(() => transactions.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(query.toLowerCase())), [transactions, query])

  function notice(message) { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  function openDetail(title, subtitle = 'Demonstratiedata · niet verbonden met een bank') { setSheet({ title, subtitle }) }
  function confirmTransaction() {
    const label = document.querySelector('#gmos-tx-name')?.value?.trim()
    const amount = Number(document.querySelector('#gmos-tx-amount')?.value)
    if (!label || !amount) { notice('Vul een omschrijving en bedrag in.'); return }
    setTransactions((list) => [{ name: label, category: 'Handmatig', date: 'Zojuist', amount: -Math.abs(amount), icon: 'receipt' }, ...list])
    setSheet(null); notice('Transactie toegevoegd aan je demonstratieoverzicht.')
  }

  return <div className={`gm-app${dark ? ' gm-dark' : ''}`}>
    <div className="gm-device">
      <header className="gm-topbar"><a className="gm-wordmark" href="/gmos" onClick={(event) => { event.preventDefault(); setScreen('Overzicht') }}><span className="gm-mark">G</span><span>GMOS</span></a><div className="gm-top-actions"><span className="gm-demo-pill"><span /> DEMO</span><button className="gm-icon-button" aria-label="Meldingen" onClick={() => openDetail('Meldingen')}><Icon name="bell" /></button></div></header>
      <main className="gm-main" key={screen}>
        {screen === 'Overzicht' && <>
          <div className="gm-heading-row"><div><p className="gm-eyebrow">WOENSDAG 29 OKTOBER</p><h1>Goedemorgen, Abdul</h1><p className="gm-muted">Zo staat je geld ervoor.</p></div><div className="gm-avatar">A</div></div>
          <section className="gm-balance-card"><div className="gm-card-top"><span>Ruimte tot salaris</span><button aria-label="Meer informatie" onClick={() => openDetail('Ruimte tot salaris')}><Icon name="info-circle" /></button></div><div className="gm-balance">€ 864<span>,21</span></div><div className="gm-balance-caption"><span className="gm-trend"><Icon name="arrow-up-right" /> € 28,80</span> per dag beschikbaar</div><div className="gm-progress"><span /></div><div className="gm-progress-labels"><span>Nu · 29 okt</span><span>Salaris · 5 nov</span></div><div className="gm-balance-breakdown"><div><span>Saldo nu</span><strong>€ 2.456,76</strong></div><div><span>Vaste lasten</span><strong>− € 1.592,55</strong></div><div><span>Verwacht inkomen</span><strong className="gm-positive">+ € 0,00</strong></div></div></section>
          {!dismissed && <button className="gm-alert gm-alert-amber" onClick={() => openDetail('Twijfelgeval: NS Reizigers', 'We zagen dit bedrag drie maanden achter elkaar rond de 28e.')}><span className="gm-alert-icon"><Icon name="question-lg" /></span><span><strong>Is NS Reizigers een vaste last?</strong><small>€ 104,00 · tik om te bekijken</small></span><Icon name="chevron-right" /></button>}
          <div className="gm-section-heading"><h2>Eerstvolgende</h2><button onClick={() => setScreen('Planning')}>Planning <Icon name="arrow-right" /></button></div>
          <button className="gm-next-card" onClick={() => openDetail('Aankomende uitgaven', 'Je geplande transacties zijn demonstratiedata.')}><div><small>VANDAAG</small><strong>Albert Heijn</strong><span>Boodschappen</span></div><strong>− € 42,85</strong></button>
          <p className="gm-footnote"><Icon name="shield-check" /> Voorbeeldgegevens · geen bankrekening gekoppeld</p>
        </>}
        {screen === 'Planning' && <><p className="gm-eyebrow">JE GELD, VOORUIT BEKEKEN</p><h1>Planning</h1><p className="gm-muted">Verwachte inkomsten en uitgaven.</p><div className="gm-plan-summary"><span>Komende 30 dagen</span><strong>€ 864,21 <small>over na vaste lasten</small></strong></div>{planning.map((group) => <section className="gm-plan-group" key={group.day}><h2>{group.day}</h2>{group.items.map(([name, category, amount]) => <button className="gm-row" key={name} onClick={() => openDetail(name, category)}><span className="gm-row-icon"><Icon name={amount > 0 ? 'arrow-down-left' : 'arrow-up-right'} /></span><span className="gm-row-copy"><strong>{name}</strong><small>{category}</small></span><strong className={amount > 0 ? 'gm-positive' : ''}>{amount > 0 ? '+' : '−'} {euro(Math.abs(amount))}</strong></button>)}</section>)}</>}
        {screen === 'Terugkerend' && <><p className="gm-eyebrow">MAANDELIJKSE PATRONEN</p><h1>Terugkerend</h1><p className="gm-muted">Herken je vaste inkomsten en uitgaven.</p><div className="gm-stat-grid"><div><small>Vaste lasten</small><strong>€ 1.592,55</strong><span>per maand</span></div><div><small>Volgende maand</small><strong>€ 1.406,94</strong><span>verwacht</span></div></div>{[['Huur', 'Wonen · iedere 1e', 1245], ['Zorgverzekering', 'Gezondheid · iedere 30e', 148.95], ['Spotify', 'Abonnement · iedere 1e', 12.99], ['Internet', 'Wonen · iedere 12e', 55.61]].map(([name, cat, amount]) => <button className="gm-row" key={name} onClick={() => openDetail(name, cat)}><span className="gm-row-icon"><Icon name="arrow-repeat" /></span><span className="gm-row-copy"><strong>{name}</strong><small>{cat}</small></span><strong>− {euro(amount)}</strong><Icon name="chevron-right" /></button>)}<button className="gm-outline-button" onClick={() => openDetail('Vaste last toevoegen', 'Deze actie wijzigt alleen je demo-interface.')}><Icon name="plus-lg" /> Vaste last toevoegen</button></>}
        {screen === 'Transacties' && <><p className="gm-eyebrow">ALLE BIJ- EN AFSCHRIJVINGEN</p><h1>Transacties</h1><p className="gm-muted">Een lokaal overzicht met demonstratiedata.</p><label className="gm-search"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Zoek transacties" /></label><div className="gm-filter-chips"><button className="selected">Alles</button><button onClick={() => setQuery('inkomen')}>Inkomsten</button><button onClick={() => setQuery('')}>Uitgaven</button></div>{visibleTransactions.map((item) => <button className="gm-row" key={`${item.name}-${item.date}`} onClick={() => openDetail(item.name, `${item.category} · ${item.date}`)}><span className="gm-row-icon"><Icon name={item.icon} /></span><span className="gm-row-copy"><strong>{item.name}</strong><small>{item.category} · {item.date}</small></span><strong className={item.amount > 0 ? 'gm-positive' : ''}>{item.amount > 0 ? '+' : '−'} {euro(Math.abs(item.amount))}</strong></button>)}<button className="gm-add-button" onClick={() => setSheet({ title: 'Transactie toevoegen', form: true })}><Icon name="plus-lg" /> Transactie toevoegen</button></>}
        {screen === 'Instellingen' && <><p className="gm-eyebrow">JOUW APP</p><h1>Instellingen</h1><p className="gm-muted">Pas GMOS aan zoals jij het fijn vindt.</p><section className="gm-settings-card"><div className="gm-setting-row"><span className="gm-row-icon"><Icon name="moon-stars" /></span><span className="gm-row-copy"><strong>Donkere modus</strong><small>Weergave van de app</small></span><button className={`gm-switch${dark ? ' on' : ''}`} role="switch" aria-checked={dark} onClick={() => setDark(!dark)}><span /></button></div><button className="gm-setting-row" onClick={() => setScreen('Onboarding')}><span className="gm-row-icon"><Icon name="link-45deg" /></span><span className="gm-row-copy"><strong>Bankrekening</strong><small>Niet gekoppeld · alleen demo</small></span><Icon name="chevron-right" /></button><button className="gm-setting-row" onClick={() => openDetail('Privacy & gegevens')}><span className="gm-row-icon"><Icon name="shield-lock" /></span><span className="gm-row-copy"><strong>Privacy & gegevens</strong><small>Je gegevens blijven op dit apparaat</small></span><Icon name="chevron-right" /></button><button className="gm-setting-row" onClick={() => openDetail('Over GMOS', 'Get Money Or Suffer · versie 1.0 (demo)')}><span className="gm-row-icon"><Icon name="info-circle" /></span><span className="gm-row-copy"><strong>Over GMOS</strong><small>Versie 1.0</small></span><Icon name="chevron-right" /></button></section><p className="gm-footnote"><Icon name="exclamation-circle" /> Er is geen echte bankkoppeling of account.</p></>}
        {screen === 'Onboarding' && <div className="gm-onboarding"><div className="gm-onboard-logo"><Icon name="graph-up-arrow" /></div><p className="gm-eyebrow">WELKOM BIJ GMOS</p><h1>Krijg grip op je geld.</h1><p className="gm-muted">GMOS laat zien wat je kunt uitgeven tot je volgende salaris. In deze demo blijven alle bedragen voorbeelden.</p><div className="gm-onboard-note"><Icon name="shield-check" /><span><strong>Jouw geld blijft van jou</strong><small>Er is nog geen bankverbinding beschikbaar.</small></span></div><button className="gm-primary-button" onClick={() => { setOnboarded(true); setScreen('Overzicht') }}>Bekijk de demo <Icon name="arrow-right" /></button><button className="gm-text-button" onClick={() => setScreen('Instellingen')}>Terug naar instellingen</button></div>}
      </main>
      <nav className="gm-tabbar" aria-label="GMOS navigatie">{nav.map((item) => <button key={item.name} className={screen === item.name ? 'active' : ''} onClick={() => setScreen(item.name)}><Icon name={item.icon} /><span>{item.name}</span></button>)}<button className={screen === 'Instellingen' ? 'active' : ''} onClick={() => setScreen('Instellingen')}><Icon name="person-circle" /><span>Meer</span></button></nav>
    </div>
    {sheet && <div className="gm-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) setSheet(null) }}><section className="gm-sheet" role="dialog" aria-modal="true" aria-labelledby="gm-sheet-title"><div className="gm-sheet-grabber" /><button className="gm-sheet-close" aria-label="Sluiten" onClick={() => setSheet(null)}><Icon name="x-lg" /></button><p className="gm-eyebrow">GMOS DEMO</p><h2 id="gm-sheet-title">{sheet.title}</h2><p className="gm-muted">{sheet.subtitle || 'Alle bedragen zijn demonstratiedata. GMOS is niet verbonden met ING of een andere bank.'}</p>{sheet.form ? <div className="gm-tx-form"><label>Omschrijving<input id="gmos-tx-name" placeholder="Bijvoorbeeld lunch" /></label><label>Bedrag<input id="gmos-tx-amount" inputMode="decimal" type="number" min="0.01" step="0.01" placeholder="0,00" /></label><button className="gm-primary-button" onClick={confirmTransaction}>Toevoegen</button></div> : sheet.title.startsWith('Twijfelgeval') ? <div className="gm-sheet-actions"><button className="gm-primary-button" onClick={() => { setDismissed(true); setSheet(null); notice('Toegevoegd aan je vaste lasten (demo).') }}>Ja, vaste last</button><button className="gm-secondary-button" onClick={() => { setDismissed(true); setSheet(null); notice('Melding verwijderd.') }}>Nee, verwijderen</button></div> : <div className="gm-demo-explainer"><Icon name="info-circle" /><span>Deze interactieve preview gebruikt voorbeeldbedragen. Er worden geen gegevens gesynchroniseerd of opgeslagen.</span></div>}</section></div>}
    {toast && <div className="gm-toast" role="status"><Icon name="check-circle-fill" /> {toast}</div>}
    {!onboarded && null}
  </div>
}
