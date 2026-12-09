/* eslint-disable @next/next/no-img-element */
import AnimatedSection from "@/components/AnimatedSection";
import { categories, type Category } from "@/constant";
import Image from "next/image";

export const metadata = {
  title: {
    absolute: "Industrial Spare Parts & Equipment Brokerage | Lynx",
  },
  description:
    "Explore spare parts and commercial brokerage inquiries, subject to applicable requirements.",
};

function CategoryGrid({ items }: { items: Category[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {items.map((cat, i) => {
        const isLocal = cat.img.startsWith("/");
        return (
          <AnimatedSection key={cat.title}>
            <div className="group relative overflow-hidden rounded-3xl h-96 cursor-pointer shadow-xl bg-zinc-900">
              {cat.img ? (
                <div className="relative w-full h-full transition-transform duration-700 group-hover:scale-110">
                  <Image
                    src={cat.img}
                    alt={cat.title}
                    fill
                    className="object-cover"
                    unoptimized={!isLocal}
                    priority={i < 3}
                  />
                </div>
              ) : (
                <div className="h-full bg-linear-to-br from-violet-800 via-purple-800 to-violet-900" />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10 text-white z-10">
                <h3 className="text-4xl font-bold mb-3 drop-shadow-2xl">
                  {cat.title}
                </h3>
                <p className="text-xl opacity-95 drop-shadow-lg">
                  {cat.brands}
                </p>
              </div>
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -rotate-45 translate-x-96 group-hover:translate-x-0" />
            </div>
          </AnimatedSection>
        );
      })}
    </div>
  );
}

export default function ProductsPage() {
  const parts = categories.filter((c) => c.group === "parts");
  const brokerage = categories.filter((c) => c.group === "brokerage");

  return (
    <>
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-violet-900 via-black to-purple-900" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Spare Parts Trading
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto drop-shadow">
            Supply of eligible spare parts for heavy equipment and industrial
            machinery, subject to product classification and applicable
            regulatory requirements.
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <CategoryGrid items={parts} />
        </div>
      </section>

      <section className="py-24 bg-black border-t border-violet-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-violet-400 mb-4">
              Industrial Equipment Brokerage
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Facilitation of transactions between independent buyers and
              suppliers, subject to the scope of our commercial brokerage
              licence.
            </p>
          </div>
          <CategoryGrid items={brokerage} />
        </div>
      </section>

      <section className="py-12 bg-zinc-950">
        <div className="container mx-auto px-6">
          <p className="text-sm text-gray-400 text-center max-w-4xl mx-auto">
            Manufacturer names are used for identification only and do not
            imply official affiliation, authorization or distributorship unless
            expressly confirmed.
          </p>
        </div>
      </section>
    </>
  );
}
