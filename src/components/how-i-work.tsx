import { useTranslation } from "react-i18next"

const keys = ["customers", "ai", "production"] as const

export function HowIWork() {
  const { t } = useTranslation()

  return (
    <section id="how">
      <h2>{t("how.heading")}</h2>
      {keys.map((key) => (
        <article className="row brief" key={key}>
          <h3>{t(`how.entries.${key}.title`)}</h3>
          <p>{t(`how.entries.${key}.text`)}</p>
        </article>
      ))}
    </section>
  )
}
