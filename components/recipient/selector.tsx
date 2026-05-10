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

  return (
    <div className="mt-10">
      <p className="font-mono text-sm">¿Para quien es el regalo?</p>
      <ul className="md:flex grid sm:grid-cols-3 grid-cols-2 items-center gap-3 mt-3">
        {recipientCategories.map((recipient) => (
          <Button
            key={recipient.id}
            variant={category.id == recipient.id ? "default" : "secondary"}
            className="md:w-32"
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
        <ul className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-3 mt-3">
          {relations.map((relation) => (
            <Button
              key={relation.id}
              variant={
                relationSelected == relation.label ? "default" : "secondary"
              }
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
