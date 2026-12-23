import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, AudioLines, Headphones } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import GenreCard from '../components/GenreCard'
import GenreArtworkStack from '../components/GenreArtworkStack'
import { genres } from '../data/genres'

gsap.registerPlugin(ScrollTrigger)

function HomePage() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.fromTo('.home-intro > *', { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out',
      })
      gsap.fromTo('.home-artwork-stack', { y: 18, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: 0.2,
      })
      gsap.fromTo('.intro-strip > *', { y: 16, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.intro-strip', start: 'top 84%', once: true },
      })
      gsap.fromTo('.genre-card', { y: 26, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.genre-grid', start: 'top 86%', once: true },
      })
      gsap.fromTo('.closing-note > *', { y: 16, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.closing-note', start: 'top 88%', once: true },
      })
    }, pageRef)
    return () => context.revert()
  }, [])

  return (
    <main ref={pageRef}>
      <section className="page-shell relative grid min-h-0 grid-cols-1 items-center pb-19.25 pt-26.75 sm:min-h-137.5 sm:grid-cols-[1fr_.85fr] sm:pb-20 sm:pt-14.5 lg:min-h-153.5 lg:grid-cols-[1fr_.92fr]" id="top">
        <div className="home-intro relative z-2 pb-0 sm:pb-4.25">
          <h1 className="mb-4.5 mt-5.25 text-[clamp(62px,16vw,84px)] font-medium leading-[.96] tracking-[-.075em] text-ink sm:mt-6.75 sm:text-[clamp(58px,6.8vw,88px)]">Setiap bunyi<br />punya <span className="clash-display-regular-plus">cerita.</span></h1>
          <p className="max-w-82.5 text-[13px] leading-[1.75] text-muted sm:max-w-97.5 sm:text-[15px]">Telusuri jejak genre dari akar, perubahan, hingga lagu yang membuatnya hidup.</p>
          <div className="mt-5.5 flex flex-wrap items-center gap-3.75 sm:mt-7.25 sm:flex-nowrap sm:gap-5.5">
            <a className="inline-flex min-h-10.75 items-center justify-center gap-3.25 bg-ink px-4 text-[13px] text-white transition hover:-translate-y-0.5 hover:bg-[#4c4c43] sm:text-[11px] md:text-[13px]" href="#genres">Jelajahi <ArrowDown size={16} /></a>
            <span className="inline-flex items-center gap-1.75 text-[10px] text-[#88877f] md:text-xs"><Headphones size={15} /> Baca sambil mendengar</span>
          </div>
        </div>

        <div className="relative mx-0 mt-5 mb-5 grid min-h-78.75 place-items-center sm:-ml-2 sm:-mt-3 sm:mb-0 sm:min-h-90 lg:-mt-6 lg:min-h-111.25">
          <GenreArtworkStack genres={genres} className="h-75 w-full max-w-87.5 sm:h-82.5 sm:max-w-112.5 lg:h-102.5" />
        </div>
      </section>

      <section className="intro-strip page-shell grid min-h-32 grid-cols-[1fr_35px] items-center gap-2.25 border-y border-line sm:grid-cols-[1fr_2.3fr_40px] sm:gap-6">
        <span className="section-index self-end sm:self-center">MULAI DARI MANA SAJA</span>
        <p className="col-start-1 row-start-2 max-w-155 self-start text-[17px] leading-normal tracking-[-.035em] text-[#46463f] sm:col-auto sm:row-auto sm:self-center sm:text-xl">Musik tidak berdiri sendiri. Ia bergerak bersama <em className="clash-display-regular-plus text-[1.05em] text-[#818077]">orang, tempat, dan waktu.</em></p>
        <span className="col-start-2 row-span-2 row-start-1 grid size-7.75 place-items-center rounded-full border border-line text-muted sm:col-auto sm:row-span-1 sm:row-auto sm:size-8.75"><AudioLines size={19} /></span>
      </section>

      <section className="page-shell pb-19.25 pt-17.5 sm:pb-29.25 sm:pt-24.75" id="genres">
        <div className="mb-7.25 flex flex-col items-start justify-between gap-3.75 sm:mb-14.25 sm:flex-row sm:items-end sm:gap-10">
          <div>
            <span className="eyebrow text-[10px] sm:text-[9px] md:text-xs">PILIH JALUR DENGARMU</span>
            <h2 className="mb-0 mt-2.75 text-[38px] font-medium leading-[1.08] tracking-[-.065em] text-ink sm:mt-4.25 sm:text-[clamp(35px,4vw,48px)]">Enam genre,<br /><span className="clash-display-regular-plus">tak terhitung</span> kemungkinan.</h2>
          </div>
          <p className="mb-0 max-w-87.5 text-[13px] leading-[1.8] text-[#85847c] sm:mb-1.25 sm:max-w-78.75 sm:text-xs md:text-[13px]">Mulai dari satu genre, ikuti cabangnya, dan temukan bagaimana satu suara memengaruhi suara yang lain.</p>
        </div>
        <div className="genre-grid grid grid-cols-2 gap-x-3.25 gap-y-12.5 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-16">
          {genres.map((genre, index) => (
            <GenreCard key={genre.slug} genre={genre} index={index} />
          ))}
        </div>
      </section>

      <section className="closing-note page-shell grid min-h-33.75 grid-cols-[1fr_35px] items-center gap-2.5 border-t border-line sm:min-h-38.5 sm:grid-cols-[1fr_2fr_40px] sm:gap-6">
        <span className="eyebrow self-end sm:self-center">CATATAN PENGINGAT</span>
        <p className="col-start-1 row-start-2 max-w-155 self-start text-[17px] leading-normal tracking-[-.04em] text-[#42423b] sm:col-auto sm:row-auto sm:self-center sm:text-[21px]">Genre hanyalah peta. <em className="clash-display-regular-plus text-[1.05em] text-[#818077]">Rasa ingin tahu adalah cara kita mendengarkan.</em></p>
        <Link className="col-start-2 row-span-2 row-start-1 grid size-7.75 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-white sm:col-auto sm:row-span-1 sm:row-auto sm:size-8.75" to="/genre/jazz" aria-label="Mulai kisah jazz"><ArrowRight size={19} /></Link>
      </section>
    </main>
  )
}

export default HomePage
