import { ContactItem } from "./contact-item"
import { SocialLinks } from "../social-links"

export const Footer = () => {
  const personalInfo = {
    title: "Ali Shehab",
    subtitle: "FullStack Developer",
    email: "shehabali017@gmail.com",
    phone: "+96178944248",
    socialLinks: {
      items: [
        { link: "https://github.com/alishehab05", _title: "GitHub" },
        {
          link: "https://www.linkedin.com/in/ali-al-rida-shehab-4aa894375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
          _title: "LinkedIn",
        },
        { link: "https://www.instagram.com/ali_r.ida?igsh=cGtic3JxZHA0Ynh3", _title: "Instagram" },
      ],
    },
  }

  return (
    <footer className="px-sides flex flex-col lg:grid grid-cols-12 gap-6 lg:gap-gap py-12 border-t border-teal-200 dark:border-teal-800">
      <SocialLinks links={personalInfo.socialLinks.items} className="col-span-3" />
      <div className="col-span-9 flex flex-col space-y-4 lg:space-y-0">
        <ContactItem
          label="Email"
          value={personalInfo.email}
          href={`mailto:${personalInfo.email}`}
          ariaLabel="Email link"
        />
        <ContactItem
          label="Phone"
          value={personalInfo.phone}
          href={`tel:${personalInfo.phone}`}
          ariaLabel="Phone link"
        />
        <p className="text-teal-600 dark:text-teal-400 font-semibold opacity-70 mt-12 text-sm">
          © 2025 Ali Shehab. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
