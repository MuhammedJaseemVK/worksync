# WorkSync — Design system

See [frontend architecture](frontend-architecture.md) and [ADR-0015](adr/0015-ui-architecture.md). WorkSync uses Figma tokens, semantic CSS variables, light/dark/system themes, Tailwind CSS, shadcn/ui owned components, Radix and Storybook. Preserve the selective FSD architecture and WCAG 2.2 AA target.

## Phase 7.3.4.1 — Design token synchronization

Source: [WorkSync — Product Design | Release 1 Authentication](https://www.figma.com/design/jXglHOXmROcROTXjhJzlIE/WorkSync-%E2%80%94-Product-Design-%7C-Release-1-Authentication?node-id=0-1), page 01 — Foundations.

Status (2026-12-19): The user approved accessibility corrections. Three user-exported Figma JSON collections were audited (36 of 39 variable definitions matched); corrected reference exports now match all 39 intended values/names. The corrected JSON files are edited copies, not fresh exports from the live Figma file. Live Figma synchronization and component binding review remain pending due to the MCP tool-call limit. Local application, build/lint/typecheck, commit and PR remain unverified. No framework or architecture change.

### Colour tokens

The light/dark values below are the intended synchronized values. Unchanged values were retrieved from Figma; the light secondary text change and the separate input border token are accessibility corrections approved by the user. The specific darker secondary shade #52525b is the implementation choice.

| Figma variable | CSS variable | Light | Dark |
|---|---|---|---|
| color/bg/default | --background | #fafafa | #09090b |
| color/bg/surface | --surface | #ffffff | #18181b |
| color/bg/subtle | --subtle | #f4f4f5 | #27272a |
| color/text/primary | --foreground | #18181b | #fafafa |
| color/text/secondary | --text-secondary | #52525b | #a1a1aa |
| color/border/default | --border | #e4e4e7 | #3f3f46 |
| color/border/input | --input | #71717a | #a1a1aa |
| color/action/primary | --primary | #4f46e5 | #818cf8 |
| color/action/primary-hover | --primary-hover | #4338ca | #a5b4fc |
| color/action/on-primary | --primary-foreground | #ffffff | #09090b |
| color/status/success | --success | #15803d | #4ade80 |
| color/status/danger | --destructive | #dc2626 | #f87171 |
| color/status/warning | --warning | #b45309 | #fbbf24 |

Use `--ring: var(--primary)` as the proposed focus-ring mapping; check rendered states and offsets before claiming compliance. The card, secondary, muted and accent aliases are component-level CSS mappings, not distinct retrieved Figma variables. Never duplicate raw colour values unnecessarily.

### Spacing and radius

- Verified spacing tokens: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px. Tailwind's default quarter-rem scale matches at a 16px root font size.
- Verified radius variables: radius/sm = 6px, radius/md = 8px, radius/lg = 12px. Map to rounded-sm, rounded-md and rounded-lg respectively.
- Typography and elevation are still pending Figma verification; do not assume exact font or shadow values.

### Accessibility correction and evidence

| Tested pair | Before | After | Threshold |
|---|---:|---:|---:|
| Light input border on surface | 1.27:1 (decorative border) | 4.83:1 | 3:1 |
| Dark input border on surface | 1.70:1 (decorative border) | 6.91:1 | 3:1 |
| Light secondary text on subtle background | 4.40:1 | 7.03:1 | 4.5:1 |

Additional computed checks: input border against default/subtle backgrounds is 4.63:1/4.40:1 light and 7.76:1/5.81:1 dark. Secondary text on default/surface is 7.41:1/7.73:1 light and 7.76:1/6.91:1 dark; dark secondary on subtle is 5.81:1. These are contrast calculations for the specified opaque colours, not an audit of rendered components.

- Keep border/default for decorative card borders/dividers where boundary identification is not essential.
- Use border-input for enabled form inputs and other required control boundaries; do not use the decorative border as the only identifying cue. Use text-muted-foreground or text-text-secondary for supporting text. Use hover:bg-primary-hover rather than opacity approximations.
- Check hover, focus, disabled, error, background pairing, text and keyboard accessibility in real components. Do not claim complete WCAG conformance based on token checks.

### Live Figma synchronization (pending)

In 01 — Foundations, open Local variables. The file uses separate collections WorkSync / Colors — Light and WorkSync / Colors — Dark, each with a single mode. The supplied exports confirm that both input border variables already exist (the dark one under the incorrect name color/border/Color).

1. In the Light collection, edit color/text/secondary from #71717a to #52525b (preserve its variable ID); leave the dark value #a1a1aa unchanged.
2. Correct the existing Light color/border/input from #52525b to #71717a. Rename the existing Dark color/border/Color to color/border/input, retaining its correct #a1a1aa value and variable ID. Set both input border variable scopes to Stroke colour. Do not create duplicate variables. Set WEB code syntax to var(--input) if supported.
3. Keep color/border/default unchanged. Verify that the three collections still contain 39 variables. If using a plugin to import the edited JSON, choose update existing variables by ID if supported and inspect the preview; otherwise manually apply these targeted corrections. Never create duplicate collections or variables.
4. Bind required control strokes (such as enabled input default boundaries) to the appropriate light/dark color/border/input variable in 02 — Components and 03 — Authentication. Audit hardcoded colours and secondary-text usage; update relevant visual swatches and labels. Check disabled and error variants separately; do not overwrite their semantics or other design choices. Confirm screens and components render as intended.
5. Verify actual typography and shadow/elevation from the foundation page/component properties before claiming full synchronization.

### Version-controlled JSON design references

Place these files under docs/design/ in the repository:

- colors-light.json — 13 Light colour variables.
- colors-dark.json — 13 Dark colour variables.
- layout.json — 10 spacing and 3 radius variables.

The colour JSON files are corrected copies of the original 2026-12-19 exports. Original collection IDs, variable IDs, keys, mode IDs and export metadata were retained; exportedAt describes the original export, not a post-correction live export. The layout file is byte-for-byte unchanged. The corrected references are validated against the prepared CSS and the table above: 39/39 definitions match (26 colours, 10 spacing, 3 radii). This does not prove that live Figma has been updated. Once the manual changes are applied, re-export from Figma and compare with the corrected references before replacing them in Git. Treat Figma and the approved design-system document as the design authority; CSS is the runtime source, these JSON files are version-controlled snapshots for comparison only. Do not add a runtime JSON import or token generator in this phase.

### CSS implementation and verification

- apps/web/src/app/styles/tokens.css: design values, theme-specific overrides, component aliases and colour scheme.
- apps/web/src/app/styles/index.css: Tailwind v4 @theme inline mappings, dark variant and global defaults.
- The dark class belongs on the document root. System preference handling and persistence remain a later provider-setup milestone.
- Keep the existing Vite plugin and path aliases unchanged.
- From repository root run pnpm --filter @worksync/web typecheck, pnpm --filter @worksync/web lint, pnpm --filter @worksync/web build. Review the application in light/dark modes and confirm input borders and secondary text with browser DevTools using a real control.
- Update this document's status when Figma, local implementation and verification are complete. Commit on feature/frontend-setup; merge the frontend PR at the end of Phase 7.3.

### Destructive text accessibility

Introduced a separate semantic token for destructive
text displayed on tinted backgrounds.

| Token | Light | Dark |
|---|---|---|
| --destructive-text | #991b1b | #fca5a5 |

Reason:
The original destructive Button had insufficient
text contrast (3.97:1). The proposed light theme
correction achieves 6.84:1 on the measured background.

The existing --destructive token remains unchanged.

Status:
- Figma synchronization: pending
- Rendered component verification: pending