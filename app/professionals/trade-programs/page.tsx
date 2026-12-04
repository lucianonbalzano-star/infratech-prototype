import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { TradeProgramForm } from "@/components/professionals/InquiryForms";
import { programs } from "@/content/professionals";

export const metadata: Metadata = { title: "Trade Programs" };

export default function Page() {
  return (
    <ContentPage
      path="/professionals/trade-programs"
      eyebrow="Education & partnerships"
      title="Grow your business with Infratech."
      intro="Programs for installers, builders and retailers who recommend electric outdoor heating."
      closing="pro"
      sections={[
        {
          title: "Programs",
          children: (
            <ul className="grid gap-4 md:grid-cols-3">
              {programs.map((program) => (
                <li key={program.name} className="border border-line bg-white p-5">
                  <h3 className="h3">{program.name}</h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                    {program.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "How it works",
          text: ["Send an inquiry, talk with our team about your business, then agree on training and next steps."],
        },
        {
          title: "Program inquiry",
          children: (
            <div className="bg-white">
              <TradeProgramForm />
            </div>
          ),
        },
      ]}
    />
  );
}
