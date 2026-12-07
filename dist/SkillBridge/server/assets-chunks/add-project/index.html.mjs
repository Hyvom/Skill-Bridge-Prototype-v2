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


[_nghost-ng-c152305664], 
.add-project-container[_ngcontent-ng-c152305664] {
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
*[_ngcontent-ng-c152305664] {
  box-sizing: border-box;
}
.add-project-container[_ngcontent-ng-c152305664] {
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
.header[_ngcontent-ng-c152305664], 
.sidebar[_ngcontent-ng-c152305664], 
.glass-card[_ngcontent-ng-c152305664] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c152305664] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c152305664] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c152305664] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c152305664] {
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
.icon-button[_ngcontent-ng-c152305664]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c152305664] {
  grid-row: 2;
  align-self: start;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
  position: sticky;
  top: clamp(14px, 3vh, 28px);
}
.sidebar-content[_ngcontent-ng-c152305664] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c152305664] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c152305664]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c152305664] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c152305664] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c152305664] {
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 32px);
  padding-bottom: clamp(20px, 3vh, 32px);
}
.page-header[_ngcontent-ng-c152305664] {
  margin-bottom: 8px;
}
.page-title[_ngcontent-ng-c152305664]   h1[_ngcontent-ng-c152305664] {
  margin: 0 0 8px 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 600;
  color: var(--ink);
}
.subtitle[_ngcontent-ng-c152305664] {
  margin: 0;
  font-size: 15px;
  color: var(--ink-soft);
}
.form-grid[_ngcontent-ng-c152305664] {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: clamp(20px, 2.5vw, 32px);
  align-items: start;
}
.right-column[_ngcontent-ng-c152305664] {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.5vw, 32px);
}
.form-section[_ngcontent-ng-c152305664] {
  border-radius: 16px;
  padding: clamp(20px, 2.8vh, 32px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: visible;
}
.form-section[_ngcontent-ng-c152305664]::before {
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
.form-section[_ngcontent-ng-c152305664]:hover {
  transform: translateY(-6px);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .18),
    0 8px 16px rgba(60, 50, 20, .10),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.form-section[_ngcontent-ng-c152305664]:hover::before {
  opacity: 1;
}
.section-header[_ngcontent-ng-c152305664] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: clamp(18px, 2.4vh, 24px);
}
.section-header[_ngcontent-ng-c152305664]   h2[_ngcontent-ng-c152305664] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(18px, 2.4vh, 22px);
  font-weight: 600;
  color: var(--ink);
}
.required-label[_ngcontent-ng-c152305664] {
  font-size: 13px;
  color: var(--ink-soft);
}
.section-header-inline[_ngcontent-ng-c152305664] {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.optional-badge[_ngcontent-ng-c152305664] {
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(221, 224, 90, 0.2);
  color: var(--ink);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group[_ngcontent-ng-c152305664] {
  margin-bottom: clamp(20px, 2.8vh, 28px);
  transition: all 0.3s ease;
}
.form-group[_ngcontent-ng-c152305664]:last-child {
  margin-bottom: 0;
}
.form-group[_ngcontent-ng-c152305664]   label[_ngcontent-ng-c152305664] {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  transition: color 0.3s ease;
}
.form-section[_ngcontent-ng-c152305664]:hover   .form-group[_ngcontent-ng-c152305664]   label[_ngcontent-ng-c152305664] {
  color: var(--amber);
}
.required[_ngcontent-ng-c152305664] {
  color: #EF4444;
}
.form-input[_ngcontent-ng-c152305664], 
.form-textarea[_ngcontent-ng-c152305664], 
.form-select[_ngcontent-ng-c152305664] {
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
.form-input[_ngcontent-ng-c152305664]:focus, 
.form-textarea[_ngcontent-ng-c152305664]:focus, 
.form-select[_ngcontent-ng-c152305664]:focus {
  outline: none;
  border-color: var(--amber);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 0 0 3px rgba(253, 185, 19, 0.1);
}
.form-textarea[_ngcontent-ng-c152305664] {
  resize: vertical;
  min-height: 120px;
}
.form-select[_ngcontent-ng-c152305664] {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23111827' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}
.price-input-wrapper[_ngcontent-ng-c152305664] {
  position: relative;
}
.price-input[_ngcontent-ng-c152305664] {
  padding-right: 48px;
}
.currency[_ngcontent-ng-c152305664] {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 600;
  color: var(--ink-soft);
  font-size: 14px;
}
.help-text[_ngcontent-ng-c152305664] {
  margin: 8px 0 0 0;
  font-size: 13px;
  color: var(--ink-soft);
}
.mb-3[_ngcontent-ng-c152305664] {
  margin-bottom: 16px;
}
.textarea-footer[_ngcontent-ng-c152305664] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-top: 8px;
}
.char-count[_ngcontent-ng-c152305664] {
  font-size: 13px;
  color: var(--ink-soft);
  white-space: nowrap;
}
.file-upload-area[_ngcontent-ng-c152305664], 
.video-upload-area[_ngcontent-ng-c152305664] {
  border: 2px dashed rgba(17, 24, 39, 0.2);
  border-radius: 12px;
  padding: clamp(28px, 4vh, 40px);
  text-align: center;
  background: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
  cursor: pointer;
}
.file-upload-area[_ngcontent-ng-c152305664]:hover, 
.video-upload-area[_ngcontent-ng-c152305664]:hover {
  border-color: var(--amber);
  background: rgba(253, 185, 19, 0.05);
}
.file-upload-area[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664], 
.video-upload-area[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664] {
  font-size: 48px;
  color: var(--amber);
  display: block;
  margin-bottom: 16px;
}
.file-upload-area[_ngcontent-ng-c152305664]   p[_ngcontent-ng-c152305664], 
.video-upload-area[_ngcontent-ng-c152305664]   p[_ngcontent-ng-c152305664] {
  margin: 8px 0;
  font-size: 14px;
  color: var(--ink);
}
.file-info[_ngcontent-ng-c152305664] {
  font-size: 13px;
  color: var(--ink-soft);
}
.browse-button[_ngcontent-ng-c152305664], 
.upload-video-button[_ngcontent-ng-c152305664] {
  display: inline-block;
  margin-top: 16px;
  padding: 10px 24px;
  border: 1.5px solid var(--ink);
  border-radius: 10px;
  background: transparent;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.browse-button[_ngcontent-ng-c152305664]:hover, 
.upload-video-button[_ngcontent-ng-c152305664]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(17, 24, 39, 0.3);
}
.video-info[_ngcontent-ng-c152305664] {
  margin-top: 12px;
  font-size: 12px;
  color: var(--ink-soft);
  line-height: 1.6;
}
.uploaded-files[_ngcontent-ng-c152305664] {
  margin-top: 16px;
}
.files-count[_ngcontent-ng-c152305664] {
  margin: 0 0 12px 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}
.file-item[_ngcontent-ng-c152305664] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid rgba(17, 24, 39, 0.1);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.5);
  margin-bottom: 8px;
  transition: all 0.3s ease;
}
.file-item[_ngcontent-ng-c152305664]:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--amber);
}
.file-item[_ngcontent-ng-c152305664]   i[_ngcontent-ng-c152305664] {
  font-size: 24px;
  color: var(--amber);
}
.file-name[_ngcontent-ng-c152305664] {
  flex: 1;
  font-size: 14px;
  color: var(--ink);
  font-weight: 500;
}
.file-size[_ngcontent-ng-c152305664] {
  font-size: 13px;
  color: var(--ink-soft);
}
.remove-file-btn[_ngcontent-ng-c152305664] {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: rgba(239, 68, 68, 0.1);
  color: #EF4444;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.3s ease;
}
.remove-file-btn[_ngcontent-ng-c152305664]:hover {
  background: #EF4444;
  color: #FFFFFF;
}
.no-files[_ngcontent-ng-c152305664] {
  margin-top: 12px;
  font-size: 13px;
  color: var(--ink-soft);
  font-style: italic;
}
.visibility-info[_ngcontent-ng-c152305664] {
  margin-top: 20px;
  padding: 16px;
  border-radius: 10px;
  background: rgba(221, 224, 90, 0.15);
  border: 1px solid rgba(221, 224, 90, 0.3);
}
.info-text[_ngcontent-ng-c152305664] {
  margin: 0;
  font-size: 13px;
  color: var(--ink-soft);
  line-height: 1.6;
}
.form-actions[_ngcontent-ng-c152305664] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(20px, 2.8vh, 28px);
  border-radius: 16px;
  margin-top: clamp(16px, 2vh, 24px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
}
.form-actions[_ngcontent-ng-c152305664]::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      135deg,
      rgba(221, 224, 90, 0.08),
      transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
  border-radius: 16px;
}
.form-actions[_ngcontent-ng-c152305664]:hover {
  transform: translateY(-4px);
  box-shadow:
    0 20px 40px rgba(60, 50, 20, .16),
    0 8px 16px rgba(60, 50, 20, .08),
    inset 0 1px 0 rgba(255, 255, 255, 1);
}
.form-actions[_ngcontent-ng-c152305664]:hover::before {
  opacity: 1;
}
.action-group[_ngcontent-ng-c152305664] {
  display: flex;
  align-items: center;
  gap: 16px;
}
.draft-info[_ngcontent-ng-c152305664] {
  margin: 0;
  font-size: 13px;
  color: var(--ink-soft);
}
.btn[_ngcontent-ng-c152305664] {
  padding: 12px 24px;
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
.btn-primary[_ngcontent-ng-c152305664] {
  background:
    linear-gradient(
      145deg,
      var(--ink),
      var(--ink-soft));
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.3);
}
.btn-primary[_ngcontent-ng-c152305664]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(17, 24, 39, 0.4);
}
.btn-outline[_ngcontent-ng-c152305664] {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--ink);
}
.btn-outline[_ngcontent-ng-c152305664]:hover {
  background: var(--ink);
  color: #FFFFFF;
  transform: translateY(-2px);
}
.btn-secondary[_ngcontent-ng-c152305664] {
  background: rgba(107, 114, 128, 0.1);
  color: var(--ink);
  border: 1.5px solid rgba(107, 114, 128, 0.3);
}
.btn-secondary[_ngcontent-ng-c152305664]:hover {
  background: rgba(107, 114, 128, 0.2);
  transform: translateY(-2px);
}
@media (max-width: 1200px) {
  .form-grid[_ngcontent-ng-c152305664] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 900px) {
  .add-project-container[_ngcontent-ng-c152305664] {
    grid-template-columns: 70px minmax(0, 1fr);
  }
  .form-actions[_ngcontent-ng-c152305664] {
    flex-direction: column;
    gap: 16px;
  }
  .action-group[_ngcontent-ng-c152305664] {
    flex-direction: column;
    width: 100%;
  }
  .btn[_ngcontent-ng-c152305664] {
    width: 100%;
    justify-content: center;
  }
}
/*# sourceMappingURL=/add-project.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","input","compositionstart","compositionend","drop","dragover","change"],["blur"]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-add-project _nghost-ng-c152305664="" ngh="0"><div _ngcontent-ng-c152305664="" class="add-project-container"><header _ngcontent-ng-c152305664="" class="header"><div _ngcontent-ng-c152305664="" class="logo"><i _ngcontent-ng-c152305664="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c152305664="">SkillBridge.TN</span></div><div _ngcontent-ng-c152305664="" class="header-actions"><button _ngcontent-ng-c152305664="" class="icon-button"><i _ngcontent-ng-c152305664="" class="ph ph-bell"></i></button><button _ngcontent-ng-c152305664="" class="icon-button"><i _ngcontent-ng-c152305664="" class="ph ph-moon"></i></button><button _ngcontent-ng-c152305664="" class="icon-button"><i _ngcontent-ng-c152305664="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c152305664="" class="sidebar"><div _ngcontent-ng-c152305664="" class="sidebar-content"><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-house"></i></div><div _ngcontent-ng-c152305664="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-folder"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-chats"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c152305664="" class="nav-divider"></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-gear"></i></div><div _ngcontent-ng-c152305664="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c152305664="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c152305664="" class="main-content"><div _ngcontent-ng-c152305664="" class="page-header"><div _ngcontent-ng-c152305664="" class="page-title"><h1 _ngcontent-ng-c152305664="">Add New Project</h1><p _ngcontent-ng-c152305664="" class="subtitle">Share your work with the SkillBridge.TN community. Add your project details below.</p></div></div><div _ngcontent-ng-c152305664="" class="form-grid"><div _ngcontent-ng-c152305664="" class="form-section glass-card"><div _ngcontent-ng-c152305664="" class="section-header"><h2 _ngcontent-ng-c152305664="">Project details</h2><span _ngcontent-ng-c152305664="" class="required-label">* Required fields</span></div><div _ngcontent-ng-c152305664="" class="form-group"><label _ngcontent-ng-c152305664="" for="projectName">Project name <span _ngcontent-ng-c152305664="" class="required">*</span></label><input _ngcontent-ng-c152305664="" type="text" id="projectName" placeholder="Enter your project name" class="form-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><p _ngcontent-ng-c152305664="" class="help-text">Choose a clear, descriptive title for your project.</p></div><div _ngcontent-ng-c152305664="" class="form-group"><label _ngcontent-ng-c152305664="" for="description">Description <span _ngcontent-ng-c152305664="" class="required">*</span></label><textarea _ngcontent-ng-c152305664="" id="description" rows="6" placeholder="Describe your project, its key features, and what is included for the buyer." class="form-textarea ng-untouched ng-pristine ng-valid" maxlength="2000" jsaction="input:;blur:;compositionstart:;compositionend:;"></textarea><div _ngcontent-ng-c152305664="" class="textarea-footer"><p _ngcontent-ng-c152305664="" class="help-text">Include the technologies used, use cases, and any setup requirements.</p><span _ngcontent-ng-c152305664="" class="char-count">0 / 2000</span></div></div><div _ngcontent-ng-c152305664="" class="form-group"><div _ngcontent-ng-c152305664="" class="section-header-inline"><label _ngcontent-ng-c152305664="">Supporting files</label><span _ngcontent-ng-c152305664="" class="optional-badge">Optional</span></div><p _ngcontent-ng-c152305664="" class="help-text mb-3">Add source code, documentation, or a setup guide for your project.</p><div _ngcontent-ng-c152305664="" class="file-upload-area" jsaction="drop:;dragover:;"><i _ngcontent-ng-c152305664="" class="ph ph-upload-simple"></i><p _ngcontent-ng-c152305664=""><strong _ngcontent-ng-c152305664="">Drag and drop files here</strong></p><p _ngcontent-ng-c152305664="" class="file-info">ZIP, PDF, DOCX · Up to 50 MB per file</p><input _ngcontent-ng-c152305664="" type="file" id="supportingFiles" multiple="" hidden="" jsaction="change:;"><label _ngcontent-ng-c152305664="" for="supportingFiles" class="browse-button">Browse files</label></div><!--container--><p _ngcontent-ng-c152305664="" class="no-files">No files added yet.</p><!--container--></div></div><div _ngcontent-ng-c152305664="" class="right-column"><div _ngcontent-ng-c152305664="" class="form-section glass-card"><div _ngcontent-ng-c152305664="" class="section-header"><h2 _ngcontent-ng-c152305664="">Project image <span _ngcontent-ng-c152305664="" class="required">*</span></h2></div><div _ngcontent-ng-c152305664="" class="video-upload-area" jsaction="drop:;dragover:;"><i _ngcontent-ng-c152305664="" class="ph ph-video"></i><p _ngcontent-ng-c152305664=""><strong _ngcontent-ng-c152305664="">Drag and drop your video here</strong></p><p _ngcontent-ng-c152305664="" class="file-info">or choose an video to upload</p><input _ngcontent-ng-c152305664="" type="file" id="videoFile" accept="video/*" hidden="" jsaction="change:;"><label _ngcontent-ng-c152305664="" for="videoFile" class="upload-video-button">Upload video</label></div><p _ngcontent-ng-c152305664="" class="video-info">MP4 · Max 5 MB<br _ngcontent-ng-c152305664="">Recommended size: 1200 × 800 px</p></div><div _ngcontent-ng-c152305664="" class="form-section glass-card"><div _ngcontent-ng-c152305664="" class="section-header"><h2 _ngcontent-ng-c152305664="">Listing details</h2></div><div _ngcontent-ng-c152305664="" class="form-group"><label _ngcontent-ng-c152305664="" for="category">Category <span _ngcontent-ng-c152305664="" class="required">*</span></label><select _ngcontent-ng-c152305664="" id="category" class="form-select ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><option _ngcontent-ng-c152305664="" value="" disabled="" selected="">Select a category</option><option _ngcontent-ng-c152305664="" value="Web Development">Web Development</option><option _ngcontent-ng-c152305664="" value="Mobile Development">Mobile Development</option><option _ngcontent-ng-c152305664="" value="UI/UX Design">UI/UX Design</option><option _ngcontent-ng-c152305664="" value="Graphic Design">Graphic Design</option><option _ngcontent-ng-c152305664="" value="Video Editing">Video Editing</option><option _ngcontent-ng-c152305664="" value="Content Writing">Content Writing</option><option _ngcontent-ng-c152305664="" value="Digital Marketing">Digital Marketing</option><option _ngcontent-ng-c152305664="" value="Other">Other</option><!--container--></select></div><div _ngcontent-ng-c152305664="" class="form-group"><label _ngcontent-ng-c152305664="" for="price">Price <span _ngcontent-ng-c152305664="" class="required">*</span></label><div _ngcontent-ng-c152305664="" class="price-input-wrapper"><input _ngcontent-ng-c152305664="" type="number" id="price" placeholder="0.00" min="0" step="0.01" class="form-input price-input ng-untouched ng-pristine ng-valid" value="0" jsaction="input:;blur:;compositionstart:;compositionend:;"><span _ngcontent-ng-c152305664="" class="currency">DT</span></div><p _ngcontent-ng-c152305664="" class="help-text">Set your project price in Tunisian dinars.</p></div><div _ngcontent-ng-c152305664="" class="visibility-info"><p _ngcontent-ng-c152305664="" class="info-text">Your project will be visible in the marketplace once published. Drafts are only visible to you.</p></div></div></div></div><div _ngcontent-ng-c152305664="" class="form-actions glass-card"><button _ngcontent-ng-c152305664="" class="btn btn-secondary" jsaction="click:;">Cancel</button><div _ngcontent-ng-c152305664="" class="action-group"><p _ngcontent-ng-c152305664="" class="draft-info">Not ready? You can publish later.</p><button _ngcontent-ng-c152305664="" class="btn btn-outline" jsaction="click:;">Save Draft</button><button _ngcontent-ng-c152305664="" class="btn btn-primary" jsaction="click:;">Publish Project</button></div></div></main></div></app-add-project><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"85":"t0","86":"t1","120":"t2"},"c":{"85":[],"86":[{"i":"t1","r":1}],"120":[{"i":"t2","r":1,"x":8}]}},{"c":{"0":[{"i":"c152305664","r":1}]}}]}</script></body></html>`;