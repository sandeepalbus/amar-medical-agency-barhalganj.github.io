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
