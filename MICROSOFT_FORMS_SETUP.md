# Microsoft Forms Setup Guide

## Quick Setup (5 minutes)

### Step 1: Create Your Microsoft Form
1. Go to [forms.office.com](https://forms.office.com)
2. Sign in with your Microsoft 365 account
3. Click "New Form"
4. Add these questions to match your website form:
   - **First Name** (Text, Required)
   - **Last Name** (Text, Required)  
   - **Email** (Text, Required)
   - **Company** (Text, Optional)
   - **How many shows do you exhibit at every year?** (Choice: 1-10, 11-50, 50+, Optional)

### Step 2: Get Your Form Submission URL
1. In your form, click "Share" 
2. Click "Get a link to fill out your form"
3. Copy the entire URL (it should look like: `https://forms.office.com/r/XXXXXXXXXX`)

### Step 3: Update Your Website
1. Open `src/components/WaitlistForm.tsx`
2. Find line 22 where it says `const MICROSOFT_FORMS_URL = "YOUR_MICROSOFT_FORMS_URL";`
3. Replace `YOUR_MICROSOFT_FORMS_URL` with your actual form URL

**Example:**
```javascript
const MICROSOFT_FORMS_URL = "https://forms.office.com/r/abc123xyz789";
```

### Step 4: Test Your Form
1. Save the file
2. Submit a test entry on your website
3. Check your Microsoft Forms responses to confirm it worked

## Benefits of This Setup

✅ **No technical setup required** - Just copy/paste a URL  
✅ **Automatic email notifications** - Get notified when someone joins  
✅ **Excel integration** - All responses automatically saved to Excel  
✅ **No monthly fees** - Included with your Microsoft 365 subscription  
✅ **Spam protection** - Microsoft handles bot filtering  
✅ **Data export** - Easy CSV/Excel export anytime  

## Troubleshooting

**Form not working?**
- Make sure you copied the entire form URL including `https://`
- Ensure your form questions match the field names in the setup guide
- Test by filling out the Microsoft Form directly first

**Need help?**
Contact support at the phone/email shown on your website.