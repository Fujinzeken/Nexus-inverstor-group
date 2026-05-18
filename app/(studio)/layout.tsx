// Root layout for the (studio) route group. Provides <html>/<body> so
// Sanity Studio can mount independently of the (site) group's locale
// layout. URLs in this group stay unprefixed by the group name —
// /studio is still /studio.
//
// metadata + viewport come from next-sanity/studio: it sets the right
// title and viewport meta (e.g. disables user-zoom so Studio's UI doesn't
// scale on mobile). Exporting them from the layout (server component) is
// required since the page itself must be a client component.

export { metadata, viewport } from "next-sanity/studio";

export default function StudioRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
