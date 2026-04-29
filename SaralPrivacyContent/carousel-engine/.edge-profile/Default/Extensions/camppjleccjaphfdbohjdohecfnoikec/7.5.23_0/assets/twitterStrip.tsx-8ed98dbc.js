import{j as p,r as E,P as x,S}from"./localStorage-45bdf707.js";import{a as w}from"./client-c63e759b.js";import{q as v,Q as g,a as C}from"./browserPolyfillWrapper-96b26d3b.js";import{C as q,R}from"./reactQueryProviderExtension-11ca57b1.js";import{F as A}from"./index-0c0a7a4b.js";import{T as W}from"./themeContext-2527c799.js";import{c as P}from"./index-8db180e9.js";import{d as h}from"./debounce-c70d88e0.js";import{v as j}from"./IconCheck-351d874c.js";import"./persist-4b6dccac.js";import"./index-b3a835b0.js";import"./index-79d2b2ad.js";import"./backend-5f902b32.js";import"./button-54eeada0.js";import"./useTranslation-0fa450b7.js";import"./useSSE-b6e3115a.js";import"./createReactComponent-e7735beb.js";import"./motion-9d5cccb7.js";import"./index-b1f7253f.js";import"./analytics-11ea026c.js";import"./index-eb513336.js";import"./helper-30f45948.js";import"./IconLoader-5b1e6086.js";import"./index-f33256a3.js";import"./foyerLogo-609406cf.js";import"./IconArrowLeft-32fe3fc9.js";import"./IconReload-c6ec0cdd.js";const F=async()=>{var a,c;const n=await v.fetchQuery(g.MerlinConfig);if(n&&!n.fabStrip.twitter.visible)return;const r=(c=(a=n.fabStrip)==null?void 0:a.twitter)==null?void 0:c.containerClassname,o=await O(r);o&&!o.querySelector("merlin-component")&&T(e=>o.insertBefore(e,o.firstChild.nextSibling));const s=new MutationObserver(h(()=>{try{const t=document.querySelector("[id^='typeaheadDropdownWrapped-']"),i=document.querySelector(".merlin.fabStrip");t?i&&(i.style.zIndex="0"):i.style.zIndex="1000"}catch{}const e=document.querySelectorAll(r||".css-175oi2r.r-1iusvr4.r-16y2uox.r-1777fci.r-1h8ys4a.r-1bylmt5.r-13tjlyg.r-7qyjyx.r-1ftll1t");if(e.length>0)for(let t=0;t<e.length;t++)e[t].querySelector("merlin-component")||T(i=>e[t].insertBefore(i,e[t].firstChild.nextSibling))},300)),l={childList:!0,subtree:!0};s.observe(document.body,l)},O=n=>new Promise(r=>{const o=new MutationObserver(h(()=>{const s=document.querySelector(n||".css-175oi2r.r-1iusvr4.r-16y2uox.r-1777fci.r-1h8ys4a.r-1bylmt5.r-13tjlyg.r-7qyjyx.r-1ftll1t");s&&(r(s),o.disconnect())},300));o.observe(document.body,{childList:!0,subtree:!0})}),T=async n=>{var b;const r=document.createElement("merlin-component");r.id="merlin-fabStrip",r.className="merlin fabStrip";const o=r.attachShadow({mode:"open"}),s=document.createElement("style");s.textContent=`${P}
    :host(.merlin.fabStrip) {
      all: initial; /* 1st rule so subsequent properties are reset. */
      position: relative;
      display: block;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      z-index: 1000;
    }
    .fabStrip {
      all: initial; /* 1st rule so subsequent properties are reset. */
      position: relative;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    .fabStrip ::-webkit-scrollbar {
      display: none;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    `;const l=document.createElement("div");l.id="reactAppRoot",l.className="reactAppRoot fabStrip "+j(),o.appendChild(s),o.appendChild(l),n(r);const a={};let c=null,e=null,t=null,i=null,d=null,y="";try{if(e=r.closest('[data-testid="cellInnerDiv"], [aria-labelledby="modal-header"]'),e&&(d=e.querySelector("article"),d&&(c=d.querySelector('[data-testid="tweetText"]')),t=e.querySelector('[data-testid="attachments"]'),i=e.querySelector('article a div[dir="ltr"]')),c){const m=c.textContent;a.tweetText=m}i&&(y=i.textContent.trim(),a.postBy=y);try{if(t){const m=(b=t.textContent)==null?void 0:b.trim();m&&(a.quoteTweetText=m)}}catch{}}catch{}let u,f;d||t?(u=x.TWEET_REPLY,f=S.TWITTER.TWEET_REPLY):(u=x.TWEET,f=S.TWITTER.TWEET),w(l).render(p.jsx(I,{contextData:a,editor:r,mountOn:f,promptsFor:u}))};function I(n){var t,i;const{contextData:r,editor:o,mountOn:s,promptsFor:l}=n,[a,c]=E.useState("");return(i=(t=C().details)==null?void 0:t.twitter)!=null&&i.isEnabled?p.jsx(q,{children:p.jsx(R,{children:p.jsx(W,{overrideThemeForWebsite:!0,children:p.jsx(A,{contextData:r,dotMenuPosition:"top",editor:o,host:"twitter",mountOn:s,promptsFor:l,setTextareaValue:c,textareaValue:a})})})}):null}F();
