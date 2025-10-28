const Cookies = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
        <div className="prose prose-lg max-w-none space-y-6">
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">What Are Cookies</h2>
            <p>Cookies are small text files stored on your device when you visit our website. They help us provide you with a better experience.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">How We Use Cookies</h2>
            <p>We use cookies for various purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
              <li><strong>Advertising Cookies:</strong> Used to deliver relevant advertisements</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Cookies</h2>
            <p>We use third-party services like Google Analytics and AdSense that may set cookies. These services have their own cookie policies.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Managing Cookies</h2>
            <p>You can control and delete cookies through your browser settings. However, disabling cookies may affect website functionality.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Your Consent</h2>
            <p>By using our website, you consent to our use of cookies in accordance with this policy.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Cookies;
