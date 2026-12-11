// Wszystkie dane firmy w jednym miejscu. Komponenty biorą treść stąd.
// Źródło: obecna strona gorekrestauro.pl. Niczego nie dopisujemy od siebie.

export const site = {
  demo: true, // wersja koncepcyjna → noindex, nofollow
  name: 'Gorek Restauro',
  fullName: 'Gorek Restauro – Pracownia konserwacji i restauracji dzieł sztuki',
  legalName: 'Gorek Restauro Spółka Komandytowo-Akcyjna',
  tagline: 'Pracownia konserwacji i restauracji dzieł sztuki',
  description:
    'Pracownia konserwacji i restauracji dzieł sztuki z Warszawy, działająca od 1996 roku. Projekty, badania i kompleksowa konserwacja obiektów sakralnych i świeckich.',
  founded: 1996,
  founders: ['Przemysław Gorek', 'Monika Karwowska-Gorek'],

  address: {
    street: 'ul. Ruskowy Bród 79A',
    postalCode: '03-289',
    city: 'Warszawa',
  },
  phones: ['695 747 396', '601 515 529', '607 079 557'],
  email: 'gorekrestauro@gorekrestauro.pl',
  registry: {
    nip: '5242912629',
    regon: '387963299',
    krs: '0000962418',
  },

  // Formularz: pusty klucz = tryb demo (nic nie wysyła).
  web3formsKey: '',

  // Informacja o koncepcji
  concept: {
    text: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona Gorek Restauro.',
    linkLabel: 'witrynownia.com',
    href: 'https://witrynownia.com',
  },
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
)}`;

export const facts = [
  { big: '1996', text: 'od tego roku pracujemy przy zabytkach' },
  { big: 'ASP', text: 'założyciele są absolwentami Wydziału Konserwacji ASP w Warszawie' },
  { big: 'PL', text: 'projekty sakralne i świeckie w całej Polsce' },
  { big: '24', text: 'specjalizacje konserwatorskie' },
];

export const team = [
  'dyplomowani konserwatorzy dzieł sztuki',
  'doświadczeni rzemieślnicy',
  'eksperci z historii sztuki, archeologii i geologii',
  'architekci',
  'inżynierowie budownictwa i budowlańcy',
];

export const services = {
  research: {
    title: 'Projekty i badania',
    items: [
      'Projekty konserwatorskie',
      'Badania architektoniczne',
      'Badania konserwatorskie',
      'Badania historyczne',
    ],
  },
  conservation: {
    title: 'Kompleksowa konserwacja',
    items: [
      'Architektura drewniana',
      'Architektura murowana',
      'Wnętrza zabytkowe',
      'Malarstwo ścienne',
      'Malarstwo sztalugowe',
      'Rzeźby polichromowane drewniane',
      'Obiekty kamienne',
      'Elementy metalowe',
      'Obiekty na papierze i pergaminie',
    ],
  },
  publishing: {
    title: 'Wydawnictwo',
    text: 'Przygotowujemy albumy i foldery, które promują prace konserwatorskie i same zabytki.',
  },
};

// 24 kategorie realizacji z obecnej strony, pogrupowane w 6 grup.
export const groups = [
  {
    id: 'architektura',
    name: 'Architektura i elewacje',
    categories: ['Zabytkowe elewacje', 'Architektura drewna', 'Stolarka okienna i drzwiowa'],
  },
  {
    id: 'wnetrza',
    name: 'Wnętrza, polichromie i ołtarze',
    categories: [
      'Konserwacja i rewitalizacja zabytkowych wnętrz',
      'Malowidła ścienne',
      'Polichromowane i złocone ołtarze',
      'Witraże',
      'Meble',
      'Projekty oświetlenia zabytkowych wnętrz',
    ],
  },
  {
    id: 'rzezba',
    name: 'Rzeźba, metal i ceramika',
    categories: ['Kamień i rzeźba kamienna', 'Rzeźba drewniana', 'Metal', 'Ceramika'],
  },
  {
    id: 'malarstwo',
    name: 'Malarstwo',
    categories: ['Malarstwo tablicowe', 'Obrazy na płótnie'],
  },
  {
    id: 'papier',
    name: 'Papier, pergamin i tekstylia',
    categories: [
      'Rękopisy, dokumenty, grafiki, mapy, księgi',
      'Pergamin, pieczęcie',
      'Fotografie, pastele, oleodruki',
      'Tekstylia',
    ],
  },
  {
    id: 'projekty',
    name: 'Projekty, badania i ekspozycje',
    categories: [
      'Projekty konserwatorskie',
      'Badania konserwatorskie',
      'Badania architektoniczne',
      'Muzea i ekspozycje',
      'Wizualizacje',
    ],
  },
] as const;

export type GroupId = (typeof groups)[number]['id'];

// Wybrane realizacje – prawdziwe tytuły z obecnej strony.
// place: miejscowość (wersalikami w podpisie), object: obiekt (kursywą), detail: dopisek.
export const works: {
  place: string;
  object: string;
  detail?: string;
  category: string;
  group: GroupId;
  photo?: string;
  featured: boolean;
  geo?: [number, number]; // [szer., dług.] – tylko dla miejscowości jednoznacznych
}[] = [
  {
    place: 'Gdańsk',
    object: 'Wieża kościoła św. Jana',
    category: 'Zabytkowe elewacje',
    group: 'architektura',
    photo: 'gdansk-wieza.jpg',
    geo: [54.35, 18.65],
    featured: true,
  },
  {
    place: 'Wrocław',
    object: 'Kościół pw. św. Elżbiety',
    detail: 'Sakramentarium, 1455 r.',
    category: 'Kamień i rzeźba kamienna',
    group: 'rzezba',
    photo: 'wroclaw-sakramentarium.jpg',
    geo: [51.11, 17.03],
    featured: true,
  },
  {
    place: 'Gościkowo-Paradyż',
    object: 'Kościół pw. Wniebowzięcia NMP i św. Marcina z Tours',
    detail: 'Ołtarz główny',
    category: 'Polichromowane i złocone ołtarze',
    group: 'wnetrza',
    photo: 'goscikowo-oltarz.jpg',
    geo: [52.29, 15.47],
    featured: true,
  },
  {
    place: 'Kołobrzeg',
    object: 'Ratusz staromiejski',
    category: 'Zabytkowe elewacje',
    group: 'architektura',
    photo: 'kolobrzeg-ratusz.jpg',
    geo: [54.18, 15.58],
    featured: true,
  },
  {
    place: 'Tykocin',
    object: 'Kościół Trójcy Przenajświętszej',
    detail: 'Brama zachodnia z rzeźbami czterech Ewangelistów autorstwa J.Ch. Redlera',
    category: 'Kamień i rzeźba kamienna',
    group: 'rzezba',
    photo: 'tykocin-brama.jpg',
    geo: [53.2, 22.78],
    featured: true,
  },
  {
    place: 'Międzyrzecz',
    object: 'Kościół pw. św. Jana Chrzciciela',
    detail: 'Polichromie prezbiterium',
    category: 'Malowidła ścienne',
    group: 'wnetrza',
    photo: 'miedzyrzecz-polichromie.jpg',
    geo: [52.44, 15.58],
    featured: true,
  },
  {
    place: 'Rożental',
    object: 'Kościół pw. św. Wawrzyńca',
    detail: 'Ołtarz główny, ok. 1763 r.',
    category: 'Polichromowane i złocone ołtarze',
    group: 'wnetrza',
    photo: 'rozental-oltarz.jpg',
    featured: true,
  },
  {
    place: 'Litwa · Czarny Bór',
    object: 'Dom Józefa Mackiewicza',
    category: 'Architektura drewna',
    group: 'architektura',
    photo: 'czarny-bor.jpg',
    geo: [54.62, 25.42],
    featured: true,
  },
  {
    place: 'Kalisz',
    object: 'Kościół pojezuicki pw. św. Wojciecha i św. Stanisława',
    category: 'Zabytkowe elewacje',
    group: 'architektura',
    geo: [51.76, 18.09],
    featured: false,
  },
  {
    place: 'Krąg',
    object: 'Kościół pw. Zwiastowania NMP',
    category: 'Zabytkowe elewacje',
    group: 'architektura',
    featured: false,
  },
  {
    place: 'Jamno',
    object: 'Kościół filialny MB Różańcowej',
    category: 'Konserwacja i rewitalizacja zabytkowych wnętrz',
    group: 'wnetrza',
    featured: false,
  },
];

export const publications = [
  { title: 'Album Domus Ecclesiae', kind: 'Album', photo: 'okladka-domus-ecclesiae.jpg' },
  {
    title: 'Katalog wystawy Muzeum Diecezjalnego w Łomży',
    kind: 'Katalog wystawy',
    photo: 'okladka-lomza.jpg',
  },
  { title: 'Album Kosieczyn', kind: 'Album', photo: 'okladka-kosieczyn.jpg' },
];

export const audiences = [
  {
    title: 'Parafie i diecezje',
    text: 'Kościoły, ołtarze, polichromie i wyposażenie świątyń – od badań i projektu po konserwację.',
  },
  {
    title: 'Muzea i instytucje kultury',
    text: 'Konserwacja zbiorów – od malarstwa i rzeźby po papier, pergamin i tekstylia – oraz ekspozycje.',
  },
  {
    title: 'Samorządy',
    text: 'Zabytkowe ratusze, elewacje i obiekty świeckie, wraz z dokumentacją i badaniami.',
  },
  {
    title: 'Właściciele zabytków',
    text: 'Architektura drewniana i murowana, wnętrza, stolarka – opieka nad obiektem w całości.',
  },
];
