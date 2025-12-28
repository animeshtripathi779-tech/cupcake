# Deployment Notes for Anniversary Website

## Spotify Integration

✅ **Spotify songs will work after deployment!**

### How It Works
- Spotify embeds use iframes that load directly from Spotify's servers (`open.spotify.com`)
- No API keys or authentication required
- Works on any domain (localhost, production, etc.)

### Requirements
1. **HTTPS Required**: Spotify embeds require HTTPS in production
   - Most hosting platforms (Vercel, Netlify, etc.) provide HTTPS by default
   - If deploying to a custom server, ensure SSL certificate is configured

2. **No Additional Configuration Needed**
   - The embed URLs are public and work from any domain
   - No CORS issues
   - No API keys needed

### Current Spotify Songs
- **Letter Page**: Darkhaast (Track ID: `1awtp7rf6ajhGY9BgzCHeZ`)
  - Starts at 39 seconds
  - Auto-play enabled (may require user interaction due to browser policies)

### Testing After Deployment
1. Visit the deployed website
2. Navigate to the Letter page
3. The Spotify player should load automatically
4. If autoplay is blocked, clicking anywhere on the page should enable it

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers supported
- Autoplay may be restricted on some browsers (requires user interaction)

### Troubleshooting
If songs don't play after deployment:
1. Check that the site is served over HTTPS
2. Verify the track IDs are correct
3. Check browser console for any errors
4. Ensure user has interacted with the page (for autoplay)

## Deployment Platforms

### Recommended Platforms
- **Vercel** (Best for Next.js) - Automatic HTTPS, zero config
- **Netlify** - Automatic HTTPS, easy deployment
- **AWS Amplify** - Good for enterprise
- **Railway/Render** - Simple deployment

### Build Command
```bash
npm run build
```

### Start Command (if needed)
```bash
npm start
```

## Notes
- All Spotify track IDs are stored in the code (no database needed)
- Songs are embedded via iframes (no server-side processing)
- Works offline in development, requires internet in production (to load Spotify iframe)




