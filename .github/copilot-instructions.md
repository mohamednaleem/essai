# ESSAI Apartments: repository instructions

## Before changing code

- Inspect the relevant code, existing instructions, worktree changes, and available project assets first. Preserve unrelated work and keep changes focused on the request.
- Read the relevant installed Next.js guide under `node_modules/next/dist/docs/` before writing Next.js code. Follow any applicable upgrade reminders and deprecations.
- If the user asks only for advice, a plan, or an inspection, do not implement changes. Ask for clarification when a material product decision or source of truth is unclear.

## Workflow and communication

- Start planned improvement work by reading `todo.md` and `plan.md` and checking what already exists. If the user has not selected the next task, ask which one to take up before implementation.
- Before implementing the selected task, record its scope, decisions, dependencies, and verification approach in `plan.md`. Implement only the agreed scope.
- After implementation, update `todo.md` and add concise notes to `plan.md`: what changed, relevant files, checks actually performed, and any remaining work or blockers. Mark an item complete only after verifying it; do not duplicate existing work or claim planned features are finished.
- Communicate in friendly, natural Chennai Tamil mixed with commonly used English technical terms. Use short, clear explanations in the right order; avoid formal Tamil and complicated English. Explain decisions and use practical examples when useful.
- Before implementation, briefly explain what will change, why, which files are expected to change, and any effect on existing functionality. Wait for approval when required.
- After implementation, summarize the changes, exact files, checks performed, remaining issues, and the next step. Do not claim unverified results.
- Write Copilot prompts in professional English and keep code, commands, and identifiers in English; explain commands in simple Chennai Tamil.

## Project architecture

- This is an existing Next.js App Router, React, and TypeScript site. `src/app/page.tsx` composes the page, `src/app/layout.tsx` supplies metadata, and `src/app/globals.css` contains the global design system and responsive styles.
- Keep project facts, navigation, residences, facilities, gallery data, and the WhatsApp helper consistent with `src/data/project.ts`. Reuse existing components and `@/` imports; isolate client-side interactivity in client components.
- Preserve the existing architectural identity, responsive navigation, gallery, scroll controls, FAQ assistant, video, and enquiry flow unless the request explicitly changes them. Use existing design tokens, typography, spacing, and dependencies.
- Keep TypeScript strict and use semantic HTML, accessible names, visible focus, keyboard support, and reduced-motion behavior. Ensure floating controls do not overlap content and test for horizontal overflow.

## Content, media, and privacy

- Use verified project content and approved assets only. Do not invent prices, availability, construction status, facilities, landmarks, travel times, floor plans, or testimonials. Preserve existing uncertainty about rooftop facility completion and operation.
- Use `whatsappHref` and the contact data in `src/data/project.ts` for WhatsApp handoffs. A viewing request is an enquiry, not a confirmed appointment. Do not collect, store, or transmit personal data beyond the explicitly requested flow.
- Preserve the original promotional video and photographs. Do not replace, crop, re-encode, or delete originals without explicit permission. Optimized derivatives must not overwrite originals and must retain an appropriate visual quality.
- The video uses an optional synchronized audio fallback for browsers without AAC support. Preserve user-initiated playback, native controls, full-frame portrait display, audio synchronization, and error handling when modifying it.
- Do not add a backend, database, authentication, analytics, third-party embed, or external AI service without an explicit request and approval.

## Static deployment and validation

- GitHub Pages builds use `GITHUB_PAGES=true`, `output: "export"`, and the `/essai` base path in `next.config.ts`. Images are unoptimized on Pages. Make public asset URLs respect `NEXT_PUBLIC_BASE_PATH`; preserve local behavior.
- `npm run typecheck` is the available TypeScript check. There are no test or lint scripts in `package.json`; use focused browser checks for affected behavior and report what was actually tested.
- Verify responsive layout, accessibility, and relevant failure or empty states for the change. Verify Pages asset paths when media or routing changes. Avoid long builds or full suites unless specifically requested or approved.
- Do not commit, push, merge, or deploy without explicit approval, and do not modify unrelated files. Explain risks before destructive operations.

For the planned improvements, see [plan.md](../plan.md) and [todo.md](../todo.md). Reusable workflow: [master.prompt.md](prompts/master.prompt.md).
