const navigation = document.querySelector('nav');
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

function highlightSection() {
    const readingLine = navigation.getBoundingClientRect().bottom + 24;
    let current = 0;
    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= readingLine) current = index;
    });

    // A short final section may never reach the top of a tall screen.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = links.length - 1;
    }

    if (links[current].hasAttribute('aria-current')) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    links[current].setAttribute('aria-current', 'location');
}

// Keep anchor destinations below the sticky menu even when its links wrap.
new ResizeObserver(() => {
    document.documentElement.style.scrollPaddingTop = navigation.offsetHeight + 'px';
    highlightSection();
}).observe(navigation);

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('load', highlightSection);
highlightSection();

// Give Tableau a desktop canvas, then fit the complete canvas to the phone.
const preview = document.querySelector('.chart-preview');
const viewport = preview.querySelector('.chart-window');
const frame = viewport.querySelector('iframe');
const zoomButton = preview.querySelector('button');
let enlarged = false;

function fitChart() {
    const width = preview.clientWidth;
    if (!width) return;
    const narrow = width < 1024;
    if (!narrow) enlarged = false;
    const scale = enlarged ? 1 : Math.min(1, width / 1024);
    zoomButton.hidden = !narrow;
    zoomButton.textContent = enlarged ? 'Fit full chart' : 'Zoom in';
    frame.style.width = narrow ? '1024px' : '';
    frame.style.height = narrow ? '800px' : '';
    frame.style.transform = 'scale(' + scale + ')';
    viewport.style.height = narrow && !enlarged ? Math.ceil(800 * scale) + 'px' : '';
    viewport.style.overflow = enlarged ? 'auto' : 'clip';
    viewport.scrollLeft = 0;
}

zoomButton.addEventListener('click', () => {
    enlarged = !enlarged;
    fitChart();
});
new ResizeObserver(fitChart).observe(preview);
fitChart();
