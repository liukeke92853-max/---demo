'use strict';
// 独立模拟数据；内部键仅用于关联与同时间排序，不向业务端展示。
const IPS = [
 {id:'a',name:'大码胖佳佳',uid:'800000000000000001',color:'#ebf0fc',ink:'#637aa7'},
 {id:'b',name:'晨妍',uid:'800000000000000002',color:'#f8eced',ink:'#ad7b84'},
 {id:'c',name:'朴夫人',uid:'800000000000000003',color:'#f0ecf9',ink:'#8973b2'},
 {id:'d',name:'老琴私服',uid:'800000000000000004',color:'#ecf3ec',ink:'#6e9575'},
 {id:'e',name:'杭曼Hamon Taille',uid:'800000000000000005',color:'#faf0e6',ink:'#ad8c66'},
 {id:'f',name:'玖了个玖',uid:'800000000000000006',color:'#edf2fa',ink:'#6e91ac'},
 {id:'g',name:'潘依绣',uid:'800000000000000007',color:'#f2edf8',ink:'#9b7fae'},
 {id:'h',name:'我是摩羯',uid:'800000000000000008',color:'#f8eee8',ink:'#ac8a6c'},
 {id:'i',name:'新合作IP',uid:'800000000000000009',color:'#eaf4f2',ink:'#6c9b91'},
 {id:'j',name:'炽火火',uid:'800000000000000010',color:'#f8eded',ink:'#b78383'},
 {id:'k',name:'一同',uid:'800000000000000011',color:'#f0f1f9',ink:'#8188ac'}
];
const RAW=[];
const TARGET_REASON='仅指定作者';
function isTargetFailure(r){return r.status==='失败'&&typeof r.reason==='string'&&r.reason.includes(TARGET_REASON)}
function isIncludedGroup(g){return g.raw.every(r=>r.status==='失败')&&isTargetFailure(g.latest)}
// 导出记录按统计日期及组合独立保存，不依附最后一条失败记录。
const EXPORTS=new Map();
const EXPORT_STORAGE='商品添加失败记录优化-模拟导出记录-V1.2';
function exportKey(day,ip,uid,pid){return JSON.stringify([day,ip,uid,pid])}

function add(ip,uid,pid,time,hasExport=false,name='小林穿搭',product='简约针织开衫',reason='当前商品仅指定作者可带货，请更换其他商品进行推广',status='失败'){
 RAW.push({key:RAW.length+1,ip,uid,pid,time,name,product,status,shop:IPS.find(x=>x.id===ip).name+'官方店',reason});
 if(hasExport){const key=exportKey(time.slice(0,10),ip,uid,pid);const at=time.slice(0,17)+String(Number(time.slice(17))+5).padStart(2,'0');if(!EXPORTS.has(key)||EXPORTS.get(key)<at)EXPORTS.set(key,at)}
}
const U='4478776135917464',P='3695200000000000001';
add('a',U,P,'2026-12-01 00:00:00',true,'佳佳穿搭日记');
add('a',U,P,'2026-12-02 10:15:00',true,'佳佳穿搭日记');
add('a',U,P,'2026-12-03 11:38:48',false,'佳佳穿搭日记');
add('a',U,P,'2026-12-04 00:00:00',false,'佳佳穿搭日记');
add('a','4478776135917465',P,'2026-12-02 09:30:00',true,'小陈日常穿搭');
add('a',U,'3695200000000000002','2026-12-03 23:59:59',false,'佳佳穿搭日记','秋冬直筒牛仔裤');
add('b',U,P,'2026-12-02 12:00:00',false,'佳佳穿搭日记');
// 全失败、先失败后成功、先成功后失败、跨日成功等独立场景。
add('a',U,P,'2026-12-03 09:00:00',true,'佳佳穿搭日记');
add('a',U,P,'2026-12-03 10:00:00',true,'佳佳穿搭日记');
add('a',U,P,'2026-12-02 18:00:00',false,'佳佳穿搭日记','简约针织开衫','','成功');
add('a','4478776135999001','3695900000000000001','2026-12-03 09:00:00',false,'晓晓穿搭');
add('a','4478776135999001','3695900000000000001','2026-12-03 10:00:00',false,'晓晓穿搭','简约针织开衫','','成功');
add('a','4478776135999002','3695900000000000002','2026-12-03 09:00:00',false,'橙子日记','简约针织开衫','','成功');
add('a','4478776135999002','3695900000000000002','2026-12-03 10:00:00',false,'橙子日记');
add('a','4478776135999003','3695900000000000003','2026-12-03 13:00:00',false,'茉莉衣橱','简约针织开衫','','成功');
add('a','4478776135999004','3695900000000000004','2026-12-03 00:00:00',false,'初初穿搭');
add('a','4478776135999004','3695900000000000004','2026-12-02 23:59:59',false,'初初穿搭','简约针织开衫','','成功');
add('a','4478776135999004','3695900000000000004','2026-12-04 00:00:00',false,'初初穿搭','简约针织开衫','','成功');
add('a','4478776135917465',P,'2026-12-03 09:30:00',true,'小陈日常穿搭');
add('b',U,P,'2026-12-03 12:00:00',false,'佳佳穿搭日记');
const counts=[18,9,106,4,3,6,3,2,5,2,4];
const products=['羊毛混纺圆领毛衣','高腰垂感西装裤','宽松连帽卫衣','秋冬加绒衬衫','轻暖短款外套','百搭纯色打底衫'];
IPS.forEach((ip,i)=>{
 for(let j=0;j<counts[i];j++){
  const uid=String(4478776135900000n+BigInt(i*100+(i===2?1:j%5)));
  const pid=String(3695300000000000000n+BigInt(i*1000+j));
  const time=`2026-12-0${i===2||j===counts[i]-1?3:j%3+1} ${String(9+j%10).padStart(2,'0')}:${String(j%60).padStart(2,'0')}:20`;
  add(ip.id,uid,pid,time,j%4===0,i===2?'小雅穿搭':['小夏的衣橱','晴天穿搭','小满日记','阿宁','小鹿分享'][j%5],products[j%6]);
  if(j%4===0)add(ip.id,uid,pid,time.replace(':20',':35'),false,RAW[RAW.length-1].name,products[j%6]);
 }
});
// 不同失败原因及先后顺序，用于验证只保留最新指定作者失败。
add('a','4478776135999010','3695900000000000010','2026-12-03 12:01:00',false,'橱窗已满账号','简约针织开衫','橱窗商品数量已达上限，请清理后重试');
add('a','4478776135999011','3695900000000000011','2026-12-03 12:02:00',false,'资质不符账号','简约针织开衫','商家已开启需要佣金发票，仅限有开具发票能力的作者');
add('a','4478776135999012','3695900000000000012','2026-12-03 09:00:00',false,'先指定后满');
add('a','4478776135999012','3695900000000000012','2026-12-03 12:03:00',false,'先指定后满','简约针织开衫','橱窗商品数量已达上限，请清理后重试');
add('a','4478776135999013','3695900000000000013','2026-12-03 09:00:00',false,'先满后指定','简约针织开衫','橱窗商品数量已达上限，请清理后重试');
add('a','4478776135999013','3695900000000000013','2026-12-03 12:04:00',false,'先满后指定');
add('a','4478776135999014','3695900000000000014','2026-12-03 12:05:00',false,'仅指定同义返回','简约针织开衫','该商品仅指定作者可推广');
add('a','4478776135999015','3695900000000000015','2026-12-03 12:06:00',false,'未知失败账号','简约针织开衫','');
// 商品资料为独立模拟元数据，按IP＋商品保存；缺失时间不猜测。
const LISTED_AT=new Map();
for(const row of RAW){const key=JSON.stringify([row.ip,row.pid]);if(!LISTED_AT.has(key)){
 const n=Number((BigInt(row.pid)+BigInt(row.pid)/10n)%5n);LISTED_AT.set(key,['2026-08-01 10:00:00','2026-10-01 10:00:00','2026-11-01 00:00:00','2026-12-01 23:59:59',''][n]);
}}
function listedAt(row){return LISTED_AT.get(JSON.stringify([row.ip,row.pid]))||''}
let drawerFilters={start:'',end:''};
const drawerSelected=new Set();
const summarySelected=new Set();
function detailKey(row){return JSON.stringify([applied.day,row.ip,row.uid,row.pid])}
function drawerRows(){const g=groups().find(x=>x.id===activeIp);return (g?.list||[]).filter(x=>{const t=listedAt(x.latest);return (!drawerFilters.start&&!drawerFilters.end)||!!t&&(!drawerFilters.start||t>=drawerFilters.start+' 00:00:00')&&(!drawerFilters.end||t<=drawerFilters.end+' 23:59:59')})}
function resetDrawer(){drawerFilters={start:'',end:''};drawerSelected.clear();detailPage=1;$('#listed-start').value='';$('#listed-end').value='';$('#drawer-filter-error').textContent=''}
try{const saved=JSON.parse(localStorage.getItem(EXPORT_STORAGE)||'[]');if(Array.isArray(saved))for(const entry of saved){if(Array.isArray(entry)&&entry.length===2&&typeof entry[0]==='string'&&/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(entry[1]))EXPORTS.set(entry[0],entry[1])}}catch{/* 存储不可用时，当前会话仍可演示导出。 */}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
// 单日查询；原型默认12月3日，生产默认日期仍待确认。
const DEMO_DAY='2026-12-03';
let applied={day:DEMO_DAY,ip:'',koc:''};
let summaryPage=1,detailPage=1,activeIp=null,returnFocus=null,toastTimer;
const PAGE=10;
function selectRaw(q=applied){
 const ipq=q.ip.toLocaleLowerCase(),kq=q.koc.toLocaleLowerCase();
 const matchedUids=kq?new Set(RAW.filter(r=>r.name.toLocaleLowerCase().includes(kq)||r.uid.includes(kq)).map(r=>r.uid)):null;
 return RAW.filter(r=>{
  const ip=IPS.find(x=>x.id===r.ip);
  return r.time>=q.day+' 00:00:00'&&r.time<=q.day+' 23:59:59'&&(!ipq||ip.name.toLocaleLowerCase().includes(ipq)||ip.uid.includes(ipq))&&(!matchedUids||matchedUids.has(r.uid));
 });
}
function groupOperations(records){
 const m=new Map();
 for(const r of records){
  const key=JSON.stringify([r.ip,r.uid,r.pid]);
  if(!m.has(key))m.set(key,{latest:r,raw:[]});
  const g=m.get(key);g.raw.push(r);
  if(r.time>g.latest.time||(r.time===g.latest.time&&r.key>g.latest.key))g.latest=r;
 }
 return [...m.values()].sort((a,b)=>b.latest.time.localeCompare(a.latest.time)||b.latest.key-a.latest.key);
}
function groups(){
 const rows=selectRaw();
 return IPS.map(ip=>{
  const operations=rows.filter(r=>r.ip===ip.id),dayGroups=groupOperations(operations),list=dayGroups.filter(isIncludedGroup),raw=list.flatMap(g=>g.raw);
  const combinations=dayGroups.length,excluded=dayGroups.filter(g=>g.raw.some(r=>r.status==='成功')).length;
  const otherExcluded=dayGroups.filter(g=>g.raw.every(r=>r.status==='失败')&&!isTargetFailure(g.latest)).length;
  return {...ip,operations,raw,list,combinations,excluded,otherExcluded,accounts:new Set(list.map(g=>g.latest.uid)).size,last:list[0]?.latest.time};
 }).filter(x=>x.list.length).sort((a,b)=>b.list.length-a.list.length||a.name.localeCompare(b.name,'zh-CN'));
}
function pager(el,page,total,onPage){
 const pages=Math.ceil(total/PAGE);
 el.innerHTML=`<button ${page<=1?'disabled':''} aria-label="上一页">‹</button>`+Array.from({length:pages},(_,i)=>`<button class="${page===i+1?'current':''}" aria-label="第${i+1}页">${i+1}</button>`).join('')+`<button ${page>=pages?'disabled':''} aria-label="下一页">›</button><span>10 条/页</span>`;
 const b=[...el.querySelectorAll('button')];
 b[0].onclick=()=>onPage(page-1);b[b.length-1].onclick=()=>onPage(page+1);
 b.slice(1,-1).forEach((x,i)=>x.onclick=()=>onPage(i+1));
}
function render(){
 const gs=groups();
 const available=new Set(gs.map(g=>g.id));for(const id of summarySelected)if(!available.has(id))summarySelected.delete(id);
 summaryPage=Math.max(1,Math.min(summaryPage,Math.ceil(gs.length/PAGE)||1));
 $('#summary').innerHTML=gs.slice((summaryPage-1)*PAGE,summaryPage*PAGE).map(g=>`<tr><td class="selection-cell"><input type="checkbox" data-select-ip="${g.id}" aria-label="勾选${esc(g.name)}" ${summarySelected.has(g.id)?'checked':''}></td><td><div class="ip-cell"><span class="ip-icon" style="background:${g.color};color:${g.ink}">${esc(g.name.slice(0,1))}</span><div style="min-width:0"><div class="name" title="${esc(g.name)}">${esc(g.name)}</div><div class="muted">UID ${g.uid}</div></div></div></td><td class="number">${g.accounts}</td><td class="number">${g.list.length}</td><td>${g.last}</td><td><div class="actions"><button class="link" data-detail="${g.id}">查看明细<em class="mark">${需求规则.标识.明细}</em></button><button class="link" data-export="${g.id}">导出<em class="mark">${需求规则.标识.导出}</em></button></div></td></tr>`).join('')||'<tr><td colspan="6" class="empty">暂无符合筛选条件的失败记录</td></tr>';
 $('#total').textContent=`共 ${gs.length} 个IP`;
 $('#export-all').disabled=!gs.length;
 const n=summarySelected.size;$('#summary-selected-count').textContent=n;$('#summary-selection').hidden=!n;$('#summary-list-title').hidden=!!n;
 const pageRows=gs.slice((summaryPage-1)*PAGE,summaryPage*PAGE),header=$('#summary-select-all');header.disabled=!pageRows.length;header.checked=!!pageRows.length&&pageRows.every(g=>summarySelected.has(g.id));header.indeterminate=pageRows.some(g=>summarySelected.has(g.id))&&!header.checked;
 document.querySelectorAll('[data-select-ip]').forEach(b=>b.onchange=()=>{b.checked?summarySelected.add(b.dataset.selectIp):summarySelected.delete(b.dataset.selectIp);render()});
 pager($('#summary-pager'),summaryPage,gs.length,p=>{summaryPage=p;render()});
 document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>openDrawer(b.dataset.detail,b));
 document.querySelectorAll('[data-export]').forEach(b=>b.onclick=()=>exportOne(b.dataset.export));
}
function statusParts(g){
 const r=g.latest,at=EXPORTS.get(exportKey(applied.day,r.ip,r.uid,r.pid));
 return at?`<span class="status yes" title="最近导出操作时间：${esc(at)}（北京时间）">● 已导出<span class="export-time">（${at.slice(11)}操作）</span></span>`:'<span class="status no">● 未导出</span>';
}
function markExported(gs){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 const at=`${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
 for(const g of gs)for(const {latest:r} of g.list)EXPORTS.set(exportKey(applied.day,r.ip,r.uid,r.pid),at);
 try{localStorage.setItem(EXPORT_STORAGE,JSON.stringify([...EXPORTS]))}catch{/* 本地存储失败不影响当前会话已生成文件的状态回显。 */}
 if(activeIp)renderDrawer();
}

function renderDrawer(){
 const g=groups().find(x=>x.id===activeIp);if(!g)return;
 $('#drawer-title').innerHTML=esc(g.name)+' · 失败记录 <em class="mark">'+需求规则.标识.明细+'</em>';
 $('#drawer-subtitle').textContent=`统计日期 ${applied.day}`;
 const rows=drawerRows();
 detailPage=Math.max(1,Math.min(detailPage,Math.ceil(rows.length/PAGE)||1));
 const available=new Set(rows.map(x=>detailKey(x.latest)));for(const key of drawerSelected)if(!available.has(key))drawerSelected.delete(key);
 const list=rows.slice((detailPage-1)*PAGE,detailPage*PAGE);
 $('#details').innerHTML=list.map(x=>{const r=x.latest;return `<tr><td class="selection-cell"><input type="checkbox" data-select-detail="${r.key}" aria-label="勾选${esc(r.name)}的${esc(r.product)}" ${drawerSelected.has(detailKey(r))?'checked':''}></td><td>${esc(r.name)}</td><td class="id">${r.uid}</td><td><div class="product"><span class="product-icon">♧</span><div><div class="name">${esc(r.product)}</div><div class="id">${r.pid}</div></div></div></td><td>${esc(r.shop)}</td><td>${listedAt(r)||'—'}</td><td>${esc(r.reason)}</td><td>${statusParts(x)}</td><td>${r.time}</td></tr>`}).join('')||'<tr><td colspan="9" class="empty">暂无记录</td></tr>';
 $('#detail-total').textContent=`共 ${rows.length} 条（单日指定作者失败组合去重）`;
 const n=drawerSelected.size;$('#drawer-selected-count').textContent=n;$('#drawer-selection').hidden=!n;$('#drawer-list-title').hidden=!!n;
 const header=$('#drawer-select-all');header.disabled=!list.length;header.checked=!!list.length&&list.every(x=>drawerSelected.has(detailKey(x.latest)));header.indeterminate=list.some(x=>drawerSelected.has(detailKey(x.latest)))&&!header.checked;
 document.querySelectorAll('[data-select-detail]').forEach(b=>b.onchange=()=>{const x=list.find(x=>String(x.latest.key)===b.dataset.selectDetail);if(x){b.checked?drawerSelected.add(detailKey(x.latest)):drawerSelected.delete(detailKey(x.latest));renderDrawer()}});
 pager($('#detail-pager'),detailPage,rows.length,p=>{detailPage=p;renderDrawer();$('.drawer-body').scrollTop=0});
}
function openDrawer(id,button){activeIp=id;resetDrawer();returnFocus=button;renderDrawer();$('#overlay').hidden=false;document.body.style.overflow='hidden';$('#close').focus()}
function closeDrawer(){$('#overlay').hidden=true;document.body.style.overflow='';activeIp=null;resetDrawer();returnFocus?.focus()}
$('#close').onclick=closeDrawer;$('#close-bottom').onclick=closeDrawer;
$('#overlay').onclick=e=>{if(e.target===$('#overlay'))closeDrawer()};
document.addEventListener('keydown',e=>{
 if($('#overlay').hidden)return;
 if(e.key==='Escape')closeDrawer();
 if(e.key==='Tab'){
  const nodes=[...$('.drawer').querySelectorAll('button:not(:disabled),input:not(:disabled),summary,[tabindex="0"]')].filter(n=>n.getClientRects().length);
  const first=nodes[0],last=nodes[nodes.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
});
function query(){
 const day=$('#day').value;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)){$('#filter-error').textContent='请选择一个统计日期';return false}
 $('#filter-error').textContent='';applied={day,ip:$('#ip').value.trim(),koc:$('#koc').value.trim()};summaryPage=1;summarySelected.clear();render();return true;
}
$('#filters').addEventListener('submit',e=>{e.preventDefault();query()});
$('#reset').onclick=()=>{$('#day').value=DEMO_DAY;$('#ip').value='';$('#koc').value='';query()};
$('#ip-options').innerHTML=IPS.map(i=>`<option value="${esc(i.name)}"></option>`).join('');
document.querySelectorAll('[data-help]').forEach(b=>{b.title=b.dataset.help;b.onclick=()=>toast(b.dataset.help)});
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4200)}
function safeName(s){return s.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_')}
function fileName(g){return `${safeName(g.name)}_${applied.day}_UID失败记录.xlsx`}
function workbook(g){
 const headers=['达人昵称','达人UID','绑定IP昵称','失败商品ID','失败商品名称','店铺名称','失败原因','最后失败时间'];
 const data=[headers,...g.list.map(({latest:r})=>[r.name,r.uid,g.name,r.pid,r.product,r.shop,r.reason,r.time])];
 const ws=XLSX.utils.aoa_to_sheet(data);
 ws['!cols']=[{wch:22},{wch:24},{wch:22},{wch:26},{wch:28},{wch:25},{wch:55},{wch:22}];
 ws['!autofilter']={ref:ws['!ref']};
 for(let i=1;i<data.length;i++)for(const col of ['B','D']){ws[col+(i+1)].t='s';ws[col+(i+1)].z='@'}
 const auditRows=g.exportScope?[["核验项","值"],["绑定IP",g.name],["统计日期",applied.day],["导出范围",g.exportScope],["商品上架开始日期",drawerFilters.start||'不限'],["商品上架结束日期",drawerFilters.end||'不限'],["导出记录数",g.list.length],["失败达人账号数",g.accounts],["数据来源",'本地模拟数据']]:[
  ['核验项','值'],['绑定IP',g.name],['统计开始',applied.day+' 00:00:00'],['统计结束',applied.day+' 23:59:59'],
  ['筛选IP',applied.ip||'全部'],['筛选KOC',applied.koc||'全部'],['所选日期操作记录数',g.operations.length],['所选日期达人商品组合数',g.combinations],['所选日期成功排除组合数',g.excluded],['其他原因排除组合数',g.otherExcluded],['有效失败原记录数',g.raw.length],['去重后记录数',g.list.length],['重复合并数',g.raw.length-g.list.length],['失败达人账号数',g.accounts],['去重规则','本IP内同UID＋商品ID所选日期任一次成功即排除，仅保留全部失败且最新原因为仅指定作者的组合明细'],['数据来源','本地模拟数据']
 ];const audit=XLSX.utils.aoa_to_sheet(auditRows);audit['!cols']=[{wch:25},{wch:70}];
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'失败明细');XLSX.utils.book_append_sheet(wb,audit,'核验汇总');
 return new Uint8Array(XLSX.write(wb,{bookType:'xlsx',type:'array'}));
}
function download(data,name,type){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)}
function exportOne(id){
 try{const g=groups().find(x=>x.id===id);if(!g?.list.length)return;download(workbook(g),fileName(g),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');markExported([g]);toast('已下载 '+g.name+' 的去重清单')}
 catch(e){toast('导出失败：'+e.message+'，请重试')}
}
// ZIP使用无压缩格式，文件名采用UTF-8；CRC32覆盖每个文件的全部字节。
function zipFiles(files){
 const enc=new TextEncoder(),parts=[],central=[];let offset=0,centralSize=0;
 const table=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
 const crc=data=>{let c=0xffffffff;for(const n of data)c=table[(c^n)&255]^(c>>>8);return(c^0xffffffff)>>>0};
 function header(size){const a=new Uint8Array(size),v=new DataView(a.buffer);return[a,v]}
 for(const file of files){
  const name=enc.encode(file.name),data=file.data,c=crc(data),[local,l]=header(30+name.length);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,0x5d83,true);l.setUint32(14,c,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);local.set(name,30);parts.push(local,data);
  const [cd,d]=header(46+name.length);d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,0x5d83,true);d.setUint32(16,c,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,name.length,true);d.setUint32(42,offset,true);cd.set(name,46);central.push(cd);centralSize+=cd.length;offset+=local.length+data.length;
 }
 const [end,v]=header(22);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);
 return new Blob([...parts,...central,end],{type:'application/zip'});
}
function exportGroups(selectedOnly){
 const b=selectedOnly?$('#summary-export-selected'):$('#export-all');b.disabled=true;
 try{const seen=new Map(),gs=groups().filter(g=>!selectedOnly||summarySelected.has(g.id));if(!gs.length)return;
  const files=gs.map(g=>{const original=fileName(g),n=(seen.get(original)||0)+1;seen.set(original,n);return {name:n===1?original:original.replace('.xlsx',`（${n}）.xlsx`),data:workbook(g)}});
  download(zipFiles(files),`UID失败记录_${applied.day}.zip`,'application/zip');markExported(gs);toast(`已下载 ${gs.length} 个IP的独立Excel清单`);
 }catch(e){toast('批量导出失败：'+e.message+'，请重试')}finally{b.disabled=false}
}
$('#export-all').onclick=()=>exportGroups(false);
$('#summary-export-selected').onclick=()=>exportGroups(true);
$('#summary-clear').onclick=()=>{summarySelected.clear();render()};
$('#summary-select-all').onchange=e=>{for(const g of groups().slice((summaryPage-1)*PAGE,summaryPage*PAGE)){e.target.checked?summarySelected.add(g.id):summarySelected.delete(g.id)}render()};
function exportDrawer(){
 try{const g=groups().find(x=>x.id===activeIp);if(!g)return;
 const list=drawerRows().filter(x=>drawerSelected.has(detailKey(x.latest)));if(!list.length){toast('请先勾选要导出的记录');return}
 const scope={...g,list,raw:list.flatMap(x=>x.raw),accounts:new Set(list.map(x=>x.latest.uid)).size,exportScope:'抽屉勾选记录'};
 download(workbook(scope),fileName(scope),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');markExported([scope]);toast('已下载 '+list.length+' 条失败记录');
 }catch(e){toast('导出失败：'+e.message+'，请重试')}
}
$('#drawer-export-selected').onclick=()=>exportDrawer();
$('#drawer-select-all').onchange=e=>{for(const x of drawerRows().slice((detailPage-1)*PAGE,detailPage*PAGE)){e.target.checked?drawerSelected.add(detailKey(x.latest)):drawerSelected.delete(detailKey(x.latest))}renderDrawer()};
$('#drawer-clear').onclick=()=>{drawerSelected.clear();renderDrawer()};
$('#drawer-filters').onsubmit=e=>{e.preventDefault();const start=$('#listed-start').value,end=$('#listed-end').value;
 if(start&&end&&start>end){$('#drawer-filter-error').textContent='上架开始日期不能晚于结束日期';return}
 $('#drawer-filter-error').textContent='';drawerFilters={start,end};drawerSelected.clear();detailPage=1;renderDrawer();
};
$('#drawer-reset').onclick=()=>{resetDrawer();renderDrawer()};
document.querySelectorAll('[data-mark]').forEach(el=>el.textContent=需求规则.标识[el.dataset.mark]);
渲染需求说明($('#prd'));渲染需求说明($('#drawer-prd'),true);render();
