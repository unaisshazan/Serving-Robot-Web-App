# Lead Capture Popup Guide

## ✅ Implementation Complete

Your aggressive lead capture popup is now live and will appear repeatedly to visitors, collecting their information for your ghostwriting business.

## 🎯 How It Works

### Popup Triggers (Appears Multiple Times)
The popup will appear:
1. **After 1.5 seconds** - Initial page load
2. **After 10 seconds** - If user hasn't interacted
3. **After 30 seconds** - Guaranteed appearance
4. **At 25% scroll** - When user scrolls down the page
5. **Exit Intent** - When mouse leaves top of screen (trying to leave)
6. **After closing** - Reappears after 20 seconds
7. **After submission** - Reappears after 1 minute (for multiple leads)

### Form Fields
- **Full Name** * (Required)
- **Email Address** * (Required)
- **Phone No.** * (Required)
- **Book Description** (Optional but recommended)

### Design Features
- Matches your brand colors (Orange/Teal)
- Mobile-responsive design
- Smooth animations
- High-contrast for visibility
- Professional appearance

## 📊 Data Collection

### Where Leads Are Stored
All form submissions are automatically saved to **Firebase Firestore** in the `leads` collection.

### Data Structure
Each lead document contains:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "description": "I want to write a memoir...",
  "source": "popup_coupon",
  "coupon": "65% OFF",
  "timestamp": "2026-01-27T..."
}
```

## 🔍 Viewing Your Leads

### Option 1: Firebase Console (Recommended)
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **premiumauthorservice**
3. Navigate to **Firestore Database**
4. Click on **leads** collection
5. View all captured leads in real-time

### Option 2: Export Data
1. In Firestore, select the **leads** collection
2. Click **Export** to download as JSON/CSV
3. Import into Excel/Google Sheets for analysis

## 📈 Analytics Tracking

The popup automatically tracks:
- **lead_capture_popup** - When popup is shown
- **contact_form_submit** - When form is submitted
- Custom events with discount information

View analytics in Firebase Console > Analytics > Events

## ⚙️ Customization

### Change Popup Timing
Edit `components/LeadCapturePopup.tsx`:
- **Initial delay**: Line ~25 (currently 1500ms = 1.5s)
- **Re-show after close**: Line ~60 (currently 20000ms = 20s)
- **Scroll trigger**: Line ~35 (currently 25%)

### Change Discount Offer
Edit `components/LeadCapturePopup.tsx`:
- Line ~95: Change "65% OFF" to your desired discount
- Line ~88: Update coupon value in Firestore

### Change Colors
The popup uses:
- **Orange** (#f97316) for buttons and accents
- **Green** (#10b981) for focus states
- **Gray** (#f3f4f6) for input backgrounds

Edit Tailwind classes in `components/LeadCapturePopup.tsx` to match your brand.

## 🚨 Important Notes

### Privacy & Compliance
- Ensure you comply with GDPR/CCPA if serving international clients
- Consider adding a privacy policy link
- Users can close the popup (but it will reappear)

### Lead Quality
- All fields except description are required
- Phone validation can be added if needed
- Consider adding email validation feedback

### Performance
- Popup is lightweight and doesn't slow down the site
- Uses Framer Motion for smooth animations
- Mobile-optimized for all devices

## 🎯 Best Practices

1. **Monitor Leads Daily** - Check Firestore regularly for new submissions
2. **Follow Up Quickly** - Contact leads within 24 hours for best conversion
3. **Track Conversion** - Use analytics to see which triggers work best
4. **A/B Test** - Try different discount percentages or copy
5. **Export Regularly** - Download leads weekly for backup

## 🔧 Troubleshooting

### Popup Not Appearing
- Clear browser cache
- Check browser console for errors
- Verify Firebase is properly initialized

### Leads Not Saving
- Check Firebase Console > Firestore > Rules
- Ensure Firestore is enabled in your Firebase project
- Check browser console for error messages

### Too Aggressive?
- Increase delay timers in the component
- Remove exit intent detection
- Add localStorage to prevent showing on same session

## 📞 Support

If you need to adjust the popup behavior, edit:
- `components/LeadCapturePopup.tsx` - Main popup component
- `app/layout.tsx` - Where popup is included

## 🎉 Success Metrics

Track these metrics:
- **Lead Volume** - Number of submissions per day
- **Conversion Rate** - Leads to customers
- **Best Trigger** - Which trigger generates most leads
- **Time to Contact** - How quickly you respond

---

**Your lead capture system is now live and hunting for clients! 🎯**

Visit your site: https://premiumauthorservice.web.app
