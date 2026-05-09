import { interests } from "@/data/interests";
import { Button } from "../ui/button";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";

export default function Interests() {
  const [interestSelected, setInterestSelected] = useState("");
  return (
    <div className="mt-10">
      <p className="font-mono text-sm">
        ¿Qué le suele interesar a esa persona?
      </p>
      <ul className="grid grid-cols-4 gap-3 mt-3">
        {interests.map((interest) => (
          <Button
            key={interest.id}
            variant={interestSelected == interest.id ? "default" : "secondary"}
            onClick={() => setInterestSelected(interest.id)}
          >
            <HugeiconsIcon icon={interest.icon} />
            {interest.label}
          </Button>
        ))}
      </ul>
    </div>
  );
}
