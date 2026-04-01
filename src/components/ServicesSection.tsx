import SvgIcon, { type IconName } from '@/icons/SvgIcon';

const SERVICES: { title: string; description: string; icon: IconName }[] = [
  {
    title: 'O-Level & A-Level ICT',
    description:
      'Complete Cambridge and Edexcel ICT curriculum coverage. From theory to practicals, I prepare students thoroughly for board exams with exam strategies and tips.',
    icon: 'book',
  },
  {
    title: 'ICT Fundamentals (Class 8-10)',
    description:
      'Build a strong foundation in Information and Communication Technology. Covering computer systems, networks, databases, and digital citizenship aligned with English-medium school syllabi.',
    icon: 'monitor',
  },
  {
    title: 'Programming (Python / JavaScript)',
    description:
      'Learn programming from scratch or advance your skills. Practical, project-based lessons using Python and JavaScript with real-world coding exercises on your laptop.',
    icon: 'code',
  },
  {
    title: 'AI & Technology Awareness',
    description:
      'Introduction to Artificial Intelligence, Machine Learning concepts, and how AI tools like ChatGPT work. Stay ahead with knowledge of emerging technologies.',
    icon: 'lightbulb',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600 uppercase">
            What I Teach
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-800 sm:text-4xl">
            ICT & Computer Science Tuition Services
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            Comprehensive English-medium ICT tuition covering school curriculum,
            exam preparation, and practical skills for Classes 8-12, O-Level,
            and A-Level students in Dhaka.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-lg bg-blue-50 p-3 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <SvgIcon name={service.icon} className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-800">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
