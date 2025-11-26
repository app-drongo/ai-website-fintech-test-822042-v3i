'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Circleee, Mail, Phone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinTech Test',
  tagline:
    'Revolutionizing financial services through innovative technology and intelligent solutions',

  // Navigation Links
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
  ],

  // Contact Information
  contactEmail: 'contact@fintechtest.com',
  contactPhone: '+1 (555) 123-4567',

  // Social Media
  linkedinUrl: 'https://linkedin.com/company/fintechtest',

  // Legal
  copyright: '© 2024 FinTech Test. All rights reserved.',
  disclaimer:
    'FinTech Test is a registered financial technology provider. All investments carry risk.',

  // Additional Links
  privacyPolicyHref: '/privacy',
  termsHref: '/terms',
  privacyText: 'Privacy Policy',
  termsText: 'Terms of Service',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const handleExternalLink = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-primary mb-2">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="contactEmail">{config.contactEmail}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="contactPhone">{config.contactPhone}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {config.quickLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`quickLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-4">
              {/* Social Media */}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-muted-foreground hover:text-primary"
                onClick={() => handleExternalLink(config.linkedinUrl)}
                data-editable-href="linkedinUrl"
                data-href={config.linkedinUrl}
              >
                <Circleee className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>

              {/* Legal Links */}
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                  onClick={() => handleNavigation(config.privacyPolicyHref)}
                  data-editable-href="privacyPolicyHref"
                  data-href={config.privacyPolicyHref}
                >
                  <span data-editable="privacyText">{config.privacyText}</span>
                </Button>
                <Button
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                  onClick={() => handleNavigation(config.termsHref)}
                  data-editable-href="termsHref"
                  data-href={config.termsHref}
                >
                  <span data-editable="termsText">{config.termsText}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </div>
          <div className="text-xs text-muted-foreground max-w-md sm:text-right">
            <span data-editable="disclaimer">{config.disclaimer}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
