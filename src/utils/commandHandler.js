import { formatBullet, formatKeyValue, formatSectionTitle } from "./formatters"

function normalizeProjectName(value = "") {
  return value.trim().toLowerCase()
}

function parseInputToCommands(rawInput) {
  return rawInput
    .split(/&&|;/g)
    .map((part) => part.trim())
    .filter(Boolean)
}

function tokenizeCommand(command) {
  const [name = "", ...args] = command.trim().split(/\s+/)
  return {
    name: name.toLowerCase(),
    args,
  }
}

function resolveSectionTitle(data, labelKey) {
  const title = data.ui.labels[labelKey]
  return formatSectionTitle(title)
}

function buildHelpOutput(data) {
  const header = [resolveSectionTitle(data, "helpHeader")]
  const lines = Object.entries(data.commands).map(([cmd, desc]) =>
    `${cmd.padEnd(12, " ")} ${desc}`,
  )
  return [...header, ...lines]
}

function buildAboutOutput(data) {
  const lines = [resolveSectionTitle(data, "aboutHeader")]
  data.personalInfo.details.forEach((detail) => {
    lines.push(formatKeyValue(detail.label, detail.value))
  })
  lines.push(data.personalInfo.intro)
  return lines
}

function buildSkillsOutput(data) {
  const lines = [resolveSectionTitle(data, "skillsHeader")]
  data.skills.forEach((group) => {
    lines.push(`${group.category}:`)
    group.items.forEach((item) => lines.push(formatBullet(item)))
    lines.push("")
  })
  return lines
}

function buildProjectsOutput(data) {
  const lines = [resolveSectionTitle(data, "projectsHeader")]
  data.projects.forEach((project) => {
    lines.push(`${project.name} -> ${project.title}`)
  })
  lines.push("")
  lines.push(data.ui.labels.projectsUsageHint)
  return lines
}

function buildProjectDetailsOutput(data, projectName) {
  const key = normalizeProjectName(projectName)
  const project = data.projects.find((entry) => entry.name === key)

  if (!project) {
    return [data.ui.labels.noProjectFound]
  }

  const lines = [
    resolveSectionTitle(data, "projectHeader"),
    formatKeyValue(data.ui.labels.projectHeader, project.title),
    project.description,
    formatKeyValue(data.ui.labels.projectTechLabel, project.tech.join(", ")),
  ]

  Object.entries(project.links).forEach(([label, href]) => {
    lines.push(formatKeyValue(`${data.ui.labels.linkLabel} ${label}`, href))
  })

  return lines
}

function buildProfilesOutput(data) {
  if (!data.codingProfiles.length) {
    return [data.ui.labels.noProfilesFound]
  }

  const lines = [resolveSectionTitle(data, "profilesHeader")]
  data.codingProfiles.forEach((profile) => {
    lines.push(formatKeyValue(data.ui.labels.platformLabel, profile.platform))
    lines.push(formatKeyValue(data.ui.labels.usernameLabel, profile.username))
    lines.push(formatKeyValue(data.ui.labels.linkLabel, profile.link))
    lines.push(`${data.ui.labels.profileStatsLabel}:`)
    profile.stats.forEach((item) => lines.push(formatBullet(item)))
    lines.push("")
  })

  return lines
}

function buildAchievementsOutput(data) {
  if (!data.achievements.length) {
    return [data.ui.labels.noAchievementsFound]
  }

  const lines = [resolveSectionTitle(data, "achievementsHeader")]
  data.achievements.forEach((achievement) => {
    lines.push(achievement.title)
    achievement.details.forEach((item) => lines.push(formatBullet(item)))
    lines.push("")
  })

  return lines
}

function buildLeadershipOutput(data) {
  if (!data.leadership.length) {
    return [data.ui.labels.noLeadershipFound]
  }

  const lines = [resolveSectionTitle(data, "leadershipHeader")]
  data.leadership.forEach((entry) => {
    lines.push(formatKeyValue(data.ui.labels.roleLabel, entry.role))
    lines.push(formatKeyValue(data.ui.labels.organizationLabel, entry.organization))
    lines.push(formatKeyValue(data.ui.labels.impactLabel, entry.impact))
    lines.push("")
  })

  return lines
}

function buildEventsOutput(data) {
  if (!data.eventsHosted.length) {
    return [data.ui.labels.noEventsFound]
  }

  const lines = [resolveSectionTitle(data, "eventsHeader")]
  data.eventsHosted.forEach((event) => {
    lines.push(formatKeyValue(data.ui.labels.titleLabel, event.title))
    lines.push(formatKeyValue(data.ui.labels.descriptionLabel, event.description))
    lines.push("")
  })

  return lines
}

function buildContactOutput(data) {
  if (!data.contact.length) {
    return [data.ui.labels.noContactFound]
  }

  const lines = [resolveSectionTitle(data, "contactHeader")]
  data.contact.forEach((entry) => {
    lines.push(formatKeyValue(entry.label, entry.href))
  })

  return lines
}

function buildDateOutput(data) {
  return [formatKeyValue(data.ui.labels.currentDateLabel, new Date().toString())]
}

function buildWhoamiOutput(data) {
  return [data.personalInfo.name]
}

export function getCommandNames(data) {
  return Object.keys(data.commands)
}

function getUnknownCommandSuggestions(input, data) {
  const names = getCommandNames(data)
  const matches = names.filter((name) => name.startsWith(input.toLowerCase()))
  if (!matches.length) {
    return []
  }
  return [
    `${data.ui.labels.unknownCommandSuggestions}: ${matches.join(", ")}`,
  ]
}

export function executeUserInput(rawInput, data) {
  const commandEntries = parseInputToCommands(rawInput)
  const actions = []

  if (!commandEntries.length) {
    return actions
  }

  const handlers = {
    help: () => ({ type: "output", lines: buildHelpOutput(data) }),
    about: () => ({ type: "output", lines: buildAboutOutput(data) }),
    skills: () => ({ type: "output", lines: buildSkillsOutput(data) }),
    projects: () => ({ type: "output", lines: buildProjectsOutput(data) }),
    project: ({ args }) => ({
      type: "output",
      lines: buildProjectDetailsOutput(data, args.join(" ")),
    }),
    profiles: () => ({ type: "output", lines: buildProfilesOutput(data) }),
    achievements: () => ({
      type: "output",
      lines: buildAchievementsOutput(data),
    }),
    leadership: () => ({ type: "output", lines: buildLeadershipOutput(data) }),
    events: () => ({ type: "output", lines: buildEventsOutput(data) }),
    contact: () => ({ type: "output", lines: buildContactOutput(data) }),
    clear: () => ({ type: "clear" }),
    whoami: () => ({ type: "output", lines: buildWhoamiOutput(data) }),
    date: () => ({ type: "output", lines: buildDateOutput(data) }),
  }

  commandEntries.forEach((commandText) => {
    const parsed = tokenizeCommand(commandText)
    const handler = handlers[parsed.name]

    if (!handler) {
      actions.push({
        type: "output",
        commandText,
        lines: [
          data.ui.labels.unknownCommand,
          ...getUnknownCommandSuggestions(parsed.name, data),
        ],
      })
      return
    }

    actions.push({
      commandText,
      ...handler(parsed),
    })
  })

  return actions
}

export function autocompleteCommand(input, data) {
  const trimmed = input.trim()

  if (!trimmed || /\s/.test(trimmed)) {
    return input
  }

  const names = getCommandNames(data)
  const matches = names.filter((name) => name.startsWith(trimmed.toLowerCase()))

  if (matches.length === 1) {
    return `${matches[0]} `
  }

  return input
}
