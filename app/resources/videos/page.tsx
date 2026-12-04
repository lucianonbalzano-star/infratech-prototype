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
        body={<p>Installation, product, project and control videos for homeowners and professionals.</p>}
      />
      <Videos />
    </>
  );
}
