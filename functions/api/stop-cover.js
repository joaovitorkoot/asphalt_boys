// Original illustrative covers; no third-party photographs or input interpolated.
const styles={
 cafe:['Café da manhã','#a05029','☕'],almoco:['Almoço','#8b372d','🍴'],
 cafe_tarde:['Café da tarde','#704476','☕'],jantar:['Jantar','#33416a','🍴'],
 turismo:['Ponto turístico','#30665b','⌖'],descanso:['Descanso','#446345','◇']
};
export function onRequestGet({request}){
 const k=new URL(request.url).searchParams.get('categoria');
 const [label,color,mark]=Object.hasOwn(styles,k)?styles[k]:styles.turismo;
 return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400" role="img" aria-label="Capa ilustrativa: ${label}">
 <rect width="640" height="400" fill="#161a21"/><circle cx="550" cy="46" r="190" fill="${color}" opacity=".55"/>
 <path d="M0 315l143-77 131 47 119-69 247 81v103H0z" fill="${color}" opacity=".8"/>
 <path d="M150 400l360-130m-302 130l328-119" stroke="#fff" opacity=".2" fill="none" stroke-width="3"/>
 <circle cx="320" cy="134" r="52" fill="${color}" stroke="#ffdfbd" stroke-opacity=".65"/>
 <g text-anchor="middle" font-family="system-ui,sans-serif" fill="#fff"><text x="320" y="151" font-size="46">${mark}</text><text x="320" y="235" font-size="34" font-weight="700">${label}</text><text x="320" y="272" font-size="16" letter-spacing="2.5" fill="#ffdfbd">CAPA ILUSTRATIVA</text></g>
 </svg>`,{headers:{'Content-Type':'image/svg+xml; charset=utf-8','Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}});
}
