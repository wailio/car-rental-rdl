export interface LiveRentalVehicle {
  id: number
  name: string
  plate: string
  image: string
  pricePerDay: number
  status: 'rented' | 'available'
  rental?: {
    clientName: string
    phone: string
    startDate: string
    endDate: string
    totalHours: number
    remainingHours: number
    remainingText: string
    pickupLocation: string
  }
  nextInLine?: {
    clientName: string
    phone: string
    dates: string
    startDate: string
    endDate: string
    pickupLocation: string
    orderId?: string
  }
}

export const INITIAL_LIVE_FLEET: LiveRentalVehicle[] = [
  {
    id: 1,
    name: 'Dacia Duster 2024+',
    plate: '01892-125-16',
    image: '/cars/duster.jpg',
    pricePerDay: 8000,
    status: 'rented',
    rental: {
      clientName: 'Karim Benali',
      phone: '0550 12 34 56',
      startDate: '18 oct. 2026',
      endDate: '24 oct. 2026 à 18:00',
      totalHours: 144,
      remainingHours: 108,
      remainingText: '4j 12h',
      pickupLocation: 'Aéroport Houari Boumediene (T4)',
    },
  },
  {
    id: 2,
    name: 'Volkswagen T-Cross',
    plate: '04899-125-16',
    image: '/cars/vw.png',
    pricePerDay: 10000,
    status: 'available',
  },
  {
    id: 3,
    name: 'Skoda Fabia',
    plate: '03411-124-16',
    image: '/cars/fabia.jpg',
    pricePerDay: 7000,
    status: 'rented',
    rental: {
      clientName: 'Yacine Mansouri',
      phone: '0661 88 92 14',
      startDate: '19 oct. 2026',
      endDate: '23 oct. 2026 à 14:00',
      totalHours: 96,
      remainingHours: 24,
      remainingText: '24h',
      pickupLocation: 'Aéroport Alger (Terminal 1)',
    },
  },
  {
    id: 4,
    name: 'SEAT Ibiza',
    plate: '08345-124-16',
    image: '/cars/ibiza.png',
    pricePerDay: 7000,
    status: 'rented',
    rental: {
      clientName: 'Amine Zerrouk',
      phone: '0662 33 44 55',
      startDate: '20 oct. 2026',
      endDate: '27 oct. 2026 à 18:00',
      totalHours: 168,
      remainingHours: 164,
      remainingText: '6j 20h',
      pickupLocation: 'Agence Gué de Constantine',
    },
  },
  {
    id: 5,
    name: 'Fiat Tipo',
    plate: '05122-124-16',
    image: '/cars/fiat.jpg',
    pricePerDay: 7500,
    status: 'available',
  },
  {
    id: 6,
    name: 'Livan X3 Pro',
    plate: '03788-124-16',
    image: '/cars/livan.png',
    pricePerDay: 7000,
    status: 'rented',
    rental: {
      clientName: 'Farid Khelifi',
      phone: '0770 45 67 89',
      startDate: '17 oct. 2026',
      endDate: '22 oct. 2026 à 12:00',
      totalHours: 120,
      remainingHours: 16,
      remainingText: '16h',
      pickupLocation: 'Aéroport Alger (Hall Arrivées)',
    },
  },
  {
    id: 7,
    name: 'Fiat 500',
    plate: '06214-124-16',
    image: '/cars/fiat500.png',
    pricePerDay: 6500,
    status: 'available',
  },
]

export const FLEET_STORAGE_KEY = 'rdl_live_fleet'

/**
 * Returns current fleet by reading localStorage in client, or falling back to default master data.
 */
export function getLiveFleetClient(): LiveRentalVehicle[] {
  if (typeof window === 'undefined') return INITIAL_LIVE_FLEET
  try {
    const raw = localStorage.getItem(FLEET_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {}
  return INITIAL_LIVE_FLEET
}

/**
 * Find car by numeric ID (1 to N)
 */
export function getCarByIdClient(id: number): LiveRentalVehicle | undefined {
  const fleet = getLiveFleetClient()
  return fleet.find((c) => c.id === id) || INITIAL_LIVE_FLEET.find((c) => c.id === id)
}
