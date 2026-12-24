import { LegalPage } from "@/components/legal-page";

export const metadata = {
  title: "Privacy Policy — Rulefy",
  description: "Rulefy Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Rulefy collects, uses and protects your data."
      fileName="PRIVACY_POLICY.md"
    />
  );
}