# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [Nov. 25, 2026]
- **User story:**
- **What I asked:**now code with simple and understandable aspects, change the part where where there are 2 html, the app.html and indext.html make it clean and easy to understand
- **What the AI suggested:**let's follow our pair-programming rules: a short plan first, and then we'll build it one small piece at a time (under 30 lines) so you learn every line.
- **What I changed or rejected, and why:**i change nothing an just tell gemini to proceed every code to coddd progress
- **How I tested it:**all act passed: AC1.1: Typing in #q filters #grid live by matching keywords.

AC1.2: Changing #filter-category and #filter-status updates #grid to show only items matching both selections.

AC2.1: Submitting #report-form with valid inputs saves the item to localStorage and displays it on the page.

AC2.2: Submitting #report-form with empty required fields blocks submission and shows #err-name or #err-location.

AC3.1: Clicking an item opens #detail-dialog with its badge, title, and details.

AC3.2: Clicking #dlg-close closes #detail-dialog while keeping your scroll position on app.html.
- **What I learned:**what i have learned is that the multi page linking with out using hashtag linking(is this a valid learning)

## Entry 2: [Nov. 25, 2026]
- **User story:**[US# and short title]
- **What I asked:**can you sum up all the script.js so that i can copy and paste it just once, i already know it so its ok to combine it
- **What the AI suggested:**[1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:**i ask the step by step process of the function in script.js, and ask again to combine the code into one block of code in gemini so that i can copy and paste it just once
- **How I tested it:**all the criteria is woking properly
- **What I learned:**i learned about populating the category dropdowns (#filter-category and #f-category) and writing the renderItems() function to search, filter, and display the item cards on app.html (which completes US1).|

## Entry 3: Nov. 30, 2026
- **User story:**US1, US2, and US3 (Full multi-page integration across index.html, app.html, styles.css, and script.js)
- **What I asked:**"i want you to add all the index.html, app.html , script.js and styles.css now, not by 30 lines but every file, let me find out latter the explination"
- **What the AI suggested:**Combine all four files (index.html, app.html, styles.css, and script.js) aligned 1-to-1 with my original Paper-and-Ink design system, connecting localStorage stats, live search/category/status filters, segmented form validation with sidebar step tracking, and the native <dialog> details modal.
- **What I changed or rejected, and why:**Rejected the AI's earlier simplified single-column HTML/CSS layout because it removed my custom branding, vertical divider, segmented toggle buttons, and sticky checklist sidebar. Kept my original Paper-and-Ink CSS and multi-page structure (index.html and app.html) instead of single-page hash routing so the visual design stayed intact.
- **How I tested it:**Opened index.html and app.html in the browser to verify the 2-column desktop layouts, tested submitting lost and found reports with blank required fields (validation errors appeared) and valid inputs (saved to localStorage, updated homepage stats, and appeared on the board), filtered by search/category/status, and opened/closed the <dialog> item details modal.
- **What I learned:**Checking for page-specific DOM elements (like if (statLost) and if (grid)) lets a single script.js file safely run different logic across multiple HTML pages without throwing null reference errors, and URLSearchParams can pass query parameters (?type=lost) between pages.


## Entry 4: Nov. 30, 2026
User story: UI & Styling alignment across US1, US2, and US3 (styles.css)
What I asked: Asked the AI to align styles.css with my project without changing the layout, pushed back when the AI's simplified version lost my 2-column split layouts, and requested the full styles.css aligned 1-to-1 with my original design.
What the AI suggested: Initially stripped down styles.css to match simplified single-column HTML (.hero, #report-form), then tried recreating the 2-column split using CSS grid placement before restoring my complete original Paper-and-Ink styles.css.
What I changed or rejected, and why: Rejected the AI's simplified single-column CSS because it removed my 2-column .home-grid split, vertical dividing line, sticky .report-side checklist sidebar, .segmented radio buttons, and .toast notification styles. Kept my full original styles.css so the layout and Paper-and-Ink aesthetic matched my design screenshots.
How I tested it: Opened index.html and app.html in the browser across desktop and mobile widths to verify that the 2-column split layouts, Fraunces/DM Mono typography, dashed borders, lost/found status badges, modal backdrop, and responsive breakpoints rendered properly.
What I learned: CSS selectors must match the exact class names, IDs, and HTML structure (like .home-grid, .report-grid, and .segmented)—if the HTML containers are simplified without updating the CSS or vice versa, multi-column grid layouts break.

## Entry 5: Dec. 1 2026
- **User story:** Campus Access & Institutional Email Login Overlay (Security / Authentication enhancement across index.html, app.html, styles.css, and script.js)
- **What I asked:** Asked the AI if it was possible to add a login requirement where the homepage stays visible in the background behind a mandatory institutional email overlay, and asked where to place each snippet across my four files.
- **What the AI suggested:** Suggested either a separate login.html page or a blocking <dialog> modal overlay on index.html using sessionStorage, .edu.ph domain validation, a route guard on app.html, and a Sign Out button in the navbar.
- **What I changed or rejected, and why:** Rejected the separate login.html page option so users immediately see the Paper-and-Ink homepage behind the blurred login overlay rather than being sent to a separate screen. Verified the exact insertion lines in index.html, app.html, styles.css, and script.js so existing layouts and arrays weren't broken.
- **How I tested it:** Opened index.html to confirm the overlay blocks interaction and ignores the Escape key, tested invalid non-.edu.ph emails to verify the error message appears, tested a valid .edu.ph email to unlock the homepage, tried opening app.html directly without logging in to verify the redirect back to index.html, and clicked Sign Out to confirm the session clears.
- **What I learned:** Native HTML <dialog> elements can block Escape key closing using dialog.addEventListener('cancel', e => e.preventDefault()), and sessionStorage combined with window.location.replace() can guard secondary pages on a frontend-only web app.
