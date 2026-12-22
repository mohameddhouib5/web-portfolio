const portfolioViews = Array.from(
  document.querySelectorAll("[data-portfolio-view]"),
);
const portfolioNavLinks = Array.from(
  document.querySelectorAll(".portfolio-nav [data-view]"),
);

function showPortfolioView() {
  const requestedView = location.hash.slice(1) || "home";
  const activeView =
    portfolioViews.find(
      (view) => view.dataset.portfolioView === requestedView,
    ) || portfolioViews[0];

  portfolioViews.forEach((view) => {
    view.hidden = view !== activeView;
  });

  portfolioNavLinks.forEach((link) => {
    if (link.dataset.view === activeView.dataset.portfolioView) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (location.hash !== `#${activeView.id}`) {
    history.replaceState(null, "", `#${activeView.id}`);
  }

  scrollTo(0, 0);
}

addEventListener("hashchange", showPortfolioView);
showPortfolioView();
