# DESIGN_SYSTEM.md — WorshipSync

## Approved direction
Dark black app and chart background, neutral white primary buttons, compact monospaced charts, cyan chords, orange section labels. Blue is not the app accent; #60A5FA is reserved for the official WorshipSync waveform logo and its favicon/PWA icons. The following exact tokens and dimensions are starting defaults for visual review, not immutable requirements.

```yaml
colors:
  background: '#101114'
  logo: '#60A5FA'
  surface: '#191B20'
  border: '#2C2E33'
  text_primary: '#F4F4F5'
  text_secondary: '#A1A1AA'
  primary_button: '#E4E4E7'
  primary_button_text: '#18181B'
  secondary_button: '#24262B'
  navigation_active: '#E4E4E7'
  chart_background: '#101114'
  chart_lyrics: '#D5DCE6'
  chart_chords: '#49B4DF'
  chart_sections: '#E58B42'
  live: '#4ADE80'
  error: '#F87171'
  destructive_surface: '#351C20'
  annotation: '#E5C76B'
typography:
  interface: Inter
  chart: JetBrains Mono
spacing_px: [4, 8, 12, 16, 24]
radius_px: [4, 6, 8]
```
Use shared CSS variables and Tailwind tokens. Host fonts locally for offline availability, subject to license verification. Use sensible system fallbacks. Exact font families are proposed defaults.

## Typography and components
| Component | Starting specification |
| --- | --- |
| Page heading | 24px semibold |
| List title | 14px medium |
| Metadata | 12px muted |
| Search | 40px visual height, dark surface |
| Primary button | Off-white fill, dark text, 6px radius |
| Secondary button | Dark grey fill, light text |
| Outline button | Subtle border, light text |
| Destructive action | Red text, dark red surface |
| List row | Compact, subtle 1px divider |
| Date block | 44 × 48px; month 10px, day 20px |
| Screen padding | 16px starting value |
| Icons | Lucide, functional only |

Provide accessible names, visible focus, adequate contrast, and usable touch targets (aim for 44px even when visual controls are smaller). Do not communicate status by colour alone. Avoid gradients and decorative shadows.

## Chart viewer
Use the same black background as the app. No enclosing decorative card. Start with 13px phone and 15px tablet lyrics/chords, with smaller sizes available (including 11px); review density on actual devices. Section headings 12/14px, uppercase orange. Medium weight, compact chord-to-lyric spacing, larger gap between sections. Font size and line spacing are personal preferences. Keep chord alignment through transposition, wrapping, orientation changes and resizing. Render structured chord positions, not manually padded strings. Support long, slash and extended chords without overlaps. Preserve Nashville display and personal capo. Use compact title and key controls, not a large key display. Hide main navigation during live performance.

## Responsive review
Check 375×667, 390×844, 820×1180, 1180×820 and 1440×900. Respect safe areas, landscape, keyboard and text scaling. Larger screens should show more content, not automatically enlarge charts. Verify actual iPad behaviour when available. No horizontal page overflow. Review real rendered screens before approval.
