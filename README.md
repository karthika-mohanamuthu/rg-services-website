# RG Really Good Servicez website

A responsive static website built with HTML, CSS and JavaScript.

## Run locally
1. Extract the project folder.
2. Keep `index.html`, `style.css`, `script.js`, and the `assets` folder together.
3. Double-click `index.html` to open it in your browser.

## Publish with GitHub Pages
1. Create a **public** GitHub repository, for example `rg-services-website`.
2. Upload the contents of this folder to the repository root (not the ZIP file itself).
3. Confirm `index.html` is visible at the top level beside `style.css` and `script.js`.
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main**, folder **/(root)**, then click **Save**.
7. Wait for the Pages deployment to finish. Your site URL will be shown in Settings → Pages.

## Booking behaviour
The booking form opens WhatsApp with the customer's details filled in. The customer must press **Send** in WhatsApp to submit the booking. This static website does not store bookings in a database.

## Update contact details
The WhatsApp number is configured in `script.js` as `WHATSAPP_NUMBER` and in the call/WhatsApp links in `index.html`.
