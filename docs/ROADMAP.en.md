# Praxis roadmap

Version: 0.1.165

[简体中文](ROADMAP.md)

## Workbench live updates

Deliver WLU01–WLU03: add the authenticated `GET /api/business/session-events` SSE stream on the existing policy-change emitter and app event pipeline, filtered to the signed-in session's user and watched spaces, with app data triggers gated by the workbench's own read visibility; carry identifiers only. Subscribe the workbench and Settings views with the established epoch/stale-discard pattern, debounced refreshes, automatic reconnection with capped backoff and silent degradation. Verify delivery, filtering, session loss and refusals with isolated synthetic APIs plus bilingual Chromium at 1440/390 px including no-reload updates, preserved geometry and reconnection after a core restart. Open both PRDs, pass the full suite and one aligned PATCH, commit, then build/deploy only the affected web/core pair through the authorized managed test blue/green environment and read back the running version. Also republish the Knowledge app so the deployed surface follows the workbench language preference without an in-app toggle and the overview renders its content directory without the stray literal contents label, verified with the served-UI regression assertions.

## Member self-service leave-space

Deliver LSP01–LSP03: add native-session `POST /api/business/account/spaces/:id/leave` for a member's own non-personal membership, reusing atomic membership removal, membership-required permission cleanup and scoped delegation pruning/revocation. Preserve `OWNER_REQUIRED`, single-member personal spaces, owner/admin removal powers and all existing authorization boundaries. Add actor-scoped **Leave space** in the existing overview and centered confirmation modal with an explicit cleanup warning; refresh lists/pickers and clear departed space/app references. Verify isolated synthetic allow/refuse/rollback/access-loss cases and bilingual Chromium at 1440/390 px, including cancellation, focus, unchanged modal geometry, owner removal and return/reload. Open both PRDs, pass the full suite and one aligned PATCH, commit, then build/deploy only the affected web/core pair through the authorized managed test blue/green environment. Report technical running version and public readback; independent business acceptance belongs to its designated client.

## Spaces list follows the displayed account

Deliver SLC01–SLC03: extend the administrator-only read context to the spaces collection with displayed-user membership/ownership and platform visibility, reset space/app selection on every user switch and reject stale reads. Remove all three overview filler hints without replacement, retaining the neutral viewing-context notice and acting-session controls. Verify isolated API allow/refuse paths and bilingual Chromium at 1440/390 px across distinct personal IDs, family/team membership, shared-space overlaps and empty states. Open both PRDs, pass the full suite and one aligned PATCH, commit, then build/deploy the affected web/core pair through the authorized managed test blue/green environment. Record actual running version and public readback; business acceptance remains with its independent client.

## Delegation management and Spaces context reactivity

Deliver DM01–DM03: expose centered-modal revocation for every unrevoked delegation, including expired/restricted entries; show matching space/app delegations in per-app management with only the acting account's existing revocation rights, clearly confirming whole-grant revocation. Refresh selected-user app access, resource permissions and actions in Spaces without stale responses, preserving the complete catalog and administrator capabilities. Verify isolated synthetic API authorization/CSRF, immediate access removal and unchanged audit events plus actual Chromium 1440/390 px comparisons against each account's native session view. Open both PRDs, pass the full suite and one aligned PATCH gate, commit, then build/deploy only the affected web/core pair through the authorized test blue/green environment. Report running version and public readback; independent business acceptance stays with its designated client.

## MCP space chain and Settings cleanup

Deliver MCP01–MCP03: remove obsolete MCP activity/disclaimer/timestamp UI; use the direct native consent dropdown with inline creation retained; verify owned-space deletion refusals through the existing persistent error overlay. Audit public guidance, consent, token designation and real SDK tool arguments in order, including a current authorized-space discovery fallback for SDKs stripping token extensions. Record bilingual source/browser evidence, run the complete suite and one aligned patch, open both PRDs, commit and then deploy only the affected web/core pair to the assigned managed test environment. Independent business acceptance remains with its designated client.

## Long-lived AI-native testing

1. Define ANT01–ANT10 in the platform PRD before implementation; keep English and Simplified Chinese in sync.
2. Deliver three campaign manifests, stable personas, repeatable scenario draws, a durable controller, coverage evidence and a Paseo adapter. Apply configured full access before the initial prompt (OpenCode auto_accept, Codex full-access), retaining interactive human questions. Route inter-agent assignments and reports through Paseo send message. Enforce one global worker slot and explicit human confirmation in Paseo for every technical-only Maintenance invocation.
3. Verify restart, ambiguous dispatch, missing/denied/replayed confirmations and scope changes, original-actor repair retries, pause and truthful coverage with synthetic fixtures; open both PRD editions through the workbench reader. Deliver without creating campaign agents, schedules or business records.
4. After explicit launch direction, provision isolated business identities/workspaces and a separate maintenance environment, verify public-only account/team/consent paths, choose the investor market/horizon and verify actual MCP capabilities. Start the coordinator and actors through Paseo, then collect actual client evidence. Recurrence, load acceptance and any production rollout remain separately assigned.

## Language on first paint

Render the persisted language in the owning platform HTML entry points, keeping English without a valid cookie and auth's explicit language priority. Preserve source metadata and client fallback, bilingual public SEO editions and language navigation. Verify initial DOM with scripts blocked, refresh/navigation and switching back to English on desktop/phone using isolated fixtures; assert zero locale swap/shift and unchanged authorization. Run the platform suite and bilingual PRD reader, advance one aligned PATCH, commit, then build and deploy the affected web/core pair through the authorized managed blue/green environment and read back its running version.

## Public product homepage design

Define public-search intent, bilingual content, real product imagery and the try/self-host journeys. Deliver a responsive static prototype and SEO/interaction acceptance before changing routing. Confirm the public site's origin, implement crawlable language editions and metadata, then verify and deploy the public surface separately from the protected workbench. The public page is deployed on the existing canonical origin. Refine its compact sticky header, title/actions followed by a full-width example, and native result-card presentation while preserving the authorized entry and bilingual SEO contract.

## Public self-service accounts

Deliver public bilingual registration from the homepage and sign-in page, with JSON/form validation, same-origin writes and persistent peer/global rate limits. Identity creation atomically provisions exactly one owned personal space with an automatic-origin deletion-protection marker; it remains separate from app/resource grants and administrator roles. Preserve operator-provisioned personal spaces without duplication. Verify synthetic registration → sign-in → authorization-code/S256 PKCE consent → protected MCP token use, denial cases, restart persistence and both PRD reader languages. Advance the platform patch once with aligned bilingual release records; after source/browser checks and commit, build and deploy the affected web/core pair through the assigned managed blue/green environment. Read back public registration and homepage copy without creating live accounts; the independent business actor verifies its own result separately.

## Personal-space provisioning and designated OAuth space

Define BSA01–BSA04 before implementation. Public registration provisions one marked, owned personal space atomically and idempotently, without duplicating operator-provisioned spaces or granting app/resource access. Replace type-based deletion protection with automatic-origin protection for every caller, including platform administrators; all other spaces, including extra personal spaces, retain creator/admin deletion with the existing confirmed cascade. Extend the existing OAuth consent page with explicit accessible-space selection, a personal-space default and inline creation when no space exists. Bind consent/code/grant to the designation and add `space_id` to designated code-exchange/refresh responses while retaining existing clients, grants, token fields, PKCE, Origin, CSRF and per-space/app/action boundaries. Verify synthetic persistence, allow/deny and regression cases plus real Chromium 1440/390 px selection, creation and callback/token flow. Run the platform suite and one aligned PATCH version gate, open both PRDs through the workbench reader, commit checked source, then build and deploy the affected web/core pair through the authorized test blue/green environment. Public readback and actual running version are technical evidence; independent business acceptance remains separate.

## OAuth consent callback redirects and empty selection

Handle a verified empty selection on the existing external-agent consent page with an actionable English/Simplified Chinese error and retry form. Verify HTTP 400, no redirect and unchanged code/delegation counts with isolated synthetic fixtures; then select an action and complete the existing 303/code/S256 PKCE exchange. On verified consent and retry documents, narrowly allow the registered callback origin in CSP `form-action`; preserve the default restrictions elsewhere and reject unsafe CSP sources. Verify a real Chromium form POST, browser-followed cross-origin callback, no CSP violation and successful PKCE exchange, plus empty-selection failure and retry. Keep unchecked defaults and authorization boundaries. Run the platform suite and both PRD reader languages, commit, and build/deploy the affected web/core pair through the authorized test blue/green environment. Report running version and public readback separately from the independent business client's acceptance.

## Administrator user management and deletion

Define USR01–USR06 before implementation. Replace heading creation and inline user editors with a New user section and separate per-user detail page, preserving existing enable/disable, password and administrator operations, list return/history and ordinary-user restrictions. Add native administrator deletion of another user with the existing exact typed confirmation modal; refuse self-deletion for every caller. Refuse accounts owning any nonautomatic space with a clear list of owned IDs; resolve those spaces through existing management first. Atomically delete the account, its sessions, delegations/credentials/codes/consent scopes, memberships, permissions, entry policy and marked automatic personal space with its authorization/enrollment references under the current policy boundary. Retain adapter files for separately authorized cleanup and preserve unrelated authorization. Refresh every user picker and clear deleted selections. Verify isolated synthetic allow/deny, rollback, immediate revocation and real Chromium 1440/390 px creation/detail/confirmation/context-switcher flows, plus both workbench PRD editions. Run the full platform suite and one aligned PATCH version gate; commit verified source, then build and deploy only the affected web/core pair through the authorized test blue/green controller. Report technical evidence, deployed revision and public readback separately from independent business acceptance.

## Consistent Settings control rows

Define a shared field/action row and uniform note/section rhythm before implementation. Align all form and list actions to the same main-content right edge, with controls on the left; remove competing form width limits. Apply it across every management view, retaining native controls and static bottom clearance. Remove select-triggered page scrolling and oversized focus scroll allowances; assert zero scroll delta and zero layout shift before/after pointer focus, keyboard opening and dismissal of every select, including low visible controls, and inspect the real popup; stack rows only at 390 px and below. Verify all eight management views in Chromium at 1440/390 px, keyboard focus and touch targets, original space/member/enrollment/grant submissions and both workbench PRD languages using synthetic fixtures. Run the platform suite, align one PATCH and bilingual release rows, commit checked source, then build and release the existing web/core pair through the authorized test blue/green controller. Read back public settings entry behavior and actual runtime version; business acceptance belongs to the independent client.

## Management confirmations and delegation clarity

Define ADM01–ADM04 before implementation. Right-align delegation status and show labeled full monospace delegation and space IDs that wrap safely, including entries with identical names. Add only read-only `grant.spaceIds` metadata, derived as sorted unique IDs from the original grant rules independently of effective operation scopes, to existing account/administrator grant-list projections; preserve routes, writes, authorization and all prior field semantics. Replace every management destructive inline confirmation with one centered backdrop modal, retaining typed exact-ID space deletion. Verify zero surrounding geometry/scroll shift with pixel assertions, Tab/Shift+Tab containment, focus restoration and mutation-free Cancel/Escape/backdrop dismissal. Spaces and Agent delegations both use plain native Current user dropdowns with optional pagination and no search, preserving selection and identity semantics. Exercise all management views and original flows with isolated synthetic fixtures in Chromium at 1440/390 px; open both PRDs through the workbench reader. Run the full platform suite and one aligned PATCH version gate, commit verified source, then build and deploy the affected web/core pair through the authorized test blue/green controller. Report actual running version and unchanged public readback separately from independent business acceptance.

## Spaces overview and per-app management

Define BSP05–BSP08 before implementation. Separate the space overview (members and the complete installed app catalog, with agent-business capability marks) from Manage pages containing only one app's enrollment and member permissions/grant form. Keep the New space form at the top of the space controls, below the administrator-only user-context row. Keep existing IDs, labels, confirmations and authorization; add catalog capability metadata and member web entry for non-business apps without granting agent actions or bypassing app-owned checks. Use single separators throughout management. Present success in a separate browser `window.alert` dialog, closed by user acknowledgment, without a page notice/text row, copy/layout change or auto-dismiss timer. Keep errors until addressed, retried or explicitly refreshed, including follow-up read failures after successful operations, which must not produce a success alert. Verify isolated synthetic API plus real Chromium 1440/390 px flows for Manage/return, enable/disable, member add/remove, grant/revoke, acknowledged browser success alerts without inserted page rows, persistent read/write errors and no horizontal overflow; read both PRDs through the workbench. Run the platform suite and aligned one-PATCH version gate, commit checked source, then build and deploy the affected web/core pair through the authorized test blue/green environment. Report actual runtime version and public readback separately from independent business acceptance.

## Administrator display context in Settings

Deliver BUC06 and SLC02: remove all three overview filler hints for every account and space type, retaining the neutral viewing-context notice and app-specific guidance. Preserve app/permission projections, owner/member behavior and the actor’s existing actions. Verify personal/family/team synthetic sessions in Chromium at 1440/390 px in both languages, stable refresh geometry and both workbench PRDs; pass the full version-gated suite, commit, then build/deploy only the affected web/core pair through the authorized managed test blue/green controller. Report technical checks, runtime revision and unchanged public readback separately from business acceptance.

Define BUC01–BUC05 before implementation. Reuse the Agent delegations first-row Current user pattern in Spaces for platform administrators, defaulting to their own signed-in account and offering all registered users in plain native dropdowns in both Spaces and Agent delegations, with pagination as needed and no search input or search interaction, retaining the current and selected accounts across pages. Render the selected user’s enabled apps and resource permissions as a display read-model, while deriving management affordances from the signed-in administrator’s capabilities. Reset space/app selection to the selected user’s accessible list or empty state; preserve Delete for otherwise deletable displayed spaces and owner controls when the administrator owns the space; selecting a foreign owner supplies no owner authority. Keep session identity, grants, owner-only API rules, exact-ID confirmation/cascade and existing API/management flows unchanged. Correct Agent delegations to identify its actual displayed user, default to the administrator and keep label/data aligned through refresh, pagination and context changes. Ordinary users retain only their own context with no switcher. Verify isolated synthetic API allowed/denied cases and real Chromium 1440/390 px flows, native selects and no horizontal overflow. Run the full platform suite and one aligned PATCH version gate, open both PRDs through the workbench reader, commit verified source, then build and deploy the affected web/core pair through the authorized test blue/green environment. Report technical evidence, actual runtime version and public readback separately from independent business acceptance.

## Self-service business spaces

Define BSP01–BSP04 before implementation. Extend the existing workbench/Settings with signed-in space creation, owner-controlled enrollment from the installed reviewed catalog, member management and explicit resource grants. Persist runtime enrollment while preserving existing static spaces, personal isolation, operation ceilings and least privilege. Use one current boundary for web, bridge execution/discovery, app HTTP and jobs. Verify synthetic public UI → member grant → code/S256 PKCE → scoped MCP discovery, restart, revocation and escalation refusals, then run the platform suite and both PRD reader languages. Commit checked source, build the affected web/core pair and deploy through the authorized test blue/green environment; read back entries and anonymous MCP rejection. Independent business-client acceptance remains separate.

## Creator-initiated space deletion

Define BSD01–BSD04 before implementation. Add creator deletion with exact-ID confirmation inside the existing Settings → Spaces overview and documented account API, plus platform-administrator deletion; reject joined members and protect the marked automatically provisioned personal space for every caller. Other spaces, including additional user-created personal spaces, are deletable under the same creator/admin rule. Atomically remove the space's memberships, resource permissions, delegation rules/consent scopes, enrollments and enrollment-derived web entries under the existing policy lock. Preserve other spaces/users/independent authorizations and adapter-owned files, documenting retained files for separately authorized operator cleanup. Verify synthetic allow/deny, failed-confirmation, rollback and immediate-revocation cases plus real Chromium 1440/390 px warning, cancel, success and refreshed picker/list flows. Run the extended authorization/layout checks, full platform suite and aligned one-PATCH version gate; read both PRDs through the workbench, commit verified source, then build and deploy the affected web/core pair through the authorized test blue/green environment. Report actual runtime version and unchanged public readback separately from the independent business client's acceptance.

## External-client acceptance correction

Keep normal client shell/file/network and MCP/OAuth setup tools. Verify identity, consent, discovery and server-enforced denial/revocation; do not require a tool-disabled client. Historical restricted-environment evidence remains historical and does not set a launch default.

## Loaded integrations and Projects planning

1. Record the remaining hardcodes, ownership decisions and behavior/security parity checks; define the reviewed local module contract before implementation.
2. Extract current app integration semantics into owning repositories and consume one registry across routing, auth, MCP, skills, cards, observations, deployment and storage. Prove a synthetic extra app works with no parent app-specific edit, including revocation and deactivation.
3. Implement Projects latest PRD in its repository: resolve D1 explicitly, complete AC01–AC15/P0, then AC16 restore-as-new-draft. Preserve legacy work views and records; use isolated synthetic identities and data.
4. Publish owning revisions, pin publicly fetchable commits, verify the combined native UI/typed API/MCP flow, migration/rollback and agreed load target, then deploy the affected services with current data and one writer retained. Mark actual external-client/phone evidence separately.

## App manifest ownership and version audit

1. Define the app-owned manifest/example and three-component release contract in PRD and App Standard before implementation. Keep installation references and authorization separate from app presentation.
2. Publish reviewed declarations, icons and examples from each owning app repository. Correct release mismatches without renumbering schemas or unrelated versions; preserve unpublished work.
3. Resolve catalog, providers, inventory and PRD metadata from installed declarations; update bootstrap, assets, packaging and local registration. Remove the duplicate central catalogs.
4. Verify all fourteen public pins, package/manifest consistency, anonymous empty-checkout bootstrap, invalid-input rejection and private overrides. Check thirteen card sources, data inventory, explicit requirements-revision labels in both PRD languages and native/Home navigation, then deploy affected services and read back versions.

## MCP-first Trace acceptance

Make real MCP calls the default Overview trace. Verify registered-tool success, denial, schema/unknown-tool errors, controls, cancellation and application commit/readback through the actual MCP endpoint with isolated synthetic data. Verify tool names, precise transport, safe caller correlation, call counts and latency against emitted requests; delegated HTTP must not increase MCP counts. Keep Polaris history available as supplementary context. While a synthetic write is paused after dispatch, verify that the actual administrative Trace HTTP endpoint promptly reports the in-progress call without releasing business serialization. Check both languages, narrow layouts, restart persistence and access boundaries, then deploy the affected workbench/Core pair.

## App integration delivery

1. Publish the app-owned read-only card and data-inventory provider contract; integrate all thirteen non-runtime apps and the Polaris inventory.
2. Implement the approved card UI and durable owner-only presentation preferences, then verify each app with synthetic records, exact source links, resource denial, refresh, and desktop/phone navigation.
3. Replace the manually maintained data-location list with catalog-driven provider aggregation and explicit per-app availability.
4. Add the Overview Trace lifecycle view and always-expanded usage/experience clues. Verify structured recording, authorization, privacy exclusions and actual empty/history coverage.
5. Publish child app revisions to main, pin the tested combination, deploy affected services with recoverable data and verify the running installation.

## Unified app publication

Use `main` as the default development and release branch for all fourteen built-ins. Verify each canonical repository, the anonymous retrieval and ancestry of its pinned commit, a clean recursive clone and the synthetic platform suite. Preserve the reviewed app trees, existing records and running authorization boundaries during the source cutover.

## Product direction

| Goal | Evidence to collect |
| --- | --- |
| Protect the attention of the people doing the work | Follow an authorized request through routine execution and automated checks to a result the employee can verify. On supported delivery paths, measure how often employees check for updates, how often they are interrupted and how much time they spend recovering context. Check that exceptions reach someone authorized to act with the evidence and question, and record any missed blockers. |
| Increase delivery capacity at the same quality and timeliness | Compare human minutes per accepted delivery before and after delegation, separating routine handling from verification that requires judgment. Track acceptance, on-time delivery and rework. Where customer demand exists, observe whether the same team completes more paid work. |
| Give teams room to reflect and improve their workflows | First verify that an authorized colleague can trace a completed delivery back to sources, MCP business actions, the Polaris run and human decisions. Then use a batch of historical cases to propose an improvement and test the draft in isolation. Compare waiting time, rework, employee interruptions and acceptance quality. Verify that the team can add context or defer the proposal, and that a new workflow version is published through an authorized decision. |
| Reuse the platform for the next workflow | Have independent authors use built-in examples and the app standard to deploy different workflows. Evaluate Polaris as the workflow engine and compare the effort to build, operate, upgrade and recover the second and third workflows with the first. Verify scoped agent execution and readback in a managed installation. In paid pilots, check whether customers choose to pay to keep additional workflows running. |

Current local app registration and managed release steps are documented in the [app standard](APP-STANDARD.md).

## Delivery areas

| Delivery | Outcome |
| --- | --- |
| Public platform source | Contributors can clone the workbench, install its locked dependencies, run a local service and exercise the synthetic tests. |
| Public reader apps | Letters and Profiles are pinned to independently maintained source repositories. Runtime mounts supply documents for the configured owner. |
| Additional app integrations | Each app can be distributed after its public source, license, synthetic fixtures, data contract and pinned revision are verified. |
| Managed deployment | Operators provide their own identity, storage, routing and app services. Each installation verifies access, revocation, return navigation and recovery against its own configuration. |

### v0.1.111 · Home-screen icons

Version the installation icon URLs, declare the current mark on sign-in and Settings, and preserve the installed app identity. Check anonymous access, actual PNG bytes, manifest consistency and the authentication-page image/manifest policy. Deploy and verify the hosted metadata.


### v0.1.110 · Remove the workbench Paseo portal

Remove the toolbar entry, embedded panel and their assets. Verify that the workbench makes no Paseo client request and that view switching, top alignment, Settings and Home navigation still work on desktop and phone. Deploy the verified result and read back the live workbench.


### v0.1.109 · Bottom-bar view selection

Use one small icon in the existing bottom bar to toggle Apps / For you and remove the top-left selector and task preview from Apps. Align both views to the top, including sparse and empty content. Verify icon state, keyboard focus, card retention, empty/error states, language changes and loss of access on desktop and phone. Deploy and read back the verified change in the self-hosted installation.


### v0.1.108 · Workbench settings

Rename the workbench’s Manage entry to **Settings**. Place the language preference in General in both standalone and managed installations. Verify that a member can change language, return Home, reload and read a PRD in the selected language. Account and administrator sections keep their existing access rules.

## Container quickstart

Restore the full built-in stack from the frozen platform contracts, including every native application, identity, scoped operations and persistence. Preserve the original management and recovery workflows alongside the private deployment descriptors. Validate all fourteen entries, real synthetic native writes and reads, authorization, media/authoring functions, first-start retry and restart persistence.

## Moving an existing installation

Pin the built-in app sources, publish the registry and document how to start the included services. Move the local control checkout and Docker projects together, preserve the existing workspace and persistent stores, and verify the service mounts, reads and rollback point before retiring the old control path.

## Milestones and release history

The record below describes v0.1.0 through v0.1.107 at the time of each decision. Test counts and rollout results refer to those releases. For today’s entry points, service setup and the Polaris control plane, use the [running guide](RUNNING.md), [built-in app guide](BUILTINS.md) and the [Polaris notes](POLARIS.md).

This edition describes the active delivery areas, dependencies and evidence. The detailed week-level plans and individual release records remain in the Chinese archive.

| Area | Objective | Acceptance |
| --- | --- | --- |
| Shared operations | Web, API and MCP use the same app rules and source of truth. | An authorized action persists exactly once, can be read back and exposes the same result in the app. |
| Identity and access | Separate persona, space, resource, action, client and expiry. Protect managed, legacy and background routes. | Positive and negative cases include ordinary members, guests, administrators and revoked credentials. |
| External clients | Enable scoped external agents while preserving the division between development and product use. | Record a real isolated Paseo Codex operation and an independent physical-phone app separately. |
| Collaboration and recovery | Deliver committed changes to authorized clients and preserve recoverable history. | Verify conflict/retry, reconnect cursor, durable queue, independent encrypted replica and empty-directory restore. |
| Workbench UI | Provide stable app/project entry, actionable work, language choice and a reliable return path. | From a fresh browser, open an authorized item and return to the workbench on desktop and at phone width. Check empty, failure, keyboard and permission-loss states. |
| App development | Provide a common contract for maintained and local-only apps. | An app author can identify ownership, first-run state, locale, navigation, data scope, tests and the difference between registering locally and deploying. |
| Global participation | Publish readable project information, contribution paths, a code of conduct and licensing boundaries. | English source and Chinese counterpart agree, public pages have distinct URLs and descriptive metadata, and a clean source release can fetch every advertised child revision. |

## Release sequence

1. Update the English requirement and milestone, then the Simplified Chinese counterpart. Identify app and platform ownership.
2. Implement the smallest complete workflow and select representative behavior, authorization and locale checks. Keep user content out of test fixtures.
3. For an app launch, record source/target, first-use state, entry policy, data ownership, health/assets and rollback behavior. Verify launch and Home in one flow.
4. Build and check affected images. Deploy through the applicable release controller and verify the public entry from a fresh session. Record local, live, physical-device and cloud checks distinctly.
5. For an external source release, choose publication rights and repositories, make required child commits retrievable and verify an anonymous clone/build. Repository visibility, publication and search-engine indexing are tracked separately.

## Dependencies that require an owner

Public source release requires a selected public destination, review of private material and redistribution rights, and reachable pinned submodules. A physical-phone test requires a supported third-party app, eligible account and user consent. External services and adapters require the correct scoped credentials. An optional workspace tool may require deployment-specific network isolation and pairing. Pending prerequisites remain visible in the release report. [Repository inventory](REPOSITORIES.md) · [Verification guide](VERIFICATION.en.md) · [Detailed roadmap archive](ROADMAP.md)

## Release history

The English notes below identify each recorded patch. Build-specific evidence, past plans and decision discussions are in the linked historical ledger.

| Version | Date | Change |
| --- | --- | --- |
| v0.1.0 | 2026-11-11 | Establish the root PRD and roadmap, a read-only PRD collection, the Slides entry, an independent Node workbench and separate Knowledge and Travel ownership. Plan protected mobile access using the existing domain and TLS relay. |
| v0.1.1 | 2026-11-11 | Restore numeric patch increments and guard version consistency. |
| v0.1.2 | 2026-11-11 | Remove obsolete directories, consolidate VPN maintenance and retain PRDs in the header. |
| v0.1.3 | 2026-11-11 | Fix TingProof and Knowledge access by configured hostname and check app entries. |
| v0.1.4 | 2026-11-11 | Add expiring, revocable access to one Travel itinerary. |
| v0.1.5 | 2026-11-11 | Support a directory of independent itineraries with a shared renderer and per-trip access. |
| v0.1.6 | 2026-11-11 | Add a restricted TingProof collaborator account and verify cross-app isolation. |
| v0.1.7 | 2026-11-12 | Introduce a shared native UI style and align Travel's two-column view. |
| v0.1.8 | 2026-11-12 | Add route categories, cards and a daily timeline for individual itineraries. |
| v0.1.9 | 2026-11-12 | Improve Travel headings and budget management and restructure the PRD. |
| v0.1.10 | 2026-11-12 | Add standard place icons, compact contiguous timelines, opening times and budget dates. |
| v0.1.11 | 2026-11-12 | Add private image caching, conditional responses and revalidation. |
| v0.1.12 | 2026-11-12 | Add place search, travel preparation and Memo moment-card entry. |
| v0.1.13 | 2026-11-12 | Consolidate Docker services and introduce recoverable multi-target storage. |
| v0.1.14 | 2026-11-12 | Define separate development/use identities, business APIs, MCP and two-client acceptance. |
| v0.1.15 | 2026-11-12 | Clarify connectivity, access boundaries, durable data and presentation goals. |
| v0.1.16 | 2026-11-12 | Implement controlled business APIs, durable authorization and external MCP. |
| v0.1.17 | 2026-11-12 | Verify actual Docker operation and initial cloud setup/restore. |
| v0.1.18 | 2026-11-12 | Add redacted usage and performance observations. |
| v0.1.19 | 2026-11-12 | Add an authorized overview of permissions, connections and storage. |
| v0.1.20 | 2026-11-13 | Unify Praxis sign-in and limit the public relay to transport. |
| v0.1.21 | 2026-11-13 | Define the three-entity architecture and add browser-based user/access management. |
| v0.1.22 | 2026-11-13 | Grant administrators default entries and return users to the workbench after login/consent. |
| v0.1.23 | 2026-11-13 | Restore the managed Reminder layout and established interactions. |
| v0.1.24 | 2026-11-13 | Unify the personalized workbench and use same-tab navigation. |
| v0.1.25 | 2026-11-13 | Consolidate workbench and business-service documentation in the platform manual. |
| v0.1.26 | 2026-11-13 | Move global status and usage observations into administrator-only Management. |
| v0.1.27 | 2026-11-13 | Define task-specific UI layouts and update the launcher. |
| v0.1.28 | 2026-11-13 | Align the Apps and Projects section headings. |
| v0.1.29 | 2026-11-13 | Add local Chart.js and accessible tables to administrator status. |
| v0.1.30 | 2026-11-13 | Move Home navigation and account actions into the Praxis layer. |
| v0.1.31 | 2026-11-13 | Remove the generic business-space interface and serve app-specific first screens. |
| v0.1.32 | 2026-11-13 | Assign library materials to Knowledge and project references to Projects. |
| v0.1.33 | 2026-11-13 | Consolidate Paseo launch commands around the Docker stack. |
| v0.1.34 | 2026-11-14 | Show Management features by role and remove duplicate authorization entries. |
| v0.1.35 | 2026-11-14 | Add itinerary maps, linked dates and private Amap runtime configuration. |
| v0.1.36 | 2026-11-14 | Add Amap server-side place search and driving/walking queries. |
| v0.1.37 | 2026-11-14 | Link map hover cards, visit numbering and list routes. |
| v0.1.38 | 2026-11-14 | Add scoped Travel MCP, private itinerary data and separate business execution. |
| v0.1.39 | 2026-11-14 | Reuse the itinerary UI across existing trips and document structured data/provider adapters. |
| v0.1.40 | 2026-11-14 | Add administrator-only MCP registration and usage information. |
| v0.1.41 | 2026-11-14 | Add anonymous public MCP onboarding and home-screen guidance. |
| v0.1.42 | 2026-11-14 | Use bounded object operations to update three itineraries in the shared UI. |
| v0.1.43 | 2026-11-14 | Unify desktop, tablet and phone workbench layout and system bar. |
| v0.1.44 | 2026-11-15 | Introduce shared Projects and cross-team collaboration. |
| v0.1.45 | 2026-11-15 | Add selectable reverse SSH transport alongside VPN. |
| v0.1.46 | 2026-11-15 | Launch individual projects with isolated project context. |
| v0.1.47 | 2026-11-15 | Simplify the project materials section name. |
| v0.1.48 | 2026-11-15 | Add traceable Knowledge libraries and authorized project references. |
| v0.1.49 | 2026-11-15 | Align reading across original books and managed libraries. |
| v0.1.50 | 2026-11-15 | Repair internal Knowledge links and unify legacy HTML reference pages. |
| v0.1.51 | 2026-11-15 | Move project source material under Projects and remove the former root directory. |
| v0.1.52 | 2026-11-15 | Retain one Docker launch entry in Paseo and retire obsolete scripts. |
| v0.1.53 | 2026-11-15 | Flatten the Knowledge homepage and link directly to books and entries. |
| v0.1.54 | 2026-11-15 | Document agent-handbook design references and their relationship to requirements. |
| v0.1.55 | 2026-11-15 | Unify navigation and reading views for the PRD collection. |
| v0.1.56 | 2026-11-15 | Align the Slides list, presentation and video workspaces. |
| v0.1.57 | 2026-11-15 | Add shared system navigation to PRD index and documents. |
| v0.1.58 | 2026-11-15 | Scale verification to impact and separate heavyweight integration tests. |
| v0.1.59 | 2026-11-15 | Advertise authorized capabilities and boundaries in the MCP handshake. |
| v0.1.60 | 2026-11-15 | Add a read-only MCP capability refresh tool. |
| v0.1.61 | 2026-11-15 | Design the end-to-end controlled Slides authoring workflow. |
| v0.1.62 | 2026-11-15 | Deliver controlled Slides MCP authoring and file output. |
| v0.1.63 | 2026-11-15 | Merge the Lattice repositories and reuse native templates for MCP authoring. |
| v0.1.64 | 2026-11-15 | Support exclusive template reset on older business decks while preserving history and native viewing. |
| v0.1.65 | 2026-11-16 | Introduce the synthetic Finance ledger, monthly budgets and savings-target projections. |
| v0.1.66 | 2026-11-16 | Scope Knowledge reading and its table of contents to one document. |
| v0.1.67 | 2026-11-16 | Add Knowledge document MCP operations with controlled version editing. |
| v0.1.68 | 2026-11-16 | Simplify document navigation and display the actual saved version. |
| v0.1.69 | 2026-11-16 | Link MCP tools to skills and add bounded Knowledge text operations. |
| v0.1.70 | 2026-11-16 | Support section/chapter/part hierarchy and full chapter navigation. |
| v0.1.71 | 2026-11-16 | Add blue/green core deployment, readiness gates and rollback. |
| v0.1.72 | 2026-11-16 | Permit bounded create operations for the external content assistant. |
| v0.1.73 | 2026-11-16 | Repair grouping and readability in the Knowledge relationship graph. |
| v0.1.74 | 2026-11-16 | Fix the system Home control's position and remove scroll/layout flicker. |
| v0.1.75 | 2026-11-16 | Align Knowledge reference-page display titles. |
| v0.1.76 | 2026-11-16 | Expose static reference-page edits through controlled content MCP. |
| v0.1.77 | 2026-11-17 | Centralize installation guidance in Praxis and remove the separate Memo prompt. |
| v0.1.78 | 2026-11-17 | Automatically expand/update the current Knowledge section's directory. |
| v0.1.79 | 2026-11-17 | Support section creation within chapters with controlled parent selection. |
| v0.1.80 | 2026-11-17 | Add Memo rights and rental guides and authorized tools separate from local credentials. |
| v0.1.81 | 2026-11-17 | Remove editing from standalone and managed Reminder while retaining completion and flag display/actions of that version. |
| v0.1.82 | 2026-11-17 | Remove the completion circle to prevent accidental changes; authorized agents maintain status. |
| v0.1.83 | 2026-11-18 | Register the existing Polaris repository and its independent data location. |
| v0.1.84 | 2026-11-18 | Add an administrator-only inventory of app data locations. |
| v0.1.85 | 2026-11-18 | Unify app working directories and support per-app root overrides. |
| v0.1.86 | 2026-11-18 | Abbreviate long workspace paths in Management. |
| v0.1.87 | 2026-11-18 | Use the standard pointer cursor for copy-path controls. |
| v0.1.88 | 2026-11-18 | Add Intelligence preview with four classes of reading material. |
| v0.1.89 | 2026-11-18 | Collect historical systems, security and software-engineering conference records and show library statistics. |
| v0.1.90 | 2026-11-18 | Trigger conference collection when needed and publish statistics through scoped MCP. |
| v0.1.91 | 2026-11-18 | Add the administrator's native Polaris portal entry. |
| v0.1.92 | 2026-11-18 | Preserve other years' coverage when publishing a single year of conference statistics. |
| v0.1.93 | 2026-11-18 | Move Polaris user management to Praxis and preserve workflow runtime ownership. |
| v0.1.94 | 2026-11-18 | Bind Polaris data to the Praxis workspace. |
| v0.1.95 | 2026-11-18 | Add Knowledge category counts, attachment ingestion and evidence retrieval. |
| v0.1.96 | 2026-11-18 | Refresh ingestion directories and preserve reading location across pages. |
| v0.1.97 | 2026-11-19 | Unify Projects entries and present authorized projects in one load. |
| v0.1.98 | 2026-11-19 | Extend visual style guidance into a shared UI/UX guide. |
| v0.1.99 | 2026-11-19 | Audit platform and app navigation, feedback and recovery. |
| v0.1.100 | 2026-11-19 | Record the empty first-release state and release Matrix Reader with the Docker web slot. |
| v0.1.101 | 2026-11-19 | Add Matrix Reader to the workbench catalog and include a launch-click check. |
| v0.1.102 | 2026-11-19 | Fix the TLS entry by serving Matrix Reader through the canonical protected workbench path. |
| v0.1.103 | 2026-11-19 | Add select-all and clear-all to Matrix room selection. |
| v0.1.104 | 2026-11-19 | International workbench, Calendar, attention cards, local app development and public project documentation. |
| v0.1.105 | 2026-11-19 | Localize public MCP discovery and operational skills; use bilingual app manifests |
| v0.1.106 | 2026-11-19 | Document how agent-native apps compare with harnesses and existing app connectors |
| v0.1.107 | 2026-11-19 | Add owner-only Letters and Profiles readers with public code and private runtime sources |
| v0.1.113 | 2026-11-19 | Rename the platform backend service and commands to core with installation compatibility |
| v0.1.114 | 2026-11-19 | Deliver app-owned cards, live data inventory, private card preferences and Overview business traces with expanded experience clues |
| v0.1.115 | 2026-11-19 | Honor private reader ownership in card discovery and preferences |
| v0.1.116 | 2026-11-19 | Prioritize actual MCP calls, outcomes and latency in Overview Trace |
| v0.1.117 | 2026-11-20 | Keep MCP Trace monitoring responsive during in-flight business calls |
| v0.1.118 | 2026-11-20 | Move app registration ownership to app manifests and standardize release versions |
| v0.1.119 | 2026-11-20 | Read explicit app-owned requirements revisions separately from app releases |
| v0.1.120 | 2026-11-20 | Load app-owned integration contracts and deliver Projects planning |
| v0.1.125 | 2026-11-20 | Remove per-app language toggles; apps follow the workbench language preference |
| v0.1.126 | 2026-11-20 | Serve the public product homepage at the canonical origin and retire the About Praxis pages |
| v0.1.127 | 2026-11-20 | Default the workbench to the card view and return to the public homepage after sign-out |
| v0.1.128 | 2026-11-20 | Make the For you card deck the workbench home without a view switch |
| v0.1.129 | 2026-11-20 | Refine the public homepage: sticky header, autoplaying hero demo, authorize-ask-review order and a card design preview |
| v0.1.130 | 2026-11-20 | Restore the full-width homepage demo and refine navigation, spacing and result-card hierarchy |
| v0.1.131 | 2026-11-20 | Version homepage assets by content to prevent mixed cached layouts after deployment |
| v0.1.132 | 2026-11-20 | Refocus homepage cards on attention and simplify content with documentation and contribution navigation |
| v0.1.133 | 2026-11-20 | Restore the homepage ownership section to a left-heading and right-copy layout |
| v0.1.134 | 2026-11-20 | Replace the repeated homepage footer tagline with 55AA Security Lab copyright attribution |
| v0.1.135 | 2026-11-20 | Preserve card text selection and restrict swipe navigation to primary touch gestures |
| v0.1.136 | 2026-11-20 | Fit the card deck to the page viewport and keep paging controls stationary |
| v0.1.137 | 2026-11-20 | Merge persistent AI-native campaigns and document version updates for cross-branch integration |
| v0.1.138 | 2026-11-21 | Add public self-service account registration with bounded abuse protection |
| v0.1.139 | 2026-11-21 | Enable self-service spaces with owner-controlled app enrollment and consistent authorization |
| v0.1.140 | 2026-11-21 | Allow verified OAuth callback redirects in consent CSP and show actionable empty-selection retries |
| v0.1.141 | 2026-11-21 | Unify Settings control rows, note spacing and native select clearance across management views |
| v0.1.142 | 2026-11-21 | Keep native Settings selects stationary on focus, opening and dismissal |
| v0.1.143 | 2026-11-21 | Separate Spaces overview and per-app management with complete app catalog, bounded web enrollment, single separators and browser success alerts |
| v0.1.144 | 2026-11-21 | Add creator-confirmed atomic space deletion with personal-space protection and immediate scoped revocation |
| v0.1.145 | 2026-11-21 | Add administrator display-context switching in Spaces and correct Agent delegations current-user semantics |
| v0.1.146 | 2026-11-21 | Provision protected personal spaces, designate OAuth space and offer all-user administrator display context. |
| v0.1.147 | 2026-11-21 | Clarify delegation IDs and status, use modal confirmations and plain user dropdowns in Settings. |
| v0.1.148 | 2026-11-21 | Keep Spaces management capabilities tied to the signed-in session across display contexts |
| v0.1.149 | 2026-11-21 | Separate Users creation and detail pages and add confirmed atomic administrator account deletion |
| v0.1.150 | 2026-11-21 | Render persisted platform language before first paint |
| v0.1.151 | 2026-11-21 | Audit MCP space discovery and simplify consent and Settings error surfaces. |
| v0.1.152 | 2026-11-21 | Manage delegations across Settings surfaces and refresh Spaces user-context permissions. |
| v0.1.153 | 2026-11-21 | Use acting-session ownership for Spaces guidance in administrator display contexts |
| v0.1.154 | 2026-11-21 | Make Spaces lists follow administrator display context and remove filler hints |
| v0.1.155 | 2026-11-21 | Members can leave non-personal spaces through confirmed Settings and native-session API with atomic scoped access cleanup. |
| v0.1.156 | 2026-11-21 | Workbench and Settings subscribe to the authenticated session-events SSE stream with epoch-based refresh, automatic reconnection and silent degradation; Knowledge republished to follow the workbench language preference and render its overview without a stray contents label. |
| v0.1.157 | 2026-11-25 | Retire the Finance app: remove its submodule, registration, deployment and tests, archive its documents under docs/finance, and delete its public repository. |
| v0.1.158 | 2026-11-25 | Retire the Calendar and Matrix Reader apps: remove their submodules, registration and tests, archive their documents under docs/, and delete their public repositories. |
| v0.1.159 | 2026-11-26 | Retire the Reminder and Knowledge apps: remove their submodules, registration, managed services and tests, archive their documents under docs/, and delete their public repositories. |
| v0.1.160 | 2026-11-26 | Retire the Travel and Memo apps: remove their submodules, registration, managed services and tests, archive their documents under docs/, and delete their public repositories. |
| v0.1.161 | 2026-11-27 | Drop the workbench card program: remove attention cards, provider card projections, browser card modules and card preferences; keep the admin data inventory. |
| v0.1.162 | 2026-11-29 | Retire the Intelligence app: remove its submodule, registration, managed service, provider inventory hooks and tests; archive its documents under docs/intelligence and delete its public repository. |
| v0.1.163 | 2026-11-29 | Retire the Letters, Profiles and Projects apps: remove their submodules, registration, managed services and tests; archive their documents under docs/ and delete their public repositories. |
| v0.1.164 | 2026-11-29 | Drop the Remotion and HyperFrames video engines from Lattice (app 0.3.1); remove the prune packaging step and its tests. |
| v0.1.165 | 2026-11-30 | Recover the Polaris control plane as the polaris app: drop the read-only observer edition and pin the archive lineage (polaris 0.5.1) with the platform-agnostic external observation feed and Praxis adapter. |

### Public applications with private collections

Register Letters and Profiles in the workbench, bind private sources only at runtime and verify authorization, file boundaries, blank state, bilingual navigation and Home return. Establish public organization repositories for missing app upstreams without publishing historical business data.

## 0.1.121 · Storage startup metadata

Separate backup metadata validation from Core signing-key validation. Prove an intentionally absent service key is never opened by the coordinator, while Core still rejects that runtime configuration. Validate the real mounted configuration without running a job, then gracefully drain/recreate only the affected worker and verify unchanged bindings, identity and durable pending queue. Preserve the failed rollout/rollback diagnosis and honest replica status.

## 0.1.122 · Stable data previews and copy feedback

Use consistent pointer/focus/touch previews and fixed-slot copy outcomes in Settings Data. Preserve raw clipboard values, no layout shift, long-value containment, keyboard/manual recovery and unchanged-refresh DOM/focus/scroll. Verify synthetic desktop/phone scenes and both PRD editions, then deploy only the affected workbench/Core image.

## Structured database cutover

1. Specify each app’s database/attachment/browser boundary and lossless migration acceptance before implementation.
2. Implement owning app stores and explicit conversion/export, with synthetic parity, concurrency, rollback and authorization checks.
3. Publish app main revisions, update app-owned deployment/provider/recovery metadata and generic platform integration.
4. Back up and stop affected writers, convert faithful sources into new stores, verify contents and restore, then deploy and read back current identities, entry points and data coverage. Retain originals.
