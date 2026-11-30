import { L, useLang, useT } from '../i18n.jsx'
import { Doc, Mail } from '../components/Icons.jsx'
import { SALES_EMAIL } from '../sendForm.js'
import './Privacy.css'

const T = {
  en: { title: 'Privacy Policy', form: 'Contact form', mail: 'Send an e-mail' },
  de: { title: 'Datenschutzerklärung', note: 'Diese Erklärung ist nur auf Englisch verfügbar.', form: 'Kontaktformular', mail: 'E-Mail senden' },
  fr: { title: 'Politique de confidentialité', note: 'Ce document est disponible uniquement en anglais.', form: 'Formulaire de contact', mail: 'Envoyer un e-mail' },
  es: { title: 'Política de privacidad', note: 'Este documento solo está disponible en inglés.', form: 'Formulario de contacto', mail: 'Enviar un correo' },
  nl: { title: 'Privacybeleid', note: 'Dit document is alleen beschikbaar in het Engels.', form: 'Contactformulier', mail: 'E-mail sturen' },
  it: { title: 'Informativa sulla privacy', note: 'Questo documento è disponibile solo in inglese.', form: 'Modulo di contatto', mail: 'Invia un’e-mail' },
  pl: { title: 'Polityka prywatności', note: 'Ten dokument jest dostępny tylko w języku angielskim.', form: 'Formularz kontaktowy', mail: 'Wyślij e-mail' },
}

// Text copied from the old site (unitedaddins.com/privacy-policy, Nov 2026): only typos and the company
// name's spelling corrected. Legal text — keep in English and don't reword without the owner's approval.
// The e-mail address is deliberately not written out: the last section ends with icon links instead.
const INTRO = [
  'United Addins strongly believes that the protection of individuals’ privacy is a critical issue when doing business via the Internet. We have created this policy to inform our site visitors and customers of the measures we employ to keep private and confidential the information they may choose to share with us.',
  'United Addins does collect some kinds of information from visitors to this Web site. By using this site, you agree to allow us to collect the kinds of information described later on this page, and to use it in the ways described.',
  'Should we ever need to change this policy, we will post the changes on this page and send an e-mail notification to customers and others who may have shared their e-mail addresses with us.',
]
const SECTIONS = [
  ['Handling of Personally Identifiable Information', 'On United Addins Web site, we store personal information about you ONLY after you have given us permission to do so. You may choose to provide information to us if, for example, you register for a trial license, purchase a product, or subscribe to a newsletter. Employees of United Addins or approved contractors or resellers (collectively referred to as “United Addins”) have access to personally identifiable customer information. All employees, contractors, and resellers are legally bound to uphold this policy and observe your right to privacy and confidentiality. We will never share your information with third parties outside “United Addins” unless you give express permission for us to do so, or unless we are required to do so under applicable law.'],
  ['Privacy Across the Company', 'Any information that you submit to us via this Web site may be sent electronically to a database. We protect your privacy around the world by ensuring that this Website and all United Addins networks adhere to data-protection principles described in this page.'],
  ['IP Addresses', 'United Addins uses IP addresses to help diagnose problems with our Website, and to gather usage information. When you visit our site, we recognize only your domain name and not your e-mail address. The only way we will ever obtain your e-mail address is if you give it to us by filling out an on-line form or by sending us an e-mail message.'],
  ['Registration, Subscription, and Support Forms', 'Our site includes electronic forms that you may choose to fill out to request information or support, or to register to obtain trial licenses for United Addins products, or to participate in product Early Access Programs, or to subscribe to our Announcements newsletter. If you choose to send us information via these forms, this enables us to send you requested information, product licenses, product information, news, or notice of special promotions, or to respond to your support questions.'],
  ['Data Protection', 'United Addins takes precautions to ensure the safety and confidentiality of the information we collect via our Website. We employ the latest data security technologies including firewalls, encryption, password protection, intrusion monitoring, and other techniques to keep your information as safe as modern networking technology can make it.'],
  ['Use of E-mail Addresses', 'If you choose to give us your e-mail address, we will communicate with you via e-mail. We will not share your e-mail address with others outside United Addins and its approved contractors and resellers. You can choose not to receive any more e-mail at any time. Depending on which e-mail program you use and how it is configured, information about you may be sent automatically when you send us e-mail. United Addins has no control over this and recommends that you consult your system administrator if you have concerns about what information is being sent by your e-mail program.'],
  ['Online Surveys', 'We may occasionally conduct online surveys that may ask you for demographic information (your location, position, tool use, etc.) If the online survey collects contact data such as your e-mail address (although generally they do not), we will use that data to send you further information only if the form specifically asks for your permission and you give it. You are free to revoke any such permission at any time.'],
  ['Links to Other Sites', 'The United Addins Web site contains links to other sites. United Addins is not responsible for the privacy practices or the content of these linked Web sites.'],
  ['Choice/Opt-Out', 'You can opt out of receiving e-mail communications from United Addins at any time. You only need to e-mail us to have your name and details removed from our e-mail list or registration database. Please allow 7 business days for the removal to be processed.'],
  ['Inquiries and Feedback', 'If you have any questions about this privacy statement, or if you wish to inspect or update the information we hold about you, please feel free to contact us:'],
]

export default function PrivacyPage() {
  const t = useT(T)
  const lang = useLang()
  return (
    <div className="page">
      <section className="section">
        <div className="container privacy">
          <h1 className="section-title">{t.title}</h1>
          {t.note && <p className="privacy__note">{t.note}</p>}
          <div className="privacy__text" lang={lang === 'en' ? undefined : 'en'}>
            {INTRO.map((p) => <p key={p}>{p}</p>)}
            {SECTIONS.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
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
