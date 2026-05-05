# 1.0.1

## Frontend
_src/state/DataContext.js_
- Integrated global states: Added loading, error, and meta states for better request management.
- Dynamic query support: Implemented URLSearchParams to handle server-side search (q), pagination (page), and custom limit.
- Robust error handling: Added try/catch/finally blocks to manage API failures and ensure state consistency.
- Environment-ready URLs: Switched to relative API paths to improve portability and leverage proxy configurations.

_src/components/Items.jsx_
- Fixed memory leak: Replaced the local boolean flag with AbortController to properly cancel pending fetch requests on component unmount.
- Integrated server-side search: Added a search input tied to the fetchItems function to filter results via API parameters.
- Enhanced UI/UX: Implemented modern styling using a card-based layout, improved typography, and added interactive hover states.
- Added conditional states: Included explicit handling for error messages and a "No results found" view to improve user feedback.
- Implemented defensive loading: Added logic to display a loading indicator specifically when the list is empty to prevent layout shifts.

_src/components/ItemDetail.jsx_
- Robust request cancellation: Implemented AbortController to cancel the fetch request if the component unmounts, preventing potential memory leaks and race conditions.
- Improved loading lifecycle: Added a dedicated loading state to provide clear visual feedback and maintain a consistent layout during data fetching.
- Intuitive navigation: Replaced the forced home redirection with a "Back to list" functional element using navigate(-1) to preserve user browser history.
- Modernized UI design: Applied a centered card layout with a clean shadow, neutral color palette, and optimized typography for better readability.
- Defensive data rendering: Improved styling for category and price fields, including semantic color-coding for financial values.

_src/components/App.jsx_
- Established global layout structure: Wrapped the application in a main container with a consistent background color and minimum height to improve visual depth.
- Modernized navigation bar: Refactored the header using Flexbox for better alignment, updated spacing, and added a subtle border for a cleaner UI.
- Enhanced visual hierarchy: Added brand/context elements like the "Engineering Assessment" label to provide better orientation within the application.
- Applied consistent typography: Standardized font families and weights across the main entry point to ensure a professional look.
- Optimized content spacing: Introduced a semantic <main> wrapper with responsive padding to ensure components are correctly aligned across different screen sizes.

## Backend
_backend/src/routes/stats.js_
- Implemented memoization strategy: Introduced a statsCache variable to store computed results, avoiding redundant CPU-intensive calculations on every request.
- Integrated shared data cache: Refactored the route to use loadData from the items module, ensuring the stats engine leverages the same memory-resident data as the rest of the API.
- Added cache invalidation: Exported an invalidateStats function to allow other modules (like the POST route) to trigger a re-computation only when data actually changes.
- Improved data sanitization: Added explicit Number conversion and toFixed(2) formatting to ensure mathematical accuracy and clean API responses.
- Modernized to Async/Await: Replaced legacy callback-based fs.readFile with a modern asynchronous flow to improve code readability and error handling.

_backend/src/routes/items.js_
- Eliminated blocking I/O: Replaced synchronous fs.readFileSync and fs.writeFileSync with asynchronous fs/promises to prevent Event Loop blocking.
- Implemented high-performance caching: Added a memory-resident cache variable and a fsWatcher to automatically invalidate and refresh data when the source file changes.
- Advanced search and pagination: Expanded the main GET route to support server-side pagination (pages and limits) and multi-field searching across names and categories.
- Strict payload validation: Introduced manual schema validation and sanitization for POST requests to prevent data corruption and "Overposting" vulnerabilities.
- Optimized data fetching: Centralized data loading through an idempotent loadData function that minimizes redundant disk access.
- Improved error handling: Standardized error responses with appropriate HTTP status codes and defensive programming techniques.