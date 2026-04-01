import Image from 'next/image';
import SvgIcon from '@/icons/SvgIcon';

const QUALIFICATIONS = [
  'B.Sc in Computer Science & Engineering (RUET)',
  '6+ years professional software engineering experience',
  '3+ years of private ICT tuition experience',
  'Worked at multinational companies (Monstarlab, Shikho)',
  'Fluent in English - all lessons conducted in English',
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Photo */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="relative h-72 w-72 overflow-hidden rounded-2xl shadow-lg sm:h-80 sm:w-80">
                <Image
                  src="/arun_kundu.png"
                  alt="Arun Kundu - English medium ICT tutor Dhaka"
                  fill
                  className="object-cover object-top"
                />
              </div>
              {/* Experience badge */}
              <div className="absolute -right-4 -bottom-4 rounded-xl bg-blue-600 px-4 py-3 text-white shadow-lg">
                <div className="text-2xl font-bold">6+</div>
                <div className="text-xs">Years in Tech</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600 uppercase">
              About Me
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-800 sm:text-4xl">
              Your ICT Tutor in Dhaka
            </h2>
            <div className="space-y-4 text-slate-600">
              <p>
                I&apos;m Arun Kundu, a Dhaka-based software engineer with over 6
                years of professional experience building web applications at
                multinational companies, and 3+ years teaching ICT to
                English-medium students.
              </p>
              <p>
                I specialize in making complex ICT and programming concepts
                simple and accessible. My lessons are practical and hands-on
                &mdash; students work on real code examples on their laptops,
                using the same tools professionals use. I focus on step-by-step
                clarity and ensure every student truly understands the material
                before moving forward.
              </p>
              <p>
                Beyond traditional ICT curriculum, I also introduce students to
                modern technologies like AI tools, Python programming, and web
                development &mdash; giving them a head start in the digital
                world.
              </p>
            </div>

            {/* Qualifications */}
            <ul className="mt-8 space-y-3">
              {QUALIFICATIONS.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <SvgIcon
                    name="check"
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                  />
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
