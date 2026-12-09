import CompanyDetails from "@/components/CompanyDetails";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: { absolute: "Contact Lynx Global FZ-LLC" },
  description:
    "Contact our UAE team for spare parts and commercial brokerage inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-violet-900 via-black to-purple-900" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Let’s Work Together
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow">
            Tell us about your spare parts or commercial brokerage inquiry. We
            aim to respond during business hours.
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-violet-400 mb-8">
                Get in Touch
              </h2>
              <ContactForm companyName="lynx"/>
            </div>
            <div className="space-y-8">
              <div>
                <CompanyDetails className="text-gray-300 leading-relaxed" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-violet-400 mb-4">
                  Response Time
                </h3>
                <p className="text-xl text-gray-300">
                  We aim to respond during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
