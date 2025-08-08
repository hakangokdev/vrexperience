import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import ExperiencesHero from '@/components/sections/ExperiencesHero';
import ExperiencesGrid from '@/components/sections/ExperiencesGrid';
import ExperiencesCategories from '@/components/sections/ExperiencesCategories';

export const metadata: Metadata = {
  title: 'VR Experiences | VRExperience - Immersive Virtual Worlds',
  description: 'Explore our collection of immersive VR experiences. From gaming and education to training and entertainment, discover virtual worlds that push the boundaries of reality.',
  keywords: 'VR experiences, virtual reality games, immersive worlds, VR entertainment, virtual training, VR education',
  openGraph: {
    title: 'VR Experiences | VRExperience',
    description: 'Explore our collection of immersive VR experiences and virtual worlds.',
    url: '/experiences',
  },
};

export default function ExperiencesPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />
        <ExperiencesHero />
        <ExperiencesCategories />
        <ExperiencesGrid />
        <Footer />
      </main>
    </PageTransition>
  );
}