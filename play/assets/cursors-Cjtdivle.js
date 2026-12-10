const g="modulepreload",y=function(d,l){return new URL(d,l).href},F={},x=function(l,n,f){let u=Promise.resolve();if(n&&n.length>0){let s=function(e){return Promise.all(e.map(o=>Promise.resolve(o).then(a=>({status:"fulfilled",value:a}),a=>({status:"rejected",reason:a}))))};const t=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),v=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));u=s(n.map(e=>{if(e=y(e,f),e in F)return;F[e]=!0;const o=e.endsWith(".css"),a=o?'[rel="stylesheet"]':"";if(!!f)for(let c=t.length-1;c>=0;c--){const h=t[c];if(h.href===e&&(!o||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${e}"]${a}`))return;const r=document.createElement("link");if(r.rel=o?"stylesheet":g,o||(r.as="script"),r.crossOrigin="",r.href=e,v&&r.setAttribute("nonce",v),document.head.appendChild(r),o)return new Promise((c,h)=>{r.addEventListener("load",c),r.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${e}`)))})}))}function k(s){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=s,window.dispatchEvent(t),!t.defaultPrevented)throw s}return u.then(s=>{for(const t of s||[])t.status==="rejected"&&k(t.reason);return l().catch(k)})};function p(d,l,n,f){return`url("data:image/svg+xml,${encodeURIComponent(d.trim())}") ${l} ${n}, ${f}`}const m=p(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <defs>
      <linearGradient id="pSkin" x1="0.15" y1="0.05" x2="0.88" y2="0.95">
        <stop offset="0%" stop-color="#FFF2E4"/>
        <stop offset="52%" stop-color="#F8D2B0"/>
        <stop offset="100%" stop-color="#E4AE86"/>
      </linearGradient>
      <linearGradient id="pCuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F4ECE0"/>
        <stop offset="100%" stop-color="#D6C6B0"/>
      </linearGradient>
    </defs>
    <!-- Soft outer silhouette drop shadow for visibility on bright & dark screens -->
    <path d="M11.6 15.2V6.9a1.65 1.65 0 0 1 3.3 0v6.6V4.9a1.65 1.65 0 0 1 3.3 0v8.6V6.4a1.65 1.65 0 0 1 3.3 0v7.7V9.4a1.55 1.55 0 0 1 3.1 0v8.9c0 4.2-2.6 7.5-6.6 8.2h-4.7c-2.5 0-4.6-1.3-5.9-3.6l-2.8-5a1.75 1.75 0 0 1 .65-2.4 1.8 1.8 0 0 1 2.45.65l2 3.1V15.2Z" fill="rgba(26,18,16,0.22)" transform="translate(0.9 1.2)"/>
    <!-- Main 5-finger hand body -->
    <path d="M11.6 15.2V6.9a1.65 1.65 0 0 1 3.3 0v6.6V4.9a1.65 1.65 0 0 1 3.3 0v8.6V6.4a1.65 1.65 0 0 1 3.3 0v7.7V9.4a1.55 1.55 0 0 1 3.1 0v8.9c0 4.2-2.6 7.5-6.6 8.2h-4.7c-2.5 0-4.6-1.3-5.9-3.6l-2.8-5a1.75 1.75 0 0 1 .65-2.4 1.8 1.8 0 0 1 2.45.65l2 3.1V15.2Z" fill="url(#pSkin)" stroke="#2D211E" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Warm directional palm shading & right-side volume -->
    <path d="M21.4 15.6c1.2 1.2 1.8 3.2 1.4 5.5-.4 2.2-1.8 3.9-4.1 4.4l-2.4.1c2.8-.6 4.4-2.5 4.8-5.1.3-1.8.1-3.6.3-4.9Z" fill="#DC9F78" opacity="0.55"/>
    <!-- Finger-base separation creases & knuckle shadows -->
    <path d="M14.9 12.9v2.4M18.2 12.8v2.6M21.5 13.7v2.3" stroke="#9D684B" stroke-width="1.15" stroke-linecap="round"/>
    <!-- Subtle palm life-line & thumb mound crease -->
    <path d="M12.2 18.8c1.6.3 2.9 1.5 3.4 3.4" fill="none" stroke="#C58965" stroke-width="1.15" stroke-linecap="round"/>
    <path d="M14.8 17.7c1.9-.6 4.1-.4 5.7.5" fill="none" stroke="#C58965" stroke-width="1.05" stroke-linecap="round" opacity="0.8"/>
    <!-- Fingertip soft warmth + crisp tiny fingernail highlights -->
    <ellipse cx="13.25" cy="6.6" rx="0.85" ry="1.05" fill="#FFFBF6"/>
    <ellipse cx="16.55" cy="4.7" rx="0.85" ry="1.05" fill="#FFFBF6"/>
    <ellipse cx="19.85" cy="6.2" rx="0.82" ry="1.0" fill="#FFFBF6"/>
    <ellipse cx="23.05" cy="9.2" rx="0.72" ry="0.92" fill="#FFFBF6"/>
    <ellipse cx="6.2" cy="16.7" rx="0.8" ry="0.65" transform="rotate(-32 6.2 16.7)" fill="#FFFBF6"/>
    <!-- Cozy ribbed wrist cuff -->
    <rect x="11.2" y="25.6" width="10.2" height="4.1" rx="1.6" fill="url(#pCuff)" stroke="#2D211E" stroke-width="1.55"/>
    <path d="M14.2 26.5v2.3M16.8 26.5v2.3M19.3 26.5v2.3" stroke="#A7947F" stroke-width="1.05" stroke-linecap="round"/>
  </svg>`,15,13,"grab"),E=p(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <defs>
      <linearGradient id="fSkin" x1="0.1" y1="0.05" x2="0.9" y2="0.95">
        <stop offset="0%" stop-color="#FFF2E4"/>
        <stop offset="50%" stop-color="#F8D2B0"/>
        <stop offset="100%" stop-color="#E2A980"/>
      </linearGradient>
      <linearGradient id="fCuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F4ECE0"/>
        <stop offset="100%" stop-color="#D6C6B0"/>
      </linearGradient>
    </defs>
    <!-- Soft outer drop shadow -->
    <path d="M11.6 15.2V4.5a1.85 1.85 0 0 1 3.7 0v8.3h1.35a1.75 1.75 0 0 1 1.75 1.75v.55h1.25a1.65 1.65 0 0 1 1.65 1.65v.65h1a1.55 1.55 0 0 1 1.55 1.55v1.9c0 3.7-2.4 6.2-6.1 6.7h-4.5c-2.5 0-4.5-1.3-5.7-3.6l-2.1-3.9a1.7 1.7 0 0 1 .65-2.3 1.75 1.75 0 0 1 2.35.65l1.65 2.55.5-5.8Z" fill="rgba(26,18,16,0.22)" transform="translate(0.9 1.2)"/>
    <!-- Pointing hand silhouette -->
    <path d="M11.6 15.2V4.5a1.85 1.85 0 0 1 3.7 0v8.3h1.35a1.75 1.75 0 0 1 1.75 1.75v.55h1.25a1.65 1.65 0 0 1 1.65 1.65v.65h1a1.55 1.55 0 0 1 1.55 1.55v1.9c0 3.7-2.4 6.2-6.1 6.7h-4.5c-2.5 0-4.5-1.3-5.7-3.6l-2.1-3.9a1.7 1.7 0 0 1 .65-2.3 1.75 1.75 0 0 1 2.35.65l1.65 2.55.5-5.8Z" fill="url(#fSkin)" stroke="#2D211E" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Right-side hand volume shadow -->
    <path d="M21 18.2c.8 1.5.9 3.4.2 5-.7 1.6-2.1 2.6-4.1 2.9h-1.8c2.3-.5 3.8-1.8 4.4-3.6.5-1.4.6-2.9 1.3-4.3Z" fill="#DC9F78" opacity="0.52"/>
    <!-- Curled middle / ring / pinky finger folds -->
    <path d="M15.3 12.9v4.3M18.4 14.9v3.4M21.3 17.1v2.6" stroke="#8C593F" stroke-width="1.35" stroke-linecap="round"/>
    <path d="M14.7 17.3c1.8-.3 4.8.3 6.8 1.4" fill="none" stroke="#C58965" stroke-width="1.1" stroke-linecap="round"/>
    <!-- Extended index finger subtle knuckle fold & pale glossy fingernail -->
    <path d="M12.7 9.4h1.6" stroke="#C78A66" stroke-width="0.85" stroke-linecap="round" opacity="0.55"/>
    <ellipse cx="13.45" cy="4.45" rx="0.95" ry="1.2" fill="#FFFBF6"/>
    <!-- Thumb mound crease -->
    <path d="M10.4 19.6c1.5.5 2.5 1.7 2.8 3.3" fill="none" stroke="#C58965" stroke-width="1.15" stroke-linecap="round"/>
    <!-- Cozy ribbed wrist cuff -->
    <rect x="10.8" y="26.1" width="9.8" height="4.0" rx="1.6" fill="url(#fCuff)" stroke="#2D211E" stroke-width="1.55"/>
    <path d="M13.6 27v2.2M16.1 27v2.2M18.5 27v2.2" stroke="#A7947F" stroke-width="1.05" stroke-linecap="round"/>
  </svg>`,13,3,"pointer"),C=p(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <defs>
      <linearGradient id="gSkin" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
        <stop offset="0%" stop-color="#FFF1E2"/>
        <stop offset="48%" stop-color="#F7CEA9"/>
        <stop offset="100%" stop-color="#DE9F77"/>
      </linearGradient>
      <linearGradient id="gCuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F4ECE0"/>
        <stop offset="100%" stop-color="#D6C6B0"/>
      </linearGradient>
    </defs>
    <!-- Soft outer drop shadow -->
    <path d="M7.6 13.8c0-1.65 1.25-2.9 2.85-2.9h.45v-.55c0-1.55 1.2-2.75 2.75-2.75h.5c1.15 0 2.15.7 2.55 1.7.4-.5 1.05-.8 1.8-.8h.3c1.5 0 2.65 1.15 2.65 2.65v.35h.45c1.45 0 2.55 1.15 2.55 2.6v4.4c0 4.2-3 7.2-7.3 7.4h-3.6c-3.7 0-6.5-2.5-6.9-6.2l-.3-3.1a2.7 2.7 0 0 1 1.25-2.8Z" fill="rgba(26,18,16,0.24)" transform="translate(0.9 1.2)"/>
    <!-- Clenched fist main silhouette -->
    <path d="M7.6 13.8c0-1.65 1.25-2.9 2.85-2.9h.45v-.55c0-1.55 1.2-2.75 2.75-2.75h.5c1.15 0 2.15.7 2.55 1.7.4-.5 1.05-.8 1.8-.8h.3c1.5 0 2.65 1.15 2.65 2.65v.35h.45c1.45 0 2.55 1.15 2.55 2.6v4.4c0 4.2-3 7.2-7.3 7.4h-3.6c-3.7 0-6.5-2.5-6.9-6.2l-.3-3.1a2.7 2.7 0 0 1 1.25-2.8Z" fill="url(#gSkin)" stroke="#2D211E" stroke-width="1.68" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Sculpted knuckle top highlights -->
    <ellipse cx="10.2" cy="12.2" rx="1.15" ry="0.7" fill="#FFF7EE"/>
    <ellipse cx="13.9" cy="9.4" rx="1.35" ry="0.78" fill="#FFF7EE"/>
    <ellipse cx="17.8" cy="10.2" rx="1.25" ry="0.75" fill="#FFF7EE"/>
    <ellipse cx="21.5" cy="13.0" rx="1.05" ry="0.68" fill="#FFF7EE"/>
    <!-- Deep curled finger separation grooves -->
    <path d="M11.1 11.1v5.3M15.1 9.6v6.9M19.1 10.6v5.9M22.2 12.6v4.1" stroke="#6E4431" stroke-width="1.45" stroke-linecap="round"/>
    <!-- Under-finger grip shadow band -->
    <path d="M10.4 16.9c2.8.8 7.5.7 11.4-.3.3 1.4-.6 2.9-2.2 3.5-2.8 1-6.5.8-9.2-.8v-2.4Z" fill="#CC8D67" opacity="0.48"/>
    <!-- Opposing thumb tucked firmly across lower-left fist -->
    <path d="M7.6 15.8c2.1-.9 4.8-.6 6.4.8 1.1.95 1.35 2.4.45 3.35-.85.9-2.5.9-4.2.15-1.2-.55-2.25-1.55-2.65-2.75Z" fill="#F8D2B0" stroke="#2D211E" stroke-width="1.45" stroke-linejoin="round"/>
    <ellipse cx="12.5" cy="17.8" rx="0.95" ry="0.65" transform="rotate(18 12.5 17.8)" fill="#FFF9F2"/>
    <!-- Cozy ribbed wrist cuff -->
    <rect x="10.8" y="25.5" width="10.4" height="4.2" rx="1.6" fill="url(#gCuff)" stroke="#2D211E" stroke-width="1.55"/>
    <path d="M13.8 26.5v2.2M16.3 26.5v2.2M18.8 26.5v2.2" stroke="#A7947F" stroke-width="1.05" stroke-linecap="round"/>
  </svg>`,16,15,"grabbing");export{C,x as _,E as a,m as b};
