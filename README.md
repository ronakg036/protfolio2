# Terminal Portfolio (React)

Interactive CLI-style portfolio website built with React + Vite.

## Features

- Terminal-like UI with command prompt
- Command map driven architecture
- Centralized portfolio data in one file
- Command history navigation (Arrow Up/Down)
- Autocomplete with Tab
- Multi-command support with `;` or `&&`
- Fake loading effect before output
- Theme switch (Retro Green / Modern White)
- Responsive layout for desktop and mobile

## Folder Structure

```text
src/
	components/
	pages/
	data/
	utils/
	styles/
```

## Central Data Source

All profile content is stored in:

- `src/data/portfolioData.js`

This includes:

- Personal info
- Command descriptions
- Skills
- Projects + project links
- Achievements (LeetCode, Codeforces)
- Contact links
- UI labels and messages

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Supported Commands

- `help`
- `about`
- `skills`
- `projects`
- `project [name]`
- `profiles`
- `achievements`
- `leadership`
- `events`
- `contact`
- `clear`
- `whoami`
- `date`

## Example Command Execution

```text
ronak@portfolio:~$ help
=== Available Commands ===
help         Show all available commands
about        Show introduction and profile summary
skills       List technical skills
projects     Show all projects or details with projects [name]
...

ronak@portfolio:~$ project campus-connect
=== Project ===
Project: Campus Connect
A student-centric collaboration platform for posting updates, sharing resources, and connecting peers within campus communities.
Tech: React, Node.js, Express, MongoDB
Link github: https://github.com/ronakgondaliya/campus-connect
Link demo: https://campus-connect-demo.vercel.app

ronak@portfolio:~$ about ; profiles ; contact
...multiple command outputs rendered sequentially...
```
