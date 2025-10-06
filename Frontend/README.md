*/
# mern-interview-frontend (React + Chakra UI + Axios)

This is a simple React frontend built to meet the interview task requirements. Everything is plain JavaScript (no TypeScript).

## Features
- Fetch and display users from `https://dummyjson.com/users`.
- Search/filter by name, company name, role, or country.
- Refresh button to re-fetch the list from the API.
- Add a static user to the local state ("+" button).
- Delete a user from the local displayed list (local state only).
- Uses Axios for HTTP and Chakra UI for UI components.

## Setup (Vite)
1. Ensure you have Node.js >= 16 and npm/yarn.
2. Install dependencies:

```bash
npm install

```

3. Run the dev server:

npm run dev
```

4. Open `http://localhost:5173` (or the address shown by Vite).

## Notes / Code Quality
- Components are split into `UserManager` (logic + state) and `UserCard` (presentational) for reusability.
- React hooks (`useState`, `useEffect`, `useMemo`) are used appropriately.
- All add/delete actions modify local state only (per task requirement).

---
