import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Terms of Service - FaviconGen | Advanced Favicon Generator",
  description:
    "Terms of Service for FaviconGen favicon generator tool. Learn about usage rights, limitations, and legal information.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
              <p className="text-xl text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using FaviconGen ("the Service"), you accept and agree to be bound by the terms and
                  provision of this agreement. If you do not agree to abide by the above, please do not use this
                  service.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of FaviconGen for personal, non-commercial
                  transitory viewing only. This is the grant of a license, not a transfer of title, and under this
                  license you may not:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>modify or copy the materials</li>
                  <li>
                    use the materials for any commercial purpose or for any public display (commercial or
                    non-commercial)
                  </li>
                  <li>attempt to decompile or reverse engineer any software contained on the website</li>
                  <li>remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">3. Generated Content</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You retain full ownership and rights to any images you upload to FaviconGen. The favicons generated
                  from your images are yours to use without restriction for both personal and commercial purposes. We do
                  not claim any rights to your uploaded content or generated favicons.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">4. Privacy and Data</h2>
                <p className="text-muted-foreground leading-relaxed">
                  FaviconGen processes all images locally in your browser. We do not store, transmit, or have access to
                  any images you upload. Your privacy is important to us, and we are committed to protecting your data.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">5. Disclaimer</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The materials on FaviconGen are provided on an 'as is' basis. FaviconGen makes no warranties,
                  expressed or implied, and hereby disclaims and negates all other warranties including without
                  limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or
                  non-infringement of intellectual property or other violation of rights.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">6. Limitations</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall FaviconGen or its suppliers be liable for any damages (including, without
                  limitation, damages for loss of data or profit, or due to business interruption) arising out of the
                  use or inability to use the materials on FaviconGen, even if FaviconGen or an authorized
                  representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">7. Accuracy of Materials</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The materials appearing on FaviconGen could include technical, typographical, or photographic errors.
                  FaviconGen does not warrant that any of the materials on its website are accurate, complete, or
                  current.
                </p>
              </div>

              <div className="bg-card border p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">8. Modifications</h2>
                <p className="text-muted-foreground leading-relaxed">
                  FaviconGen may revise these terms of service at any time without notice. By using this service, you
                  are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>

              <div className="bg-card border p-8">
                <h2 className="text-2xl font-bold mb-4">9. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: kinghasanbd1@gmail.com</p>
                  <p>Developer: Hasan Islam</p>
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
