import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Terms of Service — Rulefy",
  description: "Terms and conditions for using Rulefy."
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="Terms and conditions for using Rulefy."
      fileName="TERMS_OF_SERVICE.md"
    />
  );
}