import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import ContactHero from '@/components/sections/ContactHero';
import ContactForm from '@/components/sections/ContactForm';
import ContactInfo from '@/components/sections/ContactInfo';

export const metadata: Metadata = {
  title: 'Contact Us | VRExperience - Get in Touch',
  description: 'Contact VRExperience for support, partnerships, or inquiries. We\'re here to help you with all your virtual reality needs.',
  keywords: 'contact VRExperience, VR support, customer service, partnerships, inquiries',
  openGraph: {
    title: 'Contact Us | VRExperience',
    description: 'Get in touch with VRExperience for support, partnerships, or any inquiries.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />
        <ContactHero />
        <ContactForm />
        <ContactInfo />
        <Footer />
      </main>
    </PageTransition>
  );
}