import { LockKeyhole, MessageCircle } from "lucide-react";

import { getPrimaryFollowHref } from "@/lib/socials";

export default function AccountPage() {
  const followHref = getPrimaryFollowHref();

  return (
    <main className="min-h-screen bg-background pt-32">
      <section className="site-shell pb-16">
        <div className="mx-auto max-w-2xl rounded-[34px] border border-border bg-white p-6 text-center shadow-[0_18px_50px_rgba(45,32,37,0.06)] sm:p-10">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-rose-soft text-primary">
            <LockKeyhole className="size-6" />
          </div>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
            Member access
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-none text-foreground sm:text-5xl">
            Your Niffy account is coming soon.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            This space will hold customer profiles, saved orders, care
            reminders, and member-only drops. For now, follow Niffy for new
            units, installs, and updates.
          </p>
          <a
            href={followHref}
            target={followHref.startsWith("http") ? "_blank" : undefined}
            rel={
              followHref.startsWith("http") ? "noopener noreferrer" : undefined
            }
            className="mt-7 inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.24)] transition hover:brightness-105"
          >
            Follow us
            <MessageCircle className="ml-2 size-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
