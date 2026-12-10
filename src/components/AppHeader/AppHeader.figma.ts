// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=121-207
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/AppHeader/AppHeader.tsx
// component=AppHeader

import figma from "figma"

export default {
  id: "AppHeader",
  imports: [
    'import { AppHeader, AppHeaderLogo, AppHeaderItem, AppHeaderUser, AppHeaderMenuItem, iconBook, iconInfo, iconSocial, iconAccount, iconFavorite, iconLogout } from "@mds/ui"',
  ],
  example: figma.code`<AppHeader
  logo={<AppHeaderLogo href="/" />}
  secondary={
    <>
      <AppHeaderItem href="/social" icon={iconSocial} label="Social" />
      <AppHeaderUser src={userImageUrl}>
        <AppHeaderMenuItem href="/account" icon={iconAccount}>Account</AppHeaderMenuItem>
        <AppHeaderMenuItem href="/favorites" icon={iconFavorite}>Favorites</AppHeaderMenuItem>
        <AppHeaderMenuItem onClick={logout} icon={iconLogout}>Logout</AppHeaderMenuItem>
      </AppHeaderUser>
    </>
  }
>
  <AppHeaderItem href="/systems" icon={iconBook} label="Systems" active />
  <AppHeaderItem href="/about" icon={iconInfo} label="About" />
</AppHeader>`,
}
