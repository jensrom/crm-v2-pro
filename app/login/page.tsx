import { redirect } from "next/navigation";
import { AlertTriangle, ArrowRight, User } from "lucide-react";
import { PinFelt } from "@/components/ui/pin-felt";
import { antalBrugere, hentSession } from "@/lib/auth";
import { hentIndstillinger } from "@/lib/analysis";
import { logInd } from "@/app/actions/auth";

export const dynamic = "force-dynamic";

const FEJL: Record<string, string> = {
  forkert: "Initialer eller PIN passer ikke.",
  spaerret: "For mange forkerte forsøg. Prøv igen om 15 minutter.",
  mangler: "Udfyld både initialer og PIN.",
};

export default async function LoginSide({ searchParams }: { searchParams: Promise<{ fejl?: string }> }) {
  const { fejl } = await searchParams;
  if (await hentSession()) redirect("/dashboard");
  if ((await antalBrugere()) === 0) redirect("/opsaetning");

  const i = await hentIndstillinger();

  return (
    <div className="g-login-scene">
      <div className="g-lys g-lys-1" aria-hidden />
      <div className="g-lys g-lys-2" aria-hidden />
      <div className="g-login-wrap">
        <span className="g-flig g-flig-tl" aria-hidden />
        <span className="g-flig g-flig-br" aria-hidden />
        <div className="g-login-kort">
          <div className="g-login-logo">
            {i.brandLogo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={i.brandLogo} alt={i.brandSubtitle ?? ""} className="h-8 w-auto max-w-[160px] object-contain" />
            ) : (
              <span className="g-login-mark">{(i.brandMarkText ?? "CP").slice(0, 3)}</span>
            )}
            {i.brandSubtitle && <span className="g-login-firma">{i.brandSubtitle}</span>}
          </div>

          <h1 className="g-login-titel">CRM v2 <span className="g-gradient-tekst">Pro</span></h1>
          <p className="g-login-under">Log ind med dine initialer og din PIN.</p>

          {fejl && FEJL[fejl] && (
            <p className="g-login-fejl" role="alert">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
              {FEJL[fejl]}
            </p>
          )}

          <form action={logInd} className="flex flex-col gap-4">
            <div>
              <label htmlFor="initials" className="g-login-label">Initialer</label>
              <div className="g-felt">
                <User className="g-felt-ikon" aria-hidden />
                <input
                  id="initials"
                  name="initials"
                  required
                  autoFocus
                  autoComplete="username"
                  maxLength={8}
                  placeholder="fx ABC"
                  className="uppercase tracking-widest"
                />
              </div>
            </div>
            <div>
              <label htmlFor="pin" className="g-login-label">PIN</label>
              <PinFelt />
            </div>
            <button type="submit" className="g-login-knap">
              Log ind <ArrowRight className="h-4 w-4 g-login-pil" aria-hidden />
            </button>
          </form>

          <p className="g-login-hjaelp">Har du glemt din PIN, kan en administrator nulstille den under Indstillinger.</p>
        </div>
      </div>
    </div>
  );
}
