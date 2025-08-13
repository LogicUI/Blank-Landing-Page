import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Privacy from '@/components/Privacy';
import SignupForm from '@/components/SignupForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Privacy />
      <SignupForm />
      <Footer />
    </>
  );
}