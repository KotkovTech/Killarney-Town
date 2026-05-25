/* ============================================
   BOOKING — Calendar with Airbnb availability
   Shows blocked dates from Airbnb, lets guests
   select dates and redirect to Airbnb to book.
   ============================================ */
(function () {
  'use strict';

  // === Config ===
  const AIRBNB_LISTING_URL = 'https://www.airbnb.com/rooms/1625447426030062797';
  const MIN_NIGHTS = 5;

  let blockedRanges = [];

  // === DOM elements ===
  const bookingSection = document.getElementById('booking');
  if (!bookingSection) return;

  const bookBtn = document.getElementById('booking-airbnb-btn');
  const errorEl = document.getElementById('booking-error');
  const minNightsEl = document.getElementById('booking-min-nights');
  const nightsDisplay = document.getElementById('booking-nights-count');
  const datesDisplay = document.getElementById('booking-dates-display');

  let selectedCheckIn = null;
  let selectedCheckOut = null;

  // === Helpers ===
  function toLocalDateStr(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function isDateBlocked(date) {
    const d = toLocalDateStr(date);
    return blockedRanges.some(r => d >= r.from && d < r.to);
  }

  function showError(msg) {
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.style.display = msg ? 'block' : 'none';
    }
  }

  function formatDateDisplay(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // === Load blocked dates from Airbnb (via PHP) ===
  async function loadBookingData() {
    try {
      const res = await fetch('/api/get-bookings.php');
      if (res.ok) {
        const data = await res.json();
        if (data.blockedDates) blockedRanges = data.blockedDates;
      }
    } catch (e) {
      console.log('Could not load calendar data:', e.message);
    }
    if (minNightsEl) minNightsEl.textContent = MIN_NIGHTS;
    initCalendar();
  }

  // === Initialize Flatpickr calendar ===
  function initCalendar() {
    if (typeof flatpickr === 'undefined') {
      console.error('flatpickr not loaded');
      return;
    }

    const calendarEl = document.getElementById('booking-calendar');
    if (!calendarEl) return;

    flatpickr(calendarEl, {
      mode: 'range',
      minDate: 'today',
      dateFormat: 'Y-m-d',
      showMonths: window.innerWidth > 768 ? 2 : 1,
      inline: true,
      locale: {
        firstDayOfWeek: 1,
      },
      disable: [
        function (date) {
          return isDateBlocked(date);
        },
      ],
      onDayCreate: function (dObj, dStr, fp, dayElem) {
        if (isDateBlocked(dayElem.dateObj)) {
          dayElem.classList.add('booked');
          dayElem.title = 'Booked';
        }
      },
      onChange: function (selectedDates) {
        if (selectedDates.length === 2) {
          selectedCheckIn = toLocalDateStr(selectedDates[0]);
          selectedCheckOut = toLocalDateStr(selectedDates[1]);

          // Check for conflicts
          const hasConflict = blockedRanges.some(r =>
            selectedCheckIn < r.to && r.from < selectedCheckOut
          );

          if (hasConflict) {
            showError('Some selected dates are not available. Please choose different dates.');
            updateBookButton(false);
            return;
          }

          const nights = Math.round((selectedDates[1] - selectedDates[0]) / (1000 * 60 * 60 * 24));

          if (nights < MIN_NIGHTS) {
            showError(`Minimum stay is ${MIN_NIGHTS} nights.`);
            updateBookButton(false);
            return;
          }

          showError('');
          updateBookButton(true, nights);
        } else {
          selectedCheckIn = null;
          selectedCheckOut = null;
          updateBookButton(false);
        }
      },
    });
  }

  // === Update the "Book on Airbnb" button ===
  function updateBookButton(enabled, nights) {
    if (!bookBtn) return;

    if (enabled && nights) {
      bookBtn.classList.add('active');
      bookBtn.classList.remove('inactive');

      // Update the href with selected dates
      bookBtn.href = AIRBNB_LISTING_URL
        + '?check_in=' + selectedCheckIn
        + '&check_out=' + selectedCheckOut
        + '&source_impression_id=p3_' + Date.now();

      if (nightsDisplay) nightsDisplay.textContent = nights + (nights === 1 ? ' night' : ' nights');
      if (datesDisplay) {
        datesDisplay.textContent = formatDateDisplay(selectedCheckIn) + ' → ' + formatDateDisplay(selectedCheckOut);
        datesDisplay.style.display = 'block';
      }
    } else {
      bookBtn.classList.remove('active');
      bookBtn.classList.add('inactive');
      bookBtn.href = AIRBNB_LISTING_URL;
      if (nightsDisplay) nightsDisplay.textContent = '';
      if (datesDisplay) datesDisplay.style.display = 'none';
    }
  }

  // === Handle "Book on Airbnb" click (with dates) ===
  if (bookBtn) {
    bookBtn.addEventListener('click', function (e) {
      if (!selectedCheckIn || !selectedCheckOut) {
        // No dates selected — let the default href work (opens Airbnb listing)
        return;
      }

      // Dates selected — update href before navigation
      bookBtn.href = AIRBNB_LISTING_URL
        + '?check_in=' + selectedCheckIn
        + '&check_out=' + selectedCheckOut
        + '&source_impression_id=p3_' + Date.now();
    });
  }

  // === Init ===
  loadBookingData();

})();
