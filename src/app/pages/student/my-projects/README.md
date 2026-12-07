# My Projects Page

This is the "My Projects" page for the SkillBridge platform, following the same design system as the student dashboard.

## Features

- **Project Grid Display**: Shows all projects (8 total) in a responsive grid
- **Project Cards**: Each card displays:
  - Project image with zoom hover effect
  - Project name
  - Star rating (out of 5)
  - Price in DT (Dinars Tunisiens)
  - Status badge (Active/Sold)
  - View and Edit action buttons
- **Add New Project Button**: Dark button with + icon in the header
- **Sidebar Navigation**: Same navigation as dashboard with "My Projects" highlighted
- **Glass Morphism Design**: Consistent with the student dashboard aesthetic

## Design System Match

✅ **Same Colors**:
- Amber: #FDB913
- Lime: #DDE05A  
- Blue: #7BBDE8
- Orange: #FF8A1F
- Ink: #111827

✅ **Same Effects**:
- Glass morphism with backdrop blur
- Gradient radial backgrounds
- Multi-layered shadows
- Smooth hover animations
- Card elevation effects

✅ **Same Typography**:
- Oswald for headings and prices
- Inter for body text

✅ **Hover Animations**:
- Cards lift up with enhanced shadows
- Images zoom in
- Gradient overlays appear
- Action buttons scale and change colors
- Status badges pop with glow effect

## Usage

Navigate to `/my-projects` to view the page.

## Route

The page is accessible at: `http://localhost:4200/my-projects`

## Component Structure

```
my-projects/
├── my-projects.component.ts    # Component logic with 8 projects
├── my-projects.component.html  # Template with grid layout
├── my-projects.component.css   # Glass morphism styles
└── README.md                   # Documentation
```

## Customization

Projects array in the TypeScript file can be modified to add/remove projects. Each project has:
- `id`: Unique identifier
- `name`: Project name
- `price`: Price in DT
- `status`: 'Active' or 'Sold'
- `rating`: Number of stars (1-5)
- `image`: Path to project image
