# BKB Foods setup

## 1. Google Sheet
1. Create a Google Sheet named "BKB Leads". The script adds the "Leads" tab and headings itself.
2. In File > Settings, set the time zone to India (GMT+05:30).

## 2. Apps Script
1. In the Sheet, open Extensions > Apps Script.
2. Replace the sample code with all of `Code.gs` and save.
3. In Project Settings, set the time zone to Asia/Kolkata.
4. Choose Deploy > New deployment > gear icon > Web app.
5. Set "Execute as" to **Me** and "Who has access" to **Anyone**.
6. Deploy, authorise with your account, and copy the URL ending in `/exec`.

After any code change: Deploy > Manage deployments > edit > New version > Deploy. This keeps the same URL.

## 3. Connect the site
At the bottom of `index.html`, edit:
- `BACKEND_URL`: the `/exec` URL
- `WHATSAPP_NUMBER`: 91 followed by your 10 digits, no + or spaces
- `INSTAGRAM_URL` and `EMAIL`

## 4. Logo and photos
Put these in the `images` folder, with exactly these lowercase names:
- `logo.png` (your original file; if it is a JPG, change `images/logo.png` in the three places in index.html)
- `moringa-karam-podi.jpg`
- `chicken-pickle.jpg`
- `gongura-pickle.jpg`
- `mango-avakaya.jpg`

Use photos you took or are licensed to use. Crop to 4:3, about 800 x 600, under 150 KB each (squoosh.app can do this).

## 5. Free hosting
- **Netlify:** sign in, open app.netlify.com/drop and drag in the whole folder.
- **GitHub Pages:** create a public repository, upload `index.html` and `images`, then Settings > Pages > Deploy from a branch > main, / (root).

## 6. Testing checklist
- [ ] A valid enquiry shows the thank-you message AND adds one row with all 11 columns
- [ ] Missing name, area, product or consent shows an error and adds no row
- [ ] `12345` is rejected; `+91 98765 43210` is accepted and saved as 10 digits
- [ ] Double-clicking submit adds only one row
- [ ] With internet off, an error appears and the typed details stay
- [ ] A message starting with `=1+1` is saved as text
- [ ] "I'm Interested" ticks the right product
- [ ] Each WhatsApp button opens your number with the message
- [ ] Menu, form and photos work on a real phone
- [ ] Privacy and Terms open and close
- [ ] Delete test rows before launch
