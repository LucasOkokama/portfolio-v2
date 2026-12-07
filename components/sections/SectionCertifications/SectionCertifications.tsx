'use client';

import { CertificationDetails } from '@/components/features/CertificationDetails/CertificationDetails';
import { CertificationFeatureCard } from '@/components/features/CertificationFeatureCard/CertificationFeatureCard';
import { Section } from '@/components/layouts/Section/Section';
import type { ILocale } from '@/i18n/routing';
import { cn } from '@/lib/utils/cn';
import { certifications } from '@/lib/utils/loaders';
import { localize } from '@/lib/utils/localize';
import type { ICertificationFeatured } from '@/schemas/zod/certifications.schema';
import { useCallback, useEffect, useState } from 'react';

type Props = {
  locale: ILocale;
};

export function SectionCertifications({ locale }: Props) {
  const [selectedCertificationIndex, setSelectedCertificationIndex] = useState<
    number | null
  >(null);

  const certificationsFeatured: ICertificationFeatured[] =
    certifications.providers
      .flatMap(provider =>
        provider.certifications
          .filter(certification => certification.featured)
          .map(certification => ({
            ...certification,
            provider: {
              name: provider.name,
              websiteUrl: provider.websiteUrl,
              logoUrl: provider.logoUrl,
            },
          })),
      )
      .sort(
        (a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity),
      );

  const selectedCertification =
    selectedCertificationIndex !== null
      ? (certificationsFeatured[selectedCertificationIndex] ?? null)
      : null;

  const handlePrevious = useCallback(() => {
    if (
      selectedCertificationIndex === null ||
      certificationsFeatured.length === 0
    )
      return;

    setSelectedCertificationIndex(prev => {
      if (prev === null) return null;

      return (
        (prev - 1 + certificationsFeatured.length) %
        certificationsFeatured.length
      );
    });
  }, [selectedCertificationIndex, certificationsFeatured.length]);

  const handleNext = useCallback(() => {
    if (
      selectedCertificationIndex === null ||
      certificationsFeatured.length === 0
    )
      return;

    setSelectedCertificationIndex(prev => {
      if (prev === null) return null;
      return (prev + 1) % certificationsFeatured.length;
    });
  }, [selectedCertificationIndex, certificationsFeatured.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevious();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlePrevious, handleNext]);

  return (
    <div>
      <Section
        title={localize(certifications.section.title, locale)}
        command={certifications.section.command}
      >
        <div className={cn('grid grid-cols-2 gap-6')}>
          {certificationsFeatured.map((item, index) => (
            <CertificationFeatureCard
              key={index}
              locale={locale}
              certification={item}
              onDetails={() => setSelectedCertificationIndex(index)}
            />
          ))}
        </div>
      </Section>

      <CertificationDetails
        locale={locale}
        certificationIndex={selectedCertificationIndex ?? -1}
        certification={selectedCertification}
        open={selectedCertificationIndex !== null}
        isNavigationDisabled={certificationsFeatured.length <= 1}
        onOpenChange={open => {
          if (!open) {
            setSelectedCertificationIndex(null);
          }
        }}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
}
