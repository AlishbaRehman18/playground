import React, { useState } from "react";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

export function Tabs({ tabs }: TabsProps) {
  const [active, setActive] = useState(0);

  function handleKey(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowRight") {
      setActive((active + 1) % tabs.length);
    } else if (e.key === "ArrowLeft") {
      setActive((active - 1 + tabs.length) % tabs.length);
    }
  }

  return (
    <div>
      <div role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={handleKey}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel">{tabs[active].content}</div>
    </div>
  );
}
