"use strict";
/* AeroRide Transfers — airport transfer booking platform */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("aeroride_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("aeroride_"+k,JSON.stringify(v))}};

const LOCATIONS=[
 {id:"hsia",name:"Hazrat Shahjalal Intl Airport (DAC)",zone:"Airport",km:0,x:0,y:0},
 {id:"uttara",name:"Uttara",zone:"Dhaka North",km:7,x:-2,y:5},
 {id:"bashundhara",name:"Bashundhara R/A",zone:"Dhaka North",km:9,x:5,y:4},
 {id:"mirpur",name:"Mirpur 10",zone:"Dhaka North",km:13,x:-8,y:3},
 {id:"gulshan",name:"Gulshan 1",zone:"Dhaka Central",km:11,x:3,y:-2},
 {id:"banani",name:"Banani",zone:"Dhaka Central",km:10,x:1,y:-1},
 {id:"dhanmondi",name:"Dhanmondi 27",zone:"Dhaka Central",km:17,x:-4,y:-7},
 {id:"motijheel",name:"Motijheel",zone:"Dhaka South",km:19,x:2,y:-11},
 {id:"oldtown",name:"Old Dhaka (Sadarghat)",zone:"Dhaka South",km:22,x:1,y:-14},
 {id:"keraniganj",name:"Keraniganj",zone:"Dhaka South",km:27,x:-3,y:-17},
 {id:"savar",name:"Savar / Jahangirnagar",zone:"Outskirts",km:31,x:-18,y:8},
 {id:"gazipur",name:"Gazipur Chowrasta",zone:"Outskirts",km:29,x:-4,y:24},
 {id:"narayanganj",name:"Narayanganj City",zone:"Outskirts",km:38,x:9,y:-27},
 {id:"tongi",name:"Tongi Station Road",zone:"Dhaka North",km:12,x:-3,y:10}
];
const loc=id=>LOCATIONS.find(l=>l.id===id)||LOCATIONS[0];
function distanceKm(a,b){if(a===b)return 3;const A=loc(a),B=loc(b);if(a==="hsia")return B.km;if(b==="hsia")return A.km;return Math.max(4,Math.round(Math.hypot(A.x-B.x,A.y-B.y)*1.35+3));}
function driveMins(km){return Math.round(km*2.6+12);}

const VEHICLES=[
 {id:"city-sedan",name:"AeroRide City Sedan",cls:"Sedan",img:"images/sedan-white.jpg",seats:3,bags:2,base:450,perKm:52,rating:4.7,trips:18420,ac:true,desc:"Our everyday airport sedan for solo travellers and couples — cool AC, generous boot and a driver who knows every Dhaka shortcut.",features:["Full AC","2 large suitcases","Phone charger","Free 45-min waiting"]},
 {id:"comfort-sedan",name:"AeroRide Comfort Sedan",cls:"Sedan",img:"images/sedan-blue.jpg",seats:3,bags:3,base:600,perKm:64,rating:4.8,trips:12960,ac:true,desc:"A step up in legroom and quiet, ideal after a long-haul flight into Hazrat Shahjalal International.",features:["Extra legroom","3 large suitcases","Bottled water","Free 60-min waiting"]},
 {id:"exec-sedan",name:"AeroRide Executive Sedan",cls:"Luxury",img:"images/sedan-grey.jpg",seats:3,bags:3,base:950,perKm:92,rating:4.9,trips:6840,ac:true,desc:"Leather seats, tinted glass and a senior chauffeur for executives and VIP guests.",features:["Leather interior","Senior chauffeur","Wi-Fi hotspot","Free 90-min waiting"]},
 {id:"estate-wagon",name:"AeroRide Estate Wagon",cls:"Sedan",img:"images/wagon.jpg",seats:4,bags:5,base:700,perKm:72,rating:4.8,trips:5210,ac:true,desc:"Estate body with a huge flat boot — the favourite for families arriving with five suitcases.",features:["5 large suitcases","4 passengers","Child seat on request","Free 60-min waiting"]},
 {id:"family-suv",name:"AeroRide Family SUV",cls:"SUV",img:"images/suv-white.jpg",seats:6,bags:4,base:900,perKm:88,rating:4.8,trips:9870,ac:true,desc:"Seven-seat family SUV with captain chairs, perfect for grandparents, kids and luggage together.",features:["6 passengers","Captain chairs","Rear AC vents","Free 60-min waiting"]},
 {id:"premium-suv",name:"AeroRide Premium SUV",cls:"SUV",img:"images/suv-dark.jpg",seats:6,bags:5,base:1250,perKm:115,rating:4.9,trips:4330,ac:true,desc:"High-riding premium SUV with panoramic roof and whisper-quiet cabin for the ride into Gulshan.",features:["Panoramic roof","5 large suitcases","Wi-Fi hotspot","Free 90-min waiting"]},
 {id:"adventure-suv",name:"AeroRide Adventure 4x4",cls:"SUV",img:"images/suv-orange.jpg",seats:5,bags:5,base:1400,perKm:128,rating:4.8,trips:2140,ac:true,desc:"Rugged 4x4 for Gazipur, Savar and outstation runs where the road gets interesting.",features:["4x4 drivetrain","High ground clearance","5 large suitcases","Outstation ready"]},
 {id:"royal-luxury",name:"AeroRide Royal Luxury",cls:"Luxury",img:"images/luxury.jpg",seats:3,bags:3,base:2200,perKm:185,rating:5.0,trips:1890,ac:true,desc:"Flagship luxury saloon for weddings, delegations and guests who expect the very best.",features:["Flagship saloon","Champagne-cold towels","Senior chauffeur","Free 2-hour waiting"]},
 {id:"night-luxury",name:"AeroRide Night Executive",cls:"Luxury",img:"images/luxury-night.jpg",seats:3,bags:3,base:1750,perKm:150,rating:4.9,trips:2760,ac:true,desc:"Black executive saloon with ambient lighting, built for late-night arrivals and red-eye departures.",features:["Ambient lighting","Quiet cabin","Senior chauffeur","Free 90-min waiting"]},
 {id:"eco-electric",name:"AeroRide Eco Electric",cls:"Electric",img:"images/electric.jpg",seats:3,bags:2,base:520,perKm:48,rating:4.7,trips:3980,ac:true,desc:"Silent, zero-emission electric city car — the cleanest way between the airport and Uttara or Banani.",features:["Zero emission","Silent cabin","Phone charger","Free 45-min waiting"]},
 {id:"group-microbus",name:"AeroRide Group Microbus",cls:"Microbus",img:"images/van.jpg",seats:10,bags:10,base:1500,perKm:118,rating:4.8,trips:7640,ac:true,desc:"Ten-seat microbus for wedding parties, tour groups and big family reunions at arrivals.",features:["10 passengers","10 suitcases","Dual AC","Free 60-min waiting"]},
 {id:"grand-coach",name:"AeroRide Grand Coach",cls:"Microbus",img:"images/cabin.jpg",seats:18,bags:18,base:2800,perKm:165,rating:4.8,trips:1320,ac:true,desc:"Eighteen-seat mini coach with reclining seats for conferences, teams and Hajj groups.",features:["18 passengers","Reclining seats","PA microphone","Free 60-min waiting"]},
 {id:"detail-black",name:"AeroRide Black Edition",cls:"Luxury",img:"images/detail.jpg",seats:3,bags:3,base:1950,perKm:168,rating:4.9,trips:1640,ac:true,desc:"Gloss-black edition saloon with privacy glass — discreet, immaculate, unmistakably premium.",features:["Privacy glass","Leather interior","Senior chauffeur","Free 2-hour waiting"]}
];
const veh=id=>VEHICLES.find(v=>v.id===id)||VEHICLES[0];
function fare(vehicleId,from,to){const v=veh(vehicleId),km=distanceKm(from,to);return{km,total:Math.round((v.base+v.perKm*km)/10)*10};}

const ROUTES=[
 {id:"r-gulshan",from:"hsia",to:"gulshan",price:1150,mins:45,popular:98},
 {id:"r-banani",from:"hsia",to:"banani",price:1050,mins:40,popular:95},
 {id:"r-uttara",from:"hsia",to:"uttara",price:850,mins:28,popular:93},
 {id:"r-bashundhara",from:"hsia",to:"bashundhara",price:950,mins:38,popular:89},
 {id:"r-mirpur",from:"hsia",to:"mirpur",price:1250,mins:50,popular:86},
 {id:"r-dhanmondi",from:"hsia",to:"dhanmondi",price:1450,mins:60,popular:88},
 {id:"r-motijheel",from:"hsia",to:"motijheel",price:1550,mins:65,popular:82},
 {id:"r-oldtown",from:"hsia",to:"oldtown",price:1750,mins:75,popular:74},
 {id:"r-tongi",from:"hsia",to:"tongi",price:1150,mins:42,popular:71},
 {id:"r-savar",from:"hsia",to:"savar",price:2350,mins:85,popular:68},
 {id:"r-gazipur",from:"hsia",to:"gazipur",price:2250,mins:80,popular:76},
 {id:"r-narayanganj",from:"hsia",to:"narayanganj",price:2850,mins:100,popular:70},
 {id:"r-keraniganj",from:"hsia",to:"keraniganj",price:2050,mins:80,popular:63},
 {id:"r-gulshan-dhanmondi",from:"gulshan",to:"dhanmondi",price:950,mins:45,popular:79}
];
const EXTRAS=[
 {id:"meet",name:"Meet & greet name board",price:300,desc:"Driver waits inside arrivals with your name on a board"},
 {id:"child",name:"Child safety seat",price:250,desc:"Fitted infant or booster seat, cleaned before every trip"},
 {id:"luggage",name:"Extra luggage handling",price:200,desc:"Help with oversized bags, boxes or sports equipment"},
 {id:"wait",name:"Extra 60-min waiting",price:400,desc:"For slow immigration queues and delayed baggage"},
 {id:"water",name:"Premium refreshment pack",price:180,desc:"Cold water, juice and light snacks for the ride"},
 {id:"stop",name:"Extra stop on the way",price:350,desc:"One additional pickup or drop-off within Dhaka"}
];
const PROMOS={AEROWELCOME10:10,FLYBD15:15,AERORIDE20:20};
const DRIVERS=[
 {name:"Rafiqul Islam",role:"Senior chauffeur · 9 years",trips:"6,420 trips",rating:"4.98"},
 {name:"Tanvir Ahmed",role:"Executive chauffeur · 7 years",trips:"5,180 trips",rating:"4.96"},
 {name:"Shahidul Hoque",role:"Group transfer lead · 8 years",trips:"4,760 trips",rating:"4.97"},
 {name:"Ariful Karim",role:"Night operations · 6 years",trips:"4,310 trips",rating:"4.95"}
];
const REVIEWS=[
 {name:"Farhana Rahman",from:"Gulshan · arrived from London",stars:5,text:"Landed at 2 a.m. with two sleepy kids and the driver was already inside arrivals with a name board and the child seats fitted. Fixed price, no haggling, home in forty minutes."},
 {name:"Engr. Kamrul Hasan",from:"Motijheel · corporate account",stars:5,text:"We book AeroRide for every visiting delegation. Flight tracking means the car is there even when the flight is three hours late. Invoicing is clean and monthly."},
 {name:"Priya Chowdhury",from:"Dhanmondi · family of six",stars:5,text:"The Family SUV swallowed six of us and five suitcases easily. Booking took two minutes, paid by bKash, and the driver helped my mother with every bag."},
 {name:"David Mensah",from:"Banani · first visit to Dhaka",stars:5,text:"As a first-time visitor I wanted certainty. The quote on the website was exactly what I paid, and the meet-and-greet made arrivals completely stress-free."}
];

/* ---------- theme, toast, header ---------- */
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light");}
applyTheme();
let toastTimer;
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3200);}
const currentUser=()=>store.get("session",null);
function users(){return store.get("users",[]);}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+"::"+pw);if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",data);return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");}let h=0;const s=salt+pw;for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))>>>0;}return"h"+h.toString(16);}
function initChrome(){
 const page=document.body.dataset.page||"";
 $$(".nav nav a").forEach(a=>{if(a.dataset.nav===page)a.classList.add("active");});
 const burger=$(".burger"),nav=$(".nav nav");
 if(burger&&nav)burger.addEventListener("click",()=>nav.classList.toggle("open"));
 const themeBtn=$("#themeBtn");
 if(themeBtn){themeBtn.textContent=store.get("theme","light")==="dark"?"☀️":"🌙";themeBtn.addEventListener("click",()=>{const next=store.get("theme","light")==="dark"?"light":"dark";store.set("theme",next);applyTheme();themeBtn.textContent=next==="dark"?"☀️":"🌙";toast(next==="dark"?"Dark theme on":"Light theme on");});}
 const authBox=$("#authBox"),u=currentUser();
 if(authBox){authBox.innerHTML=u?`<a class="btn ghost small" href="dashboard.html">👋 ${u.name.split(" ")[0]}</a><button class="btn sky small" id="logoutBtn" type="button">Log out</button>`:`<a class="btn ghost small" href="login.html">Log in</a><a class="btn small" href="signup.html">Sign up</a>`;
  const lo=$("#logoutBtn");if(lo)lo.addEventListener("click",()=>{store.set("session",null);toast("Logged out. See you at arrivals soon!");setTimeout(()=>location.href="index.html",700);});}
 $$(".news-form").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const em=f.querySelector("input").value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast("Please enter a valid email address");return;}const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);f.reset();toast("Subscribed — airport offers will land in your inbox.");}));
 const yr=$("#year");if(yr)yr.textContent=new Date().getFullYear();
}
function locOptions(sel){return LOCATIONS.map(l=>`<option value="${l.id}"${l.id===sel?" selected":""}>${l.name}</option>`).join("");}
function stars(n){return "★★★★★".slice(0,Math.round(n))+"☆☆☆☆☆".slice(0,5-Math.round(n));}
function vehicleCard(v){
 return `<article class="card"><div class="thumb"><img src="${v.img}" alt="${v.name}"><span class="badge">${v.cls}</span></div>
 <div class="card-body"><h3>${v.name}</h3><div class="stars">${stars(v.rating)} <span style="color:var(--muted)">${v.rating.toFixed(1)} · ${v.trips.toLocaleString()} trips</span></div>
 <div class="meta"><span>👥 ${v.seats} passengers</span><span>🧳 ${v.bags} bags</span><span>❄️ AC</span></div>
 <p style="color:var(--muted);font-size:.9rem">${v.desc}</p>
 <div class="price-row"><div><span>Airport → Gulshan from</span><b>${money(fare(v.id,"hsia","gulshan").total)}</b></div>
 <div style="display:flex;gap:8px"><a class="btn ghost small" href="vehicle.html?id=${v.id}">Details</a><a class="btn small" href="booking.html?vehicle=${v.id}">Book</a></div></div></div></article>`;
}
function routeCard(r){
 const favs=store.get("favRoutes",[]),on=favs.includes(r.id);
 return `<div class="route-row"><div><h3>${loc(r.from).name} → ${loc(r.to).name}</h3>
 <div class="meta"><span>📏 ${distanceKm(r.from,r.to)} km</span><span>🕐 about ${r.mins} min</span><span>⭐ ${r.popular}% rebook rate</span></div></div>
 <div style="display:flex;gap:14px;align-items:center"><button class="heart ${on?"on":""}" data-fav="${r.id}" style="position:static;border:1px solid var(--line)" aria-label="Save favourite route">${on?"♥":"♡"}</button>
 <div class="route-price"><b>${money(r.price)}</b><span>fixed sedan fare</span></div>
 <a class="btn small" href="booking.html?from=${r.from}&to=${r.to}">Book this route</a></div></div>`;
}
function bindFavHearts(scope=document){$$("[data-fav]",scope).forEach(b=>b.addEventListener("click",()=>{let favs=store.get("favRoutes",[]);const id=b.dataset.fav;if(favs.includes(id)){favs=favs.filter(x=>x!==id);toast("Removed from favourite routes");}else{favs.push(id);toast("Saved to favourite routes ♥");}store.set("favRoutes",favs);b.classList.toggle("on",favs.includes(id));b.textContent=favs.includes(id)?"♥":"♡";}));}

/* ---------- home ---------- */
function initHome(){
 const from=$("#bkFrom"),to=$("#bkTo"),vehSel=$("#bkVehicle"),date=$("#bkDate"),time=$("#bkTime"),pax=$("#bkPax");
 from.innerHTML=locOptions("hsia");to.innerHTML=locOptions("gulshan");
 vehSel.innerHTML=VEHICLES.map(v=>`<option value="${v.id}">${v.name} · ${v.seats} seats</option>`).join("");
 const tomorrow=new Date(Date.now()+864e5);date.value=tomorrow.toISOString().slice(0,10);date.min=new Date().toISOString().slice(0,10);time.value="10:30";
 function estimate(){const f=fare(vehSel.value,from.value,to.value);$("#estPrice").textContent=money(f.total);$("#estMeta").textContent=`${f.km} km · about ${driveMins(f.km)} min · fixed fare, tolls included`;
  const v=veh(vehSel.value);$("#estWarn").textContent=(+pax.value>v.seats)?`⚠ ${v.name} seats ${v.seats} — pick a larger vehicle for ${pax.value} passengers.`:"Free cancellation up to 6 hours before pickup.";}
 [from,to,vehSel,pax].forEach(el=>el.addEventListener("change",estimate));estimate();
 $("#swapBtn").addEventListener("click",()=>{const t=from.value;from.value=to.value;to.value=t;estimate();});
 $("#heroBook").addEventListener("submit",e=>{e.preventDefault();if(!date.value||!time.value){toast("Please choose pickup date and time");return;}
  if(from.value===to.value){toast("Pickup and drop-off cannot be the same place");return;}
  location.href=`booking.html?from=${from.value}&to=${to.value}&vehicle=${vehSel.value}&date=${date.value}&time=${time.value}&pax=${pax.value}`;});
 $("#homeFleet").innerHTML=VEHICLES.slice(0,6).map(vehicleCard).join("");
 $("#homeRoutes").innerHTML=ROUTES.slice(0,5).map(routeCard).join("");bindFavHearts();
 $("#homeReviews").innerHTML=REVIEWS.map(r=>`<article class="testi"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><div class="person"><div class="avatar">${r.name.split(" ").map(w=>w[0]).slice(0,2).join("")}</div><div><b>${r.name}</b><span>${r.from}</span></div></div></article>`).join("");
 $("#homeDrivers").innerHTML=DRIVERS.map(d=>`<article class="step"><div class="avatar" style="width:56px;height:56px;font-size:1.15rem;margin-bottom:14px">${d.name.split(" ").map(w=>w[0]).join("")}</div><h3>${d.name}</h3><p>${d.role}</p><div class="meta" style="margin-top:8px"><span>🚗 ${d.trips}</span><span>⭐ ${d.rating}</span></div></article>`).join("");
}

/* ---------- fleet ---------- */
function initFleet(){
 const q=$("#fleetSearch"),sort=$("#fleetSort"),seats=$("#fleetSeats"),price=$("#fleetPrice");
 let cls="All";
 function render(){
  let list=VEHICLES.filter(v=>(cls==="All"||v.cls===cls)&&(+seats.value===0||v.seats>=+seats.value)&&(v.name+" "+v.cls+" "+v.desc).toLowerCase().includes(q.value.toLowerCase()));
  if(price.value!=="0")list=list.filter(v=>fare(v.id,"hsia","gulshan").total<=+price.value);
  const s=sort.value;
  list.sort((a,b)=>s==="price-asc"?fare(a.id,"hsia","gulshan").total-fare(b.id,"hsia","gulshan").total:s==="price-desc"?fare(b.id,"hsia","gulshan").total-fare(a.id,"hsia","gulshan").total:s==="seats"?b.seats-a.seats:s==="rating"?b.rating-a.rating:b.trips-a.trips);
  $("#fleetGrid").innerHTML=list.length?list.map(vehicleCard).join(""):`<div class="empty" style="grid-column:1/-1"><div class="big">🚐</div><h3>No vehicle matches those filters</h3><p>Try a different class or clear the search.</p></div>`;
  $("#fleetCount").textContent=`${list.length} of ${VEHICLES.length} vehicles`;
 }
 $$(".chip[data-cls]").forEach(c=>c.addEventListener("click",()=>{cls=c.dataset.cls;$$(".chip[data-cls]").forEach(x=>x.classList.toggle("on",x===c));render();}));
 [q,sort,seats,price].forEach(el=>el.addEventListener("input",render));render();
}
function initVehicle(){
 const id=new URLSearchParams(location.search).get("id")||VEHICLES[0].id,v=veh(id);
 document.title=v.name+" — AeroRide Transfers";
 $("#vehDetail").innerHTML=`
 <div class="detail-hero"><div><img class="main" src="${v.img}" alt="${v.name}">
 <div class="spec-grid"><div class="spec"><b>${v.seats} passengers</b><span>comfortable seating</span></div>
 <div class="spec"><b>${v.bags} large suitcases</b><span>luggage capacity</span></div>
 <div class="spec"><b>${v.rating.toFixed(1)} / 5</b><span>${v.trips.toLocaleString()} completed trips</span></div>
 <div class="spec"><b>${money(v.base)} + ${money(v.perKm)}/km</b><span>base fare and per-kilometre rate</span></div></div>
 <h2 style="margin:8px 0">What is included</h2><ul class="check-list">${v.features.map(f=>`<li><span class="tick">✓</span><span>${f}</span></li>`).join("")}<li><span class="tick">✓</span><span>Flight tracking — pickup adjusts to your real landing time</span></li><li><span class="tick">✓</span><span>All tolls, parking and fuel included in the fixed fare</span></li><li><span class="tick">✓</span><span>Free cancellation up to 6 hours before pickup</span></li></ul></div>
 <aside class="panel summary"><span class="badge amber" style="position:static">${v.cls}</span>
 <h1 style="font-size:1.7rem;margin:12px 0 6px">${v.name}</h1><div class="stars">${stars(v.rating)} ${v.rating.toFixed(1)}</div>
 <p style="color:var(--muted);margin:12px 0 18px">${v.desc}</p>
 <div class="field"><label for="vFrom">Pickup</label><select id="vFrom">${locOptions("hsia")}</select></div>
 <div class="field"><label for="vTo">Drop-off</label><select id="vTo">${locOptions("gulshan")}</select></div>
 <div class="estimate"><div><span>Fixed fare</span><span id="vMeta"></span></div><b id="vPrice"></b></div>
 <a class="btn" id="vBook" href="booking.html?vehicle=${v.id}" style="width:100%">Book this vehicle</a>
 <a class="btn ghost" href="fleet.html" style="width:100%;margin-top:10px">Back to all vehicles</a></aside></div>`;
 const upd=()=>{const f=fare(v.id,$("#vFrom").value,$("#vTo").value);$("#vPrice").textContent=money(f.total);$("#vMeta").textContent=`${f.km} km · about ${driveMins(f.km)} min`;$("#vBook").href=`booking.html?vehicle=${v.id}&from=${$("#vFrom").value}&to=${$("#vTo").value}`;};
 $("#vFrom").addEventListener("change",upd);$("#vTo").addEventListener("change",upd);upd();
 $("#vehSimilar").innerHTML=VEHICLES.filter(x=>x.id!==v.id&&(x.cls===v.cls)).concat(VEHICLES.filter(x=>x.id!==v.id&&x.cls!==v.cls)).slice(0,3).map(vehicleCard).join("");
}

/* ---------- routes ---------- */
function initRoutes(){
 const q=$("#routeSearch"),zone=$("#routeZone"),sort=$("#routeSort");
 function render(){
  let list=ROUTES.filter(r=>{const hay=(loc(r.from).name+" "+loc(r.to).name).toLowerCase();return hay.includes(q.value.toLowerCase())&&(zone.value==="All"||loc(r.to).zone===zone.value||loc(r.from).zone===zone.value);});
  list.sort((a,b)=>sort.value==="price-asc"?a.price-b.price:sort.value==="price-desc"?b.price-a.price:sort.value==="time"?a.mins-b.mins:b.popular-a.popular);
  $("#routeList").innerHTML=list.length?list.map(routeCard).join(""):`<div class="empty"><div class="big">🛣️</div><h3>No route matches</h3><p>We still drive there — get an instant quote on the booking page.</p><a class="btn sky" href="booking.html" style="margin-top:14px">Get a quote</a></div>`;
  bindFavHearts($("#routeList"));
  $("#routeCount").textContent=`${list.length} fixed-fare routes`;
 }
 [q,zone,sort].forEach(el=>el.addEventListener("input",render));render();
 $("#fareTable").innerHTML=VEHICLES.map(v=>`<tr><td><b>${v.name}</b></td><td>${v.cls}</td><td>${v.seats}</td><td>${money(v.base)}</td><td>${money(v.perKm)}/km</td><td><b>${money(fare(v.id,"hsia","gulshan").total)}</b></td><td><a href="booking.html?vehicle=${v.id}">Book</a></td></tr>`).join("");
}

/* ---------- booking flow ---------- */
function initBooking(){
 const p=new URLSearchParams(location.search),u=currentUser();
 const state={step:1,from:p.get("from")||"hsia",to:p.get("to")||"gulshan",vehicle:p.get("vehicle")||"city-sedan",
  date:p.get("date")||new Date(Date.now()+864e5).toISOString().slice(0,10),time:p.get("time")||"10:30",pax:+(p.get("pax")||2),
  flight:"",extras:{},name:u?u.name:"",phone:u?(u.phone||""):"",email:u?u.email:"",notes:"",pay:"bkash",promo:"",discount:0};
 const stepsEl=$("#flowSteps"),body=$("#flowBody");
 function totals(){const f=fare(state.vehicle,state.from,state.to);const extras=Object.entries(state.extras).reduce((s,[id,q])=>s+(EXTRAS.find(e=>e.id===id).price*q),0);
  const sub=f.total+extras,disc=Math.round(sub*state.discount/100);return{km:f.km,base:f.total,extras,sub,disc,total:sub-disc,points:Math.floor((sub-disc)/100)};}
 function summary(){const t=totals(),v=veh(state.vehicle);
  $("#sumBody").innerHTML=`<div class="sum-line"><span>Route</span><b>${loc(state.from).name.split("(")[0]} → ${loc(state.to).name}</b></div>
  <div class="sum-line"><span>Vehicle</span><b>${v.name}</b></div>
  <div class="sum-line"><span>Pickup</span><b>${state.date} · ${state.time}</b></div>
  <div class="sum-line"><span>Distance</span><b>${t.km} km · ~${driveMins(t.km)} min</b></div>
  <div class="sum-line"><span>Fixed fare</span><b>${money(t.base)}</b></div>
  ${t.extras?`<div class="sum-line"><span>Extras</span><b>${money(t.extras)}</b></div>`:""}
  ${t.disc?`<div class="sum-line"><span>Promo ${state.promo} (−${state.discount}%)</span><b style="color:var(--ok)">−${money(t.disc)}</b></div>`:""}
  <div class="sum-total"><span>Total</span><b>${money(t.total)}</b></div>
  <p style="color:var(--muted);font-size:.85rem;margin-top:8px">You will earn <b>${t.points} AeroPoints</b> on this trip. Free cancellation up to 6 hours before pickup.</p>`;}
 function progress(){const labels=["Trip","Vehicle","Extras","Passenger","Payment"];stepsEl.innerHTML=labels.map((l,i)=>`<span class="${state.step===i+1?"on":state.step>i+1?"done":""}">${i+1}. ${l}</span>`).join("");}
 function nav(back,nextLabel){return `<div class="flow-nav">${back?`<button class="btn ghost" id="backBtn" type="button">← Back</button>`:`<span></span>`}<button class="btn" id="nextBtn" type="button">${nextLabel}</button></div>`;}
 function bindNav(validate){const b=$("#backBtn");if(b)b.addEventListener("click",()=>{state.step--;render();});
  $("#nextBtn").addEventListener("click",()=>{if(validate&&!validate())return;if(state.step<5){state.step++;render();window.scrollTo({top:0,behavior:"smooth"});}else confirmBooking();});}
 function render(){progress();summary();
  if(state.step===1){body.innerHTML=`<h2 style="margin-bottom:18px">Where are you travelling?</h2>
   <div class="grid2"><div class="field"><label for="fFrom">Pickup point</label><select id="fFrom">${locOptions(state.from)}</select></div>
   <div class="field"><label for="fTo">Drop-off point</label><select id="fTo">${locOptions(state.to)}</select></div></div>
   <div class="swap-row"><button class="swap-btn" id="fSwap" type="button" aria-label="Swap pickup and drop-off">⇅</button></div>
   <div class="grid2"><div class="field"><label for="fDate">Pickup date</label><input type="date" id="fDate" value="${state.date}" min="${new Date().toISOString().slice(0,10)}"></div>
   <div class="field"><label for="fTime">Pickup time</label><input type="time" id="fTime" value="${state.time}"></div></div>
   <div class="grid2"><div class="field"><label for="fPax">Passengers</label><select id="fPax">${[1,2,3,4,5,6,7,8,9,10,12,15,18].map(n=>`<option ${n===state.pax?"selected":""}>${n}</option>`).join("")}</select></div>
   <div class="field"><label for="fFlight">Flight number (optional)</label><input id="fFlight" value="${state.flight}" autocomplete="off"></div></div>
   <p style="color:var(--muted);font-size:.9rem">✈️ Add your flight number and we track it live — if the plane is late, your driver waits at no extra charge within the free waiting window.</p>${nav(false,"Choose vehicle →")}`;
   const upd=()=>{state.from=$("#fFrom").value;state.to=$("#fTo").value;state.date=$("#fDate").value;state.time=$("#fTime").value;state.pax=+$("#fPax").value;state.flight=$("#fFlight").value.trim();summary();};
   ["fFrom","fTo","fDate","fTime","fPax","fFlight"].forEach(id=>$("#"+id).addEventListener("input",upd));
   $("#fSwap").addEventListener("click",()=>{const t=state.from;state.from=state.to;state.to=t;render();});
   bindNav(()=>{upd();if(state.from===state.to){toast("Pickup and drop-off cannot be the same place");return false;}if(!state.date||!state.time){toast("Please choose pickup date and time");return false;}return true;});}
  else if(state.step===2){body.innerHTML=`<h2 style="margin-bottom:6px">Choose your vehicle</h2><p style="color:var(--muted);margin-bottom:18px">Fixed fares for ${loc(state.from).name.split("(")[0]} → ${loc(state.to).name}, tolls and parking included.</p>
   <div class="pick-grid">${VEHICLES.map(v=>{const f=fare(v.id,state.from,state.to),small=v.seats<state.pax;return `<button type="button" class="pick ${state.vehicle===v.id?"on":""}" data-veh="${v.id}" ${small?'style="opacity:.55"':""}><img src="${v.img}" alt="${v.name}"><b>${v.name}</b><span>${v.cls} · ${v.seats} seats · ${v.bags} bags · ★ ${v.rating.toFixed(1)}</span><b style="color:var(--sky);font-size:1.15rem;margin-top:6px">${money(f.total)}</b>${small?`<span style="color:var(--bad)">Too small for ${state.pax} passengers</span>`:""}</button>`;}).join("")}</div>${nav(true,"Add extras →")}`;
   $$("[data-veh]").forEach(b=>b.addEventListener("click",()=>{state.vehicle=b.dataset.veh;render();}));
   bindNav(()=>{if(veh(state.vehicle).seats<state.pax){toast(`${veh(state.vehicle).name} seats ${veh(state.vehicle).seats} — please pick a larger vehicle`);return false;}return true;});}
  else if(state.step===3){body.innerHTML=`<h2 style="margin-bottom:18px">Make the ride yours</h2>
   ${EXTRAS.map(e=>{const q=state.extras[e.id]||0;return `<div class="extra-row ${q?"on":""}" data-extra="${e.id}"><div><b>${e.name}</b><p>${e.desc}</p><b style="color:var(--sky)">${money(e.price)}</b></div>
   <div class="qty"><button type="button" data-dec="${e.id}" aria-label="Remove">−</button><b>${q}</b><button type="button" data-inc="${e.id}" aria-label="Add">+</button></div></div>`;}).join("")}
   <p style="color:var(--muted);font-size:.9rem">Extras can also be added later from your dashboard up to 3 hours before pickup.</p>${nav(true,"Passenger details →")}`;
   $$("[data-inc]").forEach(b=>b.addEventListener("click",ev=>{ev.stopPropagation();state.extras[b.dataset.inc]=Math.min(4,(state.extras[b.dataset.inc]||0)+1);render();}));
   $$("[data-dec]").forEach(b=>b.addEventListener("click",ev=>{ev.stopPropagation();const id=b.dataset.dec;state.extras[id]=Math.max(0,(state.extras[id]||0)-1);if(!state.extras[id])delete state.extras[id];render();}));
   bindNav(null);}
  else if(state.step===4){body.innerHTML=`<h2 style="margin-bottom:18px">Passenger details</h2>
   <div class="field"><label for="pName">Lead passenger name</label><input id="pName" value="${state.name}" autocomplete="name"></div>
   <div class="grid2"><div class="field"><label for="pPhone">Mobile number</label><input id="pPhone" value="${state.phone}" autocomplete="tel"></div>
   <div class="field"><label for="pEmail">Email for confirmation</label><input id="pEmail" type="email" value="${state.email}" autocomplete="email"></div></div>
   <div class="field"><label for="pNotes">Notes for your driver (optional)</label><textarea id="pNotes" rows="3">${state.notes}</textarea></div>
   <p style="color:var(--muted);font-size:.9rem">Your driver will call this number on arrival and share live location by SMS and WhatsApp.</p>${nav(true,"Payment →")}`;
   bindNav(()=>{state.name=$("#pName").value.trim();state.phone=$("#pPhone").value.trim();state.email=$("#pEmail").value.trim();state.notes=$("#pNotes").value.trim();
    if(state.name.length<3){toast("Please enter the lead passenger name");return false;}
    if(!/^[+\d][\d\s-]{7,}$/.test(state.phone)){toast("Please enter a valid mobile number");return false;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.email)){toast("Please enter a valid email address");return false;}return true;});}
  else if(state.step===5){const pays=[["bkash","bKash","Pay now from your bKash wallet"],["nagad","Nagad","Pay now from your Nagad wallet"],["card","Debit / credit card","Visa, Mastercard and local bank cards"],["cash","Cash to driver","Pay the exact fixed fare on arrival"]];
   body.innerHTML=`<h2 style="margin-bottom:18px">Payment</h2>
   <div class="pay-grid">${pays.map(([id,n,d])=>`<button type="button" class="pay-opt ${state.pay===id?"on":""}" data-pay="${id}"><b>${n}</b><span>${d}</span></button>`).join("")}</div>
   <div class="promo-row"><input id="promoInput" value="${state.promo}" aria-label="Promo code"><button class="btn sky" id="promoBtn" type="button">Apply promo</button></div>
   <p style="color:var(--muted);font-size:.9rem">New riders save 10% with <b>AEROWELCOME10</b>. FLYBD15 saves 15% on airport pickups.</p>${nav(true,"Confirm booking ✓")}`;
   $$("[data-pay]").forEach(b=>b.addEventListener("click",()=>{state.pay=b.dataset.pay;render();}));
   $("#promoBtn").addEventListener("click",()=>{const code=$("#promoInput").value.trim().toUpperCase();
    if(PROMOS[code]){state.promo=code;state.discount=PROMOS[code];toast(`Promo applied — ${state.discount}% off`);}else{state.promo="";state.discount=0;toast("That promo code is not valid");}render();});
   bindNav(null);}
 }
 function confirmBooking(){
  const t=totals(),ref="AR-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const booking={ref,from:state.from,to:state.to,vehicle:state.vehicle,date:state.date,time:state.time,pax:state.pax,flight:state.flight,
   extras:Object.entries(state.extras).map(([id,q])=>({id,q})),name:state.name,phone:state.phone,email:state.email,notes:state.notes,
   pay:state.pay,promo:state.promo,total:t.total,km:t.km,points:t.points,status:"confirmed",createdAt:new Date().toISOString(),owner:u?u.email:state.email};
  const all=store.get("bookings",[]);all.unshift(booking);store.set("bookings",all);
  if(u){const us=users(),me=us.find(x=>x.email===u.email);if(me){me.points=(me.points||0)+t.points;store.set("users",us);}}
  progress();summary();
  body.innerHTML=`<div class="confirm"><div class="big-tick">✓</div><h2>Your ride is confirmed, ${state.name.split(" ")[0]}!</h2>
  <p style="color:var(--muted);max-width:460px;margin:10px auto">Your ${veh(state.vehicle).name} will be at <b>${loc(state.from).name}</b> on <b>${state.date}</b> at <b>${state.time}</b>${state.flight?` — we are tracking flight <b>${state.flight}</b>`:""}. Driver details arrive by SMS 60 minutes before pickup.</p>
  <div class="ref-code">${ref}</div>
  <p style="color:var(--muted)">${money(t.total)} · ${state.pay==="cash"?"payable in cash to your driver":"paid by "+state.pay} · +${t.points} AeroPoints earned</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn" href="dashboard.html">View my bookings</a><a class="btn ghost" href="index.html">Back to home</a></div></div>`;
  toast("Booking confirmed — "+ref);
 }
 render();
}

/* ---------- auth ---------- */
function showBox(id,msg){const el=$(id);if(el){el.textContent=msg;el.style.display=msg?"block":"none";}}
function initSignup(){
 $("#signupForm").addEventListener("submit",async e=>{e.preventDefault();showBox("#authErr","");
  const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),phone=$("#suPhone").value.trim(),pw=$("#suPw").value,pw2=$("#suPw2").value;
  if(name.length<3)return showBox("#authErr","Please enter your full name.");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return showBox("#authErr","Please enter a valid email address.");
  if(!/^[+\d][\d\s-]{7,}$/.test(phone))return showBox("#authErr","Please enter a valid mobile number.");
  if(pw.length<8)return showBox("#authErr","Password must be at least 8 characters.");
  if(pw!==pw2)return showBox("#authErr","Passwords do not match.");
  const us=users();if(us.some(x=>x.email===email))return showBox("#authErr","An account with this email already exists — please log in.");
  const salt=Math.random().toString(36).slice(2,12);
  us.push({name,email,phone,salt,hash:await hashPw(pw,salt),points:200,joined:new Date().toISOString()});store.set("users",us);
  store.set("session",{name,email,phone});toast("Welcome to AeroRide — 200 bonus AeroPoints added!");setTimeout(()=>location.href="dashboard.html",800);});
}
function initLogin(){
 const next=new URLSearchParams(location.search).get("next")||"dashboard.html";
 $("#loginForm").addEventListener("submit",async e=>{e.preventDefault();showBox("#authErr","");
  const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
  const me=users().find(x=>x.email===email);
  if(!me||await hashPw(pw,me.salt)!==me.hash)return showBox("#authErr","Email or password is incorrect. New to AeroRide? Create an account below.");
  store.set("session",{name:me.name,email:me.email,phone:me.phone});toast("Welcome back, "+me.name.split(" ")[0]+"!");setTimeout(()=>location.href=next,700);});
}
function initForgot(){
 $("#forgotForm").addEventListener("submit",async e=>{e.preventDefault();showBox("#authErr","");showBox("#authOk","");
  const email=$("#fgEmail").value.trim().toLowerCase(),pw=$("#fgPw").value,pw2=$("#fgPw2").value;
  const us=users(),me=us.find(x=>x.email===email);
  if(!me)return showBox("#authErr","No AeroRide account uses that email. Check the spelling or create an account.");
  if(pw.length<8)return showBox("#authErr","New password must be at least 8 characters.");
  if(pw!==pw2)return showBox("#authErr","Passwords do not match.");
  me.salt=Math.random().toString(36).slice(2,12);me.hash=await hashPw(pw,me.salt);store.set("users",us);
  showBox("#authOk","Password updated. You can now log in with your new password.");toast("Password updated successfully");});
}

/* ---------- dashboard ---------- */
function initDashboard(){
 const u=currentUser();
 if(!u){$("#dashMain").innerHTML=`<div class="empty panel"><div class="big">✈️</div><h2>Log in to see your trips</h2><p>Your bookings, AeroPoints and favourite routes live here.</p><div style="display:flex;gap:12px;justify-content:center;margin-top:20px"><a class="btn" href="login.html?next=dashboard.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></div></div>`;return;}
 const me=users().find(x=>x.email===u.email)||{points:0};
 let tab="bookings";
 function myBookings(){return store.get("bookings",[]).filter(b=>b.owner===u.email||b.email===u.email);}
 function render(){
  const bs=myBookings(),active=bs.filter(b=>b.status==="confirmed"),favs=store.get("favRoutes",[]);
  const tier=(me.points||0)>=3000?"Platinum":(me.points||0)>=1500?"Gold":(me.points||0)>=500?"Silver":"Member";
  $("#dashHead").innerHTML=`<h1 style="font-size:1.9rem">Assalamu alaikum, ${u.name.split(" ")[0]} 👋</h1><p style="color:var(--muted)">AeroClub ${tier} · member since ${me.joined?new Date(me.joined).toLocaleDateString("en-GB",{month:"long",year:"numeric"}):"2026"}</p>`;
  $("#dashStats").innerHTML=`
   <div class="stat-card"><span>Upcoming rides</span><b>${active.length}</b><span>${active[0]?loc(active[0].from).name.split("(")[0]+" → "+loc(active[0].to).name+" · "+active[0].date:"Book your next airport ride"}</span></div>
   <div class="stat-card amber"><span>AeroPoints balance</span><b>${(me.points||0).toLocaleString()}</b><span>Worth ${money((me.points||0)*0.5)} off future rides</span></div>
   <div class="stat-card"><span>Completed bookings</span><b>${bs.length}</b><span>across Dhaka and beyond</span></div>
   <div class="stat-card amber"><span>Favourite routes</span><b>${favs.length}</b><span>one-tap rebooking</span></div>`;
  $$(".tabs .chip").forEach(c=>c.classList.toggle("on",c.dataset.tab===tab));
  const box=$("#dashBody");
  if(tab==="bookings"){
   box.innerHTML=bs.length?bs.map(b=>`<div class="booking-row"><div class="top"><div><b>${loc(b.from).name} → ${loc(b.to).name}</b>
    <div class="meta"><span>🎫 ${b.ref}</span><span>📅 ${b.date} · ${b.time}</span><span>🚗 ${veh(b.vehicle).name}</span><span>👥 ${b.pax} passengers</span>${b.flight?`<span>✈️ ${b.flight}</span>`:""}</div></div>
    <div style="text-align:right"><span class="status ${b.status}">${b.status}</span><div style="font-weight:800;color:var(--sky);font-size:1.15rem;margin-top:6px">${money(b.total)}</div><span style="color:var(--muted);font-size:.82rem">${b.pay} · +${b.points} points</span></div></div>
    ${b.extras&&b.extras.length?`<p style="color:var(--muted);font-size:.88rem;margin-top:8px">Extras: ${b.extras.map(x=>EXTRAS.find(e=>e.id===x.id).name+(x.q>1?" ×"+x.q:"")).join(", ")}</p>`:""}
    <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
    <a class="btn ghost small" href="booking.html?from=${b.from}&to=${b.to}&vehicle=${b.vehicle}">Book again</a>
    ${b.status==="confirmed"?`<button class="btn danger small" data-cancel="${b.ref}" type="button">Cancel booking</button>`:""}</div></div>`).join("")
    :`<div class="empty"><div class="big">🧳</div><h3>No bookings yet</h3><p>Your first airport ride is two minutes away.</p><a class="btn" href="booking.html" style="margin-top:16px">Book a transfer</a></div>`;
   $$("[data-cancel]").forEach(btn=>btn.addEventListener("click",()=>{
    if(!confirm("Cancel booking "+btn.dataset.cancel+"? A full refund goes back to your payment method."))return;
    const all=store.get("bookings",[]),bk=all.find(x=>x.ref===btn.dataset.cancel);
    if(bk){bk.status="cancelled";store.set("bookings",all);
     const us=users(),m2=us.find(x=>x.email===u.email);if(m2){m2.points=Math.max(0,(m2.points||0)-bk.points);me.points=m2.points;store.set("users",us);}}
    toast("Booking cancelled — refund on its way");render();}));
  }else if(tab==="favourites"){
   const list=ROUTES.filter(r=>favs.includes(r.id));
   box.innerHTML=list.length?list.map(routeCard).join(""):`<div class="empty"><div class="big">♥</div><h3>No favourite routes yet</h3><p>Tap the heart on any route to save it here.</p><a class="btn sky" href="routes.html" style="margin-top:16px">Browse routes</a></div>`;
   bindFavHearts(box);
  }else if(tab==="points"){
   const pts=me.points||0,next=pts>=3000?null:pts>=1500?3000:pts>=500?1500:500;
   box.innerHTML=`<div class="panel"><h3 style="margin-bottom:10px">AeroClub rewards</h3>
   <p style="color:var(--muted)">Earn 1 AeroPoint for every ৳100 you ride. Points are worth ৳0.50 each toward any future transfer, and tier members get priority cars during Eid and Hajj season rush.</p>
   <div class="spec-grid"><div class="spec"><b>${pts.toLocaleString()} points</b><span>current balance (${money(pts*0.5)} value)</span></div>
   <div class="spec"><b>${tier}</b><span>${next?`${(next-pts).toLocaleString()} points to the next tier`:"our highest tier — thank you!"}</span></div></div>
   <ul class="check-list"><li><span class="tick">✓</span><span>Silver (500 pts): free meet &amp; greet on airport pickups</span></li>
   <li><span class="tick">✓</span><span>Gold (1,500 pts): 10% off every weekend ride</span></li>
   <li><span class="tick">✓</span><span>Platinum (3,000 pts): free Royal Luxury upgrade when available</span></li></ul>
   <a class="btn" href="booking.html">Earn points on your next ride</a></div>`;
  }else{
   box.innerHTML=`<div class="panel" style="max-width:560px"><h3 style="margin-bottom:18px">Profile</h3>
   <div class="field"><label for="pfName">Full name</label><input id="pfName" value="${u.name}"></div>
   <div class="field"><label for="pfPhone">Mobile number</label><input id="pfPhone" value="${u.phone||""}"></div>
   <div class="field"><label>Email</label><input value="${u.email}" disabled></div>
   <button class="btn" id="pfSave" type="button">Save profile</button></div>`;
   $("#pfSave").addEventListener("click",()=>{
    const name=$("#pfName").value.trim(),phone=$("#pfPhone").value.trim();
    if(name.length<3){toast("Please enter your full name");return;}
    if(!/^[+\d][\d\s-]{7,}$/.test(phone)){toast("Please enter a valid mobile number");return;}
    const us=users(),m2=us.find(x=>x.email===u.email);if(m2){m2.name=name;m2.phone=phone;store.set("users",us);}
    u.name=name;u.phone=phone;store.set("session",u);toast("Profile saved");initChrome();render();});
  }
 }
 $$(".tabs .chip").forEach(c=>c.addEventListener("click",()=>{tab=c.dataset.tab;render();}));
 render();
}

/* ---------- contact / faq ---------- */
function initContact(){
 $("#contactForm").addEventListener("submit",e=>{e.preventDefault();
  const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),msg=$("#ctMsg").value.trim();
  if(name.length<3)return toast("Please enter your name");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return toast("Please enter a valid email address");
  if(msg.length<10)return toast("Please tell us a little more (at least 10 characters)");
  const list=store.get("messages",[]);list.unshift({name,email,topic:$("#ctTopic").value,msg,at:new Date().toISOString()});store.set("messages",list);
  e.target.reset();showBox("#ctOk","Thank you, "+name.split(" ")[0]+" — your message is with our Dhaka support team. We reply within 2 hours, day or night.");toast("Message sent to AeroRide support");});
}
function initFaq(){
 $$(".faq-item").forEach(item=>{item.querySelector(".faq-q").addEventListener("click",()=>{
  const open=item.classList.contains("open");$$(".faq-item").forEach(x=>x.classList.remove("open"));if(!open)item.classList.add("open");});});
 const q=$("#faqSearch");if(q)q.addEventListener("input",()=>{const t=q.value.toLowerCase();
  $$(".faq-item").forEach(item=>{item.style.display=item.textContent.toLowerCase().includes(t)?"":"none";});});
}

document.addEventListener("DOMContentLoaded",()=>{
 initChrome();
 const page=document.body.dataset.page;
 ({home:initHome,fleet:initFleet,vehicle:initVehicle,routes:initRoutes,booking:initBooking,signup:initSignup,login:initLogin,forgot:initForgot,dashboard:initDashboard,contact:initContact,faq:initFaq}[page]||function(){})();
});
