export interface ServiceAreaProject {
  title: string;
  place: string;
  href: string;
}

export interface ServiceArea {
  slug: string;
  name: string;
  description: string;
  places: string[];
  projects: ServiceAreaProject[];
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: "kent",
    name: "Kent",
    description: "Metal Roof Ltd is based in Broad Oak, Canterbury, and undertakes architectural metal roofing and cladding work across Kent. Its published portfolio includes projects in Chatham, Tunbridge Wells, Rochester and Whitstable.",
    places: ["Canterbury", "Chatham", "Tunbridge Wells", "Rochester", "Whitstable"],
    projects: [
      { title: "Full vertical cladding system", place: "Chatham", href: "/projects/vertical-cladding-chatham/" },
      { title: "Aluminium cladding", place: "Tunbridge Wells", href: "/projects/aluminium-cladding-tunbridge-wells/" },
      { title: "New storey clad in zinc", place: "Rochester", href: "/projects/zinc-clad-storey-rochester/" },
      { title: "Natural zinc to seaside flats", place: "Whitstable", href: "/projects/natural-zinc-whitstable/" },
      { title: "Zinc to Kent house extension", place: "Kent", href: "/projects/zinc-kent-house-extension/" },
    ],
  },
  {
    slug: "sussex",
    name: "Sussex",
    description: "Metal Roof Ltd lists Sussex within its working area. Published project references include roofing and cladding work in Horsham, Eastbourne, Chailey, Blackboys, Polegate, Hadlow Down and Lewes.",
    places: ["Horsham", "Eastbourne", "Chailey", "Blackboys", "Polegate", "Hadlow Down", "Lewes"],
    projects: [
      { title: "Rheinzink eco lodges", place: "Horsham", href: "/projects/rheinzink-eco-lodges-horsham/" },
      { title: "Zinc roof on compact house", place: "Eastbourne", href: "/projects/compact-zinc-roof-eastbourne/" },
      { title: "VM Anthra zinc to house", place: "Chailey", href: "/projects/anthra-zinc-chailey/" },
      { title: "VM Anthra zinc to house and garage", place: "Blackboys", href: "/projects/anthra-zinc-blackboys/" },
      { title: "Coppice House zinc extension", place: "Polegate", href: "/projects/coppice-house-polegate/" },
      { title: "Large zinc roof to new-build", place: "Hadlow Down", href: "/projects/little-england-farm-hadlow-down/" },
      { title: "Viper's Wharf zinc cladding", place: "Lewes", href: "/projects/vipers-wharf-lewes/" },
      { title: "Bronze-finish copper cladding", place: "Sussex", href: "/projects/bronze-copper-sussex-house/" },
    ],
  },
  {
    slug: "surrey",
    name: "Surrey",
    description: "Surrey is included in Metal Roof Ltd's stated service area. The company does not currently list a specific Surrey project in the portfolio shown on this website. Enquiries can establish the location, scope and suitability of a project.",
    places: ["Surrey"],
    projects: [],
  },
  {
    slug: "london",
    name: "London",
    description: "Metal Roof Ltd states that it undertakes work in parts of London. Its published portfolio includes zinc roofing and cladding references in London, including a Sinewave cladding project in Hackney.",
    places: ["London", "Hackney"],
    projects: [
      { title: "elZinc Rainbow Brown roofing and cladding", place: "London", href: "/projects/elzinc-rainbow-brown/" },
      { title: "VM Zinc Sinewave cladding", place: "Hackney", href: "/projects/vm-zinc-sinewave-cladding/" },
    ],
  },
];
