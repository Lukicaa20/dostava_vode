import { useState } from 'react'
import grbPerusica from './assets/Perui_-grb-.png'
import vatrogasniLogo from './assets/logo.png'

const initialForm = {
  imePrezime: '',
  adresa: '',
  kontakt: '',
}

function DropletIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 4C20.8 10.3 10 20.7 10 30.2A14 14 0 0 0 38 30.2C38 20.7 27.2 10.3 24 4Z" />
      <path className="drop-shine" d="M17 29.5c0-4.1 3.1-8.3 5.4-11.1" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.1 3.8 4.9 5.6c-.8.7-.9 1.8-.5 2.8 2.1 5.2 6 9.1 11.2 11.2 1 .4 2.1.3 2.8-.5l1.8-2.2a1.5 1.5 0 0 0-.3-2.2l-3.1-2a1.5 1.5 0 0 0-1.9.2l-1.2 1.3a14 14 0 0 1-3.9-3.9l1.3-1.2a1.5 1.5 0 0 0 .2-1.9l-2-3.1a1.5 1.5 0 0 0-2.2-.3Z" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m22 2-9 20-3.2-8.2L2 10l20-8Z" />
      <path d="m9.8 13.8 4.2-4.2" />
    </svg>
  )
}

function App() {
  const [form, setForm] = useState(initialForm)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = `Zahtjev za dostavu vode – ${form.imePrezime}`
    const body = [
      'Pozdrav,',
      '',
      'molim dostavu vode za sljedeću osobu:',
      '',
      `Ime i prezime: ${form.imePrezime}`,
      `Adresa dostave: ${form.adresa}`,
      `Kontakt broj: ${form.kontakt}`,
      '',
      'Hvala!',
    ].join('\n')

    window.location.href = `mailto:lukicaa2010@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <main className="page-shell">
      <div className="bubble bubble-one" />
      <div className="bubble bubble-two" />
      <div className="bubble bubble-three" />

      <section className="order-card" aria-labelledby="page-title">
        <div className="brand-row" aria-label="Općina Perušić i Dobrovoljno vatrogasno društvo Perušić">
          <img className="partner-mark partner-mark-grb" src={grbPerusica} alt="Grb Općine Perušić" />
          <div className="brand-mark" aria-hidden="true">
            <DropletIcon />
          </div>
          <img className="partner-mark partner-mark-logo" src={vatrogasniLogo} alt="Logo Dobrovoljnog vatrogasnog društva Perušić" />
        </div>

        <div className="intro">
          <p className="eyebrow">BRZA I JEDNOSTAVNA NARUDŽBA</p>
          <h1 id="page-title">Dostava vode</h1>
          <p>Unesite podatke za dostavu, a mi ćemo se pobrinuti za ostalo.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="imePrezime">Ime i prezime</label>
          <div className="input-wrap">
            <UserIcon />
            <input
              id="imePrezime"
              name="imePrezime"
              type="text"
              autoComplete="name"
              placeholder="npr. Ana Horvat"
              value={form.imePrezime}
              onChange={updateField}
              required
            />
          </div>

          <label htmlFor="adresa">Adresa dostave</label>
          <div className="input-wrap">
            <PinIcon />
            <input
              id="adresa"
              name="adresa"
              type="text"
              autoComplete="street-address"
              placeholder="Ulica i kućni broj, mjesto"
              value={form.adresa}
              onChange={updateField}
              required
            />
          </div>

          <label htmlFor="kontakt">Kontakt broj</label>
          <div className="input-wrap">
            <PhoneIcon />
            <input
              id="kontakt"
              name="kontakt"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="npr. 091 234 5678"
              value={form.kontakt}
              onChange={updateField}
              required
            />
          </div>

          <button type="submit">
            Pošalji zahtjev
            <SendIcon />
          </button>
          <p className="form-note">Klikom na gumb otvorit će se pripremljena e-poruka.</p>
        </form>

        <div className="wave" aria-hidden="true">
          <span />
          <span />
        </div>
      </section>
    </main>
  )
}

export default App
