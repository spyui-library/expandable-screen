# Expandable Screen

A shared-layout action that expands into a full-screen content panel.

[Live Spy UI demo](https://spyui.online/components/expandable-screen)

![Rendered showcase — expanded](preview-loaded.png)

![Collapsed state](preview-collapsed-loaded.png)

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

export default function Example() {
  return <main className="relative grid min-h-screen place-items-center bg-zinc-100 p-8">
    <ExpandableScreen layoutId="demo" triggerRadius="24px" contentRadius="24px">
      <ExpandableScreenTrigger>
        <button className="w-full max-w-sm overflow-hidden rounded-3xl bg-white text-left shadow-xl">
          <img src="/demo/expandable-screen/workspace.svg" alt="Studio workspace example" className="aspect-[4/3] w-full object-cover" />
          <div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Workspace</p><h2 className="mt-2 text-2xl font-bold">Expand project</h2><p className="mt-1 text-sm text-zinc-500">Open the full project view.</p></div>
        </button>
      </ExpandableScreenTrigger>
      <ExpandableScreenContent className="bg-zinc-900 text-white">
        <div className="grid min-h-full place-content-center p-8 md:p-12">
          <div className="mx-auto max-w-4xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-teal-300">Workspace preview</p>
            <h2 className="mb-2 text-4xl font-bold">Expanded workspace</h2>
            <p className="mb-6 text-zinc-300">The shared layout opens into a detailed project view.</p>
            <img src="/demo/expandable-screen/workspace.svg" alt="Studio workspace expanded view" className="mx-auto max-h-[60vh] w-full rounded-2xl object-contain shadow-2xl" />
          </div>
        </div>
      </ExpandableScreenContent>
    </ExpandableScreen>
  </main>;
}
```

The illustrated previews use original demo-only media. Copy the included `public/demo/` folder into your project, or supply your own authorized image URLs and production links.

## Props and behavior

Root: children, defaultExpanded, onExpandChange, layoutId, triggerRadius, contentRadius, animationDuration, lockScroll. Trigger/Content accept children and className; Content also has showCloseButton and closeButtonClassName.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Cult UI upstream (https://www.cult-ui.com/docs/components/expandable-screen), © 2023 Jordan-Gilliam; source license retained. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
