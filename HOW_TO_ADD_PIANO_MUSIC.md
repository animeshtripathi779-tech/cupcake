# How to Add Piano Music to Your Anniversary Website

## Quick Guide

### Step 1: Get a Piano Music File

You need a soothing piano music file in MP3 format. You can:

1. **Download royalty-free piano music** from:
   - [Pixabay](https://pixabay.com/music/search/piano/)
   - [Free Music Archive](https://freemusicarchive.org/genre/Piano/)
   - [YouTube Audio Library](https://www.youtube.com/audiolibrary) (download as MP3)

2. **Or use your own piano music file** (make sure you have the rights to use it)

### Step 2: Add the Music File

1. Place your piano music file in the `public` folder
2. Name it `piano-music.mp3`

**Example:**
```
public/
  ├── piano-music.mp3  ← Add your file here
  ├── beautiful-girl-portrait.jpg
  └── ...
```

### Step 3: Test the Music

1. Start the development server: `npm run dev`
2. Open the website
3. Go through the intro sequence:
   - Click "Lights On"
   - Click "I'm Smiling!"
   - Click "Yes, Please!" for music
4. The piano music should start playing automatically
5. You'll see a music control button in the bottom-right corner to mute/unmute

## Features

- ✅ **Automatic Playback**: Music starts when user chooses "Yes" to music
- ✅ **Loop**: Music plays continuously in the background
- ✅ **Volume Control**: 50% volume by default (soothing level)
- ✅ **Mute/Unmute Button**: Floating button in bottom-right corner
- ✅ **Persists Across Pages**: Music continues playing as you navigate

## Customization

### Change Music File

Edit `components/background-music.tsx`:
```typescript
src = "/your-custom-music.mp3"  // Change the default
```

### Adjust Volume

Edit `components/interactive-intro.tsx` and `components/background-music.tsx`:
```typescript
audio.volume = 0.5  // Change to 0.0 (mute) to 1.0 (full volume)
```

### Change Music File Location

If you want to use a different file name or location, update:
- `components/interactive-intro.tsx` (line ~31): `new Audio('/piano-music.mp3')`
- `components/background-music.tsx` (line ~10): `src = "/piano-music.mp3"`

## Browser Compatibility

- ✅ Works in all modern browsers
- ⚠️ **Autoplay Policy**: Some browsers may require user interaction before playing audio
  - The music will start automatically after the user clicks "Yes, Please!"
  - This satisfies the browser's user interaction requirement

## Troubleshooting

**Music doesn't play:**
1. Check that `piano-music.mp3` exists in the `public` folder
2. Verify the file is a valid MP3 file
3. Check browser console for errors
4. Make sure you clicked "Yes, Please!" (user interaction required)

**Music is too loud/quiet:**
- Edit the `volume` property in both files (0.0 to 1.0)

**Want different music:**
- Replace `piano-music.mp3` with your new file
- Or update the file paths in the code

## Recommended Music Sources

For romantic/soothing piano music, check out:
- **Pixabay**: Search "romantic piano" or "soft piano"
- **Free Music Archive**: Piano genre
- **YouTube Audio Library**: Instrumental/Piano category

Make sure to check the license - most free music requires attribution.




