export type TagColor = "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "gray";
export type FileKind = "pdf" | "image" | "doc" | "dmg" | "csv" | "zip";

export type Tag = { name: string; color: TagColor };

export const tagClass: Record<TagColor, string> = {
  red: "bg-tag-red",
  orange: "bg-tag-orange",
  yellow: "bg-tag-yellow",
  green: "bg-tag-green",
  blue: "bg-tag-blue",
  purple: "bg-tag-purple",
  gray: "bg-tag-gray",
};

export const tags = {
  sensitive: { name: "Sensitive", color: "red" },
  receipts: { name: "Receipts & Bills", color: "orange" },
  resumes: { name: "Resumes", color: "yellow" },
  photos: { name: "Photos", color: "green" },
  data: { name: "Data & Datasets", color: "green" },
  finance: { name: "Finance & Legal", color: "blue" },
  travel: { name: "Calendar & Travel", color: "blue" },
  screenshots: { name: "Screenshots", color: "purple" },
  design: { name: "Design & Assets", color: "purple" },
  installers: { name: "Installers", color: "gray" },
  archives: { name: "Archives", color: "gray" },
  documents: { name: "Documents", color: "gray" },
} satisfies Record<string, Tag>;

export type DemoFile = {
  id: string;
  name: string;
  /** Descriptive name Kondo would use when renaming is turned on. */
  renamed?: string;
  kind: FileKind;
  tags: Tag[];
  size: string;
  added: string;
  /** Why the file got its tags. */
  why: string;
  /** Why it got its new name; shown only when renaming is on. */
  renameWhy?: string;
};

export const messyFiles: DemoFile[] = [
  {
    id: "shot",
    name: "Screenshot 2026-12-11 at 9.41.22 AM.png",
    renamed: "Figma – Pricing page redesign.png",
    kind: "image",
    tags: [tags.screenshots],
    size: "1.2 MB",
    added: "Today, 9:41 AM",
    why: "It's a screenshot, so it gets the Screenshots tag.",
    renameWhy: "Kondo read the visible text (the app and the page heading) and used it as the name, so you can search for it later.",
  },
  {
    id: "statement",
    name: "document (3).pdf",
    kind: "pdf",
    tags: [tags.finance, tags.sensitive],
    size: "312 KB",
    added: "Today, 8:15 AM",
    why: "It's a bank statement with account numbers. Kondo filed it under Finance & Legal and added a red Sensitive tag. Sensitive files are never renamed.",
  },
  {
    id: "invoice",
    name: "invoice_88231.pdf",
    kind: "pdf",
    tags: [tags.receipts],
    size: "84 KB",
    added: "Yesterday",
    why: "It's an invoice from Stripe with an amount due, so it's tagged Receipts & Bills. Its name is already clear, so it's left alone.",
  },
  {
    id: "photo",
    name: "IMG_4821.jpg",
    renamed: "Photo – Sunset over the bay.jpg",
    kind: "image",
    tags: [tags.photos],
    size: "3.4 MB",
    added: "Yesterday",
    why: "It's a photo from a camera, so it gets the Photos tag.",
    renameWhy: "A camera filename tells you nothing. Kondo looked at the picture and gave it a short description.",
  },
  {
    id: "resume",
    name: "resume_final_FINAL_v3.docx",
    kind: "doc",
    tags: [tags.resumes],
    size: "46 KB",
    added: "Dec 9",
    why: "It's a résumé. Tagged so it's one click away the next time a job form asks for it.",
  },
  {
    id: "boarding",
    name: "boarding-pass.pdf",
    kind: "pdf",
    tags: [tags.travel],
    size: "128 KB",
    added: "Dec 8",
    why: "It's a boarding pass for a flight, so it goes under Calendar & Travel.",
  },
  {
    id: "installer",
    name: "zoom_installer.dmg",
    kind: "dmg",
    tags: [tags.installers],
    size: "92 MB",
    added: "Dec 2",
    why: "An app installer you probably only needed once. Kondo can suggest archiving these later. It never deletes anything.",
  },
  {
    id: "export",
    name: "export (7).csv",
    renamed: "Sales by region – Q3.csv",
    kind: "csv",
    tags: [tags.data],
    size: "220 KB",
    added: "Nov 28",
    why: "It's a spreadsheet of numbers, so it's tagged Data & Datasets.",
    renameWhy: "“export (7)” says nothing. Kondo read the column headers and named it after what's inside.",
  },
];

/** Files that "arrive" when the visitor simulates a new download. */
export const incomingFiles: DemoFile[] = [
  {
    id: "new-receipt",
    name: "receipt-2291.pdf",
    kind: "pdf",
    tags: [tags.receipts],
    size: "56 KB",
    added: "Just now",
    why: "A receipt from an online order. Tagged the moment it landed.",
  },
  {
    id: "new-shot",
    name: "Screenshot 2026-12-13 at 2.04.51 PM.png",
    renamed: "Post by @jessmakes – Shipping on Fridays.png",
    kind: "image",
    tags: [tags.screenshots],
    size: "640 KB",
    added: "Just now",
    why: "A screenshot of a social media post, so it's tagged Screenshots.",
    renameWhy: "Kondo used the post's author and topic as the name.",
  },
  {
    id: "new-tax",
    name: "f1040.pdf",
    kind: "pdf",
    tags: [tags.finance, tags.sensitive],
    size: "1.1 MB",
    added: "Just now",
    why: "A tax form. Filed under Finance & Legal and marked Sensitive.",
  },
  {
    id: "new-zip",
    name: "brand-assets.zip",
    kind: "zip",
    tags: [tags.archives],
    size: "24 MB",
    added: "Just now",
    why: "A compressed folder, so it's tagged Archives.",
  },
];

/* ---------- Upload demo ---------- */

export type UploadField = {
  id: string;
  label: string;
  hint: string;
  accepts: string[];
  /** Ranked best-first. */
  matches: string[];
};

export type PickerFile = { name: string; kind: FileKind; ext: string; tag?: Tag; added: string };

export const pickerFiles: PickerFile[] = [
  { name: "Rivera – Resume 2026.pdf", kind: "pdf", ext: "pdf", tag: tags.resumes, added: "Dec 9" },
  { name: "Cover letter – Acme.pdf", kind: "pdf", ext: "pdf", tag: tags.documents, added: "Dec 9" },
  { name: "Portfolio – Selected work.pdf", kind: "pdf", ext: "pdf", tag: tags.design, added: "Dec 7" },
  { name: "Portfolio – Mobile app.jpg", kind: "image", ext: "jpg", tag: tags.design, added: "Dec 7" },
  { name: "resume_old.docx", kind: "doc", ext: "docx", tag: tags.resumes, added: "Mar 2" },
  { name: "boarding-pass.pdf", kind: "pdf", ext: "pdf", tag: tags.travel, added: "Dec 8" },
  { name: "Bank statement – October.pdf", kind: "pdf", ext: "pdf", tag: tags.sensitive, added: "Nov 4" },
  { name: "document (3).pdf", kind: "pdf", ext: "pdf", tag: tags.sensitive, added: "Today" },
  { name: "export (7).csv", kind: "csv", ext: "csv", tag: tags.data, added: "Nov 28" },
  { name: "IMG_4821.jpg", kind: "image", ext: "jpg", tag: tags.photos, added: "Yesterday" },
  { name: "invoice_88231.pdf", kind: "pdf", ext: "pdf", tag: tags.receipts, added: "Yesterday" },
  { name: "Screenshot 2026-12-11 at 9.41.22 AM.png", kind: "image", ext: "png", tag: tags.screenshots, added: "Today" },
  { name: "zoom_installer.dmg", kind: "dmg", ext: "dmg", tag: tags.installers, added: "Dec 2" },
];

export const uploadFields: UploadField[] = [
  {
    id: "resume",
    label: "Résumé",
    hint: "Accepted file types: PDF",
    accepts: ["pdf"],
    matches: ["Rivera – Resume 2026.pdf"],
  },
  {
    id: "cover",
    label: "Cover letter",
    hint: "Accepted file types: PDF",
    accepts: ["pdf"],
    matches: ["Cover letter – Acme.pdf"],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    hint: "PDF or JPG, up to 20 MB",
    accepts: ["pdf", "jpg"],
    matches: ["Portfolio – Selected work.pdf", "Portfolio – Mobile app.jpg"],
  },
];

/* ---------- Search demo ---------- */

export type SearchFile = {
  name: string;
  kind: FileKind;
  tags: Tag[];
  folder: string;
  added: string;
  /** Text Kondo found inside the file, shown under the result. */
  excerpt: string;
  /** Extra words Kondo knows from tags, Spotlight text and dates. Not shown. */
  terms: string;
};

export const searchFiles: SearchFile[] = [
  { name: "invoice_88231.pdf", kind: "pdf", tags: [tags.receipts], folder: "Downloads", added: "Nov 18", excerpt: "Stripe · Invoice #88231 · $240.00 due Nov 18", terms: "stripe invoice receipt bill payment last month november" },
  { name: "invoice_87104.pdf", kind: "pdf", tags: [tags.receipts], folder: "Downloads", added: "Nov 3", excerpt: "Stripe · Invoice #87104 · $240.00 due Nov 3", terms: "stripe invoice receipt bill payment last month november" },
  { name: "Figma – Pricing page redesign.png", kind: "image", tags: [tags.screenshots], folder: "Desktop", added: "Today", excerpt: "Screenshot of Figma · “Pricing page redesign”", terms: "screenshot figma pricing design today this week" },
  { name: "Post by @jessmakes – Shipping on Fridays.png", kind: "image", tags: [tags.screenshots], folder: "Desktop", added: "Today", excerpt: "Screenshot of a post · “Shipping on Fridays is fine if you can undo it”", terms: "screenshot tweet post twitter x social today this week" },
  { name: "boarding-pass.pdf", kind: "pdf", tags: [tags.travel], folder: "Downloads", added: "Dec 8", excerpt: "United UA 1542 · SFO → JFK · Dec 19 · Seat 14C", terms: "boarding pass flight united sfo jfk travel ticket this week" },
  { name: "Hotel confirmation – Brooklyn.pdf", kind: "pdf", tags: [tags.travel], folder: "Downloads", added: "Dec 6", excerpt: "The Wythe Hotel · 2 nights · Dec 19–21", terms: "hotel booking reservation travel new york confirmation" },
  { name: "Rivera – Resume 2026.pdf", kind: "pdf", tags: [tags.resumes], folder: "Downloads/Jobs", added: "Dec 9", excerpt: "Alex Rivera · Product Designer · San Francisco", terms: "resume cv job application" },
  { name: "f1040.pdf", kind: "pdf", tags: [tags.finance, tags.sensitive], folder: "Downloads", added: "Just now", excerpt: "Form 1040 · U.S. Individual Income Tax Return · 2025", terms: "tax return irs form 1040 taxes" },
  { name: "Lease agreement – signed.pdf", kind: "pdf", tags: [tags.finance], folder: "Documents", added: "Sep 1", excerpt: "Residential lease · 12 months · signed Sep 1", terms: "lease rent apartment contract signed legal" },
  { name: "Sales by region – Q3.csv", kind: "csv", tags: [tags.data], folder: "Downloads", added: "Nov 28", excerpt: "Region, Q3 revenue, Units sold · 214 rows", terms: "spreadsheet sales revenue data export q3 last month" },
  { name: "Photo – Sunset over the bay.jpg", kind: "image", tags: [tags.photos], folder: "Downloads", added: "Yesterday", excerpt: "Photo · sunset over water", terms: "photo picture sunset beach bay" },
  { name: "Electric bill – November.pdf", kind: "pdf", tags: [tags.receipts], folder: "Downloads", added: "Dec 1", excerpt: "PG&E · Electricity statement · November · $86.12", terms: "utility bill electricity pg&e power last month november" },
];

export const searchSuggestions = [
  "stripe invoices last month",
  "boarding pass",
  "that tweet screenshot",
  "tax",
];
