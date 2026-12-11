# Student Dashboard

This is the student dashboard component for SkillBridge platform, designed to match the provided mockup.

## Features

- **Statistics Cards**: Display key metrics (My Projects, New Requests, Total Earnings, Completed Orders)
- **Recent Activity**: Shows recent events with badges and timestamps
- **Earnings Overview**: Interactive chart showing earnings progression
- **My Projects**: Grid view of active projects with thumbnails and pricing
- **Sidebar Navigation**: Fixed sidebar with icon-based navigation
- **Responsive Design**: Mobile-friendly layout

## Usage

Navigate to `/student-dashboard` to view the dashboard.

## Styling

- **Font**: Oswald (already included in index.html)
- **Color Palette**:
  - Yellow/Gold: #FCD34D, #F59E0B
  - Blue: #60A5FA, #3B82F6
  - Green: #10B981
  - Gray tones: #F3F4F6, #E5E7EB, #6B7280, #1F2937
  - White: #FFFFFF

## Components Structure

```
student-dashboard/
├── student-dashboard.component.ts    # Component logic
├── student-dashboard.component.html  # Template
├── student-dashboard.component.css   # Styles
└── README.md                         # Documentation
```

## Customization

To add project images, place them in the `src/assets/` folder and update the image paths in the component:
- assets/project1.jpg
- assets/project2.jpg
- assets/project3.jpg

Currently, the component uses placeholder images that will display if the actual images are not found.
