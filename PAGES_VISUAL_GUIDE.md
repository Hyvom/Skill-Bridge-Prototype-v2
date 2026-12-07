# SkillBridge Pages - Visual Reference Guide

## Page Layouts Overview

### 1. 📅 Calendar Page (`/calendar`)

```
┌────────────────────────────────────────────────────────────┐
│  [<] November 2026 [>]              [Month][Week][Day]     │
├────────────────────────────────────────────────────────────┤
│  Sun   Mon   Tue   Wed   Thu   Fri   Sat                   │
├────────────────────────────────────────────────────────────┤
│   1     2     3     4     5     6     7                     │
│   8     9    10    11    12    13    14                     │
│  15    16    17  │ 18 │  19  │ 20 │  21                     │
│                  │ Project   │Delivery│                     │
│                  │Deadline   │        │                     │
│  22    23    24    25    26  │ 27 │  28                     │
│                              │Meeting│                      │
│  29    30                                                   │
└────────────────────────────────────────────────────────────┘

Features:
✓ Month/Week/Day view toggle
✓ Previous/Next navigation
✓ Event badges on dates
✓ Hover effects on days
✓ Other month dates shown faded
```

---

### 2. 💰 Earnings Page (`/earnings`)

```
┌────────────────────────────────────────────────────────────┐
│  Earnings                          [🔽 Last 6 Months]      │
├─────────────────┬─────────────────┬─────────────────────────┤
│ 💼 Total        │ ✓ Completed     │ ⏰ Pending              │
│ Earnings        │ Orders          │ Orders                  │
│                 │                 │                         │
│ 750 DT          │ 05              │ 02                      │
│ ↑ 42%           │                 │                         │
├─────────────────┴─────────────────┴─────────────────────────┤
│                                                              │
│  Earnings Overview                Recent Transactions       │
│  ┌────────────────────────┐       ┌───────────────────────┐│
│  │        750 DT           │       │ [🖼] Project Name     ││
│  │    ╱╲    ╱╲            │       │     Jun 28, 2026      ││
│  │   ╱  ╲  ╱  ╲    ╱╲     │       │               +40 DT  ││
│  │  ╱    ╲╱    ╲  ╱  ╲    │       ├───────────────────────┤│
│  │ ╱           ╲╱    ●    │       │ [🖼] Project Name     ││
│  │╱                       │       │     Jul 1, 2026       ││
│  └────────────────────────┘       │               +80 DT  ││
│  Jun Jul Aug Sep Oct Nov           └───────────────────────┘│
└────────────────────────────────────────────────────────────┘

Features:
✓ Summary stats with growth indicator
✓ Animated line chart
✓ Interactive data points
✓ Transaction history list
✓ Period selector dropdown
```

---

### 3. ⚙️ Settings Page (`/settings`)

```
┌────────────────────────────────────────────────────────────┐
│  Settings                                                   │
├──────────────────────────────┬──────────────────────────────┤
│  Account Settings            │  Preferences                 │
│                              │                              │
│  ┌──────┐                    │  Email Notifications    [●--]│
│  │      │ Profile photo      │  New Request Alerts     [●--]│
│  │  👤  │                    │  Marketing Updates      [--○]│
│  └──────┘                    │                              │
│  [Change Photo]              │  ─────────────────────────── │
│                              │                              │
│  Full Name                   │  Security                    │
│  ┌────────────────────────┐  │                              │
│  │ Nour Ben Ali           │  │  Change Password          →  │
│  └────────────────────────┘  │                              │
│                              │  Two-Factor Auth        [--○]│
│  Email Address               │                              │
│  ┌────────────────────────┐  │                              │
│  │ nour.benali@isamm.tn   │  │  ┌──────────────────────┐   │
│  └────────────────────────┘  │  │  Save Changes        │   │
│                              │  └──────────────────────┘   │
│  Bio                         │                              │
│  ┌────────────────────────┐  │                              │
│  │ Passionate about       │  │                              │
│  │ design and UI/UX.      │  │                              │
│  └────────────────────────┘  │                              │
└──────────────────────────────┴──────────────────────────────┘

Features:
✓ Profile photo upload area
✓ Editable form fields
✓ Toggle switches for preferences
✓ Security settings
✓ Save changes button
✓ Two-column responsive layout
```

---

## Common Elements Across All Pages

### Header (Top Bar)
```
┌────────────────────────────────────────────────────────────┐
│  🎓 SkillBridge.TN                       [🔔] [🌙] [👤]    │
└────────────────────────────────────────────────────────────┘
```

### Sidebar (Left Navigation)
```
┌───┐
│ 🏠 │ ← Dashboard
│ 📁 │ ← My Projects  
│ 📋②│ ← Requests (2 notifications)
│ 💬①│ ← Messages (1 notification)
│ 📅 │ ← Calendar ★ (Calendar page)
│ 🛍️ │ ← Orders
│ 📊 │ ← Earnings ★ (Earnings page)
├───┤
│ ⚙️ │ ← Settings ★ (Settings page)
│ 🚪 │ ← Logout
└───┘

★ = New pages added
```

---

## Color Coding

### Status Colors
- **Green** (#10B981): Positive indicators, growth
- **Red** (#EF4444): Notifications badge
- **Gray** (#E5E7EB): Neutral backgrounds
- **Dark** (#111827): Primary text, active states

### Theme Colors
- **Amber** (#FDB913): Brand accent
- **Lime** (#DDE05A): Secondary accent
- **Blue** (#7BBDE8): Info/accent
- **Orange** (#FF8A1F): Accent/highlight

---

## Responsive Behavior

### Desktop (1024px+)
- Full sidebar with all navigation
- Two-column layouts where applicable
- Large cards with ample padding
- Chart fills full width

### Tablet (768px - 1023px)
- Settings switches to single column
- Calendar remains in grid
- Sidebar slightly narrower
- Touch-friendly hit areas

### Mobile (< 768px)
- Logo text hidden, icon only
- Sidebar icons only (compact)
- Single column layouts
- Stack all cards vertically
- Larger touch targets

---

## Navigation Flow

```
Student Dashboard (/)
    ↓
    ├→ Calendar (/calendar)
    ├→ Earnings (/earnings)
    ├→ Settings (/settings)
    ├→ My Projects (/my-projects)
    ├→ Orders (/my-orders)
    └→ Other pages...
```

All pages can navigate to each other via the sidebar navigation.

---

## Interactive Elements

### Buttons
- **Primary**: Dark background (Save Changes)
- **Secondary**: White/transparent background (Change Photo)
- **Icon**: Circular with hover effects

### Form Controls
- **Text Input**: White background, gray border, focus effect
- **Textarea**: Resizable, same styling as input
- **Toggle Switch**: Smooth slide animation
- **Dropdown**: Caret icon, hover effect

### Cards
- Glassmorphism effect
- Hover elevation
- Smooth transitions
- Rounded corners

---

## Accessibility Features

✓ Semantic HTML structure
✓ ARIA labels where needed
✓ Keyboard navigation support
✓ Focus states on interactive elements
✓ Sufficient color contrast
✓ Readable font sizes (responsive)
✓ Touch-friendly tap targets (44px minimum)

---

## Performance

- Lazy loading ready
- Optimized bundle size
- Server-side rendering enabled
- Prerendering for static routes
- Smooth 60fps animations

---

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
