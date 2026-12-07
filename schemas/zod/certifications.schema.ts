import { certificationIssuers } from '@/constants/certifications.const';
import { z } from 'zod';
import { localizedTextSchema } from './common.schema';

const certificationIssuerIdSchema = z.enum(
  Object.keys(certificationIssuers) as [
    ICertificationIssuerId,
    ...ICertificationIssuerId[],
  ],
);

const certificationGallerySchema = z.object({
  name: localizedTextSchema,
  path: z.string().min(1),
});

const certificationBaseSchema = z.object({
  credentialId: z.string().min(1),
  title: localizedTextSchema,
  level: localizedTextSchema.nullable(),
  overview: localizedTextSchema,
  description: localizedTextSchema,
  issuerId: certificationIssuerIdSchema.nullable(),
  score: z.string().nullable(),
  earnedAt: z.string().min(1),
  expiresAt: z.string().min(1).nullable(),
  credentialUrl: z.url().nullable(),
  skills: z.array(localizedTextSchema),
  gallery: z.array(certificationGallerySchema),
});

const certificationSchema = z.discriminatedUnion('featured', [
  certificationBaseSchema.extend({
    featured: z.literal(true),
    featuredOrder: z.number().int().positive(),
  }),

  certificationBaseSchema.extend({
    featured: z.literal(false),
    featuredOrder: z.null(),
  }),
]);

const certificationProviderSchema = z.object({
  name: z.string().min(1),
  websiteUrl: z.url(),
  logoUrl: z.string().min(1).nullable(),
  certifications: z.array(certificationSchema).min(1),
});

export const sectionCertificationsSchema = z.object({
  section: z.object({
    title: localizedTextSchema,
    command: z.string().min(1),
  }),
  providers: z.array(certificationProviderSchema).min(1),
});

export type ICertificationIssuerId = keyof typeof certificationIssuers;
export type ICertificationImage = z.infer<typeof certificationGallerySchema>;
export type ICertification = z.infer<typeof certificationSchema>;
export type ICertificationProvider = z.infer<
  typeof certificationProviderSchema
>;
export type ICertificationFeatured = ICertification & {
  provider: Pick<ICertificationProvider, 'name' | 'websiteUrl' | 'logoUrl'>;
};
export type ISectionCertifications = z.infer<
  typeof sectionCertificationsSchema
>;
