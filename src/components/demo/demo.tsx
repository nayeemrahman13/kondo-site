"use client";

import { MotionConfig } from "motion/react";
import { FolderSearch, Sparkles, Upload } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchDemo } from "./search-demo";
import { TidyDemo } from "./tidy-demo";
import { UploadDemo } from "./upload-demo";

const tabs = [
  { value: "tidy", label: "Tidy up", icon: Sparkles },
  { value: "upload", label: "Upload a file", icon: Upload },
  { value: "find", label: "Find a file", icon: FolderSearch },
];

export function Demo() {
  return (
    <MotionConfig reducedMotion="user">
      <Tabs defaultValue="tidy" className="gap-6">
        <TabsList className="mx-auto h-11! rounded-full border border-black/[0.06] bg-white/70 p-1 shadow-xs backdrop-blur">
          {tabs.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="h-full! rounded-full px-3 text-[13px] data-active:shadow-sm sm:px-4 sm:text-sm"
            >
              <Icon className="hidden size-4 sm:block" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="tidy" keepMounted>
          <TidyDemo />
        </TabsContent>
        <TabsContent value="upload" keepMounted>
          <UploadDemo />
        </TabsContent>
        <TabsContent value="find" keepMounted>
          <SearchDemo />
        </TabsContent>
      </Tabs>
    </MotionConfig>
  );
}
