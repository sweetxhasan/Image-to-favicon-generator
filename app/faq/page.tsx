import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import FAQClient from "./FAQClient"

export const metadata = {
  title: "FAQ - Frequently Asked Questions | FaviconGen",
  description:
    "Find answers to common questions about FaviconGen favicon generator. Learn about supported formats, usage, and implementation.",
}

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about FaviconGen and favicon generation
              </p>
            </div>
            <FAQClient />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
