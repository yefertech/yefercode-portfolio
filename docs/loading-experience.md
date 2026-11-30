# Loading experience

The Spanish and English App Router loading boundaries render the same branded SVG fallback only while the corresponding route is pending. There is no minimum display time, fake percentage, timer, overlay on ready content, or dependency on GitHub API requests. The fallback can be skipped entirely on static or cached navigation. The portfolio uses a short non-blocking opacity arrival using shared motion tokens. Reduced-motion preferences disable decorative animation. No new packages are needed.

Validation: cold navigation on throttled network, direct /en, cached navigation, language switch, reduced motion, keyboard navigation, and offline service-worker fallback. Confirm that a ready route replaces the fallback immediately, including when the SVG animation has not completed. Build and browser checks are required before treating production behavior as verified.
