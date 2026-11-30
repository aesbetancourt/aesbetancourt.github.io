import { useTranslation } from "react-i18next"
import portraitAvif from "@/assets/portrait.avif"
import portraitWebp from "@/assets/portrait.webp"
import { socialLinks } from "@/lib/data"

export function Hero() {
  const { t } = useTranslation()

  return (
    <header className="hero" id="top">
      <div className="intro">
        <h1>Alejandro Sánchez</h1>
        <p className="role">{t("hero.role")}</p>
        <p className="summary">{t("hero.summary")}</p>
        <nav>
          <a href="#experience">{t("nav.work")}</a>
          <a href="#projects">{t("nav.projects")}</a>
          <a href={socialLinks.linkedin}>{t("links.linkedin")}</a>
          <a href={socialLinks.github}>{t("links.github")}</a>
        </nav>
      </div>
      <picture className="portrait">
        <source type="image/avif" srcSet={portraitAvif} />
        <img src={portraitWebp} alt={t("hero.portrait")} width={940} height={1204} fetchPriority="high" />
      </picture>
    </header>
  )
}
