# How to Add Spotify Songs to Your Anniversary Website

## Quick Guide

### Step 1: Get the Spotify Track ID

1. Open Spotify and find the song you want to add
2. Click the **three dots (⋯)** next to the song
3. Select **"Share"** → **"Copy link to track"**
4. You'll get a URL like: `https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC`
5. Copy the **track ID** (the part after `/track/`): `4uLU6hMCjMI75M1A2tKUQC`

### Step 2: Add to Timeline Page

Open `app/timeline/page.tsx` and find the month you want to add a song to:

```typescript
{ 
  name: "January", 
  theme: "The New Year", 
  desc: "Starting our best year yet with cozy winter dates.", 
  img: "/placeholder.jpg",
  spotifyTrackId: "4uLU6hMCjMI75M1A2tKUQC" // Paste your track ID here
},
```

### Step 3: Add to Memories Page

Open `app/memories/page.tsx` and find the memory you want to add a song to:

```typescript
{
  title: "The First Hello",
  date: "Jan 2024",
  desc: "Where it all began, a simple moment that changed everything.",
  img: "/first-meeting-couple.jpg",
  spotifyTrackId: "4uLU6hMCjMI75M1A2tKUQC" // Paste your track ID here
},
```

## Examples

### Single Track
- Track ID: `4uLU6hMCjMI75M1A2tKUQC`
- URL: `https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC`

### Playlist
- Playlist ID: `37i9dQZF1DXcBWIGoYBM5M`
- URL: `https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M`

### Album
- Album ID: `1ATL5GLyefJaxhQzSPVrLX`
- URL: `https://open.spotify.com/album/1ATL5GLyefJaxhQzSPVrLX`

## Notes

- Leave `spotifyTrackId: ""` empty if you don't want a song for that month/memory
- The Spotify player will automatically appear when you add a track ID
- Songs will play directly on the website without leaving the page
- You can add different songs to different months/memories




