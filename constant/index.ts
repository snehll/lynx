export type Category = {
  title: string;
  group: "parts" | "brokerage";
  brands: string;
  img: string;
};

export const categories: Category[] = [
  {
    title: "Gas Turbine Spare Parts",
    group: "parts",
    brands: "GE • Siemens • Mitsubishi • Ansaldo",
    img: "/images/products/gas-turbine-spare-parts.svg",
  },
  {
    title: "Steam Turbine Spare Parts",
    group: "parts",
    brands: "Siemens • Alstom • GE • MAN",
    img: "/images/products/steam-turbine-spare-parts.svg",
  },
  {
    title: "Generator Spare Parts",
    group: "parts",
    brands: "ABB • Leroy Somer • Brush",
    img: "/images/products/generator-spare-parts.svg",
  },
  {
    title: "Compressor Spare Parts",
    group: "parts",
    brands: "Siemens • GE • Solar • Atlas Copco",
    img: "/images/products/compressor-spare-parts.svg",
  },
  {
    title: "Pump and Valve Spare Parts",
    group: "parts",
    brands: "KSB • Flowserve • Sulzer",
    img: "/images/products/pump-valve-spare-parts.svg",
  },
  {
    title: "Industrial Control System Components",
    group: "parts",
    brands: "Siemens • ABB • Honeywell",
    img: "/images/products/control-system-components.svg",
  },
  {
    title: "Adaptive Mixer",
    group: "brokerage",
    brands: "Industrial Grade • High Efficiency",
    img: "/adaptivemixer.webp",
  },
  {
    title: "Hydro Ejectors",
    group: "brokerage",
    brands: "Constant Performance • Durable",
    img: "/hydro-ejectors.webp",
  },
  {
    title: "Jet Mixers",
    group: "brokerage",
    brands: "Advanced Mixing • Low Maintenance",
    img: "/jet-mixers.webp",
  },
  {
    title: "Mixing Accessories",
    group: "parts",
    brands: "OEM Parts • Extended Life",
    img: "/mixing-accessories.webp",
  },
  {
    title: "Single Speed Mixer",
    group: "brokerage",
    brands: "Reliable Logic • Standard Operation",
    img: "/single-speed-mixer.webp",
  },
];