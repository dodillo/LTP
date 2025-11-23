export type Petal = {
  size: number
  top: string
  left: string
  opacity: number
  blur: string
  hue: string
  duration: number
}

export type Stat = {
  label: string
  value: string
}

export type GreenhouseLayer = {
  title: string
  description: string
  badge: string
}

export type ScentPairing = {
  ritual: string
  scent: string
  texture: string
  blooms: string[]
  tone: string
}

export type TimelineEntry = {
  year: string
  title: string
  copy: string
}

export type TeamMember = {
  role: string
  name: string
  specialty: string
  mantra: string
}

export const nebulaPetals: Petal[] = [
  { size: 280, top: "-8%", left: "5%", opacity: 0.65, blur: "120px", hue: "#5fe1ff", duration: 18 },
  { size: 360, top: "25%", left: "70%", opacity: 0.45, blur: "150px", hue: "#ffb8e8", duration: 22 },
  { size: 220, top: "65%", left: "12%", opacity: 0.5, blur: "90px", hue: "#4df2c0", duration: 16 },
  { size: 320, top: "78%", left: "68%", opacity: 0.4, blur: "140px", hue: "#fdd06f", duration: 20 },
]

export const atelierStats: Stat[] = [
  { label: "Tiges referencees dans notre bibliotheque vivante", value: "1 640" },
  { label: "Installations immersives par an", value: "320" },
  { label: "Villes desservies Kenitra et Rabat", value: "2" },
  { label: "Artisans, botanistes et parfumeurs", value: "26" },
]

export const greenhouseLayers: GreenhouseLayer[] = [
  {
    title: "Nebuleuse Turquoise",
    description:
      "Petales luminescents, brumisation fine et eclairage programmable pour reveiller les roses en douceur.",
    badge: "Lumiere",
  },
  {
    title: "Laboratoire des tiges",
    description:
      "Rituels d hydratation, bains mineraux et tests de pigments pour garder les pivoines radieuses.",
    badge: "Science",
  },
  {
    title: "Salon des histoires",
    description:
      "Vos musiques et souvenirs deviennent palettes, textures et accords parfum pour un cadeau signe Maroc.",
    badge: "Signature",
  },
]

export const scentPairings: ScentPairing[] = [
  {
    ritual: "Magnolia Nuit",
    scent: "Brume froide de magnolia et musc clair",
    texture: "Petales presses flottant dans un verre fume",
    blooms: ["Magnolia", "Gardenia", "Paperwhites"],
    tone: "#9cd3ff",
  },
  {
    ritual: "Ember Solaire",
    scent: "Zeste de neroli et miel de safran",
    texture: "Armure de rose doree a la main et ruban velours",
    blooms: ["Roses ambrees", "Cymbidium", "Souci"],
    tone: "#ffba6b",
  },
  {
    ritual: "Maree Jade",
    scent: "Iris marin et menthe fraiche",
    texture: "Nuages d eucalyptus suspendus et miroirs d eau",
    blooms: ["Delphinium", "Chardon bleu", "Succulentes"],
    tone: "#60f0c7",
  },
]

export const craftTimeline: TimelineEntry[] = [
  {
    year: "2009",
    title: "Atelier Kenitra",
    copy: "Ouverture du premier atelier rive Sebou avec chambres froides artisanales et palettes turquoise.",
  },
  {
    year: "2015",
    title: "Salon Rabat Agdal",
    copy: "Extension a Rabat pour mariages et receptions de la capitale, conciergerie 7j/7.",
  },
  {
    year: "2021",
    title: "Ferme partenaires",
    copy: "Accords avec cultivateurs marocains pour roses, pivoines et eucalyptus en circuit controle.",
  },
  {
    year: "2025",
    title: "Scenes turquoise",
    copy: "Mise en scene immersive sur Kenitra et Rabat, lumiere, parfum et musique calibres sur mesure.",
  },
]

export const teamGallery: TeamMember[] = [
  {
    role: "Directrice artistique",
    name: "Salma Derraz",
    specialty: "Scenographie florale pour mariages et hotels",
    mantra: "Chaque petale doit raconter votre lieu.",
  },
  {
    role: "Botaniste principal",
    name: "Yassine El Idrissi",
    specialty: "Hydratation, conservation et sourcing marocain",
    mantra: "On ecoute les tiges avant de composer.",
  },
  {
    role: "Compositeur sensoriel",
    name: "Nora Lamrani",
    specialty: "Parfums, musique et rituel de remise",
    mantra: "Offrir doit ressembler a entrer en serre.",
  },
]

export const highlightBands = ["Plan de serre", "Contes parfumes", "Chronologie des vignes", "Gardiens du jardin"]
