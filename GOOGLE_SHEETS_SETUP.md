# Google Sheets Setup Guide

## Quick Setup (10 minutes)

### Step 1: Set Up Your Existing Google Sheet
1. Open your existing sheet: "Exhibitors.ai Leads"
2. Add these column headers in row 1 (or update existing ones):
   - A1: `Submission Date` (you already have this)
   - B1: `First Name`
   - C1: `Last Name`  
   - D1: `Email`
   - E1: `Company`
   - F1: `Shows Per Year`
   - G1: `ID`

### Step 2: Create Google Apps Script
1. In your Google Sheet, go to `Extensions > Apps Script`
2. Replace the default code with this script:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSheet();
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Add the data to the sheet (matching your column headers)
    sheet.appendRow([
      data.timestamp,        // Submission Date
      data.firstName,        // First Name
      data.lastName,         // Last Name
      data.email,           // Email
      data.company || '',   // Company
      data.showsPerYear || '', // Shows Per Year
      data.id              // ID
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({status: 'error', message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Save the script (Ctrl+S or Cmd+S)

### Step 3: Deploy as Web App
1. Click `Deploy > New deployment`
2. Choose type: `Web app`
3. Set execute as: `Me`
4. Set access to: `Anyone` (this allows your website to send data)
5. Click `Deploy`
6. Copy the web app URL (it should look like: `https://script.google.com/macros/s/XXXXX/exec`)

### Step 4: Update Your Website
1. Open `src/components/WaitlistForm.tsx`
2. Find line 21 where it says `const GOOGLE_SHEETS_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL";`
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` with your web app URL

**Example:**
```javascript
const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbx.../exec";
```

### Step 5: Test Your Integration
1. Save the file
2. Submit a test entry on your website
3. Check your Google Sheet to confirm the data appears

## Benefits of This Setup

✅ **Real-time data** - Submissions appear instantly in Google Sheets  
✅ **No monthly fees** - Free with your Google account  
✅ **Easy to share** - Share the Google Sheet with your team  
✅ **Excel export** - Easy CSV/Excel export anytime  
✅ **Automatic backup** - Data still saves to localStorage if Google Sheets fails  
✅ **Notifications** - Set up Google Sheets notifications for new submissions  

## Troubleshooting

**Data not appearing in Google Sheet?**
- Make sure you copied the entire web app URL including `https://`
- Ensure your Apps Script is deployed as a web app with "Anyone" access
- Check the Apps Script execution logs for errors

**Need to update the script?**
- Edit your Apps Script code
- Click "Deploy > Manage deployments"
- Create a new deployment (the URL will change)
- Update the URL in your website code

**Want notifications?**
- In Google Sheets: `Tools > Notification rules`
- Set up email notifications when the sheet is edited

**Need help?**
Contact support at the phone/email shown on your website.