// Fades in the children of every [data-reveal] element as they scroll into view.
// The attribute's value is the delay in ms between children that appear together.
// Without JavaScript or with reduced motion, they are simply visible.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const group of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            (target as HTMLElement).style.transitionDelay = `${i * Number(group.dataset.reveal)}ms`;
            target.classList.add("shown");
            observer.unobserve(target);
          });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    group.classList.add("reveal");
    for (const child of group.children) observer.observe(child);
  }
}
