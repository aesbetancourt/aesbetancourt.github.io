import { useTranslation } from "react-i18next"
import { skills } from "@/lib/data"

const groups = ["ai", "product", "data", "cloud", "trust"] as const

export function Stack() {
  const { t } = useTranslation()

  return (
    <section id="stack">
      <h2>{t("stack.heading")}</h2>
      <dl className="stack">
        {groups.map((group) => (
          <div key={group}>
            <dt>{t(`stack.groups.${group}`)}</dt>
            <dd>{skills[group].join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
