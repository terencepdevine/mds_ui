// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=146-1871
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/IconChevronDown/IconChevronDown.tsx
// component=IconChevronDown

import figma from "figma"

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: undefined,
  lg: "lg",
})

export default {
  id: "IconChevronDown",
  imports: ['import { IconChevronDown } from "./IconChevronDown"'],
  example: figma.code`<IconChevronDown${figma.helpers.react.renderProp("size", size)} />`,
  metadata: { nestable: true },
}
