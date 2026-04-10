import bcrypt from 'bcryptjs';

const hashPassword = (password) => bcrypt.hashSync(password, 10);

export const users = [
  {
    name: 'Admin User',
    email: 'admin@petpal.in',
    password: hashPassword('123456'),
    role: 'admin',
    city: 'Delhi',
    phone: '9876543210'
  },
  {
    name: 'Ravi Sharma',
    email: 'volunteer@petpal.in',
    password: hashPassword('123456'),
    role: 'volunteer',
    city: 'Raipur',
    phone: '9123456789'
  },
  {
    name: 'Pawsome Rescue Bhilai',
    email: 'center@petpal.in',
    password: hashPassword('123456'),
    role: 'center',
    city: 'Bhilai',
    phone: '9988776655'
  },
  {
    name: 'Priya Patel',
    email: 'user@petpal.in',
    password: hashPassword('123456'),
    role: 'user',
    city: 'Durg',
    phone: '9876501234'
  }
];

export const centers = [
  {
    name: 'Karuna Animal Rescue',
    address: 'Sector 5, Near Civic Center',
    city: 'Bhilai',
    contactNumber: '0788-2223334',
    email: 'karuna@example.com',
    openingHours: '9:00 AM - 8:00 PM',
    location: { lat: 21.1938, lng: 81.3509 },
    serviceTags: ['Shelter', 'Ambulance', 'Vaccination'],
    emergencyAvailability: true,
    approved: true,
    images: ['https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=800']
  },
  {
    name: 'Raipur Stray Support',
    address: 'Shankar Nagar Main Road',
    city: 'Raipur',
    contactNumber: '0771-4445556',
    email: 'raipurstray@example.com',
    openingHours: '24/7',
    location: { lat: 21.2514, lng: 81.6296 },
    serviceTags: ['Surgery', 'Emergency', 'Adoption'],
    emergencyAvailability: true,
    approved: true,
    images: ['https://images.unsplash.com/photo-1596223575327-99a5eeb5bcbe?auto=format&fit=crop&q=80&w=800']
  }
];

export const vets = [
  {
    name: 'City Pet Clinic',
    address: 'Smriti Nagar',
    city: 'Bhilai',
    contactNumber: '9000012345',
    openingHours: '10:00 AM - 9:00 PM',
    location: { lat: 21.2125, lng: 81.3121 },
    serviceTags: ['General Checkup', 'Surgery'],
    emergencyAvailability: false
  },
  {
    name: 'Care Veterinary Hospital',
    address: 'Telghani Naka',
    city: 'Raipur',
    contactNumber: '9111122334',
    openingHours: '24/7',
    location: { lat: 21.2500, lng: 81.6300 },
    serviceTags: ['Trauma Care', 'X-Ray', 'Emergency'],
    emergencyAvailability: true
  }
];

export const adoptions = [
  {
    name: 'Sheru',
    petType: 'Dog',
    breed: 'Indian Pariah',
    age: '3 months',
    gender: 'Male',
    vaccinated: true,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
    location: { city: 'Raipur', address: 'Shanti Nagar' },
    description: 'Very playful and active puppy looking for a loving home. Rescued from the streets.',
  },
  {
    name: 'Mano',
    petType: 'Cat',
    breed: 'Stray Cat',
    age: '1 year',
    gender: 'Female',
    vaccinated: true,
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    location: { city: 'Bhilai', address: 'Sector 6' },
    description: 'Quiet and affectionate cat. Fully litter trained.',
  }
];

export const reports = [
  {
    petType: 'Dog',
    condition: 'injured',
    gender: 'Unknown',
    image: 'https://images.unsplash.com/photo-1598133894008-61f4fdb21f5b?auto=format&fit=crop&q=80&w=800',
    location: { address: 'Near Railway Station', city: 'Durg', lat: 21.1904, lng: 81.2849 },
    description: 'Brown street dog hit by a bike. Limping badly and needs urgent care.',
    reporterContact: '9876501234',
    urgencyLevel: 'Critical',
    status: 'pending'
  },
  {
    petType: 'Cow',
    condition: 'urgent',
    gender: 'Female',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=800',
    location: { address: 'PGE Road', city: 'Bhilai', lat: 21.1895, lng: 81.3323 },
    description: 'Cow sitting in the middle of the road, seems to have eaten plastic.',
    reporterContact: '9876501234',
    urgencyLevel: 'High',
    status: 'accepted'
  }
];
