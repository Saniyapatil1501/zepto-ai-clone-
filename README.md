# Zepto AI Clone

Zepto AI Clone is a premium full-stack quick-commerce platform featuring AI-driven interactions, real-time cart management, and a seamless delivery experience. Built with performance and aesthetics in mind, it leverages modern technologies to provide a lightning-fast shopping experience.

## 🚀 Features

- **AI-Powered Shopping**: Integrated Groq AI for intelligent product search and personalized shopping assistance.
- **Real-time Cart**: Dynamic cart management with instant updates and persistent storage.
- **Advanced Dashboard**: Comprehensive analytics and product management for administrators.
- **Secure Authentication**: Robust auth system powered by Supabase.
- **Premium UI/UX**: Modern, glassmorphic design with smooth Framer Motion animations.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- **Efficient Routing**: Type-safe routing using TanStack Router.

## 🛠️ Tech Stack

- **Core**: React 19, Vite, TypeScript
- **Routing**: TanStack Router, TanStack Start
- **State Management**: TanStack Query (React Query)
- **Database & Auth**: Supabase
- **AI Integration**: Groq SDK
- **Styling**: Tailwind CSS, Lucide React
- **UI Components**: Radix UI, Shadcn UI
- **Animations**: Framer Motion
- **Forms**: React Hook Form, Zod

## 📂 Folder Structure

```text
zepto-ai-clone/
├── src/
│   ├── components/     # Reusable UI and layout components
│   ├── hooks/          # Custom React hooks (cart, auth, etc.)
│   ├── lib/            # Utility functions, Supabase client, and data
│   ├── routes/         # Page routes and AI logic
│   ├── styles.css      # Global design system and styles
│   ├── main.tsx        # Application entry point
│   └── router.tsx      # Routing configuration
├── public/             # Static assets and images
├── supabase_schema.sql # Database schema and SQL migrations
├── wrangler.jsonc      # Cloudflare configuration
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## ⚙️ Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Saniyapatil1501/zepto-ai-clone-
   cd zepto-ai-clone-
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   GROQ_API_KEY=your_groq_api_key
   ```

4. **Initialize Database**:
   Run the content of `supabase_schema.sql` in your Supabase SQL editor to set up the required tables and policies.

5. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🔑 Environment Variables Section

The project requires the following environment variables to function correctly:

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous API key |
| `GROQ_API_KEY` | API key for Groq AI services |

## 💻 Run Commands

- `npm run dev`: Starts the development server with hot-reload.
- `npm run build`: Compiles the application for production.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Checks for linting errors using ESLint.
- `npm run format`: Formats code using Prettier.

## 🤖 AI Features Used

- **Intelligent Shopping Assistant**: A dedicated AI agent that helps users find specific products and provides cooking suggestions.
- **Natural Language Search**: Users can search for items using natural language queries processed by LLMs.
- **Context-Aware Recommendations**: The AI understands the user's intent to suggest complementary products.

## 📸 Screenshots

> [!NOTE]
> Add your project screenshots here.

- **Home Page**: `![Home Page Placeholder](https://via.placeholder.com/800x450?text=Zepto+AI+Home+Page)`
- **AI Assistant**: `![AI Assistant Placeholder](https://via.placeholder.com/800x450?text=AI+Assistant+Interaction)`
- **Checkout Flow**: `![Checkout Placeholder](https://via.placeholder.com/800x450?text=Seamless+Checkout)`

## 🔮 Future Improvements

- **Order Tracking**: Real-time GPS tracking for delivery partners.
- **Social Features**: Ability to share shopping lists and carts with friends.
- **Voice Commerce**: Voice-activated shopping using speech-to-text.
- **Inventory Prediction**: AI-driven stock management for admin.

## 👤 Author

**Saniya Patil**
- GitHub: [@Saniyapatil1501](https://github.com/Saniyapatil1501)

---
*Created with passion for building modern commerce solutions.*
