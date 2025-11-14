"use client";

import { CaseDefinition } from "@/lib/data";
import { CaseCard } from "./CaseCard";

type Props = {
  cases: CaseDefinition[];
  activeCaseId: string | null;
  onSelect: (id: string) => void;
};

export function CaseGrid({ cases, activeCaseId, onSelect }: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cases.map((caseDef) => (
        <CaseCard
          key={caseDef.id}
          data={caseDef}
          active={caseDef.id === activeCaseId}
          onSelect={() => onSelect(caseDef.id)}
        />
      ))}
    </div>
  );
}
