import React from "react";
import { Info } from "lucide-react";

export function StatusBanner({ message }: { message: string }) {
  return (
    <div className="bg-[#052A3D] text-white/95 text-xs py-2.5 px-4 flex items-center justify-center gap-2">
      <Info className="h-3.5 w-3.5 text-[#3e6ae1] shrink-0" />
      <span>{message}</span>
    </div>
  );
}
