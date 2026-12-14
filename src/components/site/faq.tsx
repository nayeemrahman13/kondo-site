import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does Kondo upload my files anywhere?",
    a: "No. Kondo’s AI model runs on your Mac. Your files, their contents and your searches stay on your computer. The only things it downloads are the model itself (once, on first launch) and app updates.",
  },
  {
    q: "Will it rename or move my files?",
    a: "Not unless you ask. By default Kondo only adds Finder tags, and files keep their names and stay where they are. Renaming generic names like IMG_4821.jpg is a setting you turn on. Sensitive files are never renamed. Archive suggestions only move files after you confirm, and nothing is ever deleted.",
  },
  {
    q: "What Mac do I need?",
    a: "A Mac with Apple Silicon (M1 or newer) running macOS 15 Sequoia or later.",
  },
  {
    q: "Why does it ask for Accessibility access?",
    a: "Only for the optional upload helper, which needs to read the label on the button you clicked in a file dialog. Tagging and Option–Space search work without it, and Kondo won’t keep asking if you say no.",
  },
  {
    q: "Can I undo what it did?",
    a: "Yes. Every tag, rename and move is recorded in a local log. The Activity window lets you undo a single file or a whole batch.",
  },
  {
    q: "How much does it cost?",
    a: "Nothing. Kondo is free and open source.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:py-32 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-[13px] font-medium text-sea-2">Questions</p>
          <h2 className="mt-2 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
            Good questions to ask about an app that reads your files.
          </h2>
        </div>
        <Accordion className="border-t border-black/[0.08]">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-b border-black/[0.08]">
              <AccordionTrigger className="py-5 text-[16px] font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-black/60">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
