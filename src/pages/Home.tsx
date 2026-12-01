import { Link } from 'react-router-dom'
import retrato from '../assets/img/retrato.jpg'
import { Contact } from '../components/layout/Contact'
import { HeroGlow, PageGlow } from '../components/ui/Glow'
import { ExternalLink } from '../components/ui/Links'
import { Marquee } from '../components/ui/Marquee'
import { RoleTyper } from '../components/ui/RoleTyper'
import { approach, areas, links, projects, tools } from '../content/site'
import { T, useLang, usePageTitle } from '../i18n'

const section = 'container-x'
const sectionPad = 'py-[clamp(72px,8.3vw,120px)]'

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f9f4f3_0%,#f7efed_55%,#f9f4f3_100%)] pt-[clamp(128px,12vw,176px)] pb-[clamp(72px,8.3vw,120px)] min-[1025px]:pt-[clamp(112px,9vw,132px)] min-[1025px]:pb-[clamp(64px,6.7vw,96px)]"
    >
      <HeroGlow opacity={0.75} />
      <div className={section}>
        <h1 id="hero-title" className="m-0 font-semibold text-heading">
          <span className="mb-4 block text-[clamp(22px,2.1vw,30px)] leading-[1.2] font-light tracking-[-0.01em] text-graphite-muted">
            <T>Oi! eu sou a</T>
          </span>
          <span className="hero-l t-hero-name block font-semibold text-clay">
            Stephanie
            <span className="text-[42px] leading-[1.12] font-medium tracking-[-1.05px] text-heading">,</span>
            <span
              aria-hidden="true"
              className="hero-pill relative ml-[0.16em] inline-block h-14 w-[84px] align-[0.04em]"
            >
              <span className="hero-frame" />
              <span className="hero-pill-img absolute inset-0 overflow-hidden rounded-full bg-paper-sunk">
                <img
                  src={retrato}
                  alt=""
                  width={1448}
                  height={1086}
                  className="block h-full w-full object-cover [object-position:50%_30%]"
                />
              </span>
              <span className="hero-hi">
                <T>Bem-vindo!</T>
              </span>
            </span>
          </span>
          <span className="hero-l hero-role t-hero-name block font-light text-espresso">
            <RoleTyper />
          </span>
        </h1>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
            <p className="t-lead m-0 max-w-[40em] text-graphite-muted">
              <T>
                Desenho produtos digitais que transformam problemas reais em experiências mais acessíveis, funcionais e
                intuitivas.
              </T>
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#projetos" className="btn">
                <T>Ver projetos</T>{' '}
                <span className="arrow arrow-down" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { t } = useLang()
  return (
    <section id="projetos" aria-labelledby="projetos-title">
      <div className={section}>
        <div className={`border-t border-line ${sectionPad}`}>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 id="projetos-title" className="reveal t-title-1 m-0 font-bold text-heading">
                <T>Projetos selecionados</T>
              </h2>
              <p className="t-lead mt-6 mb-0 max-w-[34em] text-graphite">
                <T>
                  Projetos que refletem minha forma de pensar e conduzir o processo de design, apresentando contexto,
                  decisões e as soluções desenvolvidas.
                </T>
              </p>
            </div>
            <ExternalLink
              href={links.behance}
              className="plain inline-flex min-h-11 items-center gap-1.5 text-[15px] leading-5 font-medium"
            >
              <T>Ver no Behance</T>
            </ExternalLink>
          </div>

          <ul className="m-0 mt-16 flex list-none flex-col gap-8 p-0">
            {projects.map((p) => (
              <li
                key={p.slug}
                className="pcard reveal relative grid min-w-0 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-stretch overflow-hidden rounded-card border border-card-line bg-card shadow-card"
              >
                <img
                  src={p.image}
                  alt={t(p.alt)}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="block aspect-[4/3] h-full w-full bg-[#e9e2de] object-cover"
                />
                <div className="flex min-w-0 flex-col justify-center gap-6 p-[clamp(24px,3.4vw,48px)]">
                  <div className="flex flex-col gap-4">
                    <h3 className="pcard-title t-title-2 m-0 max-w-[22em] font-medium text-heading transition-colors duration-150">
                      <b>
                        <T>{`${p.name}:`}</T>
                      </b>{' '}
                      <T>{p.title}</T>
                    </h3>
                    <ul
                      aria-label={t('Áreas de atuação')}
                      className="meta-list m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 text-sm leading-5 font-medium text-clay-label"
                    >
                      {p.tags.map((tag) => (
                        <li key={tag}>
                          <T>{tag}</T>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="t-body-s m-0 max-w-[60ch] text-graphite">
                    <T>{p.summary}</T>
                  </p>
                  <Link
                    to={p.path}
                    className="btn-sec mt-2 w-[164px] self-start"
                    aria-label={`${t('Ver projeto')} ${p.name}`}
                  >
                    <T>Ver projeto</T>
                    <span className="arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function About() {
  const { t } = useLang()
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-x-clip">
      <div className={`${section} relative z-[1]`}>
        <div className={`flex flex-wrap gap-x-6 gap-y-6 ${sectionPad}`}>
          <div className="about-wrap flex min-w-0 flex-[1_1_560px] flex-wrap items-center gap-x-12 gap-y-8">
            <figure className="about-fig reveal relative m-0 h-[540px] w-[608px] min-w-60 flex-[0_1_480px]">
              <svg
                className="about-burst"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 100 100"
                width="96"
                height="96"
              >
                <polygon
                  points="50.0,0.0 58.5,13.0 71.7,5.0 73.7,20.3 89.1,18.8 84.2,33.5 98.7,38.9 88.0,50.0 98.7,61.1 84.2,66.5 89.1,81.2 73.7,79.7 71.7,95.0 58.5,87.0 50.0,100.0 41.5,87.0 28.3,95.0 26.3,79.7 10.9,81.2 15.8,66.5 1.3,61.1 12.0,50.0 1.3,38.9 15.8,33.5 10.9,18.8 26.3,20.3 28.3,5.0 41.5,13.0"
                  fill="#e3a891"
                />
                <g stroke="#53271a" strokeWidth="4.5" strokeLinecap="round">
                  <line x1="50" y1="30" x2="50" y2="70" />
                  <line x1="32.7" y1="40" x2="67.3" y2="60" />
                  <line x1="32.7" y1="60" x2="67.3" y2="40" />
                </g>
              </svg>
              <img
                className="about-img block h-[540px] w-full rounded-[26px] border-4 border-clay-light bg-paper-sunk object-cover shadow-[0_14px_32px_rgba(83,39,26,0.14)] [object-position:48%_30%]"
                src={retrato}
                alt={t('Retrato da Stephanie sorrindo, de óculos e camiseta marrom.')}
                width={1448}
                height={1086}
                loading="lazy"
              />
              <svg
                className="about-spark"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 100 100"
                width="56"
                height="56"
              >
                <path
                  d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
                  fill="#744233"
                />
              </svg>
              <figcaption className="open-badge absolute bottom-10 -left-3.5 z-[2] inline-flex -rotate-5 items-center gap-2 rounded-full border-2 border-clay-light bg-paper py-2 pr-4 pl-3 text-sm leading-5 font-medium whitespace-nowrap text-heading shadow-[0_6px_16px_rgba(83,39,26,0.14)]">
                <span aria-hidden="true" className="open-dot relative h-2 w-2 flex-none rounded-full bg-clay-light" />
                <T>Disponível para novas oportunidades</T>
              </figcaption>
            </figure>

            <div className="about-text flex min-w-0 flex-[1_1_320px] flex-col gap-6">
              <h2 id="sobre-title" className="about-title reveal t-title-1 relative m-0 font-bold text-heading">
                <T>Sobre mim</T>
              </h2>
              <p className="m-0 max-w-[66ch] text-[clamp(17px,1.5vw,20px)] leading-[1.5] font-medium text-clay">
                <T>
                  Sou UX/UI Designer e trabalho no desenvolvimento e aprimoramento de interfaces para produtos digitais.
                  Gosto de entender o contexto, identificar problemas e encontrar maneiras de tornar as experiências mais
                  simples e funcionais.
                </T>
              </p>
              <div className="max-w-[66ch] text-graphite-muted">
                <p className="m-0">
                  <T>
                    Ao longo do processo, busco considerar tanto as necessidades dos usuários quanto os objetivos do
                    negócio e os requisitos técnicos, participando desde a organização das informações e estruturação
                    dos fluxos até a prototipação das interfaces.
                  </T>
                </p>
                <p className="mx-0 mt-7 mb-0">
                  <T>
                    Minha trajetória começou na área de tecnologia, durante a graduação em Análise e Desenvolvimento de
                    Sistemas, e essa experiência contribuiu para ampliar minha visão sobre sistemas e a forma como as
                    pessoas interagem com eles.
                  </T>
                </p>
              </div>
              <div className="mt-2 flex flex-wrap gap-4">
                <ExternalLink href={links.curriculo} className="btn">
                  <T>Ver currículo</T>
                </ExternalLink>
                <ExternalLink href={links.linkedin} className="btn-sec">
                  <T>Ver LinkedIn</T>
                </ExternalLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section id="abordagem" aria-labelledby="abordagem-title">
      <div className={section}>
        <div className={sectionPad}>
          <div className="flex flex-wrap gap-x-16 gap-y-12">
            <div className="flex max-w-[560px] min-w-0 flex-[1_1_320px] flex-col gap-8">
              <h2 id="abordagem-title" className="reveal t-title-1 m-0 font-bold text-heading">
                <T>Como eu trabalho</T>
              </h2>
              <p className="t-lead m-0 border-l-2 border-clay pl-6 text-graphite-muted">
                <T>Combino</T>{' '}
                <strong className="font-normal text-clay">
                  <T>pesquisa</T>
                </strong>
                ,{' '}
                <strong className="font-normal text-clay">
                  <T>estratégia</T>
                </strong>{' '}
                <T>e</T>{' '}
                <strong className="font-normal text-clay">
                  <T>design</T>
                </strong>{' '}
                <T>para transformar problemas em experiências mais simples, acessíveis e eficientes.</T>
              </p>
              <div className="mt-4 flex flex-col gap-6">
                <p className="m-0">
                  <span>
                    <strong className="font-semibold text-heading">
                      <T>Cada projeto é único.</T>
                    </strong>{' '}
                  </span>
                  <T>por isso adapto meu processo às necessidades, aos objetivos e às possibilidades de cada contexto.</T>
                </p>
              </div>
            </div>

            <ol className="m-0 grid min-w-0 flex-[1.4_1_520px] list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 p-0">
              {approach.map((step, i) => (
                <li
                  key={step.title}
                  className={`reveal flex flex-col gap-4 rounded-card border border-[#efe6e3] bg-card p-8 ${
                    i === approach.length - 1 ? 'col-[1/-1]' : ''
                  }`}
                >
                  <h3 className="m-0 font-display text-[19px] leading-[26px] font-semibold tracking-[-0.01em] text-clay">
                    <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span> <T>{`— ${step.title}`}</T>
                  </h3>
                  <p className="t-body-s m-0 max-w-[66ch] text-graphite">
                    <T>{step.text}</T>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  usePageTitle('Stephanie — Product designer')
  return (
    <>
      <PageGlow opacity={0.7} />
      <div className="relative z-[1]">
        <Hero />
        <Marquee items={areas} label="Áreas de atuação" className="bg-band" />
        <Projects />
        <div className="areas-x">
          <Marquee items={tools} label="Ferramentas e habilidades" decorative />
          <Marquee items={tools} label="Ferramentas e habilidades" className="bg-espresso" />
        </div>
        <About />
        <Approach />
        <Contact />
      </div>
    </>
  )
}

