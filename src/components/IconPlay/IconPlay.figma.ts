// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=182-420
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconPlay/IconPlay.tsx
// component=IconPlay

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconPlay",
  imports: ['import { IconPlay } from "./IconPlay"'],
  example: figma.code`<IconPlay${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
