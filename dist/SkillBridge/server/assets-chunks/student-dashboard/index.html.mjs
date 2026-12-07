export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>SkillBridge</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&amp;family=Oswald:wght@500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <script src="https://unpkg.com/@phosphor-icons/web"></script>
<link rel="stylesheet" href="styles.css"><style ng-app-id="ng">@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@400;500;600&display=swap";


[_nghost-ng-c4179726290], 
.dashboard-container[_ngcontent-ng-c4179726290] {
  --amber: #FDB913;
  --amber-soft: #FFF4D1;
  --lime: #DDE05A;
  --blue: #7BBDE8;
  --orange: #FF8A1F;
  --ink: #111827;
  --ink-soft: #1F2937;
  --glass:
    linear-gradient(
      135deg,
      rgba(255,255,255,.78),
      rgba(255,255,255,.42));
  --glass-border: 1px solid rgba(255,255,255,.85);
  --glass-shadow:
    0 14px 34px rgba(60, 50, 20, .10),
    0 2px 6px rgba(60, 50, 20, .05),
    inset 0 1px 0 rgba(255,255,255,.9);
}
*[_ngcontent-ng-c4179726290] {
  box-sizing: border-box;
}
html[_ngcontent-ng-c4179726290], 
body[_ngcontent-ng-c4179726290] {
  margin: 0;
  height: 100%;
  overflow: hidden;
}
.dashboard-container[_ngcontent-ng-c4179726290] {
  height: 100vh;
  display: grid;
  grid-template-columns: clamp(70px, 7vw, 90px) minmax(0, 1fr);
  grid-template-rows: clamp(60px, 8.5vh, 78px) minmax(0, 1fr);
  gap: clamp(14px, 2.6vh, 26px) clamp(20px, 2.4vw, 34px);
  padding: clamp(14px, 3vh, 28px) clamp(16px, 2.4vw, 30px);
  font-family: "Inter", sans-serif;
  color: var(--ink);
  background:
    radial-gradient(
      circle at 8% 12%,
      rgba(253, 185, 19, .14),
      transparent 38%),
    radial-gradient(
      circle at 92% 88%,
      rgba(123, 189, 232, .18),
      transparent 40%),
    radial-gradient(
      circle at 60% 100%,
      rgba(221, 224, 90, .18),
      transparent 35%),
    #FFFEF8;
  overflow: hidden;
}
.header[_ngcontent-ng-c4179726290], 
.sidebar[_ngcontent-ng-c4179726290], 
.stat-card[_ngcontent-ng-c4179726290], 
.card[_ngcontent-ng-c4179726290] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c4179726290] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c4179726290] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c4179726290] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c4179726290] {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color .25s ease;
}
.icon-button[_ngcontent-ng-c4179726290]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c4179726290] {
  grid-row: 2;
  align-self: center;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
}
.sidebar-content[_ngcontent-ng-c4179726290] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c4179726290] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c4179726290]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c4179726290] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c4179726290] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c4179726290] {
  grid-row: 2;
  min-width: 0;
  min-height: 0;
}
.dashboard-content[_ngcontent-ng-c4179726290] {
  height: 100%;
  display: grid;
  grid-template-rows: minmax(0, .45fr) minmax(0, 1fr) minmax(0, .64fr);
  gap: clamp(14px, 3vh, 32px);
}
.stats-grid[_ngcontent-ng-c4179726290] {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 1.8vw, 20px);
  min-height: 0;
}
.stat-card[_ngcontent-ng-c4179726290] {
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(2px, .8vh, 8px);
  min-height: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.stat-card[_ngcontent-ng-c4179726290]::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.4),
      rgba(255, 255, 255, 0.1));
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}
.stat-card[_ngcontent-ng-c4179726290]:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .18),
    0 8px 16px rgba(60, 50, 20, .08),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.stat-card[_ngcontent-ng-c4179726290]:hover::before {
  opacity: 1;
}
.stat-card[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  font-size: clamp(26px, 4vh, 36px);
  color: var(--ink);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.stat-card[_ngcontent-ng-c4179726290]:hover   i[_ngcontent-ng-c4179726290] {
  transform: scale(1.15) rotate(5deg);
}
.stat-card[_ngcontent-ng-c4179726290]   h2[_ngcontent-ng-c4179726290] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 5vh, 42px);
  font-weight: 600;
  line-height: 1.1;
  transition: transform 0.3s ease;
}
.stat-card[_ngcontent-ng-c4179726290]:hover   h2[_ngcontent-ng-c4179726290] {
  transform: scale(1.05);
}
.stat-card[_ngcontent-ng-c4179726290]   p[_ngcontent-ng-c4179726290] {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  transition: transform 0.3s ease;
}
.stat-card[_ngcontent-ng-c4179726290]:hover   p[_ngcontent-ng-c4179726290] {
  transform: translateY(2px);
}
.content-grid[_ngcontent-ng-c4179726290] {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: clamp(16px, 2vw, 22px);
  min-height: 0;
}
.card[_ngcontent-ng-c4179726290] {
  position: relative;
  border-radius: 8px;
  padding: clamp(14px, 2.6vh, 24px) clamp(18px, 2vw, 22px);
  display: flex;
  flex-direction: column;
  min-height: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}
.card[_ngcontent-ng-c4179726290]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.3),
      transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}
.card[_ngcontent-ng-c4179726290]:hover {
  transform: translateY(-6px);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .16),
    0 8px 16px rgba(60, 50, 20, .08),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.card[_ngcontent-ng-c4179726290]:hover::after {
  opacity: 1;
}
.card-header[_ngcontent-ng-c4179726290] {
  margin-bottom: clamp(8px, 1.6vh, 16px);
}
.card-header[_ngcontent-ng-c4179726290]   h3[_ngcontent-ng-c4179726290] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(18px, 2.6vh, 22px);
  font-weight: 500;
}
.activity-card[_ngcontent-ng-c4179726290]   .card-header[_ngcontent-ng-c4179726290]   h3[_ngcontent-ng-c4179726290] {
  color: var(--amber);
}
.earnings-card[_ngcontent-ng-c4179726290]   .card-header[_ngcontent-ng-c4179726290]   h3[_ngcontent-ng-c4179726290] {
  color: var(--blue);
}
.projects-card[_ngcontent-ng-c4179726290]   .card-header[_ngcontent-ng-c4179726290]   h3[_ngcontent-ng-c4179726290] {
  color: var(--lime);
}
.expand-button[_ngcontent-ng-c4179726290] {
  position: absolute;
  top: -22px;
  right: -16px;
  width: 46px;
  height: 46px;
  border: var(--glass-border);
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 8px 20px rgba(60, 50, 20, .14);
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 2;
  transition: transform .25s ease;
}
.expand-button[_ngcontent-ng-c4179726290]:hover {
  transform: scale(1.08);
}
.expand-button[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  font-size: 18px;
}
.activity-card[_ngcontent-ng-c4179726290]   .expand-button[_ngcontent-ng-c4179726290] {
  color: var(--amber);
}
.earnings-card[_ngcontent-ng-c4179726290]   .expand-button[_ngcontent-ng-c4179726290] {
  color: var(--blue);
}
.projects-card[_ngcontent-ng-c4179726290]   .expand-button[_ngcontent-ng-c4179726290] {
  color: var(--lime);
  top: -16px;
  right: -20px;
}
.activity-list[_ngcontent-ng-c4179726290] {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.activity-item[_ngcontent-ng-c4179726290] {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid var(--ink);
  min-height: 0;
  padding: 12px 8px;
  margin: 0 -8px;
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}
.activity-item[_ngcontent-ng-c4179726290]:hover {
  background: rgba(253, 185, 19, 0.08);
  transform: translateX(4px);
  padding-left: 12px;
}
.activity-item[_ngcontent-ng-c4179726290]:last-child {
  border-bottom: none;
}
.activity-icon[_ngcontent-ng-c4179726290] {
  display: grid;
  place-items: center;
  background: none !important;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.activity-item[_ngcontent-ng-c4179726290]:hover   .activity-icon[_ngcontent-ng-c4179726290] {
  transform: scale(1.1) rotate(5deg);
}
.activity-icon[_ngcontent-ng-c4179726290]   i[_ngcontent-ng-c4179726290] {
  font-size: 26px;
  color: var(--amber);
}
.activity-content[_ngcontent-ng-c4179726290] {
  flex: 1;
}
.activity-content[_ngcontent-ng-c4179726290]   h4[_ngcontent-ng-c4179726290] {
  margin: 0 0 3px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink-soft);
  transition: color 0.3s ease;
}
.activity-item[_ngcontent-ng-c4179726290]:hover   .activity-content[_ngcontent-ng-c4179726290]   h4[_ngcontent-ng-c4179726290] {
  color: var(--amber);
}
.activity-content[_ngcontent-ng-c4179726290]   p[_ngcontent-ng-c4179726290] {
  margin: 0;
  font-size: 13px;
  color: var(--ink-soft);
}
.badge[_ngcontent-ng-c4179726290] {
  padding: 5px 12px;
  border-radius: 4px;
  border: 1px solid var(--amber);
  background: var(--amber-soft);
  color: var(--amber);
  font-size: 12px;
  font-weight: 500;
  transition: all 0.3s ease;
}
.activity-item[_ngcontent-ng-c4179726290]:hover   .badge[_ngcontent-ng-c4179726290] {
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(253, 185, 19, 0.3);
}
.chart-container[_ngcontent-ng-c4179726290] {
  flex: 1;
  min-height: 0;
  display: flex;
}
.chart[_ngcontent-ng-c4179726290] {
  flex: 1;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) auto;
  column-gap: 8px;
  row-gap: 10px;
}
.chart-y-axis[_ngcontent-ng-c4179726290] {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 11px;
  color: var(--ink-soft);
}
.chart-y-axis[_ngcontent-ng-c4179726290]   span[_ngcontent-ng-c4179726290] {
  line-height: 0;
}
.chart-area[_ngcontent-ng-c4179726290] {
  position: relative;
}
.grid-line[_ngcontent-ng-c4179726290] {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(17, 24, 39, .10);
}
.grid-line[_ngcontent-ng-c4179726290]:nth-child(1) {
  top: 0;
}
.grid-line[_ngcontent-ng-c4179726290]:nth-child(2) {
  top: 33.33%;
}
.grid-line[_ngcontent-ng-c4179726290]:nth-child(3) {
  top: 66.66%;
}
.grid-line[_ngcontent-ng-c4179726290]:nth-child(4) {
  top: 100%;
}
.plot[_ngcontent-ng-c4179726290] {
  position: absolute;
  inset: 0 8%;
}
.chart-svg[_ngcontent-ng-c4179726290] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.chart-svg[_ngcontent-ng-c4179726290]   polyline[_ngcontent-ng-c4179726290] {
  fill: none;
  stroke: var(--blue);
  stroke-width: 2;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
.dot[_ngcontent-ng-c4179726290] {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue);
  transform: translate(-50%, -50%);
}
.current-value[_ngcontent-ng-c4179726290] {
  position: absolute;
  left: 100%;
  top: 15.3%;
  transform: translate(-60%, calc(-100% - 10px));
  background: var(--blue);
  color: #fff;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}
.chart-x-axis[_ngcontent-ng-c4179726290] {
  grid-column: 2;
  display: flex;
  justify-content: space-between;
  padding: 0 6%;
  font-size: 11px;
  color: var(--ink-soft);
}
.projects-card[_ngcontent-ng-c4179726290] {
  min-height: 0;
}
.projects-grid[_ngcontent-ng-c4179726290] {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: center;
}
.project-item[_ngcontent-ng-c4179726290] {
  height: 100%;
  max-height: 110px;
  display: flex;
  gap: 14px;
  padding: 0 clamp(12px, 2vw, 28px) 0 0;
  min-width: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
}
.project-item[_ngcontent-ng-c4179726290]::before {
  content: "";
  position: absolute;
  left: -4px;
  top: 50%;
  transform: translateY(-50%) scaleY(0);
  width: 4px;
  height: 80%;
  background:
    linear-gradient(
      to bottom,
      var(--lime),
      var(--amber));
  border-radius: 2px;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.project-item[_ngcontent-ng-c4179726290]:hover::before {
  transform: translateY(-50%) scaleY(1);
}
.project-item[_ngcontent-ng-c4179726290]:hover {
  transform: translateX(4px);
  padding-left: 8px;
}
.project-item[_ngcontent-ng-c4179726290]:last-child {
  border-right: none;
}
.project-thumbnail[_ngcontent-ng-c4179726290] {
  aspect-ratio: 82 / 116;
  height: 100%;
  border: 1.5px solid var(--ink);
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  background: #F3F4F6;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}
.project-thumbnail[_ngcontent-ng-c4179726290]::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(221, 224, 90, 0.3),
      transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-thumbnail[_ngcontent-ng-c4179726290] {
  transform: scale(1.05) rotate(-2deg);
  box-shadow: 0 8px 20px rgba(60, 50, 20, 0.2);
  border-color: var(--lime);
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-thumbnail[_ngcontent-ng-c4179726290]::after {
  opacity: 1;
}
.project-thumbnail[_ngcontent-ng-c4179726290]   img[_ngcontent-ng-c4179726290] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-thumbnail[_ngcontent-ng-c4179726290]   img[_ngcontent-ng-c4179726290] {
  transform: scale(1.1);
}
.project-info[_ngcontent-ng-c4179726290] {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2px 0;
  border-right: 1.5px solid var(--ink);
}
.project-item[_ngcontent-ng-c4179726290]:last-child   .project-info[_ngcontent-ng-c4179726290] {
  border-right: none;
}
.project-info[_ngcontent-ng-c4179726290]   h4[_ngcontent-ng-c4179726290] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(14px, 2.2vh, 17px);
  font-weight: 500;
  color: var(--lime);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 0.3s ease;
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-info[_ngcontent-ng-c4179726290]   h4[_ngcontent-ng-c4179726290] {
  color: var(--amber);
  transform: translateX(2px);
}
.project-footer[_ngcontent-ng-c4179726290] {
  display: contents;
}
.project-price[_ngcontent-ng-c4179726290] {
  font-family: "Oswald", sans-serif;
  font-size: clamp(15px, 2.4vh, 19px);
  font-weight: 500;
  color: var(--ink-soft);
  transition: all 0.3s ease;
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-price[_ngcontent-ng-c4179726290] {
  color: var(--ink);
  transform: scale(1.05);
}
.project-status[_ngcontent-ng-c4179726290] {
  align-self: flex-start;
  border: none;
  border-radius: 4px;
  padding: 5px 14px;
  background: var(--lime);
  color: #FBFCE4;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}
.project-status[_ngcontent-ng-c4179726290]::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.4s ease, height 0.4s ease;
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-status[_ngcontent-ng-c4179726290] {
  background: var(--amber);
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(253, 185, 19, 0.4);
}
.project-item[_ngcontent-ng-c4179726290]:hover   .project-status[_ngcontent-ng-c4179726290]::before {
  width: 100px;
  height: 100px;
}
@media (max-width: 900px) {
  html[_ngcontent-ng-c4179726290], 
   body[_ngcontent-ng-c4179726290] {
    overflow: auto;
  }
  .dashboard-container[_ngcontent-ng-c4179726290] {
    height: auto;
    min-height: 100vh;
    overflow: visible;
  }
  .dashboard-content[_ngcontent-ng-c4179726290] {
    grid-template-rows: auto;
  }
  .stats-grid[_ngcontent-ng-c4179726290] {
    grid-template-columns: repeat(2, 1fr);
  }
  .content-grid[_ngcontent-ng-c4179726290] {
    grid-template-columns: 1fr;
  }
  .chart-area[_ngcontent-ng-c4179726290] {
    min-height: 180px;
  }
  .projects-grid[_ngcontent-ng-c4179726290] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .project-item[_ngcontent-ng-c4179726290] {
    border-right: none;
  }
}
/*# sourceMappingURL=/student-dashboard.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],["error"]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-student-dashboard _nghost-ng-c4179726290="" ngh="0"><div _ngcontent-ng-c4179726290="" class="dashboard-container"><header _ngcontent-ng-c4179726290="" class="header"><div _ngcontent-ng-c4179726290="" class="logo"><i _ngcontent-ng-c4179726290="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c4179726290="">SkillBridge.TN</span></div><div _ngcontent-ng-c4179726290="" class="header-actions"><button _ngcontent-ng-c4179726290="" class="icon-button"><i _ngcontent-ng-c4179726290="" class="ph ph-bell"></i></button><button _ngcontent-ng-c4179726290="" class="icon-button"><i _ngcontent-ng-c4179726290="" class="ph ph-moon"></i></button><button _ngcontent-ng-c4179726290="" class="icon-button"><i _ngcontent-ng-c4179726290="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c4179726290="" class="sidebar"><div _ngcontent-ng-c4179726290="" class="sidebar-content"><div _ngcontent-ng-c4179726290="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-house"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-folder"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-chats"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c4179726290="" class="nav-divider"></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-gear"></i></div><div _ngcontent-ng-c4179726290="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4179726290="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c4179726290="" class="main-content"><div _ngcontent-ng-c4179726290="" class="dashboard-content"><div _ngcontent-ng-c4179726290="" class="stats-grid"><div _ngcontent-ng-c4179726290="" class="stat-card"><i _ngcontent-ng-c4179726290="" class="ph ph-folder"></i><h2 _ngcontent-ng-c4179726290="" style="color: #FDB913;">08</h2><p _ngcontent-ng-c4179726290="">My Projects</p></div><div _ngcontent-ng-c4179726290="" class="stat-card"><i _ngcontent-ng-c4179726290="" class="ph ph-chat-circle"></i><h2 _ngcontent-ng-c4179726290="" style="color: #DDE05A;">03</h2><p _ngcontent-ng-c4179726290="">New Requests</p></div><div _ngcontent-ng-c4179726290="" class="stat-card"><i _ngcontent-ng-c4179726290="" class="ph ph-wallet"></i><h2 _ngcontent-ng-c4179726290="" style="color: #7BBDE8;">750 DT</h2><p _ngcontent-ng-c4179726290="">Total Earnings</p></div><div _ngcontent-ng-c4179726290="" class="stat-card"><i _ngcontent-ng-c4179726290="" class="ph ph-shopping-bag"></i><h2 _ngcontent-ng-c4179726290="" style="color: #FF8A1F;">05</h2><p _ngcontent-ng-c4179726290="">Completed Orders</p></div><!--container--></div><div _ngcontent-ng-c4179726290="" class="content-grid"><div _ngcontent-ng-c4179726290="" class="card activity-card"><button _ngcontent-ng-c4179726290="" class="expand-button"><i _ngcontent-ng-c4179726290="" class="ph ph-arrow-up-right"></i></button><div _ngcontent-ng-c4179726290="" class="card-header"><h3 _ngcontent-ng-c4179726290="">Recent Activity</h3></div><div _ngcontent-ng-c4179726290="" class="activity-list"><div _ngcontent-ng-c4179726290="" class="activity-item"><div _ngcontent-ng-c4179726290="" class="activity-icon"><i _ngcontent-ng-c4179726290="" class="ph ph-bell"></i></div><div _ngcontent-ng-c4179726290="" class="activity-content"><h4 _ngcontent-ng-c4179726290="">New customization request</h4><p _ngcontent-ng-c4179726290="">Company Name · 10 min ago</p></div><span _ngcontent-ng-c4179726290="" class="badge">New</span><!--container--></div><div _ngcontent-ng-c4179726290="" class="activity-item"><div _ngcontent-ng-c4179726290="" class="activity-icon"><i _ngcontent-ng-c4179726290="" class="ph ph-check-circle"></i></div><div _ngcontent-ng-c4179726290="" class="activity-content"><h4 _ngcontent-ng-c4179726290="">Project successfully delivered</h4><p _ngcontent-ng-c4179726290="">Company Name · 1 hour ago</p></div><!--container--></div><div _ngcontent-ng-c4179726290="" class="activity-item"><div _ngcontent-ng-c4179726290="" class="activity-icon"><i _ngcontent-ng-c4179726290="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c4179726290="" class="activity-content"><h4 _ngcontent-ng-c4179726290="">Project Meeting</h4><p _ngcontent-ng-c4179726290="">Company Name · 1 hour ago</p></div><!--container--></div><!--container--></div></div><div _ngcontent-ng-c4179726290="" class="card earnings-card"><button _ngcontent-ng-c4179726290="" class="expand-button"><i _ngcontent-ng-c4179726290="" class="ph ph-arrow-up-right"></i></button><div _ngcontent-ng-c4179726290="" class="card-header"><h3 _ngcontent-ng-c4179726290="">Earnings Overview</h3></div><div _ngcontent-ng-c4179726290="" class="chart-container"><div _ngcontent-ng-c4179726290="" class="chart"><div _ngcontent-ng-c4179726290="" class="chart-y-axis"><span _ngcontent-ng-c4179726290="">750</span><span _ngcontent-ng-c4179726290="">500</span><span _ngcontent-ng-c4179726290="">250</span><span _ngcontent-ng-c4179726290="">0</span></div><div _ngcontent-ng-c4179726290="" class="chart-area"><div _ngcontent-ng-c4179726290="" class="grid-line"></div><div _ngcontent-ng-c4179726290="" class="grid-line"></div><div _ngcontent-ng-c4179726290="" class="grid-line"></div><div _ngcontent-ng-c4179726290="" class="grid-line"></div><div _ngcontent-ng-c4179726290="" class="plot"><svg _ngcontent-ng-c4179726290="" viewBox="0 0 100 100" preserveAspectRatio="none" class="chart-svg"><polyline _ngcontent-ng-c4179726290="" points="0,72.5 10,63.2 20,52.8 30,46.1 40,43.5 50,34.099999999999994 60,29.700000000000003 70,35.7 80,25.900000000000006 90,23.599999999999994 100,15.299999999999997"></polyline></svg><span _ngcontent-ng-c4179726290="" class="dot" style="left: 0%; top: 72.5%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 10%; top: 63.2%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 20%; top: 52.8%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 30%; top: 46.1%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 40%; top: 43.5%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 50%; top: 34.099999999999994%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 60%; top: 29.700000000000003%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 70%; top: 35.7%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 80%; top: 25.900000000000006%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 90%; top: 23.599999999999994%;"></span><span _ngcontent-ng-c4179726290="" class="dot" style="left: 100%; top: 15.299999999999997%;"></span><!--container--><span _ngcontent-ng-c4179726290="" class="current-value">750 DT</span></div></div><div _ngcontent-ng-c4179726290="" class="chart-x-axis"><span _ngcontent-ng-c4179726290="">Jun</span><span _ngcontent-ng-c4179726290="">Jul</span><span _ngcontent-ng-c4179726290="">Aug</span><span _ngcontent-ng-c4179726290="">Sep</span><span _ngcontent-ng-c4179726290="">Oct</span><span _ngcontent-ng-c4179726290="">Nov</span><!--container--></div></div></div></div></div><div _ngcontent-ng-c4179726290="" class="card projects-card"><button _ngcontent-ng-c4179726290="" class="expand-button"><i _ngcontent-ng-c4179726290="" class="ph ph-arrow-up-right"></i></button><div _ngcontent-ng-c4179726290="" class="card-header"><h3 _ngcontent-ng-c4179726290="">My Projects</h3></div><div _ngcontent-ng-c4179726290="" class="projects-grid"><div _ngcontent-ng-c4179726290="" class="project-item"><div _ngcontent-ng-c4179726290="" class="project-thumbnail"><img _ngcontent-ng-c4179726290="" src="images/projects/projet1.jpg" alt="Online Banking platform" jsaction="error:;"></div><div _ngcontent-ng-c4179726290="" class="project-info"><h4 _ngcontent-ng-c4179726290="">Online Banking platform</h4><div _ngcontent-ng-c4179726290="" class="project-footer"><span _ngcontent-ng-c4179726290="" class="project-price">250 DT</span><button _ngcontent-ng-c4179726290="" class="project-status">Active</button></div></div></div><div _ngcontent-ng-c4179726290="" class="project-item"><div _ngcontent-ng-c4179726290="" class="project-thumbnail"><img _ngcontent-ng-c4179726290="" src="images/projects/projet2.jpg" alt="Design Class" jsaction="error:;"></div><div _ngcontent-ng-c4179726290="" class="project-info"><h4 _ngcontent-ng-c4179726290="">Design Class</h4><div _ngcontent-ng-c4179726290="" class="project-footer"><span _ngcontent-ng-c4179726290="" class="project-price">500 DT</span><button _ngcontent-ng-c4179726290="" class="project-status">Active</button></div></div></div><div _ngcontent-ng-c4179726290="" class="project-item"><div _ngcontent-ng-c4179726290="" class="project-thumbnail"><img _ngcontent-ng-c4179726290="" src="images/projects/projet3.jpg" alt="Project Name" jsaction="error:;"></div><div _ngcontent-ng-c4179726290="" class="project-info"><h4 _ngcontent-ng-c4179726290="">Project Name</h4><div _ngcontent-ng-c4179726290="" class="project-footer"><span _ngcontent-ng-c4179726290="" class="project-price">250 DT</span><button _ngcontent-ng-c4179726290="" class="project-status">Active</button></div></div></div><!--container--></div></div></div></main></div></app-student-dashboard><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"37":"t0","46":"t1","72":"t3","76":"t4","84":"t5"},"c":{"37":[{"i":"t0","r":1,"x":4}],"46":[{"i":"t1","r":1,"t":{"8":"t2"},"c":{"8":[{"i":"t2","r":1}]}},{"i":"t1","r":1,"t":{"8":"t2"},"c":{"8":[]},"x":2}],"72":[{"i":"t3","r":1,"x":11}],"76":[{"i":"t4","r":1,"x":6}],"84":[{"i":"t5","r":1,"x":3}]}},{"c":{"0":[{"i":"c4179726290","r":1}]}}]}</script></body></html>`;