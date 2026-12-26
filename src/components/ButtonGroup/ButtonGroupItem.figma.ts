// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=186-812
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/ButtonGroup/ButtonGroup.tsx
// component=ButtonGroupItem

import figma from "figma"

// "Size" belongs to the ButtonGroup in code (every item takes it), and
// "State" and "Show Divider" are styling, so none of them is a prop here
const label = figma.selectedInstance.getString("Text")

// The swapped-in icon's own Code Connect example, when its "Show" toggle is on
const icon = (show: string, swap: string) => {
  if (!figma.selectedInstance.getBoolean(show)) return undefined
  const instance = figma.selectedInstance.getInstanceSwap(swap)
  return instance?.type === "INSTANCE" ? instance.executeTemplate().example : undefined
}
const leadingIcon = icon("Show Leading Icon", "Leading Icon")
const trailingIcon = icon("Show Trailing Icon", "Trailing Icon")

export default {
  id: "ButtonGroupItem",
  imports: ['import { ButtonGroupItem } from "@mds/ui"'],
  example: figma.code`<ButtonGroupItem${figma.helpers.react.renderProp(
    "leadingIcon",
    leadingIcon,
  )}${figma.helpers.react.renderProp("trailingIcon", trailingIcon)} onClick={onClick}>
      ${figma.helpers.react.renderChildren(label)}
    </ButtonGroupItem>`,
  metadata: { nestable: true },
}
