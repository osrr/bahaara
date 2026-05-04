const PrivacyPage = () => {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Privacy policy</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Last updated: January 1, 2025
        </p>
      </div>

      {[
        {
          title: "Information we collect",
          content:
            "We collect information you provide directly to us, such as your name, email address, nationality, professional certificates, and work experience. We also collect usage data such as pages visited, features used, and device information.",
        },
        {
          title: "How we use your information",
          content:
            "We use your information to operate and improve the platform, match seafarers with relevant job opportunities, send notifications about job applications and profile activity, and comply with legal obligations.",
        },
        {
          title: "Information sharing",
          content:
            "We do not sell your personal information. We share your information with employers only when you apply for a job or make your profile public. We may share information with service providers who assist in operating our platform.",
        },
        {
          title: "Profile visibility",
          content:
            "Your profile visibility can be controlled in your account settings. Public profiles may be viewed by registered employers on the platform. You can set your profile to private at any time.",
        },
        {
          title: "Data retention",
          content:
            "We retain your information for as long as your account is active or as needed to provide services. You may request deletion of your account and associated data at any time.",
        },
        {
          title: "Data security",
          content:
            "We implement industry-standard security measures to protect your information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
        },
        {
          title: "Your rights",
          content:
            "You have the right to access, correct, or delete your personal information. You may also object to or restrict certain processing of your data. To exercise these rights, contact us at privacy@bahaara.com.",
        },
        {
          title: "Cookies",
          content:
            "We use cookies and similar tracking technologies to enhance your experience. For more information, see our Cookie Policy.",
        },
        {
          title: "Contact",
          content:
            "If you have questions about this privacy policy or how we handle your data, contact us at privacy@bahaara.com.",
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
export default PrivacyPage;
