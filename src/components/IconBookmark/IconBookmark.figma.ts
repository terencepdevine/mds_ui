// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=197-359
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconBookmark/IconBookmark.tsx
// component=IconBookmark

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconBookmark",
  imports: ['import { IconBookmark } from "./IconBookmark"'],
  example: figma.code`<IconBookmark${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
