// Opening and closing the menu is handled by the HTML popover attribute.
const menu = document.querySelector('.menu');

// Centre a section that fits on the screen; align a taller one to its top.
// The fixed mobile bar is accounted for through scroll-padding-top in the CSS.
const scrollToSection = (section) => {
    const barHeight = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const fits = section.offsetHeight <= window.innerHeight - barHeight;
    section.scrollIntoView({ block: fits ? 'center' : 'start' });
};

document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const section = document.querySelector(link.hash);
    event.preventDefault();
    if (menu.matches(':popover-open')) menu.hidePopover();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);

    // Move keyboard and screen reader focus along with the page.
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    scrollToSection(section);
});

// Same alignment when the page is opened from a link such as /#gallery.
window.addEventListener('load', () => {
    const section = location.hash && document.getElementById(location.hash.slice(1));
    const isReload = performance.getEntriesByType('navigation')[0]?.type !== 'navigate';
    if (section && !isReload) scrollToSection(section);
});

// Favourites are stored in the browser.
const STORAGE_KEY = 'nexter-favourites';
const likes = [...document.querySelectorAll('.like input')];

try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    likes.forEach((input) => { input.checked = saved.includes(input.value); });
} catch {
    // Start with no favourites if storage is unavailable or corrupted.
}

document.querySelector('.homes').addEventListener('change', () => {
    const selected = likes.filter((input) => input.checked).map((input) => input.value);
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    } catch {
        // The selection still shows for the rest of this visit.
    }
});
