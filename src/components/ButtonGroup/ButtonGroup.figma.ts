// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=182-653
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/ButtonGroup/ButtonGroup.tsx
// component=ButtonGroup

import figma from "figma"

export default {
  id: "ButtonGroup",
  imports: ['import { ButtonGroup, ButtonGroupItem, IconPlay } from "@mds/ui"'],
  example: figma.code`<ButtonGroup>
  <ButtonGroupItem trailingIcon={<IconPlay size="sm" />} onClick={onClick}>
    Button Text
  </ButtonGroupItem>
  <ButtonGroupItem trailingIcon={<IconPlay size="sm" />} onClick={onClick}>
    Button Text
  </ButtonGroupItem>
</ButtonGroup>`,
  metadata: { nestable: true },
}
