# MyPortfolio

A personal portfolio app built with React Native + Expo, showcasing skills, projects, and contact information.

---

## Project Structure

```
app/
  _layout.tsx              # Root layout — wraps the app in a Stack navigator
  (tabs)/
    _layout.tsx            # Tab navigator — defines Home, Projects, Contact tabs
    index.tsx              # Home tab — hero, bio, and categorized skills
    projects.tsx           # Projects tab — featured project cards
    contact.tsx            # Contact tab — clickable contact details and email button
constants/
  skills.ts                # Skills data — typed array with icons, colors, and categories
```

---

## How the App Connects

### Entry Flow

```
app/_layout.tsx
  └── Defines a Stack navigator with a single screen: "(tabs)"
        └── app/(tabs)/_layout.tsx
              ├── Tab 1: "index"  → HomeScreen    (app/(tabs)/index.tsx)
              ├── Tab 2: "projects" → ProjectsScreen (app/(tabs)/projects.tsx)
              └── Tab 3: "contact" → ContactScreen  (app/(tabs)/contact.tsx)
```

`app/_layout.tsx` is the root. It creates a `Stack` navigator that hides the header and renders the `(tabs)` group. The tab layout (`app/(tabs)/_layout.tsx`) defines three tabs using `expo-router`'s `Tabs` component, each mapping to a screen file.

### Data Flow

```
constants/skills.ts
  ├── Exports `skills` array (typed Skill[]) — consumed by index.tsx
  └── Exports `skillCategories` tuple — consumed by index.tsx for grouping
```

The `skills` array is the only data source. `index.tsx` imports both `skills` and `skillCategories`, filters skills by category, and renders each group with a label and chip list.

---

## Screen Breakdown

### Home Screen (`app/(tabs)/index.tsx`)

| Section | What It Does |
|---------|-------------|
| `LinearGradient` hero | Renders a gradient banner with profile image, name, tagline, motto, and location |
| `aboutSection` | Displays the bio paragraph |
| `skillsSection` | Iterates over `skillCategories`, filters `skills` by each category, and renders labeled chip groups |

**Key functions:**
- `HomeScreen()` — default export, renders the full home screen
- Uses `MaterialCommunityIcons` from `@expo/vector-icons` to render tech logos on each skill chip

**Depends on:** `constants/skills.ts` (data), `expo-linear-gradient` (gradient), `lucide-react-native` (Briefcase, MapPin icons), `@expo/vector-icons` (skill icons)

### Projects Screen (`app/(tabs)/projects.tsx`)

| Section | What It Does |
|---------|-------------|
| `headerContainer` | Section title "Featured Projects" with subtitle |
| `projects.map()` | Renders a card for each project with accent bar, icon, name, and description |

**Key functions:**
- `ProjectsScreen()` — default export, renders the project list
- `projectIcons` — maps project IDs to lucide-react-native icon components

**Depends on:** `lucide-react-native` (Stethoscope, BookOpen, UtensilsCrossed, Star, Camera, Scissors)

### Contact Screen (`app/(tabs)/contact.tsx`)

| Section | What It Does |
|---------|-------------|
| `LinearGradient` banner | Gradient header with "Get In Touch" title |
| `statusRow` | Green dot indicating availability |
| `button` | "Send Me a Message" — opens email client via `Linking.openURL('mailto:...')` |
| `card` (Phone) | Tappable — opens phone dialer via `Linking.openURL('tel:...')` |
| `card` (Email) | Tappable — opens email client via `Linking.openURL('mailto:...')` |
| `card` (Location) | Display only — shows Batangas, Philippines |

**Key functions:**
- `ContactScreen()` — default export, renders the contact page
- `Linking.openURL()` — handles deep linking to phone, email, and mailto

**Depends on:** `expo-linear-gradient` (gradient), `lucide-react-native` (Send, Phone, Mail, MapPin, ChevronRight), `react-native` (Linking, TouchableOpacity)

---

## Data Model (`constants/skills.ts`)

```typescript
type Skill = {
  name: string;        // Display name (e.g. "React", "Docker")
  icon: IconName;      // MaterialCommunityIcons glyph name
  color: string;       // Brand color hex for the icon
  category: string;    // Grouping key (e.g. "Languages", "Frameworks")
};
```

`skillCategories` is a `const` tuple that defines the display order of categories. The `skills` array is filtered by category at render time in `index.tsx`.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.81 + Expo SDK 54 |
| Navigation | expo-router v6 (file-based routing) |
| Icons | lucide-react-native, @expo/vector-icons (MaterialCommunityIcons) |
| Styling | React Native StyleSheet |
| Language | TypeScript 5.9 |

---

## Getting Started

```bash
npm install
npx expo start
```
