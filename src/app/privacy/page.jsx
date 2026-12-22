export const metadata = {
  title: "Privacy Policy | SunCart",
  description: "SunCart privacy policy",
};

const PrivacyPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-0 sm:px-5 py-8 sm:py-10 space-y-4">
      <h1 className="text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
      <p>
        SunCart is a demo summer-essentials store built by Sahadat Hussain.
        We only use the account information you provide (name and email) to
        let you sign in and view your profile.
      </p>
      <p>
        We do not sell your personal information. Product prices and stock
        shown on this site are sample data for demonstration.
      </p>
      <p>
        For any question about your data, contact us through the email in
        the footer.
      </p>
    </div>
  );
};

export default PrivacyPage;
