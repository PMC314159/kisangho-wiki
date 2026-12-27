function revealFragment(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  for (
    let disclosure = target.closest("details");
    disclosure;
    disclosure = disclosure.parentElement.closest("details")
  ) {
    disclosure.open = true;
  }

  return target;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  revealFragment(link.hash);
});

function followFragment() {
  revealFragment(location.hash)?.scrollIntoView();
}

window.addEventListener("hashchange", followFragment);
followFragment();
