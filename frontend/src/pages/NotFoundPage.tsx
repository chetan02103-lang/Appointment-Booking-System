import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-16">
      <section className="w-full max-w-lg text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm">
          <CalendarDays size={28} />
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
          404 · Page not found
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          This time slot is empty.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-slate-600">
          We couldn’t find the page you were looking for. Head back to Slotly
          and find your way from there.
        </p>
        <Link to="/" className="button button-primary button-large mt-8">
          <ArrowLeft size={17} />
          Back to home
        </Link>
      </section>
    </main>
  );
}
