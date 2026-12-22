// A browser lets every link and picture be dragged, and shows the address and
// a "+" by the pointer while it is. In an app that looks like a broken
// gesture, so the kit turns it off. What an app makes draggable itself
// (`draggable="true"`) is left alone, with the links and pictures inside it:
// styles/_base.scss lets a drag that begins on one of those move the whole
// thing.

/** Whether a drag is the browser's own drag of a link or a picture. */
function isLinkDrag(event: DragEvent): boolean {
  const target = event.target;
  return (
    target instanceof Element &&
    target.matches("a, img") &&
    !target.closest('[draggable="true"]')
  );
}

/**
 * Keep links and pictures from being dragged. `installHandyKit` installs it.
 * Returns the uninstaller.
 */
export function installLinkDragGuard(): () => void {
  const block = (event: DragEvent) => {
    if (isLinkDrag(event)) event.preventDefault();
  };
  document.addEventListener("dragstart", block);
  return () => document.removeEventListener("dragstart", block);
}
