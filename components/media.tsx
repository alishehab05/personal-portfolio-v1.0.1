import type React from "react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface MediaProps {
  media: {
    url: string
    alt?: string
    width?: number
    height?: number
  }
  alt?: string | ((originalAlt?: string) => string)
  className?: string
  sizes?: string
  quality?: number
  priority?: boolean
  fill?: boolean
  videoProps?: React.VideoHTMLAttributes<HTMLVideoElement>
}

export function Media({
  media,
  alt,
  className,
  sizes,
  quality = 100,
  priority = false,
  fill = false,
  videoProps = {
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
  },
}: MediaProps) {
  // Helper to resolve alt text
  const getAltText = (originalAlt?: string): string => {
    if (typeof alt === "function") {
      return alt(originalAlt)
    }
    return alt || originalAlt || ""
  }

  const resolvedAlt = getAltText(media.alt)

  // Check if it's a video file
  if (media.url.includes(".mp4") || media.url.includes(".webm") || media.url.includes(".mov")) {
    return <video src={media.url} className={cn("object-cover", className)} {...videoProps} />
  }

  // Default to image
  return (
    <Image
      src={media.url || "/placeholder.svg"}
      alt={resolvedAlt}
      width={media.width || 800}
      height={media.height || 600}
      fill={fill}
      className={cn("object-cover", className)}
      sizes={sizes}
      quality={quality}
      priority={priority}
    />
  )
}
