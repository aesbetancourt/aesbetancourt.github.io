import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { certifications } from "@/lib/data"

function Lines({ lines }: { lines: string[] }) {
  return (
    <p>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  )
}

export function Education() {
  const { t } = useTranslation()

  return (
    <section id="education">
      <h2>{t("education.heading")}</h2>
      <div className="columns">
        <div>
          <h3>{t("education.degree")}</h3>
          <Lines lines={[t("education.school"), t("education.years")]} />
        </div>
        <div>
          <h3>{t("education.certifications")}</h3>
          <Lines lines={certifications} />
        </div>
        <div>
          <h3>{t("languages.heading")}</h3>
          <Lines lines={t("languages.lines", { returnObjects: true }) as string[]} />
        </div>
      </div>
    </section>
  )
}
