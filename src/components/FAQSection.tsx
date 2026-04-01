import { useState } from 'react';
import SvgIcon from '@/icons/SvgIcon';

const FAQS = [
  {
    question: 'What subjects and levels do you teach?',
    answer:
      'I teach ICT and Computer Science for English-medium students in Classes 8-12, O-Level (Cambridge & Edexcel), and A-Level. I also offer programming lessons (Python, JavaScript) and digital literacy courses.',
  },
  {
    question: 'How are online classes conducted?',
    answer:
      'Online classes are conducted via Google Meet. I share my screen for live coding demonstrations, presentations, and exercises. Students can ask questions in real-time. You will receive a Google Meet link before each session.',
  },
  {
    question: 'Do you offer a free trial lesson?',
    answer:
      'Yes! I offer a free trial class so you can experience my teaching style before committing. Simply message me on WhatsApp or email to schedule your free session.',
  },
  {
    question: 'What is the class schedule like?',
    answer:
      'Classes are held twice a week (8 sessions per month). The exact days and times are flexible and arranged based on mutual convenience. Both weekday and weekend slots are available.',
  },
  {
    question: 'Can students from outside Dhaka join?',
    answer:
      'Absolutely! Students from any city in Bangladesh (or even abroad) can join online classes via Google Meet. Offline (in-person) classes are only available in Dhaka.',
  },
  {
    question: 'How do you prepare students for exams?',
    answer:
      'I follow the Cambridge/Edexcel syllabus closely, use past papers for practice, teach exam techniques and time management, and provide targeted revision sessions before exams. My students consistently improve their grades.',
  },
  {
    question: 'What do students need for the class?',
    answer:
      'For online classes: a laptop/computer with internet and Google Meet. For programming classes, I help set up the coding environment in the first session. For offline classes, bring your textbook and a laptop if possible.',
  },
  {
    question: 'How can I pay the tuition fees?',
    answer:
      'Payment is accepted monthly via bKash, Nagad, or bank transfer. Payment details are shared after enrollment. Fees are due at the beginning of each month.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600 uppercase">
            FAQ
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-800 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600">
            Common questions about ICT tuition classes in Dhaka. Can&apos;t find
            your answer? Contact me directly.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="pr-4 text-sm font-medium text-slate-800">
                  {faq.question}
                </span>
                <SvgIcon
                  name="chevronDown"
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === i ? 'max-h-96 pb-4' : 'max-h-0'
                }`}
              >
                <p className="px-6 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
