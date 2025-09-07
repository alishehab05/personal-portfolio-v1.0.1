import { HeaderLink } from "./link"
import { Contact } from "./contact"
import { MobileMenu } from "./mobile-menu"
import { TransitionTrigger } from "../transition-trigger"

const links = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
]

const personalInfo = {
  title: "Ali Shehab",
  subtitle: "FullStack Developer",
  email: "shehabali017@gmail.com",
  phone: "+96178944248",
  socialLinks: {
    items: [
      {
        link: "https://github.com/alishehab05",
        _title: "GitHub", // Changed from label to _title to match contact component interface
      },
      {
        link: "https://www.linkedin.com/in/ali-al-rida-shehab-4aa894375",
        _title: "LinkedIn", // Changed from label to _title to match contact component interface
      },
      {
        link: "https://www.instagram.com/ali_r.ida?igsh=cGtic3JxZHA0Ynh3",
        _title: "Instagram", // Changed from label to _title to match contact component interface
      },
    ],
  },
}

export const Header = () => {
  return (
    <header className="px-sides flex justify-between md:grid grid-cols-12 gap-gap h-header items-center sticky top-0 z-50 bg-background">
      <TransitionTrigger
        href="/"
        className={
          "text-teal-600 dark:text-teal-400 col-span-5 font-black uppercase cursor-pointer w-max hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
        }
      >
        <span>{personalInfo.title}</span>
      </TransitionTrigger>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-2 col-span-4">
        {links.map((item) => (
          <HeaderLink key={item.label} href={item.href}>
            {item.label}
          </HeaderLink>
        ))}
        <Contact info={personalInfo}>
          <button className="font-semibold text-teal-600 dark:text-teal-400 transition-all duration-300 ease-quad-out hover:text-teal-700 dark:hover:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 px-3 py-1 rounded-md">
            Contact
          </button>
        </Contact>
      </nav>

      {/* Mobile Menu */}
      <div className="md:hidden col-span-4 justify-self-end">
        <MobileMenu info={personalInfo} />
      </div>

      <p className={"hidden md:block text-teal-600/70 dark:text-teal-400/70 font-semibold col-span-3 justify-self-end"}>
        {personalInfo.subtitle}
      </p>
    </header>
  )
}
