// Journeys clients can book and pay for straight away in the app.
// Prices are per person in USD for 2027 travel (land journey; flights not included).
// Deposit is paid on our secure GHL/Stripe payment page; the app never sees card details.
const P = 'icons/j/';

export const DEPOSIT_PER_PERSON = 500;
export const MAX_TRAVELERS = 5;

export const BOOKABLE = [{
  slug: 'rome-florence-venice',
  site: 'journey-italy-rome-florence-venice',   // matches the website journey slug
  title: 'Rome, Florence & Venice',
  meta: 'Italy · 10 days · 9 nights',
  tagline: 'Three nights each in Rome, Florence and Venice, joined by first-class fast trains.',
  cover: P + 'venice-grand-canal.jpg',
  gallery: [
    [P + 'rome-colosseum.jpg', 'The Colosseum, Rome'],
    [P + 'rome-vatican.jpg', 'St Peter’s Basilica, Vatican City'],
    [P + 'florence-duomo.jpg', 'The Duomo, Florence'],
    [P + 'florence-ponte-vecchio.jpg', 'Ponte Vecchio, Florence'],
    [P + 'tuscany-chianti.jpg', 'Chianti, Tuscany'],
    [P + 'venice-gondola.jpg', 'Gondola ride, Venice'],
    [P + 'venice-burano.jpg', 'Burano, Venetian lagoon']],
  cities: [
    ['Rome', 'Nights 1–3', P + 'rome-colosseum.jpg'],
    ['Florence', 'Nights 4–6', P + 'florence-duomo.jpg'],
    ['Venice', 'Nights 7–9', P + 'venice-grand-canal.jpg']],
  includes: [
    '9 nights in hand-selected hotels, with partner benefits such as breakfast or an upgrade where available',
    'First-class fast trains Rome → Florence → Venice',
    'Guided visits: Colosseum & Forum, the Vatican, the Uffizi & Accademia, the Doge’s Palace',
    'A gondola ride and a farewell dinner reservation in Venice',
    'Private arrival and departure transfers, including the water taxi in Venice',
    'Your full itinerary, tickets and documents in this app'],
  excludes: 'International flights, travel insurance and local city taxes paid at each hotel.',
  days: [
    ['Rome', 'Arrive in Rome', 'Private transfer from Fiumicino to your hotel, then an easy evening walk and dinner nearby.', P + 'rome-trastevere.jpg'],
    ['Rome', 'Ancient Rome', 'Guided visit of the Colosseum, Roman Forum and Palatine Hill. Afternoon at the Pantheon and Trevi Fountain.', P + 'rome-colosseum.jpg'],
    ['Rome', 'The Vatican', 'Guided visit of the Vatican Museums, Sistine Chapel and St Peter’s Basilica. Evening in Trastevere.', P + 'rome-vatican.jpg'],
    ['Florence', 'Fast train to Florence', 'About 1.5 hours by first-class train. Afternoon around the Duomo, sunset from Piazzale Michelangelo.', P + 'italy-fast-train.jpg'],
    ['Florence', 'Renaissance Florence', 'Guided visit of the Uffizi and the Accademia to see Michelangelo’s David. Evening in Oltrarno.', P + 'florence-ponte-vecchio.jpg'],
    ['Florence', 'Free day or Tuscany', 'At your own pace, or add a Chianti wine-country day or a Florentine cooking class.', P + 'tuscany-chianti.jpg'],
    ['Venice', 'Train to Venice', 'About 2 hours by first-class train. Water taxi to your hotel and a first evening along the canals.', P + 'venice-grand-canal.jpg'],
    ['Venice', 'St Mark’s & the Doge’s Palace', 'Guided visit of the Doge’s Palace and St Mark’s Square, followed by a gondola ride.', P + 'venice-st-marks.jpg'],
    ['Venice', 'The lagoon', 'Optional visit to Murano and Burano, then a farewell dinner we reserve for you.', P + 'venice-burano.jpg'],
    ['Venice', 'Depart Venice', 'Private transfer to Venice Marco Polo airport for your flight home.', P + 'venice-gondola.jpg']],
  collections: [
    { key: 'classic', name: 'Classic', note: 'Comfortable, well-located 4★ hotels · small-group guided visits', shared: 2890, solo: 4990,
      pay: 'https://link.fastpaydirect.com/payment-link/6b2031510fe1722e06c89461',
      hotels: [['Rome', 'Leon’s Place Hotel', P + 'hotel-rome-leons-place.jpg'], ['Florence', 'Rivoli Boutique Hotel', P + 'hotel-florence-rivoli.jpg'], ['Venice', 'Ca’ Pisani Hotel', P + 'hotel-venice-ca-pisani.jpg']] },
    { key: 'signature', name: 'Signature', note: 'Boutique 4★ hotels in the heart of each city · small-group and private visits', shared: 3990, solo: 6990, recommended: true,
      pay: 'https://link.fastpaydirect.com/payment-link/6b2031120fe1722e06c8945d',
      hotels: [['Rome', 'Hotel Chapter Roma', P + 'hotel-rome-chapter-roma.jpg'], ['Florence', 'FH55 Hotel Calzaiuoli', P + 'hotel-florence-fh55-calzaiuoli.jpg'], ['Venice', 'Splendid Venice', P + 'hotel-venice-splendid.jpg']] },
    { key: 'luxury', name: 'Luxury', note: 'Our most special 5★ stays · fully private guided visits', shared: 6490, solo: 11490,
      pay: 'https://link.fastpaydirect.com/payment-link/6b2031730fe1722e06c89463',
      hotels: [['Rome', 'Singer Palace Hotel', P + 'hotel-rome-singer-palace.jpg'], ['Florence', 'The Place Firenze', P + 'hotel-florence-the-place.jpg'], ['Venice', 'Nolinski Venezia', P + 'hotel-venice-nolinski.jpg']] }],
  months: ['March 2027', 'April 2027', 'May 2027', 'June 2027', 'July 2027', 'August 2027', 'September 2027', 'October 2027', 'November 2027'],
  pdf: 'https://files.leadconnectorhq.com/file/6b2031b2f5ee3737d2c5633e/rome-florence-venice-2027-elite-luxury-travel.pdf'
}];

export const bookableBySlug = s => BOOKABLE.find(b => b.slug === s || b.site === s);
// Per-person price: one traveler pays the solo (own room) price; two or more share rooms.
export const perPerson = (c, n) => (n <= 1 ? c.solo : c.shared);
export const fromPrice = b => Math.min(...b.collections.map(c => c.shared));
