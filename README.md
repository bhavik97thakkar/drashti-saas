
# Drashti Real Estate Website

A premium, fully responsive real estate agency website built with React, TypeScript, and Tailwind CSS.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v16 or higher)
- **npm** (Node Package Manager)

## 🚀 Quick Start

### 1. Initialize the Project
Open your terminal and create a new Vite project:

```bash
npm create vite@latest drashti-real-estate -- --template react-ts
cd drashti-real-estate
```

### 2. Install Dependencies
Install the required libraries used in this project.
**Important:** You must install `three` and its types for the 3D backgrounds to work locally.

```bash
# Core dependencies
npm install react-router-dom lucide-react gsap three @types/three

# Tailwind CSS dependencies
npm install -D tailwindcss postcss autoprefixer
```

### 3. Configure Tailwind CSS
Initialize Tailwind:

```bash
npx tailwindcss init -p
```

Update your `tailwind.config.js` to look like this:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
```

### 4. Setup Project Structure
Copy the source code files into the `src/` folder.

### 5. Setup Email Backend (Required for SMTP)
Since browsers cannot send emails directly using SMTP, you need to run the included `server.js` file.

1. Install backend dependencies:
   ```bash
   npm install express cors nodemailer
   ```
2. Open `server.js` and edit the `SMTP_CONFIG` with your email details.
   * If using Gmail, you must use an **App Password** (enabled in your Google Account Security settings), not your login password.
3. Start the server in a **separate terminal window**:
   ```bash
   node server.js
   ```
   * It should say: `🚀 Email Server running on http://localhost:3001`

### 6. Run the Website
In your main terminal, start the React app:

```bash
npm run dev
```

Open your browser and navigate to the URL shown (usually `http://localhost:5173`).

## 🛠 Features

- **Public Facing:** Home, Property Listings, Property Details, Blog, Contact.
- **Admin Panel:** Dashboard, Lead Management, Property CRUD, Site Settings.
- **CMS:** LocalStorage based content management (Data persists in your browser).
- **Email Server:** Node.js + Nodemailer backend for SMTP support.

## 🔑 Admin Access
To access the admin panel:
1. Go to `/login` (or click "Admin" in the footer).
2. Password: `admin`
