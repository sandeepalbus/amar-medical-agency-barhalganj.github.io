import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const status = z.enum(['draft', 'verified', 'retired']);
const isoDate = z.coerce.date();

const doctors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/doctors' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        nameHi: z.string(),
        speciality: z.string(),
        specialityHi: z.string(),
        qualifications: z.array(z.string()).min(1),
        designationHi: z.string().nullable().default(null),
        institutionHi: z.string().nullable().default(null),
        designation: z.string().nullable(),
        institution: z.string().nullable(),
        designationVerifiedOn: isoDate.nullable(),
        registration: z
          .object({
            council: z.string(),
            number: z.string(),
            verifiedOn: isoDate.nullable(),
            display: z.boolean().default(false),
          })
          .nullable(),
        interests: z.array(z.string()).default([]),
        interestsHi: z.array(z.string()).default([]),
        timeline: z
          .array(z.object({ role: z.string(), org: z.string(), from: z.string(), to: z.string().nullable() }))
          .default([]),
        education: z
          .array(z.object({ degree: z.string(), institution: z.string(), years: z.string() }))
          .default([]),
        academic: z.array(z.string()).default([]),
        research: z.array(z.object({ title: z.string(), citation: z.string().nullable() })).default([]),
        photo: image().nullable(),
        photoConsentOn: isoDate.nullable(),
        source: z.string(),
        status,
      })
      .refine((d) => d.status !== 'verified' || d.designationVerifiedOn !== null, {
        message: 'A verified doctor profile needs designationVerifiedOn',
      }),
});

const opd = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/opd' }),
  schema: z.object({
    doctor: reference('doctors'),
    venue: z.string(),
    venueHi: z.string(),
    address: z.string(),
    addressHi: z.string(),
    areaHi: z.string(), // short label, e.g. "बड़हलगंज"
    days: z.array(z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])).min(1),
    start: z.string().regex(/^\d{2}:\d{2}$/),
    end: z.string().regex(/^\d{2}:\d{2}$/),
    mapPinVerified: z.boolean().default(false),
    mapUrl: z.url().nullable().default(null),
    confirmedOn: isoDate.nullable(),
    order: z.number().default(0),
    status,
  }),
});

const categorySlugs = ['knee', 'spine-back', 'shoulder', 'hip', 'hand-wrist', 'foot-ankle', 'fractures-trauma', 'bone-health', 'sports-injuries', 'paediatric'] as const;
const illustrations = ['knee', 'knee-oa', 'spine-disc', 'neck', 'lifting', 'shoulder', 'hip', 'wrist', 'heel', 'ankle', 'bone-density', 'legs', 'cast'] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string(),            // H1, phrased as the patient's question
      navTitle: z.string(),         // short label for cards and lists
      description: z.string().max(170),
      category: z.enum(categorySlugs),
      alsoIn: z.array(z.enum(categorySlugs)).default([]),
      illustration: z.enum(illustrations).nullable().default(null),
      shortAnswer: z.string(),
      redFlags: z.array(z.string()).min(1),
      whom: z.string(),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.url() })).min(2),
      author: z.string(),
      reviewer: z.object({ doctor: reference('doctors'), reviewedOn: isoDate }).nullable().default(null),
      publishedOn: isoDate.nullable().default(null),
      updatedOn: isoDate,
      featured: z.boolean().default(false),
      order: z.number().default(50),
      status,
    })
    .refine((a) => a.status !== 'verified' || a.reviewer !== null, { message: 'A verified article needs a reviewer' }),
});

export const collections = { doctors, opd, articles };
