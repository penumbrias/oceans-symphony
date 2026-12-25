// Info on a profile, in the house: the same folding list the New alter
// sheet uses (AlterForm), on the saved record. It saves as you type through
// useAlterInfoForm (saveAlterEdits), with undo and redo, exactly like the
// old Alter info list it stands in for.
import React from "react";
import { Redo2, Undo2 } from "lucide-react";
import { useAlterInfoForm } from "@/components/alters/info/useAlterInfoForm";
import ProfileConvertRow from "@/components/alters/info/ProfileConvertRow";
import ProfileLayoutSwitch from "@/components/profile/ProfileLayoutSwitch";
import ProfileViewSwitches from "@/components/profile/ProfileViewSwitches";
import { openProfileLook } from "@/lib/lookSubject";
import { useTerms } from "@/lib/useTerms";
import { Button, IconButton } from "@/house/kit/Button";
import { SaveState } from "@/house/kit/Field";
import AlterForm, { OldRows } from "@/house/alters/AlterForm";
import { OptionsPage } from "@/house/alters/ProfilePages";

export default function HouseAlterInfo({ alter, title, phone = false, onDone, onOpenClassic }) {
  const t = useTerms();
  const info = useAlterInfoForm(alter);
  if (!alter || !info.form) return null;
  const { status } = info;
  return (
    <div className="hal-info-edit" data-alter-info="">
      <div className="hal-pf-editbar">
        {phone ? null : <span className="hal-info-edit-title house-label">{title}</span>}
        {status === "needs-name"
          ? <span className="hal-muted" role="status">Saved, but the name needs a name</span>
          : <SaveState state={status === "error" ? "failed" : status} onRetry={info.flush} />}
        <IconButton icon={Undo2} label="Undo" onClick={info.undo} disabledReason={info.canUndo ? undefined : "Nothing to undo"} />
        <IconButton icon={Redo2} label="Redo" onClick={info.redo} disabledReason={info.canRedo ? undefined : "Nothing to redo"} />
        {/* The phone's own header has Done. */}
        {phone ? null : <Button rank="primary" onClick={onDone}>Done</Button>}
      </div>
      <div className="hal-info-edit-body">
        <AlterForm alter={alter} info={info}
          profilePage={(
            <div className="hal-form">
              <div><Button onClick={openProfileLook}>Profile style…</Button></div>
              <OldRows>
                <ProfileLayoutSwitch ownerType="alter" record={alter} noun={t.alter} plural={t.alters} onBefore={info.flush} />
                <ProfileConvertRow alter={alter} info={info} />
                <ProfileViewSwitches show={["classicForm"]} />
              </OldRows>
              {onOpenClassic ? <div><Button rank="quiet" onClick={onOpenClassic}>Classic edit form (older)</Button></div> : null}
            </div>
          )}
          options={<OptionsPage alter={alter} bare />} />
      </div>
    </div>
  );
}
