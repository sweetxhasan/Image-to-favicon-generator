"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Icons } from "@/components/icons"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Message sent successfully!",
      description: "Thank you for your message. We'll get back to you soon.",
    })

    setIsSubmitting(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Have questions, suggestions, or need help? We'd love to hear from you.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-card border p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input id="name" name="name" required placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input id="email" name="email" type="email" required placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input id="subject" name="subject" required placeholder="What's this about?" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us more about your question or feedback..."
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-card border p-8">
                  <h2 className="text-2xl font-bold mb-6">Get in touch</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary">
                        <Icons.favicon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Developer</h3>
                        <p className="text-muted-foreground">Hasan Islam</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary">
                        <Icons.upload className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Email</h3>
                        <a
                          href="mailto:kinghasanbd1@gmail.com"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          kinghasanbd1@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary">
                        <Icons.download className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Social Media</h3>
                        <div className="space-y-2">
                          <a
                            href="https://Facebook.com/SWEETxFIRE"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-muted-foreground hover:text-foreground transition-colors"
                          >
                            Facebook: SWEETxFIRE
                          </a>
                          <a
                            href="https://t.me/hasan_x_fire"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-muted-foreground hover:text-foreground transition-colors"
                          >
                            Telegram: @hasan_x_fire
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 border p-8">
                  <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
                  <p className="text-muted-foreground mb-4">
                    Before reaching out, you might find your answer in our FAQ section.
                  </p>
                  <a
                    href="/faq"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Visit FAQ
                  </a>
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
