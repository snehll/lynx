// src/app/trade-compliance/page.tsx
export const metadata = {
  title: { absolute: "Trade Compliance & Export Controls | Lynx" },
  description:
    "Our approach to applicable trade and export control requirements.",
};

export default function TradeCompliance() {
  return (
    <article className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-black">
          Trade Compliance &amp; Export Controls
        </h1>

        <div className="prose prose-lg dark:prose-invert space-y-8 text-muted-foreground">
          <p>
            Lynx Global FZ-LLC is committed to complying with applicable licensing requirements, sanctions, trade regulations and export controls. Where applicable, transactions are subject to customer and supplier due diligence, restricted-party screening, product classification, end-user and end-use verification, and review of destinations and required authorizations. We do not engage in prohibited transactions or facilitate circumvention of applicable restrictions. We reserve the right to decline or suspend transactions where compliance requirements cannot be satisfied.
          </p>
        </div>
      </div>
    </article>
  );
}
