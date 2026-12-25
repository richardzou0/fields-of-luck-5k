// Same-page section links ("/#recap" while on "/") scroll straight to the section from
// where the visitor is. Letting Next.js handle them made the page start scrolling to the
// top before turning around. Returns false when the link goes to another page.
export function scrollToSection(href: string, pathname: string) {
  const [path, hash] = href.split("#");
  if (!hash || (path || "/") !== pathname) return false;
  const target = document.getElementById(hash);
  if (!target) return false;
  history.pushState(null, "", `#${hash}`);
  target.tabIndex = -1;
  target.style.outline = "0";
  target.focus({ preventScroll: true });
  const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: instant ? "instant" : "smooth" });
  return true;
}
