// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=15-199
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/Button/Button.tsx
// component=Button

import figma from "figma"

const variant = figma.selectedInstance.getEnum("Type", {
  Primary: undefined,
  Secondary: "secondary",
  Tertiary: "tertiary",
  Danger: "danger",
})
const size = figma.selectedInstance.getEnum("Size", {
  L: undefined,
  S: "s",
})
const loading = figma.selectedInstance.getEnum("Loading", {
  True: true,
  False: undefined,
})
const label = figma.selectedInstance.getString("Label")

// The leading and trailing icons aren't mapped yet: the Icon components
// don't exist in code. Map "Leading Icon" / "Trailing Icon" once they do.
export default {
  id: "Button",
  imports: ['import { Button } from "./Button"'],
  example: figma.code`<Button${figma.helpers.react.renderProp(
    "variant",
    variant,
  )}${figma.helpers.react.renderProp("size", size)}${figma.helpers.react.renderProp(
    "loading",
    loading,
  )}>
      ${figma.helpers.react.renderChildren(label)}
    </Button>`,
  metadata: { nestable: true },
}
