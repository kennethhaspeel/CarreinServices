"use client";

import { useActionState } from "react";
import { verwijderActie } from "./actions";

export default function VerwijderKnop({ id }: { id: number }) {
  const [status, action, pending] = useActionState(verwijderActie.bind(null, id), null);

  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm("Deze inzending en alle bijbehorende foto’s definitief verwijderen?")) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        disabled={pending}
        className="rounded-md border border-red-400 px-4 py-2 font-semibold text-red-300 hover:bg-red-400/10 disabled:opacity-50"
      >
        {pending ? "Verwijderen..." : "Verwijderen"}
      </button>
      {status?.error && <p role="alert" className="mt-2 max-w-64 text-red-300">{status.error}</p>}
    </form>
  );
}
