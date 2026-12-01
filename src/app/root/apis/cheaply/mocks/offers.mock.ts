import { ApiCategory } from '../dto/api-category';
import { ApiOffer } from '../dto/api-offer';

export const CATEGORIES_MOCK: ApiCategory[] = [
  {
    id: 'cars',
    title: 'Cars',
    subtitle: 'From city cars to EVs',
    icon: 'directions_car',
    itemCount: 8,
    accent: ['#ff8a4c', '#ff5f6d']
  },
  {
    id: 'apartments',
    title: 'Apartments',
    subtitle: 'Homes near you',
    icon: 'apartment',
    itemCount: 9,
    accent: ['#5b3df5', '#8b5cf6']
  },
  {
    id: 'villas',
    title: 'Villas',
    subtitle: 'Seaside & countryside',
    icon: 'villa',
    itemCount: 6,
    accent: ['#0ea5e9', '#22d3ee']
  },
  {
    id: 'market',
    title: 'Market',
    subtitle: 'Gadgets, trips & more',
    icon: 'storefront',
    itemCount: 10,
    accent: ['#10b981', '#34d399']
  }
];

const base = { price: 1, currency: 'EUR' as const };

export const OFFERS_MOCK: ApiOffer[] = [
  // Apartments -------------------------------------------------------------
  { ...base, id: 'apt-1', categoryId: 'apartments', title: '2-bedroom flat with balcony', address: 'Ilica 142', city: 'Zagreb', distanceKm: 0.8, highlights: ['68 m²', '2 beds', '3rd floor'], icon: 'apartment', marketValue: 245000, drawDate: '2026-12-18' },
  { ...base, id: 'apt-2', categoryId: 'apartments', title: 'Studio near the main square', address: 'Ulica Nikole Tesle 9', city: 'Zagreb', distanceKm: 1.1, highlights: ['34 m²', 'Studio', 'Renovated'], icon: 'apartment', marketValue: 139000, drawDate: '2026-12-12' },
  { ...base, id: 'apt-3', categoryId: 'apartments', title: 'Family apartment, park view', address: 'Maksimirska cesta 88', city: 'Zagreb', distanceKm: 2.4, highlights: ['92 m²', '3 beds', 'Garage'], icon: 'apartment', marketValue: 318000, drawDate: '2026-12-22' },
  { ...base, id: 'apt-4', categoryId: 'apartments', title: 'Loft in a converted factory', address: 'Heinzelova ulica 12', city: 'Zagreb', distanceKm: 2.9, highlights: ['75 m²', '1 bed', 'High ceilings'], icon: 'apartment', marketValue: 260000, drawDate: '2026-12-15' },
  { ...base, id: 'apt-5', categoryId: 'apartments', title: 'New build with terrace', address: 'Savska cesta 56', city: 'Zagreb', distanceKm: 1.7, highlights: ['81 m²', '2 beds', 'Terrace'], icon: 'apartment', marketValue: 289000, drawDate: '2027-01-08' },
  { ...base, id: 'apt-6', categoryId: 'apartments', title: 'Cosy flat close to the tram', address: 'Selska cesta 90', city: 'Zagreb', distanceKm: 3.2, highlights: ['52 m²', '1 bed', 'Lift'], icon: 'apartment', marketValue: 176000, drawDate: '2026-12-29' },
  { ...base, id: 'apt-7', categoryId: 'apartments', title: 'Penthouse with city views', address: 'Vukovarska ulica 21', city: 'Zagreb', distanceKm: 1.9, highlights: ['120 m²', '3 beds', 'Rooftop'], icon: 'apartment', marketValue: 495000, drawDate: '2027-01-15' },
  { ...base, id: 'apt-8', categoryId: 'apartments', title: 'Bright corner apartment', address: 'Avenija Dubrovnik 16', city: 'Zagreb', distanceKm: 4.6, highlights: ['64 m²', '2 beds', 'South facing'], icon: 'apartment', marketValue: 198000, drawDate: '2026-12-20' },
  { ...base, id: 'apt-9', categoryId: 'apartments', title: 'Garden-level duplex', address: 'Ulica kneza Branimira 29', city: 'Zagreb', distanceKm: 0.6, highlights: ['88 m²', '2 beds', 'Garden'], icon: 'apartment', marketValue: 301000, drawDate: '2027-01-03' },

  // Villas -----------------------------------------------------------------
  { ...base, id: 'vil-1', categoryId: 'villas', title: 'Stone villa with infinity pool', address: 'Put Supavla 4', city: 'Split', distanceKm: 408, highlights: ['240 m²', '4 beds', 'Pool'], icon: 'villa', marketValue: 1250000, drawDate: '2027-01-20' },
  { ...base, id: 'vil-2', categoryId: 'villas', title: 'Seafront villa in the bay', address: 'Obala Vladimira Nazora 31', city: 'Rovinj', distanceKm: 262, highlights: ['310 m²', '5 beds', 'Private beach'], icon: 'villa', marketValue: 1890000, drawDate: '2027-02-02' },
  { ...base, id: 'vil-3', categoryId: 'villas', title: 'Island retreat among olives', address: 'Velo Grablje 7', city: 'Hvar', distanceKm: 452, highlights: ['180 m²', '3 beds', 'Olive grove'], icon: 'villa', marketValue: 870000, drawDate: '2026-12-30' },
  { ...base, id: 'vil-4', categoryId: 'villas', title: 'Belle Époque villa', address: 'Ulica Maršala Tita 112', city: 'Opatija', distanceKm: 172, highlights: ['290 m²', '6 beds', 'Sea view'], icon: 'villa', marketValue: 1540000, drawDate: '2027-01-11' },
  { ...base, id: 'vil-5', categoryId: 'villas', title: 'Countryside estate with vineyard', address: 'Motovun 23', city: 'Istria', distanceKm: 230, highlights: ['420 m²', '5 beds', 'Vineyard'], icon: 'villa', marketValue: 2100000, drawDate: '2027-02-14' },
  { ...base, id: 'vil-6', categoryId: 'villas', title: 'Modern villa above the old town', address: 'Ulica od Bosanke 5', city: 'Dubrovnik', distanceKm: 600, highlights: ['260 m²', '4 beds', 'Panorama'], icon: 'villa', marketValue: 1720000, drawDate: '2027-01-25' },

  // Cars -------------------------------------------------------------------
  { ...base, id: 'car-1', categoryId: 'cars', title: 'Electric compact SUV, 2026', address: 'Slavonska avenija 50', city: 'Zagreb', distanceKm: 3.8, highlights: ['EV', '480 km range', '0 km'], icon: 'electric_car', marketValue: 46900, drawDate: '2026-12-10' },
  { ...base, id: 'car-2', categoryId: 'cars', title: 'Sports coupé, 300 hp', address: 'Radnička cesta 80', city: 'Zagreb', distanceKm: 2.7, highlights: ['Petrol', 'Automatic', '0 km'], icon: 'directions_car', marketValue: 68500, drawDate: '2026-12-19' },
  { ...base, id: 'car-3', categoryId: 'cars', title: 'Family station wagon', address: 'Zagrebačka avenija 104', city: 'Zagreb', distanceKm: 4.1, highlights: ['Hybrid', '7 seats', '0 km'], icon: 'airport_shuttle', marketValue: 39900, drawDate: '2026-12-14' },
  { ...base, id: 'car-4', categoryId: 'cars', title: 'City hatchback', address: 'Jankomir 33', city: 'Zagreb', distanceKm: 6.3, highlights: ['Petrol', 'Manual', '0 km'], icon: 'directions_car', marketValue: 19900, drawDate: '2026-12-08' },
  { ...base, id: 'car-5', categoryId: 'cars', title: 'Luxury electric sedan', address: 'Ulica grada Vukovara 269', city: 'Zagreb', distanceKm: 2.2, highlights: ['EV', '600 km range', '0 km'], icon: 'electric_car', marketValue: 94000, drawDate: '2027-01-06' },
  { ...base, id: 'car-6', categoryId: 'cars', title: 'Off-road 4x4', address: 'Rimska ulica 2', city: 'Velika Gorica', distanceKm: 14.5, highlights: ['Diesel', '4WD', '0 km'], icon: 'directions_car', marketValue: 57200, drawDate: '2026-12-27' },
  { ...base, id: 'car-7', categoryId: 'cars', title: 'Convertible roadster', address: 'Samoborska cesta 145', city: 'Zagreb', distanceKm: 7.9, highlights: ['Petrol', 'Soft top', '0 km'], icon: 'directions_car', marketValue: 41300, drawDate: '2027-01-13' },
  { ...base, id: 'car-8', categoryId: 'cars', title: 'Electric motorbike', address: 'Ljubljanska avenija 1', city: 'Zagreb', distanceKm: 5.0, highlights: ['EV', '160 km range', '0 km'], icon: 'two_wheeler', marketValue: 15800, drawDate: '2026-12-11' },

  // Market -----------------------------------------------------------------
  { ...base, id: 'mkt-1', categoryId: 'market', title: 'Flagship smartphone, 512 GB', address: 'Pickup: Arena Centar, Ulica Vice Vukova 6', city: 'Zagreb', distanceKm: 5.2, highlights: ['Brand new', 'Sealed'], icon: 'smartphone', marketValue: 1399, drawDate: '2026-12-05' },
  { ...base, id: 'mkt-2', categoryId: 'market', title: 'Next-gen gaming console bundle', address: 'Pickup: City Center One, Jankomir 33', city: 'Zagreb', distanceKm: 6.3, highlights: ['2 controllers', '3 games'], icon: 'sports_esports', marketValue: 699, drawDate: '2026-12-06' },
  { ...base, id: 'mkt-3', categoryId: 'market', title: 'Weekend for two in Paris', address: 'Delivered by e-mail voucher', city: 'Online', distanceKm: 0, highlights: ['Flights', '2 nights', '4★ hotel'], icon: 'flight_takeoff', marketValue: 1200, drawDate: '2026-12-09' },
  { ...base, id: 'mkt-4', categoryId: 'market', title: 'Ultra-light laptop, 16"', address: 'Pickup: Avenue Mall, Avenija Dubrovnik 16', city: 'Zagreb', distanceKm: 4.6, highlights: ['32 GB RAM', '1 TB SSD'], icon: 'laptop_mac', marketValue: 2199, drawDate: '2026-12-13' },
  { ...base, id: 'mkt-5', categoryId: 'market', title: 'Premium e-bike', address: 'Pickup: Kranjčevićeva ulica 4', city: 'Zagreb', distanceKm: 1.4, highlights: ['90 km range', 'Size M'], icon: 'pedal_bike', marketValue: 3290, drawDate: '2026-12-16' },
  { ...base, id: 'mkt-6', categoryId: 'market', title: 'Bean-to-cup espresso machine', address: 'Pickup: Westgate, Zaprešić', city: 'Zaprešić', distanceKm: 17.2, highlights: ['Milk frother', 'Brand new'], icon: 'coffee_maker', marketValue: 899, drawDate: '2026-12-07' },
  { ...base, id: 'mkt-7', categoryId: 'market', title: 'Noise-cancelling headphones', address: 'Pickup: Branimir Centar, Branimirova 29', city: 'Zagreb', distanceKm: 0.6, highlights: ['40 h battery', 'Wireless'], icon: 'headphones', marketValue: 429, drawDate: '2026-12-04' },
  { ...base, id: 'mkt-8', categoryId: 'market', title: '65" OLED TV', address: 'Pickup: Supernova Garden Mall, Sesvete', city: 'Zagreb', distanceKm: 11.8, highlights: ['4K', '120 Hz'], icon: 'tv', marketValue: 2499, drawDate: '2026-12-21' },
  { ...base, id: 'mkt-9', categoryId: 'market', title: 'Smartwatch, titanium edition', address: 'Pickup: Ilica 142', city: 'Zagreb', distanceKm: 0.8, highlights: ['LTE', 'Sealed'], icon: 'watch', marketValue: 899, drawDate: '2026-12-08' },
  { ...base, id: 'mkt-10', categoryId: 'market', title: 'Ski week in the Alps', address: 'Delivered by e-mail voucher', city: 'Online', distanceKm: 0, highlights: ['7 nights', 'Ski pass', 'For 2'], icon: 'downhill_skiing', marketValue: 3100, drawDate: '2027-01-04' }
];
