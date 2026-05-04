const TermsPage = () => {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Terms of service</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Last updated: January 1, 2025
        </p>
      </div>

      {[
        {
          title: "Acceptance of terms",
          content:
            "By accessing or using Bahaara, you agree to be bound by these terms of service. If you do not agree to these terms, please do not use our platform.",
        },
        {
          title: "Use of the platform",
          content:
            "Bahaara is a maritime recruitment platform connecting seafarers with shipping companies. You agree to use the platform only for lawful purposes and in accordance with these terms. You must not use the platform to post false, misleading, or fraudulent information.",
        },
        {
          title: "Account registration",
          content:
            "To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.",
        },
        {
          title: "Employer responsibilities",
          content:
            "Employers posting jobs on Bahaara are responsible for ensuring all job listings are accurate, comply with applicable laws, and do not discriminate based on protected characteristics. Bahaara reserves the right to remove any listing that violates these terms.",
        },
        {
          title: "Seafarer responsibilities",
          content:
            "Seafarers using the platform are responsible for the accuracy of their profile information, qualifications, and certificates. Misrepresentation of credentials is strictly prohibited and may result in account termination.",
        },
        {
          title: "Intellectual property",
          content:
            "All content on Bahaara, including but not limited to text, graphics, logos, and software, is the property of Bahaara and is protected by applicable intellectual property laws.",
        },
        {
          title: "Limitation of liability",
          content:
            "Bahaara is not liable for any indirect, incidental, or consequential damages arising from your use of the platform. We do not guarantee the accuracy of job listings or user profiles.",
        },
        {
          title: "Termination",
          content:
            "We reserve the right to suspend or terminate your account at any time if you violate these terms or engage in conduct that is harmful to other users or the platform.",
        },
        {
          title: "Changes to terms",
          content:
            "We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the updated terms.",
        },
        {
          title: "Contact",
          content:
            "If you have any questions about these terms, please contact us at legal@bahaara.com.",
        },
      ].map(({ title, content }) => (
        <div key={title} className="space-y-2">
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {content}
          </p>
        </div>
      ))}
    </div>
  );
};

export default TermsPage;
