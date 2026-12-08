# WSAT 1 Final Lab 3 — Employee Registration Form

A responsive Employee Registration Form built with semantic HTML, custom CSS, Bootstrap Icons, and vanilla JavaScript.

## Features

- Includes all nine required fields: Employee ID, Full Name, Department, Position, Date of Birth, Gender, Email, Phone Number, and Address.
- Uses a custom responsive CSS grid and form styling.
- Uses Bootstrap Icons from the exact Bootstrap Icons 1.11.3 CDN requested for this activity. No Bootstrap CSS framework or Bootstrap JavaScript is loaded.
- Checks required fields and email format.
- Checks phone numbers for 7–15 digits while allowing common separators and an optional leading plus sign.
- Rejects dates of birth in the future.
- Shows **Employee Registered Successfully** for three seconds after valid submission.
- Automatically resets the form after successful submission.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. An internet connection is needed for Bootstrap Icons and the optional Google Fonts.

No package installation or build step is required.

## Project files

- `index.html` — form structure and the Bootstrap Icons CDN reference.
- `style.css` — all layout, responsive, and visual styles; no Bootstrap CSS dependency.
- `script.js` — validation, success message, and form reset behavior.

## Important note

The activity does not specify a server or database. This version validates the form in the browser, displays the required success message, and resets the fields. It does not save employee records to a database.

## Activity checklist

- [x] All nine required fields are present
- [x] Responsive custom CSS layout
- [x] Bootstrap Icons loaded from the requested CDN only
- [x] Required-field validation
- [x] Email validation
- [x] Phone-number validation
- [x] Success message displayed for three seconds
- [x] Automatic form reset after successful submission
- [x] JavaScript handles the form submit event
