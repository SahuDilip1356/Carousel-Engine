import{i as n,j as t}from"./localStorage-45bdf707.js";import{a as p}from"./client-c63e759b.js";import{C as c}from"./index-a39af177.js";import{M as d}from"./select-28dc6153.js";import{T as l}from"./themeContext-2527c799.js";import{c as h,a as x,b as u,d as f,e as C}from"./chatIframe-b7efd60b.js";import{m as g}from"./index-eb513336.js";/* empty css             */import"./i18n-c4f3beac.js";import{q as j,Q as v}from"./browserPolyfillWrapper-96b26d3b.js";import{C as E,R}from"./reactQueryProviderExtension-11ca57b1.js";import{c as P}from"./index-8db180e9.js";import"./index-08bf4bc8.js";import"./button-54eeada0.js";import"./IconCheck-351d874c.js";import"./createReactComponent-e7735beb.js";import"./index-135d4e99.js";import"./analytics-11ea026c.js";import"./index-b3a835b0.js";import"./merlin-logo-188e1e8f.js";import"./helper-30f45948.js";import"./motion-9d5cccb7.js";import"./useTranslation-0fa450b7.js";import"./IconLoader-5b1e6086.js";import"./webAccess-3eca220c.js";import"./backend-5f902b32.js";import"./persist-4b6dccac.js";import"./useSSE-b6e3115a.js";import"./debounce-c70d88e0.js";import"./utils-5cf52e6d.js";import"./types-555cb1f4.js";import"./tooltip-87dec269.js";import"./accordion-df28071f.js";import"./IconArrowUpRight-1e182a50.js";import"./IconArrowLeft-32fe3fc9.js";function T(){return t.jsx(E,{children:t.jsx(R,{children:t.jsx(c,{children:t.jsx(l,{children:t.jsx(d,{children:t.jsx(u,{children:t.jsx(f,{children:t.jsx(C,{})})})})})})})})}const y=async()=>{if(document.getElementById("merlin-chat"))return;const e=await j.fetchQuery(v.MerlinConfig);if(e&&e.misc.chat.gui!=="native")return;const o=document.createElement("merlin-component");o.id="merlin-chat",o.className="merlin chat";const i=o.attachShadow({mode:"open"}),s=document.createElement("style");s.textContent=`${P}
    :host(#merlin-chat) {
    }
    .reactAppRoot {
      all: initial; /* 1st rule so subsequent properties are reset. */
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      z-index: 2147483647;
    }
    .dark {
        ${h}
    }
    ${x}
    `.replaceAll(":root",":host");const r=document.createElement("div");r.id="reactAppRoot",r.className="reactAppRoot",n.forEach(a=>{r.addEventListener(a,m=>{m.stopPropagation()})}),i.appendChild(s),i.appendChild(r),g(o),p(r).render(t.jsx(T,{}))};y();
