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


[_nghost-ng-c2684561225], 
.projects-container[_ngcontent-ng-c2684561225] {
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
*[_ngcontent-ng-c2684561225] {
  box-sizing: border-box;
}
.projects-container[_ngcontent-ng-c2684561225] {
  min-height: 100vh;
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
  overflow: auto;
}
.header[_ngcontent-ng-c2684561225], 
.sidebar[_ngcontent-ng-c2684561225], 
.project-card[_ngcontent-ng-c2684561225] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c2684561225] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c2684561225] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c2684561225] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c2684561225] {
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
.icon-button[_ngcontent-ng-c2684561225]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c2684561225] {
  grid-row: 2;
  align-self: start;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
  position: sticky;
  top: clamp(14px, 3vh, 28px);
}
.sidebar-content[_ngcontent-ng-c2684561225] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c2684561225] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c2684561225]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c2684561225] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c2684561225] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c2684561225] {
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 32px);
}
.page-header[_ngcontent-ng-c2684561225] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.page-title[_ngcontent-ng-c2684561225]   h1[_ngcontent-ng-c2684561225] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 600;
  color: var(--ink);
}
.page-title[_ngcontent-ng-c2684561225]   .count[_ngcontent-ng-c2684561225] {
  color: var(--amber);
  font-weight: 500;
}
.add-project-button[_ngcontent-ng-c2684561225] {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  background:
    linear-gradient(
      145deg,
      var(--ink),
      var(--ink-soft));
  color: #FFFFFF;
  font-family: "Inter", sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.3);
}
.add-project-button[_ngcontent-ng-c2684561225]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(17, 24, 39, 0.4);
  background:
    linear-gradient(
      145deg,
      var(--ink-soft),
      var(--ink));
}
.add-project-button[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  font-size: 20px;
}
.projects-grid[_ngcontent-ng-c2684561225] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: clamp(20px, 2.5vw, 32px);
  padding-bottom: clamp(20px, 3vh, 32px);
}
.project-card[_ngcontent-ng-c2684561225] {
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
}
.project-card[_ngcontent-ng-c2684561225]::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(253, 185, 19, 0.1),
      transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
  border-radius: 16px;
  z-index: 1;
}
.project-card[_ngcontent-ng-c2684561225]:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .18),
    0 8px 16px rgba(60, 50, 20, .10),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.project-card[_ngcontent-ng-c2684561225]:hover::before {
  opacity: 1;
}
.project-image[_ngcontent-ng-c2684561225] {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #F3F4F6;
  z-index: 2;
}
.project-image[_ngcontent-ng-c2684561225]   img[_ngcontent-ng-c2684561225] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-image[_ngcontent-ng-c2684561225]   img[_ngcontent-ng-c2684561225] {
  transform: scale(1.1) rotate(1deg);
}
.image-overlay[_ngcontent-ng-c2684561225] {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to bottom,
      transparent 50%,
      rgba(17, 24, 39, 0.5));
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: 1;
}
.project-card[_ngcontent-ng-c2684561225]:hover   .image-overlay[_ngcontent-ng-c2684561225] {
  opacity: 1;
}
.project-info[_ngcontent-ng-c2684561225] {
  padding: clamp(16px, 2.2vh, 24px);
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1.8vh, 18px);
  flex: 1;
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-info[_ngcontent-ng-c2684561225] {
  padding-top: clamp(20px, 2.6vh, 28px);
}
.project-header[_ngcontent-ng-c2684561225] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.project-name[_ngcontent-ng-c2684561225] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(18px, 2.4vh, 22px);
  font-weight: 600;
  color: var(--ink);
  transition: color 0.3s ease;
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-name[_ngcontent-ng-c2684561225] {
  color: var(--amber);
}
.project-rating[_ngcontent-ng-c2684561225] {
  display: flex;
  gap: 4px;
}
.project-rating[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  font-size: 16px;
  color: var(--amber);
  transition: transform 0.3s ease;
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-rating[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  transform: scale(1.1);
}
.project-footer[_ngcontent-ng-c2684561225] {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: auto;
}
.project-price-status[_ngcontent-ng-c2684561225] {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.project-price[_ngcontent-ng-c2684561225] {
  font-family: "Oswald", sans-serif;
  font-size: clamp(22px, 3vh, 28px);
  font-weight: 700;
  color: var(--ink);
  transition: transform 0.3s ease;
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-price[_ngcontent-ng-c2684561225] {
  transform: scale(1.05);
}
.project-status[_ngcontent-ng-c2684561225] {
  padding: 6px 16px;
  border-radius: 8px;
  background: var(--lime);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s ease;
}
.project-status.sold[_ngcontent-ng-c2684561225] {
  background: rgba(107, 114, 128, 0.2);
  color: var(--ink-soft);
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-status[_ngcontent-ng-c2684561225] {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(221, 224, 90, 0.4);
}
.project-card[_ngcontent-ng-c2684561225]:hover   .project-status.sold[_ngcontent-ng-c2684561225] {
  box-shadow: 0 4px 12px rgba(107, 114, 128, 0.2);
}
.project-actions[_ngcontent-ng-c2684561225] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  position: relative;
  z-index: 2;
}
.action-button[_ngcontent-ng-c2684561225] {
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  position: relative;
  overflow: hidden;
}
.action-button[_ngcontent-ng-c2684561225]::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.3),
      transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.action-button[_ngcontent-ng-c2684561225]:hover::before {
  opacity: 1;
}
.view-button[_ngcontent-ng-c2684561225] {
  background: rgba(221, 224, 90, 0.2);
  color: var(--ink);
  border: 1.5px solid var(--lime);
}
.view-button[_ngcontent-ng-c2684561225]:hover {
  background: var(--lime);
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 6px 16px rgba(221, 224, 90, 0.4);
}
.edit-button[_ngcontent-ng-c2684561225] {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--ink);
}
.edit-button[_ngcontent-ng-c2684561225]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 6px 16px rgba(17, 24, 39, 0.3);
}
.edit-button[_ngcontent-ng-c2684561225]   i[_ngcontent-ng-c2684561225] {
  font-size: 16px;
  transition: transform 0.3s ease;
}
.edit-button[_ngcontent-ng-c2684561225]:hover   i[_ngcontent-ng-c2684561225] {
  transform: rotate(15deg);
}
@media (max-width: 1200px) {
  .projects-grid[_ngcontent-ng-c2684561225] {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }
}
@media (max-width: 900px) {
  .projects-container[_ngcontent-ng-c2684561225] {
    grid-template-columns: 70px minmax(0, 1fr);
  }
  .projects-grid[_ngcontent-ng-c2684561225] {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}
@media (max-width: 640px) {
  .projects-grid[_ngcontent-ng-c2684561225] {
    grid-template-columns: 1fr;
  }
  .page-header[_ngcontent-ng-c2684561225] {
    flex-direction: column;
    align-items: stretch;
  }
  .add-project-button[_ngcontent-ng-c2684561225] {
    width: 100%;
    justify-content: center;
  }
}
/*# sourceMappingURL=/my-projects.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],["error"]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-my-projects _nghost-ng-c2684561225="" ngh="0"><div _ngcontent-ng-c2684561225="" class="projects-container"><header _ngcontent-ng-c2684561225="" class="header"><div _ngcontent-ng-c2684561225="" class="logo"><i _ngcontent-ng-c2684561225="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c2684561225="">SkillBridge.TN</span></div><div _ngcontent-ng-c2684561225="" class="header-actions"><button _ngcontent-ng-c2684561225="" class="icon-button"><i _ngcontent-ng-c2684561225="" class="ph ph-bell"></i></button><button _ngcontent-ng-c2684561225="" class="icon-button"><i _ngcontent-ng-c2684561225="" class="ph ph-moon"></i></button><button _ngcontent-ng-c2684561225="" class="icon-button"><i _ngcontent-ng-c2684561225="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c2684561225="" class="sidebar"><div _ngcontent-ng-c2684561225="" class="sidebar-content"><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-house"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-folder"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-chats"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c2684561225="" class="nav-divider"></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-gear"></i></div><div _ngcontent-ng-c2684561225="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c2684561225="" class="main-content"><div _ngcontent-ng-c2684561225="" class="page-header"><div _ngcontent-ng-c2684561225="" class="page-title"><h1 _ngcontent-ng-c2684561225="">My Projects <span _ngcontent-ng-c2684561225="" class="count">(8)</span></h1></div><button _ngcontent-ng-c2684561225="" class="add-project-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-plus"></i><span _ngcontent-ng-c2684561225="">Add New Project</span></button></div><div _ngcontent-ng-c2684561225="" class="projects-grid"><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet1.jpg" alt="Online Banking platform" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Online Banking platform</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">250 DT</span><span _ngcontent-ng-c2684561225="" class="project-status sold"> Sold </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet2.jpg" alt="Design Class" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Design Class</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">180 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet3.jpg" alt="E-commerce Platform" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">E-commerce Platform</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">300 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet1.jpg" alt="Mobile App Design" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Mobile App Design</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">200 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet2.jpg" alt="Portfolio Website" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Portfolio Website</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">150 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet3.jpg" alt="Social Media Dashboard" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Social Media Dashboard</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">220 DT</span><span _ngcontent-ng-c2684561225="" class="project-status sold"> Sold </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet1.jpg" alt="Booking System" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">Booking System</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">280 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><div _ngcontent-ng-c2684561225="" class="project-card"><div _ngcontent-ng-c2684561225="" class="project-image"><img _ngcontent-ng-c2684561225="" src="images/projects/projet2.jpg" alt="CRM Dashboard" jsaction="error:;"><div _ngcontent-ng-c2684561225="" class="image-overlay"></div></div><div _ngcontent-ng-c2684561225="" class="project-info"><div _ngcontent-ng-c2684561225="" class="project-header"><h3 _ngcontent-ng-c2684561225="" class="project-name">CRM Dashboard</h3><div _ngcontent-ng-c2684561225="" class="project-rating"><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><i _ngcontent-ng-c2684561225="" class="ph ph-star-fill"></i><!--container--></div></div><div _ngcontent-ng-c2684561225="" class="project-footer"><div _ngcontent-ng-c2684561225="" class="project-price-status"><span _ngcontent-ng-c2684561225="" class="project-price">320 DT</span><span _ngcontent-ng-c2684561225="" class="project-status"> Active </span></div><div _ngcontent-ng-c2684561225="" class="project-actions"><button _ngcontent-ng-c2684561225="" class="action-button view-button" jsaction="click:;"> View </button><button _ngcontent-ng-c2684561225="" class="action-button edit-button" jsaction="click:;"><i _ngcontent-ng-c2684561225="" class="ph ph-pencil-simple"></i> Edit </button></div></div></div></div><!--container--></div></main></div></app-my-projects><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"46":"t0"},"c":{"46":[{"i":"t0","r":1,"t":{"9":"t1"},"c":{"9":[{"i":"t1","r":1,"x":5}]},"x":8}]}},{"c":{"0":[{"i":"c2684561225","r":1}]}}]}</script></body></html>`;