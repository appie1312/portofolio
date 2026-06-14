export function shouldHideNavbar(currentScrollY, previousScrollY, menuOpen = false) {
    const difference = currentScrollY - previousScrollY;

    if (currentScrollY < 40 || difference < -4) return false;
    if (difference > 6 && !menuOpen) return true;
    return null;
}
