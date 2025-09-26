import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Privacy Policy - FaviconGen | Advanced Favicon Generator",
  description:
    "Privacy Policy for FaviconGen favicon generator. Learn how we protect your data and privacy when using our tool.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
              <p className="text-xl text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  FaviconGen is designed with privacy in mind. We collect minimal information to provide our service:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>
                    <strong>No Image Storage:</strong> Images you upload are processed entirely in your browser and
                    never sent to our servers
                  </li>
                  <li>
                    <strong>Basic Analytics:</strong> We may collect anonymous usage statistics to improve our service
                  </li>
                  <li>
                    <strong>Contact Information:</strong> Only when you voluntarily contact us through our contact form
                  </li>
                </ul>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The limited information we collect is used solely for:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Providing and improving our favicon generation service</li>
                  <li>Responding to your inquiries and support requests</li>
                  <li>Understanding how our service is used to make improvements</li>
                  <li>Ensuring the security and proper functioning of our website</li>
                </ul>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">3. Data Processing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All favicon generation happens locally in your browser using JavaScript. Your images are never
                  uploaded to our servers, transmitted over the internet, or stored anywhere outside your device. This
                  ensures complete privacy and security of your content.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">4. Cookies and Local Storage</h2>
                <p className="text-muted-foreground leading-relaxed">
                  FaviconGen may use cookies and local storage to enhance your experience by remembering your
                  preferences (such as dark/light mode). These are stored locally on your device and contain no personal
                  information.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may use third-party services for analytics and website functionality. These services may collect
                  anonymous usage data in accordance with their own privacy policies. We do not share any personal
                  information with third parties.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">6. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect against unauthorized access, alteration,
                  disclosure, or destruction of information. Since image processing happens locally in your browser,
                  your images never leave your device, providing the highest level of security.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">You have the right to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Know what personal information we collect and how it's used</li>
                  <li>Request deletion of any personal information we may have</li>
                  <li>Opt out of any non-essential data collection</li>
                  <li>Contact us with any privacy-related questions or concerns</li>
                </ul>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">8. Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  FaviconGen does not knowingly collect personal information from children under 13. If you are a parent
                  or guardian and believe your child has provided us with personal information, please contact us
                  immediately.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">9. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                  new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </div>

              <div className="bg-card border p-8">
                <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: kinghasanbd1@gmail.com</p>
                  <p>Developer: Hasan Islam</p>
                  <p>Facebook: https://Facebook.com/SWEETxFIRE</p>
                  <p>Telegram: https://t.me/hasan_x_fire</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
