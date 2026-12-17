export const COMPANY = {
  name: 'Truetemp Heating LLC',
  shortName: 'TRUETEMP',
  tagline: 'Your Comfort is Our Mission',
  summaryLine: 'Heat Pumps · A/C · Ductwork · Install, Service & Free Estimates',
  phoneDisplay: '(206) 510-5497',
  phoneHref: 'tel:206-510-5497',
  addressLine1: '27319 220th Pl SE',
  addressLine2: 'Maple Valley, WA 98038',
  country: 'United States',
  hours: 'Monday - Friday, 8:00 AM - 5:00 PM',
  license: 'WA L&I #TRUETHL755NA',
  ubi: 'UBI 605 859 448',
  instagram: 'https://www.instagram.com/truetemp_heating',
  instagramHandle: '@truetemp_heating',
  googleMaps: 'https://maps.app.goo.gl/41QrMTvM3oDkbUq79',
  googleRating: '5.0',
  googleReviewCount: 27,
  serviceAreas: [
    { city: 'Maple Valley', distance: 'Local HQ' },
    { city: 'Covington', distance: '10 min' },
    { city: 'Black Diamond', distance: '12 min' },
    { city: 'Kent', distance: '18 min' },
    { city: 'Issaquah', distance: '20 min' },
    { city: 'Renton', distance: '22 min' },
    { city: 'Auburn', distance: '22 min' },
    { city: 'Enumclaw', distance: '24 min' },
    { city: 'Bellevue', distance: '30 min' },
    { city: 'Tacoma', distance: '35 min' },
  ],
} as const

export interface ServiceItem {
  id: string
  index: string
  title: string
  category: string
  summary: string
  description: string
  image: string
  imageCaption: string
  specs: { label: string; value: string }[]
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'heat-pumps',
    index: '01',
    title: 'Heat Pump Installation',
    category: 'All-Season Heating & Cooling',
    summary: 'Expert installation and replacement of high-efficiency cold-climate heat pumps.',
    description:
      'Properly sized inverter heat pumps built for Pacific Northwest winters and hot July afternoons. Variable-speed compressors hold steady indoor temperatures within half a degree while reducing seasonal heating bills.',
    image: '/images/outdoor-unit.jpg',
    imageCaption: 'FIG. 01 / MATTE ANTHRACITE SIDE-DISCHARGE HEAT PUMP INSTALLATION',
    specs: [
      { label: 'Efficiency', value: 'Up to 22 SEER2' },
      { label: 'Cold Weather', value: 'Rated down to 5°F' },
      { label: 'Sound Level', value: 'Whisper-Quiet Inverter' },
      { label: 'Estimates', value: 'Free On-Site Quote' },
    ],
  },
  {
    id: 'air-conditioning',
    index: '02',
    title: 'Air Conditioning',
    category: 'Residential Cooling Systems',
    summary: 'Balanced central A/C and ductless cooling tailored to your floor plan.',
    description:
      'Custom-sized central air conditioning and multi-zone ductless systems engineered to keep upstairs bedrooms as comfortable as the main floor. Clean refrigerant lines, verified airflow, and seamless smart thermostat integration.',
    image: '/images/pnw-home.jpg',
    imageCaption: 'FIG. 02 / BALANCED CLIMATE FOR PACIFIC NORTHWEST HOMES',
    specs: [
      { label: 'Sizing Method', value: 'Manual J Load Check' },
      { label: 'Options', value: 'Central & Ductless A/C' },
      { label: 'Controls', value: 'Smart Thermostat Ready' },
      { label: 'Warranty', value: 'Full Equipment Backing' },
    ],
  },
  {
    id: 'ductwork',
    index: '03',
    title: 'Ductwork & Indoor Air Quality',
    category: 'Airflow, Sealing & Filtration',
    summary: 'Custom ductwork and clean-air solutions to improve indoor air quality.',
    description:
      'Leaky or undersized ducts waste conditioned air and create hot and cold spots. We fabricate and seal precision sheet-metal ductwork, balance room-by-room airflow, and integrate high-MERV filtration for noticeably fresher indoor air.',
    image: '/images/interior-diffuser.jpg',
    imageCaption: 'FIG. 03 / CLEAN LINEAR AIRFLOW & BALANCED INDOOR AIR QUALITY',
    specs: [
      { label: 'Duct Sealing', value: 'Airtight Mastic Sealed' },
      { label: 'Airflow', value: 'Balanced Per Room' },
      { label: 'Air Quality', value: 'MERV-13 & IAQ Options' },
      { label: 'Comfort', value: 'Quiet Draft-Free Delivery' },
    ],
  },
  {
    id: 'repair',
    index: '04',
    title: 'Diagnostics & Repair',
    category: 'Fast, Honest HVAC Service',
    summary: 'Accurate troubleshooting for heat pumps, furnaces, A/C units, and air handlers.',
    description:
      'When your system stops heating or cooling, you need clear answers without sales pressure. We test electrical loads, refrigerant pressures, and airflow to fix the true root cause with transparent pricing before work begins.',
    image: '/images/hvac-diagnostics.jpg',
    imageCaption: 'FIG. 04 / DIGITAL REFRIGERANT DIAGNOSTICS & SERVICE VALVE TESTING',
    specs: [
      { label: 'Brands', value: 'All Major HVAC Brands' },
      { label: 'Diagnostics', value: 'Digital Pressure & Load' },
      { label: 'Pricing', value: 'Upfront Clear Quotes' },
      { label: 'Dispatch', value: 'Local Maple Valley Team' },
    ],
  },
  {
    id: 'maintenance',
    index: '05',
    title: 'Preventative Maintenance',
    category: 'Optimal Performance & Longevity',
    summary: 'Preventative maintenance is key to optimal performance year after year.',
    description:
      'Thorough seasonal tune-ups keep your equipment running at peak efficiency and help prevent costly mid-season breakdowns. We clean coils, inspect electrical components, verify thermostat calibration, and protect your manufacturer warranty.',
    image: '/images/smart-thermostat.jpg',
    imageCaption: 'FIG. 05 / PRECISION CLIMATE CALIBRATION & SEASONAL CARE',
    specs: [
      { label: 'Inspection', value: 'Full Seasonal Tune-Up' },
      { label: 'Protection', value: 'Preserves Warranty' },
      { label: 'Efficiency', value: 'Peak Coil Performance' },
      { label: 'Schedule', value: 'Spring & Fall Visits' },
    ],
  },
]

export interface ReviewItem {
  id: string
  author: string
  badge: string
  serviceTag: string
  quote: string
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'adam-kress',
    author: 'Adam Kress',
    badge: 'Verified Google Review',
    serviceTag: 'A/C Repair',
    quote:
      'Honest pricing and zero pressure to upsell. They fixed our air conditioner quickly and left the work area cleaner than they found it. Five stars all the way! I would definitely use this team again.',
  },
  {
    id: 'connor',
    author: 'Connor',
    badge: 'Google Local Guide',
    serviceTag: 'Heat Pump Service',
    quote:
      'They did an amazing job finding and fixing the problems with our heat pump. Took the time to make sure everything was working correctly. We will make sure to call them again next time we need HVAC work.',
  },
  {
    id: 'tom-neal',
    author: 'Tom Neal',
    badge: 'Verified Google Review',
    serviceTag: 'New A/C Installation',
    quote:
      'Fast, professional and high quality service. Many thanks to Roman and Victor for installing a new AC unit and getting us up and running on the thermostat app. Highly recommend.',
  },
  {
    id: 'tania-brumar',
    author: 'Tania Brumar',
    badge: 'Verified Google Review',
    serviceTag: 'Residential HVAC',
    quote:
      'Finally found an honest and reliable HVAC company. TrueTemp Heating really listens to their customers and delivers top-quality work. From the first call to the final result, everything was perfect.',
  },
  {
    id: 'viktor-olenich',
    author: 'Viktor Olenich',
    badge: 'Verified Google Review',
    serviceTag: 'Motor Repair',
    quote:
      'Great to work with TrueTemp Heating. We had a motor give out recently and the crew was incredibly responsive and easy to work with. They were able to explain the problem and what exactly needed to be done to fix the unit. Huge thanks to Roman.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free On-Site Estimate',
    description:
      'We visit your home to inspect your existing equipment, ductwork, and comfort goals. No pressure and no obligation.',
  },
  {
    step: '02',
    title: 'Clear Written Options',
    description:
      'You receive straightforward system choices with exact sizing, efficiency ratings, and available Washington rebates explained plainly.',
  },
  {
    step: '03',
    title: 'Precision Installation',
    description:
      'Clean copper brazing, leveled condenser pads, tidy line-set covers, and thorough testing from start to finish.',
  },
  {
    step: '04',
    title: 'Walkthrough & Local Support',
    description:
      'We balance airflow, set up your thermostat, answer every question, and stay right here in Maple Valley whenever you need service.',
  },
]
