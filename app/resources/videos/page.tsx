import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Videos } from "@/components/resources/Videos";

export const metadata: Metadata = { title: "Videos" };

export default function Page() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/resources/videos"
        title="Watch how the heating comes together."
        body={<p>Step-by-step installation guides, product overviews, and project tours for homeowners and professionals.</p>}
      />
      <Videos />
    </>
  );
}
