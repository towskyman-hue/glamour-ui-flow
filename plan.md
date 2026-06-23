# Implementation Plan - Glamour Earning App Clone

Create a frontend-only clone of "Glamour Earning App", a platform where users earn rewards for social media engagement (likes, shares, posts). The app will feature a dashboard, task management, wallet tracking, and an affiliate system, using localStorage for persistence.

## Scope Summary
- **Landing Page:** Marketing site explaining the "Glamour Economy" (earning in Euros/Pounds).
- **Authentication:** Mock login/signup (client-side only).
- **Dashboard:** Overview of earnings (Total, Referral, Task earnings).
- **Tasks Page:** List of available social media tasks (TikTok, Twitter, Telegram) with "Claim" functionality.
- **Wallet/Withdrawal:** Interface to see balance and "withdraw" (mocked).
- **Affiliate/Referral:** Referral link generation and tracker.
- **Profile:** Basic user settings.

## Non-Goals
- Real backend/database integration (no Supabase).
- Actual social media API verification (tasks are simulated).
- Real payment processing or currency conversion.

## Assumptions
- Data will be persisted in `localStorage`.
- The UI should look premium/professional ("Glamour" theme).
- Standard React + Tailwind + Lucide Icons stack.

## Affected Areas
- `src/App.tsx`: Main routing and layout.
- `src/components/`: Navigation, Dashboard cards, Task items.
- `src/hooks/`: `useStore` or similar for managing localStorage state.
- `src/pages/`: Landing, Dashboard, Tasks, Wallet, Auth.

## Ordered Phases

### Phase 1: Setup & State Management
- Initialize state structure for `user`, `tasks`, and `transactions`.
- Create a hook to sync this state with `localStorage`.
- Set up basic routing (Home, Dashboard, Tasks, Wallet, Profile).
- **Owner:** `frontend_engineer`

### Phase 2: Landing Page & Auth
- Build the "Glamour" themed landing page (Hero, Features, How it works).
- Build the Login and Signup pages (storing user info in localStorage).
- **Owner:** `frontend_engineer`

### Phase 3: Dashboard & Navigation
- Implement the layout with Sidebar/Bottom Navigation (mobile-first).
- Create the main Dashboard with summary cards (Balance, Referrals, etc.).
- **Owner:** `frontend_engineer`

### Phase 4: Task System
- Build the Tasks page displaying available social media engagements.
- Implement "Complete Task" logic (updates balance in localStorage).
- **Owner:** `frontend_engineer`

### Phase 5: Wallet & Affiliate
- Build the Wallet page with transaction history (Earned vs. Withdrawn).
- Build the Affiliate page with referral link and stats.
- **Owner:** `frontend_engineer`

### Phase 6: Refinement & Mock Data
- Add "success" toasts for task completion.
- Populate initial mock tasks and user data.
- Final CSS/Style polish for the "Glamour" look.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup routing, state, landing, and core pages.
2. quick_fix_engineer — Polish UI, add toasts, and mock data.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5
- **Scope:** Create a multi-page React app. Use `react-router-dom` for navigation. Implement a simple state provider or custom hook that reads/writes to `localStorage`.
- **Files:** `src/App.tsx`, `src/pages/*.tsx`, `src/components/*.tsx`, `src/hooks/use-app-state.ts`
- **Depends on:** none
- **Acceptance criteria:** App is navigable; User can "sign up"; Tasks can be "clicked" to increase a numeric balance stored in localStorage; Balance persists on refresh.

### 2. quick_fix_engineer
- **Phases:** 6
- **Scope:** Styling refinement. Ensure the "Glamour" aesthetic (gold/dark or premium colors). Add `sonner` or `shadcn` toast notifications for user actions.
- **Files:** `src/index.css`, `src/pages/*.tsx`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** UI looks high-end; Animations/toasts work; Mobile responsiveness is perfect.
