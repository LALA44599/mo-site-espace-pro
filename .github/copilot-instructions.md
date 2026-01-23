# Copilot Instructions - Secodi Industrial Parts Portal

## Project Overview
Secodi Industrial Parts Portal is a React/TypeScript e-commerce SPA (Single Page Application) for industrial spare parts, built with Vite, featuring real-time AI chat support via Google Gemini API. The app uses a **SPA routing pattern** with a central state manager (`App.tsx`) instead of traditional URL routing.

## Architecture Patterns

### 1. SPA Navigation Model (`App.tsx`)
- **No React Router**: Navigation handled via `view` state and handler callbacks passed down through props
- **View Types**: `'home' | 'dashboard' | 'checkout' | 'brands' | ... | 'faq' | 'shipping-info'`
- **Pattern**: Top-level `App.tsx` maintains all navigation logic; child components call `onNavigate*()` callbacks
- **Key State Managers**: `view`, `isLoggedIn`, `cartItems`, `wishlistIds`, `selectedProductId`, `resetFlowStep`
- When adding new pages: add view type to union, create handler in App, pass callback to relevant components

### 2. Component Communication
- **Prop Drilling**: Extensive callback passing (Header receives 20+ navigation callbacks)
- **No Context API**: Consider using React Context if adding features that require prop threading deeper than 3 levels
- **Immutable State Updates**: Use functional setState patterns (e.g., `setWishlistIds(prev => prev.includes(id) ? ... : ...)`)

### 3. Data Models
```typescript
// Product: Core inventory item - referenced by almost all components
interface Product {
  id, name, brand, category, image, brandLogo, description
  absolute, gtin, price?, stock?, stockStatus?
}

// CartItem: Product + quantity tracking (App.tsx manages cart state)
interface CartItem extends Product {
  quantity: number
}

// Quote: Historical order data (used in QuotesList, Dashboard)
interface Quote {
  id, date, amount, status ('VALIDE'|'EN ATTENTE'|'EXPIRÉ'|'TRANSFORMÉ')
  type ('WEB'|'IFS'), itemsCount
}

// ChatMessage: Gemini API conversation (stateful in AIChatAssistant)
interface ChatMessage {
  role: 'user' | 'model', content: string
}
```

## Build & Dev Workflow

**Commands:**
- `npm run dev`: Vite dev server (port 3000, visible at `http://localhost:3000`)
- `npm run build`: Vite TypeScript+React production build
- `npm run preview`: Preview production build locally

**Key Config Files:**
- `vite.config.ts`: Port 3000, React plugin, path alias `@/` (root), Gemini API key injection via `process.env.GEMINI_API_KEY`
- `tsconfig.json`: ES2022 target, React JSX auto, path mapping (`@/*` = root)
- `.env.local`: Must contain `GEMINI_API_KEY` (required to run app)

## Project-Specific Patterns

### Styling & Brand Colors
- **Tailwind CSS** with custom brand colors hardcoded in utility classes: `bg-brand-blue`, `text-brand-teal`, `border-brand-light-gray`
- Custom color palette used throughout (Header, AIChatAssistant, all components)
- **Pattern**: Check existing components for color class names; maintain consistency when adding new UI

### AI Integration (`geminiService.ts`)
- **Model**: `gemini-3-flash-preview` (preview model - update if final version available)
- **System Prompt**: French industrial maintenance expert persona (hardcoded)
- **Config**: `temperature: 0.7`, `topP: 0.9` (tuned for technical accuracy + creativity balance)
- **API**: Google GenAI SDK (`@google/genai`), initialized with API key from `process.env.API_KEY`
- **Error Handling**: Graceful fallback messages in French; console logging for debugging
- **Usage**: Called by AIChatAssistant component; returns string (text response or error message)

### Component Patterns
1. **Large Container Components** (Dashboard, Header): Accept many props for navigation, handle conditional rendering of sub-views
2. **Presentational Components** (Hero, SupportCards, Partners): Mostly UI rendering; minimal state
3. **Modal/Popup Components** (LoginPopup, WishlistPopup): Controlled visibility state, accept callbacks to parent
4. **Immutability**: Cart/Wishlist updates use spread operator and filter/map patterns (never mutate directly)

### French Localization
- All visible strings are French (UI labels, assistant prompts, error messages)
- When adding features, maintain French UX; system prompt in `geminiService.ts` is context

## Critical Integration Points

1. **AI Chat** (`AIChatAssistant` + `geminiService`):
   - Chat state managed locally in component
   - Auto-scrolls to latest message via ref
   - Loading state prevents duplicate requests
   - Message history maintained in `messages` state

2. **Cart System** (`App.tsx`):
   - `addToCart()`, `removeFromCart()`, `updateCartQty()` → update `cartItems`
   - Stock status auto-calculated: `stock > 10 ? 'in-stock' : stock > 0 ? 'low-stock' : 'delay'`
   - Checkout component reads `cartItems` from props

3. **Authentication Flow**:
   - Login managed via `isLoggedIn` state
   - Logout clears wishlist + cart (see `handleLogout`)
   - Password reset uses step machine: `'none' | 'forgot' | 'code' | 'reset' | 'success'`

## Common Tasks

**Adding a new page:**
1. Create component in `components/` (e.g., `NewPage.tsx`)
2. Add view type to App's `view` union
3. Add navigation handler: `const handleNavigateNewPage = () => setView('new-page')`
4. Pass callback to relevant component (e.g., Header)
5. Add render case in App's main JSX

**Modifying cart logic:**
- Edit `addToCart`, `removeFromCart`, `updateCartQty` in App.tsx
- Ensure immutability (spread/filter, never mutation)
- Remember stock calculation logic

**Updating AI behavior:**
- Edit `systemInstruction` or `temperature` in `geminiService.ts`
- Test with `npm run dev`; check browser console for errors
- Verify Gemini API key is set in `.env.local`

## Dependencies Overview
- **React 19.2.3** + **React DOM**: Core UI library
- **Vite 6.2.0**: Build tool and dev server
- **TypeScript 5.8.2**: Type safety
- **Lucide React 0.562.0**: Icon library (used everywhere: Header, Popups, Chat)
- **@google/genai 1.35.0**: Gemini API client

## Gotchas
- **No URL routing**: All navigation via state changes; bookmark/deeplink not supported (by design)
- **API Key injection**: Vite config defines `process.env.GEMINI_API_KEY`; env var must exist or build fails
- **Large Header**: Header component exceeds 400+ lines; consider refactoring into sub-components if expanding navigation
- **Prop drilling**: Adding new features to deep children may require threading callbacks through multiple levels
