import { Metadata } from 'next';
import SignInForm from '@/components/auth/SignInForm';
import PageTransition from '@/components/animations/PageTransition';

export const metadata: Metadata = {
  title: 'Sign In | VRExperience - Access Your VR World',
  description: 'Sign in to your VRExperience account to access premium VR content, track your progress, and manage your subscription.',
  keywords: 'VRExperience login, sign in, VR account, virtual reality access',
  openGraph: {
    title: 'Sign In | VRExperience',
    description: 'Sign in to access your VR world and premium content.',
    url: '/signin',
  },
};

export default function SignInPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <SignInForm />
      </main>
    </PageTransition>
  );
}