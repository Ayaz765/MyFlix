# My Clone - Project Documentation

## Project Overview

**My Clone** is a React + Vite authentication application with Firebase backend integration. The project provides user signup and signin functionality with email/password authentication and profile management.

---

## Tech Stack

### Frontend
- **React** 19.2.0 - UI library
- **Vite** 7.2.4 - Build tool and development server
- **React Router DOM** 7.10.1 - Client-side routing
- **Tailwind CSS** 4.1.17 - Utility-first CSS framework

### Backend/Services
- **Firebase** 12.6.0 - Backend services
  - Firebase Auth - User authentication
  - Cloud Firestore - Database
  - Cloud Storage - File storage

### Development Tools
- **PostCSS** 8.5.6 - CSS transformation
- **Autoprefixer** 10.4.22 - CSS vendor prefixes
- **ESLint** 9.39.1 - Code quality
- **Vite Plugin React** 5.1.1 - React HMR plugin

---

## Project Structure

```
my-clone/
├── index.html                 # Entry HTML file
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.cjs        # Tailwind CSS configuration
├── postcss.config.cjs        # PostCSS configuration
├── eslint.config.js          # ESLint rules
│
├── public/                   # Static assets
│
└── src/
    ├── main.jsx              # React entry point
    ├── index.css             # Global styles with Tailwind directives
    ├── App.jsx               # Main App component with routing
    ├── App.css               # App component styles
    ├── firebase.js           # Firebase initialization
    │
    ├── assets/
    │   └── react.svg         # React logo
    │
    └── pages/
        └── Auth/
            ├── SignUp.jsx    # User registration page
            └── SignIn.jsx    # User login page
```

---

## Key Files & Their Purpose

### `firebase.js`
Initializes Firebase with configuration from environment variables:
- Sets up Firebase Authentication (`auth`)
- Sets up Firestore Database (`db`)
- Sets up Cloud Storage (`storage`)

**Environment Variables Required:**
```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

### `App.jsx`
Main application component with routing:
- `/signup` - User registration page
- `/signin` - User login page
- `*` - Catch-all route (defaults to signin)

### `pages/Auth/SignUp.jsx`
User registration component:
- Input fields: Name, Email, Password
- Creates Firebase user account with `createUserWithEmailAndPassword()`
- Updates user profile with display name if provided
- Error handling with state management
- Redirects to home on successful signup

**Form Submission Logic:**
1. Prevents default form behavior
2. Creates Firebase user account
3. Updates profile with display name (if provided)
4. Navigates to home page on success
5. Shows error message on failure

### `pages/Auth/SignIn.jsx`
User login component:
- Input fields: Email, Password
- Authenticates with `signInWithEmailAndPassword()`
- Error handling with state management
- Redirects to home on successful signin

### `index.css`
Global styles using Tailwind CSS v4 syntax:
```css
@import "tailwindcss";
```

### `tailwind.config.cjs`
Tailwind CSS configuration:
- Content paths: `./index.html`, `./src/**/*.{js,jsx}`
- Theme customization (empty extend for now)

---

## Available Scripts

```bash
npm run dev      # Start development server (Vite HMR enabled)
npm run build    # Build for production
npm run lint     # Run ESLint checks
npm run preview  # Preview production build locally
```

---

## Features

### Authentication
- ✅ User Registration (Email & Password)
- ✅ User Login (Email & Password)
- ✅ User Profile Management (Display Name)
- ✅ Firebase Auth Integration
- ✅ Error Handling & Display

### Styling
- ✅ Tailwind CSS for responsive design
- ✅ Utility-first CSS approach
- ✅ PostCSS with autoprefixer

### Development
- ✅ Hot Module Replacement (HMR) for fast refresh
- ✅ ESLint for code quality
- ✅ React Router for client-side navigation

---

## Component Props & State

### SignUp Component
**State:**
- `name` - User's display name
- `email` - User's email
- `pw` - User's password
- `err` - Error message

**Handlers:**
- `submit` - Form submission handler for account creation

### SignIn Component
**State:**
- `email` - User's email
- `pw` - User's password
- `err` - Error message

**Handlers:**
- `submit` - Form submission handler for authentication

---

## Firebase Integration

The app uses Firebase Authentication for user management:

### Services Used:
1. **Authentication (Auth)** - User signup/signin/profile
2. **Firestore (db)** - Ready for future database integration
3. **Cloud Storage (storage)** - Ready for future file storage

### Configuration:
Firebase credentials are loaded from environment variables for security. Create a `.env.local` file with your Firebase config.

---

## Styling with Tailwind CSS

### CSS Classes Used:
- Layout: `max-w-md`, `mx-auto`, `p-6`, `p-8`
- Typography: `text-2xl`, `font-bold`, `text-sm`
- Spacing: `mb-4`, `gap-3`
- Colors: `bg-blue-600`, `text-white`, `text-red-500`
- Form: `border`, `p-2`, `rounded`
- Flexbox: `flex`, `flex-col`

---

## Troubleshooting

### Tailwind CSS Not Applying
**Issue:** Styles not showing up
**Solution:** Ensure `index.css` contains `@import "tailwindcss";` (for Tailwind v4)

### Firebase Auth Not Working
**Issue:** Authentication errors
**Solutions:**
1. Check Firebase credentials in `.env.local`
2. Verify Firebase project settings
3. Check browser console for detailed error messages
4. Application now performs client-side validation and shows friendly auth error messages for common issues (invalid email, wrong password, user not found).

### HMR Not Working
**Issue:** Changes not reflecting in browser
**Solutions:**
1. Restart dev server: `npm run dev`
2. Check Vite config is correct
3. Ensure file paths are correct

---

## Future Enhancements

- [ ] Add password reset functionality
- [ ] Add email verification
- [ ] Add user profile page
- [ ] Add user settings/preferences
- [ ] Add database integration for user data storage
- [ ] Add file upload capability
- [ ] Add social login (Google, GitHub)
- [ ] Add TypeScript support
- [ ] Add unit tests

---

## License

This project is private and not licensed for public use.

---

## Contact

For questions or issues, contact the project maintainer.
