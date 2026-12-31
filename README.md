# Expandable Screen

A shared-layout action that expands into a full-screen content panel.

[Live Spy UI demo](https://spyui.online/components/expandable-screen)

![Rendered neutral showcase — expanded](preview.png)

![Collapsed state](preview-collapsed.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/expandable-screen/expandable-screen
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/expandable-screen/main/r/expandable-screen.json
```

Or copy [the standalone source](components/ui/expandable-screen.tsx) into your configured components directory and install:

```bash
npm install motion@15.0.4 lucide-react@1.97.0
```

## Usage

```tsx
import ExpandableScreen, { ExpandableScreenTrigger, ExpandableScreenContent } from "@/components/ui/expandable-screen";

export default function Example() { return <main className="relative grid min-h-screen place-items-center"><ExpandableScreen layoutId="demo"><ExpandableScreenTrigger><button className="rounded-full bg-foreground px-7 py-4 text-background">Expand project</button></ExpandableScreenTrigger><ExpandableScreenContent className="bg-foreground text-background"><div className="grid min-h-full place-content-center p-12"><h2 className="text-4xl font-bold">Expanded workspace</h2><p>Any caller-supplied content can live here.</p></div></ExpandableScreenContent></ExpandableScreen></main>; }
```

Sample content and action destinations are illustrative; use your own production copy, authorized assets and links.

## Props and behavior

Root: children, defaultExpanded, onExpandChange, layoutId, triggerRadius, contentRadius, animationDuration, lockScroll. Trigger/Content accept children and className; Content also has showCloseButton and closeButtonClassName.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Cult UI upstream (https://www.cult-ui.com/docs/components/expandable-screen), © 2023 Jordan-Gilliam; source license retained. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
