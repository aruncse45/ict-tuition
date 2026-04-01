import Image from 'next/image';
import SvgIcon from '@/icons/SvgIcon';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Mobile / Tablet layout (<1024px): centered with small round image */}
        <div className="flex flex-col items-center text-center lg:hidden">
          {/* Small round photo */}
          <div className="relative mb-8">
            <div className="absolute -inset-2 rounded-full bg-blue-500/20 blur-xl"></div>
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-3 border-white/20 shadow-xl sm:h-32 sm:w-32">
              <Image
                src="/arun_kundu.png"
                alt="Arun Kundu - ICT tutor in Dhaka"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300">
            <span className="h-2 w-2 rounded-full bg-green-400"></span>
            Enrolling New Students for 2026
          </div>

          <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            English-Medium{' '}
            <span className="text-blue-400">ICT & Computer Science</span> Tutor
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-slate-300">
            Expert ICT teacher for English-medium students. With 6+ years as a
            professional software engineer and 3+ years of dedicated teaching, I
            help students in Classes 8-12, O-Level & A-Level truly master ICT
            and Computer Science.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="tel:+8801701009670"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-lg transition-all hover:bg-slate-100 hover:shadow-xl"
            >
              <SvgIcon name="phone" className="h-5 w-5" />
              Call Me
            </a>
            <a
              href="https://wa.me/8801701009670?text=Hi%20Arun%2C%20I%27m%20interested%20in%20ICT%20tuition."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl"
            >
              <SvgIcon name="whatsapp" className="h-5 w-5" />
              WhatsApp Me
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-500 px-6 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              View Fees
            </a>
          </div>

          {/* Quick contact info */}
          <div className="mt-10 flex flex-col gap-4 border-t border-slate-700 pt-8 sm:flex-row sm:gap-8">
            <a
              href="tel:+8801701009670"
              className="flex items-center gap-2 text-sm whitespace-nowrap text-slate-400 transition-colors hover:text-white"
            >
              <SvgIcon name="phone" className="h-4 w-4" />
              +880-1701009670
            </a>
            <a
              href="mailto:arunkundu45837@gmail.com"
              className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <SvgIcon name="email" className="h-4 w-4" />
              arunkundu45837@gmail.com
            </a>
            <span className="flex items-center gap-2 text-sm text-slate-400">
              <SvgIcon name="location" className="h-4 w-4" />
              Dhaka, Bangladesh
            </span>
          </div>
        </div>

        {/* Desktop layout (>=1024px): text left, large photo right */}
        <div className="hidden items-center gap-16 lg:grid lg:grid-cols-[1fr_auto]">
          {/* Text content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300">
              <span className="h-2 w-2 rounded-full bg-green-400"></span>
              Enrolling New Students for 2026
            </div>

            <h1 className="mb-6 text-6xl leading-tight font-bold tracking-tight text-white">
              English-Medium{' '}
              <span className="text-blue-400">ICT & Computer Science</span>{' '}
              Tutor
            </h1>

            <p className="mb-8 text-xl leading-relaxed text-slate-300">
              Expert ICT teacher for English-medium students. With 6+ years as a
              professional software engineer and 3+ years of dedicated teaching,
              I help students in Classes 8-12, O-Level & A-Level truly master
              ICT and Computer Science.
            </p>

            <div className="flex gap-4">
              <a
                href="tel:+8801701009670"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-lg transition-all hover:bg-slate-100 hover:shadow-xl"
              >
                <SvgIcon name="phone" className="h-5 w-5" />
                Call Me
              </a>
              <a
                href="https://wa.me/8801701009670?text=Hi%20Arun%2C%20I%27m%20interested%20in%20ICT%20tuition."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl"
              >
                <SvgIcon name="whatsapp" className="h-5 w-5" />
                WhatsApp Me
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-500 px-6 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                View Fees
              </a>
            </div>

            {/* Quick contact info */}
            <div className="mt-10 flex gap-8 border-t border-slate-700 pt-8">
              <a
                href="tel:+8801701009670"
                className="flex items-center gap-2 text-sm whitespace-nowrap text-slate-400 transition-colors hover:text-white"
              >
                <SvgIcon name="phone" className="h-4 w-4" />
                +880-1701009670
              </a>
              <a
                href="mailto:arunkundu45837@gmail.com"
                className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <SvgIcon name="email" className="h-4 w-4" />
                arunkundu45837@gmail.com
              </a>
              <span className="flex items-center gap-2 text-sm whitespace-nowrap text-slate-400">
                <SvgIcon name="location" className="h-4 w-4" />
                Dhaka, Bangladesh
              </span>
            </div>
          </div>

          {/* Large photo */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-6 rounded-3xl bg-blue-500/15 blur-3xl"></div>
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-3xl border border-blue-400/15"></div>
            {/* Image container */}
            <div className="relative h-[440px] w-[340px] overflow-hidden rounded-2xl border-2 border-white/15 bg-gradient-to-b from-slate-700 to-slate-900 shadow-2xl">
              <Image
                src="/arun_kundu.png"
                alt="Arun Kundu - ICT tutor in Dhaka"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle bottom fade */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            </div>
            {/* Experience badge */}
            <div className="absolute -right-4 bottom-16 rounded-xl bg-blue-600 px-4 py-2.5 text-white shadow-lg">
              <div className="text-xl font-bold">6+</div>
              <div className="text-[10px] tracking-wider uppercase">
                Years in Tech
              </div>
            </div>
            {/* Teaching badge */}
            <div className="absolute top-12 -left-4 rounded-xl bg-white/10 px-4 py-2.5 text-white shadow-lg backdrop-blur-sm">
              <div className="text-xl font-bold">3+</div>
              <div className="text-[10px] tracking-wider uppercase">
                Years Teaching
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
