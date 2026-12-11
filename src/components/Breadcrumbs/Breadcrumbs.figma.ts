// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=142-1646
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/Breadcrumbs/Breadcrumbs.tsx
// component=Breadcrumbs

import figma from "figma"

export default {
  id: "Breadcrumbs",
  imports: ['import { Breadcrumbs } from "@mds/ui"'],
  example: figma.code`<Breadcrumbs
  items={[
    { label: "Cybrutalist 2345", href: "/systems/cybrutalist-2345" },
    { label: "Races", href: "/systems/cybrutalist-2345/races" },
    { label: "Synthborne", href: "/systems/cybrutalist-2345/races/synthborne" },
    { label: "Netweaver Synthborne" },
  ]}
/>`,
}
