# Instagram Integration Setup

To automate adding products from your Instagram account to the website, follow these steps to get an **Access Token**.

## 1. Create a Facebook App
1. Go to [developers.facebook.com](https://developers.facebook.com/) and log in.
2. Click **My Apps** -> **Create App**.
3. Select **Other** (or "Consumer") -> **Next**.
4. Enter an App Name (e.g., "Indian Otaku Wear Website") and create the app.

## 2. Add Instagram Basic Display
1. In the App Dashboard, find **Instagram Basic Display** and click **Set Up**.
2. Scroll to the bottom and click **Create New App**.
3. Save the changes.

## 3. Add a Test User (Your Account)
1. In the **Instagram Basic Display** > **Basic Display** menu, look for **User Token Generator**.
2. Click **Add or Remove Instagram Testers**.
3. Click **Add Instagram Testers** and enter your Instagram username (`indian_otaku_wear` or similar).
4. **Important**: Go to your Instagram account (on desktop web), click **Settings** > **Apps and Websites** > **Tester Invites**, and accept the invite.

## 4. Generate the Token
1. Go back to the Facebook Developer Dashboard > **User Token Generator**.
2. You should see your account now. Click **Generate Token**.
3. Copy the long string (it starts with `IGQV...` or similar).

## 5. Add to Website
1. Open `script.js`.
2. Find the line:
   ```javascript
   const INSTAGRAM_ACCESS_TOKEN = ""; // PASTE YOUR TOKEN HERE
   ```
3. Paste your token inside the quotes.

## 6. How to Post Products
For a post to appear as a product on your site, use this format in your Instagram Caption:

> **Price: 699**
>
> My awesome T-shirt description! #iotaku

- The system looks for the text `Price:` followed by a number.
- It uses the first line or the rest of the caption as the product name/description.
