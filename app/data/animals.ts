export interface Animal {
  id: string;
  name: string;
  nameEn: string;
  count: number;
  year: number;
  icon: string;
  description?: string;
}

export const animals: Animal[] = [
  {
    id: "poulets",
    name: "Poulets",
    nameEn: "Chickens",
    count: 687126000,
    year: 2023,
    icon: "🐔",
    description: "poulets ont été abattus en France en 2023",
  },
  {
    id: "canards",
    name: "Canards",
    nameEn: "Ducks",
    count: 39735000,
    year: 2023,
    icon: "🦆",
    description: "canards (gras et à rôtir) ont été abattus en France en 2023",
  },
  {
    id: "dindes",
    name: "Dindes",
    nameEn: "Turkeys",
    count: 30819000,
    year: 2023,
    icon: "🦃",
    description: "dindes et dindons ont été abattus en France en 2023",
  },
  {
    id: "cailles",
    name: "Cailles",
    nameEn: "Quails",
    count: 18001000,
    year: 2023,
    icon: "🐦",
    description: "cailles d'élevage ont été abattues en France en 2023",
  },
  {
    id: "poules",
    name: "Poules pondeuses",
    nameEn: "Laying hens",
    count: 40587000,
    year: 2023,
    icon: "🐓",
    description: "poules pondeuses et coqs de reproduction ont été abattus en France en 2023",
  },
  {
    id: "lapins",
    name: "Lapins",
    nameEn: "Rabbits",
    count: 15309000,
    year: 2022,
    icon: "🐰",
    description: "lapins ont été abattus en France en 2022",
  },
  {
    id: "pintades",
    name: "Pintades",
    nameEn: "Guinea fowls",
    count: 18181000,
    year: 2023,
    icon: "🐔",
    description: "pintades ont été abattues en France en 2023",
  },
  {
    id: "cochons",
    name: "Cochons",
    nameEn: "Pigs",
    count: 22228941,
    year: 2023,
    icon: "🐷",
    description: "cochons ont été abattus en France en 2023",
  },
  {
    id: "ovins",
    name: "Ovins",
    nameEn: "Sheep",
    count: 5577790,
    year: 2022,
    icon: "🐑",
    description: "ovins ont été abattus en France en 2022",
  },
  {
    id: "bovins",
    name: "Bovins",
    nameEn: "Cattle",
    count: 3976147,
    year: 2022,
    icon: "🐄",
    description: "bovins ont été abattus en France en 2022",
  },
];

export const totalCount = 1063450436;
export const totalTerrestrialCount = 882828164;


