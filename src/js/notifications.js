const toastBox = document.getElementById('toast-box');
const icons = {
    invalid: '<i class="fa-solid fa-circle-exclamation"></i>',
    error: '<i class="fa-solid fa-circle-xmark"></i>'
}

function showToast(message, type = 'error') {
    const toast = document.createElement('div');
    toast.classList.add('toast', type);

    const iconSpan = document.createElement('span');
    iconSpan.classList.add('toast-icon')
    const msg = document.createElement('span');
    msg.classList.add('toast-msg');

    
    switch (type) {
        case 'error':
            iconSpan.innerHTML = icons.error;
            toast.setAttribute('role', 'alert');
            break;
        case 'invalid':
            iconSpan.innerHTML = icons.invalid;
            toast.setAttribute('role', 'status');
            break;
        default:
            iconSpan.textContent = "";
        }
        msg.textContent = message;


    toast.addEventListener('animationend', (event) => {
        if (event.animationName === "fade") {
            toast.remove();
        }
    })
    
    toast.appendChild(iconSpan);
    toast.appendChild(msg)
    toastBox.appendChild(toast);
}