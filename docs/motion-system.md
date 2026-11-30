# YeferTech motion system

- Shared CSS timing: 160ms interaction, 280ms transition, 520ms emphasis, 850ms drawing, 45ms stagger.
- MotionDirector observes story elements incrementally, batches reads and writes, and pauses scheduling in hidden tabs.
- MotionPrimitives provides normalized SVG signal paths and orbit markers. Ambient signals run only within visible story regions or open dialogs.
- Theme transitions use the browser View Transition API where available; unsupported browsers update immediately. Language changes retain route navigation and apply a brief opacity transition.
- Reduced motion disables decorative effects. Parallax is bounded and disabled on mobile. Content does not depend on animation.
- Manual validation checklist: both languages and themes, scrolling in both directions, filtering, dialogs from skills and ecosystem, keyboard navigation, reduced motion, hidden-tab resume, mobile layout.
