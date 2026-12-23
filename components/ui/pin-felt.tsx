"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

/** PIN-felt med hængelås og vis/skjul. Ændrer kun visningen — ikke hvad der sendes. */
export function PinFelt() {
  const [vis, setVis] = useState(false);
  return (
    <div className="g-felt">
      <Lock className="g-felt-ikon" aria-hidden />
      <input
        id="pin"
        name="pin"
        type={vis ? "text" : "password"}
        inputMode="numeric"
        required
        autoComplete="current-password"
        placeholder="4–8 cifre"
      />
      <button type="button" className="g-felt-oeje" aria-label={vis ? "Skjul PIN" : "Vis PIN"} aria-pressed={vis} onClick={() => setVis(!vis)}>
        {vis ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}
