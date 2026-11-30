document.addEventListener("DOMContentLoaded", () => {
 
//Body test fade 
  const fadeTargets = document.querySelectorAll(
    "#pana-panahon p, #weather p, #human p, #space p, #brand p, #idk, .scroll-fade"
  );

  fadeTargets.forEach((el) => el.classList.add("scroll-fade"));

  if (fadeTargets.length > 0) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    fadeTargets.forEach((el) => fadeObserver.observe(el));
  }

//Vision and mission part
  const popTargets = document.querySelectorAll(".pop-from-bottom");

    if (popTargets.length > 0) {
        popTargets.forEach((el, index) => {
        el.style.transitionDelay = `${index * 120}ms`;
        });

        const popObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                entry.target.classList.toggle("is-visible", entry.isIntersecting);
                });
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px 40px 0px"
            }
            );

        popTargets.forEach((el) => popObserver.observe(el));
    }
});