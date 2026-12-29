// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=197-397
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconShare/IconShare.tsx
// component=IconShare

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconShare",
  imports: ['import { IconShare } from "./IconShare"'],
  example: figma.code`<IconShare${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
