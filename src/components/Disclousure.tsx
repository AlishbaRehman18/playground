import React, { useState } from "react";

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
}

export function Disclosure({ title, children }: DisclosureProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        aria-expanded={open}
        aria-controls="panel"
        onClick={() => setOpen(!open)}
      >
        {title}
      </button>

      {open && (
        <div id="panel" role="region">
          {children}
        </div>
      )}
    </div>
  );
}
