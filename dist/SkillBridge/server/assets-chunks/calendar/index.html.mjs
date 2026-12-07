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


[_nghost-ng-c1415853143], 
.dashboard-container[_ngcontent-ng-c1415853143] {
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
*[_ngcontent-ng-c1415853143] {
  box-sizing: border-box;
}
html[_ngcontent-ng-c1415853143], 
body[_ngcontent-ng-c1415853143] {
  margin: 0;
  height: 100%;
  overflow: hidden;
}
.dashboard-container[_ngcontent-ng-c1415853143] {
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
.header[_ngcontent-ng-c1415853143], 
.sidebar[_ngcontent-ng-c1415853143], 
.card[_ngcontent-ng-c1415853143] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c1415853143] {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c1415853143] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c1415853143]   i[_ngcontent-ng-c1415853143] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c1415853143] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c1415853143] {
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
.icon-button[_ngcontent-ng-c1415853143]:hover {
  background: rgba(255, 255, 255, .7);
}
.sidebar[_ngcontent-ng-c1415853143] {
  grid-row: 2;
  align-self: center;
  border-radius: 999px;
  padding: clamp(16px, 2.4vh, 24px) 0;
}
.sidebar-content[_ngcontent-ng-c1415853143] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(10px, 1.6vh, 16px);
  flex: 1;
}
.nav-item[_ngcontent-ng-c1415853143] {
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
.nav-item[_ngcontent-ng-c1415853143]:hover {
  background: rgba(255, 255, 255, .5);
}
.nav-item.active[_ngcontent-ng-c1415853143] {
  background: var(--ink);
  color: white;
}
.nav-item[_ngcontent-ng-c1415853143]   .badge[_ngcontent-ng-c1415853143] {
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
.nav-divider[_ngcontent-ng-c1415853143] {
  width: 32px;
  height: 1px;
  background: rgba(17, 24, 39, .15);
  margin: clamp(6px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c1415853143] {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(17, 24, 39, .2) transparent;
}
.main-content[_ngcontent-ng-c1415853143]::-webkit-scrollbar {
  width: 6px;
}
.main-content[_ngcontent-ng-c1415853143]::-webkit-scrollbar-thumb {
  background: rgba(17, 24, 39, .2);
  border-radius: 3px;
}
.calendar-content[_ngcontent-ng-c1415853143] {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.8vh, 28px);
  padding-bottom: clamp(20px, 2.8vh, 28px);
}
.calendar-header[_ngcontent-ng-c1415853143] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.calendar-controls[_ngcontent-ng-c1415853143] {
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.6vw, 20px);
}
.nav-button[_ngcontent-ng-c1415853143] {
  width: clamp(36px, 4vw, 44px);
  height: clamp(36px, 4vw, 44px);
  border: none;
  background: rgba(255, 255, 255, .8);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(18px, 2.2vw, 24px);
  color: var(--ink);
  transition: all 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .08);
}
.nav-button[_ngcontent-ng-c1415853143]:hover {
  background: white;
  transform: scale(1.05);
}
.month-title[_ngcontent-ng-c1415853143] {
  font-size: clamp(22px, 2.8vw, 32px);
  font-weight: 600;
  color: var(--ink);
  margin: 0;
  min-width: 200px;
  text-align: center;
}
.view-toggle[_ngcontent-ng-c1415853143] {
  display: flex;
  background: rgba(255, 255, 255, .8);
  border-radius: 14px;
  padding: 4px;
  gap: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .08);
}
.view-button[_ngcontent-ng-c1415853143] {
  padding: clamp(8px, 1.2vh, 12px) clamp(16px, 2vw, 24px);
  border: none;
  background: transparent;
  border-radius: 10px;
  cursor: pointer;
  font-size: clamp(13px, 1.6vw, 15px);
  font-weight: 500;
  color: var(--ink-soft);
  transition: all 0.2s;
}
.view-button[_ngcontent-ng-c1415853143]:hover {
  background: rgba(255, 255, 255, .6);
}
.view-button.active[_ngcontent-ng-c1415853143] {
  background: var(--ink);
  color: white;
}
.calendar-card[_ngcontent-ng-c1415853143] {
  padding: clamp(20px, 2.8vw, 32px);
  border-radius: 24px;
}
.calendar-grid-header[_ngcontent-ng-c1415853143] {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: clamp(8px, 1.2vw, 12px);
  margin-bottom: clamp(12px, 1.8vh, 18px);
  padding-bottom: clamp(12px, 1.8vh, 18px);
  border-bottom: 1px solid rgba(17, 24, 39, .1);
}
.day-label[_ngcontent-ng-c1415853143] {
  text-align: center;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 600;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.calendar-grid[_ngcontent-ng-c1415853143] {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: clamp(8px, 1.2vw, 12px);
}
.calendar-day[_ngcontent-ng-c1415853143] {
  aspect-ratio: 1;
  background: rgba(255, 255, 255, .5);
  border-radius: 14px;
  padding: clamp(8px, 1.2vw, 12px);
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: clamp(80px, 10vh, 110px);
}
.calendar-day[_ngcontent-ng-c1415853143]:hover {
  background: rgba(255, 255, 255, .85);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, .1);
}
.calendar-day.other-month[_ngcontent-ng-c1415853143] {
  opacity: 0.4;
}
.day-number[_ngcontent-ng-c1415853143] {
  font-size: clamp(13px, 1.6vw, 15px);
  font-weight: 500;
  color: var(--ink);
  margin-bottom: clamp(4px, 0.6vh, 6px);
}
.day-events[_ngcontent-ng-c1415853143] {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.event-badge[_ngcontent-ng-c1415853143] {
  padding: clamp(4px, 0.6vh, 6px) clamp(6px, 0.8vw, 8px);
  border-radius: 6px;
  font-size: clamp(10px, 1.2vw, 11px);
  font-weight: 500;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 1024px) {
  .calendar-header[_ngcontent-ng-c1415853143] {
    flex-direction: column;
    align-items: stretch;
  }
  .calendar-controls[_ngcontent-ng-c1415853143] {
    justify-content: center;
  }
  .month-title[_ngcontent-ng-c1415853143] {
    min-width: auto;
  }
}
@media (max-width: 768px) {
  .dashboard-container[_ngcontent-ng-c1415853143] {
    grid-template-columns: clamp(56px, 10vw, 70px) minmax(0, 1fr);
    padding: clamp(10px, 2vh, 14px);
    gap: clamp(10px, 2vh, 14px);
  }
  .logo[_ngcontent-ng-c1415853143]   span[_ngcontent-ng-c1415853143] {
    display: none;
  }
  .calendar-grid[_ngcontent-ng-c1415853143] {
    gap: 6px;
  }
  .calendar-day[_ngcontent-ng-c1415853143] {
    min-height: 70px;
  }
  .event-badge[_ngcontent-ng-c1415853143] {
    font-size: 9px;
    padding: 3px 5px;
  }
}
/*# sourceMappingURL=/calendar.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],[]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-calendar _nghost-ng-c1415853143="" ngh="0"><div _ngcontent-ng-c1415853143="" class="dashboard-container"><header _ngcontent-ng-c1415853143="" class="header"><div _ngcontent-ng-c1415853143="" class="logo"><i _ngcontent-ng-c1415853143="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c1415853143="">SkillBridge.TN</span></div><div _ngcontent-ng-c1415853143="" class="header-actions"><button _ngcontent-ng-c1415853143="" class="icon-button"><i _ngcontent-ng-c1415853143="" class="ph ph-bell"></i></button><button _ngcontent-ng-c1415853143="" class="icon-button"><i _ngcontent-ng-c1415853143="" class="ph ph-moon"></i></button><button _ngcontent-ng-c1415853143="" class="icon-button"><i _ngcontent-ng-c1415853143="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c1415853143="" class="sidebar"><div _ngcontent-ng-c1415853143="" class="sidebar-content"><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-house"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-folder"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-chats"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c1415853143="" class="nav-divider"></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-gear"></i></div><div _ngcontent-ng-c1415853143="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c1415853143="" class="main-content"><div _ngcontent-ng-c1415853143="" class="calendar-content"><div _ngcontent-ng-c1415853143="" class="calendar-header"><div _ngcontent-ng-c1415853143="" class="calendar-controls"><button _ngcontent-ng-c1415853143="" class="nav-button" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-caret-left"></i></button><h2 _ngcontent-ng-c1415853143="" class="month-title">November 2026</h2><button _ngcontent-ng-c1415853143="" class="nav-button" jsaction="click:;"><i _ngcontent-ng-c1415853143="" class="ph ph-caret-right"></i></button></div><div _ngcontent-ng-c1415853143="" class="view-toggle"><button _ngcontent-ng-c1415853143="" class="view-button active" jsaction="click:;"> Month </button><button _ngcontent-ng-c1415853143="" class="view-button" jsaction="click:;"> Week </button><button _ngcontent-ng-c1415853143="" class="view-button" jsaction="click:;"> Day </button></div></div><div _ngcontent-ng-c1415853143="" class="card calendar-card"><div _ngcontent-ng-c1415853143="" class="calendar-grid-header"><div _ngcontent-ng-c1415853143="" class="day-label">Sun</div><div _ngcontent-ng-c1415853143="" class="day-label">Mon</div><div _ngcontent-ng-c1415853143="" class="day-label">Tue</div><div _ngcontent-ng-c1415853143="" class="day-label">Wed</div><div _ngcontent-ng-c1415853143="" class="day-label">Thu</div><div _ngcontent-ng-c1415853143="" class="day-label">Fri</div><div _ngcontent-ng-c1415853143="" class="day-label">Sat</div><!--container--></div><div _ngcontent-ng-c1415853143="" class="calendar-grid"><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">1</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">2</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">3</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">4</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">5</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">6</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">7</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">8</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">9</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">10</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">11</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">12</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">13</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">14</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">15</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">16</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">17</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">18</span><div _ngcontent-ng-c1415853143="" class="day-events"><div _ngcontent-ng-c1415853143="" class="event-badge" style="background-color: #374151;"> Project Deadline </div><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">19</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">20</span><div _ngcontent-ng-c1415853143="" class="day-events"><div _ngcontent-ng-c1415853143="" class="event-badge" style="background-color: #D1D5DB;"> Delivery </div><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">21</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">22</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">23</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">24</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">25</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">26</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">27</span><div _ngcontent-ng-c1415853143="" class="day-events"><div _ngcontent-ng-c1415853143="" class="event-badge" style="background-color: #D1D5DB;"> Meeting </div><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">28</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">29</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day"><span _ngcontent-ng-c1415853143="" class="day-number">30</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">1</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">2</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">3</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">4</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">5</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">6</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">7</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">8</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">9</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">10</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">11</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><div _ngcontent-ng-c1415853143="" class="calendar-day other-month"><span _ngcontent-ng-c1415853143="" class="day-number">12</span><div _ngcontent-ng-c1415853143="" class="day-events"><!--container--></div></div><!--container--></div></div></div></main></div></app-calendar><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"53":"t0","55":"t1"},"c":{"53":[{"i":"t0","r":1,"x":7}],"55":[{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[]},"x":17},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[{"i":"t2","r":1}]}},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[]}},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[{"i":"t2","r":1}]}},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[]},"x":6},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[{"i":"t2","r":1}]}},{"i":"t1","r":1,"t":{"4":"t2"},"c":{"4":[]},"x":15}]}},{"c":{"0":[{"i":"c1415853143","r":1}]}}]}</script></body></html>`;