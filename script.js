const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const today=()=>new Date().toISOString().slice(0,10);
const dOff=n=>{let d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
const fmtD=d=>d?d.split('-').reverse().join('/'):'—';
const inr=n=>'₹'+Math.round(+n||0).toLocaleString('en-IN');
const num=n=>(+n||0).toLocaleString('en-IN');
const kg=n=>(+n||0).toFixed(3)+' kg';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let uid=1000; const id=()=>'id'+(++uid)+Date.now().toString(36);
function seed(){return {
 setup:{firm:'GreenNest Broilers',phone:'+91 98765 43210',address:'Namakkal, Tamil Nadu',gst:'33ABCDE1234F1Z5',accent:'#4f46e5',theme:'light'},
 accounts:[
  {id:'a1',name:'Sri Murugan Farms',type:'Supplier',phone:'9876500001',place:'Namakkal',opening:0},
  {id:'a2',name:'ABC Chicks & Broilers',type:'Supplier',phone:'9876500002',place:'Salem',opening:5000},
  {id:'a3',name:'Kumar Poultry Traders',type:'Customer',phone:'9876500003',place:'Erode',opening:0},
  {id:'a4',name:'Fresh Chicken Centre',type:'Customer',phone:'9876500004',place:'Namakkal',opening:7500},
  {id:'a5',name:'Hotel Annapoorna',type:'Customer',phone:'9876500005',place:'Rasipuram',opening:0},
  {id:'a6',name:'Raja Broiler Mart',type:'Customer',phone:'9876500006',place:'Tiruchengode',opening:0},
  {id:'a7',name:'Suresh Kumar',type:'Staff',phone:'9876500007',place:'Namakkal',opening:0,wage:700},
  {id:'a8',name:'Mani Raj',type:'Staff',phone:'9876500008',place:'Namakkal',opening:0,wage:650},
  {id:'a9',name:'Priya Devi',type:'Staff',phone:'9876500009',place:'Namakkal',opening:0,wage:600}],
 vehicles:[
  {id:'v1',no:'TN 28 AB 1234',type:'Lorry',driver:'Suresh Kumar',capacity:'3,000 kg',status:'Active'},
  {id:'v2',no:'TN 28 CD 5678',type:'Mini Truck',driver:'Mani Raj',capacity:'1,500 kg',status:'Active'},
  {id:'v3',no:'TN 34 EF 9012',type:'Lorry',driver:'External',capacity:'4,000 kg',status:'Maintenance'}],
 purchases:[
  {id:'p1',date:dOff(6),supplier:'Sri Murugan Farms',vehicle:'TN 28 AB 1234',birds:1200,weight:2280.5,rate:118,paid:200000},
  {id:'p2',date:dOff(4),supplier:'ABC Chicks & Broilers',vehicle:'TN 28 CD 5678',birds:900,weight:1710.25,rate:121,paid:150000},
  {id:'p3',date:dOff(2),supplier:'Sri Murugan Farms',vehicle:'TN 28 AB 1234',birds:1500,weight:2925.75,rate:116,paid:250000},
  {id:'p4',date:dOff(0),supplier:'ABC Chicks & Broilers',vehicle:'TN 28 CD 5678',birds:800,weight:1520.4,rate:119,paid:100000}],
 bills:[
  {id:'b1',date:dOff(5),customer:'Kumar Poultry Traders',vehicle:'TN 28 AB 1234',birds:500,weight:1000,rate:132,received:100000},
  {id:'b2',date:dOff(3),customer:'Fresh Chicken Centre',vehicle:'TN 28 CD 5678',birds:420,weight:798.6,rate:135,received:80000},
  {id:'b3',date:dOff(1),customer:'Hotel Annapoorna',vehicle:'TN 28 AB 1234',birds:650,weight:1267.5,rate:130,received:120000},
  {id:'b4',date:dOff(0),customer:'Raja Broiler Mart',vehicle:'TN 28 CD 5678',birds:380,weight:722.2,rate:136,received:50000}],
 cash:[
  {id:'c1',date:dOff(5),type:'In',party:'Kumar Poultry Traders',mode:'UPI',amount:15000,note:'Bill balance part'},
  {id:'c2',date:dOff(4),type:'Out',party:'Sri Murugan Farms',mode:'Bank',amount:30000,note:'Purchase payment'},
  {id:'c3',date:dOff(2),type:'In',party:'Fresh Chicken Centre',mode:'Cash',amount:10000,note:'Counter collection'},
  {id:'c4',date:dOff(1),type:'Out',party:'Diesel & Transport',mode:'Cash',amount:6500,note:'Vehicle fuel'},
  {id:'c5',date:dOff(0),type:'In',party:'Hotel Annapoorna',mode:'Bank',amount:20000,note:'Bill payment'}],
 attendance:[
  {id:'t1',date:dOff(1),staff:'Suresh Kumar',status:'Present',wage:700,advance:0},
  {id:'t2',date:dOff(1),staff:'Mani Raj',status:'Present',wage:650,advance:500},
  {id:'t3',date:dOff(1),staff:'Priya Devi',status:'Half Day',wage:300,advance:0},
  {id:'t4',date:dOff(0),staff:'Suresh Kumar',status:'Present',wage:700,advance:0},
  {id:'t5',date:dOff(0),staff:'Mani Raj',status:'Present',wage:650,advance:0},
  {id:'t6',date:dOff(0),staff:'Priya Devi',status:'Present',wage:600,advance:0}]
}}
let S; try{S=JSON.parse(localStorage.getItem('greennest-broilers-v1'))||seed()}catch(e){S=seed()}
const save=()=>localStorage.setItem('greennest-broilers-v1',JSON.stringify(S));
const amt=r=>Math.round((+r.weight||0)*(+r.rate||0));
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
function balance(name){const acc=S.accounts.find(a=>a.name===name);let bal=acc?+acc.opening||0:0;
 S.bills.filter(b=>b.customer===name).forEach(b=>bal+=amt(b)-(+b.received||0));
 S.purchases.filter(p=>p.supplier===name).forEach(p=>bal+=amt(p)-(+p.paid||0));
 S.cash.filter(c=>c.party===name).forEach(c=>bal-=+c.amount||0);return bal}
function ageing(name){const rows=[...S.bills.filter(b=>b.customer===name),...S.purchases.filter(p=>p.supplier===name)];
 let a={'0-7':0,'8-15':0,'16-30':0,'30+':0};rows.forEach(r=>{let due=amt(r)-(+r.received||+r.paid||0);let days=(new Date(today())-new Date(r.date))/864e5;
 a[days<=7?'0-7':days<=15?'8-15':days<=30?'16-30':'30+']+=Math.max(due,0)});return a}
const NAV=[['','dashboard','🏠','Dashboard'],['Daily Entry','purchase','🛒','Purchase'],['Daily Entry','bill','🧾','Bill'],['Daily Entry','cash','💵','Cash'],
['Accounts','statement','📒','Statement'],['Accounts','outstanding','⏳','Outstanding'],['Accounts','reports','📊','Reports'],
['Masters','ledger','👥','Account Ledger'],['Masters','vehicle','🚚','Vehicle'],['Masters','attendance','🗓️','Attendance'],['Masters','profiles','🧑‍🤝‍🧑','Profiles'],['Masters','setup','⚙️','Setup']];
const route=()=> (location.hash.replace('#/','')||'dashboard').split('?')[0];
function enterApp(){$('#login').classList.add('hidden');$('#app').classList.remove('hidden');applySetup();render()}
function applySetup(){document.documentElement.style.setProperty('--accent',S.setup.accent||'#4f46e5');document.body.classList.toggle('dark',S.setup.theme==='dark');$('#todayDate').textContent=fmtD(today())}
function toggleTheme(){S.setup.theme=S.setup.theme==='dark'?'light':'dark';save();applySetup()}
function toggleSidebar(open){$('#sidebar').classList.toggle('open',open);$('#scrim').classList.toggle('on',open)}
function toast(m){let t=$('#toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2600)}
function renderNav(){let h='',g='__';NAV.forEach(([grp,r,icon,label])=>{if(grp!==g){g=grp;if(grp)h+=`<div class="nav-group">${grp}</div>`}
 h+=`<a class="nav-item ${route()===r?'active':''}" data-route="${r}" href="#/${r}" onclick="toggleSidebar(false)">${icon} ${label}</a>`});$('#nav').innerHTML=h;
 $('#bottomNav').innerHTML=[['dashboard','🏠','Home'],['purchase','🛒','Purchase'],['bill','🧾','Bill'],['cash','💵','Cash'],['reports','📊','Reports']].map(([r,i,l])=>`<a class="${route()===r?'active':''}" href="#/${r}"><span>${i}</span>${l}</a>`).join('')}
function head(title,sub,actions=''){return `<div class="page-head"><div><h2>${title}</h2><p>${sub}</p></div><div class="spacer"></div>${actions}</div>`}
function table(headers,rows,foot=''){return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows||'<tr><td colspan="99">No records. Add your first entry.</td></tr>'}</tbody>${foot?`<tfoot><tr>${foot}</tr></tfoot>`:''}</table></div>`}
function actions(kind,idv){return `<div class="row-actions"><button onclick="editRow('${kind}','${idv}')" title="Edit">✏️</button><button onclick="delRow('${kind}','${idv}')" title="Delete">🗑️</button></div>`}
function statusPill(due,total){return due<=0?'<span class="pill ok">Paid</span>':due<total?'<span class="pill warn">Partial</span>':'<span class="pill bad">Unpaid</span>'}
function kpi(label,val,sub){return `<div class="card kpi"><small>${label}</small><b>${val}</b><span>${sub}</span></div>`}
function last7(){let out=[];for(let i=6;i>=0;i--){let d=dOff(i);out.push({d,label:fmtD(d).slice(0,5),
 pur:sum(S.purchases.filter(p=>p.date===d),amt),sale:sum(S.bills.filter(b=>b.date===d),amt)})}return out}
function drawChart(){let c=$('#chart');if(!c)return;let x=c.getContext('2d'),W=c.width=c.offsetWidth*2,H=c.height=440,data=last7(),max=Math.max(...data.flatMap(d=>[d.pur,d.sale]),1);
 x.clearRect(0,0,W,H);data.forEach((d,i)=>{let bw=W/7*.32,bx=i*W/7+W/14;
  x.fillStyle='#4f46e5';x.fillRect(bx,H-50-(d.pur/max)*(H-110),bw,(d.pur/max)*(H-110));
  x.fillStyle='#22c55e';x.fillRect(bx+bw+4,H-50-(d.sale/max)*(H-110),bw,(d.sale/max)*(H-110));
  x.fillStyle='#64748b';x.font='22px sans-serif';x.fillText(d.label,bx,H-18)});
 x.fillStyle='#4f46e5';x.fillRect(10,10,24,14);x.fillStyle='#64748b';x.fillText('Purchase',42,24);x.fillStyle='#22c55e';x.fillRect(170,10,24,14);x.fillStyle='#64748b';x.fillText('Sales',202,24)}
function pgDashboard(){
 let tp=S.purchases.filter(p=>p.date===today()),tb=S.bills.filter(b=>b.date===today());
 let recv=sum(S.accounts.filter(a=>a.type==='Customer'),a=>Math.max(balance(a.name),0));
 let pay=sum(S.accounts.filter(a=>a.type==='Supplier'),a=>Math.max(balance(a.name),0));
 let profit=sum(S.bills,amt)-sum(S.purchases,amt);
 let recent=[...S.purchases.map(p=>({d:p.date,t:'Purchase',n:p.supplier,a:amt(p)})),...S.bills.map(b=>({d:b.date,t:'Bill',n:b.customer,a:amt(b)})),...S.cash.map(c=>({d:c.date,t:'Cash '+c.type,n:c.party,a:c.amount}))].sort((a,b)=>b.d.localeCompare(a.d)).slice(0,8);
 return head('Dashboard','GreenNest Broilers · '+fmtD(today())+' · DEMO sample data',`<button class="btn primary" onclick="location.hash='#/purchase'">+ Purchase</button><button class="btn" onclick="location.hash='#/bill'">+ Bill</button>`)+
 `<div class="grid kpis">
 ${kpi('Today Purchase',kg(sum(tp,p=>+p.weight)),num(sum(tp,p=>+p.birds))+' birds · '+inr(sum(tp,amt)))}
 ${kpi('Today Sales',inr(sum(tb,amt)),num(sum(tb,b=>+b.birds))+' birds · '+kg(sum(tb,b=>+b.weight)))}
 ${kpi('Cash In / Out',inr(sum(S.cash.filter(c=>c.type==='In'),c=>+c.amount))+' / '+inr(sum(S.cash.filter(c=>c.type==='Out'),c=>+c.amount)),'All recorded entries')}
 ${kpi('Receivable',inr(recv),'Customer outstanding')}
 ${kpi('Payable',inr(pay),'Supplier outstanding')}
 ${kpi('Gross Margin (demo)',inr(profit),'Sales − Purchase value')}
 </div>
 <div class="grid cols2"><div class="card"><h3>Purchase vs Sales — last 7 days</h3><canvas id="chart" class="chart"></canvas></div>
 <div class="card"><h3>Recent activity</h3>${table(['Date','Type','Party','Amount'],recent.map(r=>`<tr><td>${fmtD(r.d)}</td><td><span class="pill info">${r.t}</span></td><td>${esc(r.n)}</td><td>${inr(r.a)}</td></tr>`).join(''))}
 <div class="toolbar" style="margin-top:12px"><button class="btn small" onclick="location.hash='#/outstanding'">Outstanding →</button><button class="btn small" onclick="location.hash='#/reports'">Reports →</button><button class="btn small" onclick="startTour()">▶ Guided tour</button></div></div></div>`}
function filterBar(kind,ph){return `<div class="toolbar"><input placeholder="🔍 ${ph}" oninput="filterTable(this)"><button class="btn primary" onclick="addRow('${kind}')">+ Add</button><button class="btn" onclick="exportCSV('${kind}')">⬇ CSV</button><button class="btn" onclick="window.print()">🖨 Print</button></div>`}
function filterTable(inp){let q=inp.value.toLowerCase();inp.closest('.card').querySelectorAll('tbody tr').forEach(tr=>tr.style.display=tr.textContent.toLowerCase().includes(q)?'':'none')}
function pgPurchase(){let rows=S.purchases.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(p=>{let due=amt(p)-p.paid;return `<tr><td>${fmtD(p.date)}</td><td>${esc(p.supplier)}</td><td>${esc(p.vehicle)}</td><td>${num(p.birds)}</td><td>${kg(p.weight)}</td><td>${inr(p.rate)}/kg</td><td>${inr(amt(p))}</td><td>${inr(p.paid)}</td><td>${inr(due)}</td><td>${statusPill(due,amt(p))}</td><td>${actions('purchases',p.id)}</td></tr>`}).join('');
 return head('Purchase','Daily broiler load purchase entry')+`<div class="card">${filterBar('purchases','Search supplier / vehicle')}${table(['Date','Supplier','Vehicle','Birds','Weight','Rate','Amount','Paid','Balance','Status',''],rows,
 `<td colspan="3">Total</td><td>${num(sum(S.purchases,p=>+p.birds))}</td><td>${kg(sum(S.purchases,p=>+p.weight))}</td><td></td><td>${inr(sum(S.purchases,amt))}</td><td>${inr(sum(S.purchases,p=>+p.paid))}</td><td>${inr(sum(S.purchases,p=>amt(p)-p.paid))}</td><td colspan="2"></td>`)}</div>`}
function pgBill(){let rows=S.bills.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(b=>{let due=amt(b)-b.received;return `<tr><td>${fmtD(b.date)}</td><td>${esc(b.customer)}</td><td>${esc(b.vehicle)}</td><td>${num(b.birds)}</td><td>${kg(b.weight)}</td><td>${inr(b.rate)}/kg</td><td>${inr(amt(b))}</td><td>${inr(b.received)}</td><td>${inr(due)}</td><td>${statusPill(due,amt(b))}</td><td>${actions('bills',b.id)}</td></tr>`}).join('');
 return head('Bill','Customer sales billing')+`<div class="card">${filterBar('bills','Search customer / vehicle')}${table(['Date','Customer','Vehicle','Birds','Weight','Rate','Amount','Received','Balance','Status',''],rows,
 `<td colspan="3">Total</td><td>${num(sum(S.bills,b=>+b.birds))}</td><td>${kg(sum(S.bills,b=>+b.weight))}</td><td></td><td>${inr(sum(S.bills,amt))}</td><td>${inr(sum(S.bills,b=>+b.received))}</td><td>${inr(sum(S.bills,b=>amt(b)-b.received))}</td><td colspan="2"></td>`)}</div>`}
function pgCash(){let rows=S.cash.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(c=>`<tr><td>${fmtD(c.date)}</td><td><span class="pill ${c.type==='In'?'ok':'bad'}">${c.type}</span></td><td>${esc(c.party)}</td><td>${esc(c.mode)}</td><td>${inr(c.amount)}</td><td>${esc(c.note)}</td><td>${actions('cash',c.id)}</td></tr>`).join('');
 let tin=sum(S.cash.filter(c=>c.type==='In'),c=>+c.amount),tout=sum(S.cash.filter(c=>c.type==='Out'),c=>+c.amount);
 return head('Cash','Cash / UPI / bank entries')+`<div class="grid kpis">${kpi('Cash In',inr(tin),'Receipts')}${kpi('Cash Out',inr(tout),'Payments & expenses')}${kpi('Net',inr(tin-tout),'In − Out')}</div><div class="card">${filterBar('cash','Search party / note')}${table(['Date','Type','Party','Mode','Amount','Note',''],rows)}</div>`}
function ledgerEntries(name){let e=[];const acc=S.accounts.find(a=>a.name===name);
 if(acc&&+acc.opening)e.push({date:'',desc:'Opening balance',debit:+acc.opening,credit:0});
 S.purchases.filter(p=>p.supplier===name).forEach(p=>{e.push({date:p.date,desc:`Purchase ${num(p.birds)} birds · ${kg(p.weight)} @ ${inr(p.rate)}`,debit:amt(p),credit:0});if(+p.paid)e.push({date:p.date,desc:'Paid at purchase',debit:0,credit:+p.paid})});
 S.bills.filter(b=>b.customer===name).forEach(b=>{e.push({date:b.date,desc:`Bill ${num(b.birds)} birds · ${kg(b.weight)} @ ${inr(b.rate)}`,debit:amt(b),credit:0});if(+b.received)e.push({date:b.date,desc:'Received at billing',debit:0,credit:+b.received})});
 S.cash.filter(c=>c.party===name).forEach(c=>e.push({date:c.date,desc:`Cash ${c.type} · ${c.mode} · ${c.note||''}`,debit:0,credit:+c.amount}));
 return e.sort((a,b)=>(a.date||'').localeCompare(b.date||''))}
let stmtParty='';
function pgStatement(){let parties=S.accounts.filter(a=>a.type!=='Staff');if(!stmtParty&&parties[0])stmtParty=parties[0].name;
 let bal=0,rows=ledgerEntries(stmtParty).map(e=>{bal+=e.debit-e.credit;return `<tr><td>${fmtD(e.date)}</td><td>${esc(e.desc)}</td><td>${e.debit?inr(e.debit):'—'}</td><td>${e.credit?inr(e.credit):'—'}</td><td><b>${inr(bal)}</b></td></tr>`}).join('');
 return head('Statement','Party ledger with running balance')+`<div class="card"><div class="toolbar"><select onchange="stmtParty=this.value;render()">${parties.map(a=>`<option ${a.name===stmtParty?'selected':''}>${esc(a.name)}</option>`).join('')}</select>
 <span class="pill info">Balance ${inr(balance(stmtParty))}</span><button class="btn" onclick="window.print()">🖨 Print statement</button><button class="btn" onclick="exportCSV('statement')">⬇ CSV</button></div>
 ${table(['Date','Description','Debit','Credit','Balance'],rows)}</div>`}
function pgOutstanding(){let rows=S.accounts.filter(a=>a.type!=='Staff').map(a=>{let b=balance(a.name),ag=ageing(a.name);
 return `<tr><td>${esc(a.name)}</td><td><span class="pill info">${a.type}</span></td><td>${esc(a.place||'')}</td><td>${inr(ag['0-7'])}</td><td>${inr(ag['8-15'])}</td><td>${inr(ag['16-30'])}</td><td>${inr(ag['30+'])}</td><td><b>${inr(b)}</b></td><td><button class="btn small" onclick="stmtParty='${esc(a.name)}';location.hash='#/statement'">Statement</button></td></tr>`}).join('');
 return head('Outstanding','Receivable & payable with ageing')+`<div class="card">${filterBar('accounts','Search party')}${table(['Party','Type','Place','0–7 days','8–15','16–30','30+','Balance',''],rows)}</div>`}
function pgReports(){let byCust={},bySup={};S.bills.forEach(b=>byCust[b.customer]=(byCust[b.customer]||0)+amt(b));S.purchases.forEach(p=>bySup[p.supplier]=(bySup[p.supplier]||0)+amt(p));
 let top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<tr><td>${esc(n)}</td><td>${inr(v)}</td></tr>`).join('');
 return head('Reports','Trading performance & summaries',`<button class="btn" onclick="window.print()">🖨 Print</button><button class="btn" onclick="exportCSV('reports')">⬇ CSV</button>`)+
 `<div class="grid kpis">${kpi('Total Purchase',inr(sum(S.purchases,amt)),kg(sum(S.purchases,p=>+p.weight)))}${kpi('Total Sales',inr(sum(S.bills,amt)),kg(sum(S.bills,b=>+b.weight)))}
 ${kpi('Avg Purchase Rate',inr(sum(S.purchases,amt)/Math.max(sum(S.purchases,p=>+p.weight),1))+'/kg','Weighted')}${kpi('Avg Sale Rate',inr(sum(S.bills,amt)/Math.max(sum(S.bills,b=>+b.weight),1))+'/kg','Weighted')}
 ${kpi('Birds Traded',num(sum(S.bills,b=>+b.birds)),'Sold birds')}${kpi('Gross Margin',inr(sum(S.bills,amt)-sum(S.purchases,amt)),'Before expenses')}</div>
 <div class="card"><h3>Purchase vs Sales — last 7 days</h3><canvas id="chart" class="chart"></canvas></div>
 <div class="grid cols2"><div class="card"><h3>Customer-wise sales</h3>${table(['Customer','Sales'],top(byCust))}</div>
 <div class="card"><h3>Supplier-wise purchase</h3>${table(['Supplier','Purchase'],top(bySup))}</div></div>`}
function pgLedger(){let rows=S.accounts.map(a=>`<tr><td>${esc(a.name)}</td><td><span class="pill info">${a.type}</span></td><td>${esc(a.phone||'')}</td><td>${esc(a.place||'')}</td><td>${inr(a.opening||0)}</td><td><b>${a.type==='Staff'?'—':inr(balance(a.name))}</b></td><td>${actions('accounts',a.id)}</td></tr>`).join('');
 return head('Account Ledger','Customers, suppliers & staff masters')+`<div class="card">${filterBar('accounts','Search name / place / phone')}${table(['Name','Type','Phone','Place','Opening','Balance',''],rows)}</div>`}
function pgVehicle(){let rows=S.vehicles.map(v=>`<tr><td><b>${esc(v.no)}</b></td><td>${esc(v.type)}</td><td>${esc(v.driver)}</td><td>${esc(v.capacity)}</td><td><span class="pill ${v.status==='Active'?'ok':'warn'}">${esc(v.status)}</span></td><td>${num(S.purchases.filter(p=>p.vehicle===v.no).length+S.bills.filter(b=>b.vehicle===v.no).length)} trips</td><td>${actions('vehicles',v.id)}</td></tr>`).join('');
 return head('Vehicle','Lorry / vehicle masters & trips')+`<div class="card">${filterBar('vehicles','Search vehicle / driver')}${table(['Vehicle No','Type','Driver','Capacity','Status','Trips',''],rows)}</div>`}
function pgAttendance(){let rows=S.attendance.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(t=>`<tr><td>${fmtD(t.date)}</td><td>${esc(t.staff)}</td><td><span class="pill ${t.status==='Present'?'ok':t.status==='Half Day'?'warn':'bad'}">${esc(t.status)}</span></td><td>${inr(t.wage)}</td><td>${inr(t.advance||0)}</td><td><b>${inr((+t.wage||0)-(+t.advance||0))}</b></td><td>${actions('attendance',t.id)}</td></tr>`).join('');
 return head('Attendance','Staff attendance & daily wages')+`<div class="grid kpis">${kpi('Present Today',S.attendance.filter(t=>t.date===today()&&t.status==='Present').length,'Staff')}${kpi('Wages Payable',inr(sum(S.attendance,t=>(+t.wage||0)-(+t.advance||0))),'After advances')}</div><div class="card">${filterBar('attendance','Search staff')}${table(['Date','Staff','Status','Wage','Advance','Net',''],rows)}</div>`}
let profMonth=today().slice(0,7);
function pgProfiles(){let staff=S.accounts.filter(a=>a.type==='Staff');
 let cards=staff.map(a=>{let rows=S.attendance.filter(t=>t.staff===a.name&&t.date.startsWith(profMonth));
  return `<div class="card"><h3>🧑 ${esc(a.name)}</h3><p class="muted">${esc(a.phone||'')} · ${esc(a.place||'')} · Wage ${inr(a.wage||0)}/day</p>
  <p>Present: <b>${rows.filter(r=>r.status==='Present').length}</b> · Half: <b>${rows.filter(r=>r.status==='Half Day').length}</b> · Net wages: <b>${inr(sum(rows,r=>(+r.wage||0)-(+r.advance||0)))}</b></p></div>`}).join('');
 let lorry=S.vehicles.map(v=>{let trips=[...S.purchases.filter(p=>p.vehicle===v.no),...S.bills.filter(b=>b.vehicle===v.no)].filter(r=>r.date.startsWith(profMonth));
  return `<div class="card"><h3>🚚 ${esc(v.no)}</h3><p class="muted">${esc(v.type)} · ${esc(v.driver)} · ${esc(v.capacity)}</p><p>Trips this month: <b>${trips.length}</b> · Weight moved: <b>${kg(sum(trips,r=>+r.weight))}</b></p></div>`}).join('');
 return head('Profiles','Staff & lorry month view')+`<div class="card"><div class="toolbar"><label>Month <input type="month" value="${profMonth}" onchange="profMonth=this.value;render()"></label></div></div><div class="grid cols2">${cards}${lorry}</div>`}
function pgSetup(){let s=S.setup;return head('Setup','Firm details, appearance & demo data')+`<div class="card"><form onsubmit="saveSetup(event)"><div class="form-grid">
 <label>Firm name<input name="firm" value="${esc(s.firm)}" required></label><label>Phone<input name="phone" value="${esc(s.phone)}"></label>
 <label>Address<input name="address" value="${esc(s.address)}"></label><label>GSTIN<input name="gst" value="${esc(s.gst)}"></label>
 <label>Accent colour<input type="color" name="accent" value="${esc(s.accent)}"></label>
 <label>Theme<select name="theme"><option value="light" ${s.theme==='light'?'selected':''}>Light</option><option value="dark" ${s.theme==='dark'?'selected':''}>Dark</option></select></label></div>
 <div class="toolbar" style="margin-top:14px"><button class="btn primary">Save setup</button><button type="button" class="btn danger" onclick="resetDemo()">Reset demo data</button></div></form></div>`}
function saveSetup(e){e.preventDefault();Object.assign(S.setup,Object.fromEntries(new FormData(e.target)));save();applySetup();toast('Setup saved ✅');render()}
function resetDemo(){if(confirm('Reset all demo data?')){S=seed();save();applySetup();render();toast('Demo data reset ✅')}}
const PAGES={dashboard:pgDashboard,purchase:pgPurchase,bill:pgBill,cash:pgCash,statement:pgStatement,outstanding:pgOutstanding,reports:pgReports,ledger:pgLedger,vehicle:pgVehicle,attendance:pgAttendance,profiles:pgProfiles,setup:pgSetup};
function render(){renderNav();$('#page').innerHTML=(PAGES[route()]||pgDashboard)();drawChart();window.scrollTo(0,0)}
window.addEventListener('hashchange',render);
const names=t=>S.accounts.filter(a=>!t||a.type===t).map(a=>a.name);
const vehs=()=>S.vehicles.map(v=>v.no);
const FORMS={
 purchases:{title:'Purchase',fields:[['date','Date','date'],['supplier','Supplier','select',()=>names('Supplier')],['vehicle','Vehicle','select',vehs],['birds','Birds','number'],['weight','Weight (kg)','number'],['rate','Rate ₹/kg','number'],['paid','Paid ₹','number']]},
 bills:{title:'Bill',fields:[['date','Date','date'],['customer','Customer','select',()=>names('Customer')],['vehicle','Vehicle','select',vehs],['birds','Birds','number'],['weight','Weight (kg)','number'],['rate','Rate ₹/kg','number'],['received','Received ₹','number']]},
 cash:{title:'Cash Entry',fields:[['date','Date','date'],['type','Type','select',()=>['In','Out']],['party','Party','text'],['mode','Mode','select',()=>['Cash','UPI','Bank','Cheque']],['amount','Amount ₹','number'],['note','Note','text']]},
 accounts:{title:'Account',fields:[['name','Name','text'],['type','Type','select',()=>['Customer','Supplier','Staff']],['phone','Phone','text'],['place','Place','text'],['opening','Opening ₹','number'],['wage','Daily wage ₹ (staff)','number']]},
 vehicles:{title:'Vehicle',fields:[['no','Vehicle No','text'],['type','Type','select',()=>['Lorry','Mini Truck','Pickup']],['driver','Driver','text'],['capacity','Capacity','text'],['status','Status','select',()=>['Active','Maintenance','Inactive']]]},
 attendance:{title:'Attendance',fields:[['date','Date','date'],['staff','Staff','select',()=>names('Staff')],['status','Status','select',()=>['Present','Half Day','Absent']],['wage','Wage ₹','number'],['advance','Advance ₹','number']]}
};
let formCtx=null;
function openModal(title,html){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden')}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function addRow(kind){openForm(kind,null)}
function editRow(kind,idv){openForm(kind,S[kind].find(r=>r.id===idv))}
function delRow(kind,idv){if(confirm('Delete this record?')){S[kind]=S[kind].filter(r=>r.id!==idv);save();render();toast('Deleted ✅')}}
function openForm(kind,row){formCtx={kind,id:row?row.id:null};let f=FORMS[kind];
 let vals=row||{date:today(),birds:'',weight:'',rate:'',paid:0,received:0,amount:'',opening:0,wage:'',advance:0};
 openModal((row?'Edit ':'Add ')+f.title,`<form onsubmit="submitForm(event)"><div class="form-grid">${f.fields.map(([k,label,type,opts])=>{
  if(type==='select'){let o=opts();return `<label>${label}<select name="${k}" required>${o.map(v=>`<option ${vals[k]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`}
  return `<label>${label}<input name="${k}" type="${type}" step="any" value="${esc(vals[k]??'')}" ${['date','birds','weight','rate','amount','name','no','party'].includes(k)?'required':''}></label>`}).join('')}</div>
  <div class="toolbar" style="margin-top:14px"><button class="btn primary">Save</button><button type="button" class="btn" onclick="closeModal()">Cancel</button></div></form>`)}
function submitForm(e){e.preventDefault();let data=Object.fromEntries(new FormData(e.target));
 ['birds','weight','rate','paid','received','amount','opening','wage','advance'].forEach(k=>{if(data[k]!==undefined)data[k]=+data[k]||0});
 if((data.weight!==undefined&&data.weight<=0)||(data.amount!==undefined&&data.amount<=0)){toast('⚠️ Enter valid quantity / amount');return}
 if(formCtx.id)Object.assign(S[formCtx.kind].find(r=>r.id===formCtx.id),data);else S[formCtx.kind].push({id:id(),...data});
 save();closeModal();render();toast('Saved ✅')}
function exportCSV(kind){let rows=[];
 if(kind==='statement')rows=ledgerEntries(stmtParty).map(e=>[fmtD(e.date),e.desc,e.debit,e.credit]);
 else if(kind==='reports')rows=[['Purchase',sum(S.purchases,amt)],['Sales',sum(S.bills,amt)],['Margin',sum(S.bills,amt)-sum(S.purchases,amt)]];
 else rows=(S[kind]||[]).map(r=>Object.values(r));
 let csv=rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='greennest-'+kind+'.csv';a.click();toast('CSV downloaded ✅')}
function openSearch(){openModal('Search',`<input id="sq" placeholder="Search pages, parties, vehicles…" oninput="searchResults(this.value)"><div id="sr" style="margin-top:10px"></div>`);
 setTimeout(()=>$('#sq').focus(),50);searchResults('')}
function searchResults(q){q=q.toLowerCase();let items=[];
 NAV.forEach(([,r,i,l])=>items.push({t:i+' '+l,s:'Page',go:`location.hash='#/${r}'`}));
 S.accounts.forEach(a=>items.push({t:a.name,s:a.type+' · '+a.place,go:`stmtParty='${esc(a.name)}';location.hash='#/statement'`}));
 S.vehicles.forEach(v=>items.push({t:v.no,s:'Vehicle · '+v.driver,go:`location.hash='#/vehicle'`}));
 $('#sr').innerHTML=items.filter(x=>(x.t+x.s).toLowerCase().includes(q)).slice(0,12).map(x=>`<button class="search-item" onclick="closeModal();${x.go}"><b>${esc(x.t)}</b><br><small class="muted">${esc(x.s)}</small></button>`).join('')||'<p class="muted">No results</p>'}
function openHelp(){openModal('Help',`<p><b>Daily flow:</b> Purchase load → Bill customer → Cash collect/pay → Outstanding check → Statement print.</p>
 <p><kbd>/</kbd> or <kbd>Ctrl+K</kbd> search · <kbd>Esc</kbd> close · 🌙 theme · ▶ Guided tour</p>
 <p class="muted">DEMO sample data, saved in this browser. Reset anytime from Setup.</p>`)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();endTour()}
 if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openSearch()}});
const TOUR=[['dashboard','Dashboard','Today purchase, sales, cash and outstanding at a glance.'],['purchase','Purchase','Record broiler loads — supplier, vehicle, birds, weight, rate.'],
['bill','Bill','Bill customers; balance and status calculate automatically.'],['cash','Cash','Collect and pay via cash, UPI or bank.'],
['outstanding','Outstanding','Ageing-wise receivable and payable.'],['statement','Statement','Party ledger with running balance, ready to print.'],
['reports','Reports','Rates, margin and customer/supplier summaries.'],['setup','Setup','Firm details, colours, theme and demo reset.']];
let tourI=0;
function startTour(){tourI=0;showTour()}
function showTour(){let [r,t,d]=TOUR[tourI];location.hash='#/'+r;setTimeout(()=>{$$('.nav-item').forEach(n=>n.classList.toggle('spot',n.dataset.route===r))},60);
 $('#tour').classList.remove('hidden');$('#tour').innerHTML=`<div class="tour-card"><div class="dots">${TOUR.map((_,i)=>i===tourI?'●':'○').join('')}</div>
 <h3>${t}</h3><p>${d}</p><div class="toolbar"><button class="btn" onclick="endTour()">Skip</button><div class="spacer"></div>
 ${tourI?'<button class="btn" onclick="tourI--;showTour()">← Back</button>':''}
 <button class="btn primary" onclick="${tourI<TOUR.length-1?'tourI++;showTour()':'endTour()'}">${tourI<TOUR.length-1?'Next →':'Finish ✓'}</button></div></div>`}
function endTour(){$('#tour').classList.add('hidden');$$('.spot').forEach(n=>n.classList.remove('spot'))}
applySetup();
