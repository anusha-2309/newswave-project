# 🚀 Local Setup Guide - NewsWave

This guide will help you run this Next.js project locally in VS Code.

## 📋 Prerequisites

Before you begin, make sure you have:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **VS Code** ([Download](https://code.visualstudio.com/))
- **Bun** (recommended) or npm ([Install Bun](https://bun.sh/))
- **Git** (optional, for version control)

## 🏗️ Project Structure

This is a Next.js 15 project with the following structure:

```
newswave-app/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── about/          # About page
│   │   ├── api/            # API routes
│   │   ├── careers/        # Careers page
│   │   ├── contact/        # Contact page
│   │   ├── news/[id]/      # Dynamic news article pages
│   │   ├── privacy/        # Privacy policy page
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Homepage
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Footer component
│   │   ├── HeroSection.tsx # Featured article hero
│   │   └── NewsGrid.tsx    # News article grid
│   ├── lib/                # Utility functions
│   │   ├── news-data.ts    # News API integration
│   │   └── utils.ts        # Helper utilities
│   └── types/              # TypeScript types
│       └── news.ts         # News article types
├── public/                 # Static assets
├── .env.local              # Environment variables (YOU CREATE THIS)
├── package.json            # Dependencies
├── next.config.ts          # Next.js configuration
└── tsconfig.json           # TypeScript configuration
```

## 📥 Step 1: Download Project Files

### Option A: Manual File Copy
Since this project is running in a cloud environment, you'll need to recreate the file structure locally. All files are already created - you'll need to copy them to your local machine.

### Option B: Use Git (Recommended if you have access to the cloud terminal)
If you can access the terminal where this is running:
```bash
# Initialize git and create a repository
git init
git add .
git commit -m "Initial commit"

# Then clone to your local machine
```

## 🛠️ Step 2: Set Up in VS Code

1. **Create project folder:**
   ```bash
   mkdir newswave-app
   cd newswave-app
   ```

2. **Open in VS Code:**
   ```bash
   code .
   ```

3. **Copy all files** into this folder (maintain the structure shown above)

## 🔑 Step 3: Configure Environment Variables

Create a `.env.local` file in the **root directory** (same level as package.json):

```env
# GNews API Key (Required)
GNEWS_API_KEY=your_gnews_api_key_here
```

### Get Your Free GNews API Key:

1. Visit [GNews.io](https://gnews.io/)
2. Sign up for a free account
3. Copy your API key from the dashboard
4. Paste it into `.env.local`

**Free tier includes:**
- 100 requests per day
- Access to news from 60,000+ sources
- Real-time news updates

## 📦 Step 4: Install Dependencies

Open the **VS Code Terminal** (`Ctrl+\`` or `View → Terminal`):

```bash
# If using Bun (recommended - faster):
bun install

# OR if using npm:
npm install
```

This will install all required packages:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide React (icons)
- And more...

## ▶️ Step 5: Run Development Server

```bash
# If using Bun:
bun dev

# OR if using npm:
npm run dev
```

You should see:
```
✓ Ready in 2.5s
○ Local:   http://localhost:3000
```

## 🌐 Step 6: Open in Browser

Visit: **http://localhost:3000**

You should see the NewsWave homepage with live news articles!

## 🎨 Recommended VS Code Extensions

Install these for the best development experience:

1. **ES7+ React/Redux/React-Native snippets** - React code snippets
2. **Tailwind CSS IntelliSense** - Tailwind class autocomplete
3. **ESLint** - JavaScript linting
4. **Prettier - Code formatter** - Code formatting
5. **TypeScript Vue Plugin (Volar)** - Enhanced TypeScript support

Install via: `Ctrl+Shift+X` → Search → Install

## 🔧 Available Scripts

```bash
# Development server (with hot reload)
bun dev          # or: npm run dev

# Production build
bun run build    # or: npm run build

# Start production server
bun start        # or: npm start

# Run linting
bun run lint     # or: npm run lint
```

## 📂 Key Files to Understand

### Core Application Files:
- **`src/app/page.tsx`** - Homepage with featured article and news grid
- **`src/app/layout.tsx`** - Root layout with metadata and fonts
- **`src/components/Header.tsx`** - Navigation with category links
- **`src/components/NewsGrid.tsx`** - Responsive news article grid
- **`src/lib/news-data.ts`** - GNews API integration logic

### Configuration Files:
- **`next.config.ts`** - Next.js configuration
- **`tailwind.config.ts`** - Tailwind CSS customization
- **`tsconfig.json`** - TypeScript compiler options

## 🐛 Troubleshooting

### Issue: "Module not found" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
rm -rf .next
bun install  # or: npm install
```

### Issue: "GNEWS_API_KEY is not defined"
- Make sure `.env.local` exists in the root directory
- Restart the development server after creating/editing `.env.local`

### Issue: Port 3000 already in use
```bash
# Find and kill the process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Or use a different port:
PORT=3001 bun dev
```

### Issue: API requests failing
- Verify your GNews API key is correct
- Check you haven't exceeded the free tier limit (100 requests/day)
- Ensure you have an active internet connection

## 🏃‍♂️ Quick Start Checklist

- [ ] Node.js v18+ installed
- [ ] VS Code installed
- [ ] Bun or npm available
- [ ] Project files copied to local folder
- [ ] `.env.local` created with GNEWS_API_KEY
- [ ] Dependencies installed (`bun install`)
- [ ] Dev server running (`bun dev`)
- [ ] App accessible at http://localhost:3000

## 📚 Learning Resources

- **Next.js 15 Docs**: https://nextjs.org/docs
- **React 19 Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **GNews API**: https://gnews.io/docs/v4

## 🎓 For Project Submission

When submitting this project:

1. **Create a `.gitignore`** to exclude:
   ```
   node_modules/
   .next/
   .env.local
   .env
   ```

2. **Include in your submission:**
   - All source code files
   - `README.md` with project overview
   - `.env.local.example` (template without real API key)
   - `package.json` and `package-lock.json`

3. **Don't include:**
   - `node_modules/` folder (too large)
   - `.env.local` with real API key (security risk)
   - `.next/` build folder

4. **Document your understanding:**
   - Be ready to explain the component architecture
   - Understand the data fetching strategy (ISR with 30-min revalidation)
   - Know why Server Components vs Client Components were used
   - Be able to discuss Next.js 15 App Router features

## 🚀 Next Steps After Setup

1. **Explore the code** - Read through each component
2. **Make a small change** - Update text or styling to test hot reload
3. **Test different pages** - Navigate to /about, /contact, etc.
4. **Check API routes** - Visit http://localhost:3000/api/news
5. **Review the README** - Understand the project architecture
6. **Test the build** - Run `bun run build` to ensure production build works

## 💡 Pro Tips

- **Hot Reload**: Changes to files automatically update in browser
- **TypeScript**: Hover over variables to see type information
- **Tailwind**: Use IntelliSense to see available utility classes
- **Console**: Check browser DevTools console for errors
- **Network Tab**: Monitor API requests to GNews

## 📧 Need Help?

If you encounter issues:
1. Check the Troubleshooting section above
2. Review error messages carefully
3. Verify all setup steps were completed
4. Check Next.js documentation for specific errors

---

**🎉 Congratulations!** You're now running NewsWave locally on your machine!
