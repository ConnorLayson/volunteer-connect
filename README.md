# Volunteer Connect

A responsive React single-page application concept that helps community members discover volunteer opportunities and helps organizations share events. This MVP was created from the Volunteer Connect project proposal.

## Features

- Home page with featured opportunities and calls to action.
- Browse events with keyword search and category filtering.
- Dynamic event detail pages with registration and save actions.
- Volunteer dashboard showing registrations and saved opportunities.
- Organization dashboard showing event listings.
- Create-event form with validation and an OpenStreetMap Nominatim location lookup.
- Responsive navigation and layouts for mobile, tablet, and desktop.
- Shared state through React Context and local UI/form state through `useState`.
- Basic unit tests using Vitest and React Testing Library.

## Technology

- React and Vite
- React Router
- React Context API and React Hooks
- OpenStreetMap Nominatim Search API
- Lucide React icons
- Vitest, jsdom, and React Testing Library
- CSS media queries

## Requirements

Install [Node.js LTS](https://nodejs.org/) and [Git](https://git-scm.com/) on your Windows 11 computer. Use Visual Studio Code or another editor.

## Run locally on Windows 11

1. Extract the ZIP file.
2. Open the `volunteer-connect` folder in Visual Studio Code.
3. Open **Terminal → New Terminal**.
4. Install dependencies:

   ```powershell
   npm install
   ```

5. Start the development server:

   ```powershell
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Tests and production build

```powershell
npm test
npm run build
npm run preview
```

## Routes

| View | Route | Purpose |
|---|---|---|
| Home | `/` | Introduction and featured opportunities |
| Browse Events | `/events` | Search and filter volunteer events |
| Event Details | `/events/:eventId` | View event information and register/save |
| Volunteer Dashboard | `/dashboard` | View registrations and saved opportunities |
| Organization Dashboard | `/organization` | View event listings |
| Create Event | `/organization/events/new` | Publish a volunteer opportunity |
| Not Found | `*` | Friendly 404 page |

## API integration

The app uses the OpenStreetMap Nominatim Search API at `https://nominatim.openstreetmap.org/search`. On the Create Event page, a coordinator enters a place or address and clicks **Find location**. The app requests one result and displays the formatted location and coordinates. No API key is required for the public endpoint.

Nominatim's public service has a usage policy and rate limits. This app does not geocode on every keystroke; requests happen only when the user clicks the lookup button. For a public production application, review the [Nominatim Usage Policy](https://operations.osmfoundation.org/policies/nominatim/), identify the application appropriately, cache results, and consider a hosted geocoding provider if usage grows.

## State management

`AppDataContext` shares events, registrations, and saved event IDs across routes. Local component state manages search filters, navigation menu visibility, form fields, validation, and API loading/error states.

## Demo limitations / known issues

- Sample events are local demonstration data, not a live community database.
- Registrations, saved events, and newly created events are held in React state and reset on a full page refresh.
- There is no backend, account system, authentication, or role-based authorization in this MVP. Dashboard routes are demonstration views, not protected routes.
- The Nominatim lookup requires an internet connection and is subject to its public service policy.
- Event location text is shown, and successful lookup returns coordinates; a map visualization and distance-based filtering are future enhancements.

## Future enhancements

- Build a Node.js/Express REST API and database for users, organizations, events, and registrations.
- Add authentication, role-based authorization, and protected routes.
- Persist registrations and saved opportunities.
- Add an interactive map, distance filters, and event capacity enforcement.
- Add email confirmations, richer organizer tools, and more comprehensive tests.

## Deployment to Vercel

1. Push this project to a public GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository.
4. Vercel should detect Vite. Confirm the build command is `npm run build` and output directory is `dist`.
5. Deploy, then test each route on the deployed URL. If direct navigation to nested routes does not resolve, add a `vercel.json` rewrite (included in this project) and redeploy.

The GitHub and Vercel URLs should be added here after publishing.
