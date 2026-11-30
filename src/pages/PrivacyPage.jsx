import { L, useT } from '../i18n.jsx'
import { Doc, Mail } from '../components/Icons.jsx'
import { PRIVACY } from '../privacyText.js'
import { SALES_EMAIL } from '../sendForm.js'
import './Privacy.css'

const T = {
  en: { title: 'Privacy Policy', form: 'Contact form', mail: 'Send an e-mail' },
  de: { title: 'Datenschutzerklärung', note: 'Dies ist eine Übersetzung. Maßgeblich ist die englische Fassung.', form: 'Kontaktformular', mail: 'E-Mail senden' },
  fr: { title: 'Politique de confidentialité', note: 'Ceci est une traduction. Seule la version anglaise fait foi.', form: 'Formulaire de contact', mail: 'Envoyer un e-mail' },
  es: { title: 'Política de privacidad', note: 'Esta es una traducción. Prevalece la versión en inglés.', form: 'Formulario de contacto', mail: 'Enviar un correo' },
  nl: { title: 'Privacybeleid', note: 'Dit is een vertaling. De Engelse versie is leidend.', form: 'Contactformulier', mail: 'E-mail sturen' },
  it: { title: 'Informativa sulla privacy', note: 'Questa è una traduzione. Fa fede la versione inglese.', form: 'Modulo di contatto', mail: 'Invia un’e-mail' },
  pl: { title: 'Polityka prywatności', note: 'To jest tłumaczenie. Wiążąca jest wersja angielska.', form: 'Formularz kontaktowy', mail: 'Wyślij e-mail' },
}

export default function PrivacyPage() {
  const t = useT(T)
  const text = useT(PRIVACY)
  return (
    <div className="page">
      <section className="section">
        <div className="container privacy">
          <h1 className="section-title">{t.title}</h1>
          {t.note && <p className="privacy__note">{t.note}</p>}
          <div className="privacy__text">
            {text.intro.map((p) => <p key={p}>{p}</p>)}
            {text.sections.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
          </div>
          <div className="privacy__links">
            <L to="/contact" className="privacy__link"><span><Doc /></span>{t.form}</L>
            <a href={`mailto:${SALES_EMAIL}`} className="privacy__link"><span><Mail /></span>{t.mail}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
