# AeroRide Transfers

Fixed-fare airport transfer service for Dhaka — Hazrat Shahjalal International Airport to Gulshan, Banani, Uttara, Dhanmondi, Mirpur, Motijheel, Gazipur, Savar, Narayanganj and beyond.

## Features
- Hero booking widget with live fixed-fare estimate (pickup/drop-off swap, date/time, passengers, vehicle class)
- 13 vehicles (sedan, SUV, luxury, electric, microbus, coach) with base fare + per-km rate, seats, luggage and ratings; fleet search, class chips, seat/price filters and 5 sort orders; vehicle detail pages with fare calculator
- 14 fixed-fare popular routes with zone filter, search, sorting and favourite-route hearts; full fare table
- 5-step booking flow: trip details (flight number for tracking), vehicle choice, extras (meet & greet, child seat, extra luggage, waiting, refreshments, extra stop), passenger details, payment by bKash / Nagad / card / cash, promo codes (AEROWELCOME10, FLYBD15, AERORIDE20), confirmation with booking reference and AeroPoints
- Local account: signup, login, forgot-password (salted SHA-256 hash in browser localStorage only, never plain text, never sent anywhere)
- Dashboard: upcoming/all bookings with cancellation and rebooking, favourite routes, AeroClub points and tiers, profile editing
- About, contact (validated form), searchable FAQ, dark/light theme persisted, phone-responsive, toast notifications

## Tech
Static HTML/CSS/JS, no build step. Data persists in browser localStorage. Photography from Pexels under the Pexels License — see `images/SOURCES.md`.
