# SkillSwap

**Trade what you know. Learn what you don't.**

SkillSwap is a peer-to-peer skill exchange platform built with React, Vite, and Tailwind CSS. Instead of paying for courses or tutoring, members connect for reciprocal 1-on-1 exchanges—teaching a skill they know in return for learning something new.

---

## Key Features

- **Landing Page (`/`)**: Hero showcase with an example mutual swap, clearly labelled sample community statistics, featured skill listings, a 3-step How It Works section, and clickable category cards.
- **Explore Skills (`/explore`)**: Live search across skills, descriptions, locations, and member names; category filter pills (`Technology`, `Music`, `Creative`, `Languages`, `Business`, `Other`); and a **Mutual Matches Only** toggle.
- **Reciprocal Skill Matching (`src/services/matching.js`)**: Automatically recommends mutual matches where Member A wants a skill Member B offers *and* Member B wants a skill Member A offers.
- **Personalized Dashboard (`/dashboard`)**: Profile summary, editable **Skills I Can Teach** and **Skills I Want to Learn** tags, recommended mutual matches, and incoming/outgoing swap request previews.
- **Propose Swap Modal (`src/components/SwapModal.jsx`)**: Select the skill you want to learn, pick which of your offered skills to trade, write an introductory note, and send the proposal.
- **My Requests (`/requests`)**: Tabbed **Incoming Requests** and **Sent Requests** views with working **Accept** and **Decline** actions that update status immediately.
- **Offer a Skill (`/create-skill`)**: Validated form to publish a new skill offer directly to Explore Skills.
- **Dynamic Member Profiles (`/profile/:id`)**: Displays biography, location, experience level, learning preference, offered/wanted skills, and member listings.
- **Demo Authentication (`/login`, `/register`) & LocalStorage Persistence**: Client-side demo login/registration and persistent state stored under `skillswap_v1_*` keys in `LocalStorage` (with a **Reset Demo Data** button in the footer).

---

## Tech Stack

- **React 18** + **Vite** (JavaScript)
- **Tailwind CSS**
- **React Router DOM**
- **Lucide React**
- **LocalStorage** (via `src/services/storage.js` for easy future migration to Supabase)

---

## Project Structure

```text
src/
├── components/
│   ├── Avatar.jsx
│   ├── CategoryFilter.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── RequestCard.jsx
│   ├── SearchBar.jsx
│   ├── SkillCard.jsx
│   ├── SwapModal.jsx
│   ├── Toast.jsx
│   └── UserCard.jsx
├── context/
│   └── AppContext.jsx
├── data/
│   ├── mockSkills.js
│   └── mockUsers.js
├── pages/
│   ├── CreateSkill.jsx
│   ├── Dashboard.jsx
│   ├── Explore.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Profile.jsx
│   ├── Register.jsx
│   └── Requests.jsx
├── services/
│   ├── matching.js
│   └── storage.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and `npm`

### Installation & Local Development

```bash
git clone https://github.com/Priyanshu0718-sys/Skill_share.git
cd Skill_share
npm install
npm run dev
```

*(On Windows PowerShell, if script execution policy restricts `npm`, use `npm.cmd install` and `npm.cmd run dev`.)*

### Production Build

```bash
npm run build
npm run preview
```

---

## Backend Roadmap

This repository currently contains the standalone frontend prototype using mock data and `LocalStorage`. The storage and auth methods in `src/services/storage.js` and `src/context/AppContext.jsx` are modularized to support future **Supabase** integration (`profiles`, `skills`, and `swap_requests` tables with Row Level Security and Auth).
