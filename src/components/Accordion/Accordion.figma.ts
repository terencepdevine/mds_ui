// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=137-1485
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/Accordion/Accordion.tsx
// component=Accordion

import figma from "figma"

const defaultOpen = figma.selectedInstance.getEnum("Status", {
  Open: true,
  Closed: undefined,
})

export default {
  id: "Accordion",
  imports: ['import { Accordion, AccordionItem, IconDownload } from "@mds/ui"'],
  example: figma.code`<Accordion
  heading="Heading"
  subheading="Sub Heading"${figma.helpers.react.renderProp("defaultOpen", defaultOpen)}
>
  <AccordionItem href={fileUrl} icon={<IconDownload />}>
    Label
  </AccordionItem>
</Accordion>`,
  metadata: { nestable: true },
}
