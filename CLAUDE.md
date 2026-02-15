# RIFF - Reykjavik International Film Festival App

## Project Overview
React Native Expo app for the Reykjavik International Film Festival (RIFF).

## Development Preferences
- **TDD**: Write tests first, then implementation
- **TypeScript**: Strict mode enabled
- **Components**: Functional components with hooks

## Git Workflow
- Always create a feature branch before starting work (never commit directly to main)
- Branch naming: `feature/<short-description>` or `fix/<short-description>`
- Create PR for review before merging to main

## Scope
- Build only what is explicitly requested
- "Design is up to you" = visual/UX choices, not new features
- Ask before adding functionality not in original request

## Brand Guidelines

### Colors
| Name   | Hex       | Usage                    |
|--------|-----------|--------------------------|
| Orange | `#ff7100` | Primary accent, buttons  |
| White  | `#ffffff` | Backgrounds, text        |
| Black  | `#231f20` | Text, dark backgrounds   |
| Red    | `#f52530` | Alerts, highlights       |

### Typography
- **Headlines**: Oswald (Bold for titles, Regular for subtitles)
- **Body**: Inter (Regular for body, SemiBold for emphasis)

## Project Structure
```
app/                    # Expo Router screens
  (tabs)/              # Tab navigation
    index.tsx          # Today's schedule
    tickets.tsx        # Ticket purchase
  film/[id].tsx        # Film detail modal
components/
  typography/          # Text components
  film/                # Film-related components
  schedule/            # Schedule components
  ui/                  # Generic UI components
data/                  # Hardcoded data
hooks/                 # Custom React hooks
types/                 # TypeScript interfaces
```

## Commands
- `npm start` - Start development server
- `npm test` - Run Jest tests
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator

## Key Features
1. Today's Schedule - List of films screening today
2. Film Details - Modal with film information
3. Buy Tickets - Opens riff.is in browser
