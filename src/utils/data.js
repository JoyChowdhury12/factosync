// Sample data for the prototype. Replace with API calls later.
// hrs = machine hours left, gas = needs gas-fired dyeing/boilers,
// fab = fabric supplier delay (days), late = cost if shipment slips (৳, air freight / discount)
export const FACTORY = { name: 'Rahman Knit & Dyeing', area: 'Narayanganj' };

export const ORDERS = [
  { id: 'A', item: { bn: 'নিট টি-শার্ট', en: 'Knit T-shirt' }, buyer: 'Nordline (EU)', qty: 24000, due: 6, hrs: 70, gas: true, sup: 'Fatullah Dyeing', fab: 0, late: 1850000 },
  { id: 'B', item: { bn: 'পোলো শার্ট', en: 'Polo shirt' }, buyer: 'Kestrel Wear (US)', qty: 12000, due: 12, hrs: 60, gas: false, sup: 'In-house', fab: 0, late: 640000 },
  { id: 'C', item: { bn: 'ফ্লিস হুডি', en: 'Fleece hoodie' }, buyer: 'Arbor & Co (UK)', qty: 8000, due: 4, hrs: 34, gas: true, sup: 'Siddhirganj Textile', fab: 2, late: 920000 },
  { id: 'D', item: { bn: 'ডেনিম ডাইং লট', en: 'Denim dye lot' }, buyer: 'Halden Denim (DE)', qty: 15000, due: 9, hrs: 52, gas: true, sup: 'In-house', fab: 0, late: 1300000 },
];

// offset from your own reading, to fake nearby factories' reports
export const AREA = [
  { n: 'Fatullah', p: -0.4 },
  { n: 'Siddhirganj', p: -0.9 },
  { n: 'Kanchpur', p: 0.3 },
  { n: 'Bandar', p: -0.2 },
];

export const WEEKS = [
  { w: 1, lost: 14, diesel: 62000 },
  { w: 2, lost: 11, diesel: 51000 },
  { w: 3, lost: 9, diesel: 47000 },
  { w: 4, lost: 6, diesel: 38000 },
];

export const MONTH = { lost: 40, diesel: 198000, saved: 78000 };
