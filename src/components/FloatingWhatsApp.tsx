import SvgIcon from '@/icons/SvgIcon';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8801701009670?text=Hi%20Arun%2C%20I%27m%20interested%20in%20ICT%20tuition."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all hover:scale-110 hover:bg-green-600 hover:shadow-xl"
      aria-label="Contact via WhatsApp"
    >
      <SvgIcon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
