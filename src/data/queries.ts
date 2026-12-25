import { getCollection, type CollectionEntry } from 'astro:content';

export type DoctorWithOpd = { doctor: CollectionEntry<'doctors'>; sessions: CollectionEntry<'opd'>[] };

/** Doctors (not retired) with their OPD sessions. Only OPD rows with status "verified" are returned. */
export async function doctorsWithOpd(): Promise<DoctorWithOpd[]> {
  const [doctors, opd] = await Promise.all([
    getCollection('doctors', (d) => d.data.status !== 'retired'),
    getCollection('opd', (o) => o.data.status === 'verified' && o.data.confirmedOn !== null),
  ]);
  return doctors.map((doctor) => ({
    doctor,
    sessions: opd.filter((o) => o.data.doctor.id === doctor.id).sort((a, b) => a.data.order - b.data.order),
  }));
}

export async function allVenues(): Promise<CollectionEntry<'opd'>[]> {
  return (await getCollection('opd', (o) => o.data.status === 'verified')).sort((a, b) => a.data.order - b.data.order);
}

/**
 * Articles that may be built. Production builds include only clinically reviewed ("verified") articles.
 * Review builds (INCLUDE_DRAFTS=1, used for the owner/doctor preview) also include drafts; those pages are noindex.
 */
export const includeDrafts = import.meta.env.INCLUDE_DRAFTS === '1' || process.env.INCLUDE_DRAFTS === '1';
export async function buildableArticles() {
  const all = await getCollection('articles', (a) => a.data.status === 'verified' || (includeDrafts && a.data.status === 'draft'));
  return all.sort((a, b) => a.data.order - b.data.order);
}
export async function articlesIn(cat: string) {
  return (await buildableArticles()).filter((a) => a.data.category === cat || a.data.alsoIn.includes(cat as never));
}
