import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Icons } from "@/components/icons"

export const metadata = {
  title: "About Us - FaviconGen | Advanced Favicon Generator",
  description:
    "Learn about FaviconGen, the advanced favicon generator tool created by Hasan Islam. Modern design, comprehensive format support, and developer-friendly features.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About FaviconGen</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The most advanced favicon generator with modern design and comprehensive format support
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  FaviconGen was created to solve the common problem developers face when generating favicons for their
                  websites. Traditional favicon generators often produce inconsistent results or miss important formats.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our tool generates all the favicon formats you need in a single download, complete with implementation
                  code and usage instructions. No more hunting for different tools or manually resizing images.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With our zero border radius design philosophy and modern UI, we've created a tool that's both
                  functional and beautiful to use.
                </p>
              </div>
              <div className="bg-muted/50 p-8 border">
                <Icons.favicon className="h-24 w-24 mx-auto mb-6 text-primary" />
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Professional Quality</h3>
                  <p className="text-muted-foreground">
                    Every favicon is generated with pixel-perfect precision and optimized for all devices and platforms.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border p-8 mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 text-primary">
                    <Icons.download className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Complete Package</h3>
                    <p className="text-sm text-muted-foreground">
                      All favicon formats in one ZIP download with HTML implementation code
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 text-primary">
                    <Icons.upload className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Easy Upload</h3>
                    <p className="text-sm text-muted-foreground">
                      Drag and drop interface with support for all major image formats
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 text-primary">
                    <Icons.sun className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Modern Design</h3>
                    <p className="text-sm text-muted-foreground">
                      Zero border radius design with dark/light mode support
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 text-primary">
                    <Icons.menu className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Responsive</h3>
                    <p className="text-sm text-muted-foreground">
                      Works perfectly on mobile, tablet, and desktop devices
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center bg-muted/50 p-8 border">
              <h2 className="text-3xl font-bold mb-4">About the Developer</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
                FaviconGen is developed by Hasan Islam, a passionate web developer dedicated to creating tools that make
                developers' lives easier. With years of experience in web development, Hasan understands the importance
                of having reliable, efficient tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:kinghasanbd1@gmail.com"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Contact via Email
                </a>
                <a
                  href="https://Facebook.com/SWEETxFIRE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  Follow on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
