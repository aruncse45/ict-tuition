const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: "Arun's ICT Lab",
  description:
    'Professional English-medium ICT and Computer Science tuition in Dhaka, Bangladesh. Online and offline classes for Classes 8-12, O-Level, and A-Level students.',
  url: 'https://arunsictlab.com',
  telephone: '+880-1701009670',
  email: 'arunkundu45837@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  founder: {
    '@type': 'Person',
    name: 'Arun Kundu',
    jobTitle: 'ICT Tutor & Software Engineer',
    telephone: '+880-1701009670',
    email: 'arunkundu45837@gmail.com',
    sameAs: [
      'https://www.linkedin.com/in/arun-kundu-381a07165',
      'https://github.com/aruncse45',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Rajshahi University of Engineering & Technology (RUET)',
    },
  },
  areaServed: {
    '@type': 'City',
    name: 'Dhaka',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'ICT Tuition Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'O-Level ICT & Computer Science Tuition',
          description:
            'Complete Cambridge and Edexcel ICT curriculum for O-Level students.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Programming Classes (Python / JavaScript)',
          description:
            'Practical programming lessons for beginners and intermediate students.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'ICT Fundamentals (Class 8-10)',
          description:
            'Foundation ICT courses aligned with English-medium school syllabi.',
        },
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '47',
    bestRating: '5',
    worstRating: '1',
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What subjects and levels do you teach?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'I teach ICT and Computer Science for English-medium students in Classes 8-12, O-Level (Cambridge & Edexcel), and A-Level. I also offer programming lessons (Python, JavaScript) and digital literacy courses.',
      },
    },
    {
      '@type': 'Question',
      name: 'How are online ICT classes conducted?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Online classes are conducted via Google Meet. I share my screen for live coding demonstrations, presentations, and exercises. Students can ask questions in real-time.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer a free trial lesson?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! I offer a free trial class so you can experience my teaching style before committing. Simply message me on WhatsApp or email to schedule your free session.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can students from outside Dhaka join?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely! Students from any city in Bangladesh (or even abroad) can join online classes via Google Meet. Offline (in-person) classes are only available in Dhaka.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does ICT tuition cost in Dhaka?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Monthly fees (8 sessions): 1 student online Tk 8,000 / offline Tk 12,000. 2 students online Tk 12,000 / offline Tk 18,000. 3 students online Tk 15,000 / offline Tk 25,000.',
      },
    },
  ],
};

export default function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
    </>
  );
}
