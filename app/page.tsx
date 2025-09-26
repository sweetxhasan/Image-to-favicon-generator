import { Header } from "@/components/header"
import { FaviconTool } from "@/components/favicon-tool"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Reviews } from "@/components/reviews"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Favicon Generator - Convert Images to Favicons | FaviconGen",
  description:
    "Advanced favicon generator tool to convert your images into multiple favicon formats. Generate android-chrome, apple-touch-icon, and more with zero border radius design.",
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section id="tool" className="py-16 px-4 bg-gradient-to-b from-muted/30 to-muted/60">
          <div className="container mx-auto">
            <div className="text-center mb-12 fade-in-scale">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Favicon Generator Tool</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Upload your image and generate all the favicon formats you need for your website
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <FaviconTool />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-4">
          <Features />
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 px-4 bg-gradient-to-b from-muted/30 to-muted/60">
          <HowItWorks />
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 px-4">
          <Reviews />
        </section>
      </main>

      <Footer />
    </div>
  )
}
