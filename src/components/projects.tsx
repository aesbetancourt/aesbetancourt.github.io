import { useTranslation } from "react-i18next"
import { projects } from "@/lib/data"
import { Prose } from "./prose"

export function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects">
      <h2>{t("projects.heading")}</h2>
      {projects.map(({ key, name, url, site, stack }) => {
        const bullets = t(`projects.entries.${key}.bullets`, { returnObjects: true }) as string[]
        return (
          <article className="row" key={key}>
            <div>
              <h3>{name}</h3>
              <p className="links">
                {site && (
                  <a href={site} aria-label={t("projects.websiteOf", { name })}>
                    {t("projects.website")}
                  </a>
                )}
                <a href={url} aria-label={t("projects.sourceOf", { name })}>
                  {t("projects.source")}
                </a>
              </p>
            </div>
            <div>
              <p className="tagline">{t(`projects.entries.${key}.tagline`)}</p>
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>
                    <Prose text={bullet} />
                  </li>
                ))}
              </ul>
              <p className="made-with">{stack.join(", ")}</p>
            </div>
          </article>
        )
      })}
    </section>
  )
}
