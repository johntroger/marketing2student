import{j as e,L as x}from"./vendor-react-D3eR_8BD.js";import{j as h}from"./data-core-CLRkb29W.js";import{u as g,l as m,r as b}from"./index-pSQcjgAQ.js";import{h as y,a as u,a7 as w,t as k,ac as j,aj as v}from"./vendor-icons-BLFCXA-B.js";const N={"AI Marketing & Tự động hóa":{from:"#1c244b",to:"#046bd2",accent:"#7cc7ff"},"Đo lường & Phân tích Dữ liệu":{from:"#0f172a",to:"#0d9488",accent:"#5eead4"},"SEO & Content Marketing":{from:"#1e1b4b",to:"#4338ca",accent:"#a5b4fc"},"Social Media & Video Marketing":{from:"#3b0764",to:"#7e22ce",accent:"#d8b4fe"},"Quảng cáo số, B2B & Tăng trưởng":{from:"#141d2c",to:"#1d4ed8",accent:"#60a5fa"},"Thương hiệu & Hành vi Khách hàng":{from:"#1c244b",to:"#2563eb",accent:"#93c5fd"}};function C({title:s,category:o,topic:n,readTime:l,featuredImage:a}){if(a&&!a.startsWith("data:image/gif"))return a;const t=N[o]||{from:"#1c244b",to:"#046bd2",accent:"#7cc7ff"},r=l||"Chuẩn EEAT",i=s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),f=o.replace(/&/g,"&amp;"),c=(n||"Kiến thức Marketing thực chiến").replace(/&/g,"&amp;"),d=i.length>52?i.slice(0,50)+"...":i,p=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${t.from}"/>
        <stop offset="100%" stop-color="${t.to}"/>
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.05"/>
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.08"/>
      </pattern>
    </defs>

    <rect width="800" height="450" fill="url(#bg)"/>
    <rect width="800" height="450" fill="url(#glow)"/>
    <rect width="800" height="450" fill="url(#grid)"/>

    <circle cx="700" cy="80" r="140" fill="${t.accent}" opacity="0.18" filter="blur(30px)"/>
    <circle cx="100" cy="380" r="160" fill="#ffffff" opacity="0.06" filter="blur(40px)"/>

    <g transform="translate(50, 50)">
      <rect x="0" y="0" width="270" height="34" rx="17" fill="#ffffff" fill-opacity="0.15" stroke="#ffffff" stroke-width="1" stroke-opacity="0.25"/>
      <text x="18" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#ffffff" letter-spacing="0.4">
        ${f}
      </text>

      <rect x="282" y="0" width="120" height="34" rx="17" fill="#d1efff" fill-opacity="0.22" stroke="#d1efff" stroke-width="1" stroke-opacity="0.5"/>
      <text x="300" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800" fill="#d1efff">
        ${r}
      </text>
    </g>

    <g transform="translate(50, 160)">
      <text x="0" y="40" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="31" font-weight="800" fill="#ffffff" letter-spacing="-0.4">
        ${d}
      </text>
      <rect x="0" y="70" width="80" height="4" rx="2" fill="${t.accent}"/>
      <text x="0" y="115" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="500" fill="#e2e8f0" opacity="0.92">
        Chủ đề: ${c}
      </text>
    </g>

    <g transform="translate(50, 370)">
      <line x1="0" y1="0" x2="700" y2="0" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1"/>
      <text x="0" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="700" fill="#ffffff" opacity="0.85">
        MARKETING2STUDENT • THƯ VIỆN MARKETING THỰC CHIẾN
      </text>
      <text x="700" y="32" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="${t.accent}">
        MARKETING2STUDENT.COM
      </text>
    </g>
  </svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(p)}`}const z=({article:s,onSelect:o})=>{const{lang:n,isEn:l,tx:a}=g(),t=l?m(s,n):s,r=h(s.categorySlug,s.category),i=l?b(s.categorySlug,r,n):r.split("&")[0].trim(),f=C({title:t.title,category:i,topic:t.topic,readTime:t.readTime,featuredImage:s.featuredImage}),c=d=>{o&&(d.preventDefault(),o(t))};return e.jsxs("article",{className:"group relative bg-white border border-slate-200/90 hover:border-brand-600 rounded-xl shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between overflow-hidden",children:[e.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-slate-100",children:[e.jsx(x,{to:`/${t.slug}`,onClick:c,className:"block w-full h-full",children:e.jsx("img",{src:f,alt:t.coverAlt||t.title,loading:"lazy",className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"})}),e.jsx("div",{className:"absolute top-2 left-2 z-10",children:e.jsxs("span",{className:"bg-ink-900/90 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-md shadow-xs backdrop-blur-xs flex items-center gap-1",children:[e.jsx(y,{className:"w-2.5 h-2.5 text-brand-100"}),e.jsx("span",{children:i})]})}),(t.hasPracticalExercise||t.hasAcademicCitation)&&e.jsxs("div",{className:"absolute bottom-2 left-2 flex items-center gap-1.5",children:[t.hasPracticalExercise&&e.jsxs("span",{className:"bg-brand-600/95 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-xs uppercase tracking-wider flex items-center gap-1 backdrop-blur-xs",children:[e.jsx(u,{className:"w-2.5 h-2.5"}),e.jsx("span",{children:a({vi:"Có bài tập thực hành",en:"Hands-on Lab",zh:"含实战练习"})})]}),!t.hasPracticalExercise&&t.hasAcademicCitation&&e.jsxs("span",{className:"bg-emerald-700/90 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-xs uppercase tracking-wider flex items-center gap-1 backdrop-blur-xs",children:[e.jsx(w,{className:"w-2.5 h-2.5"}),e.jsx("span",{children:a({vi:"Có nguồn nghiên cứu",en:"Cited Research",zh:"含研究文献"})})]})]})]}),e.jsxs("div",{className:"p-3.5 flex-1 flex flex-col justify-between space-y-2.5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-ink-500 mb-1",children:[e.jsx("span",{className:"font-semibold text-brand-600 truncate max-w-[155px]",children:l?t.topic:t.articleFormat||t.topic}),e.jsx("span",{className:"text-slate-400 text-[10px]",children:t.publishedAt})]}),e.jsx(x,{to:`/${t.slug}`,onClick:c,className:"block text-xs sm:text-sm font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 leading-snug",title:t.title,children:t.title}),e.jsx("p",{className:"mt-1.5 text-[11px] text-ink-500 line-clamp-2 leading-relaxed",children:t.excerpt})]}),e.jsxs("div",{className:"pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs",children:[e.jsxs("div",{className:"flex items-center gap-1 text-ink-600 font-semibold text-[11px]",children:[e.jsx(k,{className:"w-3.5 h-3.5 text-brand-600"}),e.jsx("span",{children:t.readTime})]}),t.tags&&t.tags[0]&&e.jsxs("div",{className:"flex items-center gap-1 text-[10px] font-medium text-ink-700 bg-brand-50 border border-brand-200/70 px-2 py-0.5 rounded",children:[e.jsx(j,{className:"w-2.5 h-2.5 text-brand-600"}),e.jsx("span",{className:"truncate max-w-[95px]",children:t.tags[0]})]})]})]}),e.jsxs("div",{className:"bg-ink-900 text-white text-center text-xs font-semibold py-1.5 hidden group-hover:flex items-center justify-center gap-1 transition-all",children:[e.jsx("span",{children:a({vi:"Đọc bài phân tích & thực hành",en:"Read analysis & practice",zh:"阅读解析与练习"})}),e.jsx(v,{className:"w-3.5 h-3.5"})]})]})};export{z as A,C as g};
