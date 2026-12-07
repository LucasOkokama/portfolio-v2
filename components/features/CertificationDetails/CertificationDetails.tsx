import { Container } from '@/components/layouts/Container/Container';
import { BadgeTag } from '@/components/ui/BadgeTag/BadgeTag';
import { CopyButton } from '@/components/ui/ButtonCopy/ButtonCopy';
import { ButtonLink } from '@/components/ui/ButtonLink/ButtonLink';
import { ExternalLink } from '@/components/ui/ExternalLink/ExternalLink';
import { ImageCarousel } from '@/components/ui/ImageCarousel/ImageCarousel';
import { ModalFooter } from '@/components/ui/ModalFooter/ModalFooter';
import { ModalHeader } from '@/components/ui/ModalHeader/ModalHeader';
import { Text } from '@/components/ui/Text/Text';
import { Title } from '@/components/ui/Title/Title';
import { EMPTY_VALUE } from '@/constants/api.const';
import { certificationIssuers } from '@/constants/certifications.const';
import type { ILocale } from '@/i18n/routing';
import { uiIcons } from '@/icon/ui';
import { cn } from '@/lib/utils/cn';
import { formatDateLong } from '@/lib/utils/format';
import { localize } from '@/lib/utils/localize';
import type { ICertificationFeatured } from '@/schemas/zod/certifications.schema';
import { useTranslations } from 'next-intl';
import { Dialog } from 'radix-ui';

const SIZE = 12;

type CertificationInfoCardProps = {
  title: string;
  icon?: React.ReactNode;
  value: React.ReactNode;
};

function CertificationInfoCard({
  title,
  icon,
  value,
}: CertificationInfoCardProps) {
  return (
    <Container
      className={cn('shrink-0', 'p-4')}
      effect={{ type: 'select', selected: true }}
    >
      <div className={cn('flex flex-col gap-1.5')}>
        <Title
          text={title.toUpperCase()}
          type="subTitle"
          leftElement={icon}
          className={cn('text-neutral-600 dark:text-neutral-400')}
        />

        <div className={cn('text-neutral-800 dark:text-neutral-200')}>
          {value}
        </div>
      </div>
    </Container>
  );
}

type Props = {
  locale: ILocale;
  certificationIndex: number;
  certification: ICertificationFeatured | null;
  open: boolean;
  isNavigationDisabled: boolean;
  onOpenChange: (open: boolean) => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function CertificationDetails({
  locale,
  certificationIndex,
  certification,
  open,
  isNavigationDisabled,
  onOpenChange,
  onPrevious,
  onNext,
}: Props) {
  const tCertifiicationDetails = useTranslations('certificationDetails');

  const issuerWebsiteUrl =
    (certification?.issuerId
      ? certificationIssuers[certification.issuerId].websiteUrl
      : null) ?? certification?.provider.websiteUrl;

  const issuerName =
    (certification?.issuerId
      ? certificationIssuers[certification.issuerId].name
      : null) ?? certification?.provider.name;

  if (!certification) {
    return null;
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            'z-20',
            'fixed inset-0',
            'backdrop-blur-xs',
            'bg-black/15 dark:bg-black/20',
          )}
        />

        <Dialog.Content
          className={cn(
            'z-25',
            'fixed top-1/2 left-1/2',
            '-translate-x-1/2 -translate-y-1/2',
            'w-[calc(100vw-4rem)] max-w-7xl',
            'h-200 max-h-[calc(100dvh-4rem)]',
            'flex flex-col',
            'overflow-hidden',
          )}
        >
          <Container className={cn('h-full', 'p-0')}>
            <div className={cn('h-full w-full', 'flex flex-col')}>
              <ModalHeader
                leftElement={
                  <>
                    <BadgeTag
                      label={`${certificationIndex + 1}`}
                      variant="new"
                      className="font-roboto-mono font-bold"
                    />
                  </>
                }
                title={tCertifiicationDetails('title')}
                onPrevious={onPrevious}
                onNext={onNext}
                onClose={() => onOpenChange(false)}
                isNavigationDisabled={isNavigationDisabled}
              />

              <div
                className={cn(
                  'grid min-h-0 flex-1',
                  'grid-cols-[minmax(0,1fr)_2px_minmax(0,1fr)]',
                  'grid-rows-[minmax(0,1fr)]',
                )}
              >
                <div
                  className={cn(
                    'flex flex-col gap-8',
                    'p-6',
                    'overflow-y-auto',
                  )}
                >
                  <ImageCarousel slides={certification.gallery} />

                  <div className={cn('flex flex-col gap-3')}>
                    <Title
                      text={tCertifiicationDetails('skills').toUpperCase()}
                      type="subTitle"
                      className={cn('text-neutral-600 dark:text-neutral-400')}
                    />

                    {certification.skills.length > 0 && (
                      <div
                        className={cn(
                          'font-roboto-mono flex flex-wrap gap-2.5',
                        )}
                      >
                        {certification.skills.map((skill, index) => (
                          <BadgeTag
                            key={index}
                            label={localize(skill, locale)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={cn(
                    'h-[94%]',
                    'self-center',
                    'rounded-full',
                    'bg-neutral-200/70 dark:bg-neutral-800/70',
                  )}
                />

                <div
                  className={cn(
                    'flex flex-col gap-8',
                    'p-6',
                    'overflow-y-auto',
                  )}
                >
                  <div className={cn('flex flex-col gap-3')}>
                    <Dialog.Title asChild>
                      <div className={cn('flex items-center gap-4')}>
                        <Title
                          text={localize(certification.title, locale)}
                          level={2}
                        />
                      </div>
                    </Dialog.Title>

                    <Dialog.Description asChild>
                      <Text
                        text={localize(certification.description, locale)}
                        className="text-neutral-700 dark:text-neutral-300"
                      />
                    </Dialog.Description>
                  </div>

                  <div className={cn('flex flex-col gap-3')}>
                    <CertificationInfoCard
                      title={tCertifiicationDetails('credentialId')}
                      icon={<uiIcons.lock width={SIZE} height={SIZE} />}
                      value={
                        <div
                          className={cn(
                            'flex items-center justify-between gap-3',
                          )}
                        >
                          <Text
                            text={certification.credentialId ?? EMPTY_VALUE}
                            className={cn(
                              'text-neutral-800 dark:text-neutral-200',
                            )}
                          />

                          {certification.credentialId && (
                            <CopyButton value={certification.credentialId} />
                          )}
                        </div>
                      }
                    />

                    <div className={cn('grid grid-cols-2 gap-3')}>
                      <CertificationInfoCard
                        title={tCertifiicationDetails('provider')}
                        icon={<uiIcons.globe width={SIZE} height={SIZE} />}
                        value={
                          <ExternalLink
                            href={certification.provider.websiteUrl}
                          >
                            {certification.provider.name}
                          </ExternalLink>
                        }
                      />

                      <CertificationInfoCard
                        title={tCertifiicationDetails('issuer')}
                        icon={<uiIcons.globe width={SIZE} height={SIZE} />}
                        value={
                          issuerWebsiteUrl && issuerName ? (
                            <ExternalLink href={issuerWebsiteUrl}>
                              {issuerName}
                            </ExternalLink>
                          ) : (
                            EMPTY_VALUE
                          )
                        }
                      />

                      <CertificationInfoCard
                        title={tCertifiicationDetails('level')}
                        icon={
                          <uiIcons.chevronDoubleUp width={SIZE} height={SIZE} />
                        }
                        value={
                          <Text
                            text={
                              certification.level
                                ? localize(certification.level, locale)
                                : EMPTY_VALUE
                            }
                            className={cn(
                              'text-neutral-800 dark:text-neutral-200',
                            )}
                          />
                        }
                      />

                      <CertificationInfoCard
                        title={tCertifiicationDetails('score')}
                        icon={<uiIcons.star width={SIZE} height={SIZE} />}
                        value={
                          <Text
                            text={certification.score ?? EMPTY_VALUE}
                            className={cn(
                              'text-neutral-800 dark:text-neutral-200',
                            )}
                          />
                        }
                      />

                      <CertificationInfoCard
                        title={tCertifiicationDetails('earned')}
                        icon={<uiIcons.award width={SIZE} height={SIZE} />}
                        value={
                          <Text
                            text={formatDateLong(
                              certification.earnedAt,
                              locale,
                            )}
                            className={cn(
                              'text-neutral-800 dark:text-neutral-200',
                            )}
                          />
                        }
                      />

                      <CertificationInfoCard
                        title={tCertifiicationDetails('expiration')}
                        icon={<uiIcons.hourglass width={SIZE} height={SIZE} />}
                        value={
                          <Text
                            text={
                              certification.expiresAt
                                ? formatDateLong(
                                    certification.expiresAt,
                                    locale,
                                  )
                                : EMPTY_VALUE
                            }
                            className={cn(
                              'text-neutral-800 dark:text-neutral-200',
                            )}
                          />
                        }
                      />
                    </div>
                  </div>

                  {certification.credentialUrl && (
                    <div className={cn('flex')}>
                      <ButtonLink
                        icon="github"
                        text={tCertifiicationDetails('open')}
                        variant="neutral"
                        iconClassName="size-4.5"
                        href={certification.credentialUrl}
                      />
                    </div>
                  )}
                </div>
              </div>

              <ModalFooter
                arrowShortcutLabel={tCertifiicationDetails('gallery')}
                shiftArrowShortcutLabel={tCertifiicationDetails(
                  'certifications',
                )}
              />
            </div>
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
