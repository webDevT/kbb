# KBB Showroom Next.js Static Site Project

This is now a **static** Next.js application for Kelley Blue Book Showroom.

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Build Dev Static Site & Run Preview Server

```bash
npm run build-static-start
```

### Build for Production

The **build** command compiles the site locally _or_ for remote app deployment

Use this command for **Kinsta static site** deployment.

```bash
npm run build
```

### Start Preview Server

```bash
npm start
```

## 📁 Project Structure

```
app/
├── components/          # React components
│   ├── common/         # Common components
│   ├── layout/         # Layout components
│   ├── sections/       # Page sections
│   └── ui/             # UI components
├── data/               # Project data
│   ├── pages/          # Page-specific data
│   └── shared/         # Shared data
├── hooks/              # React hooks
├── scss/               # Global styles
├── story/              # Story page
├── tips/               # Tips page
├── customers/          # Customers page
├── valuation/          # Valuation page
├── prices/             # Prices page
└── page.js             # Home page
```

## 🛠 Available Scripts

- `npm run dev` - Start development server with Turbopack (not applicable to static site)
- `npm run build` - Build static site for production
- `npm start` - Start preview server
- `npm run lint` - Run ESLint code checking

## 🔧 Configuration

### Clear Cache (if issues occur)

```bash
# Remove .next folder
Remove-Item -Recurse -Force .next

# Clear npm cache - 'npm cache clean --force' is not recommended as of npm@5 (see reference)
npm cache verify

# Reinstall dependencies
npm install
```

### Fix 404 Errors

If you encounter resource loading errors:

1. Check if all files in `public/` folder exist
2. Ensure image paths are correct
3. Clear browser cache

## 📱 Pages

- `/` - Home page
- `/story` - KBB History
- `/tips` - Buyer tips
- `/customers` - Customer reviews
- `/valuation` - Vehicle valuation
- `/prices` - Pricing and analytics

## 🎨 Styling

The project uses:

- **SCSS** for styling
- **CSS Modules** for components
- **Global styles** in `app/scss/`
- **Responsive design** with media queries

## 📦 Dependencies

- **Next.js 15.5.4** - React framework
- **React 18** - UI library
- **SCSS** - CSS preprocessor
- **Turbopack** - Fast bundler

## 🐛 Troubleshooting

### "Missing script: dev" Error

```bash
# Check package.json
cat package.json

# If script is missing, add:
npm run build-static-start
```

### Next.js Cache Issues

```bash
# Remove .next folder
Remove-Item -Recurse -Force .next

# Restart server
npm run build-static-start
```

### Image Import Errors

Make sure all files in `public/` folder exist and paths are correct.

## 📞 Support

If you encounter issues:

1. Check browser console for errors
2. Clear Next.js and npm cache
3. Reinstall dependencies
4. Verify all files in `public/` exist

## 🌐 Run in Browser

After running `npm run build-static-start`, open:

```
http://localhost:3000
```
