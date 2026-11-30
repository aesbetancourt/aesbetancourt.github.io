// Names such as PostgreSQL or RabbitMQ: a capital letter after a small letter.
const NAME = /(\w*[a-z][A-Z]\w*)/

/** Text with hyphens on narrow screens, but not inside product names. */
export function Prose({ text }: { text: string }) {
  return text.split(NAME).map((part, i) =>
    NAME.test(part) ? (
      <span className="whole" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}
