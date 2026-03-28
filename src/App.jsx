import { useEffect, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

const highlightCards = [
  {
    title: 'Video Direction',
    text: 'Plans and produces campaign, event, and story-led video content with a clear editorial standard.',
    icon: 'play',
  },
  {
    title: 'Photography',
    text: 'Captures campus life, institutional events, and human-centered visuals that strengthen brand presence.',
    icon: 'camera',
  },
  {
    title: 'Social Media',
    text: 'Builds consistent content flows across Instagram, WhatsApp Channel, LinkedIn, and Twitter/X with audience-aware execution.',
    icon: 'share',
    platforms: ['Instagram', 'WhatsApp Channel', 'LinkedIn', 'Twitter/X'],
  },
  {
    title: 'Event Communication',
    text: 'Coordinates event coverage, logistics, and supporting assets so each activation lands with clarity.',
    icon: 'calendar',
  },
]

const strengths = [
  { label: 'Content strategy', value: '92%' },
  { label: 'Video & editing', value: '90%' },
  { label: 'Photography', value: '88%' },
  { label: 'Graphic design', value: '84%' },
  { label: 'Social media management', value: '89%' },
  { label: 'Project coordination', value: '86%' },
]

const experience = [
  {
    role: 'Communications Officer',
    org: 'Kepler Organization',
    period: 'Sep 2025 - Present',
    points: [
      'Lead storytelling and content production to strengthen visibility across institutional channels.',
      'Direct video shoots, photography, short-form content, and branded visual materials.',
      'Coordinate events, communication assets, posting schedules, and cross-team alignment.',
    ],
  },
  {
    role: 'Communications Intern',
    org: 'Kepler College',
    period: 'Mar 2024 - Sep 2025',
    points: [
      'Supported campaign content, social media publishing, photography, and event coverage.',
      'Designed posters and digital assets while contributing to audience engagement efforts.',
      'Worked across teams to keep communication timely, polished, and consistent.',
    ],
  },
  {
    role: 'Kepler Ambassador',
    org: 'Kepler & Kepler College',
    period: 'Oct 2023 - Mar 2025',
    points: [
      'Represented the institution in outreach activities, tours, and student-facing events.',
      'Shared student stories and program information to support awareness and recruitment.',
      'Served as a clear link between prospective students, current learners, and the institution.',
    ],
  },
]

const education = [
  {
    title: 'B.A. in Project Management',
    place: 'Kepler College, Kigali',
    period: '2022 - 2025',
  },
  {
    title: 'Advanced Diploma in Biology, Chemistry, Geography',
    place: 'Ecole Secondaire Gishoma, Rusizi',
    period: '2017 - 2019',
  },
]

const credentials = [
  {
    title: 'Professional Scrum Master I',
    meta: 'Scrum.org certification',
    file: '/Professional-Scrum-Master-I.pdf',
  },
  {
    title: 'ICDL',
    meta: 'Digital productivity certification',
    file: '/ICDL.pdf',
  },
]

const workSamples = [
  {
    title: 'Campaign Video Direction',
    type: 'Video production',
    summary: 'Strategic video direction and editing for campaigns, events, and institutional storytelling.',
    href: '',
  },
  {
    title: 'Student Storytelling Series',
    type: 'Photography & content',
    summary: 'Visual stories centered on student experience, community life, and brand credibility.',
    href: '',
  },
  {
    title: 'Short-Form Social Content',
    type: 'Reels, TikTok, LinkedIn',
    summary: 'Fast, platform-aware content designed for reach, retention, and consistent brand presence.',
    href: '',
  },
]

const quickFacts = [
  'Kigali, Rwanda',
  'English, Kinyarwanda',
  'Project Management background',
  'Open to communication-focused roles',
]

function Icon({ name, className = 'h-4 w-4' }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    viewBox: '0 0 24 24',
    className,
    'aria-hidden': 'true',
  }

  if (name === 'play') {
    return (
      <svg {...common}>
        <path d="M8 6.5v11l9-5.5-9-5.5Z" />
      </svg>
    )
  }

  if (name === 'camera') {
    return (
      <svg {...common}>
        <path d="M4 8.5h3l1.5-2h7l1.5 2H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z" />
        <circle cx="12" cy="13" r="3.2" />
      </svg>
    )
  }

  if (name === 'share') {
    return (
      <svg {...common}>
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="M8.4 11 15.6 6.1M8.4 13l7.2 4.9" />
      </svg>
    )
  }

  if (name === 'calendar') {
    return (
      <svg {...common}>
        <path d="M7 3v3M17 3v3M4 8h16M5 5.5h14a1 1 0 0 1 1 1V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a1 1 0 0 1 1-1Z" />
      </svg>
    )
  }

  if (name === 'download') {
    return (
      <svg {...common}>
        <path d="M12 4v10M8 10.5 12 14.5l4-4M5 19h14" />
      </svg>
    )
  }

  if (name === 'sun') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9 5.3 5.3" />
      </svg>
    )
  }

  if (name === 'moon') {
    return (
      <svg {...common}>
        <path d="M20 14.2A7.5 7.5 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2Z" />
      </svg>
    )
  }

  if (name === 'arrow') {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg {...common}>
        <path d="M4 6.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />
        <path d="m4 8 8 5 8-5" />
      </svg>
    )
  }

  if (name === 'close') {
    return (
      <svg {...common}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg {...common}>
        <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'tiktok') {
    return (
      <svg {...common}>
        <path d="M14 5.5c1 1.5 2.2 2.4 4 2.6v2.3a6.8 6.8 0 0 1-4-1.4v5a4.1 4.1 0 1 1-4.1-4.1c0.4 0 0.7 0 1.1 0.1v2.4a2.2 2.2 0 1 0 1.1 1.9V4.5H14v1Z" />
      </svg>
    )
  }

  if (name === 'whatsapp') {
    return (
      <svg {...common}>
        <path d="M12 4.5a7 7 0 0 0-6 10.6L5 19.5l4.6-0.9A7 7 0 1 0 12 4.5Z" />
        <path d="M9.5 9.2c0.2-0.4 0.4-0.5 0.7-0.5h0.6c0.2 0 0.4 0 0.5 0.4l0.5 1.3c0.1 0.2 0.1 0.4-0.1 0.6l-0.4 0.5c0.5 0.9 1.2 1.6 2.1 2.1l0.5-0.4c0.2-0.2 0.4-0.2 0.6-0.1l1.3 0.5c0.4 0.1 0.4 0.3 0.4 0.5v0.6c0 0.3-0.1 0.5-0.5 0.7-0.4 0.2-1 0.3-1.6 0.1-1.1-0.3-2.4-1.1-3.5-2.2s-1.9-2.4-2.2-3.5c-0.2-0.6-0.1-1.2 0.1-1.6Z" />
      </svg>
    )
  }

  if (name === 'linkedin') {
    return (
      <svg {...common}>
        <path d="M7.5 9.5V18M7.5 6.8v0.2M11.5 18v-4.8c0-1.7 0.9-2.7 2.3-2.7 1.3 0 2.2 0.9 2.2 2.7V18M11.5 11v-1.5H16V11" />
        <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
      </svg>
    )
  }

  if (name === 'twitter') {
    return (
      <svg {...common}>
        <path d="m6 5.5 12 13M18 5.5l-4.7 5.1M10.7 13.4 6 18.5" />
      </svg>
    )
  }

  if (name === 'phone') {
    return (
      <svg {...common}>
        <path d="M6.7 4.5h2.7l1.2 3.8-1.6 1.3a15.4 15.4 0 0 0 5.4 5.4l1.3-1.6 3.8 1.2v2.7a1.6 1.6 0 0 1-1.6 1.6A15.9 15.9 0 0 1 5.1 6.1a1.6 1.6 0 0 1 1.6-1.6Z" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  )
}

function SectionIntro({ label, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[var(--accent-strong)]">
        {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--heading)] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-[0.95rem]">
        {text}
      </p>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    const storedTheme = window.localStorage.getItem('theme')
    return storedTheme || 'dark'
  })
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [certificatePage, setCertificatePage] = useState(1)
  const [certificatePages, setCertificatePages] = useState(0)
  const [previewWidth, setPreviewWidth] = useState(820)
  const [certificateBlobUrl, setCertificateBlobUrl] = useState('')
  const [certificateError, setCertificateError] = useState('')
  const [isCertificateLoading, setIsCertificateLoading] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const updatePreviewWidth = () => {
      if (window.innerWidth < 640) {
        setPreviewWidth(Math.max(window.innerWidth - 56, 240))
        return
      }

      if (window.innerWidth < 1024) {
        setPreviewWidth(Math.min(window.innerWidth - 96, 720))
        return
      }

      setPreviewWidth(820)
    }

    updatePreviewWidth()
    window.addEventListener('resize', updatePreviewWidth)

    return () => window.removeEventListener('resize', updatePreviewWidth)
  }, [])

  useEffect(() => {
    if (!activeCertificate) {
      setCertificateBlobUrl('')
      setCertificateError('')
      setIsCertificateLoading(false)
      return
    }

    let ignore = false
    let objectUrl = ''

    const loadCertificate = async () => {
      setIsCertificateLoading(true)
      setCertificateError('')
      setCertificateBlobUrl('')

      try {
        const response = await fetch(activeCertificate.file)

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const blob = await response.blob()

        if (!blob.size) {
          throw new Error('The PDF file is empty, i.e. its size is zero bytes.')
        }

        if (!ignore) {
          objectUrl = URL.createObjectURL(blob)
          setCertificateBlobUrl(objectUrl)
        }
      } catch (error) {
        if (!ignore) {
          setCertificateError(
            error instanceof Error ? error.message : 'Unable to load certificate preview.',
          )
        }
      } finally {
        if (!ignore) {
          setIsCertificateLoading(false)
        }
      }
    }

    loadCertificate()

    return () => {
      ignore = true
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [activeCertificate])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const platformIcons = {
    Instagram: 'instagram',
    'WhatsApp Channel': 'whatsapp',
    LinkedIn: 'linkedin',
    'Twitter/X': 'twitter',
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-30 mb-6">
              <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[var(--line)] bg-[color:var(--panel-strong)]/85 px-4 py-3 shadow-[var(--shadow)] backdrop-blur">
                <a
                  href="#home"
                  className="ml-2 text-sm font-semibold tracking-[0.22em] text-[var(--heading)] uppercase sm:ml-3"
                >
                  Alexis
                </a>

            <nav className="hidden items-center gap-6 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted)] transition hover:text-[var(--heading)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-xs font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
              aria-label="Toggle light and dark mode"
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} className="h-4 w-4" />
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </header>

        <main className="space-y-6">
          <section
            id="home"
            className="hero-grid scroll-mt-28 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--panel-strong)] shadow-[var(--shadow)]"
          >
            <div className="relative flex flex-col justify-between gap-6 px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
              <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top_left,_rgba(193,109,74,0.22),_transparent_60%)]" />
              <div className="relative flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                  Communications Portfolio
                </span>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.72rem] text-[var(--muted)]">
                  Kigali, Rwanda
                </span>
              </div>

              <div className="relative max-w-2xl">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.32em] text-[var(--accent-strong)]">
                  Communications Officer
                </p>
                <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.05em] text-[var(--heading)] sm:text-5xl">
                  Calm, strategic communication built through strong visual storytelling.
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[0.98rem]">
                  <span className="font-semibold text-[var(--heading)]">
                    Alexis NDAYISHIMIYE
                  </span>{' '}
                  combines content production, social media execution,
                  event coordination, and project discipline to help institutions communicate
                  with clarity and credibility.
                </p>
              </div>

              <div className="relative flex flex-wrap gap-3">
                <a
                  href="/resume.docx"
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px]"
                >
                  <Icon name="download" />
                  Download Resume
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition hover:border-[var(--accent)]"
                >
                  View Work Areas
                  <Icon name="arrow" />
                </a>
              </div>

              <div className="relative grid gap-3 sm:grid-cols-2">
                {quickFacts.map((fact) => (
                  <div
                    key={fact}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--muted)]"
                  >
                    {fact}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[360px] items-end justify-center overflow-hidden px-6 pt-6 sm:px-10 lg:px-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(193,109,74,0.18),_transparent_52%),linear-gradient(180deg,transparent,rgba(13,17,26,0.06))]" />
              <div className="absolute bottom-5 h-[74%] w-[76%] rounded-full bg-[var(--hero-halo)] blur-3xl" />
              <div className="absolute bottom-0 h-[74%] w-[82%] rounded-t-[2.8rem] border border-[var(--line)] bg-[var(--hero-card)]" />
              <div className="relative z-10 flex w-full max-w-md items-end justify-center overflow-hidden rounded-t-[2.8rem]">
                <img
                  src="/profile.jpeg"
                  alt="Portrait of Alexis Ndayishimiye"
                  className="h-auto max-h-[410px] w-full rounded-t-[2.8rem] object-contain object-bottom"
                />
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div
              id="about"
              className="scroll-mt-28 rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <SectionIntro
                label="About"
                title="A communications profile shaped by execution, not noise."
                text="With experience across video, photography, design, social media, and event communication, Alexis brings a practical and composed approach to brand storytelling. His work is focused on making information clear, visual, and engaging without losing professionalism."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlightCards.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      <Icon name={item.icon} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[var(--heading)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {item.text}
                    </p>
                    {item.platforms ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-[0.72rem] text-[var(--muted)]"
                          >
                            <Icon name={platformIcons[platform]} className="h-3.5 w-3.5" />
                            {platform}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <SectionIntro
                label="Strengths"
                title="Core areas of contribution"
                text="A blend of creative production and operational discipline makes the work reliable from concept to delivery."
              />

              <div className="mt-8 space-y-5">
                {strengths.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-[var(--heading)]">{item.label}</span>
                      <span className="text-[var(--muted)]">{item.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--track)]">
                      <div
                        className="h-2 rounded-full bg-[var(--accent)]"
                        style={{ width: item.value }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                  Tools & workflow
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Agile project thinking, Microsoft Office, content planning, production
                  scheduling, editing, visual design, and cross-team communication.
                </p>
              </div>
            </aside>
          </section>

          <section
            id="experience"
            className="scroll-mt-28 rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
            <SectionIntro
              label="Resume"
              title="Experience and preparation"
              text="A focused track record across communications delivery, institutional storytelling, outreach, and project-oriented academic training."
            />

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
              <div className="space-y-4">
                {experience.map((item) => (
                  <article
                    key={`${item.role}-${item.period}`}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5 sm:p-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--heading)]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--accent-strong)]">{item.org}</p>
                      </div>
                      <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.72rem] text-[var(--muted)]">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      {item.points.map((point) => (
                        <p key={point} className="text-sm leading-7 text-[var(--muted)]">
                          {point}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                    Education
                  </p>
                  <div className="mt-4 space-y-4">
                    {education.map((item) => (
                      <div key={item.title}>
                        <h3 className="text-sm font-semibold text-[var(--heading)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{item.place}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                          {item.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                    Certifications
                  </p>
                  <div className="mt-4 space-y-4">
                    {credentials.map((item) => (
                      <div key={item.title} className="rounded-xl border border-[var(--line)] p-4">
                        <h3 className="text-sm font-semibold text-[var(--heading)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{item.meta}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setCertificatePage(1)
                              setCertificatePages(0)
                              setActiveCertificate(item)
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2 text-xs font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
                          >
                            <Icon name="arrow" className="h-3.5 w-3.5" />
                            View
                          </button>
                          <a
                            href={item.file}
                            download
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2 text-xs font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
                          >
                            <Icon name="download" className="h-3.5 w-3.5" />
                            Download
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                    Downloads
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <a
                      href="/resume.docx"
                      download
                      className="inline-flex items-center justify-between rounded-xl border border-[var(--line)] px-4 py-3 text-sm font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
                    >
                      Resume
                      <Icon name="download" />
                    </a>
                    <a
                      href="/communications-officer-role.docx"
                      download
                      className="inline-flex items-center justify-between rounded-xl border border-[var(--line)] px-4 py-3 text-sm font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
                    >
                      Role Profile
                      <Icon name="download" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="work"
            className="scroll-mt-28 rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
          >
            <SectionIntro
              label="Portfolio"
              title="Selected work categories"
              text="This section is prepared for portfolio links hosted on cloud storage or external platforms. The structure stays concise so the work remains the focus."
            />

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {workSamples.map((item) => (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5"
                >
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                    {item.type}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-[var(--heading)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                    {item.summary}
                  </p>

                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
                    >
                      Open project
                      <Icon name="arrow" />
                    </a>
                  ) : (
                    <p className="mt-5 text-sm text-[var(--muted)]">
                      Portfolio link can be added here.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="grid scroll-mt-28 gap-6 rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:grid-cols-[1fr_0.9fr]"
          >
            <div>
              <SectionIntro
                label="Contact"
                title="Available for communication, media, and content-focused opportunities."
                text="For roles, collaborations, or project conversations, the best entry point is direct email. The tone of the work stays thoughtful, steady, and audience-aware."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:alexissndayishimiyee@gmail.com"
                className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5 transition hover:border-[var(--accent)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Icon name="mail" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Email
                </p>
                <p className="mt-2 text-sm text-[var(--heading)]">
                  alexissndayishimiyee@gmail.com
                </p>
              </a>

              <a
                href="tel:+250788290692"
                className="rounded-2xl border border-[var(--line)] bg-[var(--panel-strong)] p-5 transition hover:border-[var(--accent)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Icon name="phone" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Phone
                </p>
                <p className="mt-2 text-sm text-[var(--heading)]">+250 788 290 692</p>
              </a>
            </div>
          </section>
        </main>
      </div>

      {activeCertificate ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6">
          <div className="flex h-[min(88vh,760px)] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[var(--panel-strong)] shadow-[var(--shadow)]">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Certificate Preview
                </p>
                <h3 className="mt-1 text-base font-semibold text-[var(--heading)]">
                  {activeCertificate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--heading)] transition hover:border-[var(--accent)]"
                aria-label="Close certificate preview"
              >
                <Icon name="close" />
              </button>
            </div>

            <div className="flex-1 bg-white">
              <div className="flex h-full items-center justify-center overflow-auto bg-slate-200/70 p-3 sm:p-5">
                {isCertificateLoading ? (
                  <p className="text-sm font-medium text-slate-700">Loading certificate...</p>
                ) : null}

                {certificateError ? (
                  <div className="max-w-md rounded-2xl border border-slate-300 bg-white p-5 text-center text-sm text-slate-700">
                    Preview is unavailable in-app for this file. Use <span className="font-semibold">Open PDF</span> below.
                    <p className="mt-3 text-xs text-slate-500">{certificateError}</p>
                  </div>
                ) : null}

                {certificateBlobUrl ? (
                  <Document
                    file={certificateBlobUrl}
                    onLoadSuccess={({ numPages }) => {
                      setCertificatePages(numPages)
                      setCertificatePage(1)
                    }}
                    onLoadError={(error) => {
                      setCertificatePages(0)
                      setCertificateError(error.message)
                    }}
                    loading={null}
                  >
                    <Page
                      pageNumber={certificatePage}
                      width={previewWidth}
                      renderAnnotationLayer={false}
                      renderTextLayer={false}
                    />
                  </Document>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCertificatePage((page) => Math.max(page - 1, 1))}
                  disabled={certificatePage <= 1}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--heading)] transition enabled:hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-[var(--muted)]">
                  Page {certificatePage} of {certificatePages || 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCertificatePage((page) =>
                      Math.min(page + 1, certificatePages || 1),
                    )
                  }
                  disabled={!certificatePages || certificatePage >= certificatePages}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--heading)] transition enabled:hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>

              <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--heading)] transition hover:border-[var(--accent)]"
              >
                Close
              </button>
              <a
                href={activeCertificate.file}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
              >
                Open PDF
                <Icon name="arrow" />
              </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default App
