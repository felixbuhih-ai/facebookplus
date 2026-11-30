import type { LandingStrings } from './types'

export const enGbLanding: LandingStrings = {
  header: {
    logoLabel: 'Meta',
    nav: [
      { label: 'Benefits', href: '#benefits' },
      { label: 'Steps', href: '#steps' },
      { label: 'Stories', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: 'Get started',
    ctaAria: 'Get started — activate Facebook plus',
  },
  hero: {
    title: 'Facebook plus',
    lead:
      'Under current requirements, your business Page has been confirmed as eligible for Facebook plus. Complete activation to display the verified badge and help customers recognise your official brand on Facebook, Instagram and WhatsApp.',
    eligibility:
      'This invitation applies only to Pages assessed as eligible under the current Facebook plus policy. Please complete your activation details to continue.',
    creatorPrefix: 'Are you a creator?',
    creatorLink: 'Learn about Facebook plus for creators',
    cta: 'Activate',
    badgeAlt: 'Facebook plus badge',
    videoAria: 'Facebook plus introduction video',
  },
  benefits: {
    title: 'Discover Facebook plus benefits',
    subtitle:
      'Verify your business identity and unlock tools to connect with customers more credibly.',
    learnMore: 'Learn more',
    items: [
      {
        title: 'Verified badge',
        description:
          'Display the Facebook plus badge on your Page and linked Instagram account so customers recognise your official business.',
      },
      {
        title: 'Identity protection',
        description:
          'Stronger monitoring against brand impersonation and accounts that may confuse customers.',
      },
      {
        title: 'Priority support',
        description:
          'Access priority support when you need help with your Page, account or verification-related issues.',
      },
      {
        title: 'Enhanced credibility',
        description:
          'Show you completed Meta’s verification process — an important signal when customers decide to trust your brand.',
      },
      {
        title: 'Business tools',
        description:
          'Use features designed for verified businesses across Facebook, Instagram and WhatsApp.',
      },
      {
        title: 'Sustainable growth',
        description:
          'Build lasting customer relationships on the Meta apps they use every day.',
      },
    ],
  },
  steps: {
    title: 'Activate Facebook plus.',
    subtitle:
      'Your Page already meets the eligibility criteria. Complete the steps below to activate the verified badge and maintain the integrity of the programme for businesses.',
    items: [
      {
        title: 'Start activation.',
        description:
          'Your Page has been reviewed against Facebook plus requirements (Facebook and Instagram; WhatsApp where applicable). Have your business contact details ready to finish quickly.',
      },
      {
        title: 'Verify your business details.',
        description:
          'In the Activation details form, provide your representative full name, Page/Fan Page name, date of birth, contact email, business email and phone number. Please fill in all required fields accurately to complete your Facebook plus activation.',
      },
      {
        title: 'Get reviewed.',
        description:
          'We will review your application and send updates on your status within 3 business days.',
      },
    ],
  },
  testimonials: {
    title: 'What businesses are saying',
    prevAria: 'Previous story',
    nextAria: 'Next story',
    items: [
      {
        quote:
          'The verified badge is a stamp of trust. I feel that people automatically know that our profile is the actual business, which is fairly critical.',
        author: 'Ben Cherrey',
        role: 'Founder & lead designer, Outside Design Nature Hotel',
      },
      {
        quote:
          'Another benefit I’ve found with Facebook plus is the increased confidence online. I do believe that it makes other people and businesses more likely to engage and helps demonstrate authenticity.',
        author: 'Kimber Greenwood',
        role: 'Founder, Water Bear Photography',
      },
      {
        quote:
          'Since subscribing, I’ve noticed a real difference. My posts are getting more reach, engagement has gone up, and I’m seeing more interactions on stories and reels. The badge itself also plays a big role in trust. Brands have specifically mentioned that it made them feel more confident reaching out to me.',
        author: 'Devon Kirby',
        role: 'Owner, Mom Approved Miami',
      },
    ],
  },
  finalCta: {
    title: 'Complete your Facebook plus activation',
    subtitle:
      'Your Page is eligible. Continue so customers can recognise your official, verified business presence.',
    cta: 'Activate',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'What is Facebook plus?',
        answer:
          'It is a paid subscription that helps eligible businesses verify their identity and access the Facebook plus badge plus brand protection benefits across Meta apps.',
      },
      {
        question: 'Is there a fee to activate Facebook plus?',
        answer:
          'Eligible businesses can currently activate Facebook plus at no cost. Complete the activation details form and wait for your application to be reviewed.',
      },
      {
        question: 'Who is eligible?',
        answer:
          'Facebook plus is available to Pages that meet identity, activity and Meta policy requirements. If you received this invitation, your Page has already been assessed as eligible under current criteria.',
      },
      {
        question: 'How long does review take?',
        answer:
          'We will review your application and send updates on your status within 3 business days.',
      },
      {
        question: 'How does Facebook plus protect against impersonation?',
        answer:
          'The programme helps detect and address accounts that impersonate your business on Facebook and Instagram. The verified badge also makes it easier for customers to identify your official presence.',
      },
    ],
  },
  footer: {
    copyright: '© Meta',
    columns: [
      {
        title: 'Meta technologies',
        links: [
          { label: 'Facebook' },
          { label: 'Instagram' },
          { label: 'WhatsApp' },
        ],
      },
      {
        title: 'Tools',
        links: [
          { label: 'Meta Business Suite' },
          { label: 'Ads Manager' },
        ],
      },
      {
        title: 'Support',
        links: [
          { label: 'Help Centre' },
          { label: 'Meta Business Help' },
        ],
      },
    ],
  },
}
