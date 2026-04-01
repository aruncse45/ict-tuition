import SvgIcon from '@/icons/SvgIcon';

const PRICING_DATA = [
  {
    students: '1 Student',
    online: '8,000',
    offline: '12,000',
    popular: false,
  },
  {
    students: '2 Students',
    online: '12,000',
    offline: '18,000',
    popular: true,
  },
  {
    students: '3 Students',
    online: '15,000',
    offline: '25,000',
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600 uppercase">
            Pricing
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-800 sm:text-4xl">
            Simple, Transparent ICT Tuition Fees
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            Monthly fees for 8 sessions. Both online (via Google Meet) and
            offline (in-person in Dhaka) options available.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
          {PRICING_DATA.map((plan) => (
            <div
              key={plan.students}
              className={`relative rounded-2xl border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                plan.popular ? 'border-blue-600 shadow-md' : 'border-slate-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              <h3 className="mb-6 text-center text-lg font-semibold text-slate-800">
                {plan.students}
              </h3>

              {/* Online price */}
              <div className="mb-4 rounded-xl bg-blue-50 p-4 text-center">
                <p className="mb-1 text-xs font-medium tracking-wider text-blue-600 uppercase">
                  Online (Google Meet)
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-slate-800">
                    Tk {plan.online}
                  </span>
                  <span className="text-sm text-slate-500">/month</span>
                </div>
              </div>

              {/* Offline price */}
              <div className="mb-6 rounded-xl bg-slate-50 p-4 text-center">
                <p className="mb-1 text-xs font-medium tracking-wider text-slate-500 uppercase">
                  Offline (In-Person)
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-slate-800">
                    Tk {plan.offline}
                  </span>
                  <span className="text-sm text-slate-500">/month</span>
                </div>
              </div>

              <ul className="mb-6 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <SvgIcon name="check" className="h-4 w-4 text-green-500" />8
                  sessions per month
                </li>
                <li className="flex items-center gap-2">
                  <SvgIcon name="check" className="h-4 w-4 text-green-500" />
                  Exam preparation included
                </li>
                <li className="flex items-center gap-2">
                  <SvgIcon name="check" className="h-4 w-4 text-green-500" />
                  WhatsApp doubt support
                </li>
              </ul>

              <a
                href="https://wa.me/8801701009670?text=Hi%20Arun%2C%20I%27m%20interested%20in%20ICT%20tuition."
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        {/* Additional notes */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">
              <SvgIcon name="users" className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-slate-800">
                Custom Group / Package
              </p>
              <p className="text-sm text-slate-600">
                Need a custom schedule or larger group? Contact me to discuss a
                tailored plan that works for you.
              </p>
            </div>
            <a
              href="mailto:arunkundu45837@gmail.com"
              className="shrink-0 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
