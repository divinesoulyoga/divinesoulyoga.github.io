// Static content source, from the divinesoulyoga.nl crawl (8 Dec 2026), its BookRetreats and Retreat Guru
// listings and its press page. Only the repositories import this file; swap it for a CMS client later.
import type {
  ArrivalRoute,
  Chapter,
  ImageAsset,
  Hours,
  Location,
  NavCard,
  RetreatDate,
  RetreatProgramme,
  Row,
  SiteInfo,
  VideoItem,
} from "@/types/domain";

const EVERSPORTS = "https://www.eversports.nl/widget/w/9_MEIP";

export const site: SiteInfo = {
  name: "Divine Soul Yoga",
  email: "info@divinesoulyoga.nl",
  phone: "+31 6 40106426", // client to confirm: a second number also appears on the live site
  bookingUrl: EVERSPORTS,
  mainAction: { label: "Book a retreat", href: "/#retreats" },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/thedivinesoulyoga.nl/" },
    { label: "Facebook", href: "https://www.facebook.com/thedivinesoulyoga.nl" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UClj_k0MgjD9kRbC24wWlVlg" },
  ],
  nav: [
    { label: "Retreats", href: "/#retreats" },
    { label: "Classes", href: "/#classes" },
    { label: "Teachers", href: "/#teachers" },
    { label: "Films", href: "/#films" },
    { label: "Getting here", href: "/getting-here" },
  ],
};

export const programmes: RetreatProgramme[] = [
  {
    slug: "yogvipassana",
    name: "YogVipassana",
    days: 4,
    priceFrom: { amount: 299, currency: "EUR" },
    bookingUrl: `${EVERSPORTS}?event=614348&type=retreat`,
    word: "vipassanā",
    meaning: "To see things as they really are",
    pillars: ["Concentration", "Wisdom", "Insight"],
    note: "In noble silence · 8 guests at most",
  },
  {
    slug: "3-days-of-bliss",
    name: "3 Days of Bliss",
    days: 3,
    priceFrom: { amount: 249, currency: "EUR" },
    bookingUrl: EVERSPORTS,
    word: "ānanda",
    meaning: "A meditation rooted in love",
    pillars: ["Meditation", "Asana", "Healing", "Laughter"],
    note: "A weekend in nature",
  },
];

export const retreatDates: RetreatDate[] = [
  { programmeSlug: "yogvipassana", start: "2026-12-10", end: "2026-12-13" },
  { programmeSlug: "yogvipassana", start: "2026-12-17", end: "2026-12-20" },
  { programmeSlug: "yogvipassana", start: "2027-01-07", end: "2027-01-10" },
  { programmeSlug: "3-days-of-bliss", start: "2027-01-15", end: "2027-01-17" },
  { programmeSlug: "3-days-of-bliss", start: "2027-01-29", end: "2027-01-31" },
  { programmeSlug: "3-days-of-bliss", start: "2027-02-05", end: "2027-02-07" },
  { programmeSlug: "yogvipassana", start: "2027-02-11", end: "2027-02-14" },
  { programmeSlug: "yogvipassana", start: "2027-02-18", end: "2027-02-21" },
  { programmeSlug: "3-days-of-bliss", start: "2027-02-26", end: "2027-02-28" },
  { programmeSlug: "3-days-of-bliss", start: "2027-03-05", end: "2027-03-07" },
  { programmeSlug: "yogvipassana", start: "2027-03-18", end: "2027-03-21" },
  { programmeSlug: "3-days-of-bliss", start: "2027-03-26", end: "2027-03-28" },
];

/**
 * The retreat cards' photographs, by programme, in the order its dates run: YogVipassana is the silent practice
 * indoors (the hall, people sitting), 3 Days of Bliss the garden and the farmhouse outside.
 */
export const retreatCardPhotos: Record<string, ImageAsset[]> = {
  yogvipassana: [
    { src: "/images/chapter-sit.webp", alt: "A group meditating in front of tall windows", width: 1200, height: 600 },
    { src: "/images/retreats-group.webp", alt: "Guests meditating on mats in the hall", width: 1008, height: 756 },
    { src: "/images/intro-hall.webp", alt: "The yoga hall laid with mats and cushions", width: 1200, height: 675 },
    { src: "/images/intro-practice-space.webp", alt: "Mats and blocks facing the garden doors", width: 1024, height: 576 },
    { src: "/images/chapter-hall.webp", alt: "The hall with its fireplace, ready for practice", width: 1200, height: 675 },
  ],
  "3-days-of-bliss": [
    { src: "/images/intro-garden-path.webp", alt: "A garden path leading to the thatched farmhouse", width: 1600, height: 1067 },
    { src: "/images/intro-farmhouse.webp", alt: "The thatched farmhouse across the garden", width: 1596, height: 1064 },
    { src: "/images/stay-patio.webp", alt: "Deck chairs on the lawn under old trees", width: 1600, height: 1067 },
    { src: "/images/stay-terrace.webp", alt: "The terrace and the lawn beyond", width: 1600, height: 1067 },
    { src: "/images/ways-retreats.webp", alt: "The farmhouse garden in summer", width: 1600, height: 1135 },
    { src: "/images/stay-forest-path.webp", alt: "A forest lane beside the farmhouse", width: 1000, height: 666 },
  ],
};


export const classTimes: Row[] = [
  { name: "Morning class", detail: "Yoga and meditation", value: "07:00–08:30", kicker: "At sunrise", icon: "sunrise" },
  { name: "Evening class", detail: "Yoga and meditation", value: "18:00–19:30", kicker: "At dusk", icon: "sunset" },
  { name: "Weekend workshop", detail: "Two mornings", value: "07:30–11:30", kicker: "Every weekend", icon: "mountain" },
  { name: "Yoga therapy", detail: "Dr. Amit Khanna", value: "On request", kicker: "One to one", icon: "lotus" },
];

export const classTypes = ["Yoga", "Meditation", "Yin", "Hatha Flow", "Pranayama", "Sound healing", "Vinyasa"];

export const classPrices: Row[] = [
  { name: "Single class", detail: "Any studio class", value: "from €10", kicker: "Drop in", icon: "mat" },
  { name: "7 classes", detail: "Valid 45 days", value: "€20", kicker: "A week of practice", icon: "chakras" },
  { name: "30 classes", detail: "Valid 3 months", value: "€59", kicker: "A season of practice", icon: "moon" },
  { name: "Healing session", detail: "Reiki or frequency", value: "€25", kicker: "Energy work", icon: "spiral" },
];

export const retreatCentre: Location = {
  name: "Retreat centre",
  street: "Vuursche Dreef 48",
  postcode: "3739 KV",
  town: "Hollandsche Rading",
  mapsUrl: "https://www.openstreetmap.org/search?query=Vuursche%20Dreef%2048%20Hollandsche%20Rading",
};

/**
 * The walk from Hollandsche Rading station to the retreat centre: the footpath from OpenStreetMap's foot router
 * (routing.openstreetmap.de, 419 m to the gate on Vuursche Dreef), then the drive to the house, which is not mapped
 * and is drawn straight until the client confirms it.
 */
export const arrivalRoute: ArrivalRoute = {
  from: "Hollandsche Rading station",
  to: "Divine Soul Yoga, Vuursche Dreef 48",
  start: [5.179328, 52.178156],
  end: [5.185099, 52.176643],
  distanceM: 550,
  minutes: 7,
  path: [
    [5.179328, 52.178156], [5.179385, 52.178152], [5.179517, 52.178144], [5.179584, 52.178141], [5.179701, 52.178134],
    [5.179839, 52.178126], [5.18036, 52.1781], [5.180575, 52.178089], [5.18057, 52.178057], [5.180755, 52.178049],
    [5.181452, 52.178017], [5.181806, 52.177997], [5.181913, 52.177999], [5.182256, 52.177977], [5.182764, 52.177955],
    [5.182949, 52.17794], [5.18297, 52.177977], [5.184066, 52.177926], [5.184791, 52.177884], [5.185337, 52.177843],
  ],
  drive: [[5.185337, 52.177843], [5.185099, 52.176643]],
};

export const studio: Location = {
  name: "Amsterdam studio",
  street: "Bernissestraat 12B",
  postcode: "1079 ZW",
  town: "Amsterdam",
  mapsUrl: "https://www.openstreetmap.org/search?query=Bernissestraat%2012B%20Amsterdam",
};

export const sessionHours: Hours[] = [
  { days: "Mon to Fri", dataDays: "mon-fri", time: "07:00–12:30" },
  { days: "Sat and Sun", dataDays: "sat,sun", time: "07:30–14:30" },
];

export const chapters: Chapter[] = [
  {
    title: "Arrive in the woods",
    text: "The farmhouse sits on Vuursche Dreef in the forest of Hollandsche Rading. Parking is included.",
    image: { src: "/images/chapter-arrive.webp", alt: "Gravel drive and garden house among tall trees", width: 1000, height: 666 },
  },
  {
    title: "Practise in the hall",
    text: "Mats, cushions and blocks wait in a hall with a fireplace and garden windows. Yoga and pranayama every day.",
    image: { src: "/images/chapter-hall.webp", alt: "Empty yoga hall with mats, cushions and a fireplace", width: 1200, height: 675 },
  },
  {
    title: "Sit with the group",
    text: "Vipassana is practised in silence, with a teacher guiding every sit. Beginners are welcome.",
    image: { src: "/images/chapter-sit.webp", alt: "A group meditating on cushions in front of tall windows", width: 1200, height: 600 },
  },
  {
    title: "Sleep at the house",
    text: "Shared rooms, or a private room from €549. Breakfast is included in 3 Days of Bliss; lunch and dinner are not.",
    image: { src: "/images/chapter-stay.webp", alt: "A guest room with a double bed and garden window", width: 1600, height: 1067 },
  },
];

export const founderPortrait: ImageAsset = {
  src: "/images/founder.webp",
  alt: "Dr. Deepak Mittal, hands together in greeting",
  width: 984,
  height: 1101,
};

export const navCards: NavCard[] = [
  { title: "YogVipassana", line: "4 days, from €299", href: "/#retreats", image: { src: "/images/retreats-group.webp", alt: "Retreat guests meditating in the hall", width: 1008, height: 756 } },
  { title: "3 Days of Bliss", line: "3 days, from €249", href: "/#retreats", image: { src: "/images/visit-farmhouse.webp", alt: "The thatched farmhouse across the lawn", width: 1596, height: 1064 } },
  { title: "The farmhouse", line: "Rooms, hall and garden", href: "/#stay", image: { src: "/images/chapter-stay.webp", alt: "A guest room at the farmhouse", width: 1600, height: 1067 } },
];

export const videos: VideoItem[] = [
  { youtubeId: "RYMAkz8WUUI", title: "Discover the Divine Power with Dr. Deepak Mittal", placement: "founder" },
  { youtubeId: "4zZE7uCMCXg", title: "Activate the chakras of your body", placement: "films" },
  { youtubeId: "ckNbNhjkyfk", title: "International Yoga Day in Amsterdam", placement: "films" },
];
