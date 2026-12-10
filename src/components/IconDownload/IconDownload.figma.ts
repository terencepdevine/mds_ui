// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=127-1113
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconDownload/IconDownload.tsx
// component=IconDownload

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconDownload",
  imports: ['import { IconDownload } from "./IconDownload"'],
  example: figma.code`<IconDownload${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
