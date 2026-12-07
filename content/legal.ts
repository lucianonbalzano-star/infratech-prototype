/** Placeholder legal copy. */
import type { LegalSlug } from "@/lib/routes";

export const legalPages: Record<LegalSlug, { title: string; sections: [string, string][] }> = {
  privacy: {
    title: "Privacy",
    sections: [
      ["Information we collect", "This section will describe the details collected through forms and site use."],
      ["How we use it", "This section will describe how requests are answered and records are kept."],
      ["Your choices", "This section will describe how to review, correct, or delete your information."],
    ],
  },
  terms: {
    title: "Terms",
    sections: [
      ["Using this site", "This section will set out the conditions for using the site and its materials."],
      ["Product information", "This section will explain that figures must be confirmed against current product documents."],
      ["Liability", "This section will set out limitations that apply."],
    ],
  },
};
