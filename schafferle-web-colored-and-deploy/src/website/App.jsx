
import React, { useMemo, useState } from "react";

const SERVICES = [
  {id:"s1", category:"Dachdecker", provider:"Dachtechnik Bachofer", title:"Dachinspektion inkl. Fotos", priceType:"fest", price:149, durationMin:90, travelFee:25, addressHint:"Laichingen", website:"https://www.dt-bachofer.de/", description:"Sichtprüfung, Fotodoku, Kurzprotokoll.", paypalBusiness:""},
  {id:"s2", category:"Schreiner", provider:"Schreinerei Patrick Weiß", title:"Tür justieren", priceType:"stunde", price:69, durationMin:60, travelFee:19, addressHint:"Laichingen", website:"https://patrick-weiss.com/schreinermeister/", description:"Beschläge prüfen, Leichtlauf herstellen.", paypalBusiness:""},
  {id:"s3", category:"Elektriker", provider:"Wolf Elektrotechnik GmbH", title:"Sicherungs-/FI-Test komplett", priceType:"fest", price:129, durationMin:60, travelFee:29, addressHint:"Laichingen", website:"https://et-wolf.de/", description:"Messprotokoll inkl.", paypalBusiness:""},
];

function currency(n){ return new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(n); }

function Header(){
  return (
    <header className="header">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Schafferle" className="w-10 h-10 rounded-md shadow-soft" />
          <div className="font-semibold text-schafferle-ink">Schafferle</div>
        </div>
        <nav className="flex items-center gap-1">
          <a href="#leistungen" className="px-3 py-1.5 rounded-full text-sm hover:bg-schafferle-cream text-schafferle-ink">Leistungen</a>
          <a href="#warum" className="px-3 py-1.5 rounded-full text-sm hover:bg-schafferle-cream text-schafferle-ink">Warum wir</a>
          <a href="#kontakt" className="px-3 py-1.5 rounded-full text-sm hover:bg-schafferle-cream text-schafferle-ink">Kontakt</a>
        </nav>
      </div>
    </header>
  );
}

function Hero(){
  return (
    <section className="relative overflow-hidden bg-schafferle-cream">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-20 -left-20 w-[40rem] h-[40rem] rounded-full bg-schafferle-sand blur-3xl opacity-80 animate-float"></div>
        <div className="absolute -bottom-24 -right-24 w-[36rem] h-[36rem] rounded-full bg-schafferle-pine blur-3xl opacity-20 animate-float"></div>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs border border-schafferle-forest text-schafferle-forest rounded-full px-3 py-1 mb-3 bg-white">
            <span>Neu</span><span className="opacity-70">Laichingen + 50 km</span><span className="opacity-70">Storno 0 %</span><span className="opacity-70">PayPal</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight text-schafferle-ink">Schafferle – Buchen statt suchen.</h1>
          <p className="text-lg text-schafferle-ink/80 mt-3">Klick aufs <strong>Dach</strong>, die <strong>Tür</strong> oder die <strong>Elektrik</strong> – wir filtern passende Leistungen.</p>
          <div className="mt-6 flex gap-2">
            <a href="#leistungen" className="btn-primary">Jetzt Leistung finden</a>
            <a href="#warum" className="btn-ghost">Warum Schafferle?</a>
          </div>
        </div>
        <div className="grid gap-3">
          <img src="/logo.png" alt="Schafferle Logo" className="w-56 md:ml-auto rounded-xl border animate-wiggle" />
          <div className="text-sm text-schafferle-forest/80 md:text-right">Farben 1:1 aus dem Logo übernommen.</div>
        </div>
      </div>
    </section>
  );
}

function SearchBar({ q, setQ, activeCat, setCat, categories }){
  const chips = categories;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 items-center">
        <input value={q} onChange={e=>setQ(e.target.value)} className="border rounded-xl px-3 py-2 flex-1 min-w-[220px]" placeholder="Suche nach Titel/Anbieter…" />
        <select className="border rounded-xl px-3 py-2" value={activeCat} onChange={e=> setCat(e.target.value)}>
          <option value="">Alle Kategorien</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        {chips.map(ch => (
          <button key={ch} onClick={()=> setCat(ch)} className={`btn-chip ${activeCat===ch ? 'bg-schafferle-earth text-white border-schafferle-earth' : 'border-schafferle-forest text-schafferle-forest'}`}>#{ch}</button>
        ))}
        {activeCat && <button onClick={()=> setCat('')} className="btn-chip border-schafferle-forest text-schafferle-forest">Filter zurücksetzen</button>}
      </div>
    </div>
  );
}

function ServiceCard({ s, onBook }){
  const total = (s.priceType === "fest" ? s.price : s.price * (s.durationMin / 60)) + s.travelFee;
  return (
    <div className="card p-4 flex flex-col relative overflow-hidden">
      <div className="relative">
        <div className="text-xs text-schafferle-forest/80">{s.category}</div>
        <h3 className="text-lg font-semibold text-schafferle-ink">{s.title}</h3>
        <div className="text-sm text-schafferle-ink/70">{s.provider} · {s.addressHint}</div>
      </div>
      <p className="mt-2 text-sm text-schafferle-ink/80 relative">{s.description}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs relative">
        <span className="badge border-schafferle-forest text-schafferle-ink">{s.priceType === "fest" ? `${currency(s.price)} pauschal` : `${currency(s.price)}/h`}</span>
        {s.travelFee > 0 && <span className="badge border-schafferle-forest text-schafferle-ink">+ Anfahrt {currency(s.travelFee)}</span>}
        <span className="badge border-schafferle-forest text-schafferle-ink">⏱️ {Math.round(s.durationMin/60)} h</span>
        <span className="badge border-schafferle-forest text-schafferle-ink">⭐ 4,8 (100+)</span>
        <span className="badge border-schafferle-forest text-schafferle-ink">Storno 0 %</span>
      </div>
      <div className="mt-4 flex items-center justify-between relative">
        <div className="text-sm text-schafferle-ink">ab {currency(total)}</div>
        <div className="flex gap-2">
          <a href={s.website} target="_blank" rel="noreferrer" className="btn-ghost">Website</a>
          <button onClick={()=>onBook(s)} className="btn-primary">Buchen</button>
        </div>
      </div>
    </div>
  );
}

function Leistungen(){
  const [q, setQ] = useState("");
  const [activeCat, setActiveCat] = useState("");
  const [selected, setSelected] = useState(null);
  const [shown, setShown] = useState(9);

  const categories = useMemo(() => Array.from(new Set(SERVICES.map(s => s.category))), []);
  const filtered = SERVICES.filter(s => (!activeCat || s.category === activeCat) && (s.title.toLowerCase().includes(q.toLowerCase()) || s.provider.toLowerCase().includes(q.toLowerCase())));
  const visible = filtered.slice(0, shown);

  return (
    <section id="leistungen" className="py-12 bg-white">
      <div className="mx-auto max-w-6xl px-4 space-y-6">
        <div className="flex items-end justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-2xl font-semibold text-schafferle-ink">Leistungen im Umkreis von 89150 (+50 km){activeCat ? ` · ${activeCat}` : ""}</h2>
            <p className="text-schafferle-ink/70">Suche & filtere. Zahlung mit PayPal (Demo). Keine Stornogebühren.</p>
          </div>
          <SearchBar q={q} setQ={setQ} activeCat={activeCat} setCat={setActiveCat} categories={categories} />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {visible.map(s => <ServiceCard key={s.id} s={s} onBook={setSelected} />)}
          {visible.length === 0 && <div className="text-sm text-schafferle-ink/70">Keine Treffer.</div>}
        </div>
        {visible.length < filtered.length and (
          <div className="flex justify-center">
            <button className="btn-ghost" onClick={()=> setShown(shown + 9)}>Mehr laden</button>
          </div>
        )}
      </div>
      {selected && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-4" onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div className="font-semibold">{selected.title}</div>
              <button className="text-sm" onClick={()=>setSelected(null)}>Schließen</button>
            </div>
            <div className="text-sm text-schafferle-ink/70">{selected.provider} · {selected.addressHint}</div>
            <div className="grid md:grid-cols-2 gap-2 mt-3">
              <input type="date" className="border rounded-xl px-3 py-2" />
              <input type="time" className="border rounded-xl px-3 py-2" />
              <input placeholder="Adresse" className="border rounded-xl px-3 py-2 md:col-span-2" />
            </div>
            <div className="mt-3 text-xs text-schafferle-ink/60">Keine Stornogebühren · Bestätigung per E‑Mail + ICS</div>
            <div className="mt-3 flex items-center justify-between">
              <a href={selected.website} target="_blank" rel="noreferrer" className="btn-ghost">Website</a>
              <button className="btn-primary">Jetzt bezahlen & Termin speichern</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function App(){
  return (
    <div className="min-h-screen text-schafferle-ink">
      <Header />
      <Hero />
      <Leistungen />
      <footer className="border-t py-8 text-sm text-schafferle-ink/70 bg-schafferle-cream">
        <div className="mx-auto max-w-6xl px-4 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Schafferle</div>
          <div className="flex gap-3">
            <a className="underline" href="#">Impressum</a>
            <a className="underline" href="#">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
