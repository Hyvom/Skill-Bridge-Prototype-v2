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


[_nghost-ng-c4169039120], 
.project-details-container[_ngcontent-ng-c4169039120] {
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
*[_ngcontent-ng-c4169039120] {
  box-sizing: border-box;
}
.project-details-container[_ngcontent-ng-c4169039120] {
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
.header[_ngcontent-ng-c4169039120], 
.sidebar[_ngcontent-ng-c4169039120], 
.glass-card[_ngcontent-ng-c4169039120] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c4169039120] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c4169039120] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  color: var(--amber);
  font-size: 32px;
}
.header[_ngcontent-ng-c4169039120]   .header-actions[_ngcontent-ng-c4169039120] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c4169039120] {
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
.icon-button[_ngcontent-ng-c4169039120]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c4169039120] {
  grid-row: 2;
  align-self: start;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
  position: sticky;
  top: clamp(14px, 3vh, 28px);
}
.sidebar-content[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c4169039120] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c4169039120]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c4169039120] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c4169039120] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c4169039120] {
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 24px);
  padding-bottom: clamp(20px, 3vh, 32px);
}
.project-header[_ngcontent-ng-c4169039120] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 20px;
}
.header-info[_ngcontent-ng-c4169039120] {
  flex: 1;
  min-width: 300px;
}
.project-title[_ngcontent-ng-c4169039120] {
  margin: 0 0 8px 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 600;
  color: var(--ink);
}
.project-meta[_ngcontent-ng-c4169039120] {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
  color: var(--ink-soft);
}
.meta-separator[_ngcontent-ng-c4169039120] {
  color: rgba(17, 24, 39, 0.3);
}
.header-actions-group[_ngcontent-ng-c4169039120] {
  display: flex;
  gap: 12px;
}
.tabs[_ngcontent-ng-c4169039120] {
  display: flex;
  gap: 4px;
  padding: 6px;
  border-radius: 12px;
}
.tab-button[_ngcontent-ng-c4169039120] {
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
.tab-button[_ngcontent-ng-c4169039120]:hover {
  background: rgba(253, 185, 19, 0.1);
}
.tab-button.active[_ngcontent-ng-c4169039120] {
  background: rgba(253, 185, 19, 0.2);
  color: var(--amber);
}
.content-grid[_ngcontent-ng-c4169039120] {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(20px, 2.5vw, 32px);
  align-items: start;
}
.left-column[_ngcontent-ng-c4169039120], 
.right-column[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.5vw, 24px);
}
.glass-card[_ngcontent-ng-c4169039120] {
  border-radius: 16px;
  padding: clamp(20px, 2.8vh, 28px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: visible;
}
.glass-card[_ngcontent-ng-c4169039120]::before {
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
}
.glass-card[_ngcontent-ng-c4169039120]:hover {
  transform: translateY(-6px);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .18),
    0 8px 16px rgba(60, 50, 20, .10),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.glass-card[_ngcontent-ng-c4169039120]:hover::before {
  opacity: 1;
}
.section-title[_ngcontent-ng-c4169039120] {
  margin: 0 0 clamp(16px, 2.2vh, 20px) 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(18px, 2.4vh, 22px);
  font-weight: 600;
  color: var(--ink);
}
.section-header[_ngcontent-ng-c4169039120] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: clamp(16px, 2.2vh, 20px);
}
.project-preview[_ngcontent-ng-c4169039120] {
  position: relative;
  overflow: visible;
}
.preview-header[_ngcontent-ng-c4169039120] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  transition: all 0.3s ease;
}
.glass-card[_ngcontent-ng-c4169039120]:hover   .preview-header[_ngcontent-ng-c4169039120] {
  transform: translateY(-2px);
}
.preview-label[_ngcontent-ng-c4169039120] {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-soft);
}
.expand-btn[_ngcontent-ng-c4169039120] {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: rgba(17, 24, 39, 0.05);
  color: var(--ink);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.3s ease;
}
.expand-btn[_ngcontent-ng-c4169039120]:hover {
  background: rgba(17, 24, 39, 0.1);
  transform: scale(1.05);
}
.video-preview[_ngcontent-ng-c4169039120] {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  background: #F3F4F6;
}
.video-preview[_ngcontent-ng-c4169039120]   img[_ngcontent-ng-c4169039120] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.play-overlay[_ngcontent-ng-c4169039120] {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(17, 24, 39, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
}
.play-overlay[_ngcontent-ng-c4169039120]:hover {
  background: rgba(17, 24, 39, 0.5);
}
.play-overlay[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  font-size: 72px;
  color: #FFFFFF;
  opacity: 0.9;
  transition: all 0.3s ease;
}
.play-overlay[_ngcontent-ng-c4169039120]:hover   i[_ngcontent-ng-c4169039120] {
  transform: scale(1.1);
  opacity: 1;
}
.about-section[_ngcontent-ng-c4169039120] {
  overflow: visible;
}
.project-description[_ngcontent-ng-c4169039120] {
  margin: 0 0 20px 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-soft);
  transition: all 0.3s ease;
}
.glass-card[_ngcontent-ng-c4169039120]:hover   .project-description[_ngcontent-ng-c4169039120] {
  color: var(--ink);
}
.project-tags[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tag[_ngcontent-ng-c4169039120] {
  padding: 6px 14px;
  border-radius: 8px;
  background: rgba(221, 224, 90, 0.2);
  border: 1px solid rgba(221, 224, 90, 0.4);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s ease;
}
.tag[_ngcontent-ng-c4169039120]:hover {
  background: var(--lime);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(221, 224, 90, 0.4);
}
.files-list[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.file-item[_ngcontent-ng-c4169039120] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border: 1px solid rgba(17, 24, 39, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}
.file-item[_ngcontent-ng-c4169039120]:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--amber);
  transform: translateX(4px);
}
.file-info-group[_ngcontent-ng-c4169039120] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.file-item[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  font-size: 28px;
  color: var(--amber);
}
.file-details[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.file-name[_ngcontent-ng-c4169039120] {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}
.file-meta[_ngcontent-ng-c4169039120] {
  font-size: 12px;
  color: var(--ink-soft);
}
.download-btn[_ngcontent-ng-c4169039120] {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 8px;
  background: rgba(221, 224, 90, 0.2);
  color: var(--ink);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.3s ease;
}
.download-btn[_ngcontent-ng-c4169039120]:hover {
  background: var(--lime);
  transform: scale(1.1);
}
.download-btn[_ngcontent-ng-c4169039120]   i[_ngcontent-ng-c4169039120] {
  font-size: 20px;
}
.link-button[_ngcontent-ng-c4169039120] {
  border: none;
  background: transparent;
  color: var(--amber);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.link-button[_ngcontent-ng-c4169039120]:hover {
  text-decoration: underline;
}
.detail-group[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}
.detail-row[_ngcontent-ng-c4169039120] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(17, 24, 39, 0.1);
}
.detail-row[_ngcontent-ng-c4169039120]:last-of-type {
  border-bottom: none;
}
.detail-label[_ngcontent-ng-c4169039120] {
  font-size: 13px;
  color: var(--ink-soft);
  font-weight: 500;
}
.detail-value[_ngcontent-ng-c4169039120] {
  font-size: 15px;
  color: var(--ink);
  font-weight: 600;
}
.price-value[_ngcontent-ng-c4169039120] {
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 700;
  color: var(--ink);
}
.status-badge[_ngcontent-ng-c4169039120] {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
}
.status-badge.active[_ngcontent-ng-c4169039120] {
  background: var(--lime);
  color: var(--ink);
}
.visibility-info[_ngcontent-ng-c4169039120] {
  margin-top: 20px;
  padding: 14px;
  border-radius: 10px;
  background: rgba(221, 224, 90, 0.15);
  border: 1px solid rgba(221, 224, 90, 0.3);
}
.info-text[_ngcontent-ng-c4169039120] {
  margin: 0;
  font-size: 13px;
  color: var(--ink-soft);
  line-height: 1.6;
}
.time-label[_ngcontent-ng-c4169039120] {
  font-size: 13px;
  color: var(--ink-soft);
  font-weight: 500;
}
.performance-grid[_ngcontent-ng-c4169039120] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.performance-item[_ngcontent-ng-c4169039120] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(17, 24, 39, 0.1);
  transition: all 0.3s ease;
}
.performance-item[_ngcontent-ng-c4169039120]:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--amber);
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(60, 50, 20, 0.1);
}
.performance-value[_ngcontent-ng-c4169039120] {
  font-family: "Oswald", sans-serif;
  font-size: clamp(32px, 5vh, 42px);
  font-weight: 700;
  color: var(--ink);
  line-height: 1;
}
.performance-label[_ngcontent-ng-c4169039120] {
  font-size: 13px;
  color: var(--ink-soft);
  font-weight: 500;
}
.btn[_ngcontent-ng-c4169039120] {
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
.btn-primary[_ngcontent-ng-c4169039120] {
  background:
    linear-gradient(
      145deg,
      var(--ink),
      var(--ink-soft));
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.3);
}
.btn-primary[_ngcontent-ng-c4169039120]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(17, 24, 39, 0.4);
}
.btn-outline[_ngcontent-ng-c4169039120] {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--ink);
}
.btn-outline[_ngcontent-ng-c4169039120]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
}
.btn-outline-danger[_ngcontent-ng-c4169039120] {
  width: 100%;
  justify-content: center;
  background: transparent;
  color: #EF4444;
  border: 1.5px solid rgba(239, 68, 68, 0.3);
  margin-bottom: 20px;
}
.btn-outline-danger[_ngcontent-ng-c4169039120]:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: #EF4444;
  transform: translateY(-2px);
}
@media (max-width: 1200px) {
  .content-grid[_ngcontent-ng-c4169039120] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 900px) {
  .project-details-container[_ngcontent-ng-c4169039120] {
    grid-template-columns: 70px minmax(0, 1fr);
  }
  .project-header[_ngcontent-ng-c4169039120] {
    flex-direction: column;
  }
  .header-actions-group[_ngcontent-ng-c4169039120] {
    width: 100%;
  }
  .btn[_ngcontent-ng-c4169039120] {
    flex: 1;
    justify-content: center;
  }
  .performance-grid[_ngcontent-ng-c4169039120] {
    grid-template-columns: 1fr;
  }
}
/*# sourceMappingURL=/project-details.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],[]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-project-details _nghost-ng-c4169039120="" ngh="0"><div _ngcontent-ng-c4169039120="" class="project-details-container"><header _ngcontent-ng-c4169039120="" class="header"><div _ngcontent-ng-c4169039120="" class="logo"><i _ngcontent-ng-c4169039120="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c4169039120="">SkillBridge.TN</span></div><div _ngcontent-ng-c4169039120="" class="header-actions"><button _ngcontent-ng-c4169039120="" class="icon-button"><i _ngcontent-ng-c4169039120="" class="ph ph-bell"></i></button><button _ngcontent-ng-c4169039120="" class="icon-button"><i _ngcontent-ng-c4169039120="" class="ph ph-moon"></i></button><button _ngcontent-ng-c4169039120="" class="icon-button"><i _ngcontent-ng-c4169039120="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c4169039120="" class="sidebar"><div _ngcontent-ng-c4169039120="" class="sidebar-content"><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-house"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-folder"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-chats"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c4169039120="" class="nav-divider"></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-gear"></i></div><div _ngcontent-ng-c4169039120="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c4169039120="" class="main-content"><div _ngcontent-ng-c4169039120="" class="project-header"><div _ngcontent-ng-c4169039120="" class="header-info"><h1 _ngcontent-ng-c4169039120="" class="project-title">Task Management App</h1><div _ngcontent-ng-c4169039120="" class="project-meta"><span _ngcontent-ng-c4169039120="" class="meta-item">Web Development</span><span _ngcontent-ng-c4169039120="" class="meta-separator">·</span><span _ngcontent-ng-c4169039120="" class="meta-item">Created 24 Oct 2026</span><span _ngcontent-ng-c4169039120="" class="meta-separator">·</span><span _ngcontent-ng-c4169039120="" class="meta-item">Updated 6 Nov 2026</span></div></div><div _ngcontent-ng-c4169039120="" class="header-actions-group"><button _ngcontent-ng-c4169039120="" class="btn btn-outline" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-eye"></i> Preview </button><button _ngcontent-ng-c4169039120="" class="btn btn-primary" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-pencil-simple"></i> Edit Project </button></div></div><div _ngcontent-ng-c4169039120="" class="tabs glass-card"><button _ngcontent-ng-c4169039120="" class="tab-button active" jsaction="click:;"> Overview </button><button _ngcontent-ng-c4169039120="" class="tab-button" jsaction="click:;"> Requests (2) </button><button _ngcontent-ng-c4169039120="" class="tab-button" jsaction="click:;"> Activity </button></div><div _ngcontent-ng-c4169039120="" class="content-grid"><div _ngcontent-ng-c4169039120="" class="left-column"><div _ngcontent-ng-c4169039120="" class="glass-card project-preview"><div _ngcontent-ng-c4169039120="" class="preview-header"><span _ngcontent-ng-c4169039120="" class="preview-label">Project preview</span><button _ngcontent-ng-c4169039120="" class="expand-btn"><i _ngcontent-ng-c4169039120="" class="ph ph-arrows-out"></i></button></div><div _ngcontent-ng-c4169039120="" class="video-preview"><img _ngcontent-ng-c4169039120="" alt="Project preview" src="images/projects/projet2.jpg"><div _ngcontent-ng-c4169039120="" class="play-overlay"><i _ngcontent-ng-c4169039120="" class="ph ph-play-circle"></i></div></div></div><div _ngcontent-ng-c4169039120="" class="glass-card about-section"><h2 _ngcontent-ng-c4169039120="" class="section-title">About this project</h2><p _ngcontent-ng-c4169039120="" class="project-description">A responsive task management app for organizing projects, tracking progress, and collaborating with a team. Includes a Kanban board, task assignment, due dates, and a clean dashboard.</p><div _ngcontent-ng-c4169039120="" class="project-tags"><span _ngcontent-ng-c4169039120="" class="tag">React</span><span _ngcontent-ng-c4169039120="" class="tag">Node.js</span><span _ngcontent-ng-c4169039120="" class="tag">MongoDB</span><span _ngcontent-ng-c4169039120="" class="tag">Responsive</span><!--container--></div></div><div _ngcontent-ng-c4169039120="" class="glass-card files-section"><div _ngcontent-ng-c4169039120="" class="section-header"><h2 _ngcontent-ng-c4169039120="" class="section-title">Project files (2)</h2><button _ngcontent-ng-c4169039120="" class="link-button" jsaction="click:;">Manage files</button></div><div _ngcontent-ng-c4169039120="" class="files-list"><div _ngcontent-ng-c4169039120="" class="file-item"><div _ngcontent-ng-c4169039120="" class="file-info-group"><i _ngcontent-ng-c4169039120="" class="ph ph-file-zip"></i><!--container--><!--container--><div _ngcontent-ng-c4169039120="" class="file-details"><span _ngcontent-ng-c4169039120="" class="file-name">taskflow-source.zip</span><span _ngcontent-ng-c4169039120="" class="file-meta">ZIP · 8.4 MB</span></div></div><button _ngcontent-ng-c4169039120="" class="download-btn" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-download-simple"></i></button></div><div _ngcontent-ng-c4169039120="" class="file-item"><div _ngcontent-ng-c4169039120="" class="file-info-group"><!--container--><i _ngcontent-ng-c4169039120="" class="ph ph-file-pdf"></i><!--container--><div _ngcontent-ng-c4169039120="" class="file-details"><span _ngcontent-ng-c4169039120="" class="file-name">setup-guide.pdf</span><span _ngcontent-ng-c4169039120="" class="file-meta">PDF · 1.2 MB</span></div></div><button _ngcontent-ng-c4169039120="" class="download-btn" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-download-simple"></i></button></div><!--container--></div></div></div><div _ngcontent-ng-c4169039120="" class="right-column"><div _ngcontent-ng-c4169039120="" class="glass-card listing-details"><h2 _ngcontent-ng-c4169039120="" class="section-title">Listing details</h2><div _ngcontent-ng-c4169039120="" class="detail-group"><span _ngcontent-ng-c4169039120="" class="detail-label">Price</span><span _ngcontent-ng-c4169039120="" class="detail-value price-value">180 DT</span></div><div _ngcontent-ng-c4169039120="" class="detail-row"><div _ngcontent-ng-c4169039120="" class="detail-group"><span _ngcontent-ng-c4169039120="" class="detail-label">Status</span><span _ngcontent-ng-c4169039120="" class="detail-value">Active</span></div><span _ngcontent-ng-c4169039120="" class="status-badge active">Active</span></div><div _ngcontent-ng-c4169039120="" class="detail-row"><div _ngcontent-ng-c4169039120="" class="detail-group"><span _ngcontent-ng-c4169039120="" class="detail-label">Visibility</span><span _ngcontent-ng-c4169039120="" class="detail-value">Public</span></div></div><div _ngcontent-ng-c4169039120="" class="detail-row"><div _ngcontent-ng-c4169039120="" class="detail-group"><span _ngcontent-ng-c4169039120="" class="detail-label">Category</span><span _ngcontent-ng-c4169039120="" class="detail-value">Web Development</span></div></div><button _ngcontent-ng-c4169039120="" class="btn btn-outline-danger" jsaction="click:;"><i _ngcontent-ng-c4169039120="" class="ph ph-eye-slash"></i> Unpublish project </button><div _ngcontent-ng-c4169039120="" class="visibility-info"><p _ngcontent-ng-c4169039120="" class="info-text">Your project is visible in the marketplace.</p></div></div><div _ngcontent-ng-c4169039120="" class="glass-card performance-section"><div _ngcontent-ng-c4169039120="" class="section-header"><h2 _ngcontent-ng-c4169039120="" class="section-title">Performance</h2><span _ngcontent-ng-c4169039120="" class="time-label">All time</span></div><div _ngcontent-ng-c4169039120="" class="performance-grid"><div _ngcontent-ng-c4169039120="" class="performance-item"><span _ngcontent-ng-c4169039120="" class="performance-value">128</span><span _ngcontent-ng-c4169039120="" class="performance-label">Views</span></div><div _ngcontent-ng-c4169039120="" class="performance-item"><span _ngcontent-ng-c4169039120="" class="performance-value">2</span><span _ngcontent-ng-c4169039120="" class="performance-label">Requests</span></div><div _ngcontent-ng-c4169039120="" class="performance-item"><span _ngcontent-ng-c4169039120="" class="performance-value">0</span><span _ngcontent-ng-c4169039120="" class="performance-label">Sales</span></div></div></div></div></div></main></div></app-project-details><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"82":"t0","90":"t1"},"c":{"82":[{"i":"t0","r":1,"x":4}],"90":[{"i":"t1","r":1,"t":{"2":"t2","3":"t3"},"c":{"2":[{"i":"t2","r":1}],"3":[]}},{"i":"t1","r":1,"t":{"2":"t2","3":"t3"},"c":{"2":[],"3":[{"i":"t3","r":1}]}}]}},{"c":{"0":[{"i":"c4169039120","r":1}]}}]}</script></body></html>`;