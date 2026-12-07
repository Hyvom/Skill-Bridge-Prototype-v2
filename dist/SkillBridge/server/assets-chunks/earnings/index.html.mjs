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


[_nghost-ng-c502671139], 
.dashboard-container[_ngcontent-ng-c502671139] {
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
*[_ngcontent-ng-c502671139] {
  box-sizing: border-box;
}
html[_ngcontent-ng-c502671139], 
body[_ngcontent-ng-c502671139] {
  margin: 0;
  height: 100%;
  overflow: hidden;
}
.dashboard-container[_ngcontent-ng-c502671139] {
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
.header[_ngcontent-ng-c502671139], 
.sidebar[_ngcontent-ng-c502671139], 
.stat-card[_ngcontent-ng-c502671139], 
.card[_ngcontent-ng-c502671139] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c502671139] {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c502671139] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c502671139]   i[_ngcontent-ng-c502671139] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c502671139] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c502671139] {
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
  font-size: 26px;
}
.icon-button[_ngcontent-ng-c502671139]:hover {
  background: rgba(255, 255, 255, .7);
}
.sidebar[_ngcontent-ng-c502671139] {
  grid-row: 2;
  align-self: center;
  border-radius: 999px;
  padding: clamp(16px, 2.4vh, 24px) 0;
}
.sidebar-content[_ngcontent-ng-c502671139] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(10px, 1.6vh, 16px);
  flex: 1;
}
.nav-item[_ngcontent-ng-c502671139] {
  position: relative;
  width: clamp(44px, 5.6vw, 56px);
  height: clamp(44px, 5.6vw, 56px);
  border-radius: clamp(12px, 1.6vw, 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(22px, 2.8vw, 28px);
  cursor: pointer;
  transition: all 0.2s;
  color: var(--ink-soft);
}
.nav-item[_ngcontent-ng-c502671139]:hover {
  background: rgba(255, 255, 255, .5);
}
.nav-item.active[_ngcontent-ng-c502671139] {
  background: var(--ink);
  color: white;
}
.nav-item[_ngcontent-ng-c502671139]   .badge[_ngcontent-ng-c502671139] {
  position: absolute;
  top: 6px;
  right: 6px;
  background: #EF4444;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}
.nav-divider[_ngcontent-ng-c502671139] {
  width: 32px;
  height: 1px;
  background: rgba(17, 24, 39, .15);
  margin: clamp(6px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c502671139] {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(17, 24, 39, .2) transparent;
}
.main-content[_ngcontent-ng-c502671139]::-webkit-scrollbar {
  width: 6px;
}
.main-content[_ngcontent-ng-c502671139]::-webkit-scrollbar-thumb {
  background: rgba(17, 24, 39, .2);
  border-radius: 3px;
}
.earnings-content[_ngcontent-ng-c502671139] {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.8vh, 28px);
  padding-bottom: clamp(20px, 2.8vh, 28px);
}
.page-header[_ngcontent-ng-c502671139] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.page-title[_ngcontent-ng-c502671139] {
  font-size: clamp(28px, 3.6vw, 40px);
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}
.period-selector[_ngcontent-ng-c502671139] {
  display: flex;
}
.period-button[_ngcontent-ng-c502671139] {
  display: flex;
  align-items: center;
  gap: clamp(8px, 1vw, 10px);
  padding: clamp(10px, 1.4vh, 14px) clamp(16px, 2vw, 20px);
  border: none;
  background: rgba(255, 255, 255, .8);
  border-radius: 12px;
  cursor: pointer;
  font-size: clamp(13px, 1.6vw, 15px);
  font-weight: 500;
  color: var(--ink-soft);
  transition: all 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .08);
}
.period-button[_ngcontent-ng-c502671139]:hover {
  background: white;
  transform: translateY(-1px);
}
.period-button[_ngcontent-ng-c502671139]   i[_ngcontent-ng-c502671139] {
  font-size: clamp(16px, 2vw, 18px);
}
.stats-grid[_ngcontent-ng-c502671139] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(clamp(220px, 28vw, 280px), 1fr));
  gap: clamp(16px, 2.2vw, 24px);
}
.stat-card[_ngcontent-ng-c502671139] {
  padding: clamp(20px, 2.8vw, 28px);
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 20px);
  border-radius: 24px;
}
.stat-icon[_ngcontent-ng-c502671139] {
  width: clamp(50px, 6.4vw, 64px);
  height: clamp(50px, 6.4vw, 64px);
  background: rgba(255, 255, 255, .7);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(24px, 3vw, 30px);
  color: var(--ink);
}
.stat-content[_ngcontent-ng-c502671139] {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 0.6vh, 6px);
}
.stat-label[_ngcontent-ng-c502671139] {
  font-size: clamp(12px, 1.5vw, 14px);
  color: var(--ink-soft);
  font-weight: 500;
}
.stat-value[_ngcontent-ng-c502671139] {
  font-size: clamp(24px, 3.2vw, 32px);
  font-weight: 600;
  color: var(--ink);
}
.stat-value-large[_ngcontent-ng-c502671139] {
  font-size: clamp(32px, 4.2vw, 42px);
  font-weight: 600;
  color: var(--ink);
}
.stat-change[_ngcontent-ng-c502671139] {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 600;
}
.stat-change.positive[_ngcontent-ng-c502671139] {
  color: #10B981;
}
.stat-change[_ngcontent-ng-c502671139]   i[_ngcontent-ng-c502671139] {
  font-size: clamp(14px, 1.8vw, 16px);
}
.content-grid[_ngcontent-ng-c502671139] {
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: clamp(20px, 2.8vw, 28px);
}
.card[_ngcontent-ng-c502671139] {
  padding: clamp(20px, 2.8vw, 28px);
  display: flex;
  flex-direction: column;
  border-radius: 24px;
}
.card-header[_ngcontent-ng-c502671139] {
  margin-bottom: clamp(20px, 2.8vh, 28px);
}
.card-header[_ngcontent-ng-c502671139]   h3[_ngcontent-ng-c502671139] {
  font-size: clamp(18px, 2.4vw, 22px);
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}
.chart-container[_ngcontent-ng-c502671139] {
  flex: 1;
}
.chart[_ngcontent-ng-c502671139] {
  position: relative;
  height: 100%;
  min-height: clamp(280px, 36vh, 360px);
  display: flex;
  flex-direction: column;
}
.chart-y-axis[_ngcontent-ng-c502671139] {
  position: absolute;
  left: 0;
  top: 0;
  bottom: clamp(24px, 3.2vh, 32px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: clamp(11px, 1.4vw, 13px);
  color: var(--ink-soft);
  padding-right: clamp(10px, 1.4vw, 14px);
}
.chart-area[_ngcontent-ng-c502671139] {
  position: relative;
  flex: 1;
  margin-left: clamp(32px, 4.2vw, 42px);
  margin-bottom: clamp(8px, 1.2vh, 12px);
}
.grid-line[_ngcontent-ng-c502671139] {
  position: absolute;
  width: 100%;
  height: 1px;
  background: rgba(17, 24, 39, .08);
  left: 0;
}
.grid-line[_ngcontent-ng-c502671139]:nth-child(1) {
  top: 0;
}
.grid-line[_ngcontent-ng-c502671139]:nth-child(2) {
  top: 33.33%;
}
.grid-line[_ngcontent-ng-c502671139]:nth-child(3) {
  top: 66.66%;
}
.grid-line[_ngcontent-ng-c502671139]:nth-child(4) {
  top: 100%;
}
.plot[_ngcontent-ng-c502671139] {
  position: absolute;
  inset: 0;
}
.chart-svg[_ngcontent-ng-c502671139] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.chart-svg[_ngcontent-ng-c502671139]   polyline[_ngcontent-ng-c502671139] {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.dot[_ngcontent-ng-c502671139] {
  position: absolute;
  width: clamp(8px, 1.1vw, 11px);
  height: clamp(8px, 1.1vw, 11px);
  background: var(--ink);
  border: 2px solid white;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.current-value[_ngcontent-ng-c502671139] {
  position: absolute;
  right: 0;
  top: 0;
  background: var(--ink);
  color: white;
  padding: clamp(6px, 0.9vh, 9px) clamp(10px, 1.4vw, 14px);
  border-radius: 10px;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 600;
  transform: translateY(-50%);
}
.chart-x-axis[_ngcontent-ng-c502671139] {
  display: flex;
  justify-content: space-between;
  margin-left: clamp(32px, 4.2vw, 42px);
  padding-top: clamp(12px, 1.6vh, 16px);
  font-size: clamp(11px, 1.4vw, 13px);
  color: var(--ink-soft);
}
.transactions-list[_ngcontent-ng-c502671139] {
  display: flex;
  flex-direction: column;
  gap: clamp(14px, 2vh, 18px);
}
.transaction-item[_ngcontent-ng-c502671139] {
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.6vw, 16px);
  padding: clamp(14px, 2vh, 18px);
  background: rgba(255, 255, 255, .5);
  border-radius: 14px;
  transition: all 0.2s;
}
.transaction-item[_ngcontent-ng-c502671139]:hover {
  background: rgba(255, 255, 255, .85);
  transform: translateX(4px);
}
.transaction-icon[_ngcontent-ng-c502671139] {
  width: clamp(42px, 5.4vw, 54px);
  height: clamp(42px, 5.4vw, 54px);
  background: #E5E7EB;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(20px, 2.6vw, 24px);
  color: var(--ink-soft);
}
.transaction-details[_ngcontent-ng-c502671139] {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(2px, 0.4vh, 4px);
}
.transaction-name[_ngcontent-ng-c502671139] {
  font-size: clamp(14px, 1.8vw, 16px);
  font-weight: 600;
  color: var(--ink);
}
.transaction-date[_ngcontent-ng-c502671139] {
  font-size: clamp(12px, 1.5vw, 13px);
  color: var(--ink-soft);
}
.transaction-amount[_ngcontent-ng-c502671139] {
  font-size: clamp(15px, 2vw, 17px);
  font-weight: 600;
  color: var(--ink);
}
@media (max-width: 1024px) {
  .content-grid[_ngcontent-ng-c502671139] {
    grid-template-columns: 1fr;
  }
  .page-header[_ngcontent-ng-c502671139] {
    flex-direction: column;
    align-items: flex-start;
  }
}
@media (max-width: 768px) {
  .dashboard-container[_ngcontent-ng-c502671139] {
    grid-template-columns: clamp(56px, 10vw, 70px) minmax(0, 1fr);
    padding: clamp(10px, 2vh, 14px);
    gap: clamp(10px, 2vh, 14px);
  }
  .logo[_ngcontent-ng-c502671139]   span[_ngcontent-ng-c502671139] {
    display: none;
  }
  .stats-grid[_ngcontent-ng-c502671139] {
    grid-template-columns: 1fr;
  }
}
/*# sourceMappingURL=/earnings.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],[]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-earnings _nghost-ng-c502671139="" ngh="0"><div _ngcontent-ng-c502671139="" class="dashboard-container"><header _ngcontent-ng-c502671139="" class="header"><div _ngcontent-ng-c502671139="" class="logo"><i _ngcontent-ng-c502671139="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c502671139="">SkillBridge.TN</span></div><div _ngcontent-ng-c502671139="" class="header-actions"><button _ngcontent-ng-c502671139="" class="icon-button"><i _ngcontent-ng-c502671139="" class="ph ph-bell"></i></button><button _ngcontent-ng-c502671139="" class="icon-button"><i _ngcontent-ng-c502671139="" class="ph ph-moon"></i></button><button _ngcontent-ng-c502671139="" class="icon-button"><i _ngcontent-ng-c502671139="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c502671139="" class="sidebar"><div _ngcontent-ng-c502671139="" class="sidebar-content"><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-house"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-folder"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-chats"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c502671139="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c502671139="" class="nav-divider"></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-gear"></i></div><div _ngcontent-ng-c502671139="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c502671139="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c502671139="" class="main-content"><div _ngcontent-ng-c502671139="" class="earnings-content"><div _ngcontent-ng-c502671139="" class="page-header"><h1 _ngcontent-ng-c502671139="" class="page-title">Earnings</h1><div _ngcontent-ng-c502671139="" class="period-selector"><button _ngcontent-ng-c502671139="" class="period-button"><i _ngcontent-ng-c502671139="" class="ph ph-caret-down"></i> Last 6 Months </button></div></div><div _ngcontent-ng-c502671139="" class="stats-grid"><div _ngcontent-ng-c502671139="" class="stat-card"><div _ngcontent-ng-c502671139="" class="stat-icon"><i _ngcontent-ng-c502671139="" class="ph ph-wallet"></i></div><div _ngcontent-ng-c502671139="" class="stat-content"><div _ngcontent-ng-c502671139="" class="stat-label">Total Earnings</div><div _ngcontent-ng-c502671139="" class="stat-value">750 DT</div><div _ngcontent-ng-c502671139="" class="stat-change positive"><i _ngcontent-ng-c502671139="" class="ph ph-arrow-up"></i> 42% </div></div></div><div _ngcontent-ng-c502671139="" class="stat-card"><div _ngcontent-ng-c502671139="" class="stat-icon"><i _ngcontent-ng-c502671139="" class="ph ph-check-circle"></i></div><div _ngcontent-ng-c502671139="" class="stat-content"><div _ngcontent-ng-c502671139="" class="stat-label">Completed Orders</div><div _ngcontent-ng-c502671139="" class="stat-value-large">05</div></div></div><div _ngcontent-ng-c502671139="" class="stat-card"><div _ngcontent-ng-c502671139="" class="stat-icon"><i _ngcontent-ng-c502671139="" class="ph ph-clock"></i></div><div _ngcontent-ng-c502671139="" class="stat-content"><div _ngcontent-ng-c502671139="" class="stat-label">Pending Orders</div><div _ngcontent-ng-c502671139="" class="stat-value-large">02</div></div></div></div><div _ngcontent-ng-c502671139="" class="content-grid"><div _ngcontent-ng-c502671139="" class="card chart-card"><div _ngcontent-ng-c502671139="" class="card-header"><h3 _ngcontent-ng-c502671139="">Earnings Overview</h3></div><div _ngcontent-ng-c502671139="" class="chart-container"><div _ngcontent-ng-c502671139="" class="chart"><div _ngcontent-ng-c502671139="" class="chart-y-axis"><span _ngcontent-ng-c502671139="">750</span><span _ngcontent-ng-c502671139="">500</span><span _ngcontent-ng-c502671139="">250</span><span _ngcontent-ng-c502671139="">0</span></div><div _ngcontent-ng-c502671139="" class="chart-area"><div _ngcontent-ng-c502671139="" class="grid-line"></div><div _ngcontent-ng-c502671139="" class="grid-line"></div><div _ngcontent-ng-c502671139="" class="grid-line"></div><div _ngcontent-ng-c502671139="" class="grid-line"></div><div _ngcontent-ng-c502671139="" class="plot"><svg _ngcontent-ng-c502671139="" viewBox="0 0 100 100" preserveAspectRatio="none" class="chart-svg"><polyline _ngcontent-ng-c502671139="" points="0,72.5 10,63.2 20,52.8 30,46.1 40,43.5 50,34.099999999999994 60,29.700000000000003 70,35.7 80,25.900000000000006 90,23.599999999999994 100,15.299999999999997"></polyline></svg><span _ngcontent-ng-c502671139="" class="dot" style="left: 0%; top: 72.5%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 10%; top: 63.2%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 20%; top: 52.8%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 30%; top: 46.1%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 40%; top: 43.5%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 50%; top: 34.099999999999994%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 60%; top: 29.700000000000003%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 70%; top: 35.7%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 80%; top: 25.900000000000006%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 90%; top: 23.599999999999994%;"></span><span _ngcontent-ng-c502671139="" class="dot" style="left: 100%; top: 15.299999999999997%;"></span><!--container--><span _ngcontent-ng-c502671139="" class="current-value">750 DT</span></div></div><div _ngcontent-ng-c502671139="" class="chart-x-axis"><span _ngcontent-ng-c502671139="">Jun</span><span _ngcontent-ng-c502671139="">Jul</span><span _ngcontent-ng-c502671139="">Aug</span><span _ngcontent-ng-c502671139="">Sep</span><span _ngcontent-ng-c502671139="">Oct</span><span _ngcontent-ng-c502671139="">Nov</span><!--container--></div></div></div></div><div _ngcontent-ng-c502671139="" class="card transactions-card"><div _ngcontent-ng-c502671139="" class="card-header"><h3 _ngcontent-ng-c502671139="">Recent Transactions</h3></div><div _ngcontent-ng-c502671139="" class="transactions-list"><div _ngcontent-ng-c502671139="" class="transaction-item"><div _ngcontent-ng-c502671139="" class="transaction-icon"><i _ngcontent-ng-c502671139="" class="ph ph-image"></i></div><div _ngcontent-ng-c502671139="" class="transaction-details"><div _ngcontent-ng-c502671139="" class="transaction-name">Project Name</div><div _ngcontent-ng-c502671139="" class="transaction-date">Jun 28, 2026</div></div><div _ngcontent-ng-c502671139="" class="transaction-amount">+40 DT</div></div><div _ngcontent-ng-c502671139="" class="transaction-item"><div _ngcontent-ng-c502671139="" class="transaction-icon"><i _ngcontent-ng-c502671139="" class="ph ph-image"></i></div><div _ngcontent-ng-c502671139="" class="transaction-details"><div _ngcontent-ng-c502671139="" class="transaction-name">Project Name</div><div _ngcontent-ng-c502671139="" class="transaction-date">Jul 1, 2026</div></div><div _ngcontent-ng-c502671139="" class="transaction-amount">+80 DT</div></div><div _ngcontent-ng-c502671139="" class="transaction-item"><div _ngcontent-ng-c502671139="" class="transaction-icon"><i _ngcontent-ng-c502671139="" class="ph ph-image"></i></div><div _ngcontent-ng-c502671139="" class="transaction-details"><div _ngcontent-ng-c502671139="" class="transaction-name">Project Name</div><div _ngcontent-ng-c502671139="" class="transaction-date">Sep 19, 2026</div></div><div _ngcontent-ng-c502671139="" class="transaction-amount">+150 DT</div></div><div _ngcontent-ng-c502671139="" class="transaction-item"><div _ngcontent-ng-c502671139="" class="transaction-icon"><i _ngcontent-ng-c502671139="" class="ph ph-image"></i></div><div _ngcontent-ng-c502671139="" class="transaction-details"><div _ngcontent-ng-c502671139="" class="transaction-name">Project Name</div><div _ngcontent-ng-c502671139="" class="transaction-date">Oct 28, 2026</div></div><div _ngcontent-ng-c502671139="" class="transaction-amount">+180 DT</div></div><!--container--></div></div></div></div></main></div></app-earnings><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"95":"t0","99":"t1","105":"t2"},"c":{"95":[{"i":"t0","r":1,"x":11}],"99":[{"i":"t1","r":1,"x":6}],"105":[{"i":"t2","r":1,"x":4}]}},{"c":{"0":[{"i":"c502671139","r":1}]}}]}</script></body></html>`;