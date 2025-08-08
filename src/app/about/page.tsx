import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import AboutHero from '@/components/sections/AboutHero';
import AboutTeam from '@/components/sections/AboutTeam';
import AboutMission from '@/components/sections/AboutMission';
import AboutStats from '@/components/sections/AboutStats';

export const metadata: Metadata = {
  title: 'About Us | VRExperience - Virtual Reality Innovation',
  description: 'Learn about VRExperience, our mission to revolutionize virtual reality, and meet the team behind the cutting-edge VR technology.',
  keywords: 'about VRExperience, VR company, virtual reality team, VR innovation, company mission',
  openGraph: {
    title: 'About Us | VRExperience',
    description: 'Learn about VRExperience and our mission to revolutionize virtual reality technology.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />
        <AboutHero />
        <AboutMission />
        <AboutStats />
        <AboutTeam />
        <Footer />
      </main>
    </PageTransition>
  );
}