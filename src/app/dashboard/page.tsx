import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import DashboardHero from '@/components/dashboard/DashboardHero';
import SubscriptionCard from '@/components/dashboard/SubscriptionCard';
import ActivityStats from '@/components/dashboard/ActivityStats';
import RecentExperiences from '@/components/dashboard/RecentExperiences';

export const metadata: Metadata = {
  title: 'Dashboard | VRExperience - Your VR Journey',
  description: 'Track your VR progress, manage your subscription, and discover new experiences in your personal VRExperience dashboard.',
  keywords: 'VR dashboard, subscription tracking, VR progress, virtual reality account',
  openGraph: {
    title: 'Dashboard | VRExperience',
    description: 'Your personal VR dashboard to track progress and manage subscription.',
    url: '/dashboard',
  },
};

export default function DashboardPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />
        <DashboardHero />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <ActivityStats />
              <RecentExperiences />
            </div>
            <div className="lg:col-span-1">
              <SubscriptionCard />
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </PageTransition>
  );
}