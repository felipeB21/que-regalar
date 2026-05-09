import Interests from "./intersets";
import RecipientSelector from "./selector";

export default function Recipient() {
  return (
    <div>
      <h5 className="font-heading text-2xl">¡Empezemos!</h5>
      <RecipientSelector />
      <Interests />
    </div>
  );
}
