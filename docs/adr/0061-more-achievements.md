# 0061. More achievements and easter eggs

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0019](0019-achievements.md) (discovery badges), [0020](0020-activity-achievements.md) (activity ladders)

## Decision

Nineteen achievements for the newer features. As before, the catalogue is code only, with no migration.

- **Activity ladders** (server-computed in `lib/activity-counts.ts`):
  - Landmark sets: **Island hopper** (La Ronde, the Casino, the Expo 67 Biosphère), **Old Port regular** (Old Port, Clock Tower, Grande Roue), **Over the mountain** (UdeM, Polytechnique) and **Ring bearer** (The Ring). The sets live in `LANDMARK_SETS`.
  - Places: **Foodie** (⭐ 5 food spots), **Café crawler** (⭐ 3 cafés), **Scout** and **Cartographer** (1 and 3 approved suggestions).
- **Recorded when a meetup is created:** **Marathon session** (6 h or longer) and **Regular spot** (at a place).
- **Hidden discoveries:** Fashionably late (joining a meetup already under way), Memory lane (the Past tab), Show me around (finishing Marty's tour), Pin-point (the map picker), Campus cruiser (a lap of the Drift campus track; Round the block stays on the street loop), Ghost buster (beating the ghost you raced) and Photo finish (winning a live race).
- **Easter eggs:** typing *poutine* drops pixel poutine (**Extra gravy**). Tapping Marty seven times in three seconds makes him do a barrel roll (**Dizzy Marty**). Both skip the animation for reduced motion.

## Consequences

- If a landmark in a set is renamed or removed, update `LANDMARK_SETS`.
- Achievement counts on the progress page grow; nothing else changes.
