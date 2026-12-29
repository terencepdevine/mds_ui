// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=255-1520
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconCheck/IconCheck.tsx
// component=IconCheck

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconCheck",
  imports: ['import { IconCheck } from "./IconCheck"'],
  example: figma.code`<IconCheck${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
