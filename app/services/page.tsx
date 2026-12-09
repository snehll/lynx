import {
  Wrench,
  Handshake,
  Plane,
  Ship,
  PackageSearch,
  FileCheck,
  Globe,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata = {
  title: { absolute: "Commercial Brokerage & Spare Parts Services | Lynx" },
  description:
    "Supplier sourcing, eligible spare parts supply and permitted third-party coordination.",
};

const services = [
  {
    icon: Wrench,
    title: "Heavy Equipment & Machinery Spare Parts Trading",
    desc: "Supply of eligible spare parts and components within the scope of our commercial licence.",
  },
  {
    icon: Handshake,
    title: "Commercial Brokerage",
    desc: "Facilitation of commercial transactions between buyers and suppliers of industrial equipment and related products.",
  },
  {
    icon: Plane,
    title: "Third-Party Transportation Coordination",
    desc: "Fast delivery for urgent needs",
  },
  {
    icon: Ship,
    title: "Freight Coordination through Licensed Providers",
    desc: "Cost-effective long-distance solutions",
  },
  {
    icon: PackageSearch,
    title: "Supplier Sourcing & Procurement Coordination",
    desc: "We source, verify, and deliver",
  },
  {
    icon: FileCheck,
    title: "Trade Documentation Coordination",
    desc: "Full compliance support",
  },
  { icon: Globe, title: "Delivery and Project Coordination", desc: "End-to-end coordination" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-violet-900 via-black to-purple-900" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto drop-shadow">
            Where required and permitted, we coordinate with independent,
            appropriately licensed service providers for transportation,
            storage, customs clearance, installation and maintenance. Such
            regulated services are performed by the respective authorized
            providers.
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <AnimatedSection key={i}>
                <div className="group relative h-full">
                  <div className="absolute -inset-1 bg-linear-to-r from-violet-600/40 to-purple-600/40 rounded-3xl opacity-0 group-hover:opacity-100 transition blur-xl" />
                  <div className="relative h-full bg-zinc-900 border border-violet-900/50 rounded-3xl p-10 hover:border-violet-500 hover:shadow-2xl hover:shadow-violet-600/30 transition-all">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-violet-600 to-purple-600 p-5 mb-8">
                      <s.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-violet-400 mb-4">
                      {s.title}
                    </h3>
                    <p className="text-gray-300 text-lg">{s.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
