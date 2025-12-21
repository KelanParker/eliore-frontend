export default function PrivacyPage() {
    const sections = [
        {
            title: "Information We Collect",
            content: [
                {
                    subtitle: "Personal Information",
                    text: "We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us. This may include your name, email address, phone number, shipping address, payment information, and any other information you choose to provide."
                },
                {
                    subtitle: "Automatically Collected Information",
                    text: "When you use our website, we automatically collect certain information about your device and usage patterns. This includes your IP address, browser type, operating system, referring URLs, pages viewed, and the dates/times of your visits."
                }
            ]
        },
        {
            title: "How We Use Your Information",
            content: [
                {
                    subtitle: "Order Processing",
                    text: "We use your personal information to process and fulfill your orders, including processing payments, arranging shipping, and providing customer service related to your purchase."
                },
                {
                    subtitle: "Account Management",
                    text: "Your information helps us maintain your account, provide customer support, and communicate with you about your account or our services."
                },
                {
                    subtitle: "Marketing Communications",
                    text: "With your consent, we may send you promotional emails about new products, special offers, and other information we think may interest you. You can opt out of these communications at any time."
                }
            ]
        },
        {
            title: "Data Security",
            content: [
                {
                    subtitle: "Security Measures",
                    text: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments."
                }
            ]
        }
    ];

    return (
        <div className="w-full bg-white pt-24 pb-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6">Privacy Policy</h1>
                    <p className="text-gray-500">Last updated: January 2024</p>
                </div>

                <div className="space-y-12">
                    <div className="prose max-w-none text-gray-600 leading-relaxed">
                        <p className="mb-8">
                            At ELIORE, we value your privacy and are committed to protecting your personal information. 
                            This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or make a purchase.
                        </p>
                    </div>

                    {sections.map((section, idx) => (
                        <div key={idx}>
                            <h2 className="font-serif text-2xl mb-6 text-black">{section.title}</h2>
                            <div className="space-y-6">
                                {section.content.map((item, i) => (
                                    <div key={i}>
                                        <h3 className="font-bold text-sm uppercase tracking-wide mb-2 text-gray-800">{item.subtitle}</h3>
                                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="border-t border-gray-200 pt-8 mt-12">
                        <h2 className="font-serif text-xl mb-4">Contact Us</h2>
                        <p className="text-gray-600">
                            If you have any questions about our Privacy Policy, please contact us at <a href="mailto:privacy@eliore.lk" className="text-black underline">privacy@eliore.lk</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
