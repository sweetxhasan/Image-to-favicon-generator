const steps = [
  {
    step: "01",
    title: "Upload Your Image",
    description: "Drag and drop your image or click to browse. We support PNG, JPG, SVG, and other popular formats.",
  },
  {
    step: "02",
    title: "Preview & Process",
    description:
      "See an instant 192x192 preview of your favicon. Our system automatically optimizes your image for all formats.",
  },
  {
    step: "03",
    title: "Download ZIP Package",
    description:
      "Get all favicon formats in a single ZIP file with HTML code snippets and implementation instructions.",
  },
  {
    step: "04",
    title: "Implement on Website",
    description: "Follow the included readme.txt file to add the favicon files to your website with proper HTML tags.",
  },
]

export function HowItWorks() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Generate professional favicons in just a few simple steps
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="text-center">
            <div className="relative mb-6">
              <div className="w-16 h-16 bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">
                {step.step}
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-8" />
              )}
            </div>
            <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
