import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ListScrollRestore } from '../components/ListScrollRestore'
import { ContactForm } from '../components/ContactForm'
import { HeroLanding } from '../components/HeroLanding'
import { HeroSignature } from '../components/HeroSignature'
import { HobbyMusicPlayer } from '../components/HobbyMusicPlayer'
import { PageMeta } from '../components/PageMeta'
import { ProjectsSection } from '../components/ProjectsSection'
import { ToolsStack } from '../components/ToolsStack'
import { reefRadarBrand } from '../data/reefRadar'
import { site } from '../data/site'
import styles from './Home.module.css'

type Hobby = (typeof site.beyond.hobbies)[number]

function SubtitleWithLinks({ text }: { text: string }) {
  const parts = text.split(/(reefradar\.com)/i)

  return (
    <p className={styles.hobbyPanelSubtitle}>
      {parts.map((part, index) =>
        part.toLowerCase() === 'reefradar.com' ? (
          <a
            key={`${part}-${index}`}
            href={reefRadarBrand.liveUrl}
            className={`chrome-link ${styles.hobbyPanelLink}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  )
}

function HobbyPanel({
  hobby,
  activeMusicId,
  onActivate,
  split,
}: {
  hobby: Hobby
  activeMusicId: string | null
  onActivate: (id: string | null) => void
  split?: boolean
}) {
  const fullGallery =
    'gallery' in hobby && hobby.gallery ? hobby.gallery : [hobby.image]
  const [isMobile, setIsMobile] = useState(false)
  const gallery = isMobile ? fullGallery.slice(0, 1) : fullGallery
  const hasGallery = gallery.length > 1
  const [shotIndex, setShotIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const seenRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)')
    const sync = () => {
      setIsMobile(mq.matches)
      if (mq.matches) setShotIndex(0)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const stepShot = (delta: number) => {
    if (!hasGallery) return
    setShotIndex((current) => (current + delta + gallery.length) % gallery.length)
  }

  useEffect(() => {
    if (!hasGallery || !sectionRef.current) return undefined

    const node = sectionRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || seenRef.current) return
        seenRef.current = true
        setShotIndex((current) => (current + 1) % gallery.length)
      },
      { threshold: 0.45 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [gallery.length, hasGallery])

  const isFullScreen = 'fullScreen' in hobby && hobby.fullScreen === true
  const showsMusic = 'showMusic' in hobby && hobby.showMusic === true
  const isMono = 'mono' in hobby && hobby.mono === true

  const panelClass = [
    styles.hobbyPanel,
    split ? styles.hobbyPanelSplitPane : '',
    isFullScreen ? styles.hobbyPanelFull : '',
    showsMusic ? styles.hobbyPanelMusic : '',
    isMono ? styles.hobbyPanelMono : '',
    hobby.id === 'lacrosse' ? styles.hobbyPanelLacrosse : '',
    hasGallery ? styles.hobbyPanelStill : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      ref={sectionRef}
      id={`hobby-${hobby.id}`}
      className={panelClass}
      aria-labelledby={`hobby-${hobby.id}-title`}
      onMouseEnter={
        hasGallery
          ? () => {
              if (!seenRef.current) return
              stepShot(1)
            }
          : undefined
      }
    >
      <div className={styles.hobbyPanelMedia} aria-hidden="true">
        {gallery.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={
              index === shotIndex
                ? `${styles.hobbyPanelShot} ${styles.hobbyPanelShotActive}`
                : styles.hobbyPanelShot
            }
          />
        ))}
        <div className={styles.hobbyPanelVeil} />
        <div className={styles.hobbyPanelGrain} />
      </div>

      {hasGallery ? (
        <div className={styles.surfArrows}>
          <button
            type="button"
            className={styles.surfArrow}
            aria-label="Previous surf photo"
            onClick={(event) => {
              event.stopPropagation()
              stepShot(-1)
            }}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className={styles.surfArrow}
            aria-label="Next surf photo"
            onClick={(event) => {
              event.stopPropagation()
              stepShot(1)
            }}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      ) : null}

      <div className={styles.hobbyPanelInner}>
        {isFullScreen ? (
          <header className={styles.hobbyIntroOnSurf}>
            <h2 className={styles.hobbyIntroTitle}>{site.beyond.title}</h2>
          </header>
        ) : null}

        <h3 id={`hobby-${hobby.id}-title`} className={styles.hobbyPanelTitle}>
          {hobby.label}
        </h3>

        {'subtitle' in hobby && hobby.subtitle ? (
          <SubtitleWithLinks text={hobby.subtitle} />
        ) : null}

        {showsMusic ? (
          <div className={styles.musicGrid} aria-label="Music demos">
            {site.beyond.musicDemos.map((demo) => (
              <HobbyMusicPlayer
                key={demo.hobbyId}
                id={demo.hobbyId}
                music={demo}
                isActive={activeMusicId === demo.hobbyId}
                onActivate={onActivate}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function Home() {
  const [activeMusicId, setActiveMusicId] = useState<string | null>(null)
  const hobbies = site.beyond.hobbies
  const nodes: ReactNode[] = []

  for (let i = 0; i < hobbies.length; i += 1) {
    const hobby = hobbies[i]
    const next = hobbies[i + 1]

    if (
      'split' in hobby &&
      hobby.split === 'left' &&
      next &&
      'split' in next &&
      next.split === 'right'
    ) {
      nodes.push(
        <div
          key={`${hobby.id}-${next.id}`}
          className={styles.hobbySplit}
          role="group"
          aria-label={`${hobby.label} and ${next.label}`}
        >
          <HobbyPanel
            hobby={hobby}
            activeMusicId={activeMusicId}
            onActivate={setActiveMusicId}
            split
          />
          <HobbyPanel
            hobby={next}
            activeMusicId={activeMusicId}
            onActivate={setActiveMusicId}
            split
          />
        </div>,
      )
      i += 1
      continue
    }

    nodes.push(
      <HobbyPanel
        key={hobby.id}
        hobby={hobby}
        activeMusicId={activeMusicId}
        onActivate={setActiveMusicId}
      />,
    )
  }

  return (
    <>
      <ListScrollRestore pathname="/" />
      <PageMeta />
      <HeroLanding />

      <ProjectsSection />

      <ToolsStack />

      <div id="beyond" className={styles.hobbyStack}>
        {nodes}
      </div>

      <section
        id="contact"
        data-nav-surface="light"
        className={styles.contact}
        aria-labelledby="contact-heading"
      >
        <div className={styles.contactInner}>
          <p className={styles.contactEyebrow}>{site.contact.eyebrow}</p>
          <h2 id="contact-heading" className={styles.contactTitle}>
            {site.contact.title}
          </h2>
          <ContactForm />
        </div>
      </section>

      <HeroSignature />
    </>
  )
}
