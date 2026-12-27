// ==UserScript==
// @name         BetterAMQ
// @namespace    https://github.com/arpia97/BetterAMQ
// @version      1.0.4
// @homepageURL  https://github.com/arpia97/BetterAMQ
// @updateURL    https://raw.githubusercontent.com/arpia97/BetterAMQ/main/BetterAMQ.meta.js
// @downloadURL  https://raw.githubusercontent.com/arpia97/BetterAMQ/main/BetterAMQ.user.js
// @description  Classic Retro home screen with white and dark modes, live friends, and game shortcuts.
// @match        https://animemusicquiz.com/*
// @match        https://*.animemusicquiz.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function startHome() {
    "use strict";

    const byId = id => document.getElementById(id);
    const page = byId("mainPage");
    const loader = byId("loadingScreen");
    const socialPanel = byId("socialTab");
    if (byId("amh-home")) return;
    if (!page || !socialPanel || !byId("mpPlayButton")) {
        const loading = new MutationObserver(() => {
            if (!byId("mainPage") || !byId("socialTab") || !byId("mpPlayButton")) return;
            loading.disconnect();
            startHome();
        });
        loading.observe(document.documentElement, {childList:true, subtree:true});
        return;
    }

    const style = document.createElement("style");
    style.textContent = `/* Layout and palette are scoped to the signed-in home menu. */
html:has(#amh-home) :is(select, .dropdown-menu, .dropdown-menu > li > a, .ui-menu, .ui-menu-item-wrapper,
  .select2-dropdown,.select2-selection,.select2-results__option,[role="listbox"],[role="option"]) {border-radius:0!important}
#amh-select-menu {
  box-sizing:border-box;position:fixed;inset:auto;margin:0;padding:2px;width:max-content;max-width:calc(100vw - 8px);
  overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border:1px solid var(--line);border-radius:0;
  background:var(--paper);color:var(--ink);font:13px/1.35 var(--font);text-align:start
}
#amh-select-menu :is([role="option"],.amh-option-group) {padding:5px 8px;overflow-wrap:anywhere}
#amh-select-menu [role="option"] {cursor:pointer}
#amh-select-menu [role="option"][aria-selected="true"] {font-weight:700}
#amh-select-menu [role="option"]:is(.amh-pointed-option,:hover):not([aria-disabled="true"]) {background:var(--accent);color:var(--on-accent)}
#amh-select-menu :is([aria-disabled="true"],.amh-option-group) {color:var(--muted);cursor:default}
:is(#amh-home, #amh-return, #settingModal, #leaderboardModal, .amh-history-window, .amh-history-menu, .amh-list-picker),
#quizPage, html.amh-playing #qpReturnLobbyVoteContainer, html:is(.amh-playing,.amh-in-room) #gameChatContainer, #amh-quests, #roomBrowserPage, #lobbyPage, .amh-profile-editor,
:is(#storeWindow,#avatarWindow,#battleRoyalPage,#nexusTutorialWindow),
:is(.swal2-popup, .modal, .floatingWindow, .customWindow, .popover, .context-menu-list, .nexusMapWindow, .popoutMessage),
#mhHostModal.amh-solo,#gcEmojiPickerContainer,
:is(#expandLibraryPage, #customQuizCreatorPage, #cqcSaveModal, #customQuizSelectorWindow, #amqdleModal, #amqdlePage, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal, #chatContainer.amh-chat-dock),
html:is(.amh-active,.amh-in-room,.amh-browsing) :is(#playerProfileLayer, .context-menu-list:has(> .cmSocialOnline)) {
  --paper: var(--amh-design-paper,var(--amh-paint-home-and-settings-efeee8,#efeee8));
  --shadow: var(--amh-design-shadow,var(--amh-paint-home-and-settings-333532,#333532));
  --info: var(--amh-design-info,var(--amh-paint-home-and-settings-283d9a,#283d9a));
  color-scheme: light;
  --surface: var(--amh-design-surface,var(--amh-paint-home-and-settings-fffef8,#fffef8));
  --ink: var(--amh-design-ink,var(--amh-paint-home-and-settings-202222,#202222));
  --muted: var(--amh-design-muted,var(--amh-paint-home-and-settings-535652,#535652));
  --line: var(--amh-design-line,var(--amh-paint-home-and-settings-313531,#313531));
  --accent: var(--amh-design-accent,var(--amh-paint-home-and-settings-283d9a,#283d9a));
  --on-accent: var(--amh-design-on-accent,var(--amh-paint-home-and-settings-fffdf4,#fffdf4));
  --hover: var(--amh-design-hover,var(--amh-paint-home-and-settings-d9dddf,#d9dddf));
  --dock: var(--amh-design-dock,var(--surface));
  --tab: var(--amh-design-tab,var(--amh-paint-home-and-settings-d7ddff,#d7ddff));
  --tab-ink: var(--amh-design-tab-ink,var(--amh-paint-home-and-settings-182968,#182968));
  --font: Consolas, "Liberation Mono", monospace;
  font: 15px/1.45 var(--font);
  color: var(--ink);
  text-shadow: none;
  text-align: left;
}
/* The two appearances share the same typography and window geometry. */
:is(#amh-home, #amh-return)[data-mode="dark"],
html:has(#amh-home[data-mode="dark"]) :is(.swal2-popup, .modal, .floatingWindow, .customWindow, .popover, .context-menu-list, .nexusMapWindow, .popoutMessage),
html:has(#amh-home[data-mode="dark"]) #quizPage, html.amh-playing:has(#amh-home[data-mode="dark"]) #qpReturnLobbyVoteContainer,
html:is(.amh-playing,.amh-in-room):has(#amh-home[data-mode="dark"]) #gameChatContainer,
html:has(#amh-home[data-mode="dark"]) :is(#amh-quests,#roomBrowserPage,#lobbyPage,.amh-profile-editor),
html:has(#amh-home[data-mode="dark"]) :is(#storeWindow,#avatarWindow,#battleRoyalPage,#nexusTutorialWindow),
html:has(#amh-home[data-mode="dark"]) :is(#mhHostModal.amh-solo,#gcEmojiPickerContainer),
html:has(#amh-home[data-mode="dark"]) :is(#settingModal,#leaderboardModal,.amh-history-window,.amh-history-menu,.amh-list-picker),
html:has(#amh-home[data-mode="dark"]) :is(#expandLibraryPage, #customQuizCreatorPage, #cqcSaveModal, #customQuizSelectorWindow, #amqdleModal, #amqdlePage, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal, #chatContainer.amh-chat-dock),
html:is(.amh-active,.amh-in-room,.amh-browsing):has(#amh-home[data-mode="dark"]) :is(#playerProfileLayer, .context-menu-list:has(> .cmSocialOnline)) {
  --paper: var(--amh-design-paper,var(--amh-paint-home-and-settings-191b22,#191b22));
  --surface: var(--amh-design-surface,var(--amh-paint-home-and-settings-262933,#262933));
  --ink: var(--amh-design-ink,var(--amh-paint-home-and-settings-f2f1ec,#f2f1ec));
  --muted: var(--amh-design-muted,var(--amh-paint-home-and-settings-c2c2c6,#c2c2c6));
  --line: var(--amh-design-line,var(--amh-paint-home-and-settings-747680,#747680));
  --accent: var(--amh-design-accent,var(--amh-paint-home-and-settings-435cae,#435cae));
  --hover: var(--amh-design-hover,var(--amh-paint-home-and-settings-343a4c,#343a4c));
  --dock: var(--amh-design-dock,var(--amh-paint-home-and-settings-20232c,#20232c));
  --tab: var(--amh-design-tab,var(--amh-paint-home-and-settings-40559d,#40559d));
  --tab-ink: var(--amh-design-tab-ink,var(--amh-paint-home-and-settings-ffffff,#ffffff));
  --shadow: var(--amh-design-shadow,var(--amh-paint-home-and-settings-08090d,#08090d));
  --info: var(--amh-design-info,var(--amh-paint-home-and-settings-c1ccff,#c1ccff));
  color-scheme: dark;
}
/* Keep number entry and keyboard stepping, with no browser spinner in AMQ text fields. */
input[type=number] {appearance:textfield; -moz-appearance:textfield}
input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button {-webkit-appearance:none; margin:0}

/* Non-Bootstrap hover hints emitted by AMQ, Bootstrap Slider and the video player. */
.artistInfoContainer, .nexusPopoverContainer, .slider .tooltip, .video-js .vjs-time-tooltip,
#loadBalanceStatusContainer:hover #loadBalanceStatusMainContainer,
.swInfoPopoutContainer, #lnSettingCommunityQuizContainerMessagePopover:hover {visibility:hidden !important; pointer-events:none !important}
.rbrProgressContainerOuter:hover .rbrPlayerListContainer:not(.open,[popover]) {opacity:0; pointer-events:none}

/* Common popup shells. Feature-specific layouts below can still arrange their own content. */
.modal .modal-content, .floatingWindow .floatingWindowInner, .customWindow, .popover, .context-menu-list {
  background:var(--surface); color:var(--ink); border:1px solid var(--line); border-radius:0;
  box-shadow:3px 3px 0 var(--shadow); font-family:var(--font); text-shadow:none;
}
.modal .modal-header, .floatingWindow .floatingWindowHeader, .customWindow .floatingWindowHeader, .popover .popover-title {
  background:var(--accent); color:var(--on-accent); border-bottom:1px solid var(--line); border-radius:0;
}
.modal .modal-title, .floatingWindow .floatingWindowTitle, .popover .popover-title {
  color:inherit; font-family:var(--font); text-shadow:none;
}
.modal .modal-body, .floatingWindow .floatingWindowContent, .popover .popover-content {background:var(--surface); color:var(--ink)}
.modal .modal-footer {background:var(--paper); border-color:var(--line)}
.modal .modal-footer .btn {border:1px solid var(--line); border-radius:0; background:var(--surface); color:var(--ink); text-shadow:none}
.modal .modal-footer .btn-primary {background:var(--accent); color:var(--on-accent)}
.context-menu-list .context-menu-item {color:var(--ink); background:var(--surface)}
.context-menu-list .context-menu-hover {background:var(--hover)}
.context-menu-list .context-menu-disabled {color:var(--muted)}

/* SweetAlert2 supplies AMQ's notices, confirmations, form prompts and validation messages. */
.swal2-container .swal2-popup {
  box-sizing:border-box; max-width:calc(100vw - 24px); padding:0; gap:0; border:1px solid var(--line);
  border-radius:0; background:var(--surface); color:var(--ink); box-shadow:4px 4px 0 var(--shadow);
  font:14px/1.45 var(--font); --swal2-background:var(--surface); --swal2-color:var(--ink);
}
.swal2-popup .swal2-title {
  padding:10px 14px; margin:0; border-bottom:1px solid var(--line); background:var(--accent);
  color:var(--on-accent); text-align:start; font:700 17px/1.4 var(--font); overflow-wrap:anywhere;
}
.swal2-popup:has(.swal2-close:not([style*="display: none"])) .swal2-title {padding-inline-end:44px}
.swal2-popup .swal2-close {width:28px; height:28px; margin:6px; color:var(--on-accent); background:var(--accent); border:1px solid currentColor; border-radius:0}
.swal2-popup .swal2-html-container {margin:0; padding:12px 14px; text-align:start; color:var(--ink); overflow-wrap:anywhere; font:inherit}
.swal2-popup :is(.swal2-input,.swal2-select,.swal2-textarea,.swal2-file) {
  box-sizing:border-box; width:calc(100% - 28px); min-width:0; margin:12px 14px; padding:6px 8px;
  border:1px solid var(--line); border-radius:0; background:var(--paper); color:var(--ink); box-shadow:none; font:inherit;
}
.swal2-popup :is(.swal2-input,.swal2-select) {height:36px}
.swal2-popup :is(.swal2-input,.swal2-textarea)::placeholder {color:var(--muted)}
.swal2-popup :is(.swal2-radio,.swal2-checkbox,.swal2-range) {background:var(--surface); color:var(--ink); accent-color:var(--accent)}
.swal2-popup .swal2-validation-message, .swal2-popup .swal2-footer {margin:0; padding:8px 14px; background:var(--paper); color:var(--ink); border-top:1px solid var(--line)}
.swal2-popup .swal2-actions {box-sizing:border-box; justify-content:flex-end; width:100%; margin:0; padding:9px 14px; gap:6px; border-top:1px solid var(--line); background:var(--paper)}
.swal2-popup .swal2-actions button.swal2-styled {min-width:70px; margin:0; padding:5px 12px; border:1px solid var(--line); border-radius:0; background:var(--surface) !important; color:var(--ink); font:inherit; box-shadow:none}
.swal2-popup .swal2-actions button.swal2-confirm {background:var(--accent) !important; color:var(--on-accent)}
.swal2-popup .swal2-actions button.swal2-deny {border-color:currentColor; color:var(--ink)}
.swal2-popup .swal2-actions button:hover, .swal2-popup :focus-visible {outline:2px solid var(--info); outline-offset:-2px}
.swal2-container .swal2-popup.swal2-toast {padding:8px 12px; gap:6px}
.swal2-popup.swal2-toast .swal2-title {padding:0; border:0; background:transparent; color:var(--ink); font-size:14px}

#amh-home, #amh-home *, #amh-home ::before, #amh-home ::after, #amh-return {
  border-radius: 0 !important;
}
#amh-home {display: flex; flex-direction: column; position: fixed; inset: 0; z-index: 4; overflow: auto; overscroll-behavior: contain; background: var(--paper)}
#amh-home[hidden], #amh-return[hidden], #amh-home [hidden], #amh-notice:empty {display: none !important}
#amh-home .amh-shell {flex: none; width: min(100%, 1512px); margin: auto; padding: clamp(16px, 3vh, 32px) clamp(18px, 4vw, 64px); box-sizing: border-box}
#amh-home button.amh-btn, #amh-return {appearance: none; font-family: var(--font); cursor: pointer; color: var(--ink); background: transparent; text-shadow: none}
#amh-home button.amh-btn:focus-visible, #amh-return:focus-visible {outline: 2px solid var(--accent); outline-offset: 2px; z-index: 1}
#amh-home .amh-appearance {display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; padding: 12px 16px; border-top: 1px solid var(--line); font-size: 13px}
#amh-home .amh-picker {display: inline-flex; border: 1px solid var(--line)}
#amh-home .amh-picker button, #amh-return {border: 0; padding: 7px 12px; font-size: 13px; font-weight: 600}
#amh-home .amh-picker button[aria-pressed="true"] {background: var(--accent); color: var(--on-accent)}
#amh-return {position: fixed; top: 14px; right: 16px; z-index: 210; background: var(--surface); border: 1px solid var(--line)}
#amh-home .amh-layout {display: grid; grid-template-columns: minmax(244px,1fr) minmax(276px,1.65fr) minmax(194px,.82fr); gap: clamp(16px,2.7vw,42px); align-items: start}
#amh-home .amh-stack {display: grid; gap: 18px; min-width: 0}
#amh-home .amh-card {min-width: 0; background: var(--surface); border: 1px solid var(--line)}
#amh-home button.amh-profile {display: flex; align-items: center; text-align: left; gap: 13px; width: 100%; padding: 16px; background: var(--surface)}
#amh-home .amh-profile:hover, #amh-home .amh-link:hover {background: var(--hover)}
#amh-home .amh-avatar {position: relative; display: grid; place-items: center; width: 46px; height: 46px; flex: none; overflow: hidden; background: var(--hover)}
#amh-home .amh-avatar img {position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain}
#amh-home .amh-avatar:has(img:not([hidden])) > span {display: none}
#amh-home .amh-account {flex: 1; min-width: 0}
#amh-home :is(.amh-name,.amh-level) {display: block; white-space: nowrap; text-overflow: ellipsis; overflow: hidden}
#amh-home .amh-name {font-size: 19px}
#amh-home .amh-level {font-size: 13px; color: var(--muted)}
#amh-home h2 {margin: 0; padding: 13px 16px; color: var(--ink); font: 650 16px/1.3 var(--font); text-shadow: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-dock {position: relative; height: clamp(255px,48vh,550px); min-width: 0; color-scheme: inherit}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-dock > #socialTab {position: relative !important; inset: auto !important; width: 100% !important; height: 100% !important; min-width: 0 !important; max-width: none !important; margin: 0 !important; transform: none !important; transition: none !important; box-shadow: none; overflow: hidden; background: var(--dock); color: var(--amh-paint-home-and-settings-ecf1f0,#ecf1f0); text-align: left}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusResizeHandle {display: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #friendlist {scrollbar-color: var(--amh-paint-home-and-settings-778787,#778787) var(--dock); scrollbar-width: thin}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #friendlist::-webkit-scrollbar-thumb {border-radius: 0; background: var(--amh-paint-home-and-settings-778787,#778787)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #friendlist::-webkit-scrollbar-track {border-radius: 0; background: var(--dock)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusSearchWrap,.amqFriendPlusAllUsersSearchWrap) {background: transparent; padding: 3px 5px; border: 1px solid var(--amh-paint-home-and-settings-576065,#576065); box-shadow: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusSearchInput,.amqFriendPlusAllUsersSearchInput) {background: transparent; color: var(--amh-paint-home-and-settings-e4e9ea,#e4e9ea); box-shadow: none; font-family: var(--font); font-weight: 400; letter-spacing: normal}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab input::placeholder {text-transform: none; letter-spacing: normal; color: var(--amh-paint-home-and-settings-a6b2b4,#a6b2b4)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusAvatarWrap {width: 39px; height: 39px; flex-basis: 39px}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusRow {min-height: 60px; background: transparent !important; box-shadow: none !important; border-bottom: 1px solid var(--amh-paint-home-and-settings-3a4347,#3a4347)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusMeta {min-height: 44px; justify-content: center}
#amh-home .amh-modes {display: grid}
#amh-home .amh-mode {position: relative; display: flex; align-items: center; gap: 16px; min-height: clamp(48px,8vh,84px); padding: 8px 16px; text-align: left; font-size: clamp(18px,1.65vw,26px); font-weight: 600; border: 0; border-top: 1px solid var(--line)}
#amh-home .amh-mode:last-child {border-bottom: 1px solid var(--line)}
#amh-home .amh-arrow {margin-left: auto; color: var(--muted); font: 18px/1 var(--font)}
#amh-home .amh-mode .amh-icon {display: none}
#amh-home .amh-link {display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; padding: 13px 0; border: 0; border-top: 1px solid var(--line); font-size: 15px}
#amh-home .amh-link .amh-icon {width: 17px; color: var(--muted); text-align: center; font-size: 13px}
#amh-home .amh-tools {padding: 0}
#amh-home .amh-tools .amh-link {box-sizing: border-box; padding-inline: 16px}
#amh-home .amh-tools .amh-link:focus-visible {background: var(--hover); outline-offset: -2px}
#amh-home .amh-server {display: flex; align-items: baseline; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted)}
#amh-home .amh-server button {margin-left:auto;padding:3px 9px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit}
#amh-home .amh-server button:hover {background:var(--hover)}
#amh-home [data-quality] {--health:var(--muted)}
#amh-home [data-quality="Good"] {--health:var(--amh-paint-home-and-settings-206438,#206438)}
#amh-home [data-quality="Okay"] {--health:var(--amh-paint-home-and-settings-795b00,#795b00)}
#amh-home [data-quality="Poor"] {--health:var(--amh-paint-home-and-settings-9d4915,#9d4915)}
#amh-home :is([data-quality="Bad"],[data-quality="Offline"]) {--health:var(--amh-paint-home-and-settings-a32e3f,#a32e3f)}
#amh-home[data-mode="dark"] [data-quality="Good"] {--health:var(--amh-paint-home-and-settings-86d5a0,#86d5a0)}
#amh-home[data-mode="dark"] [data-quality="Okay"] {--health:var(--amh-paint-home-and-settings-eed178,#eed178)}
#amh-home[data-mode="dark"] [data-quality="Poor"] {--health:var(--amh-paint-home-and-settings-ffa66c,#ffa66c)}
#amh-home[data-mode="dark"] :is([data-quality="Bad"],[data-quality="Offline"]) {--health:var(--amh-paint-home-and-settings-ff929d,#ff929d)}
#amh-home .amh-quality,#amh-video-servers .amh-regions button span:last-child {color:var(--health)}
#amh-video-servers {position:fixed;inset:50% auto auto 50%;transform:translate(-50%,-50%);margin:0;width:min(340px,94vw);padding:0;max-height:90dvh;overflow:auto;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:14px/1.4 var(--font)}
#amh-video-servers::backdrop {background:#0006}
#amh-video-servers header,#amh-video-servers .amh-regions button {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px}
#amh-video-servers header {background:var(--accent);color:var(--on-accent);touch-action:none;cursor:move}
#amh-video-servers header button {width:26px;height:26px;padding:0;border:1px solid currentColor;background:transparent;color:inherit;font:700 16px/1 var(--font)}
#amh-video-servers .amh-regions {padding:8px}
#amh-video-servers .amh-regions button {width:100%;border:1px solid transparent;border-bottom-color:var(--line);background:var(--paper);color:var(--ink);font:inherit}
#amh-video-servers .amh-regions button[aria-pressed=true] {border:1px solid var(--accent);box-shadow:inset 3px 0 var(--accent);font-weight:bold}
#amh-video-servers .amh-regions button:enabled:hover {background:var(--hover)}
#amh-home #amh-patch-notes {
  box-sizing:border-box;width:min(550px,calc(100% - 24px));max-height:calc(100dvh - 24px);
  padding:0;border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);
  box-shadow:3px 3px var(--shadow);font:14px/1.45 var(--font);text-align:start
}
#amh-patch-notes[open] {display:grid;grid-template-rows:auto minmax(0,1fr) auto;overflow:hidden}
#amh-patch-notes::backdrop {background:#0006}
#amh-patch-notes header,#amh-patch-notes footer {display:flex;align-items:center;gap:8px;padding:8px 12px}
#amh-patch-notes header {justify-content:space-between;background:var(--accent);color:var(--on-accent)}
#amh-home #amh-patch-notes h2 {display:block;margin:0;padding:0;border:0;color:inherit;font:700 16px/1.4 var(--font)}
#amh-home #amh-patch-notes h2::after {display:none}
#amh-patch-notes ul {min-height:0;margin:0;padding:12px 16px 12px 34px;overflow:auto;scrollbar-width:thin}
#amh-patch-notes li {display:list-item;list-style:disc outside}
#amh-patch-notes li+li {margin-top:8px}
#amh-patch-notes footer {justify-content:flex-end;background:var(--paper);border-top:1px solid var(--line)}
#amh-patch-notes button {min-height:30px;padding:4px 12px;border:1px solid var(--line);background:var(--accent);color:var(--on-accent);font:inherit;cursor:pointer}
#amh-patch-notes header button {display:grid;place-items:center;width:28px;min-height:28px;padding:0;border-color:currentColor;font:700 17px/1 var(--font)}
#amh-patch-notes button:focus-visible {outline:2px solid currentColor;outline-offset:-4px}
#amh-home #amh-notice {margin-top: 18px; color: var(--ink)}
/* Classic desktop windows, striped title bars and a raised command list. */
#amh-home .amh-card, #amh-home .amh-modes {box-shadow: 3px 3px var(--shadow)}
#amh-home .amh-modes {border: 1px solid var(--line); background: var(--surface)}
#amh-home h2 {display: flex; align-items: center; gap: 12px; font-weight: 700; border-bottom: 1px solid var(--line)}
#amh-home h2::after {content: ""; height: 5px; flex: 1; border-block: 1px solid var(--line)}
#amh-home .amh-mode:first-child {background: var(--accent); color: var(--on-accent); border-top: 0}
#amh-home .amh-mode:first-child .amh-arrow {color: inherit}
#amh-home .amh-mode:last-child {border-bottom: 0}
#amh-home .amh-mode:hover {background: var(--ink); color: var(--paper)}
#amh-home .amh-mode:hover .amh-arrow {color: inherit}
#amh-home .amh-link:first-of-type {border-top: 0}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTabContainer {top: 0; bottom: 48px !important; height: calc(100% - 48px) !important}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter {display: grid; grid-template-columns: 1fr 1fr 68px; align-items: stretch; gap: 4px; left: 0; right: 0; bottom: 0; width: 100%; height: 48px; padding: 6px; margin: 0; box-sizing: border-box; background: var(--dock); border-top: 1px solid var(--line); box-shadow: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter .socialFooterTab {position: relative; inset: auto; float: none; width: auto; height: 100%; min-width: 0; margin: 0; padding: 0; border: 0; background: transparent; color: var(--amh-paint-home-and-settings-d1d4d4,#d1d4d4); box-shadow: none; transform: none; overflow: visible}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter .socialFooterTab:hover {background: var(--amh-paint-home-and-settings-30383b,#30383b)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter .socialFooterTab.selected {background: var(--tab); color: var(--tab-ink)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter :is(.socialFooterTab > *, .socialTabBottomTextContainer, .socialTabBottomTextContainerInner, #socialTabFriendsText, #socialTabAllText, #socialTabProfileText) {transform: none; box-shadow: none; text-shadow: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter :is(.socialTabBottomTextContainer, .socialTabBottomTextContainerInner, #socialTabFriendsText, #socialTabAllText, #socialTabProfileText) {display: grid; place-items: center; position: static; inset: auto; width: 100%; height: 100%; margin: 0; padding: 0; font: 600 13px/1.15 var(--font); color: inherit}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter #socialTabProfileText {padding-right: 20px}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter #socialTabProfileText > i {font-size: 17px; margin: 0}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter #socialTabStatusOuterCircle {position: absolute; top: 50%; right: 4px; left: auto; margin: 0; transform: translateY(-50%); background: transparent; width: 24px; height: 24px; z-index: 11; box-shadow: none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socailTabFooter #socialTabStatusInnerCircle {width: 24px; height: 24px; margin: 0; box-sizing: border-box; border: 6px solid transparent; background-clip: padding-box; cursor: pointer; box-shadow: none}
/* The native list and Friend List Plus share the same light panel in White mode. */
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab,
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(#socialTabContainer,#friendlist,#allUserList,.stPlayerName,.amqFriendPlusSection) {
  background: var(--surface);
  color: var(--ink);
}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.socialTabPlayerEntry,.amqFriendPlusSearchInput,.amqFriendPlusAllUsersSearchInput,.amqFriendPlusRoomValue,.amqFriendPlusRoomLabel,.amqFriendPlusAlertLabel) {color: var(--ink)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusRoomName,.amqFriendPlusRoomId,.amqFriendPlusLock),
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab input::placeholder {color: var(--muted)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusSectionTitle,.amqFriendPlusSettingsHeader,.amqFriendPlusAlertModeSelect,.amqFriendPlusAlertModeSelect option,.amqFriendPlusSearchGearButton,.amqFriendPlusActionButton) {
  background-color: var(--paper);
  color: var(--ink);
}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusAvatarWrap,.amqFriendPlusSearchWrap,.amqFriendPlusAllUsersSearchWrap) {background-color: var(--surface)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusRow {border-bottom-color: var(--amh-paint-home-and-settings-cccac1,#cccac1)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusFavoriteToggle {color: var(--amh-paint-home-and-settings-725513,#725513)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amqFriendPlusRemoveButton {color: var(--amh-paint-home-and-settings-97343b,#97343b)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .socialFooterTab:not(.selected) {color: var(--muted)}
html:has(#amh-home[data-mode="white"]) :is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.socialFooterTab:not(.selected):hover,.socialTabPlayerEntry.profileOpen .stPlayerName,.amqFriendPlusSectionTitle:hover) {background-color: var(--hover)}
/* Keep the chat layer and floating windows available when the footer chrome is gone. */
html.amh-active #footerMenuBar {background: transparent !important; box-shadow: none !important; pointer-events: none}
html.amh-active :is(#footerMenuBarBackground,#mainMenuSocialButton,#rightMenuBarPartContainer,#xpOuterContainer,#currencyContainer,#menuBarOptionContainer,#optionsContainer,#loadBalanceStatusContainer) {display: none !important}
html.amh-active #activeChatScrollContainer {pointer-events: none}
html.amh-active #activeChatScrollContainer > * {pointer-events: auto}
html.amh-active #mainMenu, html.amh-active #mpNewsContainer, html.amh-active #mpAvatarDriveContainer, html.amh-active #mpPromoOuterContainer {visibility: hidden}
@media (min-width: 961px) {
  #amh-home .amh-layout {--row: clamp(69px, 10.8vh, 96px); align-items: stretch}
  #amh-home .amh-stack {grid-template-rows: var(--row) 1fr; gap: 12px}
  #amh-home .amh-friends, #amh-home .amh-shortcuts {display: flex; flex-direction: column}
  #amh-home .amh-dock {flex: 1; height: auto; min-height: 255px}
  #amh-home .amh-modes {height: 100%; grid-auto-rows: minmax(var(--row), 1fr)}
  #amh-home .amh-tools {display: flex; flex-direction: column; flex: 1}
  #amh-home .amh-link {flex: 1}
}
@media (max-width: 960px) {
  #amh-home .amh-layout {grid-template-columns: minmax(245px, .85fr) minmax(270px, 1.3fr); grid-template-areas: "social play" "tools play"}
  #amh-home .amh-stack {grid-area: social}
  #amh-home .amh-play {grid-area: play}
  #amh-home .amh-shortcuts {grid-area: tools}
  #amh-home .amh-dock {height: 240px}
}
@media (max-width: 620px) {
  #amh-home .amh-layout {grid-template-columns: minmax(0,1fr); grid-template-areas: "play" "tools" "social"; gap: 20px}
  #amh-home .amh-mode {min-height: 50px}
  #amh-home .amh-dock {height: 300px}
}
/* The search and the footer stay in place while the active roster scrolls. */
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search {display: flex; align-items: center; flex: none; min-height: 46px; gap: 9px; padding: 6px 12px; border-bottom: 1px solid var(--line); color: var(--muted)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search:focus-within {box-shadow: inset 3px 0 var(--accent)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search input {flex: 1; min-width: 0; width: 100%; padding: 5px 0; border: none; outline: none; background: var(--surface); color: var(--ink); font: 14px/1.4 var(--font)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search input::placeholder {color: var(--muted); opacity: 1}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-friend-settings {border: 1px solid var(--line); padding: 3px 7px; background: var(--surface); color: var(--ink)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search-empty {display: block; padding: 6px 12px; font-size: 12px; background: var(--surface); color: var(--muted)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.amqFriendPlusSearchWrap,.amqFriendPlusAllUsersSearchWrap,[data-amh-filtered]) {display: none !important}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #friendlist[data-amh-searching] :is(#offlineFriends,#friendOfflineList,:is(h3,h4,h5):has(+ #friendOfflineList),.amqFriendPlusSection:not(:has(.amqFriendPlusRow:not([data-amh-filtered])))) {display: none !important}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #friendlist[data-amh-searching] .amqFriendPlusSection.is-collapsed .amqFriendPlusList {display: block}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTabContainer {overflow: hidden !important}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTabContainer > :is(.ps__scrollbar-x-rail,.ps__scrollbar-y-rail) {display: none !important}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(#friendlist,#allUserList) {
  height: 100% !important; min-height: 0; max-height: 100%; box-sizing: border-box;
  overflow-x: hidden !important; overflow-y: scroll !important; overscroll-behavior: contain;
  scrollbar-gutter: stable; scrollbar-width: auto; scrollbar-color: var(--muted) var(--paper);
}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(#friendlist,#allUserList)::-webkit-scrollbar {width: 12px}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(#friendlist,#allUserList)::-webkit-scrollbar-track {background: var(--paper); border-radius: 0}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(#friendlist,#allUserList)::-webkit-scrollbar-thumb {background: var(--muted); border: 2px solid var(--paper); border-radius: 0}
/* AMQ mounts these interactive windows in separate document layers. */
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.playerProfileContainer,.amqProfilePlus),
html.amh-active .context-menu-list:has(> .cmSocialOnline) {
  border: 1px solid var(--line); border-radius: 0; background: var(--surface); color: var(--ink);
  box-shadow: 3px 3px var(--shadow); text-shadow: none; font: 13px/1.35 var(--font);
}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.playerProfileContainer,.amqProfilePlus) * {border-radius: 0; text-shadow: none}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppHeaderText {background: var(--accent); color: var(--on-accent)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.ppPlayerName,.ppPlayerOriginalName,.ppPlayerLevel,.ppHeaderText .close) {color: var(--on-accent) !important; font-family: var(--font)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppImageContainer {background: var(--paper); border-right: 1px solid var(--line)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppPlayerLevelLine {background: var(--on-accent); opacity: .45}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppPlayerLevelContainerInnser {background: var(--accent); border: 0; padding-inline: 5px}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppPlayerLevelLowerBoarder {display: none}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppBadgeContainer {background: var(--paper); box-shadow: none; border-bottom: 1px solid var(--line)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppBadgeNoBadgeText {color: var(--muted); font-size: 14px}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppStatsRow {background: var(--surface); border-bottom: 1px solid var(--hover)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.ppStatsNameContainer,.ppStatsValueContainer,.ppFooterText),
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.ppStatsNameContainer,.ppStatsValueContainer,.ppFooterText) > :not(.ppStatsHider) {transform: none}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppStatsNameContainer {width: 52%; margin: 0; border: 0; padding-inline: 8px; text-align: left; background: var(--paper); color: var(--muted)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppStatsValueContainer {width: 48%; padding-inline: 8px; background: var(--surface); border: 0}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.ppStatsRow a,.amqProfilePlus a) {color: var(--info)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer :is(.ppStatsHider,.ppBadgeOptions) {background: var(--surface); color: var(--ink)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterContainer {background: var(--paper); border-top: 1px solid var(--line)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterText {margin: 0; padding-inline: 8px; width: 40%; background: transparent; text-align: left}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterText h3 {font: 600 13px/25px var(--font)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterOptions {width: 60%; text-align: right}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterOptionIcon {color: var(--ink); background: transparent}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppFooterOptionIcon:not(.disabled):hover {background: var(--accent); color: var(--on-accent)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus {--app-accent: var(--info) !important; --app-accent-soft: var(--hover) !important}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus :is(.appMain,.appHeader,.appRow,.appEditor,.appPanel,.appToolbar,.appInfoBar,.appFooter,.appTabs,.appScroll) {background: var(--surface); color: var(--ink); box-shadow: none; border-color: var(--line)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus .appHeaderArt {display: none}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus :is(.appAvatar,.appIconButton,.appFooterButton,.appEditButton,.appTab,.appLevel,.appSearch,.appListSelect,.appEditorTop,.appButton) {background: var(--paper); color: var(--ink); box-shadow: none; border-color: var(--line)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus :is(.appRowLabel,.appEmpty,.appHint,.appMetaLine,.appListLine,.appGroupTitle,.appInfoDescription) {color: var(--muted)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus :is(.appIdentity,.appRowValue,.appMetaValue,.appInfoTitle) {color: var(--ink)}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .amqProfilePlus :is(.appTab.is-active,.appFooterButton:hover,.appIconButton:hover,.appDone) {background: var(--accent); color: var(--on-accent)}
html.amh-active .context-menu-list:has(> .cmSocialOnline) {padding: 3px; min-width: 152px}
html.amh-active .context-menu-list:has(> .cmSocialOnline) > .context-menu-item {padding: 6px 10px 6px 27px; color: var(--ink); background: var(--surface); border-radius: 0}
html.amh-active .context-menu-list:has(> .cmSocialOnline) > .context-menu-item::before {content: ""; left: 9px; width: 8px; height: 8px; border: 1px solid var(--muted); background: currentColor}
html.amh-active .context-menu-list:has(> .cmSocialOnline) > .context-menu-hover {color: var(--on-accent); background: var(--accent)}

/* Bootstrap owns opening, focus and dismissal. The dialog is centered independently
   of its content and Bootstrap's scrollbar-compensation padding. */
#settingModal {position:fixed; inset:0; overflow:hidden; text-shadow:none; font-size:14px}
#settingModal *, #settingModal ::before, #settingModal ::after {border-radius:0 !important; text-shadow:none}
#settingModal .modal-dialog {
  position:absolute; top:50%; left:50%; margin:0; width:min(960px, calc(100% - 32px));
  max-width:none; transform:translate(-50%, -50%); transition:none;
}
#settingModal .modal-content {
  background:var(--surface); color:var(--ink); border:1px solid var(--line); padding:0;
  box-shadow:4px 4px 0 var(--shadow); max-height:calc(100dvh - 32px); overflow:auto;
}
#settingModal.amh-settings-ready .modal-content {
  display:grid; grid-template:"head head" auto "nav body" minmax(0,1fr) / 150px minmax(0,1fr);
  height:min(626px, calc(100dvh - 32px)); overflow:hidden;
}
#settingModal .modal-header {
  grid-area:head; position:relative; padding:13px 56px 13px 20px; color:var(--on-accent);
  background:var(--accent); border:0; border-bottom:1px solid var(--line); text-align:left;
}
#settingModal .modal-header :is(.modal-title,h3,h4,h5) {margin:0; color:inherit; font:700 21px/1.25 var(--font); text-align:left}
#settingModal .modal-header .close {
  position:absolute; right:12px; top:50%; transform:translateY(-50%); margin:0;
  display:grid; place-items:center; width:30px; height:30px; line-height:1;
  background:transparent; border:1px solid currentColor; color:inherit; opacity:1;
}
#settingModal .modal-header .close:hover {background:var(--on-accent); color:var(--accent)}
#settingModal .tabContainer {
  grid-area:nav; display:flex; flex-direction:column; gap:4px; height:auto; min-width:0;
  margin:0; padding:14px 8px; background:var(--paper); border:0; border-right:1px solid var(--line); overflow:auto;
}
#settingModal .tabContainer > .tab {
  display:flex; align-items:center; float:none; flex:none; width:100%; min-width:0; height:auto;
  margin:0; padding:10px 12px; background:transparent; color:var(--muted);
  text-align:left; cursor:pointer; font:700 14px/1.3 var(--font); border:1px solid transparent;
}
#settingModal .tabContainer > .tab::before {display:none}
#settingModal .tabContainer > .tab > * {margin:0; color:inherit; font:inherit}
#settingModal .tabContainer > .tab:hover {background:var(--hover);color:var(--ink)}
#settingModal .tabContainer > .tab.selected {background:var(--tab); color:var(--tab-ink); border-color:var(--line); box-shadow:inset 3px 0 var(--accent)}
#settingModal .amh-settings-body {
  grid-area:body; min-width:0; min-height:0; overflow:auto; overscroll-behavior:contain;
  scrollbar-gutter:stable; scrollbar-color:var(--line) var(--paper);
  background:var(--surface); border:0; padding:18px clamp(12px,2.1vw,26px);
}
#settingModal .amh-settings-body .modal-body {padding:0; background:none; border:0}
#settingModal .amh-list-choice-source {display:none !important}
#settingModal .amh-anime-list {height:auto; min-height:0; padding-bottom:10px}
#settingModal .amh-anime-list > :last-child {margin-bottom:0}
#settingModal .settingContentContainer {max-width:100%; color:var(--ink); font:14px/1.5 var(--font)}
#settingModal .settingContentContainer .row {margin:0 0 14px}
#settingModal .settingContentContainer :is(h3,h4) {color:var(--info); font:700 16px/1.3 var(--font); margin:16px 0 10px; text-align:left}
#settingModal .settingContentContainer p {color:var(--muted); margin:0 0 14px; line-height:1.55}
#settingModal .settingContentContainer label {color:inherit}
#settingModal .amh-setting-group {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));
  gap:14px 20px; margin:0 0 16px; padding:14px 16px 18px; background:var(--paper); border:1px solid var(--line);
}
#settingModal .amh-setting-group > h3 {grid-column:1/-1; margin:0; padding-bottom:8px; border-bottom:1px solid var(--line)}
#settingModal .amh-setting-group > :is(.row,.container,.container-fluid) {grid-column:1/-1; margin:0; width:100%; padding:0}
#settingModal .amh-setting-group > [class*="col-"] {width:auto; float:none; margin:0; padding:0; min-width:0}
#settingModal .amh-settings-block {padding:12px; background:var(--paper); border:1px solid var(--line)}
#settingModal .settingContentContainer .checkboxContainer {flex-wrap:wrap; gap:6px}
#settingModal .settingContentContainer .checkboxContainer > div {margin:0; min-width:0}
#settingModal :is(input[type=text],input[type=number],input[type=search],select,textarea,.form-control) {
  max-width:100%; background:var(--surface); color:var(--ink); border:1px solid var(--line);
  box-shadow:none; font-family:inherit;
}
#settingModal :is(button.btn,.btn,input[type=button]) {background:var(--paper); color:var(--ink); border:1px solid var(--line); box-shadow:none; font-family:inherit}
#settingModal :is(.btn-primary,.btn.active,.btn:hover) {background:var(--accent); color:var(--on-accent)}
#settingModal :is(input,select) {accent-color:var(--accent)}
#settingModal .customCheckbox {
  width:19px; height:19px; background:var(--surface); border:1px solid var(--line); box-shadow:none;
}
#settingModal .customCheckbox > input[type=checkbox] {visibility:visible; opacity:0; inset:0; width:100%; height:100%; margin:0}
#settingModal .customCheckbox:has(>input:checked) {background:var(--accent)}
#settingModal .customCheckbox > label {inset:0; margin:0; color:var(--on-accent); font-size:14px !important; line-height:17px; text-align:center; cursor:pointer}
#settingModal .customCheckbox .fa-check {transform:none}
#settingModal :focus-visible, #settingModal .customCheckbox:has(:focus-visible) {outline:2px solid var(--info); outline-offset:2px}
#settingModal :is(.smDropdownCurrent,.smDropdownContainer,#smCustomListModeContainer) {background:var(--surface); color:var(--ink); border:1px solid var(--line); box-shadow:none; font:inherit}
#settingModal .smDropdownCurrent {padding:4px 20px 4px 8px}
#settingModal .smDropdownOption {opacity:1; padding:3px 8px}
#settingModal :is(.smDropdownOption:hover,.smDropdownOption.selected,.smCustomListModeOption.selected) {color:var(--tab-ink);background:var(--tab)}
#settingModal .smCustomListModeOption {border-color:var(--line)}
#settingModal .smCustomListModeOption:hover {background:var(--hover);color:var(--ink)}
#settingModal .slider.slider-horizontal {max-width:calc(100% - 32px)}
#settingModal .slider-track {background:var(--hover); border:1px solid var(--line); box-shadow:none}
#settingModal .slider-selection {background:var(--accent); box-shadow:none}
#settingModal .slider-handle {background:var(--accent); border:1px solid var(--line); box-shadow:none}
#settingModal .slider-tick {background:var(--surface); border:1px solid var(--line); box-shadow:none}
#settingModal .slider-tick.in-selection {background:var(--accent)}
#settingModal .slider-tick-label {color:var(--muted); font-size:12px}
#settingModal :is(.disabled,:disabled) {opacity:.55}
#settingModal .settingContentContainer :is(table,th,td) {border-color:var(--line)}
@media(max-width:760px) {
  #settingModal.amh-settings-ready .modal-content {grid-template:"head" auto "nav" auto "body" minmax(0,1fr) / minmax(0,1fr)}
  #settingModal .tabContainer {flex-direction:row; gap:2px; padding:5px; border:0; border-bottom:1px solid var(--line)}
  #settingModal .tabContainer > .tab {flex:1 0 auto; width:auto; justify-content:center; padding:8px 6px; font-size:13px}
  #settingModal .tabContainer > .tab.selected {box-shadow:inset 0 -2px var(--accent)}
}
@media(max-width:560px) {
  #settingModal .modal-dialog {width:calc(100% - 16px)}
  #settingModal.amh-settings-ready .modal-content {height:min(690px,calc(100dvh - 20px)); max-height:calc(100dvh - 20px)}
  #settingModal .modal-header {padding:9px 48px 9px 12px}
  #settingModal .amh-settings-body {padding:12px 10px}
  #settingModal .amh-setting-group {padding:10px; gap:12px}
  #settingModal .settingContentContainer .row > [class*="col-"] {float:none; width:100%; margin:0 0 10px}
}
#settingModal .settingContentContainer .amh-settings-heading,
#settingModal .settingContentContainer h3:not(.amh-setting-group > h3) {
  margin:4px 0 14px; padding:0 0 8px; border-bottom:1px solid var(--line);
}
#settingModal .amh-setting-group [class*="col-"]:has(> .customCheckbox):not(:has(.checkboxContainer)) {
  display:flex; flex-direction:column; align-items:center; justify-content:flex-start; gap:5px;
}
#settingModal .amh-setting-group [class*="col-"]:has(> .customCheckbox) > label {margin:0}
#settingModal .amh-setting-group > [class*="col-"]:has(> .customCheckbox) {text-align:center}
#settingModal input[type=color] {background:var(--surface); border:1px solid var(--line); padding:2px; cursor:pointer}

/* Settings use one reading order, with each caption on the left and its value on the right. */
#settingModal :is(.tooltip,.amh-replaced-slider) {display:none !important}
#settingModal .settingContentContainer {--setting-gap:clamp(10px,2vw,20px)}
#settingModal .settingContentContainer :is(.amh-setting-group,.amh-settings-section) {
  display:block; margin:0 0 14px; padding:0 16px 8px; background:var(--surface); border:1px solid var(--line);
}
#settingModal .settingContentContainer :is(.amh-setting-group,.amh-settings-section) > :is(h2,h3,h4):first-child {
  margin:0 -16px 4px; padding:9px 16px; color:var(--info); background:var(--paper);
  border:0; border-bottom:1px solid var(--line); font:700 15px/1.4 var(--font); text-align:left;
}
#settingModal .amh-setting-group > div, #settingModal .amh-setting-group .row {
  width:100%; float:none; margin:0; padding:0;
}
#settingModal .amh-setting-group .row > [class*="col-"] {
  float:none; width:100%; min-width:0; margin:0; padding:7px 0; text-align:left;
}
#settingModal .amh-setting-group .checkboxContainer {
  display:flex; flex-flow:column nowrap; gap:0; width:100%; margin:0;
}
#settingModal .settingContentContainer .checkboxContainer > div {width:100%; max-width:none}
#settingModal .settingContentContainer .amh-switch-row,
#settingModal .amh-setting-group [class*="col-"].amh-switch-row:has(> .customCheckbox) {
  display:flex; flex-direction:row; flex-wrap:nowrap; align-items:center; justify-content:space-between;
  gap:var(--setting-gap); min-height:39px; padding:6px 0; margin:0; text-align:left; border-bottom:1px solid var(--hover);
}
#settingModal .amh-switch-row > br {display:none}
#settingModal .amh-switch-row > label {font-weight:normal; margin:0; cursor:pointer}
#settingModal .amh-switch-row > .amh-switch-end {order:2; margin:0 1px 0 auto; flex:none}
#settingModal .amh-switch-row .customCheckbox {position:relative; width:34px; height:18px; vertical-align:middle; background:var(--paper)}
#settingModal .amh-switch-row .customCheckbox > label {inset:0; display:block; opacity:1; font-size:0 !important}
#settingModal .amh-switch-row .customCheckbox > label > * {display:none}
#settingModal .amh-switch-row .customCheckbox label::after {
  content:""; position:absolute; left:2px; top:2px; width:12px; height:12px; background:var(--muted);
}
#settingModal .amh-switch-row .customCheckbox:has(input:checked) {background:var(--accent)}
#settingModal .amh-switch-row .customCheckbox:has(input:checked) label::after {left:18px; background:var(--on-accent)}
#settingModal .amh-setting-choice, #settingModal .settingContentContainer select {
  height:32px; width:min(100%,185px); padding:3px 8px; background:var(--paper); border:1px solid var(--line);
  color:var(--ink); font:inherit; cursor:pointer;
}
#settingModal .amh-setting-group :is([class*="col-"],.amh-setting-group > div):where(:not(.amh-game-choice-row)):has(.amh-setting-choice):not(:has([class*="col-"])),
#settingModal .amh-settings-section [class*="col-"]:has(.amh-setting-choice):not(:has([class*="col-"])),
#settingModal .amh-setting-group [class*="col-"]:has(.smDropdownOuterContainer):not(:has([class*="col-"])) {
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px 12px;
  margin:0; padding:8px 0; min-height:43px; text-align:left;
}
#settingModal .amh-setting-group :is([class*="col-"],.amh-setting-group > div):where(:not(.amh-game-choice-row)):has(.amh-setting-choice) > br,
#settingModal .amh-settings-section [class*="col-"]:has(.amh-setting-choice) > br {display:none}
#settingModal .amh-setting-group .smDropdownOuterContainer {width:min(100%,185px); margin:0}
#settingModal .amh-settings-section > p {margin:10px 0; text-align:left}
#settingModal .amh-settings-section .row {margin:0; padding:4px 0}
#settingModal .amh-settings-section-row:has(.amh-settings-block) {display:flex; flex-wrap:wrap; align-items:stretch; gap:8px 16px}
#settingModal .amh-settings-section-row:has(.amh-settings-block)::before,
#settingModal .amh-settings-section-row:has(.amh-settings-block)::after {display:none}
#settingModal .amh-settings-section-row:has(.amh-settings-block) > [class*="col-"] {
  flex:1 1 min(100%,240px); min-width:0; margin:0; padding:8px; text-align:left;
}
#settingModal .amh-settings-section .amh-settings-block {background:var(--paper); border:0}
#settingModal .amh-settings-section .amh-settings-block small {color:var(--muted)}
#settingModal .amh-settings-section .checkboxContainer {display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr)); gap:0 16px}
@media(max-width:560px) {
  #settingModal .settingContentContainer :is(.amh-setting-group,.amh-settings-section) {padding:0 10px 8px}
  #settingModal .settingContentContainer :is(.amh-setting-group,.amh-settings-section) > :is(h2,h3,h4):first-child {margin:0 -10px 4px; padding:8px 10px}
}

/* Pair the four Game sections while each card has room for a caption and a control. */
#settingModal .amh-game-grid {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr)); gap:10px;
}
#settingModal .amh-game-grid > .amh-setting-group {min-width:0; margin:0; padding-inline:12px}
#settingModal .amh-game-grid > .amh-setting-group > h3:first-child {margin-inline:-12px; padding-inline:12px}
#settingModal .amh-game-grid .amh-setting-choice,
#settingModal .amh-game-grid .smDropdownOuterContainer {width:min(100%,128px)}
#settingModal .amh-game-grid .amh-switch-row {min-height:31px; padding-block:4px}
#settingModal .amh-game-grid #smAutoSkipLabel {
  display:block; width:100%; margin:0; padding:6px 0 2px;
  text-align:start; color:var(--muted); font-size:13px;
}
#settingModal .amh-game-grid #smAutoSkipLabel + br {display:none}
#settingModal .amh-game-grid .amh-equalizer-row,
#settingModal .amh-game-grid .amh-equalizer-level {
  display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center;
  gap:6px 10px; text-align:start; min-height:34px; margin:0; padding:4px 0;
}
#settingModal :is(.amh-equalizer-row,.amh-equalizer-level) > label {grid-area:1/1; margin:0}
#settingModal .amh-equalizer-level > select {grid-area:1/2; width:70px}
#settingModal .amh-equalizer-level > br, #settingModal #smSoundEqualizingSwitchContainer:empty {display:none}
#settingModal #smSoundEqualizingSwitch {
  grid-area:1/2; display:block; position:relative; inset:auto; transform:none; cursor:pointer;
  width:34px; height:18px; margin:0; padding:0; background:var(--paper); border:1px solid var(--line); box-shadow:none;
}
#settingModal #smSoundEqualizingSwitch > *, #settingModal #smSoundEqualizingSwitch::before {display:none}
#settingModal #smSoundEqualizingSwitch::after {
  content:""; position:absolute; inset:2px auto auto 2px; width:12px; height:12px; background:var(--muted); transform:none;
}
#settingModal #smSoundEqualizingSwitch.active {background:var(--accent)}
#settingModal #smSoundEqualizingSwitch.active::after {left:18px; background:var(--on-accent)}
#settingModal .amh-anime-list .amh-settings-section-row:has(.amh-settings-block),
#settingModal .amh-anime-list .checkboxContainer {display:flex; flex-flow:column nowrap; gap:4px}
#settingModal .amh-anime-list .amh-settings-section-row:has(.amh-settings-block) > [class*="col-"],
#settingModal .amh-anime-list .amh-list-preferences [class*="col-"] {flex:none; width:100%; float:none; margin-inline:0}
#settingModal .amh-anime-list .amh-list-preferences h4 {margin:10px 0 3px; color:var(--muted); font-size:13px}
#settingModal .amh-list-preferences .checkboxContainer > div {width:100%; max-width:none}
#settingModal .amh-audio .slider.slider-horizontal {
  margin-inline:12px; max-width:calc(100% - 72px);
}
#settingModal .amh-game-grid .amh-equalizer-row,
#settingModal .amh-game-grid .amh-equalizer-level {width:100%; flex:0 0 100%}
#settingModal .amh-game-grid .amh-skip-votes {float:none; width:100%; text-align:start; padding:0; margin:0}
#settingModal .amh-game-grid .amh-skip-votes > .amh-switch-row {
  float:none; width:100%; margin:0; min-height:30px; padding:4px 0;
}

/* Keep the live checkbox and its original AMQ handler for every list status. */
#settingModal .amh-list-preferences {container-type:inline-size}
#settingModal .amh-list-preferences :is(h4,.amh-preference-title) {
  margin:10px 0 3px; padding:0; border:0; color:var(--muted); text-align:start; font:700 13px/1.4 var(--font);
}
#settingModal .amh-list-preferences .amh-preference-wrapper {display:contents}
#settingModal .amh-list-preferences .amh-preference-wrapper::before,
#settingModal .amh-list-preferences .amh-preference-wrapper::after {content:none}
#settingModal .amh-sharing-options {display:grid; grid-template-columns:minmax(0,1fr)}
#settingModal .amh-sharing-options .amh-switch-row {width:100%; max-width:none; margin:0; padding:6px 0}
#settingModal .amh-entry-options {display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:4px 8px}
#settingModal .amh-entry-options .amh-entry-option > input {
  appearance:none; visibility:visible; position:relative; inset:auto; display:block;
  box-sizing:border-box; width:16px; height:16px; margin:0; padding:0; transform:none; align-self:center;
  border:1px solid var(--line); background:var(--paper); cursor:pointer;
}
#settingModal .amh-entry-options .amh-entry-option > input:checked {background:var(--accent)}
#settingModal .amh-entry-option > input:checked::after {
  content:""; position:absolute; left:4px; top:1px; width:5px; height:9px;
  border:solid var(--on-accent); border-width:0 2px 2px 0; transform:rotate(45deg);
}
@container (max-width:490px) {
  #settingModal .amh-entry-options {grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr))}
}
#settingModal .amh-anime-list .amh-account-grid {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr)); gap:8px 12px; margin:8px 0;
}
#settingModal .amh-account-grid > .amh-settings-block {
  float:none; width:auto; min-width:0; margin:0; padding:10px 12px; text-align:start;
}
#settingModal .amh-account-grid input[type=text] {max-width:100%}
#settingModal .amh-account-grid .amh-settings-block div:has(> input[type=text]):has(> :is(.btn,button)) {
  display:flex; gap:6px; align-items:center;
}
#settingModal .amh-account-grid .amh-settings-block div:has(> :is(.btn,button)) > input[type=text] {min-width:0; flex:1}
#settingModal .amh-game-grid {
  --field-height:34px; --field-width:clamp(106px,11vw,144px); --field-rule:1px solid var(--hover);
}
#settingModal .amh-game-grid .amh-setting-group :is(.amh-switch-row,.amh-equalizer-level,.amh-equalizer-row),
#settingModal .amh-game-grid .amh-setting-group [class*="col-"].amh-switch-row:has(> .customCheckbox) {
  box-sizing:border-box; min-height:var(--field-height); padding:4px 0; margin:0;
  border-bottom:var(--field-rule); text-align:start;
}
#settingModal .amh-game-grid :is(#smAutoSkipLabel,#smBlockNonFriendActionsLabel,#smAutoHideVideoLabel) {
  display:block; width:100%; margin:0; padding:8px 0 2px; color:var(--muted);
  text-align:start; font:700 12px/1.4 var(--font);
}
#settingModal .amh-game-grid .amh-setting-group :is(.amh-setting-choice,.smDropdownOuterContainer) {
  width:min(100%,var(--field-width)); margin:0 0 0 auto;
}
#settingModal .amh-game-grid .amh-setting-group .amh-setting-choice {height:27px}
#settingModal .amh-game-grid .amh-setting-group .smDropdownCurrent {padding-block:2px; min-height:27px}
#settingModal .amh-game-grid .amh-setting-group [class*="col-"]:not(:has([class*="col-"])):has(.amh-setting-choice,.smDropdownOuterContainer):not(:has(.amh-equalizer-row)) {
  min-height:var(--field-height); padding:4px 0; margin:0; border-bottom:var(--field-rule); gap:4px 10px;
}
#settingModal .amh-game-grid .amh-setting-group .amh-switch-row > label,
#settingModal .amh-game-grid .amh-setting-group :is(.amh-equalizer-row,.amh-equalizer-level) > label {
  font:inherit; margin:0;
}

#settingModal .amh-game-grid .amh-spent {display:none !important}
#settingModal .amh-game-grid .amh-setting-group > .amh-game-choice-row {
  display:grid; grid-template-columns:minmax(0,1fr) minmax(0,min(46%,var(--field-width)));
  gap:8px; align-items:center; min-height:var(--field-height); padding:3px 0; margin:0; border-bottom:var(--field-rule);
}
#settingModal .amh-game-choice-row > :first-child {grid-area:1/1; min-width:0; max-width:100%; margin:0; padding:0; line-height:1.25; text-align:start}
#settingModal .amh-game-grid .amh-setting-group .amh-game-choice-row > select {grid-area:1/2; width:100%; min-width:0; margin:0}
#settingModal .amh-game-grid .amh-game-subgroup {margin:0; padding:0}
#settingModal .amh-game-grid .amh-game-subgroup > h4 {
  margin:0; padding:5px 0 3px; color:var(--muted); font:700 12px/16px var(--font); text-align:start;
}
#settingModal .amh-game-grid .amh-game-subgroup h4 > :is(#smAutoSkipLabel,#smBlockNonFriendActionsLabel,#smAutoHideVideoLabel) {
  display:inline; padding:0; margin:0; color:inherit; font:inherit;
}
#settingModal .amh-game-grid .amh-game-subgroup .amh-switch-row {float:none; width:100%; margin:0}
#settingModal :is(.amh-original-language,.amh-caption-source) {display:none !important}
#settingModal .amh-game-grid {--field-height:28px}
#settingModal.amh-settings-ready .modal-content:has(.settingContentContainer:not(.hide,.hidden,[hidden]) .amh-game-grid) {
  height:auto;max-height:calc(100dvh - 16px)
}
#settingModal .amh-settings-body:has(.amh-game-grid):not(.hide,.hidden,[hidden]) {
  scrollbar-gutter:auto
}
#settingModal .settingContentContainer .amh-switch-row {min-height:28px; padding-block:3px}
#settingModal .amh-game-grid .amh-setting-group .amh-game-subgroup > .amh-compact-check,
#settingModal .amh-entry-options > .amh-compact-check,
#settingModal .amh-entry-options .amh-entry-option.amh-compact-check {
  display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; align-content:center;
  justify-content:stretch; column-gap:6px; row-gap:0; float:none; min-width:0; min-height:26px;
  height:auto; width:100%; max-width:none; box-sizing:border-box; margin:0; padding:2px 0;
}
#settingModal .amh-entry-options .amh-entry-option.amh-compact-check {
  grid-template-columns:16px minmax(0,1fr); border:0; min-height:26px;
}
#settingModal .amh-game-subgroup .amh-compact-check > .customCheckbox {
  grid-area:1/2; align-self:center; position:relative; inset:auto; transform:none; margin:0;
}
#settingModal .amh-compact-check > :is(.amh-entry-caption,.amh-compact-caption) {
  display:block; position:static; align-self:center; min-width:0; margin:0; padding:0;
  text-align:start; font:inherit; line-height:16px; cursor:pointer; transform:none;
}
#settingModal .amh-entry-options .amh-entry-caption {grid-area:1/2}
#settingModal .amh-entry-options .amh-entry-option > input {grid-area:1/1}
#settingModal .amh-graphics-colors, #settingModal .amh-graphics-colors #smColorContainer {
  float:none; width:100%; padding:0; margin:0; display:block;
}
#settingModal .amh-graphics-colors > div:first-child:has(> label:only-child) {display:none}
#settingModal .amh-graphics-colors table {width:100%; margin:0 0 12px}
#settingModal .amh-graphics-colors caption {
  caption-side:top; padding:8px 0 4px; color:var(--info); font:700 14px/1.4 var(--font); text-align:start;
}
#settingModal .amh-graphics-table {table-layout:fixed; border-collapse:collapse}
#settingModal .amh-graphics-table :is(th,td) {
  padding:4px 6px; text-align:center; vertical-align:middle; border-bottom:1px solid var(--hover); overflow-wrap:anywhere;
}
#settingModal .amh-graphics-table tr > :first-child {width:46%; text-align:start}
#settingModal .amh-graphics-table thead th {background:var(--paper); color:var(--muted); font-size:12px}
#settingModal .amh-graphics-table tbody th {font-weight:normal}
#settingModal .amh-graphics-table .customCheckbox {margin:0; vertical-align:middle}
#settingModal .amh-graphics-table input[type=color] {width:min(65px,100%); height:25px}

/* Give each visual effect its own full-width field, including AMQ's half-width columns. */
#settingModal .settingContentContainer .amh-visual-rows {
  display:grid; grid-template-columns:minmax(0,1fr); margin:0; padding:0;
}
#settingModal .amh-visual-rows::before, #settingModal .amh-visual-rows::after {content:none}
#settingModal .settingContentContainer .amh-visual-rows > .amh-visual-field {
  width:100%; min-width:0; float:none; margin:0; padding:0; text-align:start;
}
#settingModal .settingContentContainer .amh-visual-rows .amh-visual-switch,
#settingModal .settingContentContainer .amh-visual-rows .amh-visual-field:has(#amh-choice-smParticle) {
  display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; column-gap:16px;
  min-height:32px; margin:0; padding:3px 0; border-bottom:1px solid var(--hover);
}
#settingModal .amh-visual-rows :is(.amh-compact-caption,#smParticleLabel,label[for="amh-choice-smParticle"]) {
  grid-area:1/1; margin:0; text-align:start; line-height:1.25;
}
#settingModal .amh-visual-rows :is(.amh-switch-end,#amh-choice-smParticle) {grid-area:1/2; justify-self:end; margin:0}
#settingModal .amh-visual-rows #amh-choice-smParticle {width:clamp(90px,12vw,144px); height:27px}
#settingModal .amh-visual-field > br {display:none}

/* AMQ owns the history records, window movement, tab selection and search. */
.amh-history-window, .amh-history-window *, .amh-history-window ::before, .amh-history-window ::after {
  border-radius:0 !important; text-shadow:none; box-sizing:border-box;
}
#songHistoryWindow.amh-history-window, #songHistoryInfoWindow.amh-history-window,
.customWindow.amh-history-window {
  position:fixed !important; max-width:calc(100vw - 24px); max-height:calc(100dvh - 24px);
  min-width:0; min-height:min(220px,calc(100dvh - 24px)); margin:0;
  background:var(--surface); color:var(--ink); border:1px solid var(--line); box-shadow:4px 4px 0 var(--shadow);
  font:14px/1.4 var(--font); scrollbar-color:var(--line) var(--paper);
}
#songHistoryWindow.amh-history-window, #songHistoryInfoWindow.amh-history-window {inset:0 auto auto 0}
#songHistoryWindow.amh-history-window {width:min(950px,calc(100vw - 24px)); height:min(564px,calc(100dvh - 24px))}
#songHistoryInfoWindow.amh-history-window {width:min(565px,calc(100vw - 24px)); height:min(460px,calc(100dvh - 24px))}
.amh-history-window .floatingWindowInner {
  display:flex; flex-direction:column; width:100%; max-width:100%; height:100%; min-height:0; max-height:100%;
}
.amh-history-window :is(.floatingWindowHeader,.customWindowHeader) {
  position:relative; display:flex; flex:none; align-items:center; gap:12px; min-height:44px; padding:8px 12px;
  background:var(--accent); color:var(--on-accent); border:0; border-bottom:1px solid var(--line); text-align:left;
}
.amh-history-window :is(.floatingWindowHeader,.customWindowHeader)::before,
.amh-history-window :is(.floatingWindowHeader,.customWindowHeader)::after {content:none}
.amh-history-window :is(.floatingWindowTitle,.customWindowHeader .modal-title) {order:0; flex:1; margin:0; font:700 18px/1.2 var(--font); text-align:start}
.amh-history-window :is(.floatingWindowHeader,.customWindowHeader) .close {
  order:2; position:static; float:none; width:26px; height:26px; display:grid; place-items:center;
  background:transparent; color:inherit; border:1px solid currentColor; opacity:1; font:bold 20px/1 var(--font); margin:0;
}
.amh-history-window .close:hover {background:var(--on-accent); color:var(--accent)}
#songHistoryWindow .tabContainer {
  display:flex; flex:none; align-items:stretch; height:auto; min-width:0; overflow-x:auto;
  border:0; border-bottom:1px solid var(--line); background:var(--paper); padding:4px; gap:3px;
}
#songHistoryWindow .tabContainer > .tab {
  flex:0 0 auto; float:none; height:auto; margin:0; padding:6px 10px; min-width:0; width:auto;
  color:var(--muted); background:transparent; border:1px solid transparent; font:700 13px/1.4 var(--font);
}
#songHistoryWindow .tabContainer > .tab::before {display:none}
#songHistoryWindow .tabContainer > .tab > :is(h4,h5,span) {font:inherit; margin:0}
#songHistoryWindow .tabContainer > .tab:hover {background:var(--hover); color:var(--ink)}
#songHistoryWindow .tabContainer > .tab.selected {background:var(--tab); border-color:var(--line); color:var(--tab-ink)}
#songHistoryWindow .tabContainer > #shSearchTab {margin-inline-start:auto; width:36px; overflow:hidden}
#songHistoryWindow .tabContainer > #shSearchTab.open {width:180px}
#songHistoryWindow .floatingWindowContent, #songHistoryInfoWindow .floatingWindowContent {
  flex:1 1 auto; min-height:0; width:100%; height:auto; overflow:auto; padding:0; background:var(--surface);
}
#songHistoryWindow :is(#shSongTableContainer,#shOptionContainer) {width:100%; min-width:0; max-height:100%; overflow:auto}
#songHistoryWindow :is(#shOptionContainer,#shNoSongs), #songHistoryInfoWindow .floatingWindowContent {padding:14px 16px}
#songHistoryWindow #shNoSongs {color:var(--muted)}
.amh-history-window :is(input:not([type=checkbox]),select,.btn) {
  background:var(--paper); color:var(--ink); border:1px solid var(--line); box-shadow:none; font-family:inherit;
}
.amh-history-window input[type=checkbox] {accent-color:var(--accent)}
.amh-history-window a {color:var(--info)}
.amh-history-window :focus-visible {outline:2px solid var(--info); outline-offset:-2px}
#songHistoryWindow .shSongTable, .amh-history-window #listWindowTable {border-collapse:collapse; min-width:100%; margin:0; text-align:start}
#songHistoryWindow .shSongTable tr:first-child, .amh-history-window #listWindowTable .header {
  background:var(--paper); color:var(--muted); position:sticky; top:0; z-index:1; font:700 13px/1.4 var(--font);
}
#songHistoryWindow .shSongTable :is(th,td), .amh-history-window #listWindowTable.standard td {
  padding:6px 10px; text-align:start; border:0; border-bottom:1px solid var(--hover);
}
#songHistoryWindow .shSongTable .shRow:hover, .amh-history-window #listWindowTable .songData:hover {background:var(--hover)}
#songHistoryWindow, .amh-history-window {
  --history-correct-row:color-mix(in srgb, var(--amh-paint-home-and-settings-42985a,#42985a) 20%,var(--surface));
  --history-wrong-row:color-mix(in srgb, var(--amh-paint-home-and-settings-bb434a,#bb434a) 18%,var(--surface))
}
#songHistoryWindow .shSongTable tr.correctGuess, .amh-history-window #listWindowTable .correctGuess:not(.guessHidden) {background:var(--history-correct-row)}
#songHistoryWindow .shSongTable tr.wrongGuess, .amh-history-window #listWindowTable .incorrectGuess:not(.guessHidden) {background:var(--history-wrong-row)}
.amh-history-window #listWindowTable .rowSelected {outline:2px solid var(--info); outline-offset:-2px}
#songHistoryWindow .shOptionName {margin:10px 0 6px; text-align:start; color:var(--info); font:700 15px/1.4 var(--font)}
#songHistoryWindow .shOptionToggleGroups {text-align:start; padding:0}
#songHistoryWindow .shOptionBar {max-width:100%}
.customWindow.amh-history-window .customWindowContent {display:flex; flex-direction:column; height:100%}
.customWindow.amh-history-window .customWindowBody {position:relative; flex:1; min-height:0; height:auto !important; padding:0; background:var(--surface); color:var(--ink)}
.customWindow.amh-history-window #listWindowBody {display:flex; flex-direction:column; overflow:hidden}
.customWindow.amh-history-window #listWindowOptions, .customWindow.amh-history-window #listWindowTableContainer {
  position:static !important; width:100% !important; height:auto !important; min-width:0;
}
.customWindow.amh-history-window #listWindowOptions {
  display:flex; flex-wrap:wrap; align-items:center; flex:none; gap:6px 10px; padding:8px; border-bottom:1px solid var(--line); background:var(--paper);
}
.customWindow.amh-history-window #listWindowTableContainer {flex:1; min-height:0; overflow:auto; padding:0}
.customWindow.amh-history-window :is(#slSearch,#slAnimeTitleSelect,#slListStyleSelect) {background:var(--surface); color:var(--ink); border:1px solid var(--line); max-width:100%}
.customWindow.amh-history-window :is(#infoWindow,#slListSettings,#slTableSettings,#slGuessTimeSettings) {color:var(--ink)}
@media(max-width:580px) {
  #songHistoryWindow .tabContainer {flex-wrap:wrap}
  #songHistoryWindow .tabContainer > .tab {padding:4px 6px; font-size:12px}
  #songHistoryWindow .tabContainer > #shSearchTab.open {width:100%}
}

.amh-history-window .customCheckbox {background:var(--surface); border:1px solid var(--line); box-shadow:none}
.amh-history-window .customCheckbox:has(>input:checked) {background:var(--accent)}
.amh-history-window .customCheckbox > label {color:var(--on-accent)}
.amh-history-window .slider-track {background:var(--hover); border:1px solid var(--line); box-shadow:none}
.amh-history-window :is(.slider-selection,.slider-handle) {background:var(--accent); box-shadow:none}
.amh-history-window .slider-tick {background:var(--paper); border:1px solid var(--line); box-shadow:none}
.customWindow.amh-history-window #listWindowOptions .songListOptionsButton {float:none; margin:0; padding:4px 8px}
.customWindow.amh-history-window #listWindowOptions #slSearch {flex:1 1 140px; min-width:0; margin:0; padding:3px 6px}
.customWindow.amh-history-window #listWindowTable .songData:is(.hover,.rowSelected) {box-shadow:none}

/* Leaderboard uses the game's list nodes so ranks, profiles and region controls stay live. */
#leaderboardModal {position:fixed; inset:0; overflow:hidden; font-size:14px}
#leaderboardModal *, #leaderboardModal ::before, #leaderboardModal ::after {box-sizing:border-box; border-radius:0 !important; text-shadow:none}
#leaderboardModal .modal-dialog {position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); transition:none; width:min(840px,calc(100% - 24px)); max-width:none; margin:0}
#leaderboardModal .modal-content {display:flex; flex-direction:column; height:min(570px,calc(100dvh - 24px)); padding:0; background:var(--surface); color:var(--ink); border:1px solid var(--line); box-shadow:4px 4px 0 var(--shadow); overflow:hidden}
#leaderboardModal .modal-header {position:relative; flex:none; padding:12px 56px 12px 18px; border:0; border-bottom:1px solid var(--line); background:var(--accent); color:var(--on-accent); text-align:left}
#leaderboardModal .modal-header :is(h1,h2,h3,h4,.modal-title) {margin:0; font:700 21px/1.25 var(--font); text-align:left; color:inherit}
#leaderboardModal .close {position:absolute; right:10px; top:50%; transform:translateY(-50%); margin:0; width:28px; height:28px; background:transparent; color:inherit; border:1px solid currentColor; font:700 21px/1 var(--font); opacity:1}
#leaderboardModal .amh-leader-tools {flex:none; padding:14px 16px 0}
#leaderboardModal .amh-standing {display:grid; grid-template-columns:1.3fr 1fr 1fr; border:1px solid var(--line); background:var(--paper); text-align:left}
#leaderboardModal .amh-standing > * {min-width:0; padding:8px 12px; text-align:left; color:var(--ink); background:none; border:0}
#leaderboardModal .amh-standing > * + * {border-left:1px solid var(--line)}
#leaderboardModal .amh-standing small {display:block; color:var(--muted); font:12px/1.4 var(--font)}
#leaderboardModal .amh-standing strong {display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font:700 18px/1.45 var(--font); font-variant-numeric:tabular-nums}
#leaderboardModal .amh-standing button:hover {background:var(--hover)}
#leaderboardModal .amh-leader-search {display:flex; align-items:center; gap:10px; margin:10px 0 0; padding:0 10px; border:1px solid var(--line); background:var(--paper); color:var(--muted)}
#leaderboardModal .amh-leader-search input {width:100%; min-width:0; height:33px; border:0; outline:0; background:transparent; color:var(--ink); font:14px var(--font)}
#leaderboardModal .amh-leader-search input::placeholder {color:var(--muted)}
#leaderboardModal :focus-visible, #leaderboardModal .amh-leader-search:focus-within {outline:2px solid var(--info); outline-offset:-2px}
#leaderboardModal .amh-leader-search input:focus {outline:0}
#leaderboardModal .modal-body {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-content:stretch; gap:12px; flex:1; height:auto; min-height:0; overflow:auto; margin:0; padding:12px 16px 16px}
#leaderboardModal .modal-body :is(.row,.container,.container-fluid):has(> .lbmBoardContainer) {display:contents}
#leaderboardModal :is(.modal-body,.row,.container,.container-fluid):has(> .lbmBoardContainer)::before,
#leaderboardModal :is(.modal-body,.row,.container,.container-fluid):has(> .lbmBoardContainer)::after {display:none}
#leaderboardModal .lbmBoardContainer {position:relative; width:auto; min-width:0; min-height:0; float:none; display:flex; flex-direction:column; margin:0; padding:0; border:1px solid var(--line); background:var(--paper)}
#leaderboardModal .lbmBoardTitle {margin:0; padding:9px 11px; text-align:left; font:700 16px/1.25 var(--font); color:var(--ink)}
#leaderboardModal #lbmRankedRegionContainer {top:7px; right:9px; display:flex; gap:7px; align-items:center; color:var(--muted); font:13px/24px var(--font)}
#leaderboardModal #lbmRankedRegionContainer label {display:inline-flex; align-items:center; gap:3px; padding:0; margin:0; cursor:pointer; font-weight:400}
#leaderboardModal #lbmRankedRegionContainer input[type=radio] {position:static; margin:0; appearance:none; width:12px; height:12px; background:var(--surface); border:1px solid var(--line)}
#leaderboardModal #lbmRankedRegionContainer input:checked {background:var(--accent); box-shadow:inset 0 0 0 2px var(--surface)}
#leaderboardModal .tabContainer {width:100%; min-width:0; display:flex; flex:none; align-items:stretch; margin:0; padding:0; background:var(--surface); height:auto; border-block:1px solid var(--line)}
#leaderboardModal .tabContainer > .tab {flex:1; float:none; min-width:0; height:auto; padding:6px 2px; margin:0; border:0; background:transparent; color:var(--muted); font:14px/1.35 var(--font); text-align:center; cursor:pointer; transform:none}
#leaderboardModal .tabContainer > .tab + .tab {border-left:1px solid var(--line)}
#leaderboardModal .tabContainer > .tab:hover {background:var(--hover); color:var(--ink)}
#leaderboardModal .tabContainer > .tab.selected {background:var(--tab); color:var(--tab-ink); font-weight:700}
#leaderboardModal .tabContainer .tab::before, #leaderboardModal .tabContainer .tab::after {display:none}
#leaderboardModal .tabContainer .tab > * {font:inherit; transform:none; margin:0}
#leaderboardModal .lbmBoard {position:relative; flex:1; min-height:0; height:auto; box-shadow:none; background:var(--paper); text-align:left}
#leaderboardModal :is(#lbmSelfList,#lbmFriendsList,#lbmTopList,#lbmRankedAllList,#lbmRankedFriendsList,#lbmRankedChampsList) {position:relative; height:100%; overflow:auto !important; overscroll-behavior:contain; scrollbar-color:var(--line) var(--paper); scrollbar-width:thin}
#leaderboardModal .lbmBoard :is(.ps__scrollbar-y-rail,.ps__scrollbar-x-rail,.ps__rail-y,.ps__rail-x,.ps-scrollbar-y-rail,.ps-scrollbar-x-rail,[data-amh-filtered]), #leaderboardModal .amh-leader-empty[hidden] {display:none !important}
#leaderboardModal .lbmBoardEntry {min-height:30px; margin:0; padding:3px 8px; border:0; border-bottom:1px solid var(--hover); background:var(--surface); color:var(--ink); font:14px/23px var(--font); white-space:nowrap; text-overflow:ellipsis; text-align:left; cursor:pointer}
#leaderboardModal .lbmBoardEntry.self {background:var(--tab); color:var(--tab-ink)}
#leaderboardModal .lbmBoardEntry:hover {background:var(--hover); color:var(--ink)}
#leaderboardModal .lbmBoardEntry :is(h4,h5) {margin:0; font:inherit; color:inherit}
#leaderboardModal .lbmStandingNumber {float:left; min-width:4ch; height:auto; margin:0 8px 0 0; padding:0 6px 0 0; border-right:1px solid var(--line); background:none; box-shadow:none; color:inherit; text-align:right; transform:none; font-variant-numeric:tabular-nums}
#leaderboardModal .lbmStandingNumber > * {transform:none}
#leaderboardModal .amh-leader-empty {position:absolute; inset:12px 10px auto; margin:0; color:var(--muted); text-align:center; pointer-events:none; font:13px/1.5 var(--font)}
@media(max-width:640px) {
  #leaderboardModal .modal-content {height:min(780px,calc(100dvh - 16px))}
  #leaderboardModal .modal-body {grid-template-columns:1fr; grid-auto-rows:minmax(185px,1fr); padding:8px; gap:8px}
  #leaderboardModal .amh-leader-tools {padding:8px 8px 0}
  #leaderboardModal .amh-standing > * {padding:6px}
  #leaderboardModal .amh-standing small {font-size:11px}
  #leaderboardModal .amh-standing strong {font-size:15px}
}
@media(max-height:440px) {
  #leaderboardModal .modal-header {padding-block:5px}
  #leaderboardModal .amh-leader-tools {padding-top:5px}
  #leaderboardModal .amh-standing > * {padding-block:2px}
  #leaderboardModal .amh-leader-search {margin-top:4px}
}
#leaderboardModal .amh-leader-headings {display:flex; flex:none; padding:4px 8px; color:var(--muted); border-bottom:1px solid var(--line); font:12px/1.3 var(--font); text-align:left}
#leaderboardModal .amh-leader-headings > :first-child, #leaderboardModal .lbmStandingNumber {width:46px; margin-right:8px; padding-right:6px; text-align:right}
/* Native history, the captured session and both appearances share one set of controls. */
#songHistoryWindow #shNoSongs, #songHistoryWindow .amh-history-slider,
#songHistoryWindow [hidden], #songHistoryWindow [data-amh-excluded] {display:none !important}
#songHistoryWindow .floatingWindowContent {overflow:hidden; min-width:0}
#songHistoryWindow #shSongTableContainer, #songHistoryWindow #shOptionContainer {box-sizing:border-box; overflow:auto; padding-bottom:0}
#songHistoryWindow .tabContainer {overflow-y:hidden}
#songHistoryWindow .tabContainer > #shSearchTab:not(.open) .shSearchInputContainer {display:none}
#songHistoryWindow .amh-history-tools {display:flex; flex-wrap:wrap; flex:none; align-items:center; gap:8px; padding:6px 10px; border-bottom:1px solid var(--line); background:var(--paper)}
#songHistoryWindow .amh-history-tools label {display:flex; align-items:center; gap:8px; font-weight:400; margin:0}
#songHistoryWindow :is(.amh-history-tools button,.amh-history-tools select,.shOptionBar select) {padding:4px 8px; background:var(--surface); border:1px solid var(--line); color:var(--ink); font:inherit}
#songHistoryWindow .amh-history-tools label {margin-inline-end:auto}
.amh-history-window .amh-screenshot {
  background:var(--surface); color:var(--ink); border:1px solid var(--line);
  padding:4px 8px; border-radius:0; font:14px/1.4 var(--font); cursor:pointer;
}
.amh-history-window .amh-screenshot:disabled {opacity:.55; cursor:default}
.amh-history-window .amh-screenshot:enabled:hover {background:var(--hover)}
#songHistoryWindow .shGameTitleInner .amh-screenshot {margin-inline-start:12px; vertical-align:middle}
#songHistoryWindow .shGameTitleInner {position:static; margin:0; padding:4px 10px; width:auto; background:transparent; text-align:left; font:700 15px/1.4 var(--font)}
#songHistoryWindow .shGameTitleLine {display:none}
#songHistoryWindow .shSongTable :is(td,th), #songHistoryWindow .shSongTable .shRow td > *, #songHistoryWindow .shRow div,
#songHistoryWindow #listWindowTable tr > td {text-align:left; vertical-align:top}
#songHistoryWindow .shRow div {min-width:0; width:auto; padding:0}
#songHistoryWindow .shRowNumber {display:table-cell; width:1%; white-space:nowrap}
#songHistoryWindow .amh-add-cell, #songHistoryWindow .amh-add-head {width:30px; padding:5px 6px}
#songHistoryWindow .shRow .shAddCustomListButton {position:static; float:none; display:grid; place-content:center; width:22px; min-width:22px; height:22px; padding:0; margin:0 0 0 auto; text-align:center; font:16px/1 var(--font); border:1px solid var(--line); color:var(--ink); background:var(--paper); opacity:1; cursor:pointer}
#songHistoryWindow .shRow .shAddCustomListButton:hover {background:var(--accent); color:var(--on-accent)}
.amh-history-window [data-amh-type] {font-size:0 !important}
.amh-history-window [data-amh-type]::before {content:attr(data-amh-type); font:14px/1.4 var(--font); white-space:nowrap}
.amh-history-window [data-amh-type] > * {display:none}
.amh-history-menu.context-menu-list {padding:3px; border:1px solid var(--line); border-radius:0; background:var(--paper); box-shadow:3px 3px 0 var(--shadow)}
.amh-history-menu .context-menu-item {padding:6px 12px; background:var(--surface); color:var(--ink); font:14px/1.4 var(--font); text-shadow:none; border-radius:0}
.amh-history-menu .context-menu-item.context-menu-hover {background:var(--accent); color:var(--on-accent)}
#songHistoryWindow .shOptionBar {display:inline-grid; gap:4px; width:min(230px,100%); height:auto; padding:0 6px 0 0; text-align:left; vertical-align:top}
#songHistoryWindow .shOptionBar label {margin:0}
#songHistoryWindow .shOptionToggleGroups {display:flex; flex-wrap:wrap; align-items:center; gap:6px 18px}
#songHistoryWindow .shOptionToggle {display:inline-flex; align-items:center; gap:6px; min-width:0; padding:0; margin:0}
.amh-history-window .customCheckbox:has(input[type=checkbox]) {display:inline-grid; place-items:center; position:relative; float:none; flex:0 0 16px; margin:0; padding:0; width:16px; height:16px; min-width:16px; background:var(--paper); border:1px solid var(--line)}
.amh-history-window .customCheckbox:has(input:checked) {background:var(--accent)}
.amh-history-window .customCheckbox > input[type=checkbox] {position:absolute; inset:0; display:block; visibility:visible; width:100%; height:100%; z-index:1; opacity:0; margin:0; cursor:pointer}
.amh-history-window .customCheckbox > label {position:absolute; inset:0; margin:0; width:100%; height:100%; padding:0; opacity:1; background:none}
.amh-history-window .customCheckbox > label > *, .amh-history-window .customCheckbox > label::before {display:none}
.amh-history-window .customCheckbox > label::after {display:none}
.amh-history-window .customCheckbox:has(input:checked) > label::after {content:""; display:block; position:absolute; top:2px; left:5px; width:5px; height:9px; background:transparent; border:solid var(--on-accent); border-width:0 2px 2px 0; transform:rotate(45deg)}
.amh-history-window .customCheckbox:focus-within {outline:2px solid var(--info); outline-offset:2px}
#songHistoryInfoWindow.amh-history-window .floatingWindowContent {
  flex:1 1 0; min-height:0; width:calc(100% - 12px); overflow:auto; overscroll-behavior:contain;
  scrollbar-width:none; text-align:left; padding:10px;
}
#songHistoryInfoWindow .amh-song-info-scroll {
  position:absolute; inset-inline-end:1px; z-index:2; width:12px;
  background:var(--paper); border:0; touch-action:none;
}
#songHistoryInfoWindow .amh-song-info-scroll > span {position:absolute; inset-inline:2px; background:var(--muted)}
#songHistoryInfoWindow .amh-song-info-scroll:is(:focus-visible,:hover) > span {background:var(--accent)}
#songHistoryInfoWindow .shiEntryContainer:not(:has(.shiEntry)) {display:none}
#songHistoryInfoWindow :is(.amh-song-fields,.amh-player-answers) {padding:0 12px 8px; margin:0 0 10px; border:1px solid var(--line)}
#songHistoryInfoWindow .amh-song-fields {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 16px}
#songHistoryInfoWindow :is(.amh-song-fields,.amh-player-answers) h4 {grid-column:1/-1; margin:0 -12px; padding:6px 12px; border-bottom:1px solid var(--line); background:var(--paper); color:var(--ink); font:700 14px/1.4 var(--font)}
#songHistoryInfoWindow .amh-song-fields .shiEntry {display:block; margin:0; padding:7px 0 3px; min-width:0; text-align:left; overflow-wrap:anywhere}
#songHistoryInfoWindow .shiEntryTitle {margin:0 0 2px; color:var(--muted); font:normal 12px/1.45 var(--font)}
#songHistoryInfoWindow :is(.shiEntryValue,.shiEntryStatLine) {font:14px/1.45 var(--font); text-align:left}
#songHistoryInfoWindow .shiEntry:has(#shiTags,#shiAllWorkingTitles,#shiVideo) {grid-column:1/-1}
#songHistoryInfoWindow .amh-player-answers table {width:100%; overflow-wrap:anywhere}
#songHistoryInfoWindow .amh-player-answers :is(td,th) {text-align:left; padding:4px}
#songHistoryWindow.amh-session-active .floatingWindowContent > :not(.amh-session-pane),
#songHistoryWindow.amh-session-active #shSearchTab {display:none !important}
#songHistoryWindow .amh-session-pane, #songHistoryWindow #listWindowBody {height:100%; max-height:100%; min-height:0}
#songHistoryWindow #listWindowBody {display:flex; flex-direction:column; padding:0; overflow:hidden; background:var(--surface)}
#songHistoryWindow #listWindowOptions, #songHistoryWindow #listWindowTableContainer {position:static !important; width:100% !important; height:auto !important; min-width:0}
#songHistoryWindow #listWindowOptions {display:flex; flex-wrap:wrap; flex:none; align-items:center; gap:6px 10px; background:var(--paper); padding:6px 10px; border-bottom:1px solid var(--line)}
#songHistoryWindow #listWindowTableContainer {flex:1; min-height:0; overflow:auto}
#songHistoryWindow #listWindowOptions .songListOptionsButton {float:none; margin:0; padding:4px 8px}
#songHistoryWindow #slSearch {flex:1 1 130px; min-width:0}
#songHistoryWindow #listWindowTableContainer:not(:has(.songData)) {overflow:hidden}
#songHistoryWindow #listWindowTable:not(:has(.songData)) {display:none}
#songHistoryWindow .slFilterContainer {display:flex; gap:5px; align-items:center}
#songHistoryWindow .slFilterContainer > div {margin:0 !important}
@media(max-width:520px) {
  #songHistoryInfoWindow .amh-song-fields {grid-template-columns:1fr}
  #songHistoryWindow .tabContainer {overflow-x:hidden}
}

.customWindow.amh-history-window #infoWindow .infoRow {display:grid; grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr)); gap:8px 12px; width:100%; padding:6px 12px; border-bottom:1px solid var(--hover)}
.customWindow.amh-history-window #infoWindow .infoRow > div {float:none; min-width:0; width:auto; margin:0; text-align:left; overflow-wrap:anywhere}
.customWindow.amh-history-window #infoWindow h5 {color:var(--muted); font:12px/1.45 var(--font); margin:3px 0}
.customWindow.amh-history-window #infoWindow ul {padding-left:18px}
#songHistoryWindow .shSongTable:not(:has(tr.shRow:not(.hide,[hidden],[data-amh-excluded]))) {display:none}
#songHistoryWindow.amh-session-active .amh-history-tools {display:none}

/* A saved AMQ size sets display:block on the inner window. The outer resizable
   frame owns the size and each tab scrolls inside the remaining space. */
:is(#songHistoryWindow,#songHistoryInfoWindow).amh-history-window .floatingWindowInner {display:flex !important; flex-direction:column; width:100% !important; height:100% !important; min-height:0}
#songHistoryWindow .floatingWindowContent {flex:1 1 0; min-height:0; display:flex; flex-direction:column; overflow:auto}
#songHistoryWindow :is(#shSongTableContainer,#shOptionContainer,.amh-session-pane) {flex:1 1 0; min-height:0; min-width:0; height:100%; max-height:100%; overflow:auto; overscroll-behavior:contain}
#songHistoryWindow .tabContainer {flex-wrap:wrap}
#songHistoryWindow .tabContainer > #shSearchTab.open {display:flex; flex:1 1 225px; min-width:0; max-width:380px; width:auto; height:34px; align-items:center; margin:0 0 0 auto; padding:0 8px; border:1px solid var(--line); background:var(--surface); color:var(--muted); cursor:text; transition:none}
#songHistoryWindow #shSearchTabInner {display:flex; align-items:center; float:none; width:100%; min-width:0; height:100%; gap:8px}
#songHistoryWindow #shSearchTab.open i {color:var(--muted)}
#songHistoryWindow .shSearchInputContainer {flex:1; min-width:0; width:auto; height:100%; margin:0; border:0}
#songHistoryWindow #shSearchInput {display:block; width:100%; height:100%; background:transparent; color:var(--ink); font:14px var(--font); padding:0; border:0; outline:0}
#songHistoryWindow #shSearchTab:focus-within {outline:2px solid var(--info); outline-offset:-2px}
#songHistoryWindow.amh-session-active .tabContainer > #shSearchTab {display:none !important}
#songHistoryWindow #slSearch {flex-basis:220px; height:34px}
@media(max-width:640px) {
  #songHistoryWindow .tabContainer > #shSearchTab.open {flex-basis:100%; max-width:none}
}
.amh-drag-handle {cursor:grab; touch-action:none; user-select:none}
.amh-drag-handle:active {cursor:grabbing}
#leaderboardModal .amh-native-leader-tabs {display:none !important}
#leaderboardModal .amh-leader-tabs {display:flex; flex:none; gap:4px; padding:5px 8px; border-block:1px solid var(--line); background:var(--paper)}
#leaderboardModal .amh-leader-tabs button {flex:1; appearance:none; min-width:0; padding:5px 2px; border:1px solid transparent; background:transparent; color:var(--muted); font:14px/1.3 var(--font)}
#leaderboardModal .amh-leader-tabs button:hover {background:var(--hover); color:var(--ink)}
#leaderboardModal .amh-leader-tabs button[aria-pressed=true] {border-color:var(--line); background:var(--tab); color:var(--tab-ink)}
#leaderboardModal .lbmBoardContainer {background:var(--paper)}
#leaderboardModal .lbmBoard, #leaderboardModal .lbmBoard :is(.floatingContainer,[id$=List]), #leaderboardModal .lbmBoard .lbmBoardEntry {background:transparent; box-shadow:none}
#leaderboardModal .lbmBoard .lbmBoardEntry.self {background:var(--tab); color:var(--tab-ink)}
#leaderboardModal .lbmBoard .lbmBoardEntry:hover {background:var(--hover); color:var(--ink)}
#leaderboardModal :is(.amh-leader-headings,.amh-leader-row) {display:grid; grid-template-columns:46px 48px minmax(0,1fr); align-items:baseline; gap:10px; padding-inline:8px; font-variant-numeric:tabular-nums; text-align:left}
#leaderboardModal :is(.amh-leader-headings,.amh-leader-row) > :is(:first-child,:nth-child(2)) {width:auto; min-width:0; margin:0; padding:0; text-align:left}
#leaderboardModal .amh-leader-row > :last-child {overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
#settingModal .amh-setting-group:has(#amh-choice-smShowName) {--field-rule:0}
#settingModal .amh-setting-group > .amh-game-choice-row:has(> #amh-choice-smShowName) {border-bottom:1px solid var(--hover)}
#settingModal .amh-setting-group:has(#amh-choice-smShowName) > .amh-game-choice-row + .amh-game-choice-row {border-top:1px solid var(--hover)}
#settingModal .amh-setting-group:has(#amh-choice-smShowName) > .amh-game-choice-row:has(#amh-choice-smShowName) ~ :is(.row,div),
#settingModal .amh-setting-group:has(#amh-choice-smShowName) > .amh-game-choice-row:has(#amh-choice-smShowName) ~ div :is(div,hr) {border-block:0}
#songHistoryWindow .shGameContainer {text-align:left}
#songHistoryWindow .shGameContainer .shGameLoadButton {display:block; width:fit-content; margin:4px auto 8px; padding:4px 10px; background:var(--paper); border:1px solid var(--line); color:var(--ink); font:inherit; box-shadow:none}
#songHistoryWindow .shGameContainer .shGameLoadButton.hide {display:none}
#songHistoryWindow .shRow .shAddCustomListButton[data-amh-saved],
#elCustomListQuickAssignContainer button[aria-pressed=true] {background:var(--amh-paint-home-and-settings-226a40,#226a40); border-color:var(--amh-paint-home-and-settings-4d9969,#4d9969); color:var(--amh-paint-home-and-settings-ffffff,white)}
#elCustomListQuickAssignContainer.amh-list-picker {left:50% !important; top:50% !important; transform:translate(-50%,-50%); width:min(650px,calc(100vw - 16px)); max-height:calc(100dvh - 16px); display:flex; flex-direction:column; background:var(--paper); color:var(--ink); border:1px solid var(--line); box-shadow:4px 4px 0 var(--shadow); font:14px/1.4 var(--font); text-align:left}
#elCustomListQuickAssignContainer.hide {display:none !important}
.amh-list-picker *, .amh-list-picker {box-sizing:border-box; border-radius:0 !important; text-shadow:none}
.amh-list-picker .elClQaHeader {position:relative; background:var(--accent); color:var(--on-accent); padding:10px 46px 10px 12px; font:700 17px/1.4 var(--font); text-align:left}
.amh-list-picker .elClQaHeader .close {position:absolute; top:50%; right:8px; transform:translateY(-50%); margin:0; padding:0; font-size:0 !important; line-height:0; background:transparent; border:1px solid currentColor; width:26px; height:26px; color:inherit; opacity:1}
.amh-list-picker .elClQaHeader .close > * {display:none}
.amh-list-picker .elClQaHeader .close::before, .amh-list-picker .elClQaHeader .close::after {
  content:""; position:absolute; left:50%; top:50%; width:10px; height:2px; background:currentColor;
  transform:translate(-50%,-50%) rotate(45deg);
}
.amh-list-picker .elClQaHeader .close::after {transform:translate(-50%,-50%) rotate(-45deg)}
.amh-list-picker .elClQaContentContainer {display:none}
.amh-list-picker .amh-list-scroll {min-height:0; max-height:min(50dvh,420px); overflow:auto; scrollbar-color:var(--line) var(--paper)}
.amh-list-picker table {width:100%; min-width:460px; border-collapse:separate; border-spacing:0; table-layout:fixed; color:inherit; font:inherit; text-align:left}
.amh-list-picker thead {position:sticky; top:0; z-index:1; background:var(--paper)}
.amh-list-picker :is(th,td) {text-align:left; padding:5px 8px; border-bottom:1px solid var(--hover); overflow-wrap:anywhere}
.amh-list-picker th:nth-child(1) {width:46%}
.amh-list-picker th:nth-child(2) {width:30%}
.amh-list-picker th:nth-child(3) {width:24%}

.amh-list-picker :is(input,select,button) {background:var(--surface); color:var(--ink); border:1px solid var(--line); font:inherit; padding:3px 5px}
.amh-list-picker thead :is(input,select) {width:100%; min-width:0}
.amh-list-picker tbody button + button {margin-left:3px}
.amh-list-picker button:disabled {color:var(--muted); opacity:.6}
.amh-list-picker :focus-visible {outline:2px solid var(--info); outline-offset:-2px}
.amh-list-picker .elClQaFooterTypeContainer {display:flex; align-items:center; gap:5px; padding:7px 10px; border-block:1px solid var(--line); background:var(--surface)}
.amh-list-picker .amh-create-type {margin-right:auto; font-size:12px; color:var(--muted)}
.amh-list-picker .elClQaFooterTypeOption,.amh-list-picker .elClQaFooterTypeOption.selected {min-width:0; flex:0 1 auto; margin:0; padding:4px 8px; box-shadow:none; border:1px solid var(--line); transform:none; background:var(--paper); color:var(--ink)}
.amh-list-picker .elClQaFooterTypeOption.selected {background:var(--tab); color:var(--tab-ink)}
.amh-list-picker .elClQaFooterTypeOption > div {transform:none}
.amh-list-picker .elClQaFooterCreateButton {padding:7px 12px; text-align:left; font:700 14px/1.4 var(--font)}
.amh-list-picker .elClQaFooterCreateButton:hover {background:var(--hover)}
#settingModal .amh-setting-group:has(#amh-choice-smShowName) > .amh-game-choice-row:has(#amh-choice-smShowName) ~ :is(hr,br),
#settingModal .amh-setting-group:has(#amh-choice-smShowName) > .amh-game-choice-row:has(#amh-choice-smShowName) ~ div hr {display:none}
@media(max-width:500px) {
  .amh-list-picker table {min-width:0; font-size:12px}
  .amh-list-picker :is(th,td) {padding:5px 3px}
  .amh-list-picker th:first-child {width:41%}
  .amh-list-picker th:last-child {width:29%}
  .amh-list-picker :is(input,select,button) {padding:4px 2px}

}

#leaderboardModal .amh-board-viewport {position:relative; overflow:hidden; min-height:0; margin:0; padding:0; border:0}
#leaderboardModal .amh-board-viewport > [id$=List] {position:absolute; inset:0; margin:0; padding:0; height:auto; overflow-x:hidden !important; overflow-y:auto !important}
.amh-list-picker .amh-list-tools {display:flex; flex:none; align-items:center; justify-content:space-between; gap:8px; padding:6px 9px; border-bottom:1px solid var(--line)}
.amh-list-picker .amh-list-tools label {display:flex; align-items:center; gap:8px; margin:0; font-weight:400}
.amh-list-picker .amh-list-tools button[aria-pressed=true] {color:var(--tab-ink); background:var(--tab); border-color:var(--line)}
.amh-list-picker .amh-reordering tbody tr[data-key] {cursor:grab; touch-action:none; user-select:none}
.amh-list-picker .amh-reordering tr[data-key] > td {touch-action:none}
.amh-list-picker .amh-reordering tbody tr[data-key] > td:first-child::before {content:"≡"; display:inline-block; margin-right:8px; color:var(--muted)}
.amh-list-picker .amh-reordering td button {pointer-events:none}
.amh-list-picker .amh-dragged {background:var(--hover); cursor:grabbing !important}
.amh-list-picker tr[data-drop=before] td {box-shadow:inset 0 2px var(--info)}
.amh-list-picker tr[data-drop=after] td {box-shadow:inset 0 -2px var(--info)}
.amh-list-picker .amh-list-footer {display:flex; align-items:center; justify-content:space-between; gap:8px; padding:0 0 0 10px; border-top:1px solid var(--line); background:var(--surface)}
.amh-list-picker .amh-list-footer .elClQaFooterTypeContainer {flex:1; flex-wrap:wrap; gap:4px; align-items:center; padding:7px 0; border:0}
.amh-list-picker .amh-list-footer .amh-create-type {margin-right:6px}
.amh-list-picker .amh-list-footer .elClQaFooterCreateButton {display:grid; place-items:center; align-self:stretch; flex:none; margin-left:auto; padding:5px 12px; border-left:1px solid var(--line); cursor:pointer; color:var(--info)}
@media(max-width:460px) {
  .amh-list-picker .amh-list-footer {padding-left:6px; gap:5px}
  .amh-list-picker .amh-create-type {flex-basis:100%}
  .amh-list-picker .elClQaFooterTypeOption {padding:3px 4px; font-size:12px}
  .amh-list-picker .amh-list-footer .elClQaFooterCreateButton {font-size:12px; padding-left:8px}
}

.amh-list-picker .amh-list-footer .elClQaFooterCreateButton:is(:hover,:focus-visible,:active) {background:var(--hover)}

/* Window chrome opens immediately. Keep timed updates and gameplay animation independent. */
:is(.modal,.modal-dialog,.modal-content,.modal-backdrop,.floatingWindow,.floatingWindowInner,.customWindow,.swal2-container,.swal2-popup,dialog,.popover,.context-menu-list,.nexusRoomBrowser,.nexusMapWindow,.menuBar .popOut,.popoutMessage,.swInfoPopoutContainer,#socialTab,#rbSettingFilterContainer,.gamePage) {
  animation:none !important; transition:none !important; scroll-behavior:auto;
}
#playerProfileLayer .ppFooterText:has(.amh-edit-profile) > :not(.amh-edit-profile) {display:none}
#playerProfileLayer .amh-edit-profile {background:transparent;color:inherit;border:0;min-height:24px;padding:2px 8px;font:600 13px var(--font,monospace);cursor:pointer}
#playerProfileLayer .amh-edit-profile:hover {text-decoration:underline}
#playerProfileLayer .playerProfileContainer.amh-profile-editor {
  position:fixed;inset:50% auto auto 50% !important; transform:translate(-50%,-50%); width:min(580px,calc(100vw - 18px));height:auto;
  max-height:calc(100dvh - 20px); margin:0;padding:0;display:flex;flex-direction:column;overflow:hidden;
  background:var(--surface);color:var(--ink);border:1px solid var(--line);box-shadow:3px 3px var(--shadow);font:14px/1.45 var(--font);
}
#playerProfileLayer .amh-profile-editor > :not(.amh-editor-header,.amh-editor-nav,.amh-editor-body) {display:none !important}
#playerProfileLayer .amh-profile-editor *,#playerProfileLayer .amh-profile-editor *::before,#playerProfileLayer .amh-profile-editor *::after {box-sizing:border-box;border-radius:0 !important}
.amh-editor-header {display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;cursor:grab;touch-action:none;user-select:none;background:var(--accent);color:var(--on-accent)}
.amh-editor-header strong {font:bold 17px var(--font)}
.amh-editor-header button {width:26px;height:26px;border:1px solid currentColor;background:transparent;color:inherit;font:bold 18px/1 var(--font)}
.amh-editor-nav {display:flex;background:var(--paper);border-bottom:1px solid var(--line);padding:4px;gap:4px}
.amh-editor-nav button,.amh-profile-editor .ppEditNameButton {background:var(--surface);color:var(--ink);border:1px solid var(--line);font:600 13px var(--font);padding:6px 9px}
.amh-editor-nav button[aria-pressed=true] {background:var(--accent);color:var(--on-accent)}
.amh-editor-body {min-height:0;overflow:auto;padding:12px;scrollbar-width:thin;scrollbar-color:var(--line) var(--paper)}
.amh-editor-page {display:grid;align-items:start;gap:10px;min-width:0}
.amh-editor-page[hidden] {display:none !important}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelector,.ppBadgeOptions,.ppNameOptions,.ppBadgeContainer,.ppImageContainer,.ppEditNameButton) {
  position:relative;inset:auto;transform:none;float:none;width:100%;height:auto;margin:0;box-shadow:none;background:var(--paper);color:var(--ink);border:1px solid var(--line);
}
#playerProfileLayer .amh-profile-editor .ppImageContainer {width:64px;height:64px;overflow:hidden}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelector,.ppBadgeOptions,.ppNameOptions) {display:block}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelectorHeader,.ppBadgeOptionsHeader,.ppNameOptionsHeader) {
  display:flex;align-items:center;justify-content:space-between;width:100%;min-height:32px;height:auto;margin:0;padding:4px 8px;
  font:600 14px var(--font);text-align:start;background:var(--surface);color:var(--ink);box-shadow:none;border-bottom:1px solid var(--line);
}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelectorAvatar,.ppImageSelectorAvatar > *,.ppBadgeOptionToggle,.ppBadgeOptionToggle > *) {position:static;transform:none;float:none;inset:auto;margin:0;width:auto;clip-path:none;text-shadow:none;font:600 13px var(--font)}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelectorAvatar,.ppBadgeOptionToggle) {padding:4px 8px;background:var(--paper);border:1px solid var(--line);cursor:pointer}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelectorAvatar,.ppBadgeOptionToggle,.ppImageSelectorEmote).selected {background:var(--tab);color:var(--tab-ink);outline:1px solid var(--info)}
#playerProfileLayer .amh-profile-editor .ppImageSelectorHeaderText {min-width:0;width:auto}
#playerProfileLayer .amh-profile-editor .ppImageSelectorEmoteContainer {display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px;align-content:start;height:min(275px,40vh);overflow:auto !important;padding:8px}
#playerProfileLayer .amh-profile-editor .ppImageSelectorEmote {width:100%;height:auto;margin:0;aspect-ratio:1;object-fit:contain}
#playerProfileLayer .amh-profile-editor :is(.ppImageSelectorEmoteContainer,.ppBadgeOptionProfileBody,.ppBadgeOptionChatBodyContent,.ppNameOptionsCategoryList) {scrollbar-width:thin;scrollbar-color:var(--line) var(--paper)}
#playerProfileLayer .amh-profile-editor [class*="ps__scrollbar-"] {display:none !important}
#playerProfileLayer .amh-profile-editor .ppBadgeContainer {width:min(100%,220px);height:75px}
#playerProfileLayer .amh-profile-editor .ppBadgeOptionsHeader {justify-content:start;gap:5px}
#playerProfileLayer .amh-profile-editor :is(.ppBadgeOptionProfileBody,.ppBadgeOptionChatBodyContent) {height:min(200px,34vh);margin:0;padding:6px;overflow:auto !important}
#playerProfileLayer .amh-profile-editor .amh-editor-page > .ppEditNameButton {display:none!important}
#playerProfileLayer .amh-edit-nickname {display:inline-flex;align-items:center;gap:7px;justify-self:start;padding:5px 8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:600 13px/1.3 var(--font);cursor:pointer}
#playerProfileLayer .amh-edit-nickname::before {
  content:"";width:14px;height:14px;flex:none;background:currentColor;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m2 10 8-8 4 4-8 8-5 1zm8-5-6 6 1 1 6-6z' fill-rule='evenodd'/%3E%3C/svg%3E") center/contain no-repeat
}
#playerProfileLayer .amh-profile-editor .ppNameOptionsMainContainer {height:auto}
#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryHeader {padding:6px 3px;color:var(--muted)}
#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryList {height:min(160px,32vh);overflow:auto !important}
#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryItem {height:auto;min-height:24px;padding:2px 0}
#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryItem.selected {outline:1px solid var(--info);outline-offset:-1px;background:var(--hover)}
#playerProfileLayer .amh-profile-editor :is(.ppNameOptionsCategoryItem,.ppNameOptionsCategoryItemInner)::before,#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryItemInner::after,#playerProfileLayer .amh-profile-editor .ppNameOptionsCategoryItemInnerBackground {display:none}
#playerProfileLayer .amh-profile-editor .ppStatsRow {height:auto;min-height:26px;background:var(--surface);border-bottom:1px solid var(--line)}
#playerProfileLayer .amh-profile-editor :is(.ppStatsNameContainer,.ppStatsValueContainer) {width:50%;margin:0;padding:3px 7px;transform:none;min-height:26px}
#playerProfileLayer .amh-profile-editor .ppStatsValueContainer {padding-right:30px}
#playerProfileLayer .amh-profile-editor :focus-visible {outline:2px solid var(--info);outline-offset:-2px}

#loadingScreen.amh-view-transition:not(:has(#loadingScreenQueueMessage:not(.hide,.hidden,[hidden]))) {
  visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:none!important
}

/* Shared window frame. Scroll the body so the heading and close control stay reachable. */
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) > .modal-dialog {
  position: absolute; top: 50%; left: 50%; margin: 0; transform: translate(-50%, -50%);
  width: min(880px, calc(100% - 24px)); max-width: none; transition: none;
}
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) .modal-content {
  display: flex; flex-direction: column; max-height: calc(100dvh - 32px);
  background: var(--surface); color: var(--ink); border: 1px solid var(--line);
  border-radius: 0; box-shadow: 3px 3px var(--shadow);
}
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) .modal-header {
  flex: none; background: var(--accent); color: var(--on-accent); border-bottom: 1px solid var(--line);
  padding: 10px 14px; text-align: start; border-radius: 0;
}
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) .modal-title {
  text-align: start; font: bold 18px/1.4 var(--font); color: inherit; text-shadow: none;
}
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) .modal-header .close {
  width: 26px; height: 26px; padding: 0; margin: 0; opacity: 1; font: bold 20px/22px var(--font);
  border: 1px solid currentColor; color: var(--on-accent); text-shadow: none; background: transparent;
}
:is(#amqdleModal, #amqdleSetupModal, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) .modal-body {
  min-height: 0; overflow: auto; overscroll-behavior: contain; background: var(--surface); color: var(--ink);
}
:is(:is(#expandLibraryPage,#customQuizCreatorPage), #customQuizSelectorWindow, #amqdleModal, #amqdleSetupModal, #amqdlePage, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) :where(*) {
  border-radius: 0; scrollbar-width: thin; scrollbar-color: var(--line) var(--paper);
}
:is(:is(#expandLibraryPage,#customQuizCreatorPage), #customQuizSelectorWindow, #amqdleModal, #amqdleSetupModal, #amqdlePage, #quizOfTheDayModal, #rankedModeSelector, #rankedDescriptionModal) :focus-visible {
  outline: 2px solid var(--info); outline-offset: -2px;
}

/* Ranked difficulty chooser opened from Quiz of the Day. */
#rankedModeSelector > .modal-dialog {width: min(560px, calc(100% - 24px))}
#rankedModeSelector .modal-body {
  height: auto; padding: 14px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;
}
#rankedModeSelector .modal-body::before, #rankedModeSelector .modal-body::after {content: none}
#rankedModeSelector .rmsModeContainer {
  float: none; width: auto; height: auto; min-width: 0; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 14px;
  background: var(--paper); border: 1px solid var(--line); color: var(--ink); text-align: start;
}
#rankedModeSelector .rmsModeContainer:not(.closed) {cursor: pointer}
#rankedModeSelector .rmsModeContainer:not(.closed):is(:hover, :focus-visible) {
  background: var(--hover); border-color: var(--info);
}
#rankedModeSelector :is(.rmsModeName, .rmsModeDescription, .rmsModeClosed) {
  position: static; transform: none; width: auto; padding: 0; margin: 0;
  text-align: start; color: inherit; text-shadow: none; overflow-wrap: anywhere;
}
#rankedModeSelector .rmsModeName {order: -1; font: bold 20px/1.25 var(--font)}
#rmsNoviceSelector, :is(.rbrGameMode,.amh-setting-chip)[data-amh-mode*=novice] {--rank-color:var(--amh-paint-browsers-and-windows-216557,#216557)}
#rmsExpertSelector, :is(.rbrGameMode,.amh-setting-chip)[data-amh-mode*=expert] {--rank-color:var(--amh-paint-browsers-and-windows-794377,#794377)}
#rankedModeSelector .rmsModeName {padding:3px 8px;background:var(--rank-color);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
#rankedModeSelector .rmsModeDescription {font: 14px/1.5 var(--font); color: var(--muted)}
#rankedModeSelector .rmsModeClosed {
  order: 1; margin-top: auto; border: 1px solid var(--line); padding: 2px 6px; background: var(--surface);
  color: var(--muted); box-shadow: none; font: bold 12px/1.4 var(--font);
}
#rankedModeSelector .rmsModeContainer.closed {border-style: dashed; color: var(--muted)}
@media (max-width: 480px) {
  #rankedModeSelector .modal-body {grid-template-columns: minmax(0, 1fr); padding: 10px}
}

/* Multiplayer browser uses the live room tiles and AMQ's search, filters and join controls. */
#roomBrowserPage {background:var(--paper); color:var(--ink); font-family:var(--font); text-shadow:none}
#roomBrowserPage > .topMenuBar {
  position:relative; display:flex; align-items:center; flex-wrap:wrap; gap:8px 14px;
  height:auto; min-height:48px; padding:6px clamp(8px,2vw,24px); background:var(--surface); border-bottom:1px solid var(--line);
}
#roomBrowserPage :is(.topMenuBack,#roomBrowserHostButton,#rbShowFilters,.rbrButton) {
  position:relative; inset:auto; transform:none; height:auto; width:auto; margin:0; padding:6px 10px;
  border:1px solid var(--line); background:var(--surface); color:var(--ink); text-shadow:none; border-radius:0; box-shadow:none;
}
#roomBrowserPage #roomBrowserHostButton {order:-1; background:var(--accent); color:var(--on-accent)}
#roomBrowserPage :is(.topMenuBack,#roomBrowserHostButton,.rbrButton) > * {transform:none; margin:0; font:bold 14px/20px var(--font)}
#roomBrowserPage :is(.topMenuBack,#roomBrowserHostButton,.rbrButton,#rbShowFilters):hover {background:var(--hover); color:var(--ink)}
#roomBrowserPage :is(#rbMenuCenter,#rbMajorFilters,#rbMajorFilterInner,#rbFilterContainer) {
  position:static; display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-start; gap:8px;
  width:auto; height:auto; min-width:0; float:none; margin:0; padding:0; background:transparent;
}
#roomBrowserPage #rbFilterContainer {margin-inline-start:auto}
#roomBrowserPage #rbMajorFilterInner h3 {font:bold 14px/1.4 var(--font); margin:0}
#roomBrowserPage #rbSearchContainer {width:clamp(140px,17vw,260px); background:var(--paper); border:1px solid var(--line); margin:0}
#roomBrowserPage #rbSearchInputContainer {display:flex; align-items:center; gap:5px; padding-inline:7px}
#roomBrowserPage #rbSearchInputContainer input {flex:1; min-width:0; font:14px var(--font); background:transparent; color:var(--ink)}
#roomBrowserPage #rbSettingFilterContainer {top:100%; width:min(400px,100%); max-height:65dvh; overflow:auto; background:var(--surface); border-radius:0; color:var(--ink)}
#roomBrowserPage #rbSettingFilterContainer:not(.open) {visibility:hidden}
#roomBrowserPage #rbSettingFilterContainer.open {z-index:3; border:1px solid var(--line); box-shadow:3px 3px var(--shadow)}
#roomBrowserPage #rbRoomHider {padding-inline:clamp(8px,2vw,24px)}
#roomBrowserPage #rbRoomContainer {
  display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr)); align-items:start;
  max-width:1520px; margin-inline:auto; gap:12px; padding-block:12px; text-align:start;
}
#roomBrowserPage #rbHiderFillTop {height:4px}
#roomBrowserPage .rbRoom {
  box-sizing:border-box; min-width:0; width:100%; margin:0; padding:10px; border:1px solid var(--line); border-radius:0;
  background:var(--surface); color:var(--ink); box-shadow:none; font:14px/1.4 var(--font); text-shadow:none;
}
#roomBrowserPage .rbrRoomNameContainer {height:auto; min-height:28px}
#roomBrowserPage .rbrRoomName {font:bold 17px/1.3 var(--font); color:var(--ink); margin:0; overflow-wrap:anywhere}
#roomBrowserPage .rbrRoomNameFooter {margin:0; color:var(--muted); opacity:1}
#roomBrowserPage .rbrRoomImageContainer {border:1px solid var(--line); border-radius:0; background-color:var(--paper)}
#roomBrowserPage .rbrGameMode {width:auto; max-width:75%; right:6px; bottom:6px; padding:3px 6px; font:bold 13px/1.4 var(--font); color:var(--ink); background:var(--surface); text-shadow:none}
#roomBrowserPage .rbrButtonRow {display:flex; gap:5px; margin-top:8px}
#roomBrowserPage .rbrButton {flex:1; float:none; padding:4px; text-align:center}
#roomBrowserPage .rbrPlayerListContainer {background:var(--surface); color:var(--ink); border:1px solid var(--line); border-radius:0}
#roomBrowserPage :focus-visible {outline:2px solid var(--info); outline-offset:-2px}
@media (max-width:740px) {
  #roomBrowserPage > .topMenuBar {gap:5px}
  #roomBrowserPage #rbFilterContainer {flex:1 1 100%; margin:0}
  #roomBrowserPage #rbSearchContainer {flex:1}
}

/* Song library: a results workspace with a separate custom-list index. */
:is(#expandLibraryPage,#customQuizCreatorPage) {background: var(--paper); color: var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage) #elFlexContainer {
  box-sizing: border-box; max-width: 1340px; margin-inline: auto; justify-content: center;
  align-items: flex-start; gap: clamp(12px, 2vw, 28px); padding: clamp(8px, 2vh, 22px) clamp(10px, 2vw, 28px);
}
:is(#expandLibraryPage,#customQuizCreatorPage) #elFlexSpacer {display: none}
:is(#expandLibraryPage,#customQuizCreatorPage) .elMainContainer {width: auto; min-width: 0; flex: 2 1 640px; max-width: none; min-height: 0}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListContainerOuter {flex: 1 1 290px; min-width: 0; padding: 0}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListContainer {width: 100%; min-width: 0; color: var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterContainer, .elEntryContainer, #elCustomListContainer) {
  box-sizing: border-box; background: var(--surface); color: var(--ink); border: 1px solid var(--line); box-shadow: 2px 2px var(--shadow);
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterContainer {flex: none; min-height: 0; max-height: 66%; overflow-y: auto}
:is(#expandLibraryPage,#customQuizCreatorPage) .elEntryContainer {flex: 1 1 0; min-height: 0; margin-top: 8px}
:is(#expandLibraryPage,#customQuizCreatorPage) .elEntryContainerInner {overflow-y: auto; mask: none; padding: 8px}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterHeader, #elCustomListHeaderContainer) {
  background: var(--accent); color: var(--on-accent); text-shadow: none; text-align: start;
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterHeader {margin: 0; padding: 8px 12px; font: bold 18px/1.3 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListHeaderContainer {align-items: flex-start}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListHeader {font: bold 17px/1.4 var(--font); padding: 8px 44px 8px 12px}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterViewContainer {display: flex; align-items: stretch; height: auto; flex-wrap: wrap; background: var(--paper)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterViewOption {
  margin: 0; padding: 7px 10px; color: var(--ink); border-inline-end: 1px solid var(--line);
  font: 600 13px/1.3 var(--font); text-shadow: none;
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterViewOption::before, :is(#expandLibraryPage,#customQuizCreatorPage) .elCustomListModeOption::before {content: none}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterViewOption.selected, .elFilterOptionButton.selected, .elCustomListModeOption.selected) {
  background: var(--tab); color: var(--tab-ink);
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterOptionButton {border: 1px solid var(--line); background: var(--paper); color: var(--ink); box-shadow: none; font-size: 13px}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterOptionButton:not(.selected):hover {background: var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterSearchInput, .elFilterSearchTargetDropdown, #elCustomListNameInput) {
  background: var(--paper); color: var(--ink); min-width: 0; font: 14px var(--font);
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchContainer {height: 32px; border-block: 1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchTargetContainerOuter {min-width: 0; flex: none}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchTargetContainer {height: 100%; padding: 0; min-width: 0; border-inline-end: 1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchTargetDropdown {width: 100%; padding-inline: 6px}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterSearchTargetContainer, .elFilterStrictToggle)::before {content: none}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterStrictToggle {min-width: 0; padding: 0 8px; background: var(--surface); color: var(--ink); border-inline-end: 1px solid var(--line); font: 13px/30px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchInput {margin: 0; padding-inline: 10px}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elAnimeEntry, .elSongEntry, .elCustomListEntry) {
  background: var(--paper); color: var(--ink); box-shadow: inset 0 -1px var(--hover); text-shadow: none;
}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elAnimeEntryName, .elSongEntryName, .elSongEntryArtist, .elCustomListAnimeName) {color: var(--ink); text-shadow: none}
:is(#expandLibraryPage,#customQuizCreatorPage) .elAnimeEntryName {font: bold 18px/28px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elAnimeEntryCategory {font: 13px/18px var(--font); color: var(--muted); opacity: 1}
:is(#expandLibraryPage,#customQuizCreatorPage) .elCustomListAnimeName {font: bold 16px/24px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elAnimeEntryHeader, .elSongEntryHeader, .elCustomListEntry):hover {background: var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elSongEntryTypeContainer::before, .elSongEntryAnimeHeader::before) {background: var(--tab); box-shadow: none}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elSongEntryTypeText, .elSongEntryAnimeHeaderNameText) {color: var(--tab-ink); text-shadow: none}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListMainerContainer {background: var(--paper); overflow: auto}
:is(#expandLibraryPage,#customQuizCreatorPage) .elCustomListMainTextContainer {align-items: flex-start; text-shadow: none; opacity: 1; padding: 12px}
:is(#expandLibraryPage,#customQuizCreatorPage) .elCustomListMainTextHeader {font: bold 16px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) .elCustomListMainTextDescription {text-align: start; font-size: 13px; color: var(--muted)}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListFooterButton > div {padding: 6px; background: var(--surface); color: var(--ink); border-top: 1px solid var(--line); font: bold 14px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListFooterButton > div:not(.maxDisabled):hover {background: var(--hover); text-shadow: none}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elFilterVintageContainer .mhRangeSliderTextBox, .elFilterVintageContainer .mhSeasonSelector, #elCustomListQuickAssignContainer, #elQuestionFilter, #elQuestionFilterInput, .elSongExpandInput, .elSongExpandLink) {
  background: var(--paper); color: var(--ink); box-shadow: none;
}
:is(#expandLibraryPage,#customQuizCreatorPage) .elSongExpandLink > a {color: var(--info)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.elCustomListModeOption, #elCustomListNameInputLabel) {background: var(--paper); color: var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListNameInputLabel::before {background: var(--hover)}

/* Community: keep the scrollable quiz catalogue and the selected quiz side by side. */
#customQuizSelectorWindow {
  box-sizing: border-box; width: min(1250px, calc(100% - 32px)); height: min(830px, calc(100% - 32px));
  inset: 50% auto auto 50%; transform: translate(-50%, -50%); margin: 0;
  background: var(--paper); color: var(--ink); border: 1px solid var(--line); box-shadow: 3px 3px var(--shadow);
}
/* AMQ opens a narrower browser alongside its quiz editor in selection mode. */
#customQuizSelectorWindow.quizSelect {left: 0; transform: translateY(-50%)}
#customQuizSelectorWindow:not(.quizSelect) {position:fixed;width:min(1400px,calc(100% - 32px));height:min(860px,calc(100% - 32px))}
#customQuizSelectorWindow.quizSelect #cqsHeaderContainer {cursor: default}
#customQuizSelectorWindow #cqsMainContainer {min-width: 0; min-height: 0}
#customQuizSelectorWindow #cqsHeaderContainer {
  align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: var(--accent); color: var(--on-accent);
}
#customQuizSelectorWindow #cqsHeader {font: bold 18px/1.4 var(--font); text-align: start}
#customQuizSelectorWindow #cqsCreatorButtonContainer {
  position: static; transform: none; padding: 4px 8px; border: 1px solid currentColor; font-size: 13px;
}
#customQuizSelectorWindow #cqsCreatorButtonContainer::before {content: none}
#customQuizSelectorWindow #cqsFilterContainer {display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 116px), 1fr)); gap: 6px; padding: 10px; background: var(--surface); border-bottom: 1px solid var(--line)}
#customQuizSelectorWindow .cqsFilterItemContainer {
  background: var(--paper); color: var(--ink); border: 1px solid var(--line); height: auto; min-height: 28px;
  max-width: 100%; min-width: 0; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; column-gap: 5px; padding: 2px 5px; font: 13px/1.5 var(--font);
}
#customQuizSelectorWindow #cqsSearchContainer {display: flex; grid-column: 1 / -1; order: -1; gap: 8px; flex-wrap: nowrap; padding: 3px 9px; min-height: 34px}
#customQuizSelectorWindow #cqsSearchInput {width: auto; flex: 1; min-width: 0; color: var(--ink); font: inherit}
#customQuizSelectorWindow .cqsFilterDropdown {width: 100%; min-width: 0; padding: 2px; background: var(--paper); color: var(--ink); font-family: inherit; text-align: start}
#customQuizSelectorWindow .cqsFilterOption.selected {box-shadow: inset 0 -2px currentColor}
#customQuizSelectorWindow .cqsFilterOption.included {color: var(--info)}
#customQuizSelectorWindow .cqsFilterOption.excluded {text-decoration: line-through; color: var(--ink)}
#customQuizSelectorWindow #cqsQuizContainer {min-height: 0; overflow: hidden}
#customQuizSelectorWindow #cqsQuizContainerInner {padding: 12px; min-width: 0}
#customQuizSelectorWindow #cqsQuizContainerTileEntries {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 256px), 1fr)); gap: 8px;
}
#customQuizSelectorWindow .cqsQuizEntry {
  width: 100%; border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: none;
}
#customQuizSelectorWindow .cqsQuizEntry:hover {background: var(--hover)}
#customQuizSelectorWindow .cqsQuizEntry.selected {outline: 2px solid var(--info); outline-offset: -2px}
#customQuizSelectorWindow .cqsQuizEntryBadgeContainer {display: none}
#customQuizSelectorWindow .cqsQuizEntry[data-amh-medal] {border: 2px solid var(--medal-color)}
#customQuizSelectorWindow .cqsQuizEntry[data-amh-medal].selected {outline-offset: -4px}
#customQuizSelectorWindow [data-amh-medal="bronze"] {--medal-color: var(--amh-paint-browsers-and-windows-cd7f32,#cd7f32)}
#customQuizSelectorWindow [data-amh-medal="silver"] {--medal-color: var(--amh-paint-browsers-and-windows-c0c0c0,#c0c0c0)}
#customQuizSelectorWindow [data-amh-medal="gold"] {--medal-color: var(--amh-paint-browsers-and-windows-ffd700,#ffd700)}
#customQuizSelectorWindow [data-amh-medal="diamond"] {--medal-color: var(--amh-paint-browsers-and-windows-b9f2ff,#b9f2ff)}
#customQuizSelectorWindow .cqsQuizEntryInfoContainer {min-width: 0; padding-inline: 6px}
#customQuizSelectorWindow .cqsQuizEntryInfoContainer::before {background: var(--hover)}
#customQuizSelectorWindow :is(.cqsQuizEntryTitleContainer, .cqsQuizEntryStatsContainer, .cqsQuizEntryTagContainer, #cqsSideDescription, .cqsSideQuizStatContainer, .cqsHighscoreNameColumn) {
  color: var(--ink); background: var(--paper); text-shadow: none;
}
#customQuizSelectorWindow .cqsQuizEntryTag {background: var(--hover); color: var(--ink); font-size: 12px}
#customQuizSelectorWindow .cqsQuizEntryTitle {font: bold 15px/1.25 var(--font); text-align: start; text-shadow: none}
#customQuizSelectorWindow #cqsSideContainer {
  box-sizing: border-box; width: clamp(240px, 27%, 340px); flex-shrink: 0; min-height: 0; color: var(--ink);
  background: var(--surface); border-inline-start: 1px solid var(--line); box-shadow: none;
}
#customQuizSelectorWindow #cqsSideQuizDisplay {min-height: 0; text-align: start; padding: 12px}
#customQuizSelectorWindow #cqsSideTitle {font: bold 20px/1.3 var(--font); text-align: start; padding-inline-end: 26px}
#customQuizSelectorWindow #cqsSideDescription {font: 14px/1.5 var(--font); text-align: start}
#customQuizSelectorWindow .cqsOptionButton {padding: 7px 10px; font: bold 15px/1.4 var(--font); background: var(--accent); color: var(--on-accent); border-top: 1px solid var(--line)}
#customQuizSelectorWindow .cqsOptionButton:hover {background: var(--tab); color: var(--tab-ink)}
#customQuizSelectorWindow #cqsCloseButton {box-sizing:border-box;width:32px;height:32px;background-size:13px 13px!important;color:var(--ink);background-color:var(--surface);border:1px solid var(--line);opacity:1;text-shadow:none}
#customQuizSelectorWindow #cqsSideTitle {padding-inline-end:36px}
#customQuizSelectorWindow #cqsHeaderContainer {flex-wrap:wrap;gap:6px 12px}
#customQuizSelectorWindow .amh-quiz-actions {display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-inline-start:auto}
#customQuizSelectorWindow .amh-native-creator,
#customQuizSelectorWindow.quizSelect .amh-quiz-actions {display:none!important}
#customQuizSelectorWindow .amh-quiz-actions button,
#customQuizSelectorWindow #cqsSlotBuyButton {
  position:static;transform:none;box-sizing:border-box;min-height:30px;padding:4px 9px;background:var(--paper);
  color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:none;font:600 13px/20px var(--font)
}
#customQuizSelectorWindow .amh-quiz-actions button:hover,
#customQuizSelectorWindow #cqsSlotBuyButton:hover {background:var(--hover);color:var(--ink)}
#customQuizSelectorWindow .amh-quiz-actions button[aria-pressed="true"],
#customQuizSelectorWindow .amh-quiz-actions button[aria-pressed="true"]:hover {
  background:var(--accent);color:var(--on-accent);border-color:currentColor;box-shadow:inset 0 -2px currentColor
}
#customQuizSelectorWindow #cqsHeaderContainer > #cqsCloseButton {
  position:static;flex:0 0 32px;margin:0;transform:none
}
#customQuizSelectorWindow.quizSelect #cqsHeader {margin-right:auto}
#customQuizSelectorWindow .amh-quiz-heading {
  display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"title title" "identifier report";
  align-items:center;gap:5px 10px;min-width:0
}
#customQuizSelectorWindow .amh-quiz-heading #cqsSideTitle {
  grid-area:title;min-width:0;margin:0;padding:0;text-align:start;
  white-space:normal;overflow-wrap:anywhere;font:700 18px/1.3 var(--font)
}
#customQuizSelectorWindow .amh-quiz-heading #cqsSideQuizId {grid-area:identifier;padding:0}
#customQuizSelectorWindow .amh-quiz-heading #cqsReportButton {
  grid-area:report;justify-self:end;position:static;transform:none;box-sizing:border-box;
  margin:0;padding:4px 7px;border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);font-size:14px;line-height:18px
}
#customQuizSelectorWindow #cqsReportButton:hover {background:var(--hover)}
#customQuizSelectorWindow #cqsSlotInfoContainerOuter:not(.hide,.hidden,[hidden]) {
  position:static;display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;
  width:100%;height:auto;box-sizing:border-box;padding:5px 10px;border-bottom:1px solid var(--line);background:var(--surface);z-index:auto
}
#customQuizSelectorWindow #cqsSlotInfoContainer {
  position:static;display:flex;align-items:baseline;gap:6px;width:auto;padding:0;transform:none;background:none;box-shadow:none
}
#customQuizSelectorWindow :is(#cqsSlotHeaders,#cqsSlotInfo,#cqsSlotBuyButton > *) {margin:0;transform:none;font:600 13px/18px var(--font)}
#customQuizSelectorWindow :is(#cqsSlotInfoContainer,#cqsSlotBuyButton)::before {content:none}

#customQuizSelectorWindow #cqsFilterContainer {display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:6px 10px}
#customQuizSelectorWindow #cqsSearchContainer {box-sizing:border-box;flex:1 0 100%}
#customQuizSelectorWindow .cqsFilterItemContainer:not(#cqsSearchContainer) {padding:0;gap:3px;border:0;background:transparent;flex-wrap:nowrap}
#customQuizSelectorWindow .cqsFilterDropdown {height:30px;padding:2px 20px 2px 7px;border:1px solid var(--line);cursor:pointer}
#customQuizSelectorWindow .cqsFilterOption {
  display:inline-flex;align-items:center;justify-content:center;gap:3px;box-sizing:border-box;
  min-height:30px;padding:3px 7px;background:var(--paper);color:var(--muted);border:1px solid var(--line);
  font:600 12px/1.2 var(--font);opacity:1;text-decoration:none;box-shadow:none
}
#customQuizSelectorWindow {--cq-easy:var(--amh-paint-browsers-and-windows-285e47,#285e47);--cq-medium:var(--amh-paint-browsers-and-windows-77541f,#77541f);--cq-hard:var(--amh-paint-browsers-and-windows-883f48,#883f48)}
#customQuizSelectorWindow [data-filter-key=op] {--filter-fill:var(--amh-paint-browsers-and-windows-2b5943,#2b5943)}
#customQuizSelectorWindow [data-filter-key=ed] {--filter-fill:var(--amh-paint-browsers-and-windows-584470,#584470)}
#customQuizSelectorWindow [data-filter-key=in] {--filter-fill:var(--amh-paint-browsers-and-windows-775628,#775628)}
#customQuizSelectorWindow :is([data-filter-key=easy],[data-amh-chip=easy],[data-difficulty=easy]) {--filter-fill:var(--cq-easy)}
#customQuizSelectorWindow :is([data-filter-key=medium],[data-amh-chip=medium],[data-difficulty=medium]) {--filter-fill:var(--cq-medium)}
#customQuizSelectorWindow :is([data-filter-key=hard],[data-amh-chip=hard],[data-difficulty=hard]) {--filter-fill:var(--cq-hard)}
#customQuizSelectorWindow .cqsFilterOption:is([data-filter-state=on],[data-filter-state=include]) {background:var(--filter-fill,var(--accent));color:var(--amh-paint-browsers-and-windows-ffffff,white)}
#customQuizSelectorWindow .cqsFilterOption[data-filter-state=any] {border-bottom:3px solid var(--filter-fill);color:var(--ink)}
#customQuizSelectorWindow .cqsFilterOption[data-filter-state=include]::before {content:"+"}
#customQuizSelectorWindow .cqsFilterOption[data-filter-state=exclude] {border-style:dashed}
#customQuizSelectorWindow .cqsFilterOption[data-filter-state=exclude]::before {content:"−"}
#customQuizSelectorWindow .cqsFilterOption:is([data-filter-key=op],[data-filter-key=ed],[data-filter-key=in]) {
  flex:0 0 46px;width:46px;height:30px;min-height:30px;padding:0 4px;display:grid;grid-template-columns:1ch 2ch;
  justify-content:center;align-items:center;gap:3px;border-width:1px;border-bottom-width:3px
}
#customQuizSelectorWindow .cqsFilterOption[data-filter-state=any]::before {content:""}
#customQuizSelectorWindow .cqsFilterOption:is(:hover,:focus-visible) {outline:1px solid var(--info);outline-offset:-2px}

#customQuizSelectorWindow .cqsQuizEntry:has(.cqsQuizEntryInfoContainer) {box-sizing:border-box;height:auto;min-height:116px;margin:0;overflow:hidden}
#customQuizSelectorWindow .cqsQuizEntryInfoContainer {flex:1;display:flex;min-width:0;height:auto;padding:0;gap:0}
#customQuizSelectorWindow .cqsQuizEntryInfoContainer::before {content:none}
#customQuizSelectorWindow .cqsQuizEntryInfoContainer > div {box-sizing:border-box}
#customQuizSelectorWindow .cqsQuizEntryTitleContainer {flex:none;min-height:34px;height:auto;padding:6px 9px;gap:6px;border-bottom:1px solid var(--line)}
#customQuizSelectorWindow .cqsQuizEntryTitle {min-width:0;overflow-wrap:anywhere;font-size:15px!important}
#customQuizSelectorWindow .cqsQuizEntryAuthorContainer {padding:5px 32px 5px 9px;min-height:29px}
#customQuizSelectorWindow .cqsQuizEntryFavorite {right:9px}
#customQuizSelectorWindow .cqsQuizEntryStatsContainer {margin-top:auto;align-items:center;justify-content:space-between;gap:8px;padding:3px 9px;background:transparent}
#customQuizSelectorWindow .cqsQuizEntryTagContainer {justify-content:flex-start;align-items:center;gap:4px;padding:5px 9px;background:transparent}
#customQuizSelectorWindow :where(.cqsQuizEntryDifficulity,#cqsSideDifficulty,#cqsSideSelection,.cqsQuizEntryTag,.cqsSideTag) {
  box-sizing:border-box;min-width:0;padding:2px 6px;border:0;border-radius:0;background:var(--filter-fill,var(--amh-paint-browsers-and-windows-434e65,#434e65));
  color:var(--amh-paint-browsers-and-windows-ffffff,white);font:600 12px/16px var(--font);text-shadow:none
}
#customQuizSelectorWindow :is(.cqsQuizEntryTagContainer,#cqsSideTagsContainer) {flex-wrap:nowrap;max-width:100%;overflow-x:auto;scrollbar-width:thin}
#customQuizSelectorWindow :is(.cqsQuizEntryTag,.cqsSideTag,.cqsQuizEntryDifficulity) {flex:none;white-space:nowrap}
#customQuizSelectorWindow :is(.cqsQuizEntryTag,.cqsSideTag) {
  --tag-line:var(--amh-paint-browsers-and-windows-8493ad,#8493ad);background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 1px var(--tag-line);
}
#customQuizSelectorWindow [data-amh-chip=challenge] {--tag-line:var(--amh-paint-browsers-and-windows-a28ac8,#a28ac8)}
#customQuizSelectorWindow [data-amh-chip=top_list] {--tag-line:var(--amh-paint-browsers-and-windows-819ddb,#819ddb)}
#customQuizSelectorWindow [data-amh-chip=favorites] {--tag-line:var(--amh-paint-browsers-and-windows-9094bf,#9094bf)}
#customQuizSelectorWindow [data-amh-chip=training] {--tag-line:var(--amh-paint-browsers-and-windows-719cab,#719cab)}
#customQuizSelectorWindow [data-amh-chip=watched] {--filter-fill:var(--amh-paint-browsers-and-windows-245849,#245849)}
#customQuizSelectorWindow [data-amh-chip=random] {--filter-fill:var(--amh-paint-browsers-and-windows-364e86,#364e86)}
#customQuizSelectorWindow [data-amh-chip=empty] {display:none}

#customQuizSelectorWindow #cqsSideContainer {width:clamp(260px,28%,365px)}
#customQuizSelectorWindow #cqsSideQuizDisplay {gap:8px;scrollbar-width:thin;scrollbar-color:var(--line) var(--paper)}
#customQuizSelectorWindow #cqsSideQuizDisplay > * {flex-shrink:0}
#customQuizSelectorWindow #cqsSideQuizId {margin:0;text-align:start;color:var(--muted);font:12px var(--font);opacity:1}
#customQuizSelectorWindow .cqsSideItemContainer {gap:5px;margin:0;padding-top:8px;border-top:1px solid var(--line)}
#customQuizSelectorWindow .cqsSideItemLabel {text-align:start;font:700 13px/1.35 var(--font)}
#customQuizSelectorWindow #cqsSideDescription {min-height:0;padding:5px 7px}
#customQuizSelectorWindow .cqsSideItemContainer:has(#cqsSideDescription:empty) {display:none}
#customQuizSelectorWindow #cqsSideTagsContainer {justify-content:flex-start;gap:4px}
#customQuizSelectorWindow :is(.cqsSideStatsContainerOuter,.cqsSideStatsContainerLarge) {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin:0}
#customQuizSelectorWindow .cqsSideStatsContainerInner {display:contents}
#customQuizSelectorWindow .cqsSideQuizStatContainer {box-sizing:border-box;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px;width:100%;padding:4px 6px;font:12px/16px var(--font)}
#customQuizSelectorWindow #cqsSideQuizLikeButtonContainer {box-sizing:border-box;width:100%;margin:0;border:1px solid var(--line)}
#customQuizSelectorWindow .cqsSideQuizLikeButton {padding:4px 6px;border-color:var(--line)}
#customQuizSelectorWindow #cqsHighscoreNoPlayContainer {padding:8px 0;text-align:start;font:13px/1.4 var(--font);color:var(--muted);opacity:1}
#customQuizSelectorWindow .cqsHighscoreSelector {display:flex;align-items:stretch;justify-content:flex-start;border:1px solid var(--line);background:var(--surface)}
#customQuizSelectorWindow .cqsHighscoreSelector :is(.cqsHighscoreSelectorItem,.cqsHighscoreMultipleChoiceToggle,.cqsHighscoreFriendButton,.cqsHighscorePersonalButton) {
  position:static;display:grid;place-items:center;flex:1 1 auto;padding:5px 4px;border:0;border-inline-end:1px solid var(--line);
  color:var(--muted);background:transparent;text-shadow:none;font:600 12px/17px var(--font);opacity:1;cursor:pointer
}
#customQuizSelectorWindow .cqsHighscoreSelector .cqsHighscoreMultipleChoiceToggle {border-inline-end:0}
#customQuizSelectorWindow .cqsHighscoreMultipleChoiceToggle::before {content:none}
#customQuizSelectorWindow .cqsHighscoreSelector [aria-pressed=true] {color:var(--tab-ink);background:var(--tab)}
#customQuizSelectorWindow .cqsHighscoreMainContainer {
  --rank-width:4.5ch;display:grid;grid-template-columns:max-content minmax(0,1fr);align-content:start;
  max-height:260px;overflow:auto;scrollbar-width:thin;border:1px solid var(--line);background:var(--paper)
}
#customQuizSelectorWindow :is(.cqsHighscoreScoreColumn,.cqsHighscoreNameColumn) {width:auto;min-width:0;background:transparent}
#customQuizSelectorWindow :is(.cqsHighscoreRow,.cqsHighscoreColumnTitle) {
  box-sizing:border-box;height:29px;padding:4px 6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
  border:0;border-bottom:1px solid var(--hover);color:var(--ink);font:13px/20px var(--font);text-align:start;font-variant-numeric:tabular-nums
}
#customQuizSelectorWindow .cqsHighscoreColumnTitle {position:sticky;top:0;z-index:1;background:var(--surface);color:var(--muted);font-weight:bold}
#customQuizSelectorWindow .cqsHighscoreScoreColumn > :is(.cqsHighscoreColumnTitle,.cqsHighscoreRow)::before {
  display:inline-block;width:var(--rank-width);margin-right:8px;color:var(--muted)
}
#customQuizSelectorWindow .cqsHighscoreScoreColumn > .cqsHighscoreColumnTitle::before {content:"Rank"}
#customQuizSelectorWindow .cqsHighscoreScore::before {content:attr(data-rank)}
#customQuizSelectorWindow .cqsHighscoreName {padding-right:20px;cursor:pointer}
#customQuizSelectorWindow .cqsHighscoreRow[data-amh-self] {background:var(--tab);color:var(--tab-ink)}
#customQuizSelectorWindow .cqsHighscoreName:is(:hover,:focus-visible) {background:var(--hover);color:var(--ink)}

/* AMQdle: daily puzzle and puzzle selector on the left, live scores on the right. */
#amqdleModal #amdMainContainer {min-height: 0; height: min(500px, 72dvh); background: var(--paper)}
#amqdleModal #amdLeftMainContainer {min-height: 0; min-width: 0; background: var(--surface)}
#amqdleModal #amdTargetAMQdleContainer {padding: 12px; gap: 8px}
:is(#amqdleModal, #amqdlePage) .amdTargetContent {background: var(--paper); color: var(--ink); border: 1px solid var(--line)}
:is(#amqdleModal, #amqdlePage) .amdTargetContentName {font: bold 18px/1.4 var(--font); padding: 4px 10px}
:is(#amqdleModal, #amqdlePage) .amdTargetContentSegment:is(.correct, .inProgress, .current) {color: var(--amh-paint-browsers-and-windows-14191e,#14191e)}
:is(#amqdleModal, #amqdlePage) .amdTargetContentSegment:is(.wrong, .unavailable) {color: var(--amh-paint-browsers-and-windows-ffffff,#fff)}
#amqdleModal #amdTargetPlayButton {
  background: var(--accent); color: var(--on-accent); border: 1px solid var(--line); margin: 4px 0;
  font: bold 17px/1.4 var(--font); padding: 6px 18px;
}
#amqdleModal #amdTargetPlayButton:hover {background: var(--tab); color: var(--tab-ink)}
#amqdleModal #amdRightMainContainer {flex: 0 0 30%; min-width: 0; width: auto; background: var(--paper); border-color: var(--line)}
#amqdleModal #amdTargetAMQdleSelector {border-top: 1px solid var(--line)}
#amqdleModal #amdTargetAMQdleSelectorTitle {background: var(--paper); color: var(--ink); font: bold 15px/1.4 var(--font); border: 1px solid var(--line); opacity: 1}
#amqdleModal #amdTargetAMQdleSelectorTitle::before, #amqdleModal #amdTargetAMQdleSelectorTitle::after {content: none}
#amqdleModal #amdTargetAMQdleSelectorContent {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(min(145px, 100%), 1fr)); align-content: start;
  gap: 8px; padding: 48px 12px 12px;
}
#amqdleModal .amdTargetAMQdleSelectorItem {
  width: 100%; height: 78px; background: var(--paper); color: var(--ink); border: 1px solid var(--line); box-shadow: none;
}
#amqdleModal .amdTargetAMQdleSelectorItem:hover {background: var(--hover)}
#amqdleModal .amdTargetAMQdleSelectorItem.selected {background: var(--tab); color: var(--tab-ink); box-shadow: inset 3px 0 var(--info)}
#amqdleModal .amdTargetAMQdleSelectorItemName {font: bold 16px/1.2 var(--font)}
#amqdleModal .amdTargetAMQdleSelectorItemStats {font-size: 13px}
#amqdleModal #amdDatePicker {background: var(--surface); color: var(--ink); border: 1px solid var(--line); box-shadow: 2px 2px var(--shadow)}
#amqdleModal .amdDatePickerDay.selected {background: var(--tab); color: var(--tab-ink)}
#amqdleModal .amdDatePickerDay.clickAble:not(.selected):hover {background: var(--hover)}
:is(#amqdleModal, #amqdlePage) .amqdleHighscoreHeader {text-align: start; font: bold 16px/1.4 var(--font); padding-bottom: 6px; border-bottom: 1px solid var(--line); opacity: 1}
:is(#amqdleModal, #amqdlePage) .amqdleHighscoreColumnHeader {color: var(--muted); opacity: 1}
:is(#amqdleModal, #amqdlePage) .amqdleHighscoreList .amqdleHighscoreEntry.striped {background: var(--surface)}
:is(#amqdleModal, #amqdlePage) .amqdleHighscoreList .amqdleHighscoreEntry.self {background: var(--tab); color: var(--tab-ink)}
#amqdlePage {background: var(--paper)}
#amqdlePage #apMainContainer {color: var(--ink)}
#amqdlePage :is(#apVideoContainer, #apGuessesContainer, #apAnswerInput) {border: 1px solid var(--line); box-shadow: 2px 2px var(--shadow)}
#amqdlePage :is(#apGuessesContainer, #apAnswerInput) {background: var(--surface)}
#amqdlePage #apGuessesContainerHeader {font: bold 16px/1.5 var(--font); text-align: start; padding: 0 6px; border-bottom: 1px solid var(--line)}
#amqdlePage .apVideoBarStep:not(.active, .wrong, .correct) {background: var(--surface); color: var(--ink)}
#amqdlePage .apVideoBarStep.active, #amqdlePage #apAnswerInputGuessButton {background: var(--accent); color: var(--on-accent)}
#amqdlePage #apVideoMainContainer {color: var(--amh-paint-browsers-and-windows-ffffff,#fff)}
#amqdlePage .apVideoBarStep.correct {color: var(--amh-paint-browsers-and-windows-14191e,#14191e)}
#amqdlePage .apVideoBarStep.wrong {color: var(--amh-paint-browsers-and-windows-ffffff,#fff)}
#amqdlePage #apAnswerInputField {min-width: 0; text-align: start; color: var(--ink); font: 15px var(--font)}
#amqdlePage #apAnswerInput.answered {box-shadow: inset 0 0 0 1px var(--info)}
#amqdleSetupModal :is(.amsSectionHeader, .amsCategoryHeader) {background: var(--paper); color: var(--ink); border-bottom: 1px solid var(--line); text-align: start}
#amqdleSetupModal :is(.amsCategoryTile, .amsSongTile, #amsInviteFriendDropdown, input[type="text"]) {background: var(--surface); color: var(--ink); border: 1px solid var(--line); box-shadow: none}
#amqdleSetupModal :is(.amsSongOption.active, #amsSubmitButton) {background: var(--tab); color: var(--tab-ink)}

/* Quiz of the Day: a weekly agenda, with the active date marked on its left edge. */
#quizOfTheDayModal :is(.quizOfTheDayScheduleHeader, #quizOfTheDayScheduleRankedInfo) {font: bold 17px/1.4 var(--font); color: var(--ink); text-align: start; margin: 8px 0}
#quizOfTheDayModal #quizOfTheDayScheduleTargetWeek {
  width: max-content; min-width: min(100%, 240px); max-width: 100%; padding: 6px 35px; margin: 0 auto 10px;
  transform: none; background: var(--paper); color: var(--ink); border: 1px solid var(--line); font: bold 15px/1.4 var(--font); text-align: center;
}
#quizOfTheDayModal #quizOfTheDayScheduleTargetWeekText {display:block; width:100%; margin:0; text-align:center}
#quizOfTheDayModal .quizOfTheDayScheduleTargetDayButton {top: 0; bottom: 0; display: grid; place-items: center; width: 30px; font-size: 18px}
#quizOfTheDayModal .quizOfTheDayScheduleTargetDayButton:hover {background: var(--hover)}
#quizOfTheDayModal #quizOfTheDayScheduleContainer {
  flex-direction: column; width: 100%; margin: 0 0 10px; border: 1px solid var(--line); background: var(--paper);
}
#quizOfTheDayModal .quizOfTheDayScheduleDay {
  display: grid; grid-template-columns: minmax(84px, .7fr) minmax(96px, 1fr) minmax(0, 3fr);
  grid-template-areas: "day type description" "date type description"; align-items: center; column-gap: 12px;
  flex: none; height: auto; min-height: 49px; padding: 6px 12px; border: 0; text-shadow: none;
}
#quizOfTheDayModal .quizOfTheDayScheduleDay + .quizOfTheDayScheduleDay {border-top: 1px solid var(--line)}
#quizOfTheDayModal .quizOfTheDayScheduleDay::before {content: none}
#quizOfTheDayModal .quizOfTheDayScheduleDay.active {background: var(--hover); box-shadow: inset 3px 0 var(--info)}
#quizOfTheDayModal .quizOfTheDayScheduleDay.played {opacity: 1; color: var(--muted)}
#quizOfTheDayModal .quizOfTheDayScheduleDayTitle {grid-area: day; font: bold 14px/1.25 var(--font); text-align: start}
#quizOfTheDayModal .quizOfTheDayScheduleDayDate {grid-area: date; font: 12px/1.25 var(--font); text-align: start; color: var(--muted); opacity: 1}
#quizOfTheDayModal .quizOfTheDayScheduleDayType {grid-area: type; font: bold 14px/1.3 var(--font); text-align: start}
#quizOfTheDayModal .quizOfTheDayScheduleDayDescription {grid-area: description; font-size: 13px; padding: 0; text-align: start; overflow: visible; overflow-wrap: anywhere}
#quizOfTheDayModal .quizOfTheDayScheduleDayIconImage {position: static; transform: none; width: 22px; height: auto; opacity: 1}
#quizOfTheDayModal .quizOfTheDayScheduleDay > .quizOfTheDayScheduleDayIconImage {grid-area: type; justify-self: end}
#quizOfTheDayModal .quizOfTheDayScheduleDay:has(> .quizOfTheDayScheduleDayIconImage) .quizOfTheDayScheduleDayType {padding-inline-end: 28px}
#quizOfTheDayModal .quizOfTheDayScheduleDescription {margin: 8px 0; padding: 0; font: 13px/1.5 var(--font); color: var(--muted)}
#quizOfTheDayModal #quizOfTheDayScheduleRankedInfo {width: fit-content; padding: 5px 10px; font-size: 14px; background: var(--paper); border: 1px solid var(--line); cursor: pointer}
#quizOfTheDayModal #quizOfTheDayScheduleRankedInfo:hover {background: var(--hover)}
#rankedDescriptionModal .modal-body {font: 14px/1.55 var(--font); text-align: start}

/* Show AMQ's live quest rows in a centered dialog from the home shortcut. */
html.amh-active #questContainer {visibility: hidden}
#amh-quests {
  position: fixed; inset: 50% auto auto 50%; transform: translate(-50%, -50%); margin: 0; width: min(460px, calc(100% - 24px)); height: fit-content;
  max-height: calc(100dvh - 24px); box-sizing: border-box; overflow: auto; padding: 0;
  background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 0; box-shadow: 3px 3px var(--shadow);
}
#amh-quests::backdrop {background: rgb(12 14 20 / .55)}
#amh-quests #questContainer {
  position: static; inset: auto; width: 100%; visibility: visible; background: var(--surface); color: var(--ink);
  border-radius: 0; transform: none; transition: none; box-shadow: none; text-shadow: none;
}
#amh-quests #qcStickOut {display: none}
#amh-quests :is(#qcHeader,h2) {
  height: auto; min-height: 42px; text-align: start; padding: 9px 92px 9px 12px; margin: 0;
  background: var(--accent); color: var(--on-accent); font: bold 17px/24px var(--font);
}
#amh-quests #qcTokenTrackerContainer {
  right: 52px; top: 50%; transform: translateY(-50%); width: 32px; height: 32px;
}
#amh-quests #qcTokenTrackerContainer .qcTokenIcon {
  position: absolute; inset: 0; margin: auto; width: 100%; height: 100%; object-fit: contain;
}
#amh-quests #qcTokenCounterContainer {
  position: absolute; inset: 0; width: 100%; height: 100%; text-align: center;
  line-height: 32px; font-size: 14px; font-variant-numeric: tabular-nums; white-space: nowrap; z-index: 1;
}
#amh-quests .amh-quest-close {
  position: absolute; top: 8px; right: 9px; z-index: 2; padding: 0; width: 26px; height: 26px; border: 1px solid currentColor;
  border-radius: 0; background: transparent; color: var(--on-accent); font: bold 18px/1 var(--font);
}
#amh-quests > p {padding: 12px; margin: 0}
#amh-quests .qcQuestOuter {display: grid; grid-template-columns: 44px 1fr 56px; align-items: center; gap: 6px; padding: 4px 10px; border: 0; border-top: 1px solid var(--line); font: 14px/1.4 var(--font)}
#amh-quests .qcQuestTypeContainer, #amh-quests .qcQuestTypeContainer > div, #amh-quests .qcProgressBarContainer {transform: none}
#amh-quests .qcQuestTypeContainer {width: auto; margin: 0; padding: 3px; text-align: start; background: transparent}
#amh-quests .qcQuestOuter.selected {background: var(--hover); box-shadow: inset 3px 0 var(--info)}
#amh-quests .qcProgressBarContainer {width: 100%; height: auto; min-height: 26px; background: var(--paper)}
#amh-quests .qcProgressBar {position: absolute; inset: 0; background: var(--tab); opacity: .38}
#amh-quests .qcQuestObjective {position: relative; inset: auto; transform: none; text-align: start; padding: 4px 6px; font: 14px/18px var(--font)}
#amh-quests .qcCounter {width: auto; text-align: end; font-variant-numeric: tabular-nums}

@media (max-width: 760px) {
  :is(#expandLibraryPage,#customQuizCreatorPage) #elFlexContainer {flex-direction: column; justify-content: flex-start; overflow-y: auto}
  :is(#expandLibraryPage,#customQuizCreatorPage) .elMainContainer {flex: none; width: 100%; height: 70%; min-height: 280px}
  :is(#expandLibraryPage,#customQuizCreatorPage) #elCustomListContainerOuter {flex: none; width: 100%}
  :is(#expandLibraryPage,#customQuizCreatorPage) .elFilterSearchTargetContainerOuter {min-width: 0; max-width: 55%}
  #customQuizSelectorWindow:not(.quizSelect) {flex-direction: column; width: calc(100% - 16px); height: calc(100% - 16px)}
  #customQuizSelectorWindow:not(.quizSelect) #cqsMainContainer {width: 100%; height: 55%; flex: 1 1 55%}
  #customQuizSelectorWindow:not(.quizSelect) #cqsSideContainer {width: 100%; height: 45%; flex: 0 1 45%; border: 0; border-top: 1px solid var(--line)}
  #customQuizSelectorWindow #cqsHeaderContainer {padding-inline-end: 40px}
  #customQuizSelectorWindow #cqsFilterContainer {max-height: 14dvh; overflow-y: auto}
  #amqdleModal #amdMainContainer {flex-direction: column; height: auto}
  #amqdleModal #amdLeftMainContainer {flex: none; min-height: 365px}
  #amqdleModal #amdTargetAMQdleSelector {min-height: 170px}
  #amqdleModal #amdRightMainContainer {width: 100%; height: 190px; flex: none; border: 0; border-top: 1px solid var(--line)}
  #quizOfTheDayModal .quizOfTheDayScheduleDay {grid-template-columns: 86px minmax(0, 1fr); grid-template-areas: "day type" "date description"; gap: 2px 10px}
}
/* Lobby finder */
html.amh-browsing #footerMenuBar, html.amh-browsing #questContainer:not(#amh-quests #questContainer) {display:none !important}
#roomBrowserPage.amh-finder:not(.hide,.hidden,[hidden]) {
  display:grid; grid-template-columns:clamp(142px,13vw,200px) minmax(0,1fr); grid-template-rows:auto minmax(0,1fr);
  height:100%; min-height:0; overflow:hidden;
}
#roomBrowserPage.amh-finder > .topMenuBar {grid-column:1/-1; z-index:5; gap:7px 14px; padding:8px 14px}
#roomBrowserPage .amh-lobby-nav {grid-area:2/1; display:flex; flex-direction:column; align-items:stretch; align-self:stretch; min-height:0; overflow:auto; background:var(--surface); border-right:1px solid var(--line)}
#roomBrowserPage .amh-lobby-nav > button, #lobbyPage .amh-joined-sidebar > .amh-link {
  display:flex; gap:9px; align-items:center; padding:12px 10px; text-align:start; background:transparent; color:var(--ink);
  font:600 14px var(--font); border:0; border-bottom:1px solid var(--line); border-radius:0;
}
#roomBrowserPage .amh-lobby-nav .amh-arrow {margin-inline-start:auto}
#roomBrowserPage .amh-lobby-nav button:hover,#roomBrowserPage .amh-lobby-nav button[aria-expanded=true] {background:var(--hover)}
#roomBrowserPage .amh-lobby-tool {font:600 14px var(--font); border:1px solid var(--line); padding:7px 12px; background:var(--paper); color:var(--ink); border-radius:0}
#roomBrowserPage .amh-lobby-tool:is(:hover,[aria-pressed=true],[aria-expanded=true]) {background:var(--tab); color:var(--tab-ink)}
#roomBrowserPage.amh-finder #rbRoomHider {grid-area:2/2; width:100%; height:100%; box-sizing:border-box; min-height:0; min-width:0; padding:0 12px}
#roomBrowserPage #rbRoomContainer {align-items:stretch; grid-template-columns:repeat(auto-fill,minmax(min(100%,248px),1fr)); gap:10px; max-width:none}
#roomBrowserPage #rbHiderFillBottom {height:8px}
#roomBrowserPage #roomBrowserHostButton, #roomBrowserPage #roomBrowserHostButton * {font:bold 14px/20px var(--font); transform:none; text-shadow:none}
#roomBrowserPage.amh-finder #rbShowFilters {display:none}
#roomBrowserPage :is(#rbSearchContainer,#rbSearchInputContainer,#rbGameCounter) {transform:none; clip-path:none; border-radius:0; box-shadow:none}
#roomBrowserPage :is(#rbSearchContainer,#rbSearchInputContainer,.topMenuBack,#roomBrowserHostButton)::before {content:none}
#roomBrowserPage #rbMajorFilterInner {gap:5px}
#roomBrowserPage #rbMajorFilterInner > div {flex-direction:row; align-items:center; gap:3px; padding:3px}
#roomBrowserPage :is(#rbMajorFilterInner,#amh-room-filters) .customCheckbox {position:relative; min-width:15px; width:15px; height:15px; margin:0; border-radius:0; background:var(--paper); border:1px solid var(--line); box-shadow:none}
#roomBrowserPage :is(#rbMajorFilterInner,#amh-room-filters) .customCheckbox > input {position:absolute; inset:0; width:100%; height:100%; cursor:pointer; opacity:0; visibility:visible; margin:0; z-index:1}
#roomBrowserPage :is(#rbMajorFilterInner,#amh-room-filters) .customCheckbox label {display:none}
#roomBrowserPage :is(#rbMajorFilterInner,#amh-room-filters) .customCheckbox:has(:checked) {background:var(--accent);color:var(--on-accent)}
#roomBrowserPage :is(#rbMajorFilterInner,#amh-room-filters) .customCheckbox:has(:checked)::after {content:"✓";position:absolute;inset:0;text-align:center;font:bold 12px/14px var(--font);pointer-events:none}
#roomBrowserPage .customCheckbox:focus-within {outline:2px solid var(--info)}
#roomBrowserPage .rbRoom {display:flex;flex-direction:column;gap:5px; height:auto; text-align:start}
#roomBrowserPage .rbRoom.hidden,#roomBrowserPage .rbRoom.hide {display:none !important}
#roomBrowserPage .rbrRoomNameContainer {height:auto; min-height:1.4em}
#roomBrowserPage .rbrRoomNameFooter {display:flex; align-items:center; justify-content:space-between}
#roomBrowserPage :is(.rbrHostContainer,.rbrId) {float:none;margin:0;min-width:0}
#roomBrowserPage .rbrRoomImageContainer {position:static; width:auto; height:auto; border:0; margin:0; padding:0; background:none !important; overflow:visible; text-align:start}
#roomBrowserPage .rbrRoomImageContainerInner,#roomBrowserPage .rbrRoomImageContainer > :not(.rbrGameMode):not(:has(.rbrGameMode)) {display:none}
#roomBrowserPage .rbrGameMode {display:inline-block; position:static; width:fit-content; max-width:100%; margin:0; padding:2px 6px; background:var(--paper); color:var(--info); text-align:start; border-inline-start:2px solid var(--accent)}
#roomBrowserPage .rbrOptionIconRow {display:flex; flex-wrap:wrap; align-items:center; gap:4px 8px; min-height:22px}
#roomBrowserPage .rbrOptionIconRow > div:not(.popover) {float:none !important; margin:0 !important; width:auto; white-space:nowrap}
#roomBrowserPage .rbrOptionIconRow > .rbrProgressContainerOuter {margin-inline-start:auto !important;position:relative;flex:1 1 64px;max-width:110px}
#roomBrowserPage .rbrProgressContainer {float:none !important;width:100%;height:19px; margin:0 !important; background:var(--paper); border:1px solid var(--line); border-radius:0; box-shadow:none}
#roomBrowserPage .rbrProgressContainer .progress-bar {background:var(--accent);box-shadow:none}
#roomBrowserPage .rbrPlayerTextContainer {width:100%; color:var(--ink); opacity:1; font:12px/17px var(--font)}
#roomBrowserPage .rbrPlayerListContainer {right:0; transform:none}
#roomBrowserPage .rbrAllOptionsIcon {margin-inline-start:auto;margin-inline-end:0}
#roomBrowserPage .rbrSelectionContainerInner {width:100%; min-width:0;justify-content:start;gap:6px;font:13px var(--font)}
#roomBrowserPage .rbrType {flex:1;text-align:start}
#roomBrowserPage .rbrButtonRow {margin-top:auto; padding-top:6px}
#roomBrowserPage .rbrButton {width:auto;min-height:30px}
#roomBrowserPage .rbrButton.disabled {color:var(--muted); opacity:.55}
#roomBrowserPage .rbrPrivateContainer {width:20px;right:auto;left:3px;bottom:5px}
#roomBrowserPage .rbrPrivateContainer i {font-size:13px}
#roomBrowserPage.amh-finder:not(.amh-show-nexus) .nexusRoomBrowser {display:none !important}
#roomBrowserPage .nexusRoomBrowser {position:absolute; top:100%; right:0; max-width:100%; color:var(--ink); background:var(--surface); border:1px solid var(--line); box-shadow:none; z-index:8}
#roomBrowserPage > .nexusRoomBrowser {top:55px}
#roomBrowserPage .nexusRoomBrowser :is(.nrmHeader,.nrmHeaderInner,.nrmRoomContainer,.nrmRoomList) {clip-path:none;transform:none;min-width:0;padding:5px 8px;background:var(--surface);color:var(--ink);border-radius:0;box-shadow:none;font:14px var(--font)}
#roomBrowserPage .nrmHeader:before {content:none}
#roomBrowserPage .amh-nexus-anchor {position:relative}
#roomBrowserPage .amh-nexus-anchor .nexusRoomBrowser {
  top:calc(100% + 4px); right:0; width:min(360px,85vw); max-width:none; display:block;
}
#roomBrowserPage .amh-nexus-anchor .nrmHeader {display:none}
#roomBrowserPage .amh-nexus-anchor .nrmRoomContainer {width:100%; margin:0}
#roomBrowserPage .amh-nexus-anchor .nrmNoRoomsMessage {height:auto; min-height:42px; font:14px var(--font)}
#roomBrowserPage #amh-room-filters {position:fixed; inset:50% auto auto 50%; transform:translate(-50%,-50%); z-index:30; width:min(620px,calc(100vw - 16px)); max-height:calc(100dvh - 24px); margin:0; padding:0; border:1px solid var(--line); border-radius:0; background:var(--surface);color:var(--ink); font:14px var(--font); box-shadow:3px 3px var(--shadow)}
#roomBrowserPage #amh-room-filters[open] {display:flex;flex-direction:column}
#amh-room-filters > header {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px; background:var(--accent);color:var(--on-accent);cursor:grab;user-select:none;touch-action:none}
#amh-room-filters > header button {border:1px solid currentColor;background:transparent;color:inherit;width:26px;height:26px;font:18px/1 var(--font);border-radius:0}
#roomBrowserPage #amh-room-filters #rbSettingFilterContainer {position:static; visibility:visible; transform:none; width:100%; height:auto; max-height:none; overflow-y:auto; overflow-x:hidden; box-sizing:border-box; padding:10px 12px; border:0; box-shadow:none; background:var(--surface); color:var(--ink); scrollbar-width:thin}
#amh-room-filters .row {display:flex;flex-wrap:wrap;margin:0;gap:10px;align-items:stretch;padding:6px 0}
#amh-room-filters .row::before,#amh-room-filters .row::after {content:none}
#amh-room-filters #rbSettingFilterContainer .row > [class*="col-"] {flex:1 1 200px; min-width:0; width:auto; padding:8px; margin:0; background:var(--paper);border:1px solid var(--line); text-align:start}
#amh-room-filters :is(label,p,h4) {margin:0 0 5px;font:600 13px var(--font);text-shadow:none}
#amh-room-filters #rbSettingFilterContainer .checkboxContainer {display:flex; flex-wrap:wrap; justify-content:start;gap:5px 12px; width:100%;margin:4px 0}
#amh-room-filters #rbSettingFilterContainer .checkboxContainer > div {display:flex; gap:5px; align-items:center; min-width:0;max-width:none;width:auto;margin:0;font:13px var(--font)}
#amh-room-filters .checkboxContainer br {display:none}
#amh-room-filters .amh-filter-range {display:block; color:var(--info); font:13px var(--font); margin:3px 0}
#amh-room-filters .slider-horizontal {width:calc(100% - 22px) !important;margin-inline:10px}
#amh-room-filters .slider-track {height:6px;margin-top:-3px;border-radius:0;background:var(--hover);box-shadow:none}
#amh-room-filters .slider-selection {border-radius:0;background:var(--accent);box-shadow:none}
#amh-room-filters :is(.slider-handle,.slider-tick) {border-radius:0;background:var(--accent);border:1px solid var(--line);box-shadow:none}
#amh-room-filters .slider-tick-label-container {display:none}
#amh-room-filters .amh-filter-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#amh-room-filters .amh-filter-card {
  display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:start;align-items:center;gap:8px;
  min-width:0;padding:8px 10px;background:var(--paper);border:1px solid var(--line);text-align:start;
}
#amh-room-filters .amh-filter-wide {grid-column:1/-1}
#amh-room-filters .amh-filter-caption,#amh-room-filters .amh-filter-caption > * {
  min-width:0;margin:0;color:var(--ink);font:600 13px/1.35 var(--font);text-align:start;
}
#amh-room-filters #rbSettingFilterContainer .amh-filter-card .checkboxContainer {
  grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,80px),1fr));
  align-items:start;gap:6px 8px;box-sizing:border-box;margin:0;padding:0;
}
#amh-room-filters #rbSettingFilterContainer .amh-filter-card .checkboxContainer > div {
  display:flex;align-items:center;gap:5px;width:auto;min-width:0;max-width:100%;margin:0;padding:0;text-align:start;
}
#amh-room-filters #rbSettingFilterContainer .amh-filter-card .checkboxContainer .customCheckbox {flex:0 0 15px}
#amh-room-filters #rbSettingFilterContainer .amh-filter-card .checkboxContainer label:not(.customCheckbox label) {width:auto;margin:0;line-height:1.25}
#amh-room-filters #rbSettingFilterContainer .amh-filter-wide .checkboxContainer {grid-template-columns:repeat(5,minmax(0,1fr))}
#amh-room-filters #rbSettingFilterContainer .amh-filter-wide .checkboxContainer:has(> :nth-child(6)) {grid-template-columns:repeat(4,minmax(0,1fr))}
#amh-room-filters .amh-filter-card .amh-filter-range {grid-area:1/2;justify-self:end;margin:0;font-variant-numeric:tabular-nums}
#amh-room-filters .amh-filter-card .slider-horizontal {grid-column:1/-1;box-sizing:border-box;width:calc(100% - 20px)!important;justify-self:center;margin:0}
@media (max-width:620px) {
  #amh-room-filters .amh-filter-grid {grid-template-columns:minmax(0,1fr)}
  #amh-room-filters #rbSettingFilterContainer .amh-filter-wide .checkboxContainer,
  #amh-room-filters #rbSettingFilterContainer .amh-filter-wide .checkboxContainer:has(> :nth-child(6)) {grid-template-columns:repeat(auto-fit,minmax(min(100%,112px),1fr))}
}
#quizOfTheDayModal .amh-local-slots {display:flex;gap:6px 16px;flex-wrap:wrap;padding:8px 10px;margin-block:6px 12px;border:1px solid var(--line);background:var(--paper)}
.amh-local-slots strong {width:100%}
.amh-local-slots div {display:grid;gap:3px}.amh-local-slots time {color:var(--muted)}
@media(max-width:720px) {
  #roomBrowserPage.amh-finder:not(.hide,.hidden,[hidden]) {grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
  #roomBrowserPage .amh-lobby-nav {grid-area:2/1;overflow:visible;flex-direction:row;flex-wrap:wrap;border:0;border-bottom:1px solid var(--line);position:relative;z-index:4}
  #roomBrowserPage .amh-lobby-nav > button {flex:auto;justify-content:center;padding:6px 3px;font-size:12px;gap:4px}
  #roomBrowserPage .amh-lobby-nav .amh-arrow {display:none}
  #roomBrowserPage.amh-finder #rbRoomHider {grid-area:3/1}
}
#roomBrowserPage.amh-finder:not(.hide,.hidden,[hidden]) {grid-template-columns:clamp(252px,21vw,370px) minmax(0,1fr)}
#roomBrowserPage .amh-lobby-nav {
  padding:8px; gap:0; overflow:auto; box-sizing:border-box; min-width:0; height:100%;
}
#roomBrowserPage .amh-lobby-nav > .amh-friends {
  flex:1 1 auto; min-height:155px; min-width:0; display:flex; flex-direction:column; position:relative;
  border:1px solid var(--line); background:var(--surface); overflow:hidden; margin-bottom:8px;
}
#roomBrowserPage .amh-friends *,#roomBrowserPage .amh-friends *::before,#roomBrowserPage .amh-friends *::after {border-radius:0 !important}
#roomBrowserPage .amh-friends [hidden] {display:none !important}
#roomBrowserPage .amh-lobby-nav .amh-dock {flex:1; min-height:0; height:auto}
#roomBrowserPage .amh-lobby-nav > .amh-link, #lobbyPage .amh-joined-sidebar > .amh-link {flex:none;min-height:36px;padding:7px 10px;justify-content:flex-start}
#roomBrowserPage .amh-lobby-nav #roomBrowserHostButton {
  order:initial;display:grid;place-items:center;position:relative;inset:auto;flex:none;width:100%;height:clamp(54px,8vh,76px);
  padding:0;margin:8px 0 0; transform:none;clip-path:none;text-align:center;color:var(--on-accent);background:var(--accent);
  border:1px solid var(--line);border-radius:0;box-shadow:none;box-sizing:border-box;cursor:pointer;font:bold 18px/1 var(--font);
}
#roomBrowserPage .amh-lobby-nav #roomBrowserHostButton * {position:static;inset:auto;float:none;width:auto;height:auto;margin:0;padding:0;transform:none;text-align:center;font:inherit}
#roomBrowserPage .amh-lobby-nav #roomBrowserHostButton:hover {color:var(--paper);background:var(--ink)}
#roomBrowserPage #rbSearchInputContainer {height:100%;box-sizing:border-box;display:grid;grid-template-columns:20px minmax(0,1fr);align-items:center;gap:4px}
#roomBrowserPage #rbSearchInputContainer > :is(span,i) {position:static;inset:auto;display:grid;place-items:center;width:20px;height:20px;margin:0;padding:0;line-height:1;transform:none}
#roomBrowserPage #rbSearchInputContainer input {height:100%;width:100%;margin:0;padding:0 3px;border:0;border-radius:0}
#roomBrowserPage #rbSearchInputContainer input:focus {outline:none !important;box-shadow:none !important}
#roomBrowserPage #rbSearchContainer:focus-within {border-color:var(--ink)}
#roomBrowserPage #rbRoomContainer > .rbRoom {padding:0 !important;gap:0;min-width:0;border:1px solid var(--line);background:var(--surface)}
#roomBrowserPage .amh-room-title {display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:39px;padding:8px 8px 8px 12px;background:var(--paper);border-bottom:1px solid var(--line)}
#roomBrowserPage .amh-room-title .rbrRoomNameContainer {min-width:0;height:auto;min-height:0}
#roomBrowserPage .amh-room-title .rbrRoomName {margin:0;text-align:start;font:700 16px/1.25 var(--font) !important}
#roomBrowserPage .amh-room-title .rbrPrivateContainer {position:static;inset:auto;width:22px;height:22px;flex:none;display:grid;place-items:center;border:1px solid var(--line);color:var(--muted)}
#roomBrowserPage .amh-room-title .rbrPrivateContainer:is(.hidden,.hide,[hidden]) {display:none !important}
#roomBrowserPage .amh-room-title .rbrPrivateContainer,
#roomBrowserPage .amh-room-title .rbrPrivateContainer i {background:var(--amh-paint-browsers-and-windows-312c1d,#312c1d);color:var(--amh-paint-browsers-and-windows-ffda65,#ffda65)}
#roomBrowserPage .amh-room-details {display:grid;grid-template-columns:fit-content(42%) minmax(0,1fr) auto;gap:4px 8px;align-items:center;padding:7px 12px;border-bottom:1px solid var(--hover);font:12px/1.35 var(--font)}
#roomBrowserPage .amh-room-details .rbrGameMode {max-width:100%;padding:2px 4px;font:bold 12px/1.3 var(--font);overflow-wrap:anywhere}
#roomBrowserPage .amh-room-details .rbrHostContainer {overflow-wrap:anywhere;line-height:1.35}
#roomBrowserPage .amh-room-details .rbrId {white-space:nowrap;color:var(--muted)}
#roomBrowserPage .rbRoom:has(.amh-room-title) :is(.rbrRoomNameFooter,.rbrRoomImageContainer) {display:none}
#roomBrowserPage .rbRoom .rbrOptionIconRow {padding:4px 12px;gap:4px 8px}
#roomBrowserPage .rbRoom .rbrSelectionContainer {height:auto;padding:4px 12px 8px}
#roomBrowserPage .rbRoom .rbrSelectionContainerInner {justify-content:flex-start;gap:5px}
#roomBrowserPage .rbRoom :is(.rbrTypeOpening,.rbrTypeEnding,.rbrTypeInsert) {
  flex:0 0 auto;width:auto;min-width:30px;margin:0;padding:3px 5px;border:1px dashed var(--line);color:var(--muted);
  background:transparent;opacity:1;text-align:center;font-size:0;line-height:1;
}
#roomBrowserPage .rbRoom :is(.rbrTypeOpening,.rbrTypeEnding,.rbrTypeInsert) > * {display:none}
#roomBrowserPage .rbrTypeOpening::after {content:"OP"}
#roomBrowserPage .rbrTypeEnding::after {content:"ED"}
#roomBrowserPage .rbrTypeInsert::after {content:"IN"}
#roomBrowserPage .rbRoom :is(.rbrTypeOpening,.rbrTypeEnding,.rbrTypeInsert)::after {font:bold 12px/1 var(--font)}
#roomBrowserPage .rbRoom .rbrTypeOpening.rbrSelected {border:1px solid var(--amh-paint-browsers-and-windows-477e69,#477e69);background:var(--amh-paint-browsers-and-windows-d6efdf,#d6efdf);color:var(--amh-paint-browsers-and-windows-194e36,#194e36)}
#roomBrowserPage .rbRoom .rbrTypeEnding.rbrSelected {border:1px solid var(--amh-paint-browsers-and-windows-856bb3,#856bb3);background:var(--amh-paint-browsers-and-windows-eae0fb,#eae0fb);color:var(--amh-paint-browsers-and-windows-523570,#523570)}
#roomBrowserPage .rbRoom .rbrTypeInsert.rbrSelected {border:1px solid var(--amh-paint-browsers-and-windows-aa8143,#aa8143);background:var(--amh-paint-browsers-and-windows-f5e6c7,#f5e6c7);color:var(--amh-paint-browsers-and-windows-664717,#664717)}
html:has(#amh-home[data-mode="dark"]) #roomBrowserPage .rbrTypeOpening.rbrSelected {background:var(--amh-paint-browsers-and-windows-203a30,#203a30);color:var(--amh-paint-browsers-and-windows-b1e2bd,#b1e2bd)}
html:has(#amh-home[data-mode="dark"]) #roomBrowserPage .rbrTypeEnding.rbrSelected {background:var(--amh-paint-browsers-and-windows-372d48,#372d48);color:var(--amh-paint-browsers-and-windows-ddc7fc,#ddc7fc)}
html:has(#amh-home[data-mode="dark"]) #roomBrowserPage .rbrTypeInsert.rbrSelected {background:var(--amh-paint-browsers-and-windows-3c3324,#3c3324);color:var(--amh-paint-browsers-and-windows-f1d69c,#f1d69c)}
#roomBrowserPage #rbRoomContainer .rbRoom .rbrButtonRow {position:relative;display:flex;gap:8px;margin:auto 0 0;padding:8px 12px 10px;border-top:1px solid var(--hover);width:100%;box-sizing:border-box}
#roomBrowserPage .rbRoom .rbrButtonRow > .rbrButton {flex:1 1 0;min-width:0;margin:0}
@media (max-width:720px) {
  #roomBrowserPage.amh-finder:not(.hide,.hidden,[hidden]) {grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
  #roomBrowserPage .amh-lobby-nav {display:grid;grid-template-columns:minmax(0,1.65fr) minmax(100px,1fr);grid-template-rows:repeat(3,1fr) auto;gap:3px 6px;padding:5px;height:clamp(160px,30dvh,220px);overflow:hidden;border:0;border-bottom:1px solid var(--line)}
  #roomBrowserPage .amh-lobby-nav > .amh-friends {grid-area:1/1/-1/2;min-height:0;margin:0}
  #roomBrowserPage .amh-lobby-nav .amh-search {min-height:30px;padding:2px 6px}
  #roomBrowserPage .amh-lobby-nav #socailTabFooter {grid-template-columns:1fr 1fr 34px;gap:1px;padding:2px;height:30px}
  #roomBrowserPage .amh-lobby-nav #socialTabContainer {height:calc(100% - 30px) !important;bottom:30px !important}
  #roomBrowserPage .amh-lobby-nav > .amh-link {grid-column:2;min-height:0;padding:3px 5px}
  #roomBrowserPage .amh-lobby-nav #roomBrowserHostButton {position:fixed;left:6px;bottom:max(6px,env(safe-area-inset-bottom));top:auto;right:auto;width:min(185px,50vw);height:46px;margin:0;z-index:5}
  #roomBrowserPage.amh-finder #rbRoomHider {height:calc(100% - 54px - env(safe-area-inset-bottom))}
}
#roomBrowserPage .amh-room-details {
  grid-template-columns: minmax(0, 17.8ch) minmax(0, 1fr) 6ch;
  align-items:center; gap:0 6px; height:30px; box-sizing:border-box;
  padding:0 6px 0 0; font:12px/1.2 var(--font);
}
#roomBrowserPage .amh-room-details .rbrGameMode {
  --mode-fill:var(--other-mode-fill,var(--amh-paint-browsers-and-windows-405283,#405283));
  display:flex; align-items:center; align-self:stretch; width:100%; min-width:0;
  box-sizing:border-box; padding:0 6px; margin:0; border:0; overflow:hidden;
  background:var(--mode-fill); color:var(--amh-paint-browsers-and-windows-ffffff,white); font:700 11px/1 var(--font);
  white-space:nowrap; text-transform:none;
}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip):is([data-amh-mode=standard],[data-amh-mode=standard_quiz]) {--mode-fill:var(--amh-paint-browsers-and-windows-405283,#405283)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=quick_draw] {--mode-fill:var(--amh-paint-browsers-and-windows-854723,#854723)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=hint] {--mode-fill:var(--amh-paint-browsers-and-windows-376137,#376137)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip):is([data-amh-mode=last_man_standing],[data-amh-mode=lives]) {--mode-fill:var(--amh-paint-browsers-and-windows-793958,#793958)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=battle_royale] {--mode-fill:var(--amh-paint-browsers-and-windows-843a34,#843a34)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=boss_fight] {--mode-fill:var(--amh-paint-browsers-and-windows-674288,#674288)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip):is([data-amh-mode=community],[data-amh-mode=community_quiz]) {--mode-fill:var(--amh-paint-browsers-and-windows-286764,#286764)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=amq_awards] {--mode-fill:var(--amh-paint-browsers-and-windows-705820,#705820)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=themed] {--mode-fill:var(--amh-paint-browsers-and-windows-4c426f,#4c426f)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=ranked] {--mode-fill:var(--amh-paint-browsers-and-windows-735127,#735127)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip):is([data-amh-mode*=novice],[data-amh-mode*=expert]) {--mode-fill:var(--rank-color)}
:is(#roomBrowserPage .rbrGameMode,.amh-setting-chip)[data-amh-mode=jam] {--mode-fill:var(--amh-paint-browsers-and-windows-2e616e,#2e616e)}
#roomBrowserPage .amh-room-details .rbrHostContainer {display:none}
#roomBrowserPage .amh-room-details :is(.amh-room-host,.rbrId) {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0}
#roomBrowserPage .amh-room-details .rbrId {text-align:end}
#roomBrowserPage .rbRoom {
  --room-stat-cell:36px;
  --room-stat-gap:3px;
  --room-stat-inset:12px;
  --room-types-width:calc(3 * var(--room-stat-cell) + 2 * var(--room-stat-gap));
}
#roomBrowserPage .amh-room-stats {display:grid;grid-template-columns:minmax(var(--room-types-width),1fr) minmax(0,1fr);align-items:center;gap:5px 10px;padding:7px var(--room-stat-inset);border-bottom:1px solid var(--hover)}
#roomBrowserPage .amh-room-stats > * {position:relative;inset:auto;float:none!important;min-width:0;width:100%;margin:0!important;text-align:start}
#roomBrowserPage .amh-room-totals {grid-area:2/2;display:grid;grid-template-columns:var(--room-stat-cell) minmax(0,1fr);gap:var(--room-stat-gap);align-items:center;font-variant-numeric:tabular-nums}
#roomBrowserPage .amh-room-totals > * {float:none;width:auto;margin:0;white-space:nowrap;font-size:12px;word-spacing:-1px}
#roomBrowserPage .amh-room-stats .rbrSongFilterContainer {grid-area:2/1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#roomBrowserPage .amh-room-stats [data-pool] {box-sizing:border-box;justify-self:start;width:var(--room-types-width);padding:2px 6px;color:var(--ink);line-height:1.25}
:is(#roomBrowserPage .amh-room-stats *,.amh-setting-chip)[data-pool=watched] {background:var(--amh-paint-browsers-and-windows-245849,#245849);color:var(--amh-paint-browsers-and-windows-ffffff,#fff)}
:is(#roomBrowserPage .amh-room-stats *,.amh-setting-chip)[data-pool=random] {background:var(--amh-paint-browsers-and-windows-364e86,#364e86);color:var(--amh-paint-browsers-and-windows-ffffff,#fff)}
:is(#roomBrowserPage .amh-room-stats *,.amh-setting-chip)[data-pool=mix] {background:var(--amh-paint-browsers-and-windows-684878,#684878);color:var(--amh-paint-browsers-and-windows-ffffff,#fff)}
#roomBrowserPage .amh-room-stats .rbrSelectionContainer {grid-area:1/1;width:var(--room-types-width);padding:0}
#roomBrowserPage .amh-room-stats .rbrSelectionContainerInner {display:grid;grid-template-columns:repeat(3,var(--room-stat-cell));gap:var(--room-stat-gap)}
#roomBrowserPage .amh-room-stats .rbrProgressContainerOuter {grid-area:1/2;max-width:none}
#roomBrowserPage .amh-room-stats .rbrProgressContainer {margin:0!important}
#roomBrowserPage .amh-room-players {position:absolute;inset:0;z-index:1;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:transparent;cursor:pointer}
#roomBrowserPage .amh-room-players:focus-visible {outline:2px solid var(--info);outline-offset:1px}
#roomBrowserPage .rbrPlayerListContainer[popover]:not(:popover-open) {display:none!important}
#roomBrowserPage .rbrPlayerListContainer[popover]:popover-open {
  display:block;position:fixed;inset:auto;margin:0;padding:8px 12px;transform:none;opacity:1;visibility:visible;
  width:max-content;min-width:min(150px,90vw);max-width:min(300px,92vw);max-height:min(220px,42dvh);
  overflow:hidden;padding:0 14px 0 0;
  overscroll-behavior:contain;transition:none;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;
  font:13px/1.4 var(--font);text-align:start;
}
#roomBrowserPage .amh-room-secondary {display:grid;grid-template-columns:repeat(2,var(--room-stat-cell)) minmax(var(--room-stat-cell),1fr) auto;align-items:center;gap:var(--room-stat-gap);min-height:32px;padding-inline-start:var(--room-stat-inset);border-bottom:1px solid var(--hover)}
#roomBrowserPage .amh-room-secondary > * {float:none;margin:0;white-space:nowrap}
#roomBrowserPage .amh-room-secondary .rbrFriendPopover {grid-column:1}
#roomBrowserPage .amh-room-secondary .rbrNumberOfSpectatorsContainer {grid-column:2}
#roomBrowserPage .amh-room-secondary .rbrGuessTimeContainer {grid-column:3}
#roomBrowserPage .amh-room-secondary .rbrAllOptionsIcon {
  grid-column:4;position:static;display:grid;place-items:center;align-self:stretch;min-width:40px;min-height:32px;
  margin:0 0 0 auto;padding:0 9px;border:0;border-inline-start:1px solid var(--hover);
  border-radius:0;color:var(--ink);background:transparent;cursor:pointer;box-sizing:border-box;
}
#roomBrowserPage .amh-room-secondary .rbrAllOptionsIcon:not(.disabled):is(:hover,:focus-visible) {background:var(--hover)}
#roomBrowserPage .rbRoom .rbrOptionIconRow:not(:has(> :not(.tooltip,.popover))) {display:none}
#roomBrowserPage #rbRoomHider {scrollbar-width:none}
#roomBrowserPage #rbRoomHider::-webkit-scrollbar,
#roomBrowserPage #rbRoomHider > :is(.ps-scrollbar-y-rail,.ps__scrollbar-y-rail,.ps__rail-y,.ps-scrollbar-x-rail,.ps__rail-x) {display:none!important}
#roomBrowserPage button.amh-lobby-tool.amh-filtered {background:var(--accent);color:var(--on-accent)}
#roomBrowserPage .amh-lobby-tool[aria-controls="amh-room-filters"] {display:inline-grid;place-items:center;width:38px;min-height:34px;padding:0;font-size:16px}
#roomBrowserPage .amh-room-search-tools {display:flex;align-items:center;gap:5px;max-width:100%;min-width:0}
#roomBrowserPage .amh-room-search-tools #rbSearchContainer {min-width:0}
#roomBrowserPage button.amh-tour[aria-pressed=true] {color:var(--on-accent);background:var(--accent)}
#roomBrowserPage .topMenuBar > .topMenuBack,
#roomBrowserPage .topMenuBar > .topMenuBack > * {background:var(--accent) !important;color:var(--on-accent) !important}
#roomBrowserPage .topMenuBar > .topMenuBack {display:grid;place-items:stretch;min-width:58px;min-height:34px;padding:0;cursor:pointer}
#roomBrowserPage .topMenuBack > * {display:grid;place-items:center;width:100%;height:100%;box-sizing:border-box;padding:5px 9px;cursor:pointer}
#roomBrowserPage #rbMajorFilterInner h3,
#roomBrowserPage #rbMajorFilterInner > div:has(> h3:only-child) {display:none}
#roomBrowserPage #rbFilterContainer {justify-content:flex-end;align-items:center;gap:6px}
#roomBrowserPage #rbFilterContainer :is(#rbSearchContainer,.amh-lobby-tool) {height:35px;min-height:35px;box-sizing:border-box;margin-block:0}
#roomBrowserPage #rbFilterContainer #rbGameCounter {float:none!important;flex:0 0 10ch;width:10ch;margin:0;text-align:end;white-space:nowrap;font:13px/1.2 var(--font);font-variant-numeric:tabular-nums}
#roomBrowserPage #rbGameCounter :is(h3,h4,h5,h6) {margin:0;font:inherit}
#roomBrowserPage #rbFilterContainer .amh-room-search-tools {flex:0 1 auto;min-width:0}
:is(#roomBrowserPage .amh-room-stats *,.amh-setting-chip)[data-pool=custom] {background:var(--amh-paint-browsers-and-windows-765226,#765226);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
#roomBrowserPage .amh-room-stats .amh-room-totals {grid-template-columns:max-content max-content;gap:8px}
#roomBrowserPage .amh-room-totals > * {word-spacing:normal;font-variant-numeric:tabular-nums}
#mhHostModal.amh-solo-full .amh-setup-empty,
#mhHostModal.amh-solo-full #mhSwapModeButton:has(+ .amh-community-switch) {display:none!important}
#mhHostModal.amh-solo-full #mhSwapModeButtonContainer {display:flex;align-items:center;justify-content:flex-end}
#mhHostModal .amh-community-switch {border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);font:600 13px/1.2 var(--font);padding:6px 10px}
#mhHostModal:not(.amh-solo-full) .amh-community-switch {display:none}
#playerProfileLayer .amh-profile-editor .ppStatsRow {position:relative;isolation:isolate}
#playerProfileLayer .amh-profile-editor .ppStatsToggle {top:50%;transform:translateY(-50%);z-index:1}
#playerProfileLayer .amh-profile-editor .amh-editor-header {position:relative;z-index:2}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .stPlayerProfileButton {
  width:auto;height:24px;float:none;position:relative;inset:auto;transform:none;margin:0 4px;padding:3px 5px;
  border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:0;font-size:0;cursor:pointer;
}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .stPlayerProfileButton::before {content:"Profile";font:12px/1 var(--font)}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .stPlayerProfileButton > * {display:none}
:is(.modal-header,.customWindowHeader,.floatingWindowHeader,.elClQaHeader,#mhLoadHeader,#leaderboardModal,.ppHeaderText) .close,
.swal2-close,.amh-quest-close,.amh-editor-header button,#amh-room-filters header button,#cqsCloseButton,
.amh-daily-close,.amh-system-close,#cqcBuilderPreviewCloseContainer,
[aria-label="Close conversation"],button[aria-label="Close player"],dialog button[aria-label="Close"] {
  box-sizing:border-box;padding:0!important;min-width:20px;min-height:20px;font-size:0!important;line-height:0!important;
  background-image:linear-gradient(45deg,transparent 43%,currentColor 44% 56%,transparent 57%),linear-gradient(-45deg,transparent 43%,currentColor 44% 56%,transparent 57%)!important;
  background-size:10px 10px!important;background-repeat:no-repeat!important;background-position:50% 50%!important;
  & > *, &::before, &::after {visibility:hidden!important}
}
#mhHostModal .amh-community-switch {pointer-events:auto;cursor:pointer}
.amh-roster-profile {display:none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amh-roster-profile {
  display:block;position:absolute;right:6px;top:50%;transform:translateY(-50%);z-index:2;
  background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;padding:3px 6px;font:12px/1.3 var(--font)
}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry):has(.amh-roster-profile) {position:relative;width:100%;margin-inline:0;transform:none}
:is(#amh-home,#roomBrowserPage,#lobbyPage) #socialTab .amh-roster-profile + .stPlayerProfileButton {display:none!important}
/* Daily puzzle and scores share the selector. AMQ still owns the date, selected game and Play action. */
#amqdleModal #amdTargetAMQdleSelector {display:none!important}
#amqdleModal > .modal-dialog {width:min(760px,calc(100% - 20px))}
#amqdleModal #amdMainContainer {
  box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.65fr) minmax(165px,1fr);
  height:auto;max-height:calc(100dvh - 86px);min-height:0;overflow:auto;padding:0
}
#amqdleModal #amdLeftMainContainer {justify-content:center;min-height:0;border:0}
#amqdleModal #amdTargetAMQdleContainer {box-sizing:border-box;align-items:stretch;width:100%;padding:clamp(12px,2.25vw,24px);gap:12px}
#amqdleModal .amdTargetContent {flex:0 1 auto;width:100%;background:var(--surface);border:0;overflow:visible}
#amqdleModal .amdTargetContentName {padding:0 0 12px;text-align:center;font:700 clamp(18px,2vw,24px)/1.25 var(--font)}
:is(#amqdleModal,#amqdlePage) .targetAMQdleContentContainer {display:flex;flex-flow:row wrap;justify-content:center;gap:4px}
:is(#amqdleModal,#amqdlePage) .targetAMQdleContentContainer > .amdTargetContent {flex:0 1 auto;width:max-content;max-width:100%;min-width:0;border:0}
:is(#amqdleModal,#amqdlePage) .targetAMQdleContentContainer .amdTargetContentName {contain:inline-size;overflow-wrap:anywhere}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegmentContainer {display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment {
  box-sizing:border-box;flex:0 0 44px;width:44px;min-width:0;min-height:30px;display:grid;place-items:center;overflow-wrap:anywhere;
  border:1px solid var(--line);padding:2px;background:var(--paper);color:var(--ink);font:700 13px/1.2 var(--font)
}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment.correct {background:var(--amh-paint-browsers-and-windows-285846,#285846);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment.wrong {background:var(--amh-paint-browsers-and-windows-773d46,#773d46);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment.current {background:var(--accent);color:var(--on-accent)}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment.inProgress {background:var(--amh-paint-browsers-and-windows-755919,#755919);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegment.unavailable {background:var(--hover);color:var(--muted)}
#amqdleModal #amdTargetPlayButton {box-sizing:border-box;align-self:center;width:min(100%,300px);margin:4px 0 0;padding:9px;font:700 15px/1.3 var(--font)}
#amqdleModal #amdRightMainContainer {box-sizing:border-box;width:auto;height:auto;max-height:min(52dvh,330px);padding:12px;overflow:auto}
#amqdlePage #apMainContainer {gap:12px}
/* AMQ advances guesses on apGlowBuildUp and apGlowResult animationend. Keep both
   native events running, including when the server replies after the first ends. */
#amqdlePage #apVideoGlowContainer {
  display:block!important;position:absolute;width:1px;height:1px;clip-path:inset(100%);
  pointer-events:none;animation-duration:10ms!important
}
#amqdlePage :is(#apVideoContainerOuter,#apAnswerInput,#apGuessesContainer) {border-radius:0;box-shadow:none;background:var(--surface);color:var(--ink);border:1px solid var(--line)}
#amqdlePage #apAnswerInputField {font:16px/1.6 var(--font);color:var(--ink);background:var(--paper)}
#amqdlePage #apAnswerInputGuessButton {border-radius:0;background:var(--accent);color:var(--on-accent);font:700 14px/1.6 var(--font);padding:4px 10px}
@media(max-width:600px) {
  #amqdleModal #amdMainContainer {grid-template-columns:minmax(0,1fr)}
  #amqdleModal #amdRightMainContainer {border:0;border-top:1px solid var(--line);max-height:24dvh}
}

/* Keep the three daily difficulties side by side. Shrink the song tiles to fit
   their group on smaller screens while longer custom groups wrap internally. */
:is(#amqdleModal,#amqdlePage) .targetAMQdleContentContainer:has(> .amdTargetContent:nth-child(3):last-child) {
  display:grid;grid-template-columns:repeat(3,minmax(0,140px));justify-content:center;align-items:start
}
:is(#amqdleModal,#amqdlePage) .targetAMQdleContentContainer:has(> .amdTargetContent:nth-child(3):last-child) > .amdTargetContent {width:100%}
:is(#amqdleModal,#amqdlePage) .amdTargetContentName {font:700 clamp(12px,2vw,16px)/1.3 var(--font);padding:0 0 6px}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegmentContainer:has(> :last-child:nth-child(-n+3)) {
  display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,44px)
}
:is(#amqdleModal,#amqdlePage) .amdTargetContentSegmentContainer:has(> :last-child:nth-child(-n+3)) > .amdTargetContentSegment {width:100%;padding-inline:0}
#amqdleModal > .modal-dialog {width:min(900px,calc(100% - 20px))}
#amqdlePage:has(.amh-daily-window) {background:color-mix(in srgb,var(--paper) 88%,var(--amh-paint-browsers-and-windows-000000,black))}
#amqdlePage:has(.amh-daily-window) :is(#apBackButton,#apAvatarContainerOuter,#apAvatarContainer) {display:none!important}
#amqdlePage .amh-daily-window {
  position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10;
  display:flex;flex-direction:column;box-sizing:border-box;width:min(660px,calc(100% - 20px));
  max-height:calc(100dvh - 20px);min-height:0;border:1px solid var(--line);
  background:var(--surface);color:var(--ink);box-shadow:4px 4px 0 var(--shadow);font:14px/1.4 var(--font)
}
#amqdlePage .amh-daily-window > header {
  display:flex;align-items:center;gap:8px;flex:none;min-height:44px;padding:6px 9px 6px 14px;
  background:var(--accent);color:var(--on-accent);border-bottom:1px solid var(--line)
}
#amqdlePage .amh-daily-window > header h2 {flex:1;margin:0;font:700 17px/1.3 var(--font)}
#amqdlePage .amh-daily-window > header > button {
  display:grid;place-items:center;width:28px;height:28px;padding:0;border:1px solid currentColor;
  background:transparent;color:inherit;font:700 18px/1 var(--font)
}
#amqdlePage .amh-daily-window #apMainContainer {
  height:auto;min-height:0;overflow:auto;box-sizing:border-box;display:flex;flex-direction:column;
  gap:10px;padding:12px;scrollbar-color:var(--line) var(--paper)
}
#amqdlePage .amh-daily-window :is(#apCenterContainer,#apTopContainer,#apBottomContainer,#apGuessesContainerOuter) {
  width:100%;height:auto;min-width:0;flex:0 0 auto
}
#amqdlePage #apTargetAMQdleDescriptionContainer {width:100%;padding:0}
#amqdlePage .amh-daily-window :is(#apVideoContainerOuter,#apVideoContainer,#apAnswerInput,#apGuessesContainer) {
  box-sizing:border-box;width:100%;max-width:none;flex:0 1 100%;min-width:0
}
#amqdlePage #apVideoContainer {overflow:visible;border:0;box-shadow:none}
#amqdlePage .amh-daily-window #apVideoMainContainer {
  box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:8px 12px;aspect-ratio:auto;
  height:auto;width:100%;max-width:none;max-height:none;background:var(--paper);cursor:default
}
#amqdlePage #apVideoMainContainer #apVideo {opacity:0!important;pointer-events:none;clip-path:inset(100%)}
#amqdlePage #apVideoPlayStateIconContainerOuter {
  position:relative;inset:auto;flex:none;width:32px;height:30px;display:grid;place-items:center;
  border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer
}
#amqdlePage #apVideoMainContainer #apVideoPlayStateIconContainer {
  position:static;transform:none;font-size:14px;opacity:1
}
#amqdlePage #apVideoMainContainer #apVideoProgressBar {
  flex:1;position:relative;inset:auto;transform:none;height:10px;width:auto;margin:0 5px;
  background:var(--hover);border:1px solid var(--line);opacity:1;cursor:pointer
}
#amqdlePage :is(#apVideoProgressBarFill,#apVideoProgressBarHandle) {background:var(--accent);border-radius:0}
#amqdlePage .apVideoBarStep {min-width:0;height:auto;min-height:30px;padding:4px;text-align:center;justify-content:center;gap:4px;font:600 12px/1.2 var(--font)}
#amqdlePage .apVideoBarStepPoint {position:static;transform:none;font:inherit}
#amqdlePage .apVideoBarStepText {flex:0 1 auto;padding:0}
#amqdlePage :is(#apVideoResultContainer,#qpVideoNextButton,#apVideoFinalResultContainer) {
  position:relative;inset:auto;height:auto;width:100%;background:var(--paper);color:var(--ink);opacity:1
}
#amqdlePage :is(#apVideoResultContainer,#qpVideoNextButton)::before {content:none}
#amqdlePage #apVideoResultContainer {font:14px/1.4 var(--font);border-top:1px solid var(--line)}
#amqdlePage #apVideoResultNameContainer {max-width:none}
#amqdlePage #qpVideoNextButton {padding:6px;text-align:center;background:var(--accent);color:var(--on-accent);font:700 14px/1.4 var(--font);cursor:pointer}
#amqdlePage #apVideoFinalResultContainer {min-height:min(260px,48dvh)}
#amqdlePage #apVideoContainer:has(#apVideoFinalResultContainer:not(.hide,.hidden,[hidden])) > :is(#apVideoMainContainer,#apVideoTopBar,#qpVideoNextButton,#apVideoResultContainer) {display:none}
#amqdlePage #apAnswerInput {height:auto;min-height:36px}
#amqdlePage #apGuessesContainer {min-height:0;padding:8px;text-align:start;background:var(--paper)}
#amqdlePage #apGuessesNoGuessContainer {padding:8px;font:13px/1.4 var(--font);color:var(--muted);opacity:1;justify-content:start}
#amqdlePage .apGuessEntry {gap:8px;padding:4px 6px}
#amqdlePage .apGuessEntryNumber {font:700 13px var(--font);color:var(--muted)}
@media(max-width:480px) {
  :is(#amqdleModal,#amqdlePage) .amdTargetContentSegment {font-size:11px}
  #amqdlePage .amh-daily-window #apMainContainer {padding:8px}
}
/* The native puzzle client runs inside a window above the menu. */
#amqdlePage.amh-daily-overlay {
  position:fixed;inset:0;width:100%;height:100%;z-index:1040;
  background:rgb(12 14 20 / .36);box-shadow:none
}
#amqdlePage:has(.amh-daily-window) > .topMenuBar {display:none}
html:has(#amqdlePage.amh-daily-overlay,#amqdlePage:not(.hide,.hidden,[hidden]) .amh-daily-window,#amqdleModal.in) :is(#footerMenuBar,#questContainer,#qcStickOut,#amh-quests,#amh-home .amh-tools .amh-link:has(.fa-tasks)) {display:none!important}
#amqdlePage .amh-daily-window {width:min(720px,calc(100% - 20px))}
#amqdlePage .amh-daily-window:has(#apVideoResultContainer:not(.hide,.hidden,[hidden])) {width:min(900px,calc(100% - 20px))}
#amqdlePage .amh-daily-window > header {display:flex;align-items:center;min-width:0;touch-action:none}
#amqdlePage .amh-daily-window > header h2 {min-width:0;margin-right:auto}
#amqdlePage .amh-daily-window #apOptionContainer {position:static;inset:auto;width:auto;height:auto;flex:none;transform:none;background:transparent;border:0;box-shadow:none;padding:0}
#amqdlePage #apOptionContainer > div {transform:none}
#amqdlePage .amh-daily-window header .amh-daily-close {
  flex:0 0 32px;width:32px;height:32px;position:static;transform:none;margin:0;opacity:1;
  display:grid;place-items:center;color:var(--on-accent);border:1px solid currentColor;font:700 20px/1 var(--font)
}
#amqdlePage .amh-daily-volume-source {display:none!important}
.amh-daily-volume {display:flex;align-items:center;gap:8px;flex:none}
.amh-daily-volume {color:var(--on-accent);margin:0;font:600 12px var(--font)}
.amh-daily-volume input {appearance:none;width:clamp(64px,12vw,120px);height:16px;margin:0;cursor:pointer;background:transparent}
.amh-daily-volume input::-webkit-slider-runnable-track {height:5px;background:linear-gradient(to right,var(--on-accent) var(--fill),var(--surface) var(--fill))}
.amh-daily-volume input::-moz-range-track {height:5px;background:linear-gradient(to right,var(--on-accent) var(--fill),var(--surface) var(--fill))}
.amh-daily-volume input::-webkit-slider-thumb {appearance:none;width:12px;height:12px;margin-top:-4px;background:var(--on-accent);border:1px solid var(--paper);border-radius:0}
.amh-daily-volume input::-moz-range-thumb {box-sizing:border-box;width:12px;height:12px;background:var(--on-accent);border:1px solid var(--paper);border-radius:0}
.amh-daily-loading {display:none}
#amqdlePage.amh-daily-loading-game .amh-daily-loading {display:block;margin:16px}
#amqdlePage.amh-daily-loading-game #apMainContainer {display:none}

#amqdlePage .targetDateContainer {align-items:center;justify-content:flex-start;gap:8px;background:var(--paper);padding:8px 10px;border-bottom:1px solid var(--line);font:700 16px/1.4 var(--font)}
#amqdlePage #apTargetNameContainer::after {content:none}
#amqdlePage .targetDateDisplay {margin-left:auto;padding:2px 7px;border:1px solid var(--line);color:var(--muted);font:12px/1.4 var(--font)}
#amqdlePage .targetAMQdleContentContainer {box-sizing:border-box;gap:6px;padding:6px;justify-content:stretch}
#amqdlePage .targetAMQdleContentContainer:has(> .amdTargetContent:nth-child(3):last-child) {grid-template-columns:repeat(3,minmax(0,1fr))}
#amqdlePage .targetAMQdleContentContainer .amdTargetContent {box-sizing:border-box;background:var(--paper);border:1px solid var(--line);border-radius:0;min-width:0}
#amqdlePage .targetAMQdleContentContainer .amdTargetContentName {padding:4px 6px;text-align:start;border-bottom:1px solid var(--hover);color:var(--muted);font:700 12px/1.4 var(--font)}
#amqdlePage .targetAMQdleContentContainer .amdTargetContentSegmentContainer:has(> :last-child:nth-child(-n+3)) {grid-auto-columns:minmax(0,1fr);gap:2px;padding:3px}
#amqdlePage .amdTargetContentSegment {min-width:0}
#amqdlePage #apVideoTopBar {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;border:0;background:var(--paper);padding:4px}
#amqdlePage #apVideoTopBar .apVideoBarStep {display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;padding:4px 1px;border:1px solid var(--line);border-radius:0}
#amqdlePage #apVideoTopBar .apVideoBarStepPoint {opacity:1;font-size:11px;color:inherit;border-inline-end:1px solid currentColor;padding-inline-end:4px}
#amqdlePage #apVideoTopBar .apVideoBarStep.correct {background:var(--amh-paint-browsers-and-windows-285846,#285846);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
#amqdlePage #apVideoTopBar .apVideoBarStep.wrong {background:var(--amh-paint-browsers-and-windows-773d46,#773d46);color:var(--amh-paint-browsers-and-windows-ffffff,white)}

#amqdlePage #apGuessesContainerHeader {margin:0;padding:4px 6px}
#amqdlePage #apGuessesListContainer {display:grid;grid-auto-rows:minmax(32px,auto);align-content:start;gap:0}
#amqdlePage #apGuessesListContainer.hide {display:none}
#amqdlePage .apGuessEntry {display:grid;grid-template-columns:2ch minmax(0,1fr);align-items:center;gap:10px;box-sizing:border-box;min-height:32px;padding:5px 7px;line-height:20px;border-bottom:1px solid var(--hover)}
#amqdlePage .apGuessEntry:last-child {border:0}
#amqdlePage .apGuessEntryNumber {margin:0;text-align:end;opacity:1;font-variant-numeric:tabular-nums}
#amqdlePage .apGuessEntryGuess {min-width:0;overflow-wrap:anywhere;font:13px/20px var(--font)}

#amqdlePage .amh-daily-window #apVideoResultContainer:not(.hide,.hidden,[hidden]) {
  display:flex;flex-direction:column;align-self:start;box-sizing:border-box;margin:0;padding:0;min-width:0;
  height:auto;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:14px/1.4 var(--font);text-align:start
}
#amqdlePage #apVideoResultNameContainer {height:auto;min-height:34px;padding:6px 9px;gap:7px;max-width:none;background:var(--surface);border-bottom:1px solid var(--line)}
#amqdlePage #apVideoResultName {overflow-wrap:anywhere;font:700 14px/1.35 var(--font)!important}
#amqdlePage #apVideoResultInfoContainer {display:block;position:static;box-sizing:border-box;width:100%;min-width:0;max-width:none;padding:8px;background:transparent;box-shadow:none;text-align:start;font:13px/1.45 var(--font)}
#amqdlePage .apVideoResultInfoEntry {margin:0 0 8px;overflow-wrap:anywhere}
#amqdlePage .apVideoResultInfoEntry:last-child {display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0}
#amqdlePage .apVideoResultInfoMultieTabs > label {background:var(--surface);color:var(--muted);border:1px solid var(--line);padding:2px 4px;margin:0;opacity:1;font:12px var(--font);cursor:pointer}
#amqdlePage .apVideoResultInfoMultieTabs > label.active {background:var(--accent);color:var(--on-accent)}
#amqdlePage #apVideoResultInfoContainer :is(#apVideoResultAddCustomListButton,#apVideoResultExtraInfo) {position:static;display:inline-grid;place-items:center;box-sizing:border-box;width:24px;height:24px;border:1px solid var(--line);border-radius:0;font-size:14px;line-height:1}
#amqdlePage #apVideoResultInfoContainer .hide {display:none!important}
#amqdlePage #apMainContainer:has(#apVideoFinalResultContainer:not(.hide,.hidden,[hidden])) #apVideoResultContainer {display:none}
@media(min-width:720px) {
  #amqdlePage .amh-daily-window #apMainContainer:has(> #apVideoResultContainer:not(.hide,.hidden,[hidden])) {
    display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,30%);grid-template-rows:auto auto auto auto;align-items:start
  }
  #amqdlePage #apMainContainer > #apTopContainer {grid-column:1/-1;grid-row:1}
  #amqdlePage #apMainContainer > #apCenterContainer {grid-column:1;grid-row:2}
  #amqdlePage #apMainContainer > #apBottomContainer {grid-column:1;grid-row:3}
  #amqdlePage #apMainContainer > #apGuessesContainerOuter {grid-column:1;grid-row:4}
  #amqdlePage #apMainContainer > #apVideoResultContainer {grid-column:2;grid-row:2/5}
}
#amqdlePage .apGuessEntryNumber {grid-area:1/1}
#amqdlePage .apGuessEntryGuess {grid-area:1/2}

#roomBrowserPage .amh-room-roster-body {box-sizing:border-box;max-height:calc(min(220px,42dvh) - 2px);padding:8px 10px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none}
#roomBrowserPage .amh-room-roster-body::-webkit-scrollbar {display:none}
#roomBrowserPage .amh-room-roster-rail {position:absolute;right:0;width:14px;background:var(--surface);touch-action:none;cursor:default}
#roomBrowserPage .amh-room-roster-rail > span {position:absolute;inset-inline:2px;background:var(--line);border-radius:0;cursor:grab}
#roomBrowserPage .amh-room-roster-rail:is(:hover,:focus-visible,:active) > span {background:var(--accent)}
#roomBrowserPage .amh-room-roster-rail:active > span {cursor:grabbing}

/* Keep the five native slots in view before the first answer as well as after it. */
#amqdlePage .amh-daily-window {height:min(550px,calc(100dvh - 20px))}
#amqdlePage .amh-daily-window #apMainContainer {flex:1 1 auto}
#amqdlePage #apGuessesNoGuessContainer {display:none!important}
#amqdlePage .amh-daily-window #apGuessesListContainer {display:grid!important;flex:none;grid-auto-rows:minmax(32px,auto)}
#amqdlePage .amh-daily-window #apGuessesContainer {height:auto;min-height:0;padding:6px 8px 2px}
#amqdlePage .amh-daily-window > header .amh-daily-back {width:auto;min-width:44px;padding:0 8px;font:700 12px/1 var(--font)}
#amqdlePage .amdTargetContent[data-difficulty=easy] {--difficulty-color:var(--amh-paint-browsers-and-windows-285846,#285846)}
#amqdlePage .amdTargetContent[data-difficulty=medium] {--difficulty-color:var(--amh-paint-browsers-and-windows-725322,#725322)}
#amqdlePage .amdTargetContent[data-difficulty=hard] {--difficulty-color:var(--amh-paint-browsers-and-windows-803d4b,#803d4b)}
#amqdlePage .amdTargetContent[data-difficulty] .amdTargetContentName {background:var(--difficulty-color);color:var(--amh-paint-browsers-and-windows-ffffff,white)}
#amqdlePage #apVideoTopBar .apVideoBarStep {gap:6px;flex-wrap:wrap;padding:3px;align-content:center}
#amqdlePage #apVideoTopBar .apVideoBarStepPoint {
  box-sizing:border-box;padding:2px 4px;border:0;background:var(--paper);color:var(--ink);font:700 11px/1.2 var(--font)
}
#amqdlePage .apVideoBarStepPoint::after {content:" pts"}
#amqdlePage .apVideoBarStep:last-child .apVideoBarStepPoint::after {content:" pt"}
#amqdlePage #apVideoTopBar .apVideoBarStepText {padding:0;font:600 12px/1.25 var(--font)}
#amqdlePage .amh-daily-window #apAnswerInput {
  display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:stretch;
  height:36px;min-height:36px;padding:0;gap:0
}
#amqdlePage #apAnswerInput .awesomplete {position:relative;display:grid;min-width:0;align-items:stretch;width:auto;height:100%}
#amqdlePage #apAnswerInput .awesomplete > ul {
  position:absolute;inset:calc(100% + 1px) 0 auto 0;margin:0;transition:none;
  border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);
  text-align:start;box-shadow:2px 2px var(--shadow)
}
#amqdlePage #apAnswerInput .awesomplete > ul::before {content:none}
#amqdlePage #apAnswerInput .awesomplete > ul > li:is(:hover,[aria-selected=true]) {background:var(--accent);color:var(--on-accent)}
#amqdlePage .amh-daily-window #apAnswerInputField {
  box-sizing:border-box;width:100%;height:100%;min-height:0;margin:0;padding:0 9px;border:0;border-radius:0
}
#amqdlePage .amh-daily-window #apAnswerInputField:focus {outline:2px solid var(--info);outline-offset:-2px}
#amqdlePage #apVideoInfoIconContainer {display:none}
#amqdlePage .amh-daily-window:has(#apVideoResultContainer:not(.hide,.hidden,[hidden])) {
  height:auto;min-height:min(550px,calc(100dvh - 20px))
}
#amqdlePage .amh-daily-window #apMainContainer:has(> #apVideoResultContainer:not(.hide,.hidden,[hidden])) {
  align-content:start;scrollbar-width:none
}
#amqdlePage #apMainContainer:has(> #apVideoResultContainer:not(.hide,.hidden,[hidden]))::-webkit-scrollbar {display:none}
@media(max-height:640px) {
  #amqdlePage .amh-daily-window #apMainContainer:has(> #apVideoResultContainer:not(.hide,.hidden,[hidden])) {
    padding:8px;gap:6px
  }
  #amqdlePage .amh-daily-window:has(#apVideoResultContainer:not(.hide,.hidden,[hidden])) #apGuessesListContainer {grid-auto-rows:minmax(26px,auto)}
  #amqdlePage .amh-daily-window:has(#apVideoResultContainer:not(.hide,.hidden,[hidden])) .apGuessEntry {min-height:26px;padding-block:2px}
}
#amqdlePage #amh-daily-blur-preview:not([popover]) {display:contents}
#amqdlePage #amh-daily-blur-preview:not([popover]) > header {display:none}
#amqdlePage #amh-daily-blur-preview:popover-open {
  display:grid;grid-template-rows:auto minmax(0,1fr);box-sizing:border-box;
  position:fixed;inset:0 auto auto 0;margin:0;padding:0;
  width:min(360px,calc(100vw - 16px),68dvh);overflow:hidden;
  background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:3px 3px 0 var(--shadow)
}
#amqdlePage #amh-daily-blur-preview > header {
  display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 4px 10px;
  background:var(--accent);color:var(--on-accent);border-bottom:1px solid var(--line);font:700 13px var(--font);cursor:move;touch-action:none
}
#amqdlePage #apVideoMainContainer.blur:not(.showVideo) #amh-daily-blur-preview:popover-open #apVideo {
  display:block;position:relative;inset:auto;box-sizing:border-box;width:100%;height:auto;
  aspect-ratio:16/9;padding:0;opacity:1!important;clip-path:inset(0);filter:blur(25px);
  align-self:center;pointer-events:none
}
#amqdlePage .amh-daily-blur-toggle:not([hidden]) {
  flex:none;padding:4px 7px;background:var(--surface);color:var(--ink);
  border:1px solid var(--line);font:600 12px/1.4 var(--font)
}
#amqdlePage #apAnswerInputGuessButton {display:grid;place-items:center;height:100%;padding:0 10px;box-sizing:border-box}
@media(max-width:460px) {
  #amqdlePage #apVideoTopBar .apVideoBarStep {flex-direction:column;gap:2px}
  #amqdlePage .amh-daily-window header {gap:5px;padding-inline:6px}
}

/* The native chat strip stays intact. Its conversation windows use viewport coordinates. */
:root {--amh-chat-strip-height:38px}
#chatContainer.amh-chat-dock {
  --chat-tabs: var(--amh-chat-strip-height);
  position: fixed; inset: auto var(--dock-right,0px) 0 var(--dock-left,0px); z-index: 39;
  display:flex; align-items:stretch; box-sizing: border-box; width: auto; height: var(--chat-tabs);
  overflow: visible; pointer-events: auto; border: 1px solid var(--line);
  padding:0; margin:0; background: var(--paper); color: var(--ink);
}
#chatContainer.amh-chat-dock:not(:has(.chatBox)) {display: none}
#chatContainer.amh-chat-dock > button.amh-counter-tab {
  flex:none;min-width:74px;padding:0 12px;border:0;border-right:1px solid var(--line);
  background:var(--accent);color:var(--on-accent);font:700 13px/1 var(--font);cursor:pointer
}
#chatContainer.amh-chat-dock.amh-retracted > .amh-counter-tab {display:none}
#chatContainer.amh-chat-dock *, #chatContainer.amh-chat-dock ::before, #chatContainer.amh-chat-dock ::after {border-radius: 0}
#chatContainer.amh-chat-dock #activeChatContainer {
  position: static; flex:1; min-width:0; float: none; height: 100%; width: auto; padding: 0; overflow-x: auto !important;
  overflow-y: hidden !important; pointer-events: auto; scrollbar-width: thin; scrollbar-color: var(--line) var(--paper);
}
#chatContainer.amh-chat-dock #activeChatScrollContainer {
  display: flex; flex-direction: row; justify-content:flex-start; width: max-content !important; min-width: 100%; height: 100%;
  padding: 0; margin: 0; transform: none; background: transparent;
}
#chatContainer.amh-chat-dock .chatBox {
  flex: 0 0 auto; float: none; width: auto; max-width: 165px; height: 100%; margin: 0 !important;
  transform: none; filter: none; box-shadow: none; border-inline-end: 1px solid var(--line);
}
#chatContainer.amh-chat-dock .chatBox::before, #chatContainer.amh-chat-dock .chatTopBar p::after,
#chatContainer.amh-chat-dock .chatBoxFooter::before, #chatContainer.amh-chat-dock .chatBoxFooter::after {content: none}
#chatContainer.amh-chat-dock :is(#chatIndicatorContainer, #activeChatContainer > [class*="scrollbar-"]) {display: none}
#chatContainer.amh-chat-dock .chatBoxFooter {
  position: relative; display: flex; align-items: center; justify-content: center; min-width: 74px;
  width: 100%; padding: 0 10px; background: var(--surface); color: var(--ink); transform: none;
  height:100%; cursor: grab; touch-action:pan-y; user-select:none; text-shadow: none; box-shadow: none;
}
#chatContainer.amh-chat-dock .chatBoxFooter > h4 {
  position: static; margin: 0; width: auto; max-width: 140px; height: auto; white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; font: 13px/1.4 var(--font); transform: none; text-shadow: none;
}
#chatContainer.amh-chat-dock .chatBoxFooter h4 span {font: inherit !important; transform: none}
#chatContainer.amh-chat-dock .chatBoxFooter h4.chatBoxTextGlow {display: none}
#chatContainer.amh-chat-dock .chatBox:has(.chatBoxContainer.open) .chatBoxFooter {background: var(--tab); color: var(--tab-ink)}
#chatContainer.amh-chat-dock .chatBoxFooter:has(.chatHighlight) {box-shadow: inset 0 -2px var(--amh-paint-chat-829dfd,#829dfd);gap:7px}
#chatContainer.amh-chat-dock .chatBoxFooter:has(.chatHighlight)::before {content:"";display:block;position:static;flex:none;width:8px;height:8px;transform:none;background:var(--amh-paint-chat-829dfd,#829dfd)}
#chatContainer.amh-chat-dock .chatBoxFooter h4.chatHighlight {font-weight:700;color:inherit;animation:none;text-shadow:none}
#chatContainer.amh-chat-dock .amh-chat-drop .chatBoxFooter {outline:2px solid var(--info);outline-offset:-2px}
#chatContainer.amh-chat-dock .amh-chat-retract {flex:none;min-width:36px;border:0;border-left:1px solid var(--line);background:var(--surface);color:var(--ink);font:700 13px var(--font)}
#chatContainer.amh-chat-dock .amh-chat-retract:is(:hover,.amh-unread) {background:var(--accent);color:var(--on-accent)}
#chatContainer.amh-chat-dock.amh-retracted {left:auto;width:max-content}
#chatContainer.amh-chat-dock.amh-retracted #activeChatContainer {width:0;flex:0 0 0}
#chatContainer.amh-chat-dock.amh-retracted .chatBoxFooter {visibility:hidden}
#chatContainer.amh-chat-dock.amh-retracted .chatBoxContainer:not(.amh-chat-float) {display:none}
#chatContainer.amh-chat-dock .chatBoxFooterModIcon {position: static; transform: none; margin: 0 4px 0 0}
#chatContainer.amh-chat-dock .chatBoxContainer {
  box-sizing: border-box; position: fixed; inset: auto auto var(--chat-tabs) var(--chat-anchor,var(--dock-left,0px));
  display: none; flex-direction: column; overflow: visible; z-index: 1; width: var(--chat-width); height: var(--chat-height);
  max-height: calc(100dvh - var(--chat-tabs) - 4px);
  border: 1px solid var(--line); background: var(--surface); color: var(--ink); box-shadow: 2px 2px var(--shadow);
  transform: none; transition: none; text-shadow: none; text-align: start;
}
#chatContainer.amh-chat-dock .chatBoxContainer.open {display: flex}
#chatContainer.amh-chat-dock .chatBoxContainer.amh-chat-float {
  inset: var(--chat-top) auto auto var(--chat-left); z-index: var(--chat-z, 2); max-height: calc(100dvh - 8px);
}
#chatContainer.amh-chat-dock .chatTopBar {
  display: flex; align-items: center; gap: 6px; flex: none; width: 100%; min-height: 34px; height: auto;
  padding: 4px 8px; background: var(--accent); color: var(--on-accent); cursor: grab; touch-action: none; user-select: none;
}
#chatContainer.amh-chat-dock .chatTopBar p {
  float: none; flex: 1; width: auto; height: auto; min-width: 0; margin: 0; overflow: hidden;
  white-space: nowrap; text-overflow: ellipsis; font: bold 14px/1.4 var(--font); color: var(--on-accent); text-shadow: none;
}
#chatContainer.amh-chat-dock .chatTopBar .glyphicon {float: none; margin: 0; color: var(--on-accent); cursor: pointer}
#chatContainer.amh-chat-dock .chatTopBar :is(.playerProfile,.glyphicon-arrow-left,.glyphicon-arrow-right,.glyphicon:has(.playerProfile)) {display:none!important}
#chatContainer.amh-chat-dock .chatTopBar .glyphicon-remove::before {content: "×"; font: bold 17px/1 var(--font)}
#chatContainer.amh-chat-dock .amh-chat-pop {
  order: -1; border: 1px solid currentColor; padding: 2px 5px; font: 12px/1.4 var(--font); background: transparent; color: inherit;
}
#chatContainer.amh-chat-dock .chatTopBar p {order: -2}
#chatContainer.amh-chat-dock .amh-chat-minimize {
  flex:0 0 22px;height:22px;padding:0;display:grid;place-items:center;cursor:pointer;
  background:transparent;color:inherit;border:1px solid currentColor
}
#chatContainer.amh-chat-dock .amh-chat-minimize::before {content:"";width:9px;height:2px;background:currentColor}
#chatContainer.amh-chat-dock .chatContent {
  flex: 1; min-height: 0; width: 100%; height: auto !important; padding: 8px; margin: 0;
  background: var(--paper); color: var(--ink); font: 14px/1.45 var(--font); overflow-y: auto !important;
  overflow-wrap: anywhere; scrollbar-width: thin; scrollbar-color: var(--line) var(--paper); overscroll-behavior: contain;
}
#chatContainer.amh-chat-dock .chatContent p {margin: 0 0 4px}
#chatContainer.amh-chat-dock .chatInput {
  flex: none; position: relative; inset: auto; width: 100%; height: 52px; margin: 0;
  border-top: 1px solid var(--line); background: var(--surface); overflow: hidden !important;
}
#chatContainer.amh-chat-dock .chatInput > textarea {
  box-sizing: border-box; display: block; width: 100%; height: 100% !important; min-height: 0; padding: 7px 10px; margin: 0;
  overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line) var(--paper);
  border: 0; background: transparent; color: var(--ink); font: 14px/1.4 var(--font); resize: none; text-shadow: none;
}
#chatContainer.amh-chat-dock :is(.chatContent,.chatInput) > [class*="scrollbar-"] {display: none}
#chatContainer.amh-chat-dock .chatBoxContainer .header {flex: none; background: var(--surface); color: var(--ink); border-color: var(--line); box-shadow: none}
#chatContainer.amh-chat-dock .disableChatLayer {background: var(--surface); color: var(--muted)}
#chatContainer.amh-chat-dock .amh-chat-resize {
  position: absolute; z-index: 3; appearance: none; padding: 0; border: 0; touch-action: none;
}
#chatContainer.amh-chat-dock .amh-chat-resize {
  inset: 0 0 auto auto; width: 10px; height: 10px; cursor: nesw-resize; background: linear-gradient(225deg, var(--on-accent) 0 2px, transparent 2px 4px, var(--on-accent) 4px 5px, transparent 5px);
}
#chatContainer.amh-chat-dock .amh-chat-float .amh-chat-resize {
  inset: auto 0 0 auto; transform: rotate(180deg); background: linear-gradient(135deg, var(--line) 0 2px, transparent 2px 4px, var(--line) 4px 5px, transparent 5px);
}
#chatContainer.amh-chat-dock :focus-visible {outline: 2px solid var(--info); outline-offset: -2px}
#chatContainer.amh-chat-dock .amh-system-chat article {padding:7px 0;border-bottom:1px solid var(--hover)}
#chatContainer.amh-chat-dock .amh-system-chat article strong {display:block;color:var(--info)}
#chatContainer.amh-chat-dock .amh-system-close {border:1px solid currentColor;background:transparent;color:inherit;font:700 15px/1 var(--font);width:22px;height:22px}
@media(max-width:850px) {
  html.amh-in-room:has(.amh-chat-dock:not(.amh-retracted) .chatBox) #gameChatPage:not(.amh-chat-collapsed) {height:calc(100% - 38px)}
}

/* Only a normal editable solo host window opts in. AMQ owns the preset menu and footer actions. */
#mhHostModal.amh-solo .modal-dialog {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); transition: none;
  width: min(800px, calc(100% - 24px)); margin: 0; max-width: none;
}
#mhHostModal.amh-solo .modal-content {
  background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 0;
  box-shadow: 3px 3px var(--shadow); max-height: calc(100dvh - 20px); overflow: auto;
}
#mhHostModal.amh-solo .modal-header {padding: 9px 14px; background: var(--accent); color: var(--on-accent); border: 0; text-align: start; cursor: grab; touch-action: none; user-select: none}
#mhHostModal.amh-solo .modal-header:active {cursor: grabbing}
#mhHostModal.amh-solo .modal-title {margin: 0; color: inherit; font: bold 18px/26px var(--font); text-align: start; text-shadow: none}
#mhHostModal.amh-solo .modal-header .close {
  width: 26px; height: 26px; margin: 0; border: 1px solid currentColor; border-radius: 0; padding: 0;
  opacity: 1; color: inherit; text-shadow: none; font: bold 19px/24px var(--font);
}
#mhHostModal.amh-solo:not(.amh-solo-full) :is(#mhMainContainerInnerOuter,#mhQuickSelectContainer,#mhSwapModeButtonContainer,#mhQuickTab,#mhAdvancedTab) {display: none !important}
#mhHostModal.amh-solo.amh-solo-full .amh-solo-editor {display: none}
#mhHostModal.amh-solo:not(.amh-solo-full) #mhMainContainer {height: auto; min-height: 0; max-height: none; padding: 0; margin: 0}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer {
  display: flex; align-items: center; gap: 5px; justify-content: flex-end; min-height: 35px; height: auto;
  padding: 4px 10px; background: var(--paper); border-block: 1px solid var(--line);
}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer > :is(.tab,.amh-solo-more,.amh-solo-standard),
#mhHostModal.amh-solo :is(#mhLoadSettingButton,#mhSaveSettingButton) {
  position: static; inset: auto; float: none; width: auto; height: auto; margin: 0; padding: 3px 9px;
  transform: none; background: var(--surface); border: 1px solid var(--line); box-shadow: none;
  border-radius: 0; font: 13px/18px var(--font); color: var(--ink); text-shadow: none; cursor: pointer;
}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer > :is(.amh-solo-more,.amh-solo-standard) {order: -1; margin-right: auto}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer > [hidden] {display:none !important}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer .tab::before {display: none}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer .tab > div {transform: none}
#mhHostModal.amh-solo #mhLoadContainer {
  position:absolute; inset:78px 10px auto auto; z-index:30; box-sizing:border-box; width:min(390px,calc(100% - 20px));
  height:auto; max-height:min(calc(100% - 90px), calc(100dvh - 118px)); margin:0; padding:0; overflow:hidden;
  display:flex; flex-direction:column; border-radius:0; border:1px solid var(--line); box-shadow:3px 3px var(--shadow);
  background:var(--surface); color:var(--ink); font:14px/1.4 var(--font); text-align:start;
}
#mhHostModal.amh-solo #mhLoadContainer:is(.hidden,.hide,[hidden]) {display:none}
#mhHostModal.amh-solo #mhLoadHeader {
  position:static; display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px;
  height:auto; flex:none; color:var(--on-accent); background:var(--accent); border-bottom:1px solid var(--line);
}
#mhHostModal.amh-solo #mhLoadHeader h5 {order:-1; flex:1; min-width:0; margin:0; color:inherit; font:bold 15px/1.4 var(--font); white-space:normal; overflow-wrap:anywhere}
#mhHostModal.amh-solo #mhLoadHeader .close {
  position:static; float:none; flex:none; margin:0; padding:0; width:26px; height:26px;
  opacity:1; border:1px solid currentColor; color:inherit; text-shadow:none; font:bold 18px/24px var(--font);
}
#mhHostModal.amh-solo #mhLoadListEntryContainer {
  flex:1 1 auto; min-height:0; height:auto; max-height:310px; padding:0; margin:0; list-style:none;
  overflow-y:auto !important; overflow-x:hidden !important; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--line) var(--paper);
}
#mhHostModal.amh-solo #mhLoadListEntryContainer > [class*="scrollbar-"] {display:none}
#mhHostModal.amh-solo #mhLoadContainer .mhLoadListEntry {
  display:flex; align-items:center; gap:5px; padding:4px 8px; margin:0; height:auto;
  min-height:36px; background:var(--surface); border:0; border-bottom:1px solid var(--hover);
}
#mhHostModal.amh-solo #mhLoadContainer .mhLoadEntryNameContainer {
  display:flex; flex:1; align-items:center; min-width:0; width:auto; padding:0; margin:0; background:transparent; transform:none;
}
#mhHostModal.amh-solo #mhLoadContainer .mhLoadEntryName {
  flex:1; min-width:0; margin:0; padding:4px 6px; width:auto; float:none; overflow-wrap:anywhere;
  white-space:normal; font:14px/1.4 var(--font); color:var(--ink); transform:none;
}
#mhHostModal.amh-solo #mhLoadContainer :is(.mhSettingGetCodeButton,.mhLoadDelete) {
  position:static; display:grid; place-items:center; flex:none; width:28px; height:28px; margin:0; padding:0; float:none;
  transform:none; font-size:16px; line-height:1; border:1px solid var(--line); color:var(--ink); background:var(--paper);
}
#mhHostModal.amh-solo #mhLoadContainer :is(.mhLoadEntryName,.mhSettingGetCodeButton,.mhLoadDelete):not(.disabled):hover {background:var(--hover)}
#mhHostModal.amh-solo #mhLoadFromSaveCodeButton {
  position:static; flex:none; display:block; width:calc(100% - 16px); height:auto; margin:8px; padding:6px 10px; text-align:center;
  font:bold 14px/1.4 var(--font); background:var(--accent); color:var(--on-accent); border:1px solid var(--line); border-radius:0; box-shadow:none;
}
#mhHostModal.amh-solo #mhLoadFromSaveCodeButton > * {font:inherit; color:inherit; margin:0; transform:none}
#mhHostModal.amh-solo #mhLoadFromSaveCodeButton:not(.disabled):hover {outline:1px solid var(--info)}
#mhHostModal.amh-solo .modal-footer {display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 6px; background: var(--paper); padding: 8px 12px; border-top: 1px solid var(--line)}
#mhHostModal.amh-solo .modal-footer::before, #mhHostModal.amh-solo .modal-footer::after {display: none}
#mhHostModal.amh-solo .modal-footer :is(button,.btn) {
  position: static; transform: none; margin: 0; padding: 5px 12px;
  background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 0; box-shadow: none; font: 14px/1.4 var(--font);
}
#mhHostModal.amh-solo .modal-footer #mhHostButton {background: var(--accent); color: var(--on-accent); font-weight: bold}
#mhHostModal.amh-solo #mhResetDefaultButton {
  position: static; inset: auto; order: -1; flex: 0 0 auto; float: none; box-sizing: border-box; width: max-content;
  max-width: 100%; height: auto; margin: 0 auto 0 0; white-space: normal; overflow-wrap: anywhere;
}
#mhHostModal.amh-solo #mhHostSettingContainer > .tabContainer {min-width: 0; flex-wrap: wrap; overflow: visible}
#mhHostModal.amh-solo .tabContainer > :has(> #mhSaveSettingButton, > #mhLoadSettingButton) {display: flex; align-items: center; gap: 4px; float: none; margin: 0; padding: 0; transform: none; background: transparent}
#mhHostModal.amh-solo .tabContainer .tab.selected {background: var(--tab); color: var(--tab-ink)}
#mhHostModal.amh-solo .amh-solo-editor {width: 100%; text-align: start; background: var(--surface); color: var(--ink); font: 14px/1.45 var(--font); text-shadow: none}
#mhHostModal.amh-solo .amh-solo-editor *, #mhHostModal.amh-solo .amh-solo-editor *::before, #mhHostModal.amh-solo .amh-solo-editor *::after {box-sizing: border-box; border-radius: 0}
#mhHostModal.amh-solo .amh-solo-nav {display: flex; padding-inline: 12px; background: var(--paper); border-bottom: 1px solid var(--line)}
#mhHostModal.amh-solo .amh-solo-nav button {min-height: 40px; margin: 0; padding: 6px 12px; font: 14px/1.3 var(--font); background: transparent; color: var(--muted); border: 0; border-bottom: 3px solid transparent}
#mhHostModal.amh-solo .amh-solo-nav button[aria-selected=true] {color: var(--info); border-bottom-color: var(--info); font-weight: bold}
#mhHostModal.amh-solo .amh-solo-content {
  height: clamp(140px, calc(100dvh - 203px), 424px); overflow: auto; padding: 0 clamp(12px,3vw,26px);
  scrollbar-width: thin; scrollbar-color: var(--line) var(--paper); scrollbar-gutter: stable; overscroll-behavior: contain;
}
#mhHostModal.amh-solo .amh-solo-editor [hidden] {display: none !important}
#mhHostModal.amh-solo .amh-solo-content:has(> #amh-solo-page-0 #mhRoomNameInput) {
  height:clamp(140px,calc(100dvh - 203px),494px);
}
#mhHostModal.amh-solo #amh-solo-page-0:has(#mhRoomNameInput) .amh-solo-section {padding-block:10px}
@media (min-width:900px) and (max-height:740px) {
  #mhHostModal.amh-solo #amh-solo-page-0:has(#mhRoomNameInput) {
    grid-template-columns:minmax(0,2fr) minmax(0,3fr)
  }
  #mhHostModal.amh-solo #amh-solo-page-0:has(#mhRoomNameInput) > section {
    grid-column:auto;border-bottom:0
  }
}
#mhHostModal.amh-solo .amh-solo-section {padding-block: 15px; border-bottom: 1px solid var(--hover)}
#mhHostModal.amh-solo .amh-solo-section:last-child {border: 0}
#mhHostModal.amh-solo .amh-solo-section h3 {margin: 0 0 10px; text-align: start; color: var(--ink); font: bold 16px/1.35 var(--font)}
#mhHostModal.amh-solo .amh-solo-fields {display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px 20px}
#mhHostModal.amh-solo .amh-solo-field {min-width: 0; align-self: start}
#mhHostModal.amh-solo .amh-solo-wide {grid-column: 1/-1}
#mhHostModal.amh-solo .amh-solo-label {display: block; margin-bottom: 5px; font: 13px/1.3 var(--font); color: var(--muted)}
#mhHostModal.amh-solo .amh-solo-choices, #mhHostModal.amh-solo .amh-solo-flags, #mhHostModal.amh-solo .amh-solo-numbers {display: flex; flex-wrap: wrap; align-items: center; gap: 4px}
#mhHostModal.amh-solo .amh-solo-choices button, #mhHostModal.amh-solo .amh-solo-flag,
#mhHostModal.amh-solo .amh-solo-editor :is(input:not([type=checkbox]),select) {
  display: inline-flex; align-items: center; min-height: 32px; max-width: 100%; padding: 5px 9px;
  color: var(--ink); background: var(--paper); border: 1px solid var(--line); box-shadow: none; font: 14px/1.35 var(--font);
}
#mhHostModal.amh-solo .amh-solo-choices button[aria-pressed=true] {background: var(--tab); color: var(--tab-ink); border-color: var(--info)}
#mhHostModal.amh-solo .amh-solo-variant {margin-top: 8px}
#mhHostModal.amh-solo .amh-solo-numbers input {width: 82px; text-align: start; font-variant-numeric: tabular-nums}
#mhHostModal.amh-solo .amh-solo-unit {padding: 0 3px; color: var(--muted); font-size: 12px}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range {
  position: relative; height: 34px; margin-top: 4px; cursor: pointer; touch-action: none;
}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-track {
  position: absolute; inset: 15px 8px auto; height: 4px;
  background: linear-gradient(to right, var(--line) var(--low), var(--info) var(--low) var(--high), var(--line) var(--high));
}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input[type=range] {
  position: absolute; inset: 0; appearance: none; width: 100%; height: 100%; margin: 0; padding: 0;
  background: transparent; border: 0; box-shadow: none; outline: none; pointer-events: none;
}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input::-webkit-slider-thumb {
  appearance: none; width: 16px; height: 16px; border: 2px solid var(--info); background: var(--paper); border-radius: 0;
}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input::-moz-range-thumb {
  box-sizing: border-box; width: 16px; height: 16px; border: 2px solid var(--info); background: var(--paper); border-radius: 0;
}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input::-moz-range-track {background: transparent; border: 0}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input:focus-visible {z-index: 1}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input:focus-visible::-webkit-slider-thumb {background: var(--info); outline: 2px solid var(--ink)}
:is(#mhHostModal.amh-solo,#expandLibraryPage.amh-library) .amh-solo-range input:focus-visible::-moz-range-thumb {background: var(--info); outline: 2px solid var(--ink)}
#mhHostModal.amh-solo .amh-solo-vintage .amh-solo-field:not(.amh-solo-included) {
  display: grid; grid-template-columns: minmax(0,1fr); gap: 5px;
}
#mhHostModal.amh-solo .amh-solo-vintage :is(input[type=number],select) {width: 100%}
#mhHostModal.amh-solo .amh-solo-included {
  display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: 8px; padding-top: 10px; border-top: 1px solid var(--line);
}
#mhHostModal.amh-solo .amh-solo-included .amh-solo-label {margin: 0}
#mhHostModal.amh-solo .amh-solo-included .filterContent {
  grid-column: 1/-1; position: relative; width: 100%; height: auto; min-height: 7rem; max-height: 15rem;
  overflow: auto !important; padding: 6px 8px; border: 1px solid var(--line); background: var(--paper);
}
#mhHostModal.amh-solo .amh-solo-included .filterEmptyText {
  position: static; transform: none; color: var(--muted); text-shadow: none; font: 13px/22px var(--font); text-align: start;
}
#mhHostModal.amh-solo .amh-solo-included .filterList {margin: 0; padding: 0; list-style: none}
#mhHostModal.amh-solo .amh-solo-included .filterEntry {
  display: flex; align-items: center; gap: 10px; width: 100%; height: auto; min-height: 30px; padding: 3px 0; text-align: center;
}
#mhHostModal.amh-solo .amh-solo-included .filterEntryValueContainer {flex: 1; min-width: 0; width: auto}
#mhHostModal.amh-solo .amh-solo-included .filterEntryClose {order: 1; float: none; margin: 0; line-height: 20px}
#mhHostModal.amh-solo .amh-solo-included [class*="scrollbar-"] {display: none}
@media (min-width: 740px) {
  #mhHostModal.amh-solo:not(.amh-solo-full) .modal-dialog {width: min(960px, calc(100% - 24px))}
  #mhHostModal.amh-solo .amh-solo-page {display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); align-content: start; gap: 0 24px}
  #mhHostModal.amh-solo #amh-solo-page-0 .amh-solo-section {grid-column: 1/-1}
  #mhHostModal.amh-solo #amh-solo-page-1 {grid-template-columns: minmax(0,3fr) minmax(0,2fr)}
  #mhHostModal.amh-solo .amh-solo-vintage {grid-column: 2; grid-row: 1 / span 2}
  #mhHostModal.amh-solo #amh-solo-page-2 {grid-template-columns:minmax(0, 10fr) minmax(0, 11fr)}
  #mhHostModal.amh-solo #amh-solo-page-2 > :nth-child(3) .amh-solo-fields {grid-template-columns:1fr}
  #mhHostModal.amh-solo #amh-solo-page-2 > :last-child {grid-column: 1/-1}
  #mhHostModal.amh-solo #amh-solo-page-3 .amh-solo-fields {grid-template-columns: 1fr}
}
#mhHostModal.amh-solo .amh-solo-editor :is(#mhRoomNameInput,#mhPasswordInput) {
  display:block; width:100%; height:34px; margin:0; padding:5px 9px;
}
#mhHostModal.amh-solo .amh-solo-editor #mhPasswordInputContainer {margin-top:5px}
#mhHostModal.amh-solo .amh-solo-editor #mhPasswordInput {padding-right:32px}
#mhHostModal.amh-solo .amh-solo-editor #mhPasswordInputShowHide {color:var(--muted); inset:4px 8px auto auto}
#mhHostModal.amh-solo .amh-solo-flag {width: auto; margin: 0; gap: 6px; cursor: pointer}
#mhHostModal.amh-solo .amh-solo-flag input {
  appearance: none; position: static; opacity: 1; margin: 0; width: 15px; height: 15px; flex: none; border: 1px solid var(--line); background: var(--paper);
}
#mhHostModal.amh-solo .amh-solo-flag input:checked {background: var(--accent); border-color: var(--accent)}
#mhHostModal.amh-solo .amh-solo-flag input:checked::after {content: ""; display: block; width: 5px; height: 9px; margin: 0 auto; transform: rotate(45deg); border: solid var(--on-accent); border-width: 0 2px 2px 0}
#mhHostModal.amh-solo .amh-solo-editor :disabled, #mhHostModal.amh-solo .amh-solo-flag:has(:disabled) {opacity: .55; cursor: default}
#mhHostModal.amh-solo .amh-solo-matrix {width: 100%; table-layout: fixed; border-collapse: collapse; font: 13px var(--font)}
#mhHostModal.amh-solo .amh-solo-matrix :is(th,td) {padding: 5px 2px; text-align: center; border-bottom: 1px solid var(--hover); color: var(--ink)}
#mhHostModal.amh-solo .amh-solo-matrix th:first-child {text-align: start; width: 60px}
#mhHostModal.amh-solo .amh-solo-matrix .amh-solo-flag {border: 0; background: transparent; padding: 3px; min-height: 23px}
#mhHostModal.amh-solo .amh-solo-matrix td .amh-solo-flag span {display: none}
#mhHostModal.amh-solo .amh-solo-editor .awesomplete {width: 100%}
#mhHostModal.amh-solo .amh-solo-editor :is(#mhGenreInput,#mhTagInput) {width: 100%}
#mhHostModal.amh-solo .amh-solo-editor :is(#mhGenreFilter,#mhTagFilter,.filterContent) {max-width: 100%; background: var(--paper); color: var(--ink); box-shadow: none}
#mhHostModal.amh-solo :focus-visible {outline: 2px solid var(--info); outline-offset: -2px}

/* Full editor keeps the original field groups, plugin instances and native actions. */
#mhHostModal:not(.amh-solo-full) .amh-solo-sections,
#mhHostModal.amh-solo-full #mhMainContainer.mhQuickView .amh-solo-sections,
#mhHostModal.amh-solo-full #mhMainContainer:has(.amh-solo-sections) #mhQuickSelectContainer,
#mhHostModal.amh-solo-full #mhMainContainer:not(.mhQuickView) .amh-solo-other-section,
#mhHostModal.amh-solo-full .amh-solo-native-track {display: none !important}
#mhHostModal.amh-solo-full #mhMainContainer {
  display: grid; grid-template-columns: minmax(0,1fr) auto; grid-template-rows: auto minmax(0,1fr);
  width: 100%; height: clamp(180px, calc(100dvh - 173px), 480px); max-height: none;
  margin: 0; padding: 0; background: var(--surface); color: var(--ink); font: 14px/1.4 var(--font);
}
#mhHostModal.amh-solo-full :is(.amh-solo-sections,#mhQuickSelectContainer,#mhSwapModeButtonContainer) {
  position: static; inset: auto; width: auto; height: auto; padding: 4px 6px; overflow: visible;
  background: var(--paper); border-bottom: 1px solid var(--line);
}
#mhHostModal.amh-solo-full :is(.amh-solo-sections,#mhQuickSelectContainer) {grid-area: 1 / 1; min-width: 0}
#mhHostModal.amh-solo-full .amh-solo-sections {display: flex; flex-wrap: wrap; align-items: center; gap: 2px}
#mhHostModal.amh-solo-full #mhSwapModeButtonContainer {grid-area: 1 / 2; align-self: stretch}
#mhHostModal.amh-solo-full :is(.amh-solo-sections button,#mhSwapModeButton,#mhQuickSelectContainer > .tab) {
  position: static; float: none; display: inline-block; width: auto; height: auto; margin: 0; padding: 5px 8px;
  border: 1px solid transparent; border-radius: 0; background: var(--paper); color: var(--ink);
  text-shadow: none; transform: none; box-shadow: none; font: 13px/18px var(--font);
}
#mhHostModal.amh-solo-full #mhSwapModeButton {border-color: var(--line)}
#mhHostModal.amh-solo-full :is(#mhSwapModeButton,#mhQuickSelectContainer > .tab)::before {content: none}
#mhHostModal.amh-solo-full :is(#mhSwapModeButton,#mhQuickSelectContainer > .tab) > div {transform: none}
#mhHostModal.amh-solo-full .amh-solo-sections [aria-pressed=true] {border-bottom: 2px solid var(--info); color: var(--info); font-weight: bold}
#mhHostModal.amh-solo-full #mhMainContainerInnerOuter {
  grid-area: 2 / 1 / 3 / -1; display: block; box-sizing: border-box; width: 100%; min-width: 0; height: 100%; min-height: 0; padding: 0; margin: 0;
}
#mhHostModal.amh-solo-full #mhMainContainerInner {
  width: 100%; height: 100%; box-sizing: border-box; min-width: 0; max-height: none; padding: 12px clamp(10px,2vw,20px);
  margin: 0; overflow-y: auto !important; overflow-x: hidden !important; overscroll-behavior: contain;
  scrollbar-width: thin; scrollbar-color: var(--line) var(--paper); scrollbar-gutter: stable;
}
#mhHostModal.amh-solo-full #mhMainContainerInner > :is([class*="scrollbar-"],#mhScrollFiller) {display: none !important}
#mhHostModal.amh-solo-full #mhMainContainerInner .mhSettingContainer {
  width: 100%; max-width: 100%; padding: 0; margin: 0 0 10px; text-align: start;
  border: 1px solid var(--line); background: var(--surface); text-shadow: none;
}
#mhHostModal.amh-solo-full .mhSettingCategoryContainer, #mhHostModal.amh-solo-full .mhSettingCategory {
  position: static; width: auto; height: auto; margin: 0; padding: 0; transform: none; overflow: visible;
  background: var(--paper); color: var(--info); box-shadow: none;
}
#mhHostModal.amh-solo-full .mhSettingCategoryContainer {border-bottom: 1px solid var(--line); padding: 8px 12px}
#mhHostModal.amh-solo-full :is(.mhSettingCategory,.mhAdvancedContainerTitle,.mhctRowNameContainer)::before {content: none}
#mhHostModal.amh-solo-full :is(.mhSettingCategory,.mhAdvancedContainerTitle,.mhctRowNameContainer) > div {transform: none; color: inherit; font: bold 14px/1.4 var(--font)}
#mhHostModal.amh-solo-full #mhMainContainerInner .row {max-width: 100%; margin-inline: 0}
#mhHostModal.amh-solo-full .mhSettingContainer > .row {padding: 10px 6px; margin-block: 0; border-bottom: 1px solid var(--hover)}
#mhHostModal.amh-solo-full .mhSettingContainer > .row:last-child {border: 0}
#mhHostModal.amh-solo-full .mhSettingContainer .row > [class*="col-"] {min-width: 0; padding-inline: 8px}
#mhHostModal.amh-solo-full #mhMainContainer label {font: 600 13px/1.4 var(--font); color: var(--ink); text-shadow: none}
#mhHostModal.amh-solo-full .amh-solo-native-choices {display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-block: 3px 6px}
#mhHostModal.amh-solo-full .amh-solo-native-choices button, #mhHostModal.amh-solo-full #mhMainContainerInner :is(input:not([type=checkbox],[type=hidden]),select) {
  box-sizing: border-box; max-width: 100%; min-height: 28px; padding: 3px 7px; background: var(--paper); color: var(--ink);
  border: 1px solid var(--line); border-radius: 0; box-shadow: none; font: 13px/1.4 var(--font);
}
#mhHostModal.amh-solo-full .amh-solo-native-choices [aria-pressed=true] {background: var(--tab); color: var(--tab-ink); border-color: var(--info)}
#mhHostModal.amh-solo-full :is(.amh-solo-native-choices button:disabled,.slider-disabled) {opacity: .5}
#mhHostModal.amh-solo-full :is(.mhStandardSliderContainer,.mhCustomSliderContainer,#mhSongTypeCustomContainer) {height: auto; min-height: 0}
#mhHostModal.amh-solo-full .mhCustomSliderContainer {padding: 8px; margin-block: 6px; background: var(--paper); border: 1px solid var(--line); border-radius: 0}
#mhHostModal.amh-solo-full .mhAdvancedContainerTitle {position: static; padding: 0 0 4px; width: auto; transform: none; background: transparent; color: var(--muted)}
#mhHostModal.amh-solo-full :is(#mhShowSelectionContainer,#mhNumberOfSongsContainer,#mhSongPoolContainer,#mhAnimePopularityContainer,#mhSongDiffContainer) {margin: 0}
#mhHostModal.amh-solo.amh-solo-full #mhMainContainer.mhQuickView :is(#mhAnimePopularityContainer,#mhSongDiffContainer) {margin: 0}
#mhHostModal.amh-solo-full .slider.slider-horizontal {max-width: calc(100% - 24px); margin-inline: 10px}
#mhHostModal.amh-solo-full .slider-horizontal .slider-track {height: 6px; margin-top: -3px; background: var(--hover); border: 1px solid var(--line); border-radius: 0; box-shadow: none}
#mhHostModal.amh-solo-full :is(.slider-selection,.slider-tick.in-selection) {border-radius: 0; background: var(--accent); box-shadow: none}
#mhHostModal.amh-solo-full :is(.slider-handle,.slider-tick) {border: 1px solid var(--line); border-radius: 0; background: var(--surface); box-shadow: none; opacity: 1}
#mhHostModal.amh-solo-full .slider-horizontal :is(.slider-handle,.slider-tick) {width: 14px; height: 14px; margin-left: -7px; top: 3px}
#mhHostModal.amh-solo-full .slider-handle {background: var(--accent)}
#mhHostModal.amh-solo-full :is(.slider-selection,.slider-tick).off {background: var(--hover)}
#mhHostModal.amh-solo-full .slider-tick-label {font: 12px/1.3 var(--font); color: var(--muted)}
#mhHostModal.amh-solo-full .checkboxContainer {flex-wrap: wrap; align-items: baseline; gap: 4px}
#mhHostModal.amh-solo-full .customCheckbox {width: 18px; height: 18px; background: var(--paper); border: 1px solid var(--line); border-radius: 0; box-shadow: none}
#mhHostModal.amh-solo-full .customCheckbox > label {position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer}
#mhHostModal.amh-solo-full .customCheckbox label .fa-check {display: none}
#mhHostModal.amh-solo-full .customCheckbox > input[type=checkbox] {position: absolute; inset: 0; margin: 0; width: 100%; height: 100%; visibility: visible; opacity: 0; z-index: 1; cursor: pointer}
#mhHostModal.amh-solo-full .customCheckbox:has(:checked) {background: var(--accent)}
#mhHostModal.amh-solo-full .customCheckbox:has(:checked)::after {content: ""; position: absolute; left: 5px; top: 1px; width: 6px; height: 10px; transform: rotate(45deg); border: solid var(--on-accent); border-width: 0 2px 2px 0; pointer-events: none}
#mhHostModal.amh-solo-full .customCheckbox:focus-within {outline: 2px solid var(--info)}
#mhHostModal.amh-solo-full .switchContainer {position: relative; display: inline-block; inset: auto; width: 32px; height: 16px; margin: 0; background: var(--paper); box-shadow: none; border: 1px solid var(--line); border-radius: 0; cursor: pointer}
#mhHostModal.amh-solo-full .switchContainer > .slider-tick-container {visibility: hidden}
#mhHostModal.amh-solo-full .switchContainer::after {content: ""; position: absolute; top: 2px; left: 2px; width: 10px; height: 10px; background: var(--muted); pointer-events: none}
#mhHostModal.amh-solo-full .switchContainer.active {background: var(--accent)}
#mhHostModal.amh-solo-full .switchContainer.active::after {left: auto; right: 2px; background: var(--on-accent)}
#mhHostModal.amh-solo-full .mhCheckTableContainer {width: min(100%,440px); border: 1px solid var(--line); background: var(--paper)}
#mhHostModal.amh-solo-full .mhctRow {border-color: var(--hover)}
#mhHostModal.amh-solo-full .mhctRowNameContainer {margin-left: 0; padding-left: 6px; transform: none; background: var(--surface); color: var(--ink)}
#mhHostModal.amh-solo-full .mhctRowItem:nth-child(2n) {background: var(--surface)}
#mhHostModal.amh-solo-full :is(.filterContent,.filterInput,.filterList,.minWell) {background: var(--paper); color: var(--ink); border-color: var(--line); border-radius: 0; box-shadow: none}
#mhHostModal.amh-solo :is(.mhLoadListEntry,.mhLoadEntryNameContainer) {background: var(--surface); color: var(--ink); transform: none; border-color: var(--line)}
#mhHostModal.amh-solo .mhLoadEntryNameContainer {margin-left: 0}
#mhHostModal.amh-solo .mhLoadEntryName {margin-left: 6px; text-shadow: none; transform: none; color: var(--ink); font: 13px/1.5 var(--font)}
#mhHostModal.amh-solo .mhLoadEntryName::after {content: none}
@media (max-width: 600px) {
  #mhHostModal.amh-solo .modal-dialog {width: calc(100% - 12px)}
  #mhHostModal.amh-solo .amh-solo-nav {display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); padding-inline: 0}
  #mhHostModal.amh-solo .amh-solo-nav button {padding-inline: 2px; font-size: 12px}
  #mhHostModal.amh-solo .amh-solo-fields {grid-template-columns: minmax(0,1fr)}
  #mhHostModal.amh-solo .amh-solo-vintage .amh-solo-fields {grid-template-columns: repeat(2,minmax(0,1fr))}
  #mhHostModal.amh-solo .amh-solo-matrix th {font-size: 11px; overflow-wrap: anywhere}
  #mhHostModal.amh-solo .amh-solo-matrix th:first-child {width: 52px}
  #mhHostModal.amh-solo .modal-footer :is(button,.btn) {font-size: 12px; padding-inline: 7px}
  #mhHostModal.amh-solo-full #mhMainContainer {grid-template-columns: 1fr; grid-template-rows: auto auto minmax(0,1fr)}
  #mhHostModal.amh-solo-full #mhSwapModeButtonContainer {grid-area: 1 / 1; text-align: end}
  #mhHostModal.amh-solo-full :is(.amh-solo-sections,#mhQuickSelectContainer) {grid-area: 2 / 1}
  #mhHostModal.amh-solo-full #mhMainContainerInnerOuter {grid-area: 3 / 1}
  #mhHostModal.amh-solo-full .mhSettingContainer > .row > [class*="col-xs-"] {width: 100%; float: none; margin-inline: 0; margin-bottom: 8px}
  #mhHostModal.amh-solo-full .mhCheckTableContainer {font-size: 11px}
}

/* AMQ's jump links can carry skew on the label, button or surrounding strip. */
#mhHostModal.amh-solo-full :is(#mhQuickSelectContainer,.amh-solo-sections),
#mhHostModal.amh-solo-full :is(#mhQuickSelectContainer,.amh-solo-sections) * {
  transform:none !important; font-style:normal !important;
}
#mhHostModal.amh-solo-full #mhVintageFilter.amh-solo-vintage {
  width:100%; padding:10px; background:var(--surface); border:1px solid var(--line); text-align:start;
}
#mhHostModal.amh-solo-full #mhVintageFilter.amh-solo-vintage > .filterInput {display:none}
#mhHostModal.amh-solo-full #mhVintageFilter .amh-solo-fields {grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px 12px}
#mhHostModal.amh-solo-full #mhVintageFilter .amh-solo-range {width:100%; margin:0 auto}
#mhHostModal.amh-solo-full #mhVintageFilter .amh-solo-range input[type=range] {padding:0; border:0; background:transparent}
#mhHostModal.amh-solo-full #mhVintageFilter .amh-solo-included button {color:var(--ink); background:var(--paper); border:1px solid var(--line); border-radius:0; padding:5px 8px}
#mhHostModal.amh-solo-full .mhRandomizeContainer {
  position:static; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle;
  width:28px; height:26px; margin:0 0 5px 8px; padding:0; opacity:1; background:var(--paper); color:var(--ink); border:1px solid var(--line);
}
#mhHostModal.amh-solo-full .mhRandomizeContainer:hover {background:var(--hover)}

/* Community mode shares the host window and footer with Standard Quiz. */
#mhHostModal.amh-solo.communityMode .amh-solo-content {
  height:auto; min-height:0; max-height:max(100px,calc(100dvh - 185px)); overflow-y:auto;
}
#mhHostModal.amh-solo.communityMode .amh-community-page > section:last-of-type {border-bottom:0}
#mhHostModal.amh-solo-full #mhMainContainerInner input:is([id$="Text"],[id$="Min"],[id$="Max"],.mhRangeSliderTextBox) {
  box-sizing:border-box; width:max(62px,calc(6ch + 12px)); min-width:max(62px,calc(6ch + 12px)); padding-inline:5px;
  text-align:center; font-variant-numeric:tabular-nums;
}
#mhHostModal.amh-solo-full :has(> input[id$="Text"]) > .slider-horizontal {max-width:calc(100% - 8ch - 40px)}
#mhHostModal.amh-solo-full :has(> input[id$="Min"],> .mhRangeSliderTextBox) > .slider-horizontal {max-width:calc(100% - 14ch - 64px)}

/* Give every header and native checkbox the same column boundaries. */
#mhHostModal.amh-solo-full .row > [class*="col-"]:has(.mhCheckTableContainer) {width:100%; margin-inline:0}
#mhHostModal.amh-solo-full .mhCheckTableContainer {
  --row-name:clamp(64px,19%,110px);
  display:block; width:100%; box-sizing:border-box; margin:6px 0 0; padding:0; text-align:start;
}
#mhHostModal.amh-solo-full .mhctOptionRow,
#mhHostModal.amh-solo-full .mhctRowItemContainer {
  position:static; inset:auto; width:auto; height:auto; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); align-items:stretch;
}
#mhHostModal.amh-solo-full .mhctOptionRow {margin-inline-start:var(--row-name); color:var(--muted)}
#mhHostModal.amh-solo-full .mhctRow {
  display:grid; grid-template-columns:var(--row-name) minmax(0,1fr); height:auto; min-height:33px; overflow:visible;
  border:0; border-top:1px solid var(--line);
}
#mhHostModal.amh-solo-full :is(.mhctOption,.mhctRowItem,.mhctRowNameContainer) {
  box-sizing:border-box; position:relative; inset:auto; width:auto; height:auto; min-width:0; margin:0; float:none;
  display:grid; place-items:center; padding:4px 2px; text-align:center; overflow-wrap:anywhere;
}
#mhHostModal.amh-solo-full .mhctOption {font:12px/1.3 var(--font)}
#mhHostModal.amh-solo-full .mhctRowNameContainer {justify-items:start; padding-inline-start:5px}
#mhHostModal.amh-solo-full .mhctRowNameContainer > div {padding:0; font:600 12px/1.3 var(--font)}
#mhHostModal.amh-solo-full .mhctRowItem {background:transparent; border-inline-start:1px solid var(--hover)}
#mhHostModal.amh-solo-full .mhctRowItem .customCheckbox {position:relative; margin:0}

#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) {
  width:100%; margin:4px 0 0; text-align:start; background:var(--paper); border:1px solid var(--line); box-shadow:none;
}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterInput {padding:0}
#mhHostModal.amh-solo-full #mhMainContainerInner :is(#mhGenreInput,#mhTagInput) {
  display:block; width:100%; padding:6px 9px; text-align:start; border:0; border-bottom:1px solid var(--line);
}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterInput:focus-within {z-index:3}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterContent {
  height:auto; min-height:36px; max-height:144px; padding:4px; overflow-y:auto !important; border:0;
  scrollbar-width:thin; scrollbar-color:var(--line) var(--paper);
}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterContent > [class*="scrollbar-"] {display:none}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterEmptyText {
  position:static; transform:none; margin:0; padding:4px 6px; color:var(--muted); text-shadow:none; font:13px/20px var(--font);
}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterEntry {
  display:flex; align-items:center; gap:6px; height:auto; min-height:28px; padding:3px 5px; border-bottom:1px solid var(--hover);
}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterEntryValueContainer {width:auto; flex:1; min-width:0; overflow-wrap:anywhere}
#mhHostModal.amh-solo-full :is(#mhGenreFilter,#mhTagFilter) .filterEntryClose {margin:0; order:2; font:18px/20px var(--font)}
#mhHostModal.amh-solo-full :is(#mhVintageFilter,#mhGenreFilter,#mhTagFilter),
#mhHostModal.amh-solo-full :is(#mhVintageFilter,#mhGenreFilter,#mhTagFilter) *,
#mhHostModal.amh-solo-full .mhRandomizeContainer,
#mhHostModal.amh-solo-full .mhRandomizeContainer * {border-radius:0}
#mhHostModal.amh-solo-full .amh-filter-heading {
  display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;
}
#mhHostModal.amh-solo-full #mhMainContainer .amh-filter-heading label {width:auto; margin:0}
#mhHostModal.amh-solo-full .amh-filter-heading .mhRandomizeContainer {position:static; flex:none; margin:0}
#mhHostModal.amh-solo-full :is(#mhVintageFilter,#mhGenreFilter,#mhTagFilter) {margin-top:0}

#mhHostModal.amh-solo-full .checkboxContainer:has(#mhGuessSkipping) {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,138px),1fr));
  justify-content:start; align-items:start; gap:8px 16px; width:100%; margin:6px 0;
}
#mhHostModal.amh-solo-full .checkboxContainer:has(#mhGuessSkipping) > div {
  display:flex; align-items:flex-start; gap:7px; width:auto; min-width:0; max-width:none; margin:0; text-align:start;
}
#mhHostModal.amh-solo-full .checkboxContainer:has(#mhGuessSkipping) > div > br {display:none}
#mhHostModal.amh-solo-full .checkboxContainer:has(#mhGuessSkipping) .customCheckbox {flex:0 0 18px; margin:1px 0 0}
#mhHostModal.amh-solo-full .checkboxContainer:has(#mhGuessSkipping) > div > :is(label,span) {
  width:auto; min-width:0; margin:0; white-space:normal; overflow-wrap:anywhere;
}
#mhHostModal.amh-solo:not(.soloMode) #mhPasswordInput {display:block !important; width:100%; padding-inline-end:34px}
#mhHostModal.amh-solo-full.soloMode :is(.amh-room-only,#mhRoomNameRow) {display:none !important}
#mhHostModal.amh-solo-full #mhRoomNameRow:has(.amh-room-identity) > :not(.amh-room-identity) {display:none !important}
#mhHostModal.amh-solo-full .mhSettingContainer:has(> .amh-room-identity) > :not(.amh-room-identity) {display:none !important}
#mhHostModal.amh-solo-full #mhRoomNameRow:has(> .amh-room-identity) {padding:0;margin:0;height:auto;min-height:0}
#mhHostModal.amh-solo-full:has(.amh-room-identity) #mhPrivateRoomContainer {display:none !important}
#mhHostModal.amh-solo-full .amh-room-identity {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr)); gap:12px; padding:10px; text-align:start;
}
#mhHostModal.amh-solo-full .amh-room-identity :is(#mhRoomNameInput,#mhPasswordInputContainer,#mhPasswordInput) {width:100%; margin:0}
#mhHostModal.amh-solo-full .amh-room-identity :is(#mhRoomNameInput,#mhPasswordInput) {height:34px}
#mhHostModal.amh-solo-full .amh-room-identity #mhPasswordInput {padding-inline-end:34px}
#mhHostModal.amh-solo-full .amh-room-identity #mhPasswordInputShowHide {color:var(--muted); top:50%; right:8px; transform:translateY(-50%)}
#mhHostModal.amh-solo-full .amh-room-identity .amh-solo-label {display:block; margin-bottom:4px; color:var(--muted)}
#mhHostModal.amh-room-preview.amh-solo-full :is(.amh-room-identity-source,#mhRoomNameRow,#mhPrivateRoomContainer) {display:none !important}
#mhHostModal.amh-room-preview .amh-room-preview-identity {border:1px solid var(--line); margin-bottom:10px}
#mhHostModal.amh-room-preview .amh-room-value {
  min-height:34px; padding:7px; border:1px solid var(--line); background:var(--paper); color:var(--ink);
  font:13px/1.4 var(--font); overflow-wrap:anywhere;
}
#mhHostModal.amh-room-preview:not(.amh-solo-full) .modal-dialog {width:min(380px,calc(100% - 24px))}
#mhHostModal.amh-room-preview #mhHostSettingContainer > .tabContainer > :not(.amh-solo-more),
#mhHostModal.amh-room-preview #mhSwapModeButtonContainer,
#mhHostModal.amh-room-preview.amh-solo-full .amh-lobby-preview,
#mhHostModal.amh-room-preview:not(.amh-solo-full) .amh-solo-sections {display:none!important}
#mhHostModal.amh-room-preview .amh-lobby-preview {padding:12px 16px;background:var(--surface);text-align:start}
#mhHostModal.amh-room-preview .amh-lobby-preview h3 {margin:0 0 10px;color:var(--ink);font:bold 18px/1.3 var(--font);overflow-wrap:anywhere}
#mhHostModal.amh-room-preview .amh-lobby-preview dl {display:grid;grid-template-columns:auto minmax(0,1fr);margin:0;gap:0}
#mhHostModal.amh-room-preview .amh-lobby-preview :is(dt,dd) {margin:0;padding:4px 0;border-top:1px solid var(--hover);font:13px/1.3 var(--font)}
#mhHostModal.amh-room-preview .amh-lobby-preview dt {color:var(--muted)}
#mhHostModal.amh-room-preview .amh-lobby-preview dd {text-align:end;overflow-wrap:anywhere;color:var(--ink)}
#mhHostModal.amh-room-preview .mhSettingContainer.disabled {opacity:1}

#mhHostModal.quizBuilderMode.amh-solo :is(.quizBuilderHidden,#mhModeSettings,#mhSwapModeButtonContainer,#mhHostSettingContainer > .tabContainer) {display:none!important}
#mhHostModal.quizBuilderMode.amh-solo .quizBuilderCentered {margin-inline-start:0}
#mhHostModal.quizBuilderMode.amh-solo .modal-dialog {width:min(960px,calc(100% - 24px))}
#mhHostModal.quizBuilderMode.amh-solo .amh-solo-sections {grid-column:1/-1}
#mhHostModal.quizBuilderMode.amh-solo .modal-footer #mhCreateButton {background:var(--accent);color:var(--on-accent);font-weight:700}

html.amh-in-room #footerMenuBar {display:none!important}
html:is(.amh-in-room,.amh-playing) #gameChatPage {height:100%;background:var(--paper,var(--amh-paint-lobby-191b22,#191b22))}
html:is(.amh-in-room,.amh-playing) #gameChatPage > .col-xs-9 {background:none}
#lobbyPage:not(.hidden,.hide,[hidden]) {
  display:grid;grid-template-columns:clamp(210px,20vw,320px) minmax(0,1fr);
  grid-template-rows:auto minmax(0,1fr) auto;gap:0;inset:0;width:100%;height:100%;overflow:hidden;background:var(--paper);
}
#lobbyPage > .topMenuBar {
  grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:6px;
  position:relative;width:100%;height:auto;min-height:46px;padding:6px 10px;background:var(--surface);border-bottom:1px solid var(--line)
}
#lobbyPage .topMenuBar :is(.topMenuBack,.topMenuButton,#lnSettingsButtonContainer,#lnSettingsButton,#lbStartButton,#lnModeRuleButton) {
  position:relative;inset:auto;float:none;transform:none;width:auto;height:auto;min-width:0;margin:0;
  background:var(--paper);color:var(--ink);border-radius:0;box-shadow:none;text-shadow:none
}
#lobbyPage .topMenuBar :is(.topMenuBack,#lnSettingsButton,#lbStartButton,#lnModeRuleButton) {padding:6px 12px;border:1px solid var(--line)}
#lobbyPage .topMenuBar :is(.topMenuBack,#lbStartButton) {background:var(--accent);color:var(--on-accent)}
#lobbyPage #lobbyRoomNameContainer {flex:1 1 100px;min-width:0;margin:0}
#lobbyPage .topMenuBar :is(.topMenuBack,.topMenuButton) > :is(div,h2,h3) {margin:0;transform:none;font:600 14px/1.4 var(--font)}
#lobbyPage .amh-joined-sidebar {grid-area:2/1/4/2;display:flex;flex-direction:column;gap:0;min-height:0;overflow:auto;padding:10px;background:var(--surface);border-right:1px solid var(--line)}
#lobbyPage .amh-joined-sidebar > h3 {margin:0;padding:8px 0;border-bottom:1px solid var(--line);font:bold 15px var(--font)}
#lobbyPage .amh-joined-sidebar dl {margin:6px 0 10px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;font:13px/1.35 var(--font)}
#lobbyPage .amh-joined-sidebar dt {color:var(--muted);font-weight:normal}
#lobbyPage .amh-joined-sidebar dd {margin:0;text-align:end;overflow-wrap:anywhere}
#lobbyPage .amh-joined-sidebar .amh-friends {flex:1 0 160px;position:relative;min-height:160px;display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--line)}
#lobbyPage .amh-friends .amh-dock {flex:1;min-height:0;height:auto}
#lobbyPage .amh-joined-sidebar > .amh-link:hover {background:var(--hover)}
#lobbyPage .amh-joined-sidebar .amh-arrow {margin-left:auto}
#lobbyPage #lobbyAvatarContainer {grid-area:2/2;position:relative;inset:auto;width:100%;height:100%;padding:12px;overflow:auto!important;min-height:0}
#lobbyPage .lobbyAvatarRow {display:contents}
#lobbyPage #lobbyAvatarContainer {display:flex;flex-direction:column}
#lobbyPage #lobbyAvatarContainer .lobbyAvatar {flex:none}
#lobbyPage.amh-sort-teams .lobbyAvatar {order:var(--amh-team-order,2147483647);flex:none}
#lobbyPage .lobbyAvatar {
  position:relative;inset:auto;width:100%;height:auto;min-height:62px;transform:none;margin:0 0 6px;padding:6px 8px;
  display:flex;align-items:center;flex-wrap:wrap;gap:5px 8px;text-align:start;background:var(--surface);border:1px solid var(--line)
}
#lobbyPage .lobbyAvatar :is(.lobbyAvatarNameContainer,.lobbyAvatarLevelContainer,.lobbyAvatarHostContainer,.lobbyAvatarImgContainer,.lobbyAvatarNameContainerInner,.lobbyAvatarSubTextContainer,.lobbyAvatarOptionContainer,.lobbyAvatarTextContainer,.lobbyAvatarHostSubTextContainer,.lobbyAvatarAnswerModeContainer,.lobbyAvatarTeamContainer,.lobbyAvatarCommandIcon) {
  position:relative;inset:auto;float:none;transform:none;width:auto;height:auto;min-width:0;margin:0;padding:0;
  opacity:1;box-shadow:none;border-radius:0;background:transparent;color:var(--ink);overflow:visible;text-shadow:none
}
#lobbyPage .lobbyAvatar .lobbyAvatarImgContainer {order:-3;flex:0 0 46px;width:46px;height:46px;overflow:hidden;background:var(--paper)}
#lobbyPage .lobbyAvatarImgContainerInner {width:100%;height:100%}
#lobbyPage .lobbyAvatarImgContainer > img {display:none}
#lobbyPage .lobbyAvatar .lobbyAvatarNameContainer {order:-2;flex:1 1 100px}
#lobbyPage .lobbyAvatar .lobbyAvatarLevelContainer {order:-1}
#lobbyPage .lobbyAvatar .lobbyAvatarNameContainerInner h2 {margin:0;transform:none;text-align:start;font:700 15px/1.35 var(--font)!important;overflow-wrap:anywhere}
#lobbyPage .lobbyAvatar :is(h3,.lobbyAvatarAnswerModeIcon,.lobbyAvatarTeamContainerIcon) {margin:0;transform:none;font:13px/1.3 var(--font);text-align:start}
#lobbyPage .lobbyAvatarLevelContainer h3::before {content:"Lv. ";color:var(--muted)}
#lobbyPage .lobbyAvatar .lobbyAvatarHostContainer {display:flex;align-items:center;gap:5px}
#lobbyPage .lobbyAvatar .lobbyAvatarHostSubTextContainer {color:var(--info)}
#lobbyPage .lobbyAvatar.lbReady {border-inline-start:3px solid var(--amh-paint-lobby-54816c,#54816c)}
#lobbyPage .lobbyAvatar:not(.lbReady) {border-inline-start:3px solid var(--line)}
#lobbyPage #lobbyAvatarContainer .lobbyAvatar.isSelf {
  order:-1;position:sticky;top:0;z-index:2;border-color:var(--accent);border-inline-start:3px solid var(--accent);
  background:color-mix(in srgb,var(--accent) 22%,var(--surface))
}
#lobbyPage .lobbyAvatar .playerCommandProfileIcon {display:none}
#lobbyPage .amh-player-profile {background:var(--paper);color:var(--ink);border:1px solid var(--line);padding:4px 8px;font:13px var(--font)}
#lobbyPage .lobbyAvatar > .lobbyAvatarHostOptions:not(.hide,.hidden,[hidden]) {
  display:flex;flex-wrap:wrap;align-items:center;gap:4px;position:static;float:none;transform:none;width:auto;max-width:100%;margin:0;padding:0
}
#lobbyPage .lobbyAvatar .lobbyAvatarHostOptions :is(.amh-host-command,.lobbyAvatarCommandIcon:has(.amh-host-action)) {
  position:static;transform:none;float:none;display:inline-flex;align-items:center;width:auto;height:auto;padding:0;margin:0;background:none
}
#lobbyPage .lobbyAvatar .lobbyAvatarHostOptions .amh-host-action {
  position:static;display:inline-grid;place-items:center;transform:none;float:none;box-sizing:border-box;
  width:auto;height:auto;margin:0;padding:4px 8px;border:1px solid var(--line);background:var(--paper);
  color:var(--ink);font:13px var(--font);cursor:pointer
}
#lobbyPage .lobbyAvatarHostOptions .amh-host-command::before {content:none}
#lobbyPage .lobbyAvatarHostOptions .amh-host-action:is(:hover,:focus-visible) {outline:1px solid currentColor;outline-offset:-1px}
#lobbyPage #lobbyCountContainerOuter {grid-area:3/2;position:relative;inset:auto;width:auto;max-height:48px;display:flex;flex-direction:row;align-items:center;gap:5px;background:var(--surface)}
#lobbyPage #lobbyCountContainer {display:flex;align-items:center;gap:5px;height:auto;width:auto}
#lobbyPage #lobbyShuffleTeamButton {position:relative;inset:auto;grid-column:2;width:fit-content;align-self:end;border-radius:0}
html:is(.amh-in-room,.amh-playing) #gameChatContainer {border-left:1px solid var(--amh-paint-lobby-727581,#727581);background:var(--amh-paint-lobby-262933,#262933);color:var(--amh-paint-lobby-f2f1ec,#f2f1ec);font:14px/1.4 Consolas,monospace}
html:is(.amh-in-room,.amh-playing):has(#amh-home[data-mode=white]) #gameChatContainer {background:var(--amh-paint-lobby-fffef8,#fffef8);color:var(--amh-paint-lobby-202222,#202222)}
html:is(.amh-in-room,.amh-playing) #gcChatMenu > div,html:is(.amh-in-room,.amh-playing) #gcChatMenu > div > * {transform:none;border-radius:0;color:inherit}
html:is(.amh-in-room,.amh-playing) #gcChatMenu > div {background:transparent;border-bottom:1px solid currentColor}
html:is(.amh-in-room,.amh-playing) #gcChatMenu > .selected {background:var(--amh-paint-lobby-435cae,#435cae);color:var(--amh-paint-lobby-ffffff,white)}
@media(max-width:850px){
  html:is(.amh-in-room,.amh-playing) #gameChatPage {overflow:auto}
  html:is(.amh-in-room,.amh-playing) #gameChatPage > .col-xs-9 {width:100%;height:max(440px,72dvh)}
  html:is(.amh-in-room,.amh-playing) #gameChatContainer {clear:both;width:100%;height:max(220px,28dvh)}
  #lobbyPage:not(.hidden,.hide,[hidden]) {grid-template-columns:minmax(125px,35%) minmax(0,1fr)}
  #lobbyPage .amh-joined-sidebar {padding:5px}
  #lobbyPage .amh-joined-sidebar dl {gap:4px;font-size:12px}
  #lobbyPage #lobbyAvatarContainer {padding:5px}
}
#lobbyPage .lobbyAvatarImgContainer > .amh-lobby-portrait.loaded {display:block;width:100%;height:100%;object-fit:cover;background:var(--paper)}
#playerProfileLayer .amh-profile-editor .ppStatsToggle {display:none!important}
#playerProfileLayer .amh-profile-editor .ppStatsRow:has(.amh-stat-actions) {height:auto;min-height:30px;overflow:visible}
#playerProfileLayer .amh-stat-actions {clear:both;position:relative;display:flex;gap:4px;padding:2px 0 6px}
#playerProfileLayer .amh-stat-actions button {background:var(--paper);border:1px solid var(--line);color:var(--ink);padding:3px 6px;font:12px var(--font)}
/* Use the same stationary rows wherever the shared social panel is mounted. */
.amh-friends #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry,.amqFriendPlusRow) {
  box-sizing:border-box;position:relative;inset:auto;display:block;width:100%!important;min-width:0;height:auto;
  margin:0!important;padding:0 76px 0 0;border:0;border-bottom:1px solid var(--hover);
  background:var(--paper)!important;color:var(--ink);box-shadow:none!important;overflow:hidden;
}
.amh-friends #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry,.amqFriendPlusRow),
.amh-friends #socialTab :is(.stPlayerName,.stPlayerNameContainer,.stPlayerStatusContainer,.socialTabFriendPlayerEntryPicture,.socialTabPlayerSocialStatusOuterCircle,.stPlayerName h3,.stPlayerName h4) {
  transform:none!important;translate:none!important;transition:none!important;border-radius:0!important;
}
.amh-friends #socialTab .stPlayerName {
  box-sizing:border-box;position:relative;float:none;inset:auto;width:100%;height:auto;min-height:34px;margin:0;
  padding:5px 0 5px 9px;background:transparent!important;border:0;clip-path:none;box-shadow:none!important
}
.amh-friends #socialTab .stPlayerName:has(.socialTabFriendPlayerEntryPicture) {min-height:46px;padding-left:51px}
.amh-friends #socialTab .stPlayerName::before,.amh-friends #socialTab .stPlayerName::after {content:none!important}
.amh-friends #socialTab :is(.stPlayerNameContainer,.stPlayerStatusContainer,.stPlayerName h3,.stPlayerName h4,.stPlayerStatus) {
  display:block;position:static;float:none;width:100%;height:auto;min-width:0;max-width:100%;margin:0;padding:0;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start;
}
.amh-friends #socialTab .stPlayerName :is(h3,h4) {font:600 15px/20px var(--font)!important}
.amh-friends #socialTab .stPlayerStatusContainer,.amh-friends #socialTab .stPlayerStatus {font:12px/16px var(--font)!important;color:var(--muted)}
.amh-friends #socialTab .socialTabFriendPlayerEntryPicture {left:8px;top:5px;width:36px;height:36px;overflow:hidden;background:var(--surface)}
.amh-friends #socialTab .socialTabPlayerSocialStatusOuterCircle {left:34px;top:31px;width:10px;height:10px;border-radius:0!important}
.amh-friends #socialTab .socialTabPlayerSocialStatusInnerCircle {inset:1px;width:8px;height:8px;border-radius:0!important}
.amh-friends #socialTab .amqFriendPlusRow {display:flex;align-items:center;padding:5px 70px 5px 8px;gap:8px}
.amh-roster-invite {display:none}
.amh-friend-join {display:none}
.amh-friends #socialTab .amh-friend-join {
  display:block;position:absolute;right:74px;top:50%;transform:translateY(-50%);z-index:2;
  padding:3px 6px;border:1px solid var(--line);border-radius:0;background:var(--accent);color:var(--on-accent);font:12px/1.3 var(--font)
}
.amh-friends #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry,.amqFriendPlusRow):has(> .amh-friend-join) {padding-inline-end:150px}
#lobbyPage.amh-multiplayer-room .amh-roster-invite {
  display:block;position:absolute;right:6px;top:50%;transform:translateY(-50%);z-index:3;min-width:62px;padding:4px;
  border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);font:12px/1.2 var(--font)
}
#lobbyPage.amh-multiplayer-room .amh-roster-invite:enabled:hover {background:var(--accent);color:var(--on-accent)}
#lobbyPage.amh-multiplayer-room .amh-roster-invite:disabled {color:var(--muted)}
#lobbyPage.amh-multiplayer-room #socialTab :has(> .amh-roster-invite) > .amh-roster-profile {display:none!important}
html.amh-in-room #questContainer:not(#amh-quests *),html.amh-in-room #qcStickOut,
#lobbyPage #lobbyCountContainerOuter {display:none!important}
#lobbyPage:not(.hidden,.hide,[hidden]) {grid-template-rows:auto minmax(0,1fr) auto}
#lobbyPage > .topMenuBar {box-sizing:border-box;inset:auto;margin:0;min-height:46px;height:auto;padding:6px 10px;gap:6px 8px}
#lobbyPage .topMenuBar :is(.topMenuBack,#lnSettingsButton,#lnModeRuleButton,#lbStartButton,.amh-chat-visibility) {
  box-sizing:border-box;min-height:32px;max-width:100%;margin:0;padding:5px 10px;border-radius:0;font:600 14px/20px var(--font)
}
#lobbyPage .topMenuBar :is(.topMenuBack,#lnSettingsButton,#lnModeRuleButton,#lbStartButton) :is(h1,h2,h3,h4,span:not(.fa,.glyphicon)) {margin:0;transform:none;font:inherit}
#lobbyPage .topMenuBar #lobbyRoomNameContainer :is(h5,h6) {margin:0;font:13px/16px var(--font)}
#lobbyPage .amh-chat-visibility {background:var(--paper);color:var(--ink);border:1px solid var(--line)}
.amh-chat-divider {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatPage:not(.hidden,.hide,[hidden]) {
  display:grid;grid-template-columns:minmax(0,1fr) 1px var(--amh-chat-width,25%);grid-template-rows:minmax(0,1fr);
  position:absolute;inset:0;box-sizing:border-box;width:100%;height:100%;margin:0;padding:0;overflow:hidden
}
html:is(.amh-in-room,.amh-playing) #gameChatPage::before,html:is(.amh-in-room,.amh-playing) #gameChatPage::after {content:none}
html:is(.amh-in-room,.amh-playing) #gameChatPage > :is(.col-xs-9,#gameChatContainer) {box-sizing:border-box;float:none;width:100%;min-width:0;min-height:0;height:100%;margin:0;padding:0}
html:is(.amh-in-room,.amh-playing) #gameChatPage > .col-xs-9 {grid-area:1/1;position:relative}
html:is(.amh-in-room,.amh-playing) #gameChatContainer {grid-area:1/3;border:0;background:var(--surface);color:var(--ink)}
html.amh-in-room #lobbyPage {position:absolute;margin:0;padding:0}
html:is(.amh-in-room,.amh-playing) .amh-chat-divider {display:block;position:relative;z-index:11;grid-area:1/2;background:var(--line,var(--amh-paint-lobby-747680,#747680));cursor:col-resize;touch-action:none}
html:is(.amh-in-room,.amh-playing) .amh-chat-divider::after {content:"";position:absolute;inset:0 -4px;cursor:inherit}
html:is(.amh-in-room,.amh-playing) .amh-chat-divider:is(:focus-visible,:hover) {background:var(--amh-paint-lobby-435cae,#435cae);outline:0}
html:is(.amh-in-room,.amh-playing) #gameChatPage.amh-chat-collapsed:not(.hidden,.hide,[hidden]) {grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
html:is(.amh-in-room,.amh-playing) .amh-chat-collapsed > :is(.amh-chat-divider,#gameChatContainer) {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu {width:100%;margin:0;background:var(--paper);border-bottom:1px solid var(--line)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > div {margin:0;box-shadow:none;font:600 13px/32px var(--font)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcInputContainer {
  box-sizing:border-box;position:relative;min-height:56px;height:auto;padding:7px;align-items:center;
  color:var(--ink);background:var(--paper);border-top:1px solid var(--line);border-radius:0;box-shadow:none
}
html:is(.amh-in-room,.amh-playing) #gcChatContent .gcInputContainer {display:flex;gap:6px}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcInputContainer > .textAreaContainer {
  flex:1 1 0;min-width:0;width:auto;height:42px;margin:0;padding:0;border:1px solid var(--line);border-radius:0;box-shadow:none;background:var(--surface)
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcInput {box-sizing:border-box;display:block;width:100%;height:100%;padding:5px 7px;resize:none;border:0;border-radius:0;background:transparent;color:var(--ink);font:13px/1.35 var(--font)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcEmojiPickerOuterContainer {position:relative;inset:auto;flex:none;width:30px;height:30px}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcEmojiPickerButton {display:grid;place-items:center;height:100%;width:100%;color:var(--ink);background:var(--surface);border:1px solid var(--line)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcEmojiPickerButton > i {font-size:16px;color:inherit}
.amh-team-chat-tab,html:is(.amh-in-room,.amh-playing) #gameChatContainer .amh-team-chat-source {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer[data-amh-channel=team] #gcMessageContainer > li:not(:has(.gcTeamMessageIcon:not(.hide,.hidden,[hidden]))),
html:is(.amh-in-room,.amh-playing) #gameChatContainer[data-amh-channel=game] #gcMessageContainer > li:has(.gcTeamMessageIcon:not(.hide,.hidden,[hidden])) {display:none}
@media(max-width:850px) {
  html:is(.amh-in-room,.amh-playing) #gameChatPage:not(.hidden,.hide,[hidden]) {grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,2fr) minmax(130px,1fr)}
  html:is(.amh-in-room,.amh-playing) #gameChatPage > #gameChatContainer {grid-area:2/1}
  html:is(.amh-in-room,.amh-playing) .amh-chat-divider {display:none}
}
#mhHostModal fieldset.amh-solo-content {min-width:0;margin:0;border:0}
html:is(.amh-active,.amh-in-room,.amh-browsing) .amh-friends .amh-dock {isolation:isolate}
html:is(.amh-active,.amh-in-room,.amh-browsing) .context-menu-list {z-index:1101!important}
html:is(.amh-active,.amh-in-room,.amh-browsing) #context-menu-layer {z-index:1100!important}
html:is(.amh-active,.amh-in-room,.amh-browsing) #playerProfileLayer {z-index:1100}
.amh-friends #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry)::before,
.amh-friends #socialTab :is(.socialTabPlayerEntry,.socialTabFriendPlayerEntry)::after {content:none!important}
.amh-friends #socialTab .stPlayerName .stPlayerStatus {font:12px/16px var(--font)!important}

.amh-setting-chip {display:inline-block;vertical-align:middle;max-width:100%;padding:1px 5px;background:var(--hover);color:var(--ink);font:600 12px/1.4 var(--font);font-variant-numeric:tabular-nums}
.amh-setting-chip + .amh-setting-chip {margin-inline-start:3px}
.amh-setting-chip[data-amh-mode] {background:var(--mode-fill,var(--amh-paint-lobby-405283,#405283));color:var(--amh-paint-lobby-ffffff,white)}
.amh-setting-chip[data-song-type=op] {background:var(--amh-paint-lobby-245849,#245849);color:var(--amh-paint-lobby-ffffff,white)}
.amh-setting-chip[data-song-type=ed] {background:var(--amh-paint-lobby-594173,#594173);color:var(--amh-paint-lobby-ffffff,white)}
.amh-setting-chip[data-song-type=in] {background:var(--amh-paint-lobby-765226,#765226);color:var(--amh-paint-lobby-ffffff,white)}
.amh-setting-chip[data-format=teams] {background:var(--amh-paint-lobby-335c6a,#335c6a);color:var(--amh-paint-lobby-ffffff,white)}
.amh-setting-chip[data-setting="Guess time"],.amh-setting-chip[data-setting="Playback"] {background:var(--amh-paint-lobby-455269,#455269);color:var(--amh-paint-lobby-ffffff,white)}
#lobbyPage .lobbyAvatar .lobbyAvatarNameContainer {display:flex;align-items:center;flex-wrap:wrap;gap:3px 8px}
#lobbyPage .lobbyAvatar .lobbyAvatarNameContainerInner {min-width:0;max-width:100%}
#lobbyPage .lobbyAvatar .lobbyAvatarHostSubTextContainer {flex:none;border:1px solid var(--line);padding:1px 5px;color:var(--info);background:var(--paper)}
#lobbyPage .lobbyAvatarHostSubTextContainer h3 {color:inherit;font:600 11px/1.4 var(--font)}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamContainer {display:flex;align-items:center;gap:4px;border:1px solid var(--line);padding:2px 5px;background:var(--paper)}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamContainer > :is(h3,.lobbyAvatarTeamContainerIcon) {width:auto;float:none;transform:none;padding:0;margin:0;text-align:start}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamSelector {inset:100% 0 auto auto;width:max-content;max-width:150px;background:var(--paper);border:1px solid var(--line);padding:3px}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamSelector:is(.show,:hover) {display:grid!important;grid-template-columns:repeat(4,24px)}
#lobbyPage .lobbyAvatarTeamSelectorNumber {padding:2px;margin:0;font:13px/1.5 var(--font);text-align:center;color:var(--ink)}
#lobbyPage .lobbyAvatarTeamSelectorNumber.active {background:var(--accent);color:var(--on-accent);text-shadow:none}

html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppHeaderText > .close {
  box-sizing:border-box;position:absolute;inset:4px 4px auto auto;float:none;margin:0;width:23px;height:23px;
  display:grid;place-items:center;opacity:1;border:1px solid currentColor;background-color:var(--accent);text-shadow:none;z-index:6
}
html:is(.amh-active,.amh-browsing,.amh-in-room) #playerProfileLayer .ppHeaderText .ppPlayerNameContainer {width:calc(100% - 31px)}

/* The sidebar keeps AMQ's tab state, lists, and actions on their original nodes. */
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu {
  box-sizing:border-box;display:flex;
  height:40px;width:100%;padding:0;overflow:visible;background:var(--surface);border-bottom:1px solid var(--line)
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(div,.amh-team-chat-tab:not([hidden])) {
  display:grid;place-items:center;flex:1 1 0;width:auto;height:100%;min-width:0;margin:0;padding:0 3px;float:none;
  border:0;border-inline-end:1px solid var(--line);background:transparent;color:var(--muted);cursor:pointer
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > div:last-child {border-inline-end:0}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu:not(.queueEnabled) > #gcQueueListButton {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(div,button):hover {background:var(--hover);color:var(--ink)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(.selected,.amh-team-chat-tab[aria-pressed=true]) {background:var(--tab);color:var(--tab-ink);box-shadow:inset 0 -2px var(--info)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer[data-amh-channel=team] #gcChatMenu > #gcGameChatButton {background:transparent;color:var(--muted);box-shadow:none}
html:is(.amh-in-room,.amh-playing) #gcChatMenu > .amh-team-chat-tab {font:600 13px/1.25 var(--font);border-radius:0}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(#gcGameChatButton,.amh-team-chat-tab:not([hidden])) {display:flex;flex-flow:row nowrap;align-items:center;justify-content:center;gap:4px;white-space:nowrap}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(#gcGameChatButton,.amh-team-chat-tab) > :first-child:not(.amh-channel-unread) {position:static;display:block;min-width:0;width:auto;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu .amh-channel-unread {position:static;flex:none;margin:0;padding:1px 4px;background:var(--amh-paint-lobby-e7bb65,#e7bb65);color:var(--amh-paint-lobby-211b11,#211b11);font:700 11px/14px var(--font);font-variant-numeric:tabular-nums}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatMenu > :is(#gcSpectateListButton,#gcQueueListButton) {box-sizing:border-box;flex:0 0 auto;min-width:40px;padding-inline:8px}
html:is(.amh-in-room,.amh-playing) #gcChatMenu :is(#gcSpectateListButton,#gcQueueListButton) h5 {font-size:0;gap:2px}
html:is(.amh-in-room,.amh-playing) #gcChatMenu :is(#gcSpectateListButton,#gcQueueListButton) h5::before {font:600 13px/1 var(--font)}
html:is(.amh-in-room,.amh-playing) #gcChatMenu #gcSpectateListButton h5::before {content:"S" / ""}
html:is(.amh-in-room,.amh-playing) #gcChatMenu #gcQueueListButton h5::before {content:"Q" / ""}
html:is(.amh-in-room,.amh-playing) #gcChatMenu h5 {display:flex;align-items:center;justify-content:center;gap:4px;width:auto;height:auto;margin:0;padding:0;text-align:center;font:600 13px/1.25 var(--font)}
html:is(.amh-in-room,.amh-playing) #gcChatMenu .gcTabCount {margin:0;padding:0 4px;background:var(--paper);color:var(--ink);opacity:1;font:12px/16px var(--font)}
html:is(.amh-in-room,.amh-playing) #gcContent {height:calc(100% - 40px);min-height:0;background:var(--paper)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(#gcMessageContainer,#gcSpectatorList,#gcQueueList) {padding:0;margin:0;list-style:none;background:var(--paper);color:var(--ink);scrollbar-color:var(--line) var(--paper)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(.gcList,#gcMessageContainer) > li {background:transparent;border-bottom:1px solid var(--hover);color:var(--ink);text-shadow:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcMessageContainer > li {padding:7px 12px;line-height:1.45;font-size:13px}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcList > li:hover {background:var(--surface)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(#gcMessageContainer,.gcList) > li.highlight {background:var(--tab);color:var(--tab-ink)}
html:is(.amh-in-room,.amh-playing) #gcMessageContainer .gcUserName:after {color:inherit}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(.gcSpectatorItem,.gcQueueItem) {height:auto;min-height:38px;display:flex;align-items:center;gap:8px;padding:5px 10px}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(.gcSpectatorItem,.gcQueueItem) > h3 {float:none;min-width:0;width:auto;margin:0;padding:0;overflow-wrap:anywhere;text-align:start;font:600 14px/1.4 var(--font)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcSpectatorItem {
  box-sizing:border-box;height:38px;gap:6px;padding:4px 8px
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcSpectatorItem > h3 {
  flex:1 1 0;max-width:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis
}
#gameChatContainer .gcSpectatorItem h3 > span {font-size:inherit!important;line-height:inherit!important}
#gameChatContainer .gcSpectatorIconContainer {
  flex:none;display:flex;align-items:center;justify-content:flex-end;gap:4px;width:auto!important;height:auto;margin:0;overflow:visible!important
}
#gameChatContainer .gcSpectatorIconContainer .playerCommandIcon {
  box-sizing:border-box;display:grid;place-items:center;width:27px;height:27px;margin:0;padding:0;
  border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);opacity:1
}
#gameChatContainer .gcSpectatorIconContainer .playerCommandIcon > i {position:static;transform:none;font-size:14px;line-height:1}
#gameChatContainer .gcSpectatorIconContainer .playerCommandIcon.disabled {opacity:.45;pointer-events:none}
#gameChatContainer .gcSpectatorIconContainer .playerCommandIcon:not(.disabled):hover {background:var(--tab)}
#gameChatContainer .gcSpectatorIconContainer > [class*="ps__scrollbar"] {display:none!important}
#gameChatContainer .gcSpectatorHostIcon {position:static;z-index:auto;transform:none;height:auto;padding:1px 4px;background:var(--tab);color:var(--tab-ink)}
#gameChatContainer .gcSpectatorHostIcon > div {transform:none;height:auto;opacity:1}
html:is(.amh-in-room,.amh-playing) #gcQueueList .gcQueueItem::before {position:static;min-width:2ch;color:var(--muted);font:12px var(--font)}
html:is(.amh-in-room,.amh-playing) #gcSpectatorList:not(:has(.gcSpectatorItem))::before,
html:is(.amh-in-room,.amh-playing) #gcQueueList:not(:has(.gcQueueItem))::after {display:block;padding:16px 12px;color:var(--muted);font:13px/1.45 var(--font)}
html:is(.amh-in-room,.amh-playing) #gcSpectatorList:not(:has(.gcSpectatorItem))::before {content:"No spectators yet"}
html:is(.amh-in-room,.amh-playing) #gcQueueList:not(:has(.gcQueueItem))::after {content:"Queue is empty"}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(#gcSpectatorListContent,#gcQueueListContent) > .gcInputContainer {
  box-sizing:border-box;margin:0;width:100%;height:48px;min-height:48px;padding:7px 9px;
  background:var(--surface);color:var(--ink);border:0;border-top:1px solid var(--line);text-align:center;cursor:pointer
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(#gcSpectatorList,#gcQueueList) {height:calc(100% - 48px)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcActionButton {position:relative;display:grid;place-items:center;width:100%;height:32px;margin:0;padding:0 5px;border:1px solid var(--line);border-radius:0;background:var(--accent);color:var(--on-accent);font:600 13px var(--font);box-shadow:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer :is(.gcInputContainer.disabled .gcActionButton,.gcActionButton.disabled) {opacity:.55;cursor:default}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .gcActionButton :is(h1,h2,h3,h4,span) {position:static;transform:none;margin:0;font:inherit;color:inherit}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcQueueActionButtonText {position:static;transform:none;margin:0}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatContent .gcInputContainer {background:var(--surface);gap:8px}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcChatContent .textAreaContainer {background:var(--paper)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .textAreaContainer:focus-within {border-color:var(--info)}
html:is(.amh-in-room,.amh-playing) #gcPinnedMessageContainer {background:var(--surface);color:var(--ink);border-bottom:1px solid var(--line);box-shadow:none;clip-path:none}
html:is(.amh-in-room,.amh-playing) #gcPinnedMessageHeader:before {content:none}

#gcEmojiPickerContainer {box-sizing:border-box;left:auto;right:0;width:min(390px,calc(100vw - 16px));height:min(330px,48dvh);
  padding:0;border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);box-shadow:2px 2px var(--shadow)}
#gcEmojiPickerContainer::before {content:none}
#gcEmojiPickerContainer .emojiPickerContainerInner {box-sizing:border-box;padding:0 10px 6px 0}
#gcEmojiPickerContainer .emojiPickerHeader {margin:0;padding:6px 9px;border-bottom:1px solid var(--line);background:var(--surface);color:var(--ink);text-align:start;font:600 13px/1.35 var(--font)}
#gcEmojiPickerContainer .emojiPickerEmoteContainer {display:grid;grid-template-columns:repeat(auto-fill,minmax(32px,1fr));gap:3px;padding:6px}
#gcEmojiPickerContainer .emojiPickerEmoteContainer > .amqEmoji {box-sizing:border-box;display:block;justify-self:center;width:32px;height:32px;object-fit:contain;margin:0;padding:2px;border-radius:0}
#gcEmojiPickerContainer .amqEmoji:is(:hover,:focus-visible) {outline:1px solid var(--info);background:var(--hover)}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcEmojiPickerOuterContainer {position:static}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcEmojiPickerContainer {inset:auto 6px calc(100% + 3px) auto;transform:none;width:min(390px,calc(100% - 12px))}
html:is(.amh-in-room,.amh-playing) #gcEmojiLockInContainer {left:auto;right:7px;top:50%;transform:translateY(-50%);border-radius:0}

#lobbyPage {--lobby-inset:10px;--lobby-player-inset:12px}
#lobbyPage > .topMenuBar,#lobbyPage .amh-joined-sidebar {padding-inline:var(--lobby-inset)}
#lobbyPage #lobbyAvatarContainer {padding-inline:var(--lobby-player-inset)}
#lobbyPage > .topMenuBar {justify-content:flex-end;padding-inline-end:calc(var(--lobby-player-inset) + var(--lobby-scroll-gutter,0px))}
#lobbyPage > .topMenuBar::before,#lobbyPage > .topMenuBar::after {content:none}
#lobbyPage > .topMenuBar > #lobbyShuffleTeamButton {
  order:1;position:static;align-self:center;inset:auto;width:auto;height:32px;margin:0;padding:0;z-index:auto;
  border:1px solid var(--line);border-radius:0;box-shadow:none;transform:none;background:var(--paper);color:var(--ink);cursor:pointer
}
#lobbyPage #lobbyShuffleTeamButton :not(.amh-shuffle-label) {position:static;inset:auto;width:auto;padding:0;margin:0;transform:none;color:inherit;background:none;font-size:0}
#lobbyPage #lobbyShuffleTeamButton::before,#lobbyPage #lobbyShuffleTeamButton::after,#lobbyPage #lobbyShuffleTeamButton :not(.amh-shuffle-label)::before {content:none}
#lobbyPage #lobbyShuffleTeamButton .amh-shuffle-label {display:grid;place-items:center;height:30px;padding:0 9px;font:600 14px/20px var(--font);color:var(--ink)}
#lobbyPage #lobbyShuffleTeamButton:hover {background:var(--hover)}
#lobbyPage > .topMenuBar > :is(#lnModeRuleButton,:has(#lnModeRuleButton)) {order:2}
#lobbyPage > .topMenuBar > :is(#lbStartButton,:has(#lbStartButton)) {order:3}
#lobbyPage > .topMenuBar > :is(#lnSettingsButton,#lnSettingsButtonContainer,:has(#lnSettingsButton)) {order:4}
#lobbyPage > .topMenuBar > .amh-chat-visibility {order:5}
#lobbyPage .topMenuBar > .topMenuBack {margin-inline-start:0}
#lobbyPage .topMenuBar #lnModeRuleButton {display:inline-flex;align-items:center;justify-content:center;font:600 14px/20px var(--font);background:var(--paper)}
#lobbyPage .topMenuBar #lnModeRuleButton :not(.fa,.glyphicon) {position:static;float:none;transform:none;margin:0;padding:0;font:inherit!important}
#lobbyPage .topMenuBar #lobbyRoomNameContainer {float:none;display:flex;gap:0 4px;align-items:baseline;min-width:0;margin:0;white-space:nowrap}
#lobbyPage #lobbyRoomNameContainer > * {float:none;clear:none;width:auto;margin:0}
#lobbyPage #lobbyRoomNameContainer > :is(#lobbyRoomName,:has(#lobbyRoomName)) {order:-2;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--ink);font-weight:700}
#lobbyPage #lobbyRoomNameContainer::before {content:"–";order:-1;color:var(--muted)}
#lobbyPage #lobbyRoomId {margin-inline-start:0;opacity:1;color:var(--muted)}
@media(max-width:850px) {#lobbyPage {--lobby-inset:5px;--lobby-player-inset:5px}}

:is(#amh-home,#roomBrowserPage,#lobbyPage) .amh-search-empty[hidden] {display:none!important}
#lobbyPage .amh-friends .amh-dock {position:relative}
#lobbyPage .amh-friends .amh-dock > #socialTab {position:absolute!important;inset:0!important}
#lobbyPage #socailTabFooter {padding:0;gap:0;height:36px;border-bottom:0;background:var(--surface)}
#lobbyPage #socialTabContainer {bottom:36px!important;height:calc(100% - 36px)!important}
#lobbyPage .lobbyAvatar .lobbyAvatarNameContainer > .lobbyAvatarLevelContainer {order:0;flex:none;white-space:nowrap;color:var(--muted)}
#lobbyPage .lobbyAvatar .lobbyAvatarHostContainer:empty {display:none}
#lobbyPage .lobbyAvatar > .lobbyAvatarTeamContainer {
  box-sizing:border-box;align-self:stretch;align-items:center;justify-content:center;order:10;min-width:44px;
  margin:-6px -8px -6px 0;padding:4px 8px;border:0;border-left:1px solid var(--line);background:var(--team-bg,var(--surface))
}
#lobbyPage .lobbyAvatar > .lobbyAvatarTeamContainer[role=button] {cursor:pointer}
#lobbyPage .lobbyAvatar > .lobbyAvatarTeamContainer[aria-expanded=true] {box-shadow:inset 0 -3px var(--info)}
#lobbyPage .lobbyAvatar > .lobbyAvatarTeamContainer h3 {font:700 14px/1.2 var(--font)!important;transform:none}
#lobbyPage .lobbyAvatar > .lobbyAvatarTeamContainer h3[data-team] {color:var(--amh-paint-lobby-ffffff,white)}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamContainerIcon {display:none!important}
#lobbyPage .lobbyAvatar .lobbyAvatarTeamSelector:not(:popover-open) {display:none!important}
#lobbyPage .lobbyAvatar .amh-team-menu:popover-open {
  display:grid!important;grid-template-columns:repeat(4,32px);gap:3px;position:fixed;inset:auto;
  margin:0;padding:4px;border:1px solid var(--line);background:var(--paper);color:var(--ink);width:max-content;max-width:100vw
}
#lobbyPage .amh-team-menu [data-team] {background:var(--team-fill);color:var(--amh-paint-lobby-ffffff,white);text-align:center;cursor:pointer}
#lobbyPage .amh-team-menu .active {outline:1px solid currentColor;outline-offset:-2px}
#lobbyPage .amh-team-menu .disabled {opacity:.5;cursor:default}

/* Use the same single-row minimum as the measured room finder toolbar. */
:is(#roomBrowserPage.amh-finder,#lobbyPage) > .topMenuBar {box-sizing:border-box;min-height:61px}
#lobbyPage > .topMenuBar {padding-block:0;row-gap:0}
#lobbyPage > .topMenuBar :is(#lnModeRuleButton,#lnSettingsButton,.amh-chat-visibility,#lobbyShuffleTeamButton) {
  box-sizing:border-box;align-self:center;height:34px;min-height:34px;margin-block:0;padding-block:0;
  align-items:center;justify-content:center
}
:is(#roomBrowserPage.amh-finder,#gameChatPage #lobbyPage) > .topMenuBar > .topMenuBack {
  display:grid;place-items:stretch;box-sizing:border-box;flex:0 0 58px;width:58px;height:34px;padding:0
}
:is(#roomBrowserPage.amh-finder,#gameChatPage #lobbyPage) > .topMenuBar > .topMenuBack > :first-child {
  display:grid;place-items:center;box-sizing:border-box;width:100%;height:100%;padding:0;margin:0;transform:none
}
#lobbyPage > .topMenuBar > #lobbyShuffleTeamButton:not(.hidden,.hide,[hidden]) {display:grid;place-items:center;height:34px;line-height:1;text-align:center}
#lobbyPage #lobbyShuffleTeamButton :is(.amh-shuffle-label,[role=button]) {box-sizing:border-box;position:static;float:none;display:grid;place-items:center;width:100%;height:100%;margin:0;transform:none;text-align:center}
#lobbyPage #lobbyShuffleTeamButton:not(.hide) .fa:not(:has(.amh-shuffle-label)) {display:none}
#lobbyPage > .topMenuBar > :is(#lbStartButton,#lbDuoButton,#lbRankedButtonButton) {
  position:relative;inset:auto;transform:none;order:6;align-self:stretch;box-sizing:border-box;min-width:90px;
  height:auto;min-height:50px;width:auto;margin:0;padding:0 12px;border:0;border-inline:1px solid var(--line);
  background:var(--accent);color:var(--on-accent);border-radius:0;box-shadow:none;text-align:center;font:700 18px/1.15 var(--font)
}
#lobbyPage > .topMenuBar > :is(#lbStartButton,#lbRankedButtonButton):not(.hidden,.hide,[hidden]) {display:grid;align-content:center;justify-items:center}
#lobbyPage > .topMenuBar {--lobby-primary-width:90px}
#lobbyPage > .topMenuBar > #lbStartButton {width:var(--lobby-primary-width);flex:none}
#lobbyPage > .topMenuBar > #lbDuoButton:not(.hidden,.hide,[hidden]) {display:grid;grid-template-columns:repeat(2,var(--lobby-primary-width));flex:none;border:0;padding:0}
#lobbyPage .topMenuBar #lbDuoButton > :is(#lbDuoStart,#lbDuoJoin) {display:grid;place-items:center;float:none;position:static;inset:auto;transform:none;
  box-sizing:border-box;width:100%;height:100%;margin:0;padding:0 8px;border:0;border-inline:1px solid var(--line);background:var(--accent);color:var(--on-accent)}
#lobbyPage .topMenuBar #lbDuoButton > #lbDuoJoin {border-left:1px solid var(--line)}
#lobbyPage .topMenuBar :is(#lbStartButton,#lbDuoButton,#lbRankedButtonButton) :is(h1,h2,h3,div:not(#lbDuoStart,#lbDuoJoin)) {
  position:static;inset:auto;transform:none!important;margin:0;padding:0;width:auto;height:auto;background:transparent;text-shadow:none;font:inherit!important
}
#lobbyPage .topMenuBar #lbDuoButton :is(#lbDuoStart,#lbDuoJoin).disabled,#lobbyPage .topMenuBar #lbStartButton.disabled {background:var(--hover);color:var(--muted);cursor:not-allowed}
#lobbyPage .topMenuBar #lbStartButton.highlight::before {content:none}
#mhHostModal .modal-footer #mhInviteLinkButton {box-sizing:border-box;width:max-content;min-width:max-content;max-width:100%;flex:0 0 auto;white-space:nowrap;float:none}
@media(max-width:850px) {#lobbyPage > .topMenuBar {--lobby-primary-width:68px;gap:3px 5px}#lobbyPage > .topMenuBar > :is(#lbStartButton,#lbDuoButton,#lbRankedButtonButton) {min-width:68px}}
.amh-friends .amh-roster-scroll {position:absolute;right:0;z-index:4;width:12px;box-sizing:border-box;background:var(--paper);border:0;touch-action:none}
.amh-friends .amh-roster-scroll > span {position:absolute;inset-inline:2px;background:var(--line);border-radius:0}
.amh-friends .amh-roster-scroll:focus-visible > span,.amh-friends .amh-roster-scroll:hover > span {background:var(--accent)}
.amh-friends #socialTab :is(#friendlist,#allUserList) {width:calc(100% - 12px)!important;scrollbar-width:none!important;scrollbar-gutter:auto!important}
.amh-friends #socialTab :is(#friendlist,#allUserList)::-webkit-scrollbar {display:none}
.amh-friends #socialTab :is(#friendlist,#allUserList) > :is(.ps__rail-y,.ps__scrollbar-y-rail) {display:none!important}
#roomBrowserPage #rbFilterContainer #rbGameCounter {
  box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;
  height:35px;min-height:35px;width:11ch;flex-basis:11ch;padding:0 4px;border:1px solid var(--line);background:var(--paper);color:var(--ink);line-height:15px
}
.amh-friends #friendlist .amh-presence-list {display:flex;flex-direction:column}
.amh-friends #friendlist [data-amh-presence] {flex:none}
.amh-friends #friendlist [data-amh-presence=online] {order:1}
.amh-friends #friendlist [data-amh-presence=away] {order:2}
.amh-friends #friendlist [data-amh-presence=offline] {order:3}
.amh-friends #friendlist:has(> .amqFriendPlusSection):not(.hide,.hidden,[hidden]) {display:flex;flex-direction:column}
.amh-friends #friendlist .amqFriendPlusSection {display:contents}
.amh-friends #friendlist .amqFriendPlusSection:not(.is-collapsed) > .amqFriendPlusList,
.amh-friends #friendlist[data-amh-searching] .amqFriendPlusSection > .amqFriendPlusList {display:contents}
.amh-friends #friendlist:not([data-amh-searching]) .amqFriendPlusSection.is-collapsed > .amqFriendPlusList {display:none}
#playerProfileLayer .amh-editor-stats {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;container-type:inline-size}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsRow {
  box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:start;align-items:baseline;
  gap:5px 8px;padding:7px 9px;min-width:0;margin:0;height:auto;border:1px solid var(--line);background:var(--surface)
}
#playerProfileLayer .amh-profile-editor .amh-editor-stats :is(.ppStatsNameContainer,.ppStatsValueContainer) {
  box-sizing:border-box;float:none;position:relative;inset:auto;transform:none;width:auto;max-width:100%;min-width:0;
  min-height:0;height:auto;margin:0;padding:0;border:0;background:transparent;box-shadow:none;overflow-wrap:anywhere
}
#playerProfileLayer .amh-profile-editor .amh-editor-stats :is(.ppStatsName,.ppStatsValue,.ppStatsHider > div) {margin:0;transform:none;text-shadow:none;font:13px/1.4 var(--font)}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsNameContainer {font-weight:700;color:var(--ink)}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsValueContainer {color:var(--muted)}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsHider {display:none}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsHider.active {
  display:block;position:absolute;inset:0;transform:none;transition:none;height:100%;width:100%;margin:0;background:var(--surface);
  color:var(--muted);text-align:right
}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsValueContainer:has(.ppStatsHider.active) {min-width:8ch;min-height:1.4em}
#playerProfileLayer .amh-profile-editor .amh-editor-stats .ppStatsValueContainer:has(.ppStatsHider.active) .ppStatsValue {visibility:hidden}
#playerProfileLayer .amh-editor-stats .amh-stat-actions {grid-column:1/-1;padding:0;gap:5px}
#playerProfileLayer .amh-editor-stats .amh-stat-actions button {min-height:25px;padding:2px 8px;border-radius:0}
#playerProfileLayer .amh-stat-actions button[data-visibility=show] {background:var(--amh-paint-lobby-285846,#285846);color:var(--amh-paint-lobby-ffffff,white);border-color:var(--amh-paint-lobby-52876d,#52876d)}
#playerProfileLayer .amh-stat-actions button[data-visibility=hide] {background:var(--amh-paint-lobby-783b45,#783b45);color:var(--amh-paint-lobby-ffffff,white);border-color:var(--amh-paint-lobby-a5616a,#a5616a)}
@media(max-width:580px){#playerProfileLayer .amh-editor-stats {grid-template-columns:minmax(0,1fr)}}

/* The native result scroller remains the owner of AMQ's virtualized anime rows. */
html:is(.amh-library-active,.amh-builder-active) :is(#footerMenuBar,#chatContainer.amh-chat-dock,#questContainer,#qcStickOut,#amh-quests) {display:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library:not(.hidden,.hide,[hidden]) {
  display:flex; flex-direction:column; width:100%; height:100dvh; max-height:100dvh; overflow:hidden; background:var(--paper)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library > .expandLibraryBodyContainer {height:auto;flex:1;min-height:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .topMenuBar {flex:none;background:var(--surface);border-bottom:1px solid var(--line);box-shadow:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .topMenuBack {background:var(--accent);color:var(--on-accent);transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .topMenuBack :is(div,span) {transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.topMenuBack,.elFilterViewOption,#elCustomListNameInputLabel)::before {content:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(#elFlexContainer,.amh-builder-layout) {
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr) minmax(0,.95fr);
  grid-template-rows:auto minmax(0,1fr);grid-template-areas:"tools tools tools" "anime songs lists";
  gap:8px;align-items:stretch;justify-content:stretch;box-sizing:border-box;height:100%;min-height:0;
  max-width:none;margin:0;padding:8px;overflow:hidden
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elMainContainer {display:contents}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elEntryContainer,.amh-lib-songs,#elCustomListContainer,.elFilterContainer) {
  box-sizing:border-box;min-width:0;min-height:0;box-shadow:none;border:1px solid var(--line);background:var(--surface)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterContainer {
  grid-area:tools;display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;margin:0;padding:6px 8px;
  max-height:36dvh;overflow:auto;text-align:left;scrollbar-width:thin
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterHeader {order:-5;background:transparent;color:var(--ink);padding:0 6px 0 0;font:700 16px/1.25 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterViewContainer {order:-4;width:auto;display:flex;gap:3px;background:transparent;min-height:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterSearchContainer {order:-3;flex:1 1 215px;min-width:0;border:1px solid var(--line);height:29px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterSearchInput {width:0;min-width:0;flex:1;font:13px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterMainContainer {display:contents}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterSearchTargetDropdown {font:13px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elFilterViewOption,.amh-lib-filter-toggle,.amh-lib-export,.amh-lib-tabs button,#elExpandButton,#elExpandFaqButton) {
  display:inline-flex;align-items:center;justify-content:center;min-height:28px;min-width:0;padding:3px 8px;float:none;
  background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;font:600 12px/1.25 var(--font);cursor:pointer
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elFilterViewOption.selected,.elFilterOptionButton.selected,.amh-lib-tabs [aria-pressed=true],.amh-lib-filter-toggle[aria-expanded=true],.elCustomListModeOption.selected) {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elExpandButtonContainer {position:static;transform:none;width:auto;height:auto;padding:0;display:flex;align-items:center;gap:4px;order:-1}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elExpandButtonContainer > * {position:static;transform:none;width:auto;box-shadow:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elExpandButtonContainer :is(div,p) {transform:none;margin:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elExpandUploadCount {font:12px var(--font);background:var(--paper);color:var(--muted);padding:3px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-toggle {order:-2}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterOptionExpandLine {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterOptionExpandContainer:not(.open) {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterContainer .elFlexContainer {margin:0;gap:6px 12px;padding:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterOptionExpandContainer.open {max-height:none;padding:6px 0;border-top:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFlexColumn {gap:3px;min-width:0;font:600 12px/1.3 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFlexRow {justify-content:flex-start;align-items:center;gap:4px;margin:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterOptionButton {padding:3px 7px;font:12px/1.2 var(--font);border-radius:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterVintageContainer :is(.slider-handle,.slider-selection) {border-radius:0;background:var(--accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterVintageContainer .slider-track {background:var(--hover);border-radius:0;box-shadow:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainer {grid-area:anime;display:flex;justify-content:flex-start;margin:0;overflow:hidden;position:relative}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-songs {grid-area:songs;display:flex;flex-direction:column;overflow:hidden}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-caption,#elCustomListHeaderContainer) {
  flex:none;display:flex;align-items:center;gap:6px;min-height:36px;margin:0;padding:6px 10px;
  box-sizing:border-box;background:var(--paper);color:var(--ink);border-bottom:1px solid var(--line);font:700 14px/1.35 var(--font)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elEntryContainerInner,.amh-lib-detail,.amh-lib-feed,#elCustomListMainerContainer) {
  flex:1;min-height:0;max-height:none;height:auto;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;
  box-sizing:border-box;width:calc(100% - 12px);margin-inline-end:12px;padding:0;mask:none
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elEntryContainerInner,.amh-lib-detail,.amh-lib-feed,#elCustomListMainerContainer)::-webkit-scrollbar {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-songs,#elCustomListContainer) {position:relative}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-scroll {position:absolute;right:0;z-index:2;width:12px;background:var(--paper);border:0;touch-action:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-scroll > span {position:absolute;inset-inline:2px;background:var(--line);border-radius:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-scroll:is(:focus-visible,:hover) > span {background:var(--accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elAnimeEntry {margin:0;background:transparent;box-shadow:none;border:0;border-bottom:1px solid var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elAnimeEntryHeader[aria-pressed=true],:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-feed [aria-pressed=true] {background:var(--tab);color:var(--tab-ink);box-shadow:inset 3px 0 var(--accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner .elAnimeEntryInfoContainer {display:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elAnimeEntryInfoContainer.open {max-height:none!important;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntry {box-shadow:none;background:var(--surface);border-bottom:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryTypeContainerOuter {width:76px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryMainInfoContainer {left:76px;width:calc(100% - 76px)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryTypeContainer {width:100%;background:var(--paper);border-right:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryTypeContainer::before {content:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryTypeText {font:700 13px/1.3 var(--font);padding:4px 0;margin:0 5px;color:var(--info)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elSongInfoContainer,.elSongEntryHeader,.elAnimeEntryExtraInfo,.elSamplePlayerController,.elNameEntry,.elGenreTag) {background-color:var(--surface);color:var(--ink);box-shadow:none;border-radius:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongInfoContainer.open {max-height:none;overflow:visible;border-color:var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryHeader:hover {background:var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-empty {margin:0;padding:12px;color:var(--muted);font:13px/1.5 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-tabs,:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-feed {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-lib-feed-mode .amh-lib-feed {display:block}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-lib-feed-mode .elEntryContainerInner {position:absolute;visibility:hidden;pointer-events:none;inset:36px 0 0;height:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-feed button {display:block;width:100%;padding:9px;text-align:left;font:600 13px var(--font);border:0;border-bottom:1px solid var(--hover);background:var(--surface);color:var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListContainerOuter {grid-area:lists;min-height:0;align-items:stretch}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListContainer {width:100%;max-height:none;overflow:hidden}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListHeaderContainer {flex-flow:row wrap}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListHeader {padding:0;margin:0 auto 0 0;font:inherit}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListImportButton {position:static;color:var(--ink);font-size:16px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-export[hidden],#amqCustomListExportButton) {display:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry {display:flex;align-items:center;gap:5px;margin:0;padding:6px 7px;border:0;border-bottom:1px solid var(--hover);background:var(--surface);box-shadow:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry:hover {background:var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elCustomListEntryListInfo,.elCustomListEntrySongInfo,.elCustomListEntryAnimeInfo) {flex:1;min-width:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elCustomListEntryListName,.elCustomListAnimeName,.elCustomListSongName) {font:700 14px/1.3 var(--font);height:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elCustomListEntryIcon,.elCustomListEntryOptionContainer) {position:static;transform:none;opacity:1;height:auto;flex:none;background:transparent}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntryOption {height:26px;width:26px;font-size:14px;border:1px solid var(--line);background:var(--paper)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListListSettingContainer {align-items:stretch;gap:6px;padding:7px;border-bottom:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(#elCustomListNameInputLabel,.elCustomListSettingLabel) {font:600 12px/1.4 var(--font);padding:4px;margin:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListNameInput {min-width:0;flex:1;font:13px var(--font);border:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListModeOption {transform:none;margin:0;padding:4px;border:1px solid var(--line);font:12px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListFooterButton > div {flex:1;padding:7px;border:0;border-top:1px solid var(--line);background:var(--paper);color:var(--ink);font:600 13px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListFooterButton > div:hover {background:var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSamplePlayerController {z-index:3;border:1px solid var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton) {
  display:inline-grid;place-items:center;box-sizing:border-box;width:23px;height:23px;border:1px solid var(--line);background:var(--paper);
  border-radius:0;color:var(--ink);font-size:15px;line-height:1;opacity:1
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongLikeStateContainer {border-radius:0;transform:none;background:var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongLikeStateContainer.liked {background:var(--amh-paint-song-library-285846,#285846);color:var(--amh-paint-song-library-ffffff,white)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongLikeStateContainer.disliked {background:var(--amh-paint-song-library-773d46,#773d46);color:var(--amh-paint-song-library-ffffff,white)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongExpandSubmitButton {border:1px solid var(--line);border-radius:0;background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elQuestionFilter {width:min(100%,360px);margin:4px auto;transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongEntryNoUploadDisplay {transform:none;background:var(--amh-paint-song-library-855b25,#855b25)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [hidden] {display:none!important}
@media(max-width:760px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(#elFlexContainer,.amh-builder-layout) {grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);grid-template-areas:"tools" "tabs" "panel";padding:4px;gap:4px}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-tabs {grid-area:tabs;display:flex;gap:3px}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-tabs button {flex:1}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elEntryContainer,.amh-lib-songs,#elCustomListContainerOuter) {grid-area:panel}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library:not([data-library-panel=anime]) .elEntryContainer,
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library:not([data-library-panel=songs]) .amh-lib-songs,
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library:not([data-library-panel=lists]) #elCustomListContainerOuter {visibility:hidden;pointer-events:none}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListContainerOuter {width:auto}
}
@media(min-width:761px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(#elFlexContainer,.amh-builder-layout) {grid-template-columns:minmax(0,1.48fr) minmax(0,1.12fr) minmax(0,1fr)}
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.topRightBackButton,.topMenuBack) {display:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterContainer {display:grid;grid-template-columns:minmax(0,1fr);gap:6px;padding:7px 10px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar {display:flex;flex-wrap:wrap;align-items:center;gap:6px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterViewContainer {height:auto;align-items:center;flex-wrap:wrap;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterViewOption {min-height:32px;box-sizing:border-box}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterSearchContainer {flex:1 1 220px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .amh-lib-filter-toggle {flex:0 0 32px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar #elExpandButtonContainer {order:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar > * {order:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterHeader {padding:0;margin:0;background:transparent;color:var(--ink);font:700 16px/1.25 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-back {border:1px solid var(--line);background:var(--accent);color:var(--on-accent);font:700 13px var(--font);padding:0 14px;height:32px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar :is(.elFilterSearchContainer,.amh-lib-filter-toggle) {height:32px;box-sizing:border-box}
@media(max-width:760px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar {display:grid;grid-template-columns:auto minmax(0,1fr) auto auto}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterViewContainer {grid-column:2/-1;gap:2px}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterViewOption {padding-inline:4px}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterSearchContainer {grid-column:1/3}
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .amh-lib-filter-toggle {width:32px}
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterViewOption:not(.clickAble,.selected)[data-i18n$=".views"] {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filters {border-top:1px solid var(--line);padding-top:6px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-source {display:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filters:has(.amh-lib-filter-groups) {
  padding:8px 0 0
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-groups {
  display:flex;flex-wrap:wrap;align-items:start;gap:10px 18px
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-filter-group,.amh-lib-filter-vintage) {
  min-width:0;max-width:100%;margin:0;padding:0;border:0
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filters legend {
  width:auto;margin:0 0 5px;padding:0;border:0;color:var(--ink);font:700 12px/1.25 var(--font)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-options {display:flex;flex-wrap:wrap;align-items:center;gap:3px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-options .elFilterOptionButton {
  width:auto;float:none;margin:0;padding:4px 6px;box-shadow:none;white-space:nowrap
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-vintage {
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:12px;
  width:min(100%,448px);margin-top:12px
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-end {display:grid;grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr);gap:4px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-end span {grid-column:1/-1;color:var(--muted);font:12px/1.25 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-end :is(input,select) {
  min-width:0;width:100%;height:30px;box-sizing:border-box;padding:3px 6px;border:1px solid var(--line);
  border-radius:0;background:var(--paper);color:var(--ink);font:13px var(--font)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-vintage .amh-solo-range {grid-column:1/-1}
@media(max-width:480px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-end {grid-template-columns:minmax(0,1fr)}
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filters .elFilterOptionExpandContainer:not(.hide,.hidden) {display:flex;max-height:none;padding:0;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filters .elFlexContainer {align-items:start;margin:4px 0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner > :is(.elAnimeEntry,.elAnimeEntryDummy) {box-sizing:border-box;height:76px;margin:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner .elAnimeEntryHeader {
  box-sizing:border-box;display:grid;grid-template-rows:minmax(0,1fr) 18px;row-gap:3px;padding:6px 8px;height:100%
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner .elAnimeEntryNameContainer {
  position:static;display:flex;align-items:flex-start;gap:7px;inset:auto;width:100%;height:auto;min-width:0;padding:0
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner :is(.elAnimeEntryName,.elAnimeEntryNameInner) {
  position:static;min-width:0;width:auto;max-width:100%;height:auto;font:700 14px/18px var(--font)!important;
  white-space:normal;overflow-wrap:anywhere;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elAnimeEntryAddCustomListContianer {flex:none;margin:0 0 0 auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elEntryContainerInner .elAnimeEntryHeader:has(.amh-lib-meta) :is(.elAnimeEntryCategory,.elAnimeEntrySongCountContainer) {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-meta {display:flex;align-items:center;gap:4px;font:700 11px/16px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-meta > span,.amh-lib-counts > span,.amh-lib-list-track) {padding:0 5px;white-space:nowrap;color:var(--amh-paint-song-library-ffffff,#fff);background:var(--lib-tag,var(--amh-paint-song-library-4f586e,#4f586e))}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-counts {display:flex;gap:3px;margin-inline-start:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-meta .amh-lib-year {--lib-tag:var(--amh-paint-song-library-435065,#435065)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-meta .amh-lib-season {--lib-tag:var(--amh-paint-song-library-50516d,#50516d)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-searchbar .elFilterViewContainer .elFilterViewOption.selected {
  background:var(--accent)!important;color:var(--on-accent)!important;box-shadow:inset 0 -2px currentColor
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-track-type="OP"] {--lib-tag:var(--amh-paint-song-library-285846,#285846)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-track-type="ED"] {--lib-tag:var(--amh-paint-song-library-604679,#604679)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-track-type="IN"] {--lib-tag:var(--amh-paint-song-library-795320,#795320)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-kind:is([data-kind=tv],[data-kind=season]) {--lib-tag:var(--amh-paint-song-library-394f81,#394f81)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-kind[data-kind=movie] {--lib-tag:var(--amh-paint-song-library-793f59,#793f59)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-kind[data-kind=ova] {--lib-tag:var(--amh-paint-song-library-305e6b,#305e6b)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-kind[data-kind=ona] {--lib-tag:var(--amh-paint-song-library-55558b,#55558b)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-kind[data-kind=special] {--lib-tag:var(--amh-paint-song-library-665743,#665743)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-info {flex:none;min-height:0;max-height:48%;overflow:auto;border-top:1px solid var(--line);background:var(--surface);scrollbar-width:thin}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-info summary {display:flex;align-items:center;gap:7px;position:sticky;top:0;z-index:1;margin:0;padding:7px 10px;border-bottom:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer;font:700 13px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-info summary::before {content:"";width:6px;height:6px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg);margin:-3px 2px 0 0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-vintage {margin-inline-start:auto;color:var(--muted);font:500 12px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-body {container-type:inline-size;padding:0 10px;text-align:start}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-field {display:grid;grid-template-columns:6ch minmax(0,1fr);gap:6px 12px;padding:8px 0;align-items:baseline}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-field + .amh-lib-info-field {border-top:1px solid var(--hover)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-field h3 {margin:0;padding:0;color:var(--muted);font:600 12px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-names {display:grid;gap:4px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-name {display:flex;align-items:baseline;gap:6px;color:var(--ink);font:600 13px/1.45 var(--font);overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-language {flex:none;padding:0 4px;border:1px solid var(--line);color:var(--muted);font:600 10px/15px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-info-chips,.amh-lib-info-links) {display:flex;gap:4px;flex-wrap:wrap;min-width:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-chips .elGenreTag {max-width:100%;margin:0;padding:2px 6px;border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);font:500 12px/1.35 var(--font);overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-links a {display:block;padding:3px 7px;border:1px solid var(--line);background:var(--paper);color:var(--info);font:600 12px/1.4 var(--font);text-decoration:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-links a:is(:hover,:focus-visible) {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-status {margin:0;padding:9px 0;color:var(--muted);font:12px/1.4 var(--font)}
@container (max-width:300px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-field {grid-template-columns:minmax(0,1fr);gap:4px}
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-info:not([open]),:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elAnimeEntryHeader:not([aria-pressed=true]) .amh-lib-about {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-actions {display:flex;flex:none;align-items:center;gap:4px;margin-inline-start:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-actions .elAnimeEntryAddCustomListContianer {display:flex;align-items:center;position:static;inset:auto;height:auto;margin:0;padding:0;transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-anime-actions :is(.amh-lib-about,.elAnimeEntryAddCustomListButton) {display:inline-grid;place-items:center;box-sizing:border-box;flex:none;width:26px;height:26px;margin:0;padding:0;border:1px solid var(--line);line-height:1}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-about {background:var(--paper);color:var(--ink);font:bold 14px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-about[aria-expanded=true] {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryHeader {
  display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;height:auto;min-height:54px;padding:5px 8px;box-sizing:border-box
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryTypeContainerOuter {position:relative;inset:auto;height:auto;width:fit-content;min-width:38px;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryTypeContainer {display:grid;place-items:center;padding:3px 5px;box-sizing:border-box;background:var(--lib-tag,var(--paper));border:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryTypeText {color:var(--amh-paint-song-library-ffffff,white);font:700 12px/16px var(--font);margin:0;padding:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryMainInfoContainer {position:static;min-width:0;width:100%;height:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryMainInfoInnerContainer {height:auto;width:100%;min-width:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail :is(.elSongEntryNameContainer,.elSongEntryArtistContainer,.elSongEntryMainTextContainer) {height:auto;width:100%;min-width:0;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail :is(.elSongEntryName,.elSongEntryArtist) {font:700 14px/1.35 var(--font)!important;width:auto;max-width:100%;white-space:normal;overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-detail .elSongEntryArtist {font-size:13px!important;font-weight:400!important;color:var(--muted)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions {display:flex;align-items:center;gap:4px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions :is(.elSongLikeStateContainerOuter,.elSongEntryAddCustomListContianer) {position:static;inset:auto;width:auto;height:auto;margin:0;transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton,.amh-lib-song-actions .elSongLikeStateContainer) {
  box-sizing:border-box;position:relative;inset:auto;display:inline-grid;place-items:center;width:26px;height:26px;
  border:1px solid var(--line);margin:0;padding:0;border-radius:0;line-height:1;cursor:pointer
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton) {
  font-size:0;color:var(--ink);
  background:linear-gradient(currentColor,currentColor) center/10px 2px no-repeat,
             linear-gradient(currentColor,currentColor) center/2px 10px no-repeat,var(--paper)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton) > *,
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton)::before {visibility:hidden}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.elAnimeEntryAddCustomListButton,.elSongEntryAddCustomListButton).amh-lib-added {
  background-color:var(--amh-paint-song-library-226a40,#226a40);border-color:var(--amh-paint-song-library-4d9969,#4d9969);color:var(--amh-paint-song-library-ffffff,white)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListHeaderContainer {display:flex;flex-flow:column;align-items:stretch;gap:5px;padding:5px 7px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-listbar {display:flex;flex-wrap:wrap;align-items:center;gap:4px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-listbar #elCustomListHeader {margin:0;padding:0;font:700 14px/1.3 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-list-actions {display:flex;flex-wrap:wrap;align-items:center;gap:3px;margin-inline-start:auto}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-list-actions > :not(.hide,.hidden,[hidden]),:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListImportButton {
  box-sizing:border-box;display:inline-grid;place-items:center;position:static;inset:auto;transform:none;width:auto;min-width:25px;min-height:26px;
  margin:0;padding:3px 6px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:600 12px/1.2 var(--font);cursor:pointer
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListCreateButton[data-label] {font-size:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListCreateButton[data-label]::after {content:attr(data-label);font:600 12px/1.2 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListCreateButton[data-label] > * {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListFooterButton:empty {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListListSettingContainer {gap:3px;padding:4px 0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeSettingContainer {flex-flow:row wrap;justify-content:start;align-items:center;gap:4px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeUseAsContainer {margin:0;gap:5px;font:12px/1.3 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry :is(.elCustomListSongName,.elCustomListEntryListName,.elCustomListAnimeName,.elCustomListEntrySongAnimeName,.elCustomListEntryArtistName,.elCustomListEntryAnimeCategory) {
  height:auto;min-width:0;width:auto;max-width:100%;line-height:1.4
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry .elCustomEntryText {width:auto;max-width:100%;height:auto;white-space:normal;overflow-wrap:anywhere;font:400 13px/1.35 var(--font)!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry :is(.elCustomListSongName,.elCustomListEntryListName,.elCustomListAnimeName) > .elCustomEntryText {font-size:14px!important;font-weight:700!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-filter-toggle::after {
  content:"";width:16px;height:16px;background:currentColor;clip-path:polygon(0 10%,100% 10%,62% 53%,62% 84%,38% 100%,38% 53%)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions > * {display:flex;align-items:center;align-self:center;line-height:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions .elSongLikeStateContainer {
  inset:auto;position:relative;align-self:center;flex:none;opacity:1;transform:none;font-size:0;color:var(--ink)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions .elSongLikeStateContainer :is(i,.elSongLikeStateIconContainer) {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-actions .elSongLikeStateContainer::after {
  content:"";width:14px;height:14px;background:currentColor;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M2 10h4v12H2zm6 0 5-8c3 0 3 2 2 7h5c2 0 3 1 2 4l-2 7c0 1-1 2-3 2H8z'/%3E%3C/svg%3E") center/contain no-repeat
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongLikeStateContainer.disliked::after {transform:rotate(180deg)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-listbar :is(#elCustomListBackButton,#elCustomListCreateButton,#elCustomListImportButton,.amh-lib-export) {height:28px;min-height:28px;box-sizing:border-box}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-list-actions #elCustomListBackButton {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeSettingContainer {display:flex;flex-flow:row wrap;align-items:center;gap:4px 6px;padding:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListNameInputContainer {height:auto;display:flex;align-items:center;gap:6px;overflow:visible}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListNameInputLabel {position:static;z-index:auto;flex:none;background:transparent}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListNameInput {box-sizing:border-box;margin:0;padding:4px 7px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListNameInput:focus {border-color:var(--info);outline:1px solid var(--info);outline-offset:-2px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeUseAsContainer {width:auto;flex:0 1 auto;margin:0 0 0 auto;align-items:center;gap:5px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListModeUseAs {font:600 11px/18px var(--font);white-space:nowrap}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeSettingOptionContainer .elCustomListModeOption {padding:4px 6px;margin:0;line-height:16px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeSettingOptionContainer .elCustomListModeOption > div {padding:0;transform:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library #elCustomListModeSettingOptionContainer .elCustomListModeOption.selected {background:var(--accent);color:var(--on-accent);box-shadow:inset 0 -2px currentColor}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry:has(.elCustomListEntrySongInfo) {
  height:auto;min-height:56px;flex-shrink:0;align-items:start;gap:8px;padding:7px 8px;overflow:visible
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry[data-track-type] .elCustomListEntryIcon {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-list-track {align-self:start;min-width:34px;text-align:center;font:700 12px/21px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntrySongInfo {display:grid;gap:2px;text-align:left}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntrySongInfo .elCustomEntryText {display:block;position:static;white-space:normal;text-shadow:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntrySongInfo .elCustomListEntrySongAnimeName {opacity:1;color:var(--muted)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongInfoContainer.amh-lib-song-info:not(.open) {display:none}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSongInfoContainer.amh-lib-song-info.open {
  display:grid;height:auto;gap:8px;padding:8px 10px;background:var(--paper);border-top:1px solid var(--line);text-align:start
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid {
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 12px;margin:0
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid dl {min-width:0;margin:0}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-song-info {container-type:inline-size}
@container (max-width:360px) {
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid :is(dt,dd) {margin:0;text-align:start;overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid dt {color:var(--muted);font:600 12px/1.4 var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid dd {font:400 13px/1.45 var(--font);color:var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid > .elSongSamplePlayButton {
  position:static;display:inline-flex;align-items:center;justify-self:end;align-self:center;gap:6px;width:auto;height:28px;padding:0 8px;
  border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);font:600 12px/1 var(--font)
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-info-grid > .elSongSamplePlayButton.playing {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elSamplePlayerController {visibility:hidden!important;pointer-events:none;transition:none!important}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library :is(.amh-lib-difficulty,.amh-lib-rate) {
  display:inline-grid;place-items:center;background:var(--rate-color,var(--amh-paint-song-library-475165,#475165));color:var(--amh-paint-song-library-ffffff,#fff);min-width:4ch;
  padding:2px 4px;font:700 11px/16px var(--font);white-space:nowrap;font-variant-numeric:tabular-nums
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-band=low] {--rate-color:var(--amh-paint-song-library-873b47,#873b47)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-band=middle] {--rate-color:var(--amh-paint-song-library-77501c,#77501c)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library [data-band=high] {--rate-color:var(--amh-paint-song-library-28634f,#28634f)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-rates {display:flex;flex-wrap:wrap;gap:4px 8px}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elCustomListEntry.amh-lib-custom-song {
  display:grid;grid-template-columns:auto minmax(0,1fr) auto auto auto;align-items:center;gap:5px
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-custom-song .elCustomListEntrySongInfo {grid-column:2}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-custom-song .elSongInfoContainer {grid-column:1/-1;width:100%}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-custom-song .elCustomListSongName[role=button] {cursor:pointer}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library button.amh-lib-row-play {
  display:inline-grid;place-items:center;flex:none;padding:0;width:26px;height:26px;box-sizing:border-box;
  border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);cursor:pointer
}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library button.amh-lib-row-play:is(.playing,[aria-busy=true]) {background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library button.amh-lib-row-play:disabled {opacity:.5;cursor:default}
:is(#expandLibraryPage,#customQuizCreatorPage).amh-library .amh-lib-player {
  position:fixed;z-index:500;right:8px;left:auto;bottom:8px;top:auto;transform:none;width:min(430px,calc(100vw - 16px));max-height:calc(100dvh - 16px);
  overflow:auto;box-sizing:border-box;background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:3px 3px var(--shadow);font:13px/1.4 var(--font)
}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player header {
  display:flex;justify-content:space-between;align-items:center;padding:5px 7px 5px 12px;background:var(--accent);color:var(--on-accent);cursor:move;touch-action:none;user-select:none
}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player button {border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);font:600 13px var(--font);cursor:pointer}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player header button {display:grid;place-items:center;width:25px;height:25px;padding:0;border-color:currentColor;background:transparent;color:inherit;font-size:17px}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-close-icon {display:block;width:13px;height:13px;position:relative}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-close-icon::before,:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-close-icon::after {
  content:"";position:absolute;left:50%;top:50%;width:14px;height:2px;background:currentColor;transform:translate(-50%,-50%) rotate(45deg)
}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-close-icon::after {transform:translate(-50%,-50%) rotate(-45deg)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player-body {display:grid;gap:4px;padding:12px;background:var(--surface);text-align:left}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player-body > strong {font:700 16px/1.3 var(--font);overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player-artist {color:var(--muted);overflow-wrap:anywhere}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player input[type=range] {appearance:none;align-self:center;width:100%;height:20px;margin:2px 0;background:transparent;cursor:pointer}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player input::-webkit-slider-runnable-track {height:4px;background:var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player input::-moz-range-track {height:4px;background:var(--line)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player input::-webkit-slider-thumb {appearance:none;box-sizing:border-box;width:14px;height:14px;margin-top:-5px;border:1px solid var(--line);border-radius:0;background:var(--accent)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-player input::-moz-range-thumb {box-sizing:border-box;width:14px;height:14px;border:1px solid var(--line);border-radius:0;background:var(--accent)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport {display:flex;align-items:center;flex-wrap:wrap;gap:8px}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport button {display:grid;place-items:center;width:32px;height:30px;background:var(--accent);color:var(--on-accent)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport :is(.amh-lib-previous,.amh-lib-next) {background:var(--paper);color:var(--ink)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport button:disabled {opacity:.45;cursor:default}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.amh-lib-previous,.amh-lib-next)::before {
  content:"";width:15px;height:14px;background:currentColor;clip-path:polygon(0 0,76% 48%,76% 0,100% 0,100% 100%,76% 100%,76% 52%,0 100%)
}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-previous::before {transform:scaleX(-1)}
:is(#expandLibraryPage,#customQuizCreatorPage) :is(.amh-lib-play-pause,.amh-lib-row-play)::before {content:"";width:14px;height:14px;background:currentColor;clip-path:polygon(15% 0,100% 50%,15% 100%)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-play-pause[aria-label="Pause"]::before {clip-path:none;background:linear-gradient(to right,currentColor 0 35%,transparent 35% 65%,currentColor 65%)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport output {display:inline;padding:0;color:var(--ink);font:12px var(--font);font-variant-numeric:tabular-nums}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport label {display:flex;align-items:center;margin:0 0 0 auto;gap:6px;font:12px var(--font)}
:is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport input[type=range] {width:128px}
@media(max-width:420px){
  :is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport label {flex:1 0 100%}
  :is(#expandLibraryPage,#customQuizCreatorPage) .amh-lib-transport input[type=range] {flex:1;min-width:0}
}
@media(max-width:650px){
  :is(#expandLibraryPage,#customQuizCreatorPage).amh-library .elFilterSearchTargetContainerOuter {max-width:55%}
}

.amh-library .amh-rebroadcast {
  display:inline-block;vertical-align:middle;margin-inline-start:6px;padding:1px 5px;
  background:var(--amh-paint-song-library-51535a,#51535a);color:var(--amh-paint-song-library-ffffff,#fff);border:1px solid var(--amh-paint-song-library-70727a,#70727a);border-radius:0;
  font:600 11px/1.3 var(--font);white-space:nowrap
}

#customQuizCreatorPage.amh-library #cqcMainContainer {flex:1;min-height:0;width:100%;padding:8px;box-sizing:border-box}
#customQuizCreatorPage.amh-library #cqcSongLibraryContainer {display:contents}
#customQuizCreatorPage.amh-library #cqcQuizCreatorContainer {
  grid-area:lists;display:flex;flex-direction:column;position:relative;inset:auto;transform:none;
  width:auto;max-width:none;height:auto;min-height:0;min-width:0;margin:0;padding:0;
  background:var(--paper);color:var(--ink);border:1px solid var(--line);font:13px/1.4 var(--font)
}
#cqcQuizCreatorContainer :is(#cqcQuizCreatorHeader,#cqcQuizCreatorNameContainer,#cqcBuildContainer,.cqcBlockMainContainer,.cqcRuleBlock,.cqcCreationBlock) {
  box-sizing:border-box;border-radius:0;box-shadow:none;text-shadow:none
}
#cqcQuizCreatorContainer #cqcQuizCreatorHeader {
  display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;
  flex:none;padding:10px;background:var(--surface);color:var(--ink);border-bottom:1px solid var(--line)
}
#cqcQuizCreatorContainer #cqcQuizCreatorTitle {grid-area:1/1;margin:0;text-align:left;font:700 15px var(--font)}
#cqcQuizCreatorContainer #cqcQuizCreatorButtonContainer {grid-area:1/2;position:static;transform:none;display:flex;gap:4px;width:auto;padding:0;overflow:visible}
#customQuizCreatorPage.amh-library #cqcBackButton {display:none}
#customQuizCreatorPage.amh-library :is(#cqcQuizCreatorSaveButton,.amh-builder-add,.amh-block-tools button) {
  position:static;transform:none;display:inline-grid;place-items:center;min-height:26px;padding:3px 8px;margin:0;
  border:1px solid var(--line);border-radius:0;box-shadow:none;background:var(--surface);color:var(--ink);font:600 12px/1.2 var(--font);cursor:pointer
}
#customQuizCreatorPage.amh-library #cqcQuizCreatorSaveButton {display:inline-flex;gap:4px;background:var(--accent);color:var(--on-accent)}
#cqcQuizCreatorSaveButton::before,#cqcQuizCreatorNameLabel::before {display:none}
#customQuizCreatorPage.amh-library .amh-builder-add {box-sizing:border-box;width:26px;height:26px;padding:0;font:700 16px/1 var(--font)}
#customQuizCreatorPage .elMainContainer :is(.elAnimeEntryAddCustomListContianer,.elAnimeEntryAddCustomListButton),
#customQuizCreatorPage .amh-lib-songs :is(.elSongEntryAddCustomListContianer,.elSongEntryAddCustomListButton) {display:none!important}
#cqcQuizCreatorContainer #cqcQuizCreatorNameContainer {grid-column:1/-1;align-items:center;width:100%;gap:8px;margin:0;padding:0;background:transparent}
#cqcQuizCreatorContainer #cqcQuizCreatorNameLabel {padding:0;color:var(--muted);font:600 12px var(--font)}
#cqcQuizCreatorContainer #cqcQuizCreatorNameInput {flex:1;min-width:0;padding:5px 7px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:14px var(--font)}
#cqcQuizCreatorContainer #cqcQuizBlockCreationRow {grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%;margin:0}
#cqcQuizBlockCreationRow :where(div):has(> .cqcCreationBlock) {display:contents}
#cqcQuizCreatorContainer .cqcCreationBlock {display:flex;align-items:stretch;width:auto;min-width:0;max-width:none;margin:0;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:600 12px/1.4 var(--font)}
#cqcQuizCreatorContainer .cqcCreationBlockName {align-items:center;padding:4px 6px}
#cqcQuizCreatorContainer .cqcCreationBlockCreateButton {display:grid;place-items:center;width:26px;margin:0;border-left:1px solid var(--line);background:var(--surface);cursor:pointer}
#cqcQuizCreatorContainer #cqcBuildContainer {min-height:0;justify-content:flex-start;background:var(--paper)}
#cqcQuizCreatorContainer #cqcBuildContainerInner {padding:8px;min-height:0;gap:8px;overflow:auto;scrollbar-gutter:stable}
#cqcQuizCreatorContainer .cqcRuleBlock {flex:none;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
#cqcQuizCreatorContainer .cqcRuleBlock.selected {border-color:var(--accent)}
#cqcQuizCreatorContainer .cqcRuleBlock.selected::after {content:none}
#cqcQuizCreatorContainer .cqcRuleBlockHeader {display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:5px 7px;background:var(--accent);color:var(--on-accent);font:700 12px/1.4 var(--font)}
#cqcQuizCreatorContainer .cqcRuleBlockContainer {min-width:0;padding:5px;background:var(--paper)}
#cqcQuizCreatorContainer .cqcBlockRuleContainer {gap:3px;padding:0;align-items:center}
#cqcQuizCreatorContainer .cqcBlockRule {
  box-sizing:border-box;min-height:25px;padding:3px 5px;border:1px solid var(--line);
  background:var(--paper);color:var(--ink);font:600 12px/1.3 var(--font);cursor:pointer
}
#cqcQuizCreatorContainer .cqcBlockRule:is(:hover,[aria-expanded=true]) {background:var(--accent);color:var(--on-accent)}
#cqcQuizCreatorContainer [data-amh-rule] .cqcBlockRuleChangeContainer {display:none!important}
#cqcQuizCreatorContainer .cqcBlockRuleChangeContainer.amh-rule-editor {
  position:static!important;inset:auto!important;transform:none!important;
  display:flex;flex-wrap:wrap;box-sizing:border-box;align-items:stretch;gap:6px;
  width:100%;height:auto;min-width:0;max-width:100%;padding:8px;
  border:0;border-bottom:1px solid var(--line);border-radius:0;background:var(--surface);
  color:var(--ink);box-shadow:none;text-align:start;font:600 12px/1.45 var(--font)
}
#cqcQuizCreatorContainer .amh-rule-editor .cqcBlockRuleChangeSliderContainer {width:100%;align-items:stretch;gap:4px;padding:0}
#cqcQuizCreatorContainer .amh-rule-editor .cqcBlockRuleChangeSliderContainerInner {display:flex;width:100%;min-width:0;gap:6px;align-items:center}
#cqcQuizCreatorContainer .amh-rule-editor :is(.cqcBlockRuleChangeBaseSliderContainer,.cqcBlockRuleChangeRandomSliderContainer) {
  flex:1 1 0%;min-width:0;box-sizing:border-box;padding-inline:9px
}
#cqcQuizCreatorContainer .amh-rule-editor .slider.slider-horizontal {display:block;width:100%;min-width:0;height:20px;margin:0}
#cqcQuizCreatorContainer .amh-rule-editor :has(> .amh-rule-values):not(.hide,.hidden,[hidden]) {
  display:flex;align-items:center;gap:12px;padding-inline-end:0
}
#cqcQuizCreatorContainer .amh-rule-editor .slider.slider-horizontal:has(~ .amh-rule-values) {flex:1 1 0%;width:auto}
#cqcQuizCreatorContainer .amh-rule-values {display:flex;align-items:center;gap:4px;flex:none}
#cqcQuizCreatorContainer .amh-rule-editor .cqcBlockRuleChangeSliderContainerInner:has(> .cqcBlockRuleChangeRandomSliderContainer:not(.hide,.hidden,[hidden]) .amh-rule-values) {padding-block-start:15px}
#cqcQuizCreatorContainer .amh-rule-values label {position:relative;display:flex;align-items:center;margin:0;color:var(--muted);font:11px/1.2 var(--font)}
#cqcQuizCreatorContainer .amh-rule-values label > span {position:absolute;bottom:calc(100% + 1px);left:0}
#cqcQuizCreatorContainer .amh-rule-values input {box-sizing:border-box;width:5ch;min-width:38px;height:27px;padding:2px 3px;border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);font:13px/1.2 var(--font);text-align:center}
#cqcQuizCreatorContainer .amh-rule-editor .cqcBlockRuleChangeSliderRandomButton {flex:none}
#cqcQuizCreatorContainer .amh-rule-editor :is(.slider-track,.slider-selection,.slider-handle,.slider-tick) {border-radius:0;background-image:none;box-shadow:none}
#cqcQuizCreatorContainer .amh-rule-editor .slider-track {height:6px;margin-top:-3px;background:var(--paper);border:1px solid var(--line)}
#cqcQuizCreatorContainer .amh-rule-editor :is(.slider-selection,.slider-handle,.slider-tick.in-selection) {background-color:var(--accent)}
#cqcQuizCreatorContainer .amh-rule-editor .slider-handle {top:3px;width:14px;height:14px;margin-left:-7px;border:1px solid var(--line)}
#cqcQuizCreatorContainer .amh-rule-editor :is(.cqcBlockRuleInput,.cqcBlockRuleChangeOption,.cqcBlockRuleChangeSliderRandomButton) {
  margin:0;padding:4px 6px;border:1px solid var(--line);border-radius:0;color:var(--ink);background:var(--paper);box-shadow:none
}
#cqcQuizCreatorContainer .amh-rule-editor :is(.cqcBlockRuleChangeOption,.cqcBlockRuleChangeSliderRandomButton):is(:hover,.active) {background:var(--accent);color:var(--on-accent)}
#cqcQuizCreatorContainer .cqcRuleBlockInfo[role=button] {padding:3px 6px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}
#cqcQuizCreatorContainer .cqcRuleBlockInfo[aria-expanded=true] {background:var(--tab);color:var(--tab-ink)}
#cqcQuizCreatorContainer .amh-rule-info {display:grid;gap:4px;margin:0;padding:8px;background:var(--surface);border-bottom:1px solid var(--line);color:var(--ink);font:13px/1.4 var(--font)}
#cqcQuizCreatorContainer .amh-rule-info div {display:flex;justify-content:space-between;gap:8px}
#cqcQuizCreatorContainer .amh-rule-info dd {margin:0;font-variant-numeric:tabular-nums}
#cqcQuizCreatorContainer :is(.cqcRuleBlockRightEdge,.cqcRuleBlockFooter) {display:none}
#cqcQuizCreatorContainer .cqcRuleBlockTutorialText {width:auto;margin:0;transform:none;text-align:left;padding:12px 8px;color:var(--muted);font:13px/1.5 var(--font)}
#cqcQuizCreatorContainer .cqcBlockInnerContainer {height:auto;background:var(--surface);border:1px solid var(--line);box-sizing:border-box}
#cqcQuizCreatorContainer .amh-block-tools {display:flex;align-items:center;gap:5px;padding:4px 6px;border-bottom:1px solid var(--line);background:var(--paper);color:var(--ink)}
#cqcQuizCreatorContainer .amh-block-tools strong {margin-right:auto}
#customQuizCreatorPage .amh-block-tools .amh-block-delete:hover {background:var(--amh-paint-quiz-builder-843944,#843944);color:var(--amh-paint-quiz-builder-ffffff,white)}
#cqcQuizCreatorContainer .cqcBlockMainContainer {min-width:0;height:auto;padding:7px;gap:5px;flex-wrap:wrap;background:var(--surface);color:var(--ink);font:13px/1.4 var(--font)}
#cqcQuizCreatorContainer .cqcBlockGroupContainer.groupActive:has(.cqcSongBlockBlock)::after {content:none}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockInnerContainer {container:algorithm / inline-size}
#cqcQuizCreatorContainer .cqcSongBlockBlock .amh-block-tools {
  flex-wrap:wrap;gap:6px;padding:6px 10px;border-left:3px solid var(--amh-paint-quiz-builder-8c88d6,#8c88d6);font:700 14px/1.4 var(--font)
}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockMainContainer {
  display:flex;align-items:center;gap:8px;padding:0 10px 8px
}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainer {flex:0 0 100%;min-width:0;order:-1}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner {
  display:grid;width:100%;box-sizing:border-box;order:-1;cursor:pointer;
  grid-template-columns:1fr 1fr 1.1fr 1.15fr;gap:12px 8px;padding:10px 0 12px;
  border-bottom:1px solid var(--line);border-radius:0;background:transparent
}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner :is(.cqcSongBlockBlockNumberContainer,.cqcSongBlockBlockInfoContainer,.cqcBlockInfoCol) {display:contents}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner [data-amh-field] {
  min-width:0;display:block;padding:0;border:0;text-align:left;color:var(--ink);
  font:600 13px/20px var(--font);font-variant-numeric:tabular-nums
}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner [data-amh-field]::before {
  content:attr(data-amh-field);display:block;margin-bottom:3px;color:var(--muted);font:12px/16px var(--font)
}
#cqcQuizCreatorContainer .cqcSongBlockBlockNumber {order:1}
#cqcQuizCreatorContainer .cqcSongBlockBlockMatches {order:2}
#cqcQuizCreatorContainer .cqcSongBlockSongSelection {order:3}
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner .cqcSongBlockSongTypeContainer {
  order:4;display:flex;flex-wrap:wrap;align-content:flex-start;column-gap:3px
}
#cqcQuizCreatorContainer .cqcSongBlockSongTypeContainer::before {flex-basis:100%}
#cqcQuizCreatorContainer .cqcSongBlockSongType {
  display:inline-grid;place-items:center;box-sizing:border-box;min-width:25px;height:20px;
  font:700 11px/1 var(--font);white-space:nowrap;background:var(--paper);color:var(--muted);
  border:1px dashed var(--line);opacity:1
}
#cqcQuizCreatorContainer .cqcSongBlockSongType.included {border:0;color:var(--amh-paint-quiz-builder-ffffff,white)}
#cqcQuizCreatorContainer .cqcSongBlockSongTypeOp.included {background:var(--amh-paint-quiz-builder-285846,#285846)}
#cqcQuizCreatorContainer .cqcSongBlockSongTypeEd.included {background:var(--amh-paint-quiz-builder-604679,#604679)}
#cqcQuizCreatorContainer .cqcSongBlockSongTypeIn.included {background:var(--amh-paint-quiz-builder-795320,#795320)}
#cqcQuizCreatorContainer .cqcSongBlockDifficulty {order:5}
#cqcQuizCreatorContainer .cqcSongBlockVintage {order:6}
#cqcQuizCreatorContainer .cqcSongBlockGenres {order:7}
#cqcQuizCreatorContainer .cqcSongBlockTags {order:8}
/* Keep AMQ's live counters and suppress the trailing localized labels. */
#cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner :is(.cqcSongBlockGenres,.cqcSongBlockTags):has(.cqcSongBlockGenreCount,.cqcSongBlockTagCount) {font-size:0}
#cqcQuizCreatorContainer :is(.cqcSongBlockGenreCount,.cqcSongBlockTagCount) {font:600 13px/20px var(--font)}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcSettingBlock {display:flex;flex:1 1 240px;justify-content:flex-end;gap:5px}
/* AMQ measures each row when positioning its rule editors. */
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcSettingBlockRow {
  display:flex;flex-wrap:wrap;width:auto;gap:inherit;align-items:center
}
#cqcQuizCreatorContainer .cqcSongBlockBlock :is(.cqcBlockPlayButton,.cqcBlockRule) {
  display:inline-flex;justify-content:center;align-items:center;margin:0;box-sizing:border-box;
  height:30px;min-width:34px;padding:0 7px;border:1px solid var(--line);border-radius:0;
  background:var(--paper);color:var(--ink);font:600 12px/1 var(--font);cursor:pointer
}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockPlayButton::before {
  content:"";margin-right:7px;border-left:8px solid currentColor;border-block:5px solid transparent
}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockPlayButton::after {content:"Preview"}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockPlayButton > i {display:none}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRuleGuessTime::before {content:"Time"}
#cqcQuizCreatorContainer .cqcSongBlockBlock :is(.cqcBlockRulePlaybackSpeed,.cqcBlockRulePlayBackSpeed)::before {content:"Speed"}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRuleSamplePoint::before {content:"Sample"}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRuleGuessMode::before {content:"Mode"}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRule > .cqcBlockRuleIcon,
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRule:not(.active) > .cqcBlockRuleText {display:none}
#cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRule.active > .cqcBlockRuleText {margin-left:5px}
#cqcQuizCreatorContainer .cqcSongBlockBlock :is(.cqcBlockPlayButton:hover,.cqcBlockRule:hover,.cqcBlockRule.active) {
  background:var(--accent);color:var(--on-accent)
}
@container algorithm (max-width:390px) {
  #cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner {grid-template-columns:repeat(2,minmax(0,1fr));row-gap:8px}
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcSettingBlock {flex-basis:190px;gap:4px}
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRule {padding:0 4px}
}
@container algorithm (max-width:310px) {
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockPlayButton {width:100%}
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcSettingBlockRow {flex:1 0 auto}
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockRule {flex:1 0 auto}
}
@container algorithm (max-width:255px) {
  #cqcQuizCreatorContainer .cqcSongBlockBlock .amh-block-tools strong {width:100%}
}
@container algorithm (max-width:215px) {
  #cqcQuizCreatorContainer .cqcSongBlockBlock .cqcBlockMainContainer {padding-inline:6px}
  #cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner {grid-template-columns:1fr;row-gap:6px}
  #cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner [data-amh-field] {text-align:right}
  #cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner [data-amh-field]::before {
    float:left;line-height:20px;margin:0 auto 0 0
  }
  #cqcQuizCreatorContainer .cqcSongBlockSongTypeContainer::before {flex-basis:auto}
  #cqcQuizCreatorContainer .cqcSongBlockSettingContainerInner .cqcSongBlockSongTypeContainer {justify-content:flex-end;column-gap:2px}
  #cqcQuizCreatorContainer .cqcSongBlockSongType {min-width:22px}
  #cqcQuizCreatorContainer .cqcSongBlockBlock .amh-block-tools {padding-inline:5px;gap:4px}
  #customQuizCreatorPage.amh-library .cqcSongBlockBlock .amh-block-tools button {flex:auto;padding-inline:3px}
}
#cqcQuizCreatorContainer .cqcBlockMainContainer :is(input,textarea) {max-width:100%;box-sizing:border-box;background:var(--paper);color:var(--ink);border:1px solid var(--line);font:13px/1.4 var(--font)}
#cqcSaveModal :is(.modal-content,.modal-header,.modal-footer,textarea) {background:var(--surface);border:1px solid var(--line);border-radius:0;color:var(--ink);font-family:var(--font)}
#cqcSaveModal .modal-header {background:var(--accent);color:var(--on-accent)}
@media(max-width:760px) {
  #customQuizCreatorPage.amh-library #cqcQuizCreatorContainer {grid-area:panel}
  #customQuizCreatorPage.amh-library:not([data-library-panel=lists]) #cqcQuizCreatorContainer {visibility:hidden;pointer-events:none}
}

/* Native quiz, scoring and answer nodes continue to own the round state. */
html.amh-playing #gameChatPage > .col-xs-9 {background:var(--paper,var(--amh-paint-gameplay-191b22,#191b22))}
#quizPage:not(.cheatTest) {background:var(--paper);text-align:center}
#quizPage .topMenuBar {box-sizing:border-box;position:relative;background:var(--surface);border-bottom:1px solid var(--line);text-align:start}
#quizPage .topMenuBack, #quizPage .topMenuBack > div, #quizPage .qpOptionContainer, #quizPage .qpOptionContainer > div {transform:none;box-shadow:none;border-radius:0}
#quizPage .topMenuBack {margin:0;width:auto;min-width:60px;background:var(--accent);color:var(--on-accent);padding-inline:10px;text-align:center}
#quizPage .topMenuBack > div {font:700 13px/34px var(--font)}
#quizPage .qpOptionContainer {right:0;padding-inline:6px;background:var(--surface);border-inline-start:1px solid var(--line)}
#quizPage #qpOptionContainerHider {background:var(--surface)}
#quizPage :is(#qpCounter,#qpAnimeNameContainer,#qpStandingContainer,#qpSongInfoContainer) {
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:none;text-shadow:none
}
#quizPage #qpCounter {background:var(--accent);color:var(--on-accent);font:700 clamp(15px,2vw,20px)/1.4 var(--font);font-variant-numeric:tabular-nums}
#quizPage #qpAnimeName {font:700 clamp(14px,2vw,21px)/1.25 var(--font)}
#quizPage #qpAnimeNameHider {background:var(--surface);color:var(--ink)}
#quizPage #qpVideoContainerInner {outline:1px solid var(--line);background:var(--amh-paint-gameplay-101116,#101116)}
#quizPage #qpVideoProgressBar {background-color:var(--accent)}
#quizPage #qpAnswerInputContainer {background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:none}
#quizPage #qpAnswerInputContainer:focus-within {border-color:var(--info);box-shadow:inset 2px 0 var(--info)}
#quizPage #qpAnswerInput {background:var(--paper);color:var(--ink);border-radius:0;font:15px/1.4 var(--font)}
#quizPage #qpAnswerInput::placeholder {color:var(--muted)}
html.amh-playing #quizPage #qpAnswerStateContainerOuter {display:none!important}
#quizPage #qpAnswerInputContainer .awesomplete > ul {background:var(--surface);border:1px solid var(--line);border-radius:0;color:var(--ink);text-align:start;transition:none}
#quizPage #qpAnswerInputContainer .awesomplete > ul[hidden] {display:none}
#quizPage #qpAnswerInputContainer .awesomplete li[aria-selected=true] {background:var(--tab);color:var(--tab-ink)}
/* Keep each avatar's score, answer and effects below the open suggestion list. */
html.amh-playing #quizPage #qpAnswerInputContainer:has(.awesomplete > ul:not([hidden])) {z-index:2}
html.amh-playing #quizPage:has(#qpAnswerInputContainer .awesomplete > ul:not([hidden]))
  :is(#qpAvatarRow,#qpAvatarRowAvatarContainer):not(:has(#qpAnswerInputContainer)) {isolation:isolate;z-index:0}
/* Fixed to the video, even when AMQ mounts the answer in a different column. */
html.amh-playing #quizPage:has(#qpVideoContainer):has(#qpAnswerInputContainer #qpAnswerInput):not(:has(
  :is(.hide,.hidden,[hidden],[style*="display: none" i],[style*="display:none" i]) :is(#qpVideoContainer,#qpAnswerInputContainer),
  :is(#qpVideoContainer,#qpAnswerInputContainer):is(.hide,.hidden,[hidden],[style*="display: none" i],[style*="display:none" i]))) {
  --quiz-gap:clamp(4px,1vh,10px);
  & #qpVideoContainer {anchor-name:--amh-quiz-video;margin-bottom:calc(54px + var(--quiz-gap))}
  & #qpAnswerInputContainer {
    box-sizing:border-box;position:fixed;top:calc(var(--amh-video-bottom) + var(--quiz-gap));
    left:var(--amh-video-left);width:var(--amh-video-width);right:auto;bottom:auto;margin:0;z-index:2
  }
  @supports (top:anchor(bottom)) and (width:anchor-size(width)) {
    & #qpAnswerInputContainer {position-anchor:--amh-quiz-video;top:calc(anchor(bottom) + var(--quiz-gap));left:anchor(left);width:anchor-size(width)}
  }
}
#quizPage .qpStandingItem {border-bottom:1px solid var(--hover);background:var(--paper);color:var(--ink)}
#quizPage .qpScoreBoardNumber {min-width:2ch;text-align:end;color:var(--info);font:700 16px/30px var(--font);font-variant-numeric:tabular-nums}
#quizPage .qpTeamStandingItem {background:var(--surface);border-inline-start:2px solid var(--info)}
#quizPage .qpMultipleChoiceEntryContainer .qpMultipleChoiceEntryContainerInner {border-radius:0}
#quizPage .qpMultipleChoiceEntryContainer {width:50%}
#quizPage .qpMultipleChoiceEntryContainer .qpMultipleChoiceEntry {box-sizing:border-box;inset-inline:2px;width:auto;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;transform:none;box-shadow:none}
#quizPage .qpMultipleChoiceEntry > * {transform:none}
#quizPage .qpMultipleChoiceEntryContainer:is(.selected,.registered) .qpMultipleChoiceEntry {background:var(--tab);color:var(--tab-ink)}
#quizPage .qpMultipleChoiceEntryContainer.correct .qpMultipleChoiceEntry {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
#quizPage .qpMultipleChoiceEntryContainer.wrong .qpMultipleChoiceEntry {background:var(--amh-paint-gameplay-793e49,#793e49);color:var(--amh-paint-gameplay-ffffff,white)}
#quizPage .qpMultipleChoiceEntryContainer:not(.inactive) .qpMultipleChoiceEntry:hover {outline:1px solid var(--info);outline-offset:-2px}
.amh-game-chat-title,.amh-quiz-chat-toggle {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatContainer .amh-game-chat-title {
  display:flex;height:32px;align-items:center;justify-content:space-between;gap:8px;padding:0 6px 0 12px;
  box-sizing:border-box;background:var(--surface);border-bottom:1px solid var(--line);color:var(--ink)
}
html:is(.amh-in-room,.amh-playing) #gameChatContainer #gcContent {height:calc(100% - 72px)}
html.amh-playing #gameChatContainer #gcContent.bossMode:has(.amh-boss-panel) {
  display:flex;flex-direction:column;
  & > #gcContentInner {flex:1 1 0;min-height:0;height:auto}
}
html.amh-playing #gcContent.bossMode #gcBossModeContainer.amh-boss-panel {
  display:block;flex:0 1 auto;box-sizing:border-box;width:100%;height:auto;max-height:60%;min-height:0;
  overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) var(--paper);
  border:0;border-top:1px solid var(--line);background:var(--surface);color:var(--ink);font:13px/1.35 var(--font);text-align:left;
  & #gcBossModeHeader,& .amh-boss-power-source {display:none!important}
  & .amh-boss-heading {display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px;background:var(--accent);color:var(--on-accent)}
  & .amh-boss-heading h3 {margin:0;font:700 15px/20px var(--font)}
  & #gcBossModeQueueContainer,& #gcBossModeAbilityCounter {
    position:static;inset:auto;width:auto;height:auto;margin:0;padding:0;background:transparent;
    color:inherit;transform:none;box-shadow:none;text-shadow:none;font:600 12px/18px var(--font)
  }
  & :is(#gcBossModeQueueContainer,#gcBossModeAbilityCounter,#gcBossModeSongCountContainer)::before {content:none}
  & .amh-boss-identity {display:flex;align-items:center;gap:12px;margin:0 12px;padding:10px 0;border-bottom:1px solid var(--line)}
  & #gcBossModeAvatarArea {flex:0 0 46px;width:46px;height:58px;overflow:hidden;background:var(--paper);border:1px solid var(--line);box-sizing:border-box}
  & :is(#gcBossModeAvatarOuterContainer,#gcBossModeAvatarInnerContainer,#gcBossModeAvatarContainer) {
    position:relative;inset:auto;width:100%;height:100%;margin:0;aspect-ratio:auto;box-shadow:none
  }
  & .amh-boss-details {flex:1;min-width:0}
  & :is(#gcBossModeAvatarNameContainer,#gcBossModeAvatarName) {position:static;inset:auto;display:block;width:auto;min-width:0;height:auto;
    overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;background:transparent;transform:none;font:700 17px/22px var(--font)!important}
  & .amh-boss-stats {display:flex;align-items:center;flex-wrap:wrap;gap:4px 7px;margin-top:5px;color:var(--muted);font:12px/18px var(--font)}
  & .qpLiftContainer {position:static;inset:auto;display:inline-flex;justify-content:flex-start;align-items:center;gap:2px;clip-path:none;width:auto;height:auto}
  & .qpLife {position:static;float:none;display:block;width:14px;height:18px;aspect-ratio:auto;background:transparent;transform:none;box-shadow:none}
  & .qpLife > * {display:none}
  & .qpLife::before {content:"♡";display:block;color:var(--muted);font:16px/18px "Segoe UI Symbol",sans-serif}
  & .qpLife.active::before {content:"♥";color:light-dark(var(--amh-paint-gameplay-ac3458,#ac3458),var(--amh-paint-gameplay-f296ac,#f296ac))}
  & #gcBossModeSongCountContainerOuter {position:static;width:auto;height:auto;overflow:visible;margin-inline-start:auto}
  & #gcBossModeSongCountContainer {display:flex;align-items:center;gap:4px;width:auto;padding:1px 5px;margin:0;background:var(--paper);color:var(--ink);
    border:1px solid var(--line);transform:none;box-shadow:none;font:600 12px/16px var(--font)}
  & #gcBossModeSongCountContainer::before {content:"Song";position:static;background:none;color:var(--muted)}
  & #gcBossModeSongCountContainer > * {transform:none}
  & .amh-boss-details .qpAvatarAnswerContainer,& #gcBossModeAvatarResultTextContainer {position:static;inset:auto;height:auto;width:auto;transform:none;box-shadow:none}
  & .amh-boss-details .qpAvatarAnswerText {font:600 12px/17px var(--font)!important}
  & .gcBossModeAvatarResultText {font:700 13px/18px var(--font);text-shadow:none!important;color:var(--ink);text-align:left}
  & #gcBossModeAbilityCounter {padding:7px 12px 4px;color:var(--muted)}
  & #gcBossModeAbilityCounterNumber {color:var(--ink)}
  & #gcBossModeAbilityContianer {position:static;inset:auto;transform:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,max(100px,calc((100% - 10px)/3))),1fr));
    gap:5px;margin:0;padding:0 12px 10px}
  & .amh-boss-power {display:grid;place-items:center;min-height:30px;margin:0;padding:4px;box-sizing:border-box;border:1px solid var(--line);
    border-radius:0;background:var(--paper);box-shadow:none;color:var(--ink);cursor:pointer;font:600 12px/16px var(--font)}
  & .amh-boss-power[hidden] {display:none}
  & .amh-boss-power:enabled:hover,& .amh-boss-power:focus-visible {background:var(--hover);border-color:var(--info)}
  & .amh-boss-power:disabled {color:var(--muted);opacity:.7;cursor:default}
  & .amh-boss-power.amh-used {text-decoration:line-through}
  & .amh-boss-power.amh-active {background:var(--accent);color:var(--on-accent);opacity:1}
}
.amh-game-chat-title button,html.amh-playing .amh-quiz-chat-toggle {
  box-sizing:border-box;padding:3px 8px;background:var(--paper);color:var(--ink);border:1px solid var(--line);
  border-radius:0;font:600 12px/1.35 var(--font);cursor:pointer
}
html.amh-playing .amh-quiz-chat-toggle {display:inline-block;float:left;margin:4px;height:27px;position:relative;z-index:3}
html.amh-playing #quizPage > .amh-quiz-chat-toggle {position:absolute;bottom:6px;right:6px}
html:is(.amh-in-room,.amh-playing) #gameChatPage.amh-game-chat-floating:not(.hidden,.hide,[hidden]) {grid-template: minmax(0,1fr) / minmax(0,1fr)}
html:is(.amh-in-room,.amh-playing) .amh-game-chat-floating > .amh-chat-divider {display:none}
html:is(.amh-in-room,.amh-playing) #gameChatPage.amh-game-chat-floating > #gameChatContainer {
  grid-area:auto;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:25;
  width:min(360px,94vw);height:min(440px,80dvh);min-width:min(220px,94vw);min-height:min(165px,90dvh);
  max-width:96vw;max-height:94dvh;resize:both;overflow:hidden;border:1px solid var(--line);box-shadow:3px 3px var(--shadow)
}
html:is(.amh-in-room,.amh-playing) .amh-game-chat-floating .amh-game-chat-title {cursor:move;touch-action:none}
html:is(.amh-in-room,.amh-playing) .amh-game-chat-floating .amh-game-chat-title {background:var(--accent)!important;color:var(--on-accent)!important}
#quizPage .qpAvatarInfoBar {
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;
  box-shadow:none;transform:none
}
#quizPage .qpAvatarInfoBar .qpAvatarName {
  top:50%;left:40px;width:calc(100% - 44px);transform:translateY(-50%);text-align:start;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 13px/1.4 var(--font)
}
#quizPage .qpAvatarScoreContainer {
  left:0;top:0;width:36px;height:25px;background:var(--accent);color:var(--on-accent);border-radius:0;box-shadow:none
}
#quizPage .qpAvatarScoreContainer::after {content:none}
#quizPage .qpAvatarScore {font:700 15px/1 var(--font);font-variant-numeric:tabular-nums}
#quizPage .qpAvatarAnswerContainer {background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:none}
#quizPage .qpAvatarAnswerText:is(.rightAnswer,.wrongAnswer) {text-shadow:none}
#quizPage .qpAvatarAnswerContainer:has(.rightAnswer) {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
#quizPage .qpAvatarAnswerContainer:has(.wrongAnswer) {background:var(--amh-paint-gameplay-793e49,#793e49);color:var(--amh-paint-gameplay-ffffff,white)}
#quizPage .qpVoteState {border-radius:0}
/* Rails belong to the quiz column. Docking or resizing chat resizes that column. */
html.amh-playing #footerMenuBar,
html.amh-playing #questContainer:not(#amh-quests #questContainer),
.amh-play-rail,.amh-play-rail-toggle {display:none!important}
html.amh-playing #quizPage {
  --play-sidebar:clamp(194px,17vw,264px);--play-head:46px;
  position:relative;box-sizing:border-box;width:100%;padding-inline:var(--play-sidebar) 0
}
.amh-quiz-toolbar,.amh-quiz-round {display:none}
#quizPage .amh-quiz-toolbar {display:none}
html.amh-playing #quizPage > .topMenuBar {
  position:relative;inset:auto;z-index:4;display:flex;align-items:center;gap:5px;box-sizing:border-box;
  height:var(--play-head);width:auto;margin:0 0 0 calc(0px - var(--play-sidebar));padding:5px 8px;
  background:var(--surface);border-bottom:1px solid var(--line);box-shadow:none
}
html.amh-playing #quizPage .topMenuBar :is([data-amh-label],.amh-quiz-chat-toggle,.amh-play-rail-toggle) {
  box-sizing:border-box;position:relative;inset:auto;float:none;transform:none;clip-path:none;margin:0;
  height:32px;width:auto;min-width:0;padding:0 9px;background:var(--paper);color:var(--ink);
  border:1px solid var(--line);border-radius:0;box-shadow:none;text-shadow:none;font:600 13px/1 var(--font);cursor:pointer
}
html.amh-playing #quizPage .topMenuBar [data-amh-label] {font-size:0}
html.amh-playing #quizPage .topMenuBar [data-amh-label] > * {opacity:0;position:absolute;inset:0;margin:0;transform:none}
html.amh-playing #quizPage .topMenuBar [data-amh-label]::before {display:none}
html.amh-playing #quizPage .topMenuBar [data-amh-label]::after {
  content:attr(data-amh-label);display:grid;place-items:center;position:static;transform:none;height:100%;
  background:none;box-shadow:none;font:600 13px/1 var(--font);pointer-events:none
}
html.amh-playing #quizPage .topMenuBar :is(.topMenuBack,#qpLeaveButton,#qpPauseButton)[data-amh-label] {
  flex:none;width:68px;height:34px;display:grid;place-items:center;padding:0
}
html.amh-playing #quizPage .topMenuBar :is(.topMenuBack,#qpLeaveButton)[data-amh-label] {
  order:-1;background:var(--accent);color:var(--on-accent)
}
html.amh-playing #quizPage .topMenuBar :is([data-amh-label],button):hover {border-color:var(--info)}
html.amh-playing #quizPage .topMenuBar .amh-quiz-chat-toggle {order:2;margin-left:auto}
html.amh-playing #quizPage .topMenuBar #qpJoinButton {order:3;margin-left:auto}
html.amh-playing #quizPage .topMenuBar:has(.amh-quiz-chat-toggle) #qpJoinButton {margin-left:0}
html.amh-playing #quizPage #qpOptionContainer {position:relative;inset:auto;order:1;max-width:100%;height:32px;border:0}
html.amh-playing #quizPage #qpOptionContainerHider,
html.amh-playing #quizPage .topMenuBar #qpSongListButton,
html.amh-playing #quizPage #qpOptionContainer :is(#qpSettings,#qpSongHistory),
html.amh-playing #quizPage.amh-play-has-quality :is(#qpQuality,#qpQualityList),
html.amh-playing #quizPage.amh-play-has-volume #qpVolume {display:none!important}
html.amh-playing #quizPage #qpAnimeContainer {margin-inline:0}
html.amh-playing #quizPage #qpAnimeCenterContainer {
  box-sizing:border-box;position:relative;left:auto;top:var(--amh-stage-offset,0px);
  width:min(100%,max(300px,82dvh),var(--roster-video-width,100%))!important;
  max-width:none;float:none;margin-inline:auto!important;padding-inline:0
}
html.amh-playing #quizPage .amh-play-video-toggle {
  box-sizing:border-box;padding:4px 8px;border:1px solid var(--line);border-radius:0;
  background:var(--paper);color:var(--ink);font:600 12px/1.3 var(--font);cursor:pointer
}
html.amh-playing #qpVideoContainer > .amh-play-video-toggle {position:absolute;top:5px;right:5px;z-index:12}
html.amh-playing #quizPage.amh-video-hidden #qpVideoContainer {
  height:0!important;min-height:0;padding:0!important;aspect-ratio:auto;overflow:hidden;margin-top:0;border:0
}
html.amh-playing #quizPage.amh-video-hidden #qpVideoContainer > * {visibility:hidden}
html.amh-playing #quizPage.amh-video-hidden .amh-quiz-round {anchor-name:--amh-quiz-answer-anchor}
@supports (top:anchor(bottom)) and (width:anchor-size(width)) {
  html.amh-playing #quizPage.amh-video-hidden #qpAnswerInputContainer {position-anchor:--amh-quiz-answer-anchor!important}
}
html.amh-playing #quizPage #qpAnimeContainer > .col-xs-3:empty {display:none}
html.amh-playing #quizPage .amh-play-rail {
  display:flex!important;position:absolute;box-sizing:border-box;top:var(--play-head);bottom:0;flex-direction:column;
  gap:10px;padding:10px;overflow:hidden;
  color:var(--ink);background:var(--surface);font:13px/1.35 var(--font);text-align:start
}
html.amh-playing #quizPage .amh-play-rail {left:0;width:var(--play-sidebar);border-right:1px solid var(--line)}
.amh-play-sidebar-body {
  flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) min(294px,max(64%,calc(100% - 96px)));gap:10px;overflow:clip
}
.amh-play-sidebar-body > section {display:flex;flex-direction:column;min-width:0;min-height:0}
.amh-play-sidebar-body > section > h3 {margin:0;padding:6px 0;border-bottom:1px solid var(--line);font:bold 14px/1.3 var(--font)}
#amh-play-rules dl {display:grid;grid-template-columns:auto minmax(0,1fr);align-items:baseline;gap:7px 12px;margin:0 0 12px;font:13px/1.4 var(--font)}
#amh-play-rules dt {color:var(--muted);font-weight:normal}
#amh-play-rules dd {margin:0;text-align:right;overflow-wrap:anywhere}
.amh-play-rail nav {display:grid;flex:none}
.amh-play-rail nav .amh-link {display:flex;align-items:center;gap:7px;width:100%;padding:8px 2px;background:transparent;color:var(--ink);border:0;border-bottom:1px solid var(--line);font:600 13px var(--font);text-align:start}
.amh-play-rail nav .amh-link:hover {background:var(--hover)}
.amh-play-rail .amh-arrow {margin-left:auto}
html.amh-playing #quizPage .amh-play-rail :is(#qpStandingContainer,#qpSongInfoContainer) {
  position:relative;inset:auto;float:none;width:100%;min-width:0;max-width:none;margin:0;padding:4px;
  box-sizing:border-box;border:0;border-radius:0;box-shadow:none;text-shadow:none;background:var(--paper);color:var(--ink)
}
.amh-play-scores > h3 {box-sizing:border-box;display:flex;align-items:center;gap:6px;flex:0 0 32px}
.amh-play-scores > h3 :is(#qpStandingTeamToggleContainer,#qpStandingCorrectCount) {position:static;inset:auto;margin:0;font:600 12px/1 var(--font);text-shadow:none}
.amh-play-scores > h3 > :first-child {margin-left:auto}
.amh-score-columns {box-sizing:border-box;flex:0 0 22px;display:flex;align-items:center;gap:3px;padding:0 4px;background:var(--surface);color:var(--muted);font:10px/1 var(--font);text-align:center}
.amh-score-name {flex:1;min-width:0;text-align:left}
html.amh-playing #quizPage:not(.amh-play-compact):has(.amh-play-scores .qpTeamStandingItem:not(.themed)) {--play-sidebar:clamp(295px,20vw,320px)}
html.amh-playing #quizPage.amh-play-compact:has(.qpTeamStandingItem:not(.themed)) .amh-play-rail {width:min(295px,92%)}
.amh-score-team,.amh-score-list,.amh-score-correct {display:none}
.amh-play-scores {--team-column:30px;--team-rank-gap:8px}
.amh-play-scores:has(.qpTeamStandingItem:not(.themed)) .amh-score-team {
  display:block;flex:0 0 var(--team-column);margin-inline-end:calc(var(--team-rank-gap) - 3px)
}
.amh-play-scores:has(.qpScoreBoardListNumber:not(.hide,.hidden,[hidden])) .amh-score-list {display:block;flex:0 0 23px}
.amh-play-scores:has(.qpsPlayerGuessCount:not(.hide,.hidden,[hidden])) .amh-score-correct {display:block;flex:0 0 43px}
.amh-score-rank {flex:0 0 25px}
.amh-score-value {flex:0 0 40px}
.amh-play-rail {--score-width:40px}
.amh-play-rail.amh-lives-scores {--score-width:59px}
.amh-score-value {flex-basis:var(--score-width)}
html.amh-playing #quizPage .amh-play-scores #qpStandingContainer {flex:1;min-height:0;height:auto;max-height:none!important;overflow:hidden;padding:0}
html.amh-playing #quizPage #qpStandingContainer:has(> #qpStandingItemContainer) > :not(#qpStandingItemContainer) {display:none!important}
html.amh-playing #quizPage #qpStandingItemContainer {box-sizing:border-box;height:100%;max-height:none!important;padding:0;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
html.amh-playing #quizPage :is(#qpStandingItemContainer,.amh-score-columns) {scrollbar-gutter:stable}
html.amh-playing #quizPage .amh-standings-fit :is(.amh-score-columns,#qpStandingContainer) {zoom:var(--standings-scale,1)}
html.amh-playing #quizPage .amh-standings-fit :is(.amh-score-columns,#qpStandingItemContainer) {scrollbar-gutter:auto}
html.amh-playing #quizPage .amh-standings-fit #qpStandingItemContainer {overflow:hidden!important}
.amh-score-columns {overflow:hidden;scrollbar-width:thin}
html.amh-playing #quizPage #qpStandingItemContainer > [class*="ps__scrollbar"],
html.amh-playing #quizPage #qpStandingTopScroller {display:none!important}
html.amh-playing #quizPage #qpScoreBoardEntryContainer {margin:0;padding:0}
/* AMQ uses these overlays as group-selection hit targets. Only the rows should be visible. */
html.amh-playing #quizPage .amh-play-scores .qpScoreBoardGroupContainer {
  border:0;border-radius:0;background:transparent;box-shadow:none
}
html.amh-playing #quizPage .amh-play-scores .qpScoreBoardGroupNumber {display:none}
html.amh-playing #quizPage #qpStandingItemContainer .qpStandingItem {
  box-sizing:border-box;height:30px;align-items:center;gap:3px;padding:0 4px;background:var(--paper);border-bottom:1px solid var(--hover);font:600 12px/1 var(--font)
}
html.amh-playing #quizPage #qpStandingItemContainer .qpStandingItem:has(.qpsPlayerName.self) {background:var(--tab);color:var(--tab-ink)}
html.amh-playing #quizPage #qpStandingItemContainer .qpScoreBoardNumber {
  position:static;float:none;order:-2;box-sizing:border-box;flex:0 0 25px;min-width:0;margin:0;padding:3px 0;background:var(--surface);color:var(--info);text-align:center;font:700 12px/1 var(--font)
}
html.amh-playing #quizPage #qpStandingItemContainer .qpScoreBoardEntry {flex:1;min-width:0;height:auto;width:auto;line-height:inherit}
html.amh-playing #quizPage #qpStandingItemContainer .qpScoreBoardEntry > p {display:flex;align-items:center;gap:3px;margin:0;width:100%;font:600 12px/1.3 var(--font)!important}
html.amh-playing #quizPage #qpStandingItemContainer .qpsPlayerName {order:-1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:none}
html.amh-playing #quizPage #qpStandingItemContainer .qpsPlayerScore {order:3;flex:0 0 var(--score-width);text-align:center;font-weight:bold;font-variant-numeric:tabular-nums}
html.amh-playing #quizPage #qpStandingItemContainer .qpsPlayerScore.rightAnswer {color:var(--amh-paint-gameplay-88cd9f,#88cd9f);text-shadow:none}
html.amh-playing #quizPage #qpStandingItemContainer :is(.qpsPlayerGuessCount,.qpScoreBoardListNumber) {position:static;opacity:1;color:var(--muted);font-size:10px}
html.amh-playing #quizPage #qpStandingItemContainer .qpScoreBoardListNumber {order:1;flex:0 0 23px;text-align:center;color:var(--info)}
html.amh-playing #quizPage #qpStandingItemContainer .qpsPlayerGuessCount {order:2;flex:0 0 43px;text-align:center}
html.amh-playing #quizPage .amh-play-scores:has(.qpsPlayerGuessCount:not(.hide,.hidden,[hidden])) .qpsPlayerGuessCount:is(.hide,.hidden,[hidden]),
html.amh-playing #quizPage .amh-play-scores:has(.qpScoreBoardListNumber:not(.hide,.hidden,[hidden])) .qpScoreBoardListNumber:is(.hide,.hidden,[hidden]) {display:block!important;visibility:hidden}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingItem {box-sizing:border-box;border:0;padding:0}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamPlayerContainer {padding:0}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingItem:not(.themed) {
  display:grid;grid-template-columns:var(--team-column) minmax(0,1fr);column-gap:var(--team-rank-gap);padding-inline-start:4px
}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingItem:not(.themed) > .qpTeamPlayerContainer {
  grid-area:1 / 2;min-width:0
}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingItem:not(.themed) > .qpTeamPlayerContainer > .qpStandingItem {
  padding-inline-start:0
}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingNumber {
  position:relative;grid-area:1 / 1;place-self:center;inset:auto;transform:none;width:24px;text-align:center;
  font:700 11px/18px var(--font);background:var(--tab);color:var(--tab-ink)
}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingNumber[data-amh-team] {
  box-sizing:border-box;height:18px;max-width:24px;min-width:0;margin:0;padding:0;
  overflow:hidden;white-space:nowrap;font-size:0;letter-spacing:0;word-spacing:0
}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingNumber[data-amh-team] > * {display:none}
html.amh-playing #quizPage #qpStandingItemContainer .qpTeamStandingNumber[data-amh-team]::before {
  content:attr(data-amh-team);position:absolute;inset:0;display:grid;place-items:center;
  font:700 11px/1 var(--font);color:inherit;background:none;transform:none
}
.amh-hearts:not([hidden]) {display:inline-flex;flex:none;align-items:center;justify-content:center;gap:1px;white-space:nowrap}
.amh-hearts i {position:relative;display:block;width:10px;height:14px;text-align:center;color:var(--muted);font:normal 13px/14px "Segoe UI Symbol",Arial,sans-serif}
.amh-hearts i::before {content:"♡"}
.amh-hearts i:is(.active,.charge,.partial)::before {content:"♥";color:var(--amh-paint-gameplay-e78e9e,#e78e9e)}
.amh-hearts i.charge::before {color:var(--amh-paint-gameplay-86a9e7,#86a9e7)}
.amh-hearts i.target::before {color:var(--amh-paint-gameplay-dfad54,#dfad54)}
.amh-hearts i.partial::after {position:absolute;inset:0;content:"♡";background:var(--paper);clip-path:inset(0 0 0 50%)}
html:has(#amh-home[data-mode=white]) .amh-hearts i:is(.active,.partial)::before {color:var(--amh-paint-gameplay-aa4056,#aa4056)}
html.amh-playing #quizPage .amh-standing-lives {display:none}
html.amh-playing #quizPage .amh-lives-scores .amh-standing-lives {display:inline-flex;order:3;flex:0 0 var(--score-width);width:var(--score-width)}
html.amh-playing #quizPage .amh-lives-scores .qpTeamStandingItem > .amh-standing-lives {position:absolute;right:4px;top:50%;transform:translateY(-50%);background:var(--paper)}
html.amh-playing #quizPage .amh-lives-scores .qpTeamStandingItem .qpsPlayerScore {visibility:hidden}
html.amh-playing #quizPage .amh-lives-scores p:has(> .amh-standing-lives) .qpsPlayerScore {display:none}
html.amh-playing #quizPage .amh-play-info {
  flex:1;min-height:0;min-width:0;overflow:hidden;background:var(--paper)
}
html.amh-playing #quizPage #qpSongInfoContainer {
  inset:auto;transform:none;box-sizing:border-box;width:100%;padding:7px 8px;
  display:flex;flex-direction:column;height:100%;max-height:none;min-height:0;overflow-wrap:anywhere;font:13px/1.4 var(--font);text-align:start
}
html.amh-playing #quizPage .amh-song-metadata {flex:1;min-height:0;overflow:auto}
html.amh-playing #quizPage .amh-song-footer {position:static;flex:none;background:var(--paper);margin:0;padding:0;border:0}
html.amh-playing #quizPage :is(.amh-play-sidebar-body,.amh-song-metadata,#qpStandingContainer) {scrollbar-width:thin;scrollbar-color:transparent transparent}
html.amh-playing #quizPage :is(.amh-song-metadata,#qpStandingContainer):is(:hover,:focus-within) {scrollbar-color:var(--line) transparent}
html.amh-playing #quizPage #qpSongInfoContainer :is(.row,.container,.container-fluid,[class*="col-xs-"]) {
  box-sizing:border-box;float:none;inset:auto;width:100%;max-width:100%;min-width:0;margin-inline:0;padding-inline:0
}
html.amh-playing #quizPage #qpSongInfoContainer .qpSideContainer {
  position:static;float:none;transform:none;box-sizing:border-box;margin:0;padding:0;
  width:100%;min-width:0;max-width:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:transparent
}
html.amh-playing #quizPage #qpSongInfoContainer :is(.row,.container-fluid)::before,
html.amh-playing #quizPage #qpSongInfoContainer :is(.row,.container-fluid)::after {content:none}
html.amh-playing #quizPage #qpSongInfoContainer .qpSongCreatorTitle {display:inline-block;margin:0 5px 0 0}
html.amh-playing #quizPage #qpSongInfoContainer #qpInnerContainer {width:100%;border-radius:0}
html.amh-playing #quizPage #qpSongInfoContainer :is(.qpSingleRateContainer,.qpSingleRateContainer > *) {transform:none;box-shadow:none}
html.amh-playing #quizPage #qpSongInfoContainer .amh-play-info-heading {display:none}
html.amh-playing #quizPage #qpSongInfoLinkRow:has(.amh-song-links) {font-size:0;margin:6px 0 0}
html.amh-playing #quizPage #qpSongInfoLinkRow:has(.amh-song-links) > :not(.amh-song-links):not(:has(a,button,input)) {display:none}
html.amh-playing #quizPage .amh-song-links {
  display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0;font:600 12px/1.2 var(--font)
}
html.amh-playing #quizPage .amh-song-links > :is(#qpSongVideoLink,#qpAnimeLink,#qpAddCustomListButton,#qpExtraSongInfo) {
  box-sizing:border-box;display:inline-grid;place-items:center;position:static;float:none;inset:auto;
  height:26px;min-width:26px;width:auto;aspect-ratio:auto;margin:0;padding:0 5px;
  background:var(--surface);border:1px solid var(--line);border-radius:0;box-shadow:none;transform:none;text-decoration:none
}
html.amh-playing #quizPage .amh-song-links > :is(#qpExtraSongInfo,#qpAddCustomListButton) {font-size:13px;line-height:1}
html.amh-playing #quizPage #qpSongInfoContainer .amh-song-rating {
  display:grid;grid-template-columns:minmax(24px,1fr) minmax(68px,2fr) minmax(24px,1fr);
  gap:4px;align-items:stretch;box-sizing:border-box;width:100%;height:auto;padding:0;margin:5px 0 0;overflow:visible
}
html.amh-playing #quizPage #qpSongInfoContainer .amh-song-rating::before,
html.amh-playing #quizPage #qpSongInfoContainer .amh-song-rating::after {content:none}
html.amh-playing #quizPage .amh-song-rating > :is(#qpUpvoteContainer,#qpDownvoteContainer,#qpReportContainer) {
  display:flex;align-items:center;justify-content:center;gap:4px;float:none;box-sizing:border-box;width:auto;height:28px;
  margin:0;padding:0 3px;border:1px solid var(--line);border-radius:0;background:var(--surface);color:var(--ink);box-shadow:none;transform:none
}
html.amh-playing #quizPage .amh-song-rating > div :is(i,p) {font-size:13px;line-height:1;transform:none;margin:0}
html.amh-playing #quizPage .amh-song-rating > #qpUpvoteContainer.selected {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
html.amh-playing #quizPage .amh-song-rating > #qpReportContainer.selected {background:var(--accent);color:var(--on-accent)}
html.amh-playing #quizPage .amh-song-rating > #qpDownvoteContainer.selected {background:var(--amh-paint-gameplay-793e49,#793e49);color:var(--amh-paint-gameplay-ffffff,white)}

html.amh-playing #quizPage .amh-quiz-round {
  display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px;align-items:stretch;
  width:min(100%,var(--roster-video-width,100%));height:42px;margin:5px auto 0
}
html.amh-playing #quizPage .amh-quiz-round > #qpCounter {
  grid-area:1/1;display:flex;align-items:center;justify-content:center;box-sizing:content-box;width:9ch;height:auto;margin:0;padding:0 6px;
  border-radius:0;box-shadow:none;white-space:nowrap
}
html.amh-playing #quizPage .amh-quiz-round-title {grid-area:1/2;min-width:0;position:relative;overflow:hidden;background:var(--surface)}
html.amh-playing #quizPage .amh-quiz-round:has(.amh-guess-countdown:not([hidden])) {height:auto;grid-template-rows:42px auto}
.amh-guess-countdown:not([hidden]) {
  grid-column:1/-1;display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:5px 12px;
  padding:8px 14px 10px;background:var(--paper);color:var(--ink);text-align:left
}
.amh-guess-countdown > span {font:500 10px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase}
.amh-guess-countdown {--countdown-ink:var(--amh-paint-gameplay-8eb7ff,#8eb7ff)}
.amh-guess-countdown > strong {color:var(--countdown-ink);font:700 22px/1 var(--font);font-variant-numeric:tabular-nums}
html:has(#amh-home[data-mode=white]) .amh-guess-countdown {--countdown-ink:var(--amh-paint-gameplay-314fa5,#314fa5)}
.amh-guess-countdown progress {grid-column:1/-1;width:100%;height:4px;appearance:none;border:0;background:var(--line);color:var(--countdown-ink)}
.amh-guess-countdown progress::-webkit-progress-bar {background:var(--line)}
.amh-guess-countdown progress::-webkit-progress-value {background:var(--countdown-ink)}
.amh-guess-countdown progress::-moz-progress-bar {background:var(--countdown-ink)}
html.amh-playing #quizPage .amh-quiz-round-title :is(#qpAnimeNameContainer,#qpAnimeNameHider) {
  box-sizing:border-box;position:absolute;inset:0;min-width:0;width:100%;height:100%;margin:0;transform:none;border:1px solid var(--line);border-radius:0
}
html.amh-playing #quizPage .amh-quiz-round-title #qpAnimeNameHider {z-index:1;font:700 21px/40px var(--font);text-align:center}
html.amh-playing #quizPage .amh-quiz-round-title #qpAnimeName {
  position:absolute;inset:50% 6px auto;width:calc(100% - 12px);min-width:0;margin:0;transform:translateY(-50%);
  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;height:auto;max-height:36px;overflow:hidden;
  overflow-wrap:anywhere;white-space:normal;text-align:center;font:700 15px/18px var(--font)!important
}
#amh-play-title-tip {
  position:fixed;inset:auto;box-sizing:border-box;width:max-content;max-width:calc(100vw - 8px);
  margin:0;padding:10px 12px;border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);
  overflow:auto;overflow-wrap:anywhere;overscroll-behavior:contain;font:13px/1.45 var(--font);text-align:start
}
#amh-play-title-tip b {display:block;color:var(--muted);font-size:12px}
#amh-play-title-tip ul {margin:3px 0 0;padding-inline-start:18px}
html.amh-playing #quizPage:has(.amh-quiz-round) #qpCounterShadowHider:empty {display:none}
html.amh-playing #quizPage #qpSongInfoContainer :is(h3,h4,h5,p) {max-width:100%;margin:4px 0;line-height:1.4;text-shadow:none}
html.amh-playing #quizPage #qpSongInfoContainer :is(h3,h4,h5) {font:600 12px/1.4 var(--font);color:var(--muted)}
html.amh-playing #quizPage #qpSongInfoContainer :is(#qpSongName,#qpSongArtist,#qpSongType) {
  height:auto;white-space:normal;font:600 14px/1.45 var(--font)!important;color:var(--ink);margin-bottom:8px
}
html.amh-playing #quizPage #qpSongInfoContainer:has(#qpInfoHider:not(.hide,.hidden,[hidden])) > :not(:has(#qpInfoHider),#qpInfoHider,#qpSongInfoLinkRow) {visibility:hidden}
html.amh-playing #quizPage #qpSongInfoContainer #qpSongType[data-i18ndata*=".song_type."] {
  display:inline-block;width:fit-content;max-width:100%;box-sizing:border-box;padding:2px 6px;color:var(--amh-paint-gameplay-ffffff,white);background:var(--song-type-fill,var(--accent))
}
#qpSongType[data-i18ndata*=".song_type.opening"] {--song-type-fill:var(--amh-paint-gameplay-245849,#245849)}
#qpSongType[data-i18ndata*=".song_type.ending"] {--song-type-fill:var(--amh-paint-gameplay-594173,#594173)}
#qpSongType[data-i18ndata*=".song_type.insert"] {--song-type-fill:var(--amh-paint-gameplay-765226,#765226)}
html.amh-playing #quizPage #qpInfoHider {background:var(--paper);color:var(--muted);border-radius:0;font-size:0;z-index:1}
html.amh-playing #quizPage #qpInfoHider > * {visibility:hidden}
html.amh-playing #quizPage #qpInfoHider::after {content:"Awaiting reveal";position:absolute;top:8px;left:5px;font:13px/1.4 var(--font)}
.amh-play-media {--media-label:8ch;color:var(--ink);font:600 12px/1.35 var(--font)}
.amh-play-media > label,.amh-play-volume {
  display:grid;grid-template-columns:var(--media-label) minmax(0,1fr);align-items:center;gap:5px;margin:7px 0 0;font:inherit
}
.amh-play-volume {grid-template-columns:var(--media-label) minmax(0,1fr) auto}
.amh-play-media .amh-play-volume button {min-width:calc(6ch + 18px);white-space:nowrap}
.amh-play-volume label {margin:0;font:inherit}
.amh-play-media :is(select,button) {
  box-sizing:border-box;width:100%;min-width:0;height:28px;margin:0;padding:0 4px;border:1px solid var(--line);border-radius:0;
  background:var(--paper);color:var(--ink);font:inherit;cursor:pointer
}
.amh-play-media button[aria-pressed=true] {background:var(--accent);color:var(--on-accent)}
#amh-play-range {box-sizing:border-box;appearance:none;width:100%;min-width:0;margin:0;height:24px;background:transparent;cursor:pointer}
#amh-play-range::-webkit-slider-runnable-track {height:5px;background:linear-gradient(to right,var(--info) var(--fill),var(--line) var(--fill))}
#amh-play-range::-moz-range-track {height:5px;background:linear-gradient(to right,var(--info) var(--fill),var(--line) var(--fill))}
#amh-play-range::-webkit-slider-thumb {appearance:none;width:11px;height:11px;margin-top:-3px;background:var(--info);border:1px solid var(--paper);border-radius:0}
#amh-play-range::-moz-range-thumb {box-sizing:border-box;width:11px;height:11px;background:var(--info);border:1px solid var(--paper);border-radius:0}
html.amh-playing #quizPage.amh-play-compact {--play-sidebar:0px}
html.amh-playing #quizPage.amh-play-compact .topMenuBar {gap:3px;overflow-x:auto}
html.amh-playing #quizPage.amh-play-compact .topMenuBar > * {flex-shrink:0}
html.amh-playing #quizPage.amh-play-compact .amh-play-rail-toggle {display:inline-block!important}
html.amh-playing #quizPage.amh-play-compact .amh-play-rail {display:none!important;width:min(245px,90%);z-index:5}
html.amh-playing #quizPage.amh-play-compact[data-amh-rail="amh-play-details"] .amh-play-rail {display:flex!important}

/* The native vote controller owns .open, .voted, the result and the timer. */
html.amh-playing #qpReturnLobbyVoteContainer {
  position:fixed;inset:auto auto max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));z-index:15;box-sizing:border-box;
  width:min(210px,calc(100vw - 16px));height:auto;margin:0;padding:0 0 3px;overflow:hidden;
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;
  box-shadow:none;text-shadow:none;transform:none;transition:none;text-align:start
}
html.amh-playing:has(#chatContainer.amh-chat-dock:not(.amh-retracted) .chatBox) #qpReturnLobbyVoteContainer {
  bottom:calc(max(8px,env(safe-area-inset-bottom)) + var(--amh-chat-strip-height))
}
html.amh-playing #qpReturnLobbyVoteContainer:not(.open) {display:none}
html.amh-playing #qpReturnLobbyVoteContainer :is(.leftVoteHeader,.leftVoteResultText) {
  box-sizing:border-box;width:auto;margin:0;padding:8px 10px;overflow-wrap:anywhere;
  font:600 13px/1.4 var(--font);text-align:start;text-shadow:none
}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteHeader {background:var(--accent);color:var(--on-accent)}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteReturnButtonContainer:not(.hide,.hidden,[hidden]) {
  display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px
}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteReturnButtonContainer::before,
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteReturnButtonContainer::after {content:none}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButton {
  display:grid;place-items:center;position:relative;inset:auto;box-sizing:border-box;
  float:none;width:100%;min-height:30px;margin:0;padding:3px 6px;border:1px solid var(--line);
  background:var(--paper);color:var(--ink);border-radius:0;transform:none;box-shadow:none;text-shadow:none;cursor:pointer
}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButton::before,
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButton::after {content:none}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButton > * {margin:0;transform:none;font:600 13px/1.3 var(--font)}
html.amh-playing #qpReturnLobbyVoteContainer:not(.voted) .leftVoteButton:hover {background:var(--hover);border-color:var(--info)}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButtonYes.selected {background:var(--amh-paint-gameplay-285c49,#285c49);color:var(--amh-paint-gameplay-ffffff,#fff)}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteButtonNo.selected {background:var(--amh-paint-gameplay-793e49,#793e49);color:var(--amh-paint-gameplay-ffffff,#fff)}
html.amh-playing #qpReturnLobbyVoteContainer .leftVoteTimerBar {position:absolute;inset:auto auto 0 0;width:100%;height:3px;background:var(--info);border-radius:0}

/* Share the center column between playback, answer entry, and the entire roster. */
html.amh-playing #quizPage.amh-play-roster {
  & #qpVideoContainer {box-sizing:border-box;width:min(100%,var(--roster-video-width));height:auto;aspect-ratio:16/9;padding:0;margin-inline:auto}
  & #qpAvatarRow {
    position:absolute;inset:auto 6px var(--roster-bottom) calc(var(--play-sidebar) + 6px);
    width:auto;height:calc(var(--roster-height) + var(--pin-height,0px))!important;margin:0;padding:0;isolation:isolate;z-index:0
  }
  & #qpAvatarRowAvatarContainer {
    display:grid;grid-template-columns:repeat(var(--roster-cols),minmax(0,1fr));
    grid-template-rows:repeat(var(--roster-rows),minmax(0,1fr));gap:4px;width:100%;height:var(--roster-height);text-align:start
  }
  & .amh-pinned-row:not(:empty) {
    display:flex;gap:4px;box-sizing:border-box;width:100%;height:clamp(76px,12dvh,116px);
    padding-bottom:4px;overflow:auto hidden;overscroll-behavior-x:contain;
    scrollbar-width:thin;scrollbar-color:var(--line) var(--paper)
  }
  & .amh-pinned-row:empty {display:none}
  & .amh-pinned-row > .amh-pinned-tile {flex:1 0 min(195px,100%)}
  & #qpAvatarRowAvatarContainer > .qpAvatarContainerOuter,& .amh-pinned-row > .amh-pinned-tile {
    position:relative;inset:auto;transform:none;box-sizing:border-box;width:100%!important;height:100%!important;
    min-width:0;max-width:none!important;max-height:none!important;margin:0;overflow:hidden;
    background:var(--paper);border:1px solid var(--line);border-radius:0;box-shadow:none;container-type:size
  }
  & #qpAvatarRowAvatarContainer > .amh-roster-group.hide {display:block!important}
  & #qpAvatarRowAvatarContainer > .qpAvatarContainerOuter[data-amh-pin-source] {display:none!important}
  & #qpAvatarRowAvatarContainer > .qpAvatarContainerOuter.amh-current-player {
    border-color:var(--info);outline:2px solid var(--info);outline-offset:-2px
  }
  & #qpAvatarRowAvatarContainer.amh-gameplay-roster-scroll {
    grid-template-rows:repeat(var(--roster-rows),112px);overflow-x:hidden;overflow-y:auto;
    overscroll-behavior:contain;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:var(--line) var(--paper)
  }
  & #qpAvatarRowAvatarContainer.amh-lives-teams {grid-template-rows:var(--team-tracks);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
  & #qpAvatarRowAvatarContainer.amh-lives-teams > :is(.amh-team-lives,.qpAvatarContainerOuter) {
    position:relative;justify-self:start;left:calc((100% + 4px) * var(--team-start));
    width:calc((100% + 4px) * var(--team-span) - 4px)!important
  }
  & .amh-lives-teams :is(.amh-player-lives,.amh-play-team) {display:none!important}
  & .amh-team-lives {box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0;padding:0 5px;border:1px solid var(--line);border-left:3px solid var(--team-stripe,hsl(var(--team-hue) 48% 55%));background:var(--surface);color:var(--ink);font:700 12px/1 var(--font)}
  & .qpAvatarContainer {position:absolute;inset:0;width:100%;height:100%;margin:0}
  & .qpAvatarImageContainer {
    position:absolute;inset:0;width:100%;height:100%;
    margin:0;box-shadow:none;background:transparent
  }
  & :is(.qpAvatarContainerOuter,.amh-pinned-tile) {--picture:clamp(21px,17cqw,26px)}
  & .qpAvatarContainerOuter :is(.qpAvatarImageInnerContainer,.qpAvatarBackgroundContainer,.qpAvatarOverlayImage,.qpAvatarImageContainer > .particleEmiter) {display:none!important}
  & .amh-play-portrait {
    position:absolute;left:4px;top:3px;pointer-events:none;
    box-sizing:border-box;width:var(--picture);aspect-ratio:1;overflow:hidden;background:var(--surface);border:1px solid var(--line)
  }
  & .amh-play-portrait::before {
    content:"";position:absolute;inset:0;color:var(--muted);
    background:radial-gradient(circle at 50% 34%,currentColor 0 18%,transparent 19%),
      radial-gradient(ellipse 46% 39% at 50% 94%,currentColor 98%,transparent)
  }
  & .amh-play-portrait img {position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0}
  & .amh-play-portrait.loaded::before {content:none}
  & .amh-play-portrait.loaded img {opacity:1}
  & .qpAvatarContainerOuter:has(> .amh-player-details) :is(.qpAvatarInfoBarOuter,.qpAvatarAnswerContainer,.qpAvatarAnswerTimeContainer,.qpAvatarStatusOuterContainer,.qpAvatarLootedStatusOuterContainer) {
    visibility:hidden;pointer-events:none
  }
  & .amh-player-details {
    position:absolute;inset:3px 4px;display:grid;gap:2px;
    grid-template:var(--picture) minmax(0,1fr) 17px / minmax(0,1fr);
    pointer-events:none;min-width:0;color:var(--ink);font:12px/15px var(--font);text-align:start
  }
  & .amh-player-heading,& .amh-player-meta,& .amh-player-result {display:flex;align-items:center;gap:4px;min-width:0}
  & .amh-player-heading {
    box-sizing:border-box;width:100%;margin:0;padding:0 0 0 calc(var(--picture) + 5px);
    border:0;background:transparent;text-align:left;color:inherit;font:inherit;pointer-events:auto;cursor:pointer
  }
  & .amh-player-heading:hover b {color:var(--info);text-decoration:underline}
  & .amh-player-meta {overflow:hidden}
  & .qpAvatarContainerOuter:has(> .amh-player-details) .qpLiftContainer {display:none!important}
  & .amh-player-heading b,& .amh-player-answer,& .amh-player-list {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  & .amh-player-heading b {font:700 15px/18px var(--font)}
  & .amh-player-level {flex:none;color:var(--muted);font:12px/16px var(--font);white-space:nowrap}
  & .amh-player-points {margin-left:auto;flex:none;padding:1px 4px;background:var(--surface);color:var(--info);font:700 13px/16px var(--font)}
  &:has(.amh-lives-scores) .amh-player-points {display:none}
  & .amh-player-meta,& .amh-player-list,& .amh-player-time {color:var(--muted);font-size:11px;line-height:14px}
  & .amh-play-team {padding:0 4px;background:var(--team-fill,hsl(var(--team-hue) 45% 32%));color:var(--amh-paint-gameplay-ffffff,white);font-weight:bold}
  & .amh-player-time {display:grid;place-items:center;box-sizing:border-box;width:52px;height:17px;margin-left:auto;flex:none;background:var(--amh-paint-gameplay-454955,#454955);color:var(--amh-paint-gameplay-ffffff,#fff);font:600 11px/1 var(--font);font-variant-numeric:tabular-nums}
  & .amh-player-details .amh-player-time:empty {display:grid;visibility:hidden}
  & .amh-player-answer {
    display:block;flex:1;text-align:start;border:0;background:transparent;border-radius:0;
    margin:0;padding:0;color:inherit;opacity:1;font:inherit
  }
  & .amh-player-answer:enabled {pointer-events:auto;cursor:pointer;text-decoration:underline}
  & .amh-player-result {overflow:hidden;padding:0 4px;background:color-mix(in srgb,var(--paper) 87%,var(--ink));pointer-events:auto}
  & .amh-player-result:has(.amh-player-answer:empty) {pointer-events:none}
  & .amh-player-answer:disabled {pointer-events:none}
  & .amh-player-details[data-result=correct] .amh-player-result {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
  & .amh-player-details[data-result=wrong] .amh-player-result {background:var(--amh-paint-gameplay-793e49,#793e49);color:var(--amh-paint-gameplay-ffffff,white)}
  & .amh-player-list:not(:empty)::before {content:"List · "}
  & .amh-player-details :is(span:not(.amh-player-time),button):empty {display:none}
  & .qpScoreBoardEntry {overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  & .qpScoreBoardEntry > p {font:600 12px/1.3 var(--font)!important;text-shadow:none}
  & .qpTeamStandingItem::before {content:none}
  & .qpTeamStandingNumber {font:700 12px/18px var(--font);background:var(--tab);color:var(--tab-ink);text-align:center;text-shadow:none}
  & .qpVoteSkipGlowContainer {display:none}
  & .qpSkipContainer .qpVoteSkip {
    box-sizing:border-box;left:0;padding:0;width:54px;border:1px solid var(--line);
    background:var(--surface);color:var(--ink);transform:translateX(-110%);transition:none;box-shadow:none
  }
  & .qpSkipContainer:is(.highlight,:hover):not(.votePreview,.preDisable) .qpVoteSkip {transform:none}
  & .qpSkipContainer .qpVoteSkip.toggled {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
  & .qpVoteSkip > p {display:grid;place-items:center;float:none;width:100%;height:100%;margin:0;transform:none;font:700 12px/1.15 var(--font)}
}
.amh-player-menu:not(:popover-open),.amh-player-menu [hidden],.amh-pinned-players[hidden] {display:none!important}
.amh-player-menu {
  position:fixed;inset:auto;margin:0;padding:4px;box-sizing:border-box;width:min(180px,94vw);
  border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);
  box-shadow:3px 3px 0 var(--shadow);font:600 13px/1.4 var(--font);text-align:left
}
.amh-player-menu strong {display:block;padding:6px 8px;margin-bottom:4px;overflow-wrap:anywhere;background:var(--surface)}
.amh-player-menu button,.amh-pinned-players button {
  border:0;border-radius:0;background:transparent;color:inherit;font:inherit;cursor:pointer
}
.amh-player-menu button:not([hidden]) {display:block;width:100%;padding:6px 8px;text-align:left}
.amh-player-menu button:hover,.amh-player-menu button:focus-visible,
.amh-pinned-players button[aria-pressed=true] {background:var(--accent);color:var(--on-accent)}
.amh-pinned-players:not([hidden]) {
  display:flex;align-items:center;gap:8px;box-sizing:border-box;height:36px;padding-bottom:5px;
  color:var(--ink);font:600 12px/1 var(--font);text-align:left
}
.amh-pinned-players > div {display:flex;min-width:0;gap:5px;overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
.amh-pinned-players > div > div {display:flex;flex:none;align-items:stretch;background:var(--surface);border:1px solid var(--line)}
.amh-pinned-players button {padding:0 8px;height:24px;max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.amh-pinned-players button+button {display:grid;place-items:center;border-left:1px solid var(--line);width:24px;padding:0;font-size:16px}
.amh-pinned-players button:hover {background:var(--hover);color:var(--ink)}
html.amh-playing #quizPage #qpStandingItemContainer .qpStandingItem[data-amh-player] {
  pointer-events:auto;cursor:pointer;z-index:1
}
html.amh-playing #quizPage .qpStandingItem[data-amh-player]:hover .qpsPlayerName {text-decoration:underline}
html.amh-playing #quizPage #qpStandingItemContainer .qpStandingItem[data-amh-pinned],
html.amh-playing #quizPage.amh-play-roster .amh-pinned-row > .amh-pinned-tile[data-amh-pinned] {
  box-shadow:inset 3px 0 var(--amh-paint-gameplay-e5b35a,#e5b35a);background:color-mix(in srgb,var(--paper) 90%,var(--amh-paint-gameplay-e5b35a,#e5b35a))
}
html.amh-playing #quizPage #qpStandingItemContainer .qpStandingItem[data-amh-focused],
html.amh-playing #quizPage.amh-play-roster .amh-pinned-row > .amh-pinned-tile[data-amh-focused] {
  outline:2px solid var(--accent);outline-offset:-2px;box-shadow:inset 4px 0 var(--accent);
  background:color-mix(in srgb,var(--paper) 75%,var(--accent))
}
@container (min-height:72px) {
  html.amh-playing #quizPage.amh-play-roster .amh-player-details {
    --answer-lines:2
  }
  html.amh-playing #quizPage.amh-play-roster .amh-player-answer {
    display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--answer-lines);white-space:normal;overflow-wrap:anywhere;line-height:13px
  }
}
@container (min-height:86px) {
  html.amh-playing #quizPage.amh-play-roster .amh-player-details {--answer-lines:3}
}
@container (min-height:100px) {
  html.amh-playing #quizPage.amh-play-roster .amh-player-details {--answer-lines:4}
}
@container (max-height:65px) {
  html.amh-playing #quizPage.amh-play-roster .amh-player-details {gap:0;font-size:11px;line-height:13px}
  html.amh-playing #quizPage.amh-play-roster .amh-player-heading b {line-height:14px}
  html.amh-playing #quizPage.amh-play-roster :is(.amh-player-meta,.amh-player-time,.amh-player-list) {line-height:12px}
}
@container (max-width:165px) {
  html.amh-playing #quizPage.amh-play-roster .amh-player-heading {gap:2px}
  html.amh-playing #quizPage.amh-play-roster .amh-player-heading b {font-size:12px}
  html.amh-playing #quizPage.amh-play-roster :is(.amh-player-level,.amh-player-points) {font-size:10px}
}

/* The button and input share the original video-aligned outer width. */
html.amh-playing #quizPage #qpAnswerInputContainer:has(> .amh-play-skip:not([hidden])) {
  --skip-width:clamp(68px,8vw,90px);
  padding:0 0 0 calc(var(--skip-width) + 5px);border:0;background:transparent;box-shadow:none;
  & #qpInputSkipContainer {display:none!important}
  & .awesomplete {box-sizing:border-box;width:100%;border:1px solid var(--line);background:var(--paper)}
  & .awesomplete:focus-within {border-color:var(--info)}
  & #qpAnswerInput {width:100%;margin:0;box-sizing:border-box;min-height:32px}
}
.amh-play-skip {
  position:absolute;inset:0 auto 0 0;width:var(--skip-width);margin:0;padding:0 3px;box-sizing:border-box;
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;font:700 12px/1.2 var(--font)
}
.amh-play-skip:enabled {cursor:pointer}
.amh-play-skip[aria-pressed=true] {background:var(--accent);color:var(--on-accent)}
.amh-play-skip:disabled {opacity:.65}

html.amh-playing #particleContainer {visibility:hidden;pointer-events:none}
html.amh-playing #quizPage > .topMenuBar {overflow-x:auto;scrollbar-width:none}
html.amh-playing #quizPage > .topMenuBar > * {flex-shrink:0}
html.amh-playing #quizPage .topMenuBar :is(button,[data-amh-label],.qpOption,#qpOptionContainer) {
  box-sizing:border-box;height:34px;min-height:34px;max-height:34px;margin-block:0;white-space:nowrap
}
html.amh-playing #quizPage #qpOptionContainer {width:auto!important;flex:none;padding:0}
html.amh-playing #quizPage #qpOptionContainer > div:not(#qpOptionContainerHider) {display:flex;align-items:center;gap:4px;width:auto}
html.amh-playing #quizPage #qpOptionContainer :is(.qpCaseBtn,#qpLifeToggle) {display:none!important}
html.amh-playing #quizPage .topMenuBar :is(.amh-play-panel-button,.amh-case-buttons button) {
  padding:0 8px;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:0;font:600 13px/1 var(--font)
}
.amh-play-icon-tools,.amh-case-buttons {display:flex;align-items:center;gap:4px}
.amh-play-icon-tools button {margin:0}
.amh-play-icon-tools svg {display:block}
html.amh-playing #quizPage .topMenuBar :is(.amh-case-buttons button,.amh-toolbar-icon) {display:grid;place-items:center;flex:0 0 34px;width:34px;padding:0}
html.amh-playing #quizPage .topMenuBar .amh-toolbar-icon {font-size:18px}
html.amh-playing #quizPage:has(#amh-play-counter:popover-open) .amh-toolbar-icon {background:var(--accent);color:var(--on-accent)}
html.amh-playing #quizPage .topMenuBar .amh-case-buttons button[aria-pressed=true],
html.amh-playing #quizPage #qpJoinButton[data-amh-label] {background:var(--accent);color:var(--on-accent)}
html.amh-playing #quizPage #qpJoinButton.disabled {opacity:.55;pointer-events:none}
.amh-play-panel {
  position:fixed;inset:50% auto auto 50%;transform:translate(-50%,-50%);margin:0;padding:0;
  width:min(350px,94vw);max-height:90dvh;overflow:auto;box-sizing:border-box;border:1px solid var(--line);
  background:var(--surface);color:var(--ink);font:13px/1.4 var(--font);text-align:left
}
.amh-play-panel > header {display:flex;align-items:center;justify-content:space-between;padding:6px 8px 6px 12px;background:var(--accent);color:var(--on-accent);font-weight:bold;touch-action:none;cursor:move}
.amh-play-panel > div {padding:12px}
.amh-credit-panel h3 {margin:0;font:700 16px/1.4 var(--font);overflow-wrap:anywhere}
.amh-credit-panel h4 {margin:12px 0 4px;color:var(--muted);font:600 12px/1.4 var(--font)}
.amh-credit-panel ul {display:flex;flex-wrap:wrap;gap:4px 6px;list-style:none;padding:0;margin:0}
.amh-credit-panel li {max-width:100%;overflow-wrap:anywhere}
.amh-credit-panel li button {max-width:100%;white-space:normal;text-align:start}
.amh-credit-panel > div > button {margin-bottom:8px}
.amh-quiz-round-title[role=button],#quizPage .amh-play-info #qpSongArtist.aicTrigger {cursor:pointer}
#quizPage .amh-play-info #qpSongArtist {width:fit-content;max-width:100%}
.amh-play-panel:not(:popover-open) {display:none!important}
.amh-play-panel button,.amh-counter input[type=text] {border:1px solid var(--line);border-radius:0;background:var(--paper);color:var(--ink);padding:4px 8px;font:inherit}
.amh-play-panel > header button {display:grid;place-items:center;width:26px;height:26px;padding:0;background:transparent;color:inherit;line-height:1}
#amh-play-counter {width:min(232px,calc(100vw - 12px))}
#amh-play-counter .amh-counter-dock-action {width:auto;padding:0 7px;margin-left:auto;margin-right:5px}
html:not(:has(#chatContainer.amh-chat-dock)) .amh-counter-dock-action {display:none}
#amh-play-counter[data-docked] {
  left:clamp(0px,var(--counter-left),max(0px,100vw - min(232px,100vw - 12px)))!important;
  top:auto!important;bottom:var(--counter-bottom);max-height:calc(100dvh - var(--counter-bottom));transform:none
}
#amh-play-counter[data-docked] header {cursor:default}
.amh-counter {display:grid;gap:6px}
.amh-counter form {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 6px;margin:0}
.amh-counter form label {grid-column:1/-1;margin:0}
.amh-counter form input,.amh-counter form button {box-sizing:border-box;height:30px;min-width:0;width:100%;margin:0}
.amh-counter-teams {max-height:28vh;overflow:auto}
.amh-counter-teams:empty {display:none}
.amh-counter-teams > div,.amh-counter-lives > div {display:grid;align-items:center;justify-content:center;gap:3px}
.amh-counter-teams > div {grid-template-columns:4ch 26px minmax(3ch,auto) 26px;padding:3px 0;border-bottom:1px solid var(--hover)}
.amh-counter-lives,.amh-counter-broadcast {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.amh-counter-lives > div {grid-template-columns:26px minmax(2ch,auto) 26px;padding:3px 0;background:var(--paper)}
.amh-counter-teams button,.amh-counter-lives button {display:grid;place-items:center;width:26px;height:26px;padding:0}
.amh-counter output {display:block;padding:0;margin:0;text-align:center;color:var(--ink);font:inherit;font-variant-numeric:tabular-nums}
.amh-counter-broadcast button[aria-pressed=true] {background:var(--accent);color:var(--on-accent)}
.amh-counter output[data-band=empty] {color:var(--amh-paint-gameplay-e88891,#e88891)}.amh-counter output[data-band=low] {color:var(--amh-paint-gameplay-e3bd63,#e3bd63)}
.amh-counter output[data-band=ok] {color:var(--amh-paint-gameplay-71b48b,#71b48b)}.amh-counter h4 {margin:4px 0 0;padding-top:6px;border-top:1px solid var(--line);font:inherit;font-weight:bold}

html.amh-playing #quizPage .qpHintContainer {clip-path:none;justify-content:flex-start;gap:2px;pointer-events:none;padding:0 3px 2px}
html.amh-playing #quizPage .amh-player-meta > .qpHintContainer {position:static;width:auto;min-width:0;overflow:hidden;padding:0}
html.amh-playing #quizPage .amh-player-meta > .qpHintContainer:not(:has(.qpPlayerHint:not(.hide,.hidden,[hidden]))) {display:none}
html.amh-playing #quizPage .qpPlayerHint {
  display:grid;place-items:center;float:none;box-sizing:border-box;width:auto;min-width:18px;max-width:none;padding:0 3px;
  height:17px;border:1px solid var(--line);background:var(--tab);color:var(--tab-ink);font:700 11px/1 var(--font);transform:none
}
html.amh-playing #quizPage :is(.qpPlayerHint,.qpAmqHintButton,#qpAmqHintText,.qpJamVoteCategoryOption)::before {content:none!important}
html.amh-playing #quizPage #qpAmqHintContainer {background:var(--surface);color:var(--ink);font:13px/1.3 var(--font)}
html.amh-playing #quizPage #qpAmqHintText,html.amh-playing #quizPage .qpAmqHintButton {
  display:inline-flex;align-items:center;justify-content:center;gap:4px;float:none;position:relative;
  margin:2px;padding:4px 6px;width:auto;border:1px solid var(--line);background:var(--paper);color:var(--ink);transform:none
}
html.amh-playing #quizPage :is(.qpAmqHintButtonCost,#qpAmqHintSongPointContainer,#qpAmqHintSongPointText) {
  position:static;transform:none;border-radius:0;background:var(--tab);color:var(--tab-ink);height:auto;aspect-ratio:auto;padding:2px 4px;font:inherit
}
html.amh-playing #quizPage .qpAmqHintButton.used {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
html.amh-playing #quizPage #qpJamVoteContainer {background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:none;transition:none;font:13px/1.3 var(--font)}
html.amh-playing #quizPage #qpJamVoteHeader {height:32px;background:var(--accent);color:var(--on-accent)}
html.amh-playing #quizPage #qpJamVoteHeader h1 {position:static;transform:none;padding:0 40px 0 8px;text-align:left;font:700 14px/32px var(--font)}
html.amh-playing #quizPage #qpJamVoteLowerButton {background:var(--surface);color:var(--ink);border:1px solid var(--line);font-size:18px;transition:none}
html.amh-playing #quizPage #qpJamVoteInnerContainer {box-sizing:border-box;height:calc(100% - 32px);padding:6px;background:var(--paper);overflow:auto}
html.amh-playing #quizPage .qpJamVoteCategoryContainer {box-sizing:border-box;height:auto;min-height:50%;padding:4px 0;border-bottom:1px solid var(--line)}
html.amh-playing #quizPage .qpJamVoteCategoryHeader {display:flex;align-items:baseline;gap:8px;height:auto;text-align:left}
html.amh-playing #quizPage .qpJamVoteCategoryName {font:bold 13px var(--font)}
html.amh-playing #quizPage .qpJamVoteCategoryExtraLine {margin:0;color:var(--muted);opacity:1;font:12px var(--font)}
html.amh-playing #quizPage .qpJamVoteCategoryOptions {display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);align-items:start;gap:4px;height:auto;padding-top:6px}
html.amh-playing #quizPage .qpJamVoteCategoryOptionContainer {margin:0;width:100%;min-width:0}
html.amh-playing #quizPage .qpJamVoteCategoryOption {
  box-sizing:border-box;height:auto;min-height:28px;padding:3px;border:1px solid var(--line);background:var(--surface);color:var(--ink);transform:none
}
html.amh-playing #quizPage .qpJamVoteCategoryOptionTextContainer {width:100%;height:auto;min-height:1.4em;overflow:hidden}
html.amh-playing #quizPage .qpJamVoteCategoryOptionText {margin:0;padding:0;font:600 12px/1.35 var(--font)}
html.amh-playing #quizPage .qpJamVoteCategoryOption.selected {background:var(--accent);color:var(--on-accent)}
html.amh-playing #quizPage #qpJamVoteThemeContainer.displayResult .winVote .qpJamVoteCategoryOption {background:var(--amh-paint-gameplay-275744,#275744);color:var(--amh-paint-gameplay-ffffff,white)}
html.amh-playing #quizPage .qpJamVoteCategoryVoteContainer {margin:0;min-height:26px;height:auto}
html.amh-playing #quizPage .qpJamVoteCategoryVoteInner {border-radius:0;box-shadow:none}

#amh-home {background-image:var(--amh-home-image,none);background-size:cover;background-position:center;background-repeat:no-repeat}
html.amh-has-custom-background.amh-custom-game-background :is(#roomBrowserPage,#lobbyPage,#quizPage,#expandLibraryPage,#customQuizCreatorPage) {background-image:var(--amh-home-image);background-position:center;background-size:cover;background-repeat:no-repeat}
#amh-home [data-home-action][hidden], #amh-home .amh-play:not(:has(.amh-mode:not([hidden]))) {display:none!important}
@media(min-width:961px) {#amh-home .amh-layout:not(:has(.amh-mode:not([hidden]))) {grid-template-columns:minmax(244px,1fr) minmax(194px,1fr)}}
#settingModal .amh-design-tab {
  width:100%;padding:10px 12px;border:1px solid transparent;background:transparent;color:var(--muted);
  text-align:left;font:700 14px/1.3 var(--font)
}
#settingModal .amh-design-tab:hover {background:var(--hover);color:var(--ink)}
#settingModal .amh-design-tab[aria-expanded=true] {background:var(--tab);color:var(--tab-ink);border-color:var(--line);box-shadow:inset 3px 0 var(--accent)}
#settingModal.amh-design-open .tabContainer>.tab.selected {background:transparent;color:var(--muted);box-shadow:none;border-color:transparent}
#settingModal.amh-design-open .amh-settings-body:not(.amh-design-panel),#settingModal .amh-design-panel[hidden] {display:none!important}
#settingModal .amh-design-panel section {padding:0 0 16px;margin:0 0 16px;border-bottom:1px solid var(--line)}
#settingModal .amh-design-panel h3 {font:700 15px/1.4 var(--font);margin:0 0 9px}
#settingModal .amh-design-options {display:flex;flex-wrap:wrap;gap:5px}
#settingModal .amh-design-modes {margin-bottom:12px}
#settingModal .amh-design-panel .amh-design-scope {display:flex;align-items:center;gap:6px;margin:6px 0;font:inherit}
#settingModal .amh-design-scope input {position:static;appearance:auto;opacity:1;width:15px;height:15px;margin:0;accent-color:var(--accent)}
#settingModal .amh-design-panel :is(button,select),#settingModal .amh-design-panel input::file-selector-button {
  min-height:30px;padding:4px 9px;color:var(--ink);border:1px solid var(--line);background:var(--paper);font:inherit;cursor:pointer
}
#settingModal .amh-design-panel button[aria-pressed=true] {color:var(--on-accent);background:var(--accent)}
#settingModal .amh-design-panel button:hover {border-color:var(--info)}
#settingModal .amh-design-panel input[type=file] {display:inline-block;max-width:100%;padding:0;margin:0 6px 6px 0;font:inherit;color:var(--muted)}
#settingModal .amh-design-status {display:block;margin-top:4px;color:var(--muted)}
#settingModal .amh-design-colors {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:5px 14px}
#settingModal .amh-design-colors label {display:flex;align-items:center;gap:8px;margin:0;min-width:0;font:inherit}
#settingModal .amh-design-colors input[type=color] {width:36px;height:28px;padding:2px;border:1px solid var(--line);background:var(--paper);cursor:pointer}
#settingModal .amh-design-panel details {margin:12px 0}
#settingModal .amh-design-panel summary {cursor:pointer;color:var(--info)}
#settingModal .amh-design-panel details > label {margin:8px 0}
@media(max-width:760px) {#settingModal .tabContainer .amh-design-tab {flex:1 0 auto;width:auto;padding:8px 6px;text-align:center;font-size:13px}}

/* Both picker variants retain their original AMQ listeners and host permissions. */
#lobbyPage :is(#lnSettingSongPoolContainer,#lnSettingCommunityQuizContainer) {
  box-sizing:border-box;top:calc(100% + 4px);right:0;left:auto;transform:none;clip-path:none;
  width:min(310px,calc(100vw - 20px));min-height:0;max-height:min(60vh,440px);overflow:auto;
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:2px 2px 0 var(--shadow);
  text-align:left;font:13px/1.4 var(--font);text-shadow:none;z-index:15;scrollbar-width:thin
}
#lobbyPage #lnSettingSongPoolContainer * {text-shadow:none;border-radius:0}
#lobbyPage #lnSettingSongPoolTitle {padding:6px 9px;color:var(--on-accent);background:var(--accent);border-color:var(--line);font:700 14px/1.4 var(--font)}
#lobbyPage #lnSettingSongPoolListTopContainer {border:0;cursor:auto}
#lobbyPage :is(#lnSettingSongPoolListTopAddContainer,#lnSettingSongPoolListTopSuggestContainer,.lnSettingSongPoolOption) {
  margin:6px;padding:4px 8px;min-height:28px;height:auto;background:var(--paper);color:var(--ink);
  font:700 13px/1.4 var(--font);border:1px solid var(--line);text-align:center;cursor:pointer
}
#lobbyPage #lnSettingSongPoolListTopAddContainer.active,#lobbyPage #lnSettingSongPoolListTopSuggestContainer.active,
#lobbyPage #lnSettingSongPoolListSelectorOptionContainer .selected {background:var(--tab);color:var(--tab-ink)}
#lobbyPage #lnSettingSongPoolListSelectorContainerOuter {position:static;transform:none;clip-path:none;pointer-events:auto}
#lobbyPage .lnSettingSongPoolListDropdownContainer {display:none;position:static;transform:none;transition:none;background:var(--paper);color:var(--ink);box-shadow:none;height:auto}
#lobbyPage .lnSettingSongPoolListDropdownContainer.open {display:flex;flex-direction:column}
#lobbyPage #lnSettingSongPoolListSelectorOptionContainer {display:grid;grid-template-columns:1fr 1fr;border-block:1px solid var(--line)}
#lobbyPage .lnSettingSongPoolListSelectorOption {padding:6px 4px;text-align:center;font:700 13px var(--font);cursor:pointer}
#lobbyPage .lnSettingSongPoolListSelectorOption::before {display:none}
#lobbyPage :is(.lnSettingSongPoolListSelectorEntry,.lnSettingSongPoolListEntry) {gap:6px;padding:5px 8px;border-bottom:1px solid var(--line)}
#lobbyPage :is(.lnSettingSongPoolListSelectorEntry,.lnSettingSongPoolListSelectorOption,.lnSettingSongPoolOption):hover {background:var(--hover)}
#lobbyPage :is(.lnSettingSongPoolListSelectorEntryTextContainer,.lnSettingSongPoolListEntryText) {min-width:0}
#lobbyPage :is(.lnSettingSongPoolListSelectorEntryPlayerName,.lnSettingSongPoolListSelectorEntryListName,.lnSettingSongPoolListEntryText) {font:700 13px/1.4 var(--font);height:auto;width:auto;overflow-wrap:anywhere}
#lobbyPage :is(.lnSettingSongPoolListSelectorEntryListUsername,.lnSettingSongPoolListSelectorEmptyMessage,#lnSettingSongPoolListEmptyMessage) {color:var(--muted);font:12px/1.4 var(--font);opacity:1}
#lobbyPage #lnSettingSongPoolListModeContainer,#lobbyPage #lnSettingSongPoolListTopContainer {flex-shrink:0}
#lobbyPage #lnSettingSongPoolListMainContainer {min-height:35px;max-height:140px;background:var(--paper)}
#lobbyPage .lnSettingSongPoolListEntry .filterEntryAdditionContainer {margin:0;width:20px;height:20px;line-height:18px;border:1px solid var(--line)}
#lobbyPage :is(.lnSettingSongPoolInfoContainer,#lnSettingCommunityQuizContainerEmptyMessage) {padding:8px;font:14px/1.4 var(--font);text-align:center}
#lobbyPage #lnSettingSongPoolClickToChange:not(.hide) {position:static;height:auto;padding:4px;opacity:1;background:var(--tab);color:var(--tab-ink)}
#lobbyPage #lnSettingCommunityQuizContainer .cqsQuizEntry {width:100%;margin:0;background:var(--paper);border:0;border-radius:0}
@media(max-width:760px) {
  #lobbyPage .topMenuBar #lnSettingsButtonContainer {position:static}
  #lobbyPage :is(#lnSettingSongPoolContainer,#lnSettingCommunityQuizContainer) {right:4px;width:min(310px,calc(100% - 8px))}
}

/* Shared native tab strips, menu entries and forms used by secondary windows. */
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow) .tabContainer > .tab::before {display:none}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow) .tabContainer {
  background:var(--paper);border-color:var(--line);min-width:0
}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow) .tabContainer > .tab {
  background:var(--paper);color:var(--ink);text-shadow:none;transform:none;margin-inline:0;border-radius:0
}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow) .tabContainer > .tab.selected {background:var(--tab);color:var(--tab-ink)}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow,.popover) :where(.form-control,.dropdown-toggle,.btn-default,.dropdown-menu,.list-group-item) {
  background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:none;text-shadow:none;font-family:var(--font)
}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow,.popover) .dropdown-menu > li > a {background:var(--paper);color:var(--ink)}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow,.popover) .dropdown-menu > li > a:is(:hover,:focus) {background:var(--hover)}
:where(html:has(#amh-home)) :is(.modal,.floatingWindow,.customWindow,.popover) .dropdown-menu > li.active > a {background:var(--tab);color:var(--tab-ink)}
:where(html:has(#amh-home)) .floatingWindow {background:var(--surface);border-radius:0;box-shadow:2px 2px 0 var(--shadow)}
#lobbyPage #lnTeamMemberDropdownContainer {background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:0;box-shadow:2px 2px 0 var(--shadow);transition:none}
#lobbyPage #lnTeamMemberDropdownHeader {padding:6px 8px;background:var(--tab);color:var(--tab-ink)}
#lobbyPage #lnTeamMemberContainer.amh-member-picker:not(.amh-member-open) #lnTeamMemberDropdownContainer {visibility:hidden;pointer-events:none}
#lobbyPage #lnTeamMemberContainer.amh-member-open #lnTeamMemberDropdownContainer {visibility:visible;pointer-events:auto;opacity:1;transform:none}
#lobbyPage .lnTeamMemberDropdownEntry {position:relative;align-items:center;gap:5px;min-height:28px;padding:3px 6px}
#lobbyPage .lnTeamMemberDropdownEntry:hover {background:var(--hover)}
#lobbyPage .lnTeamMemberDropdownHostIcon {position:static;transform:none;width:auto;background:var(--accent);color:var(--on-accent)}
#lobbyPage .lnTeamMemberDropdownEntryKick {padding:2px 5px;border:1px solid var(--line);background:var(--surface);opacity:1}
html:has(#amh-home) .nexusMapWindow {background:var(--surface);border:1px solid var(--line);color:var(--ink);text-shadow:none;box-shadow:3px 3px 0 var(--shadow);font-family:var(--font);transition:none}
html:has(#amh-home) .nexusMapWindow::before {display:none}
.nexusMapWindow .ncwStandardInfoContainer {border:1px solid var(--line);background:var(--paper)}
.nexusMapWindow .ncwStandardInfoContainerHeader {background:var(--tab);color:var(--tab-ink);border-bottom:1px solid var(--line)}
.nexusMapWindow .nexusWindowButton {background:var(--accent);color:var(--on-accent);border:1px solid var(--line);box-shadow:none;font:700 16px/2 var(--font)}
.nexusMapWindow .nexusWindowButton:hover {background:var(--tab);color:var(--tab-ink);box-shadow:none}
.popoutMessage :is(.rankedPopoutTitle,.rankedPopoutPositionText,.rankedResultPopoutContent>h4,.rankedResultPopoutContent>h3) {font-family:var(--font);color:var(--ink);text-shadow:none}
.popoutMessage .rankedResultPopoutContent>.rankedPoputRankGlow {display:none}
:is(#storeWindow,#avatarWindow,#battleRoyalPage) .topMenuBar {background:var(--surface);color:var(--ink);border-bottom:1px solid var(--line)}
:is(#storeWindow,#avatarWindow,#battleRoyalPage) .topMenuBar :is(.topMenuBack,.topMenuButton) {
  border:1px solid var(--line);border-radius:0;clip-path:none;color:var(--ink);background:var(--paper);box-shadow:none;text-shadow:none;transform:none
}
:is(#storeWindow,#avatarWindow,#battleRoyalPage) .topMenuBar .topMenuBack {margin:0;background:var(--accent);color:var(--on-accent)}
:is(#storeWindow,#avatarWindow,#battleRoyalPage) .topMenuBar :is(.topMenuBack,.topMenuButton) > :is(div,h1,h3) {font:700 14px/1.4 var(--font);transform:none}
html:has(#amh-home) #storeWindow {background:var(--paper)}
#storeWindow :is(#swRightColumnTop,#swRightColumnBottom,#swRightColumnAvatarNameContainer,#swRightColumnBonusContainer) {background:var(--surface);color:var(--ink);border-color:var(--line)}
#storeWindow :is(.swDecorationTypeSelectionButton,.swTicketOptionButton) {background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:none;text-shadow:none}
#storeWindow .swDecorationTypeSelectionButton::before {display:none}
#storeWindow :is(.swDecorationTypeSelectionButton,.swTicketOptionButton):hover {background:var(--hover)}
#storeWindow :is(.swDecorationTypeSelectionButton.selected,.swTicketOptionButton.active) {background:var(--tab);color:var(--tab-ink)}
#storeWindow .swTicketOptionButton>div {text-shadow:none}
#battleRoyalPage :is(#brCollectionHeader,#brCollectedList,#brReturnToMapButton,#brTileSpectatorCountContainer) {background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:0;text-shadow:none}
#battleRoyalPage #brCollectionHeader,#battleRoyalPage #brReturnToMapButton {background:var(--accent);color:var(--on-accent)}
#battleRoyalPage #brCollectionContainer.lowSlotsCount :is(#brCollectionHeader,#brCollectedList) {background:var(--amh-paint-home-and-settings-793e49,#793e49);color:var(--amh-paint-home-and-settings-ffffff,white)}
.nexusMapWindow .ncwHideWindow {background:var(--accent);color:var(--on-accent);box-shadow:none;border:1px solid var(--line);font-size:24px}
`;
    document.head.append(style);
    function createDesignPreferences() {
    // This is a storage schema version. Keep it independent of userscript releases.
    const key = "betteramq.design.v1";
    const imageKey = key + ".background";
    const palette = {"Home and settings": ["08090d", "182968", "191b22", "202222", "20232c", "206438", "226a40", "262933", "283d9a", "30383b", "313531", "333532", "343a4c", "3a4347", "40559d", "42985a", "435cae", "4d9969", "535652", "576065", "725513", "747680", "778787", "793e49", "795b00", "86d5a0", "97343b", "9d4915", "a32e3f", "a6b2b4", "bb434a", "c1ccff", "c2c2c6", "cccac1", "d1d4d4", "d7ddff", "d9dddf", "e4e9ea", "ecf1f0", "eed178", "efeee8", "f2f1ec", "ff929d", "ffa66c", "fffdf4", "fffef8", "ffffff"], "Browsers and windows": ["000000", "14191e", "194e36", "203a30", "216557", "245849", "285846", "285e47", "286764", "2b5943", "2e616e", "312c1d", "364e86", "372d48", "376137", "3c3324", "405283", "434e65", "477e69", "4c426f", "523570", "584470", "664717", "674288", "684878", "705820", "719cab", "725322", "735127", "755919", "765226", "773d46", "77541f", "775628", "793958", "794377", "803d4b", "819ddb", "843a34", "8493ad", "854723", "856bb3", "883f48", "9094bf", "a28ac8", "aa8143", "b1e2bd", "b9f2ff", "c0c0c0", "cd7f32", "d6efdf", "ddc7fc", "eae0fb", "f1d69c", "f5e6c7", "ffd700", "ffda65", "ffffff"], "Chat": ["829dfd"], "Lobby": ["191b22", "202222", "211b11", "245849", "262933", "285846", "335c6a", "405283", "435cae", "455269", "52876d", "54816c", "594173", "727581", "747680", "765226", "783b45", "a5616a", "e7bb65", "f2f1ec", "fffef8", "ffffff"], "Song library": ["226a40", "285846", "28634f", "305e6b", "394f81", "435065", "475165", "4d9969", "4f586e", "50516d", "51535a", "55558b", "604679", "665743", "70727a", "773d46", "77501c", "793f59", "795320", "855b25", "873b47", "ffffff"], "Quiz builder": ["285846", "604679", "795320", "843944", "8c88d6", "ffffff"], "Gameplay": ["101116", "191b22", "245849", "275744", "285c49", "314fa5", "454955", "594173", "71b48b", "765226", "793e49", "86a9e7", "88cd9f", "8eb7ff", "aa4056", "ac3458", "dfad54", "e3bd63", "e5b35a", "e78e9e", "e88891", "f296ac", "ffffff"]};
    const roles = {
        paper:"Page background", surface:"Panels and windows", dock:"Chat dock",
        accent:"Primary buttons and headers", "on-accent":"Primary button text",
        tab:"Selected tabs", "tab-ink":"Selected tab text", hover:"Hover",
        ink:"Text", muted:"Secondary text", info:"Links and information", line:"Borders", shadow:"Shadows"
    };
    const teamColors = ["2d4876","762d32","2d763d","522d76","76682d","2d7076","762d5a","45762d"];
    const teamRole = id => /^team-[1-8]$/.test(id);
    const paintId = (screen, rgb) => screen.toLowerCase().replaceAll(" ", "-") + "-" + rgb;
    const allPaints = new Set(Object.entries(palette).flatMap(([screen, values]) => values.map(rgb => paintId(screen, rgb))));
    const paintNames = {
        "275744":"Correct answers", "793e49":"Incorrect answers",
        "245849":"Opening tag", "594173":"Ending tag", "765226":"Insert tag",
        "604679":"Ending tag", "795320":"Insert tag", "435065":"Year", "50516d":"Season",
        "394f81":"TV", "793f59":"Movie", "305e6b":"OVA", "55558b":"ONA", "665743":"Special",
        "cd7f32":"Bronze medal", "c0c0c0":"Silver medal", "ffd700":"Gold medal", "b9f2ff":"Diamond medal",
        "725322":"Medium difficulty", "803d4b":"Hard difficulty", "ffffff":"White details", "000000":"Black details"
    };
    const isColor = value => /^#[0-9a-f]{6}$/i.test(value);
    function read() {
        try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
    }
    const stored = read();
    let extendedBackground = stored.extendedBackground === true;
    document.documentElement.classList.toggle("amh-custom-game-background", extendedBackground);
    const hidden = new Set(Array.isArray(stored.hidden) ? stored.hidden : []);
    const colors = new Map();
    const root = document.documentElement.style;
    let homeScreen, message, imageJob = 0;
    function variable(id) {
        return Object.hasOwn(roles, id) || teamRole(id) ? "--amh-design-" + id : "--amh-paint-" + id;
    }
    function setColor(id, value) {
        if (value) {
            colors.set(id, value);
            root.setProperty(variable(id), value);
        } else {
            colors.delete(id);
            root.removeProperty(variable(id));
        }
    }
    for (const [id, value] of Object.entries(stored.colors || {})) {
        if ((Object.hasOwn(roles, id) || teamRole(id) || allPaints.has(id)) && isColor(value)) setColor(id, value);
    }
    function save() {
        try {
            localStorage.setItem(key, JSON.stringify({hidden:[...hidden], colors:Object.fromEntries(colors), extendedBackground}));
        } catch { if (message) message.textContent = "Storage is full or unavailable. These changes apply for this session."; }
    }
    function showBackground(data) {
        const available = typeof data === "string" && /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(data);
        document.documentElement.classList.toggle("amh-has-custom-background", available);
        if (available) {
            root.setProperty("--amh-home-image", 'url("' + data + '")');
        } else root.removeProperty("--amh-home-image");
    }
    try { showBackground(localStorage.getItem(imageKey)); } catch { /* Storage can be disabled. */ }
    async function changeBackground(file, status) {
        const job = ++imageJob;
        if (!file) return;
        if (!["image/png","image/webp","image/jpeg"].includes(file.type)) {
            status.textContent = "Choose a PNG, JPEG or WebP image.";
            return;
        }
        const url = URL.createObjectURL(file);
        try {
            const img = new Image();
            img.src = url;
            await img.decode();
            if (job !== imageJob) return;
            const scale = Math.min(1, 2560 / Math.max(img.naturalWidth, img.naturalHeight));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            const data = canvas.toDataURL("image/webp", 0.86);
            localStorage.setItem(imageKey, data);
            showBackground(data);
            status.textContent = "Background saved.";
        } catch { status.textContent = "Couldn’t save this image. Try a smaller file or check browser storage."; }
        finally { URL.revokeObjectURL(url); }
    }
    function controls() {
        return [...homeScreen.querySelectorAll(".amh-btn[data-home-action]")].filter(b => b.dataset.homeAction !== "Settings");
    }
    function applyVisibility() {
        for (const button of controls()) button.hidden = hidden.has(button.dataset.homeAction);
    }
    function element(tag, parent, text, cls) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (cls) node.className = cls;
        if (tag === "button") node.type = "button";
        parent.append(node);
        return node;
    }
    function section(panel, title) {
        const group = element("section", panel);
        element("h3", group, title);
        return group;
    }
    function render(panel) {
        panel.replaceChildren();
        const menu = section(panel, "Main screen buttons");
        const actions = element("div", menu, "", "amh-design-options");
        for (const item of controls()) {
            const name = item.dataset.homeAction;
            const toggle = element("button", actions, name);
            toggle.setAttribute("aria-pressed", String(!hidden.has(name)));
            toggle.onclick = () => {
                if (hidden.has(name)) hidden.delete(name); else hidden.add(name);
                toggle.setAttribute("aria-pressed", String(!hidden.has(name)));
                applyVisibility();
                save();
            };
        }
        const backdrop = section(panel, "Main screen background");
        const file = element("input", backdrop);
        file.type = "file";
        file.accept = "image/jpeg,image/png,image/webp";
        file.setAttribute("aria-label", "Choose a background image");
        const clear = element("button", backdrop, "Remove background");
        const extend = element("label", backdrop, "", "amh-design-scope");
        const check = element("input", extend);
        check.type = "checkbox";
        check.checked = extendedBackground;
        extend.append(" Also use behind the lobby browser, lobby, library and gameplay");
        check.onchange = () => {
            extendedBackground = check.checked;
            document.documentElement.classList.toggle("amh-custom-game-background", extendedBackground);
            save();
        };
        const status = element("span", backdrop, "", "amh-design-status");
        status.setAttribute("role", "status");
        file.onchange = () => { changeBackground(file.files[0], status); file.value = ""; };
        clear.onclick = () => {
            ++imageJob;
            try {
                localStorage.removeItem(imageKey);
                showBackground(null);
                status.textContent = "Background removed.";
            } catch { status.textContent = "Browser storage is unavailable."; }
        };
        const theme = section(panel, "Interface colours");
        const modes = element("div", theme, "", "amh-design-options amh-design-modes");
        for (const mode of homeScreen.querySelectorAll(".amh-picker [data-mode]")) {
            const button = element("button", modes, mode.textContent);
            button.setAttribute("aria-pressed", mode.getAttribute("aria-pressed"));
            button.onclick = () => {
                mode.click();
                render(panel);
                panel.querySelector(".amh-design-modes [aria-pressed=true]")?.focus();
            };
        }
        const fields = element("div", theme, "", "amh-design-colors");
        function picker(parent, id, label, fallback) {
            const row = element("label", parent);
            const input = element("input", row);
            input.type = "color";
            const current = colors.get(id) || fallback.trim();
            input.value = /^#[a-f\d]{3}$/i.test(current) ? "#" + [...current.slice(1)].map(c => c+c).join("") : current;
            element("span", row, label);
            input.oninput = () => setColor(id, input.value);
            input.onchange = () => { setColor(id, input.value); save(); };
        }
        const computed = getComputedStyle(homeScreen);
        for (const [id, label] of Object.entries(roles)) picker(fields, id, label, computed.getPropertyValue("--" + id));
        const advanced = element("details", theme);
        element("summary", advanced, "Component colours");
        const label = element("label", advanced, "Screen ");
        const screen = element("select", label);
        for (const name of Object.keys(palette)) element("option", screen, name);
        element("option", screen, "Teams");
        const swatches = element("div", advanced, "", "amh-design-colors");
        function displaySwatches() {
            swatches.replaceChildren();
            if (screen.value === "Teams") {
                teamColors.forEach((rgb,index) => picker(swatches, "team-" + (index+1), "Team " + (index+1), "#" + rgb));
            } else {
                for (const rgb of palette[screen.value]) picker(swatches, paintId(screen.value, rgb), paintNames[rgb] || "#" + rgb.toUpperCase(), "#" + rgb);
            }
        }
        advanced.ontoggle = () => { if (advanced.open && !swatches.childElementCount) displaySwatches(); };
        screen.onchange = displaySwatches;
        const reset = element("button", theme, "Reset colours");
        reset.onclick = () => {
            for (const id of colors.keys()) setColor(id, null);
            save();
            render(panel);
            panel.querySelector("section:last-of-type > button")?.focus();
        };
        message = element("span", panel);
        message.setAttribute("role", "status");
    }
    return {
        attachHome(node) { homeScreen = node; applyVisibility(); },
        install(settings, nav, content) {
            const tab = element("button", nav, "Design", "amh-design-tab");
            const panel = element("div", content, "", "amh-settings-body amh-design-panel");
            panel.id = "amh-design-panel";
            panel.hidden = true;
            tab.setAttribute("aria-controls", panel.id);
            tab.setAttribute("aria-expanded", "false");
            tab.onclick = () => {
                if (!homeScreen) return;
                settings.classList.add("amh-design-open");
                tab.setAttribute("aria-expanded", "true");
                panel.hidden = false;
                render(panel);
            };
            nav.addEventListener("click", event => {
                if (!event.target.closest(".tab")) return;
                settings.classList.remove("amh-design-open");
                panel.hidden = true;
                tab.setAttribute("aria-expanded", "false");
            }, true);
        }
    };
}

    const design = createDesignPreferences();
        // Native select popups are drawn by the OS in some browsers. Keep the form control
    // and its AMQ handlers, and draw the open list in the theme's own top-layer panel.
    (function installRetroPicker() {
        const menu=document.createElement("div");
        menu.id="amh-select-menu";
        menu.setAttribute("role","listbox");
        menu.setAttribute("popover","manual");
        if (!menu.showPopover) return;
        let select, choices=[], active, prefix="", typedAt=0;
        let oldAttributes;
        function eligible(node) {
            return node instanceof HTMLSelectElement && !node.matches(":disabled") &&
                !node.multiple && node.size<=1 && getComputedStyle(node).getPropertyValue("--paper").trim();
        }
        function close() {
            if (!select) return;
            for (const [key,value] of oldAttributes) {
                if (value===null) select.removeAttribute(key);
                else select.setAttribute(key,value);
            }
            menu.hidePopover();
            menu.remove();
            select=null;
            choices=[];
            prefix="";
        }
        function highlight(row) {
            if (!row) return;
            active?.classList.remove("amh-pointed-option");
            active=row;
            row.classList.add("amh-pointed-option");
            select.setAttribute("aria-activedescendant",row.id);
            row.scrollIntoView({block:"nearest"});
        }
        function commit(row) {
            const control=select, option=row?.option;
            close();
            if (!option || !control.contains(option) || option.matches(":disabled") || option.selected) return;
            control.selectedIndex=option.index;
            for (const type of ["input","change"]) control.dispatchEvent(new Event(type,{bubbles:true}));
        }
        function position() {
            if (!select) return;
            if (!select.isConnected || !select.getClientRects().length) {close();return;}
            const r=select.getBoundingClientRect(), edge=4;
            const below=innerHeight-r.bottom-edge, above=r.top-edge;
            const up=below<Math.min(menu.scrollHeight+2,240) && above>below;
            menu.style.maxHeight=Math.max(1,Math.min(340,up ? above : below))+"px";
            menu.style.minWidth=Math.min(r.width,innerWidth-edge*2)+"px";
            menu.style.left=Math.max(edge,Math.min(r.left,innerWidth-menu.offsetWidth-edge))+"px";
            menu.style.top=(up ? r.top-menu.offsetHeight : r.bottom)+"px";
        }
        function open(control) {
            close();
            control.focus({preventScroll:true});
            select=control;
            oldAttributes=["aria-controls","aria-expanded","aria-activedescendant"].map(k=>[k,control.getAttribute(k)]);
            control.setAttribute("aria-controls",menu.id);
            control.setAttribute("aria-expanded","true");
            menu.setAttribute("aria-label",control.getAttribute("aria-label") || control.labels?.[0]?.textContent.trim() || control.selectedOptions[0]?.label || "Options");
            menu.replaceChildren();
            let lastGroup;
            active=null;
            for (const option of control.options) {
                const group=option.closest("optgroup");
                if (option.hidden || group?.hidden || getComputedStyle(option).display==="none" ||
                    (group && getComputedStyle(group).display==="none")) continue;
                if (group && group!==lastGroup) {
                    const label=document.createElement("div");
                    label.className="amh-option-group";label.textContent=group.label;menu.append(label);
                }
                lastGroup=group;
                const row=document.createElement("div");
                row.option=option;
                row.id=menu.id+"-"+option.index;
                row.textContent=option.label;
                row.setAttribute("role","option");
                row.setAttribute("aria-selected",String(option.selected));
                row.setAttribute("aria-disabled",String(option.matches(":disabled")));
                menu.append(row);
                if (!option.matches(":disabled")) choices.push(row);
            }
            control.after(menu);
            menu.showPopover();
            position();
            highlight(choices.find(item=>item.option.selected) || choices[0]);
        }
        document.addEventListener("pointerdown",event=>{
            if (menu.contains(event.target)) return;
            if (event.button===0 && eligible(event.target)) {
                event.preventDefault();
                if (event.target===select) close();
                else open(event.target);
            } else close();
        },true);
        menu.addEventListener("mousedown",event=>event.preventDefault());
        menu.addEventListener("click",event=>{
            const row=event.target.closest('[role="option"]');
            if (choices.includes(row)) commit(row);
        });
        document.addEventListener("focusin",event=>{if (select && event.target!==select && !menu.contains(event.target)) close();});
        document.addEventListener("scroll",event=>{if (select && !menu.contains(event.target)) position();},true);
        window.addEventListener("resize",position);
        document.addEventListener("keydown",event=>{
            if (!select) {
                if (!eligible(event.target) || !(/^(Enter| |F4)$/.test(event.key) || (event.altKey && event.key==="ArrowDown"))) return;
                event.preventDefault();event.stopPropagation();open(event.target);return;
            }
            if (event.key==="Tab") {close();return;}
            if (event.ctrlKey || event.metaKey) return;
            const index=choices.indexOf(active);
            if (event.key==="Escape") close();
            else if (["Enter"," ","F4"].includes(event.key) || (event.altKey && event.key==="ArrowUp")) commit(active);
            else if (event.key==="Home") highlight(choices[0]);
            else if (event.key==="End") highlight(choices.at(-1));
            else if (["ArrowDown","ArrowUp","PageDown","PageUp"].includes(event.key)) {
                const step=event.key.startsWith("Page") ? Math.max(1,Math.floor(menu.clientHeight/(active?.offsetHeight || 24))) : 1;
                highlight(choices[Math.min(choices.length-1,Math.max(0,index+(event.key.endsWith("Down") ? step : -step)))]);
            } else if (event.key.length===1) {
                const now=Date.now(), key=event.key.toLocaleLowerCase();
                prefix=(now-typedAt<700 && prefix!==key ? prefix : "")+key;
                typedAt=now;
                const ordered=choices.slice(index+1).concat(choices.slice(0,index+1));
                highlight(ordered.find(row=>row.textContent.toLocaleLowerCase().startsWith(prefix)));
            } else return;
            event.preventDefault();event.stopPropagation();
        },true);
    })();

        function bindPermanentScroll(host,selectedList,label,className) {
        const scrollTrack=document.createElement("div"), scrollThumb=document.createElement("span");
        scrollTrack.className=className;scrollTrack.tabIndex=0;
        scrollTrack.setAttribute("role","scrollbar");scrollTrack.setAttribute("aria-orientation","vertical");
        scrollTrack.setAttribute("aria-valuemin","0");scrollTrack.setAttribute("aria-valuemax","100");
        scrollTrack.append(scrollThumb);host.append(scrollTrack);
        function syncScrollTrack() {
            const list=selectedList();
            if (!list || !host.contains(list) || !list.clientHeight) {scrollTrack.hidden=true;return;}
            scrollTrack.hidden=false;
            scrollTrack.style.top=(list.getBoundingClientRect().top-host.getBoundingClientRect().top-host.clientTop)+"px";
            const h=list.clientHeight, max=list.scrollHeight-h;
            scrollTrack.style.height=h+"px";
            const thumb=Math.min(h,Math.max(22,h*h/list.scrollHeight)), ratio=max ? list.scrollTop/max : 0;
            scrollThumb.style.height=thumb+"px";scrollThumb.style.top=ratio*(h-thumb)+"px";
            scrollTrack.setAttribute("aria-controls",list.id);scrollTrack.setAttribute("aria-valuenow",String(Math.round(ratio*100)));
            scrollTrack.setAttribute("aria-label",label(list));
        }
        let grabOffset=0,scrollFrame=0;
        function queueScrollTrack() {
            if (!scrollFrame) scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;syncScrollTrack();});
        }
        function dragThumb(event) {
            const list=selectedList(),travel=scrollTrack.clientHeight-scrollThumb.offsetHeight;
            if (travel>0) list.scrollTop=(event.clientY-scrollTrack.getBoundingClientRect().top-grabOffset)/travel*(list.scrollHeight-list.clientHeight);
        }
        scrollTrack.onpointerdown=event=>{
            if (!event.isPrimary || event.button!==0) return;
            event.preventDefault();scrollTrack.focus({preventScroll:true});scrollTrack.setPointerCapture(event.pointerId);
            grabOffset=event.target===scrollThumb ? event.clientY-scrollThumb.getBoundingClientRect().top : scrollThumb.offsetHeight/2;
            dragThumb(event);
        };
        scrollTrack.onpointermove=event=>{if(scrollTrack.hasPointerCapture(event.pointerId)) dragThumb(event);};
        scrollTrack.onkeydown=event=>{
            const list=selectedList(),h=list.clientHeight,offset={ArrowUp:-32,ArrowDown:32,PageUp:-h,PageDown:h,Home:-list.scrollHeight,End:list.scrollHeight}[event.key];
            if (offset!==undefined) {event.preventDefault();list.scrollTop+=offset;}
        };
        scrollTrack.addEventListener("wheel",event=>{
            const list=selectedList();
            event.preventDefault();list.scrollTop+=event.deltaY*(event.deltaMode===1 ? 16 : event.deltaMode===2 ? list.clientHeight : 1);
        },{passive:false});
        host.addEventListener("scroll",queueScrollTrack,true);
        new ResizeObserver(queueScrollTrack).observe(host);
        queueScrollTrack();
        return queueScrollTrack;
    }

        function createRetroRange(parent, model, title, format, disabled, update) {
        const rail = document.createElement("div");
        rail.className = "amh-solo-range amh-solo-wide";
        parent.append(rail);
        const track = document.createElement("div");
        track.className = "amh-solo-track";
        rail.append(track);
        const {min,max,step = 1} = model.options;
        const percent = value => 100 * (value-min)/(max-min);
        const handles = ["minimum","maximum"].map((end,i) => {
            const input = document.createElement("input");
            rail.append(input);
            input.type = "range"; input.min = min; input.max = max; input.step = step;
            input.setAttribute("aria-label",title+" "+end+" slider");
            input.oninput = () => setEnd(i,input.valueAsNumber);
            return input;
        });
        function setEnd(i,value) {
            const pair = model.getValue().slice();
            pair[i] = i ? Math.max(value,pair[0]) : Math.min(value,pair[1]);
            model.setValue(pair,false,true);
            update();
        }
        const valueAt = x => {
            const rect = track.getBoundingClientRect();
            const steps = Math.round((max-min)*(x-rect.left)/(rect.width*step));
            return Math.max(min,Math.min(max,min + steps*step));
        };
        let drag;
        rail.onpointerdown = event => {
            if (event.button !== 0 || !event.isPrimary || disabled()) return;
            event.preventDefault();
            const [low,high] = model.getValue(), value = valueAt(event.clientX);
            const end = Math.abs(value-low) < Math.abs(value-high) ? 0 : 1;
            drag = {id:event.pointerId,end,shared:low === high ? low : null};
            rail.setPointerCapture(event.pointerId);
            if (drag.shared !== null) drag.end = value < low ? 0 : 1;
            handles[drag.end].focus({preventScroll:true});
            if (value !== drag.shared) {drag.shared = null; setEnd(drag.end,value);}
        };
        rail.onpointermove = event => {
            if (drag?.id !== event.pointerId) return;
            const value = valueAt(event.clientX);
            if (drag.shared !== null) {
                if (value === drag.shared) return;
                drag.end = value < drag.shared ? 0 : 1;
                drag.shared = null;
                handles[drag.end].focus({preventScroll:true});
            }
            setEnd(drag.end,value);
        };
        rail.onlostpointercapture = () => {drag = null;};
        return () => {
            const [low,high] = model.getValue();
            track.style.setProperty("--low",percent(low)+"%"); track.style.setProperty("--high",percent(high)+"%");
            handles.forEach((input,i) => {
                input.value = i ? high : low;
                input.setAttribute("aria-valuetext",format(Number(input.value)));
                input.disabled = disabled();
            });
        };
    }

        function setupSongLibrary() {
        for (const id of ["expandLibraryPage","customQuizCreatorPage"]) {
            const root=document.getElementById(id);
            if (root && !root.classList.contains("amh-library")) mountSongLibrary(root);
        }
    }
    function mountSongLibrary(root) {
        const builder=root.id==="customQuizCreatorPage";
        const flex=root.querySelector(builder ? "#cqcMainContainer" : "#elFlexContainer");
        const main=flex?.querySelector(builder ? "#cqcSongLibraryContainer" : ".elMainContainer");
        const index=main?.querySelector(".elEntryContainerInner"), filters=main?.querySelector(".elFilterContainer");
        const lists=flex?.querySelector("#elCustomListContainer"), listHeader=lists?.querySelector("#elCustomListHeaderContainer");
        const editor=flex?.querySelector("#cqcQuizCreatorContainer");
        if (!index || !filters || (builder ? !editor : !listHeader)) return;
        root.classList.add("amh-library");
        const prefix=builder ? "amh-builder-" : "amh-library-";
        if (builder) {
            flex.classList.add("amh-builder-layout");
            main.classList.add("elMainContainer");
            setupQuizBuilder(root,flex,main,editor);
        }
        function node(tag,cls,label) {
            const el=document.createElement(tag);
            if (cls) el.className=cls;
            if (label) el.textContent=label;
            if (tag==="button") el.type="button";
            return el;
        }
        const results=index.closest(".elEntryContainer");
        const animeTitle=node("h2","amh-lib-caption","Anime");
        const feedIndex=node("div","amh-lib-feed");
        results.prepend(animeTitle,feedIndex);
        const info=node("details","amh-lib-anime-info"), infoTitle=node("summary","","Anime details"), infoBody=node("div","amh-lib-info-body");
        info.id=prefix+"anime-details";
        const vintageLabel=node("span","amh-lib-info-vintage");
        infoTitle.append(vintageLabel);
        info.append(infoTitle,infoBody);results.append(info);
        const songs=node("section","amh-lib-songs"), caption=node("h2","amh-lib-caption","Songs");
        const detail=node("div","amh-lib-detail");
        songs.append(caption,detail); main.after(songs);
        function paneScroll(host,viewports,label,activeViewport) {
            const refresh=bindPermanentScroll(host,activeViewport,()=>label,"amh-lib-scroll");
            const size=new ResizeObserver(refresh), changes=new MutationObserver(refresh);
            for (const viewport of viewports) {
                if (!viewport.id) viewport.id=prefix+"scroll-"+viewport.classList[0];
                size.observe(viewport);
                changes.observe(viewport,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden","open"]});
            }
        }
        paneScroll(results,[index,feedIndex],"Scroll anime",()=>root.classList.contains("amh-lib-feed-mode") ? feedIndex : index);
        paneScroll(songs,[detail],"Scroll songs",()=>detail);
        const customViewport=lists?.querySelector("#elCustomListMainerContainer");
        if (customViewport) paneScroll(lists,[customViewport],"Scroll custom lists",()=>customViewport);
        const mobile=node("nav","amh-lib-tabs"); mobile.setAttribute("aria-label","Library panels");
        flex.prepend(mobile);
        function switchPanel(key) {
            const changed=root.dataset.libraryPanel!==key;
            root.dataset.libraryPanel=key;
            for (const tab of mobile.children) tab.setAttribute("aria-pressed",String(tab.dataset.panel===key));
            if (changed) requestAnimationFrame(()=>{
                for (const chip of root.querySelectorAll('.amh-lib-difficulty[data-band="unknown"]')) {
                    rateObserver.unobserve(chip);rateObserver.observe(chip);
                }
            });
        }
        for (const [key,label] of [["anime","Anime"],["songs","Songs"],["lists",builder ? "Quiz Builder" : "Custom lists"]]) {
            const tab=node("button","",label);tab.dataset.panel=key;tab.onclick=()=>switchPanel(key);mobile.append(tab);
        }
        switchPanel("anime");
        const bar=node("div","amh-lib-searchbar"), tray=node("div","amh-lib-filters");
        const back=node("button","amh-lib-back","Back");
        back.onclick=()=>builder ? root.querySelector("#cqcBackButton")?.click() : viewChanger.changeView("main");
        const toggle=node("button","amh-lib-filter-toggle");
        toggle.setAttribute("aria-label","Filters");
        filters.querySelector(".elFilterHeader")?.remove();
        bar.append(back);
        const search=filters.querySelector(".elFilterSearchContainer");
        if (search) bar.append(search);
        bar.append(toggle);
        const viewOptions=filters.querySelector(".elFilterViewContainer");
        for (const label of viewOptions?.querySelectorAll(".elFilterViewOption") || []) {
            if (/^views\s*:?$/i.test(label.textContent.trim()) || label.matches('[data-i18n$=".views"]') || label.querySelector('[data-i18n$=".views"]')) label.remove();
        }
        if (viewOptions) back.after(viewOptions);
        const expand=main.querySelector("#elExpandButtonContainer");
        if (expand) bar.append(expand);
        tray.append(...filters.children);
        tray.hidden=true;
        toggle.hidden=!tray.querySelector("input,button,.elFilterOptionButton,.elFilterOptionExpandContainer");
        toggle.setAttribute("aria-expanded","false");
        let refreshVintage;
        toggle.onclick=()=>{
            tray.hidden=!tray.hidden;
            toggle.setAttribute("aria-expanded",String(!tray.hidden));
            if (!tray.hidden) {
                refreshVintage ??= arrangeFilters();
                refreshVintage?.();
            }
        };
        filters.append(bar,tray);
        function arrangeFilters() {
            const filter=library()?.filter, years=filter?.vintageRangeSliderCombo;
            const start=filter?.fromSeasonSelector, end=filter?.toSeasonSelector;
            if (!years || !start || !end || !tray.querySelector(".elFilterCategoryStandard")) return;
            const groups=[
                ["Watch status",["Watched","Unwatched"]],
                ["Song types",["Openings","Endings","Inserts"]],
                ["Song categories",["CategoryStandard","CategoryInstrumental","CategoryChanting","CategoryCharacter"]],
                ["Player state",["Liked","Unrated","Disliked"]],
                ["Upload status",["Uploaded","Missing"]]
            ];
            const panel=node("div","amh-lib-filter-groups");
            function group(title,buttons) {
                if (!buttons.length) return;
                const block=node("fieldset","amh-lib-filter-group"), options=node("div","amh-lib-filter-options");
                options.append(...buttons);
                block.append(node("legend","",title),options);
                panel.append(block);
            }
            for (const [title,keys] of groups) {
                group(title,keys.map(key=>tray.querySelector(".elFilter"+key)).filter(Boolean));
            }
            group("Other filters",Array.from(tray.querySelectorAll(".elFilterOptionButton")));
            // Keep AMQ's slider and season selectors mounted for resets and filter updates.
            for (const child of tray.children) child.classList.add("amh-lib-filter-source");
            const vintage=node("fieldset","amh-lib-filter-vintage");
            vintage.append(node("legend","","Vintage"));
            const seasons=["Winter","Spring","Summer","Fall"];
            const model={
                options:{min:years.min*4,max:years.max*4+3},
                getValue:()=>years.getValue().map((year,i)=>year*4+(i ? end : start).getValue()),
                setValue(pair) {
                    // SeasonSelector.setValue is silent. Commit the complete range with one native filter update.
                    start.setValue(pair[0]%4);
                    end.setValue(pair[1]%4);
                    years.setValue(pair.map(stop=>Math.floor(stop/4)));
                }
            };
            const fields=["From","Through"].map((title,i)=>{
                const box=node("div","amh-lib-filter-end"), year=node("input"), season=node("select");
                year.type="number"; year.min=years.min; year.max=years.max;
                year.setAttribute("aria-label",title+" year");
                season.setAttribute("aria-label",title+" season");
                seasons.forEach((name,n)=>season.add(new Option(name,String(n))));
                function commit() {
                    if (Number.isInteger(year.valueAsNumber)) {
                        const pair=model.getValue(), y=Math.max(years.min,Math.min(years.max,year.valueAsNumber));
                        const stop=y*4+Number(season.value);
                        pair[i]=i ? Math.max(stop,pair[0]) : Math.min(stop,pair[1]);
                        model.setValue(pair);
                    }
                    refresh();
                }
                year.onchange=season.onchange=commit;
                box.append(node("span","",title),year,season); vintage.append(box);
                return {year,season};
            });
            const refreshRange=createRetroRange(vintage,model,"Vintage",stop=>seasons[stop%4]+" "+Math.floor(stop/4),()=>false,refresh);
            function refresh() {
                model.getValue().forEach((stop,i)=>{
                    fields[i].year.value=Math.floor(stop/4);
                    fields[i].season.value=stop%4;
                });
                refreshRange();
            }
            // AMQ resets years before resetting seasons. Read both when that operation finishes.
            const sync=()=>queueMicrotask(refresh);
            years.addListener(sync); start.addListener(sync); end.addListener(sync);
            tray.append(panel,vintage);
            return refresh;
        }
        const library=()=>builder ? (typeof customQuizCreator!=="undefined" ? customQuizCreator.library : null) : typeof expandLibrary!=="undefined" ? expandLibrary.library : null;
        const handler=()=>typeof customListHandler!=="undefined" ? customListHandler : null;
        const listTargets=new WeakMap();
        function paintAddButton(button,list) {
            const target=listTargets.get(button);
            if (!target) return;
            const added=list?.[target.map]?.has(target.id) ?? false;
            button.classList.toggle("amh-lib-added",added);
            button.setAttribute("aria-label",added ? "Already in "+list.name : "Add to custom list");
        }
        function bindAddButton(button,map,id) {
            if (!button) return;
            listTargets.set(button,{map,id});
            paintAddButton(button,handler()?.activeCustomList);
        }
        function addToRuleButton(getEntry,kind) {
            const button=node("button","amh-builder-add","+");
            button.setAttribute("aria-label","Add "+kind+" to selected rule");
            button.onclick=event=>{
                event.stopPropagation();
                if (event.detail>1) return;
                const entry=getEntry();
                if (entry) entry.selectionCallback(entry.createQuizCreatorBlock());
            };
            button.ondblclick=event=>event.stopPropagation();
            return button;
        }
        const knownInfo=new Map(), badgeTracks=new WeakMap(), waiting=new Map();
        const mountedBadges=new Map();
        const playTracks=new WeakMap();
        let playlist=[],playingIndex=-1;
        function playlistFor(button) {
            const pane=lists?.contains(button) ? lists : detail;
            return Array.from(pane.querySelectorAll(".amh-lib-row-play"),rowButton=>({
                track:playTracks.get(rowButton),rowButton
            }));
        }
        function adjacentIndex(direction) {
            if (playingIndex<0) return -1;
            for (let i=playingIndex+direction;i>=0 && i<playlist.length;i+=direction) {
                const track=playlist[i].track;
                if (track.uploaded!==false && (!knownInfo.has(track.annSongId) || knownInfo.get(track.annSongId).fileName)) return i;
            }
            return -1;
        }
        function syncNavigation() {
            previous.disabled=!!requestedPlay || adjacentIndex(-1)<0;
            next.disabled=!!requestedPlay || adjacentIndex(1)<0;
        }
        let fetching=false,requestedPlay=null;
        function cancelRequestedPlay() {
            requestedPlay?.button.removeAttribute("aria-busy");
            requestedPlay=null;
            syncNavigation();
        }
        function playWhenReady(id,data) {
            if (requestedPlay?.track.annSongId!==id) return;
            const {track,button,sequence,direction}=requestedPlay;
            cancelRequestedPlay();
            if (!button.isConnected || !button.getClientRects().length || getComputedStyle(button).visibility==="hidden") return;
            if (!data?.fileName) {
                if (data && direction && adjacentIndex(direction)>=0) {stepTrack(direction);return;}
                messageDisplayer.displayMessage("Song player",data ? "AMQ has no playable upload for this song." : "Song details could not be loaded. Try again.");
                return;
            }
            const playerController=library().playerController;
            const rowButton=sequence.find(item=>item.track.annSongId===id)?.rowButton;
            playerController.playSong(data.fileName,data.meanVolume,playing=>rowButton?.classList.toggle("playing",playing));
            openPlayback({songEntry:track.songEntry,extendedInfo:data,playerController},button,track,sequence,direction);
        }
        function requestTrack(track,button,sequence,direction=0) {
            cancelRequestedPlay();
            requestedPlay={track,button,sequence,direction};button.setAttribute("aria-busy","true");
            syncNavigation();
            if (knownInfo.has(track.annSongId)) playWhenReady(track.annSongId,knownInfo.get(track.annSongId));
            else loadVisibleRates();
        }
        function stepTrack(direction) {
            const index=adjacentIndex(direction);
            if (index>=0) requestTrack(playlist[index].track,direction<0 ? previous : next,playlist,direction);
        }
        function rowPlayButton(track) {
            const button=node("button","amh-lib-row-play");
            button.setAttribute("aria-label","Play "+(track.songEntry?.name || "song"));
            button.disabled=track.uploaded===false;
            button.onclick=e=>{
                e.stopPropagation();requestTrack(track,button,playlistFor(button));
            };
            playTracks.set(button,track);
            return button;
        }
        function percent(value) {
            if (value==null || String(value).trim()==="") return null;
            const n=Number(value);
            return Number.isFinite(n) && n>=0 && n<=100 ? n : null;
        }
        function paintRate(chip,raw) {
            const n=percent(raw);
            chip.dataset.band=n===null ? "unknown" : n<40 ? "low" : n<60 ? "middle" : "high";
            chip.textContent=n===null ? "—" : n+"%";
        }
        function rememberInfo(id,data) {
            if (!data) return;
            knownInfo.set(id,data);
            for (const badge of mountedBadges.get(id) || []) {
                paintRate(badge,data.globalPercent);
                rateObserver.unobserve(badge);
                waiting.delete(badge);
            }
            playWhenReady(id,data);
            if (controller) syncNavigation();
        }
        function loadVisibleRates() {
            if (fetching || typeof Listener==="undefined" || typeof socket==="undefined") return;
            const jobs=requestedPlay ? [[requestedPlay.button,requestedPlay.track],...waiting] : waiting;
            for (const [badge,track] of jobs) {
                waiting.delete(badge);
                if (!badge.isConnected || knownInfo.has(track.annSongId) || !track.songEntry?.songId) continue;
                fetching=true;
                const listener=new Listener("get song extended info",data=>{
                    if (data?.songId!==track.songEntry.songId || data.annId!==track.annId) return;
                    rememberInfo(track.annSongId,data);
                    finish();
                });
                const timer=setTimeout(()=>{
                    playWhenReady(track.annSongId,null);
                    finish();
                },7000);
                function finish() {
                    clearTimeout(timer);listener.unbindListener();fetching=false;
                    setTimeout(loadVisibleRates,0);
                }
                listener.bindListener();
                socket.sendCommand({type:"library",command:"get song extended info",data:{annSongId:track.annSongId,includeFileNames:false}});
                break;
            }
        }
        const rateObserver=new IntersectionObserver(entries=>{
            for (const entry of entries) {
                const badge=entry.target;
                if (!entry.isIntersecting || !badge.isConnected) waiting.delete(badge);
                else if (getComputedStyle(badge).visibility!=="hidden") waiting.set(badge,badgeTracks.get(badge));
            }
            loadVisibleRates();
        });
        function difficultyBadge(track) {
            const chip=node("span","amh-lib-difficulty");
            chip.setAttribute("aria-label","Song difficulty, global guess rate");
            paintRate(chip,knownInfo.get(track.annSongId)?.globalPercent);
            badgeTracks.set(chip,track);
            return chip;
        }
        const badgeMounts=new MutationObserver(changes=>{
            for (const change of changes) {
                for (const item of [...change.removedNodes,...change.addedNodes]) {
                    if (item.nodeType!==1) continue;
                    if (!item.childElementCount && !item.matches(".amh-lib-difficulty")) continue;
                    const chips=item.matches(".amh-lib-difficulty") ? [item] : item.querySelectorAll(".amh-lib-difficulty");
                    for (const chip of chips) {
                        const track=badgeTracks.get(chip);
                        if (!track) continue;
                        const id=track.annSongId;
                        let badges=mountedBadges.get(id);
                        if (detail.contains(chip) || lists?.contains(chip)) {
                            if (!badges) {
                                badges=new Set();
                                mountedBadges.set(id,badges);
                            }
                            if (badges.has(chip)) continue;
                            badges.add(chip);
                            const cached=knownInfo.get(id);
                            if (cached) paintRate(chip,cached.globalPercent);
                            else rateObserver.observe(chip);
                        } else {
                            badges?.delete(chip);
                            if (!badges?.size) mountedBadges.delete(id);
                            rateObserver.unobserve(chip);
                            waiting.delete(chip);
                        }
                    }
                }
            }
        });
        for (const pane of [detail,lists].filter(Boolean)) badgeMounts.observe(pane,{subtree:true,childList:true});
        function markRebroadcast(row,title,track) {
            if (!track.rebroadcast || !title || title.querySelector(".amh-rebroadcast")) return;
            title.append(node("span","amh-rebroadcast","Rebroadcast"));
            if (!track.dub) {
                const type=row.querySelector(".elSongEntryTypeContainer");
                type?.classList.remove("extraInfo");
                type?.querySelector(".elSongEntryExtraTypeText")?.remove();
            }
        }
        function addCustomSongDetails(row,track,anime) {
            const options=row.querySelector(".elCustomListEntryOptionContainer");
            if (!options || row.classList.contains("amh-lib-custom-song")) return;
            row.classList.add("amh-lib-custom-song");
            options.before(difficultyBadge(track),rowPlayButton(track));
            const title=row.querySelector(".elCustomListSongName");
            markRebroadcast(row,title,track);
            title.tabIndex=0;title.setAttribute("role","button");title.setAttribute("aria-expanded","false");
            let song;
            function toggleInfo() {
                if (!song) {
                    const lib=library();
                    if (!lib) return;
                    song=lib.createAnimeEntry(anime).createSongEntry(track);
                    song.setup(song.$rawBody,false,lib.filter.updateSearch.bind(lib.filter),(_id,open,data)=>{
                        rememberInfo(track.annSongId,data);
                        title.setAttribute("aria-expanded",String(open));
                    });
                    song.setupExistingState(knownInfo.get(track.annSongId),false);
                    arrangeSongInfo(song,track);
                    row.append(song.$infoContainer[0]);
                }
                song.$body[0].querySelector(".elSongEntryHeader").click();
            }
            row.addEventListener("click",event=>{
                if (!event.target.closest(".elCustomListEntryOptionContainer,.elSongInfoContainer,.elCustomListEntryArtistName,a,button")) toggleInfo();
            });
            title.addEventListener("keydown",event=>{
                if (event.key==="Enter" || event.key===" ") {event.preventDefault();toggleInfo();}
            });
        }
        if (lists) {
            const exportButton=node("button","amh-lib-export","Export JSON");
            const listBar=node("div","amh-lib-listbar"), actions=node("div","amh-lib-list-actions");
            const listTitle=lists.querySelector("#elCustomListHeader"), importButton=lists.querySelector("#elCustomListImportButton");
            if (listTitle) listBar.append(listTitle);
            for (const id of ["elCustomListCreateButton","elCustomListBackButton"]) {
                const control=lists.querySelector("#"+id);
                if (control) {
                    if (id==="elCustomListCreateButton") {control.setAttribute("aria-label","New List");control.dataset.label="New List";}
                    actions.append(control);
                }
            }
            if (importButton) {importButton.setAttribute("aria-label","Import custom list");actions.append(importButton);}
            actions.append(exportButton);listBar.append(actions);listHeader.prepend(listBar);
            const mode=lists.querySelector("#elCustomListModeSettingContainer");
            const uses=lists.querySelector("#elCustomListModeUseAsContainer");
            if (mode && uses) mode.append(uses);
            const syncExport=()=>{
                const list=handler()?.activeCustomList;
                exportButton.hidden=!list;
                for (const button of index.querySelectorAll(".elAnimeEntryAddCustomListButton")) paintAddButton(button,list);
                for (const button of detail.querySelectorAll(".elSongEntryAddCustomListButton")) paintAddButton(button,list);
                for (const row of lists.querySelectorAll(".elCustomListEntry:not([data-track-type])")) {
                    const metadata=row.querySelector(".elCustomListEntrySongAnimeName [data-i18ndata]");
                    if (!metadata) continue;
                    let data;
                    try {data=JSON.parse(metadata.dataset.i18ndata);} catch {continue;}
                    const tag=data?.type?.split(".").pop()?.toUpperCase();
                    if (!["OP","ED","IN"].includes(tag)) continue;
                    row.dataset.trackType=tag;
                    const chip=node("span","amh-lib-list-track",tag+(tag==="IN" ? "" : data.number || ""));
                    row.prepend(chip);
                    if (data.name) {
                        metadata.removeAttribute("data-i18n");
                        metadata.textContent=data.name;
                    }
                }
                if (typeof libraryCacheHandler==="undefined") return;
                for (const [id,entry] of list?.songMap || []) {
                    const row=entry._$entry?.[0];
                    if (!row || !lists?.contains(row) || row.classList.contains("amh-lib-custom-song")) continue;
                    const track=libraryCacheHandler.getCachedAnnSongEntry(id);
                    const anime=track && libraryCacheHandler.getCachedAnime(track.annId);
                    if (anime) addCustomSongDetails(row,track,anime);
                }
            };
            exportButton.onclick=()=>{
                const list=handler()?.activeCustomList;
                if (!list || typeof libraryCacheHandler==="undefined") return;
                const message=(s)=>messageDisplayer.displayMessage("Custom list export",s);
                const missingAnime=[...list.animeMap.keys()].some(id=>!libraryCacheHandler.getCachedAnime(id)?.songs);
                if (missingAnime) {message("Some anime tracks are still unavailable. Reopen the library and try again.");return;}
                const payload=buildAmqCompatibleExport(list);
                if (!payload.songs.length) {message("This list has no songs to export.");return;}
                const link=document.createElement("a");
                const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
                link.href=url; link.download=(list.name || "AMQ custom list").replace(/[<>:"/\\|?*\u0000-\u001f]/g,"_")+".json";
                document.body.append(link);link.click();link.remove();
                setTimeout(()=>URL.revokeObjectURL(url),30000);
            };
            const entries=lists.querySelector("#elCustomListEntryContainer") || lists.querySelector("#elCustomListMainerContainer");
            const listChanges=new MutationObserver(syncExport);
            if (entries) listChanges.observe(entries,{childList:true});
            // An empty list can open or close without inserting any song rows.
            for (const control of [listTitle,lists.querySelector("#elCustomListBackButton")]) {
                if (control) listChanges.observe(control,{attributes:true,attributeFilter:["class"]});
            }
            syncExport();
        }
        const volumeKey="amh-library-player-volume";
        let fullTrackPlayer;
        function enableFullTrack(controller) {
            const player=controller?.videoPlayer;
            if (!player?.player || player===fullTrackPlayer) return;
            try {
                const saved=percent(localStorage.getItem(volumeKey));
                if (saved!==null) controller.updateVolume(100-saved);
            } catch { /* The in-page volume still works when storage is unavailable. */ }
            // Keep AMQ's seeking and progress callbacks on the full upload's timeline.
            Object.defineProperty(player,"playLength",{configurable:true,get(){return this.player.duration();}});
            player.handleLoadMetaData=function() {
                this.startPoint=0;
                this.player.currentTime(0);
                if (!this.userPaused) this.unpauseVideo();
            };
            player.player.on("ended",()=>{
                player.endReached=true;
                player.handlePlayingStateChange(false);
            });
            fullTrackPlayer=player;
        }
        const playerWindow=node("section","amh-lib-player");
        playerWindow.hidden=true;
        playerWindow.setAttribute("role","dialog");
        playerWindow.setAttribute("aria-label","Song player");
        const titlebar=node("header"), closePlayer=node("button");
        closePlayer.setAttribute("aria-label","Close player");
        closePlayer.append(node("span","amh-lib-close-icon"));
        titlebar.append(node("strong","","Song player"),closePlayer);
        const playerBody=node("div","amh-lib-player-body"), trackName=node("strong"), trackArtist=node("div","amh-lib-player-artist");
        const seek=node("input"), volume=node("input"), transport=node("div","amh-lib-transport");
        const playPause=node("button","amh-lib-play-pause"), clock=node("output"), volumeLabel=node("label","","Volume");
        const previous=node("button","amh-lib-previous"),next=node("button","amh-lib-next");
        previous.setAttribute("aria-label","Previous song");next.setAttribute("aria-label","Next song");
        previous.onclick=()=>stepTrack(-1);next.onclick=()=>stepTrack(1);
        for (const [input,label] of [[seek,"Playback position"],[volume,"Volume"]]) {
            input.type="range";input.min="0";input.setAttribute("aria-label",label);
        }
        seek.step="0.1";volume.max="100";
        volumeLabel.append(volume);transport.append(previous,playPause,next,clock,volumeLabel);
        playerBody.append(trackName,trackArtist,seek,transport);playerWindow.append(titlebar,playerBody);root.append(playerWindow);
        playerWindow.dataset.dragOrigin="bottom-right";
        let controller=null, opener=null, resetPlayerPosition=null;
        const mediaEvents=["timeupdate","durationchange","play","pause","loadedmetadata","ended"];
        function formatTime(seconds) {
            const time=Math.floor(seconds);
            return Math.floor(time/60)+":"+String(time%60).padStart(2,"0");
        }
        function syncPlayer() {
            if (!controller) return;
            const media=controller.videoPlayer.player;
            const duration=media.duration(),ready=Number.isFinite(duration) && duration>0;
            const current=media.currentTime() || 0;
            seek.disabled=!ready;seek.max=String(ready ? duration : 0);seek.value=String(current);
            const elapsed=formatTime(current);
            clock.textContent=elapsed+" / "+(ready ? formatTime(duration) : "–:––");
            seek.setAttribute("aria-valuetext",clock.textContent);
            playPause.setAttribute("aria-label",media.paused() ? "Play" : "Pause");
        }
        function closePlayback() {
            cancelRequestedPlay();
            if (!controller) return;
            for (const event of mediaEvents) controller.videoPlayer.player.off(event,syncPlayer);
            controller.reset();controller=null;playerWindow.hidden=true;
            if (opener?.isConnected && opener.getClientRects().length) opener.focus({preventScroll:true});
            opener=null;playlist=[];playingIndex=-1;
        }
        closePlayer.onclick=closePlayback;
        playerWindow.addEventListener("keydown",event=>{
            if (event.key==="Escape") {event.stopPropagation();closePlayback();}
        });
        playPause.onclick=()=>{
            const video=controller?.videoPlayer;
            if (!video) return;
            if (video.player.paused()) video.unpauseVideo(); else video.pauseVideo();
        };
        seek.oninput=()=>controller?.videoPlayer.player.currentTime(seek.valueAsNumber);
        volume.oninput=()=>{
            controller?.updateVolume(100-volume.valueAsNumber);
            try { localStorage.setItem(volumeKey,volume.value); } catch { /* Keep the session volume. */ }
        };
        function openPlayback(song,button,track,sequence,direction=0) {
            if (!song.extendedInfo?.fileName || button.classList.contains("disabled")) return;
            cancelRequestedPlay();
            const newController=song.playerController;
            if (controller!==newController) {
                if (controller) closePlayback();
                controller=newController;
                for (const event of mediaEvents) controller.videoPlayer.player.on(event,syncPlayer);
            }
            if (!resetPlayerPosition) resetPlayerPosition=bindTitleDrag(playerWindow,titlebar,document.documentElement);
            if (playerWindow.hidden) resetPlayerPosition();
            playlist=sequence;
            playingIndex=playlist.findIndex(item=>item.track.annSongId===track.annSongId);
            if (!direction) opener=button;
            syncNavigation();
            trackName.textContent=song.songEntry.name;trackArtist.textContent=song.songEntry.artist?.name || "";
            volume.value=String(100-controller.currentVolumePercent);
            playerWindow.hidden=false;syncPlayer();
            if (!direction || button.disabled) playPause.focus({preventScroll:true});
            else button.focus({preventScroll:true});
        }
        function arrangeSongInfo(song,track) {
            const panel=song.$infoContainer?.[0];
            if (!panel) return;
            const play=song.$body[0].querySelector(".elSongSamplePlayButton");
            if (play) play.addEventListener("click",()=>openPlayback(song,play,track,playlistFor(play)));
            const upload=panel.querySelector(".elSongExpandContainer");
            const composer=panel.querySelector(".elComposerName"), arranger=panel.querySelector(".elArrangerName");
            const global=panel.querySelector(".elSongGuessPercentGlobal"), recent=panel.querySelector(".elSongGuessPercentOwn");
            const plays=panel.querySelector(".elSongPlayCountNumber"), correct=panel.querySelector(".elSongPlayCountPercent");
            if (!play || !composer || !arranger || !global || !recent || !plays || !correct) return;
            const grid=node("div","amh-lib-info-grid");
            function field(title,...values) {
                const cell=node("dl"),value=node("dd");
                value.append(...values);cell.append(node("dt","",title),value);grid.append(cell);
            }
            field("Composer",composer);field("Arranger",arranger);
            const categoryKey=song.convertCategoryIdToKey(song.songEntry.category);
            const category=categoryKey && panel.querySelector('[data-i18n="'+categoryKey+'"]');
            field("Song category",category || (categoryKey && localizationHandler.translate(categoryKey)) || "—");
            field("Play count",plays," (",correct,"% correct)");
            const rateGroup=node("span","amh-lib-rates");
            for (const [label,source] of [["Global",global],["Recent",recent]]) {
                const chip=node("span","amh-lib-rate");
                const refresh=()=>paintRate(chip,source.textContent);
                refresh();
                new MutationObserver(refresh).observe(source,{subtree:true,childList:true,characterData:true});
                const group=node("span","",label+" ");
                group.append(chip);rateGroup.append(group);
            }
            field("Guess rate",rateGroup);
            play.replaceChildren(node("span","","▶"),document.createTextNode("Play song"));
            play.setAttribute("role","button");play.tabIndex=0;
            play.addEventListener("keydown",e=>{if (e.key==="Enter" || e.key===" ") {e.preventDefault();play.click();}});
            grid.append(play);
            panel.replaceChildren(grid);
            if (upload) panel.append(upload);
            panel.classList.add("amh-lib-song-info");
        }
        let selected=null, currentEntry=null, trackIds="", activeMode=null, previousMap=null, feed=new Map(), pending=0, measuredCluster=null;
        let detailsObserver=null;
        function resetAnimeDetails() {
            detailsObserver?.disconnect();detailsObserver=null;
            info.open=false;infoBody.replaceChildren();
        }
        function renderAnimeDetails(current) {
            const fields=document.createDocumentFragment();
            function field(label,items,cls) {
                if (!items.length) return;
                const section=node("section","amh-lib-info-field"),content=node("div",cls);
                content.append(...items);section.append(node("h3","",label),content);fields.append(section);
            }
            const names=(current.animeEntry.names || []).map(({name,language})=>{
                const line=node("div","amh-lib-info-name");
                if (language) line.append(node("span","amh-lib-info-language",language));
                line.append(node("span","",name));return line;
            });
            field("Names",names,"amh-lib-info-names");
            const source=current.$rawBody[0];
            for (const [label,selector] of [["Genres",".elAnimeEntryGenreContainer"],["Tags",".elAnimeEntryTagContainer"]]) {
                field(label,[...source.querySelectorAll(selector+" .elGenreTag")],"amh-lib-info-chips");
            }
            const links=[...source.querySelectorAll("a:is(.elAniListLink,.elMALLink,.elKitsuLink,.elANNLink,.elAnimeOshiLink)[href]:not(.disabled)")];
            field("Links",links,"amh-lib-info-links");
            infoBody.replaceChildren(fields.childElementCount ? fields : node("p","amh-lib-info-status","No anime details available."));
        }
        function clear() {
            selected=null;currentEntry=null;trackIds="";
            info.hidden=true;resetAnimeDetails();
            detail.replaceChildren(node("p","amh-lib-empty","Select an anime to see its songs."));
        }
        clear();
        function show(entry,tracks) {
            const lib=library(), current=lib.createAnimeEntry(entry.animeEntry);
            resetAnimeDetails();info.hidden=false;
            vintageLabel.textContent=[["Winter","Spring","Summer","Fall"][entry.animeEntry.seasonId],entry.animeEntry.year].filter(Boolean).join(" ");
            info.ontoggle=()=>{
                index.querySelector('.elAnimeEntryHeader[aria-pressed=true] .amh-lib-about')?.setAttribute("aria-expanded",String(info.open));
                if (!info.open || infoBody.childElementCount) return;
                const status=node("p","amh-lib-info-status","Loading anime details…");
                status.setAttribute("role","status");infoBody.append(status);
                current.handleOpenChangeCallback=()=>{};current.searchFilterSongs=[];
                current.extendedInfo=entry.annSongEntry ? null : entry.extendedInfo;
                lib.setupEntryContent(current,current.$rawBody);
                const ready=()=>{
                    if (!current.extendedContentLoaded || !status.isConnected) return;
                    detailsObserver?.disconnect();detailsObserver=null;
                    renderAnimeDetails(current);
                };
                detailsObserver=new MutationObserver(ready);
                detailsObserver.observe(current.$rawBody[0],{attributes:true,attributeFilter:["data-expandinfoloaded"]});
                current.$header.trigger("click");
                ready();
            };
            const fragment=document.createDocumentFragment();
            for (const track of tracks) {
                const song=current.createSongEntry(track);
                song.setup(song.$rawBody,lib.expandMode,lib.filter.updateSearch.bind(lib.filter),(_id,_open,data)=>rememberInfo(track.annSongId,data));
                song.setupExistingState(null,false);
                arrangeSongInfo(song,track);
                song.$body[0].dataset.trackType=({1:"OP",2:"ED",3:"IN"})[track.type] || track.type;
                markRebroadcast(song.$body[0],song.$body[0].querySelector(".elSongEntryName"),track);
                const header=song.$body[0].querySelector(".elSongEntryHeader");
                const rating=song.$body[0].querySelector(".elSongLikeStateContainerOuter,.elSongLikeStateContainer");
                const ratingButton=song.$body[0].querySelector(".elSongLikeStateContainer");
                if (ratingButton) ratingButton.setAttribute("aria-label","Rate song");
                const add=song.$body[0].querySelector(".elSongEntryAddCustomListContianer,.elSongEntryAddCustomListButton");
                bindAddButton(song.$body[0].querySelector(".elSongEntryAddCustomListButton"),"songMap",track.annSongId);
                if (header && (builder || rating || add)) {
                    const controls=node("div","amh-lib-song-actions");
                    controls.append(difficultyBadge(track));
                    if (rating) controls.append(rating);
                    controls.append(rowPlayButton(track));
                    if (builder) controls.append(addToRuleButton(()=>song,"song"));
                    else if (add) controls.append(add);
                    header.append(controls);
                }
                fragment.append(song.$body[0]);
            }
            if (!tracks.length) fragment.append(node("p","amh-lib-empty","No songs match these filters."));
            detail.replaceChildren(fragment);
            detail.scrollTop=0;
            currentEntry=entry;
            trackIds=tracks.map(item=>item.annSongId).join(",");
        }
        function selectAnime(id) {
            if (activeMode!==library()?.currentView) update();
            selected=String(id);
            update();
            if (currentEntry) switchPanel("songs");
        }
        function update() {
            pending=0;
            const visible=root.getClientRects().length && !root.matches(".hide,.hidden,[hidden]");
            document.documentElement.classList.toggle(builder ? "amh-builder-active" : "amh-library-active",!!visible);
            if (!visible) {closePlayback();clear();switchPanel("anime");activeMode=null;previousMap=null;measuredCluster=null;return;}
            const lib=library();
            enableFullTrack(lib?.playerController);
            if (!lib?.entryMap) return;
            if (activeMode!==lib.currentView) {
                clear();
                if (activeMode!==null) switchPanel("anime");
                activeMode=lib.currentView;previousMap=null;
            }
            const isFeed=lib.currentView!==lib.VIEW_IDS.LIBRARY;
            root.classList.toggle("amh-lib-feed-mode",isFeed);
            if (!isFeed && lib.clusterize && measuredCluster!==lib.clusterize && index.clientHeight && index.clientWidth) {
                measuredCluster=lib.clusterize;
                // AMQ constructs Clusterize before revealing the page. Measure after layout.
                measuredCluster.refresh(true);
                if (!index.querySelector(".elAnimeEntry")) {
                    lib.filterApplier.updateSearchFilterSettings(lib.filter.currentFilter);
                    if (lib.filterApplier.filteredEntries.length) lib.displayNewEntries(lib.filterApplier.filteredEntries);
                }
            }
            if (isFeed && previousMap!==lib.entryMap) {
                feed=new Map();
                for (const item of lib.filterApplier.filteredEntries) {
                    if (!item.annSongEntry) continue;
                    const key=String(item.animeEntry.annId);
                    if (!feed.has(key)) feed.set(key,{entry:item,tracks:[]});
                    feed.get(key).tracks.push(item.annSongEntry);
                }
                const fragment=document.createDocumentFragment();
                for (const [id,{entry}] of feed) {
                    const button=node("button","",entry.animeEntry.mainName);
                    button.dataset.anime=id;fragment.append(button);
                }
                feedIndex.replaceChildren(fragment);
            }
            previousMap=lib.entryMap;
            const match=isFeed ? feed.get(selected)?.entry : lib.entryMap[selected];
            if (selected && !match) clear();
            if (match) {
                const tracks=isFeed ? feed.get(selected).tracks : match.searchFilterSongs;
                if (match!==currentEntry || tracks.map(item=>item.annSongId).join(",")!==trackIds) show(match,tracks);
            }
            for (const row of index.querySelectorAll(".elAnimeEntry[data-uniqueid]")) {
                const header=row.querySelector(".elAnimeEntryHeader");
                if (header) {header.tabIndex=0;header.setAttribute("role","button");header.setAttribute("aria-pressed",String(row.dataset.uniqueid===selected));}
                const anime=lib.entryMap[row.dataset.uniqueid]?.animeEntry;
                const addButton=header?.querySelector(".elAnimeEntryAddCustomListButton");
                if (anime && addButton && listTargets.get(addButton)?.id!==anime.annId) bindAddButton(addButton,"animeMap",anime.annId);
                if (anime && header && !header.querySelector(".amh-lib-meta")) {
                    const meta=node("div","amh-lib-meta");
                    const kind=header.querySelector(".elAnimeEntryCategory");
                    const raw=anime.category?.name || kind?.textContent.trim() || "";
                    const base=raw.replace(/\s+\d+(?:\.\d+)?$/,"").trim();
                    const format=/^(?:season|tv(?: series)?)$/i.test(base) ? "TV" : base || "—";
                    const type=node("span","amh-lib-kind",format);
                    type.dataset.kind=format.toLowerCase();
                    meta.append(type);
                    const season=["Winter","Spring","Summer","Fall"][anime.seasonId];
                    meta.append(node("span","amh-lib-year",String(anime.year || "—")),node("span","amh-lib-season",season || "—"));
                    const counts=node("div","amh-lib-counts");
                    for (const [tag,count] of [["OP",anime.opCount],["ED",anime.edCount],["IN",anime.insertCount]]) {
                        const chip=node("span","",tag+" "+(count ?? 0));chip.dataset.trackType=tag;counts.append(chip);
                    }
                    meta.append(counts);
                    header.append(meta);
                    const name=header.querySelector(".elAnimeEntryNameContainer");
                    if (name) {
                        const more=node("button","amh-lib-about","i");
                        more.setAttribute("aria-label","Anime details");more.setAttribute("aria-controls",info.id);
                        more.onclick=e=>{e.stopPropagation();info.open=!info.open;};
                        const add=header.querySelector(".elAnimeEntryAddCustomListContianer,.elAnimeEntryAddCustomListButton");
                        const actions=node("div","amh-lib-anime-actions");
                        actions.append(more);
                        if (builder) actions.append(addToRuleButton(()=>library().entryMap[row.dataset.uniqueid],"anime"));
                        else if (add) actions.append(add);
                        name.append(actions);
                    }
                }
                header?.querySelector(".amh-lib-about")?.setAttribute("aria-expanded",String(row.dataset.uniqueid===selected && info.open));
            }
            for (const button of feedIndex.children) button.setAttribute("aria-pressed",String(button.dataset.anime===selected));
        }
        function schedule() {if (!pending) pending=requestAnimationFrame(update);}
        function pick(event) {
            if (event.type==="keydown" && !["Enter"," "].includes(event.key)) return;
            if (event.target.closest("a,button,input,.elAnimeEntryAddCustomListButton")) return;
            const row=event.target.closest(".elAnimeEntryHeader")?.closest(".elAnimeEntry");
            if (!row || !library()?.entryMap?.[row.dataset.uniqueid]) return;
            event.preventDefault();event.stopImmediatePropagation();selectAnime(row.dataset.uniqueid);
        }
        index.addEventListener("click",pick,true);index.addEventListener("keydown",pick,true);
        feedIndex.onclick=e=>{const b=e.target.closest("button[data-anime]");if (b) selectAnime(b.dataset.anime);};
        new MutationObserver(schedule).observe(index,{childList:true});
        new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:["class","style","hidden"]});
        new ResizeObserver(schedule).observe(index);
        for (const type of ["input","change","click"]) filters.addEventListener(type,schedule);
        update();

        // AMQ history JSON format adapted from 4Lajf's AMQ Custom List Export.
        function buildAmqCompatibleExport(customList) {
          const seenAnnSongIds = new Set();
          const songs = [];
          const unresolved = [];

          const addAnnSongId = (annSongId) => {
            if (!annSongId || seenAnnSongIds.has(annSongId)) return;
            seenAnnSongIds.add(annSongId);

            const annSongEntry = libraryCacheHandler.getCachedAnnSongEntry(annSongId);
            if (!annSongEntry) {
              unresolved.push(annSongId);
              return;
            }

            const animeEntry = libraryCacheHandler.getCachedAnime(annSongEntry.annId);
            songs.push(createFullSongHistoryLikeEntry(songs.length + 1, annSongEntry, animeEntry));
          };

          if (customList.songMap && typeof customList.songMap.forEach === "function") {
            customList.songMap.forEach((_, annSongId) => addAnnSongId(annSongId));
          }

          if (customList.animeMap && typeof customList.animeMap.forEach === "function") {
            customList.animeMap.forEach((_, annId) => {
              const anime = libraryCacheHandler.getCachedAnime(annId);
              if (!anime || !anime.songs) return;

              ["OP", "ED", "INS"].forEach((type) => {
                const entries = anime.songs[type] || [];
                entries.forEach((songEntry) => addAnnSongId(songEntry.annSongId));
              });
            });
          }

          unresolved.forEach((annSongId) => {
            songs.push(createSimplifiedSongEntry(songs.length + 1, annSongId));
          });

          return {
            roomName: customList.name || "AMQ Custom List",
            startTime: new Date().toString(),
            songs
          };
        }

        function createFullSongHistoryLikeEntry(songNumber, annSongEntry, animeEntry) {
          const song = annSongEntry?.songEntry || {};
          const siteIds = extractSiteIds(animeEntry, annSongEntry);
          const names = extractAnimeNames(animeEntry);
          const altAnimeNames = extractAltAnimeNames(animeEntry, names);

          const typeNumber = Number.isFinite(annSongEntry?.number) ? annSongEntry.number : 0;

          return {
            songNumber,
            songInfo: {
              animeNames: {
                english: names.english,
                romaji: names.romaji
              },
              altAnimeNames,
              altAnimeNamesAnswers: [],
              artist: extractDisplayName(song.artist),
              composerInfo: toPersonInfo(song.composer),
              arrangerInfo: toPersonInfo(song.arranger),
              songName: song.name || "",
              type: annSongEntry?.type || 0,
              typeNumber,
              annId: annSongEntry?.annId || animeEntry?.annId || null,
              annSongId: annSongEntry?.annSongId || null,
              animeScore: null,
              animeType: "",
              vintage: "",
              animeDifficulty: 0,
              siteIds,
              seasonInfo: null,
              animeTags: [],
              animeGenre: []
            },
            answer: "",
            correctGuess: 0,
            wrongGuess: false,
            correctCount: 0,
            wrongCount: 0,
            startPoint: 0,
            videoLength: 90,
            annSongId: annSongEntry?.annSongId || null
          };
        }

        function createSimplifiedSongEntry(songNumber, annSongId) {
          return {
            songNumber,
            annSongId,
            startPoint: 0,
            guessTime: null,
            extraGuessTime: null
          };
        }

        function extractAnimeNames(animeEntry) {
          const mainNames = animeEntry?.mainNames || {};
          const english = mainNames.EN || mainNames.JA || animeEntry?.mainName || "";
          const romaji = mainNames.JA || mainNames.EN || animeEntry?.mainName || "";
          return { english, romaji };
        }

        function extractAltAnimeNames(animeEntry, names) {
          const altNames = [];
          if (Array.isArray(animeEntry?.names)) {
            animeEntry.names.forEach((entry) => {
              if (entry && typeof entry.name === "string" && entry.name.trim()) {
                altNames.push(entry.name.trim());
              }
            });
          }

          if (!altNames.length) {
            if (names.english) altNames.push(names.english);
            if (names.romaji && names.romaji !== names.english) altNames.push(names.romaji);
          }

          return Array.from(new Set(altNames));
        }

        function extractSiteIds(animeEntry, annSongEntry) {
          const annId = annSongEntry?.annId || animeEntry?.annId || null;
          return {
            annId,
            malId: null,
            kitsuId: null,
            aniListId: null,
            annSongId: annSongEntry?.annSongId || null
          };
        }

        function toPersonInfo(personLike) {
          if (!personLike) {
            return { artistId: null, groupId: null, name: "" };
          }
          return {
            artistId: Number.isFinite(personLike.songArtistId) ? personLike.songArtistId : null,
            groupId: Number.isFinite(personLike.songGroupId) ? personLike.songGroupId : null,
            name: extractDisplayName(personLike)
          };
        }

        function extractDisplayName(entity) {
          if (!entity) return "";
          if (typeof entity.name === "string") return entity.name;
          if (Array.isArray(entity.names) && entity.names.length) {
            const first = entity.names.find((name) => typeof name === "string" && name.trim());
            if (first) return first;
          }
          return "";
        }

    }

    function setupQuizBuilder(root,layout,library,editor) {
        // Keep both AMQ controllers attached to their original container and inputs.
        if (library.parentElement!==layout) layout.append(library);
        if (editor.parentElement!==layout) layout.append(editor);
        const header=editor.querySelector("#cqcQuizCreatorHeader");
        const commands=root.querySelector("#cqcQuizCreatorButtonContainer");
        if (header && commands) header.prepend(commands);
        function action(label,cls) {
            const button=document.createElement("button");
            button.type="button";
            button.className=cls;
            button.textContent=label;
            button.ondblclick=e=>e.stopPropagation();
            return button;
        }
        const build=editor.querySelector("#cqcBuildContainerInner");
        if (!build) return;
        const ruleNames={Order:"Order",SongCount:"Song count",GuessTime:"Guess time",SamplePoint:"Sample point",PlayBackSpeed:"Playback speed",GuessMode:"Guess mode"};
        function addExactValues(source, slider, name) {
            const wrapper=source.parentElement;
            if (wrapper.querySelector(".amh-rule-values")) return;
            const values=document.createElement("span");
            values.className="amh-rule-values";
            const range=Array.isArray(slider.getValue());
            const inputs=(range ? ["Min","Max"] : [""]).map((end,index)=>{
                const label=document.createElement("label");
                if (end) {
                    const caption=document.createElement("span");
                    caption.textContent=end;
                    label.append(caption);
                }
                const input=document.createElement("input");
                input.type="number";
                input.setAttribute("aria-label",end ? name+" "+end.toLowerCase() : name);
                input.addEventListener("change",()=>commit(input,index));
                input.addEventListener("blur",()=>commit(input,index));
                input.addEventListener("keydown",event=>{
                    if (event.key!=="Enter") return;
                    event.preventDefault();event.stopPropagation();commit(input,index);
                });
                label.append(input);values.append(label);return input;
            });
            function sync() {
                const current=slider.getValue();
                const {min,max,step}=slider.options;
                inputs.forEach((input,index)=>{
                    input.min=range && index===1 ? current[0] : min;
                    input.max=range && index===0 ? current[1] : max;
                    input.step=step;
                    input.value=range ? current[index] : current;
                });
            }
            function commit(input,index) {
                const current=slider.getValue();
                const {min,max,step,ticks}=slider.options;
                const typed=input.valueAsNumber;
                if (Number.isFinite(typed)) {
                    const lower=range && index===1 ? current[0] : min;
                    const upper=range && index===0 ? current[1] : max;
                    let value=Math.max(lower,Math.min(typed,upper));
                    if (ticks?.length) {
                        value=ticks.reduce((best,tick)=>Math.abs(tick-value)<Math.abs(best-value) ? tick : best);
                    } else {
                        value=Math.max(lower,Math.min(upper,min+Math.round((value-min)/step)*step));
                    }
                    if (value!==(range ? current[index] : current)) {
                        const next=range ? current.slice() : value;
                        if (range) next[index]=value;
                        slider.setValue(next,true,true);
                        // AMQ recalculates song-count limits on the final drag event.
                        window.jQuery(source).trigger({type:"slideStop",value:slider.getValue()});
                    }
                }
                sync();
            }
            wrapper.append(values);
            sync();
            // AMQ also sets slider values silently when a block's song limit changes.
            new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:["data-value"]});
        }
        const openPanels=":scope > .amh-rule-editor,:scope > .amh-rule-info";
        function closeRulePanel(header) {
            header.parentElement.querySelector(openPanels)?.dispatchEvent(new Event("amh-close-rule"));
        }
        function bindRuleInfo(button) {
            const header=button.closest(".cqcRuleBlockHeader");
            if (!header || button.hasAttribute("aria-expanded")) return;
            button.setAttribute("aria-label","Rule block info");
            button.setAttribute("aria-expanded","false");
            button.setAttribute("role","button");
            button.tabIndex=0;
            button.addEventListener("click",()=>{
                const wasOpen=button.getAttribute("aria-expanded")==="true";
                closeRulePanel(header);
                if (wasOpen) return;
                const builder=typeof customQuizCreator!=="undefined" && customQuizCreator.builder;
                const block=header.closest(".cqcRuleBlock");
                const rule=Object.values(builder?.ruleBlockMap || {}).find(item=>item.$body[0]===block);
                if (!rule) return;
                const panel=document.createElement("dl");
                panel.className="amh-rule-info";
                panel.setAttribute("aria-label","Rule block info");
                const fields=[["Available songs","number"],["Unique anime","number2"],["Unique songs","number3"]];
                const values=fields.map(([label])=>{
                    const row=document.createElement("div"), name=document.createElement("dt"), value=document.createElement("dd");
                    name.textContent=label;row.append(name,value);panel.append(row);return value;
                });
                function update() {
                    fields.forEach(([,key],i)=>{values[i].textContent=rule.infoPopoverData?.[key] ?? "—"});
                }
                const changes=new MutationObserver(update);
                changes.observe(block.querySelector(".cqcRuleBlockContainer"),{subtree:true,childList:true,characterData:true,attributes:true});
                block.addEventListener("click",update);
                panel.addEventListener("amh-close-rule",()=>{
                    changes.disconnect();block.removeEventListener("click",update);
                    panel.remove();button.setAttribute("aria-expanded","false");
                },{once:true});
                update();header.after(panel);button.setAttribute("aria-expanded","true");
            });
            button.addEventListener("keydown",event=>{
                if (event.key==="Escape") {closeRulePanel(header);return}
                if (["Enter"," "].includes(event.key) && !button.matches("button")) {
                    event.preventDefault();if (!event.repeat) button.click();
                }
            });
        }
        function bindRuleControl(control) {
            const panel=control.querySelector(".cqcBlockRuleChangeContainer");
            const header=control.closest(".cqcRuleBlockHeader");
            if (!panel || !header || control.hasAttribute("data-amh-rule")) return;
            const kind=Object.keys(ruleNames).find(key=>control.classList.contains("cqcBlockRule"+key));
            const label=ruleNames[kind] || control.textContent.trim().split("\n")[0] || "Rule setting";
            control.dataset.amhRule=label;
            control.setAttribute("aria-label",label);
            control.setAttribute("aria-expanded","false");
            control.tabIndex=0;
            control.setAttribute("role","button");
            const home=document.createComment("rule control");
            panel.before(home);
            function closeEditor() {
                home.after(panel);
                control.setAttribute("aria-expanded","false");
                panel.classList.remove("amh-rule-editor");
            }
            control.addEventListener("click",event=>{
                if (panel.contains(event.target)) return;
                const wasOpen=panel.classList.contains("amh-rule-editor");
                closeRulePanel(header);
                if (wasOpen || !control.classList.contains("active")) return;
                header.after(panel);
                panel.classList.add("amh-rule-editor");
                control.setAttribute("aria-expanded","true");
                for (const slider of panel.querySelectorAll(".cqcBlockRuleChangeBaseSlider,.cqcBlockRuleChangeRandomSlider")) {
                    const widget=window.jQuery(slider).data("slider");
                    if (!widget) continue;
                    const row=slider.closest(".cqcBlockRuleChangeSliderContainer");
                    const name=row?.firstElementChild?.textContent.trim() || label;
                    addExactValues(slider,widget,name);
                    widget.relayout();
                }
            });
            control.addEventListener("keydown",event=>{
                if (event.target===control && ["Enter"," "].includes(event.key)) {
                    event.preventDefault();if (!event.repeat) control.click();
                }
            });
            panel.addEventListener("amh-close-rule",closeEditor);
            panel.addEventListener("keydown",event=>{
                if (event.key==="Escape") {event.stopPropagation();closeEditor();control.focus();}
            });
        }
        function decorate(inner) {
            if (inner.querySelector(":scope > .amh-block-tools")) return;
            const block=inner.closest(".cqcSongBlockBlock,.cqcMessageBlock,.cqcTitleBlock,.cqcSongBlock,.cqcAnimeBlock");
            if (!block) return;
            const tools=document.createElement("div");
            tools.className="amh-block-tools";
            const algorithm=block.querySelector(".cqcSongBlockSettingContainerInner");
            const kind=algorithm ? "Algorithm" : block.matches(".cqcMessageBlock") ? "Message" :
                block.matches(".cqcTitleBlock") ? "Title" : block.matches(".cqcAnimeBlock") ? "Anime" : "Song";
            const title=document.createElement("strong");
            title.textContent=kind;
            tools.append(title);
            if (algorithm) {
                const fields={
                    BlockNumber:"Songs", BlockMatches:"Matches", SongSelection:"Selection", SongTypeContainer:"Song types",
                    Difficulty:"Difficulty", Vintage:"Vintage", Genres:"Genres", Tags:"Tags"
                };
                for (const [suffix,label] of Object.entries(fields)) {
                    const field=algorithm.querySelector(".cqcSongBlock"+suffix);
                    if (field) field.dataset.amhField=label;
                }
                const preview=inner.querySelector(".cqcBlockPlayButton");
                if (preview) {
                    preview.setAttribute("aria-label","Preview song");
                    if (!preview.matches("button")) {
                        preview.setAttribute("role","button");
                        preview.tabIndex=0;
                        preview.addEventListener("keydown",event=>{
                            if (event.key!=="Enter" && event.key!==" ") return;
                            event.preventDefault();
                            if (!event.repeat) preview.click();
                        });
                    }
                }
                const edit=action("Edit filters","amh-block-edit");
                edit.onclick=e=>{e.stopPropagation();algorithm.click();};
                tools.append(edit);
            }
            const remove=action("Delete","amh-block-delete");
            remove.setAttribute("aria-label","Delete "+kind.toLowerCase()+" block");
            remove.onclick=e=>{
                e.stopPropagation();
                const builder=typeof customQuizCreator!=="undefined" && customQuizCreator.builder;
                const rule=Object.values(builder?.ruleBlockMap || {}).find(item=>item.$body[0].contains(inner));
                const group=rule?.currentBlocks.find(item=>item.entries.some(entry=>entry.$innerContainer[0]===inner));
                const preview=typeof customQuizPreviewPlayerController!=="undefined" && customQuizPreviewPlayerController;
                if (preview?.block?.$body?.[0]===block) preview.closePreview();
                // Use the same deletion event as AMQ's double click.
                $(inner).triggerHandler("dblclick");
                // Saving uses each entry's connectUp flag. A surviving first entry
                // must not reconnect to the preceding group when the quiz is loaded.
                const first=group?.entries[0];
                if (first?.connectUpActive) {
                    first.connectUpActive=false;
                    first.$connectButton.removeClass("active");
                }
                rule?.updateBlockInfo();
            };
            tools.append(remove);
            tools.ondragstart=e=>{e.preventDefault();e.stopPropagation();};
            inner.prepend(tools);
        }
        const selector=".cqcBlockInnerContainer";
        const scan=element=>{
            if (element.nodeType!==1) return;
            if (element.matches(".cqcRuleBlockInfo")) bindRuleInfo(element);
            element.querySelectorAll(".cqcRuleBlockInfo").forEach(bindRuleInfo);
            if (element.matches(".cqcBlockRule")) bindRuleControl(element);
            element.querySelectorAll(".cqcBlockRule").forEach(bindRuleControl);
            if (element.matches(selector)) decorate(element);
            element.querySelectorAll(selector).forEach(decorate);
        };
        scan(build);
        new MutationObserver(records=>{
            for (const record of records) for (const added of record.addedNodes) scan(added);
        }).observe(build,{childList:true,subtree:true});
    }

        function setupDailyGame() {
        const page=document.getElementById("amqdlePage");
        if (!page || page.querySelector(".amh-daily-window")) return;
        const main=page.querySelector("#apMainContainer"), back=page.querySelector("#apBackButton");
        if (!main || !back) return;
        const win=document.createElement("section"), header=document.createElement("header");
        win.className="amh-daily-window";
        win.setAttribute("role","dialog");
        win.setAttribute("aria-labelledby","amh-daily-title");
        const title=document.createElement("h2"), close=document.createElement("button");
        title.id="amh-daily-title";title.textContent="AMQdle";
        close.type="button";close.textContent="×";close.setAttribute("aria-label","Close AMQdle");
        close.className="amh-daily-close";
        main.before(win);
        win.append(header,main);header.append(title);
        const dates=document.createElement("button");
        dates.type="button";dates.className="amh-daily-back";dates.textContent="Back";
        dates.setAttribute("aria-label","Back to date selection");
        dates.onclick=()=>finish(true);
        header.prepend(dates);
        const options=page.querySelector("#apOptionContainer");
        if (options) header.append(options);
        header.append(close);
        const guesses=main.querySelector("#apGuessesContainerOuter");
        if (guesses) main.append(guesses);
        const difficulties=main.querySelector(".targetAMQdleContentContainer") || main.querySelector("#apTopContainer");
        if (difficulties) {
            function labelDifficulties() {
                for (const card of difficulties.querySelectorAll(".amdTargetContent")) {
                    const label=card.querySelector(".amdTargetContentName")?.textContent.trim().toLowerCase();
                    if (["easy","medium","hard"].includes(label)) card.dataset.difficulty=label;
                    else delete card.dataset.difficulty;
                }
            }
            labelDifficulties();
            new MutationObserver(labelDifficulties).observe(difficulties,{subtree:true,childList:true,characterData:true});
        }
        const video=main.querySelector("#apVideoContainer");
        if (video) {
            // Keep the native handlers on these elements, but give results their own rows.
            for (const id of ["qpVideoNextButton","apVideoFinalResultContainer"]) {
                const item=main.querySelector("#"+id);
                if (item) video.append(item);
            }
        }
        const result=main.querySelector("#apVideoResultContainer");
        if (result) main.append(result);
        const videoMain=main.querySelector("#apVideoMainContainer");
        const surface=videoMain?.querySelector("#apVideo");
        const steps=main.querySelector("#apVideoTopBar");
        if (surface && steps) setupBlurPreview();
        function setupBlurPreview() {
            const preview=document.createElement("section"), bar=document.createElement("header");
            const name=document.createElement("strong"), dismiss=document.createElement("button");
            const toggle=document.createElement("button");
            preview.id="amh-daily-blur-preview";
            name.id="amh-daily-blur-label";name.textContent="Blur clue";
            preview.setAttribute("aria-labelledby",name.id);
            dismiss.type="button";dismiss.className="amh-daily-close";
            dismiss.textContent="×";dismiss.setAttribute("aria-label","Close Blur clue");
            toggle.type="button";toggle.textContent="Blur clue";toggle.hidden=true;
            toggle.className="amh-daily-blur-toggle";
            toggle.setAttribute("aria-controls",preview.id);
            toggle.setAttribute("aria-expanded","false");
            bar.append(name,dismiss);
            // Wrap once. Opening the popover promotes the original player to the
            // top layer without moving the media element or restarting playback.
            surface.before(preview);
            preview.append(bar,surface);
            videoMain.append(toggle);
            function origin() {
                const room=win.getBoundingClientRect(), viewport=document.documentElement;
                const gap=8, rightSpace=viewport.clientWidth-room.right-gap*2;
                const answerTop=main.querySelector("#apAnswerInput").getBoundingClientRect().top;
                const beside=rightSpace>=160;
                const width=Math.min(360,viewport.clientWidth-gap*2,beside ? rightSpace :
                    Math.max(100,(answerTop-bar.offsetHeight-2*gap-2)*16/9));
                preview.style.width=Math.floor(width)+"px";
                return beside ? {left:room.right+gap,top:room.top} :
                    {left:Math.min(room.right,viewport.clientWidth-gap)-width,top:Math.max(0,answerTop-preview.offsetHeight-gap)};
            }
            const resetPreview=bindTitleDrag(preview,bar,document.documentElement,undefined,true,undefined,origin);
            let inClue=false;
            function opened() {return preview.matches(":popover-open");}
            function setOpen(open) {
                if (open) {
                    preview.setAttribute("role","dialog");
                    preview.popover="manual";
                    preview.showPopover();
                    resetPreview();
                } else {
                    if (opened()) preview.hidePopover();
                    preview.removeAttribute("popover");
                    preview.removeAttribute("role");
                }
                toggle.setAttribute("aria-expanded",String(open));
            }
            function dismissPreview() {
                setOpen(false);
                if (!toggle.hidden) toggle.focus({preventScroll:true});
            }
            dismiss.onclick=dismissPreview;
            toggle.onclick=()=>setOpen(!opened());
            preview.addEventListener("keydown",event=>{
                if (event.key==="Escape") {
                    event.preventDefault();event.stopPropagation();dismissPreview();
                }
            });
            function syncBlur() {
                const active=videoMain.matches(".blur:not(.showVideo)") &&
                    steps.querySelectorAll(".apVideoBarStep")[4]?.classList.contains("active") &&
                    !steps.classList.contains("completed") &&
                    !page.matches(".hide,.hidden,[hidden],.amh-daily-loading-game") &&
                    (!result || result.matches(".hide,.hidden,[hidden]"));
                if (inClue===Boolean(active)) return;
                inClue=Boolean(active);
                toggle.hidden=!inClue;
                setOpen(inClue);
            }
            const observer=new MutationObserver(syncBlur);
            for (const el of [page,videoMain,result].filter(Boolean)) {
                observer.observe(el,{attributes:true,attributeFilter:["class","hidden"]});
            }
            observer.observe(steps,{subtree:true,attributes:true,attributeFilter:["class"]});
            syncBlur();
        }
        const play=main.querySelector("#apVideoPlayStateIconContainerOuter");
        if (play && !play.matches("button")) {
            play.tabIndex=0;play.setAttribute("role","button");play.setAttribute("aria-label","Play or pause song");
            play.addEventListener("keydown",event=>{
                if (event.key==="Enter" || event.key===" ") {event.preventDefault();if (!event.repeat) play.click();}
            });
        }
        const reset=bindTitleDrag(win,header,document.documentElement);
        const selector=document.getElementById("amqdleModal");
        const chooser=selector?.querySelector(".modal-dialog"), chooserTitle=chooser?.querySelector(".modal-header");
        if (chooserTitle) {
            const centerChooser=bindTitleDrag(chooser,chooserTitle,document.documentElement);
            $(selector).on("hidden.bs.modal",centerChooser);
        }

        // The AMQdle client has its own open/close lifecycle. It can run over the
        // home menu without navigating the entire site to the puzzle.
        const menu=document.getElementById("mainPage");
        const status=document.createElement("p");
        status.className="amh-daily-loading";status.textContent="Loading puzzle…";status.setAttribute("role","status");
        header.after(status);
        let session=null;
        function finish(returnToChooser) {
            if (!session) {back.click();return;}
            const previous=session;
            session=null;
            amqdleGame.closeView();
            page.classList.remove("amh-daily-loading-game","amh-daily-overlay");
            if (previous.madeInert) menu.inert=false;
            reset();
            win.removeAttribute("aria-modal");
            if (menu.getClientRects().length) {
                if (typeof localizationHandler!=="undefined") localizationHandler.pageDisplayed("mainPage");
                if (returnToChooser) amqdleWindow.openOnGame(previous.id,previous.date);
                else menu.querySelector(".amh-mode:has(.fa-puzzle-piece)")?.focus();
            }
        }
        close.onclick=()=>finish(false);
        back.addEventListener("click",event=>{
            if (!session) return;
            event.preventDefault();event.stopImmediatePropagation();finish(true);
        },true);
        selector?.querySelector("#amdTargetPlayButton")?.addEventListener("click",event=>{
            if (!menu || !menu.getClientRects().length || typeof viewChanger==="undefined" || viewChanger.currentView!=="main" ||
                typeof amqdleWindow==="undefined" || typeof amqdleGame==="undefined" || !amqdleGame.answerInput ||
                typeof socket==="undefined") return;
            const target=amqdleWindow.targetContainer;
            if (target?.currentGame?.amqdleId==null) return;
            event.preventDefault();event.stopImmediatePropagation();
            if (session) return;
            session={id:target.currentGame.amqdleId,date:target.dateString,madeInert:!menu.contains(page) && !menu.inert};
            const active=session;
            $(selector).modal("hide");
            page.classList.add("amh-daily-overlay","amh-daily-loading-game");
            page.classList.remove("hide");
            if (session.madeInert) menu.inert=true;
            win.setAttribute("aria-modal","true");
            close.focus();
            amqdleGame.openView(()=>{
                if (session!==active) return;
                page.classList.remove("amh-daily-loading-game");
                page.querySelector("#apAnswerInputField")?.focus();
            });
            socket.sendCommand({type:"amqdle",command:"load amqdle game",data:{amqdleId:active.id,date:active.date}});
        },true);
        if (menu) new MutationObserver(()=>{
            if (session && !menu.getClientRects().length) finish(false);
        }).observe(menu,{attributes:true,attributeFilter:["class","style","hidden"]});
        win.addEventListener("keydown",event=>{
            if (event.key==="Escape" && !event.defaultPrevented &&
                !event.target.closest(".awesomplete:has([aria-expanded=true])") &&
                !document.querySelector(".modal.in,.swal2-shown,.context-menu-list:not([style*='display: none'])")) {
                event.preventDefault();event.stopPropagation();finish(false);
            }
        });
        function bindVolume() {
            const source=page.querySelector("#apVolumeContainer");
            if (!source || header.querySelector(".amh-daily-volume") || typeof quizVolumeMaster==="undefined") return;
            const master=quizVolumeMaster;
            const controls=document.createElement("label"), range=document.createElement("input");
            controls.className="amh-daily-volume";controls.append("Volume");
            range.type="range";range.min="0";range.max="100";range.setAttribute("aria-label","Song volume");
            function reflect() {
                range.value=master.muted ? 0 : Math.round(Number(master.volume)*100);
                range.style.setProperty("--fill",range.value+"%");
            }
            range.oninput=()=>{
                const volume=range.valueAsNumber/100;
                if (master.muted) master.setMuted(false);
                master.setVolume(volume);
            };
            controls.append(range);header.insertBefore(controls,close);
            source.classList.add("amh-daily-volume-source");
            master.registerVolumeController({adjustVolume:reflect});
            reflect();
        }
        bindVolume();
        new MutationObserver(()=>{
            if (!page.getClientRects().length) reset();
            else bindVolume();
        }).observe(page,{attributes:true,attributeFilter:["class","style","hidden"]});
    }

    setupSongLibrary();
    function suppressDonationNotices() {
        if (typeof popoutMessages !== "undefined" && typeof popoutMessages.displayDonationMessage === "function") {
            popoutMessages.displayDonationMessage = ignoreDonation;
        }
    }
    function ignoreDonation() {}
    suppressDonationNotices();
    // Bootstrap waits for transitionend on .fade even when CSS durations are zero.
    if (window.jQuery) window.jQuery(document).on("show.bs.modal", ".modal.fade", function () { this.classList.remove("fade"); });

    let capturePending = false;
    function startSongCapture() {
        if (capturePending || !byId("songHistoryWindow")) return;
        capturePending = true;
        function whenReady() {
            if (byId("qpSongListButton")) return;
            if (typeof Listener !== "function" || !window.jQuery || !byId("gameContainer") ||
                (loader?.getClientRects().length && !loader.classList.contains("hidden"))) {
                setTimeout(whenReady, 500);
                return;
            }
            initializeSongList();
        }
        setTimeout(whenReady, 0);
    }

    // AMQ mounts hover hints in several different parents, including directly under body.
    function suppressHoverHints() {
        const jq = window.jQuery;
        if (jq) jq(document).on("show.bs.popover show.bs.tooltip", event => {
            const kind = event.namespace.split(".").includes("popover") ? "popover" : "tooltip";
            const instance = jq(event.target).data("bs." + kind);
            if (!instance) return;
            const triggers = instance.options.trigger.split(/\s+/);
            const state = instance.inState || {};
            const pointerHover = /^(mouse|pointer)(enter|over|move|leave|out)$/.test(window.event?.type || "");
            if (pointerHover || (triggers.includes("hover") && !state.click && !state.focus)) event.preventDefault();
        });
        function clearTitle(item) {
            const title = item.getAttribute("title");
            if (!title) return;
            if (!item.hasAttribute("aria-label") && !item.hasAttribute("aria-labelledby") && !item.textContent.trim()) {
                item.setAttribute("aria-label",title);
            }
            // Bootstrap can still use this for a click- or focus-triggered description.
            if (!item.hasAttribute("data-original-title")) item.setAttribute("data-original-title",title);
            item.removeAttribute("title");
        }
        document.addEventListener("mouseover", event => {
            for (let item = event.target; item instanceof Element; item = item.parentElement) {
                if (item.hasAttribute("title")) clearTitle(item);
            }
        },true);
        new MutationObserver(records => {
            for (const record of records) clearTitle(record.target);
        }).observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:["title"]});
    }
    suppressHoverHints();
    // AMQ binds wheel directly to slider tracks. Let the enclosing pane scroll instead.
    document.addEventListener("wheel", event => {
        const control = event.target.closest?.(".slider,.qpVolumeBar,.amh-solo-range,input[type=range],input[type=number]");
        if (!control) return;
        event.stopPropagation();
        if (event.ctrlKey || !control.matches("input[type=range],input[type=number]")) return;
        // A focused native input can step as the browser's default wheel action.
        // When that default must be cancelled, pass the distance to its scroll container.
        event.preventDefault();
        const axis = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) ? "x" : "y";
        const delta = axis === "y" ? event.deltaY : event.deltaX || event.deltaY;
        for (let pane = control.parentElement; pane; pane = pane.parentElement) {
            const css = getComputedStyle(pane);
            const vertical = axis === "y";
            const size = vertical ? pane.clientHeight : pane.clientWidth;
            const max = (vertical ? pane.scrollHeight : pane.scrollWidth) - size;
            const offset = vertical ? pane.scrollTop : pane.scrollLeft;
            if (pane !== document.scrollingElement && !/auto|scroll/.test(vertical ? css.overflowY : css.overflowX)) continue;
            if (delta > 0 ? offset >= max-1 : offset <= 0) continue;
            const step = delta * (event.deltaMode === 2 ? size : event.deltaMode === 1 ? parseFloat(css.lineHeight) || 16 : 1);
            pane.scrollBy(vertical ? 0 : step,vertical ? step : 0);
            break;
        }
    },{capture:true,passive:false});
    setupSongHistory();

    function initializeSongList() {
// AMQ Window Script
// This code is fetched automatically
// Do not attempt to add it to tampermonkey

if (typeof Listener === "undefined") return;
windowSetup();

class AMQWindow {
    constructor(data) {
        this.id = data.id === undefined ? "" : data.id;
        this.title = data.title === undefined ? "Window" : data.title;
        this.resizable = data.resizable === undefined ? false : data.resizable;
        this.draggable = data.draggable === undefined ? false : data.draggable;
        this.width = data.width === undefined ? 200 : data.width;
        this.height = data.height === undefined ? 300 : data.height;
        this.minWidth = data.minWidth === undefined ? 200 : data.minWidth;
        this.minHeight = data.minHeight === undefined ? 300: data.minHeight;
        this.position = data.position === undefined ? {x: 0, y: 0} : data.position;
        this.closeHandler = data.closeHandler === undefined ? function () {} : data.closeHandler;
        this.zIndex = data.zIndex === undefined ? 1060 : data.zIndex;
        this.resizers = null;
        this.panels = [];

        this.window = $("<div></div>")
            .addClass("customWindow")
            .addClass(data.class === undefined ? "" : data.class)
            .attr("id", this.id)
            .css("position", "absolute")
            .css("z-index", this.zIndex.toString())
            .offset({
                top: this.position.y !== undefined ? this.position.y : 0,
                left: this.position.x !== undefined ? this.position.x : 0
            })
            .height(this.height)
            .width(this.width)

        this.content = $(`<div class="customWindowContent"></div>`);

        this.header = $("<div></div>")
            .addClass("modal-header customWindowHeader")
            .addClass(this.draggable === true ? "draggableWindow" : "")
            .append($(`<div class="close" type="button"><span aria-hidden="true">×</span></div>`)
                .click(() => {
                    this.close(this.closeHandler);
                })
            )
            .append($("<h2></h2>")
                .addClass("modal-title")
                .text(this.title)
            )

        this.body = $(`<div class="modal-body customWindowBody"></div>`)
            .addClass(this.resizable === true ? "resizableWindow" : "")
            .height(this.height - 75);

        if (this.resizable === true) {
            this.resizers = $(
                `<div class="windowResizers">
                    <div class="windowResizer top-left"></div>
                    <div class="windowResizer top-right"></div>
                    <div class="windowResizer bottom-left"></div>
                    <div class="windowResizer bottom-right"></div>
                </div>`
            );
        }

        this.content.append(this.header);
        this.content.append(this.body);
        if (this.resizers !== null) {
            this.window.append(this.resizers);
            let tmp = this;
            let startWidth = 0;
            let startHeight = 0;
            let startX = 0;
            let startY = 0;
            let startMouseX = 0;
            let startMouseY = 0;
            this.resizers.find(".windowResizer").each(function (index, resizer) {
                $(resizer).mousedown(function (event) {
                    tmp.window.css("user-select", "none");
                    startWidth = tmp.window.width();
                    startHeight = tmp.window.height();
                    startX = tmp.window.position().left;
                    startY = tmp.window.position().top;
                    startMouseX = event.originalEvent.clientX;
                    startMouseY = event.originalEvent.clientY;
                    let curResizer = $(this);
                    $(document.documentElement).mousemove(function (event) {
                        if (curResizer.hasClass("bottom-right")) {
                            let newWidth = startWidth + (event.originalEvent.clientX - startMouseX);
                            let newHeight = startHeight + (event.originalEvent.clientY - startMouseY);
                            if (newWidth > tmp.minWidth) {
                                tmp.window.width(newWidth);
                            }
                            if (newHeight > tmp.minHeight) {
                                tmp.body.height(newHeight - 103);
                                tmp.window.height(newHeight);
                            }
                        }
                        if (curResizer.hasClass("bottom-left")) {
                            let newWidth = startWidth - (event.originalEvent.clientX - startMouseX);
                            let newHeight = startHeight + (event.originalEvent.clientY - startMouseY);
                            let newLeft = startX + (event.originalEvent.clientX - startMouseX);
                            if (newWidth > tmp.minWidth) {
                                tmp.window.width(newWidth);
                                tmp.window.css("left", newLeft + "px");
                            }
                            if (newHeight > tmp.minHeight) {
                                tmp.body.height(newHeight - 103);
                                tmp.window.height(newHeight);
                            }
                        }
                        if (curResizer.hasClass("top-right")) {
                            let newWidth = startWidth + (event.originalEvent.clientX - startMouseX);
                            let newHeight = startHeight - (event.originalEvent.clientY - startMouseY);
                            let newTop = startY + (event.originalEvent.clientY - startMouseY);
                            if (newWidth > tmp.minWidth) {
                                tmp.window.width(newWidth);
                            }
                            if (newHeight > tmp.minHeight) {
                                tmp.window.css("top", newTop + "px");
                                tmp.body.height(newHeight - 103);
                                tmp.window.height(newHeight);
                            }
                        }
                        if (curResizer.hasClass("top-left")) {
                            let newWidth = startWidth - (event.originalEvent.clientX - startMouseX);
                            let newHeight = startHeight - (event.originalEvent.clientY - startMouseY);
                            let newLeft = startX + (event.originalEvent.clientX - startMouseX);
                            let newTop = startY + (event.originalEvent.clientY - startMouseY);
                            if (newWidth > tmp.minWidth) {
                                tmp.window.width(newWidth);
                                tmp.window.css("left", newLeft + "px");
                            }
                            if (newHeight > tmp.minHeight) {
                                tmp.window.css("top", newTop + "px");
                                tmp.body.height(newHeight - 103);
                                tmp.window.height(newHeight);
                            }
                        }
                    });
                    $(document.documentElement).mouseup(function (event) {
                        $(document.documentElement).off("mousemove");
                        $(document.documentElement).off("mouseup");
                        tmp.window.css("user-select", "text");
                    });
                });
            });
        }
        if (this.draggable === true) {
            this.window.draggable({
                handle: this.header,
                containment: "#gameContainer"
            });
        }

        this.window.append(this.content);
        $("#gameContainer").append(this.window);
    }

    setId(newId) {
        this.id = newId;
        this.window.attr("id", this.id);
    }

    addClass(newClass) {
        this.window.addClass(newClass);
    }

    removeClass(removedClass) {
        this.window.removeClass(removedClass);
    }

    setWidth(newWidth) {
        this.width = newWidth;
        this.window.width(this.width);
    }

    setTitle(newTitle) {
        this.title = newTitle;
        this.header.find(".modal-title").text(newTitle);
    }

    setZIndex(newZIndex) {
        this.zIndex = newZIndex;
        this.window.css("z-index", this.zIndex.toString());
    }

    isVisible() {
        return this.window.is(":visible");
    }

    clear() {
        this.body.children().remove();
    }

    open() {
        this.window.show();
    }

    open(handler) {
        this.window.show();
        if (handler !== undefined) {
            handler();
        }
    }

    close() {
        this.window.hide();
    }

    close(handler) {
        this.window.hide();
        if (handler !== undefined) {
            handler();
        }
    }

    addPanel(data) {
        let newPanel = new AMQWindowPanel(data);
        this.panels.push(newPanel);
        this.body.append(newPanel.panel);
    }
}

class AMQWindowPanel {
    constructor(data) {
        this.id = data.id === undefined ? "" : data.id;
        this.width = data.width === undefined ? 200 : data.width;
        this.height = data.height === undefined ? 300 : data.height;
        this.position = data.position === undefined ? {x: 0, y: 0} : data.position;
        this.scrollable = data.scrollable === undefined ? {x: false, y: false} : data.scrollable;
        this.panels = [];

        this.panel = $("<div></div>")
            .addClass("customWindowPanel")
            .addClass(data.class === undefined ? "" : data.class)
            .attr("id", this.id)
            .css("position", "absolute")

        this.updateWidth();
        this.updateHeight();
        this.updatePosition();
        this.updateScrollable();
    }

    setId(newId) {
        this.id = newId;
        this.panel.attr("id", this.id);
    }

    addClass(newClass) {
        this.panel.addClass(newClass);
    }

    removeClass(removedClass) {
        this.panel.removeClass(removedClass);
    }

    setWidth(newWidth) {
        this.width = newWidth;
        this.updateWidth();
    }

    setHeight(newHeight) {
        this.height = newHeight;
        this.updateHeight();
    }

    updateWidth() {
        if (typeof this.width === "string") {
            this.panel.css("width", this.width);
        }
        else if (parseFloat(this.width) >= 0.0 && parseFloat(this.width) <= 1.0) {
            this.panel.css("width", (parseFloat(this.width) * 100) + "%");
        }
        else {
            this.panel.width(parseInt(this.width));
        }
    }

    updateHeight() {
        if (typeof this.height === "string") {
            this.panel.css("height", this.height);
        }
        else if (parseFloat(this.height) >= 0.0 && parseFloat(this.height) <= 1.0) {
            this.panel.css("height", (parseFloat(this.height) * 100) + "%");
        }
        else {
            this.panel.height(parseInt(this.height));
        }
    }

    setPositionX(newPositionX) {
        this.position.x = newPositionX;
        this.updatePosition();
    }

    setPositionY(newPositionY) {
        this.position.y = newPositionY;
        this.updatePosition();
    }

    setPosition(newPosition) {
        this.position.x = newPosition.x;
        this.position.y = newPosition.y;
        this.updatePosition();
    }

    updatePosition() {
        if (typeof this.position.x === "string") {
            this.panel.css("left", this.position.x);
        }
        else if (parseFloat(this.position.x) >= 0.0 && parseFloat(this.position.x) <= 1.0) {
            this.panel.css("left", (parseFloat(this.position.x) * 100) + "%");
        }
        else {
            this.panel.css("left", parseInt(this.position.x) + "px");
        }

        if (typeof this.position.y === "string") {
            this.panel.css("top", this.position.y);
        }
        else if (parseFloat(this.position.y) >= 0.0 && parseFloat(this.position.y) <= 1.0) {
            this.panel.css("top", (parseFloat(this.position.y) * 100) + "%");
        }
        else {
            this.panel.css("top", parseInt(this.position.y) + "px");
        }
    }

    setScrollableX(newScrollableX) {
        this.scrollable.x = newScrollableX;
        this.updateScrollable();
    }

    setScrollableY(newScrollableY) {
        this.scrollable.y = newScrollableY;
        this.updateScrollable();
    }

    updateScrollable() {
        this.panel.css("overflow-x", this.scrollable.x === true ? "auto" : "hidden");
        this.panel.css("overflow-y", this.scrollable.y === true ? "auto" : "hidden");
    }

    show() {
        this.panel.show();
    }

    show(handler) {
        this.show();
        handler();
    }

    hide() {
        this.panel.hide();
    }

    hide(handler) {
        this.hide();
        handler();
    }

    addPanel(data) {
        let newPanel = new AMQWindowPanel(data);
        this.panels.push(newPanel);
        this.panel.append(newPanel.panel);
    }

    clear() {
        this.panel.children().remove();
    }
}

function windowSetup() {
    if ($("#customWindowStyle").length) return;
    let style = document.createElement("style");
    style.type = "text/css";
    style.id = "customWindowStyle";
    style.appendChild(document.createTextNode(`
        .customWindow {
            overflow-y: hidden;
            top: 0px;
            left: 0px;
            margin: 0px;
            background-color: #424242;
            border: 1px solid rgba(27, 27, 27, 0.2);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
            user-select: text;
            display: none;
        }
        .draggableWindow {
            cursor: move;
        }
        .customWindowBody {
            width: 100%;
            overflow-y: auto;
        }
        .customWindowContent {
            width: 100%;
            position: absolute;
            top: 0px;
        }
        .customWindow .close {
            font-size: 32px;
        }
        .windowResizers {
            width: 100%;
            height: 100%;
        }
        .windowResizer {
            width: 10px;
            height: 10px;
            position: absolute;
            z-index: 100;
        }
        .windowResizer.top-left {
            top: 0px;
            left: 0px;
            cursor: nwse-resize;
        }
        .windowResizer.top-right {
            top: 0px;
            right: 0px;
            cursor: nesw-resize;
        }
        .windowResizer.bottom-left {
            bottom: 0px;
            left: 0px;
            cursor: nesw-resize;
        }
        .windowResizer.bottom-right {
            bottom: 0px;
            right: 0px;
            cursor: nwse-resize;
        }
    `));
    document.head.appendChild(style);
}

// Integrated from AMQ Song List UI by Joske (TheJoseph98).
// https://github.com/joske2865/AMQ-Scripts/blob/master/amqSongListUI.user.js
const playerTimes = new Map();
new Listener("play next song", () => playerTimes.clear()).bindListener();
new Listener("player answered", entries => {
  for (const {gamePlayerIds, answerTime} of entries) {
    if (Number.isFinite(answerTime)) {
      for (const id of gamePlayerIds) playerTimes.set(id, Math.floor(answerTime * 1000));
    }
  }
}).bindListener();

let listWindow;
let listWindowOpenButton;
let listWindowTable;
let infoWindow;
let settingsWindow;
let exportData = [];

// default settings
let savedSettings = {
  autoClearList: false,
  autoScroll: true,
  showCorrect: true,
  animeTitles: 'romaji',
  listStyle: 'standard',
  songNumber: true,
  songName: true,
  artist: true,
  anime: true,
  annId: true,
  type: true,
  answers: false,
  guesses: false,
  samplePoint: false,
  guessTime: true,
  difficulty: true,
};

function createListWindow() {
  let listCloseHandler = function () {
    infoWindow.close();
    settingsWindow.close();
    $('.rowSelected').removeClass('rowSelected');
  };
  listWindow = new AMQWindow({
    title: 'Song List',
    width: 650,
    height: 480,
    minWidth: 480,
    minHeight: 350,
    zIndex: 1060,
    closeHandler: listCloseHandler,
    resizable: true,
    draggable: true,
  });

  listWindow.addPanel({
    id: 'listWindowOptions',
    width: 1.0,
    height: 65,
  });

  listWindow.addPanel({
    id: 'listWindowTableContainer',
    width: 1.0,
    height: 'calc(100% - 65px)',
    position: {
      x: 0,
      y: 65,
    },
    scrollable: {
      x: true,
      y: true,
    },
  });

  // create the options tab
  listWindow.panels[0].panel
    .append(
      $(
        `<button id="slExport" class="btn btn-primary songListOptionsButton" type="button"><i aria-hidden="true" class="fa fa-file"></i></button`
      )
        .click(() => {
          exportSongData();
        })
        .attr('aria-label', 'Export')
    )
    .append(
      $(
        `<button class="btn btn-default songListOptionsButton" type="button"><i aria-hidden="true" class="fa fa-trash-o"></i></button>`
      )
        .dblclick(() => {
          createNewTable();
        })
        .attr('aria-label', 'Clear List (double click)')
    )
    .append(
      $(
        `<button class="btn btn-default songListOptionsButton" type="button"><i aria-hidden="true" class="fa fa-plus"></i></button>`
      )
        .click(() => {
          openInNewTab();
        })
        .attr('aria-label', 'Open in New Tab')
    )
    .append(
      $(
        `<button class="btn btn-default songListOptionsButton" type="button"><i aria-hidden="true" class="fa fa-gear"></i></button>`
      )
        .click(() => {
          if (settingsWindow.isVisible()) {
            settingsWindow.close();
          } else {
            settingsWindow.open();
          }
        })
        .attr('aria-label', 'Settings')
    )
    .append(
      $(`<input id="slSearch" type="text" placeholder="Search songs">`)
        .on('input', function (event) {
          applySearchAll();
        })
        .click(() => {
          quiz.setInputInFocus(false);
        })
    )

    .append(
      $(`<div class="slCorrectFilter"></div>`)
        .append(
          $(`<div class="slFilterContainer"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $(`<input id="slFilterCorrect" type="checkbox">`).click(
                    function () {
                      updateCorrectAll();
                    }
                  )
                )
                .append(
                  `<label for="slFilterCorrect"><i class="fa fa-check" aria-hidden="true"></i></label>`
                )
            )
            .append(`<div style="margin-left: 25px;">Correct</div>`)
        )
        .append(
          $(`<div class="slFilterContainer"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $(`<input id="slFilterIncorrect" type="checkbox">`).click(
                    function () {
                      updateCorrectAll();
                    }
                  )
                )
                .append(
                  `<label for="slFilterIncorrect"><i class="fa fa-check" aria-hidden="true"></i></label>`
                )
            )
            .append(`<div style="margin-left: 25px;">Incorrect</div>`)
        )
    );

  // create results table
  listWindowTable = $(
    `<table id="listWindowTable" class="table floatingContainer"></table>`
  );
  listWindow.panels[1].panel.append(listWindowTable);

  // button to access the song results
  listWindowOpenButton = $(
    `<div id="qpSongListButton" class="clickAble qpOption"><i aria-hidden="true" class="fa fa-list-ol qpMenuItem"></i></div>`
  )
    .click(function () {
      if (listWindow.isVisible()) {
        $('.rowSelected').removeClass('rowSelected');
        listWindow.close();
        infoWindow.close();
        settingsWindow.close();
      } else {
        listWindow.open();
        autoScrollList();
      }
    })
    .attr('aria-label', 'Song List');

  $('#qpOptionContainer > div').append(listWindowOpenButton);

  listWindow.body.attr('id', 'listWindowBody');
  addTableHeader();
  applyListStyle();
}

function updateCorrect(elem) {
  let correctEnabled = $('#slFilterCorrect').prop('checked');
  let incorrectEnabled = $('#slFilterIncorrect').prop('checked');
  if (correctEnabled && incorrectEnabled) {
    if (
      $(elem).hasClass('correctGuess') ||
      $(elem).hasClass('incorrectGuess')
    ) {
      $(elem).removeClass('rowFiltered');
    } else {
      $(elem).addClass('rowFiltered');
    }
  } else if (!correctEnabled && !incorrectEnabled) {
    $(elem).removeClass('rowFiltered');
  } else if (correctEnabled && !incorrectEnabled) {
    if ($(elem).hasClass('correctGuess')) {
      $(elem).removeClass('rowFiltered');
    } else {
      $(elem).addClass('rowFiltered');
    }
  } else {
    if ($(elem).hasClass('incorrectGuess')) {
      $(elem).removeClass('rowFiltered');
    } else {
      $(elem).addClass('rowFiltered');
    }
  }
  applySearch(elem);
}

function updateCorrectAll() {
  $('.songData').each((index, elem) => {
    updateCorrect(elem);
  });
}

function exportSongData() {
  let d = new Date();
  let fileName = 'song_export_';
  fileName += d.getFullYear() + '-';
  fileName +=
    (d.getMonth() + 1 < 10 ? '0' + (d.getMonth() + 1) : d.getMonth() + 1) + '-';
  fileName += (d.getDate() < 10 ? '0' + d.getDate() : d.getDate()) + '_';
  fileName += (d.getHours() < 10 ? '0' + d.getHours() : d.getHours()) + '-';
  fileName +=
    (d.getMinutes() < 10 ? '0' + d.getMinutes() : d.getMinutes()) + '-';
  fileName +=
    (d.getSeconds() < 10 ? '0' + d.getSeconds() : d.getSeconds()) + '.json';
  let JSONData = new Blob([JSON.stringify(exportData)], {
    type: 'application/json',
  });
  let tmpLink = $(
    `<a href="${URL.createObjectURL(JSONData)}" download="${fileName}"></a>`
  );
  $(document.body).append(tmpLink);
  tmpLink.get(0).click();
  tmpLink.remove();
}

function createNewTable() {
  exportData = [];
  clearTable();
  addTableHeader();
}

function clearTable() {
  listWindowTable.children().remove();
}

function addTableHeader() {
  let header = $(`<tr class="header"></tr>`);
  let numberCol = $(`<td class="songNumber"><b>Number</b></td>`);
  let nameCol = $(`<td class="songName"><b>Song Name</b></td>`);
  let artistCol = $(`<td class="songArtist"><b>Artist</b></td>`);
  let animeEngCol = $(`<td class="animeNameEnglish"><b>Anime</b></td>`);
  let animeRomajiCol = $(`<td class="animeNameRomaji"><b>Anime</b></td>`);
  let annIdCol = $(`<td class="annId"><b>ANN ID</b></td>`);
  let typeCol = $(`<td class="songType"><b>Type<b></td>`);
  let answerCol = $(`<td class="selfAnswer"><b>Answer</b></td>`);
  let guessesCol = $(`<td class="guessesCounter"><b>Guesses</b></td>`);
  let sampleCol = $(`<td class="samplePoint"><b>Sample</b></td>`);
  let diffCol = $(`<td class="difficulty"><b>Difficulty</b></td>`);

  if ($('#slShowSongNumber').prop('checked')) {
    numberCol.show();
  } else {
    numberCol.hide();
  }

  if ($('#slShowSongName').prop('checked')) {
    nameCol.show();
  } else {
    nameCol.hide();
  }

  if ($('#slShowArtist').prop('checked')) {
    artistCol.show();
  } else {
    artistCol.hide();
  }

  if ($('#slShowAnime').prop('checked')) {
    if ($('#slAnimeTitleSelect').val() === 'english') {
      animeRomajiCol.hide();
    }
    if ($('#slAnimeTitleSelect').val() === 'romaji') {
      animeEngCol.hide();
    }
  } else {
    animeRomajiCol.hide();
    animeEngCol.hide();
  }

  if ($('#slShowAnnId').prop('checked')) {
    annIdCol.show();
  } else {
    annIdCol.hide();
  }

  if ($('#slShowType').prop('checked')) {
    typeCol.show();
  } else {
    typeCol.hide();
  }

  if ($('#slShowSelfAnswer').prop('checked')) {
    answerCol.show();
  } else {
    answerCol.hide();
  }

  if ($('#slShowGuesses').prop('checked')) {
    guessesCol.show();
  } else {
    guessesCol.hide();
  }

  if ($('#slShowSamplePoint').prop('checked')) {
    sampleCol.show();
  } else {
    sampleCol.hide();
  }

  if ($('#slShowDifficulty').prop('checked')) {
    diffCol.show();
  } else {
    diffCol.hide();
  }

  header.append(numberCol);
  header.append(nameCol);
  header.append(artistCol);
  header.append(animeEngCol);
  header.append(animeRomajiCol);
  header.append(annIdCol);
  header.append(typeCol);
  header.append(answerCol);
  header.append(guessesCol);
  header.append(sampleCol);
  header.append(diffCol);
  listWindowTable.append(header);
}

function addTableEntry(newSong) {
  let newRow = $(`<tr class="songData clickAble"></tr>`)
    .click(function () {
      if (!$(this).hasClass('rowSelected')) {
        $('.rowSelected').removeClass('rowSelected');
        $(this).addClass('rowSelected');
        infoWindow.open();
        updateInfo(newSong);
      } else {
        $('.rowSelected').removeClass('rowSelected');
        infoWindow.close();
      }
    })
    .hover(
      function () {
        $(this).addClass('hover');
      },
      function () {
        $(this).removeClass('hover');
      }
    );

  let guesses = newSong.players.filter(
    (tmpPlayer) => tmpPlayer.correct === true
  );

  // add a slight green or red tint for correct or incorrect answers
  if (newSong.correct !== undefined) {
    if (newSong.correct === true) {
      newRow.addClass('correctGuess');
    }
    if (newSong.correct === false) {
      newRow.addClass('incorrectGuess');
    }
    if ($('#slCorrectGuesses').prop('checked')) {
      newRow.removeClass('guessHidden');
    } else {
      newRow.addClass('guessHidden');
    }
  }

  let songNumber = $(`<td class="songNumber"></td>`).text(newSong.songNumber);
  let songName = $(`<td class="songName"></td>`).text(newSong.name);
  let artist = $(`<td class="songArtist"></td>`).text(newSong.artist);
  let animeEng = $(`<td class="animeNameEnglish"></td>`).text(
    newSong.anime.english
  );
  let animeRomaji = $(`<td class="animeNameRomaji"></td>`).text(
    newSong.anime.romaji
  );
  let annId = $(`<td class="annId"></td>`).text(newSong.annId);
  let type = $(`<td class="songType"></td>`).text(shortSongType(newSong.type));
  let selfAnswer = $(`<td class="selfAnswer"></td>`).text(
    newSong.selfAnswer !== undefined ? newSong.selfAnswer : '...'
  );
  // Add an if-else for if it shouldn't display guess time based on savedSettings.guessTime
  let guessesCounter = $(`<td class="guessesCounter"></td>`).text(
    guesses.length +
      '/' +
      newSong.activePlayers +
      ' (' +
      parseFloat(((guesses.length / newSong.activePlayers) * 100).toFixed(2)) +
      '%)'
  );
  let samplePoint = $(`<td class="samplePoint"></td>`).text(
    formatSamplePoint(newSong.startSample, newSong.videoLength)
  );
  let difficulty = $(`<td class="difficulty"></td>`).text(
    newSong.difficulty + (Number.isInteger(newSong.difficulty) ? '%' : '')
  );

  if ($('#slShowSongNumber').prop('checked')) {
    songNumber.show();
  } else {
    songNumber.hide();
  }

  if ($('#slShowSongName').prop('checked')) {
    songName.show();
  } else {
    songName.hide();
  }

  if ($('#slShowArtist').prop('checked')) {
    artist.show();
  } else {
    artist.hide();
  }

  if ($('#slShowAnime').prop('checked')) {
    if ($('#slAnimeTitleSelect').val() === 'english') {
      animeRomaji.hide();
    }
    if ($('#slAnimeTitleSelect').val() === 'romaji') {
      animeEng.hide();
    }
  } else {
    animeRomaji.hide();
    animeEng.hide();
  }

  if ($('#slShowAnnId').prop('checked')) {
    annId.show();
  } else {
    annId.hide();
  }

  if ($('#slShowType').prop('checked')) {
    type.show();
  } else {
    type.hide();
  }

  if ($('#slShowSelfAnswer').prop('checked')) {
    selfAnswer.show();
  } else {
    selfAnswer.hide();
  }

  if ($('#slShowGuesses').prop('checked')) {
    guessesCounter.show();
  } else {
    guessesCounter.hide();
  }

  if ($('#slShowSamplePoint').prop('checked')) {
    samplePoint.show();
  } else {
    samplePoint.hide();
  }

  if ($('#slShowDifficulty').prop('checked')) {
    difficulty.show();
  } else {
    difficulty.hide();
  }

  newRow.append(songNumber);
  newRow.append(songName);
  newRow.append(artist);
  newRow.append(animeEng);
  newRow.append(animeRomaji);
  newRow.append(annId);
  newRow.append(type);
  newRow.append(selfAnswer);
  newRow.append(guessesCounter);
  newRow.append(samplePoint);
  newRow.append(difficulty);
  listWindowTable.append(newRow);
  updateCorrect(newRow);
}

function applySearch(elem) {
  let searchQuery = $('#slSearch').val();
  let regexQuery = createAnimeSearchRegexQuery(searchQuery);
  let searchRegex = new RegExp(regexQuery, 'i');
  applyRegex(elem, searchRegex);
}

function applySearchAll() {
  $('tr.songData').each((index, elem) => {
    applySearch(elem);
  });
}

function applyRegex(elem, searchRegex) {
  if (searchRegex.test($(elem).text())) {
    $(elem).show();
  } else {
    $(elem).hide();
  }
}

function shortSongType(type) {
  return type.replace(/^Opening\s*/i, 'OP').replace(/^Ending\s*/i, 'ED').replace(/^Insert Song$/i, 'IN');
}

function formatSamplePoint(start, length) {
  if (isNaN(start) || isNaN(length)) {
    return 'Video not loaded';
  }
  let startPoint =
    Math.floor(start / 60) +
    ':' +
    (start % 60 < 10 ? '0' + (start % 60) : start % 60);
  let videoLength = Math.round(length);
  let totalLength =
    Math.floor(videoLength / 60) +
    ':' +
    (videoLength % 60 < 10 ? '0' + (videoLength % 60) : videoLength % 60);
  return startPoint + '/' + totalLength;
}

function openInNewTab() {
  window.open('', '_blank').document.write(
    `
    <html>
        <head>
            <link rel="stylesheet" type="text/css" href="https://animemusicquiz.com/css/main.css">
            <link rel="stylesheet" type="text/css" href="https://animemusicquiz.com/css/libraries/bootstrap.min.css">
            <title>Song List</title>
            <style type="text/css">
                body {
                    background-image: url('https://animemusicquiz.com/img/backgrounds/normal/bg-x1.jpg');
                    background-repeat: no-repeat;
                    background-attachment: fixed;
                    background-position: center;
                    background-size: auto;
                }
                #slContainer {
                    width: 98%;
                    margin: auto;
                }
                #slContainer * {
                    color: #d9d9d9;
                }
                #slContainer tr {
                    background-color: #424242;
                }
                #slContainer .songData {
                    height: 50px;
                    cursor: auto;
                    user-select: text;
                }
                #slContainer .songData td {
                    vertical-align: middle;
                    border: 1px solid black;
                    text-align: center
                }
                #slContainer .header > td {
                    vertical-align: middle;
                    border: 1px solid black;
                    text-align: center;
                    height: 30px;
                }
                #slContainer .songNumber {
                    min-width: 60px;
                }
                #slContainer .songType {
                    min-width: 90px;
                }
                #slContainer .correctGuess {
                    background-color: rgba(0, 200, 0, 0.07);
                }
                #slContainer .incorrectGuess {
                    background-color: rgba(255, 0, 0, 0.07);
                }
            </style>
        </head>
        <body>
            <div id="slContainer">` +
      $('#listWindowTableContainer').html() +
      `</div>
        </body>
    </html>`
  );
}

function createInfoWindow() {
  let closeInfoHandler = function () {
    $('.rowSelected').removeClass('rowSelected');
  };
  // create info window
  infoWindow = new AMQWindow({
    title: 'Song Info',
    width: 450,
    height: 350,
    minWidth: 375,
    minHeight: 300,
    draggable: true,
    resizable: true,
    closeHandler: closeInfoHandler,
    zIndex: 1065,
    id: 'infoWindow',
  });

  infoWindow.addPanel({
    height: 1.0,
    width: 1.0,
    scrollable: {
      x: false,
      y: true,
    },
  });
}

function updateInfo(song) {
  clearInfo();
  let infoRow1 = $(`<div class="infoRow"></div>`);
  let infoRow2 = $(`<div class="infoRow"></div>`);
  let infoRow3 = $(`<div class="infoRow"></div>`);
  let infoRow4 = $(`<div class="infoRow"></div>`);
  let infoRow5 = $(`<div class="infoRow"></div>`);
  let infoRow6 = $(`<div class="infoRow"></div>`);
  let infoRow7 = $(`<div class="infoRow"></div>`);

  let guesses = song.players.filter((tmpPlayer) => tmpPlayer.correct === true);

  let songNameContainer = $(`<div id="songNameContainer"><h5>
        <b>Song Name</b> <i class="fa fa-files-o clickAble" id="songNameCopy"></i></h5><p>${escapeHtml(
          song.name
        )}</p></div>`);
  let artistContainer = $(`<div id="artistContainer"><h5>
        <b>Artist</b> <i class="fa fa-files-o clickAble" id="artistCopy"></i></h5><p>${escapeHtml(
          song.artist
        )}</p></div>`);
  let animeEnglishContainer = $(`<div id="animeEnglishContainer"><h5>
        <b>Anime English</b> <i class="fa fa-files-o clickAble" id="animeEnglishCopy"></i></h5><p>${escapeHtml(
          song.anime.english
        )}</p></div>`);
  let animeRomajiContainer = $(`<div id="animeRomajiContainer"><h5>
        <b>Anime Romaji</b> <i class="fa fa-files-o clickAble" id="animeRomajiCopy"></i></h5><p>${escapeHtml(
          song.anime.romaji
        )}</p></div>`);
  let altTitlesContainer = $(`<div id="altTitlesContainer"><h5>
        <b>All Working Titles</b></h5>${song.altAnswers
          .map((x) => `<p style="margin-bottom: 0;">` + escapeHtml(x) + `</p>`)
          .join('')}</div>`);
  let difficultyContainer = $(
    `<div id="difficultyContainer"><h5><b>Song Difficulty</b></h5><p>${escapeHtml(
      song.difficulty
    )}%</p></div>`
  );
  let typeContainer = $(
    `<div id="typeContainer"><h5><b>Type</b></h5><p>${escapeHtml(
      shortSongType(song.type)
    )}</p></div>`
  );
  let sampleContainer = $(
    `<div id="sampleContainer"><h5><b>Sample Point</b></h5><p>${formatSamplePoint(
      song.startSample,
      song.videoLength
    )}</p></div>`
  );
  let annIdContainer =
    $(`<div id="annIdContainer"><h5 style="margin-bottom: 0;"><b>ANN ID: </b>${parseInt(
      song.annId
    )} <i class="fa fa-files-o clickAble" id="annIdCopy"></i></h5>
            <a target="_blank" href="https://www.animenewsnetwork.com/encyclopedia/anime.php?id=${parseInt(
              song.annId
            )}">https://www.animenewsnetwork.com/encyclopedia/anime.php?id=${parseInt(
      song.annId
    )}</a>
        </div>`);
  let animeInfoLinksContainer = $(
    `<div id="animeInfoLinksContainer"><h5><b>MAL/Anilist/Kitsu IDs</b></h5><p style="margin-bottom: 0;">`
      .concat(
        Number.isInteger(song.siteIds.malId)
          ? `</p>MAL ID: <a target="_blank" href="https://myanimelist.net/anime/${song.siteIds.malId}">${song.siteIds.malId}</a><p style="margin-bottom: 0;"`
          : ``
      )
      .concat(
        Number.isInteger(song.siteIds.aniListId)
          ? `</p>Anilist ID: <a target="_blank" href="https://www.anilist.co/anime/${song.siteIds.aniListId}">${song.siteIds.aniListId}</a><p style="margin-bottom: 0;">`
          : ``
      )
      .concat(
        Number.isInteger(song.siteIds.kitsuId)
          ? `</p>Kitsu ID: <a target="_blank" href="https://kitsu.io/anime/${song.siteIds.kitsuId}">${song.siteIds.kitsuId}</a><p style="margin-bottom: 0;">`
          : ``
      )
      .concat(`</p>`)
  );
  let guessedContainer = $(`<div id="guessedContainer"></div>`).html(
    `<h5><b>Guessed<br>${guesses.length}/${song.activePlayers} (${parseFloat(
      ((guesses.length / song.activePlayers) * 100).toFixed(2)
    )}%)</b></h5>`
  );
  let fromListContainer = $(`<div id="fromListContainer"></div>`).html(
    `<h5><b>From Lists<br>${song.fromList.length}/${
      song.totalPlayers
    } (${parseFloat(
      ((song.fromList.length / song.totalPlayers) * 100).toFixed(2)
    )}%)</b></h5>`
  );
  let urlContainer = $(`<div id="urlContainer"><h5><b>URLs</b></h5></div>`);

  // row 1: song name, artist, type
  infoRow1.append(songNameContainer);
  infoRow1.append(artistContainer);
  infoRow1.append(typeContainer);

  // row 2: anime english, romaji, sample point
  infoRow2.append(animeEnglishContainer);
  infoRow2.append(animeRomajiContainer);
  infoRow2.append(sampleContainer);

  // row 3: all alt titles
  infoRow3.append(altTitlesContainer);
  infoRow3.append(difficultyContainer);

  // row 4: URLs
  infoRow4.append(urlContainer);

  // row 5: ANN ID info and ANN URL
  infoRow5.append(annIdContainer);

  // row 6: other anime info site links
  infoRow6.append(animeInfoLinksContainer);

  // row 7: guessed and rig lists
  infoRow7.append(guessedContainer);
  infoRow7.append(fromListContainer);

  let listContainer;

  if (song.fromList.length === 0) {
    guessedContainer.css('width', '98%');
    fromListContainer.hide();
    if (guesses.length > 1) {
      let guessedListLeft = $(`<ul id="guessedListLeft"></ul>`);
      let guessedListRight = $(`<ul id="guessedListRight"></ul>`);
      let i = 0;
      for (let guessed of guesses) {
        let closing_bracket = '';
        if (savedSettings.guessTime && guessed.guessTime) {
          closing_bracket = `, ${guessed.guessTime}ms`;
        }
        if (i++ % 2 === 0) {
          guessedListLeft.append(
            $(`<li>${guessed.name} (${guessed.score}${closing_bracket})</li>`)
          );
        } else {
          guessedListRight.append(
            $(`<li>${guessed.name} (${guessed.score}${closing_bracket})</li>`)
          );
        }
      }
      guessedContainer.append(guessedListLeft);
      guessedContainer.append(guessedListRight);
    } else {
      listContainer = $(`<ul id="guessedListContainer"></ul>`);
      for (let guessed of guesses) {
        let closing_bracket = '';
        if (savedSettings.guessTime && guessed.guessTime) {
          closing_bracket = `, ${guessed.guessTime}ms`;
        }
        listContainer.append(
          $(`<li>${guessed.name} (${guessed.score}${closing_bracket})</li>`)
        );
      }
      guessedContainer.append(listContainer);
    }
  } else {
    guessedContainer.css('width', '');
    listContainer = $(`<ul id="guessedListContainer"></ul>`);
    fromListContainer.show();
    for (let guessed of guesses) {
      let closing_bracket = '';
      if (savedSettings.guessTime && guessed.guessTime) {
        closing_bracket = `, ${guessed.guessTime}ms`;
      }
      listContainer.append(
        $(`<li>${guessed.name} (${guessed.score}${closing_bracket})</li>`)
      );
    }
    guessedContainer.append(listContainer);
  }
  let listStatus = {
    1: 'Watching',
    2: 'Completed',
    3: 'On-Hold',
    4: 'Dropped',
    5: 'Plan to Watch',
    6: 'Looted',
  };

  listContainer = $('<ul></ul>');
  for (let fromList of song.fromList) {
    let closing_bracket = '';
    if (fromList.score) {
      closing_bracket = `, ${fromList.score}`;
    }
    listContainer.append(
      $(
        `<li>${fromList.name} (${
          listStatus[fromList.listStatus]
        }${closing_bracket})</li>`
      )
    );
  }
  fromListContainer.append(listContainer);

  listContainer = $('<ul></ul>');
  for (let host in song.urls) {
    for (let resolution in song.urls[host]) {
      let url = song.urls[host][resolution];
      if (url) {
        let formattedUrl = videoResolver.formatUrl(url);
        let innerHTML = '';
        innerHTML += host === 'catbox' ? 'Catbox ' : 'OpeningsMoe ';
        innerHTML +=
          resolution === '0'
            ? 'MP3: '
            : resolution === '480'
            ? '480p: '
            : '720p: ';
        innerHTML += `<a href="${formattedUrl}" target="_blank">${formattedUrl}</a>`;
        listContainer.append($(`<li>${innerHTML}</li>`));
      }
    }
  }
  urlContainer.append(listContainer);

  infoWindow.panels[0].panel.append(infoRow1);
  infoWindow.panels[0].panel.append(infoRow2);
  infoWindow.panels[0].panel.append(infoRow3);
  infoWindow.panels[0].panel.append(infoRow4);
  infoWindow.panels[0].panel.append(infoRow5);
  infoWindow.panels[0].panel.append(infoRow6);
  infoWindow.panels[0].panel.append(infoRow7);

  $('#songNameCopy')
    .click(function () {
      $('#copyBox').val(song.name).select();
      document.execCommand('copy');
      $('#copyBox').val('').blur();
    })
    .attr('aria-label', 'Copy Song Name');

  $('#artistCopy')
    .click(function () {
      $('#copyBox').val(song.artist).select();
      document.execCommand('copy');
      $('#copyBox').val('').blur();
    })
    .attr('aria-label', 'Copy Artist');

  $('#animeEnglishCopy')
    .click(function () {
      $('#copyBox').val(song.anime.english).select();
      document.execCommand('copy');
      $('#copyBox').val('').blur();
    })
    .attr('aria-label', 'Copy English Anime Name');

  $('#animeRomajiCopy')
    .click(function () {
      $('#copyBox').val(song.anime.romaji).select();
      document.execCommand('copy');
      $('#copyBox').val('').blur();
    })
    .attr('aria-label', 'Copy Romaji Anime Name');

  $('#annIdCopy')
    .click(function () {
      $('#copyBox').val(song.annId).select();
      document.execCommand('copy');
      $('#copyBox').val('').blur();
    })
    .attr('aria-label', 'Copy ANN ID');
}

function clearInfo() {
  infoWindow.panels[0].clear();
}

function createSettingsWindow() {
  settingsWindow = new AMQWindow({
    width: 400,
    height: 320,
    title: 'Settings',
    draggable: true,
    zIndex: 1070,
  });
  settingsWindow.addPanel({
    width: 1.0,
    height: 130,
    id: 'slListSettings',
  });
  settingsWindow.addPanel({
    width: 1.0,
    height: 160,
    position: {
      x: 0,
      y: 135,
    },
    id: 'slTableSettings',
  });
  settingsWindow.addPanel({
    width: 1.0,
    height: 50,
    position: {
      x: 0,
      y: 300, // 125 + 120
    },
    id: 'slGuessTimeSettings',
  });

  settingsWindow.panels[0].panel
    .append(
      $(`<div class="slListDisplaySettings"></div>`)
        .append(
          $(
            `<span style="text-align: center;display: block;"><b>List Settings</b></span>`
          )
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slAutoClear' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      savedSettings.autoClearList = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slAutoClear'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append(
              $('<label>Auto Clear List</label>').attr('aria-label', 'Automatically clears the list on quiz start, quiz end or when leaving the lobby')
            )
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slAutoScroll' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      savedSettings.autoScroll = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slAutoScroll'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append(
              $('<label>Auto Scroll</label>').attr('aria-label', 'Automatically scrolls to the bottom of the list on each new entry added')
            )
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slCorrectGuesses' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.correctGuess').removeClass('guessHidden');
                        $('.incorrectGuess').removeClass('guessHidden');
                      } else {
                        $('.correctGuess').addClass('guessHidden');
                        $('.incorrectGuess').addClass('guessHidden');
                      }
                      savedSettings.showCorrect = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slCorrectGuesses'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append(
              $('<label>Show Correct</label>').attr('aria-label', 'Enable or disable the green or red tint for correct or incorrect guesses')
            )
        )
    )

    .append(
      $(`<div id="slAnimeTitleSettings"></div>`)
        .append(
          $(
            `<span style="text-align: center;display: block;"><b>Anime Titles</b></span>`
          )
        )
        .append(
          $(`<select id="slAnimeTitleSelect"></select>`)
            .append($(`<option value="english">English</option>`))
            .append($(`<option value="romaji" selected>Romaji</option>`))
            .change(function () {
              if ($('#slShowAnime').prop('checked')) {
                if ($(this).val() === 'romaji') {
                  $('.animeNameRomaji').show();
                  $('.animeNameEnglish').hide();
                }
                if ($(this).val() === 'english') {
                  $('.animeNameRomaji').hide();
                  $('.animeNameEnglish').show();
                }
              } else {
                $('.animeNameRomaji').hide();
                $('.animeNameEnglish').hide();
              }
              savedSettings.animeTitles = $(this).val();
              saveSettings();
            })
        )
    )

    .append(
      $(`<div id="slListStyleSettings"></div>`)
        .append(
          $(
            `<span style="text-align: center;display: block;"><b>List Style</b></span>`
          )
        )
        .append(
          $(`<select id="slListStyleSelect"></select>`)
            .append($(`<option value="compact">Compact</option>`))
            .append($(`<option value="standard" selected>Standard</option>`))
            .change(function () {
              applyListStyle();
              savedSettings.listStyle = $(this).val();
              saveSettings();
            })
        )
    );

  settingsWindow.panels[1].panel
    .append(
      $(
        `<span style="width: 100%; text-align: center;display: block;"><b>Table Display Settings</b></span>`
      )
    )
    .append(
      $(`<div class="slTableSettingsContainer"></div>`)
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowSongNumber' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.songNumber').show();
                      } else {
                        $('.songNumber').hide();
                      }
                      savedSettings.songNumber = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowSongNumber'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Song Number</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowSongName' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.songName').show();
                      } else {
                        $('.songName').hide();
                      }
                      savedSettings.songName = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowSongName'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Song Name</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowArtist' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.songArtist').show();
                      } else {
                        $('.songArtist').hide();
                      }
                      savedSettings.artist = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowArtist'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Artist</label>'))
        )
    )
    .append(
      $(`<div class="slTableSettingsContainer"></div>`)
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowAnime' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        if ($('#slAnimeTitleSelect').val() === 'romaji') {
                          $('.animeNameEnglish').hide();
                          $('.animeNameRomaji').show();
                        }
                        if ($('#slAnimeTitleSelect').val() === 'english') {
                          $('.animeNameEnglish').show();
                          $('.animeNameRomaji').hide();
                        }
                      } else {
                        $('.animeNameEnglish').hide();
                        $('.animeNameRomaji').hide();
                      }
                      savedSettings.anime = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowAnime'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Anime</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowAnnId' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.annId').show();
                      } else {
                        $('.annId').hide();
                      }
                      savedSettings.annId = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowAnnId'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>ANN ID</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowType' type='checkbox'>")
                    .prop('checked', true)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.songType').show();
                      } else {
                        $('.songType').hide();
                      }
                      savedSettings.type = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowType'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Type</label>'))
        )
    )
    .append(
      $(`<div class="slTableSettingsContainer"></div>`)
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowSelfAnswer' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.selfAnswer').show();
                      } else {
                        $('.selfAnswer').hide();
                      }
                      savedSettings.answers = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowSelfAnswer'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Answer</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowGuesses' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.guessesCounter').show();
                      } else {
                        $('.guessesCounter').hide();
                      }
                      savedSettings.guesses = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowGuesses'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Guesses</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowSamplePoint' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.samplePoint').show();
                      } else {
                        $('.samplePoint').hide();
                      }
                      savedSettings.samplePoint = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowSamplePoint'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Sample Point</label>'))
        )
        .append(
          $(`<div class="slCheckbox"></div>`)
            .append(
              $(`<div class="customCheckbox"></div>`)
                .append(
                  $("<input id='slShowDifficulty' type='checkbox'>")
                    .prop('checked', false)
                    .click(function () {
                      if ($(this).prop('checked')) {
                        $('.difficulty').show();
                      } else {
                        $('.difficulty').hide();
                      }
                      savedSettings.difficulty = $(this).prop('checked');
                      saveSettings();
                    })
                )
                .append(
                  $(
                    "<label for='slShowDifficulty'><i class='fa fa-check' aria-hidden='true'></i></label>"
                  )
                )
            )
            .append($('<label>Difficulty</label>'))
        )
    );

  settingsWindow.panels[2].panel
    .append(
      $(
        `<span style="width: 100%; text-align: center;display: block;"><b>Guess Time Display Settings</b></span>`
      )
    )
    .append(
      $(`<div class="slGuessTimeSettingsContainer"></div>`).append(
        $(`<div class="slCheckbox"></div>`)
          .append(
            $(`<div class="customCheckbox"></div>`)
              .append(
                $("<input id='slShowGuessTime' type='checkbox'>")
                  .prop('checked', true)
                  .click(function () {
                    savedSettings.guessTime = $(this).prop('checked');
                    saveSettings();
                  })
              )
              .append(
                $(
                  "<label for='slShowGuessTime'><i class='fa fa-check' aria-hidden='true'></i></label>"
                )
              )
          )
          .append($('<label>Guess Time</label>'))
      )
    );
}

// save settings to local storage
function saveSettings() {
  localStorage.setItem('songListSettings', JSON.stringify(savedSettings));
}

// load settings from local storage
function loadSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem('songListSettings'));
    if (stored && typeof stored === 'object') {
      for (const key of Object.keys(savedSettings)) {
        if (typeof stored[key] === typeof savedSettings[key]) savedSettings[key] = stored[key];
      }
    }
  } catch {
    // An unreadable legacy preferences entry can use the built-in defaults.
  }
  updateSettings();
}

// update settings after loading
function updateSettings() {
  $('#slAutoClear').prop('checked', savedSettings.autoClearList);
  $('#slAutoScroll').prop('checked', savedSettings.autoScroll);
  $('#slCorrectGuesses').prop('checked', savedSettings.showCorrect);
  $('#slAnimeTitleSelect').val(
    savedSettings.animeTitles === undefined
      ? 'romaji'
      : savedSettings.animeTitles
  );
  $('#slListStyleSelect').val(
    savedSettings.listStyle === undefined ? 'standard' : savedSettings.listStyle
  );
  $('#slShowSongNumber').prop('checked', savedSettings.songNumber);
  $('#slShowSongName').prop('checked', savedSettings.songName);
  $('#slShowArtist').prop('checked', savedSettings.artist);
  $('#slShowAnime').prop('checked', savedSettings.anime);
  $('#slShowAnnId').prop('checked', savedSettings.annId);
  $('#slShowType').prop('checked', savedSettings.type);
  $('#slShowSelfAnswer').prop('checked', savedSettings.answers);
  $('#slShowGuesses').prop('checked', savedSettings.guesses);
  $('#slShowSamplePoint').prop('checked', savedSettings.samplePoint);
  $('#slShowDifficulty').prop('checked', savedSettings.difficulty);
  $('#slShowGuessTime').prop('checked', savedSettings.guessTime);
}

function applyListStyle() {
  $('#listWindowTable').removeClass('compact');
  $('#listWindowTable').removeClass('standard');
  $('#listWindowTable').addClass($('#slListStyleSelect').val());
}

function autoScrollList() {
  if ($('#slAutoScroll').prop('checked')) {
    $('#listWindowTableContainer').scrollTop(
      $('#listWindowTableContainer').get(0).scrollHeight
    );
  }
}

function setup() {
  // reset song list for the new round
  let quizReadyListener = new Listener('quiz ready', (data) => {
    if ($('#slAutoClear').prop('checked')) {
      createNewTable();
    }
  });

  // get song data on answer reveal
  let answerResultsListener = new Listener('answer results', (result) => {
    setTimeout(() => {
      let newSong = {
        gameMode: quiz.gameMode,
        name: result.songInfo.songName,
        artist: result.songInfo.artist,
        anime: result.songInfo.animeNames,
        annId: result.songInfo.annId,
        songNumber: parseInt($('#qpCurrentSongCount').text()),
        activePlayers: Object.values(quiz.players).filter(
          (player) => player.avatarSlot._disabled === false
        ).length,
        totalPlayers: Object.values(quiz.players).length,
        type:
          result.songInfo.type === 3
            ? 'Insert Song'
            : result.songInfo.type === 2
            ? 'Ending ' + result.songInfo.typeNumber
            : 'Opening ' + result.songInfo.typeNumber,
        urls: result.songInfo.videoTargetMap,
        siteIds: result.songInfo.siteIds,
        difficulty:
          typeof result.songInfo.animeDifficulty === 'string'
            ? 'Unrated'
            : result.songInfo.animeDifficulty.toFixed(1),
        animeType: result.songInfo.animeType,
        animeScore: result.songInfo.animeScore,
        vintage: result.songInfo.vintage,
        tags: result.songInfo.animeTags,
        genre: result.songInfo.animeGenre,
        altAnswers: [
          ...new Set(
            result.songInfo.altAnimeNames.concat(
              result.songInfo.altAnimeNamesAnswers
            )
          ),
        ],
        startSample: quizVideoController.getCurrentVideoStartPoint?.() ??
          quizVideoController.moePlayers?.[quizVideoController.currentMoePlayerId]?.startPoint,
        videoLength: quizVideoController.getCurrentVideoLength?.() ??
          quizVideoController.moePlayers?.[quizVideoController.currentMoePlayerId]?.$player[0].duration,
        players: Object.values(result.players)
          .sort((a, b) => {
            if (a.answerNumber !== undefined) {
              return a.answerNumber - b.answerNumber;
            }
            let p1name = quiz.players[a.gamePlayerId]._name;
            let p2name = quiz.players[b.gamePlayerId]._name;
            return p1name.localeCompare(p2name);
          })
          .map((tmpPlayer) => {
            let tmpObj = {
              name: quiz.players[tmpPlayer.gamePlayerId]._name,
              score: tmpPlayer.score,
              correctGuesses:
                quiz.gameMode !== 'Standard' && quiz.gameMode !== 'Ranked'
                  ? tmpPlayer.correctGuesses
                  : tmpPlayer.score,
              correct: tmpPlayer.correct,
              answer:
                quiz.players[
                  tmpPlayer.gamePlayerId
                ].avatarSlot.$answerContainerText.text(),
              guessTime:
                playerTimes.get(tmpPlayer.gamePlayerId),
              active:
                !quiz.players[tmpPlayer.gamePlayerId].avatarSlot._disabled,
              position: tmpPlayer.position,
              positionSlot: tmpPlayer.positionSlot,
            };
            return tmpObj;
          }),
        fromList: Object.values(result.players)
          .filter(
            (tmpPlayer) =>
              tmpPlayer.listStatus !== undefined &&
              tmpPlayer.listStatus !== false &&
              tmpPlayer.listStatus !== 0 &&
              tmpPlayer.listStatus !== null
          )
          .sort((a, b) => {
            let p1name = quiz.players[a.gamePlayerId]._name;
            let p2name = quiz.players[b.gamePlayerId]._name;
            return p1name.localeCompare(p2name);
          })
          .map((tmpPlayer) => {
            let tmpObj = {
              name: quiz.players[tmpPlayer.gamePlayerId]._name,
              listStatus: tmpPlayer.listStatus,
              score:
                tmpPlayer.showScore !== 0 && tmpPlayer.showScore !== null
                  ? tmpPlayer.showScore
                  : null,
            };
            return tmpObj;
          }),
      };
      let findPlayer = Object.values(quiz.players).find((tmpPlayer) => {
        return (
          tmpPlayer._name === selfName &&
          tmpPlayer.avatarSlot._disabled === false
        );
      });
      if (findPlayer !== undefined) {
        let ownResult = Object.values(result.players).find((tmpPlayer) => {
          return findPlayer.gamePlayerId === tmpPlayer.gamePlayerId;
        });
        newSong.correct = ownResult?.correct;
        newSong.selfAnswer =
          quiz.players[
            findPlayer.gamePlayerId
          ].avatarSlot.$answerContainerText.text();
      }
      if (quiz.gameMode === 'Nexus') {
        newSong.correct = result.players[0].correct;
        newSong.selfAnswer =
          quiz.avatarSlotMap[1].avatarSlot.$answerContainerText.text();
      }
      addTableEntry(newSong);
      autoScrollList();
      exportData.push(newSong);
      document.dispatchEvent(new CustomEvent("amh-song-recorded", {
        detail: { quizId: quiz.quizDescription?.quizId, song: newSong }
      }));
    }, 0);
  });

  // reset songs on returning to lobby
  let quizOverListener = new Listener('quiz over', (roomSettings) => {
    if ($('#slAutoClear').prop('checked')) {
      createNewTable();
    }
  });

  // triggers when loading rooms in the lobby, this is to detect when a player leaves the lobby to reset the song list table
  let quizLeaveListener = new Listener('New Rooms', (rooms) => {
    if ($('#slAutoClear').prop('checked')) {
      createNewTable();
    }
  });

  quizReadyListener.bindListener();
  answerResultsListener.bindListener();
  quizOverListener.bindListener();
  quizLeaveListener.bindListener();

  createSettingsWindow();
  loadSettings();
  createInfoWindow();
  createListWindow();

  // lowers the z-index when a modal window is shown so it doesn't overlap
  $('.modal').on('show.bs.modal', () => {
    listWindow.setZIndex(1030);
    infoWindow.setZIndex(1035);
    settingsWindow.setZIndex(1040);
  });

  $('.modal').on('hidden.bs.modal', () => {
    listWindow.setZIndex(1060);
    infoWindow.setZIndex(1065);
    settingsWindow.setZIndex(1070);
  });

  // lowers the z-index when hovering over a label
  $('.slCheckbox label').hover(
    () => {
      listWindow.setZIndex(1030);
      infoWindow.setZIndex(1035);
      settingsWindow.setZIndex(1040);
    },
    () => {
      listWindow.setZIndex(1060);
      infoWindow.setZIndex(1065);
      settingsWindow.setZIndex(1070);
    }
  );

  const styles = document.createElement('style');
  styles.textContent = `
        #listWindowTableContainer {
            padding: 15px;
        }
        #slAnimeTitleSelect {
            color: black;
            font-weight: normal;
            width: 75%;
            margin-top: 5px;
            border: 1px;
            margin-right: 1px;
        }
        #listWindowOptions {
            border-bottom: 1px solid #6d6d6d;
        }
        #slListSettings {
            padding-left: 10px;
            padding-top: 5px;
        }
        #slAnimeTitleSettings {
            text-align: center;
            font-weight: bold;
        }
        .slTableSettingsContainer {
            padding-left: 10px;
            width: 33%;
            float: left;
        }
        .slGuessTimeSettingsContainer {
            padding-left: 10px;
            width: 33%;
            float: left;
        }
        .songListOptionsButton {
            float: right;
            margin-top: 15px;
            margin-right: 10px;
            padding: 6px 8px;
        }
        .slListDisplaySettings {
            width: 33%;
            float: left;
        }
        #slAnimeTitleSettings {
            width: 33%;
            float: left;
        }
        #slListStyleSelect {
            width: 75%;
            margin-top: 5px;
            color: black;
            border: 1px;
            margin-right: 1px;
        }
        #slListStyleSettings {
            width: 33%;
            float: left;
            text-align: center;
        }
        #slSearch {
            width: 200px;
            color: black;
            margin: 15px 15px 0px 15px;
            height: 35px;
            border-radius: 4px;
            border: 0;
            text-overflow: ellipsis;
            padding: 5px;
            float: left;
        }
        .slCorrectFilter {
            width: 80px;
            float: left;
            margin-top: 4px;
        }
        .slFilterContainer {
            padding-top: 4px;
            padding-bottom: 4px;
        }
        .rowFiltered {
            display: none !important;
        }
        .standard .songData {
            height: 50px;
        }
        .songData > td {
            vertical-align: middle;
            border: 1px solid black;
            text-align: center;
        }
        .songData.guessHidden {
            background-color: rgba(0, 0, 0, 0);
        }
        .songData.hover {
            box-shadow: 0px 0px 10px cyan;
        }
        .songData.rowSelected {
            box-shadow: 0px 0px 10px lime;
        }
        .correctGuess {
            background-color: rgba(0, 200, 0, 0.07);
        }
        .incorrectGuess {
            background-color: rgba(255, 0, 0, 0.07);
        }
        .standard .songNumber {
            min-width: 60px;
        }
        .standard .songName {
            min-width: 85px;
        }
        .standard .songType {
            min-width: 80px;
        }
        .standard .annId {
            min-width: 60px;
        }
        .standard .guessesCounter {
            min-width: 80px;
        }
        .standard .samplePoint {
            min-width: 75px;
        }
        .standard .header {
            height: 30px;
        }
        .compact .header {
            height: 20px;
        }
        .compact .songData {
            height: 20px;
        }
        .compact .songData > td {
            vertical-align: middle;
            border: 1px solid black;
            text-align: center;
            text-overflow: ellipsis;
            overflow: hidden;
            padding: 0px 5px;
            white-space: nowrap;
            font-size: 14px;
            line-height: 1;
        }
        .compact .songNumber {
            max-width: 35px;
        }
        .compact .songName {
            max-width: 85px;
        }
        .compact .songArtist {
            max-width: 85px;
        }
        .compact .animeNameEnglish {
            max-width: 85px;
        }
        .compact .animeNameRomaji {
            max-width: 85px;
        }
        .compact .annId {
            max-width: 65px;
        }
        .compact .songType {
            max-width: 85px;
        }
        .compact .selfAnswer {
            max-width: 85px;
        }
        .compact .guessesCounter {
            max-width: 75px;
        }
        .compact .samplePoint {
            max-width: 80px;
        }
        .header > td {
            border: 1px solid black;
            text-align: center;
            vertical-align: middle;
        }
        .compact .header > td {
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
        }
        .infoRow {
            width: 98%;
            height: auto;
            text-align: center;
            clear: both;
        }
        .infoRow > div {
            margin: 1%;
            text-align: center;
            float: left;
        }
        #songNameContainer {
            width: 38%;
            overflow-wrap: break-word;
        }
        #artistContainer {
            width: 38%;
            overflow-wrap: break-word;
        }
        #typeContainer {
            width: 18%;
        }
        #animeEnglishContainer {
            width: 38%;
            overflow-wrap: break-word;
        }
        #animeRomajiContainer {
            width: 38%;
            overflow-wrap: break-word;
        }
        #sampleContainer {
            width: 18%;
        }
        #altTitlesContainer {
            width: 78%;
            overflow-wrap: break-word;
        }
        #difficultyContainer {
            width: 18%;
        }
        #urlContainer {
            width: 100%;
        }
        #annIdContainer {
            width: 100%;
        }
        #animeInfoLinksContainer {
            width: 100%;
        }
        #guessedListLeft {
            width: 50%;
            float: left;
        }
        #guessedListRight {
            width: 50%;
            float: right;
        }
        #guessedContainer {
            width: 48%;
            float: left;
        }
        #fromListContainer {
            width: 48%;
            float: right;
        }
        .fromListHidden {
            width: 100%;
        }
        #qpSongListButton {
            width: 30px;
            height: 100%;
            margin-right: 5px;
        }
        .slCheckboxContainer {
            width: 130px;
            float: right;
            user-select: none;
        }
        .slCheckbox {
            display: flex;
            margin: 5px;
        }
        .slCheckbox > label {
            font-weight: normal;
            margin-left: 5px;
        }
        .slFilterContainer > .customCheckbox {
            float: left;
        }
    `;
  document.head.append(styles);

  // Open the song list with pause/break key
  $(document.documentElement).keydown(function (event) {
    if (event.which === 19) {
      if (listWindow.isVisible()) {
        $('.rowSelected').removeClass('rowSelected');
        listWindow.close();
        infoWindow.close();
        settingsWindow.close();
      } else {
        listWindow.open();
        autoScrollList();
      }
    }
  });
}

setup();

    }

    function setupSongHistory() {
        const tracked = new WeakSet();
        const markers = "#songHistoryWindow,#songHistoryInfoWindow,#listWindowOptions,#slListSettings,#infoWindow";
        function center(win, native) {
            const rect = win.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const dx = (window.innerWidth - rect.width) / 2 - rect.left;
            const dy = (window.innerHeight - rect.height) / 2 - rect.top;
            const css = getComputedStyle(win);
            if (native) {
                // AMQ drags using translation; its saved position has already been applied.
                const matrix = css.transform === "none" ? new DOMMatrix() : new DOMMatrix(css.transform);
                win.style.transform = `translate(${matrix.e + dx}px, ${matrix.f + dy}px)`;
            } else {
                // The Song List companion uses jQuery UI's left/top coordinates.
                win.style.left = ((parseFloat(css.left) || 0) + dx) + "px";
                win.style.top = ((parseFloat(css.top) || 0) + dy) + "px";
            }
        }
        function watch(win, native) {
            if (tracked.has(win)) return;
            tracked.add(win);
            win.classList.add("amh-history-window");
            if (win.id === "songHistoryInfoWindow") bindSongInfoScroll(win);
            let shown = false;
            function check() {
                const visible = !!win.getClientRects().length;
                if (visible && !shown) {
                    if (win.id === "songHistoryInfoWindow") {
                        if (!win.querySelector(".amh-song-fields")) arrangeSongInfo(win);
                        updateHistoryTypes(win);
                    }
                    center(win, native);
                }
                shown = visible;
            }
            new MutationObserver(check).observe(win, {attributes:true, attributeFilter:["class","style","hidden"]});
            check();
        }
        function discover() {
            for (const marker of document.querySelectorAll(markers)) {
                const native = marker.matches("#songHistoryWindow,#songHistoryInfoWindow");
                const win = native ? marker : marker.closest(".customWindow");
                if (win) watch(win, native);
            }
            bindCustomLists(byId("elCustomListQuickAssignContainer"));
            const win = byId("songHistoryWindow");
            if (win) { bindHistory(win); startSongCapture(); embedSongList(win); }

        }
        discover();
        const historySurface = ".amh-history-window,.amh-history-menu,.amh-list-picker,#elCustomListQuickAssignContainer,.swal2-container,.context-menu-list,#context-menu-layer";
        let startedInHistory = false;
        document.addEventListener("pointerdown",event=>{
            startedInHistory = !!event.target.closest?.(historySurface);
        },true);
        document.addEventListener("click",event=>{
            if (typeof songHistoryWindow === "undefined" || !songHistoryWindow.displayed ||
                (event.detail && startedInHistory) || event.target.closest?.(historySurface)) return;
            songHistoryWindow.hide();
        },true);
        if (window.jQuery) window.jQuery(document).on("contextmenu:visible", "#songHistoryWindow .shAddCustomListButton", function () {
            queueMicrotask(() => window.jQuery(this).data("contextMenu")?.$menu?.addClass("amh-history-menu"));
        });
        const relevant = markers + ",#qpSongListButton,#listWindowBody,#elCustomListQuickAssignContainer";
        new MutationObserver(records => {
            for (const record of records) {
                if (!record.addedNodes.length || record.target.closest?.("#qpAnswerInputContainer")) continue;
                for (const node of record.addedNodes) {
                    if (node.nodeType === 1 && (node.matches(relevant) || (node.childElementCount && node.querySelector(relevant)))) {
                        discover();
                        return;
                    }
                }
            }
        }).observe(byId("gameContainer") || document.body, {childList:true, subtree:true});
        window.addEventListener("resize", () => {
            for (const win of document.querySelectorAll(".amh-history-window")) {
                if (win.getClientRects().length) center(win, !win.classList.contains("customWindow"));
            }
        });
    }

    function historyScreenshotButton(getTable, getTitle) {
    return historyPngButton("Save as screenshot",getTitle,title => {
        const table = getTable();
        const rows = table ? [...table.querySelectorAll("tr.shRow,tr.songData")].filter(row => row.getClientRects().length) : [];
        return rows.length ? renderHistoryScreenshot(table,rows,title) : null;
    });
}

function historyPngButton(caption, getTitle, makeCanvas) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "amh-screenshot";
    button.textContent = caption;
    button.setAttribute("aria-live", "polite");
    let resetTimer, busy = false;
    button.addEventListener("click", async event => {
        event.stopPropagation();
        if (busy) return;
        busy = true;
        clearTimeout(resetTimer);
        try {
            const title = getTitle();
            const png = Promise.resolve(makeCanvas(title)).then(canvas => {
                if (!canvas) throw new Error("No matching songs");
                return new Promise((resolve,reject) => canvas.toBlob(blob =>
                    blob ? resolve(blob) : reject(new Error("PNG encoding failed")), "image/png"));
            });
            // Request clipboard access during the button gesture, while the PNG is encoding.
            let copied = Promise.resolve(false);
            if (navigator.clipboard?.write && typeof ClipboardItem === "function") {
                try {
                    copied = navigator.clipboard.write([new ClipboardItem({"image/png": png})]).then(() => true, () => false);
                } catch { /* The PNG can still be downloaded. */ }
            }
            const url = URL.createObjectURL(await png);
            const link = document.createElement("a");
            link.href = url;
            link.download = "amq-" + (title.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 80) || "song-history") + ".png";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            button.textContent = await copied ? "Saved and copied" : "Saved · clipboard unavailable";
        } catch (error) {
            button.textContent = error.message === "No matching songs" ? error.message : "Couldn’t save screenshot";
        } finally {
            busy = false;
            resetTimer = setTimeout(() => {button.textContent = caption;}, 3500);
        }
    });
    return button;
}

function renderHistoryScreenshot(table, rows, title) {
    // Read the rendered columns and rows, including matches beyond the scrolled viewport.
    const header = table.rows[0];
    const columns = [...rows[0].cells].filter(cell => cell.getClientRects().length && !cell.classList.contains("amh-add-cell"));
    if (!columns.length) throw new Error("No visible columns");
    const widths = columns.map(cell => Math.max(62, Math.min(265, Math.round(cell.getBoundingClientRect().width))));
    const values = [header,...rows].map(row => columns.map(column => {
        const cell = row.cells[column.cellIndex];
        const type = cell?.closest("[data-amh-type]") || cell?.querySelector("[data-amh-type]");
        return type?.dataset.amhType || cell?.innerText || cell?.textContent || "";
    }));
    return drawHistoryGrid(getComputedStyle(table), title, widths, values, rows.map(row=>getComputedStyle(row).backgroundColor));
}

function renderErigs(win,title) {
    const history = songHistoryWindow;
    const activeId = typeof quiz !== "undefined" ? quiz.quizDescription?.quizId : null;
    const current = history.currentGameTab?.table?.rows || [];
    const games = Object.values(history.gamesTab?.gameMap || {}).sort((a,b) => b.startTime - a.startTime);
    const values = [["Game","#","Anime","Song","Artist","Your answer","Guesses"]];
    function addRows(name,rows) {
        for (const row of rows) {
            const song = row.exportJsonObject;
            if (!song?.correctGuess || Number(song.correctCount)!==1 || Number(song.wrongCount)!==7) continue;
            values.push([name,song.songNumber,row.animeName,row.songName,row.artist,row.$headerAnswer?.text() || song.answer || "", "1/8"]);
        }
    }
    if (activeId == null || !history.gamesTab?.gameMap?.[activeId]) addRows("Current game",current);
    for (const game of games) {
        const isActive = activeId != null && String(game.quizId) === String(activeId);
        const loaded = !game.songLoad && !game.$songContainer?.[0]?.classList.contains("hide");
        const rows = loaded ? game.songTable?.rows || [] : [];
        if (!rows.length && !isActive) continue;
        const gameLabel = game.$body?.[0]?.querySelector(".shGameTitleInner")?.cloneNode(true);
        gameLabel?.querySelectorAll("button,i,.shGameDownloadIcon,.shGameSettingIcon").forEach(node => node.remove());
        const name = gameLabel?.textContent.trim() || game.startTime?.format?.("YYYY-MM-DD HH:mm") || String(game.quizId);
        addRows(name,rows);
        if (isActive && current.length) {
            // The live and archived tables can contain different objects for the same round.
            const archived = new Set(rows.map(row => Number(row.exportJsonObject?.songNumber)));
            addRows(name,current.filter(row => !archived.has(Number(row.exportJsonObject?.songNumber))));
        }
    }
    const palette = getComputedStyle(win);
    const fills = Array(values.length - 1).fill(palette.getPropertyValue("--history-correct-row").trim());
    return drawHistoryGrid(palette,title,[200,54,215,195,160,215,72],values,fills);
}

function drawHistoryGrid(palette, title, widths, values, fills) {
    const token = name => palette.getPropertyValue("--" + name).trim();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const font = "14px " + token("font");
    const width = widths.reduce((sum, value) => sum + value, 0);
    function wrap(value, limit) {
        const lines = [];
        let line = "";
        for (const word of value.trim().split(/\s+/)) {
            const next = line ? line + " " + word : word;
            if (ctx.measureText(next).width <= limit) { line = next; continue; }
            if (line) lines.push(line);
            line = "";
            for (const char of word) {
                if (line && ctx.measureText(line + char).width > limit) { lines.push(line); line = ""; }
                line += char;
            }
        }
        lines.push(line);
        return lines;
    }
    const grid = values.map((row,index) => {
        ctx.font = index ? font : "bold " + font;
        const lines = row.map((value,i) => wrap(String(value), widths[i] - 16));
        return {lines, height:Math.max(...lines.map(list => list.length)) * 19 + 12,
            fill:index ? fills[index-1] || token("surface") : token("paper")};
    });
    ctx.font = "bold " + font;
    const titleLines = wrap(title, width - 16);
    const titleHeight = titleLines.length * 19 + 14;
    const height = grid.reduce((sum, row) => sum + row.height, titleHeight);
    const scale = Math.min(1.5, 16000 / height, Math.sqrt(16000000 / (height * width)));
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    ctx.scale(scale, scale);
    ctx.fillStyle = token("surface");
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = token("accent");
    ctx.fillRect(0, 0, width, titleHeight);
    ctx.fillStyle = token("on-accent");
    ctx.font = "bold " + font;
    ctx.textBaseline = "top";
    titleLines.forEach((line, i) => ctx.fillText(line, 8, 7 + i * 19));
    let y = titleHeight;
    for (const [index, row] of grid.entries()) {
        ctx.fillStyle = row.fill;
        ctx.fillRect(0, y, width, row.height);
        ctx.font = index ? font : "bold " + font;
        ctx.fillStyle = token("ink");
        let x = 0;
        row.lines.forEach((lines, i) => {
            lines.forEach((line, j) => ctx.fillText(line, x + 8, y + 6 + j * 19));
            x += widths[i];
        });
        y += row.height;
        ctx.fillStyle = token("line");
        ctx.fillRect(0, y - 1, width, 1);
    }
    return canvas;
}


    function bindHistory(win) {
        const tabs = win.querySelector(".tabContainer");
        const tableBox = win.querySelector("#shSongTableContainer");
        if (!tabs || !tableBox || win.dataset.amhHistory) return;
        win.dataset.amhHistory = "true";
        const searchTab = win.querySelector("#shSearchTab");
        const search = win.querySelector("#shSearchInput");
        if (search && searchTab) {
            search.type = "search";
            search.placeholder = "Search songs";
            search.setAttribute("aria-label", "Search songs");
            searchTab.classList.add("open");
            searchTab.addEventListener("click", event => {
                event.stopPropagation();
                if (event.target !== search) search.focus();
            }, true);
            // AMQ normally listens for keyup. Also handle paste and the search field's clear button.
            search.addEventListener("input", () => window.jQuery(search).trigger("keyup"));
        }
        const toolbar = document.createElement("div");
        toolbar.className = "amh-history-tools";
        toolbar.innerHTML = '<label>Results <select aria-label="Filter song results"><option value="all">All songs</option><option value="correct">Correct</option><option value="wrong">Incorrect</option></select></label><button type="button">Export JSON</button>';
        tabs.after(toolbar);
        const filter = toolbar.querySelector("select");
        const exports = toolbar.querySelector("button");
        const screenshot = historyScreenshotButton(() => tableBox.querySelector("table.shSongTable"),
            () => tabs.querySelector(".selected")?.textContent.trim() || "Song History");
        exports.after(screenshot);
        const erigs = historyPngButton("Copy erigs", () => "Erigs" + (typeof selfName === "string" ? " — " + selfName : ""),
            title => renderErigs(win,title));
        toolbar.append(erigs);
        const rowModels = new WeakMap();
        const recordings = new WeakMap();
        const gamesByRow = new WeakMap();
        const nativeHistory = typeof songHistoryWindow !== "undefined" ? songHistoryWindow : null;
        if (typeof nativeHistory?.addNewSong === "function") {
            const addNewSong = nativeHistory.addNewSong;
            nativeHistory.addNewSong = function (song, game) {
                const result = addNewSong.apply(this, arguments);
                const row = this.currentGameTab?.table?.rows.at(-1);
                // AMQ moves these same row objects into Last Game when the quiz ends.
                if (row && game) gamesByRow.set(row, this.gamesTab?.gameMap?.[game.quizId] ?? game);
                return result;
            };
        }
        function mapRows() {
            if (typeof songHistoryWindow === "undefined") return;
            const history = songHistoryWindow;
            const lists = typeof customListHandler !== "undefined" ? Array.from(customListHandler.customListMap.values()) : [];
            const tables = [history.currentGameTab?.table, history.lastGameTab?.table,
                ...Object.values(history.gamesTab?.gameMap || {}).map(game => game.songTable)];
            for (const table of tables) {
                if (!table || !tableBox.contains(table.$table?.[0])) continue;
                for (const row of table.rows) {
                    rowModels.set(row.$body[0], row);
                    const add = row.$body[0].querySelector(".shAddCustomListButton");
                    if (add) {
                        const saved = row.annSongId != null && lists.some(list => list.gotSongEntry(row.annSongId));
                        add.toggleAttribute("data-amh-saved", saved);
                        add.setAttribute("aria-label", saved ? "Song in custom lists. Manage lists" : "Add to custom list");
                    }
                    const short = row.$body[0].querySelector("[data-amh-type]")?.dataset.amhType;
                    if (short && row.columnValues.type && !row.columnValues.type.split(" ").includes(short)) {
                        row.columnValues.type += " " + short;
                        row.updateActive(table.searchQuery, table.activeColumns);
                    }
                }
            }
        }
        // Current and archived native rows are distinct objects even within the same quiz.
        document.addEventListener("amh-song-recorded", event => {
            if (typeof songHistoryWindow === "undefined") return;
            const {song, quizId} = event.detail;
            const current = songHistoryWindow.currentGameTab?.table;
            const archive = songHistoryWindow.gamesTab?.gameMap[quizId]?.songTable;
            for (const table of [current, archive]) {
                const row = table?.rows.findLast(r => Number(r.columnValues.number) === song.songNumber &&
                    r.songInfo.songName === song.name && r.songInfo.artist === song.artist);
                if (row) recordings.set(row, song);
            }
        });
        function activeRows() {
            return [...tableBox.querySelectorAll("tr.shRow")].filter(row => !row.closest(".hide,[hidden]") && !row.hasAttribute("data-amh-excluded"));
        }
        exports.addEventListener("click", () => {
            mapRows();
            const rows = activeRows().map(node => rowModels.get(node)).filter(row => row?.exportJsonObject);
            if (!rows.length) return;
            const game = gamesByRow.get(rows[0]);
            const roomName = game?.roomNameKey != null && typeof localizationHandler !== "undefined"
                ? localizationHandler.translate(game.roomNameKey)
                : game?.roomName ?? tabs.querySelector(".tab.selected")?.textContent.trim() ?? "Song History";
            let startTime = game?.startTime;
            if (typeof startTime === "string" && typeof moment === "function") startTime = moment.utc(startTime).local();
            const payload = {roomName, startTime:startTime?.toString() ?? "", songs:rows.map(row => row.exportJsonObject)};
            const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], {type:"application/json"}));
            const link = document.createElement("a");
            link.href = url;
            link.download = "amq-song-history-" + new Date().toISOString().slice(0,10) + ".json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
        tableBox.addEventListener("click", event => {
            if (event.target.closest("a,.shAddCustomListButton")) return;
            const row = event.target.closest("tr.shRow");
            if (!row) return;
            mapRows();
            const info = byId("songHistoryInfoWindow");
            if (info) arrangeSongInfo(info, recordings.get(rowModels.get(row)));
        });
        function refresh() {
            for (const row of tableBox.querySelectorAll("tr.shRow")) {
                row.toggleAttribute("data-amh-excluded", filter.value !== "all" && !row.classList.contains(filter.value + "Guess"));
                const add = row.querySelector(".shAddCustomListButton");
                if (add && !add.closest(".amh-add-cell")) {
                    const cell = row.insertCell();
                    cell.className = "amh-add-cell";
                    cell.append(add);
                    add.setAttribute("role","button");
                    add.tabIndex = 0;
                    add.setAttribute("aria-label","Add to custom list");
                    const head = row.closest("table")?.rows[0];
                    if (head && head !== row && !head.querySelector(".amh-add-head")) {
                        const th = document.createElement("th");
                        th.scope = "col";
                        th.className = "amh-add-head";
                        th.setAttribute("aria-label","Add to custom list");
                        head.append(th);
                    }
                }
            }
            updateHistoryTypes(win);
            mapRows();
            prepareHistoryOptions(win);
            const optionsOpen = byId("shOptionsTab")?.classList.contains("selected");
            const pastGames = byId("shHistoryTab")?.classList.contains("selected");
            exports.hidden = pastGames;
            erigs.hidden = !pastGames;
            screenshot.hidden = pastGames;
            screenshot.disabled = !activeRows().length;
            if (pastGames) {
                for (const table of tableBox.querySelectorAll("table.shSongTable")) {
                    const game = table.closest(".shGameContainer") || table.closest(".shGameContainerOuter");
                    const title = game?.querySelector(".shGameTitleInner");
                    if (!title) continue;
                    let button = title.querySelector(".amh-screenshot");
                    if (!button) {
                        button = historyScreenshotButton(() => game.querySelector("table.shSongTable"), () => {
                            const label = title.cloneNode(true);
                            label.querySelectorAll("button,i,.shGameDownloadIcon,.shGameSettingIcon").forEach(el => el.remove());
                            return label.textContent.trim() || "Past game";
                        });
                        title.append(button);
                    }
                    button.disabled = ![...table.querySelectorAll("tr.shRow")].some(row => row.getClientRects().length);
                }
            }
            toolbar.hidden = optionsOpen || win.classList.contains("amh-session-active");
            exports.disabled = !activeRows().length;
        }
        let frame = 0;
        function schedule() {
            if (!frame) frame = requestAnimationFrame(() => {frame = 0; refresh();});
        }
        new MutationObserver(schedule).observe(win, {subtree:true, childList:true, attributes:true,
            attributeFilter:["class","data-i18ndata","aria-valuenow"]});
        document.addEventListener("amh-list-membership", mapRows);
        filter.addEventListener("change", refresh);
        win.addEventListener("keydown", event => {
            if (event.target.matches(".shAddCustomListButton") && ["Enter"," "].includes(event.key)) {
                event.preventDefault();
                event.target.click();
            }
        });
        refresh();
    }

    function updateHistoryTypes(root) {
        for (const cell of root.querySelectorAll("tr.shRow .shRowType,#shiType,.songData .songType")) {
            const target = cell.querySelector("[data-i18ndata]") || cell;
            let key, number;
            try {
                const data = JSON.parse(target.dataset.i18ndata || "{}");
                key = data.name?.split(".").pop();
                number = data.number;
            } catch {}
            const label = target.textContent.trim().match(/^(Opening|Ending|Insert(?: Song)?)\s*(\d*)$/i);
            key ||= label?.[1].toLowerCase();
            const short = {opening:"OP",ending:"ED",insert:"IN","insert song":"IN"}[key];
            if (short) {
                const value = short + (short === "IN" ? "" : number || label?.[2] || "");
                // Keep AMQ's localized value and search data available to the game.
                if (target.dataset.amhType !== value) target.dataset.amhType = value;
            } else target.removeAttribute("data-amh-type");
        }
    }

    function prepareHistoryOptions(win) {
        if (!window.jQuery) return;
        for (const [id,label] of [["shOptionShowName","Show names"],["shOptionAnimeList","Anime link"]]) {
            const input = win.querySelector("#" + id);
            if (!input) continue;
            const $input = window.jQuery(input);
            const slider = $input.data("slider") || $input.data("bootstrapSlider");
            if (!slider?.options.ticks?.length) continue;
            let select = byId("amh-" + id);
            if (!select) {
                select = document.createElement("select");
                select.id = "amh-" + id;
                select.setAttribute("aria-label",label);
                slider.sliderElem.classList.add("amh-history-slider");
                input.after(select);
                select.addEventListener("change", () => {
                    slider.setValue(Number(select.value));
                    $input.trigger("slideStop");
                });
            }
            syncChoice(select, slider);
        }
    }

    function bindSongInfoScroll(win) {
        const content = win.querySelector(".floatingWindowContent");
        if (!content) return;
        content.id ||= "amh-song-info-content";
        content.tabIndex = 0;
        content.setAttribute("role","region");
        content.setAttribute("aria-label","Song details");
        const refreshTrack = bindPermanentScroll(win, () => content, () => "Scroll song details", "amh-song-info-scroll");
        new MutationObserver(refreshTrack).observe(content, {subtree:true, childList:true, characterData:true,
            attributes:true, attributeFilter:["class","hidden"]});
        win.querySelector(".floatingWindowHeader")?.addEventListener("wheel", event => {
            if (event.ctrlKey || !event.deltaY || content.scrollHeight <= content.clientHeight) return;
            event.preventDefault();
            const step = event.deltaMode === 2 ? content.clientHeight : event.deltaMode === 1 ? 16 : 1;
            content.scrollTop += event.deltaY * step;
        }, {passive:false});
    }

    function arrangeSongInfo(win, recording) {
        const content = win.querySelector(".floatingWindowContent");
        if (!content) return;
        content.scrollTop = 0;
        if (!content.querySelector(".amh-song-fields")) {
            for (const [title, ids] of [
                ["Track", ["shiName","shiType","shiArtist","shiComposer","shiArranger","shiSamplePoint","shiDifficulty"]],
                ["Anime", ["shiAnimeEnglishTitle","shiAnimeRomajiTitle","shiAllWorkingTitles","shiAnimeType","shiSeasonInfo","shiVintage","shiAnimeRating","shiAnimePopularityRank","shiGenre","shiTags"]],
                ["Links", ["shiVideo","shiAnnId","shiMal"]],
                ["Round", ["shiGuessesStatLine","shiPlayerListsStatLine"]]
            ]) {
                const fields = new Set(ids.map(id => win.querySelector("#" + id)?.closest(".shiEntry")).filter(Boolean));
                if (!fields.size) continue;
                const section = document.createElement("section");
                section.className = "amh-song-fields";
                const heading = document.createElement("h4");
                heading.textContent = title;
                section.append(heading, ...fields);
                content.append(section);
            }
        }
        updateHistoryTypes(win);
        content.querySelector(".amh-player-answers")?.remove();
        if (!recording?.players?.length) return;
        const panel = document.createElement("section");
        panel.className = "amh-player-answers";
        panel.innerHTML = '<h4>Player answers</h4><table><thead><tr><th>Player</th><th>Answer</th><th>Guess time</th></tr></thead><tbody></tbody></table>';
        for (const player of recording.players) {
            const row = panel.querySelector("tbody").insertRow();
            for (const value of [player.name, player.answer || "—", player.guessTime == null ? "—" : player.guessTime + " ms"]) row.insertCell().textContent = value;
        }
        content.append(panel);
    }

    function embedSongList(win) {
        const body = byId("listWindowBody");
        const shell = body?.closest(".customWindow");
        const tabs = win.querySelector(".tabContainer");
        if (!shell || !tabs || tabs.querySelector(".amh-session-tab")) return;
        const origin = body.parentNode;
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "tab amh-session-tab";
        tab.textContent = "Session list";
        tabs.insertBefore(tab, byId("shOptionsTab"));
        const pane = document.createElement("div");
        pane.className = "amh-session-pane";
        const exportButton = body.querySelector("#slExport");
        exportButton?.after(historyScreenshotButton(() => body.querySelector("#listWindowTable"), () => "Session list"));
        pane.hidden = true;
        win.querySelector(".floatingWindowContent").append(pane);
        let lastTab;
        function leave() {
            if (body.parentNode !== pane) return;
            origin.append(body);
            win.classList.remove("amh-session-active");
            pane.hidden = true;
            tab.classList.remove("selected");
            if (lastTab) lastTab.classList.add("selected");
        }
        tab.addEventListener("click", () => {
            if (!pane.hidden) return;
            if (shell.getClientRects().length) shell.querySelector(".close")?.click();
            lastTab = tabs.querySelector(".selected");
            lastTab?.classList.remove("selected");
            tab.classList.add("selected");
            pane.append(body);
            pane.hidden = false;
            win.classList.add("amh-session-active");
        });
        tabs.addEventListener("click", event => {
            if (event.target.closest(".tab:not(.amh-session-tab):not(#shSearchTab)")) leave();
        }, true);
        new MutationObserver(() => {
            if (!pane.hidden && (!win.getClientRects().length || shell.getClientRects().length)) leave();
        }).observe(win, {attributes:true, attributeFilter:["style","class"]});
        new MutationObserver(() => { if (shell.getClientRects().length) leave(); }).observe(shell,{attributes:true,attributeFilter:["style","class"]});
    }

    function bindMovableDialog(modal) {
        const dialog = modal?.querySelector(".modal-dialog");
        const header = dialog?.querySelector(".modal-header");
        if (!header || header.classList.contains("amh-drag-handle")) return;
        window.jQuery(modal).on("show.bs.modal", bindTitleDrag(dialog, header, modal));
    }

    function bindTitleDrag(dialog, header, viewport, canDrag = () => true, markHandle = true, signal, getOrigin) {
        if (markHandle) header.classList.add("amh-drag-handle");
        let x = 0, y = 0, drag = null;
        function move(dx, dy) {
            if (getOrigin) {
                const origin=getOrigin();
                const left=Math.max(0,Math.min(origin.left+dx,viewport.clientWidth-dialog.offsetWidth));
                const top=Math.max(0,Math.min(origin.top+dy,viewport.clientHeight-dialog.offsetHeight));
                x=left-origin.left; y=top-origin.top;
                dialog.style.left=left+"px"; dialog.style.top=top+"px";
                return;
            }
            if (dialog.dataset.dragOrigin==="bottom-right") {
                const roomX=Math.max(0,viewport.clientWidth-dialog.offsetWidth);
                const roomY=Math.max(0,viewport.clientHeight-dialog.offsetHeight);
                const inset=8;
                x=Math.max(inset-roomX,Math.min(inset,dx));
                y=Math.max(inset-roomY,Math.min(inset,dy));
                dialog.style.right=(inset-x)+"px";
                dialog.style.bottom=(inset-y)+"px";
                return;
            }
            const limitX = Math.max(0, (viewport.clientWidth - dialog.offsetWidth) / 2);
            const limitY = Math.max(0, (viewport.clientHeight - dialog.offsetHeight) / 2);
            x = Math.max(-limitX, Math.min(limitX, dx));
            y = Math.max(-limitY, Math.min(limitY, dy));
            dialog.style.setProperty("left", `calc(50% + ${x}px)`, "important");
            dialog.style.setProperty("top", `calc(50% + ${y}px)`, "important");
        }
        function endDrag() {
            if (!drag) return;
            const {id} = drag;
            drag = null;
            if (header.isConnected && header.hasPointerCapture(id)) header.releasePointerCapture(id);
        }
        function reset() {
            endDrag();
            x = y = 0;
            dialog.style.removeProperty("left");
            dialog.style.removeProperty("top");
            if (getOrigin && dialog.offsetWidth) move(0,0);
            if (dialog.dataset.dragOrigin==="bottom-right") {
                dialog.style.removeProperty("bottom");
                dialog.style.removeProperty("right");
            }
        }
        header.addEventListener("pointerdown", event => {
            if (!event.isPrimary || event.button !== 0 || !canDrag() ||
                event.target.closest("button,.close,input,select,a,[role=button],.tabContainer,#cqsCreatorButtonContainer,#cqsCloseButton,#qcInfoIcon")) return;
            if (!header.isConnected) return;
            // A popup can close or lose its pointer while a drag is starting.
            try { header.setPointerCapture(event.pointerId); }
            catch (error) {
                if (error.name === "InvalidStateError" || error.name === "NotFoundError") return;
                throw error;
            }
            if (!header.hasPointerCapture(event.pointerId)) return;
            drag = {id:event.pointerId, left:event.clientX - x, top:event.clientY - y};
            event.preventDefault();
        }, {signal});
        header.addEventListener("pointermove", event => {
            if (drag?.id !== event.pointerId) return;
            if (!event.buttons || !canDrag()) {endDrag();return;}
            move(event.clientX - drag.left, event.clientY - drag.top);
        }, {signal});
        for (const type of ["pointerup","pointercancel","lostpointercapture"]) header.addEventListener(type, event => {
            if (drag?.id === event.pointerId) endDrag();
        }, {signal});
        window.addEventListener("blur", endDrag, {signal});
        const clampPosition = () => {if ((x || y || getOrigin) && dialog.offsetWidth) move(x,y);};
        window.addEventListener("resize", clampPosition, {signal});
        const observer = new ResizeObserver(clampPosition);
        observer.observe(dialog);
        signal?.addEventListener("abort", () => {
            endDrag();
            observer.disconnect();
            if (markHandle) header.classList.remove("amh-drag-handle");
        }, {once:true});
        return reset;
    }

    // Refresh from AMQ's list objects. The native controller still owns popup dismissal,
// item creation, the selected anime/song and all changes sent to the game.
function bindCustomLists(popup) {
    const nativeContent = popup?.querySelector(".elClQaContentContainer");
    if (!nativeContent || popup.classList.contains("amh-list-picker")) return;
    popup.classList.add("amh-list-picker");
    popup.querySelector(".elClQaHeader .close")?.setAttribute("aria-label", "Close custom lists");
    const resetPosition = bindTitleDrag(popup, popup.querySelector(".elClQaHeader"), document.documentElement);
    const tools = document.createElement("div");
    tools.className = "amh-list-tools";
    tools.innerHTML = `<label>Sort <select aria-label="Sort lists"><option value="manual">My order</option><option value="asc">A–Z</option><option value="desc">Z–A</option></select></label>
        <button type="button" aria-pressed="false">Reorder</button>`;
    const sort = tools.querySelector("select");
    const reorder = tools.querySelector("button");
    const scroll = document.createElement("div");
    scroll.className = "amh-list-scroll";
    scroll.innerHTML = `<table aria-label="Custom lists"><thead>
        <tr><th scope="col">List name</th><th scope="col">Type</th><th scope="col">In list</th></tr>
        <tr><td><input type="search" aria-label="Filter by list name" placeholder="Search lists"></td>
        <td><select aria-label="Filter by list type"><option value="">All types</option><option value="mixed">Anime &amp; Songs</option><option value="anime">Anime only</option></select></td>
        <td><select aria-label="Filter by added status"><option value="">All</option><option value="added">Added</option><option value="absent">Not added</option></select></td>
        </tr>
        </thead><tbody></tbody></table>`;
    nativeContent.before(tools, scroll);
    const search = scroll.querySelector("input");
    const [type, membership] = scroll.querySelectorAll("select");
    const tbody = scroll.querySelector("tbody");
    const modeBar = popup.querySelector(".elClQaFooterTypeContainer");
    if (modeBar) {
        const label = document.createElement("span");
        label.className = "amh-create-type";
        label.textContent = "New list type";
        modeBar.prepend(label);
        const create = popup.querySelector(".elClQaFooterCreateButton");
        if (create) {
            const footer = document.createElement("div");
            footer.className = "amh-list-footer";
            modeBar.before(footer);
            footer.append(modeBar, create);
            create.textContent = "Create new list";
            if (!create.matches("button")) {
                create.setAttribute("role", "button");
                create.tabIndex = 0;
                create.addEventListener("keydown", event => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        create.click();
                    }
                });
            }
        }
    }
    const controller = () => typeof customListHandler === "undefined" ? null : customListHandler.quickAssignController;
    const storageKey = () => "amh.customLists.order." + (typeof selfName === "string" ? selfName : "");
    const observed = new WeakSet();
    let order = [], wasOpen = false, frame = 0;
    let reordering = false, drag = null, scrollFrame = 0;
    function setReordering(active) {
        finishDrag();
        reordering = active;
        sort.disabled = active;
        if (active) sort.value = "manual";
        reorder.textContent = active ? "Done" : "Reorder";
        reorder.setAttribute("aria-pressed", String(active));
        scroll.classList.toggle("amh-reordering", active);
    }
    reorder.addEventListener("click", () => {setReordering(!reordering); render();});
    function schedule() {
        if (!frame) frame = requestAnimationFrame(() => {
            frame = 0;
            render();
            document.dispatchEvent(new Event("amh-list-membership"));
        });
    }
    const counterChanges = new MutationObserver(schedule);
    function render() {
        const qa = controller();
        if (typeof customListHandler === "undefined") return;
        const lists = customListHandler.sortedLists;
        for (const list of lists) {
            const counter = list.$entries?.[0];
            if (counter && !observed.has(counter)) {
                counterChanges.observe(counter, {attributes:true, attributeFilter:["data-i18ndata"],childList:true,subtree:true,characterData:true});
                observed.add(counter);
            }
        }
        if (!qa?.open) {wasOpen = false; finishDrag(); return;}
        if (!wasOpen) {
            wasOpen = true;
            resetPosition();
            setReordering(false);
            qa.$animeAndSongButton.trigger("click");
            search.value = type.value = membership.value = "";
            sort.value = "manual";
            scroll.scrollTop = 0;
            try {
                const saved = JSON.parse(localStorage.getItem(storageKey()));
                order = Array.isArray(saved) ? saved.map(String) : [];
            } catch {order = [];}
        }
        const byKey = new Map(lists.map(list => [String(list.customListId),list]));
        order = [...new Set([...order.filter(key => byKey.has(key)), ...byKey.keys()])];
        const song = qa.currentAnnSongId;
        const isSong = song != null;
        const added = list => isSong ? list.gotSongEntry(song) : list.gotAnimeEntry(qa.currentAnnId);
        const q = search.value.trim().toLocaleLowerCase();
        const visible = order.map(key => byKey.get(key)).filter(list => (!q || list.name.toLocaleLowerCase().includes(q)) &&
            (!type.value || list.onlyAnime === (type.value === "anime")) &&
            (!membership.value || added(list) === (membership.value === "added")));
        if (sort.value !== "manual") visible.sort((a,b) => a.name.localeCompare(b.name) * (sort.value === "asc" ? 1 : -1));

        const focus = tbody.contains(document.activeElement) ? document.activeElement : null;
        const restoreKey = focus?.closest("tr")?.dataset.key;
        const fragment = document.createDocumentFragment();
        visible.forEach(list => {
            const key = String(list.customListId);
            const tr = document.createElement("tr");
            tr.dataset.key = key;
            if (reordering) {
                tr.tabIndex = 0;
                tr.setAttribute("aria-keyshortcuts","ArrowUp ArrowDown");
            }
            tr.insertCell().textContent = list.name;
            tr.insertCell().textContent = list.onlyAnime ? "Anime only" : "Anime & Songs";
            const action = document.createElement("button");
            action.type = "button";
            action.dataset.action = "membership";
            action.textContent = added(list) ? "Added" : "Add";
            action.setAttribute("aria-pressed",String(added(list)));
            action.setAttribute("aria-label",(added(list) ? "Remove from " : "Add to ") + list.name);
            action.disabled = reordering || (isSong && list.onlyAnime);
            if (isSong && list.onlyAnime) action.textContent = "Anime only";
            tr.insertCell().append(action);
            fragment.append(tr);
        });
        tbody.replaceChildren(fragment);
        if (!visible.length) {
            const message = tbody.insertRow().insertCell();
            message.colSpan = 3;
            message.textContent = lists.length ? "No matching lists" : "No custom lists yet";
        }
        if (focus) {
            const row = Array.from(tbody.rows).find(r => r.dataset.key === restoreKey);
            if (reordering && row) row.focus({preventScroll:true});
            else (row?.querySelector(`button[data-action="${focus.dataset.action}"]:not(:disabled)`) || row?.querySelector("button:not(:disabled)") || search).focus({preventScroll:true});
        }
    }
    tbody.addEventListener("click", event => {
        const button = event.target.closest("button");
        const qa = controller();
        if (!button || button.disabled || !qa?.open) return;
        const key = button.closest("tr").dataset.key;
        const list = customListHandler.sortedLists.find(item => String(item.customListId) === key);
        if (!list) return;
        const song = qa.currentAnnSongId, anime = qa.currentAnnId;
        if (song != null && !list.onlyAnime) {
            if (list.gotSongEntry(song)) list.removeSongEntry(song);
            else list.addSongEntry(song);
        } else if (song == null && anime != null) {
            if (list.gotAnimeEntry(anime)) list.removeAnimeEntry(anime);
            else list.addAnimeEntry(anime);
        }
        document.dispatchEvent(new Event("amh-list-membership"));
        render();
    });
    // Move among the visible keys, preserving the positions of filtered-out lists.
    function moveList(key, target, after) {
        const keys = Array.from(tbody.rows, row => row.dataset.key);
        if (key === target || !keys.includes(key) || !keys.includes(target)) return;
        const visibleKeys = new Set(keys);
        keys.splice(keys.indexOf(key), 1);
        keys.splice(keys.indexOf(target) + Number(after), 0, key);
        let index = 0;
        order = order.map(id => visibleKeys.has(id) ? keys[index++] : id);
        try {localStorage.setItem(storageKey(), JSON.stringify(order));} catch {}
        render();
    }
    function finishDrag() {
        if (!drag) return;
        cancelAnimationFrame(scrollFrame);
        const {id} = drag;
        drag = null;
        if (tbody.hasPointerCapture(id)) tbody.releasePointerCapture(id);
        tbody.querySelectorAll("[data-drop],.amh-dragged").forEach(row => {
            row.removeAttribute("data-drop");
            row.classList.remove("amh-dragged");
        });
    }
    function markDrop() {
        const rect = scroll.getBoundingClientRect();
        const top = scroll.querySelector("thead").getBoundingClientRect().bottom;
        const inside = drag.x >= rect.left && drag.x <= rect.right && drag.y >= top && drag.y <= rect.bottom;
        const over = inside && Array.from(tbody.rows).find(row => {
            const box = row.getBoundingClientRect();
            return drag.y >= box.top && drag.y < box.bottom;
        });
        if (drag.over && drag.over !== over) drag.over.removeAttribute("data-drop");
        drag.over = over || null;
        if (over && over.dataset.key !== drag.key) {
            const box = over.getBoundingClientRect();
            drag.after = drag.y >= box.top + box.height / 2;
            over.dataset.drop = drag.after ? "after" : "before";
        }
        return inside ? Math.max(0, 24 - (rect.bottom - drag.y)) - Math.max(0, 24 - (drag.y - top)) : 0;
    }
    function autoScroll() {
        if (!drag) return;
        const speed = markDrop();
        if (speed) scroll.scrollTop += speed / 2;
        scrollFrame = requestAnimationFrame(autoScroll);
    }
    tbody.addEventListener("pointerdown", event => {
        const row = event.target.closest("tr[data-key]");
        if (!reordering || !row || !event.isPrimary || event.button !== 0) return;
        row.focus({preventScroll:true});
        drag = {id:event.pointerId, key:row.dataset.key, x:event.clientX, y:event.clientY};
        tbody.setPointerCapture(event.pointerId);
        row.classList.add("amh-dragged");
        autoScroll();
        event.preventDefault();
    });
    tbody.addEventListener("pointermove", event => {
        if (drag?.id === event.pointerId) {drag.x = event.clientX; drag.y = event.clientY;}
    });
    tbody.addEventListener("pointerup", event => {
        if (drag?.id !== event.pointerId) return;
        drag.x = event.clientX; drag.y = event.clientY;
        markDrop();
        const {key, over, after} = drag;
        finishDrag();
        if (over) moveList(key, over.dataset.key, after);
    });
    tbody.addEventListener("lostpointercapture",finishDrag);
    tbody.addEventListener("pointercancel",finishDrag);
    tbody.addEventListener("keydown", event => {
        if (!reordering) return;
        if (event.key === "Escape") {setReordering(false); render(); reorder.focus(); return;}
        const row = event.target.closest("tr[data-key]");
        if (!row || !["ArrowUp","ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        const down = event.key === "ArrowDown";
        const neighbor = down ? row.nextElementSibling : row.previousElementSibling;
        if (neighbor) moveList(row.dataset.key, neighbor.dataset.key, down);
    });
    search.addEventListener("input",render);
    for (const select of [type,membership,sort]) select.addEventListener("change",render);
    new MutationObserver(schedule).observe(popup, {attributes:true,attributeFilter:["class"]});
    new MutationObserver(schedule).observe(nativeContent, {childList:true,subtree:true});
    const library = byId("elCustomListEntryContainer");
    if (library) new MutationObserver(schedule).observe(library, {childList:true,subtree:true});
    render();
}


        let currentChatDock = null;
    const systemNotices=[];
    let systemUnread=false;
    function syncChatDock(enabled) {
        const source = byId("chatContainer");
        const bar = enabled && socialTab.chatBar;
        if (currentChatDock && (!enabled || currentChatDock.source !== source || currentChatDock.bar !== bar)) {
            currentChatDock.restore();
            currentChatDock = null;
        }
        if (!currentChatDock && bar && source?.querySelector("#activeChatScrollContainer")) {
            currentChatDock = makeChatDock(source, bar);
        }
    }

    function makeChatDock(source, bar) {
        const strip = source.querySelector("#activeChatScrollContainer");
        const scroller = source.querySelector("#activeChatContainer");
        const marker = document.createComment("AMQ private chat bar");
        const listeners = new AbortController();
        const options = {signal:listeners.signal};
        const floats = new Map();
        const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
        const dock = {width:368, height:300};
        let topLayer = 2;
        let gesture = null;
        source.before(marker);
        document.body.append(source);
        source.classList.add("amh-chat-dock");

        function button(label, cls, visibleText) {
            const element = document.createElement("button");
            element.type = "button";
            element.className = cls;
            element.setAttribute("aria-label", label);
            element.title = label;
            if (visibleText) element.textContent = visibleText;
            return element;
        }
        const toggle = button("Retract chats", "amh-chat-retract");
        toggle.setAttribute("aria-controls", scroller.id);
        source.append(toggle);
        let retracted = localStorage.getItem("amh-private-chat-retracted") === "1";
        let leftEdge = 0, rightEdge = innerWidth;
        let systemBox=null;
        function mountSystem() {
            if (systemBox) return systemBox;
            const box=document.createElement("div");
            box.className="chatBox amh-system-chat";
            box.innerHTML='<div class="chatBoxContainer"><div class="chatTopBar"><p>System</p><button class="amh-system-close" type="button" aria-label="Close notifications">×</button></div><div class="chatContent" role="log" aria-label="System notifications"></div></div><div class="chatBoxFooter"><h4>System</h4></div>';
            const pane=box.firstElementChild, tab=box.lastElementChild;
            tab.onclick=()=>{
                const opened=pane.classList.toggle("open");
                if (opened) {
                    systemUnread=false;tab.firstChild.classList.remove("chatHighlight");selectDocked(pane);
                    const content=pane.querySelector(".chatContent");content.scrollTop=content.scrollHeight;
                }
            };
            box.querySelector(".amh-system-close").onclick=()=>{systemNotices.length=0;systemUnread=false;systemBox=null;box.remove();};
            systemBox=box;strip.append(box);
            return box;
        }
        function drawNotice(notice) {
            const box=mountSystem(),log=box.querySelector(".chatContent"),entry=document.createElement("article");
            const title=document.createElement("strong"),body=document.createElement("p");
            title.textContent=notice.title;body.textContent=notice.body;entry.append(title,body);log.append(entry);
            if (log.children.length>100) log.firstElementChild.remove();
            box.querySelector(".chatBoxFooter h4").classList.toggle("chatHighlight",systemUnread);
        }
        let restoreNotices=()=>{};
        if (typeof popoutMessages!=="undefined" && typeof popoutMessages.displayStandardMessage==="function") {
            const previous=popoutMessages.displayStandardMessage;
            function readNotice(part) {
                const html=typeof part==="string" ? part : localizationHandler.translate(part.key,part.data,true);
                const parsed=document.createElement("template");parsed.innerHTML=html;
                if (parsed.content.querySelector("a,button,input,img")) return null;
                return parsed.content.textContent.trim();
            }
            function receive(header,message) {
                const title=readNotice(header),body=readNotice(message);
                if (!title || !body) return previous.apply(this,arguments);
                const log=systemBox?.querySelector(".chatContent");
                const reading=log?.offsetHeight && !document.hidden && log.scrollTop+log.clientHeight>=log.scrollHeight-2;
                if (!reading) systemUnread=true;
                systemNotices.push({title,body});if(systemNotices.length>100) systemNotices.shift();
                drawNotice(systemNotices.at(-1));
                if (reading) log.scrollTop=log.scrollHeight;
            }
            popoutMessages.displayStandardMessage=receive;
            restoreNotices=()=>{if(popoutMessages.displayStandardMessage===receive) popoutMessages.displayStandardMessage=previous;};
            systemNotices.forEach(drawNotice);
        }
        function showUnread() {
            const count = strip.querySelectorAll(".chatBoxFooter:has(.chatHighlight)").length;
            toggle.textContent = retracted ? (count ? "◀ " + count : "◀") : "▶";
            toggle.classList.toggle("amh-unread", count > 0 && retracted);
            toggle.setAttribute("aria-expanded", String(!retracted));
            toggle.setAttribute("aria-label", (retracted ? "Show chats" : "Retract chats") +
                (count ? ", " + count + " unread" : ""));
            toggle.removeAttribute("title");
            source.classList.toggle("amh-retracted", retracted);
            for (const tab of strip.querySelectorAll(".chatBoxFooter")) {
                const name = tab.querySelector("h4")?.textContent.trim() || "Chat";
                tab.setAttribute("aria-label", name + (tab.querySelector(".chatHighlight") ? ", unread" : ""));
                tab.tabIndex = retracted ? -1 : 0;
            }
        }
        toggle.onclick = () => {
            retracted = !retracted;
            localStorage.setItem("amh-private-chat-retracted", retracted ? "1" : "0");
            showUnread();
            fitDock();
        };
        function anchorPane() {
            const pane = strip.querySelector(".chatBoxContainer.open:not(.amh-chat-float)");
            if (!pane || retracted) return;
            const x = pane.closest(".chatBox").getBoundingClientRect().left;
            pane.style.setProperty("--chat-anchor", clamp(x, leftEdge, rightEdge - pane.offsetWidth) + "px");
        }
        const dockEdges=".amh-lobby-nav,.amh-joined-sidebar,.amh-lobby-nav #roomBrowserHostButton,#amh-play-details,#gameChatContainer,.amh-chat-divider";
        function fitDock() {
            leftEdge = 0;
            rightEdge = innerWidth;
            for (const el of document.querySelectorAll(dockEdges)) {
                if (el.id==="gameChatContainer" && el.closest(".amh-game-chat-floating")) continue;
                const r = el.getBoundingClientRect();
                if (!r.width || !r.height || r.width >= innerWidth - 1 || r.bottom < innerHeight - 60) continue;
                if (el.matches("#gameChatContainer,.amh-chat-divider")) rightEdge = Math.min(rightEdge, r.left);
                else leftEdge = Math.max(leftEdge, r.right);
            }
            source.style.setProperty("--dock-left", leftEdge + "px");
            source.style.setProperty("--dock-right", (innerWidth - rightEdge) + "px");
            source.style.setProperty("--chat-width", Math.min(dock.width, Math.max(1, rightEdge - leftEdge)) + "px");
            source.style.setProperty("--chat-height", Math.min(dock.height, Math.max(80, innerHeight - 44)) + "px");
            anchorPane();
        }
        function fitFloat(pane, rect) {
            rect.width = clamp(rect.width, Math.min(220, innerWidth - 8), innerWidth - 8);
            rect.height = clamp(rect.height, Math.min(150, innerHeight - 8), innerHeight - 8);
            rect.left = clamp(rect.left, 4, innerWidth - rect.width - 4);
            rect.top = clamp(rect.top, 4, innerHeight - rect.height - 4);
            for (const key of ["left", "top", "width", "height"]) pane.style.setProperty("--chat-" + key, rect[key] + "px");
        }
        function selectDocked(pane) {
            strip.querySelectorAll(".chatBoxContainer.open:not(.amh-chat-float)").forEach(other => {
                if (other !== pane) other.classList.remove("open");
            });
        }
        function raise(pane) {
            if (floats.has(pane)) pane.style.setProperty("--chat-z", ++topLayer);
        }
        function setFloat(pane, floating) {
            const control = pane.querySelector(".amh-chat-pop");
            if (floating) {
                const box = pane.getBoundingClientRect();
                const rect = {left:box.left - 22, top:box.top - 24, width:box.width, height:box.height};
                floats.set(pane, rect);
                pane.classList.add("amh-chat-float");
                fitFloat(pane, rect);
                raise(pane);
            } else {
                floats.delete(pane);
                pane.classList.remove("amh-chat-float");
                for (const key of ["left","top","width","height","z"]) pane.style.removeProperty("--chat-" + key);
                selectDocked(pane);
            }
            control.textContent = floating ? "Dock" : "Pop out";
            control.setAttribute("aria-label", floating ? "Dock conversation" : "Pop out conversation");
            control.title = control.getAttribute("aria-label");
        }
        function enhance(box) {
            const pane = box.querySelector(".chatBoxContainer");
            const header = pane?.querySelector(".chatTopBar");
            if (!header || header.querySelector(".amh-chat-pop")) return;
            const pop = button("Pop out conversation", "amh-chat-pop", "Pop out");
            header.append(pop);
            pane.append(button("Resize conversation", "amh-chat-resize"));
            const tab = box.querySelector(".chatBoxFooter");
            const close = header.querySelector(".glyphicon-remove,.amh-system-close");
            if (tab && close) {
                const minimize = button("Minimize conversation","amh-chat-minimize");
                const closeControl = Array.from(header.children).find(child=>child.contains(close));
                closeControl.before(minimize);
                minimize.addEventListener("click",()=>{
                    if (pane.classList.contains("open")) tab.click();
                    (retracted ? toggle : tab).focus({preventScroll:true});
                },options);
            }
            if (tab && !tab.matches("button,a[href]")) {
                tab.tabIndex = 0;
                tab.setAttribute("role", "button");
            }
            box.querySelectorAll(".chatTopBar .glyphicon").forEach(icon => {
                if (icon.classList.contains("glyphicon-remove")) icon.setAttribute("aria-label", "Close conversation");
            });
        }
        function syncBoxes(records = []) {
            for (const pane of floats.keys()) if (!strip.contains(pane)) floats.delete(pane);
            for (const box of strip.querySelectorAll(".chatBox")) enhance(box);
            // Newly opened native conversations take the dock's one reading pane.
            const opened = records.filter(r => r.type === "attributes" && r.target.matches(".chatBoxContainer.open")
                && !r.oldValue?.split(/\s+/).includes("open")).map(r => r.target);
            const last = opened.filter(p => !floats.has(p)).at(-1) ||
                [...strip.querySelectorAll(".chatBoxContainer.open:not(.amh-chat-float)")].at(-1);
            if (last) selectDocked(last);
            for (const box of strip.querySelectorAll(".chatBox")) {
                const tab = box.querySelector(".chatBoxFooter");
                if (tab) tab.setAttribute("aria-expanded", String(!!box.querySelector(".chatBoxContainer.open")));
            }
            showUnread();
            fitDock();
        }
        const changes = new MutationObserver(records => {
            const relevant = records.filter(r => r.target === strip || (r.type === "attributes" && r.target.matches(".chatBoxContainer")));
            if (relevant.length) syncBoxes(relevant);
            else if (records.some(r => r.target.closest(".chatBoxFooter"))) showUnread();
        });
        changes.observe(strip, {childList:true, subtree:true, attributes:true, attributeFilter:["class"], attributeOldValue:true});
        syncBoxes();
        fitDock();
        source.addEventListener("click", event => {
            const pop = event.target.closest(".amh-chat-pop");
            if (pop) {
                const pane = pop.closest(".chatBoxContainer");
                setFloat(pane, !floats.has(pane));
            }
        }, options);

        // Native tab geometry assumes 165px slots and closes panes outside that strip.
        // Keep AMQ's receive, send, ordering, profile and delete handlers on the original nodes.
        const originals = new Map();
        function replaceLayoutMethod(name, replacement) {
            originals.set(name, Object.getOwnPropertyDescriptor(bar, name));
            bar[name] = replacement;
        }
        bar.clearScroll?.();
        replaceLayoutMethod("closeOutsideChats", () => {});
        replaceLayoutMethod("scrollToChat", chat => {
            const box = chat.dom[0];
            const rect = box.getBoundingClientRect(), view = scroller.getBoundingClientRect();
            if (rect.left < view.left) scroller.scrollLeft += rect.left - view.left;
            if (rect.right > view.right) scroller.scrollLeft += rect.right - view.right;
            raise(box.querySelector(".chatBoxContainer"));
        });
        function moveChat(box, target) {
            if (!target || target === box) return;
            const boxes = [...strip.querySelectorAll(".chatBox")];
            if (boxes.indexOf(box) < boxes.indexOf(target)) target.after(box);
            else target.before(box);
            if (Array.isArray(bar.activeChats)) {
                const order = new Map([...strip.querySelectorAll(".chatBox")].map((el, i) => [el, i]));
                bar.activeChats.sort((a,b) => order.get(a.object.dom[0]) - order.get(b.object.dom[0]));
            }
            anchorPane();
        }
        for (const [method, sibling] of [["shiftChatLeft","previousElementSibling"],["shiftChatRight","nextElementSibling"]]) {
            replaceLayoutMethod(method, name => {
                const box = byId("chatBox-" + name);
                if (box) moveChat(box, box[sibling]?.closest(".chatBox"));
            });
        }
        let tabDrag = null, suppressClick = false;
        scroller.addEventListener("pointerdown", event => {
            const box = event.target.closest(".chatBoxFooter")?.closest(".chatBox");
            if (box && event.isPrimary && event.button === 0) {
                suppressClick = false;
                tabDrag = {box, start:event.clientX, id:event.pointerId, target:null};
            }
        }, options);
        scroller.addEventListener("pointermove", event => {
            if (!tabDrag || tabDrag.id !== event.pointerId || !event.buttons) return;
            if (Math.abs(event.clientX - tabDrag.start) < 5 && !suppressClick) return;
            suppressClick = true;
            if (!scroller.hasPointerCapture(event.pointerId)) scroller.setPointerCapture(event.pointerId);
            const rect = scroller.getBoundingClientRect();
            if (event.clientX < rect.left + 18) scroller.scrollLeft -= 16;
            if (event.clientX > rect.right - 18) scroller.scrollLeft += 16;
            const target = document.elementFromPoint(clamp(event.clientX, rect.left+1, rect.right-1), rect.top+rect.height/2)?.closest(".chatBox");
            tabDrag.target?.classList.remove("amh-chat-drop");
            tabDrag.target = target;
            if (target && target !== tabDrag.box) target.classList.add("amh-chat-drop");
        }, options);
        function finishTabDrag(event) {
            if (!tabDrag || tabDrag.id !== event.pointerId) return;
            tabDrag.target?.classList.remove("amh-chat-drop");
            if (event.type === "pointerup" && suppressClick) moveChat(tabDrag.box, tabDrag.target);
            tabDrag = null;
            setTimeout(() => {suppressClick = false;}, 0);
        }
        window.addEventListener("pointerup", finishTabDrag, {...options,capture:true});
        window.addEventListener("pointercancel", finishTabDrag, options);
        source.addEventListener("click", event => {
            if (suppressClick) {event.preventDefault();event.stopImmediatePropagation();}
        }, {...options,capture:true});
        scroller.addEventListener("scroll", anchorPane, options);
        function resize(pane, width, height) {
            if (pane && floats.has(pane)) {
                const rect = floats.get(pane);
                fitFloat(pane, Object.assign(rect, {width,height}));
            } else {
                dock.width = clamp(width, Math.min(220, innerWidth - 8), innerWidth - 8);
                if (pane) dock.height = clamp(height, Math.min(150, innerHeight - 50), innerHeight - 40);
                fitDock();
            }
        }
        source.addEventListener("keydown", event => {
            if (event.altKey && event.target.matches(".chatBoxFooter") && ["ArrowLeft","ArrowRight"].includes(event.key)) {
                event.preventDefault();
                const box = event.target.closest(".chatBox");
                moveChat(box, event.key === "ArrowLeft" ? box.previousElementSibling : box.nextElementSibling);
                box.querySelector(".chatBoxFooter").focus();return;
            }
            if (event.target.matches(".chatBoxFooter") && ["Enter"," "].includes(event.key)) {
                event.preventDefault(); event.target.click(); return;
            }
            if (!event.target.matches(".amh-chat-resize") || !["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            const pane = event.target.closest(".chatBoxContainer");
            const rect = (pane || source).getBoundingClientRect();
            const sign = floats.has(pane) ? 1 : -1;
            resize(pane, rect.width + 16 * ((event.key === "ArrowRight") - (event.key === "ArrowLeft")),
                rect.height + sign * 16 * ((event.key === "ArrowDown") - (event.key === "ArrowUp")));
        }, options);
        source.addEventListener("pointerdown", event => {
            if (event.button !== 0 || !event.isPrimary) return;
            const pane = event.target.closest(".chatBoxContainer");
            raise(pane);
            const grip = event.target.closest(".amh-chat-resize");
            const title = event.target.closest(".chatTopBar");
            if (!grip && (!title || event.target.closest("button,a,.glyphicon,.playerProfile,[role=button]"))) return;
            const rect = (pane || source).getBoundingClientRect();
            gesture = {pane, rect, resize:!!grip, x:event.clientX, y:event.clientY, id:event.pointerId};
            (grip || title).setPointerCapture(event.pointerId);
            event.preventDefault();
        }, options);
        source.addEventListener("pointermove", event => {
            if (!gesture || event.pointerId !== gesture.id) return;
            const {pane, rect, x, y} = gesture;
            const dx = event.clientX - x, dy = event.clientY - y;
            if (gesture.resize) {
                const sign = floats.has(pane) ? 1 : -1;
                resize(pane, rect.width + dx, rect.height + sign * dy);
            } else {
                if (!floats.has(pane)) {
                    if (Math.hypot(dx, dy) < 6) return;
                    setFloat(pane, true);
                }
                fitFloat(pane, Object.assign(floats.get(pane), {left:rect.left + dx, top:rect.top + dy}));
            }
        }, options);
        source.addEventListener("lostpointercapture", () => {gesture = null;}, options);
        function fitAll() {
            fitDock();
            for (const [pane, rect] of floats) fitFloat(pane, rect);
        }
        window.addEventListener("resize", fitAll, options);
        const layout = new ResizeObserver(fitDock);
        function observeEdges() {
            layout.disconnect();
            for (const node of document.querySelectorAll(dockEdges)) layout.observe(node);
            fitDock();
        }
        const views = new MutationObserver(observeEdges);
        views.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
        observeEdges();
        return {source, bar, restore() {
            changes.disconnect(); views.disconnect(); layout.disconnect(); listeners.abort();
            restoreNotices();systemBox?.remove();
            for (const [name, descriptor] of originals) {
                if (descriptor) Object.defineProperty(bar, name, descriptor);
                else delete bar[name];
            }
            for (const pane of floats.keys()) {
                pane.classList.remove("amh-chat-float");
                for (const key of ["left","top","width","height","z"]) pane.style.removeProperty("--chat-" + key);
            }
            source.querySelectorAll(".amh-chat-pop,.amh-chat-minimize,.amh-chat-resize,.amh-chat-retract").forEach(node => node.remove());
            source.querySelectorAll(".chatBoxFooter").forEach(tab => {
                tab.removeAttribute("aria-expanded");tab.removeAttribute("aria-label");
                if (!tab.matches("button,a[href]")) {tab.removeAttribute("role"); tab.removeAttribute("tabindex");}
            });
            source.classList.remove("amh-chat-dock","amh-retracted");
            source.style.removeProperty("--dock-left");source.style.removeProperty("--dock-right");
            for (const pane of strip.querySelectorAll(".chatBoxContainer")) pane.style.removeProperty("--chat-anchor");
            source.style.removeProperty("--chat-width"); source.style.removeProperty("--chat-height");
            marker.replaceWith(source);
            bar.updateLayout?.();
        }};
    }


        function bindSoloSetup(modal) {
        if (!modal || modal.dataset.amhSoloBound) return;
        const body = modal.querySelector("#mhMainContainer");
        const native = modal.querySelector("#mhMainContainerInner");
        const tools = modal.querySelector("#mhHostSettingContainer > .tabContainer");
        if (!body || !native || !tools || !window.jQuery) return;
        modal.dataset.amhSoloBound = "true";
        const presets = modal.querySelector("#mhLoadContainer");
        if (presets) {
            const actions = ".mhSettingGetCodeButton,.mhLoadDelete,.mhLoadEntryName,#mhLoadFromSaveCodeButton";
            const labelActions = () => {
                for (const node of presets.querySelectorAll(actions)) {
                    if (node.matches(".mhSettingGetCodeButton,.mhLoadDelete")) {
                        const name = node.closest(".mhLoadListEntry")?.querySelector(".mhLoadEntryName")?.textContent.trim() || "preset";
                        node.setAttribute("aria-label",(node.matches(".mhLoadDelete") ? "Delete " : "Get code for ") + name);
                    }
                    if (!node.matches("button,a[href],input")) {
                        node.setAttribute("role","button");
                        node.tabIndex = 0;
                    }
                }
            };
            labelActions();
            // AMQ opens SweetAlert in the preset's own click handler before this event bubbles.
            presets.addEventListener("click", event => {
                if (!event.target.closest(".mhSettingGetCodeButton")) return;
                const dialog = document.querySelector(".swal2-container .swal2-popup");
                const code = dialog?.querySelector(".swal2-html-container");
                const confirm = dialog?.querySelector(".swal2-confirm");
                if (!code?.textContent.trim() || !confirm || dialog.querySelector(".amh-copy-code")) return;
                const copy = document.createElement("button");
                copy.type = "button";
                copy.className = "amh-copy-code swal2-styled";
                copy.textContent = "Copy";
                confirm.before(copy);
                copy.onclick = async () => {
                    try {
                        await navigator.clipboard.writeText(code.textContent.trim());
                    } catch {
                        const range = document.createRange();
                        range.selectNodeContents(code);
                        const selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                        if (!document.execCommand("copy")) {
                            copy.textContent = /Mac/.test(navigator.platform) ? "Press ⌘C" : "Press Ctrl+C";
                            return;
                        }
                    }
                    copy.textContent = "Copied";
                };
            });
            new MutationObserver(labelActions).observe(presets,{childList:true,subtree:true});
            presets.addEventListener("keydown",event => {
                if (!event.target.matches(actions) || event.target.matches("button,a[href],input,.disabled") ||
                    !["Enter"," "].includes(event.key)) return;
                event.preventDefault();
                if (!event.repeat) event.target.click();
            });
        }
        const dialog = modal.querySelector(".modal-dialog");
        const header = dialog?.querySelector(".modal-header");
        const resetPosition = header && bindTitleDrag(dialog,header,modal,() => modal.classList.contains("amh-solo"),false);
        let session;
        function close() {
            if (!session) return;
            session.dispose();
            session = null;
            resetPosition?.();
        }
        function check() {
            if (modal.classList.contains("quizBuilderMode") && modal.getClientRects().length) {
                if (!session?.algorithm) {
                    close();
                    modal.classList.add("amh-solo","amh-solo-full");
                    const editor=buildAdvancedSolo(body,native,false,true);
                    const refresh=()=>editor.refresh();
                    modal.addEventListener("click",refresh);
                    window.jQuery(native).on("change.amhAlgorithm slideStop.amhAlgorithm",refresh);
                    editor.refresh();
                    session={algorithm:true,dispose() {
                        modal.removeEventListener("click",refresh);
                        window.jQuery(native).off(".amhAlgorithm");
                        editor.dispose();
                        modal.classList.remove("amh-solo","amh-solo-full");
                    }};
                }
                return;
            }
            if (session?.algorithm) close();
            const host = byId("mhHostButton");
            const tile = typeof hostModal !== "undefined" && hostModal._previewRoomTile;
            if (tile?.settings && modal.getClientRects().length) {
                if (session?.tile !== tile) {
                    close();
                    session = createLobbyPreview(modal, native, body, tools, tile);
                }
                return;
            }
            const playing = typeof quiz !== "undefined" && quiz.inQuiz;
            const joined = Boolean((playing || (typeof lobby !== "undefined" && lobby.inLobby)) &&
                host?.matches(".hide,.hidden,[hidden]"));
            if (modal.matches(".eventMode,.quizBuilderMode") ||
                !modal.getClientRects().length || !host || (!joined && host.matches(".hide,.hidden,[hidden]"))) {
                close();
                return;
            }
            const multiplayer = !modal.classList.contains("soloMode");
            const readOnly = joined && (Boolean(playing) || !lobby.isHost);
            if (session && (session.multiplayer !== multiplayer || session.joined !== joined || session.readOnly !== readOnly)) close();
            if (!session && window.jQuery(byId("mhGameMode")).data("slider")) {
                session = createSoloEditor(modal, native, body, tools, multiplayer, joined, readOnly);
            }
            session?.syncMode();
        }
        new MutationObserver(check).observe(modal, {attributes:true, attributeFilter:["class","style","hidden"]});
        window.jQuery(modal).on("shown.bs.modal", check).on("hidden.bs.modal", close);
        check();
    }

    function roomDifficulty(settings) {
        const difficulty=settings.songDifficulity || settings.songDifficulty;
        if (!difficulty) return null;
        if (difficulty.advancedOn) {
            const range=difficulty.advancedValue;
            return Array.isArray(range) && range.length===2 ? range.join("–")+"%" : null;
        }
        const ranges=[];
        for (const [key,min,max] of [["expert",0,15],["hard",15,25],["medium",25,50],["easy",50,70],["beginner",70,100]]) {
            if (!difficulty.standardValue?.[key]) continue;
            const last=ranges.at(-1);
            if (last && last[1]===min) last[1]=max;
            else ranges.push([min,max]);
        }
        return ranges.map(range=>range.join("–")+"%").join(", ") || "None";
    }
    function appendRoomSetting(list, label, value, key) {
        const term=document.createElement("dt"), data=document.createElement("dd");
        term.textContent=label;
        list.append(term,data);
        const parts=Array.isArray(value) ? value : [value];
        if (!parts.length) parts.push("—");
        for (const part of parts) {
            const text=String(part ?? "—");
            const tag=document.createElement("span");
            tag.textContent=text;
            if (text!=="—" && label!=="Host") {
                tag.className="amh-setting-chip";
                const id=key || text.toLowerCase().replaceAll(" ","_");
                if (label==="Mode") tag.dataset.amhMode=id;
                else if (label==="Selection") tag.dataset.pool=id;
                else if (label==="Song types" || label==="Types") tag.dataset.songType=id;
                else if (label==="Format") tag.dataset.format=text.startsWith("Teams") ? "teams" : "individual";
                else tag.dataset.setting=label;
            }
            data.append(tag);
        }
    }
    function roomIdentityBlock(row) {
        const block = row?.closest(".mhSettingContainer");
        if (!block || block.matches("#mhModeSettings,#mhGeneralSettings,#mhQuizSettings,#mhAnimeSettings")) return null;
        return Array.from(block.querySelectorAll("input,button,select,textarea,a,[role=button]")).every(node =>
            node.closest("#mhRoomNameRow,#mhPrivateRoomContainer,#mhPasswordInputContainer")) ? block : null;
    }

    function createLobbyPreview(modal, native, body, tools, tile) {
        const card = tile.$tile[0];
        const preview = document.createElement("section");
        preview.className = "amh-lobby-preview";
        const title = document.createElement("h3"), list = document.createElement("dl");
        preview.append(title,list);
        body.prepend(preview);
        const roomBlock = roomIdentityBlock(native.querySelector("#mhRoomNameRow"));
        roomBlock?.classList.add("amh-room-identity-source");
        const identity = document.createElement("div");
        identity.className = "amh-room-identity amh-room-preview-identity";
        identity.innerHTML = '<div class="amh-solo-field"><span class="amh-solo-label">Lobby name</span><div class="amh-room-value"></div></div>' +
            '<div class="amh-solo-field"><span class="amh-solo-label">Visibility</span><div class="amh-room-value"></div></div>';
        const [roomName,visibility] = identity.querySelectorAll(".amh-room-value");
        native.prepend(identity);
        const more = document.createElement("button");
        more.type = "button"; more.className = "amh-solo-more"; more.textContent = "All lobby settings";
        tools.append(more);
        modal.classList.add("amh-solo","amh-room-preview");
        const text = selector => card.querySelector(selector)?.textContent.trim();
        function refresh() {
            const s = tile.settings;
            const speed = s.playbackSpeed;
            const types = [["Opening","OP"],["Ending","ED"],["Insert","IN"]]
                .filter(([key])=>card.querySelector(".rbrType"+key)?.classList.contains("rbrSelected"))
                .map(([,label])=>label);
            const name = s.roomName || text(".rbrRoomName") || "—";
            title.textContent = roomName.textContent = name;
            visibility.textContent = s.privateRoom ? "Private" : "Public";
            list.replaceChildren();
            for (const [label,value,key] of [
                ["Mode",text(".rbrGameMode"),card.querySelector(".rbrGameMode")?.dataset.amhMode],["Host",tile.host],
                ["Format",s.teamSize > 1 ? "Teams of "+s.teamSize : "Free-for-all"],
                ["Songs",s.numberOfSongs],["Selection",text(".rbrSongFilter"),card.querySelector(".rbrSongFilterContainer")?.dataset.pool],
                ["Difficulty",roomDifficulty(s)],["Scoring",["Count","Hint","Speed","Lives","Boss"][s.scoreType-1]],
                ["Guess time",s.guessTime ? tile.translateGuessTime(s.guessTime)+" s" : null],
                ["Playback",speed?.randomOn ? "Random" : speed && speed.standardValue+"×"],
                ["Song types",types],["Player slots",text(".rbrPlayerTextContainer") ||
                    (tile._numberOfPlayers!=null ? tile._numberOfPlayers+" / "+tile._roomSize : null)]
            ]) {
                appendRoomSetting(list,label,value,key);
            }
        }
        refresh();
        const observer = new MutationObserver(()=>{refresh(); advanced?.refresh();});
        observer.observe(card,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]});
        let advanced, full = false;
        const quick = body.classList.contains("mhQuickView");
        more.onclick = () => {
            full = !full;
            modal.classList.toggle("amh-solo-full",full);
            more.textContent = full ? "Lobby preview" : "All lobby settings";
            if (full) {
                if (!advanced) advanced = buildAdvancedSolo(body,native,true);
                hostModal.changeView("advanced");
                advanced.refresh();
            }
        };
        return {tile,dispose() {
            observer.disconnect();
            advanced?.dispose();
            roomBlock?.classList.remove("amh-room-identity-source");
            identity.remove(); preview.remove(); more.remove();
            modal.classList.remove("amh-solo","amh-room-preview","amh-solo-full");
            if (advanced && quick) hostModal.changeView("quick");
        }};
    }

    function createSoloEditor(modal, native, body, tools, multiplayer, joined, readOnly) {
        const readers = [], ports = [], tabs = [], pages = [];
        let frame = 0, current = 0, full = false, community = false, returnToFull = false;
        function el(tag, parent, cls, text) {
            const node = document.createElement(tag);
            if (cls) node.className = cls;
            if (text != null) node.textContent = text;
            if (tag === "button") node.type = "button";
            parent.append(node);
            return node;
        }
        const editor = el("div", body, "amh-solo-editor");
        const nav = el("div", editor, "amh-solo-nav");
        nav.setAttribute("role", "tablist");
        const editorName = multiplayer ? "Lobby setup" : "Solo setup";
        nav.setAttribute("aria-label", editorName);
        const content = el(readOnly ? "fieldset" : "div", editor, "amh-solo-content");
        if (readOnly) content.disabled = true;
        const more = el("button", tools, "amh-solo-more", "All settings");
        const standard = el("button",tools,"amh-solo-standard","Back to Standard Quiz");
        standard.hidden = true;
        standard.onclick = () => byId("mhSwapModeButton")?.click();
        let advanced;
        function update() {
            if (full) {advanced?.refresh(); vintageReaders.forEach(read => read()); return;}
            for (const read of readers) read();
        }
        function schedule() {
            if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
        }
        function select(index, focus) {
            current = index;
            tabs.forEach((tab,i) => {
                tab.setAttribute("aria-selected", String(i === index));
                tab.tabIndex = i === index ? 0 : -1;
                pages[i].hidden = community || i !== index;
            });
            content.scrollTop = 0;
            if (focus) tabs[index].focus();
            update();
        }
        for (const title of ["Quiz rules","Song filters","Anime filters","Audio & timing"]) {
            const i = tabs.length;
            const tab = el("button", nav, "", title);
            const page = el("div", content, "amh-solo-page");
            tab.id = "amh-solo-tab-" + i;
            page.id = "amh-solo-page-" + i;
            tab.setAttribute("role","tab");
            tab.setAttribute("aria-controls",page.id);
            page.setAttribute("role","tabpanel");
            page.setAttribute("aria-labelledby",tab.id);
            tabs.push(tab); pages.push(page);
            tab.onclick = () => select(i, false);
            tab.onkeydown = event => {
                const next = {ArrowLeft:(i+3)%4, ArrowRight:(i+1)%4, Home:0, End:3}[event.key];
                if (next !== undefined) {event.preventDefault(); select(next, true);}
            };
        }
        const communityPage = el("div",content,"amh-community-page");
        communityPage.hidden = true;
        function section(page, title) {
            const group = el("section",typeof page === "number" ? pages[page] : page,"amh-solo-section");
            el("h3",group,"",title);
            return el("div",group,"amh-solo-fields");
        }
        function field(parent, title, wide = false) {
            const box = el("div",parent,"amh-solo-field" + (wide ? " amh-solo-wide" : ""));
            box.setAttribute("role","group");
            box.setAttribute("aria-label",title);
            el("span",box,"amh-solo-label",title);
            return box;
        }
        const slider = id => window.jQuery(byId(id)).data("slider");
        function choices(box, labels, value, set, disabled = () => false, values = labels.map((_,i) => i+1)) {
            const group = el("div",box,"amh-solo-choices");
            labels.forEach((label,i) => {
                const btn = el("button",group,"",label);
                btn.onclick = () => {set(values[i]); update();};
                readers.push(() => {
                    btn.setAttribute("aria-pressed",String(value() === values[i]));
                    btn.disabled = disabled();
                });
            });
        }
        function segments(parent, label, id, labels, wide, values) {
            const model = slider(id);
            if (!model) return;
            choices(field(parent,label,wide), labels, () => model.getValue(),
                val => model.setValue(val,false,true), () => !model.isEnabled(), values);
        }
        function flags(parent, title, pairs, wide = false) {
            const existing = pairs.filter(pair => byId(pair[0]));
            if (!existing.length) return;
            const box = el("div",field(parent,title,wide),"amh-solo-flags");
            for (const [id,name] of existing) flag(box,id,name);
        }
        function flag(parent, id, name) {
            const target = byId(id);
            if (!target) return;
            const label = el("label",parent,"amh-solo-flag");
            const check = el("input",label);
            check.type = "checkbox"; check.setAttribute("aria-label", name);
            el("span",label,"",name);
            check.onchange = () => {if (check.checked !== target.checked) target.click(); update();};
            readers.push(() => {
                check.checked = target.checked;
                check.disabled = target.disabled || !!target.closest(".disabled");
            });
        }
        function numberInput(line, model, title, i) {
            const range = i !== undefined;
            const input = el("input",line);
            input.type = "number"; input.step = model.options.step || 1;
            input.setAttribute("aria-label",title + (range ? (i ? " maximum" : " minimum") : ""));
            const read = force => {
                const v = model.getValue();
                input.min = range && i ? v[0] : model.options.min;
                input.max = range && !i ? v[1] : model.options.max;
                if (force || input !== document.activeElement) input.value = range ? v[i] : v;
                input.disabled = !model.isEnabled();
            };
            input.onchange = () => {
                if (Number.isFinite(input.valueAsNumber)) {
                    const next = Math.max(+input.min,Math.min(+input.max,input.valueAsNumber));
                    if (range) {
                        const pair = model.getValue().slice();
                        pair[i] = next;
                        model.setValue(pair,false,true);
                    } else model.setValue(next,false,true);
                }
                read(true); update();
            };
            readers.push(() => read(false));
        }
        function numbers(box, id, title, unit = "") {
            const model = slider(id);
            if (!model) return;
            const line = el("div",box,"amh-solo-numbers");
            if (Array.isArray(model.getValue())) {
                numberInput(line,model,title,0);
                el("span",line,"amh-solo-unit","to");
                numberInput(line,model,title,1);
            } else {
                numberInput(line,model,title);
            }
            if (unit) el("span",line,"amh-solo-unit",unit);
        }
        function numeric(parent,title,id,unit) {
            if (slider(id)) numbers(field(parent,title),id,title,unit);
        }
        function switched(parent,title,id,labels,build,wide = false) {
            const target = byId(id);
            if (!target) return;
            const box = field(parent,title,wide);
            const on = () => target.classList.contains("active");
            choices(box,labels,on,next => {if (next !== on()) target.click();},() => !!target.closest(".disabled"),[false,true]);
            for (const active of [false,true]) {
                const pane = el("div",box,"amh-solo-variant");
                build(pane,active);
                readers.push(() => {pane.hidden = on() !== active;});
            }
        }
        function tickSet(box, id) {
            const ticks = byId(id)?.querySelectorAll(".slider-tick");
            if (!ticks?.length) return;
            const group = el("div",box,"amh-solo-choices");
            for (const tick of ticks) {
                const btn = el("button",group,"",tick.textContent.trim());
                btn.onclick = () => {tick.click(); update();};
                readers.push(() => {btn.setAttribute("aria-pressed",String(!tick.classList.contains("off")));});
            }
        }
        function chips(box, prefix, names) {
            const group = el("div",box,"amh-solo-flags");
            names.forEach(name => flag(group,prefix+name,name));
        }
        function percentageFilter(parent, title, prefix, category, names, preset) {
            const toggle = byId(prefix+"AdvancedSwitch"), model = slider(prefix+"Range");
            if (!toggle || !model) return;
            const box = field(parent,title);
            const active = () => toggle.classList.contains("active");
            const disabled = () => !model.isEnabled() || !!toggle.closest(".disabled");
            const setMode = range => {if (active() !== range) toggle.click();};
            choices(box,["Range",category],active,setMode,() => !!toggle.closest(".disabled"),[true,false]);
            if (preset) {
                const shortcut = el("button",box.querySelector(".amh-solo-choices"),"amh-solo-preset","0-40");
                shortcut.previousElementSibling.before(shortcut);
                shortcut.setAttribute("aria-label","Set difficulty to 0–40%");
                shortcut.onclick = () => {setMode(true); model.setValue([0,40],false,true); update();};
                readers.push(() => {shortcut.disabled = !!toggle.closest(".disabled");});
            }
            const range = el("div",box,"amh-solo-variant");
            numbers(range,prefix+"Range",title,"%");
            rangeSlider(range,model,title,value => value+"%",disabled);
            const categories = el("div",box,"amh-solo-variant");
            chips(categories,prefix,names);
            readers.push(() => {range.hidden = !active(); categories.hidden = active();});
        }
        function rangeSlider(parent, model, title, format, disabled) {
            readers.push(createRetroRange(parent, model, title, format, disabled, update));
        }
        function defaultSongRanges(restore = false) {
            for (const [prefix,key] of [["mhSongDiff","songDifficulity"],["mhSongPop","songPopularity"]]) {
                const saved = (multiplayer ? hostModal.lastestMultiSettings : hostModal.latestSoloSettings)?.[key];
                // Keep a returning player's specific category restrictions.
                if (!restore && saved && !saved.advancedOn && Object.values(saved.standardValue || {}).includes(false)) continue;
                const toggle = byId(prefix+"AdvancedSwitch");
                if (toggle && !toggle.closest(".disabled") && !toggle.classList.contains("active")) toggle.click();
            }
        }
        let lobbySection, identity;
        const lifetime = new AbortController();
        if (readOnly) {
            // The native filter widgets also contain links and div-based switches.
            const guard = event => {
                if (event.type==="keydown" && !["Enter"," ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) return;
                if (event.type==="keydown" && !event.target.closest("input,button,select,a,[tabindex]")) return;
                event.preventDefault();event.stopImmediatePropagation();
            };
            for (const target of [content,native]) for (const type of ["click","pointerdown","mousedown","keydown"])
                target.addEventListener(type,guard,{capture:true,signal:lifetime.signal});
        }
        const roomRow = byId("mhRoomNameRow");
        const roomBlock = roomIdentityBlock(roomRow);
        roomBlock?.classList.add(multiplayer ? "amh-room-identity-source" : "amh-room-only");
        if (multiplayer) {
            const lobby = section(0,"Lobby");
            lobbySection = lobby.parentElement;
            const name = byId("mhRoomNameInput"), password = byId("mhPasswordInput");
            if (roomRow) identity = el("div",roomBlock || roomRow,"amh-room-identity");
            if (name) {
                name.setAttribute("aria-label","Lobby name");
                ports.push({node:name,box:field(lobby,"Lobby name"),fullBox:identity && field(identity,"Lobby name"),marker:document.createComment("lobby name")});
            }
            if (password && !readOnly) {
                const box = field(lobby,"Password (optional)");
                password.setAttribute("aria-label","Lobby password");
                const entry = password.closest("#mhPasswordInputContainer") || password;
                ports.push({node:entry,box,fullBox:identity && field(identity,"Password (optional)"),marker:document.createComment("lobby password")});
                function syncPrivacy() {
                    const toggle = byId("mhPrivateRoom");
                    if (toggle && toggle.checked !== Boolean(password.value)) {
                        toggle.checked = Boolean(password.value);
                        toggle.dispatchEvent(new Event("change",{bubbles:true}));
                    }
                }
                password.addEventListener("input",syncPrivacy,{signal:lifetime.signal});
                // Read the final value again for autofill and presets applied programmatically.
                if (!joined) {
                    byId("mhHostButton")?.addEventListener("click",syncPrivacy,{capture:true,signal:lifetime.signal});
                    byId("mhSaveSettingButton")?.addEventListener("click",syncPrivacy,{capture:true,signal:lifetime.signal});
                }
            }
            numeric(lobby,"Player count","mhRoomSize","players");
            segments(lobby,"Team size","mhTeamSize",["Solo","2","3","4","5","6","7","8"]);
        }
        const rules = section(0,"Game setup");
        rules.parentElement.classList.add("amh-solo-wide");
        segments(rules,"Game mode","mhGameMode",["Standard Quiz","Hint","Quick Draw","Lives","Battle Royale","Boss Fight"],true);
        numeric(rules,"Number of songs","mhNumberOfSongs","songs");
        segments(rules,"Song source","mhSongSelection",["Random","Mix","Watched"]);
        segments(rules,"Answering","mhAnswering",["Typing","Mix","Multiple choice"]);
        flags(rules,"Guess mode",[["mhGuessModeSong","Song"],["mhGuessModeTinyVideo","Tiny video"],["mhGuessModeBlurVideo","Blur video"]]);
        const modeFields = [
            [2,"Hint costs",[["Song points","mhHintSongPoints"],["Name","mhNameHintCost"],["Info","mhInfoHintCost"],["Multiple choice","mhMultipleChoiceHintCost"],["Audio","mhAudioHintCost"],["Tiny video","mhTinyVideoHintCost"],["Blur video","mhBlurVideoHintCost"]]],
            [4,"Lives",[["Starting lives","mhLife"]]], [6,"Boss fight",[["Boss lives","mhBossLife"],["Power-ups","mhBossPowerUps"],["Maximum songs","mhBossMaxSongs"]]]
        ];
        const communityRules = section(communityPage,"Community Quiz");
        segments(communityRules,"Scoring","mhCommunityScoring",["Count","Hint","Speed"]);
        segments(communityRules,"Answering","mhAnswering",["Typing","Mix","Multiple choice"]);
        flags(communityRules,"Allow skipping",[["mhGuessSkipping","Guessing phase"],["mhReplaySkipping","Results"]]);
        if (multiplayer) {
            const joinOptions = [["mhQueueing","Queueing"],["mhQuizJoin","Join during quiz"]].filter(([id]) =>
                byId(id) && !byId(id).closest(".communityHidden"));
            flags(communityRules,"Joining",joinOptions);
        }
        const hintCosts = section(communityPage,"Hint costs");
        modeFields[0][2].forEach(([label,id]) => numeric(hintCosts,label,id));
        readers.push(() => {hintCosts.parentElement.hidden = slider("mhCommunityScoring")?.getValue() !== 2 || !hintCosts.childElementCount;});
        for (const [mode,name,items] of modeFields) {
            const group = section(0,name);
            items.forEach(([label,id]) => numeric(group,label,id));
            readers.push(() => {group.parentElement.hidden = slider("mhGameMode").getValue() !== mode || !group.childElementCount;});
        }
        const battle = section(0,"Battle Royale");
        for (const [label,id,unit] of [["Inventory size","mhInventorySize","items"],["Looting time","mhLootingTime","sec"]]) {
            switched(battle,label,id+"RandomSwitch",["Fixed","Random range"],(box,on)=>numbers(box,id+(on?"Range":""),label,unit));
        }
        readers.push(() => {battle.parentElement.hidden = slider("mhGameMode").getValue() !== 5 || !battle.childElementCount;});
        const filters = section(1,"Song ranges");
        filters.parentElement.classList.add("amh-solo-wide");
        percentageFilter(filters,"Difficulty","mhSongDiff","Levels",["Beginner","Easy","Medium","Hard","Expert"],true);
        percentageFilter(filters,"Song popularity","mhSongPop","Ratings",["Liked","Mixed","Disliked"]);
        const types = section(1,"Types & categories");
        if (byId("mhSongTypeOpening")) {
            const table = el("table",types,"amh-solo-matrix amh-solo-wide");
            table.setAttribute("aria-label","Enabled song types and categories");
            const head = table.createTHead().insertRow();
            const categories = ["Standard","Instrumental","Chanting","Character"];
            ["Type",...categories].forEach(t => el("th",head,"",t).scope="col");
            const rows = table.createTBody();
            for (const [type,abbr] of [["Opening","OP"],["Ending","ED"],["Insert","IN"]]) {
                const row = rows.insertRow(), h = el("th",row); h.scope = "row";
                flag(h,"mhSongType"+type,abbr);
                for (const cat of categories) {
                    const cell = row.insertCell();
                    flag(cell,"mh"+type+cat,abbr+" "+cat);
                }
            }
        }
        flags(section(1,"Modifiers"),"Allow",[["mhDuplicateShows","Duplicate shows"],["mhRebroadcastSongs","Rebroadcast songs"],["mhDubSongs","Dub songs"]],true);
        flags(section(2,"Anime type"),"Include",[["mhAnimeTV","TV"],["mhAnimeMovie","Movie"],["mhAnimeOVA","OVA"],["mhAnimeONA","ONA"],["mhAnimeSpecial","Special"]],true);
        const vintage = section(2,"Vintage");
        vintage.parentElement.classList.add("amh-solo-vintage");
        const vintageHome = vintage.parentElement, vintageReaderStart = readers.length;
        const years = slider("mhVintage");
        const seasons = ["Winter","Spring","Summer","Fall"];
        for (const [id,title] of [["mhFromSeasonSelectors","From season"],["mhToSeasonSelectors","Through season"]]) {
            const src = byId(id);
            const index = id === "mhFromSeasonSelectors" ? 0 : 1;
            const endpoint = field(vintage,index ? "Through" : "From");
            if (years) numberInput(endpoint,years,"Year range",index);
            if (!src?.children.length) continue;
            const select = el("select",endpoint);
            select.setAttribute("aria-label",title);
            seasons.forEach((s,i) => {el("option",select,"",s).value=i;});
            select.onchange = () => {src.children[select.selectedIndex]?.click(); update();};
            readers.push(() => {select.selectedIndex=Array.from(src.children).findIndex(node=>node.classList.contains("selected"));});
        }
        const seasonGroups = ["mhFromSeasonSelectors","mhToSeasonSelectors"].map(byId);
        if (years && seasonGroups.every(group => group?.children.length === 4)) {
            // Four consecutive stops per year: Winter, Spring, Summer, Fall.
            const readSeason = group => Array.from(group.children).findIndex(node => node.classList.contains("selected"));
            const timeline = {
                options:{min:years.options.min*4,max:years.options.max*4+3,step:1},
                getValue:() => years.getValue().map((year,i) => year*4+Math.max(0,readSeason(seasonGroups[i]))),
                setValue(pair) {
                    years.setValue(pair.map(stop => Math.floor(stop/4)),false,true);
                    const ends = pair.map(stop => stop%4);
                    // AMQ orders seasons when both endpoints share a year. Widen first.
                    const order = ends[0] > readSeason(seasonGroups[1]) ? [1,0] : [0,1];
                    for (const i of order) if (readSeason(seasonGroups[i]) !== ends[i]) seasonGroups[i].children[ends[i]].click();
                }
            };
            rangeSlider(vintage,timeline,"Vintage",stop => seasons[stop%4]+" "+Math.floor(stop/4),() => !years.isEnabled());
        }
        const vintageReaders = readers.slice(vintageReaderStart);
        const vintageList = byId("mhVintageFilter")?.querySelector(".filterContent");
        if (byId("mhAddVintageFilter") && vintageList) {
            const box = field(vintage,"Included ranges",true);
            box.classList.add("amh-solo-included");
            const controls = el("div",box,"amh-solo-choices");
            el("button",controls,"","Add range").onclick = () => byId("mhAddVintageFilter").click();
            ports.push({node:vintageList,box,marker:document.createComment("solo vintage list")});
        }
        const rankings = section(2,"Anime rankings");
        switched(rankings,"Most popular shows","mhAnimePopularitySwitch",["Top shows","Rank range"],(box,on) => {
            if (on) numbers(box,"mhAnimePopularityRange","Anime popularity");
            else if (slider("mhAnimePopularity")) choices(box,["100","500","1,000","2,000","All"],()=>slider("mhAnimePopularity").getValue(),v=>slider("mhAnimePopularity").setValue(v,false,true));
        });
        switched(rankings,"Anime score","mhAnimeScoreSwitch",["Range","Individual scores"],(box,on) => {
            if (on) tickSet(box,"mhAnimeScoreAdvancedSelector"); else numbers(box,"mhAnimeScore","Anime score");
        });
        const tags = section(2,"Genres & tags");
        for (const name of ["Genre","Tag"]) {
            const input = byId("mh"+name+"Input"), list = byId("mh"+name+"Filter");
            if (!input || !list) continue;
            const title = name === "Genre" ? "Genres" : "Tags";
            const box = field(tags,title);
            input.setAttribute("aria-label",title);
            const entry = input.closest(".awesomplete") || input;
            // Keep the native autocomplete, inclusion states and remove buttons together.
            const nodes = list.contains(entry) ? [list] : [entry,list];
            for (const node of nodes) ports.push({node, box, marker:document.createComment("solo filter")});
        }
        const timing = section(3,"Answer window");
        for (const [name,id,sw] of [["Guess time","mhPlayLength","mhPlayLengthRandomSwitch"],["Extra guess time","mhExtraGuessTime","mhExtraGuessTimeRandomSwitch"]]) {
            switched(timing,name,sw,["Fixed","Random range"],(box,on)=>numbers(box,id+(on?"Range":""),name,"sec"));
        }
        const playback = section(3,"Playback");
        switched(playback,"Playback speed","mhPlaybackSpeedRandomSwitch",["Fixed","Random"],(box,on) => {
            if (on) tickSet(box,"mhPlaybackSpeedRandomSlider");
            else if (slider("mhPlaybackSpeed")) choices(box,["1×","1.5×","2×","4×"],()=>slider("mhPlaybackSpeed").getValue(),v=>slider("mhPlaybackSpeed").setValue(v,false,true),undefined,[1,1.5,2,4]);
        });
        switched(playback,"Sample point","mhSamplePointRandomSwitch",["Fixed","Random range"],(box,on) => {
            if (on) numbers(box,"mhSamplePointRange","Sample point","%");
            else if (slider("mhSamplePoint")) choices(box,["Start","Middle","End"],()=>slider("mhSamplePoint").getValue(),v=>slider("mhSamplePoint").setValue(v,false,true));
        });
        flags(section(3,"Skipping"),"Allow skipping",[["mhGuessSkipping","Guessing phase"],["mhReplaySkipping","Replay phase"]],true);

        function moveFilters(inside) {
            for (const {node,box,fullBox,marker} of ports) {
                if (inside || (full && (fullBox || node === vintageList))) {
                    if (!marker.parentNode) node.before(marker);
                    const target = full && fullBox ? fullBox : box;
                    if (node.parentNode !== target) target.append(node);
                } else if (marker.parentNode) marker.replaceWith(node);
            }
        }
        function showFull(next) {
            full = next;
            if (vintageList) {
                const target = byId("mhVintageFilter");
                target.classList.toggle("amh-solo-vintage",full);
                if (full) target.prepend(vintage); else vintageHome.append(vintage);
            }
            if (multiplayer && !readOnly && byId("mhPasswordInputContainer")) byId("mhPasswordInputContainer").hidden = false;
            moveFilters(!full);
            modal.classList.toggle("amh-solo-full",full);
            more.textContent = full ? editorName : "All settings";
            if (full) {
                hostModal.changeView("advanced");
                if (!advanced) advanced = buildAdvancedSolo(body,native,readOnly);
                update();
            }
            else select(current,!community);
        }
        more.onclick = () => showFull(!full);
        function syncMode() {
            const next = modal.classList.contains("communityMode");
            if (community === next) return;
            community = next;
            if (community) returnToFull = full;
            nav.hidden = community;
            more.hidden = community;
            standard.hidden = !community || readOnly;
            communityPage.hidden = !community;
            if (lobbySection) (community ? communityPage : pages[0]).prepend(lobbySection);
            showFull(!community && returnToFull);
            if (community) standard.focus({preventScroll:true});
        }
        modal.classList.add("amh-solo");
        if (!joined && !modal.classList.contains("communityMode")) defaultSongRanges();
        const resetRanges = () => {defaultSongRanges(true); update();};
        const resetButton = byId("mhResetDefaultButton");
        if (!joined) resetButton?.addEventListener("click",resetRanges);
        moveFilters(true);
        select(0,false);
        // Presets can update widgets without emitting a DOM change event.
        const changed = new MutationObserver(records => {
            if (records.some(record => !vintage.contains(record.target))) schedule();
        });
        changed.observe(native,{subtree:true,childList:true,attributes:true,attributeFilter:["class","value","style","disabled","aria-valuenow"]});
        modal.addEventListener("click",schedule);
        window.jQuery(modal).on("change.amhSolo",schedule);
        return {multiplayer,joined,readOnly,syncMode,dispose() {
            lifetime.abort();
            resetButton?.removeEventListener("click",resetRanges);
            changed.disconnect(); cancelAnimationFrame(frame);
            modal.removeEventListener("click",schedule);
            window.jQuery(modal).off("change.amhSolo",schedule);
            full = false;
            byId("mhVintageFilter")?.classList.remove("amh-solo-vintage");
            vintageHome.append(vintage);
            if (multiplayer && !readOnly && byId("mhPasswordInputContainer")) byId("mhPasswordInputContainer").hidden = false;
            moveFilters(false);
            identity?.remove();
            roomBlock?.classList.remove("amh-room-only","amh-room-identity-source");
            advanced?.dispose();
            standard.remove(); more.remove(); editor.remove();
            modal.classList.remove("amh-solo","amh-solo-full");
        }};
    }

    function buildAdvancedSolo(body, native, readOnly = false, algorithm = false) {
        const names = algorithm ? {mhGeneralSettings:"Song selection",mhQuizSettings:"Song filters",mhAnimeSettings:"Anime filters"} :
            {mhModeSettings:"Mode",mhGeneralSettings:"General",mhQuizSettings:"Quiz",mhAnimeSettings:"Anime"};
        const sections = Array.from(native.querySelectorAll(".mhSettingContainer:not(.amh-room-only,.amh-room-identity-source)"));
        const swap = body.querySelector("#mhSwapModeButton");
        let switchButton;
        if (swap && !readOnly && !algorithm) {
            switchButton = document.createElement("button"); switchButton.type="button";
            switchButton.className="amh-community-switch";
            switchButton.onclick=()=>swap.click();
            swap.after(switchButton);
        }
        // AMQ can leave a bordered room-identity section ahead of Mode in solo rooms.
        const mode = native.querySelector("#mhModeSettings");
        const collapsed = [];
        if (mode) {
            for (let el=mode.previousElementSibling;el;el=el.previousElementSibling) {
                if (names[el.id] || el.matches("input,button,select,nav,.amh-room-preview-identity") || el.contains(swap)) continue;
                const visible = Array.from(el.querySelectorAll("input,button,select,[role=button],label,h2,h3,h4"))
                    .some(control=>control.getClientRects().length && !(body.closest(".soloMode") && control.closest("#mhRoomNameRow,.amh-room-only")));
                if (!visible && !el.innerText?.trim()) {
                    el.classList.add("amh-setup-empty");collapsed.push(el);
                }
            }
        }
        const buttons = [], widgets = [];
        const filterHeaders = [];
        for (const panel of native.querySelectorAll("#mhVintageFilter,#mhGenreFilter,#mhTagFilter")) {
            const column = panel.closest('[class*="col-"]') || panel.parentElement;
            const shuffle = column.querySelector(".mhRandomizeContainer");
            const caption = Array.from(column.querySelectorAll("label")).find(label =>
                !panel.contains(label) && !label.closest(".customCheckbox") &&
                (label.compareDocumentPosition(panel) & Node.DOCUMENT_POSITION_FOLLOWING));
            if (!shuffle || !caption || column.querySelectorAll("#mhVintageFilter,#mhGenreFilter,#mhTagFilter").length !== 1) continue;
            const header = document.createElement("div");
            header.className = "amh-filter-heading";
            const marker = document.createComment("AMQ randomize");
            shuffle.before(marker);
            caption.before(header);
            header.append(caption,shuffle);
            filterHeaders.push({caption,shuffle,header,marker});
        }
        let nav;
        // Only replace AMQ's jump links if all native sections can be represented.
        const pages = sections.filter(section=>!collapsed.includes(section) && (!algorithm ||
            (names[section.id] && !section.closest(".quizBuilderHidden"))));
        if (pages.length && pages.every(section => names[section.id])) {
            nav = document.createElement("nav");
            nav.className = "amh-solo-sections";
            nav.setAttribute("aria-label",algorithm ? "Algorithm settings sections" : "Advanced settings sections");
            body.prepend(nav);
            pages.forEach((section,index) => {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = names[section.id];
                button.setAttribute("aria-controls",section.id);
                button.setAttribute("aria-pressed",String(index === 0));
                section.classList.toggle("amh-solo-other-section",index !== 0);
                button.onclick = () => {
                    pages.forEach((other,i) => {
                        other.classList.toggle("amh-solo-other-section",i !== index);
                        buttons[i].setAttribute("aria-pressed",String(i === index));
                    });
                    native.scrollTop = 0;
                    hostModal.relayout();
                };
                buttons.push(button);
                nav.append(button);
            });
        }
        // A discrete slider already provides translated labels, legal values and change handlers.
        for (const input of native.querySelectorAll("input, div[id]")) {
            const model = window.jQuery(input).data("slider");
            const ticks = model?.options?.ticks;
            if (model?.element !== input || !ticks?.length || ticks.length > 8 || Array.isArray(model.getValue())) continue;
            const track = model.getElement(), labels = track.querySelectorAll(".slider-tick-label");
            if (labels.length !== ticks.length) continue;
            const group = document.createElement("div");
            group.className = "amh-solo-native-choices";
            const choices = Array.from(labels,(label,i) => {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = label.textContent.trim();
                button.onclick = () => {model.setValue(ticks[i],false,true); refresh();};
                group.append(button);
                return button;
            });
            track.after(group);
            track.classList.add("amh-solo-native-track");
            widgets.push({model,track,group,choices,ticks,labels});
        }
        function refresh() {
            if (switchButton) {
                const label = body.closest(".communityMode") ? "Standard Quiz" : "Community Quiz";
                if (switchButton.textContent!==label) switchButton.textContent=label;
                switchButton.disabled = swap.matches(".disabled,[disabled]");
            }
            for (const {model,choices,ticks,labels} of widgets) {
                choices.forEach((btn,i) => {
                    const label = labels[i].textContent.trim();
                    if (btn.textContent !== label) btn.textContent = label;
                    btn.setAttribute("aria-pressed",String(model.getValue() === ticks[i]));
                    const disabled = readOnly || !model.isEnabled();
                    if (btn.disabled !== disabled) btn.disabled = disabled;
                });
            }
        }
        return {refresh,dispose() {
            switchButton?.remove();
            collapsed.forEach(el=>el.classList.remove("amh-setup-empty"));
            for (const {caption,shuffle,header,marker} of filterHeaders) {
                header.replaceWith(caption);
                marker.replaceWith(shuffle);
            }
            nav?.remove();
            sections.forEach(section => section.classList.remove("amh-solo-other-section"));
            for (const {group,track} of widgets) {group.remove(); track.classList.remove("amh-solo-native-track");}
        }};
    }
    bindSoloSetup(byId("mhHostModal"));
    if (window.jQuery) window.jQuery(document).on("show.bs.modal","#mhHostModal",function () {
        bindSoloSetup(this);
    });


    function setupCommunityWindow(win) {
        const header = win?.querySelector("#cqsHeaderContainer");
        if (!header || header.classList.contains("amh-drag-handle")) return;
        const reset = bindTitleDrag(win, header, document.documentElement, () => !win.classList.contains("quizSelect"));
        new MutationObserver(() => {
            if (win.matches(".hide,[hidden],.quizSelect")) reset();
        }).observe(win, {attributes:true, attributeFilter:["class","hidden"]});
        const tiles = win.querySelector("#cqsQuizContainerTileEntries");
        if (!tiles) return;
        bindCommunityCreator(win,header);
        const close=win.querySelector("#cqsCloseButton");
        if (close) {
            header.append(close);
            close.setAttribute("aria-label","Close Community Quizzes");
        }
        const title=win.querySelector("#cqsSideTitle");
        if (title) {
            const heading=document.createElement("div");
            heading.className="amh-quiz-heading";
            title.before(heading);
            for (const item of [title,win.querySelector("#cqsSideQuizId"),win.querySelector("#cqsReportButton")]) {
                if (item) heading.append(item);
            }
            heading.querySelector("#cqsReportButton")?.setAttribute("aria-label","Report quiz");
        }
        const filters=win.querySelector("#cqsFilterContainer");
        function syncFilter(option) {
            const key=(option.id.replace(/^cqsFilter(?:Option)?/,"") || option.textContent.trim()).toLowerCase();
            option.dataset.filterKey=key;
            const threeStep=["op","ed","in"].includes(key);
            const state=threeStep ? (option.classList.contains("excluded") ? "exclude" :
                option.classList.contains("included") ? "include" : "any") :
                (option.classList.contains("selected") ? "on" : "off");
            option.dataset.filterState=state;
            option.setAttribute("role","button");
            option.setAttribute("aria-label",threeStep ? option.textContent.trim()+" · "+state : option.textContent.trim());
            if (!threeStep) option.setAttribute("aria-pressed",String(state==="on"));
            option.tabIndex=option.closest(".disabled") ? -1 : 0;
        }
        if (filters) {
            const update=()=>filters.querySelectorAll(".cqsFilterOption").forEach(syncFilter);
            update();
            new MutationObserver(update).observe(filters,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
            filters.addEventListener("keydown",event=>{
                const option=event.target.closest(".cqsFilterOption");
                if (!option || option.matches("button") || option.closest(".disabled") || !["Enter"," "].includes(event.key)) return;
                event.preventDefault();
                if (!event.repeat) option.click();
            });
        }
        const tiers = [null, "bronze", "silver", "gold", "diamond"];
        const chipSelector=".cqsQuizEntryTag,.cqsSideTag,#cqsSideDifficulty,#cqsSideSelection";
        function paintChip(chip) {
            const value=chip.textContent.trim();
            const key=chip.getAttribute("data-i18n")?.split(".").pop() || value;
            chip.dataset.amhChip=value && value!=="-" ? key.toLowerCase().replace(/\s+/g,"_") : "empty";
        }
        function watchChips(root) {
            if (!root) return;
            root.querySelectorAll(chipSelector).forEach(paintChip);
            new MutationObserver(records=>{
                const changed=new Set();
                for (const {target,addedNodes} of records) {
                    const chip=(target.nodeType===1 ? target : target.parentElement)?.closest(chipSelector);
                    if (chip) changed.add(chip);
                    for (const node of addedNodes) {
                        if (node.nodeType!==1) continue;
                        if (node.matches(chipSelector)) changed.add(node);
                        node.querySelectorAll(chipSelector).forEach(el=>changed.add(el));
                    }
                }
                changed.forEach(paintChip);
            }).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["data-i18n"]});
        }
        watchChips(tiles);
        watchChips(win.querySelector("#cqsSideQuizDisplay"));
        bindCommunityHighscores(win);
        function syncMedals() {
            if (typeof customQuizBrowser === "undefined") return;
            // AMQ replaces quizTiles with the user's quizzes after inserting its creation tile.
            const creation=customQuizBrowser.quizDisplayer?.createQuizTile?.$body?.[0];
            if (creation?.parentElement===tiles) creation.remove();
            tiles.querySelectorAll(":scope > .flexLineBreak").forEach(node=>node.remove());
            for (const tile of customQuizBrowser.quizDisplayer?.quizTiles || []) {
                const card = tile.$body?.[0];
                if (!card || !tiles.contains(card)) continue;
                if (tile.CREATE_NEW_TILE) {card.remove();continue;}
                if (tile.difficultyText) card.dataset.difficulty=tile.difficultyText.toLowerCase();
                const tags=card.querySelector(".cqsQuizEntryTagContainer");
                const difficulty=card.querySelector(".cqsQuizEntryDifficulity");
                if (tags && difficulty && difficulty.parentElement!==tags) tags.prepend(difficulty);
                // Read the reward AMQ already resolved for this version, even before its image loads.
                const assetTier = tile.imagePreloader?.src?.match(/\/(bronze|silver|gold|diamond)\.webp(?:[?#]|$)/i)?.[1];
                const medal = tile.played && !card.querySelector(".cqsQuizEntryBadge.locked") &&
                    (assetTier?.toLowerCase() || tiers[tile.bestNonVersionResultTier]);
                if (medal) {
                    card.dataset.amhMedal = medal;
                    card.setAttribute("aria-description", medal + " medal");
                } else if (card.hasAttribute("data-amh-medal")) {
                    delete card.dataset.amhMedal;
                    card.removeAttribute("aria-description");
                }
            }
        }
        // AMQ builds and recycles tiles in batches, including after filter and version changes.
        new MutationObserver(syncMedals).observe(tiles, {childList:true});
        syncMedals();
    }
    setupCommunityWindow(byId("customQuizSelectorWindow"));

    function bindCommunityCreator(win,header) {
        const native=win.querySelector("#cqsCreatorButtonContainer");
        const grid=win.querySelector("#cqsQuizContainerInner");
        if (!native || !grid) return;
        const actions=document.createElement("div");
        actions.className="amh-quiz-actions";
        const mine=document.createElement("button"), create=document.createElement("button");
        mine.type=create.type="button";
        mine.textContent="My Quizzes";create.textContent="Create New Quiz";
        actions.append(mine,create);header.append(actions);
        native.classList.add("amh-native-creator");
        const slots=win.querySelector("#cqsSlotInfoContainerOuter");
        const filters=win.querySelector("#cqsFilterContainer");
        const category=win.querySelector("#cqsCategorySelector");
        if (slots && filters) filters.after(slots);
        let pending=false, timer;
        function finish() {
            pending=false;clearTimeout(timer);
            create.disabled=false;create.textContent="Create New Quiz";
        }
        function sync() {
            if (typeof customQuizBrowser==="undefined") return;
            const active=!!customQuizBrowser.createMode;
            mine.setAttribute("aria-pressed",String(active || category?.value==="myquizzes"));
            if (!pending) return;
            if (!active || win.matches(".hide,.hidden,.quizSelect,[hidden]")) {finish();return;}
            if (grid.classList.contains("builderMode")) {
                finish();
                if (customQuizBrowser.quizDisplayer.checkCanCreateNewQuiz()) customQuizBrowser.enterQuizCreator();
            }
        }
        mine.onclick=()=>{
            finish();
            if (category && (category.value==="myquizzes" || (typeof customQuizBrowser!=="undefined" && customQuizBrowser.createMode))) {
                if (typeof customQuizBrowser!=="undefined" && customQuizBrowser.createMode) customQuizBrowser.setBrowseMode();
                category.value="public";
                category.dispatchEvent(new Event("change",{bubbles:true}));
            } else native.click();
            sync();
        };
        create.onclick=()=>{
            if (pending || typeof customQuizBrowser==="undefined" || !customQuizBrowser.quizDisplayer) return;
            if (typeof guestRegistrationController!=="undefined" && guestRegistrationController.isGuest) {native.click();return;}
            pending=true;create.disabled=true;create.textContent="Loading…";
            // AMQ calculates available slots when it receives the user's builder quizzes.
            if (!customQuizBrowser.createMode) native.click();
            timer=setTimeout(()=>{finish();if (typeof messageDisplayer!=="undefined") messageDisplayer.displayMessage("Couldn’t load quiz slots","Reopen My Quizzes and try again.");},15000);
            sync();
        };
        const observe=new MutationObserver(sync);
        category?.addEventListener("change",sync);
        for (const el of [win,grid]) observe.observe(el,{attributes:true,attributeFilter:["class","hidden"]});
        sync();
    }

    function bindCommunityHighscores(win) {
        const panel=win.querySelector("#cqsSideContainer");
        if (!panel?.querySelector(".cqsHighscoreContainer")) return;
        const controls=".cqsHighscoreFriendButton,.cqsHighscorePersonalButton,.cqsHighscoreMultipleChoiceToggle";
        const mc=panel.querySelector(".cqsHighscoreMultipleChoiceToggle");
        if (mc) {
            const label=document.createElement("span");
            label.textContent="Multiple choice";
            mc.replaceChildren(label);
        }
        function sync() {
            for (const button of panel.querySelectorAll(controls)) {
                button.setAttribute("role","button");
                button.tabIndex=0;
                button.setAttribute("aria-pressed", String(button.classList.contains(button===mc ? "active" : "selected")));
            }
            const scores=Array.from(panel.querySelectorAll(".cqsHighscoreScoreColumn .cqsHighscoreRow"));
            const names=panel.querySelectorAll(".cqsHighscoreNameColumn .cqsHighscoreRow");
            const values=scores.map(row=>Number(row.textContent.trim()));
            const ranks=new Map();
            values.filter(Number.isFinite).sort((a,b)=>b-a).forEach((value,index)=>{
                if (!ranks.has(value)) ranks.set(value,index+1);
            });
            for (const [i,score] of scores.entries()) {
                const name=names[i];
                if (!name) continue;
                const mine=typeof selfName==="string" && name.textContent.trim()===selfName;
                score.dataset.rank=ranks.get(values[i]) ?? "–";
                score.toggleAttribute("data-amh-self",mine);
                name.toggleAttribute("data-amh-self",mine);
                name.setAttribute("role","button");name.tabIndex=0;
            }
        }
        panel.addEventListener("keydown",event=>{
            if (!event.target.closest(controls+",.cqsHighscoreName") || event.target.closest("button,a[href]")) return;
            if (event.key==="Enter" || event.key===" ") {
                event.preventDefault();if (!event.repeat) event.target.click();
            }
        });
        new MutationObserver(sync).observe(panel,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]});
        sync();
    }

    function setupLeaderboard(modal) {
        bindMovableDialog(modal);
        const body = modal?.querySelector(".modal-body");
        if (!body || modal.querySelector(".amh-standing")) return;
        const panels = Array.from(body.querySelectorAll(".lbmBoardContainer"));
        if (panels.length !== 2) return;
        const summary = document.createElement("section");
        summary.className = "amh-standing";
        summary.setAttribute("aria-label", "Your standings");
        summary.innerHTML = `<button class="amh-standing-player" type="button"><small>Your standings</small><strong></strong></button>
            <div><small>Level rank</small><strong class="amh-level-rank"></strong></div>
            <div><small class="amh-ranked-region">Ranked</small><strong class="amh-ranked-position"></strong></div>`;
        const searchBox = document.createElement("label");
        searchBox.className = "amh-leader-search";
        searchBox.innerHTML = '<i class="fa fa-search" aria-hidden="true"></i><input type="search" aria-label="Search leaderboard players" placeholder="Search players" autocomplete="off" spellcheck="false">';
        const tools = document.createElement("div");
        tools.className = "amh-leader-tools";
        tools.append(summary, searchBox);
        body.before(tools);
        const input = searchBox.querySelector("input");
        const player = summary.querySelector("button");
        player.addEventListener("click", () => {
            if (typeof selfName === "string") playerProfileController.loadProfile(selfName, window.jQuery(player), {}, () => {}, true, false);
        });
        const groups = [
            {panel:panels.find(p => p.querySelector("#lbmSelfList")), model:"levelLeaderboard",
                lists:[["self","lbmSelfList"],["friends","lbmFriendsList"],["top","lbmTopList"]]},
            {panel:panels.find(p => p.querySelector("#lbmRankedAllList")), model:"rankedLeaderboard",
                lists:[["all","lbmRankedAllList"],["friends","lbmRankedFriendsList"],["champs","lbmRankedChampsList"]]}
        ];
        let pending = 0;
        function schedule() {
            if (!pending) pending = requestAnimationFrame(() => { pending = 0; refresh(); });
        }
        function refresh() {
            if (typeof leaderboardModule === "undefined") return;
            const who = typeof selfName === "string" ? selfName : "";
            const levelLists = leaderboardModule.levelLeaderboard?.currentEntryMap || {};
            const rankedLists = leaderboardModule.rankedLeaderboard?.currentEntryMap || {};
            const own = entries => entries?.find(entry => entry.name === who);
            const position = (number, loaded) => number != null && Number(number) > 0 ? "#" + number : loaded ? "Unlisted" : "Loading…";
            player.querySelector("strong").textContent = who || "Your profile";
            player.disabled = !who;
            summary.querySelector(".amh-level-rank").textContent = position(own(levelLists.self)?.rank, levelLists.self);
            const region = {1:"Central",2:"West",3:"East"}[leaderboardModule.currentRankedRegion];
            summary.querySelector(".amh-ranked-region").textContent = region ? "Ranked · " + region : "Ranked";
            summary.querySelector(".amh-ranked-position").textContent = position(own(rankedLists.all)?.position, rankedLists.all);
            const needle = input.value.trim().toLowerCase();
            for (const group of groups) {
                if (!group.panel) continue;
                const model = leaderboardModule[group.model];
                for (const [key,id] of group.lists) {
                    const list = byId(id);
                    if (!list) continue;
                    if (list.hasAttribute("data-ps-id")) window.jQuery(list).perfectScrollbar("destroy");
                    const active = !list.matches(".hide,.hidden,[hidden]");
                    group.buttons.get(id)?.setAttribute("aria-pressed", String(active));
                    if (!active) continue;
                    const entries = model?.currentEntryMap[key];
                    if (!entries) { group.empty.hidden = true; continue; }
                    let count = 0;
                    // AMQ renders the DOM in the order of its entries and binds each profile click to its row.
                    list.querySelectorAll(".lbmBoardEntry").forEach((row, index) => {
                        const entry = entries[index];
                        const name = entry?.name;
                        if (entry && !row.firstElementChild?.classList.contains("amh-rank-value")) {
                            const rank = document.createElement("span");
                            rank.className = "amh-rank-value";
                            rank.textContent = model.formatRankFunction(entry);
                            const score = document.createElement("strong");
                            score.textContent = model.formatScoreFunction(entry);
                            const player = document.createElement("span");
                            player.textContent = name;
                            row.replaceChildren(rank, score, player);
                            row.classList.add("amh-leader-row");
                        }
                        const filtered = !!needle && !!name && !name.toLowerCase().includes(needle);
                        row.toggleAttribute("data-amh-filtered", filtered);
                        if (!filtered) count++;
                    });
                    group.empty.hidden = count > 0;
                    if (!count) group.empty.textContent = needle ? "No matching players in this tab." : "No standings in this tab.";
                }
            }
        }
        for (const group of groups) {
            if (!group.panel) continue;
            group.empty = document.createElement("p");
            group.empty.className = "amh-leader-empty";
            group.empty.setAttribute("role","status");
            group.empty.hidden = true;
            group.buttons = new Map();
            const board = group.panel.querySelector(".lbmBoard");
            if (board) {
                const headings = document.createElement("div");
                headings.className = "amh-leader-headings";
                const metric = group.model === "levelLeaderboard" ? "Level" : "Score";
                headings.innerHTML = `<span>Rank</span><span>${metric}</span><span>Player</span>`;
                const bar = document.createElement("div");
                bar.className = "amh-leader-tabs";
                bar.setAttribute("role", "group");
                bar.setAttribute("aria-label", metric === "Level" ? "Level standings" : "Ranked standings");
                const originals = [];
                for (const [key, id] of group.lists) {
                    const original = byId(id.replace(/List$/, "Tab"));
                    if (!original) continue;
                    originals.push(original);
                    const button = document.createElement("button");
                    button.type = "button";
                    button.textContent = original.textContent.trim() || key;
                    button.setAttribute("aria-controls", id);
                    button.addEventListener("click", () => original.click());
                    bar.append(button);
                    group.buttons.set(id, button);
                }
                // Some AMQ layouts use angled tabs inside the board itself.
                // Hide their chrome but keep the original controls bound to the game.
                let oldBar = originals[0]?.parentElement;
                while (oldBar && oldBar !== group.panel && !originals.every(tab => oldBar.contains(tab))) oldBar = oldBar.parentElement;
                if (oldBar && oldBar !== group.panel && !group.lists.some(([,id]) => oldBar.contains(byId(id))) &&
                    !oldBar.contains(group.panel.querySelector(".lbmBoardTitle"))) oldBar.classList.add("amh-native-leader-tabs");
                else originals.forEach(el => el.classList.add("amh-native-leader-tabs"));
                // Keep AMQ's bound list nodes. Its board also reserves space for the old tab strip.
                const viewport = document.createElement("div");
                viewport.className = "lbmBoard amh-board-viewport";
                board.before(bar, headings, viewport);
                for (const [, id] of group.lists) {
                    const list = byId(id);
                    if (list) viewport.append(list);
                }
                if (board.parentElement !== viewport) board.classList.add("amh-native-leader-tabs");
                viewport.append(group.empty);
            }
            if (!board) group.panel.append(group.empty);
            for (const [,id] of group.lists) {
                const list = byId(id);
                if (list) new MutationObserver(schedule).observe(list,{childList:true,attributes:true,attributeFilter:["class"]});
            }
        }
        input.addEventListener("input", () => {
            refresh();
            for (const group of groups) for (const [,id] of group.lists) {
                const list = byId(id); if (list) list.scrollTop = 0;
            }
        });
        modal.addEventListener("change", schedule);
        new MutationObserver(schedule).observe(modal,{attributes:true,attributeFilter:["class","style"]});
        schedule();
    }
    setupLeaderboard(byId("leaderboardModal"));
    if (window.jQuery) window.jQuery(document).on("show.bs.modal", "#leaderboardModal", function () { setupLeaderboard(this); });

    // Keep AMQ's inputs, tab handlers, slider widgets and localization targets alive.
    function arrangeSettings(settings) {
        if (!settings || settings.classList.contains("amh-settings-ready")) return;
        const content = settings.querySelector(".modal-content");
        const nav = content?.querySelector(".tabContainer");
        const panes = Array.from(content?.querySelectorAll(".settingContentContainer") || []);
        if (!nav || !panes.length) return;
        const bodies = new Set(panes.map(pane => {
            let body = pane;
            while (body.parentElement !== content) body = body.parentElement;
            return body;
        }));
        if ([...bodies].some(body => body.matches(".modal-header"))) return;
        content.insertBefore(nav, [...bodies][0]);
        for (const body of bodies) body.classList.add("amh-settings-body");
        for (const pane of panes) {
            if (pane.querySelector("#smAutoSubmit")) groupGameSettings(pane);
            else arrangeCategorySections(pane);
            if (pane.querySelector("#aniListUserNameInput")) {
                pane.classList.add("amh-anime-list");
                mergeListPreferences(pane);
            }
            if (pane.querySelector("#settingAudioGeneralMaster")) pane.classList.add("amh-audio");
            styleSettingSwitches(pane);
            for (const control of pane.querySelectorAll("#smParticle,#smDisableFloatText,#smNameEffectInFriendList")) {
                const column = control.closest("[class*='col-']");
                const row = column?.closest(".row");
                if (!row) continue;
                row.classList.add("amh-visual-rows");
                column.classList.add("amh-visual-field");
                if (control.id !== "smParticle") control.closest(".amh-switch-row")?.classList.add("amh-visual-switch");
            }
            if (pane.querySelector(".amh-game-grid")) arrangeGameSubgroups(pane);
            for (const row of pane.querySelectorAll(".amh-game-subgroup .amh-switch-row, .amh-entry-option, .amh-visual-switch")) {
                compactCheckboxRow(row);
            }
            for (const [first, last] of [
                ["aniListUserNameInput", "aniListLastUpdateDate"], ["malUserNameInput", "malLastUpdateDate"],
                ["kitsuUserNameInput", "kitsuLastUpdated"], ["animeOshiUserNameInput", "animeOshiLastUpdateDate"],
                ["settingAudioGeneralMaster", "settingAudioGeneralNotifications"],
                ["settingAudioNexusMaster", "settingAudioNexusSfx"]
            ]) {
                const start = pane.querySelector("#" + first);
                const end = pane.querySelector("#" + last);
                if (!start || !end) continue;
                let box = start.parentElement;
                while (box !== pane && !box.contains(end)) box = box.parentElement;
                if (box !== pane && box.querySelectorAll("input[id$=UserNameInput],input[id$=Master]").length === 1) {
                    box.classList.add("amh-settings-block");
                }
            }
            if (pane.classList.contains("amh-anime-list")) arrangeAccounts(pane);
        }
        nav.addEventListener("click", event => {
            if (event.target.closest(".tab")) for (const body of bodies) body.scrollTop = 0;
        });
        for (const tab of nav.querySelectorAll(".tab")) {
            if (tab.matches("button,a[href],[tabindex]")) continue;
            tab.tabIndex = 0;
            tab.setAttribute("role", "button");
            tab.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); tab.click(); }
            });
        }
        settings.classList.add("amh-settings-ready");
        design.install(settings, nav, content);
    }

    function groupGameSettings(pane) {
        const groups = [
            ["Language & anime", "#smLanguageDropdownContainer,#smLanguageMainOption,#smAnimeLink,#smShowName"],
            ["Quiz answers", "#smAutoSubmit,#smShowListNumber,#smShowAnswerTime,#smAutoSkipGuess,#smAutoSkipReplay,#smShowTeamAnswersInChat"],
            ["Social & privacy", "#smDisableEmojis,#smAnonStatus,#smBlockNonFriendDms,#smBlockFriendRequests,#smBlockNonGameInvites"],
            ["Sound & video", "#smSoundEqualizingSwitch,#smSoundEqualizingMaxVolume,#smAutoHideOpenings,#smAutoHideEndings,#smAutoHideInserts,#smAutoHideUnwatched,#smAutoHideHighRisk"]
        ];
        const sections = new Map();
        function place(block) {
            const matches = groups.filter(([, selector]) => block.querySelector(selector));
            if (matches.length === 1) {
                const [title] = matches[0];
                let section = sections.get(title);
                if (!section) {
                    section = document.createElement("section");
                    section.className = "amh-setting-group";
                    const heading = document.createElement("h3");
                    heading.textContent = title;
                    section.append(heading);
                    sections.set(title, section);
                }
                section.append(block);
            } else if (matches.length > 1 && block.matches(".row,.container,.container-fluid,.modal-body,.text-center,[class*='col-'],div:not([id]):not([class])")) {
                // Split layout wrappers only. Unrecognized and extension controls stay in place.
                Array.from(block.children).forEach(place);
                if (!block.children.length && !block.textContent.trim()) block.remove();
            }
        }
        Array.from(pane.children).forEach(place);
        if (!sections.size) return;
        const grid = document.createElement("div");
        grid.className = "amh-game-grid";
        grid.append(...groups.map(([title]) => sections.get(title)).filter(Boolean));
        pane.prepend(grid);
        arrangeEqualizer(pane);
    }

    function arrangeGameSubgroups(pane) {
        for (const [titleId, ids] of [
            ["smAutoSkipLabel", ["smAutoSkipGuess","smAutoSkipReplay"]],
            ["smBlockNonFriendActionsLabel", ["smBlockNonFriendDms","smBlockFriendRequests","smBlockNonGameInvites"]],
            ["smAutoHideVideoLabel", ["smAutoHideOpenings","smAutoHideEndings","smAutoHideInserts","smAutoHideUnwatched","smAutoHideHighRisk"]]
        ]) {
            const title = pane.querySelector("#" + titleId);
            const card = title?.closest(".amh-setting-group");
            if (!card) continue;
            const rows = ids.map(id => byId(id)?.closest(".amh-switch-row")).filter(row => row && card.contains(row));
            if (!rows.length) continue;
            const section = document.createElement("section");
            section.className = "amh-game-subgroup";
            section.setAttribute("aria-labelledby", title.id);
            const heading = document.createElement("h4");
            heading.append(title);
            section.append(heading, ...new Set(rows));
            card.append(section);
        }
        const advanced = pane.querySelector(".amh-equalizer-level");
        const row = pane.querySelector(".amh-equalizer-row");
        if (row && advanced && !advanced.contains(row)) {
            const card = row.closest(".amh-setting-group");
            if (card) {
                card.querySelector(":scope > h3").after(row, advanced);
                const video = card.querySelector(".amh-game-subgroup:has(#smAutoHideVideoLabel)");
                if (video) advanced.after(video);
            }
        }
    }

    function arrangeGraphics(settings) {
        const root = settings.querySelector("#smColorSettings");
        if (!root) return;
        const targets = [
            ["Color", "Text color"], ["Shadow", "Shadow color"], ["Scorebox", "Scoreboard"],
            ["Name", "Player name"], ["Point", "Score"], ["Level", "Level"], ["Chat", "Chat"],
            ["Spec", "Spectator list and lobby"]
        ];
        const palettes = targets.map(([key, title]) => [title, "smColorSelf" + key, "smColorFriend" + key]);
        const ranked = [
            ["Hide ranked color", "smRemoveFriendColor", "smRemoveColor"],
            ["Hide ranked glow", "smRemoveFriendGlow", "smRemoveGlow"],
            ["Override ranked color", "smOverrideRankedColor", null]
        ];
        for (const [id, name, columns, rows] of [
            ["smColorTable", "Player colors", ["Me","Friends"], palettes],
            ["smDisableRankedRewardEffects", "Ranked effects in chat", ["Friends","Other players"], ranked]
        ]) {
            const table = root.querySelector("#" + id);
            if (!table || table.classList.contains("amh-graphics-table")) continue;
            const inputs = rows.flatMap(([, left,right]) => [left,right]).filter(Boolean);
            if (!inputs.every(key => table.querySelector("#" + key)?.closest("td")) ||
                table.querySelectorAll("input").length !== inputs.length) continue;
            const head = document.createElement("thead");
            const labels = head.insertRow();
            for (const text of ["Setting", ...columns]) {
                const label = document.createElement("th");
                label.scope = "col";
                label.textContent = text;
                labels.append(label);
            }
            const body = document.createElement("tbody");
            for (const [text, ...keys] of rows) {
                const tr = body.insertRow();
                const label = document.createElement("th");
                label.scope = "row";
                label.textContent = text;
                tr.append(label);
                keys.forEach((key, index) => {
                    if (!key) { tr.insertCell().textContent = "—"; return; }
                    const input = byId(key);
                    // The color picker saves through a change listener on its original table cell.
                    const td = input.closest("td");
                    td.removeAttribute("width");
                    input.setAttribute("aria-label", columns[index] + " · " + text);
                    tr.append(td);
                });
            }
            const caption = document.createElement("caption");
            caption.textContent = name;
            table.replaceChildren(caption, head, body);
            table.classList.add("amh-graphics-table");
        }
        if (root.querySelector(".amh-graphics-table")) {
            root.classList.add("amh-graphics-colors");
            const title = root.closest(".amh-settings-section")?.firstElementChild;
            if (title?.textContent === "Player colors") title.textContent = "Colors & ranked effects";
            const events = root.querySelector("#smSystemColorTable");
            if (events && !events.caption) events.createCaption().textContent = "Room activity";
        }
    }

    function arrangeEqualizer(pane) {
        const control = pane.querySelector("#smSoundEqualizingSwitch");
        const caption = pane.querySelector("#smSoundEqualizingLabel");
        const advanced = pane.querySelector("#smSoundEqualizingAdvancedContainer");
        if (!control || !caption || !advanced) return;
        const row = document.createElement("div");
        row.className = "amh-equalizer-row";
        caption.before(row);
        row.append(caption, control);
        if (!advanced.contains(row)) row.after(advanced);
        advanced.classList.add("amh-equalizer-level");
        const volumeLabel = advanced.querySelector("#smSoundEqualizingMaxVolumeLabel");
        if (volumeLabel) advanced.prepend(volumeLabel);
        control.tabIndex = 0;
        control.setAttribute("role", "switch");
        control.setAttribute("aria-labelledby", caption.id);
        const sync = () => {
            control.setAttribute("aria-checked", String(control.classList.contains("active")));
            const select = advanced.querySelector("select.amh-setting-choice");
            if (select) {
                const slider = window.jQuery(byId("smSoundEqualizingMaxVolume")).data("slider");
                select.disabled = advanced.classList.contains("disabled") || slider?.isEnabled() === false;
            }
        };
        sync();
        control.addEventListener("keydown", event => {
            if (!control.matches("button,input") && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                if (!event.repeat) control.click();
            }
        });
        const changes = new MutationObserver(sync);
        for (const node of [control, advanced]) changes.observe(node, {attributes:true, attributeFilter:["class"]});
    }
    function arrangeCategorySections(pane) {
        const providers = "input[id$='UserNameInput']";
        const categories = pane.querySelector(providers) ? [
            ["Linked accounts", providers],
            ["Sharing", "#malShareEntriesCheckbox,#shareScoreCheckbox"],
            ["Custom list", "#smCustomListModeContainer,.smCustomListModeOption"],
            ["Included entries", "#includeWatchingCheckbox,#includeCompletedCheckbox"]
        ] : pane.querySelector("#smParticle") ? [
            ["Visual effects", "#smParticle,#smDisableFloatText,#smNameEffectInFriendList"],
            ["Player colors", "input[type=color]"]
        ] : pane.querySelector("#settingAudioGeneralMaster") ? [
            ["Volume", "[id^=settingAudio]"],
            ["Notification sounds", "input[type=checkbox]"]
        ] : null;
        if (!categories) return;
        let host = pane;
        while (host.children.length === 1 && host.firstElementChild.matches(".container,.container-fluid,.modal-body,div:not([id]):not([class])")) {
            host = host.firstElementChild;
        }
        let current, currentTitle;
        for (const block of Array.from(host.childNodes)) {
            if (!block.textContent.trim() && block.nodeType !== Node.ELEMENT_NODE) continue;
            const isElement = block.nodeType === Node.ELEMENT_NODE;
            if (isElement && block.matches("script,style,template")) continue;
            const match = isElement && categories.find(([, selector]) => block.matches(selector) || block.querySelector(selector));
            const titleNode = isElement && block.matches("h2,h3,h4") && !block.querySelector("button,input,a") && !block.hasAttribute("onclick");
            const title = titleNode ? block.textContent.trim() : match?.[0] || currentTitle || categories[0][0];
            if (!current || (title.toLowerCase() !== currentTitle.toLowerCase() && !(match && current?.dataset.nativeTitle === "true"))) {
                current = document.createElement("section");
                current.className = "amh-settings-section";
                block.before(current);
                if (!titleNode) {
                    const heading = document.createElement("h3");
                    heading.textContent = title;
                    current.append(heading);
                }
                currentTitle = title;
            }
            current.append(block);
            if (isElement && block.classList.contains("row")) block.classList.add("amh-settings-section-row");
            if (titleNode) current.dataset.nativeTitle = "true";
            else if (match) delete current.dataset.nativeTitle;
        }
    }

    function arrangeAccounts(pane) {
        const cards = Array.from(pane.querySelectorAll(".amh-settings-block")).filter(card => card.querySelector("input[id$=UserNameInput]"));
        if (!cards.length) return;
        const sections = Array.from(pane.querySelectorAll(".amh-settings-section")).filter(section =>
            section.firstElementChild?.textContent.trim() === "Linked accounts");
        const destination = sections[0] || cards[0].closest(".amh-settings-section");
        if (!destination) return;
        const grid = document.createElement("div");
        grid.className = "amh-account-grid";
        destination.append(grid);
        for (const card of cards) {
            const row = card.parentElement;
            grid.append(card);
            if (row.matches(".row") && !row.childElementCount && !row.textContent.trim()) row.remove();
        }
        for (const section of sections.slice(1)) {
            const content = Array.from(section.childNodes).filter(node => node !== section.firstElementChild);
            const hasContent = content.some(node => node.textContent.trim() || (node.nodeType === 1 &&
                (node.matches("input,button,select,textarea,a,img") || node.querySelector("input,button,select,textarea,a,img"))));
            if (!hasContent) section.remove();
        }
    }

    function mergeListPreferences(pane) {
        const sharing = "#malShareEntriesCheckbox,#shareScoreCheckbox";
        const included = "#includeWatchingCheckbox,#includeCompletedCheckbox,#includeOnHoldCheckbox,#includeDroppedCheckbox,#includePlanningCheckbox";
        const first = pane.querySelector(sharing) || pane.querySelector(included);
        if (!first) return;
        const group = document.createElement("section");
        group.className = "amh-settings-section amh-list-preferences";
        const title = document.createElement("h3");
        title.textContent = "List preferences";
        group.append(title);
        const source = first.closest(".amh-settings-section");
        (source || pane.firstElementChild).before(group);
        const oldSections = new Set();
        for (const [name, selector] of [["Sharing", sharing], ["Included entries", included]]) {
            const boxes = Array.from(pane.querySelectorAll(selector));
            if (!boxes.length) continue;
            const heading = document.createElement("h4");
            heading.textContent = name;
            const list = document.createElement("div");
            list.className = selector === sharing ? "amh-sharing-options" : "amh-entry-options";
            list.setAttribute("role", "group");
            heading.id = list.className + "-title";
            list.setAttribute("aria-labelledby", heading.id);
            group.append(heading, list);
            for (const input of boxes) {
                if (group.contains(input)) continue;
                const section = input.closest(".amh-settings-section");
                if (section) oldSections.add(section);
                let block = input.parentElement;
                while (block.parentElement !== (section || pane)) {
                    const parent = block.parentElement;
                    const controls = Array.from(parent.querySelectorAll("input,select,button,textarea,.smDropdownOuterContainer,#smCustomListModeContainer"));
                    if (controls.some(other => !other.matches(selector))) break;
                    block = parent;
                }
                list.append(block);
            }
            // AMQ can place its localized caption inside the same row as the controls.
            const captionCandidates = Array.from(list.querySelectorAll("h2,h3,h4,h5,label,span,div,strong,b")).filter(node =>
                !node.querySelector("input,button,select") && (node.textContent.trim().toLowerCase() === name.toLowerCase() ||
                (selector === included && node.matches("h2,h3,h4,h5") && node.textContent.trim())));
            const captions = captionCandidates.filter(node => !captionCandidates.some(other => other !== node && other.contains(node)));
            if (captions.length) {
                const caption = captions[0];
                if (caption.matches("h2,h3,h4,h5")) {
                    heading.replaceWith(caption);
                    if (!caption.id) caption.id = heading.id;
                    list.setAttribute("aria-labelledby", caption.id);
                    caption.classList.add("amh-preference-title");
                } else heading.replaceChildren(caption);
                for (const duplicate of captions.slice(1)) duplicate.remove();
            }
        }
        for (const section of oldSections) {
            if (section.querySelector("input,button,select,textarea,[onclick],a,.smDropdownOuterContainer")) continue;
            const remaining = section.cloneNode(true);
            remaining.querySelectorAll("h2,h3,h4,h5").forEach(node => node.remove());
            if (!remaining.textContent.trim()) section.remove();
        }
    }

    function styleSettingSwitches(pane) {
        for (const tick of pane.querySelectorAll(".customCheckbox > input[type=checkbox]")) {
            const box = tick.parentElement;
            let row = box.parentElement;
            // Some AMQ rows wrap the box in a centering div before its caption.
            while (row !== pane && !row.textContent.trim() && row.parentElement.querySelectorAll("input").length === 1) {
                row = row.parentElement;
            }
            if (row === pane || !row.textContent.trim() || row.querySelectorAll("input,select,button").length !== 1) continue;
            row.classList.add("amh-switch-row");
            const list = row.closest(".amh-sharing-options,.amh-entry-options");
            if (list) {
                for (let wrapper = row.parentElement; wrapper && wrapper !== list; wrapper = wrapper.parentElement) {
                    wrapper.classList.add("amh-preference-wrapper");
                }
                if (list.classList.contains("amh-entry-options")) row.classList.add("amh-entry-option");
            }
            let branch = box;
            while (branch.parentElement !== row) branch = branch.parentElement;
            branch.classList.add("amh-switch-end");
            if (!tick.getAttribute("aria-label") && !tick.getAttribute("aria-labelledby")) {
                tick.setAttribute("aria-label", row.textContent.trim());
            }
            row.addEventListener("click", event => {
                if (event.defaultPrevented || event.target.closest("label,input,button,a,.customCheckbox,[onclick]")) return;
                tick.click();
            });
        }
    }

    function compactCheckboxRow(row) {
        const box = row.querySelector(".customCheckbox");
        const input = box?.querySelector("input[type=checkbox]");
        if (!input) return;
        const entry = row.classList.contains("amh-entry-option");
        box.remove();
        const source = document.createElement("span");
        source.hidden = true;
        source.className = "amh-caption-source";
        source.append(...row.childNodes);
        const label = document.createElement("label");
        label.className = entry ? "amh-entry-caption" : "amh-compact-caption";
        label.htmlFor = input.id;
        label.id = "amh-caption-" + input.id;
        const updateCaption = () => { label.textContent = source.textContent.trim(); };
        updateCaption();
        new MutationObserver(updateCaption).observe(source, {childList:true, subtree:true, characterData:true});
        input.setAttribute("aria-labelledby", label.id);
        if (entry) {
            // Align the real input with plain label text, independent of AMQ's checkbox wrapper and line breaks.
            row.append(input, label, source);
        } else {
            box.classList.add("amh-switch-end");
            row.append(label, box, source);
        }
        row.classList.add("amh-compact-check");
    }

    function prepareLanguageChoice(settings) {
        const optionsList = settings.querySelector("#smLanguageDropdownContainer");
        const hoverMenu = optionsList?.closest(".smDropdownOuterContainer");
        const card = hoverMenu?.closest(".amh-setting-group");
        if (!card || card.querySelector("#amh-choice-language")) return;
        const column = hoverMenu.closest("[class*='col-']") || hoverMenu.parentElement;
        const caption = Array.from(column.querySelectorAll("label")).find(label => !hoverMenu.contains(label));
        const row = document.createElement("div");
        row.className = "amh-game-choice-row";
        const fieldLabel = caption || document.createElement("label");
        if (!caption) fieldLabel.textContent = "Language";
        const select = document.createElement("select");
        select.id = "amh-choice-language";
        select.className = "amh-setting-choice";
        fieldLabel.htmlFor = select.id;
        let items = [];
        const refresh = () => {
            items = Array.from(hoverMenu.querySelectorAll("#smLanguageMainOption,.smDropdownOption"));
            if (!items.length) return;
            if (!row.isConnected) {
                row.append(fieldLabel, select);
                card.querySelector(":scope > h3").after(row);
                hoverMenu.classList.add("amh-original-language");
            }
            select.replaceChildren(...items.map((item,index) => {
                const option = new Option(item.textContent.trim(), String(index));
                option.disabled = item.matches(".disabled,[aria-disabled=true]");
                return option;
            }));
            const current = hoverMenu.querySelector("#smLanguageCurrentText")?.textContent.trim();
            const selected = items.findIndex(item => item.classList.contains("selected"));
            select.selectedIndex = selected >= 0 ? selected : items.findIndex(item => item.textContent.trim() === current);
        };
        if (optionsList.dataset.amhListening) return;
        optionsList.dataset.amhListening = "true";
        select.addEventListener("change", () => items[select.selectedIndex]?.click());
        new MutationObserver(refresh).observe(hoverMenu, {childList:true, subtree:true, characterData:true,
            attributes:true, attributeFilter:["class","aria-disabled"]});
        refresh();
    }

    function prepareAnimeListChoice(settings) {
        const entries = settings.querySelector("#smCustomListEntriesContainer");
        const menu = entries?.closest(".smDropdownOuterContainer");
        if (!menu || menu.classList.contains("amh-list-choice-source")) return;
        const select = document.createElement("select");
        select.className = "amh-setting-choice";
        select.setAttribute("aria-label","AMQ Custom List");
        menu.before(select);
        menu.classList.add("amh-list-choice-source");
        let items;
        function refresh() {
            items = [byId("smCustomListNoListEntry"), ...entries.children].filter((item,i,all) =>
                item && all.indexOf(item) === i && !item.matches("script,template,.hide,.hidden,[hidden]"));
            select.replaceChildren(...items.map((item,i) => {
                const option = new Option(item.textContent.trim(), String(i));
                option.disabled = item.matches(".disabled,[aria-disabled=true]");
                return option;
            }));
            const active = items.findIndex(item => item.classList.contains("selected"));
            if (active >= 0) select.selectedIndex = active;
        }
        select.onchange = () => items[select.selectedIndex]?.click();
        new MutationObserver(refresh).observe(menu,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","hidden","aria-disabled"]});
        refresh();
    }
    const choiceSync = new WeakMap();
    function updateSettingChoices(settings) {
        if (!window.jQuery) return;
        for (const [id, label] of [
            ["smAnimeLink", "Anime link"], ["smShowName", "Anime names"],
            ["smSoundEqualizingMaxVolume", "Maximum volume"], ["smShowTeamAnswersInChat", "Team answers in chat"], ["smParticle", "Particle effects"]
        ]) {
            const input = byId(id);
            if (!input || !settings.contains(input)) continue;
            const $input = window.jQuery(input);
            const slider = $input.data("slider") || $input.data("bootstrapSlider");
            if (!slider?.sliderElem || !slider.options.ticks?.length) continue;
            let select = choiceSync.get(input);
            if (!select) {
                select = document.createElement("select");
                select.className = "amh-setting-choice";
                select.id = "amh-choice-" + id;
                const caption = byId(id + "Label");
                if (caption) select.setAttribute("aria-labelledby", caption.id);
                else select.setAttribute("aria-label", label);
                const level = input.closest(".amh-equalizer-level");
                const visualField = input.closest(".amh-visual-field");
                if (id === "smParticle" && visualField) {
                    const title = caption || visualField.querySelector("label[for=smParticle]");
                    if (title) {
                        title.htmlFor = select.id;
                        visualField.prepend(title);
                    }
                    visualField.append(select);
                } else if (level) level.append(select);
                else if (caption?.closest(".amh-game-grid") && caption.closest(".amh-setting-group")?.contains(input)) {
                    const card = caption.closest(".amh-setting-group");
                    const row = document.createElement("div");
                    row.className = "amh-game-choice-row";
                    row.append(caption, select);
                    if (id === "smAnimeLink" || id === "smShowName") {
                        const link = id === "smShowName" && card.querySelector("#amh-choice-smAnimeLink");
                        const previous = link || card.querySelector("#amh-choice-language");
                        (previous?.parentElement || card.querySelector(":scope > h3")).after(row);
                    } else card.append(row);
                } else slider.sliderElem.after(select);
                select.addEventListener("change", () => slider.setValue(Number(select.value), false, true));
                $input.on("change.amhSettings slideEnabled.amhSettings slideDisabled.amhSettings", () => {
                    select.value = String(slider.getValue());
                    select.disabled = !slider.isEnabled() || !!select.closest(".amh-equalizer-level.disabled");
                });
                // Also follow silent native writes and changes in page language.
                new MutationObserver(() => syncChoice(select, slider)).observe(slider.sliderElem, {
                    subtree:true, childList:true, characterData:true, attributes:true,
                    attributeFilter:["aria-valuenow","class"]
                });
                choiceSync.set(input, select);
            }
            syncChoice(select, slider);
            slider.sliderElem.classList.add("amh-replaced-slider");
        }
    }
    function syncChoice(select, slider) {
        const ticks = slider.options.ticks;
        const labels = slider.sliderElem.querySelectorAll(".slider-tick-label");
        ticks.forEach((value, index) => {
            const name = labels[index]?.textContent.trim() || slider.options.ticks_labels?.[index] || String(value);
            let option = select.options[index];
            if (!option) select.add(option = new Option(name, value));
            if (option.text !== name) option.text = name;
        });
        select.value = String(slider.getValue());
        select.disabled = !slider.isEnabled() || !!select.closest(".amh-equalizer-level.disabled");
    }

    const boundSettings = new WeakSet();
    function bindSettings(settings) {
        bindMovableDialog(settings);
        if (!settings || boundSettings.has(settings)) return;
        boundSettings.add(settings);
        const prepare = () => {
            arrangeSettings(settings);
            prepareLanguageChoice(settings);
            prepareAnimeListChoice(settings);
            updateSettingChoices(settings);
            // Old Bootstrap columns may still contain line breaks and the hidden slider widgets.
            // Remove their layout footprint after moving their visible controls into real rows.
            const wrappers = settings.querySelectorAll(".amh-game-grid :is(.row,[class*='col-'],.checkboxContainer,#smSoundEqualizingSwitchContainer,div:has(.amh-original-language,.amh-replaced-slider))");
            for (const wrapper of Array.from(wrappers).reverse()) {
                const empty = Array.from(wrapper.childNodes).every(node =>
                    node.nodeType === Node.TEXT_NODE ? !node.textContent.trim() :
                    node.nodeType !== Node.ELEMENT_NODE || node.matches("br,.amh-spent,.amh-original-language,.amh-replaced-slider,input[type=hidden],input[style*='display: none']"));
                wrapper.classList.toggle("amh-spent", empty);
            }
            arrangeGraphics(settings);
        };
        if (window.jQuery) {
            window.jQuery(settings).on("show.bs.modal shown.bs.modal", prepare)
                .on("show.bs.tooltip", event => event.preventDefault())
                .on("show.bs.popover", event => {
                    const popover = window.jQuery(event.target).data("bs.popover");
                    if (popover?.options.trigger.split(/\s+/).includes("hover")) event.preventDefault();
                });
        }
        const clearTitles = root => {
            const clear = item => {
                const title = item.getAttribute("title");
                if (!title) return;
                if (!item.getAttribute("aria-label") && !item.textContent.trim()) item.setAttribute("aria-label", title);
                item.removeAttribute("title");
            };
            if (root.hasAttribute("title")) clear(root);
            root.querySelectorAll("[title]").forEach(clear);
        };
        clearTitles(settings);
        new MutationObserver(records => {
            for (const record of records) {
                if (record.type === "attributes") clearTitles(record.target);
                else for (const node of record.addedNodes) if (node.nodeType === 1) clearTitles(node);
            }
        }).observe(settings, {subtree:true, childList:true, attributes:true, attributeFilter:["title"]});
        new MutationObserver(() => {
            if (settings.getClientRects().length) prepare();
        }).observe(settings, {attributes: true, attributeFilter: ["class", "style"]});
        if (settings.getClientRects().length) prepare();
    }
    const initialSettings = byId("settingModal");
    if (initialSettings) bindSettings(initialSettings);
    else {
        const waitingForDialog = new MutationObserver(() => {
            const modal = byId("settingModal");
            if (!modal) return;
            waitingForDialog.disconnect();
            bindSettings(modal);
        });
        waitingForDialog.observe(document.documentElement, {childList:true, subtree:true});
    }
    // Bootstrap also fires this when AMQ replaces the modal between visits.
    if (window.jQuery) window.jQuery(document).on("show.bs.modal", "#settingModal", function () {
        bindSettings(this);
    });

    const home = document.createElement("section");
    home.id = "amh-home";
    home.hidden = true;
    home.setAttribute("aria-label", "AMQ home");
    home.innerHTML = `
      <div class="amh-shell">
        <div class="amh-layout">
          <aside class="amh-stack" aria-label="Account and friends">
            <button type="button" class="amh-btn amh-profile amh-card" aria-label="Open your player profile">
              <span class="amh-avatar" aria-hidden="true"><span></span><img alt="" hidden></span>
              <span class="amh-account"><strong class="amh-name"></strong><span class="amh-level"></span></span>
              <span class="amh-arrow" aria-hidden="true">›</span>
            </button>
            <section class="amh-card amh-friends" aria-label="Friends and online players">
              <div class="amh-search">
                <span class="fa fa-search" aria-hidden="true"></span>
                <input type="search" autocomplete="off" spellcheck="false" aria-label="Search online friends" placeholder="Search online friends">
                <button type="button" class="amh-friend-settings" aria-label="Friends settings" title="Friends settings" hidden><i class="fa fa-cog" aria-hidden="true"></i></button>
              </div>
              <div class="amh-dock"></div>
              <span class="amh-search-empty" role="status" hidden></span>
            </section>
          </aside>
          <section class="amh-play" aria-label="Game modes">
            <div class="amh-modes"></div>
          </section>
          <aside class="amh-shortcuts amh-card" aria-label="Shortcuts">
            <div class="amh-tools"></div>
            <div class="amh-appearance">
              <span id="amh-appearance-label">Appearance</span>
              <div class="amh-picker" role="group" aria-labelledby="amh-appearance-label">
                <button type="button" class="amh-btn" data-mode="white">White</button>
                <button type="button" class="amh-btn" data-mode="dark">Dark</button>
              </div>
            </div>
            <div class="amh-server" hidden><span>Video server</span><button type="button" aria-haspopup="dialog"><strong></strong></button><span class="amh-quality"></span></div>
          </aside>
        </div>
        <p id="amh-notice" role="status"></p>
      </div>`;
    page.append(home);
    const dock = home.querySelector(".amh-dock");
    const friendsCard = home.querySelector(".amh-friends");
    const friendsHome = friendsCard.parentElement;
    const profile = home.querySelector(".amh-profile");
    const portrait = profile.querySelector(".amh-avatar img");
    const initial = profile.querySelector(".amh-avatar > span");
    portrait.onload = () => { portrait.hidden = false; };
    portrait.onerror = () => { portrait.hidden = true; };
    let portraitAccount;
    let profileListener;
    const returnButton = document.createElement("button");
    returnButton.id = "amh-return";
    returnButton.type = "button";
    returnButton.textContent = "Redesigned home";
    returnButton.hidden = true;
    page.append(returnButton);

    const modeKey = "amq.home.classic.appearance";
    const modeButtons = home.querySelectorAll(".amh-picker button");
    function applyMode(value) {
        const mode = value === "dark" ? "dark" : "white";
        home.dataset.mode = returnButton.dataset.mode = mode;
        for (const button of modeButtons) {
            button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
        }
    }
    let savedMode;
    try { savedMode = localStorage.getItem(modeKey); } catch { /* Storage is optional. */ }
    applyMode(savedMode);
    for (const button of modeButtons) {
        button.addEventListener("click", () => {
            applyMode(button.dataset.mode);
            try { localStorage.setItem(modeKey, button.dataset.mode); } catch { /* Use the in-page choice. */ }
        });
    }

    // The marker preserves the exact sibling order expected by the footer.
    const marker = document.createComment("AMQ home: native social panel");
    socialPanel.before(marker);
    let original = false;
    let active = false;
    let openedSocial = false;

    const search = home.querySelector(".amh-search input");
    const empty = home.querySelector(".amh-search-empty");
    const gear = home.querySelector(".amh-friend-settings");
    const queries = new Map();
    let pendingFilter = 0;
    gear.addEventListener("click", () => socialPanel.querySelector(".amqFriendPlusSearchGearButton")?.click());

    function selectedList() {
        return byId(byId("socialTabAll")?.classList.contains("selected") ? "allUserList" : "friendlist");
    }
    const queueScrollTrack=bindPermanentScroll(dock,selectedList,
        list=>list.id==="friendlist" ? "Scroll friends" : "Scroll online players","amh-roster-scroll");

    const lobbyInvites = new Map();
    function inviteRoom() {
        return typeof lobby !== "undefined" && lobby.inLobby && !lobby.soloMode &&
            document.documentElement.classList.contains("amh-in-room") ? lobby : null;
    }
    function inviteTarget(row) {
        return (row.dataset.friendName || row.getAttribute("playername") ||
            row.querySelector(".amqFriendPlusName,.stPlayerNameContainer h4,.stPlayerName h4,.stPlayerName h3")?.textContent || "").trim();
    }
    function inviteKey(room,name) {
        return JSON.stringify([room.gameId ?? byId("lobbyRoomId")?.textContent,name.toLowerCase()]);
    }
    function hasRoomPlayer(room,name,playerNames) {
        return playerNames ? playerNames.has(name) : Object.values(room.players || {}).some(player=>player.name===name);
    }
    function canInvite(row,name,room,playerNames) {
        return !!name && !(typeof selfName==="string" && selfName===name) &&
            !(typeof guestRegistrationController!=="undefined" && guestRegistrationController.isGuest) &&
            !row.closest("#offlineFriends,#friendOfflineList,.is-offline") &&
            !hasRoomPlayer(room,name,playerNames);
    }
    function friendRoom(name,playerNames) {
        const state=socialTab.onlineFriends?.[name]?.gameState;
        if (state?.gameId==null || state.inNexusLobby || state.soloGame) return null;
        if (typeof lobby!=="undefined" && lobby.inLobby &&
            (String(lobby.gameId)===String(state.gameId) || hasRoomPlayer(lobby,name,playerNames))) return null;
        return state;
    }
    function friendRoomAction(state) {
        return state.inLobby && !state.isQuizOfTheDay && !state.inEventLobby && !state.isJam ? "Join" : "Spectate";
    }
    async function joinFriendRoom(row,action) {
        const name=inviteTarget(row), state=friendRoom(name);
        if (!state || typeof roomBrowser==="undefined") return;
        if (action!==friendRoomAction(state)) {queueFilter();return;}
        if (action==="Spectate") {
            if (state.private) roomBrowser.spectateGameWithPassword(state.gameId);
            else roomBrowser.fireSpectateGame(state.gameId);
            return;
        }
        const tile=roomBrowser.activeRooms?.[state.gameId];
        if (tile?.joinGame) {tile.joinGame();return;}
        if (!state.private) {roomBrowser.fireJoinLobby(state.gameId);return;}
        const result=await Swal.fire({title:"Room password",input:"password",showCancelButton:true,
            confirmButtonText:"Join",inputAttributes:{maxlength:50,minlength:1}});
        const latest=friendRoom(name);
        if (result.isConfirmed && latest?.gameId===state.gameId && latest.inLobby) roomBrowser.fireJoinLobby(state.gameId,result.value);
    }
    function refreshInviteButtons(list) {
        const room = inviteRoom();
        const playerNames=typeof lobby!=="undefined" && lobby.inLobby
            ? new Set(Object.values(lobby.players || {}).map(player=>player.name)) : null;
        for (const row of list.querySelectorAll(".socialTabPlayerEntry,.socialTabFriendPlayerEntry,.amqFriendPlusRow,[playername]")) {
            if (row.parentElement.closest(".socialTabPlayerEntry,.socialTabFriendPlayerEntry,.amqFriendPlusRow,[playername]")) continue;
            const name=inviteTarget(row);
            if (!name) continue;
            let action=row.querySelector(".amh-friend-join");
            const target=friendRoom(name,playerNames);
            if (target) {
                if (!action) {
                    action=document.createElement("button");
                    action.type="button";action.className="amh-friend-join";
                    action.onclick=event=>{event.stopPropagation();joinFriendRoom(row,action.textContent);};
                    row.append(action);
                }
                const label=friendRoomAction(target);
                if (action.textContent!==label) action.textContent=label;
                action.setAttribute("aria-label",label+" "+name+"'s room");
            } else if (action) action.remove();
            if (!room) continue;
            let button=row.querySelector(".amh-roster-invite");
            if (!button) {
                button=document.createElement("button");
                button.type="button";button.className="amh-roster-invite";
                row.append(button);
                button.onclick=event=>{
                    event.stopPropagation();
                    const current=inviteRoom(), target=inviteTarget(row);
                    if (!current || !canInvite(row,target,current)) return;
                    const key=inviteKey(current,target);
                    if (lobbyInvites.get(key)>Date.now()) return;
                    socialTab.sendGameInvite(target);
                    const until=Date.now()+60000;
                    lobbyInvites.set(key,until);
                    refreshInviteButtons(list);
                    setTimeout(()=>{
                        if (lobbyInvites.get(key)===until) lobbyInvites.delete(key);
                        queueFilter();
                    },60000);
                };
            }
            const invited=lobbyInvites.get(inviteKey(room,name))>Date.now();
            const label=invited ? "Invited" : "Invite";
            if (button.textContent!==label) button.textContent=label;
            button.disabled=invited || !canInvite(row,name,room,playerNames);
            button.setAttribute("aria-label",label+" "+name);
        }
    }

    function filterList() {
        queueScrollTrack();
        const list = selectedList();
        if (!list) return;
        for (const native of list.querySelectorAll(".stPlayerProfileButton")) {
            if (native.previousElementSibling?.matches(".amh-roster-profile")) continue;
            const details=document.createElement("button");
            details.type="button";details.className="amh-roster-profile";details.textContent="Profile";
            details.onclick=()=>native.click();
            native.before(details);
        }
        refreshInviteButtons(list);
        const friends = list.id === "friendlist";
        if (friends) {
            const rows=list.querySelectorAll("#friendOnlineList > *,#friendOfflineList > *,.amqFriendPlusRow,.socialTabFriendPlayerEntry");
            for (const row of rows) {
                const name=inviteTarget(row), status=socialTab.onlineFriends?.[name]?.status;
                const state=row.querySelector(".stPlayerStatus,.amqFriendPlusRoomName")?.textContent.trim().toLowerCase();
                const offline=row.closest("#friendOfflineList,#offlineFriends,.is-offline") || socialTab.offlineFriends?.[name] ||
                    row.querySelector(".socialTabPlayerSocialStatusInnerCircleColorOffline") || state==="offline";
                const away=Number(status)===3 || row.querySelector(".socialTabPlayerSocialStatusInnerCircleColorAway") || state==="away";
                row.dataset.amhPresence=offline ? "offline" : away ? "away" : "online";
                if (row.parentElement!==list && !row.parentElement.classList.contains("amh-presence-list")) row.parentElement.classList.add("amh-presence-list");
            }
        }
        const description = friends ? "online friends" : "online players";
        const enhancedInput = list.querySelector(".amqFriendPlusSearchInput, .amqFriendPlusAllUsersSearchInput");
        const value = queries.get(list.id) ?? enhancedInput?.value ?? "";
        if (enhancedInput && enhancedInput.value !== value) {
            enhancedInput.value = value;
            enhancedInput.dispatchEvent(new Event("input", {bubbles: true}));
        }
        if (search.value !== value) search.value = value;
        search.placeholder = "Search " + description;
        search.setAttribute("aria-label", search.placeholder);
        search.setAttribute("aria-controls", list.id);
        gear.hidden = !friends || !list.querySelector(".amqFriendPlusSearchGearButton");

        const needle = value.trim().toLowerCase();
        list.toggleAttribute("data-amh-searching", !!needle);
        if (!needle) {
            for (const row of list.querySelectorAll("[data-amh-filtered]")) row.removeAttribute("data-amh-filtered");
            empty.hidden = true;
            return;
        }
        const rows = list.querySelectorAll(friends
            ? ".amqFriendPlusRow, #friendOnlineList > *, #friendOfflineList > *"
            : "ul > li, .socialTabPlayerEntry:not(li):not(li *)");
        let matches = 0;
        for (const row of rows) {
            const name = row.dataset.friendName || row.getAttribute("playername") ||
                row.querySelector(".amqFriendPlusName, .stPlayerNameContainer h4, .stPlayerName h4, h4")?.textContent;
            const offline = friends && row.closest("#friendOfflineList, #offlineFriends, .is-offline");
            const matched = !offline && !!name?.trim().toLowerCase().includes(needle);
            row.toggleAttribute("data-amh-filtered", !matched);
            if (matched) matches++;
        }
        empty.textContent = "No matching " + description;
        empty.hidden = matches > 0;
    }

    function queueFilter() {
        if (pendingFilter) return;
        pendingFilter = requestAnimationFrame(() => {
            pendingFilter = 0;
            if (dock.contains(socialPanel)) filterList();
        });
    }
    const rosterChanges = new MutationObserver(queueFilter);
    socialPanel.addEventListener("scroll", event => {
        if (dock.contains(socialPanel) && event.target.id === "friendlist" && byId("friendOnlineList")) {
            socialTab.triggerFriendLazyLoad?.();
        }
    }, true);
    search.addEventListener("input", () => {
        const list = selectedList();
        if (!list) return;
        queries.set(list.id, search.value);
        list.scrollTop = 0;
        filterList();
    });
    // AMQ's keyboard shortcuts also listen on ancestors of this input.
    search.addEventListener("keydown", event => event.stopPropagation());

    function showNotice(message = "") {
        byId("amh-notice").textContent = message;
    }

    function runAction(action, label) {
        showNotice();
        try {
            action();
        } catch (error) {
            showNotice(label + " is unavailable here. Open Original menu to use AMQ’s controls.");
            console.warn("[BetterAMQ]", label, error);
        }
    }

    function addButton(container, label, icon, action, mode = false) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "amh-btn " + (mode ? "amh-mode" : "amh-link");
        button.dataset.homeAction = label;
        const symbol = document.createElement("span");
        symbol.className = "amh-icon fa fa-" + icon;
        symbol.setAttribute("aria-hidden", "true");
        const arrow = document.createElement("span");
        arrow.className = "amh-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = mode ? "→" : "›";
        button.append(symbol, document.createTextNode(label), arrow);
        button.addEventListener("click", () => runAction(action, label));
        container.append(button);
        return button;
    }

    function setupDailyQuizWindows() {
        if (!window.jQuery) return;
        bindMovableDialog(byId("quizOfTheDayModal"));
        const schedule = byId("quizOfTheDayModal");
        if (schedule && !schedule.dataset.amhLocalSlots) {
            schedule.dataset.amhLocalSlots = "true";
            window.jQuery(schedule).on("shown.bs.modal", () => localQuizTimes(schedule));
        }
        const chooser = byId("rankedModeSelector");
        bindMovableDialog(chooser);
        for (const choice of chooser?.querySelectorAll("#rmsNoviceSelector, #rmsExpertSelector") || []) {
            if (choice.matches("button, a[href]") || choice.dataset.amhRankedChoice) continue;
            choice.dataset.amhRankedChoice = "true";
            choice.setAttribute("role", "button");
            const syncAvailability = () => {
                const closed = choice.classList.contains("closed");
                choice.tabIndex = closed ? -1 : 0;
                choice.setAttribute("aria-disabled", String(closed));
            };
            syncAvailability();
            new MutationObserver(syncAvailability).observe(choice, {attributes:true, attributeFilter:["class"]});
            choice.addEventListener("keydown", event => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                if (!event.repeat && !choice.classList.contains("closed")) choice.click();
            });
        }
    }
    setupDailyQuizWindows();

    function dailyQuiz() {
        setupDailyQuizWindows();
        const daily = byId("mpRankedButton");
        if (daily && !daily.matches(".off,.disabled,.hide,.hidden,[disabled],[aria-disabled=true]")) {
            daily.click();
        } else {
            quizOfTheSchedule.display();
        }
    }

    function showPatchNotes() {
        // Give each published set of notes its own ID. Rebuilds keep the same ID.
        const notesId = "1.0.4";
        const changes = [
            "Click a player in a match to start a chat or open their profile, including in Ranked.",
            "Pin multiple players and switch focus between them. Pinned players stay at the top as you scroll.",
            "Auto Case now works with Auto Submit and submits on the first Enter, including autocomplete selections.",
            "The countdown returns after you resume a game with video hidden.",
            "You can scroll through Song Info in Song History.",
            "The Community Quiz Builder now has a clearer Algorithm block with labeled controls and color-coded song types.",
        ];
        const key = "betteramq.patchNotes.seen." + notesId;
        try { if (localStorage.getItem(key)) return; } catch { /* Show once for this page. */ }

        const dialog = document.createElement("dialog");
        dialog.id = "amh-patch-notes";
        dialog.setAttribute("aria-labelledby", "amh-patch-notes-title");
        dialog.innerHTML = `<header><h2 id="amh-patch-notes-title">Patch notes</h2>
          <button type="button" data-dismiss aria-label="Close patch notes">×</button></header>
          <ul></ul><footer><button type="button" data-dismiss autofocus>Got it</button></footer>`;
        const list = dialog.querySelector("ul");
        for (const change of changes) {
            const item = document.createElement("li");
            item.textContent = change;
            list.append(item);
        }
        for (const button of dialog.querySelectorAll("[data-dismiss]")) button.onclick = () => dialog.close();
        dialog.addEventListener("close", () => dialog.remove(), {once:true});
        home.append(dialog);
        dialog.showModal();
        try { localStorage.setItem(key, "1"); } catch { /* The current page has already shown the notes. */ }
    }

    function showDailyQuests() {
        if (byId("amh-quests")?.open) return;
        const tracker = byId("questContainer");
        const dialog = document.createElement("dialog");
        dialog.id = "amh-quests";
        dialog.setAttribute("aria-label", "Daily Quests");
        const close = document.createElement("button");
        close.type = "button";
        close.className = "amh-quest-close";
        close.textContent = "×";
        close.setAttribute("aria-label", "Close Daily Quests");
        close.addEventListener("click", () => dialog.close());
        dialog.append(close);
        const marker = document.createComment("AMQ quest tracker");
        if (tracker && !tracker.matches(".hide,.hidden,[hidden]")) {
            tracker.before(marker);
            dialog.append(tracker);
        } else {
            const title = document.createElement("h2");
            title.textContent = "Daily Quests";
            const message = document.createElement("p");
            message.textContent = "No daily quests available.";
            dialog.append(title, message);
        }
        const lifetime = new AbortController();
        const header = dialog.querySelector("#qcHeader, h2");
        if (header) bindTitleDrag(dialog, header, document.documentElement, undefined, true, lifetime.signal);
        dialog.addEventListener("close", () => {
            lifetime.abort();
            if (marker.isConnected) marker.replaceWith(tracker);
            dialog.remove();
        }, {once:true});
        document.body.append(dialog);
        dialog.showModal();
    }

    const play = home.querySelector(".amh-modes");
    for (const [label, icon, action] of [
        ["Multiplayer", "users", () => viewChanger.changeView("roomBrowser")],
        ["Solo", "headphones", () => {
            bindSoloSetup(byId("mhHostModal"));
            hostModal.displayHostSolo();
        }],
        ["Community", "comments-o", () => customQuizBrowser.show()],
        ["AMQdle", "puzzle-piece", () => {
            const selector = byId("amqdleModal");
            if (!selector) throw new Error("AMQdle selector is missing");
            $(selector).modal("show");
        }],
        ["Jam quiz", "music", () => roomBrowser.fireJoinJamGame()],
        ["Nexus", "compass", () => viewChanger.changeView("nexus")],
        ["Quiz of the day", "calendar-o", dailyQuiz],
    ]) addButton(play, label, icon, action, true);

    const tools = home.querySelector(".amh-tools");
    for (const [label, icon, action] of [
        ["Settings", "sliders", () => { bindSettings(byId("settingModal")); options.show(); }],
        ["Song history", "history", () => songHistoryWindow.show()],
        ["Song library", "book", () => viewChanger.changeView("expandLibrary")],
        ["Leaderboard", "trophy", () => { setupLeaderboard(byId("leaderboardModal")); leaderboardModule.show(); }],
        ["Daily Quests", "tasks", showDailyQuests],
        ["Log out", "sign-out", () => options.logout()],
    ]) addButton(tools, label, icon, action);

    profile.addEventListener("click", () => runAction(() => {
        playerProfileController.loadProfileIfClosed(selfName, $(profile), {x: 6}, () => {});
    }, "Profile"));

    function displayPortrait(useAvatar, avatar, emoteId, image = portrait) {
        let src, srcSet;
        if (useAvatar && avatar?.avatarName) {
            const args = [avatar.avatarName, avatar.outfitName, avatar.optionName, avatar.optionActive,
                (avatar.animated && avatar.animatedHeadColorName) || avatar.colorName];
            src = cdnFormater.newAvatarHeadSrc(...args);
            srcSet = cdnFormater.newAvatarHeadSrcSet(...args);
        } else if (!useAvatar && emoteId != null) {
            const emote = storeWindow.getEmote(emoteId);
            src = emote?.src;
            srcSet = emote?.srcSet;
        }
        if (!src || (image.getAttribute("src") === src && image.srcset === (srcSet || "") && !image.hidden)) return;
        image.sizes = "46px";
        image.srcset = srcSet || "";
        image.src = src;
    }

    function loadOwnPortrait() {
        if (typeof selfName !== "string" || !selfName || typeof Listener === "undefined" || typeof socket === "undefined") return;
        if (!profileListener) {
            profileListener = new Listener("player profile", data => {
                if (data?.name === selfName && !data.error) displayPortrait(data.avatarProfileImage, data.avatar, data.profileEmoteId);
            });
            profileListener.bindListener();
        }
        if (portraitAccount === selfName) return;
        portraitAccount = selfName;
        portrait.hidden = true;
        portrait.removeAttribute("srcset");
        portrait.removeAttribute("src");
        socket.sendCommand({type: "social", command: "player profile", data: {name: selfName}});
    }

    // Both versions of AMQ's profile editor update their selection locally.
    byId("playerProfileLayer")?.addEventListener("click", () => setTimeout(() => {
        const current = playerProfileController.currentProfile;
        if (current?.imageSelector) {
            const picker = current.imageSelector;
            displayPortrait(picker.avatarImage, picker.avatarInfo, picker.emoteImageId);
        } else if (current?.isSelf) {
            displayPortrait(current.avatarImage, current.info.avatar, current.emoteId);
        }
    }, 0), true);

    const server = home.querySelector(".amh-server");
    const serverSource = byId("loadBalanceStatusContainer");
    const region = server.querySelector("button");
    let manualRegion = null, restoreAuto = null, renderServers = null;
    function serverHealth(name) {
        const tester = typeof videoResolver !== "undefined" && videoResolver.connectionTesterMap?.[name];
        const row = tester?.statusRow;
        if (tester && tester.serverOnline === false) return "Offline";
        return row?.testing ? "Testing" : row?.status;
    }
    function selectRegion(name) {
        if (typeof videoResolver === "undefined") return;
        const resolver = videoResolver;
        if (!name) {
            restoreAuto?.();
            resolver.updateActiveHost();
        } else {
            if (!resolver.connectionTesterMap[name] || serverHealth(name) === "Offline") return;
            if (!restoreAuto) {
                const descriptor = Object.getOwnPropertyDescriptor(resolver,"updateActiveHost");
                const automatic = resolver.updateActiveHost;
                restoreAuto = () => {
                    manualRegion = null;
                    if (descriptor) Object.defineProperty(resolver,"updateActiveHost",descriptor);
                    else delete resolver.updateActiveHost;
                    restoreAuto = null;
                };
                resolver.updateActiveHost = function(...args) {
                    if (this.targetHost === manualRegion && serverHealth(manualRegion) !== "Offline") return true;
                    restoreAuto();
                    return automatic.apply(this,args);
                };
            }
            manualRegion = name;
            if (resolver.targetHost !== name) {
                socket.sendCommand({command:"video host change",type:"settings",data:{host:name}});
                resolver.targetHost = name;
            }
        }
        updateServer();
    }
    region.onclick = () => {
        if (renderServers) return;
        const dialog=document.createElement("dialog");
        dialog.id="amh-video-servers";
        dialog.setAttribute("aria-labelledby","amh-video-server-heading");
        dialog.innerHTML='<header><strong id="amh-video-server-heading">Video servers</strong><button type="button" aria-label="Close">×</button></header><div class="amh-regions"></div>';
        const list=dialog.lastElementChild, lifetime=new AbortController();
        dialog.querySelector("button").onclick=()=>dialog.close();
        renderServers = () => {
            const resolver=typeof videoResolver !== "undefined" ? videoResolver : null;
            const names=[...new Set([...(resolver?.hostOrder || []),...Object.keys(resolver?.connectionTesterMap || {})])];
            if (!names.length) {list.textContent="Waiting for server status…";return;}
            if (!list.children.length) list.replaceChildren();
            for (const old of list.children) if (old.dataset.region && !names.includes(old.dataset.region)) old.remove();
            for (const name of ["",...names]) {
                let choice=[...list.children].find(item=>item.dataset.region===name);
                if (!choice) {
                    choice=document.createElement("button");choice.type="button";choice.dataset.region=name;
                    const label=document.createElement("span");label.textContent=name || "Automatic";
                    choice.append(label,document.createElement("span"));list.append(choice);
                    choice.onclick=()=>selectRegion(name);
                }
                const quality=name ? serverHealth(name) || "Unknown" : "";
                const selected=name ? manualRegion===name : !manualRegion;
                choice.dataset.quality=quality;choice.disabled=quality==="Offline";
                choice.setAttribute("aria-pressed",String(selected));
                choice.lastChild.textContent=[quality,name && resolver.targetHost===name ? "Current" : ""].filter(Boolean).join(" · ");
            }
        };
        home.append(dialog);renderServers();dialog.showModal();
        bindTitleDrag(dialog,dialog.firstElementChild,document.documentElement,undefined,true,lifetime.signal);
        dialog.addEventListener("close",()=>{lifetime.abort();renderServers=null;dialog.remove();region.focus();},{once:true});
    };
    function updateServer() {
        const name = byId("loadBalanceStatusIconText")?.textContent.trim();
        const icon = byId("loadBalanceStatusIcon")?.classList;
        const quality = serverHealth(name) || (icon?.contains("fa-spin") ? "Testing" :
            ["Good", "Okay", "Poor", "Bad"].find(state => icon?.contains(state)) || "Unknown");
        server.hidden = !name;
        server.querySelector("strong").textContent = name || "";
        region.setAttribute("aria-label","Choose video server, current region " + (name || "unknown"));
        server.querySelector(".amh-quality").textContent = quality;
        server.dataset.quality = quality;
        renderServers?.();
    }
    if (serverSource) {
        new MutationObserver(updateServer).observe(serverSource, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"]});
        updateServer();
    }

    function updateProfile() {
        const name = typeof selfName === "string" && selfName ? selfName : "Your profile";
        const level = document.querySelector("#xpLevelContainer .levelText")?.textContent.trim();
        home.querySelector(".amh-name").textContent = name;
        home.querySelector(".amh-level").textContent = level && /^\d+$/.test(level) ? "Level " + level : (level || "View profile");
        initial.textContent = Array.from(name)[0].toUpperCase();
        loadOwnPortrait();
    }

    function setActive(next) {
        if (next === active) return;
        if (next) {
            updateProfile();
            home.hidden = false;
        } else {
            if (byId("amh-quests")?.open) byId("amh-quests").close();
            if (byId("amh-patch-notes")?.open) byId("amh-patch-notes").close();
            home.hidden = true;
            showNotice();
        }
        active = next;
        document.documentElement.classList.toggle("amh-active", active);
    }

    function syncRoster() {
        const sidebar = document.documentElement.classList.contains("amh-in-room")
            ? byId("lobbyPage")?.querySelector(".amh-joined-sidebar") : byId("roomBrowserPage")?.querySelector(".amh-lobby-nav");
        const browsing = sidebar?.getClientRects().length && typeof socialTab !== "undefined" && socialTab.allPlayerList;
        const parent = browsing ? sidebar : friendsHome;
        const moved = friendsCard.parentElement !== parent;
        if (moved) {
            if (browsing && sidebar.classList.contains("amh-joined-sidebar")) sidebar.querySelector("dl").after(friendsCard);
            else if (browsing) sidebar.prepend(friendsCard); else friendsHome.append(friendsCard);
        }
        if (active || browsing) {
            if (dock.contains(socialPanel) && !moved) return;
            if (!dock.contains(socialPanel)) {
                dock.append(socialPanel);
                openedSocial = !socialPanel.classList.contains("open");
                if (openedSocial) socialTab.openClose();
            }
            socialTab.updateScrollbar();
            rosterChanges.observe(socialPanel, {childList: true, subtree: true, characterData: true,
                attributes: true, attributeFilter: ["class", "playername", "data-friend-name"]});
            filterList();
        } else {
            if (dock.contains(socialPanel)) {
                marker.after(socialPanel);
                if (openedSocial && socialPanel.classList.contains("open")) socialTab.close();
                openedSocial = false;
            }
            rosterChanges.disconnect();
            cancelAnimationFrame(pendingFilter);
            pendingFilter = 0;
        }
    }

        function localQuizTimes(modal) {
        if (typeof ranked === "undefined") return;
        const entries = Object.entries(ranked.timers || {}).map(([id,timer]) => ({
            name:ranked.GAME_SERIES_NAMES?.[id] || timer.timeZone, date:new Date(Number(timer.targetTime))
        })).filter(slot => Number.isFinite(slot.date.getTime())).sort((a,b) => a.date-b.date);
        if (!entries.length) return;
        const key = modal.querySelector('[data-i18n="main_menu.quiz_of_the_day.time_slots"]');
        const heading = key?.closest(".quizOfTheDayScheduleHeader") || key;
        const body = modal.querySelector(".modal-body");
        if (!body) return;
        let list = body.querySelector(".amh-local-slots");
        if (!list) {
            list = document.createElement("section"); list.className = "amh-local-slots";
            if (heading) {
                for (let item=heading.nextElementSibling; item && !item.matches(".quizOfTheDayScheduleHeader,#quizOfTheDayScheduleWeeklyHeader"); item=item.nextElementSibling) {
                    if (item.querySelector(".quizOfTheDayScheduleHeader,button,#quizOfTheDayScheduleContainer")) break;
                    if (/\d[:.]\d\d/.test(item.textContent) || item.querySelector('[data-i18n*=".regions."]')) item.hidden = true;
                }
                heading.after(list);
            } else body.prepend(list);
        }
        const format = new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
        const label = document.createElement("strong");
        label.textContent = "Next slots · " + format.resolvedOptions().timeZone.replaceAll("_"," ");
        list.replaceChildren(label);
        for (const slot of entries) {
            const item = document.createElement("div"), region = document.createElement("span"), time = document.createElement("time");
            region.textContent = slot.name; time.dateTime = slot.date.toISOString(); time.textContent = format.format(slot.date);
            item.append(region,time); list.append(item);
        }
    }

    let nextRoomRosterId=0;
    function bindRoomPlayers(tile, outer) {
        const panel = outer?.querySelector(".rbrPlayerListContainer");
        if (!panel) return;
        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "amh-room-players";
        // Keep the native rows and profile handlers, outside the hover target
        // that rebuilds the list when the pointer crosses a row or its scrollbar.
        const rows=document.createElement("div");
        rows.className="amh-room-roster-body";
        rows.id="amh-room-roster-"+(++nextRoomRosterId);
        rows.append(...Array.from(panel.childNodes));
        panel.append(rows);
        tile.append(panel);
        let updateRail;
        panel.popover = "auto";
        panel.setAttribute("role","region");
        panel.setAttribute("aria-label","Lobby players");
        trigger.popoverTargetElement = panel;
        const position = event => {
            if (event?.type==="scroll" && event.target instanceof Node && panel.contains(event.target)) return;
            const r = outer.getBoundingClientRect(), width = panel.offsetWidth, height = panel.offsetHeight;
            panel.style.left = Math.max(4,Math.min(innerWidth-width-4,r.right-width))+"px";
            panel.style.top = (r.bottom+height+4 <= innerHeight ? r.bottom+2 : Math.max(4,r.top-height-2))+"px";
        };
        const count = outer.querySelector(".rbrPlayerTextContainer") || outer.querySelector(".rbrProgressContainer");
        const syncCount = () => {
            trigger.setAttribute("aria-label","Show lobby players, "+(count?.textContent.trim() || "player slots"));
            if (panel.matches(":popover-open")) refresh();
        };
        function refresh() {
            // AMQ populates its roster on mouseover. Use the same handler for taps and keyboard activation.
            const previous=rows.scrollTop;
            outer.dispatchEvent(new MouseEvent("mouseover",{bubbles:true}));
            rows.scrollTop=previous;
            updateRail?.();
            position();
        }
        panel.addEventListener("toggle",() => {
            const open = panel.matches(":popover-open");
            trigger.setAttribute("aria-expanded",String(open));
            if (open) {
                updateRail ||= bindPermanentScroll(panel,()=>rows,()=>"Scroll lobby players","amh-room-roster-rail");
                refresh();
                window.addEventListener("resize",position);
                window.addEventListener("scroll",position,true);
            } else {
                window.removeEventListener("resize",position);
                window.removeEventListener("scroll",position,true);
            }
        });
        trigger.setAttribute("aria-expanded","false");
        outer.append(trigger);
        syncCount();
        for (const node of [count,tile.querySelector(".rbrNumberOfSpectators")]) {
            if (node) new MutationObserver(syncCount).observe(node,{subtree:true,characterData:true,childList:true});
        }
    }

    function arrangeRoomTile(tile) {
        if (tile.querySelector(".amh-room-title")) return;
        const name = tile.querySelector(".rbrRoomNameContainer") || tile.querySelector(".rbrRoomName");
        if (!name) return;
        const header = document.createElement("header");
        header.className = "amh-room-title";
        const details = document.createElement("div");
        details.className = "amh-room-details";
        for (const selector of [".rbrGameMode",".rbrHostContainer",".rbrId"]) {
            const node = tile.querySelector(selector);
            if (node) details.append(node);
        }
        header.append(name);
        const lock = tile.querySelector(".rbrPrivateContainer");
        if (lock) {
            lock.setAttribute("aria-label","Private room"); lock.setAttribute("role","img");
            header.append(lock);
        }
        const host = details.querySelector(".rbrHostContainer");
        if (host) {
            const nameOnly = document.createElement("span");
            nameOnly.className = "amh-room-host";
            const syncHost = () => {
                nameOnly.textContent = host.querySelector(".rbrHost")?.textContent ??
                    host.textContent.trim().replace(/^Host\s*:\s*/i,"");
            };
            syncHost();
            new MutationObserver(syncHost).observe(host,{childList:true,subtree:true,characterData:true});
            host.after(nameOnly);
        }
        const mode = details.querySelector(".rbrGameMode");
        if (mode) {
            const syncMode = () => {
                const key = (mode.getAttribute("data-i18n")?.split(".").pop() ||
                    mode.textContent.trim().toLowerCase().replaceAll(" ","_"));
                mode.dataset.amhMode = key;
                let hue = 0;
                for (const letter of key) hue = (hue * 31 + letter.codePointAt(0)) % 360;
                mode.style.setProperty("--other-mode-fill","hsl("+hue+" 35% 34%)");
            };
            syncMode();
            new MutationObserver(syncMode).observe(mode,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["data-i18n"]});
        }
        const stats = document.createElement("div");
        stats.className = "amh-room-stats";
        for (const selector of [".rbrSongFilterContainer",".rbrSelectionContainer",".rbrProgressContainerOuter"]) {
            const control = tile.querySelector(selector);
            if (control) stats.append(control);
        }
        const totals = document.createElement("div");
        totals.className = "amh-room-totals";
        stats.prepend(totals);
        for (const selector of [".rbrNumberOfSongsContainer",".rbrSongsLeftContainer"]) {
            const metric = tile.querySelector(selector);
            if (metric) totals.append(metric);
        }
        const selection = stats.querySelector(".rbrSongFilterContainer");
        if (selection) {
            const label = selection.querySelector(".rbrSongFilter") || selection;
            const syncSelection = () => {
                const text = label.textContent.trim().toLowerCase();
                const key = ["watched","random","mix","custom"].find(value => text === value ||
                    (typeof localizationHandler !== "undefined" &&
                    String(localizationHandler.translate("room_browser.room_tile.song_selection."+value)).trim().toLowerCase() === text));
                selection.dataset.pool = key || label.getAttribute("data-i18n")?.split(".").pop() || "";
            };
            syncSelection();
            new MutationObserver(syncSelection).observe(label,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["data-i18n"]});
        }
        bindRoomPlayers(tile,stats.querySelector(".rbrProgressContainerOuter"));
        const secondary = document.createElement("div");
        secondary.className = "amh-room-secondary";
        for (const selector of [".rbrFriendPopover",".rbrNumberOfSpectatorsContainer",".rbrGuessTimeContainer",".rbrAllOptionsIcon"]) {
            const metric = tile.querySelector(selector);
            if (metric) secondary.append(metric);
        }
        const options = secondary.querySelector(".rbrAllOptionsIcon");
        options?.setAttribute("aria-label","Preview lobby settings");
        if (options && !options.matches("button,a[href]")) {
            options.setAttribute("role","button");
            options.tabIndex = 0;
            options.addEventListener("keydown",event => {
                if (["Enter"," "].includes(event.key)) {event.preventDefault(); if (!event.repeat) options.click();}
            });
        }
        tile.prepend(header,details,stats,secondary);
    }

    function arrangeLobbyFilters(filters) {
        if (filters.querySelector(".amh-filter-grid")) return;
        const sections = [
            ["Show Selection",{rbfShowSelectionAuto:"Auto",rbfShowSelectionLooting:"Looting"}],
            ["Song Types",{rbfSongTypeOpening:"Openings",rbfSongTypeEnding:"Endings",rbfSongTypeInsert:"Inserts"}],
            ["Answering Mode",{rbfAsnweringTyping:"Typing",rbfAnsweringMultipleChoice:"Multiple Choice"}],
            ["Song Selection",{rbfSongSelectionWatched:"Watched",rbfSongSelectionUnwatched:"Unwatched",rbfSongSelectionRandom:"Random"}],
            ["Scoring",{rbfScoringCount:"Count",rbfScoringHint:"Hint",rbfScoringSpeed:"Speed",rbfScoringLives:"Lives",rbfScoringBoss:"Boss"}],
            ["Number of Players","rbfRoomSize"],["Number of Songs","rbfSongCount"],
            ["Guess Time","rbfGuessTime"],["Difficulty","rbrDifficulty"],
            ["Anime Type",{rbrTvType:"TV",rbrMovieType:"Movie",rbrOVAType:"OVA",rbrONAType:"ONA",rbrSpecialType:"Special"}],
            ["Only Non-Default Settings",{rbrSamplePoint:"Sample Point",rbrPlaybackSpeed:"Playback Speed",rbrAnimeScore:"Anime Score",
                rbrVintage:"Vintage",rbrGenre:"Genre",rbrTag:"Tag",rbrPopularity:"Popularity"}]
        ];
        const known = new Set(sections.flatMap(([,items])=>typeof items==="string" ? [items] : Object.keys(items)));
        if ([...filters.querySelectorAll("input,button,select,textarea")].some(el=>!known.has(el.id) && !el.closest(".slider"))) return;
        const grid = document.createElement("div");
        grid.className = "amh-filter-grid";
        for (const [title,items] of sections) {
            const range = typeof items==="string";
            const controls = (range ? [items] : Object.keys(items)).map(id=>filters.querySelector("#"+id)).filter(Boolean);
            if (!controls.length) continue;
            const card = document.createElement("section"), caption = document.createElement("div");
            card.className = "amh-filter-card"; caption.className = "amh-filter-caption";
            caption.textContent = title;
            card.append(caption);
            if (range) {
                const track = window.jQuery?.(controls[0]).data("slider")?.getElement();
                if (track) card.append(track);
                card.append(controls[0]);
            } else {
                if (controls.length > 3) card.classList.add("amh-filter-wide");
                const choices = document.createElement("div");
                choices.className = "checkboxContainer";
                for (const input of controls) {
                    const option = document.createElement("div"), label = document.createElement("label");
                    const box = input.closest(".customCheckbox") || document.createElement("span");
                    box.classList.add("customCheckbox");
                    if (!box.contains(input)) box.append(input);
                    label.htmlFor = input.id;
                    const translated = input.labels && Array.from(input.labels).find(el=>el.textContent.trim() && !box.contains(el));
                    label.textContent = translated?.textContent.trim() || items[input.id];
                    option.append(box,label); choices.append(option);
                }
                card.append(choices);
            }
            grid.append(card);
        }
        if (!grid.childElementCount) return;
        filters.replaceChildren(grid);
    }

    function bindRoomFinder(room) {
        const top = room.querySelector(".topMenuBar"), hider = room.querySelector("#rbRoomHider");
        if (!top || !hider || room.classList.contains("amh-finder")) return;
        room.classList.add("amh-finder");
        hider.tabIndex = 0;
        const back = top.querySelector(".topMenuBack");
        if (back && !back.matches("button,a[href]")) {
            const target = back.querySelector("[onclick],button,a[href]") || back.firstElementChild;
            back.setAttribute("role","button");
            back.tabIndex = 0;
            back.addEventListener("click",event => {
                if (event.target === back && target) {event.stopImmediatePropagation(); target.click();}
            },true);
            back.addEventListener("keydown",event => {
                if (event.target === back && ["Enter"," "].includes(event.key)) {
                    event.preventDefault(); if (!event.repeat) (target || back).click();
                }
            });
        }
        const sidebar = document.createElement("nav");
        sidebar.className = "amh-lobby-nav"; sidebar.setAttribute("aria-label","Lobby shortcuts");
        hider.before(sidebar);
        addButton(sidebar,"Daily Quests","tasks",showDailyQuests);
        addButton(sidebar,"Settings","sliders",() => {bindSettings(byId("settingModal")); options.show();});
        addButton(sidebar,"Song history","history",() => songHistoryWindow.show());
        const host = room.querySelector("#roomBrowserHostButton");
        if (host) {
            sidebar.append(host);
            if (!host.matches("button,a[href],input")) {
                host.setAttribute("role","button"); host.tabIndex=0;
                host.addEventListener("keydown",event=>{
                    if (!["Enter"," "].includes(event.key)) return;
                    event.preventDefault();
                    if (!event.repeat) host.click();
                });
            }
        }
        const tiles = room.querySelector("#rbRoomContainer");
        if (tiles) {
            for (const tile of tiles.querySelectorAll(".rbRoom")) arrangeRoomTile(tile);
            new MutationObserver(records => {
                for (const record of records) for (const tile of record.addedNodes) {
                    if (tile.nodeType===1 && tile.matches(".rbRoom")) arrangeRoomTile(tile);
                }
            }).observe(tiles,{childList:true});
        }
        const nexus = document.createElement("button");
        nexus.type="button"; nexus.className="amh-lobby-tool"; nexus.textContent="Nexus"; nexus.setAttribute("aria-pressed","false");
        const nexusAnchor = document.createElement("div");
        nexusAnchor.className = "amh-nexus-anchor";
        (room.querySelector("#rbFilterContainer") || top).append(nexusAnchor);
        nexusAnchor.append(nexus);
        const nexusPanel = room.querySelector(".nexusRoomBrowser");
        if (nexusPanel) nexusAnchor.append(nexusPanel);
        nexus.onclick=() => {
            const show = room.classList.toggle("amh-show-nexus");
            nexus.setAttribute("aria-pressed",String(show));
            if (nexusPanel && show !== nexusPanel.classList.contains("open")) nexusPanel.querySelector(".nrmHeader")?.click();
        };
        const filters = room.querySelector("#rbSettingFilterContainer"), oldTrigger = room.querySelector("#rbShowFilters");
        const search = room.querySelector("#rbSearchInput"), searchBox = room.querySelector("#rbSearchContainer");
        const tour = document.createElement("button");
        const syncTour = () => tour.setAttribute("aria-pressed",String(search?.value.trim().toLowerCase()==="tour"));
        if (search && searchBox) {
            const searchTools = document.createElement("div");
            searchTools.className = "amh-room-search-tools";
            searchBox.before(searchTools);
            tour.type = "button";
            tour.className = "amh-lobby-tool amh-tour";
            tour.textContent = "Tour";
            searchTools.append(tour,searchBox);
            search.addEventListener("input",syncTour);
            tour.onclick = () => {
                search.value = search.value.trim().toLowerCase()==="tour" ? "" : "tour";
                search.dispatchEvent(new Event("input",{bubbles:true}));
                if (typeof roomBrowser !== "undefined") roomBrowser.applyTileFilter();
            };
        }
        let dialog, updateFilterIndicator;
        if (filters && oldTrigger) {
            const trigger = document.createElement("button");
            trigger.type="button"; trigger.className="amh-lobby-tool";
            const funnel = document.createElement("span");
            funnel.className = "fa fa-filter";
            funnel.setAttribute("aria-hidden","true");
            trigger.append(funnel);
            trigger.setAttribute("aria-label","Filters");
            trigger.setAttribute("aria-expanded","false"); trigger.setAttribute("aria-controls","amh-room-filters");
            oldTrigger.after(trigger);
            const counter = room.querySelector("#rbGameCounter");
            const toolbar = room.querySelector("#rbFilterContainer");
            if (toolbar) {
                for (const control of [searchBox?.closest(".amh-room-search-tools"),trigger,nexusAnchor,counter]) {
                    if (control) toolbar.append(control);
                }
            }
            dialog = document.createElement("dialog"); dialog.id="amh-room-filters"; dialog.setAttribute("aria-labelledby","amh-room-filter-title");
            const header = document.createElement("header"), title = document.createElement("strong"), close = document.createElement("button");
            title.id="amh-room-filter-title"; title.textContent="Lobby filters";
            close.type="button"; close.textContent="×"; close.setAttribute("aria-label","Close lobby filters");
            header.append(title,close); dialog.append(header,filters); room.append(dialog);
            const center = bindTitleDrag(dialog,header,document.documentElement);
            updateFilterIndicator = () => {
                const defaults = typeof roomFilter === "undefined" ? null : roomFilter._DEFAULT_VALUES;
                const changed = !!room.querySelector("#rbMajorFilterInner input:checked") ||
                    !!room.querySelector("#rbSearchInput")?.value || nexus.getAttribute("aria-pressed")==="true" ||
                    (defaults ? defaults.TRUE_CHECKBOXES.some(box => box[0] && !box[0].checked) ||
                        defaults.FALSE_CHECKBOXES.some(box => box[0]?.checked) ||
                        defaults.SLIDERS.some(({SLIDER,VALUE}) => {
                            const value = SLIDER.data("slider")?.getValue();
                            return value && String(value)!==String(VALUE);
                        }) : Array.from(filters.querySelectorAll("input[type=checkbox]")).some(el=>el.checked!==el.defaultChecked));
                trigger.classList.toggle("amh-filtered",Boolean(changed));
                trigger.setAttribute("aria-label",changed ? "Filters, active" : "Filters");
            };
            for (const type of ["click","change","input"]) room.addEventListener(type,()=>queueMicrotask(updateFilterIndicator));
            window.jQuery?.(filters).on("change.amhRoomFilter",updateFilterIndicator);
            function refreshRanges() {
                for (const input of filters.querySelectorAll(".sliderInput, #rbfRoomSize,#rbfSongCount,#rbfGuessTime,#rbrDifficulty")) {
                    const slider = window.jQuery?.(input).data("slider");
                    if (!slider || slider.element !== input) continue;
                    const track = slider.getElement();
                    let output = track.parentElement.querySelector(".amh-filter-range");
                    if (!output) {
                        output = document.createElement("output"); output.className="amh-filter-range"; track.before(output);
                        window.jQuery(input).on("change.amhRoom",() => {output.textContent=String(slider.getValue()).replace(","," – ");});
                    }
                    output.textContent=String(slider.getValue()).replace(","," – "); slider.relayout();
                }
            }
            trigger.onclick=() => {
                if (dialog.open) {dialog.close();return;}
                arrangeLobbyFilters(filters);
                center(); dialog.show(); trigger.setAttribute("aria-expanded","true"); refreshRanges(); close.focus();
            };
            close.onclick=() => dialog.close();
            dialog.addEventListener("keydown",event=>{if(event.key==="Escape"){event.stopPropagation(); dialog.close();}});
            dialog.addEventListener("close",()=>{trigger.setAttribute("aria-expanded","false"); if (room.getClientRects().length) trigger.focus();});
        }
        function syncFinder() {
            const visible=room.isConnected && Boolean(room.getClientRects().length);
            syncTour();
            updateFilterIndicator?.();
            document.documentElement.classList.toggle("amh-browsing",visible);
            syncRoster();
            if (!visible) {

                if(dialog?.open) dialog.close();
                if(room.classList.contains("amh-show-nexus")) nexus.click();
            }
        }
        new MutationObserver(syncFinder).observe(room,{attributes:true,attributeFilter:["class","style","hidden"]});
        syncFinder();
    }
    const roomPage = byId("roomBrowserPage");
    if (roomPage) bindRoomFinder(roomPage);
    else {
        const waitForRoom = new MutationObserver(() => {
            const room = byId("roomBrowserPage");
            if (room?.querySelector("#rbRoomHider")) {waitForRoom.disconnect(); bindRoomFinder(room);}
        });
        waitForRoom.observe(document.body,{childList:true,subtree:true});
    }

        function bindProfileEditor(layer) {
        if (!layer) return;
        let session;
        function inspect() {
            const card=layer.querySelector(".playerProfileContainer.edit");
            if (session && session.card !== card) {session.dispose(); session=null;}
            if (!session && card?.querySelector(".ppImageSelector,.ppBadgeOptions,.ppNameOptions")) session=openEditor(card);
            const model=typeof playerProfileController !== "undefined" && playerProfileController.currentProfile;
            const footer=model?.imageSelector && model.$profile?.[0]?.querySelector(".ppFooterText");
            if (footer && !footer.querySelector(".amh-edit-profile")) {
                const edit=document.createElement("button"); edit.type="button"; edit.className="amh-edit-profile"; edit.textContent="Edit profile";
                edit.onclick=()=>model.toggleEdit(); footer.append(edit);
            }
        }
        function openEditor(card) {
            const lifetime=new AbortController(), moves=[];
            const focus=document.activeElement;
            const header=document.createElement("header"), title=document.createElement("strong"), close=document.createElement("button");
            header.className="amh-editor-header"; title.textContent="Edit profile"; close.type="button"; close.textContent="×"; close.setAttribute("aria-label","Close profile editor");
            header.append(title,close);
            const nav=document.createElement("nav"), body=document.createElement("div");
            nav.className="amh-editor-nav"; nav.setAttribute("aria-label","Profile sections"); body.className="amh-editor-body";
            const origin={left:card.style.left,top:card.style.top,role:card.getAttribute("role"),label:card.getAttribute("aria-label")};
            card.classList.add("amh-profile-editor"); card.setAttribute("role","dialog"); card.setAttribute("aria-label","Edit profile");
            card.append(header,nav,body);
            function move(node,target) {
                const marker=document.createComment("AMQ profile control"); node.before(marker); target.append(node); moves.push({node,marker});
            }
            for (const [name,selectors] of [
                ["Picture",[".ppImageContainer",".ppImageSelector"]],
                ["Badges",[".ppBadgeContainer",".ppBadgeOptions"]],
                ["Name & privacy",[".ppEditNameButton",".ppNameOptions",".ppStatsRow"]]
            ]) {
                const nodes=selectors.flatMap(selector=>Array.from(card.querySelectorAll(selector)));
                if (!nodes.length) continue;
                const page=document.createElement("section");
                page.className="amh-editor-page"; page.setAttribute("aria-label",name); body.append(page);
                let stats;
                for (const node of nodes) {
                    if (!node.matches(".ppStatsRow")) {move(node,page);continue;}
                    if (!stats) {stats=document.createElement("div");stats.className="amh-editor-stats";page.append(stats);}
                    move(node,stats);
                }
                const tab=document.createElement("button"); tab.type="button"; tab.textContent=name; nav.append(tab);
                tab.onclick=()=>{
                    for (const sibling of nav.children) sibling.setAttribute("aria-pressed",String(sibling===tab));
                    for (const sibling of body.children) sibling.hidden=sibling!==page;
                    body.scrollTop=0;
                    const jq=window.jQuery;
                    if (jq?.fn.perfectScrollbar) jq(page).find(".ps").perfectScrollbar("update");
                    if (name==="Picture") {
                        const emotes=playerProfileController.currentProfile?.imageSelector?.emoteEntries || {};
                        for (const entry of Object.values(emotes)) entry.preLoadImage?.lazyLoadEvent();
                    }
                };
                page.hidden=true;
            }
            nav.firstChild?.onclick();
            const statActions=[];
            for (const row of body.querySelectorAll(".ppStatsRow")) {
                const controls=document.createElement("div");
                controls.className="amh-stat-actions";
                for (const native of row.querySelectorAll(".ppListToggle,.ppHideToogle")) {
                    const action=document.createElement("button");action.type="button";
                    if (native.matches(".ppListToggle")) action.textContent="Change list";
                    else {
                        const hider=row.querySelector(".ppStatsHider");
                        const sync=()=>{
                            const hidden=hider ? hider.classList.contains("active") : !!native.querySelector(".fa-eye-slash");
                            action.dataset.visibility=hidden ? "show" : "hide";
                            action.textContent=hidden ? "Show" : "Hide";
                        };
                        sync();
                        const watch=new MutationObserver(sync);
                        watch.observe(hider || native,{subtree:!hider,attributes:true,attributeFilter:["class"]});
                        lifetime.signal.addEventListener("abort",()=>watch.disconnect(),{once:true});
                    }
                    action.onclick=()=>native.click();
                    controls.append(action);
                }
                if (controls.childElementCount) {row.append(controls);statActions.push(controls);}
            }
            const reset=bindTitleDrag(card,header,document.documentElement,undefined,true,lifetime.signal);
            function dismiss() {
                if (playerProfileController.currentProfile?.$profile?.[0]===card) playerProfileController.clearProfiles();
                else card.querySelector(".close")?.click();
                if (focus?.isConnected && focus!==document.body) focus.focus({preventScroll:true});
            }
            close.onclick=dismiss;
            card.addEventListener("keydown",event=>{if(event.key==="Escape"){event.stopPropagation();dismiss();}},{signal:lifetime.signal});
            const nickname=body.querySelector(".ppEditNameButton");
            if (nickname) {
                const button=document.createElement("button");
                button.type="button";
                button.className="amh-edit-nickname";
                button.setAttribute("aria-haspopup","dialog");
                button.textContent="Change nickname";
                button.onclick=()=>nickname.click();
                nickname.after(button);
                nickname.addEventListener("click",()=>queueMicrotask(dismiss),{signal:lifetime.signal});
            }
            close.focus({preventScroll:true});
            return {card,dispose(){
                lifetime.abort(); reset();
                statActions.forEach(actions=>actions.remove());
                for(const {node,marker} of moves) marker.replaceWith(node);
                header.remove(); nav.remove(); body.remove(); card.classList.remove("amh-profile-editor");
                card.style.left=origin.left; card.style.top=origin.top;
                for(const [key,value] of [["role",origin.role],["aria-label",origin.label]]) {
                    if(value===null) card.removeAttribute(key); else card.setAttribute(key,value);
                }
            }};
        }
        new MutationObserver(records=>{
            if(records.some(r=>r.type==="childList" && (r.target===layer || r.addedNodes.length && !session) ||
                r.type==="attributes" && r.target.matches(".playerProfileContainer"))) inspect();
        }).observe(layer,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
        inspect();
    }
    bindProfileEditor(byId("playerProfileLayer"));

        function getAnswerAutocomplete(input) {
        if (typeof autoCompleteController === "undefined") return;
        return autoCompleteController.awesomepleteInstances?.find(widget => widget.input === input);
    }

    function bindAnswerAutocomplete(answerBar) {
        if (!answerBar) return;
        let paused=null;
        function resume(search) {
            if (!paused) return;
            const {widget,minChars}=paused;
            paused=null;
            if (widget.minChars!==Infinity) return;
            widget.minChars=minChars;
            const input=widget.input;
            if (search && input.value && !input.disabled && document.activeElement===input && getAnswerAutocomplete(input)===widget) widget.evaluate();
        }
        answerBar.addEventListener("keydown",event=>{
            if (event.target.id!=="qpAnswerInput") return;
            if (event.key!=="Backspace" || !event.repeat || event.isComposing) {resume(false);return}
            const widget=getAnswerAutocomplete(event.target);
            if (paused?.widget===widget || !widget || !Number.isFinite(widget.minChars) ||
                typeof widget.hide!=="function" || typeof widget.evaluate!=="function") return;
            resume(false);
            paused={widget,minChars:widget.minChars};
            // Keep native editing and undo running, but skip the title search for each repeat.
            widget.minChars=Infinity;
            widget.hide();
        },true);
        answerBar.addEventListener("input",event=>{
            const input=event.target;
            if (input.id!=="qpAnswerInput") return;
            if (paused && (event.isComposing || event.inputType!=="deleteContentBackward" && event.inputType!=="deleteWordBackward")) resume(false);
            if (!input.value && !event.isComposing && !paused) getAnswerAutocomplete(input)?.hide?.();
        },true);
        answerBar.addEventListener("keyup",event=>{if(event.key==="Backspace") resume(true)},true);
        answerBar.addEventListener("focusout",()=>resume(false));
        window.addEventListener("blur",()=>resume(false));
    }

    // Adapted from ayyu's Auto Case and xdd's NGMC Guess Counter.
    function setupQuizToolbarTools(page,bar,counter) {
        const modes=[["Lowercase","a",s=>s.toLowerCase()],["Uppercase","A",s=>s.toUpperCase()],
            ["Alternate case",null,s=>Array.from(s,(ch,i)=>i%2 ? ch.toUpperCase() : ch.toLowerCase()).join("")]];
        let transform=null;
        const boundTypingInputs=new WeakSet();
        function bindAutoCase() {
            const typing=typeof quiz!=="undefined" && quiz.answerInput?.typingInput;
            if (!typing?.$input?.[0] || typeof typing.submitAnswer!=="function") return;
            if (!boundTypingInputs.has(typing)) {
                const submitAnswer=typing.submitAnswer;
                // Both Enter and AMQ's end-of-round Auto Submit use the typing controller.
                typing.submitAnswer=function (...args) {
                    const input=this.$input[0];
                    if (transform && input.value) input.value=transform(input.value);
                    return submitAnswer.apply(this,args);
                };
                boundTypingInputs.add(typing);
            }
            return typing;
        }
        const group=document.createElement("div");
        group.className="amh-case-buttons";group.setAttribute("role","group");group.setAttribute("aria-label","Auto Case");
        for (const [label,icon,apply] of modes) {
            const btn=document.createElement("button");btn.type="button";
            if (icon) btn.textContent=icon;
            else btn.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="10" cy="3.5" r="2.3"/><path d="M8 7a1.5 1.5 0 0 1 3-.2l.4 2.8h4.8v2h-4.5l.2 1.6h4.8c.5 0 1 .3 1.2.8l2.4 5 2.1-.9.8 1.9-4.3 1.8-3.1-6.2h-5.5c-.8 0-1.4-.5-1.5-1.3z"/><path d="M6.7 10.3l.4 2.4a4.5 4.5 0 1 0 5.9 6.1l1.1-2.1 1.3 2.7a6.8 6.8 0 1 1-8.7-9.1z"/></svg>';
            btn.setAttribute("aria-label",label);btn.setAttribute("aria-pressed","false");
            btn.onclick=()=>{
                transform=transform===apply ? null : apply;
                if (transform) bindAutoCase();
                for (const item of group.children) item.setAttribute("aria-pressed",String(item===btn && !!transform));
                if (typeof gameChat!=="undefined") gameChat.systemMessage?.(transform ? "Auto Case: "+label : "Auto Case off");
            };
            group.append(btn);
        }
        const tools=document.createElement("div");
        tools.className="amh-play-icon-tools";
        const heart=bar.querySelector(".amh-toolbar-icon");
        heart.innerHTML='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21 3.7 13C-2.7 6.8 5.2-.9 11.3 4.9l.7.7.7-.7C18.8-.9 26.7 6.8 20.3 13Z"/></svg>';
        tools.append(heart,group);bar.append(tools);
        page.addEventListener("keydown",event=>{
            const input=event.target;
            if (!transform || event.key!=="Enter" || event.defaultPrevented ||
                event.isComposing || event.keyCode===229 || input.id!=="qpAnswerInput" || input.disabled) return;
            const typing=bindAutoCase();
            if (typing?.$input[0]!==input) return;
            // Accept a highlighted suggestion and submit it with the same key press.
            event.preventDefault();
            event.stopPropagation();
            if (event.repeat) return;
            const autocomplete=getAnswerAutocomplete(input);
            if (autocomplete?.opened && autocomplete.selected) autocomplete.select();
            typing.submitAnswer(true);
        },true);

        counter.className="amh-counter";
        counter.innerHTML='<form><label for="amh-starting-guesses">Starting guesses</label><input id="amh-starting-guesses" type="text" inputmode="numeric" placeholder="4432"><button>Set teams</button></form>'+
            '<div class="amh-counter-teams"></div><button type="button" data-reset-guesses>Reset guesses</button>'+
            '<h4>Lives</h4><div class="amh-counter-lives"></div><button type="button" data-reset-lives>Reset lives</button>'+
            '<h4 id="amh-broadcast-heading">Broadcast</h4><div class="amh-counter-broadcast" role="group" aria-labelledby="amh-broadcast-heading">'+
            '<button type="button" aria-pressed="true" data-send-guesses>Guesses</button><button type="button" aria-pressed="true" data-send-lives>Lives</button></div>';
        for (const toggle of counter.querySelectorAll(".amh-counter-broadcast button")) {
            toggle.onclick=()=>toggle.setAttribute("aria-pressed",String(toggle.getAttribute("aria-pressed")!=="true"));
        }
        const teams=counter.querySelector(".amh-counter-teams"), lives=counter.querySelector(".amh-counter-lives");
        function broadcast(group,separator,enabled) {
            if (counter.querySelector(enabled).getAttribute("aria-pressed")!=="true" || !group.childElementCount || typeof socket==="undefined") return;
            const msg=Array.from(group.querySelectorAll("output"),el=>el.value).join(separator);
            socket.sendCommand({type:"lobby",command:"game chat message",data:{msg,teamMessage:false}});
        }
        const sendTeams=()=>broadcast(teams,"","[data-send-guesses]"), sendLives=()=>broadcast(lives,"-","[data-send-lives]");
        function addCounter(group,label,start,send) {
            const row=document.createElement("div"),value=document.createElement("output");
            if (group===teams) {
                const name=document.createElement("span");name.textContent=label;row.append(name);
            }
            value.setAttribute("aria-label",group===lives ? label+" lives" : label+" guesses");
            function update(n) {
                value.value=String(n);value.dataset.band=n===0 ? "empty" : n<=2 ? "low" : "ok";
            }
            update(start);value.dataset.start=start;
            for (const [sign,step] of [["−",-1],["+",1]]) {
                const btn=document.createElement("button");btn.type="button";btn.textContent=sign;
                btn.setAttribute("aria-label",(step<0 ? "Decrease " : "Increase ")+label);
                btn.onclick=()=>{const n=Number(value.value)+step;if(n>=0){update(n);send()}};
                row.append(btn);if(step<0) row.append(value);
            }
            group.append(row);
        }
        function fill(group,values,send) {
            group.replaceChildren();values.forEach(([name,n])=>addCounter(group,name,n,send));
        }
        let initial=[];
        counter.querySelector("form").onsubmit=e=>{
            e.preventDefault();
            initial=Array.from(counter.querySelector('input[type=text]').value.replace(/\D/g,""),(n,i)=>["T"+(i+1),Number(n)]);
            fill(teams,initial,sendTeams);
        };
        counter.querySelector("[data-reset-guesses]").onclick=()=>{fill(teams,initial,sendTeams);sendTeams()};
        const resetLives=()=>fill(lives,[["Left",5],["Right",5]],sendLives);
        resetLives();counter.querySelector("[data-reset-lives]").onclick=()=>{resetLives();sendLives()};
        return ()=>{if (transform) bindAutoCase()};
    }
    function bindSongCreditDetails(page) {
        const field=page.querySelector("#qpSongArtist");
        if (!field) return ()=>{};
        const roles={qpSongArtistTitle:"artistInformation",qpSongComposerTitle:"composerInformation",qpSongArrangerTitle:"arrangerInformation"};
        const roleSelector=Object.keys(roles).map(id=>"#"+id).join(",");
        const panel=document.createElement("section");
        panel.className="amh-play-panel amh-credit-panel";panel.popover="auto";
        panel.id="amh-song-credit-details";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Song credit details");
        panel.innerHTML='<header><span></span><button type="button" aria-label="Close song credit details">×</button></header><div></div>';
        page.append(panel);
        const title=panel.querySelector("header span"), body=panel.lastElementChild;
        panel.querySelector("header button").onclick=()=>panel.hidePopover();
        bindTitleDrag(panel,panel.firstElementChild,document.documentElement);
        let pending=null, expiry=0;
        const cached=new Map(), path=[];
        const key=credit=>credit.groupId ? "group:"+credit.groupId : "artist:"+credit.artistId;
        function cancelRequest() {
            pending?.unbindListener();pending=null;clearTimeout(expiry);
        }
        function reset() {
            cancelRequest();path.length=0;cached.clear();
            if (panel.matches(":popover-open")) panel.hidePopover();
        }
        panel.addEventListener("toggle",()=>{if (!panel.matches(":popover-open")) cancelRequest()});
        function render(credit,info) {
            body.replaceChildren();
            if (path.length>1) {
                const back=document.createElement("button");back.type="button";back.textContent="Back";
                back.onclick=()=>{path.pop();openCredit(path.at(-1))};body.append(back);
            }
            const heading=document.createElement("h3");heading.textContent=credit.name;body.append(heading);
            title.textContent=credit.groupId ? "Group details" : "Artist details";
            if (!info) {
                const status=document.createElement("p");status.textContent="Loading details…";body.append(status);return;
            }
            for (const [label,entries] of [["Members",[...(info.memberGroups || []),...(info.memberArtists || [])]],
                ["Member of",info.memberInGroups],["Alternative names",info.altNames]]) {
                if (!entries?.length) continue;
                const labelNode=document.createElement("h4"),list=document.createElement("ul");
                labelNode.textContent=label;body.append(labelNode,list);
                for (const entry of entries) {
                    const item=document.createElement("li");list.append(item);
                    if (entry?.artistId || entry?.groupId) {
                        const btn=document.createElement("button");btn.type="button";btn.textContent=entry.name;
                        btn.onclick=()=>{path.push(entry);openCredit(entry)};item.append(btn);
                    } else item.textContent=entry?.name ?? entry;
                }
            }
        }
        function openCredit(credit) {
            cancelRequest();
            const id=key(credit), known=cached.get(id);
            render(credit,known);
            if (!panel.matches(":popover-open")) panel.showPopover();
            if (known) return;
            pending=new Listener("artist hover information",({hoverInfo})=>{
                if (!hoverInfo || key(hoverInfo)!==id) return;
                cancelRequest();cached.set(id,hoverInfo);render(credit,hoverInfo);
            });
            pending.bindListener();
            expiry=setTimeout(()=>{cancelRequest();body.lastElementChild.textContent="Details unavailable."},12000);
            socket.sendCommand({type:"library",command:"artist hover information",data:{artistId:credit.artistId,groupId:credit.groupId}});
        }
        for (const control of [field,...page.querySelectorAll(roleSelector)]) {
            control.setAttribute("role","button");control.tabIndex=0;
            if (control===field) control.setAttribute("aria-haspopup","dialog");
            control.addEventListener("keydown",e=>{if(e.key==="Enter" || e.key===" "){e.preventDefault();control.click()}});
        }
        page.addEventListener("click",e=>{
            if (!field.contains(e.target) || !field.closest(".amh-play-info")) return;
            const info=typeof quiz!=="undefined" && quiz.infoContainer;
            const selected=page.querySelector(".qpSongCreatorTitle.active")?.id;
            const current=info?.[roles[selected] || "artistInformation"];
            if (!current?.artistId && !current?.groupId) {reset();return}
            const {name,artistId,groupId}=current;
            const credit={name,artistId,groupId};
            path.length=0;path.push(credit);openCredit(credit);
        });
        return reset;
    }
    function bindExtraSongInfo(page) {
        const trigger=page.querySelector("#qpExtraSongInfo");
        if (!trigger) return;
        const hider=page.querySelector("#qpInfoHider");
        window.jQuery?.(trigger)?.data("bs.popover")?.disable();
        const panel=document.createElement("section");
        panel.id="amh-extra-song-info";panel.className="amh-play-panel";panel.popover="manual";
        panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Extra song info");
        panel.innerHTML='<header>Extra song info<button type="button" aria-label="Close extra song info">×</button></header><div></div>';
        page.append(panel);
        const body=panel.lastElementChild;
        bindTitleDrag(panel,panel.firstElementChild,document.documentElement);
        trigger.tabIndex=0;
        trigger.setAttribute("role","button");trigger.setAttribute("aria-label","Extra song info");
        trigger.setAttribute("aria-controls",panel.id);trigger.setAttribute("aria-expanded","false");
        trigger.setAttribute("aria-haspopup","dialog");
        const open=()=>panel.matches(":popover-open");
        function close() {
            if (open()) panel.hidePopover();
            trigger.setAttribute("aria-expanded","false");
        }
        trigger.addEventListener("click",()=>{
            if (open()) {close();return;}
            body.textContent="Awaiting reveal";
            if (!hider || hider.matches(".hide,.hidden,[hidden]")) {
                const details=typeof quiz!=="undefined" && quiz.infoContainer?.$extraAnimeContent;
                const nodes=details?.toArray?.();
                if (nodes?.length) body.replaceChildren(...nodes.map(node=>node.cloneNode(true)));
            }
            panel.showPopover();
            trigger.setAttribute("aria-expanded","true");
        });
        trigger.addEventListener("keydown",event=>{
            if (!["Enter"," "].includes(event.key)) return;
            event.preventDefault();
            if (!event.repeat) trigger.click();
        });
        function dismiss() {close();trigger.focus({preventScroll:true});}
        panel.querySelector("header button").onclick=dismiss;
        panel.addEventListener("keydown",event=>{
            if (event.key==="Escape") {event.stopPropagation();dismiss();}
        });
        return close;
    }
    function setupBossPanel(panel) {
        if (!panel || panel.classList.contains("amh-boss-panel")) return;
        const find=id=>panel.querySelector("#gcBossMode"+id);
        const portrait=find("AvatarArea"), name=find("AvatarNameContainer"), powers=find("AbilityContianer");
        if (!portrait || !name || !powers) return;
        panel.classList.add("amh-boss-panel");
        const header=document.createElement("header"), identity=document.createElement("div"), details=document.createElement("div");
        header.className="amh-boss-heading";identity.className="amh-boss-identity";details.className="amh-boss-details";
        header.innerHTML='<h3>Boss Fight</h3>';
        const queue=find("QueueContainer"), song=find("SongCountContainerOuter"), counter=find("AbilityCounter");
        if (queue) header.append(queue);
        const life=panel.querySelector(".qpLiftContainer");
        details.append(name);
        const stats=document.createElement("div");stats.className="amh-boss-stats";
        if (life) {
            const label=document.createElement("span");label.textContent="Lives";
            stats.append(label,life);life.setAttribute("role","img");
            const refreshLives=()=>{
                const available=life.querySelectorAll(".qpLife:not(.hide,.hidden,[hidden])");
                const remaining=Array.from(available).filter(el=>el.classList.contains("active")).length;
                life.setAttribute("aria-label",remaining+" of "+available.length+" lives remaining");
            };
            new MutationObserver(refreshLives).observe(life,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"]});
            refreshLives();
        }
        if (song) stats.append(song);
        details.append(stats);
        const answer=portrait.querySelector(".qpAvatarAnswerContainer"), result=find("AvatarResultTextContainer");
        if (answer) details.append(answer);
        if (result) details.append(result);
        identity.append(portrait,details);
        panel.prepend(header,identity);
        if (counter) panel.append(counter);
        panel.append(powers);
        for (const source of powers.querySelectorAll(".gcBossModeAbility")) {
            const button=document.createElement("button");button.type="button";button.className="amh-boss-power";
            source.classList.add("amh-boss-power-source");source.after(button);
            function syncButton() {
                button.textContent=source.textContent.trim();
                button.hidden=source.matches(".hide,.hidden,[hidden]");
                button.disabled=source.matches(".inactive,.disabled,.used,[disabled],[aria-disabled=true]");
                button.classList.toggle("amh-used",source.classList.contains("used"));
                button.classList.toggle("amh-active",source.classList.contains("active"));
            }
            button.onclick=()=>{syncButton();if (!button.disabled && !button.hidden) source.click()};
            new MutationObserver(syncButton).observe(source,{subtree:true,childList:true,characterData:true,attributes:true,
                attributeFilter:["class","disabled","aria-disabled","hidden"]});
            syncButton();
        }
    }
    function setupMatchPlayers(page,roster,scores,scheduleRoster) {
        const menu=document.createElement("section");
        menu.className="amh-player-menu";
        menu.popover="auto";
        menu.setAttribute("role","dialog");
        menu.setAttribute("aria-label","Player actions");
        menu.innerHTML='<strong></strong><button type="button" data-action="chat">Chat</button>'+
            '<button type="button" data-action="profile">Profile</button>'+
            '<button type="button" data-action="pin">Pin player</button>'+
            '<button type="button" data-action="focus">Focus</button>';
        page.append(menu);
        const strip=document.createElement("div");
        strip.className="amh-pinned-players";
        strip.hidden=true;
        strip.innerHTML='<strong>Pinned</strong><div role="group" aria-label="Pinned players"></div>';
        const pinnedRow=document.createElement("div");
        pinnedRow.className="amh-pinned-row";
        pinnedRow.setAttribute("aria-label","Pinned player tiles");
        roster.before(strip,pinnedRow);
        const tabs=strip.lastElementChild;
        const pins=new Map();
        let focused=null, selected=null;

        function mark(node,id) {
            if (node.dataset.amhPlayer!==id) node.dataset.amhPlayer=id;
            node.toggleAttribute("data-amh-pinned",pins.has(id));
            node.toggleAttribute("data-amh-focused",id===focused);
        }
        function syncStandings() {
            if (!scores || typeof quiz==="undefined") return;
            for (const [id,entry] of Object.entries(quiz.scoreboard?.playerEntries || {})) {
                const item=entry.$entry?.[0];
                if (item && quiz.players?.[id]) mark(item,id);
            }
        }
        function reveal(node,container) {
            if (!node || !container?.clientHeight) return;
            const bounds=container.getBoundingClientRect(), rect=node.getBoundingClientRect();
            if (rect.top<bounds.top || rect.bottom>bounds.bottom)
                container.scrollTop+=rect.top-bounds.top-(bounds.height-rect.height)/2;
        }
        function focusPlayer(id) {
            focused=id;
            for (const [key,{tab}] of pins) tab.firstElementChild.setAttribute("aria-pressed",String(key===id));
            for (const node of page.querySelectorAll("[data-amh-player]")) mark(node,node.dataset.amhPlayer);
            strip.hidden=!pins.size;
            scheduleRoster();
            if (id===null) return;
            requestAnimationFrame(()=>{
                if (focused!==id) return;
                reveal(quiz.scoreboard?.playerEntries?.[id]?.$entry?.[0],scores?.parentElement);
                const pin=pins.get(id);
                pin?.tab.scrollIntoView({block:"nearest",inline:"nearest"});
                pin?.tile.scrollIntoView({block:"nearest",inline:"nearest"});
            });
        }
        // Keep AMQ's own slots in place so ranked group changes can still update them.
        function restoreTile(pin) {
            if (!pin.slot) return;
            pin.slot.append(...pin.tile.children);
            pin.slot.removeAttribute("data-amh-pin-source");
            pin.slot=null;
        }
        function tileFor(slot,id) {
            const pin=pins.get(id);
            if (!pin) return slot;
            if (slot!==pin.slot) {
                restoreTile(pin);
                pin.slot=slot;
                slot.setAttribute("data-amh-pin-source","");
                slot.removeAttribute("data-amh-player");
                slot.removeAttribute("data-amh-pinned");
                slot.removeAttribute("data-amh-focused");
                pin.tile.append(...slot.querySelectorAll(":scope > .amh-player-details,:scope > .amh-play-portrait"));
            }
            return pin.tile;
        }
        function unpin(id) {
            const pin=pins.get(id);
            restoreTile(pin);
            pin.tile.remove();
            pin.tab.remove();
            pins.delete(id);
            focusPlayer(focused===id ? pins.keys().next().value ?? null : focused);
        }
        function pin(id,name) {
            const tab=document.createElement("div");
            const focus=document.createElement("button"),remove=document.createElement("button");
            focus.type=remove.type="button";
            focus.textContent=name;
            focus.setAttribute("aria-label","Focus "+name);
            focus.onclick=()=>focusPlayer(id);
            remove.textContent="×";
            remove.setAttribute("aria-label","Unpin "+name);
            remove.onclick=()=>unpin(id);
            tab.append(focus,remove);
            tabs.append(tab);
            const tile=document.createElement("div");
            tile.className="amh-pinned-tile";
            pinnedRow.append(tile);
            pins.set(id,{tab,tile,slot:null});
            focusPlayer(id);
        }
        function openMenu(event) {
            const target=event.target.closest("[data-amh-player]");
            if (!target || event.target.closest(".amh-player-result,.qpAvatarAnswerContainer,.qpHintContainer,a,input,button:not(.amh-player-heading)")) return;
            const id=target.dataset.amhPlayer;
            const player=quiz.players?.[id];
            if (!player?.name) return;
            selected={id,player,target};
            const self=player.isSelf || (!quiz.isSpectator && String(quiz.ownGamePlayerId)===id);
            menu.querySelector("strong").textContent=player.name;
            menu.querySelector("[data-action=chat]").hidden=self;
            menu.querySelector("[data-action=pin]").textContent=pins.has(id) ? "Unpin" : "Pin player";
            menu.querySelector("[data-action=focus]").hidden=!pins.has(id) || focused===id;
            menu.showPopover();
            const rect=target.getBoundingClientRect();
            const x=event.detail ? event.clientX : rect.left;
            const y=event.detail ? event.clientY : rect.bottom;
            menu.style.left=Math.max(4,Math.min(innerWidth-menu.offsetWidth-4,x))+"px";
            menu.style.top=Math.max(4,y+menu.offsetHeight+6>innerHeight ? y-menu.offsetHeight-4 : y+4)+"px";
            if (!event.detail) menu.querySelector("button:not([hidden])").focus();
        }
        menu.onclick=event=>{
            const action=event.target.dataset.action;
            if (!action || !selected) return;
            const {id,player,target}=selected;
            menu.hidePopover();
            if (quiz.players?.[id]!==player) return;
            switch (action) {
                case "chat":
                    document.querySelector("#chatContainer.amh-retracted .amh-chat-retract")?.click();
                    socialTab.startChat(player.name);
                    break;
                case "profile":
                    playerProfileController.loadProfile(player.name,window.jQuery(target),{},()=>{},false,true);
                    break;
                case "pin":
                    if (pins.has(id)) unpin(id);
                    else pin(id,player.name);
                    break;
                case "focus": focusPlayer(id);break;
            }
        };
        menu.addEventListener("beforetoggle",event=>{if (event.newState==="closed") selected=null});
        roster.addEventListener("click",openMenu);
        pinnedRow.addEventListener("click",openMenu);
        scores?.addEventListener("click",openMenu);
        function sync(game) {
            if (selected && game?.players?.[selected.id]!==selected.player) menu.hidePopover();
            for (const id of pins.keys()) {
                const slot=game?.players?.[id]?.avatarSlot?.$body?.[0];
                if (!slot || slot.parentElement!==roster) unpin(id);
            }
            syncStandings();
        }
        function clear() {
            menu.hidePopover();
            for (const pin of pins.values()) restoreTile(pin);
            pins.clear();
            tabs.replaceChildren();
            pinnedRow.replaceChildren();
            focusPlayer(null);
        }
        return {mark,sync,syncStandings,clear,strip,pinnedRow,tileFor};
    }
    function setupQuizGame() {
        const page=document.getElementById("quizPage"), shell=page?.closest("#gameChatPage");
        if (!shell || page.dataset.amhQuizBound) return;
        page.dataset.amhQuizBound="1";
        const chatBody=document.getElementById("gcContent");
        if (chatBody) {
            const bindBoss=()=>setupBossPanel(chatBody.querySelector("#gcBossModeContainer"));
            new MutationObserver(bindBoss).observe(chatBody,{childList:true,attributes:true,attributeFilter:["class"]});
            bindBoss();
        }
        // Gameplay can mount the corner controls directly on the page, without a menu bar.
        const bar=page.querySelector(".topMenuBar") || document.createElement("header");
        if (!bar.parentNode) {bar.className="topMenuBar amh-quiz-toolbar";page.prepend(bar)}
        const round=document.createElement("div"), roundTitle=document.createElement("div");
        round.className="amh-quiz-round";roundTitle.className="amh-quiz-round-title";round.append(roundTitle);
        const titleTip=document.createElement("div");
        titleTip.id="amh-play-title-tip";titleTip.popover="manual";titleTip.setAttribute("role","region");titleTip.setAttribute("aria-label","Alternative answers");
        page.append(titleTip);
        let tipSource=null, aliases=[], nativeTitleTip=null;
        const tipControl=source=>source.querySelector(".amh-player-answer") || source;
        function closeTitleTip() {
            if (tipSource) tipControl(tipSource).setAttribute("aria-expanded","false");
            tipSource=null;
            if (titleTip.matches(":popover-open")) titleTip.hidePopover();
        }
        function showTitleTip(source) {
            const header=source===roundTitle, hider=roundTitle.querySelector("#qpAnimeNameHider");
            const revealed=!!hider && !hider.getClientRects().length;
            const answer=source.querySelector(header ? "#qpAnimeName" : ".amh-player-answer");
            const title=answer?.textContent.trim();
            if (!title || !active || (header && !revealed)) return closeTitleTip();
            const correct=source.closest(".amh-player-details")?.dataset.result==="correct";
            const others=revealed && (header || correct) ? aliases.filter(s=>s.toLowerCase()!==title.toLowerCase()) : [];
            if (!others.length) return closeTitleTip();
            if (tipSource!==source) closeTitleTip();
            tipSource=source;
            tipControl(source).setAttribute("aria-expanded","true");
            const label=document.createElement("b"), list=document.createElement("ul");
            label.textContent="Alternative answers";
            for (const name of others) {const li=document.createElement("li");li.textContent=name;list.append(li)}
            titleTip.replaceChildren(label,list);
            if (!titleTip.matches(":popover-open")) titleTip.showPopover();
            positionTitleTip();
        }
        function positionTitleTip() {
            if (!tipSource) return;
            const box=tipSource.getBoundingClientRect(), titleWidth=roundTitle.getBoundingClientRect().width;
            titleTip.style.width=titleWidth ? titleWidth+"px" : "";
            const w=titleTip.getBoundingClientRect().width;
            const below=innerHeight-box.bottom-8, above=box.top-8;
            const up=below<Math.min(260,above);
            titleTip.style.maxHeight=Math.max(40,up ? above : below)+"px";
            titleTip.style.left=Math.max(4,Math.min(innerWidth-w-4,box.left))+"px";
            titleTip.style.top=(up ? Math.max(4,box.top-titleTip.offsetHeight-4) : box.bottom+4)+"px";
        }
        new ResizeObserver(positionTitleTip).observe(roundTitle);
        function bindTitleTip(source) {
            const control=tipControl(source);
            control.setAttribute("aria-controls",titleTip.id);control.setAttribute("aria-expanded","false");
            source.addEventListener("click",()=>tipSource===source ? closeTitleTip() : showTitleTip(source));
        }
        document.addEventListener("keydown",e=>{if (tipSource && e.key==="Escape") closeTitleTip()});
        document.addEventListener("pointerdown",e=>{if (tipSource && !tipSource.contains(e.target) && !titleTip.contains(e.target)) closeTitleTip()},true);
        window.addEventListener("resize",closeTitleTip);
        roundTitle.tabIndex=0;roundTitle.setAttribute("role","button");
        roundTitle.addEventListener("keydown",e=>{if (e.key==="Enter" || e.key===" ") {e.preventDefault();roundTitle.click()}});
        bindTitleTip(roundTitle);
        const closeCredits=bindSongCreditDetails(page);
        const closeExtraSongInfo=bindExtraSongInfo(page);
        const resetTitles=()=>{aliases=[];closeTitleTip()};
        if (typeof Listener==="function") {
            new Listener("play next song",resetTitles).bindListener();
            new Listener("answer results",({songInfo})=>{
                const names=[...Object.values(songInfo?.animeNames || {}),...(songInfo?.altAnimeNames || []),...(songInfo?.altAnimeNamesAnswers || [])];
                const unique=new Map();
                for (const name of names) if (typeof name==="string" && name.trim()) unique.set(name.trim().toLowerCase(),name.trim());
                aliases=[...unique.values()];
                if (tipSource) showTitleTip(tipSource);
            }).bindListener();
        }
        const sidebar=document.createElement("aside");
        sidebar.className="amh-play-rail";sidebar.id="amh-play-details";
        sidebar.setAttribute("aria-label","Gameplay details and shortcuts");
        sidebar.innerHTML='<div class="amh-play-sidebar-body"><section><h3>Song info</h3><div class="amh-play-info"></div></section><section class="amh-play-scores"><h3>Standings</h3><div class="amh-score-columns"><span class="amh-score-team">Team</span><span class="amh-score-rank">Rank</span><span class="amh-score-name">Player</span><span class="amh-score-list">List</span><span class="amh-score-correct">Correct</span><span class="amh-score-value">Points</span></div></section></div><nav aria-label="Quiz shortcuts"></nav>';
        page.append(sidebar);
        function toolbarPanel(id,label,icon) {
            const panel=document.createElement("section"), button=document.createElement("button");
            panel.id=id;panel.popover="auto";panel.className="amh-play-panel";panel.setAttribute("aria-label",label);
            const header=document.createElement("header"),close=document.createElement("button"),body=document.createElement("div");
            close.type="button";close.textContent="×";close.setAttribute("aria-label","Close "+label);
            close.onclick=()=>panel.hidePopover();header.append(label,close);panel.append(header,body);
            button.type="button";button.textContent=icon || label;button.className="amh-play-panel-button";
            if (icon) {button.classList.add("amh-toolbar-icon");button.setAttribute("aria-label",label)}
            button.popoverTargetElement=panel;bar.append(button);page.append(panel);
            if (id!=="amh-play-counter") bindTitleDrag(panel,header,document.documentElement);
            return body;
        }
        const nav=sidebar.querySelector("nav"), rules=toolbarPanel("amh-play-rules","Lobby settings");
        const summary=document.createElement("dl"), allRules=document.createElement("button");
        allRules.type="button";allRules.textContent="All settings";
        allRules.onclick=()=>{rules.parentElement.hidePopover();quiz.viewSettings()};
        rules.append(summary,allRules);
        const media=toolbarPanel("amh-play-av","Video / audio");media.className="amh-play-media";
        const counterTools=toolbarPanel("amh-play-counter","Guess counter","♥");
        const counterPanel=counterTools.parentElement;
        counterPanel.popover="manual";
        counterPanel.addEventListener("keydown",e=>{
            if (e.key==="Escape") counterPanel.hidePopover();
        });
        const counterClose=counterPanel.querySelector("header button");
        const dockButton=document.createElement("button"),counterTab=document.createElement("button");
        const resetCounterPosition=bindTitleDrag(counterPanel,counterPanel.firstElementChild,document.documentElement,()=>!counterTab.isConnected);
        dockButton.type=counterTab.type="button";
        dockButton.className="amh-counter-dock-action";dockButton.textContent="Dock";
        counterClose.before(dockButton);
        counterTab.className="chatBox amh-counter-tab";counterTab.textContent="Counter";counterTab.popoverTargetElement=counterPanel;
        function alignCounter() {
            const dock=counterTab.parentElement;
            if (!dock?.classList.contains("amh-chat-dock")) {undockCounter();return}
            if (dock.classList.contains("amh-retracted") && counterPanel.matches(":popover-open")) counterPanel.hidePopover();
            const rect=dock.getBoundingClientRect();
            counterPanel.style.setProperty("--counter-left",rect.left+"px");
            counterPanel.style.setProperty("--counter-bottom",(innerHeight-rect.top)+"px");
            scheduleRoster();
        }
        const dockSize=new ResizeObserver(alignCounter),dockState=new MutationObserver(alignCounter);
        function undockCounter() {
            dockSize.disconnect();dockState.disconnect();counterTab.remove();
            counterPanel.removeAttribute("data-docked");dockButton.textContent="Dock";
            scheduleRoster();
        }
        dockButton.onclick=()=>{
            if (counterTab.isConnected) {undockCounter();return}
            const dock=document.querySelector("#chatContainer.amh-chat-dock");
            if (!dock) return;
            resetCounterPosition();
            dock.prepend(counterTab);counterPanel.dataset.docked="";dockButton.textContent="Pop out";
            if (dock.classList.contains("amh-retracted")) dock.querySelector(".amh-chat-retract")?.click();
            counterPanel.hidePopover();alignCounter();
            dockSize.observe(dock);dockState.observe(dock,{attributes:true,attributeFilter:["class","style"]});
            counterTab.focus({preventScroll:true});
        };
        counterPanel.addEventListener("beforetoggle",event=>{
            if (event.newState!=="open" || !counterTab.isConnected) return;
            const dock=counterTab.parentElement;
            if (dock.classList.contains("amh-retracted")) dock.querySelector(".amh-chat-retract")?.click();
            alignCounter();
        });
        counterClose.onclick=()=>{counterPanel.hidePopover();if (counterTab.isConnected) undockCounter()};
        const refreshAutoCase=setupQuizToolbarTools(page,bar,counterTools);
        for (const [label,icon,action] of [
            ["Daily Quests","tasks",()=>showDailyQuests()],
            ["Settings","sliders",()=>{bindSettings(document.getElementById("settingModal"));options.show()}],
            ["Song history","history",()=>songHistoryWindow.show()]
        ]) addButton(nav,label,icon,action);
        const railToggle=document.createElement("button");
        railToggle.type="button";railToggle.className="amh-play-rail-toggle";railToggle.textContent="Details";
        railToggle.setAttribute("aria-controls",sidebar.id);railToggle.setAttribute("aria-expanded","false");
        function showRail(open) {
            page.dataset.amhRail=open ? sidebar.id : "";
            railToggle.setAttribute("aria-expanded",String(open));
        }
        railToggle.onclick=()=>showRail(page.dataset.amhRail!==sidebar.id);
        bar.append(railToggle);
        new ResizeObserver(([entry])=>{
            const width=entry.borderBoxSize?.[0]?.inlineSize ?? page.offsetWidth;
            page.classList.toggle("amh-play-compact",width<710);
        }).observe(page,{box:"border-box"});
        const moved=[];
        function mount(selector,target) {
            mountNode(page.querySelector(selector),target);
        }
        function mountNode(node,target) {
            if (!node || node.parentNode===target) return;
            const home=document.createComment(node.id);
            node.before(home);target.append(node);moved.push([node,home]);
        }
        function arrangeGameplay() {
            for (const selector of ["#qpLeaveButton","#qpReturnToLobbyButton","#qpPauseButton","#qpJoinButton","#qpOptionContainer",".amh-quiz-chat-toggle"]) {
                const node=page.querySelector(selector);
                if (node && !bar.contains(node)) mount(selector,bar);
            }
            const center=page.querySelector("#qpAnimeCenterContainer");
            if (center && video?.contains(answerBar)) mountNode(answerBar,center);
            const choices=page.querySelector("#qpMultipleChoiceContainer");
            if (center && choices && video?.contains(choices)) mountNode(choices,center);
            if (center && page.querySelector("#qpCounter") && page.querySelector("#qpAnimeNameContainer")) {
                center.prepend(round);
                mount("#qpCounter",round);
                mount("#qpAnimeNameContainer",roundTitle);
                const nativeTip=window.jQuery?.(roundTitle.querySelector("#qpAnimeNameContainer"))?.data?.("bs.popover");
                if (nativeTip?.enabled) {nativeTip.disable();nativeTitleTip=nativeTip}
                const hider=page.querySelector("#qpAnimeNameHider");
                if (hider && !roundTitle.contains(hider)) mount("#qpAnimeNameHider",roundTitle);
            }
            const info=page.querySelector("#qpSongInfoContainer"), links=page.querySelector("#qpSongInfoLinkRow");
            const rating=page.querySelector("#qpReportContainer")?.parentElement;
            if (info) {
                const details=document.createElement("div"),footer=document.createElement("footer");
                details.className="amh-song-metadata";footer.className="amh-song-footer";
                for (const child of Array.from(info.children)) if (child.id!=="qpInfoHider") mountNode(child,details);
                info.append(details,footer);
                mountNode(info.querySelector("#qpInfoHider"),info);
                if (links && info.contains(links)) mountNode(links,footer);
                if (rating?.querySelector("#qpUpvoteContainer") && info.contains(rating) && rating!==info) mountNode(rating,footer);
            }
            if (links) {
                const actions=document.createElement("div");actions.className="amh-song-links";links.append(actions);
                for (const selector of ["#qpSongVideoLink","#qpAnimeLink","#qpAddCustomListButton","#qpExtraSongInfo"]) mount(selector,actions);
            }
            if (rating?.querySelector("#qpUpvoteContainer") && rating.querySelector("#qpDownvoteContainer")) rating.classList.add("amh-song-rating");
        }
        function buildMedia() {
            if (!media.querySelector("input") && page.querySelector("#qpVolume") && typeof quizVolumeMaster!=="undefined") {
                const master=quizVolumeMaster, row=document.createElement("div"), label=document.createElement("label"), range=document.createElement("input"), mute=document.createElement("button");
                row.className="amh-play-volume";label.htmlFor="amh-play-range";label.textContent="Volume";
                range.id="amh-play-range";
                range.type="range";range.min="0";range.max="100";mute.type="button";
                const reflect=()=>{
                    range.value=master.muted ? 0 : Math.round(master.volume*100);
                    range.style.setProperty("--fill",range.value+"%");mute.textContent=master.muted ? "Unmute" : "Mute";
                    mute.setAttribute("aria-pressed",String(master.muted));
                };
                range.oninput=()=>{if(master.muted) master.setMuted(false);master.setVolume(range.valueAsNumber/100)};
                mute.onclick=()=>master.setMuted(!master.muted);
                row.append(label,range,mute);media.append(row);master.registerVolumeController({adjustVolume:reflect});reflect();
                page.classList.add("amh-play-has-volume");
            }
            const choices=page.querySelector("#qpQualityList");
            if (!choices || !choices.children.length || media.querySelector("select")) return;
            const label=document.createElement("label"), select=document.createElement("select");
            label.append("Playback",select);media.append(label);
            const entries=Array.from(choices.children);
            for (const [index,item] of entries.entries()) select.add(new Option(item.textContent.trim(),String(index)));
            const reflect=()=>{select.selectedIndex=entries.findIndex(item=>item.classList.contains("selected"))};
            select.onchange=()=>entries[select.selectedIndex]?.click();
            new MutationObserver(reflect).observe(choices,{attributes:true,subtree:true,attributeFilter:["class"]});
            reflect();page.classList.add("amh-play-has-quality");
        }
        const pause=page.querySelector("#qpPauseButton");
        if (pause) {
            const reflect=()=>{const label=pause.querySelector(".fa-play-circle") ? "Resume" : "Pause";
                pause.dataset.amhLabel=label;pause.setAttribute("aria-label",label)};
            new MutationObserver(reflect).observe(pause,{attributes:true,subtree:true,attributeFilter:["class"]});reflect();
        }
        for (const [selector,title] of [["#qpLeaveButton,.topMenuBack","Leave"],["#qpReturnToLobbyButton","Return to lobby"],["#qpJoinButton","Join quiz"]]) {
            const action=page.querySelector(selector);
            if (action) {action.dataset.amhLabel=title;action.setAttribute("aria-label",title)}
        }
        let active=false;
        let displayedSettings;
        const scoreLabel=sidebar.querySelector(".amh-score-value");
        function drawHearts(track,low,high=low,charges=0,reviving=false) {
            const state=[low,high,charges,reviving].join("/");
            if (track.dataset.hearts===state) return;
            track.dataset.hearts=state;track.setAttribute("role","img");
            track.setAttribute("aria-label",(low===high ? low : low+" to "+high)+" lives remaining"+(reviving?", reviving":"")+(charges?", "+charges+" charged":""));
            for (let i=0;i<5;i++) {
                const heart=track.children[i] || track.appendChild(document.createElement("i"));
                heart.className=i<low ? "active" : i<high ? "partial" : i<charges ? "charge" : reviving && i===2 ? "target" : "";
                heart.setAttribute("aria-hidden","true");
            }
        }
        const scores=page.querySelector("#qpScoreBoardEntryContainer");
        const standingsPanel=sidebar.querySelector(".amh-play-scores");
        let standingCount=0;
        function fitStandings() {
            const short=standingCount>0 && standingCount<=8;
            standingsPanel.classList.toggle("amh-standings-fit",short);
            // Preserve AMQ's 30px rank offsets, even in a short landscape viewport.
            const available=standingsPanel.clientHeight-standingsPanel.firstElementChild.offsetHeight;
            const scale=short && available>0 ? Math.min(1,available/(22+30*standingCount)) : 1;
            standingsPanel.style.setProperty("--standings-scale",String(scale));
        }
        new ResizeObserver(fitStandings).observe(standingsPanel);
        function refreshScoreLabel() {
            matchPlayers?.syncStandings();
            const count=scores?.querySelectorAll(".qpStandingItem").length ?? 0;
            if (count!==standingCount) {standingCount=count;fitStandings()}
            const game=typeof quiz==="undefined" ? null : quiz;
            const scoreType=game?.scoreboard?.scoreType ?? game?.quizSettings?.scoreType;
            const lives=scoreType===(game?.SCORE_TYPE_IDS?.LIVES ?? 4),label=lives ? "Lives" : "Points";
            if (scoreLabel.textContent!==label) scoreLabel.textContent=label;
            sidebar.classList.toggle("amh-lives-scores",lives);
            for (const badge of scores?.querySelectorAll(".qpTeamStandingNumber") || []) {
                const number=badge.textContent.match(/\d+/)?.[0];
                if (number && badge.dataset.amhTeam!=="T"+number) {
                    badge.dataset.amhTeam="T"+number;
                    badge.setAttribute("aria-label","Team "+number);
                }
            }
            if (!lives || !scores) return;
            const values=new Map();
            for (const score of scores.querySelectorAll(".qpsPlayerScore")) {
                const raw=score.textContent.trim(),value=Number(raw);
                if (!raw || !Number.isFinite(value)) continue;
                const parent=score.closest(".qpTeamStandingItem") || score.parentElement;
                if (parent!==score.parentElement) score.parentElement.querySelector(":scope > .amh-standing-lives")?.remove();
                if (!values.has(parent)) values.set(parent,[]);
                values.get(parent).push(value);
            }
            for (const [parent,counts] of values) {
                let track=parent.querySelector(":scope > .amh-standing-lives");
                if (!track) {track=document.createElement("span");track.className="amh-hearts amh-standing-lives";parent.append(track)}
                drawHearts(track,Math.min(...counts),Math.max(...counts));
            }
        }
        if (scores) new MutationObserver(records=>{
            if (records.some(r=>!r.target.parentElement?.closest(".amh-standing-lives"))) refreshScoreLabel();
        }).observe(scores,{childList:true,characterData:true,subtree:true});
        function refreshRules() {
            if (!active) return;
            refreshScoreLabel();
            const game=typeof quiz!=="undefined" ? quiz : null, room=typeof lobby!=="undefined" ? lobby : null;
            const settings=game?.quizSettings || room?.settings;
            if (!settings || settings===displayedSettings) return;
            displayedSettings=settings;
            renderRoomSummary(summary,settings,game?.soloMode ?? room?.soloMode,
                game?.quizDescription || room?.communityMode);
        }
        const counter=page.querySelector("#qpTotalSongCount");
        if (counter) new MutationObserver(refreshRules).observe(counter,{subtree:true,childList:true,characterData:true});
        const answerBar=page.querySelector("#qpAnswerInputContainer"), skip=answerBar?.querySelector("#qpInputSkipContainer");
        bindAnswerAutocomplete(answerBar);
        if (skip) {
            const button=document.createElement("button");
            button.type="button";button.className="amh-play-skip";answerBar.prepend(button);
            const reflect=()=>{
                const voted=skip.classList.contains("toggled") || !!skip.querySelector(".qpVoteSkip.toggled");
                button.hidden=skip.matches(".hide,.hidden,[hidden]");
                button.disabled=skip.matches(".preDisable,.disabled,.votePreview");
                button.textContent=voted ? "Voted" : "Vote Skip";
                button.setAttribute("aria-pressed",String(voted));
                const state=skip.querySelector(".qpVoteState")?.textContent.trim();
                button.setAttribute("aria-label",state ? button.textContent+", "+state : button.textContent);
            };
            button.onclick=()=>quiz.skipClicked();
            new MutationObserver(reflect).observe(skip,{attributes:true,attributeFilter:["class","hidden"],childList:true,characterData:true,subtree:true});
            reflect();
        }
        const video=page.querySelector("#qpVideoContainer");
        const countdown=document.createElement("div");
        countdown.className="amh-guess-countdown";countdown.hidden=true;
        countdown.innerHTML='<span>Time remaining</span><strong role="timer"></strong><progress aria-label="Time remaining"></progress>';
        round.append(countdown);
        const remaining=countdown.querySelector("strong"), progress=countdown.querySelector("progress");
        const hider=page.querySelector("#qpVideoHider"), clock=page.querySelector("#qpHiderText"), extraClock=page.querySelector("#qpExtraTimeCounter");
        const resumeOverlay=page.querySelector("#qpPauseCountdownOverlay");
        let resumeTotal=0;
        function showCountdown(label,seconds,total) {
            countdown.firstElementChild.textContent=label;
            remaining.textContent=seconds==null ? "—" : seconds+"s";
            progress.max=Math.max(1,Number(total)||0,seconds??0);progress.value=seconds??0;
        }
        function reflectCountdown() {
            const resuming=resumeOverlay?.matches(":not(.hide,.hidden,[hidden])");
            const resumeSeconds=resuming ? Number(resumeOverlay.querySelector("#qpPauseCountdownValue")?.textContent) : 0;
            resumeTotal=resuming ? Math.max(resumeTotal,resumeSeconds || 0) : 0;
            countdown.hidden=!page.classList.contains("amh-video-hidden");
            if (countdown.hidden) return;
            // AMQ draws the resume timer in a separate overlay inside the hidden video.
            if (resumeSeconds>0) {
                showCountdown("Resuming in",resumeSeconds,resumeTotal);
                return;
            }
            const raw=clock?.textContent.trim(), extra=Number(extraClock?.textContent);
            if (!/^\d+$/.test(raw) || hider?.matches(".hide,.hidden,[hidden]")) {
                showCountdown("Time remaining",null,0);
                return;
            }
            const extraPhase=Number(raw)===0 && extra>0;
            const seconds=extraPhase ? extra : Number(raw);
            const overlay=typeof quiz!=="undefined" && quiz.videoOverlay;
            const total=extraPhase ? overlay?.extraTime : overlay?.totaltTime;
            showCountdown(extraPhase ? "Extra time remaining" : "Time remaining",seconds,total);
        }
        const clockChanges=new MutationObserver(reflectCountdown);
        for (const node of [clock,extraClock].filter(Boolean)) clockChanges.observe(node,{subtree:true,childList:true,characterData:true});
        if (hider) clockChanges.observe(hider,{attributes:true,attributeFilter:["class","hidden"]});
        if (resumeOverlay) clockChanges.observe(resumeOverlay,{attributes:true,attributeFilter:["class","hidden"],
            subtree:true,childList:true,characterData:true});
        const videoToggle=document.createElement("button");
        videoToggle.type="button";videoToggle.className="amh-play-video-toggle";
        videoToggle.setAttribute("aria-controls","qpVideoContainer");
        function setVideoHidden(hidden) {
            if (!video) return;
            page.classList.toggle("amh-video-hidden",hidden);
            reflectCountdown();
            videoToggle.textContent=hidden ? "Show video" : "Hide video";
            videoToggle.setAttribute("aria-expanded",String(!hidden));
            (hidden ? bar : video).append(videoToggle);
        }
        videoToggle.onclick=()=>{
            const hidden=!page.classList.contains("amh-video-hidden");
            setVideoHidden(hidden);
            localStorage.setItem("amh-quiz-video-hidden",hidden ? "1" : "0");
            videoToggle.focus({preventScroll:true});schedule();scheduleRoster();
        };
        const needsGeometry=video && !(CSS.supports("top","anchor(bottom)") && CSS.supports("width","anchor-size(width)"));
        let frame=0, stageOffset=0;
        function layoutStage() {
            frame=0;
            if (!active || !video || !round.isConnected) return;
            const box=video.getBoundingClientRect();
            const top=bar.getBoundingClientRect().bottom;
            const bottom=page.classList.contains("amh-play-roster") ? row.getBoundingClientRect().top :
                Math.min(innerHeight,page.getBoundingClientRect().bottom);
            const start=round.getBoundingClientRect().top-stageOffset;
            const gap=Math.max(4,Math.min(10,innerHeight*.01));
            const end=box.bottom-stageOffset+(answerBar?.offsetHeight ? gap+answerBar.offsetHeight : 0);
            const offset=Math.max(0,Math.round((top+bottom-start-end)/2));
            if (offset!==stageOffset) {
                stageOffset=offset;
                page.style.setProperty("--amh-stage-offset",offset+"px");
                positionTitleTip();
            }
            if (needsGeometry) {
                const aligned=(page.classList.contains("amh-video-hidden") ? round : video).getBoundingClientRect();
                for (const side of ["left","bottom","width"]) {
                    const key="--amh-video-"+side, value=aligned[side]+"px";
                    if (page.style.getPropertyValue(key)!==value) page.style.setProperty(key,value);
                }
            }
        }
        function schedule() {
            if (active && !frame) frame=requestAnimationFrame(layoutStage);
        }
        const row=page.querySelector("#qpAvatarRow"), roster=row?.querySelector("#qpAvatarRowAvatarContainer");
        const matchPlayers=roster && setupMatchPlayers(page,roster,scores,scheduleRoster);
        // The native nodes keep AMQ's round state. The flat card sits outside its skewed avatar wrappers.
        function makePlayerCard(slot,tile) {
            const card=document.createElement("div");
            card.className="amh-player-details";
            card.innerHTML='<button type="button" class="amh-player-heading" aria-haspopup="dialog"><b></b><span class="amh-player-level"></span><span class="amh-player-points"></span></button>'+
                '<div class="amh-player-result"><button type="button" class="amh-player-answer"></button></div>'+
                '<div class="amh-player-meta"><span class="amh-play-team"></span><span class="amh-player-lives amh-hearts" hidden></span><span class="amh-player-role"></span><span class="amh-player-list"></span><span class="amh-player-time"></span></div>';
            tile.append(card);
            const name=card.querySelector("b"), score=card.querySelector(".amh-player-points"), level=card.querySelector(".amh-player-level"),
                role=card.querySelector(".amh-player-role"), answer=card.querySelector(".amh-player-answer"), time=card.querySelector(".amh-player-time"),
                list=card.querySelector(".amh-player-list");
            const root=slot;
            const resultLine=card.querySelector(".amh-player-result");
            bindTitleTip(resultLine);
            resultLine.addEventListener("keydown",e=>{
                if (e.target===resultLine && (e.key==="Enter" || e.key===" ")) {e.preventDefault();resultLine.click()}
            });
            const value=selector=>root.querySelector(selector)?.textContent.trim() || "";
            function shown(node) {
                for (let el=node;el && el!==slot;el=el.parentElement) if (el.matches(".hide,.hidden,[hidden]")) return false;
                return !!node;
            }
            function write(node,text) {if (node.textContent!==text) node.textContent=text}
            const lifeSource=slot.querySelector(".qpLiftContainer"), lives=card.querySelector(".amh-player-lives");
            if (lifeSource) {
                function refreshLives() {
                    const slots=Array.from(lifeSource.querySelectorAll(".qpLife")).filter(shown);
                    lives.hidden=!slots.length;
                    scheduleRoster();
                    if (!slots.length) return;
                    const remaining=slots.filter(el=>el.classList.contains("active")).length;
                    drawHearts(lives,remaining,remaining,slots.filter(el=>el.classList.contains("charge")).length,slots.some(el=>el.classList.contains("target")));
                }
                new MutationObserver(refreshLives).observe(lifeSource,{subtree:true,attributes:true,attributeFilter:["class","hidden"],childList:true});
                refreshLives();
            }
            const statuses={watching:"Watching",completed:"Completed",hold:"On hold",dropped:"Dropped",planning:"Planning",looted:"Looted"};
            function refresh() {
                write(name,value(".qpAvatarName"));
                const pts=value(".qpAvatarScore"), lv=value(".qpAvatarLevel");
                write(score,pts && pts+" pts");write(level,lv && "Lv. "+lv);
                write(role,shown(root.querySelector(".qpAvatarHostIcon")) ? "Host" : "");
                const result=root.querySelector(".qpAvatarAnswerContainer"), text=root.querySelector(".qpAvatarAnswerText");
                write(answer,shown(result) ? text?.textContent.trim() || "" : "");
                answer.disabled=!result?.classList.contains("clickAble");
                resultLine.tabIndex=answer.disabled && answer.textContent ? 0 : -1;
                card.dataset.result=answer.textContent && text?.matches(".rightAnswer,.wrongAnswer") ? (text.matches(".rightAnswer") ? "correct" : "wrong") : "";
                write(time,shown(root.querySelector(".qpAvatarAnswerTimeContainer")) ? value(".qpAvatarAnswerTime") : "");
                const status=root.querySelector(".qpAvatarStatusInnerContainer");
                const bar=status?.querySelector(".qpAvatarStatusBar");
                const key=Object.keys(statuses).find(k=>bar?.classList.contains(k));
                const fields=[];
                if (shown(status)) {
                    fields.push(statuses[key] || value(".qpAvatarStatusType"));
                    const rating=value(".qpAvatarStatusScore");
                    if (rating && status.classList.contains("showScore")) fields.push("Score "+rating);
                }
                if (shown(root.querySelector(".qpAvatarLootedStatusOuterContainer")) && !fields.includes("Looted")) fields.push("Looted");
                write(list,fields.filter(Boolean).join(" · "));list.dataset.status=key || "";
            }
            answer.onclick=()=>root.querySelector(".qpAvatarAnswerContainer")?.click();
            const observer=new MutationObserver(refresh);
            for (const el of root.querySelectorAll(".qpAvatarInfoBarOuter,.qpAvatarAnswerContainer,.qpAvatarAnswerTimeContainer,.qpAvatarStatusInnerContainer,.qpAvatarLootedStatusOuterContainer"))
                observer.observe(el,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class","hidden"]});
            refresh();
            return card;
        }
        function setRosterPortrait(slot,player) {
            let holder=slot.querySelector(":scope > .amh-play-portrait");
            if (!holder) {
                holder=document.createElement("div");holder.className="amh-play-portrait";
                holder.setAttribute("aria-hidden","true");
                const image=document.createElement("img");image.alt="";image.decoding="async";
                image.onload=()=>holder.classList.add("loaded");
                image.onerror=()=>holder.classList.remove("loaded");
                holder.append(image);slot.append(holder);
            }
            const image=holder.firstElementChild;
            if (!player || player.hidden) {
                if (image.hasAttribute("src")) {
                    image.removeAttribute("srcset");image.removeAttribute("src");holder.classList.remove("loaded");
                }
                return;
            }
            if (typeof selfName==="string" && player.name===selfName && portrait.getAttribute("src")) {
                if (image.src!==portrait.src || image.srcset!==portrait.srcset) {
                    image.sizes="40px";image.srcset=portrait.srcset;image.src=portrait.src;
                }
                return;
            }
            const friend=typeof socialTab!=="undefined" && socialTab.onlineFriends?.[player.name]?.avatarInfo;
            const info=friend || player.avatarInfo;
            if (info) displayPortrait(info.avatarProfileImage ?? (info.profileEmoteId==null),
                info.avatar || info,info.profileEmoteId,image);
        }
        let rosterFrame=0;
        const teamHeaders=new Map();
        function groupLivesTeams(teams,width,scrolling) {
            const ordered=Array.from(teams).sort(([a],[b])=>a-b);
            for (const [id,header] of teamHeaders) if (!teams.has(id)) {header.remove();teamHeaders.delete(id)}
            if (!ordered.length) return null;
            const capacity=Math.min(scrolling ? 4 : Infinity,Math.max(1,Math.floor((width+4)/189)));
            // Pack whole teams into reading order. A team larger than a row gets its own band.
            const bands=[];
            for (const entry of ordered) {
                let band=bands.at(-1);
                if (!band || band.count+entry[1].length>capacity) {
                    band={entries:[],count:0};bands.push(band);
                }
                band.entries.push(entry);band.count+=entry[1].length;
            }
            // Balance adjacent bands when a short final band could share the preceding workload.
            for (let i=bands.length-1;i>0;i--) {
                const left=bands[i-1],right=bands[i];
                while (left.entries.length>1) {
                    const last=left.entries.at(-1),size=last[1].length;
                    if (right.count+size>capacity || left.count-right.count<=size) break;
                    right.entries.unshift(left.entries.pop());left.count-=size;right.count+=size;
                }
            }
            function place(node,row,start,span,total) {
                node.style.gridArea=row+" / 1";
                node.style.setProperty("--team-start",String(start/total));
                node.style.setProperty("--team-span",String(span/total));
            }
            const tracks=[];
            let playerRows=0;
            for (const band of bands) {
                const headerRow=tracks.length+1,depth=Math.ceil(band.count/capacity);
                tracks.push("22px",...Array(depth).fill(scrolling ? "112px" : "minmax(60px,1fr)"));playerRows+=depth;
                let start=0;
                for (const [id,members] of band.entries) {
                    let header=teamHeaders.get(id);
                    if (!header) {
                        header=document.createElement("div");header.className="amh-team-lives";
                        header.innerHTML='<strong></strong><span class="amh-hearts"></span>';header.firstChild.textContent=id ? "Team "+id : "No team";
                        header.style.setProperty("--team-hue",String((218+(id-1)*137.508)%360));
                        header.style.setProperty("--team-stripe","var(--amh-design-team-"+id+",hsl(var(--team-hue) 48% 55%))");teamHeaders.set(id,header);
                    }
                    if (header.parentElement!==roster) roster.append(header);
                    place(header,headerRow,start,members.length,band.count);
                    const reported=[];
                    let memberRow=0,firstInRow=0;
                    for (const [i,{slot,player}] of members.entries()) {
                        if (depth===1) place(slot,headerRow+1,start+i,1,band.count);
                        else {
                            // Evenly distribute a large team's players over its rows.
                            const inRow=Math.ceil((members.length-firstInRow)/(depth-memberRow));
                            place(slot,headerRow+1+memberRow,i-firstInRow,1,inRow);
                            if (i+1===firstInRow+inRow) {firstInRow=i+1;memberRow++}
                        }
                        const controller=player?.avatarSlot?.lifeCounterController;
                        if (Number.isFinite(controller?.currentLives)) reported.push(controller.currentLives);
                        else {
                            const lives=slot.querySelector(".amh-player-lives");
                            if (lives && !lives.hidden) reported.push(lives.querySelectorAll(".active").length);
                        }
                    }
                    const low=Math.min(...reported),high=Math.max(...reported);
                    header.lastChild.hidden=!reported.length;
                    if (reported.length) drawHearts(header.lastChild,low,high);
                    start+=members.length;
                }
            }
            return {cols:1,tracks:tracks.join(" "),rows:playerRows,bands:bands.length};
        }
        function scheduleRoster() {
            if (active && roster && !rosterFrame) rosterFrame=requestAnimationFrame(fitRoster);
        }
        function fitRoster() {
            rosterFrame=0;
            if (!active) return;
            const game=typeof quiz==="undefined" ? null : quiz;
            matchPlayers.sync(game);
            const players=new Map(Object.values(game?.players || {}).map(p=>[p.avatarSlot?.$body?.[0],p]));
            const groups=Object.values(game?.avatarContainer?._groupSlotMap || {}).flat();
            const grouped=new Set(groups.map(String));
            const slots=Array.from(roster.children).filter(slot=>slot.matches(".qpAvatarContainerOuter"));
            const teams=new Map();
            const groupedLives=game?.teamMode && (game.scoreboard?.scoreType ?? game.quizSettings?.scoreType)===(game.SCORE_TYPE_IDS?.LIVES ?? 4);
            let count=0;
            for (const slot of slots) {
                const player=players.get(slot);
                const id=player?.gamePlayerId!=null ? String(player.gamePlayerId) : null;
                const tile=matchPlayers.tileFor(slot,id);
                if (id!==null) matchPlayers.mark(tile,id);
                else if (slot.hasAttribute("data-amh-player")) {
                    delete slot.dataset.amhPlayer;
                    slot.removeAttribute("data-amh-pinned");
                    slot.removeAttribute("data-amh-focused");
                }
                // AMQ parks other scoreboard groups with .hide. Departed slots can also be hidden.
                const parked=!!player && grouped.has(String(player.gamePlayerId));
                slot.classList.toggle("amh-roster-group",parked);
                tile.classList.toggle("amh-current-player",!game?.isSpectator && game?.ownGamePlayerId!=null &&
                    player?.gamePlayerId!=null && String(player.gamePlayerId)===String(game.ownGamePlayerId));
                if (tile===slot && !parked && slot.classList.contains("hide")) continue;
                if (tile===slot) count++;
                setRosterPortrait(tile,player);
                const team=game?.teamMode && Number(player?.teamNumber);
                if (groupedLives && tile===slot) {
                    const teamId=team || 0;
                    if (!teams.has(teamId)) teams.set(teamId,[]);
                    teams.get(teamId).push({slot,player});
                } else if (slot.style.gridArea) slot.style.removeProperty("grid-area");
                const card=tile.querySelector(":scope > .amh-player-details") || makePlayerCard(slot,tile);
                const hintRow=slot.querySelector(".qpHintContainer");
                if (hintRow && !card.contains(hintRow)) {
                    const footer=card.querySelector(".amh-player-meta");
                    mountNode(hintRow,footer);footer.prepend(hintRow);
                }
                const badge=card.querySelector(".amh-play-team");
                if (team>0) {
                    if (badge.dataset.team!==String(team)) {
                        badge.dataset.team=String(team);badge.textContent="T"+team;
                        badge.setAttribute("aria-label","Team "+team);
                        badge.style.setProperty("--team-hue",String((218+(team-1)*137.508)%360));
                        badge.style.setProperty("--team-fill","var(--amh-design-team-"+team+",hsl(var(--team-hue) 45% 32%))");
                    }
                } else if (badge.textContent) {delete badge.dataset.team;badge.textContent="";badge.removeAttribute("aria-label")}
            }
            const total=count+matchPlayers.pinnedRow.childElementCount;
            page.classList.toggle("amh-play-roster",total>0);
            const scrolling=total>16;
            roster.classList.toggle("amh-gameplay-roster-scroll",scrolling);
            const width=Math.max(1,roster.clientWidth),layout=groupLivesTeams(teams,width,scrolling);
            roster.classList.toggle("amh-lives-teams",!!layout);
            if (layout) roster.style.setProperty("--team-tracks",layout.tracks);
            if (!total) return;
            const bounds=page.getBoundingClientRect(), rowBox=row.getBoundingClientRect();
            const dock=document.querySelector("#chatContainer.amh-chat-dock:not(.amh-retracted)")?.getBoundingClientRect();
            const dockOverlaps=dock?.height && dock.right>rowBox.left && dock.left<rowBox.right;
            const bottom=Math.min(innerHeight,bounds.bottom,dockOverlaps ? dock.top : Infinity)-6;
            const top=video ? video.getBoundingClientRect().top-stageOffset : bounds.top+90;
            const pinHeight=matchPlayers.strip.offsetHeight+matchPlayers.pinnedRow.offsetHeight;
            const usable=Math.max(90,bottom-top-78-pinHeight);
            const fittingCols=Math.max(1,Math.floor((width+4)/207));
            const minRows=Math.ceil(count/fittingCols);
            const rowCount=layout?.rows ?? (scrolling ? Math.ceil(count/Math.min(4,fittingCols)) :
                Math.min(minRows,Math.max(1,Math.floor(usable*.74/59))));
            const cols=layout?.cols ?? (count ? Math.ceil(count/rowCount) : 1);
            const visibleRows=scrolling ? Math.min(4,rowCount) : rowCount;
            const visibleBands=Math.min(layout?.bands ?? 0,visibleRows);
            const height=count ? Math.floor(Math.min(usable*.74,visibleRows*112+(visibleRows-1)*4+visibleBands*26)) : 0;
            for (const [key,val] of Object.entries({
                "--roster-cols":String(cols),"--roster-rows":String(Math.max(1,rowCount)),
                "--roster-bottom":(Math.max(0,bounds.bottom-bottom))+"px","--roster-height":height+"px",
                "--pin-height":pinHeight+"px",
                "--roster-video-width":Math.max(64,Math.floor((usable-height)*16/9))+"px"
            })) if (page.style.getPropertyValue(key)!==val) page.style.setProperty(key,val);
            schedule();
        }
        if (roster) {
            const songNumber=page.querySelector("#qpCurrentSongCount");
            if (songNumber) new MutationObserver(scheduleRoster).observe(songNumber,{childList:true,characterData:true,subtree:true});
            new MutationObserver(records=>{
                if (records.some(r=>r.target===roster || r.target.parentNode===roster)) scheduleRoster();
            }).observe(roster,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
            const layout=new ResizeObserver(scheduleRoster);
            for (const node of [page,roster,bar,page.querySelector("#qpAnimeNameContainer"),document.getElementById("chatContainer")].filter(Boolean)) layout.observe(node);
            window.addEventListener("resize",scheduleRoster);
        }
        function syncView() {
            const visible=page.getClientRects().length && !page.closest(".hide,.hidden,[hidden]") &&
                !shell.classList.contains("nexusView") && !page.classList.contains("cheatTest");
            document.documentElement.classList.toggle("amh-playing",Boolean(visible));
            if (active!==Boolean(visible)) {
                active=Boolean(visible);
                if (active) {
                    refreshAutoCase();
                    arrangeGameplay();
                    setVideoHidden(localStorage.getItem("amh-quiz-video-hidden")==="1");
                    mount("#qpStandingContainer",sidebar.querySelector(".amh-play-scores"));
                    const standings=page.querySelector("#qpStandingContainer");
                    if (standings?.querySelector("#qpStandingItemContainer")) {
                        const heading=sidebar.querySelector(".amh-play-scores h3");
                        mount("#qpStandingTeamToggleContainer",heading);
                        mount("#qpStandingCorrectCount",heading);
                        mount("#qpStandingItemContainer",standings);
                    }
                    mount("#qpSongInfoContainer",sidebar.querySelector(".amh-play-info"));
                    for (const heading of sidebar.querySelectorAll("#qpSongInfoContainer :is(h2,h3,h4,h5)")) {
                        if (/^song info$/i.test(heading.textContent.trim())) heading.classList.add("amh-play-info-heading");
                    }
                    buildMedia();
                    scheduleRoster();
                } else {
                    matchPlayers?.clear();
                    if (counterTab.isConnected) undockCounter();
                    resetTitles();
                    closeCredits();closeExtraSongInfo?.();
                    nativeTitleTip?.enable();nativeTitleTip=null;
                    for (const [node,home] of moved.splice(0).reverse()) home.replaceWith(node);
                    round.remove();
                    stageOffset=0;page.style.removeProperty("--amh-stage-offset");
                    videoToggle.remove();page.classList.remove("amh-video-hidden");
                    page.querySelector(".amh-song-links")?.remove();
                    page.querySelectorAll(".amh-song-footer,.amh-song-metadata").forEach(node=>node.remove());
                    for (const panel of [rules.parentElement,media.parentElement,counterTools.parentElement]) if (panel.matches(":popover-open")) panel.hidePopover();
                    displayedSettings=null;
                    summary.replaceChildren();
                    showRail(false);
                }
            }
            refreshRules();
            schedule();
        }
        const visibility=new MutationObserver(syncView);
        for (let node=page;node && node!==document.body;node=node.parentElement)
            visibility.observe(node,{attributes:true,attributeFilter:["class","hidden","style"]});
        const sizes=new ResizeObserver(schedule);
        for (const node of [video,round,answerBar,row,page,shell].filter(Boolean)) sizes.observe(node);
        if (needsGeometry) document.addEventListener("scroll",schedule,{capture:true,passive:true});
        syncView();
    }

        function bindLobbyChat(page) {
        const shell=page.closest("#gameChatPage"), chat=shell?.querySelector("#gameChatContainer");
        const top=page.querySelector(".topMenuBar");
        if (!chat || !top) return;
        const switchContainer=chat.querySelector("#gcTeamChatSwitchContainer");
        const teamSwitch=switchContainer?.querySelector("#gcTeamChatSwitch");
        const gameTab=chat.querySelector("#gcGameChatButton");
        const input=chat.querySelector("#gcInput");
        if (teamSwitch && gameTab && input) {
            const teamButton=document.createElement("button");
            teamButton.type="button";
            teamButton.className="amh-team-chat-tab";
            const teamLabel=document.createElement("span");
            teamLabel.textContent="Team chat";teamButton.append(teamLabel);
            teamButton.setAttribute("aria-controls","gcChatContent");
            const messages=chat.querySelector("#gcMessageContainer");
            const unread=new Map([[gameTab,0],[teamButton,0]]);
            function mark(tab,count) {
                if (unread.get(tab)===count) return;
                unread.set(tab,count);
                let badge=tab.querySelector(".amh-channel-unread");
                if (count) {
                    tab.dataset.amhUnread=count>99 ? "99+" : String(count);
                    if (!badge) {badge=document.createElement("span");badge.className="amh-channel-unread";badge.setAttribute("aria-hidden","true");tab.append(badge)}
                    badge.textContent=tab.dataset.amhUnread;
                } else {delete tab.dataset.amhUnread;badge?.remove()}
                tab.setAttribute("aria-label",(tab===gameTab ? "Game chat" : "Team chat")+(count ? ", "+count+" unread" : ""));
            }
            function visibleChannel() {
                if (!gameTab.classList.contains("selected") || !chat.getClientRects().length || document.hidden) return null;
                return teamActive ? teamButton : gameTab;
            }
            let teamActive=teamSwitch.classList.contains("active");
            let parkedDraft="";
            function syncTeamChat() {
                const available=!switchContainer.matches(".hide,.hidden,[hidden]");
                const active=available && teamSwitch.classList.contains("active");
                teamButton.hidden=!available;
                teamButton.disabled=teamSwitch.matches(".disabled,:disabled,[aria-disabled=true]");
                if (active!==teamActive) {
                    const draft=input.value;
                    input.value=parkedDraft;
                    parkedDraft=draft;
                    teamActive=active;
                }
                if (!available) parkedDraft="";
                chat.dataset.amhChannel=active ? "team" : "game";
                teamButton.setAttribute("aria-pressed",String(active && gameTab.classList.contains("selected")));
                const visible=visibleChannel();
                if (visible) mark(visible,0);
                if (!available) mark(teamButton,0);
            }
            gameTab.addEventListener("click",()=>{
                if (!document.documentElement.matches(".amh-in-room,.amh-playing")) return;
                if (teamSwitch.classList.contains("active")) teamSwitch.click();
                syncTeamChat();
            },true);
            teamButton.onclick=()=>{
                if (typeof gameChat!=="undefined" && typeof gameChat.viewChat==="function") gameChat.viewChat();
                else if (!gameTab.classList.contains("selected")) gameTab.click();
                if (!teamSwitch.classList.contains("active")) teamSwitch.click();
                syncTeamChat();
                if (messages) messages.scrollTop=messages.scrollHeight;
            };
            gameTab.after(teamButton);
            switchContainer.classList.add("amh-team-chat-source");
            const observer=new MutationObserver(()=>{
                if (document.documentElement.matches(".amh-in-room,.amh-playing")) syncTeamChat();
                else {
                    parkedDraft="";
                    teamActive=teamSwitch.classList.contains("active");
                    mark(gameTab,0); mark(teamButton,0);
                }
            });
            for (const node of [teamSwitch,switchContainer,gameTab,shell,document.documentElement])
                observer.observe(node,{attributes:true,attributeFilter:["class","hidden","disabled","aria-disabled"]});
            document.addEventListener("visibilitychange",()=>{if (document.documentElement.matches(".amh-in-room,.amh-playing")) syncTeamChat();});
            if (messages) new MutationObserver(records=>{
                if (!document.documentElement.matches(".amh-in-room,.amh-playing")) return;
                const visible=visibleChannel();
                for (const record of records) for (const row of record.addedNodes) {
                    if (!row.matches?.("li")) continue;
                    const sender=row.querySelector(".gcUserName")?.textContent.trim();
                    if (!sender || (typeof selfName!=="undefined" && sender===selfName)) continue;
                    const tab=row.querySelector(".gcTeamMessageIcon:not(.hide,.hidden,[hidden])") ? teamButton : gameTab;
                    if (tab!==visible) mark(tab,unread.get(tab)+1);
                }
            }).observe(messages,{childList:true});
            syncTeamChat();
        }
        const divider=document.createElement("div"), toggle=document.createElement("button");
        divider.className="amh-chat-divider";divider.tabIndex=0;
        divider.setAttribute("role","separator");divider.setAttribute("aria-orientation","vertical");
        divider.setAttribute("aria-label","Chat width");divider.setAttribute("aria-controls",chat.id);
        chat.before(divider);
        toggle.type="button";toggle.className="amh-chat-visibility";toggle.setAttribute("aria-controls",chat.id);
        top.append(toggle);
        const saved=Number(localStorage.getItem("amh-lobby-chat-width"));
        let preferred=Number.isFinite(saved) && saved>0 ? saved : null;
        function size(value) {
            const available=shell.clientWidth;
            const max=Math.min(600,Math.round(available*.44)),min=Math.min(230,max);
            const px=Math.max(min,Math.min(max,Math.round(value ?? available*.25)));
            shell.style.setProperty("--amh-chat-width",px+"px");
            divider.setAttribute("aria-valuemin",min);divider.setAttribute("aria-valuemax",max);
            divider.setAttribute("aria-valuenow",px);divider.setAttribute("aria-valuetext",px+" pixels");
            return px;
        }
        function show(visible) {
            shell.classList.toggle("amh-chat-collapsed",!visible);
            toggle.textContent=visible ? "Hide chat" : "Show chat";
            toggle.setAttribute("aria-expanded",String(visible));
            if (visible) size(preferred);
        }
        setupFloatingGameChat(shell,chat,toggle);
        show(localStorage.getItem("amh-lobby-chat-hidden")!=="1");
        toggle.onclick=()=>{
            const visible=shell.classList.contains("amh-chat-collapsed");show(visible);
            localStorage.setItem("amh-lobby-chat-hidden",visible ? "0" : "1");
        };
        new ResizeObserver(()=>size(preferred)).observe(shell);
        divider.onpointerdown=event=>{
            if (!event.isPrimary || event.button!==0) return;
            event.preventDefault();divider.setPointerCapture(event.pointerId);
        };
        divider.onpointermove=event=>{
            if (divider.hasPointerCapture(event.pointerId)) preferred=size(shell.getBoundingClientRect().right-event.clientX);
        };
        divider.onlostpointercapture=()=>{if (preferred!=null) localStorage.setItem("amh-lobby-chat-width",preferred);};
        divider.onkeydown=event=>{
            const current=chat.getBoundingClientRect().width,delta=event.shiftKey?48:16;
            const next={ArrowLeft:current+delta,ArrowRight:current-delta,Home:0,End:600}[event.key];
            if (next===undefined) return;
            event.preventDefault();preferred=size(next);localStorage.setItem("amh-lobby-chat-width",preferred);
        };
    }
    function renderRoomSummary(summary,s,soloMode,communityMode) {
        summary.replaceChildren();
        if (!s) return;
        const songType = (s.songType?.advancedOn ? s.songType.advancedValue : s.songType?.standardValue) || {};
        const selection = s.songSelection;
        const time = s.guessTime;
        const rows = [
            ["Mode",communityMode ? "Community Quiz" : s.showSelection===2 ? "Battle Royale" :
                ["Standard","Hint","Quick Draw","Last Man Standing","Boss Fight"][s.scoreType-1]],
            ["Songs",s.numberOfSongs],["Selection",selection?.advancedOn ? "Custom" : ["Random","Mix","Watched"][selection?.standardValue-1]],
            ["Types",[["openings","OP"],["endings","ED"],["inserts","IN"]].filter(([key])=>songType[key]).map(([,name])=>name)],
            ["Difficulty",roomDifficulty(s)],["Guess time",time && (time.randomOn ? time.randomValue.join("–") : time.standardValue)+" s"],
            ["Format",soloMode ? "Solo" : s.teamSize>1 ? "Teams of "+s.teamSize : "Free-for-all"]
        ];
        for (const [key,value] of rows) {
            if (value==null || value==="") continue;
            appendRoomSetting(summary,key,value);
        }
    }
    function bindJoinedLobby(page) {
        const list = page.querySelector("#lobbyAvatarContainer");
        if (!list || page.querySelector(".amh-joined-sidebar")) return;
        bindLobbyChat(page);
        const memberCount = page.querySelector("#lnTeamMemberCount");
        const memberMenu = page.querySelector("#lnTeamMemberDropdownContainer");
        const memberGroup = memberCount?.closest("#lnTeamMemberContainer");
        if (memberGroup && memberMenu) {
            memberGroup.classList.add("amh-member-picker");
            memberCount.tabIndex = 0;
            memberCount.setAttribute("role","button");
            memberCount.setAttribute("aria-label","Team members");
            memberCount.setAttribute("aria-controls",memberMenu.id);
            const show = open => {
                memberGroup.classList.toggle("amh-member-open",open);
                memberCount.setAttribute("aria-expanded",String(open));
            };
            show(false);
            memberGroup.addEventListener("click",event=>{
                if (!memberMenu.contains(event.target)) show(!memberGroup.classList.contains("amh-member-open"));
            });
            memberGroup.addEventListener("keydown",event=>{
                if (event.key === "Escape") { show(false); memberCount.focus(); }
                if (event.target === memberCount && ["Enter"," "].includes(event.key)) {
                    event.preventDefault(); if (!event.repeat) memberCount.click();
                }
            });
            document.addEventListener("pointerdown",event=>{
                if (memberGroup.classList.contains("amh-member-open") && !memberGroup.contains(event.target)) show(false);
            });
        }
        const pool = page.querySelector("#lnSettingSongPoolContainer");
        if (pool) {
            const add = pool.querySelector("#lnSettingSongPoolListTopAddContainer");
            if (add) {
                const caption = add.querySelector(".lnSettingSongPoolListTopMainText") || add;
                if (!caption.children.length) caption.textContent = "Add list";
                else {
                    const label = document.createElement("span");
                    label.textContent = " Add list";
                    caption.append(label);
                }
            }
            for (const button of pool.querySelectorAll("#lnSettingSongPoolListTopAddContainer,#lnSettingSongPoolListTopSuggestContainer,.lnSettingSongPoolListSelectorOption")) {
                if (button.matches("button,a[href]")) continue;
                button.tabIndex = 0;
                button.setAttribute("role","button");
                button.addEventListener("keydown",event=>{
                    if (event.target !== button || !["Enter"," "].includes(event.key)) return;
                    event.preventDefault();
                    if (!event.repeat) button.click();
                });
            }
        }
        const toolbar=page.querySelector(".topMenuBar"), shuffle=page.querySelector("#lobbyShuffleTeamButton");
        if (toolbar && shuffle) {
            const action=shuffle.matches("button,a,[onclick]") ? shuffle : shuffle.querySelector("button,a,[onclick]") || shuffle;
            toolbar.insertBefore(shuffle,toolbar.querySelector(".amh-chat-visibility"));
            const label=document.createElement("span");
            label.className="amh-shuffle-label";label.textContent="Randomize teams";
            action.append(label);
            action.setAttribute("aria-label",label.textContent);
            if (!action.matches("button,a[href],input")) {
                action.setAttribute("role","button");action.tabIndex=0;
                action.addEventListener("keydown",event=>{
                    if (event.key!=="Enter" && event.key!==" ") return;
                    event.preventDefault();if (!event.repeat) action.click();
                });
            }
        }
        // On systems with classic scrollbars the player tiles end before the scroll track.
        new ResizeObserver(()=>page.style.setProperty("--lobby-scroll-gutter",(list.offsetWidth-list.clientWidth)+"px")).observe(list);
        const sidebar = document.createElement("aside");
        sidebar.className = "amh-joined-sidebar";
        const heading = document.createElement("h3"), summary = document.createElement("dl");
        heading.textContent = "Room settings";
        sidebar.append(heading,summary);
        addButton(sidebar,"Lobby settings","sliders",()=>lobby.viewSettings());
        addButton(sidebar,"Song history","history",()=>songHistoryWindow.show());
        addButton(sidebar,"Daily Quests","tasks",showDailyQuests);
        page.append(sidebar);
        function refreshSummary() {
            const s = typeof lobby !== "undefined" && lobby.settings;
            page.classList.toggle("amh-sort-teams",Boolean(s && !lobby.soloMode && s.teamSize>1));
            if (s) renderRoomSummary(summary,s,lobby.soloMode,lobby.communityMode);
        }
        function enhancePlayer(slot) {
            if (slot.querySelector(".amh-player-profile")) return;
            const nameBlock=slot.querySelector(".lobbyAvatarNameContainer");
            const level=slot.querySelector(".lobbyAvatarLevelContainer");
            const host=slot.querySelector(".lobbyAvatarHostSubTextContainer");
            if (nameBlock && level) nameBlock.append(level);
            if (nameBlock && host) nameBlock.append(host);
            const hostActions=slot.querySelector(".lobbyAvatarHostOptions");
            if (hostActions && !slot.classList.contains("isSelf")) {
                slot.append(hostActions);
                for (const [selector,label] of [
                    [".playerCommandIconPromote","Promote host"],
                    [".playerCommandIconChangeSpec","Move to spectator"],
                    [".playerCommandIconKick","Kick"]
                ]) {
                    const command=hostActions.querySelector(selector);
                    if (!command) continue;
                    // AMQ binds clicks to this node, including after the tile is mounted.
                    const action=command.matches("button") ? command : document.createElement("button");
                    action.type="button";
                    action.classList.add("amh-host-action");
                    action.textContent=label;
                    if (action!==command) {
                        command.classList.add("amh-host-command");
                        command.replaceChildren(action);
                    }
                }
            }
            const team=slot.querySelector(".lobbyAvatarTeamContainer");
            const picker=slot.querySelector(".lobbyAvatarTeamSelector");
            const name=slot.querySelector(".lobbyAvatarNameContainerInner h2")?.textContent.trim();
            const avatar=slot.querySelector(".lobbyAvatarImgContainer");
            if (avatar && name) {
                const picture=document.createElement("img");
                picture.className="amh-lobby-portrait";picture.alt="";
                picture.onload=()=>picture.classList.add("loaded");
                picture.onerror=()=>picture.classList.remove("loaded");
                if (typeof selfName!=="undefined" && name===selfName && portrait.getAttribute("src")) {
                    picture.sizes="46px";picture.srcset=portrait.srcset;picture.src=portrait.src;
                } else {
                    const info=typeof socialTab!=="undefined" && socialTab.onlineFriends?.[name]?.avatarInfo;
                    if (info) displayPortrait(!info.profileEmoteId,info,info.profileEmoteId,picture);
                }
                avatar.append(picture);
            }
            const button = document.createElement("button");
            button.className="amh-player-profile";button.type="button";button.textContent="Profile";
            button.onclick=()=>{
                const name=slot.querySelector(".lobbyAvatarNameContainerInner h2")?.textContent.trim();
                if (name) playerProfileController.loadProfile(name,window.jQuery(button),{},()=>{},false,true);
            };
            slot.append(button);
            if (team) bindTeam(slot,team,picker);
        }
        function bindTeam(slot,team,picker) {
            slot.append(team);
            function paint(node) {
                const value=node.textContent.trim();
                if (/^[1-9]\d*$/.test(value)) {
                    node.dataset.team=value;
                    node.style.setProperty("--team-hue",String((218+(Number(value)-1)*137.508)%360));
                    node.style.setProperty("--team-fill","var(--amh-design-team-"+value+",hsl(var(--team-hue) 45% 32%))");
                } else {
                    delete node.dataset.team;
                    node.style.removeProperty("--team-hue");
                    node.style.removeProperty("--team-fill");
                }
            }
            const label=team.querySelector("h3");
            const sync=()=>{
                if (!label) return;
                paint(label);
                if (label.dataset.team) slot.style.setProperty("--amh-team-order",label.dataset.team);
                else slot.style.removeProperty("--amh-team-order");
                team.style.setProperty("--team-bg",label.dataset.team ? "var(--amh-design-team-"+label.dataset.team+",hsl("+label.style.getPropertyValue("--team-hue")+" 45% 32%))" : "var(--surface)");
                team.setAttribute("aria-label",label.dataset.team ? "Team "+label.dataset.team : "Choose team");
            };
            sync();
            if (label) new MutationObserver(sync).observe(label,{childList:true,subtree:true,characterData:true});
            if (!picker || !slot.classList.contains("isSelf")) return;
            slot.append(picker);
            picker.popover="auto";
            picker.classList.add("amh-team-menu");
            team.setAttribute("role","button");team.tabIndex=0;team.setAttribute("aria-expanded","false");
            function position() {
                const r=team.getBoundingClientRect(), w=picker.offsetWidth,h=picker.offsetHeight;
                picker.style.left=Math.max(0,Math.min(innerWidth-w,r.right-w))+"px";
                picker.style.top=(r.bottom+h<=innerHeight ? r.bottom : Math.max(0,r.top-h))+"px";
            }
            function options() {
                for (const item of picker.querySelectorAll(".lobbyAvatarTeamSelectorNumber,.lobbyAvatarTeamSelectorUnset")) {
                    paint(item);item.tabIndex=item.matches(".disabled,.active") ? -1 : 0;
                    item.setAttribute("role","button");
                }
            }
            new MutationObserver(options).observe(picker,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
            options();
            team.onclick=()=>{picker.togglePopover();if (picker.matches(":popover-open")) position();};
            team.onkeydown=e=>{if (["Enter"," "].includes(e.key)) {e.preventDefault();team.click();}};
            picker.addEventListener("toggle",()=>{
                const open=picker.matches(":popover-open");team.setAttribute("aria-expanded",String(open));
                if (open) {position();window.addEventListener("resize",position);window.addEventListener("scroll",position,true);}
                else {window.removeEventListener("resize",position);window.removeEventListener("scroll",position,true);}
            });
            picker.addEventListener("click",event=>{
                const item=event.target.closest(".lobbyAvatarTeamSelectorNumber,.lobbyAvatarTeamSelectorUnset");
                if (!item) return;
                if (item.matches(".active,.disabled")) {event.stopImmediatePropagation();return;}
                picker.hidePopover();team.focus();
            },true);
            picker.addEventListener("keydown",event=>{
                if (event.target.matches("[role=button]") && ["Enter"," "].includes(event.key)) {
                    event.preventDefault();event.target.click();
                }
            });
        }
        const players = new MutationObserver(records=>{
            let rosterChanged=false;
            for (const record of records) {
                const target=record.target.nodeType===1 ? record.target : record.target.parentElement;
                if (target?.closest(".lobbyAvatar")) {
                    if (target.closest(".lobbyAvatarNameContainerInner h2")) rosterChanged=true;
                    continue;
                }
                for (const node of record.addedNodes) {
                    if (node.nodeType!==1) continue;
                    const slots=node.matches(".lobbyAvatar") ? [node] : node.querySelectorAll(".lobbyAvatar");
                    if (slots.length) rosterChanged=true;
                    slots.forEach(enhancePlayer);
                }
                if (!rosterChanged) rosterChanged=Array.from(record.removedNodes).some(node=>
                    node.nodeType===1 && (node.matches(".lobbyAvatar") || node.querySelector(".lobbyAvatar")));
            }
            if (rosterChanged && inviteRoom()) queueFilter();
        });
        players.observe(list,{childList:true,subtree:true,characterData:true});
        list.querySelectorAll(".lobbyAvatar").forEach(enhancePlayer);
        let shown=false;
        const settingsChange=typeof Listener==="function" ? new Listener("Room Settings Changed",()=>queueMicrotask(refreshSummary)) : null;
        const profileChange=typeof Listener==="function" ? new Listener("player profile",data=>{
            if (data.error || !data.name) return;
            for (const slot of list.querySelectorAll(".lobbyAvatar")) {
                const picture=slot.querySelector(".amh-lobby-portrait");
                if (picture && slot.querySelector(".lobbyAvatarNameContainerInner h2")?.textContent.trim()===data.name)
                    displayPortrait(data.avatarProfileImage,data.avatar,data.profileEmoteId,picture);
            }
        }) : null;
        function syncRoom() {
            const visible=Boolean(page.getClientRects().length);
            page.classList.toggle("amh-multiplayer-room",!!(visible && typeof lobby!=="undefined" && lobby.inLobby && !lobby.soloMode));
            if (visible===shown) return;
            shown=visible;
            document.documentElement.classList.toggle("amh-in-room",shown);
            if (shown) {refreshSummary();settingsChange?.bindListener();profileChange?.bindListener();}
            else {settingsChange?.unbindListener();profileChange?.unbindListener();}
            syncRoster();
        }
        const visibility = new MutationObserver(syncRoom);
        for (let el=page;el && el!==document.body;el=el.parentElement) {
            visibility.observe(el,{attributes:true,attributeFilter:["class","hidden","style"]});
        }
        syncRoom();
    }
    if (byId("lobbyAvatarContainer") && byId("lobbyPage")) bindJoinedLobby(byId("lobbyPage"));
    else {
        const lobbyMount=new MutationObserver(()=>{
            const p=byId("lobbyPage");
            if (p?.querySelector("#lobbyAvatarContainer")) {lobbyMount.disconnect();bindJoinedLobby(p);}
        });
        lobbyMount.observe(document.body,{childList:true,subtree:true});
    }
    function setupFloatingGameChat(shell,chat,lobbyToggle) {
        const header=document.createElement("header"), dock=document.createElement("button");
        header.className="amh-game-chat-title";
        const caption=document.createElement("strong");
        caption.textContent="Chat";
        dock.type="button";dock.textContent="Pop out";dock.setAttribute("aria-pressed","false");
        header.append(caption,dock);
        chat.prepend(header);
        const floating=()=>shell.classList.contains("amh-game-chat-floating");
        const reset=bindTitleDrag(chat,header,document.documentElement,floating,false);
        // Let the existing chat width, history, composer and team switch survive both views.
        dock.onclick=()=>{
            const open=shell.classList.toggle("amh-game-chat-floating");
            dock.textContent=open ? "Dock" : "Pop out";
            dock.setAttribute("aria-pressed",String(open));
            if (!open) {
                reset();
                chat.style.removeProperty("width");
                chat.style.removeProperty("height");
            }
        };
        const quiz=shell.querySelector("#quizPage");
        const bar=quiz?.querySelector(".topMenuBar") || quiz;
        if (!bar) return;
        const toggle=document.createElement("button");
        toggle.type="button";toggle.className="amh-quiz-chat-toggle";
        toggle.setAttribute("aria-controls",chat.id);
        const sync=()=>{
            const visible=!shell.classList.contains("amh-chat-collapsed");
            toggle.textContent=visible ? "Hide chat" : "Show chat";
            toggle.setAttribute("aria-expanded",String(visible));
        };
        toggle.onclick=()=>lobbyToggle.click();
        const leave=bar.querySelector("#qpLeaveButton");
        if (leave && leave.parentElement===bar) leave.after(toggle); else bar.append(toggle);
        new MutationObserver(sync).observe(shell,{attributes:true,attributeFilter:["class"]});
        sync();
    }


    // AMQ reuses one loader for navigation and login. Suppress it only for
    // the lifetime of a route change, leaving its original callbacks intact.
    let boundRouter;
    let patchNotesChecked = false;
    function bindViewTransitions() {
        if (!loader || typeof viewChanger==="undefined" || boundRouter===viewChanger ||
            typeof viewChanger.changeView!=="function") return;
        const router=viewChanger, changeView=router.changeView;
        boundRouter=router;
        const finished=()=>{if (loader.matches(".hidden.amh-view-transition")) loader.classList.remove("amh-view-transition");};
        new MutationObserver(finished).observe(loader,{attributes:true,attributeFilter:["class"]});
        router.changeView=function(destination,...args) {
            if (this.currentView===destination) return changeView.call(this,destination,...args);
            loader.classList.add("amh-view-transition");
            try {return changeView.call(this,destination,...args);}
            catch (error) {loader.classList.remove("amh-view-transition");throw error;}
            finally {finished();}
        };
    }

    function sync() {
        bindViewTransitions();
        setupSongLibrary();
        setupDailyGame();
        setupQuizGame();
        suppressDonationNotices();
        if (!byId("roomBrowserPage")?.getClientRects().length) document.documentElement.classList.remove("amh-browsing");
        setupCommunityWindow(byId("customQuizSelectorWindow"));
        const ready = (!loader || !loader.getClientRects().length || loader.classList.contains("hidden")) &&
            !!page.getClientRects().length && !page.matches(".hidden,.hide,[hidden]") &&
            typeof socialTab !== "undefined" && !!socialTab.allPlayerList &&
            !(typeof guestRegistrationController !== "undefined" && guestRegistrationController.isGuest);
        const tutorial = page.classList.contains("tcPopoutElement");
        syncChatDock(!original && !tutorial && typeof socialTab !== "undefined" && !!socialTab.chatBar);
        returnButton.hidden = !ready || tutorial || !original;
        setActive(ready && !tutorial && !original);
        syncRoster();
        if (active && !patchNotesChecked) {
            patchNotesChecked = true;
            showPatchNotes();
        }
    }

    const originalMenu = addButton(tools, "Original Menu", "reply", () => {
        original = true;
        sync();
        returnButton.focus();
    });
    design.attachHome(home);
    returnButton.addEventListener("click", () => {
        original = false;
        sync();
        if (active) originalMenu.focus();
    });
    const views = new MutationObserver(sync);
    for (const element of [page, loader].filter(Boolean)) {
        views.observe(element, {attributes: true, attributeFilter: ["class", "style", "hidden"]});
    }
    const level = byId("xpLevelContainer");
    if (level) new MutationObserver(() => { if (active) updateProfile(); })
        .observe(level, {childList: true, subtree: true, characterData: true});
    window.addEventListener("pageshow", sync);
    sync();
})();
