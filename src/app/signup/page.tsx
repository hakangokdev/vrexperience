import { Metadata } from 'next';
import SignUpForm from '@/components/auth/SignUpForm';
import PageTransition from '@/components/animations/PageTransition';

export const metadata: Metadata = {
  title: 'Sign Up | VRExperience - Join the VR Revolution',
  description: 'Create your VRExperience account and start your journey into immersive virtual reality worlds. Get access to premium VR content and experiences.',
  keywords: 'VRExperience signup, create account, VR registration, virtual reality membership',
  openGraph: {
    title: 'Sign Up | VRExperience',
    description: 'Join VRExperience and start your VR journey today.',
    url: '/signup',
  },
};

export default function SignUpPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-black text-white overflow-x-hidden">
        <SignUpForm />
      </main>
    </PageTransition>
  );
}