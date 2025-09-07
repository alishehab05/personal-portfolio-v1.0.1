import { SocialLinks } from "@/components/social-links"
import { ProjectItem } from "@/components/project-item"
import { TerminalPrompt, CodeBlock, TechBadge } from "@/components/coding-elements"

export const dynamic = "force-static"
export const revalidate = 30

export default async function Home() {
  const info = {
    heading: "Ali Shehab",
    title: "Ali Shehab",
    socialLinks: {
      items: [
        { _title: "GitHub", link: "https://github.com/alishehab05" },
        {
          _title: "LinkedIn",
          link: "https://www.linkedin.com/in/ali-al-rida-shehab-4aa894375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        },
        { _title: "Instagram", link: "https://www.instagram.com/ali_r.ida?igsh=cGtic3JxZHA0Ynh3" },
        { _title: "Email", link: "mailto:shehabali017@gmail.com" },
        { _title: "Phone", link: "tel:+96178944248" },
      ],
    },
  }

  const projects = { items: [] }

  return (
    <main className="px-sides mb-24">
      {/* hero section */}
      <div className="pt-24 lg:pt-48 flex flex-col lg:grid grid-cols-12 gap-gap">
        <SocialLinks className="max-lg:hidden col-span-5" links={info.socialLinks.items} />
        <div className="col-span-7">
          <div className="mb-6">
            <TerminalPrompt command="whoami" />
          </div>
          <h1 className="text-heading font-black uppercase text-balance mb-4">Ali Shehab</h1>
          <CodeBlock className="mb-6">
            <div className="text-terminal">
              <div>const developer = {"{"}</div>
              <div className="ml-4">name: "Ali Shehab",</div>
              <div className="ml-4">role: "FullStack Developer",</div>
              <div className="ml-4">location: "Lebanon",</div>
              <div className="ml-4">email: "shehabali017@gmail.com",</div>
              <div className="ml-4">phone: "+96178944248",</div>
              <div className="ml-4">passion: "Building innovative web solutions",</div>
              <div className="ml-4">status: "Available for opportunities"</div>
              <div>{"}"}</div>
            </div>
          </CodeBlock>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Lines of Code</div>
              <div className="text-2xl font-bold text-primary">50,000+</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Projects Built</div>
              <div className="text-2xl font-bold text-primary">25+</div>
            </div>
          </div>

          <div className="mb-8">
            <TerminalPrompt command="cat ./tech-stack.json" />
            <CodeBlock className="mt-2">
              <div className="text-terminal">
                <div>{"{"}</div>
                <div className="ml-4">"frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS"],</div>
                <div className="ml-4">"backend": ["Node.js", "Express", "Python", "PostgreSQL"],</div>
                <div className="ml-4">"tools": ["Git", "Docker", "AWS", "Vercel"],</div>
                <div className="ml-4">"currently_learning": ["GraphQL", "Rust", "Machine Learning"]</div>
                <div>{"}"}</div>
              </div>
            </CodeBlock>
          </div>

          <div className="flex flex-wrap gap-2">
            <TechBadge>React</TechBadge>
            <TechBadge>Next.js</TechBadge>
            <TechBadge>TypeScript</TechBadge>
            <TechBadge>Node.js</TechBadge>
            <TechBadge>Python</TechBadge>
            <TechBadge>PostgreSQL</TechBadge>
          </div>
        </div>
      </div>

      <section className="pt-24">
        <div className="mb-8">
          <TerminalPrompt command="ls -la ./projects" />
        </div>

        {projects.items.length > 0 ? (
          <>
            <div className="mb-12">
              <ProjectItem project={projects.items[0]} mode="featured" />
            </div>
            {projects.items.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gap">
                {projects.items.slice(1).map((project) => (
                  <ProjectItem key={project._slug} project={project} mode="grid" />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gap">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <img
                src="/modern-web-development-dashboard-with-code-editor-.jpg"
                alt="E-commerce Platform"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">E-commerce Platform</h3>
                <p className="text-muted-foreground mb-4">
                  Full-stack e-commerce solution with React, Node.js, and PostgreSQL
                </p>
                <div className="flex flex-wrap gap-2">
                  <TechBadge>React</TechBadge>
                  <TechBadge>Node.js</TechBadge>
                  <TechBadge>PostgreSQL</TechBadge>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <img
                src="/mobile-app-development-coding-workspace-with-multi.jpg"
                alt="Task Management App"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Task Management App</h3>
                <p className="text-muted-foreground mb-4">
                  Real-time collaboration tool with Next.js and WebSocket integration
                </p>
                <div className="flex flex-wrap gap-2">
                  <TechBadge>Next.js</TechBadge>
                  <TechBadge>WebSocket</TechBadge>
                  <TechBadge>MongoDB</TechBadge>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <img
                src="/api-development-terminal-with-code-and-database-co.jpg"
                alt="REST API Service"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">REST API Service</h3>
                <p className="text-muted-foreground mb-4">Scalable microservices architecture with Python and Docker</p>
                <div className="flex flex-wrap gap-2">
                  <TechBadge>Python</TechBadge>
                  <TechBadge>FastAPI</TechBadge>
                  <TechBadge>Docker</TechBadge>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
