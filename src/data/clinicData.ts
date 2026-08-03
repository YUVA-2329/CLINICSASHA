import { Doctor, LabPackage, PharmacyItem, PatientRecord } from '../types';

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-placeholder',
    name: '[VERIFY_WITH_OWNER] Doctor Name',
    specialty: '[VERIFY_WITH_OWNER] Specialty',
    qualification: '[VERIFY_WITH_OWNER] Qualification',
    experience: '[VERIFY_WITH_OWNER] X+ Years Experience',
    rating: 5.0,
    reviewCount: 0,
    fee: 500,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '11:00 AM', '12:00 PM'],
    about: '[VERIFY_WITH_OWNER] Doctor description goes here.',
  }
];

export const LAB_PACKAGES: LabPackage[] = [];

export const PHARMACY_ITEMS: PharmacyItem[] = [];

export const SAMPLE_RECORDS: PatientRecord[] = [];
