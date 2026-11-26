/**
 * Shell — the thin client-side chrome shared by the page.
 * The reading progress bar is the only persistent UI.
 */

import TopProgress from "./react/TopProgress";

export default function Shell() {
  return <TopProgress />;
}
