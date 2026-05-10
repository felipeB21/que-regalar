import { Button } from "./ui/button";
import { Gift } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function Hero({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <Image src={"/gift.svg"} alt="Gift 3D SVG" width={300} height={300} />
      <h1 className="text-5xl font-heading mt-5">
        ¿No sabes{" "}
        <span className="bg-linear-to-r from-yellow-500 to-orange-400 px-1">
          Qué Regalar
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
