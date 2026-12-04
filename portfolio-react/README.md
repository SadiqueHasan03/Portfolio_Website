# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Google Sheets event tracking

The app can send page views, project link clicks, resume downloads, and successful contact form submissions to a Google Sheet. Contact email addresses are sent only after the visitor checks the consent box and the message is successfully sent; other contact form fields are not included. `Source` records the `utm_source` campaign value, referring hostname, or `direct`; it does not store the full referring URL.

1. Create a Google Sheet with the headers `Timestamp`, `Event`, `Page`, `Source`, `Details`, and `Email` in row 1.
2. In **Extensions > Apps Script**, use this handler:

   ```js
   var SPREADSHEET_ID = "YOUR_SHEET_ID";

   function setup() {
     var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
     sheet.getRange(1, 1, 1, 6).setValues([[
       "Timestamp",
       "Event",
       "Page",
       "Source",
       "Details",
       "Email",
     ]]);
   }

   function doPost(e) {
     var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     var details = data.details || {};
     var email = details.email || "";
     var source = data.source || "direct";
     delete details.email;
     sheet.appendRow([
       new Date(),
       data.event,
       data.page,
       source,
       JSON.stringify(details),
       email,
     ]);
     return ContentService.createTextOutput("Success")
       .setMimeType(ContentService.MimeType.TEXT);
   }
   ```

3. Replace `YOUR_SHEET_ID` with the ID from the Sheet URL. Run `setup()` once to write the headers.
4. Deploy the script as a **Web app**, choose **Execute as: Me** and **Who has access: Anyone**, then copy its URL.
5. Copy `.env.example` to `.env.local` and replace the example `VITE_GOOGLE_SCRIPT_URL` with the deployed Web app URL. Restart the Vite server after changing environment variables.

Tracking is disabled when `VITE_GOOGLE_SCRIPT_URL` is unset. Since the request uses `no-cors`, the browser cannot read the response; check the Sheet to confirm events are arriving.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

```
