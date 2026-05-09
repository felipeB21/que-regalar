"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import type { RecipientCategory } from "@/types/gift";
import { recipientCategories, relations } from "@/data/recipients";
import { HugeiconsIcon } from "@hugeicons/react";

export default function RecipientSelector() {
  const [category, setCategory] = useState<RecipientCategory>({
    id: "",
    label: "",
  });
  const [relationSelected, setRelationSelected] = useState("");
  console.log(relationSelected);

  return (
    <div className="mt-10">
      <p className="font-mono text-sm">¿Para quien es el regalo?</p>
      <ul className="flex items-center gap-3 mt-3">
        {recipientCategories.map((recipient) => (
          <Button
            key={recipient.id}
            variant={category.id == recipient.id ? "default" : "secondary"}
            className="w-32"
            onClick={() => {
              setCategory({ id: recipient.id, label: recipient.label });

              setRelationSelected("");
            }}
          >
            <HugeiconsIcon icon={recipient.icon} />
            {recipient.label}
          </Button>
        ))}
      </ul>
      {category.id == "family" && (
        <ul className="grid grid-cols-5 gap-3 mt-3">
          {relations.map((relation) => (
            <Button
              key={relation.id}
              variant={
                relationSelected == relation.label ? "default" : "secondary"
              }
              className="w-32"
              onClick={() => setRelationSelected(relation.label)}
            >
              {relation.label}
            </Button>
          ))}
        </ul>
      )}
    </div>
  );
}
