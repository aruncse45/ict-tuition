import Head from 'next/head';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseMe from '@/components/WhyChooseMe';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import JsonLd from '@/components/JsonLd';

export default function Home() {
  return (
    <>
      <Head>
        <title>
          Arun&apos;s ICT Lab | English-Medium ICT & Computer Science Tutor in
          Dhaka
        </title>
        <meta
          name="description"
          content="Professional English-medium ICT tutor in Dhaka, Bangladesh. O-Level, A-Level ICT & Computer Science tuition. Online classes via Google Meet and in-person. Programming, digital literacy, and exam preparation for Classes 8-12. Free trial available."
        />
        <meta
          name="keywords"
          content="ICT tutor Dhaka, English medium ICT teacher, ICT tuition Dhaka, O Level ICT tutor, Computer Science tuition Bangladesh, programming classes Dhaka, online ICT classes, private ICT tutor Dhaka"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Arun Kundu" />
        <link rel="canonical" href="https://arunsictlab.com" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Arun's ICT Lab | English-Medium ICT Tutor in Dhaka"
        />
        <meta
          property="og:description"
          content="Professional ICT & Computer Science tuition for English-medium students in Dhaka. Online and offline classes. O-Level, A-Level, Classes 8-12. Free trial available."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://arunsictlab.com" />
        <meta property="og:locale" content="en_BD" />
        <meta property="og:site_name" content="Arun's ICT Lab" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Arun's ICT Lab | ICT Tutor in Dhaka"
        />
        <meta
          name="twitter:description"
          content="Professional English-medium ICT & Computer Science tuition in Dhaka. Online and offline. Free trial available."
        />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <JsonLd />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseMe />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
