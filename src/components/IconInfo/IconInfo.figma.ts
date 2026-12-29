// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=197-378
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconInfo/IconInfo.tsx
// component=IconInfo

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconInfo",
  imports: ['import { IconInfo } from "./IconInfo"'],
  example: figma.code`<IconInfo${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
