// An alter's details as the house draws them: ONE folding list, used by the
// New alter sheet (a draft that isn't saved yet) and by Info on a profile
// (which saves as you type). Both hand in the same `info` shape
// (useAlterDraftForm / useAlterInfoForm), so adding and editing look and
// work the same, and nothing here writes a record by itself.
//
// The short answers are kit fields. The long, busy sections (bio editor,
// custom fields, preferences, pictures) are the shared ones from
// components/alters/info, which the old house and the widgets' Content tabs
// also use; <OldRows> puts them in the house's pixel grammar.

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListChecks, Images, Link2, Palette, PenLine, Tags, User, Sparkles, MessageCircleQuestion, SlidersHorizontal } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useTerms } from "@/lib/useTerms";
import { extractYear } from "@/lib/alterEntry";
import { Button } from "@/house/kit/Button";
import { FieldShell } from "@/house/kit/Field";
import { Switch } from "@/house/kit/Choices";
import { ColourField } from "@/house/kit/Pickers";
import { HousePopups } from "@/house/kit/KitLayer";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { DebouncedText } from "@/components/shared/DebouncedFields";
import GroupPickerModal from "@/components/groups/GroupPickerModal";
import {
  AvatarRows, BioSection, EntriesSection, PreferencesSection, TagsSection, AnswersSection, answerRowsOf,
  GroupsSection, SubsystemsSection, PicturesSection, GroupChip,
} from "@/components/alters/info/infoSections";
import { withImageFraming } from "@/lib/imageFraming";
import { SquareAvatar } from "@/house/alters/AlterParts";
import "@/house/kit/kit.css";
import "@/house/settings/settings.css";
import "@/house/alters/alters.css";

// The shared setting rows drawn by older sections, in the house's pixel
// grammar (the rules live in settings.css, made for Display options).
export function OldRows({ children, className = "" }) {
  return <HousePopups><div className={`hst-insp hst-lk-old hal-skin ${className}`}>{children}</div></HousePopups>;
}

// A kit text box that keeps its own typing and commits it a moment later
// (and on blur, close and app hide), so undo steps are words, not letters.
export function InfoText({ info, id, label, hint, field = id, onCommit, className = "", ...rest }) {
  return (
    <FieldShell label={label} hint={hint} labelAs="span" className={className}>
      {() => (
        <DebouncedText key={`${info.revision}:${id}`} value={info.form[field] || ""} ariaLabel={label} className="hk-input"
          onCommit={onCommit || ((v) => info.set(field, v))} {...rest} />
      )}
    </FieldShell>
  );
}

// ── Basics ──────────────────────────────────────────────────────────────
export function BasicsFields({ alter = null, info }) {
  const t = useTerms();
  const { form, set, update, revision } = info;
  const [prefs, setPrefs] = useState(false);
  const count = (form.preferences || []).length;
  return (
    <div className="hal-form">
      <div className="hal-form-top">
        <SquareAvatar alter={{ ...(alter || {}), ...form, id: alter?.id }} size="xl" />
        <InfoText info={info} id="name" label="Name" maxLength={120} placeholder="A name is enough to start" />
      </div>
      <div className="hal-form-two">
        <InfoText info={info} id="pronouns" label="Pronouns" maxLength={80} placeholder="they/them" />
        <InfoText info={info} id="role" label="Role" maxLength={300} placeholder="Protector, host…" />
      </div>
      <ColourField label="Colour" value={form.color} onChange={(hex) => set("color", hex)} onClear={form.color ? () => set("color", "") : undefined} />
      <OldRows className="hal-skin--pic">
        <AvatarRows alter={alter} label="Picture" shape="square" value={form.avatar_url} k={`${revision}:avatar_url`} onChange={(url) => set("avatar_url", url)}
          framing={alter ? undefined : form.image_framing?.[form.avatar_url]}
          onFraming={alter ? undefined : (f) => set("image_framing", withImageFraming(form.image_framing, form.avatar_url, f))}
          rotation={form.avatar_rotation_mode} onRotation={(m) => set("avatar_rotation_mode", m)} />
      </OldRows>
      <div className="hal-form-two hal-form-two--emoji">
        <InfoText info={info} id="alias" label="Alias" hint="Short name for @ and - tags" maxLength={60} />
        <InfoText info={info} id="emoji" label="Emoji" maxLength={8} placeholder="😀" />
      </div>
      {form.emoji ? (
        <Switch label="Use the emoji as an alias" description={`Type @${form.emoji} to mention them`} checked={!!form.use_emoji_as_alias} onChange={(on) => set("use_emoji_as_alias", on)} />
      ) : null}
      <InfoText info={info} id="birthday" label="First appearance" hint={`Shows in ${t.Alter} history. A year is enough.`} maxLength={60}
        placeholder={`Like ${new Date().getFullYear() - 5}`} onCommit={(v) => update((f) => ({ ...f, birthday: v, origin_year: extractYear(v) }))} />
      {!alter ? (
        <Switch label={`Pin to the top of the ${t.alters} page`} checked={!!form.is_pinned} onChange={(on) => set("is_pinned", on)} />
      ) : null}
      <Button rank="quiet" className="hal-left-btn" aria-expanded={prefs} data-pronoun-preferences-toggle="" onClick={() => setPrefs((o) => !o)}>
        {`${prefs ? "▾" : "▸"} Preferences and boundaries${count ? ` (${count})` : ""}`}
      </Button>
      {prefs ? <OldRows><PreferencesSection info={info} /></OldRows> : null}
    </div>
  );
}

// The groups a new alter will join (a saved alter uses GroupsSection).
export function DraftGroups({ groupIds, onChange, several = false }) {
  const t = useTerms();
  const [open, setOpen] = useState(false);
  const { data: groups = [] } = useQuery({ queryKey: ["groups"], queryFn: () => base44.entities.Group.list() });
  const chosen = groupIds.map((id) => groups.find((g) => g.id === id)).filter(Boolean);
  return (
    <div className="hal-form">
      <div className="hal-chips">
        {chosen.map((g) => <GroupChip key={g.id} group={g} link={false} />)}
        {chosen.length === 0 ? <span className="hal-muted">{several ? "No group. Pick one to put everyone on this list in it." : `Not in any groups or sub${t.system}s yet`}</span> : null}
      </div>
      <div><Button onClick={() => setOpen(true)}>{`Choose groups…`}</Button></div>
      <GroupPickerModal alter={null} open={open} onClose={() => setOpen(false)} selectedIds={groupIds} onConfirm={onChange} />
    </div>
  );
}

// ── The whole list ──────────────────────────────────────────────────────
// `alter`: the saved record, or null for a draft. `profilePage` and
// `options`: what goes under those two headings (left out when null).
export default function AlterForm({ alter = null, info, groupIds, onGroupIds, profilePage = null, options = null }) {
  const t = useTerms();
  const { form, set } = info;
  if (!form) return null;
  const who = form.name || `this ${t.alter}`;
  const hasFields = Object.entries(form.custom_fields || {}).some(([k, v]) => !k.startsWith("_") && v) || (Array.isArray(form.alter_custom_fields) && form.alter_custom_fields.length > 0);
  return (
    <FoldList label={`${who}: details`}>
      <FoldSection title="Basics" icon={User} defaultOpen><BasicsFields alter={alter} info={info} /></FoldSection>
      <FoldSection title="Bio" icon={PenLine} mark={!!form.description}><OldRows><BioSection alter={alter} info={info} withRow={false} /></OldRows></FoldSection>
      <FoldSection title="Custom fields" icon={ListChecks} mark={hasFields}><OldRows><EntriesSection alter={alter} info={info} bio={false} /></OldRows></FoldSection>
      <FoldSection title={`Groups and sub${t.system}s`} icon={Link2} mark={groupIds ? groupIds.length > 0 : false}>
        {alter
          ? <OldRows><GroupsSection alter={alter} /><SubsystemsSection alter={alter} info={info} /></OldRows>
          : <DraftGroups groupIds={groupIds || []} onChange={onGroupIds} />}
      </FoldSection>
      <FoldSection title="Tags" icon={Tags} mark={(form.tags || []).length > 0}><OldRows><TagsSection info={info} /></OldRows></FoldSection>
      <FoldSection title="Get to know me" icon={MessageCircleQuestion} mark={answerRowsOf(form).length > 0}><OldRows><AnswersSection info={info} /></OldRows></FoldSection>
      {alter ? (
        <FoldSection title="Pictures" icon={Images}>
          <OldRows><PicturesSection alter={alter} avatarUrl={form.avatar_url} onUseAsAvatar={(url) => set("avatar_url", url)} /></OldRows>
        </FoldSection>
      ) : null}
      {profilePage ? <FoldSection title="Profile page" icon={alter ? Sparkles : Palette} tour={alter ? undefined : "new-alter-look"}>{profilePage}</FoldSection> : null}
      {options ? <FoldSection title="More options" icon={SlidersHorizontal}>{options}</FoldSection> : null}
    </FoldList>
  );
}
