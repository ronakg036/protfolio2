export function formatSectionTitle(title) {
  return `\n=== ${title} ===`
}

export function formatKeyValue(key, value) {
  return `${key}: ${value}`
}

export function formatBullet(text) {
  return `- ${text}`
}

export function toCommandPrompt(promptUser, promptHost) {
  return `${promptUser}@${promptHost}:~$`
}
