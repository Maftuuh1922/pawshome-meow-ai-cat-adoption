import type { User, Cat, RescueCenter } from './types';
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Cat Lover Sam' },
  { id: 'u2', name: 'Rescue Hero Jo' }
];
export const MOCK_CATS: Cat[] = [
  {
    id: 'c1',
    name: 'Sir Paws-a-Lot',
    age: '2 years',
    breed: 'Tabby',
    personality: ['Playful', 'Cuddly'],
    healthStatus: 'Healthy',
    imageColor: '#FFD166',
    description: 'A professional nap-taker and champion yarn-chaser.'
  },
  {
    id: 'c2',
    name: 'Luna',
    age: '6 months',
    breed: 'Siamese Mix',
    personality: ['Energetic', 'Vocal'],
    healthStatus: 'Vaccinated',
    imageColor: '#EF476F',
    description: 'Will sing you the song of her people at 3 AM.'
  },
  {
    id: 'c3',
    name: 'Mochi',
    age: '4 years',
    breed: 'Calico',
    personality: ['Shy', 'Sweet'],
    healthStatus: 'Healthy',
    imageColor: '#06D6A0',
    description: 'A quiet observer who loves forehead boops.'
  },
  {
    id: 'c4',
    name: 'Whiskers',
    age: '1 year',
    breed: 'Black Cat',
    personality: ['Adventurous', 'Curious'],
    healthStatus: 'Special Needs',
    imageColor: '#073B4C',
    description: 'Missing one eye, but has 20/20 vision for treats.'
  }
];
export const MOCK_CENTERS: RescueCenter[] = [
  {
    id: 'rc1',
    name: 'Sunny Whiskers Shelter',
    type: 'Shelter',
    contact: '555-MEOW',
    address: '123 Catnip Lane',
    urgency: 'Normal'
  },
  {
    id: 'rc2',
    name: 'Purrfect Care Clinic',
    type: 'Clinic',
    contact: '555-HEAL',
    address: '456 Paw St',
    urgency: 'High'
  }
];