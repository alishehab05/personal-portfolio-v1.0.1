import { cn } from "@/lib/utils"
import Link from "next/link"
import type { ComponentProps } from "react"

interface SocialLink {
  _title: string
  link: string
}

interface SocialLinksProps extends ComponentProps<"ul"> {
  links: SocialLink[]
}

export function SocialLinks({ links, className, ...props }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-col", className)} {...props}>
      {links.map((link, index) => (
        <Link
          className="text-teal-600 dark:text-teal-400 font-semibold opacity-70 hover:opacity-100 hover:text-teal-500 dark:hover:text-teal-300 transition-all duration-300 ease-quad-out"
          target="_blank"
          key={link._title}
          href={
            link._title === "Instagram"
              ? "https://www.instagram.com/ali_r.ida?igsh=cGtic3JxZHA0Ynh3"
              : link._title === "LinkedIn"
                ? "https://www.linkedin.com/in/ali-al-rida-shehab-4aa894375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                : link._title === "GitHub"
                  ? "https://github.com/alishehab05"
                  : link.link
          }
        >
          {link._title}
          {index === 0 && (
            <span aria-hidden className="text-heading opacity-0">
              a
            </span>
          )}
        </Link>
      ))}
    </ul>
  )
}
