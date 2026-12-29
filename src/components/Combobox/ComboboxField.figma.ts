// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=262-1608
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/Combobox/Combobox.tsx
// component=Combobox

import figma from "figma"

// "ComboBox / Field": the Combobox with its label and secondary text
const label = figma.selectedInstance.getString("Label")
const description = figma.selectedInstance.getBoolean("Show Text", {
  true: figma.selectedInstance.getString("Text"),
  false: undefined,
})
const required = figma.selectedInstance.getBoolean("Show Required")
const combobox = figma.selectedInstance.findInstance("Combobox")
const placeholder =
  combobox.type === "INSTANCE" ? combobox.getString("Placeholder") : undefined

export default {
  id: "ComboboxField",
  imports: ['import { Combobox } from "./Combobox"'],
  example: figma.code`<Combobox
      label="${label}"${figma.helpers.react.renderProp("description", description)}${figma.helpers.react.renderProp("required", required)}${figma.helpers.react.renderProp("placeholder", placeholder)}
      options={options}
    />`,
  metadata: { nestable: true },
}
