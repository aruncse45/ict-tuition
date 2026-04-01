import SvgIcon, { type IconName } from '@/icons/SvgIcon';

const REASONS: {
  title: string;
  description: string;
  icon: IconName;
  accent: string;
  number: string;
}[] = [
  {
    title: 'Industry Professional',
    description:
      'Learn from a software engineer who works with modern technologies daily at multinational companies. Real-world insights, not just textbook theory.',
    icon: 'briefcase',
    accent: 'from-blue-500 to-cyan-400',
    number: '01',
  },
  {
    title: 'Interactive Online Classes',
    description:
      'Live sessions via Google Meet with screen sharing, real-time coding, and instant doubt clearing. Learn from anywhere in Bangladesh.',
    icon: 'video',
    accent: 'from-violet-500 to-purple-400',
    number: '02',
  },
  {
    title: 'Hands-On Practical Learning',
    description:
      'Every class includes coding exercises on your laptop. Write real programs, build projects, and develop problem-solving skills that last.',
    icon: 'code',
    accent: 'from-emerald-500 to-teal-400',
    number: '03',
  },
  {
    title: 'Exam-Focused Preparation',
    description:
      'Structured exam strategies, past paper practice, and targeted revision for Cambridge and Edexcel ICT/CS exams. Proven methods to boost your grades.',
    icon: 'certificate',
    accent: 'from-amber-500 to-orange-400',
    number: '04',
  },
  {
    title: 'Patient, One-on-One Attention',
    description:
      'Small batch sizes (max 3 students) ensure personalized attention. I adjust my pace to match your learning speed and never rush through topics.',
    icon: 'users',
    accent: 'from-pink-500 to-rose-400',
    number: '05',
  },
  {
    title: 'Free Trial Lesson',
    description:
      'Not sure if this is right for you? Book a free trial class to experience the teaching style firsthand. No obligations, no pressure.',
    icon: 'gift',
    accent: 'from-sky-500 to-indigo-400',
    number: '06',
  },
];

export default function WhyChooseMe() {
  return (
    <section id="approach" className="relative overflow-hidden bg-white py-24">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-50 opacity-60 blur-3xl"></div>
      <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-violet-50 opacity-50 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
            Why Students Choose Me
          </div>
          <h2 className="mb-4 text-3xl font-bold text-slate-800 sm:text-4xl lg:text-5xl">
            Learning ICT should be{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              exciting
            </span>
            , not boring
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-500">
            I combine real industry experience with a teaching style that makes
            complex topics click. Here&apos;s what makes the difference.
          </p>
        </div>

        {/* Reason cards */}
        <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="group relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Number watermark */}
              <span className="absolute top-4 right-5 text-5xl font-black text-slate-50 transition-colors group-hover:text-slate-100">
                {reason.number}
              </span>

              {/* Icon with gradient bg */}
              <div
                className={`mb-5 inline-flex rounded-xl bg-gradient-to-br ${reason.accent} p-3 text-white shadow-lg`}
              >
                <SvgIcon name={reason.icon} className="h-6 w-6" />
              </div>

              <h3 className="relative mb-2 text-lg font-bold text-slate-800">
                {reason.title}
              </h3>
              <p className="relative text-sm leading-relaxed text-slate-500">
                {reason.description}
              </p>

              {/* Bottom accent line */}
              <div
                className={`mt-5 h-1 w-12 rounded-full bg-gradient-to-r ${reason.accent} opacity-40 transition-all duration-300 group-hover:w-full group-hover:opacity-100`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
