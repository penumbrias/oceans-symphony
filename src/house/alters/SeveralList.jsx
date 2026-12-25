// "Several" in the house's New alter sheet: one line per person, drawn with
// the kit. What the list does (pasting, commas, Enter for the next line,
// what each line saves as) is useQuickLines, shared with the old house's
// QuickPeopleList, so the two can't drift.
import React from "react";
import { Plus, X } from "lucide-react";
import { Button, IconButton } from "@/house/kit/Button";
import { Checkbox } from "@/house/kit/Choices";
import { HousePopups } from "@/house/kit/KitLayer";
import ColorPicker from "@/components/shared/ColorPicker";
import { useQuickLines } from "@/components/shared/QuickPeopleList";
import { useTerms } from "@/lib/useTerms";

export default function SeveralList({ lines, onChange }) {
  const t = useTerms();
  const { update, remove, addAfter, nameProps, savesAs } = useQuickLines({ lines, onChange });
  return (
    <div className="hal-sev" data-tour="quick-people-list">
      <ul className="hal-sev-list" aria-label={`${t.Alters} to add`}>
        {lines.map((line, i) => (
          <li key={line.key} className="hal-sev-line">
            <div className="hal-sev-row">
              <HousePopups>
                <ColorPicker compact caption={false} label={`Colour for line ${i + 1}`} value={line.color || "#888888"}
                  onChange={(hex) => update(line.key, { color: hex })} onClear={line.color ? () => update(line.key, { color: "" }) : undefined} />
              </HousePopups>
              <input {...nameProps(line, i)} className="hk-input" type="text" autoComplete="off" />
              <input className="hk-input hal-sev-emoji" type="text" value={line.emoji} maxLength={4} placeholder="🙂"
                onChange={(e) => update(line.key, { emoji: e.target.value })} aria-label={`Emoji ${i + 1}`} />
              <IconButton icon={X} label={`Remove line ${i + 1}`} onClick={() => remove(line.key)} />
            </div>
            <div className="hal-sev-under">
              <Checkbox label="Not sure yet" checked={!!line.unsure} onChange={(v) => update(line.key, { unsure: v })} />
              <span className="hal-muted" aria-live="polite">{savesAs(line)}</span>
            </div>
          </li>
        ))}
      </ul>
      <Button rank="secondary" block icon={Plus} onClick={() => addAfter(lines.length - 1)}>Add a line</Button>
    </div>
  );
}
