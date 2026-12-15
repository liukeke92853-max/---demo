(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='slice-stock-request-demo-v3', launchedAt=Date.now(), clockBase=Date.parse('2026-12-15T18:01:00+08:00');
const ips=[{id:'ip1',name:'鸥气满满',abbr:'鸥',color:'#ce9281'},{id:'ip2',name:'洛哥AP',abbr:'洛',color:'#aa8c7b'},{id:'ip3',name:'致知官方旗舰店',abbr:'知',color:'#a3af92'}];
const accounts={a1:{name:'露露穿搭',uid:'7261954820012345678'},a2:{name:'小林日常',uid:'7261954820012345679'},a3:{name:'小夏好物',uid:'7261954820012345680'}};
const products=[
{id:'3691234567890123456',ip:'ip1',title:'OUDOCKEE 鸥鸥【100棉】白风铃 白衬衫纯棉上衣',shop:'鸥鸥女装旗舰店',shopId:'10081001',image:'衬衫',price:'129.9',commission:13,orders:0,stock:78,sales:'1000–2500',yesterday:'0–10',specs:['白色 / S','黑色 / L','黄色 / S']},
{id:'3691234567890123457',ip:'ip1',title:'OUDOCKEE 鸥鸥【虾线】长袖打底针织衫基础百搭',shop:'鸥鸥女装旗舰店',shopId:'10081001',image:'针织衫',price:'99.9',commission:13,orders:26,stock:619,sales:'2500–5000',yesterday:'10–25',specs:['黑色 / S','黑色 / M','黑色 / L']},
{id:'3691234567890123458',ip:'ip1',title:'OUDOCKEE 鸥鸥 秋冬宽松短款外套',shop:'鸥鸥女装旗舰店',shopId:'10081001',image:'外套',price:'199.9',commission:12,orders:8,stock:0,sales:'500–1000',yesterday:'0–10',specs:['米色 / M','米色 / L']},
{id:'3691234567890123459',ip:'ip2',title:'AP｜洛哥63055AM山系宽松针织衫',shop:'AP女装旗舰店',shopId:'10082001',image:'针织衫',price:'159.0',commission:12,orders:12,stock:4,sales:'1000–2500',yesterday:'0–10',specs:['灰色 / M','灰色 / L']},
{id:'3691234567890123460',ip:'ip2',title:'AP｜洛哥63111WZ粗花呢休闲外套',shop:'AP官方旗舰店',shopId:'10082002',image:'外套',price:'219.0',commission:12,orders:22,stock:0,sales:'2500–5000',yesterday:'10–25',specs:['米白 / S','米白 / M']},
{id:'3691234567890123461',ip:'ip2',title:'AP｜洛哥51056KD【绒纹】羊毛系绳腰抽条纹针织短裤',shop:'AP官方旗舰店',shopId:'10082002',image:'短裤',price:'139.0',commission:12,orders:18,stock:6,sales:'1000–2500',yesterday:'0–10',specs:['灰色 / S','灰色 / M','灰色 / L']},
{id:'3691234567890123462',ip:'ip3',title:'致知 茶瓶儿 立体裁剪休闲短裤',shop:'致知官方旗舰店',shopId:'10083001',image:'短裤',price:'169.0',commission:14,orders:19,stock:18,sales:'1000–2500',yesterday:'0–10',specs:['卡其 / S','卡其 / M']},
{id:'3691234567890123463',ip:'ip3',title:'致知【秋日】纯棉宽松日常衬衫',shop:'致知官方旗舰店',shopId:'10083001',image:'衬衫',price:'189.0',commission:14,orders:0,stock:0,sales:'0–100',yesterday:'0',specs:['白色 / M','白色 / L']}
];

const pById=id=>products.find(p=>p.id===id), ipById=id=>ips.find(i=>i.id===id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const timeText=ms=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(ms);
const clockNow=()=>clockBase+(Date.now()-launchedAt), image=p=>`assets/${p.image}.svg`;
const typeName=t=>t==='all'?'全码':'具体规格';
// 每日订单均为模拟值，最后三天合计与展示的3日订单数保持一致。
products.forEach((p,i)=>{const a=Math.floor(p.orders*.3),b=Math.floor(p.orders*.4);p.trend=[i%4+1,i%3+2,i%5+1,i%4+3,a,b,p.orders-a-b];});
const days=['12/06','12/07','12/08','12/09','12/10','12/11','12/12'];
products.forEach(p=>{p.skus=p.specs.map((spec,i)=>({id:p.id+':sku:'+i,spec}));});
let activeSkuRefresh=null,webPage=1,activeIp='',mobileIp='ip1',account='a1',mobileOrder='latest',page=1,sort={key:'time',direction:-1},filters={},hiddenColumns=new Set(),selected=new Set(),returnFocus=null,toastTimer,drawerProduct=null,drawerReturnFocus=null;
function seed(){
 const skuStocks=Object.fromEntries(products.flatMap(p=>p.skus.map((sku,i)=>[sku.id,i===0?p.stock:0])));
 const at=clockBase-3600000;
 const requests=[
 {id:'seed-black',productId:products[0].id,ip:'ip1',account:'a1',type:'specific',skuId:products[0].skus[1].id,spec:'黑色 / L',baselineStock:0,zeroSeen:true,at,status:'pending'},
 {id:'seed-white',productId:products[0].id,ip:'ip1',account:'a2',type:'specific',skuId:products[0].skus[0].id,spec:'白色 / S',baselineStock:0,zeroSeen:true,at:at-10000,status:'restored',restoredAt:at+10000},
 {id:'seed-all',productId:products[2].id,ip:'ip1',account:'a2',type:'all',skuId:'',spec:'全部规格',baselineStock:0,zeroSeen:true,at:at-20000,status:'pending'},
 {id:'seed-restored',productId:products[3].id,ip:'ip2',account:'a1',type:'all',skuId:'',spec:'全部规格',baselineStock:0,zeroSeen:true,at:at-30000,status:'restored',restoredAt:at+10000}
 ];
 return {version:3,requests,skuStocks,stocks:Object.fromEntries(products.map(p=>[p.id,p.stock]))};
}
function load(){try{const data=JSON.parse(localStorage.getItem(KEY));if(data?.version===3&&Array.isArray(data.requests)&&data.stocks&&data.skuStocks&&typeof data.skuStocks==='object')return data;}catch{}const data=seed();localStorage.setItem(KEY,JSON.stringify(data));return data;}
let state=load();
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderAll();}
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4000);}
function avatar(ip){return `<span class="avatar" style="background:${ip.color}">${ip.abbr}</span>`;}
function pendingFor(id){return state.requests.filter(r=>r.status==='pending'&&r.productId===id&&r.ip===pById(id).ip);}
function duplicateRequest(p,who,type,skuId){return pendingFor(p.id).some(r=>r.account===who&&r.type===type&&(type==='all'||r.skuId===skuId));}
function productLocked(p,who){return Number(state.stocks[p.id])===0&&duplicateRequest(p,who,'all','');}
const statusName=status=>status==='restored'?'已新增':'未补充';
function statusSummary(p){return ['restored','pending'].map(status=>{const count=p.requests.filter(r=>r.status===status).length;return count?statusName(status)+' '+count:'';}).filter(Boolean).join('；');}
function statusTags(p){return ['restored','pending'].map(status=>{const count=p.requests.filter(r=>r.status===status).length;return count?`<span class="stock-state ${status}">${statusName(status)} ${count}</span>`:'';}).join('');}
function detectRestored(){
 for(const p of products)state.stocks[p.id]=p.skus.reduce((n,sku)=>n+Number(state.skuStocks[sku.id]??0),0);
 for(const request of state.requests){if(request.status!=='pending')continue;const stock=request.type==='all'?state.stocks[request.productId]:state.skuStocks[request.skuId];if(stock===0)request.zeroSeen=true;if(request.zeroSeen&&stock>0){request.status='restored';request.restoredAt=clockNow();}}
}
function makeRow(p,requests){const pending=requests.filter(r=>r.status==='pending'),basis=pending.length?pending:requests;const effectiveType=p.effectiveType||(basis.some(r=>r.type==='all')?'all':'specific');return {...p,effectiveType,stock:state.stocks[p.id]??p.stock,requests,requestCount:requests.length,at:Math.max(...requests.map(r=>r.at))};}
function filtered(){
 const map=new Map();
 for(const r of state.requests){
  const p=pById(r.productId);
  if(!['pending','restored'].includes(r.status)||!p||r.ip!==p.ip||!accounts[r.account])continue;
  const key=p.ip+'|'+p.id;
  if(!map.has(key))map.set(key,{p,requests:[]});
  map.get(key).requests.push(r);
 }
 const rows=[];
 for(const {p,requests} of map.values()){
  // 同商品＋IP的当前待处理申请中，只要存在全码，汇总类型统一按全码。
  const statusScoped=requests.filter(r=>!filters.status||r.status===filters.status);const pending=statusScoped.filter(r=>r.status==='pending'),basis=pending.length?pending:statusScoped;const effectiveType=basis.some(r=>r.type==='all')?'all':'specific';
  if(filters.ip&&p.ip!==filters.ip||filters.kind&&effectiveType!==filters.kind)continue;
  if(filters.q&&!(filters.type==='id'?p.id===filters.q:p.title.toLowerCase().includes(filters.q.toLowerCase()))||filters.shop&&p.shopId!==filters.shop)continue;
  if(effectiveType==='all'&&(filters.min!=null&&p.orders<filters.min||filters.max!=null&&p.orders>filters.max))continue;
  const scoped=statusScoped.filter(r=>(!filters.start||timeText(r.at).slice(0,10)>=filters.start)&&(!filters.end||timeText(r.at).slice(0,10)<=filters.end));
  if(scoped.length)rows.push(makeRow({...p,effectiveType},scoped));
 }
 return rows.sort((a,b)=>((sort.key==='time'?a.at:a[sort.key])-(sort.key==='time'?b.at:b[sort.key]))*sort.direction||a.id.localeCompare(b.id));
}
function selectedRows(){return filtered().map(p=>makeRow({...p,effectiveType:null},p.requests.filter(r=>selected.has(r.id)))).filter(p=>p.requestCount>0);}
function setView(view,updateUrl=true){if(!['both','mobile','web','admin'].includes(view))view='both';$('.demo-layout').dataset.view=view;$$('nav [data-view]').forEach(e=>{e.classList.toggle('selected',e.dataset.view===view);e.setAttribute('aria-pressed',e.dataset.view===view);});if(updateUrl){const url=new URL(location);url.searchParams.set('view',view);history.replaceState(null,'',url);}}
function renderMobile(){const ip=ipById(mobileIp);$('#mobile-avatar').textContent=ip.abbr;$('#mobile-avatar').style.background=ip.color;const q=$('#mobile-search').value.trim().toLowerCase();let list=products.filter(p=>p.ip===mobileIp&&(!q||p.title.toLowerCase().includes(q)||p.id.includes(q)));if(mobileOrder==='sales')list.sort((a,b)=>b.orders-a.orders);else if(mobileOrder==='shelf'||mobileOrder==='single')list.reverse();$('#mobile-products').innerHTML=list.length?list.map(p=>{const applied=productLocked(p,account);return `<article class="product-card" data-product="${p.id}"><div class="product-top"><div class="product-cover"><img src="${image(p)}" alt="${p.image}示意图"><span class="shelf-time">2026/12/09 13:45 上架</span></div><div class="product-main"><h3 class="product-name"><span class="tag">阶梯</span><span class="same">#包含2个同款商品</span>${esc(p.title)}</h3><div class="price-row"><span class="price">¥${p.price}</span><span class="commission">佣金${p.commission}%</span></div><div class="inventory-row"><span>库存：${state.stocks[p.id]??p.stock}</span><button class="spec-button" data-spec="${p.id}">规格</button></div><div class="sales-row"><span>总销量：${p.sales}</span><span>昨日销量：${p.yesterday}</span><svg class="sales-trend" viewBox="0 0 100 30" role="img" aria-label="销量趋势区域，静态示意"><title>原商品卡片销量趋势区域，非实时数据</title><path d="M1 28 L99 28" fill="none" stroke="currentColor" stroke-width="1"/></svg></div></div></div><div class="product-actions"><button class="request-button ${applied?'applied':''}" data-request="${p.id}">${applied?'已申请':'补库存'}${applied?'':'<span class="mark">新增</span>'}</button><button data-baseline="下载素材">下载素材</button><button data-copy="${p.id}">复制链接</button><button class="showcase-button" data-baseline="加橱窗">加橱窗</button></div></article>`;}).join(''):'<p class="helper" style="text-align:center;padding:35px 0">暂无匹配商品</p>';}

function renderWeb(){
 const ip=ipById(mobileIp);$('#web-ip').value=mobileIp;$('#web-account').value=account;$('#web-avatar').textContent=ip.abbr;$('#web-avatar').style.background=ip.color;
 const q=$('#web-search').value.trim().toLowerCase(),stock=$('#web-stock').value,start=$('#web-date-start').value,end=$('#web-date-end').value,shelf='2026-12-09';
 const rows=products.filter(p=>p.ip===mobileIp&&(!q||p.title.toLowerCase().includes(q)||p.id.includes(q))&&(!stock||(stock==='yes'?Number(state.stocks[p.id]??p.stock)>0:Number(state.stocks[p.id]??p.stock)===0))&&(!start||shelf>=start)&&(!end||shelf<=end));
 const size=Number($('#web-page-size').value),pages=Math.max(1,Math.ceil(rows.length/size));webPage=Math.min(Math.max(1,webPage),pages);
 $('#web-rows').innerHTML=rows.slice((webPage-1)*size,webPage*size).map(p=>{const applied=productLocked(p,account);return `<tr data-web-product="${p.id}"><td><div class="web-product"><img src="${image(p)}" alt="${p.image}示意图"><div><strong><span>#包含2个同款商品 </span>${esc(p.title)}</strong><small>¥ ${p.price} | ${esc(p.shop)}</small></div></div></td><td>${state.stocks[p.id]??p.stock}</td><td><button data-spec="${p.id}">查看</button></td><td>${p.commission}%</td><td>2026-12-13</td><td>${p.sales}</td><td>${p.yesterday}</td><td class="web-operations"><div><button data-baseline="添加橱窗">添加橱窗</button><button data-copy="${p.id}">复制链接</button><button data-baseline="下载素材">下载素材</button><button class="web-request ${applied?'applied':''}" data-request="${p.id}" data-surface="web">${applied?'已申请':'补库存 <em>新增</em>'}</button></div></td></tr>`;}).join('');
 $('#web-total').textContent=`共 ${rows.length} 条`;$('#web-page').textContent=`${webPage} / ${pages}`;$('#web-prev').disabled=webPage<=1;$('#web-next').disabled=webPage>=pages;$('#web-empty').hidden=rows.length>0;
}
function typeTags(p){return `<span class="type-tag ${p.effectiveType}">${typeName(p.effectiveType)}</span>`;}
function specSummary(p){return p.effectiveType==='all'?'':[...new Set(p.requests.map(r=>r.spec))].join('、');}
function trendButton(p){const max=Math.max(1,...p.trend),points=p.trend.map((n,i)=>`${5+i*19},${35-n/max*29}`).join(' ');return `<button class="trend-button" data-trend="${p.id}" aria-label="查看${esc(p.title)}的近7日订单趋势"><svg viewBox="0 0 126 40" role="img" aria-label="近7日订单趋势"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="119" cy="${35-p.trend[6]/max*29}" r="3" fill="currentColor"/></svg><span>12/06 — 12/12 ↗</span></button>`;}
function renderIpSidebar(){
 const q=$('#ip-search').value.trim().toLowerCase();
 const count=ip=>new Set(state.requests.filter(r=>(!ip||r.ip===ip)&&pById(r.productId)?.ip===r.ip).map(r=>r.ip+'|'+r.productId)).size;
 const matches=ips.filter(ip=>[ip.name,ip.handle,ip.uid].some(v=>String(v).toLowerCase().includes(q)));
 $('#ip-list').innerHTML=`<button class="ip-sidebar-all ${activeIp?'':'active'}" data-ip-filter="" aria-pressed="${!activeIp}">全部（${count('')}）</button>`+matches.map(ip=>`<button class="ip-sidebar-item ${activeIp===ip.id?'active':''}" data-ip-filter="${ip.id}" aria-pressed="${activeIp===ip.id}">${avatar(ip)}<span><strong>${esc(ip.name)}</strong><small>${esc(ip.organ)}</small><span class="ip-product-count">（${count(ip.id)}）</span></span></button>`).join('')+(matches.length?'':'<p class="ip-search-empty">未找到匹配的IP</p>');
}
function renderAdmin(){
 const rows=filtered(),size=Number($('#page-size').value),pages=Math.max(1,Math.ceil(rows.length/size));page=Math.min(Math.max(1,page),pages);
 const validIds=new Set(state.requests.map(r=>r.id));selected=new Set([...selected].filter(id=>validIds.has(id)));
 const visibleRows=rows.slice((page-1)*size,page*size);
 $('#admin-rows').innerHTML=visibleRows.map(p=>`<tr data-product="${p.id}"><td class="selection-cell"><input type="checkbox" data-select-row="${p.id}" aria-label="勾选${esc(p.title)}" ${p.requests.every(r=>selected.has(r.id))?'checked':''}></td><td data-column="product"><div class="table-product"><img src="${image(p)}" alt="${p.image}示意图"><div><strong>${esc(p.title)}</strong><small>${esc(p.shop)}</small><small>ID：${p.id}</small></div></div></td><td data-column="ip"><div class="ip-cell">${avatar(ipById(p.ip))}<div><strong>${esc(ipById(p.ip).name)}</strong></div></div></td><td data-column="kind"><div class="type-tags">${typeTags(p)}</div><small class="spec-summary">${esc(specSummary(p))}</small></td><td data-column="trend">${trendButton(p)}</td><td data-column="orders">${p.orders}</td><td data-column="stock">${p.stock}</td><td data-column="status"><div class="stock-states">${statusTags(p)}</div></td><td data-column="applications"><button class="application-count" data-applications="${p.id}" aria-label="查看${esc(p.title)}的${p.requestCount}条申请明细">${p.requestCount}<span>明细 ›</span></button></td></tr>`).join('');
 $$('[data-select-row]').forEach(el=>{const p=rows.find(r=>r.id===el.dataset.selectRow);el.indeterminate=p.requests.some(r=>selected.has(r.id))&&!p.requests.every(r=>selected.has(r.id));});
 const allIds=visibleRows.flatMap(p=>p.requests.map(r=>r.id)),n=allIds.filter(id=>selected.has(id)).length;
 $('#select-all').checked=allIds.length>0&&n===allIds.length;$('#select-all').indeterminate=n>0&&n<allIds.length;$('#select-all').disabled=!allIds.length;
 const chosen=selectedRows();$('#selection-count').textContent=chosen.length;$('#selection-toolbar').hidden=chosen.length===0;$('#list-default-tools').hidden=chosen.length>0;
 $('#export').disabled=chosen.length===0;$('#clear-selection').disabled=chosen.length===0;
 $('#empty-state').hidden=rows.length>0;$('#result-total').textContent=`共 ${rows.length} 个商品 · ${rows.reduce((n,p)=>n+p.requestCount,0)} 条申请`;
 $('#page-number').textContent=`${page} / ${pages}`;$('#prev-page').disabled=page<=1;$('#next-page').disabled=page>=pages;
 $$('[data-column]').forEach(e=>e.hidden=hiddenColumns.has(e.dataset.column));$$('[data-sort]').forEach(e=>e.querySelector('.sort-icon').textContent=e.dataset.sort===sort.key?(sort.direction===-1?'↓':'↑'):'↕');
 renderIpSidebar();
}
function renderAll(){renderMobile();renderWeb();renderAdmin();if(drawerProduct)renderRequestDrawer();if(activeSkuRefresh&&!$('#modal').hidden)activeSkuRefresh();}
function openModal(title,body,footer){activeSkuRefresh=null;$('#modal').classList.remove('sku-mode','web-sku-mode');$('.modal').classList.remove('sku-sheet','web-sku-sheet');clearTimeout(toastTimer);$('#toast').hidden=true;returnFocus=document.activeElement;$('#modal-title').textContent=title;$('#modal-body').innerHTML=body;$('#modal-footer').innerHTML=footer;$('#modal').hidden=false;document.body.style.overflow='hidden';$('.modal').focus();}
function closeModal(){activeSkuRefresh=null;$('#modal').hidden=true;document.body.style.overflow='';if(returnFocus?.isConnected)returnFocus.focus();}
const cancel='<button class="button" data-close>取消</button>';
function productSummary(p){return `<div class="modal-product"><img src="${image(p)}" alt="${p.image}示意图"><div><h3>${esc(p.title)}</h3><p>商品ID：${p.id}<br>IP：${esc(ipById(p.ip).name)} · 库存：${state.stocks[p.id]??p.stock}</p></div></div>`;}
function renderRequestDrawer(){const p=pById(drawerProduct);if(!p)return;const list=(filtered().find(row=>row.id===p.id)?.requests||[]).slice().sort((a,b)=>b.at-a.at);$('#drawer-product').innerHTML=productSummary(p)+`<p class="scope-note">本次筛选范围 · ${filters.kind?typeName(filters.kind):'全部类型'} · 申请明细</p>`;$('#drawer-total').textContent=`申请总数 ${list.length} 条（与列表同范围）`;$('#drawer-rows').innerHTML=list.map(r=>`<tr><td><div class="koc-cell"><span class="avatar koc-avatar">${esc(accounts[r.account].name.slice(0,1))}</span><div><strong>${esc(accounts[r.account].name)}</strong><small>达人UID：${accounts[r.account].uid}</small></div></div></td><td>${esc(r.spec)}</td><td><span class="stock-state ${r.status}">${statusName(r.status)}</span></td><td class="drawer-time">${timeText(r.at)}</td></tr>`).join('');$('#drawer-empty').hidden=list.length>0;}
function openRequestDrawer(id){drawerReturnFocus=document.activeElement;drawerProduct=id;renderRequestDrawer();$('#request-drawer').hidden=false;document.body.style.overflow='hidden';$('#close-drawer').focus();}
function closeRequestDrawer(){drawerProduct=null;$('#request-drawer').hidden=true;document.body.style.overflow='';if(drawerReturnFocus?.isConnected)drawerReturnFocus.focus();}
function submitStockRequest(p,submittedBy,type,spec,skuId){
 state=load();
 if(duplicateRequest(p,submittedBy,type,skuId)){renderAll();toast(type==='all'?'该商品全码已申请，请等待库存更新':'该规格已申请，请选择其他规格');return;}
 state.requests.push({id:'req-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),productId:p.id,ip:p.ip,account:submittedBy,type,spec,skuId:skuId||'',baselineStock:type==='all'?state.stocks[p.id]:state.skuStocks[skuId],zeroSeen:(type==='all'?state.stocks[p.id]:state.skuStocks[skuId])===0,at:clockNow(),status:'pending'});
 try{save();if(!$('#modal').hidden)closeModal();toast('已提交反馈，运营将统一处理后群内同步');}catch{state=load();const button=$('#submit-request');if(button)button.disabled=false;toast('本地保存失败，请重试');}
}
function openStockSpecs(p,submittedBy,surface){
 // 直接从本商品已有的模拟SKU组合生成选项，不制造其他商品的规格。
 const variants=p.skus.map(sku=>{const parts=sku.spec.split(' / ');return {...sku,color:parts[0],size:parts.slice(1).join(' / ')};});
 const colors=[...new Set(variants.map(v=>v.color))],sizes=[...new Set(variants.map(v=>v.size))];
 const first=variants.find(v=>!duplicateRequest(p,submittedBy,'specific',v.id))||variants[0];let color=first?.color||'',size=first?.size||'';
 openModal('补充库存',`<div class="sku-product"><img src="${image(p)}" alt="${p.image}示意图"><div><h3>${esc(p.title)}</h3><p><b>¥${p.price}</b><span id="sku-total-stock">库存：${state.stocks[p.id]??p.stock}</span></p></div></div><section class="sku-options"><h3>颜色分类</h3><div id="sku-colors" class="sku-chips"></div></section><section class="sku-options"><h3>尺码大小</h3><div id="sku-sizes" class="sku-chips"></div></section>`, '<button class="button primary" id="submit-request">确定</button>');
 $('#modal').classList.add('sku-mode');$('.modal').classList.add('sku-sheet');if(surface==='web'){$('#modal').classList.add('web-sku-mode');$('.modal').classList.add('web-sku-sheet');}
 function renderChoices(){
  $('#sku-total-stock').textContent='库存：'+state.stocks[p.id];
  $('#sku-colors').innerHTML=colors.map((value,i)=>`<button type="button" data-color="${i}" class="${value===color?'selected':''}" aria-pressed="${value===color}">${esc(value)}</button>`).join('');
  $('#sku-sizes').innerHTML=sizes.map((value,i)=>{const variant=variants.find(v=>v.color===color&&v.size===value),applied=variant&&duplicateRequest(p,submittedBy,'specific',variant.id);return `<button type="button" data-size="${i}" class="${value===size?'selected':''}" aria-pressed="${value===size}" ${!variant||applied?'disabled':''}>${esc(value)}${applied?'<small>已申请</small>':''}</button>`;}).join('');
  const variant=variants.find(v=>v.color===color&&v.size===size);$('#submit-request').disabled=!variant||duplicateRequest(p,submittedBy,'specific',variant.id);
 }
 $('#sku-colors').onclick=e=>{const button=e.target.closest('[data-color]');if(!button)return;color=colors[Number(button.dataset.color)];if(!variants.some(v=>v.color===color&&v.size===size))size=variants.find(v=>v.color===color)?.size||'';renderChoices();};
 $('#sku-sizes').onclick=e=>{const button=e.target.closest('[data-size]');if(!button||button.disabled)return;size=sizes[Number(button.dataset.size)];renderChoices();};
 $('#submit-request').onclick=()=>{const variant=variants.find(v=>v.color===color&&v.size===size);if(!variant)return;$('#submit-request').disabled=true;submitStockRequest(p,submittedBy,'specific',variant.spec,variant.id);};
 activeSkuRefresh=renderChoices;renderChoices();
}
function request(id,surface){
 state=load();const p=pById(id);
 if(Number(state.stocks[id]??p.stock)===0){submitStockRequest(p,account,'all','全部规格','');return;}
 openStockSpecs(p,account,surface);
}
function query(){const minRaw=$('#order-min').value.trim(),maxRaw=$('#order-max').value.trim(),min=minRaw===''?null:Number(minRaw),max=maxRaw===''?null:Number(maxRaw);let error='';if([min,max].some(n=>n!==null&&(!Number.isSafeInteger(n)||n<0)))error='3日订单数请输入大于或等于0的整数';else if(min!==null&&max!==null&&min>max)error='最小订单数不能大于最大订单数';else if($('#date-start').value&&$('#date-end').value&&$('#date-start').value>$('#date-end').value)error='申请开始日期不能晚于结束日期';$('#filter-error').hidden=!error;$('#filter-error').textContent=error;if(error)return false;filters={min,max,start:$('#date-start').value,end:$('#date-end').value,type:$('#query-type').value,q:$('#product-query').value.trim(),shop:$('#shop-query').value.trim(),ip:activeIp,kind:$('#request-kind').value,status:$('#stock-status').value};selected.clear();page=1;renderAdmin();return true;}
function workbookBytes(items,ip){const values=[['商品名称','商品ID','店铺','申请类型','规格','IP信息','3日订单数','库存','库存新增状态','申请总数'],...items.map(p=>[p.title,p.id,p.shop,typeName(p.effectiveType),p.effectiveType==='all'?'全部规格':specSummary(p).split('、').join('\n'),ip.name,p.orders,p.stock,statusSummary(p),p.requestCount])];const ws=XLSX.utils.aoa_to_sheet(values);ws['!cols']=[{wch:48},{wch:23},{wch:25},{wch:20},{wch:28},{wch:22},{wch:14},{wch:12},{wch:24},{wch:14}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'补库存申请');return new Uint8Array(XLSX.write(wb,{bookType:'xlsx',type:'array'}));}
function download(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
// 使用标准ZIP存储格式打包独立Excel，文件名为UTF-8，所有文件均由本页生成。
function zipFiles(files){
 const encoder=new TextEncoder(),chunks=[],central=[];let offset=0;
 function header(size){const bytes=new Uint8Array(size);return [bytes,new DataView(bytes.buffer)];}
 function crc32(bytes){let crc=0xffffffff;for(const b of bytes){crc^=b;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
 for(const file of files){const name=encoder.encode(file.name),data=file.data,crc=crc32(data);const [local,v]=header(30);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,0x5d8c,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);chunks.push(local,name,data);const [entry,c]=header(46);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,0x5d8c,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);central.push(entry,name);offset+=local.length+name.length+data.length;}
 const centralSize=central.reduce((n,b)=>n+b.length,0),[end,e]=header(22);e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true);return new Blob([...chunks,...central,end],{type:'application/zip'});
}
function exportDialog(){
 const rows=selectedRows(),count=rows.reduce((n,p)=>n+p.requestCount,0);if(!count){toast('请先勾选要导出的申请');return;}const ipCount=new Set(rows.map(p=>p.ip)).size;
 openModal('导出勾选申请',`<div class="export-summary">已选 ${rows.length} 个商品 · ${count} 条申请 · ${ipCount} 个IP</div><p class="handle-explain">每个IP生成一个独立Excel，统一打包为ZIP。</p><p class="helper">表格包含商品名称、商品ID、店铺、申请类型、规格、IP信息、3日订单数、库存、申请总数。仅导出已勾选的申请，不受分页和隐藏列影响；库存新增状态随检测自动更新，无需结果确认。</p>`,cancel+'<button id="confirm-export" class="button primary">下载ZIP</button>');
 $('#confirm-export').onclick=()=>{try{const files=ips.map(ip=>({ip,items:rows.filter(p=>p.ip===ip.id)})).filter(g=>g.items.length).map(g=>({name:`${g.ip.name}_补库存申请.xlsx`,data:workbookBytes(g.items,g.ip)}));download(zipFiles(files),`补库存申请_${timeText(clockNow()).replace(/[: ]/g,'-')}.zip`);closeModal();toast(`已打包 ${ipCount} 份IP表格，申请记录继续保留`);}catch{toast('导出失败，请重试');}};
}
function openTrend(id){const p=pById(id);openModal('近7日订单趋势',productSummary(p)+`<p class="scope-note">按商品＋IP统计 · 模拟数据 · 最近3天合计 ${p.orders} 单</p><div class="daily-bars">${p.trend.map((n,i)=>`<div><b>${n}</b><i style="height:${8+n/Math.max(1,...p.trend)*90}px"></i><span>${days[i]}</span></div>`).join('')}</div>`,'<button class="button primary" data-close>关闭</button>');}
$('#mobile-ip').innerHTML=ips.map(ip=>`<option value="${ip.id}">${ip.name}</option>`).join('');$('#web-ip').innerHTML=$('#mobile-ip').innerHTML;
ips.forEach((ip,i)=>Object.assign(ip,{handle:['ouqi_demo','luoge_demo','zhizhi_demo'][i],uid:'700000000000000000'+(i+1),organ:'演示合作机构'}));
$('#ip-search').oninput=renderIpSidebar;
$('#toggle-ip-sidebar').onclick=()=>{const collapsed=$('.ip-sidebar').classList.toggle('collapsed');$('#toggle-ip-sidebar').textContent=collapsed?'»':'«';$('#toggle-ip-sidebar').setAttribute('aria-expanded',String(!collapsed));$('#toggle-ip-sidebar').setAttribute('aria-label',collapsed?'展开IP快捷筛选栏':'收起IP快捷筛选栏');};
$('#rules-content').innerHTML='<div class="rules-grid">'+window.STOCK_RULES.map(section=>`<article><h3>${esc(section.title)}</h3><ul>${section.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></article>`).join('')+'</div><p class="helper">演示时间从2026年12月15日18:01开始计时；申请、订单、库存与衣物图片均为模拟数据。</p>';
$$('nav [data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));setView(new URL(location).searchParams.get('view')||'both',false);
$('#mobile-ip').onchange=e=>{mobileIp=e.target.value;$('#mobile-search').value='';webPage=1;renderAll();};$('#mobile-account').onchange=e=>{account=e.target.value;renderAll();};$('#mobile-search').oninput=renderMobile;
$$('[data-order]').forEach(b=>b.onclick=()=>{mobileOrder=b.dataset.order;$$('[data-order]').forEach(e=>e.classList.toggle('active',e===b));renderMobile();});
$('#web-ip').onchange=e=>{mobileIp=e.target.value;$('#mobile-ip').value=mobileIp;webPage=1;renderAll();};$('#web-account').onchange=e=>{account=e.target.value;$('#mobile-account').value=account;renderAll();};
$('#web-filter-form').onsubmit=e=>{e.preventDefault();webPage=1;renderWeb();};$('#web-search').oninput=()=>{webPage=1;renderWeb();};['#web-stock','#web-date-start','#web-date-end','#web-session'].forEach(id=>$(id).onchange=()=>{webPage=1;renderWeb();});
$('#web-reset').onclick=()=>{$('#web-filter-form').reset();webPage=1;renderWeb();};$('#web-prev').onclick=()=>{webPage--;renderWeb();};$('#web-next').onclick=()=>{webPage++;renderWeb();};$('#web-page-size').onchange=()=>{webPage=1;renderWeb();};
$('#filter-form').noValidate=true;$('#filter-form').onsubmit=e=>{e.preventDefault();query();};
$('#query-type').onchange=()=>$('#product-query').placeholder=$('#query-type').value==='id'?'请输入商品ID':'请输入商品名称';
$('#reset-filters').onclick=()=>{$('#filter-form').reset();$('#product-query').placeholder='请输入商品ID';filters={};activeIp='';$('#ip-search').value='';selected.clear();page=1;$('#filter-error').hidden=true;renderAdmin();};
$$('[data-sort]').forEach(b=>b.onclick=()=>{sort={key:b.dataset.sort,direction:sort.key===b.dataset.sort?-sort.direction:-1};page=1;renderAdmin();});
$('#prev-page').onclick=()=>{page--;renderAdmin();};$('#next-page').onclick=()=>{page++;renderAdmin();};$('#page-size').onchange=()=>{page=1;renderAdmin();};
$('#select-all').onchange=e=>{const size=Number($('#page-size').value);for(const p of filtered().slice((page-1)*size,page*size))for(const r of p.requests)e.target.checked?selected.add(r.id):selected.delete(r.id);renderAdmin();};
$('#clear-selection').onclick=()=>{selected.clear();renderAdmin();};
$('#refresh-stock').onclick=()=>{state=load();detectRestored();save();toast('已同步模拟库存并自动更新补充状态');};
$('#export').onclick=exportDialog;
$('#custom-columns').onclick=()=>{const columns=[['product','商品信息'],['ip','IP信息'],['kind','申请类型'],['trend','近7日订单趋势'],['orders','3日订单数'],['stock','库存'],['status','库存新增状态'],['applications','申请总数']];openModal('自定义列',columns.map(([key,label])=>`<label class="check-row"><input type="checkbox" value="${key}" ${hiddenColumns.has(key)?'':'checked'}>${label}</label>`).join('')+'<p class="helper">仅调整列表显示，导出字段保持完整。</p>',cancel+'<button id="save-columns" class="button primary">确定</button>');$('#save-columns').onclick=()=>{const boxes=$$('#modal-body input');if(boxes.every(c=>!c.checked)){toast('请至少保留一列');return;}hiddenColumns=new Set(boxes.filter(c=>!c.checked).map(c=>c.value));renderAdmin();closeModal();};};
function resetDemo(empty){openModal(empty?'清空模拟申请':'恢复初始示例',`<p class="handle-explain">${empty?'清空本需求的全部模拟申请，从空列表验证提交。':'恢复3个商品、4条申请，包含黑色L码未补充、白色S码已新增及全码申请。'}仅影响当前浏览器本需求的数据。</p>`,cancel+'<button class="button primary" id="confirm-reset">确定</button>');$('#confirm-reset').onclick=()=>{state=seed();if(empty)state.requests=[];$('#web-filter-form').reset();webPage=1;filters={};activeIp='';$('#ip-search').value='';selected.clear();$('#filter-form').reset();$('#filter-error').hidden=true;$('#mobile-search').value='';hiddenColumns.clear();sort={key:'time',direction:-1};$('#page-size').value='20';$('#product-query').placeholder='请输入商品ID';page=1;save();closeModal();toast(empty?'模拟申请已清空，可从小程序发起':'已恢复示例数据');};}
$('#simulate-stock').onclick=()=>{
 state=load();openModal('模拟上游库存变化',`<p class="helper">仅用于演示自动检测，生产业务无需人工执行本操作。</p><label class="check-row">商品 <select id="sim-product">${products.map(p=>`<option value="${p.id}">${esc(p.title)}</option>`).join('')}</select></label><label class="check-row">规格 <select id="sim-sku"></select></label><label class="check-row">库存 <input id="sim-value" type="number" min="0" step="1"></label>`,cancel+'<button id="confirm-sim" class="button primary">模拟变更并自动检测</button>');
 const render=()=>{const p=pById($('#sim-product').value);$('#sim-sku').innerHTML=p.skus.map(sku=>`<option value="${sku.id}">${esc(sku.spec)}</option>`).join('');$('#sim-value').value=state.skuStocks[$('#sim-sku').value];};$('#sim-product').onchange=render;$('#sim-sku').onchange=()=>$('#sim-value').value=state.skuStocks[$('#sim-sku').value];render();
 $('#confirm-sim').onclick=()=>{const stock=Number($('#sim-value').value);if($('#sim-value').value===''||!Number.isSafeInteger(stock)||stock<0){toast('请输入非负整数库存');return;}state=load();state.skuStocks[$('#sim-sku').value]=stock;detectRestored();save();closeModal();toast('已模拟库存变化，补充状态和按钮已自动更新');};
};
$('#reset-demo').onclick=()=>resetDemo(false);$('#clear-demo').onclick=()=>resetDemo(true);
$('#close-drawer').onclick=closeRequestDrawer;$('#close-drawer-bottom').onclick=closeRequestDrawer;$('#request-drawer').onclick=e=>{if(e.target===$('#request-drawer'))closeRequestDrawer();};
$('#close-modal').onclick=closeModal;$('#modal').onclick=e=>{if(e.target===$('#modal')||e.target.closest('[data-close]'))closeModal();};
document.addEventListener('change',e=>{const el=e.target.closest('[data-select-row]');if(!el)return;const row=filtered().find(p=>p.id===el.dataset.selectRow);if(row)for(const r of row.requests)el.checked?selected.add(r.id):selected.delete(r.id);renderAdmin();});
document.addEventListener('click',async e=>{
 const req=e.target.closest('[data-request]'),detail=e.target.closest('[data-applications]'),spec=e.target.closest('[data-spec]'),copy=e.target.closest('[data-copy]'),baseline=e.target.closest('[data-baseline]'),ip=e.target.closest('[data-ip-filter]'),trend=e.target.closest('[data-trend]');
 if(req)request(req.dataset.request,req.dataset.surface);if(detail)openRequestDrawer(detail.dataset.applications);if(trend)openTrend(trend.dataset.trend);
 if(ip){const previous=activeIp;activeIp=ip.dataset.ipFilter;if(!query())activeIp=previous;}
 if(spec){const p=pById(spec.dataset.spec);openModal('商品规格',productSummary(p)+'<p class="handle-explain">'+p.specs.map(esc).join('<br>')+'</p><p class="helper">规格为模拟示意，总库存不表示每个规格均有库存。</p>','<button class="button primary" data-close>关闭</button>');}
 if(copy){const url=`https://haohuo.jinritemai.com/views/product/item2?id=${copy.dataset.copy}`;try{await navigator.clipboard.writeText(url);toast('商品链接已复制（模拟商品）');}catch{openModal('复制商品链接',`<input readonly value="${url}" aria-label="商品链接"><p class="helper">请手动复制以上模拟商品链接。</p>`,'<button class="button" data-close>关闭</button>');}}
 if(baseline)toast(`${baseline.dataset.baseline}为原页面基线入口，本演示不调用真实业务`);
});
document.addEventListener('keydown',e=>{
 const drawer=!$('#request-drawer').hidden,modal=!$('#modal').hidden;if(!drawer&&!modal)return;
 if(e.key==='Escape'){drawer?closeRequestDrawer():closeModal();return;}
 if(e.key==='Tab'){const scope=drawer?'.request-drawer':'.modal',targets=$$(`${scope} button,${scope} input,${scope} select,${scope} a`).filter(el=>!el.disabled&&el.getClientRects().length),first=targets[0],last=targets.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===$('.modal'))){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}
});
window.addEventListener('storage',e=>{if(e.key!==KEY)return;state=load();renderAll();$('#sync-state').textContent='已同步另一端的申请';});
renderAll();
})();
