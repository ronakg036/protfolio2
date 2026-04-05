function linkifyLine(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  const parts = text.split(urlRegex)

  return parts.map((part, index) => {
    if (!part.match(urlRegex)) {
      return <span key={`${part}-${index}`}>{part}</span>
    }

    return (
      <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer">
        {part}
      </a>
    )
  })
}

export function TerminalLine({ prompt, command, lines = [], animate = true }) {
  return (
    <div className="terminal-line-block">
      {command ? (
        <div className="terminal-command-row">
          <span className="terminal-prompt">{prompt}</span>
          <span className="terminal-command">{command}</span>
        </div>
      ) : null}

      <div className="terminal-output-block">
        {lines.map((line, index) => (
          <p
            className={`terminal-output-line ${animate ? "animate-in" : ""}`}
            style={{ animationDelay: `${index * 45}ms` }}
            key={`${line}-${index}`}
          >
            {linkifyLine(line || " ")}
          </p>
        ))}
      </div>
    </div>
  )
}
