export function isValidDateRange(checkIn, checkOut) {
    return !checkIn || !checkOut || checkOut > checkIn;
}

export function initializeBookingDates(form) {
    const checkIn = form.elements.namedItem('check-in-date');
    const checkOut = form.elements.namedItem('check-out-date');
    const validate = () => {
        const valid = isValidDateRange(checkIn.value, checkOut.value);
        checkOut.setCustomValidity(valid ? '' : 'Check-out must be after check-in.');
    };

    checkIn.addEventListener('input', validate);
    checkOut.addEventListener('input', validate);
    validate();
}

if (typeof document !== 'undefined') {
    const form = document.getElementById('booking-form');
    if (form) initializeBookingDates(form);
}
