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


[_nghost-ng-c3650288948], 
.messages-page[_ngcontent-ng-c3650288948] {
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
*[_ngcontent-ng-c3650288948] {
  box-sizing: border-box;
}
.messages-page[_ngcontent-ng-c3650288948] {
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
.header[_ngcontent-ng-c3650288948], 
.sidebar[_ngcontent-ng-c3650288948], 
.glass-card[_ngcontent-ng-c3650288948] {
  background: var(--glass);
  border: var(--glass-border);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}
.header[_ngcontent-ng-c3650288948] {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 clamp(20px, 2.4vw, 46px);
  border-radius: 24px;
}
.logo[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.logo[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  color: var(--amber);
  font-size: 32px;
}
.header-actions[_ngcontent-ng-c3650288948] {
  display: flex;
  gap: 18px;
}
.icon-button[_ngcontent-ng-c3650288948] {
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
.icon-button[_ngcontent-ng-c3650288948]:hover {
  background: rgba(255, 255, 255, .7);
}
.icon-button[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  font-size: 26px;
}
.sidebar[_ngcontent-ng-c3650288948] {
  grid-row: 2;
  align-self: start;
  border-radius: 999px;
  padding: clamp(10px, 2vh, 20px) 0;
  position: sticky;
  top: clamp(14px, 3vh, 28px);
}
.sidebar-content[_ngcontent-ng-c3650288948] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(8px, 1.8vh, 18px);
}
.nav-item[_ngcontent-ng-c3650288948] {
  width: clamp(40px, 6vh, 54px);
  height: clamp(40px, 6vh, 54px);
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  cursor: pointer;
  transition: background-color .25s ease, box-shadow .25s ease;
}
.nav-item[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  font-size: clamp(22px, 3.2vh, 28px);
}
.nav-item[_ngcontent-ng-c3650288948]:hover {
  background: rgba(253, 185, 19, .15);
}
.nav-item.active[_ngcontent-ng-c3650288948] {
  background:
    linear-gradient(
      145deg,
      #FFCB3D,
      var(--amber));
  box-shadow: 0 8px 18px rgba(253, 185, 19, .45), inset 0 1px 0 rgba(255, 255, 255, .5);
}
.nav-divider[_ngcontent-ng-c3650288948] {
  width: 38px;
  height: 1px;
  background: var(--ink);
  margin: clamp(4px, 1vh, 10px) 0;
}
.main-content[_ngcontent-ng-c3650288948] {
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 32px);
  padding-bottom: clamp(20px, 3vh, 32px);
}
.page-title[_ngcontent-ng-c3650288948] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: clamp(28px, 4vh, 36px);
  font-weight: 600;
  color: var(--ink);
}
.messages-layout[_ngcontent-ng-c3650288948] {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: clamp(20px, 2.4vw, 24px);
  height: calc(100vh - clamp(180px, 20vh, 220px));
}
.conversations-panel[_ngcontent-ng-c3650288948] {
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
}
.conversations-list[_ngcontent-ng-c3650288948] {
  overflow-y: auto;
  padding: 8px;
}
.conversation-item[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}
.conversation-item[_ngcontent-ng-c3650288948]:hover {
  background: rgba(253, 185, 19, 0.08);
}
.conversation-item.active[_ngcontent-ng-c3650288948] {
  background: rgba(253, 185, 19, 0.15);
}
.conversation-item.unread[_ngcontent-ng-c3650288948] {
  background: rgba(123, 189, 232, 0.08);
}
.conversation-item.unread[_ngcontent-ng-c3650288948]:hover {
  background: rgba(123, 189, 232, 0.12);
}
.avatar[_ngcontent-ng-c3650288948] {
  position: relative;
  flex-shrink: 0;
}
.avatar-text[_ngcontent-ng-c3650288948] {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background:
    linear-gradient(
      145deg,
      var(--blue),
      #5ba3d0);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: 0.5px;
}
.online-indicator[_ngcontent-ng-c3650288948] {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: var(--lime);
  border: 2px solid #FFFEF8;
  border-radius: 50%;
}
.conversation-info[_ngcontent-ng-c3650288948] {
  flex: 1;
  min-width: 0;
}
.conversation-header[_ngcontent-ng-c3650288948] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.company-name[_ngcontent-ng-c3650288948] {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.timestamp[_ngcontent-ng-c3650288948] {
  font-size: 12px;
  color: var(--ink-soft);
  font-weight: 500;
  flex-shrink: 0;
  margin-left: 8px;
}
.last-message[_ngcontent-ng-c3650288948] {
  margin: 0;
  font-size: 14px;
  color: var(--ink-soft);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.conversation-item.unread[_ngcontent-ng-c3650288948]   .last-message[_ngcontent-ng-c3650288948] {
  font-weight: 600;
  color: var(--ink);
}
.unread-badge[_ngcontent-ng-c3650288948] {
  width: 10px;
  height: 10px;
  background: var(--blue);
  border-radius: 50%;
  flex-shrink: 0;
}
.chat-panel[_ngcontent-ng-c3650288948] {
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
}
.chat-header[_ngcontent-ng-c3650288948] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(17, 24, 39, 0.08);
}
.chat-contact[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.contact-info[_ngcontent-ng-c3650288948] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.contact-name[_ngcontent-ng-c3650288948] {
  margin: 0;
  font-family: "Oswald", sans-serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--ink);
}
.contact-status[_ngcontent-ng-c3650288948] {
  font-size: 13px;
  color: var(--ink-soft);
  font-weight: 500;
}
.contact-status.online[_ngcontent-ng-c3650288948] {
  color: #4d5d00;
}
.chat-actions[_ngcontent-ng-c3650288948] {
  display: flex;
  gap: 8px;
}
.messages-container[_ngcontent-ng-c3650288948] {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.message-wrapper[_ngcontent-ng-c3650288948] {
  display: flex;
  animation: _ngcontent-ng-c3650288948_messageSlideIn 0.3s ease;
}
@keyframes _ngcontent-ng-c3650288948_messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.message-wrapper.sent[_ngcontent-ng-c3650288948] {
  justify-content: flex-end;
}
.message-wrapper.received[_ngcontent-ng-c3650288948] {
  justify-content: flex-start;
}
.message-bubble[_ngcontent-ng-c3650288948] {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 16px;
  word-wrap: break-word;
}
.message-wrapper.received[_ngcontent-ng-c3650288948]   .message-bubble[_ngcontent-ng-c3650288948] {
  background: rgba(17, 24, 39, 0.06);
  border-bottom-left-radius: 4px;
}
.message-wrapper.sent[_ngcontent-ng-c3650288948]   .message-bubble[_ngcontent-ng-c3650288948] {
  background:
    linear-gradient(
      145deg,
      var(--blue),
      #5ba3d0);
  color: white;
  border-bottom-right-radius: 4px;
}
.message-text[_ngcontent-ng-c3650288948] {
  margin: 0 0 6px 0;
  font-size: 15px;
  line-height: 1.5;
}
.message-wrapper.sent[_ngcontent-ng-c3650288948]   .message-text[_ngcontent-ng-c3650288948] {
  color: white;
}
.message-meta[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: flex-end;
}
.message-time[_ngcontent-ng-c3650288948] {
  font-size: 11px;
  font-weight: 500;
}
.message-wrapper.received[_ngcontent-ng-c3650288948]   .message-time[_ngcontent-ng-c3650288948] {
  color: var(--ink-soft);
}
.message-wrapper.sent[_ngcontent-ng-c3650288948]   .message-time[_ngcontent-ng-c3650288948] {
  color: rgba(255, 255, 255, 0.8);
}
.read-status[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
}
.read-status[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}
.message-input-container[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid rgba(17, 24, 39, 0.08);
}
.attach-button[_ngcontent-ng-c3650288948], 
.emoji-button[_ngcontent-ng-c3650288948] {
  flex-shrink: 0;
}
.message-input[_ngcontent-ng-c3650288948] {
  flex: 1;
  padding: 12px 16px;
  border: 1.5px solid rgba(17, 24, 39, 0.12);
  border-radius: 12px;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}
.message-input[_ngcontent-ng-c3650288948]:focus {
  outline: none;
  border-color: var(--blue);
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 0 3px rgba(123, 189, 232, 0.1);
}
.message-input[_ngcontent-ng-c3650288948]::placeholder {
  color: var(--ink-soft);
  opacity: 0.6;
}
.send-button[_ngcontent-ng-c3650288948] {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 12px;
  background:
    linear-gradient(
      145deg,
      var(--blue),
      #5ba3d0);
  color: white;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.send-button[_ngcontent-ng-c3650288948]:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(123, 189, 232, 0.4);
}
.send-button[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  font-size: 20px;
}
.empty-chat[_ngcontent-ng-c3650288948] {
  display: flex;
  align-items: center;
  justify-content: center;
}
.empty-state[_ngcontent-ng-c3650288948] {
  text-align: center;
  padding: 48px;
}
.empty-state[_ngcontent-ng-c3650288948]   i[_ngcontent-ng-c3650288948] {
  font-size: 80px;
  color: var(--blue);
  opacity: 0.4;
  margin-bottom: 20px;
}
.empty-state[_ngcontent-ng-c3650288948]   h3[_ngcontent-ng-c3650288948] {
  margin: 0 0 8px 0;
  font-family: "Oswald", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
}
.empty-state[_ngcontent-ng-c3650288948]   p[_ngcontent-ng-c3650288948] {
  margin: 0;
  font-size: 14px;
  color: var(--ink-soft);
}
.conversations-list[_ngcontent-ng-c3650288948]::-webkit-scrollbar, 
.messages-container[_ngcontent-ng-c3650288948]::-webkit-scrollbar {
  width: 6px;
}
.conversations-list[_ngcontent-ng-c3650288948]::-webkit-scrollbar-track, 
.messages-container[_ngcontent-ng-c3650288948]::-webkit-scrollbar-track {
  background: transparent;
}
.conversations-list[_ngcontent-ng-c3650288948]::-webkit-scrollbar-thumb, 
.messages-container[_ngcontent-ng-c3650288948]::-webkit-scrollbar-thumb {
  background: rgba(17, 24, 39, 0.2);
  border-radius: 3px;
}
.conversations-list[_ngcontent-ng-c3650288948]::-webkit-scrollbar-thumb:hover, 
.messages-container[_ngcontent-ng-c3650288948]::-webkit-scrollbar-thumb:hover {
  background: rgba(17, 24, 39, 0.3);
}
@media (max-width: 1200px) {
  .messages-layout[_ngcontent-ng-c3650288948] {
    grid-template-columns: 320px 1fr;
  }
}
@media (max-width: 900px) {
  .messages-page[_ngcontent-ng-c3650288948] {
    grid-template-columns: 70px minmax(0, 1fr);
  }
  .messages-layout[_ngcontent-ng-c3650288948] {
    grid-template-columns: 1fr;
  }
  .conversations-panel[_ngcontent-ng-c3650288948] {
    display: none;
  }
  .conversations-panel.mobile-show[_ngcontent-ng-c3650288948] {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
  }
}
@media (max-width: 768px) {
  .messages-page[_ngcontent-ng-c3650288948] {
    grid-template-columns: 1fr;
    grid-template-rows: clamp(60px, 8.5vh, 78px) 1fr;
  }
  .header[_ngcontent-ng-c3650288948] {
    grid-column: 1;
  }
  .sidebar[_ngcontent-ng-c3650288948] {
    display: none;
  }
  .main-content[_ngcontent-ng-c3650288948] {
    grid-row: 2;
  }
  .message-bubble[_ngcontent-ng-c3650288948] {
    max-width: 85%;
  }
  .chat-header[_ngcontent-ng-c3650288948] {
    padding: 16px;
  }
  .messages-container[_ngcontent-ng-c3650288948] {
    padding: 16px;
  }
  .message-input-container[_ngcontent-ng-c3650288948] {
    padding: 16px;
  }
}
/*# sourceMappingURL=/messages.component.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","input","compositionstart","compositionend"],["blur"]);</script>
  <app-root ng-version="22.3.0" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-messages _nghost-ng-c3650288948="" ngh="0"><div _ngcontent-ng-c3650288948="" class="messages-page"><header _ngcontent-ng-c3650288948="" class="header"><div _ngcontent-ng-c3650288948="" class="logo"><i _ngcontent-ng-c3650288948="" class="ph ph-graduation-cap"></i><span _ngcontent-ng-c3650288948="">SkillBridge.TN</span></div><div _ngcontent-ng-c3650288948="" class="header-actions"><button _ngcontent-ng-c3650288948="" class="icon-button"><i _ngcontent-ng-c3650288948="" class="ph ph-bell"></i></button><button _ngcontent-ng-c3650288948="" class="icon-button"><i _ngcontent-ng-c3650288948="" class="ph ph-moon"></i></button><button _ngcontent-ng-c3650288948="" class="icon-button"><i _ngcontent-ng-c3650288948="" class="ph ph-user"></i></button></div></header><aside _ngcontent-ng-c3650288948="" class="sidebar"><div _ngcontent-ng-c3650288948="" class="sidebar-content"><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-house"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-folder"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-clipboard-text"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item active" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-chats"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-calendar-dots"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-shopping-bag"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-chart-bar"></i></div><div _ngcontent-ng-c3650288948="" class="nav-divider"></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-gear"></i></div><div _ngcontent-ng-c3650288948="" class="nav-item" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-sign-out"></i></div></div></aside><main _ngcontent-ng-c3650288948="" class="main-content"><h1 _ngcontent-ng-c3650288948="" class="page-title">Messages</h1><div _ngcontent-ng-c3650288948="" class="messages-layout"><div _ngcontent-ng-c3650288948="" class="conversations-panel glass-card"><div _ngcontent-ng-c3650288948="" class="conversations-list"><div _ngcontent-ng-c3650288948="" class="conversation-item active" jsaction="click:;"><div _ngcontent-ng-c3650288948="" class="avatar"><div _ngcontent-ng-c3650288948="" class="avatar-text">TS</div><span _ngcontent-ng-c3650288948="" class="online-indicator"></span><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-info"><div _ngcontent-ng-c3650288948="" class="conversation-header"><h4 _ngcontent-ng-c3650288948="" class="company-name">Tech Solutions Inc.</h4><span _ngcontent-ng-c3650288948="" class="timestamp">10:24 AM</span></div><p _ngcontent-ng-c3650288948="" class="last-message">Thanks for your interest.</p></div><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-item" jsaction="click:;"><div _ngcontent-ng-c3650288948="" class="avatar"><div _ngcontent-ng-c3650288948="" class="avatar-text">DC</div><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-info"><div _ngcontent-ng-c3650288948="" class="conversation-header"><h4 _ngcontent-ng-c3650288948="" class="company-name">Digital Creators</h4><span _ngcontent-ng-c3650288948="" class="timestamp">Yesterday</span></div><p _ngcontent-ng-c3650288948="" class="last-message">Can you add a 3D version?</p></div><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-item" jsaction="click:;"><div _ngcontent-ng-c3650288948="" class="avatar"><div _ngcontent-ng-c3650288948="" class="avatar-text">SH</div><span _ngcontent-ng-c3650288948="" class="online-indicator"></span><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-info"><div _ngcontent-ng-c3650288948="" class="conversation-header"><h4 _ngcontent-ng-c3650288948="" class="company-name">StartUp Hub</h4><span _ngcontent-ng-c3650288948="" class="timestamp">Mon, Nov 3</span></div><p _ngcontent-ng-c3650288948="" class="last-message">Great! Let's proceed.</p></div><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-item" jsaction="click:;"><div _ngcontent-ng-c3650288948="" class="avatar"><div _ngcontent-ng-c3650288948="" class="avatar-text">CA</div><!--container--></div><div _ngcontent-ng-c3650288948="" class="conversation-info"><div _ngcontent-ng-c3650288948="" class="conversation-header"><h4 _ngcontent-ng-c3650288948="" class="company-name">Creative Agency</h4><span _ngcontent-ng-c3650288948="" class="timestamp">Sun, Nov 2</span></div><p _ngcontent-ng-c3650288948="" class="last-message">Perfect, thank you!</p></div><!--container--></div><!--container--></div></div><div _ngcontent-ng-c3650288948="" class="chat-panel glass-card"><div _ngcontent-ng-c3650288948="" class="chat-header"><div _ngcontent-ng-c3650288948="" class="chat-contact"><div _ngcontent-ng-c3650288948="" class="avatar"><div _ngcontent-ng-c3650288948="" class="avatar-text">TS</div><span _ngcontent-ng-c3650288948="" class="online-indicator"></span><!--container--></div><div _ngcontent-ng-c3650288948="" class="contact-info"><h3 _ngcontent-ng-c3650288948="" class="contact-name">Tech Solutions Inc.</h3><span _ngcontent-ng-c3650288948="" class="contact-status online"> Online </span></div></div><div _ngcontent-ng-c3650288948="" class="chat-actions"><button _ngcontent-ng-c3650288948="" class="icon-button" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-video-camera"></i></button><button _ngcontent-ng-c3650288948="" class="icon-button" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-phone"></i></button></div></div><div _ngcontent-ng-c3650288948="" class="messages-container"><div _ngcontent-ng-c3650288948="" class="message-wrapper received"><div _ngcontent-ng-c3650288948="" class="message-bubble"><p _ngcontent-ng-c3650288948="" class="message-text">Hi! We're interested in your project.</p><div _ngcontent-ng-c3650288948="" class="message-meta"><span _ngcontent-ng-c3650288948="" class="message-time">10:20 AM</span><!--container--></div></div></div><div _ngcontent-ng-c3650288948="" class="message-wrapper sent"><div _ngcontent-ng-c3650288948="" class="message-bubble"><p _ngcontent-ng-c3650288948="" class="message-text">Great! I'll share more details about the customization.</p><div _ngcontent-ng-c3650288948="" class="message-meta"><span _ngcontent-ng-c3650288948="" class="message-time">10:22 AM</span><span _ngcontent-ng-c3650288948="" class="read-status"><i _ngcontent-ng-c3650288948="" class="ph ph-checks"></i><!--container--><!--container--></span><!--container--></div></div></div><div _ngcontent-ng-c3650288948="" class="message-wrapper received"><div _ngcontent-ng-c3650288948="" class="message-bubble"><p _ngcontent-ng-c3650288948="" class="message-text">Thanks for your interest.</p><div _ngcontent-ng-c3650288948="" class="message-meta"><span _ngcontent-ng-c3650288948="" class="message-time">10:24 AM</span><!--container--></div></div></div><!--container--></div><div _ngcontent-ng-c3650288948="" class="message-input-container"><button _ngcontent-ng-c3650288948="" class="icon-button attach-button" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-paperclip"></i></button><input _ngcontent-ng-c3650288948="" type="text" placeholder="Type a message..." class="message-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><button _ngcontent-ng-c3650288948="" class="icon-button emoji-button" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-smiley"></i></button><button _ngcontent-ng-c3650288948="" class="send-button" jsaction="click:;"><i _ngcontent-ng-c3650288948="" class="ph ph-paper-plane-right"></i></button></div></div><!--container--><!--container--></div></main></div></app-messages><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"40":"t0","41":"t3","42":"t9"},"c":{"40":[{"i":"t0","r":1,"t":{"4":"t1","13":"t2"},"c":{"4":[{"i":"t1","r":1}],"13":[]}},{"i":"t0","r":1,"t":{"4":"t1","13":"t2"},"c":{"4":[],"13":[]}},{"i":"t0","r":1,"t":{"4":"t1","13":"t2"},"c":{"4":[{"i":"t1","r":1}],"13":[]}},{"i":"t0","r":1,"t":{"4":"t1","13":"t2"},"c":{"4":[],"13":[]}}],"41":[{"i":"t3","r":1,"t":{"6":"t4","18":"t5"},"c":{"6":[{"i":"t4","r":1}],"18":[{"i":"t5","r":1,"t":{"7":"t6"},"c":{"7":[]}},{"i":"t5","r":1,"t":{"7":"t6"},"c":{"7":[{"i":"t6","r":1,"t":{"1":"t7","2":"t8"},"c":{"1":[{"i":"t7","r":1}],"2":[]}}]}},{"i":"t5","r":1,"t":{"7":"t6"},"c":{"7":[]}}]}}],"42":[]}},{"c":{"0":[{"i":"c3650288948","r":1}]}}]}</script></body></html>`;