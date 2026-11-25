import type { Prisma } from '@prisma/client';

/** Animales de ejemplo para desarrollo y demostraciones. NO son animales reales del refugio. */
export const sampleAnimals: Prisma.AnimalCreateManyInput[] = [
  {
    name: 'Max', species: 'DOG', breed: 'Mestizo', sex: 'MALE', ageMonths: 26, size: 'MEDIUM',
    temperament: ['Juguetón', 'Tranquilo en casa', 'Bueno con niños'],
    description: 'Max fue rescatado de la calle y aprendió rápido a confiar. Camina bien con correa y disfruta de las caricias.',
    vaccinated: true, sterilized: true, status: 'AVAILABLE',
  },
  {
    name: 'Luna', species: 'CAT', breed: 'Doméstica de pelo corto', sex: 'FEMALE', ageMonths: 8, size: 'SMALL',
    temperament: ['Curiosa', 'Cariñosa'],
    description: 'Luna es una gatita inquieta que ama trepar y jugar con cualquier cosa que se mueva.',
    vaccinated: true, sterilized: false, status: 'AVAILABLE',
  },
  {
    name: 'Rocky', species: 'DOG', breed: 'Mestizo', sex: 'MALE', ageMonths: 52, size: 'LARGE',
    temperament: ['Leal', 'Protector', 'Tranquilo'],
    description: 'Rocky es un perro grande de carácter noble. Necesita espacio y una familia con experiencia.',
    vaccinated: true, sterilized: true, status: 'IN_PROCESS',
  },
  {
    name: 'Mía', species: 'CAT', breed: 'Doméstica de pelo largo', sex: 'FEMALE', ageMonths: 30, size: 'SMALL',
    temperament: ['Independiente', 'Tranquila'],
    description: 'Mía prefiere los ambientes calmados y las siestas al sol. Es perfecta para un departamento.',
    vaccinated: true, sterilized: true, status: 'AVAILABLE',
  },
  {
    name: 'Toby', species: 'DOG', breed: 'Mestizo', sex: 'MALE', ageMonths: 5, size: 'SMALL',
    temperament: ['Energético', 'Sociable', 'Bueno con niños'],
    description: 'Toby es un cachorro lleno de energía que está aprendiendo sus primeras reglas.',
    vaccinated: false, sterilized: false, status: 'AVAILABLE',
  },
  {
    name: 'Canela', species: 'DOG', breed: 'Mestiza', sex: 'FEMALE', ageMonths: 84, size: 'MEDIUM',
    temperament: ['Dulce', 'Tranquila'],
    description: 'Canela ya pasó la etapa de los cachorros y solo quiere un sofá y compañía.',
    vaccinated: true, sterilized: true, status: 'AVAILABLE',
  },
];
