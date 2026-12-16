// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=146-1898
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/SidebarNav/SidebarNav.tsx
// component=SidebarNavSection

import figma from "figma"

const label = figma.selectedInstance.getString("Text")
const defaultOpen = figma.selectedInstance.getEnum("State", {
  Open: true,
  "Open Hover": true,
  Default: undefined,
  Hover: undefined,
})

export default {
  id: "SidebarNavSection",
  imports: ['import { SidebarNavSection, SidebarNavItem, SidebarNavSubItem } from "@mds/ui"'],
  example: figma.code`<SidebarNavSection label=${label} href={sectionUrl}${figma.helpers.react.renderProp(
    "defaultOpen",
    defaultOpen,
  )}>
  <SidebarNavItem label="Item Label" href={itemUrl}>
    <SidebarNavSubItem href={subItemUrl}>Item Label</SidebarNavSubItem>
  </SidebarNavItem>
</SidebarNavSection>`,
  metadata: { nestable: true },
}
