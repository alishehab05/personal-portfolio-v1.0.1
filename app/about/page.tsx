import type { Metadata } from "next"

const personalData = {
  aboutPhoto: "/professional-developer-workspace-with-multiple-mon.jpg",
  bio: "Hello! I'm Ali Shehab, a passionate FullStack Developer from Lebanon who thrives on transforming innovative ideas into powerful digital solutions. With expertise spanning both frontend and backend development, I specialize in creating scalable web applications that deliver exceptional user experiences. My journey in tech began with a curiosity for problem-solving, which has evolved into a deep passion for clean code, modern frameworks, and cutting-edge technologies. I believe in writing code that not only works flawlessly but is also maintainable and elegant. When I'm not immersed in development, you'll find me exploring emerging technologies, contributing to open-source projects, mentoring fellow developers, or sharing insights with the global tech community.",
  skills:
    "Frontend: React, Next.js, TypeScript, Tailwind CSS, HTML5/CSS3 • Backend: Node.js, Express, Python, RESTful APIs, GraphQL • Databases: MongoDB, PostgreSQL, MySQL, Redis • Cloud & DevOps: AWS, Vercel, Docker, Git/GitHub • Tools: VS Code, Figma, Postman, Linux/Unix",
}

export const dynamic = "force-static"
export const revalidate = 30

export const metadata: Metadata = {
  title: "About",
}

export default async function About() {
  return (
    <main className="px-sides my-24 min-h-fold">
      <h1 className="lg:hidden text-heading font-black uppercase text-balance mb-6">About</h1>
      <div className="flex flex-col lg:grid grid-cols-12 gap-gap">
        <div className="col-span-5">
          <img
            src={personalData.aboutPhoto || "/placeholder.svg"}
            alt="Ali Shehab - Professional developer workspace"
            className="w-full h-auto rounded"
            loading="eager"
          />
        </div>
        <div className="col-span-7 flex flex-col py-2">
          <h1 className="sr-only">About</h1>
          <div className="flex flex-col divide-y divide-border">
            <AboutSection title="Bio" content={personalData.bio} />
            <AboutSection title="Skills" content={personalData.skills} />
          </div>
        </div>
      </div>
    </main>
  )
}

const AboutSection = ({
  title,
  content,
}: {
  title: string
  content: string
}) => {
  return (
    <div className="grid grid-cols-4 lg:grid-cols-7 gap-gap py-3 first:pt-0 last:pb-0">
      <h2 className="text-teal-600 dark:text-teal-400 font-semibold opacity-70 lg:col-span-2">{title}</h2>
      <div className="col-span-3 lg:col-span-4">
        <div className="text-base leading-[1.2] font-semibold text-balance">
          <p>{content}</p>
        </div>
      </div>
    </div>
  )
}
