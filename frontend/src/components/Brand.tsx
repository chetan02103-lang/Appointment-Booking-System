import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 font-semibold tracking-tight ${
        light ? "text-white" : "text-slate-950"
      }`}
      aria-label="Slotly home"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm shadow-indigo-200/80">
        <CalendarDays size={19} strokeWidth={2.2} />
      </span>
      <span className="text-xl">slotly</span>
    </Link>
  );
}
