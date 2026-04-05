import { useEffect, useMemo, useRef, useState } from "react"
import { portfolioData } from "../data/portfolioData"
import { autocompleteCommand, executeUserInput } from "../utils/commandHandler"
import { toCommandPrompt } from "../utils/formatters"
import { TerminalInput } from "./TerminalInput"
import { TerminalLine } from "./TerminalLine"

export function TerminalWindow() {
  const [theme, setTheme] = useState(portfolioData.ui.themes.retro.name)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(null)
  const [lines, setLines] = useState(() => [
    {
      id: crypto.randomUUID(),
      command: "",
      output: portfolioData.ui.welcomeBanner,
      animate: false,
    },
  ])
  const [isProcessing, setIsProcessing] = useState(false)
  const viewportRef = useRef(null)

  const prompt = useMemo(
    () =>
      toCommandPrompt(
        portfolioData.personalInfo.promptUser,
        portfolioData.personalInfo.promptHost,
      ),
    [],
  )

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight
    }
  }, [lines, isProcessing])

  const appendLine = (command, output, animate = true) => {
    setLines((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        command,
        output,
        animate,
      },
    ])
  }

  const runCommand = (rawInput) => {
    const actions = executeUserInput(rawInput, portfolioData)

    actions.forEach((action) => {
      if (action.type === "clear") {
        setLines([])
        return
      }

      appendLine(action.commandText, action.lines)
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = input.trim()

    if (!trimmed) {
      return
    }

    setHistory((prev) => [...prev, trimmed])
    setHistoryIndex(null)
    setInput("")
    setIsProcessing(true)

    window.setTimeout(() => {
      runCommand(trimmed)
      setIsProcessing(false)
    }, 280)
  }

  const handleKeyDown = (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault()

      if (!history.length) {
        return
      }

      const nextIndex =
        historyIndex === null ? history.length - 1 : Math.max(historyIndex - 1, 0)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex])
    }

    if (event.key === "ArrowDown") {
      event.preventDefault()

      if (historyIndex === null) {
        return
      }

      const nextIndex = historyIndex + 1

      if (nextIndex >= history.length) {
        setHistoryIndex(null)
        setInput("")
        return
      }

      setHistoryIndex(nextIndex)
      setInput(history[nextIndex])
    }

    if (event.key === "Tab") {
      event.preventDefault()
      const nextValue = autocompleteCommand(input, portfolioData)
      setInput(nextValue)
    }
  }

  const toggleTheme = () => {
    setTheme((current) =>
      current === portfolioData.ui.themes.retro.name
        ? portfolioData.ui.themes.modern.name
        : portfolioData.ui.themes.retro.name,
    )
  }

  return (
    <section className="terminal-shell">
      <header className="terminal-header">
        <div className="terminal-header-left">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>

        <div className="terminal-header-title">
          <strong>{portfolioData.ui.labels.terminalTitle}</strong>
          <small>{portfolioData.ui.labels.terminalSubtitle}</small>
        </div>

        <button className="theme-toggle" onClick={toggleTheme} type="button">
          {portfolioData.ui.labels.themeToggle}: {portfolioData.ui.themes[theme].displayName}
        </button>
      </header>

      <div className="terminal-viewport" ref={viewportRef}>
        {lines.map((entry) => (
          <TerminalLine
            key={entry.id}
            animate={entry.animate}
            command={entry.command}
            lines={entry.output}
            prompt={prompt}
          />
        ))}

        {isProcessing ? (
          <p className="loading-line">{portfolioData.ui.labels.loading}</p>
        ) : null}

        <TerminalInput
          disabled={isProcessing}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          onSubmit={handleSubmit}
          placeholder={portfolioData.ui.placeholders.input}
          prompt={prompt}
          value={input}
        />
      </div>
    </section>
  )
}
