export interface MetalRoofProject {
  slug: string;
  title: string;
  location: string;
  category: "Zinc" | "Aluminium" | "Cladding";
  material: string;
  image: string;
  imageAlt: string;
  sourceUrl: string;
  summary: string;
}

export const projects: MetalRoofProject[] = [
  {
    slug: "vertical-cladding-chatham",
    title: "Full Vertical Cladding System on New Apartment Block",
    location: "Chatham",
    category: "Cladding",
    material: "Cladding system",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2026/06/HallwoodHouse-externals-16-scaled.jpg",
    imageAlt: "Exterior view of the apartment block in Chatham featured in the Metal Roof Ltd portfolio",
    sourceUrl: "https://metalroof.ltd.uk/news/full-vertical-cladding-system-on-new-apartment-block-chatham",
    summary: "A vertical cladding project on a new apartment block. The published portfolio listing identifies the project in Chatham.",
  },
  {
    slug: "aluminium-cladding-tunbridge-wells",
    title: "Aluminium Cladding in Tunbridge Wells",
    location: "Tunbridge Wells, Kent",
    category: "Aluminium",
    material: "Aluminium",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2024/10/TWWind_top.jpg",
    imageAlt: "Aluminium cladding project in Tunbridge Wells shown in the Metal Roof Ltd portfolio",
    sourceUrl: "https://metalroof.ltd.uk/news/aluminium-cladding-in-tunbridge-wells-kent",
    summary: "An aluminium cladding project listed by Metal Roof Ltd in Tunbridge Wells, Kent.",
  },
  {
    slug: "rheinzink-eco-lodges-horsham",
    title: "Rheinzink Eco Lodges at Horsham Hotel",
    location: "Horsham",
    category: "Zinc",
    material: "Rheinzink",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2024/07/HorEco_lge.jpg",
    imageAlt: "Rheinzink eco lodges at a hotel in Horsham",
    sourceUrl: "https://metalroof.ltd.uk/news/rheinzink-eco-lodges-at-horsham-hotel",
    summary: "A hotel eco-lodge project featuring Rheinzink, as identified in the company's published project title.",
  },
  {
    slug: "compact-zinc-roof-eastbourne",
    title: "Zinc Roof on Compact House",
    location: "Eastbourne",
    category: "Zinc",
    material: "Zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2024/06/EChis_5.jpg",
    imageAlt: "Compact house with zinc roofing in Eastbourne",
    sourceUrl: "https://metalroof.ltd.uk/featured/small-zinc-roof-in-eastbourne",
    summary: "A compact house roofing project in Eastbourne, listed by Metal Roof Ltd as a zinc roof.",
  },
  {
    slug: "zinc-clad-storey-rochester",
    title: "New Storey Clad in Zinc",
    location: "Rochester, Kent",
    category: "Zinc",
    material: "Zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2023/04/Bole_7-e1682606555895.jpg",
    imageAlt: "Zinc cladding on a new storey in Rochester, Kent",
    sourceUrl: "https://metalroof.ltd.uk/news/rochester-kent-new-storey-clad-in-zinc",
    summary: "A new-storey project in Rochester, Kent, described in the published portfolio as zinc cladding.",
  },
  {
    slug: "anthra-zinc-chailey",
    title: "VM Anthra Zinc to House",
    location: "Chailey, Sussex",
    category: "Zinc",
    material: "VM Anthra zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2022/05/Bin_lge.jpg",
    imageAlt: "VM Anthra zinc roofing and cladding at a house in Chailey, Sussex",
    sourceUrl: "https://metalroof.ltd.uk/news/vm-anthra-zinc-to-chailey-sussex-house",
    summary: "A house project in Chailey, Sussex, identified by Metal Roof Ltd as VM Anthra zinc.",
  },
  {
    slug: "anthra-zinc-blackboys",
    title: "VM Anthra Zinc to New House and Garage",
    location: "Blackboys, East Sussex",
    category: "Zinc",
    material: "VM Anthra zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2022/04/Bla_lge.jpg",
    imageAlt: "VM Anthra zinc project at a new house and garage in Blackboys, East Sussex",
    sourceUrl: "https://metalroof.ltd.uk/news/new-house-garage-in-blackboys-east-sussex",
    summary: "A new house and garage project in Blackboys, East Sussex, listed as VM Anthra zinc.",
  },
  {
    slug: "natural-zinc-whitstable",
    title: "Natural Zinc to Seaside Flats",
    location: "Whitstable, Kent",
    category: "Zinc",
    material: "Natural zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2020/07/WhitsSS_lge.jpg",
    imageAlt: "Natural zinc project at seaside flats in Whitstable, Kent",
    sourceUrl: "https://metalroof.ltd.uk/news/natural-zinc-to-whitstable",
    summary: "A seaside flats project in Whitstable, Kent, identified in the portfolio as natural zinc.",
  },
  {
    slug: "elzinc-rainbow-brown",
    title: "elZinc Rainbow Brown",
    location: "Project location not stated in the portfolio listing",
    category: "Zinc",
    material: "elZinc Rainbow Brown",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2018/10/Thirl_lge-scaled.jpg",
    imageAlt: "elZinc Rainbow Brown project image from the Metal Roof Ltd portfolio",
    sourceUrl: "https://metalroof.ltd.uk/featured/elzinc-rainbow-brown-zinc",
    summary: "A project featuring elZinc Rainbow Brown. The homepage portfolio listing does not state its location.",
  },
  {
    slug: "vm-zinc-sinewave-cladding",
    title: "VM Zinc Sinewave Cladding",
    location: "Project location not stated in the portfolio listing",
    category: "Zinc",
    material: "VM Zinc",
    image: "https://metalroof.ltd.uk/wp-content/uploads/2017/04/Elsd_lge.jpg",
    imageAlt: "VM Zinc Sinewave cladding project image from the Metal Roof Ltd portfolio",
    sourceUrl: "https://metalroof.ltd.uk/news/vm-zinc-sinewave-cladding",
    summary: "A cladding project identified in the published portfolio as VM Zinc Sinewave. The listing does not state its location.",
  },
];
