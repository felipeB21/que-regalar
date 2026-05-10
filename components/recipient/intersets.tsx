import { interests } from "@/data/interests";
import { Button } from "../ui/button";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";

export default function Interests() {
  const [interestSelected, setInterestSelected] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setInterestSelected((prev) =>
      prev.includes(id)
        ? prev.filter((interest) => interest !== id)
        : [...prev, id],
    );
  };

  return (
    <div className="mt-10">
      <p className="font-mono text-sm">
        ¿Qué le suele interesar a esa persona?
      </p>

      <ul className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-3 mt-3">
        {interests.map((interest) => (
          <Button
            key={interest.id}
            variant={
              interestSelected.includes(interest.id) ? "default" : "secondary"
            }
            onClick={() => toggleInterest(interest.id)}
          >
            <HugeiconsIcon icon={interest.icon} />

            {interest.label}
          </Button>
        ))}
      </ul>
    </div>
  );
}
