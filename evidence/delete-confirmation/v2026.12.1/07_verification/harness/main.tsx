import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ConfirmDialog } from "../src/components/ConfirmDialog";

function App() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const add = (m: string) => setLog((l) => [...l, `${new Date().toISOString()} ${m}`]);
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <button id="trigger" onClick={() => { add("trigger clicked"); setOpen(true); }}>
        Delete collection
      </button>
      <ConfirmDialog
        open={open}
        collectionName="Resurrection Morning"
        onCancel={() => { add("cancelled"); setOpen(false); }}
        onConfirm={() => new Promise<void>((res) => setTimeout(() => { add("confirm resolved"); setOpen(false); res(); }, 1500))}
        onDeleted={() => add("deleted")}
      />
      <h3>Event log</h3>
      <pre id="log">{log.join("\n")}</pre>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
