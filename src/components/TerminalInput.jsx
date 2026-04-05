export function TerminalInput({
  prompt,
  value,
  onChange,
  onSubmit,
  onKeyDown,
  placeholder,
  disabled,
}) {
  return (
    <form className="terminal-input-row" onSubmit={onSubmit}>
      <label className="terminal-prompt" htmlFor="terminal-input">
        {prompt}
      </label>
      <input
        autoComplete="off"
        autoFocus
        className="terminal-input"
        disabled={disabled}
        id="terminal-input"
        name="terminal-input"
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        spellCheck={false}
        type="text"
        value={value}
      />
      <span className="cursor" aria-hidden="true" />
    </form>
  )
}
