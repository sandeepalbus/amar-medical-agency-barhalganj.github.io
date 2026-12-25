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

export const collections = { doctors, opd };
