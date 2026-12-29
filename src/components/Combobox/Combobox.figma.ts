// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=230-1115
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/Combobox/Combobox.tsx
// component=Combobox

import figma from "figma"

const placeholder = figma.selectedInstance.getString("Placeholder")
const defaultOpen = figma.selectedInstance.getEnum("State", {
  open: true,
  default: undefined,
  active: undefined,
})

export default {
  id: "Combobox",
  imports: ['import { Combobox } from "./Combobox"'],
  example: figma.code`<Combobox
      options={options}${figma.helpers.react.renderProp("placeholder", placeholder)}${figma.helpers.react.renderProp("defaultOpen", defaultOpen)}
    />`,
  metadata: { nestable: true },
}
