# Black Bordeaux design system

Preserve the wordmark, “Your brand comes first.” hero, italic emphasis, interactive particle B, and the proportion and spacing of the approved mobile editorial design. Use the existing components and visual tokens when extending the site.

| Token | Colour |
|---|---|
| Obsidian | `#08090B` |
| Black Bordeaux | `#2C101B` |
| Deep Wine | `#481D2C` |
| Muted Rose Gold | `#BA8E78` |
| Warm Ivory | `#F2EEE6` |

Cormorant Garamond gives the brand and major statements their editorial tone. Inter is used for body text and functional controls. Refer to the fluid typography and spacing tokens in `site/src/index.css`. Reserve oversized typography for selected statements. The adviser follows the existing heading hierarchy, colour palette and form affordances.

The approved exhibition uses one continuously moving track, twelve distinct speculative ads, a pause control, a static reduced-motion layout and isolated image failure handling. Keep individual ad typography and compositions in `WorkComposition.tsx` and `work-art-direction.css`. The commercial default hides speculative work. Review the original gallery in an authenticated development preview or on localhost with the flag in [DEVELOPMENT_SETUP.md](DEVELOPMENT_SETUP.md).

Keep readable labels, visible keyboard focus, 44 px touch targets where applicable, the mobile menu focus trap and destination focus, and reduced-motion behavior. Compare at 390 × 844 and 1440 × 900. Existing creative standards are in [CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md) and [CAMPAIGN_STANDARDS.md](CAMPAIGN_STANDARDS.md).
