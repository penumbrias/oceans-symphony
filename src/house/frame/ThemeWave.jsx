// The header's sprite wave outside the top bar (the guide's stage, setup):
// the same colours the top bar shows — the theme's, or the person's own.

import React, { useMemo } from "react";
import { useHouse } from "@/house/tokens/HouseRoot";
import { SpriteWave } from "@/house/kit/frame/Sprites";
import { headerWave } from "@/house/frame/waveTheme";

export default function ThemeWave() {
  const tokens = useHouse();
  const colours = useMemo(() => headerWave(tokens, tokens?.paint?.tokens?.frame?.head).colours, [tokens]);
  return <SpriteWave colours={colours} />;
}
