export type Carrier = {
  name: string
  logo: string
  color: string
  wordmark?: boolean
}

export const CARRIERS: Carrier[] = [
  { name: 'AT&T', logo: '/carriers/atandt.svg', color: '#00A8E0' },
  { name: 'T-Mobile', logo: '/carriers/t-mobile-badge.svg', color: '#E20074' },
  { name: 'Verizon', logo: '/carriers/verizon.svg', color: '#EE0000' },
  { name: 'Cricket', logo: '/carriers/cricket.svg', color: '#2DB24A', wordmark: true },
  { name: 'Metro', logo: '/carriers/metro.svg', color: '#8E3BD6' },
  { name: 'Boost', logo: '/carriers/boost.svg', color: '#F7941D' },
]

export const carrierByName = (name: string) => CARRIERS.find((c) => c.name === name)
