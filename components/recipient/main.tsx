import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../ui/button";
import Interests from "./intersets";
import { RecipientSlidePrice } from "./price";
import RecipientSelector from "./selector";
import { Gift } from "@hugeicons/core-free-icons";

export default function Recipient() {
  return (
    <div>
      <h5 className="font-heading text-2xl">¡Empezemos!</h5>
      <RecipientSelector />
      <Interests />
      <RecipientSlidePrice />
      <Button className={"mt-10 w-full"} size={"lg"}>
        <HugeiconsIcon icon={Gift} className="mr-2" />
        ¡Buscar Regalo!
      </Button>
    </div>
  );
}
