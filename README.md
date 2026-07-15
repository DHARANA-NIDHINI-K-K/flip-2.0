# Modern Developer Portfolio & Interactive Memory Match Game

A premium, recruiter-friendly developer portfolio integrated with an interactive, neon-styled **Memory Card Matching Game**. Built using **Next.js (App Router)**, **React Hooks**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Key Features

### 1. Developer Portfolio (`/`)
* **Hero Banner:** Bold layout with clear Call-To-Action buttons and an interactive prompt leading to the game sandbox.
* **About Me Section:** Conversational bio showing professional highlights, structured focus areas, and educational cards.
* **Filterable Skills Grid:** Interactive skill tags showing proficiency values with colorful progress indicators and neon hover glows.
* **Projects Showcase:** Premium project cards detailing descriptions, technology badges, repository links, and a highlighted banner pointing to the integrated game demo.
* **Contact Area:** Visual social handles (GitHub, LinkedIn) alongside a styled contact form featuring responsive success alerts.

### 2. Interactive Memory Matching Game (`/game`)
* **Core Mechanics:** Fully-featured cards matching grid, flipping pairs, automatic match-solving, and card mismatch timeouts.
* **Timer & Stats:** Moves counter and a running timer that starts on the first flip and stops on game completion.
* **Customization Controls:** Toggle difficulty levels (4x4 grid vs 6x6 grid) and select theme packs (Emojis Mix, Animal Kingdom, Cyber Numbers, and Tech Icons) dynamically.
* **Humorous Win State:** A celebratory victory overlay showing quirky congratulations, elapsed time, and moves count, plus a one-click restart button.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styles:** Tailwind CSS
* **Icons:** Lucide React
* **State Management:** Decoupled React Hook (`src/hooks/useMemoryGame.ts`)

---

## 💻 Local Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone <your-repository-url>
   cd flip
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production:**
   ```bash
   npm run build
   ```

---

## ✏️ Personalizing the Content

All portfolio text, biography details, social handles, skills list, and project items are centralized in a single data file. To customize the site, simply edit the values inside:

📄 **[src/data/portfolioData.ts](file:///c:/Users/DHARANA%20NIDHINI%20K.K/OneDrive/Desktop/flip/src/data/portfolioData.ts)**

Your modifications will immediately update across the navbar, hero section, skill bars, project cards, and footer automatically.

---

## ☁️ Deployment Instructions

### Option A: Deploying via Vercel GitHub Integration (Recommended)
1. Commit and push your code to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "feat: portfolio and matching game integration"
   # Create a repository on GitHub, then link it:
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com).
3. Click **Add New** > **Project** and select your GitHub repository.
4. Vercel automatically detects Next.js. Click **Deploy**. Any future pushes to your repository will auto-deploy.

### Option B: Deploying via Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command inside the project root:
   ```bash
   vercel
   ```
3. Follow the CLI login prompts. Vercel will prompt you to configure and deploy the project.
