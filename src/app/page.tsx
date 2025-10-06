"use client";

import { useEffect, useRef, useState } from "react";
import { ClothingSelector } from "@/components/ClothingSelector";
import { VirtualMirror } from "@/components/VirtualMirror";
import type { ClothingItem } from "@/types/clothing";

export default function Home() {
  const [selectedClothing, setSelectedClothing] = useState<ClothingItem | null>(null);
  const [clothes, setClothes] = useState<ClothingItem[]>([]);

  useEffect(() => {
    fetch("/data/metadata.json")
      .then((res) => res.json())
      .then(setClothes);
  }, []);

  return (
    <div className="flex flex-col md:flex-row w-full h-[calc(100vh-4rem)]">
      <section className="flex-1 flex items-center justify-center bg-gray-900">
        <VirtualMirror selectedClothing={selectedClothing} />
      </section>
      <aside className="w-full md:w-96 bg-gray-950 border-l border-gray-800 px-6 py-8 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Select Outfit</h2>
        <ClothingSelector
          clothes={clothes}
          selected={selectedClothing}
          onSelect={setSelectedClothing}
        />
      </aside>
    </div>
  );
}