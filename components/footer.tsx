import Link from "next/link"
import { Icons } from "@/components/icons"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 border-t relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary animate-pulse"></div>
        <div
          className="absolute top-20 right-20 w-16 h-16 bg-primary animate-bounce"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-10 left-1/4 w-12 h-12 bg-primary animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-1/3 w-14 h-14 bg-primary animate-bounce"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Icons.favicon className="h-8 w-8 transition-transform group-hover:scale-110" />
              <span className="font-bold text-xl">FaviconGen</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Advanced favicon generator with modern design and comprehensive format support.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 animate-pulse"></div>
              <span className="text-sm text-muted-foreground">Service Online</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold relative">
              Quick Links
              <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-primary animate-pulse"></div>
            </h3>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Home
              </Link>
              <Link
                href="/#tool"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Tool
              </Link>
              <Link
                href="/#features"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Features
              </Link>
              <Link
                href="/about"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                About
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold relative">
              Support
              <div
                className="absolute -bottom-1 left-0 w-8 h-0.5 bg-primary animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </h3>
            <div className="space-y-2">
              <Link
                href="/faq"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Contact
              </Link>
              <Link
                href="/terms"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                Privacy
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold relative">
              Developer
              <div
                className="absolute -bottom-1 left-0 w-8 h-0.5 bg-primary animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary animate-pulse"></div>
                <p>Hasan Islam</p>
              </div>
              <a
                href="mailto:kinghasanbd1@gmail.com"
                className="flex items-center gap-2 hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                <div className="w-2 h-2 bg-primary animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                kinghasanbd1@gmail.com
              </a>
              <a
                href="https://Facebook.com/SWEETxFIRE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                <div className="w-2 h-2 bg-primary animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                Facebook
              </a>
              <a
                href="https://t.me/hasan_x_fire"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-all duration-300 hover:translate-x-1"
              >
                <div className="w-2 h-2 bg-primary animate-pulse" style={{ animationDelay: "0.6s" }}></div>
                Telegram
              </a>
            </div>
          </div>
        </div>

        {/* Animated Bottom Section */}
        <div className="mt-12 pt-8 border-t relative">
          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {currentYear} FaviconGen. All rights reserved.
            </p>

            <div className="flex flex-col sm:flex-row justify-center md:justify-between items-center gap-4">
              <Link
                href="/sitemap.xml"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Sitemap
              </Link>

              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary animate-pulse"></div>
                <div className="w-2 h-2 bg-primary animate-pulse" style={{ animationDelay: "0.3s" }}></div>
                <div className="w-2 h-2 bg-primary animate-pulse" style={{ animationDelay: "0.6s" }}></div>
              </div>

              <span className="text-sm text-muted-foreground flex items-center gap-2 text-center">
                Made with
                <span className="text-red-500 animate-pulse text-base">❤️</span>
                for developers
              </span>
            </div>
          </div>

          {/* Animated wave effect */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 animate-pulse"></div>
        </div>
      </div>
    </footer>
  )
}
