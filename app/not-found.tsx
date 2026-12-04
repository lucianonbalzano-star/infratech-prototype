import { ButtonLink, Section } from "@/components/ui";
import { href } from "@/lib/routes";

export default function NotFound() {
  return (
    <Section code="S01" name="Not found">
      <h1 className="h1">This page is not in the prototype.</h1>
      <p className="mt-4 max-w-xl text-muted">Open the home page to keep exploring.</p>
      <ButtonLink href={href.home()} className="mt-8">
        Go to the home page
      </ButtonLink>
    </Section>
  );
}
