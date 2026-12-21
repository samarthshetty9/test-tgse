// Site-wide SEO constants and JSON-LD, plus the summer vacation classes
// FAQ and its structured data.
//
// Every fact below comes from the school's own flyer and website: address,
// phone numbers, dates, grades and programme content. No fees, timings,
// ratings or outcome numbers are invented, because none were supplied.

export const SITE_URL = 'https://tgse.org.in';
export const SITE_NAME = 'The Global School of Excellence';

// One name, address and phone for the whole site. The visible text in the
// footer, the contact page and the vacation page imports these, so the page
// copy and the structured data can never disagree.
// The school's own Google Form is the only place an enquiry is captured.
// Its responses are what the admissions office works from.
export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdbkoBr8N_OoyAg3tZsMxZYLCvLWZ-njNumsbt9b17bWLJqcw/viewform';

export const NAP = {
  name: 'The Global School of Excellence',
  street: 'Near Navalur Bridge, Tadasinakoppa',
  city: 'Dharwad',
  region: 'Karnataka',
  postalCode: '580114',
  country: 'IN',
  phoneDisplay: '+91 98862 28821',
  phoneSecondDisplay: '+91 98806 10767',
  phoneE164: '+919886228821',
  phoneJsonLd: '+91-98862-28821',
  admissionsPhoneDisplay: '95910 43381',
  admissionsPhoneE164: '+919591043381',
  email: 'principal@tgse.org.in',
};

const SCHOOL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: NAP.street,
  addressLocality: NAP.city,
  addressRegion: NAP.region,
  postalCode: NAP.postalCode,
  addressCountry: NAP.country,
};

const OG_IMAGE = '/gallery/complete.jpeg';

/**
 * Build the metadata object for one page: title, description, canonical URL,
 * Open Graph and Twitter card. `path` is the route, e.g. '/vacation-classes'.
 */
export function pageMetadata({ title, description, path = '/', image = OG_IMAGE, imageAlt }) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: image, alt: imageAlt || title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

// The school itself. Rendered once in the root layout so every page carries it.
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'School'],
  '@id': `${SITE_URL}/#school`,
  name: NAP.name,
  alternateName: ['TGSE', 'The Global School of Excellence Dharwad'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: NAP.phoneJsonLd,
  email: NAP.email,
  address: SCHOOL_ADDRESS,
  areaServed: { '@type': 'City', name: 'Dharwad' },
  parentOrganization: { '@type': 'Organization', name: 'Excellent Group of Institutions' },
};

// The summer programme. Dates, grades and content are the flyer's own.
export const vacationCourseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': `${SITE_URL}/vacation-classes#course`,
  name: 'Summer Vacation Classes 2027, Class 6 to 10',
  description:
    'A 45-day summer vacation and coaching programme in Dharwad for children going into Class 6 to 10: Maths, Science and English foundations, personality development, and real-time projects with AI, on the TGSE campus from 2 April to 24 May 2027.',
  url: `${SITE_URL}/vacation-classes`,
  inLanguage: 'en-IN',
  educationalLevel: 'Class 6 to 10',
  provider: { '@id': `${SITE_URL}/#school` },
  teaches: [
    'Maths and Science with hands-on models',
    'English reading, grammar and writing',
    'Stage speaking and presentation',
    'Building a sensor-based smart bot',
    'Introduction to generative AI',
  ],
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      '@id': `${SITE_URL}/vacation-classes#course-instance`,
      courseMode: 'Onsite',
      startDate: '2027-04-02',
      endDate: '2027-05-24',
      location: {
        '@type': 'Place',
        name: 'TGSE campus, Dharwad',
        address: SCHOOL_ADDRESS,
      },
    },
  ],
};

export const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Summer Vacation Classes in Dharwad',
      item: `${SITE_URL}/vacation-classes`,
    },
  ],
};

// Parents' questions. Rendered on the page and published as FAQPage data,
// so the two can never drift apart.
export const vacationFaqs = [
  {
    q: 'Who can join?',
    a: 'Students going into Grade 6 to Grade 10.',
  },
  {
    q: 'When does it run?',
    a: 'From 2 April to 24 May 2027, a total of 45 days.',
  },
  {
    q: 'Where are the classes held?',
    a: `On the TGSE campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, ${NAP.region}.`,
  },
  {
    q: 'Is this a summer coaching class or a holiday camp?',
    a: 'It is a coaching class. The 45 days rebuild Maths, Science and English, then add stage speaking and a real project with AI. It runs on a school campus, not as a drop-in camp, and it ends with a parent demo day and a certificate.',
  },
  {
    q: 'Do children come from Hubballi and the rest of the twin cities?',
    a: 'The campus is in Dharwad, near Navalur Bridge on the Pune to Bengaluru road that links Dharwad and Hubballi, so it is the same road for families from Hubballi and the rest of the twin cities. The programme is open to students going into Class 6 to 10, and school bus transport is available. Call the admissions office on 95910 43381 and they will confirm a place and the stop nearest you.',
  },
  {
    q: 'My child has never coded. Is that a problem?',
    a: 'No. No prior coding is needed. The project and AI work starts from the basics.',
  },
  {
    q: 'What are the timings and the fee?',
    a: 'Call the admissions office on 95910 43381, 95380 01300, 98862 28821 or 98806 10767 and they will tell you the timings and the fee for your child.',
  },
  {
    q: 'How does my child get to school?',
    a: 'School bus transport is available. Ask the admissions office about the route for your area when you call.',
  },
  {
    q: 'What will my child come home with?',
    a: 'A working prototype they built, stage confidence, AI skills from the project work, and a certificate, presented on parent demo day.',
  },
  {
    q: 'How do I register?',
    a: 'Fill the enquiry form on this page, or call or WhatsApp the admissions office on 95910 43381. Seats are limited and batches are small.',
  },
];

export const vacationShortAnswers = [
  {
    term: 'What it is',
    answer:
      'Summer vacation classes in Dharwad, which most parents here call summer coaching classes, run for 45 days at The Global School of Excellence: Maths, Science and English rebuilt, personality development, and real-time projects with AI.',
  },
  {
    term: 'Who it is for',
    answer:
      'The classes are for students going into Class 6, 7, 8, 9 or 10. No prior coding is needed.',
  },
  {
    term: 'When it runs',
    answer: 'The programme runs from 2 April to 24 May 2027, a total of 45 days.',
  },
  {
    term: 'Where it is held',
    answer: `It is held on the TGSE campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, ${NAP.region}.`,
  },
  {
    term: 'What it costs',
    answer: `Timings and the fee are given on call by the admissions office on ${NAP.admissionsPhoneDisplay}, 95380 01300, 98862 28821 or 98806 10767.`,
  },
  {
    term: 'How to register',
    answer:
      'Fill the enquiry form on this page, or call or WhatsApp the admissions office on 95910 43381. Seats are limited and batches are small.',
  },
];

export const vacationFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/vacation-classes#faq`,
  mainEntity: vacationFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};
