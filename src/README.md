# 🎨 Reelax Billing Form - React Assignment

A high-fidelity, responsive implementation of the Reelax billing form design using **React JS** and **Tailwind CSS**.

This project demonstrates pixel-perfect UI implementation from Figma design with interactive features, modular components, and professional code organization.

---

## 🎯 Features

✅ **Pixel-Perfect Design** - Exact match with Figma specifications
✅ **Responsive Layout** - Works seamlessly on desktop, tablet, and mobile
✅ **Interactive Components** - Form inputs, modals, and dropdown selects
✅ **Info Modals** - Click info icons to view field comments and details
✅ **Coupon System** - Apply/select discount coupons with real-time price calculation
✅ **Form Validation** - Input error handling and state management
✅ **Professional UI** - Clean, modern design with proper spacing and typography
✅ **Reusable Components** - Modular, DRY component architecture

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React JS** | Frontend framework for UI components |
| **Vite** | Fast build tool & development server |
| **Tailwind CSS** | Utility-first CSS framework for styling |
| **Lucide React** | Beautiful icon library |
| **JavaScript (ES6+)** | Modern JavaScript syntax |
| **npm** | Package manager |

---

## 📦 Project Structure

reelax-assignment/
├── public/ # Static files
├── src/
│ ├── components/
│ │ ├── common/ # Reusable UI components
│ │ │ ├── Button.jsx # Reusable button component
│ │ │ ├── Input.jsx # Input field with info modal support
│ │ │ ├── Card.jsx # Card wrapper component
│ │ │ └── InfoModal.jsx # Modal for field comments
│ │ └── dashboard/ # Feature-specific components
│ │ ├── BillingForm.jsx # Main billing form component
│ │ ├── OrderSummary.jsx # Order summary section
│ │ └── CouponSection.jsx # Coupon application logic
│ ├── App.jsx # Root application component
│ ├── index.css # Global styles & Tailwind directives
│ └── main.jsx # React entry point
├── tailwind.config.js # Tailwind CSS configuration
├── postcss.config.js # PostCSS configuration
├── vite.config.js # Vite configuration
├── package.json # Dependencies & scripts
├── package-lock.json # Locked dependency versions
├── README.md # Project documentation
└── .gitignore # Git ignore rules


---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18.x or higher [Download here](https://nodejs.org)
- **npm** (included with Node.js)
- **Git** (for version control)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/reelax-assignment.git
   cd reelax-assignment

   Install dependencies:

bash
npm install
Start the development server:

bash
npm run dev
Open in browser:

text
http://localhost:5173/

🎮 How to Use
Filling the Form
Enter company information (name, email)
Enter GST and PAN numbers
Fill in address details (premise, street, city, state, country, pincode)
All form fields store their values in component state
Viewing Field Comments
Click the blue "i" icon on any form field
A modal pops up showing field comments/suggestions
Click X or outside modal to close
Comments are pre-populated with sample data
Applying Coupons
Click "Apply Coupon" button to expand coupon section
Enter custom code in the input field OR
Select predefined coupons:
WELCOME20 (20% off on first month)
ANNUAL50 (50% off on annual plans)
View discount applied in the green success badge
Total price updates automatically with discount calculation
Click X to remove applied coupon
Submitting the Form
Click "Save Details" button to save form data (console logs the data)
Click "Proceed to Payment" to go to payment page
Click "Cancel" to reset the form


🎨 Design Details
Color Scheme
Primary Blue: #1E40AF (Buttons, links, highlights)
Secondary Orange: #FFA500 (Upgrade button)
Neutral Gray: #1F2937 to #F9FAFB (Text, backgrounds)
Success Green: #10B981 (Applied coupons, confirmations)
Typography
Font Family: Inter (Google Fonts)
Font Sizes:
Small: 14px (labels, captions)
Regular: 16px (body text)
Large: 24px (headings)
Extra Large: 30px (main title)
Spacing
Gaps: 8px, 12px, 16px, 24px, 32px
Padding: 16px (cards), 12px (inputs), 8px (buttons)
Border Radius: 6px (inputs), 8px (cards), 10px (modals)
Responsive Breakpoints
Mobile: 320px - 640px (1 column layout)
Tablet: 640px - 1024px (2 column layout)
Desktop: 1024px+ (3 column layout)

📱 Component Documentation
Button Component
jsx
<Button 
  variant="primary"  // primary | secondary | outline | ghost
  size="md"          // sm | md | lg | block
  onClick={handler}
  disabled={false}
>
  Click me
</Button>
Input Component
jsx
<Input
  label="Field Label"
  placeholder="Enter text..."
  value={formData.field}
  onChange={handleChange}
  name="field"
  infoIcon={true}        // Shows info icon
  comments={[...]}       // Array of comment objects
/>
Card Component
jsx
<Card className="optional-tailwind-classes">
  Content goes here
</Card>
⚙️ Available Scripts
Development
bash
npm run dev
Starts local development server with hot module replacement (HMR).

Build for Production
bash
npm run build
Bundles the app for production with optimized assets.

Preview Production Build
bash
npm run preview
Locally preview the production build.

🔍 Key Features Breakdown
1. Billing Form Component
Multi-field form with 8 form inputs
Company, email, GST, PAN, address information
Each field has an info icon for additional details
Form state managed with React useState
Cancel and Save buttons with click handlers
2. Info Modal System
Reusable InfoModal component
Dark theme modal with white text
Shows comments from team members
Click outside or X button to close
Smooth backdrop overlay
3. Order Summary
Plan selection display (Startup plan @ ₹4,999/month)
Wallet balance section with Apply button
Real-time price calculation
Subtotal, Tax, and Total breakdown
4. Coupon Management
Expandable coupon section
Manual coupon code entry
Pre-defined coupon selection (WELCOME20, ANNUAL50)
Radio buttons for coupon selection
Real-time discount calculation
Applied coupon badge with remove option
5. Responsive Design
Mobile-first approach
CSS Grid for flexible layouts
Tailwind utility classes for consistency
Hamburger menu support (ready for mobile nav)
🎯 Development Decisions
Why Tailwind CSS?
Utility-first approach matches Figma design tokens
Faster development with predefined design system
Smaller bundle size compared to traditional CSS
Easy responsive design with breakpoint prefixes
Why Vite?
10x faster HMR (Hot Module Replacement)
Optimized production builds
ESM-native for modern development
Lightning-fast cold start
Why Component-Based Architecture?
Reusable components (Button, Input, Card)
Single Responsibility Principle (each component does one thing)
Easy to test and maintain
Scales well for larger projects
State Management
Used React useState for form data and UI state
Simple and sufficient for this project scope
No external state management library needed (no Redux)
Props drilling kept minimal with proper component hierarchy
🚀 Deployment
Deploy to Vercel (Recommended)
Push to GitHub:

bash
git push origin main
Go to vercel.com

Sign up with GitHub account
Import your repository
Click Deploy
Your app is live! 🎉
Deploy to Netlify
Build the project:

bash
npm run build
Go to netlify.com

Click "New site from Git"
Connect GitHub
Select your repository
Build command: npm run build
Publish directory: dist
Deploy
🐛 Troubleshooting
Issue: Tailwind styles not showing
Solution:

bash
npm cache clean --force
npm install
npm run dev
Issue: Port 5173 already in use
Solution:

bash
npm run dev -- --port 3000
Issue: Import errors on file changes
Solution:
Check file paths are case-sensitive (especially on Windows vs Mac)

Issue: Modal not appearing
Solution:
Make sure InfoModal.jsx exists in src/components/common/

📚 Learning Resources
React Docs
Tailwind CSS Docs
Vite Docs
Lucide Icons
👨‍💻 Author
Your Name

GitHub:  @BhanuPrakashChirra
Email: bhanuprakashchirra93@gmail.com

