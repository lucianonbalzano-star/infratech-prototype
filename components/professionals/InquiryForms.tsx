"use client";

import { Stepper } from "@/components/Stepper";
import { lunchAndLearnSteps, partnershipSteps, tradeConfirmation, tradeProgramSteps } from "@/content/forms";

export function PartnershipForm() {
  return (
    <Stepper
      label="Partnership inquiry"
      steps={partnershipSteps}
      submitLabel="Talk to our channel team"
      confirmation={tradeConfirmation("Thanks. Our channel team has your inquiry.", "We will follow up about your business and market.")}
    />
  );
}

export function LunchAndLearnForm() {
  return (
    <Stepper
      label="Lunch & Learn request"
      steps={lunchAndLearnSteps}
      submitLabel="Request a session"
      confirmation={tradeConfirmation("Thanks. Your request is in.", "We will follow up to set a date and format.")}
    />
  );
}

export function TradeProgramForm() {
  return (
    <Stepper
      label="Trade program inquiry"
      steps={tradeProgramSteps}
      submitLabel="Send inquiry"
      confirmation={tradeConfirmation("Thanks. Your inquiry is in.", "Our team will share program details and next steps.")}
    />
  );
}
