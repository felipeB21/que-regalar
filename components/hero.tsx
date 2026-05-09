import { Button } from "./ui/button";
import { Gift } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function Hero({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center mt-50">
      <h1 className="text-5xl font-heading">
        ¿No sabes{" "}
        <span className="bg-yellow-300/70 dark:bg-yellow-400/90 px-1">
          qué regalar
        </span>
        ?
      </h1>
      <p className="font-mono my-5 text-accent-foreground">
        Te ayudamos a encontrar ideas.
      </p>
      <Button size="lg" className="w-62" onClick={onClick}>
        <HugeiconsIcon icon={Gift} />
        Empezar
      </Button>
    </div>
  );
}
