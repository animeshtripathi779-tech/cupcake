# How to Add Photos to the Website

## Quick Guide

### Step 1: Add Photos to the Public Folder

1. Open the `public` folder in your project
2. Add your photos there (JPG, PNG, or WebP formats work best)
3. Name them descriptively (e.g., `nauka-walk.jpg`, `first-date.jpg`, `cafe-visit.jpg`)

### Step 2: Update the Timeline Page

Edit `app/timeline/page.tsx` and update the `img` property for each month:

```typescript
{
  name: "January",
  theme: "Nauka & New Beginnings",
  desc: "...",
  img: "/your-photo-name.jpg",  // Change this to your photo
  spotifyTrackId: ""
}
```

### Step 3: Update the Memories Page

Edit `app/memories/page.tsx` and update the `img` property for each memory:

```typescript
{
  title: "Memory Title",
  date: "Date",
  desc: "Description",
  img: "/your-photo-name.jpg",  // Change this to your photo
  spotifyTrackId: ""
}
```

### Step 4: Add a Photo Gallery (Optional)

You can add a photo gallery to any page using the `PhotoGallery` component:

```typescript
import { PhotoGallery } from "@/components/photo-gallery"

// In your component:
<PhotoGallery 
  photos={[
    "/photo1.jpg",
    "/photo2.jpg",
    "/photo3.jpg",
    // Add more photos
  ]}
  title="Our Photo Gallery"
  columns={3}  // 2, 3, or 4 columns
/>
```

## Photo Recommendations

- **Format**: JPG or PNG (WebP for better compression)
- **Size**: Optimize images to be under 1MB each for faster loading
- **Dimensions**: 
  - Timeline photos: 800x600px or larger
  - Memory photos: 800x600px or larger
  - Gallery photos: 1200x1200px (square) or 1200x800px (landscape)

## Tools to Optimize Photos

- **Online**: TinyPNG, Squoosh
- **Desktop**: ImageOptim, GIMP
- **Command Line**: ImageMagick

## Example Photo Names

Here are some example names you could use:
- `/nauka-walk-january.jpg`
- `/first-meeting-december.jpg`
- `/cafe-visit-february.jpg`
- `/college-campus-march.jpg`
- `/gorakhpur-lanes-april.jpg`
- `/group-outing-december.jpg`
- `/movie-night-december.jpg`
- `/kitkat-adventure.jpg`

## Current Photos in Use

The website currently uses these placeholder images that you can replace:
- `/beautiful-girl-portrait.jpg` - Home page portrait
- `/first-meeting-couple.jpg` - First meeting memories
- `/romantic-dinner.png` - Dinner/outing memories
- `/late-night-conversation.jpg` - Conversation moments
- `/holding-hands.jpg` - Intimate moments
- `/placeholder.jpg` - Generic placeholder

Replace these with your actual photos!




