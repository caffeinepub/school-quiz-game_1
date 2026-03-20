# School Quiz Game

## Current State
New project, no existing application.

## Requested Changes (Diff)

### Add
- Multiplayer offline school quiz game (pass-and-play on same device)
- Players setup: add 2-4 player names before starting
- Subject selection: Math, Science, History, English, General Knowledge
- 10 questions per round per subject with multiple choice (A/B/C/D)
- Timer per question (20 seconds)
- Score tracking per player across rounds
- Leaderboard/scoreboard at end of game
- Fun school-themed UI with playful design

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store questions bank by subject, manage game sessions, scores
2. Frontend: Player setup screen, subject selection, quiz gameplay screen, scoreboard
3. Pass-and-play: Each player takes turns answering questions, scores accumulate
4. End screen: Final leaderboard with winner announcement
