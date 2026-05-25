# 📊 n8n Lead Qualification Workflow Analysis

To ensure the React/Vite car shop website maps to your n8n workflow, we first analyze how the workflow parses and qualifies inbound leads.

```mermaid
flowchart TD
    A[React/Vite Frontend] -->|POST Payload| B[Webhook Trigger]
    B --> C[Validate & Sanitize JS Node]
    C -->|isValid = true| D[Set Lead Fields]
    C -->|isValid = false| E[Respond 400 Bad Request]
    D --> F[LeadIQ AI Agent]
    F --> G[Parse & Validate Score JS Node]
    G --> H[Switch: Route by Priority]
    H -->|leadScore >= 8| I[HOT: Sheets, Slack, Gmail]
    H -->|leadScore 5-7| J[WARM: Sheets, Gmail]
    H -->|leadScore 1-4| K[COLD: Sheets, Gmail]
    I & J & K --> L[Code: Error Audit]
    L -->|Errors| M[Sheets: Error Log & Respond 200 Partial]
    L -->|No Errors| N[Respond 200 Success]
```

### 1. Webhook Payload Constraints
The `Code — Validate & Sanitize` node extracts and sanitizes only the following fields from the incoming POST body:
*   `name` (String, required): Truncated to 200 characters. Stripped of HTML/script tags.
*   `email` (String, required): Truncated to 300 characters. Checked against email format regex.
*   `phone` (String, optional): Truncated to 50 characters. Defaults to `'Not provided'`.
*   `budget` (String, optional): Truncated to 200 characters. Defaults to `'Not specified'`.
*   `message` (String, optional): Truncated to 2000 characters. Defaults to `'No message'`.
*   `source` (String, optional): Truncated to 100 characters. Defaults to `'Website'`.

Any other properties in the payload are ignored by the sanitizer and will not be passed to subsequent nodes.

### 2. LeadIQ AI Agent Scoring Structure
The `LeadIQ Agent` evaluates leads based on the **BANT** framework. To get a high priority score (which routes leads to the **HOT** path with Slack alerts and immediate sales follow-up), the payload sent from our frontend must be structured to feed the AI Agent the right data inside the permitted fields:

*   **BUDGET (0-3 points)**:
    *   *Requirement*: High budget (millions of pesos), cash-ready, or downpayment-ready.
    *   *Frontend Strategy*: Calculate the total price of all cars in the cart and pass it in the `budget` field (e.g., `"₱2,400,000 (Cash ready / Downpayment prepared)"`).
*   **AUTHORITY (0-2 points)**:
    *   *Requirement*: Direct buyer intent ("I want to buy ASAP").
    *   *Frontend Strategy*: Capture the buyer's status in a dropdown (e.g., "Direct Buyer", "Researching for Friend") and append this to the `message` field as `"Authority: Direct buyer looking to purchase."`.
*   **NEED (0-3 points)**:
    *   *Requirement*: Highly specific vehicle details (Make + Model).
    *   *Frontend Strategy*: Automatically list each car in the cart with its exact make, model, year, and trim in the `message` field (e.g., `"Need: Toyota Fortuner 2.4 V Diesel 4x2 AT (2026)"`).
*   **TIMELINE (0-2 points)**:
    *   *Requirement*: High urgency (Now, ASAP, today).
    *   *Frontend Strategy*: Provide a timeline selector at checkout (e.g., "ASAP / Today", "Within a month", "Just browsing") and append it to the `message` field as `"Timeline: ASAP / Ready to purchase today."`.

---

# 🚀 The Complete Developer Prompt

Copy and paste the prompt below into your AI builder tool (such as Cursor, Windsurf, or Copilot) to generate the complete production-ready React/Vite car shop application.

***

```markdown
# Role & Goal
You are a senior frontend developer. Build a production-ready, highly interactive Car Shop web application using React (Vite), standard CSS, and Lucide React icons.

This application acts as a client-side storefront for an automotive dealership specializing in brand-new and used economy and luxury vehicles in the Philippines. It must connect to an external n8n automation workflow via an HTTP POST Webhook.

---

## 1. Visual Design & Theme System
*   **Aesthetic**: Premium luxury dark mode. Use a deep dark palette with rich contrast, glassmorphism, and clean structural highlights.
*   **Color Palette (HSL preferred)**:
    *   Background: Deep Slate (`hsl(222, 47%, 6%)`)
    *   Card / Surface: Dark Slate (`hsl(222, 47%, 11%)`) with thin border (`hsl(217, 32%, 17%)`)
    *   Primary Accent: Crimson/Gold (`hsl(12, 76%, 50%)`) for call-to-actions
    *   Text: Bright White (`hsl(0, 0%, 100%)`) and Muted Gray (`hsl(215, 20%, 65%)`)
*   **Typography**: Import 'Outfit' or 'Inter' from Google Fonts. Do not use standard browser sans-serif.
*   **Transitions & Interactions**: Smooth hover scaling, card elevations, active states for all interactive buttons, and a sliding animation for the cart drawer.

---

## 2. Core Features

### A. Home Page & Car Catalog
*   **Header / Navbar**: Brand logo, navigation links (Inventory, Financing, About), and a shopping cart button with a dynamic badge indicating item count.
*   **Filter & Search Bar**:
    *   Search input (filters by Make, Model, or keywords).
    *   Condition filter dropdown (All, Brand New, Used).
    *   Price range slider or category buttons (Economy, Mid-Range, Luxury/VIP).
*   **Car Grid**: Display cards for at least 6 cars. Each card must present:
    *   Vehicle Image (use reliable placeholder illustrations or professional, abstract gradients).
    *   Condition Tag (e.g., "Brand New" or "Pre-Owned").
    *   Make, Model, and Trim (e.g., "Toyota Fortuner 2.4 V Diesel 4x2 AT").
    *   Year (e.g., "2026").
    *   Key Specs (Transmission, Fuel Type, Mileage).
    *   Price in Philippine Pesos (₱) formatted correctly (e.g., ₱1,980,000).
    *   "Add to Cart" Button.

### B. Interactive Shopping Cart Drawer
*   **Behavior**: Slides out from the right side of the screen when the cart navbar icon is clicked. Backed by a dark backdrop overlay.
*   **Functionality**:
    *   List all added items with vehicle name, price, and a thumbnail placeholder.
    *   Quantity selector (increment/decrement) and a remove button.
    *   Subtotal and Total calculated dynamically in real-time.
    *   "Proceed to Inquiry & Checkout" button at the bottom.

### C. Checkout Form (BANT-Aligned)
To integrate with the lead scoring backend, capture the following details in a styled multi-step or single-column form inside a modal:
1.  **Full Name**: Input field (maps to `name` - required).
2.  **Email Address**: Input field (maps to `email` - required, validated).
3.  **Phone Number**: Input field (maps to `phone` - optional).
4.  **Buying Status (Authority)**: Dropdown selector:
    *   "I am the direct decision-maker and buyer" (high authority)
    *   "I am researching options for someone else" (moderate authority)
5.  **Purchase Timeframe (Timeline)**: Dropdown selector:
    *   "Immediate (Ready to buy within 24-48 hours)" (high timeline score)
    *   "Within this month" (moderate timeline score)
    *   "Just researching / No firm timeline" (low timeline score)
6.  **Payment Method (Budget Intent)**: Dropdown selector:
    *   "Cash Purchase / Full Downpayment Ready" (high budget score)
    *   "Applying for Financing / Loan Options" (moderate budget score)
7.  **Custom Message**: Textarea (optional) for custom notes/questions.

---

## 3. Webhook Integration & Payload Mapping

### Webhook Destination
The checkout form must perform an asynchronous `fetch` POST request to your n8n lead-capture webhook endpoint:
*   *URL*: `http://YOUR_N8N_URL/webhook/lead-capture` (provide a configurable environment variable `VITE_N8N_WEBHOOK_URL` with a fallback address).
*   *Headers*: `Content-Type: application/json`

### Payload Format (Strict Constraint)
You must match the properties allowed by the n8n sanitization code. **Do not send arbitrary objects**. Format the POST body as:

```json
{
  "name": "User's Full Name",
  "email": "user@example.com",
  "phone": "User Phone Number",
  "budget": "Formatted Budget Intent String",
  "message": "Structured BANT Metadata String",
  "source": "Car Shop React App"
}
```

### Payload Assembly Logic (How to map cart details to n8n parameters):
*   `name`: Direct mapping from the Full Name input field.
*   `email`: Direct mapping from the Email input field.
*   `phone`: Direct mapping from the Phone input field (default to 'Not provided' if empty).
*   `budget`: Map the cart total along with their payment intent. Example:
    `"₱2,450,000 (Payment Method: Cash Purchase / Full Downpayment Ready)"`
*   `message`: Combine the shopping cart items, urgency timeline, buyer authority, and the custom message into a single, clean text string. This allows the AI agent to parse BANT criteria:
    ```
    --- CART CONTENTS ---
    - 1x Toyota Fortuner 2.4 V Diesel (₱1,980,000)
    - 1x Toyota Wigo 1.0 G AT (₱729,000)
    Total Price: ₱2,709,000
    
    --- BUYER INTENT DETAILS ---
    Authority: User is the direct decision-maker and buyer.
    Timeline: Immediate (Ready to buy within 24-48 hours).
    Payment Mode: Cash Purchase / Full Downpayment Ready.
    
    --- CUSTOM BUYER MESSAGE ---
    "I would like to request a test drive and receive the final quotation sheet for the Fortuner."
    ```
*   `source`: Constant value `"Car Shop React App"`.

---

## 4. API Feedback & State Handling
1.  **Loading State**: Disable form buttons and show a loading spinner/skeleton when the request is active.
2.  **Success Handling**: If n8n returns `200 Success` or `200 Partial` (meaning the lead is captured), display a confirmation screen:
    *   Display a green check icon.
    *   Show a tailored thank-you message (e.g., `"Thank you, [Name]! Your inquiry has been received. Our sales specialists have been notified."`).
    *   Display the `leadId` returned by n8n (if present in the response body, e.g., `response.data.leadId`).
    *   Clear the shopping cart and reset form states.
3.  **Error Handling**: If n8n returns a `400 Bad Request` or network failure:
    *   Display a red warning banner.
    *   Show the validation error details returned by n8n (e.g., `response.data.details`).
    *   Keep the form and cart data intact so the user can fix errors and resubmit.

---

## 5. Directory Structure & Code Quality
Create a structured and modular React application:
*   `src/components/`:
    *   `Navbar.jsx` (Navigation, cart count icon)
    *   `CarCatalog.jsx` (Search, filters, grid lists)
    *   `CarCard.jsx` (Individual vehicle items, tags)
    *   `CartDrawer.jsx` (Cart listings, subtotal, quantity updates)
    *   `CheckoutModal.jsx` (BANT inputs, payload assembly, API submission)
    *   `ui/` (Reusable buttons, inputs, loaders, modals)
*   `src/context/CartContext.jsx`: Context provider managing cart state (items, addition, subtraction, clear).
*   `src/index.css`: Contains CSS variables, typography setups, scrollbars, and customized styles. Ensure no ad-hoc inline styles. Use clean class rules.
```
***
