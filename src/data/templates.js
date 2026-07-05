import {
  Gift,
  Rocket,
  Megaphone,
  HeartHandshake,
  ShoppingBag,
  Ticket,
} from 'lucide-react'

/**
 * One-click campaign templates. `values` maps 1:1 onto calcState so a
 * template click pre-fills every input at once.
 */
export const TEMPLATES = [
  {
    id: 'trade-show',
    tint: 'sky',
    name: 'Trade Show Giveaway',
    tagline: 'Giveaways for trade show booths',
    icon: Gift,
    values: {
      budget: 10000,
      quantity: 500,
      categoryId: 'drinkware',
      industryId: 'technology',
      lifespanMonths: 12,
      impressionsPerMonth: 95,
      scenario: 'average',
    },
  },
  {
    id: 'product-launch',
    tint: 'peach',
    name: 'Product Launch',
    tagline: 'Kits for a new product launch',
    icon: Rocket,
    values: {
      budget: 25000,
      quantity: 1200,
      categoryId: 'tech',
      industryId: 'technology',
      lifespanMonths: 18,
      impressionsPerMonth: 110,
      scenario: 'aggressive',
    },
  },
  {
    id: 'brand-awareness',
    tint: 'lime',
    name: 'Brand Awareness',
    tagline: 'Everyday items that carry your logo',
    icon: Megaphone,
    values: {
      budget: 15000,
      quantity: 2000,
      categoryId: 'bags',
      industryId: 'retail',
      lifespanMonths: 24,
      impressionsPerMonth: 275,
      scenario: 'average',
    },
  },
  {
    id: 'gifting',
    tint: 'lavender',
    name: 'Employee & Client Gifting',
    tagline: 'Gifts for employees and clients',
    icon: HeartHandshake,
    values: {
      budget: 8000,
      quantity: 150,
      categoryId: 'tech',
      industryId: 'finance',
      lifespanMonths: 24,
      impressionsPerMonth: 60,
      scenario: 'conservative',
    },
  },
  {
    id: 'retail-pos',
    tint: 'gold',
    name: 'Retail / POS Promo',
    tagline: 'Small items for checkout counters',
    icon: ShoppingBag,
    values: {
      budget: 5000,
      quantity: 2500,
      categoryId: 'writing',
      industryId: 'retail',
      lifespanMonths: 6,
      impressionsPerMonth: 60,
      scenario: 'average',
    },
  },
  {
    id: 'conference-swag',
    tint: 'mint',
    name: 'Conference Swag',
    tagline: 'Apparel and swag for attendees',
    icon: Ticket,
    values: {
      budget: 12000,
      quantity: 800,
      categoryId: 'apparel',
      industryId: 'education',
      lifespanMonths: 18,
      impressionsPerMonth: 240,
      scenario: 'average',
    },
  },
]

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) ?? null
}
