"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export function RecipientSlidePrice() {
  const [value, setValue] = useState([1000, 5000000]);

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor="slider-price" className="font-mono font-normal text-sm">
          Dinero para gastar
        </Label>

        <span className="text-sm text-muted-foreground">
          {priceFormatter.format(value[0])} — {priceFormatter.format(value[1])}
        </span>
      </div>

      <Slider
        id="slider-price"
        value={value}
        onValueChange={(value) => setValue(value as number[])}
        min={1000}
        max={5000000}
        step={1000}
        className="mt-3"
      />
    </div>
  );
}
