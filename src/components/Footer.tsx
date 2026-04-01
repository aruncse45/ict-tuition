import SvgIcon from '@/icons/SvgIcon';

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-lg font-bold text-white">
              Arun&apos;s ICT Lab
            </h3>
            <p className="text-sm leading-relaxed">
              Professional English-medium ICT and Computer Science tuition in
              Dhaka, Bangladesh. Online and offline classes available.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-white"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="transition-colors hover:text-white"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>O-Level ICT Tuition</li>
              <li>A-Level Computer Science</li>
              <li>Programming Classes</li>
              <li>Digital Literacy</li>
              <li>AI & Tech Awareness</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:+8801701009670"
                  className="transition-colors hover:text-white"
                >
                  +880-1701009670
                </a>
              </li>
              <li>
                <a
                  href="mailto:arunkundu45837@gmail.com"
                  className="transition-colors hover:text-white"
                >
                  arunkundu45837@gmail.com
                </a>
              </li>
              <li>Dhaka, Bangladesh</li>
            </ul>

            {/* Social */}
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.linkedin.com/in/arun-kundu-381a07165"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-blue-600 hover:text-white"
                aria-label="LinkedIn profile"
              >
                <SvgIcon name="linkedin" className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/8801701009670"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-green-600 hover:text-white"
                aria-label="WhatsApp"
              >
                <SvgIcon name="whatsapp" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs">
          <p>&copy; 2026 Arun&apos;s ICT Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
