
// Get element by ID
const $ = id => document.getElementById(id);


// Toast Notification Types
const types = {
    success: [
        '#22c55e',
        'Success! Action completed.'
    ],

    error: [
        '#ef4444',
        'Error! Please try again.'
    ],

    warning: [
        '#eab308',
        'Warning! Check your settings.'
    ],

    info: [
        '#60a5fa',
        'Here is some information.'
    ]
};


// Toast Notification Function
function toast(type, message = types[type][1]) {

    const el = document.createElement('div');

    el.className = 'toast';

    el.style.setProperty('--tone', types[type][0]);

    const text = document.createElement('span');

    text.textContent = message;

    const close = document.createElement('button');

    close.textContent = '×';

    close.setAttribute(
        'aria-label',
        'Dismiss notification'
    );

    el.append(text, close);

    $('toasts').append(el);

    let closing = false;


    // Dismiss Toast Notification
    function dismiss() {

        if (closing) return;

        closing = true;

        el.classList.add('out');

        setTimeout(() => el.remove(), 260);
    }

    close.onclick = dismiss;

    setTimeout(dismiss, 4000);


    // Maximum Four Notifications
    while ($('toasts').children.length > 4) {

        $('toasts').firstElementChild.remove();
    }
}


// Notification Button Event
$('notifications').addEventListener('click', e => {

    const type = e.target.dataset.type;

    if (type) {
        toast(type);
    }
});


// Dark and Light Mode
$('theme').onclick = () => {

    const light = document.body.classList.toggle('light');

    $('theme').textContent = light
        ? 'Dark mode'
        : 'Light mode';

    $('theme').setAttribute(
        'aria-pressed',
        String(light)
    );
};


// Loading Animation
$('load').onclick = () => {

    const button = $('load');

    const spinner = document.querySelector('.spinner');

    const skeleton = document.querySelector('.skeleton');

    button.disabled = true;

    spinner.hidden = false;

    skeleton.hidden = false;

    $('status').textContent = 'Loading…';

    $('progress').value = 0;

    let value = 0;


    // Loading Progress Timer
    const timer = setInterval(() => {

        value += 5;

        $('progress').value = value;

        if (value >= 100) {

            clearInterval(timer);

            spinner.hidden = true;

            skeleton.hidden = true;

            $('status').textContent = 'Loading complete!';

            button.disabled = false;

            toast(
                'success',
                'Content loaded successfully.'
            );
        }

    }, 100);
};


// Like Button Interaction
$('like').onclick = () => {

    const liked =
        $('like').getAttribute('aria-pressed') !== 'true';

    $('like').setAttribute(
        'aria-pressed',
        String(liked)
    );

    $('like').textContent = liked
        ? '♥ Liked'
        : '♡ Like';
};


// Copy Text to Clipboard
$('copy').onclick = async () => {

    try {

        await navigator.clipboard.writeText(
            'MicroMotion UI — Small interactions. Better experiences.'
        );

        toast('success', 'Text copied!');

    } catch {

        toast(
            'error',
            'Clipboard unavailable. Try HTTPS or localhost.'
        );
    }
};


// Button Ripple Effect
$('ripple').onclick = e => {

    const r = document.createElement('span');

    const b = e.currentTarget;

    const rect = b.getBoundingClientRect();

    r.className = 'ripple';

    r.style.left = (
        e.detail
            ? e.clientX - rect.left
            : rect.width / 2
    ) + 'px';

    r.style.top = (
        e.detail
            ? e.clientY - rect.top
            : rect.height / 2
    ) + 'px';

    b.append(r);

    setTimeout(() => r.remove(), 650);
};


// Toggle Switch Interaction
$('toggle').onchange = e => {

    toast(
        'info',
        e.target.checked
            ? 'Notifications enabled.'
            : 'Notifications disabled.'
    );
};


// Open Animated Modal
$('open').onclick = () => {

    $('modal').showModal();
};


// Close Animated Modal
$('close').onclick = () => {

    $('modal').close();
};


// Close Modal When Clicking Outside
$('modal').addEventListener('click', e => {

    if (e.target === $('modal')) {

        const r = $('modal').getBoundingClientRect();

        if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
        ) {

            $('modal').close();
        }
    }
});
