// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=123-592
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/SystemHeader/SystemHeader.tsx
// component=SystemHeader

import figma from "figma"

export default {
  id: "SystemHeader",
  imports: [
    'import { SystemHeader, Search, Button, IconDownload } from "@mds/ui"',
  ],
  example: figma.code`<SystemHeader
  name={system.name}
  thumbnailSrc={thumbnailUrl}
  search={<Search placeholder="Search System" />}
  actions={
    <Button variant="secondary" trailingIcon={<IconDownload />}>
      Downloads
    </Button>
  }
/>`,
}
