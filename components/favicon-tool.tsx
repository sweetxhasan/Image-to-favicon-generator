"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/icons"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface FaviconState {
  file: File | null
  preview: string | null
  isUploading: boolean
  isProcessing: boolean
  isGenerated: boolean
}

export function FaviconTool() {
  const [state, setState] = useState<FaviconState>({
    file: null,
    preview: null,
    isUploading: false,
    isProcessing: false,
    isGenerated: false,
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileSelect = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file (PNG, JPG, SVG, etc.)",
          variant: "destructive",
        })
        return
      }

      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        toast({
          title: "File too large",
          description: "Please select an image smaller than 10MB",
          variant: "destructive",
        })
        return
      }

      setState((prev) => ({ ...prev, isUploading: true }))

      const reader = new FileReader()
      reader.onload = (e) => {
        const preview = e.target?.result as string
        setState((prev) => ({
          ...prev,
          file,
          preview,
          isUploading: false,
          isGenerated: true,
        }))

        toast({
          title: "Image uploaded successfully!",
          description: "Your favicon preview is ready. Click download to get all formats.",
        })
      }
      reader.readAsDataURL(file)
    },
    [toast],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const files = Array.from(e.dataTransfer.files)
      if (files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const generateFavicons = useCallback(async () => {
    if (!state.file || !state.preview) return

    setState((prev) => ({ ...prev, isProcessing: true }))

    try {
      // Create canvas for different sizes
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.crossOrigin = "anonymous"
      img.onload = async () => {
        const sizes = [
          { name: "android-chrome-192x192.png", size: 192 },
          { name: "android-chrome-512x512.png", size: 512 },
          { name: "favicon-16x16.png", size: 16 },
          { name: "favicon-32x32.png", size: 32 },
          { name: "apple-touch-icon.png", size: 180 },
        ]

        const zip = new (await import("jszip")).default()

        // Generate each favicon size
        for (const { name, size } of sizes) {
          canvas.width = size
          canvas.height = size
          ctx?.clearRect(0, 0, size, size)
          ctx?.drawImage(img, 0, 0, size, size)

          const blob = await new Promise<Blob>((resolve) => {
            canvas.toBlob((blob) => resolve(blob!), "image/png")
          })

          zip.file(name, blob)
        }

        // Generate favicon.ico (16x16)
        canvas.width = 16
        canvas.height = 16
        ctx?.clearRect(0, 0, 16, 16)
        ctx?.drawImage(img, 0, 0, 16, 16)

        const icoBlob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((blob) => resolve(blob!), "image/png")
        })
        zip.file("favicon.ico", icoBlob)

        // Create readme.txt with HTML implementation code
        const readmeContent = `Favicon Implementation Guide
=============================

1. Upload all favicon files to your website's root directory or /images/ folder

2. Add the following HTML code to your <head> section:

 Standard favicon 
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">

 Apple Touch Icon 
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

 Android Chrome Icons 
<link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png">

 Web App Manifest (optional) 
<link rel="manifest" href="/site.webmanifest">

3. Optional: Create a site.webmanifest file with the following content:
{
  "name": "Your App Name",
  "short_name": "App",
  "icons": [
    {
      "src": "/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#ffffff",
  "background_color": "#ffffff",
  "display": "standalone"
}

Generated by FaviconGen - Advanced Favicon Generator
Developer: Hasan Islam (kinghasanbd1@gmail.com)
Website: https://your-domain.com
`

        zip.file("readme.txt", readmeContent)

        // Generate and download ZIP
        const zipBlob = await zip.generateAsync({ type: "blob" })
        const url = URL.createObjectURL(zipBlob)
        const a = document.createElement("a")
        a.href = url
        a.download = "favicon-package.zip"
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)

        setState((prev) => ({ ...prev, isProcessing: false }))

        toast({
          title: "Favicons generated successfully!",
          description: "Your favicon package has been downloaded with all formats and implementation guide.",
        })
      }

      img.src = state.preview
    } catch (error) {
      setState((prev) => ({ ...prev, isProcessing: false }))
      toast({
        title: "Generation failed",
        description: "There was an error generating your favicons. Please try again.",
        variant: "destructive",
      })
    }
  }, [state.file, state.preview, toast])

  const resetTool = useCallback(() => {
    setState({
      file: null,
      preview: null,
      isUploading: false,
      isProcessing: false,
      isGenerated: false,
    })
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }, [])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card border p-8 space-y-6">
        {!state.isGenerated ? (
          // Upload Area
          <div
            className={cn(
              "border-2 border-dashed border-muted-foreground/25 p-12 text-center transition-colors",
              "hover:border-muted-foreground/50 hover:bg-muted/25",
            )}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <Icons.upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Upload Your Image</h3>
            <p className="text-muted-foreground mb-6">Drag and drop your image here, or click to browse</p>
            <Button onClick={() => fileInputRef.current?.click()} disabled={state.isUploading} className="mb-4">
              {state.isUploading ? "Uploading..." : "Choose Image"}
            </Button>
            <p className="text-sm text-muted-foreground">Supports PNG, JPG, SVG and other image formats (max 10MB)</p>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
          </div>
        ) : (
          // Preview and Actions
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Favicon Preview</h3>
              <div className="inline-block p-4 bg-muted border">
                <img
                  src={state.preview! || "/placeholder.svg"}
                  alt="Favicon preview"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">192x192 preview - All sizes will be generated</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={generateFavicons} disabled={state.isProcessing} className="flex items-center gap-2">
                <Icons.download className="h-4 w-4" />
                {state.isProcessing ? "Generating..." : "Download Favicon Package"}
              </Button>
              <Button variant="outline" onClick={resetTool} disabled={state.isProcessing}>
                Generate New Favicon
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>Package includes: android-chrome-192x192.png, android-chrome-512x512.png,</p>
              <p>favicon-16x16.png, favicon-32x32.png, favicon.ico, apple-touch-icon.png</p>
              <p>+ readme.txt with HTML implementation code</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
