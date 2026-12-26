// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=182-439
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconEllipsisVertical/IconEllipsisVertical.tsx
// component=IconEllipsisVertical

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconEllipsisVertical",
  imports: ['import { IconEllipsisVertical } from "./IconEllipsisVertical"'],
  example: figma.code`<IconEllipsisVertical${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
