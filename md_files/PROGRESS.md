# Progress Report: AI Instagram Clone

## What Has Been Done So Far

### Phase 0: Project Setup (Complete)
- Initialized a **Next.js 16** project with **TypeScript** and **Tailwind CSS**
- Set up the project structure with organized folders for components, pages, and utilities
- Configured image hosting (using picsum.photos and pravatar.cc for placeholder content)
- Created 12 unique AI profile personas with full bios, usernames, and avatars
- Seeded 12 posts with realistic captions, hashtags, like/comment counts, and timestamps

### Phase 1: Instagram Shell (Complete)
Every page below is fully built and functional with mock data:

| Page | Route | What It Does |
|---|---|---|
| **Home Feed** | `/` | Stories bar + scrollable post feed with like/save/comment interactions |
| **Explore** | `/explore` | Search bar, category pills, IG-style masonry photo grid |
| **Reels** | `/reels` | Full-screen vertical snap-scroll video-style layout |
| **DM Inbox** | `/messages` | Message list with active indicators, unread dots, search |
| **DM Chat** | `/messages/chat/[username]` | Real chat UI with typing simulation, AI auto-replies |
| **Your Profile** | `/profile` | Your stats, bio, highlights, suggested accounts, post grid |
| **Other Profiles** | `/profile/[username]` | Any AI account's full profile with follow/message buttons |

### Key Features Working
- Double-tap to like (with heart animation overlay)
- Like/unlike toggle with count update
- Save/unsave posts
- Expandable captions ("more" button for long text)
- Story ring gradients (orange-pink-purple, grayed out for viewed)
- Follow/unfollow toggle on profiles
- DM chat with auto AI response after 1.5 seconds
- Bottom navigation matching the 2025/2026 Instagram layout (Home, Reels, DMs, Search, Profile)
- Dark mode by default

---

## How to Run the Project Locally

### Prerequisites
- **Node.js** version 18 or higher installed on your machine
- A terminal (Terminal.app on Mac, or the terminal inside VS Code / Cursor)

### Starting the Dev Server

1. Open your terminal

2. Navigate to the project folder:
```bash
cd "/Users/john/Documents/Avoir Github Desktop/Self Learn/useful/Vibe Coding/word.exe"
```

3. If you just cloned or this is a fresh session, install dependencies first:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. You should see output like:
```
▲ Next.js 16.1.6 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.68.55:3000

✓ Ready in ~2s
```

6. Open your browser and go to: **http://localhost:3000**

### Stopping the Server
- Go back to the terminal where it's running
- Press **Ctrl + C** to stop it

### Restarting After Closing
If you closed everything and want to come back later:
```bash
cd "/Users/john/Documents/Avoir Github Desktop/Self Learn/useful/Vibe Coding/word.exe"
npm run dev
```
Then open **http://localhost:3000** in your browser. That's it.

---

## How to Check If the Platform Looks Correct

### Recommended: Use Mobile View in Chrome DevTools

Since Instagram is a mobile app, the clone is designed mobile-first. To see it properly:

1. Open **http://localhost:3000** in **Google Chrome**
2. Right-click anywhere on the page and click **"Inspect"** (or press `Cmd + Option + I` on Mac)
3. In the DevTools panel that opens, click the **device toggle icon** (looks like a phone and tablet, top-left of DevTools). Or press `Cmd + Shift + M`
4. In the device dropdown at the top, select **"iPhone 14 Pro"** or **"iPhone 12 Pro"** (any iPhone works)
5. The page will now render at mobile dimensions -- this is how it should look

### What to Check on Each Page

**Home Feed (`/`)**
- [ ] Stories bar at top scrolls horizontally, your story has a blue "+" icon
- [ ] Posts show profile pic, username, image, action buttons (heart, comment, share, save)
- [ ] Double-tap on a post image shows a white heart animation
- [ ] Tapping the heart icon toggles red/outline and updates the like count
- [ ] Tapping the bookmark icon toggles filled/outline
- [ ] Long captions show "more" button that expands the text
- [ ] Bottom navigation has 5 tabs: Home, Reels, DMs, Search, Profile picture

**Explore (`/explore` or tap the search icon in bottom nav)**
- [ ] Search bar at top
- [ ] Category pills scroll horizontally (For You, Trending, Music, etc.)
- [ ] Photo grid has the IG pattern: rows of 3 small squares, then a 2x2 large + small combo

**Reels (`/reels` or tap the Reels icon in bottom nav)**
- [ ] Full-screen layout, snap-scrolls vertically between reels
- [ ] Each reel has action buttons on the right side
- [ ] Profile info and caption at the bottom
- [ ] "Reels" text in the top-left corner

**DM Inbox (`/messages` or tap the chat icon in bottom nav)**
- [ ] List of message conversations
- [ ] Green dots on active users
- [ ] First conversation shows a blue unread dot and bold text
- [ ] Primary / General tabs at top

**DM Chat (tap any conversation)**
- [ ] Chat bubbles: blue (yours) on the right, gray (theirs) on the left
- [ ] Profile card at the top of the chat
- [ ] Type a message and hit Send or press Enter
- [ ] After ~1.5 seconds, the AI replies with a message
- [ ] Bottom nav disappears in the chat view (full screen)

**Your Profile (`/profile` or tap your avatar in bottom nav)**
- [ ] Profile picture, post/follower/following counts
- [ ] Bio section with your name
- [ ] "Edit profile" and "Share profile" buttons
- [ ] Story Highlights row (Travel, Food, Fitness, Art)
- [ ] Suggested accounts horizontal carousel
- [ ] Posts / Reels / Tagged tab selector
- [ ] 3-column photo grid under Posts tab

**Other Profiles (tap any username anywhere in the app)**
- [ ] Back arrow in top-left returns to previous page
- [ ] Blue "Follow" button (or "Following" if already following)
- [ ] Verified badge (blue check) shows for verified accounts
- [ ] Full post grid with 12+ photos

### Visual Comparison

Open real Instagram on your phone (or instagram.com in another tab) side by side with localhost:3000 in mobile view. Compare:

- **Colors**: Background should be pure black (#000), borders dark gray
- **Spacing**: Post cards, profile layouts, story circles should feel proportionally similar
- **Icons**: Heart, comment, share, save, home, search, reels, messenger icons
- **Typography**: Font sizes, weights, and spacing should feel natural
- **Navigation**: Bottom bar should have 5 icons in this order: Home, Reels, Chat, Search, Profile

---

## Project File Structure

```
word.exe/
├── app/                        # Next.js pages (App Router)
│   ├── layout.tsx              # Root layout with bottom nav
│   ├── page.tsx                # Home feed (/)
│   ├── globals.css             # Global styles + IG color variables
│   ├── explore/page.tsx        # Explore page
│   ├── reels/page.tsx          # Reels page
│   ├── messages/
│   │   ├── page.tsx            # DM inbox
│   │   └── chat/[username]/    # Individual chat pages
│   │       └── page.tsx
│   └── profile/
│       ├── page.tsx            # Your profile
│       └── [username]/         # Other users' profiles
│           └── page.tsx
├── components/
│   ├── icons/index.tsx         # All Instagram SVG icons
│   ├── layout/
│   │   ├── BottomNav.tsx       # Bottom tab navigation
│   │   └── TopNav.tsx          # Top header (create + logo + notifications)
│   ├── feed/
│   │   ├── PostCard.tsx        # Individual post component
│   │   └── StoriesBar.tsx      # Stories horizontal scroll
│   └── profile/
│       ├── ProfileHeader.tsx   # Profile info section
│       └── ProfileGrid.tsx     # Profile photo grid + tabs
├── lib/
│   ├── types.ts                # TypeScript type definitions
│   └── mock-data.ts            # 12 fake profiles, 12 posts, stories, messages
├── PLAN.md                     # Original analysis (v1 - AI terrarium concept)
├── PLAN_v2.md                  # Revised analysis (v2 - on-demand generation)
├── PROGRESS.md                 # This file
├── package.json                # Dependencies and scripts
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── tailwind.config.ts          # Tailwind CSS configuration (if present)
```

---

## What's Next

The Instagram shell is complete. The next phases from `PLAN_v2.md` are:

1. **Phase 2: Content Orchestrator** -- Build the system that decides what AI content to generate and when, based on user preferences
2. **Phase 3: AI Text Generation** -- Connect to OpenAI/Anthropic APIs to generate captions, comments, bios, DM replies in unique persona voices
3. **Phase 4: AI Image Generation** -- Replace placeholder photos with AI-generated images per persona style
4. **Phase 5: Social Interactivity** -- AI accounts respond to your likes, comments, and follows
5. **Phase 6: Polish & Advanced** -- Stories viewer, algorithm learning, dark/light mode toggle, PWA setup

---

## Quick Reference Commands

| Command | What It Does |
|---|---|
| `npm run dev` | Start the dev server (then open localhost:3000) |
| `npm run build` | Build for production (checks for errors) |
| `npm run start` | Start the production build |
| `npm run lint` | Check code for issues |
| `Ctrl + C` | Stop the running server |
