import { useEffect, useState } from 'react'
import { CONTACT, PHOTOS, PHOTO_ACCUEIL, SERVICES } from './config.js'

const base = import.meta.env.BASE_URL
const numero = CONTACT.whatsapp.replace(/\D/g, '')

const lienWhatsApp = (message) =>
  numero ? `https://wa.me/${numero}?text=${encodeURIComponent(message)}` : '#contact'

const CLE_THEME = 'ismael-decor-theme'

const externe = (url) =>
  url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}

function BoutonWhatsApp({
  children,
  message = 'Bonjour Ismaël, je souhaite un devis.',
  className = 'btn',
  ...attributs
}) {
  const url = lienWhatsApp(message)
  return <a className={className} href={url} {...externe(url)} {...attributs}>{children}</a>
}

function Realisations() {
  const [filtre, setFiltre] = useState('tout')
  const [ouverte, setOuverte] = useState(null)

  useEffect(() => {
    if (!ouverte) return undefined

    const fermer = (e) => e.key === 'Escape' && setOuverte(null)
    const overflowPrecedent = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', fermer)
    return () => {
      document.body.style.overflow = overflowPrecedent
      window.removeEventListener('keydown', fermer)
    }
  }, [ouverte])

  const visibles = SERVICES.filter((s) => filtre === 'tout' || s.id === filtre)
  const cartes = visibles.flatMap((s) =>
    (PHOTOS[s.id] ?? []).map((nom, index) => ({
      cle: `${s.id}/${nom}`,
      src: `${base}photos/${s.id}/${nom}`,
      titre: s.titre,
      description: `Réalisation ${index + 1} · ${s.titre}`,
    })),
  )

  return (
    <section id="realisations" className="section-realisations">
      <div className="section-entete">
        <p className="surtitre">Du travail fait avec soin</p>
        <h2>Quelques réalisations</h2>
        <p>Découvrez des exemples de travaux en vitrerie, plâtrerie et décoration.</p>
      </div>
      <div className="filtres" aria-label="Filtrer les réalisations">
        {[{ id: 'tout', titre: 'Tout voir' }, ...SERVICES].map((s) => (
          <button key={s.id} aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>
            {s.titre}
          </button>
        ))}
      </div>
      {cartes.length ? (
        <div className="galerie">
          {cartes.map((c) => (
            <button
              key={c.cle}
              className="photo"
              onClick={() => setOuverte(c)}
              aria-label={`Agrandir : ${c.description}`}
            >
              <img src={c.src} alt={c.description} loading="lazy" decoding="async" />
              <span className="legende-photo">{c.titre}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="galerie-vide">Les photos de cette catégorie seront bientôt disponibles.</p>
      )}
      {ouverte && (
        <div
          className="visionneuse"
          role="dialog"
          aria-modal="true"
          aria-label={ouverte.description}
          onClick={(e) => e.target === e.currentTarget && setOuverte(null)}
        >
          <button className="visionneuse-fermer" onClick={() => setOuverte(null)} autoFocus>
            Fermer <span aria-hidden="true">×</span>
          </button>
          <img src={ouverte.src} alt={ouverte.description} />
          <p>{ouverte.titre}</p>
        </div>
      )}
    </section>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const enregistre = localStorage.getItem(CLE_THEME)
    if (enregistre === 'clair' || enregistre === 'sombre') return enregistre
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair'
  })
  const [promptInstallation, setPromptInstallation] = useState(null)
  const [applicationInstallee, setApplicationInstallee] = useState(false)
  const [aideInstallationVisible, setAideInstallationVisible] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(CLE_THEME, theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'sombre' ? '#17211d' : '#1c3932',
    )
  }, [theme])

  useEffect(() => {
    const enregistrerPrompt = (event) => {
      event.preventDefault()
      setPromptInstallation(event)
    }
    const installationTerminee = () => {
      setPromptInstallation(null)
      setApplicationInstallee(true)
    }

    setApplicationInstallee(
      window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true,
    )
    window.addEventListener('beforeinstallprompt', enregistrerPrompt)
    window.addEventListener('appinstalled', installationTerminee)
    return () => {
      window.removeEventListener('beforeinstallprompt', enregistrerPrompt)
      window.removeEventListener('appinstalled', installationTerminee)
    }
  }, [])

  const installerApplication = async () => {
    if (!promptInstallation) {
      setAideInstallationVisible((visible) => !visible)
      return
    }

    await promptInstallation.prompt()
    const { outcome } = await promptInstallation.userChoice
    setPromptInstallation(null)
    if (outcome === 'accepted') setApplicationInstallee(true)
  }

  return (
    <>
      <header className="entete">
        <a className="marque" href="#accueil" aria-label="Ismaël Décor, accueil">
          <img src={`${base}icon-192.png`} alt="" />
          <span><strong>ISMAËL</strong><small>DÉCOR</small></span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#services">Services</a>
          <a href="#realisations">Réalisations</a>
          <a href="#contact">Contact</a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Activer le thème ${theme === 'clair' ? 'sombre' : 'clair'}`}
            title={`Activer le thème ${theme === 'clair' ? 'sombre' : 'clair'}`}
            onClick={() => setTheme(theme === 'clair' ? 'sombre' : 'clair')}
          >
            {theme === 'clair' ? (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            )}
            <span>{theme === 'clair' ? 'Sombre' : 'Clair'}</span>
          </button>
        </nav>
        <BoutonWhatsApp className="btn btn-entete btn-dore">Demander un devis <span aria-hidden="true">↗</span></BoutonWhatsApp>
      </header>

      <main>
        <section
          id="accueil"
          className="accueil"
          style={PHOTO_ACCUEIL ? {
            '--accueil-photo': `url("${encodeURI(`${base}${PHOTO_ACCUEIL}`)}")`,
          } : undefined}
        >
          <div className="accueil-contenu">
            <p className="surtitre"><span aria-hidden="true">●</span> Vitrerie · Plâtrerie · Décoration</p>
            <h1>Donnez vie à vos projets, jusque dans les détails.</h1>
            <p className="accueil-texte">
              Portes, fenêtres, plafonds et décoration à Yaoundé. Un projet en tête ?
              Parlons-en et préparons votre devis.
            </p>
            <div className="actions">
              <BoutonWhatsApp className="btn btn-dore">Parler de mon projet <span aria-hidden="true">↗</span></BoutonWhatsApp>
              <a className="btn btn-clair" href="#realisations">Voir les réalisations</a>
              {!applicationInstallee && (
                <button className="btn btn-clair btn-installer" type="button" onClick={installerApplication}>
                  Télécharger l’application <span aria-hidden="true">↓</span>
                </button>
              )}
            </div>
            {applicationInstallee ? (
              <p className="installation-info" role="status">L’application est installée sur cet appareil.</p>
            ) : aideInstallationVisible && (
              <p className="installation-info" role="status">
                Pour installer l’application, ouvre le menu du navigateur et choisis « Installer l’application »
                ou « Ajouter à l’écran d’accueil ». Sur iPhone ou iPad, utilise « Partager », puis
                « Sur l’écran d’accueil ».
              </p>
            )}
            <p className="accueil-lieu"><span aria-hidden="true">⌖</span> Basé à Tropicana · Yaoundé et environs</p>
          </div>
          <div className="visuel-legende">
            <span className="visuel-point" aria-hidden="true" />
            <span>Le détail fait la différence</span>
          </div>
        </section>

        <div className="bandeau-zone" aria-label="Zone d’intervention">
          <span>Basé à <strong>Tropicana, Yaoundé</strong></span>
          <span className="bandeau-separateur" aria-hidden="true">✳</span>
          <span>Intervention dans toute la ville</span>
          <span className="bandeau-separateur" aria-hidden="true">✳</span>
          <span>Déplacements hors de Yaoundé sur demande</span>
        </div>

        <section id="services" className="section-services">
          <div className="section-entete">
            <p className="surtitre">Un projet, plusieurs savoir-faire</p>
            <h2>Nos services</h2>
            <p>Des solutions adaptées à votre maison, votre commerce ou votre chantier.</p>
          </div>
          <div className="services">
            {SERVICES.map((s, index) => (
              <article className="carte-service" key={s.id}>
                <span className="service-numero">0{index + 1}</span>
                <div>
                  <h3>{s.titre}</h3>
                  <p>{s.texte}</p>
                </div>
                <BoutonWhatsApp
                  className="btn btn-dore lien"
                  message={`Bonjour Ismaël, je souhaite un devis : ${s.titre}.`}
                >
                  Demander un devis <span aria-hidden="true">↗</span>
                </BoutonWhatsApp>
              </article>
            ))}
          </div>
        </section>

        <Realisations />

        <section id="contact" className="contact">
          <div className="contact-contenu">
            <p className="surtitre">À votre écoute</p>
            <h2>Parlons de votre projet.</h2>
            <p>Décrivez-nous votre besoin sur WhatsApp ou appelez-nous pour en discuter.</p>
            <div className="actions">
              {numero ? (
                <>
                  <BoutonWhatsApp className="btn btn-whatsapp whatsapp-pulse">Écrire sur WhatsApp <span aria-hidden="true">↗</span></BoutonWhatsApp>
                  <a className="btn btn-clair btn-dore" href={`tel:+${numero}`}>Appeler</a>
                </>
              ) : (
                <span className="attente">Numéro WhatsApp bientôt disponible</span>
              )}
              {CONTACT.facebook && (
                <a className="btn btn-facebook" href={CONTACT.facebook} {...externe(CONTACT.facebook)}>
                  Nous suivre sur Facebook
                </a>
              )}
            </div>
          </div>
          <div className="contact-lieu">
            <span className="lieu-icone" aria-hidden="true">⌖</span>
            <div><strong>Tropicana, Yaoundé</strong><span>Nous intervenons dans toute la ville.</span></div>
          </div>
        </section>
      </main>

      {numero && (
        <BoutonWhatsApp
          className="btn btn-whatsapp whatsapp-flottant"
          aria-label="Contacter Ismaël sur WhatsApp"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z" />
            <path d="M9 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.3-.1.5.2.4.7 1.2 1.4 1.8.8.7 1.5 1 1.8 1.1.2.1.4 0 .5-.1l.7-.8c.2-.2.3-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .2-.1 1-.7 1.5-.5.5-1.2.7-1.8.6-.6-.1-1.4-.4-2.3-.8-1.2-.5-2.2-1.4-3-2.2-.7-.8-1.4-1.8-1.6-2.5-.3-.8-.2-1.5.1-2Z" />
          </svg>
          WhatsApp
        </BoutonWhatsApp>
      )}

      <footer>
        <a className="marque marque-pied" href="#accueil">
          <img src={`${base}icon-192.png`} alt="" />
          <span><strong>ISMAËL</strong><small>DÉCOR</small></span>
        </a>
        <p>© {new Date().getFullYear()} Ismaël Décor · Vitrerie, plâtrerie et décoration à Yaoundé</p>
        <a href="#accueil" className="retour-haut">Retour en haut ↑</a>
      </footer>
    </>
  )
}
