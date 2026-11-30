import { useTranslation } from "react-i18next"
import { keyFigures } from "@/lib/data"
import { Prose } from "./prose"

const experienceKeys = ["entropy", "vintra", "bita_lead", "bita_dev", "intelix"] as const

function Figure({ value }: { value: string }) {
  if (!value.startsWith("−")) return <b>{value}</b>
  return (
    <b>
      <span className="minus">−</span>
      {value.slice(1)}
    </b>
  )
}

export function Experience() {
  const { t } = useTranslation()

  return (
    <section id="experience">
      <h2>{t("experience.heading")}</h2>
      {experienceKeys.map((key) => {
        const entry = `experience.entries.${key}`
        const bullets = t(`${entry}.bullets`, { returnObjects: true }) as string[]
        return (
          <details key={key} open>
            <summary>
              <span className="years">{t(`${entry}.years`)}</span>
              <span>
                <span className="company">{t(`${entry}.company`)}</span>
                <br />
                {t(`${entry}.role`)}
              </span>
              <span className="one-line">
                <Prose text={t(`${entry}.summary`)} />
              </span>
              <span className="figures">
                {keyFigures[key].map((figure) => (
                  <span key={figure.label}>
                    <Figure value={figure.value} /> {t(`figures.${figure.label}`)}
                  </span>
                ))}
              </span>
            </summary>
            <ul>
              {bullets.map((bullet) => (
                <li key={bullet}>
                  <Prose text={bullet} />
                </li>
              ))}
            </ul>
          </details>
        )
      })}
    </section>
  )
}
