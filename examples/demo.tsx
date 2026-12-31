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
