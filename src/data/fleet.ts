// Gene - Dec, 24, 2026: team members, fleet totals, and vehicle specs from the old WordPress About page
export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  link?: string
}

export interface FleetCategory {
  label: string
  models: string
  units: number
  capacity: string
}

export interface FleetVehicle {
  id: string
  name: string
  brandType: string
  yearModel: string
  mileage: string
  transmission: string
  features: string
  fullDayRental?: number
  image: string
}

export const teamMembers: TeamMember[] = [
  {
    id: 'ely',
    name: 'Ely',
    role: 'Manages our Fleet',
    bio: 'Founder of Cebu Bohol Adventure and ES-Happy Tours. Started driving a taxi in the early 2000s before building our private fleet in 2016.',
    image: '/images/team/ely.jpg',
    link: 'https://www.facebook.com/elyboy.sumaya.3'
  },
  {
    id: 'rosa',
    name: 'Rosa',
    role: 'Tour Specialist',
    bio: 'Handles tour quotes, bookings, ferry schedules, and custom day-by-day itineraries for local and visiting groups.',
    image: '/images/team/rosa.jpg',
    link: 'https://www.facebook.com/rosalie.b.flores'
  },
  {
    id: 'gene',
    name: 'Gene',
    role: 'Manages our Website',
    bio: 'Keeps the site, booking forms, and online guides running smoothly so travelers can check rates and reach us quickly.',
    image: '/images/team/gene.jpg'
  }
]

export const fleetCategories: FleetCategory[] = [
  {
    label: 'Vans',
    models: 'Toyota Hi-Ace Commuter & Grandia',
    units: 28,
    capacity: '7 - 12 pax'
  },
  {
    label: 'SUV / AUV',
    models: 'Innova, Fortuner, Montero',
    units: 10,
    capacity: '4 - 7 pax'
  },
  {
    label: 'Sedans',
    models: 'Toyota Vios, Hyundai Accent',
    units: 10,
    capacity: '1 - 3 pax'
  },
  {
    label: 'Mini-Bus',
    models: 'Coaster',
    units: 2,
    capacity: '15 - 25 pax'
  }
]

export const totalFleetUnits = fleetCategories.reduce((sum, item) => sum + item.units, 0)

export const fleetVehicles: FleetVehicle[] = [
  {
    id: 'hiace-grandia',
    name: 'Toyota Hi-Ace Grandia',
    brandType: 'Toyota Van',
    yearModel: '2014+',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, spacious cabin for groups and luggage',
    fullDayRental: 3700,
    image: '/images/fleet/grandia.jpg'
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova',
    brandType: 'Toyota AUV / SUV',
    yearModel: '2014+',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, comfortable ride for families under 7 pax',
    image: '/images/fleet/innova.jpg'
  },
  {
    id: 'hiace-commuter',
    name: 'Toyota Hi-Ace Commuter',
    brandType: 'Toyota Van',
    yearModel: '2014+',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, ideal for 7 - 12 passengers on long road trips',
    fullDayRental: 3700,
    image: '/images/fleet/commuter.jpg'
  }
]
