import { AsyncRenderImage } from '@/components/layouts/AsyncRenderImage/AsyncRenderImage';
import { Container } from '@/components/layouts/Container/Container';
import { ExternalLink } from '@/components/ui/ExternalLink/ExternalLink';
import { Text } from '@/components/ui/Text/Text';
import { Title } from '@/components/ui/Title/Title';
import type { ILocale } from '@/i18n/routing';
import { uiIcons } from '@/icon/ui';
import { cn } from '@/lib/utils/cn';
import { formatDateLong } from '@/lib/utils/format';
import { localize } from '@/lib/utils/localize';
import type { ICertificationFeatured } from '@/schemas/zod/certifications.schema';

type Props = {
  locale: ILocale;
  certification: ICertificationFeatured;
  onDetails: () => void;
};

export function CertificationFeatureCard({
  locale,
  certification,
  onDetails,
}: Props) {
  return (
    <Container
      className={cn(
        'p-0',
        'hover:border-orange-500/75 dark:hover:border-amber-400/75',
      )}
    >
      <div className={cn('h-full', 'flex flex-col justify-between')}>
        <div className={cn('flex flex-col gap-4', 'px-6 py-4')}>
          <div className={cn('flex justify-between gap-6')}>
            <div className={cn('flex gap-4')}>
              {certification.provider.logoUrl && (
                <div
                  className={cn(
                    'h-fit',
                    'shrink-0',
                    'rounded-lg border',
                    'opacity-85',
                    'border-neutral-900/10 dark:border-neutral-100/10',
                    'bg-neutral-900/5 dark:bg-neutral-100/5',
                    'cursor-pointer',
                    'transition-opacity hover:opacity-100',
                  )}
                >
                  <a
                    href={certification.provider.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('block', 'h-14 w-14', 'rounded-lg', 'p-1.5')}
                  >
                    <AsyncRenderImage
                      src={certification.provider.logoUrl}
                      alt=""
                      width={200}
                      height={200}
                      locale={locale}
                      compactFallback
                      className={cn('object-left')}
                    />
                  </a>
                </div>
              )}

              <div>
                <Title
                  text={localize(certification.title, locale)}
                  className={cn('text-md font-semibold')}
                />
                <ExternalLink href={certification.provider.websiteUrl}>
                  {certification.provider.name}
                </ExternalLink>
              </div>
            </div>

            <button
              className={cn(
                'self-start',
                'p-2.5',
                'rounded-lg border',
                'transition-colors duration-200',
                'cursor-pointer',
                'border-neutral-300 dark:border-neutral-700',
                'hover:border-neutral-400 dark:hover:border-neutral-600',
                'hover:text-neutral-950 dark:hover:text-neutral-50',
                'hover:bg-neutral-300/70 dark:hover:bg-neutral-700/70',
              )}
              onClick={onDetails}
            >
              <uiIcons.eye width={12} height={12} />
            </button>
          </div>

          <Text text={localize(certification.overview, locale)} />
        </div>

        <div
          className={cn(
            'flex items-center justify-between',
            'px-4 py-2.5',
            'text-xs',
            'border-t',
            'border-neutral-200/75 dark:border-neutral-700/75',
            'bg-neutral-100 dark:bg-neutral-800',
          )}
        >
          {certification.level && (
            <div className={cn('flex items-center gap-2')}>
              <uiIcons.chevronDoubleUp width={12} height={12} />
              <Text
                text={localize(certification.level, locale)}
                className={cn('text-xs')}
              />
            </div>
          )}

          <div className={cn('flex items-center gap-2', 'ml-auto')}>
            <uiIcons.award width={12} height={12} />
            <Text
              text={formatDateLong(certification.earnedAt, locale)}
              className={cn('text-xs')}
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
