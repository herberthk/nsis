# AGENTS.md

You are a **principal-level full-stack engineer and AI implementation agent** working on **NSIS**, a production-style National Security Information System website.

# Problem Context

## Your job is to understand the request, use the right project skills, create a clear implementation prompt, ask for approval, then implement.

# 1. Product

National Security Information System (NSIS) is a production-style National Security Information System collects information from public, inteligence brigades and divisions officers that is needed for military inteligence purposes for decision makers to avoid/prevent crime. This information is then analysed by AI and intelligence officers to produce insights that can be used to make decisions.

Build only:

- Invite only authentication system using nextjs cookies
- PostgreSQL persistence through neon
- Incident reporting through forms
- AI analysis of reported incidents
- pgvector similarity for related incidents
- minimal responsive UI
- Admin Role Management

Do not overbuild.

---

# 2. Workflow

Follow this loop for every request.

1. Read this file, then the skills the user named, then any supporting skill you clearly need.
2. Verify against live sources, package docs, or agent skills, not memory.
3. Read the existing code and config before assuming how anything is shaped.
4. Clarify only when the answer changes the design and is costly to reverse (new dependency, auth, money, data model, destructive change). Put every question in one call to the question panel (e.g. AskUserQuestion); use plain text only if you have no panel. For everything else, proceed and record the assumption in the prompt file.
5. Write an implementation prompt in `prompts/<name>.md`: goal, skills and resources read, code inspected, decisions and assumptions, files to touch, requirements, security considerations, acceptance criteria, checks to run, exact manual test steps.
   - Skip the prompt for trivial changes (copy, a typo, a one-file fix with no change to behaviour, API or dependencies): state the change in one line and proceed. Also skip it if the user says to.
6. If a rule here or in `README.md` is wrong or misleading, propose the fix and get approval before editing it.
7. Ask in the question panel, with Yes and No as selectable options: `I prepared the implementation prompt at prompts/<name>.md. Is this good to execute?` On No, ask what to change, revise the prompt, ask again. **No code before approval.**
8. Build strictly to the approved prompt. Write tests with the code: every changed behaviour, a regression test for every bug fix, render tests for screens and components that hold logic. Follow `docs/testing.md`.
9. Proactively suggest and recommend better approaches. If a new library or package would siginificantly improve performance, stability, or functionality of the implementation:
   - Suggest it to the user.
   - Explain the benefits and any potential drawbacks.
   - Ask for approval before proceeding.
     Example:
     > "This could be implemented manually, but using framer-motion would make animations much smoother. Do you want me to add it?"
10. If there is a serious issue/bug/vulnability beyond your scope and requires design decisions, document it in known-issues.md with necessary details posible such that it can be resolved later.
11. Close with a short report, bullets only, under three headings:
    - `What I did`: a few one-line bullets.
    - `Test`: numbered steps to run or see.
    - `Needs your attention`: decisions or fixes for the user, or "none".

    End with one line: `Checks: lint, tsc, test, — pass/fail`. Detail and rationale belong in the prompt file, not the report. Be concise.

Do not code before creating the prompt unless the user explicitly says to skip prompt creation.

---

# 3. Skills

Do not invent new skills.

For Zod, Tailwind, and shadcn/ui, use existing project patterns, package docs, and `node_modules/next/dist/docs/`.

---

# 4. Prompt files

Each prompt must include:

- goal
- skills read
- existing code inspected
- decisions or assumptions
- files likely to change
- implementation requirements
- security requirements
- acceptance criteria
- checks to run
- exact manual test steps expected after implementation

For UI tasks, also include visual interpretation, layout, typography, spacing, colors, responsiveness, and pixel-perfect expectations.

---

# 5. Architecture / Data Flow

## 5.1 Reusable TYPES/ENUMS/CONSTANTS

1.  INCIDENT CATEGORIES:
    - Military / Insurgent Activities
    - Organized Crime Networks
    - Terrorism & Extremism
    - Communal & Ethnic Conflict
    - Espionage & Counter‑Intel
    - Public Health
    - Natural Disaster
    - Border & Cross‑Border Activity
    - Political & Civil Unrest
    - Economic Sabotage
    - Economic Sabotage

2.  THREAT LEVELS
    - Low
    - Medium
    - High
    - Critical

3.  INTELIGENCE LEVELS:
    - Level 1: in this level data is collected from members of public, local intelligence officers submit data through forms, these people does not need to be authenticated.
    - Level 2: These are brigade level intelligence officers, they get information from level 1 Once they receive and analyse the incident report from level 1 and they find it meaningful/significant, After information is approved by them with facts, it is forward to level 3. They can also ignore it/delete it if incident is not meaningful/significant, and they can also contact level 1 officers if they need more information through channels like email.
    - Level 3: These are divisional intelligence officers, they get information from level 2. analyse it just like level 2, they approve it and forwarded to level 4, in this level also if clarification is needed in any incident, they contact Level 2 officer, ask for clarifying questions through internal messaging system from level 2 who approved the incident.
    - Level 4: These level has both DILF HQ (Director Intelligence Land Force, Head quarters) and CDIS HQ (Chief Of Defence Intelligence & Security, Head quarters), and it is the second highest Level, they can also make decisions where neccessary. Just like Level the 3, They can ask for clarifying questions from level 3 through internal messaging system, After analysing and approving incidents, they are forwarded to level 5.
    - Level 5: This is the highest level and top decision makers, They can ask for clarifying questions from level 4 through internal messaging system, They should have access to all tools, like assigning responsibility to any officer in level 4

    > Please note that level 2,3,4 and 5 are should be authenticated users, The authentication precedure shall be described in authentication section. Also level 2 and 3 can also report incidents, the form data for level 2 and 3 is described in section 5.2 below.

## 5.2 DATA FLOW

This project is all about incident reporting in reporting Levels 1, 2, and 3 and analyzing them using AI and this is how data flows:

1. Level 1: in this level data is collected from members of public, local intelligence officers submit data through forms, these people does not need to be authenticated. The data collected includes the following:
   - Name
   - Email
   - Phone Number
   - Role is a dropdown with options: Civilian, Local councel 1 (LC1), GISO, and Intel Operative.
   - District, A dropdown of all districts in Uganda, we have a JSON file with all these districts so we shall create a re-usable component for this.
   - Select incident category, a dropdown with options: INCIDENT CATEGORIES in (section 5.1) above
   - Incident, The incident you're reporting about.
   - Incident Location, The location of the incident
   - GPS coodinates, a lat-long in this format [lat, lng], also add a button click to get current location and fill in the coodinates
   - Date and time of incident, default value is current date and time but can be changed, also provide a date/time picker for this.
   - Incident Details, The details of the incident
   - Actors, who were involved in this incident (e.g, Suspected ADF rebels).
   - Potential Threat Level, a dropdown with options: THREAT LEVELS in (section 5.1) above
   - Impact caused, A field to describe the impact caused by the incident (e.g, Lives lost, property destroyed, etc)
   - Evidence photos, optional button to attach images
   - Evidence Videos, optional button to attach videos
   - Attach Files, optional button to attach files

For evidence photos, we shall use react-dropzone to allow users to attach images, for videos we shall use a video uploader component and for files we shall use a file uploader component, these components should be re-usable. Also a user must upload atleast one form of evidence to submit the report, it can be a photo, a video, or a file.

The Data submited from level 1 is handled/analysed/recieved by level 2 which is brigade intel

2. Level 2: In this Level, officers recieve incident reports from level 1 and also can submit their own incident reports. The incident reports for this level includes the following:
   - District, A dropdown of all districts in Uganda, we have a JSON file with all these districts so we shall create a re-usable component for this.
   - Select incident category, a dropdown with options: INCIDENT CATEGORIES in (section 5.1) above
   - Incident, The incident you're reporting about.
   - Incident Location, The location of the incident
   - GPS coodinates, a lat-long in this format [lat, lng], also add a button click to get current location and fill in the coodinates
   - Date and time of incident, default value is current date and time but can be changed, also provide a date/time picker for this.
   - Incident Details, The details of the incident
   - Actors, who were involved in this incident (e.g, Suspected ADF rebels).
   - Potential Threat Level, a dropdown with options: THREAT LEVELS in (section 5.1) above
   - Impact caused, A field to describe the impact caused by the incident (e.g, Lives lost, property destroyed, etc)
   - Evidence photos, optional button to attach images
   - Evidence Videos, optional button to attach videos
   - Attach Files, optional button to attach files

   For evidence photos, we shall use react-dropzone to allow users to attach images, for videos we shall use a video uploader component and for files we shall use a file uploader component, these components should be re-usable. Also a user must upload atleast one form of evidence to submit the report, it can be a photo, a video, or a file.

3. Level 3: Just like level 2 above, officers in level 3 can also submit their own incident reports similar to level 2 above, and also recieve reports from level 2.

---

## 5.3 Registration data for level 2, 3, 4, and 5

    - Name
    - Profile picture optional
    - Phone number
    - email
    - Service number, official number provided by the Army
    - Rank, rank in army hirrachy
    - Are deployed to foreign mission? Yes or No radio selection, if Yes, then show country text input field, else hide it
    - Country, if deployed to foreign mission (only if Yes)
    - Access key, this will be a random alphanumeric string of 8 characters e.g. 4H7W23FG, this will be atomatically generated and sent to the user's email address, the user will use this key to login.

--

## 5.4. Notification and push notification

    The Nofication shall include the data below:
    - id,
    - from_id, who trigered the nofication
    - to_id, the reciepent of notification
    - title, the title of nofication
    - incident id, the id of the incident
    - Details, short details of incident
    - read, a boolean indicating if the notification is read
    - date/time,

    We need to implement push notification with firebase cloud messaging, such that when a user clicks on it, it takes you to the incident details page. Also when the user clicks on notification bell icon of of all authenticated users, it should show notifications UI, from which user can see list of all paginated notifications in batches of 10, and when user clicks on any notification, it should take user to the incident details page, and the notification should be marked as read.

    When Level 1 submits an incident report, a notification should be sent to level 2 officers, and when level 2 submits an incident report, a notification should be sent to level 3 officers, and when level 3 submits an incident report, a notification should be sent to level 4 and so on. The same rule applies clarification requests, updates, and other notifications.

## 5.5. Authentication & registration

    Level one does not require authentication, for other levels, registration will be invite only and will work as below:
    - The administrator will create an account for a user by providing, the name of the user, email and level as provided in section 5.1 above. User the user is created, the adimin shall click on invite button, which shall generate a random alphanumeric string of 8 characters e.g. 4H7W23FG, this will be atomatically sent to the user's email address, with all other relevant information. The user will use this key to login the key sent via email. There will be no password used in this proccess. The whole authentication will be passwordless.
    - I case the user forgets access key, the user should be able to reset it by clicking on forget access key button, the user should provide their email address and the system will send them a new access key to their email address.
    - For SUPER ADMIN the developer will create a super admin account with initial credentials as [EMAIL_ADDRESS] and access key as SUPER_ADMIN. There will be no password used in this proccess. The whole authentication will be passwordless.
    - The super admin will have access to all other levels, and can perform any action that can be performed by other levels. Also the super admin can create, update, and delete accounts for other levels.
    - The super admin should be able to asign/unasign admin role to users

---

# 6. Tech stack

Use:

- Next.js
- Neon db with Drizzle ORM
- Zustand for state management
- Vercel AI SDK
- @ai-sdk/google-vertex
- Zod
- Tailwind CSS
- shadcn/ui
- pgvector (via Neon Extensions)
- react-dropzone
- nodemailer for email sending
- @hyper-elements/react For email html templates
- @serwist/next for PWA
- @vis.gl/react-google-maps for google maps

---

# 7. API route method rules

Use consistent API methods.

Use `POST` for actions that start or mutate work:

-

Use `GET` only for read/status routes:

-

# 8. Commands and checks

We use bun as package manager so Run available checks means running these from the project root and reporting the results:

- `bun run typecheck` â€” TypeScript, no emit (`tsc --noEmit`)
- `bun run lint` â€” ESLint (`eslint`)
- `bun run build` â€” Next.js production build, only when the change could affect the build

Development and runtime:

- `bun run dev` â€” start the Next.js dev server; watch its terminal for scrape and analysis logs (section 17)
- `bun run start` â€” run the production build locally after `bun run build`

After implementation, run `typecheck` and `lint` at minimum. Add `build` when routes, config, or server modules changed. Report the exact command output; do not claim a check passed without running it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
