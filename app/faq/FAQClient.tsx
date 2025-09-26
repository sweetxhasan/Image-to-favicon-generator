"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What image formats are supported?",
    answer:
      "FaviconGen supports all major image formats including PNG, JPG, JPEG, SVG, GIF, BMP, and WebP. For best results, we recommend using PNG or SVG files with a square aspect ratio.",
  },
  {
    question: "What favicon formats are generated?",
    answer:
      "Our tool generates all the favicon formats you need: android-chrome-192x192.png, android-chrome-512x512.png, favicon-16x16.png, favicon-32x32.png, favicon.ico (16x16), and apple-touch-icon.png (180x180). All files come in a convenient ZIP package.",
  },
  {
    question: "Is there a file size limit?",
    answer:
      "Yes, the maximum file size is 10MB. This is more than enough for most favicon source images. If your file is larger, try compressing it or using a different format before uploading.",
  },
  {
    question: "How do I implement the favicons on my website?",
    answer:
      "Each download includes a readme.txt file with complete HTML implementation code. Simply upload the favicon files to your website's root directory and add the provided HTML tags to your <head> section.",
  },
  {
    question: "Are the generated favicons optimized?",
    answer:
      "Yes! All favicons are automatically optimized for their specific use case. Each size is generated with pixel-perfect precision to ensure crisp display across all devices and platforms.",
  },
  {
    question: "Can I use this tool for commercial projects?",
    answer:
      "FaviconGen is free to use for both personal and commercial projects. There are no restrictions on how you use the generated favicons.",
  },
  {
    question: "Do you store my uploaded images?",
    answer:
      "No, we don't store any of your uploaded images. All processing happens in your browser, and your images never leave your device. This ensures complete privacy and security.",
  },
  {
    question: "What's the difference between favicon.ico and PNG favicons?",
    answer:
      "favicon.ico is the traditional format supported by all browsers, while PNG favicons offer better quality and transparency. Our tool generates both formats to ensure maximum compatibility.",
  },
  {
    question: "Why do I need different favicon sizes?",
    answer:
      "Different devices and platforms use different favicon sizes. For example, Android uses 192x192 and 512x512 for home screen icons, while iOS uses 180x180 for Apple Touch Icons. Our tool generates all necessary sizes.",
  },
  {
    question: "Can I generate favicons from logos with text?",
    answer:
      "Yes, but keep in mind that favicons are displayed at very small sizes (16x16 to 32x32 pixels). Text may become unreadable at these sizes, so we recommend using simple, recognizable symbols or icons for best results.",
  },
]

export default function FAQClient() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card border">
                  <Button
                    variant="ghost"
                    className="w-full p-6 text-left justify-between hover:bg-transparent"
                    onClick={() => toggleItem(index)}
                  >
                    <span className="font-semibold text-base">{faq.question}</span>
                    <span className={cn("text-2xl transition-transform", openItems.includes(index) ? "rotate-45" : "")}>
                      +
                    </span>
                  </Button>
                  {openItems.includes(index) && (
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-16 text-center bg-muted/50 p-8 border">
              <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? Feel free to reach out to us directly.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
