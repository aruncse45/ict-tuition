import SvgIcon from '@/icons/SvgIcon';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600 uppercase">
            Get in Touch
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-800 sm:text-4xl">
            Book Your ICT Tuition Today
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            Ready to improve your ICT and Computer Science skills? Reach out via
            WhatsApp or email to book your first class. Free trial available!
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-800">
                Contact Information
              </h3>
              <div className="space-y-4">
                <a
                  href="https://wa.me/8801701009670"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-green-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <SvgIcon name="whatsapp" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      WhatsApp
                    </p>
                    <p className="text-sm text-slate-500">+880-1701009670</p>
                  </div>
                </a>

                <a
                  href="tel:+8801701009670"
                  className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-blue-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <SvgIcon name="phone" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Phone</p>
                    <p className="text-sm text-slate-500">+880-1701009670</p>
                  </div>
                </a>

                <a
                  href="mailto:arunkundu45837@gmail.com"
                  className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-purple-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                    <SvgIcon name="email" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Email</p>
                    <p className="text-sm text-slate-500">
                      arunkundu45837@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-lg p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <SvgIcon name="location" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Location
                    </p>
                    <p className="text-sm text-slate-500">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-start gap-3">
                <SvgIcon
                  name="video"
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                />
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Online Classes via Google Meet
                  </p>
                  <p className="mt-1 text-sm text-blue-600">
                    Once enrolled, you will receive a Google Meet link before
                    each session. All you need is a laptop with internet access.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="mb-6 text-lg font-semibold text-slate-800">
              Send a Message
            </h3>
            <form
              action={`mailto:arunkundu45837@gmail.com`}
              method="POST"
              encType="text/plain"
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-800 transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-800 transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-800 transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="ICT Tuition Inquiry">
                    ICT Tuition Inquiry
                  </option>
                  <option value="Free Trial Request">Free Trial Request</option>
                  <option value="Programming Classes">
                    Programming Classes
                  </option>
                  <option value="Group Class Inquiry">
                    Group Class Inquiry
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-800 transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="Tell me about your requirements..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
