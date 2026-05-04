const CookiesPage = () => {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Cookie policy</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Last updated: January 1, 2025
        </p>
      </div>

      {[
        {
          title: "What are cookies",
          content:
            "Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and understand how you interact with it.",
        },
        {
          title: "Cookies we use",
          content:
            "We use strictly necessary cookies to operate the platform (authentication, session management), functional cookies to remember your preferences (language, theme), and analytics cookies to understand how the platform is used.",
        },
        {
          title: "Strictly necessary cookies",
          content:
            "These cookies are required for the platform to function and cannot be disabled. They include session tokens for authentication and security cookies to protect against cross-site request forgery.",
        },
        {
          title: "Functional cookies",
          content:
            "These cookies remember your preferences such as your selected language and theme. Disabling them may affect your experience on the platform.",
        },
        {
          title: "Analytics cookies",
          content:
            "We use analytics cookies to understand how users interact with the platform, which pages are most visited, and how we can improve the experience. This data is aggregated and anonymous.",
        },
        {
          title: "Third-party cookies",
          content:
            "Some features of the platform may use third-party cookies. These are governed by the respective third parties' privacy policies and are not controlled by Bahaara.",
        },
        {
          title: "Managing cookies",
          content:
            "You can control cookies through your browser settings. Note that disabling certain cookies may affect the functionality of the platform. Most browsers allow you to block or delete cookies through their settings menu.",
        },
        {
          title: "Contact",
          content:
            "If you have questions about our use of cookies, contact us at privacy@bahaara.com.",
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
export default CookiesPage;
