/* =========================================================
   Art: van, patches (emoji medallions), landscapes
   National-park poster look
   ========================================================= */
const PARK={forest:'#1F3D2B',pine:'#2C5A3F',rust:'#C8642A',rustd:'#8C3F1F',ochre:'#E2A14A',cream:'#F3EBDD',sand:'#E7D3AF',sky:'#F2E2C4'};

/* side view of a vintage camper van; drawn facing right, centred on (0,0) = road contact */
function vanG(flip){
  return '<g transform="scale('+(flip?-1:1)+',1)">'+
    '<ellipse cx="0" cy="3" rx="44" ry="5" fill="rgba(0,0,0,.25)"/>'+
    '<rect x="-30" y="-50" width="44" height="6" rx="2" fill="#5b4632"/>'+
    '<rect x="-26" y="-58" width="20" height="9" rx="2" fill="#a0522d"/><rect x="-4" y="-56" width="14" height="7" rx="2" fill="#E2A14A"/>'+
    '<path d="M-40,-10 L-40,-34 Q-40,-44 -30,-44 L22,-44 Q32,-44 36,-34 L42,-18 L42,-10 Z" fill="#F3EBDD" stroke="#1F3D2B" stroke-width="2.5"/>'+
    '<path d="M-42,-14 L44,-14 L44,-2 Q44,2 40,2 L-38,2 Q-42,2 -42,-2 Z" fill="#C8642A" stroke="#1F3D2B" stroke-width="2.5"/>'+
    '<path d="M-40,-22 L42,-22" stroke="#C8642A" stroke-width="5"/>'+
    '<rect x="-34" y="-38" width="14" height="11" rx="2" fill="#2C5A3F"/><rect x="-16" y="-38" width="14" height="11" rx="2" fill="#2C5A3F"/><rect x="2" y="-38" width="14" height="11" rx="2" fill="#2C5A3F"/>'+
    '<path d="M22,-38 L30,-38 L36,-26 L22,-26 Z" fill="#2C5A3F"/>'+
    '<rect x="-36" y="-36" width="3" height="3" fill="#fff" opacity=".5"/><rect x="-14" y="-36" width="3" height="3" fill="#fff" opacity=".5"/>'+
    '<circle cx="41" cy="-8" r="3" fill="#FFE08A"/>'+
    '<circle cx="-24" cy="2" r="9" fill="#1b1b1b"/><circle cx="-24" cy="2" r="4" fill="#d9d2c3"/>'+
    '<circle cx="26" cy="2" r="9" fill="#1b1b1b"/><circle cx="26" cy="2" r="4" fill="#d9d2c3"/>'+
  '</g>';
}
function vanSVG(w){ return '<svg viewBox="-48 -62 96 74" width="'+(w||40)+'" height="'+Math.round((w||40)*74/96)+'" aria-hidden="true">'+vanG(false)+'</svg>'; }

/* emoji in a stitched park patch */
function patch(e,col,size,opts){ opts=opts||{};
  return h('span',{class:'patch'+(opts.locked?' locked':'')+(opts.cls?' '+opts.cls:''),style:'--pc:'+(col||PARK.pine)+';--ps:'+(size||56)+'px'},h('span',{class:'pe'},opts.locked?'🔒':e)); }

/* poster landscape strip (used in banners) */
function landscapeSVG(seed){ const s=seed||0;
  const sunX=[220,80,250,160][s%4];
  return '<svg viewBox="0 0 300 110" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true">'+
    '<rect width="300" height="110" fill="#E7A35C"/>'+
    '<circle cx="'+sunX+'" cy="40" r="20" fill="#F6D9A8"/>'+
    '<polygon points="0,110 0,70 40,52 70,64 110,30 150,58 190,40 230,62 270,36 300,50 300,110" fill="#B8572B"/>'+
    '<polygon points="0,110 0,88 50,66 95,92 150,70 210,94 255,74 300,90 300,110" fill="#8C3F1F"/>'+
    '<polygon points="0,110 0,98 70,84 140,104 200,90 300,102 300,110" fill="#1F3D2B"/>'+
    '<g fill="#1F3D2B"><polygon points="24,98 30,78 36,98"/><polygon points="34,100 41,74 48,100"/><polygon points="250,98 256,80 262,98"/><polygon points="262,100 268,84 274,100"/></g>'+
  '</svg>'; }

/* (page background contour lines live in theme.css) */
const TOPO_BG_UNUSED="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420' viewBox='0 0 420 420'%3E%3Cg fill='none' stroke='%23d8c7a6' stroke-width='1.2' opacity='.55'%3E%3Cpath d='M60 210c0-80 70-140 150-140s150 50 150 130-60 150-150 150S60 290 60 210z'/%3E%3Cpath d='M100 212c0-55 50-100 110-100s110 35 110 95-45 110-110 110-110-50-110-105z'/%3E%3Cpath d='M140 214c0-32 30-62 70-62s70 22 70 58-28 68-70 68-70-32-70-64z'/%3E%3Cpath d='M180 214c0-12 12-24 30-24s30 10 30 24-12 26-30 26-30-12-30-26z'/%3E%3Cpath d='M-40 40c40-30 90-20 120 10M340 400c30-40 80-50 120-30M-20 380c30-20 60-10 80 20'/%3E%3C/g%3E%3C/svg%3E\")";
