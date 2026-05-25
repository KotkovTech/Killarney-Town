<?php
/* ============================================
   GET BOOKINGS — Fetch Airbnb iCal & return blocked dates
   
   Returns JSON with blocked date ranges from Airbnb.
   Caches the result for 15 minutes to avoid
   hammering Airbnb's servers.
   ============================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=60');

// ── Airbnb iCal URL ──
define('AIRBNB_ICAL_URL', 'https://www.airbnb.com/calendar/ical/1625447426030062797.ics?t=e5bc40292289460e8b623ee2dafc6af0&locale=en-GB');

// ── Cache settings ──
define('CACHE_DIR', __DIR__ . '/../cache');
define('CACHE_FILE', CACHE_DIR . '/airbnb-calendar.json');
define('CACHE_TTL', 900); // 15 minutes in seconds

/**
 * Fetch and parse the Airbnb iCal feed
 */
function fetchAirbnbCalendar(): array {
    // Check cache first
    if (file_exists(CACHE_FILE)) {
        $cacheAge = time() - filemtime(CACHE_FILE);
        if ($cacheAge < CACHE_TTL) {
            $cached = json_decode(file_get_contents(CACHE_FILE), true);
            if ($cached !== null) {
                return $cached;
            }
        }
    }

    // Fetch fresh data from Airbnb
    $context = stream_context_create([
        'http' => [
            'timeout' => 10,
            'user_agent' => 'Mozilla/5.0 (compatible; KillarneyBookingCalendar/1.0)',
        ],
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
        ],
    ]);

    $icsContent = @file_get_contents(AIRBNB_ICAL_URL, false, $context);

    if ($icsContent === false) {
        // If fetch fails, try to return stale cache
        if (file_exists(CACHE_FILE)) {
            $cached = json_decode(file_get_contents(CACHE_FILE), true);
            if ($cached !== null) return $cached;
        }
        return [];
    }

    // Parse iCal content
    $blockedDates = parseICal($icsContent);

    // Save to cache
    if (!is_dir(CACHE_DIR)) {
        mkdir(CACHE_DIR, 0755, true);
    }
    file_put_contents(CACHE_FILE, json_encode($blockedDates, JSON_UNESCAPED_UNICODE));

    return $blockedDates;
}

/**
 * Parse iCal (.ics) content into an array of blocked date ranges
 */
function parseICal(string $icsContent): array {
    $blocked = [];
    $events = [];

    // Split into events
    $parts = explode('BEGIN:VEVENT', $icsContent);
    array_shift($parts); // Remove the VCALENDAR header

    foreach ($parts as $part) {
        $eventEnd = strpos($part, 'END:VEVENT');
        if ($eventEnd === false) continue;
        $eventContent = substr($part, 0, $eventEnd);

        $dtstart = null;
        $dtend = null;
        $summary = 'Airbnb Booking';

        // Parse DTSTART
        if (preg_match('/DTSTART(?:;VALUE=DATE)?[;:](\d{4})(\d{2})(\d{2})/', $eventContent, $m)) {
            $dtstart = "{$m[1]}-{$m[2]}-{$m[3]}";
        }

        // Parse DTEND
        if (preg_match('/DTEND(?:;VALUE=DATE)?[;:](\d{4})(\d{2})(\d{2})/', $eventContent, $m)) {
            $dtend = "{$m[1]}-{$m[2]}-{$m[3]}";
        }

        // Parse SUMMARY
        if (preg_match('/SUMMARY:(.+)/i', $eventContent, $m)) {
            $summary = trim($m[1]);
        }

        if ($dtstart && $dtend && $dtstart < $dtend) {
            $blocked[] = [
                'from' => $dtstart,
                'to' => $dtend,
                'source' => 'airbnb',
                'summary' => $summary,
            ];
        }
    }

    return $blocked;
}

// ── Main ──
try {
    $blockedDates = fetchAirbnbCalendar();

    echo json_encode([
        'blockedDates' => $blockedDates,
        'lastUpdated' => file_exists(CACHE_FILE) ? date('c', filemtime(CACHE_FILE)) : date('c'),
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to load calendar']);
}
