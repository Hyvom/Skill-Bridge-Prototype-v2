# 🎨 SkillBridge Design System - Quick Reference

## Color Palette

```css
--amber: #FDB913;        /* Primary accent */
--amber-soft: #FFF4D1;   /* Light amber */
--lime: #DDE05A;         /* Secondary accent */
--blue: #7BBDE8;         /* Info/accent */
--orange: #FF8A1F;       /* Highlight */
--ink: #111827;          /* Primary text/dark */
--ink-soft: #1F2937;     /* Secondary text */
```

**Background:**
```css
background: #FFFEF8;
/* With gradients: */
radial-gradient(circle at 8% 12%, rgba(253,185,19,.14), transparent 38%),
radial-gradient(circle at 92% 88%, rgba(123,189,232,.18), transparent 40%),
radial-gradient(circle at 60% 100%, rgba(221,224,90,.18), transparent 35%)
```

---

## Border Radius System

```css
--header-radius: 24px;
--sidebar-radius: 999px;   /* Pill shape */
--card-radius: 24px;
--button-radius: 12px;
--input-radius: 12px;
--item-radius: 14px;
--icon-radius: 16px;
--small-radius: 10px;
```

---

## Glassmorphism

```css
.glass-element {
  background: linear-gradient(
    135deg, 
    rgba(255,255,255,.78), 
    rgba(255,255,255,.42)
  );
  border: 1px solid rgba(255,255,255,.85);
  box-shadow: 
    0 14px 34px rgba(60, 50, 20, .10),
    0 2px 6px rgba(60, 50, 20, .05),
    inset 0 1px 0 rgba(255,255,255,.9);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
}
```

---

## Typography

**Fonts:**
```css
font-family: 'Inter', sans-serif;        /* Body text */
font-family: 'Oswald', sans-serif;       /* Logo only */
```

**Sizes:**
```css
--logo-size: 22px;
--heading-size: clamp(28px, 3.6vw, 40px);
--title-size: clamp(18px, 2.4vw, 22px);
--body-size: clamp(14px, 1.8vw, 15px);
--small-size: clamp(12px, 1.5vw, 13px);
```

**Weights:**
```css
--regular: 400;
--medium: 500;
--semibold: 600;
```

---

## Component Styles

### Header
```css
.header {
  height: clamp(60px, 8.5vh, 78px);
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
```

### Logo
```css
.logo {
  font-family: 'Oswald', sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #111827;
}

.logo i {
  color: #FDB913;  /* Amber */
  font-size: 32px;
}
```

### Icon Buttons
```css
.icon-button {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: transparent;
  color: #111827;
  font-size: 26px;
  transition: background-color .25s ease;
}

.icon-button:hover {
  background: rgba(255,255,255,.7);
}
```

### Sidebar
```css
.sidebar {
  width: clamp(70px, 7vw, 90px);
  grid-row: 2;
  align-self: center;
  border-radius: 999px;  /* Pill */
  padding: clamp(16px, 2.4vh, 24px) 0;
}
```

### Navigation Items
```css
.nav-item {
  width: clamp(44px, 5.6vw, 56px);
  height: clamp(44px, 5.6vw, 56px);
  border-radius: clamp(12px, 1.6vw, 16px);
  font-size: clamp(22px, 2.8vw, 28px);
  transition: all 0.2s;
}

.nav-item:hover {
  background: rgba(255,255,255,.5);
}

.nav-item.active {
  background: #111827;
  color: white;
}
```

### Cards
```css
.card {
  padding: clamp(20px, 2.8vw, 32px);
  border-radius: 24px;
}
```

### Buttons (Primary)
```css
.primary-btn {
  padding: clamp(12px, 1.6vh, 14px) clamp(20px, 2.6vw, 28px);
  background: #111827;
  color: white;
  border-radius: 14px;
  font-size: clamp(14px, 1.8vw, 15px);
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(17, 24, 39, .15);
  transition: all 0.2s;
}

.primary-btn:hover {
  background: #1F2937;
  transform: translateY(-2px);
}
```

### Form Inputs
```css
.form-input {
  padding: clamp(10px, 1.4vh, 12px) clamp(14px, 1.8vw, 16px);
  border: 1px solid rgba(17, 24, 39, .15);
  background: rgba(255,255,255,.8);
  border-radius: 12px;
  font-size: clamp(14px, 1.8vw, 15px);
  transition: all 0.2s;
}

.form-input:focus {
  border-color: #111827;
  background: white;
  outline: none;
}
```

### List Items
```css
.list-item {
  padding: clamp(14px, 2vh, 16px);
  background: rgba(255,255,255,.5);
  border-radius: 14px;
  transition: all 0.2s;
}

.list-item:hover {
  background: rgba(255,255,255,.85);
  transform: translateX(4px);
}
```

---

## Spacing System

```css
--gap-xs: clamp(8px, 1vh, 12px);
--gap-sm: clamp(12px, 1.6vh, 16px);
--gap-md: clamp(16px, 2.2vh, 20px);
--gap-lg: clamp(20px, 2.8vh, 28px);
--gap-xl: clamp(24px, 3.4vh, 32px);
```

---

## Grid Layout

```css
.dashboard-container {
  height: 100vh;
  display: grid;
  grid-template-columns: clamp(70px, 7vw, 90px) minmax(0, 1fr);
  grid-template-rows: clamp(60px, 8.5vh, 78px) minmax(0, 1fr);
  gap: clamp(14px, 2.6vh, 26px) clamp(20px, 2.4vw, 34px);
  padding: clamp(14px, 3vh, 28px) clamp(16px, 2.4vw, 30px);
}
```

---

## Hover Effects

```css
/* Standard hover */
transition: all 0.2s ease;

/* Lift on hover */
transform: translateY(-2px);

/* Scale on hover */
transform: scale(1.05);

/* Slide on hover */
transform: translateX(4px);
```

---

## Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  /* Single column layouts */
  /* Compact sidebar */
  /* Hide logo text */
}

/* Tablet */
@media (max-width: 1024px) {
  /* Adjusted columns */
  /* Responsive grids */
}

/* Desktop */
@media (min-width: 1025px) {
  /* Full layout */
  /* Multi-column grids */
}
```

---

## Usage Example

```css
/* New Page Component */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@400;500;600&display=swap');

:host,
.dashboard-container {
  --amber: #FDB913;
  --ink: #111827;
  --glass: linear-gradient(135deg, rgba(255,255,255,.78), rgba(255,255,255,.42));
  --glass-border: 1px solid rgba(255,255,255,.85);
  --glass-shadow:
    0 14px 34px rgba(60, 50, 20, .10),
    0 2px 6px rgba(60, 50, 20, .05),
    inset 0 1px 0 rgba(255,255,255,.9);
}

.header,
.sidebar,
.card {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
}

.header { border-radius: 24px; }
.sidebar { border-radius: 999px; }
.card { border-radius: 24px; }
```

---

## ✅ Checklist for New Pages

When creating a new page, ensure:

- [ ] Glassmorphism with `blur(18px) saturate(140%)`
- [ ] Header: 24px border-radius
- [ ] Sidebar: 999px border-radius (pill)
- [ ] Cards: 24px border-radius
- [ ] Logo: Oswald font, amber icon
- [ ] Icon buttons: 42×42px, 12px radius, transparent
- [ ] Form inputs: 12px border-radius
- [ ] List items: 14px border-radius
- [ ] Proper hover effects
- [ ] Responsive spacing with clamp()
- [ ] Color variables used consistently

---

**Reference Version:** 1.0  
**Last Updated:** December 7, 2026  
**Status:** ✅ Production Ready
