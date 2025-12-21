export default function TermsPage() {
    const sections = [
        {
            title: "Acceptance of Terms",
            content: "By accessing and using the ELIORE website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
        },
        {
            title: "Product Information",
            content: "We strive to provide accurate product descriptions and pricing information. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free. Prices are subject to change without notice."
        },
        {
            title: "Order Acceptance",
            content: "All orders are subject to acceptance by ELIORE. We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, errors in product or pricing information, or suspected fraudulent activity."
        },
        {
            title: "Shipping and Delivery",
            content: "We will make every effort to deliver products within the estimated timeframes. However, delivery dates are estimates only and we are not liable for any delays. Risk of loss and title for products pass to you upon delivery to the carrier."
        },
        {
            title: "Returns and Refunds",
            content: "Returns are accepted within 30 days of purchase for unopened products in original packaging. Opened products may be returned within 7 days for legitimate reasons such as allergic reactions or product defects."
        },
        {
            title: "Intellectual Property",
            content: "The service and its original content, features, and functionality are and will remain the exclusive property of ELIORE and its licensors. The service is protected by copyright, trademark, and other laws."
        }
    ];

    return (
        <div className="w-full bg-white pt-24 pb-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Terms of Service</h1>
                    <p className="text-gray-500">Last updated: January 2024</p>
                </div>

                <div className="space-y-12">
                    <div className="prose max-w-none text-gray-600 leading-relaxed">
                        <p className="mb-8">
                            Please read these terms and conditions carefully before using our website and services. 
                            These terms govern your use of ELIORE's platform and services.
                        </p>
                    </div>

                    {sections.map((section, idx) => (
                        <div key={idx} className="border-b border-gray-100 pb-8 last:border-0">
                            <h2 className="font-serif text-xl mb-4 text-black">{section.title}</h2>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                {section.content}
                            </p>
                        </div>
                    ))}

                    <div className="bg-gray-50 p-8 mt-12">
                        <h2 className="font-serif text-xl mb-4">Questions?</h2>
                        <p className="text-gray-600 mb-4">
                            If you have any questions about these Terms of Service, please contact our legal team.
                        </p>
                        <a href="mailto:legal@eliore.lk" className="text-black font-bold text-sm uppercase tracking-widest hover:underline">
                            Contact Legal Team
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
