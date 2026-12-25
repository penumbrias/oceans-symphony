// The widget options sheet's insides while the new house is on: the same
// two tabs every element has. Content is the widget's own rows, handed over
// by the sheet (WidgetConfigSheet.jsx); Appearance is the one menu. The old
// house keeps its five tabs; both edit the same settings.

import React, { useEffect, useRef } from "react";
import { HouseScope } from "@/house/tokens/HouseRoot";
import { PageTabs, TabPanel } from "@/house/kit/Panel";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import AppearanceMenu from "@/house/edit/AppearanceMenu";
import { widgetAdapter } from "@/house/edit/widgetAdapter";
import { HOME_STYLES } from "@/lib/homeStyles";
import "@/house/kit/kit.css";
import "@/house/frame/frameEdit.css";
import "@/house/edit/editMenu.css";

const TABS = [{ id: "content", label: "Content" }, { id: "appearance", label: "Appearance" }];
const READY = HOME_STYLES.filter((s) => s.look && Object.keys(s.look).length);

export default function HouseWidgetMenu({ house, tab, onTab, name, shows, sizes, styles, userStyles, onSaveStyle, onDeleteStyle, widgetId, ...at }) {
  const list = useRef(null);
  const on = tab === "content" ? "content" : "appearance";
  useEffect(() => { if (list.current) list.current.scrollTop = 0; }, [on, widgetId]);
  return (
    <HouseScope tokens={house.tokens} data-house-size={house.size} className="fe-sheet">
      <div className="fe-strip"><PageTabs label="Widget options" idPrefix="fw" withPanels tabs={TABS} value={on} onChange={onTab} /></div>
      <div ref={list} className="fe-list">
        <TabPanel key={`${widgetId}:${on}`} idPrefix="fw" id={on}>
          {on === "content" ? (
            <FoldList label="Content">
              <FoldSection title="Name and display" defaultOpen>{name}</FoldSection>
              <FoldSection title="What it shows" defaultOpen={!!shows} off={!shows}>{shows || <p className="fe-note">This widget has no choices of its own.</p>}</FoldSection>
              {sizes ? <FoldSection title="Its own sizes">{sizes}</FoldSection> : null}
            </FoldList>
          ) : (
            <AppearanceMenu a={widgetAdapter(at)} presets={{ ready: READY, mine: userStyles, save: onSaveStyle, remove: onDeleteStyle }}
              presetsExtra={<FoldSection title="Style underneath, themes, copying">{styles}</FoldSection>} />
          )}
        </TabPanel>
      </div>
    </HouseScope>
  );
}
