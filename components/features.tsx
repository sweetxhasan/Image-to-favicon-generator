import { Icons } from "@/components/icons"

const features = [
  {
    icon: Icons.favicon,
    title: "Multiple Formats",
    description:
      "Generate all favicon formats including android-chrome-192x192.png, android-chrome-512x512.png, favicon-16x16.png, favicon-32x32.png, favicon.ico, and apple-touch-icon.png",
  },
  {
    icon: Icons.download,
    title: "Instant Download",
    description:
      "Download all favicon files in a single ZIP package with HTML implementation code and usage instructions included",
  },
  {
    icon: Icons.upload,
    title: "Easy Upload",
    description:
      "Simple drag and drop interface or click to upload. Supports all major image formats with instant preview",
  },
  {
    icon: Icons.logo,
    title: "Zero Border Radius",
    description:
      "Modern flat design with zero border radius styling. Clean, professional look that matches contemporary web design trends",
  },
  {
    icon: Icons.sun,
    title: "Dark & Light Mode",
    description:
      "Beautiful interface that adapts to your preference with smooth transitions and optimal contrast in both themes",
  },
  {
    icon: Icons.menu,
    title: "Responsive Design",
    description:
      "Fully responsive design that works perfectly on mobile, tablet, and desktop devices with touch-friendly interactions",
  },
]

export function Features() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Everything you need to create professional favicons for your website
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 bg-card border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
