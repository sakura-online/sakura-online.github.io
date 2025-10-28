const Terms = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none space-y-6">
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
            <p>By accessing our website, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Use License</h2>
            <p>Permission is granted to temporarily access the materials on Sakura Shop's website for personal, non-commercial transitory viewing only.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Product Information</h2>
            <p>We strive to provide accurate product descriptions and pricing. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Orders and Payment</h2>
            <p>We reserve the right to refuse or cancel any order for any reason. Payment must be received before order processing. All prices are in USD and subject to change.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Shipping and Delivery</h2>
            <p>Shipping times are estimates and not guaranteed. We are not responsible for delays caused by customs or shipping carriers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Returns and Refunds</h2>
            <p>Products may be returned within 30 days of delivery in original condition. Refunds will be processed within 14 business days of receiving the return.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
            <p>Sakura Shop shall not be liable for any damages arising from the use or inability to use our products or services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Contact</h2>
            <p>For questions about these Terms, contact us at support@sakurashop.com</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
