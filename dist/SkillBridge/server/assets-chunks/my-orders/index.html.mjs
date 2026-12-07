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


[_nghost-ng-c65228574], 
.orders-container[_ngcontent-ng-c65228574] {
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
*[_ngcontent-ng-c65228574] {
  box-sizing: border-box;
}
.orders-container[_ngcontent-ng-c65228574] {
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
}
.header[_ngcontent-ng-c65228574], 
.sidebar[_ngcontent-ng-c65228574], 
.glass-card[_ngcontent-ng-c65228574] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c65228574] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c65228574] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c65228574]   i[_ngcontent-ng-c65228574] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c65228574] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c65228574] {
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
.icon-button[_ngcontent-ng-c65228574]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c65228574]   i[_ngcontent-ng-c65228574] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c65228574] {
  grid-row: 2;
  align-self: start;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
  position: sticky;
  top: clamp(14px, 3vh, 28px);
}
.sidebar-content[_ngcontent-ng-c65228574] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c65228574] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c65228574]   i[_ngcontent-ng-c65228574] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c65228574]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c65228574] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c65228574] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c65228574] {
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 32px);
  padding-bottom: clamp(20px, 3vh, 32px);
}
.page-header[_ngcontent-ng-c65228574] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.page-title[_ngcontent-ng-c65228574] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 600;
  color: var(--ink);
}
.header-controls[_ngcontent-ng-c65228574] {
  display: flex;
  gap: 16px;
  align-items: center;
}
.filter-tabs[_ngcontent-ng-c65228574] {
  display: flex;
  gap: 4px;
  padding: 6px;
  border-radius: 12px;
  margin-bottom: clamp(16px, 2vh, 24px);
}
.filter-tab[_ngcontent-ng-c65228574] {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--ink);
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.filter-tab[_ngcontent-ng-c65228574]:hover {
  background: rgba(253, 185, 19, 0.1);
}
.filter-tab.active[_ngcontent-ng-c65228574] {
  background: rgba(253, 185, 19, 0.2);
  color: var(--amber);
}
.project-list[_ngcontent-ng-c65228574] {
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2vh, 20px);
}
.project-card[_ngcontent-ng-c65228574] {
  display: flex;
  gap: 20px;
  padding: clamp(18px, 2.4vh, 24px);
  border-radius: 16px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: visible;
}
.project-card[_ngcontent-ng-c65228574]::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(253, 185, 19, 0.08),
      transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
  border-radius: 16px;
}
.project-card[_ngcontent-ng-c65228574]:hover {
  transform: translateY(-4px);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .16),
    0 8px 16px rgba(60, 50, 20, .08),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.project-card[_ngcontent-ng-c65228574]:hover::before {
  opacity: 1;
}
.project-image[_ngcontent-ng-c65228574] {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
  background: #F3F4F6;
  border: 1.5px solid rgba(17, 24, 39, 0.1);
  transition: all 0.4s ease;
}
.project-card[_ngcontent-ng-c65228574]:hover   .project-image[_ngcontent-ng-c65228574] {
  border-color: var(--amber);
  transform: scale(1.05) rotate(-2deg);
}
.project-image[_ngcontent-ng-c65228574]   img[_ngcontent-ng-c65228574] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.project-card[_ngcontent-ng-c65228574]:hover   .project-image[_ngcontent-ng-c65228574]   img[_ngcontent-ng-c65228574] {
  transform: scale(1.1);
}
.project-content[_ngcontent-ng-c65228574] {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.project-info[_ngcontent-ng-c65228574] {
  flex: 1;
}
.project-title[_ngcontent-ng-c65228574] {
  margin: 0 0 4px 0;
  font-family: "Oswald", sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--ink);
  transition: color 0.3s ease;
}
.project-card[_ngcontent-ng-c65228574]:hover   .project-title[_ngcontent-ng-c65228574] {
  color: var(--amber);
}
.project-company[_ngcontent-ng-c65228574] {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: var(--ink-soft);
}
.project-date[_ngcontent-ng-c65228574] {
  margin: 4px 0 0 0;
  font-size: 13px;
  color: var(--ink-soft);
}
.project-actions[_ngcontent-ng-c65228574] {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}
.btn[_ngcontent-ng-c65228574] {
  padding: 11px 20px;
  border: none;
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.btn-primary[_ngcontent-ng-c65228574] {
  background:
    linear-gradient(
      145deg,
      var(--ink),
      var(--ink-soft));
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.3);
}
.btn-primary[_ngcontent-ng-c65228574]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(17, 24, 39, 0.4);
}
.btn-outline[_ngcontent-ng-c65228574] {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--ink);
}
.btn-outline[_ngcontent-ng-c65228574]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
}
.btn-secondary[_ngcontent-ng-c65228574] {
  background: rgba(107, 114, 128, 0.1);
  color: var(--ink);
  border: 1.5px solid rgba(107, 114, 128, 0.3);
}
.btn-secondary[_ngcontent-ng-c65228574]:hover {
  background: rgba(107, 114, 128, 0.2);
  transform: translateY(-2px);
}
.modal-overlay[_ngcontent-ng-c65228574] {
  position: fixed;
  inset: 0;
  background: rgba(17, 24, 39, 0.7);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  z-index: 1000;
  padding: 20px;
  animation: _ngcontent-ng-c65228574_fadeIn 0.3s ease;
}
@keyframes _ngcontent-ng-c65228574_fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.modal[_ngcontent-ng-c65228574] {
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 20px;
  animation: _ngcontent-ng-c65228574_slideUp 0.3s ease;
}
@keyframes _ngcontent-ng-c65228574_slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.modal-header[_ngcontent-ng-c65228574] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(20px, 2.8vh, 28px);
  border-bottom: 1px solid rgba(17, 24, 39, 0.1);
}
.modal-header[_ngcontent-ng-c65228574]   h2[_ngcontent-ng-c65228574] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(22px, 3vh, 26px);
  font-weight: 600;
  color: var(--ink);
}
.required-label[_ngcontent-ng-c65228574] {
  font-size: 13px;
  color: var(--ink-soft);
}
.modal-content[_ngcontent-ng-c65228574] {
  padding: clamp(20px, 2.8vh, 28px);
}
.modal-footer[_ngcontent-ng-c65228574] {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: clamp(20px, 2.8vh, 28px);
  border-top: 1px solid rgba(17, 24, 39, 0.1);
}
.form-group[_ngcontent-ng-c65228574] {
  margin-bottom: 20px;
}
.form-group[_ngcontent-ng-c65228574]   label[_ngcontent-ng-c65228574] {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}
.required[_ngcontent-ng-c65228574] {
  color: #EF4444;
}
.optional[_ngcontent-ng-c65228574] {
  color: var(--ink-soft);
  font-weight: 400;
}
.form-input[_ngcontent-ng-c65228574], 
.form-textarea[_ngcontent-ng-c65228574], 
.form-select[_ngcontent-ng-c65228574] {
  width: 100%;
  padding: 12px 16px;
  border: 1.5px solid rgba(17, 24, 39, 0.15);
  border-radius: 10px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.6);
  transition: all 0.3s ease;
}
.form-input[_ngcontent-ng-c65228574]:focus, 
.form-textarea[_ngcontent-ng-c65228574]:focus, 
.form-select[_ngcontent-ng-c65228574]:focus {
  outline: none;
  border-color: var(--amber);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 0 0 3px rgba(253, 185, 19, 0.1);
}
.form-textarea[_ngcontent-ng-c65228574] {
  resize: vertical;
}
.form-select[_ngcontent-ng-c65228574] {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23111827' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}
.help-text[_ngcontent-ng-c65228574] {
  margin: 8px 0 0 0;
  font-size: 13px;
  color: var(--ink-soft);
}
.file-upload-area[_ngcontent-ng-c65228574] {
  border: 2px dashed rgba(17, 24, 39, 0.2);
  border-radius: 12px;
  padding: 32px;
  text-align: center;
  background: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
  cursor: pointer;
}
.file-upload-area[_ngcontent-ng-c65228574]:hover {
  border-color: var(--amber);
  background: rgba(253, 185, 19, 0.05);
}
.file-upload-area[_ngcontent-ng-c65228574]   i[_ngcontent-ng-c65228574] {
  font-size: 48px;
  color: var(--amber);
  display: block;
  margin-bottom: 12px;
}
.file-upload-area[_ngcontent-ng-c65228574]   p[_ngcontent-ng-c65228574] {
  margin: 8px 0;
  font-size: 14px;
  color: var(--ink);
}
.file-info[_ngcontent-ng-c65228574] {
  font-size: 13px;
  color: var(--ink-soft);
}
.upload-button[_ngcontent-ng-c65228574] {
  display: inline-block;
  margin-top: 12px;
  padding: 10px 20px;
  border: 1.5px solid var(--ink);
  border-radius: 10px;
  background: transparent;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.upload-button[_ngcontent-ng-c65228574]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
}
@media (max-width: 1400px) {
  .kanban-columns[_ngcontent-ng-c65228574] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 900px) {
  .orders-container[_ngcontent-ng-c65228574] {
    grid-template-columns: 70px minmax(0, 1fr);
  }
  .kanban-columns[_ngcontent-ng-c65228574] {
    grid-template-columns: 1fr;
  }
  .page-header[_ngcontent-ng-c65228574] {
    flex-direction: column;
    align-items: stretch;
  }
  .header-controls[_ngcontent-ng-c65228574] {
    justify-content: space-between;
  }
  .list-order-card[_ngcontent-ng-c65228574] {
    flex-direction: column;
  }
  .list-order-content[_ngcontent-ng-c65228574] {
    flex-direction: column;
    align-items: stretch;
  }
  .list-order-actions[_ngcontent-ng-c65228574] {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
/*# sourceMappingURL=/my-orders.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],[]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-my-orders _nghost-ng-c65228574="" ngh="0"><div _ngcontent-ng-c65228574="" class="orders-container"><header _ngcontent-ng-c65228574="" class="header"><div _ngcontent-ng-c65228574="" class="logo"><i _ngcontent-ng-c65228574="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c65228574="">SkillBridge.TN</span></div><div _ngcontent-ng-c65228574="" class="header-actions"><button _ngcontent-ng-c65228574="" class="icon-button"><i _ngcontent-ng-c65228574="" class="ph ph-bell"></i></button><button _ngcontent-ng-c65228574="" class="icon-button"><i _ngcontent-ng-c65228574="" class="ph ph-moon"></i></button><button _ngcontent-ng-c65228574="" class="icon-button"><i _ngcontent-ng-c65228574="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c65228574="" class="sidebar"><div _ngcontent-ng-c65228574="" class="sidebar-content"><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-house"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-folder"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-chats"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c65228574="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c65228574="" class="nav-divider"></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-gear"></i></div><div _ngcontent-ng-c65228574="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c65228574="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c65228574="" class="main-content"><div _ngcontent-ng-c65228574="" class="page-header"><h1 _ngcontent-ng-c65228574="" class="page-title">My Orders</h1></div><div _ngcontent-ng-c65228574="" class="filter-tabs glass-card"><button _ngcontent-ng-c65228574="" class="filter-tab active" jsaction="click:;"> All </button><button _ngcontent-ng-c65228574="" class="filter-tab" jsaction="click:;"> In Progress </button><button _ngcontent-ng-c65228574="" class="filter-tab" jsaction="click:;"> Completed </button></div><div _ngcontent-ng-c65228574="" class="project-list"><div _ngcontent-ng-c65228574="" class="project-card glass-card"><div _ngcontent-ng-c65228574="" class="project-image"><img _ngcontent-ng-c65228574="" src="images/projects/projet1.jpg" alt="Website Redesign"></div><div _ngcontent-ng-c65228574="" class="project-content"><div _ngcontent-ng-c65228574="" class="project-info"><h4 _ngcontent-ng-c65228574="" class="project-title">Website Redesign</h4><p _ngcontent-ng-c65228574="" class="project-company">Tech Corp</p><p _ngcontent-ng-c65228574="" class="project-date">Deadline: Nov 15, 2026</p><!--container--><!--container--></div><div _ngcontent-ng-c65228574="" class="project-actions"><span _ngcontent-ng-c65228574="" class="status-badge in-progress">In Progress</span><button _ngcontent-ng-c65228574="" class="btn btn-outline" jsaction="click:;">View Details</button></div></div></div><div _ngcontent-ng-c65228574="" class="project-card glass-card"><div _ngcontent-ng-c65228574="" class="project-image"><img _ngcontent-ng-c65228574="" src="images/projects/projet2.jpg" alt="E-commerce App"></div><div _ngcontent-ng-c65228574="" class="project-content"><div _ngcontent-ng-c65228574="" class="project-info"><h4 _ngcontent-ng-c65228574="" class="project-title">E-commerce App</h4><p _ngcontent-ng-c65228574="" class="project-company">Retail Solutions</p><!--container--><p _ngcontent-ng-c65228574="" class="project-date">Delivered: Oct 28, 2026</p><!--container--></div><div _ngcontent-ng-c65228574="" class="project-actions"><span _ngcontent-ng-c65228574="" class="status-badge completed">Completed</span><button _ngcontent-ng-c65228574="" class="btn btn-outline" jsaction="click:;">View Details</button></div></div></div><div _ngcontent-ng-c65228574="" class="project-card glass-card"><div _ngcontent-ng-c65228574="" class="project-image"><img _ngcontent-ng-c65228574="" src="images/projects/projet3.jpg" alt="Marketing Campaign"></div><div _ngcontent-ng-c65228574="" class="project-content"><div _ngcontent-ng-c65228574="" class="project-info"><h4 _ngcontent-ng-c65228574="" class="project-title">Marketing Campaign</h4><p _ngcontent-ng-c65228574="" class="project-company">Digital Agency</p><!--container--><p _ngcontent-ng-c65228574="" class="project-date">Delivered: Oct 20, 2026</p><!--container--></div><div _ngcontent-ng-c65228574="" class="project-actions"><span _ngcontent-ng-c65228574="" class="status-badge completed">Completed</span><button _ngcontent-ng-c65228574="" class="btn btn-outline" jsaction="click:;">View Details</button></div></div></div><!--container--></div></main></div></app-my-orders><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"46":"t0"},"c":{"46":[{"i":"t0","r":1,"t":{"9":"t1","10":"t2"},"c":{"9":[{"i":"t1","r":1}],"10":[]}},{"i":"t0","r":1,"t":{"9":"t1","10":"t2"},"c":{"9":[],"10":[{"i":"t2","r":1}]},"x":2}]}},{"c":{"0":[{"i":"c65228574","r":1}]}}]}</script></body></html>`;