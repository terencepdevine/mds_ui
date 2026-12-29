// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=255-1542
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconX/IconX.tsx
// component=IconX

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconX",
  imports: ['import { IconX } from "./IconX"'],
  example: figma.code`<IconX${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
