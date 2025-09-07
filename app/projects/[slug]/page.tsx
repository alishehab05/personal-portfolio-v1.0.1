import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { NavigationButton } from "@/components/navigation-button"

export const dynamic = "force-static"
export const revalidate = 30

const staticProjects = [
  {
    _slug: "e-commerce-platform",
    _title: "E-Commerce Platform",
    description: {
      plainText: "A full-stack e-commerce solution built with React and Node.js",
      json: { content: [] },
    },
    year: "2024",
    client: { plainText: "Tech Startup" },
    category: ["Web Development", "Full Stack"],
    opengraphImage: {
      url: "/modern-web-development-dashboard-with-code-editor-.jpg",
      width: 1200,
      height: 630,
    },
    media: {
      items: [
        { media: { url: "/modern-web-development-dashboard-with-code-editor-.jpg", alt: "E-commerce dashboard" } },
        { media: { url: "/mobile-app-development-coding-workspace-with-multi.jpg", alt: "Mobile interface" } },
      ],
    },
  },
  {
    _slug: "mobile-app",
    _title: "Mobile Banking App",
    description: {
      plainText: "Cross-platform mobile application for banking services",
      json: { content: [] },
    },
    year: "2024",
    client: { plainText: "Financial Institution" },
    category: ["Mobile Development", "React Native"],
    opengraphImage: {
      url: "/mobile-app-development-coding-workspace-with-multi.jpg",
      width: 1200,
      height: 630,
    },
    media: {
      items: [
        { media: { url: "/mobile-app-development-coding-workspace-with-multi.jpg", alt: "Mobile app interface" } },
      ],
    },
  },
  {
    _slug: "api-service",
    _title: "RESTful API Service",
    description: {
      plainText: "Scalable backend API service with microservices architecture",
      json: { content: [] },
    },
    year: "2023",
    client: { plainText: "Enterprise Client" },
    category: ["Backend Development", "API Design"],
    opengraphImage: {
      url: "/api-development-terminal-with-code-and-database-co.jpg",
      width: 1200,
      height: 630,
    },
    media: {
      items: [
        {
          media: { url: "/api-development-terminal-with-code-and-database-co.jpg", alt: "API development environment" },
        },
      ],
    },
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = staticProjects.find((p) => p._slug === slug)

  if (!project) {
    return {
      title: "Not found",
      description: "Project not found",
    }
  }

  return {
    title: project._title,
    description: project.description.plainText,
    openGraph: {
      url: project.opengraphImage.url,
      images: [
        {
          url: project.opengraphImage.url,
          width: project.opengraphImage.width,
          height: project.opengraphImage.height,
        },
      ],
    },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = staticProjects.find((p) => p._slug === slug)

  if (!project) {
    return notFound()
  }

  const currentProjectIndex = staticProjects.findIndex((p) => p._slug === slug)
  const prevProjectSlug = staticProjects[currentProjectIndex - 1]?._slug
  const nextProjectSlug = staticProjects[currentProjectIndex + 1]?._slug

  return (
    <main className="px-sides my-24">
      <h1 className="text-heading font-black text-balance mb-12">{project._title}</h1>

      <div className="flex flex-col md:grid grid-cols-12 gap-6 md:gap-gap">
        <div className="col-span-5">
          <ProjectAttributes project={project} />
        </div>
        <div className="col-span-6 text-base leading-[1.2] font-semibold text-pretty">
          <p>{project.description.plainText}</p>
        </div>
      </div>

      {/* Media Grid */}
      {project.media.items.length > 0 && (
        <div className="space-y-gap mt-16">
          {(() => {
            const rows = []
            let currentIndex = 0
            let rowIndex = 0

            while (currentIndex < project.media.items.length) {
              const isEvenRow = rowIndex % 2 === 0
              const itemsPerRow = isEvenRow ? 2 : 3
              const colSpan = isEvenRow ? "col-span-6" : "col-span-4"

              const rowItems = []
              for (let i = 0; i < itemsPerRow && currentIndex < project.media.items.length; i++) {
                const mediaItem = project.media.items[currentIndex]
                rowItems.push(
                  <div key={currentIndex} className={colSpan}>
                    <img
                      src={mediaItem.media.url || "/placeholder.svg"}
                      alt={mediaItem.media.alt}
                      className="rounded-[6px] aspect-square hover:rounded-[18px] transition-[border-radius] duration-500 ease-quad-out w-full h-auto object-cover"
                    />
                  </div>,
                )
                currentIndex++
              }

              rows.push(
                <div key={rowIndex} className="grid grid-cols-1 md:grid-cols-12 gap-gap">
                  {rowItems}
                </div>,
              )
              rowIndex++
            }

            return rows
          })()}
        </div>
      )}

      <div className="flex justify-between gap-gap mt-6 md:mt-12">
        <NavigationButton href={prevProjectSlug ? `/projects/${prevProjectSlug}` : undefined} variant="left">
          Previous
        </NavigationButton>
        <NavigationButton href="/">Back</NavigationButton>
        <NavigationButton href={nextProjectSlug ? `/projects/${nextProjectSlug}` : undefined} variant="right">
          Next
        </NavigationButton>
      </div>
    </main>
  )
}

const ProjectAttributes = ({ project }: { project: any }) => {
  const { year, client, category } = project

  return (
    <div className="grid grid-cols-6 gap-x-gap space-y-4 text-base leading-[1.2] font-semibold">
      <div className="contents">
        <p className="opacity-30">Year</p>
        <p className="col-span-5">{year}</p>
      </div>

      {client && (
        <div className="contents">
          <p className="opacity-30">Client</p>
          <p className="col-span-5">{client.plainText}</p>
        </div>
      )}

      {category && category.length > 0 && (
        <div className="contents">
          <p className="opacity-30">Type</p>
          <p className="col-span-5">{category.join(", ")}</p>
        </div>
      )}
    </div>
  )
}
