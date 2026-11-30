import { useTranslation } from "react-i18next"
import { socialLinks } from "@/lib/data"

export function Contact() {
  const { t } = useTranslation()

  return (
    <footer id="contact">
      <p className="closing">{t("contact.closing")}</p>
      <p className="links">
        <a href={socialLinks.linkedin}>{t("links.linkedin")}</a>
        <a href={socialLinks.github}>{t("links.github")}</a>
      </p>
    </footer>
  )
}
