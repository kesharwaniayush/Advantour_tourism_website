import assert from 'node:assert/strict';
import test from 'node:test';
import { isValidDateRange, initializeBookingDates } from '../assets/js/booking-dates.mjs';

test('checkout must be after check-in', () => {
    assert.equal(isValidDateRange('2027-01-10', '2027-01-11'), true);
    assert.equal(isValidDateRange('2027-01-10', '2027-01-10'), false);
    assert.equal(isValidDateRange('2027-01-10', '2027-01-09'), false);
    assert.equal(isValidDateRange('', '2027-01-09'), true);
});

test('changing either date updates checkout validity', () => {
    const makeField = (value) => ({
        value,
        listeners: {},
        message: '',
        addEventListener(event, listener) { this.listeners[event] = listener; },
        setCustomValidity(message) { this.message = message; },
    });
    const checkIn = makeField('2027-01-10');
    const checkOut = makeField('2027-01-09');
    const form = { elements: { namedItem: (name) => name === 'check-in-date' ? checkIn : checkOut } };
    initializeBookingDates(form);
    assert.notEqual(checkOut.message, '');
    checkOut.value = '2027-01-12';
    checkOut.listeners.input();
    assert.equal(checkOut.message, '');
    checkIn.value = '2027-01-13';
    checkIn.listeners.input();
    assert.notEqual(checkOut.message, '');
});
