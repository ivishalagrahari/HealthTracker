import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Privacy() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="p-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/settings')}>
            <ChevronLeft />
          </Button>
          <h1 className="text-lg font-bold text-white">Terms & Privacy</h1>
        </div>
      </div>

      <div className="p-6 prose prose-invert prose-sm max-w-none">
        <h2 className="text-xl font-bold text-white mb-4">Privacy Policy</h2>
        <p className="text-muted-foreground mb-4">Last updated: November 2024</p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">1. Information We Collect</h3>
        <p className="text-gray-300 mb-4">
          We collect information you provide directly, including account information, health assessment responses, 
          and exercise progress data. This information is used solely to personalize your experience and improve our services.
        </p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">2. How We Use Your Information</h3>
        <p className="text-gray-300 mb-4">
          Your data is used to:
        </p>
        <ul className="text-gray-300 list-disc ml-4 mb-4">
          <li>Create and manage your personalized exercise plan</li>
          <li>Track your progress and provide insights</li>
          <li>Improve our services and content</li>
          <li>Send important updates about your account</li>
        </ul>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">3. Data Security</h3>
        <p className="text-gray-300 mb-4">
          We implement industry-standard security measures including 256-bit SSL encryption, secure servers, 
          and regular security audits. Your health data is never shared with third parties.
        </p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">4. Your Rights</h3>
        <p className="text-gray-300 mb-4">
          You have the right to:
        </p>
        <ul className="text-gray-300 list-disc ml-4 mb-4">
          <li>Access your personal data</li>
          <li>Request data deletion</li>
          <li>Export your data</li>
          <li>Opt out of marketing communications</li>
        </ul>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">Terms of Service</h2>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">1. Acceptance of Terms</h3>
        <p className="text-gray-300 mb-4">
          By using PrimeMen Health, you agree to these terms. If you do not agree, please do not use the service.
        </p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">2. Medical Disclaimer</h3>
        <p className="text-gray-300 mb-4">
          PrimeMen Health provides educational content and exercise guidance. It is not a substitute for professional 
          medical advice. Always consult a healthcare provider for medical concerns.
        </p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">3. Subscription & Payments</h3>
        <p className="text-gray-300 mb-4">
          Subscriptions are billed monthly. You may cancel at any time. Refunds are processed according to our 
          refund policy.
        </p>

        <h3 className="text-lg font-bold text-white mt-6 mb-3">4. Contact Us</h3>
        <p className="text-gray-300 mb-4">
          For questions about these terms, contact us at:<br />
          Email: legal@primemen.app
        </p>
      </div>
    </div>
  );
}