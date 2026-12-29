(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return Math.round(e*100)}function t(e,t){return Math.round(e*t+(e>=0?1e-9:-1e-9))}function n(t){let n=String(t??``).trim();if(!n)return null;let r=!1;if(/^\(.*\)$/.test(n)&&(r=!0,n=n.slice(1,-1)),n.includes(`-`)&&(r=!0),n=n.replace(/[^0-9.,]/g,``),!/[0-9]/.test(n))return null;let i=n.lastIndexOf(`.`),a=n.lastIndexOf(`,`);if(a>i){let e=n.slice(a+1);n=e.length>0&&e.length<=2?n.slice(0,a).replace(/[.,]/g,``)+`.`+e:n.replace(/,/g,``)}else n=n.replace(/,/g,``),(n.match(/\./g)??[]).length>1&&(n=n.replace(/\./g,``));let o=Number(n);return Number.isFinite(o)?e(r?-o:o):null}var r=new Map;function i(e,t=`USD`,n={}){let i=n.cents??Math.abs(e)<1e5,a=`${n.locale??``}|${t}|${i}`,o=r.get(a);if(!o){try{o=new Intl.NumberFormat(n.locale,{style:`currency`,currency:t,minimumFractionDigits:i?2:0,maximumFractionDigits:i?2:0})}catch{o=new Intl.NumberFormat(n.locale,{minimumFractionDigits:2,maximumFractionDigits:2})}r.set(a,o)}return o.format(e/100)}function a(e,t=5e3){return e<=0?0:Math.floor(e/t)*t}function o(e){let t=0;for(let n of e)t+=n;return t}function s(e){return String(e).padStart(2,`0`)}function c(e,t,n){return`${e}-${s(t)}-${s(n)}`}function l(e=new Date){return c(e.getFullYear(),e.getMonth()+1,e.getDate())}function u(e){return e.slice(0,7)}function d(e){return Number(e.slice(0,4))}function f(e,t){let n=Number(e.slice(0,4)),r=Number(e.slice(5,7))-1+t;return`${n+Math.floor(r/12)}-${s((r%12+12)%12+1)}`}function p(e,t){let n=[];if(e>t)return n;for(let r=e;r<=t;r=f(r,1))n.push(r);return n}function m(e,t){return new Date(Date.UTC(e,t,0)).getUTCDate()}function h(e,t,n){return new Date(Date.UTC(e,t-1,n)).getUTCDay()}function g(e,t,n,r){if(r>0)return 1+(n-h(e,t,1)+7)%7+(r-1)*7;let i=m(e,t);return i-(h(e,t,i)-n+7)%7}function _(e,t,n){let r=h(e,t,n),i=new Date(Date.UTC(e,t-1,n+(r===6?-1:+(r===0))));return c(i.getUTCFullYear(),i.getUTCMonth()+1,i.getUTCDate())}function v(e){return new Set([_(e,1,1),c(e,1,g(e,1,1,3)),c(e,2,g(e,2,1,3)),_(e,4,16),c(e,5,g(e,5,1,-1)),_(e,6,19),_(e,7,4),c(e,9,g(e,9,1,1)),c(e,10,g(e,10,1,2)),_(e,11,11),c(e,11,g(e,11,4,4)),_(e,12,25),_(e+1,1,1)])}function y(e){let[t,n,r]=e.split(`-`).map(Number);for(;;){let e=h(t,n,r),i=c(t,n,r);if(e!==0&&e!==6&&!v(t).has(i))return i;let a=new Date(Date.UTC(t,n-1,r+1));t=a.getUTCFullYear(),n=a.getUTCMonth()+1,r=a.getUTCDate()}}function b(e){return[{taxYear:e,quarter:1,covers:`Jan 1 – Mar 31`,due:y(c(e,4,15))},{taxYear:e,quarter:2,covers:`Apr 1 – May 31`,due:y(c(e,6,15))},{taxYear:e,quarter:3,covers:`Jun 1 – Aug 31`,due:y(c(e,9,15))},{taxYear:e,quarter:4,covers:`Sep 1 – Dec 31`,due:y(c(e+1,1,15))}]}function x(e){let t=d(e);return[...b(t-1),...b(t),...b(t+1)].find(t=>t.due>=e)}function S(e,t){let[n,r,i]=e.split(`-`).map(Number),[a,o,s]=t.split(`-`).map(Number);return Math.round((Date.UTC(a,o-1,s)-Date.UTC(n,r-1,i))/864e5)}function ee(e){let t=d(e),n=S(c(t,1,1),c(t+1,1,1));return(S(c(t,1,1),e)+1)/n}var te=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function C(e,t=!1){let n=te[Number(e.slice(5,7))-1]??e;return t?`${n} ${e.slice(0,4)}`:n}function w(e,t=!0){let[n,r,i]=e.split(`-`).map(Number);return`${te[r-1]} ${i}${t?`, ${n}`:``}`}function ne(e,t=!1){let n=String(e??``).trim(),r=n.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);if(r)return T(+r[1],+r[2],+r[3]);if(r=n.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/)){let e=+r[1],n=+r[2],i=+r[3];return i<100&&(i+=2e3),e>12?T(i,n,e):n>12?T(i,e,n):t?T(i,n,e):T(i,e,n)}let i=Date.parse(n);if(!Number.isNaN(i)){let e=new Date(i);return c(e.getFullYear(),e.getMonth()+1,e.getDate())}return null}function T(e,t,n){return t<1||t>12||n<1||n>m(e,t)||e<1900||e>2200?null:c(e,t,n)}function re(e,n,r){let i=e>0?t(e,n):0,a=e-i,o=Math.max(0,Math.min(a,r));return{tax:i,salary:o,buffer:a-o}}function ie(e){let t=[...e.incomes].sort((e,t)=>e.date<t.date?-1:e.date>t.date?1:e.id<t.id?-1:1),n=new Map,r=[],i=Math.max(0,e.openingBuffer??0),a=0,o=e.startMonth??(t[0]?u(t[0].date):e.currentMonth),s=e.currentMonth,c=0,l=new Map;for(let e of t){let t=u(e.date);l.has(t)||l.set(t,[]),l.get(t).push(e)}for(let t of p(o,s)){let o=e.salary,u=0,d=0,f=0,p=0;for(let r of l.get(t)??[]){let t=re(r.amount,e.taxRate,o);n.set(r.id,t),o-=t.salary,u+=r.amount,d+=t.tax,f+=t.salary,p+=t.buffer}i+=p,a+=d;let m=t===s,h=0;!m&&o>0&&(h=Math.min(o,i),i-=h),m&&(c=o);let g=f+h;r.push({month:t,income:u,tax:d,net:u-d,salaryTarget:e.salary,fromDeposits:f,drawn:h,paid:g,shortfall:m?0:e.salary-g,toBuffer:p,bufferEnd:i,open:m})}return{months:r,splits:n,buffer:i,taxSetAside:a,stillNeededThisMonth:c}}function ae(e,t,n){let r=[],i=e.reduce((e,t)=>e==null||u(t.date)<e?u(t.date):e,null);for(let e=n;e>=1;e--){let n=f(t,-e);i==null||n<i||r.push({month:n,total:0})}let a=new Map(r.map((e,t)=>[e.month,t]));for(let t of e){let e=a.get(u(t.date));e!=null&&(r[e].total+=t.amount)}return r}function oe(e){let t=ae(e.incomes,e.currentMonth,e.trailingMonths),n=1-e.safetyMargin;if(t.length>=2){let r=t.map(e=>e.total),i=r.reduce((e,t)=>e+t,0)/r.length,o=Math.sqrt(r.reduce((e,t)=>e+(t-i)**2,0)/r.length),s=i*(1-e.taxRate);return{salary:a(Math.round(s*n)),basis:`history`,monthsUsed:t.length,average:Math.round(i),low:Math.min(...r),volatility:i>0?o/i:0}}let r=e.fallbackMonthlyIncome??0;return r>0?{salary:a(Math.round(r*(1-e.taxRate)*n)),basis:`estimate`,monthsUsed:t.length,average:r,low:r,volatility:0}:{salary:0,basis:`none`,monthsUsed:0,average:0,low:0,volatility:0}}function se(e){return e<.15?`Fairly steady`:e<.35?`Somewhat irregular`:e<.7?`Irregular`:`Very irregular`}function ce(e,t){return t<=0?0:e/t}function le(e,t,n){let r=new Map;for(let e of t)u(e.date)===n&&r.set(e.categoryId,(r.get(e.categoryId)??0)+e.amount);return e.map(e=>{let t=r.get(e.id)??0;return{category:e,spent:t,remaining:e.budget-t,ratio:e.budget>0?t/e.budget:t>0?1/0:0}})}function ue(e,t,n){let r=new Set(e.filter(e=>e.business).map(e=>e.id)),i=0;for(let e of t)r.has(e.categoryId)&&d(e.date)===n&&(i+=e.amount);return i}function de(e){return e.filter(e=>!e.business).reduce((e,t)=>e+t.budget,0)}var E={single:`Single`,mfj:`Married filing jointly`,mfs:`Married filing separately`,hoh:`Head of household`},D={year:2026,brackets:{single:[[0,.1],[12400,.12],[50400,.22],[105700,.24],[201775,.32],[256225,.35],[640600,.37]],mfj:[[0,.1],[24800,.12],[100800,.22],[211400,.24],[403550,.32],[512450,.35],[768700,.37]],mfs:[[0,.1],[12400,.12],[50400,.22],[105700,.24],[201775,.32],[256225,.35],[384350,.37]],hoh:[[0,.1],[17700,.12],[67450,.22],[105700,.24],[201750,.32],[256200,.35],[640600,.37]]},standardDeduction:{single:16100,mfj:32200,mfs:16100,hoh:24150},ssWageBase:184500,seNetFactor:.9235,ssRate:.124,medicareRate:.029,addlMedicareRate:.009,addlMedicareThreshold:{single:2e5,hoh:2e5,mfj:25e4,mfs:125e3},seMinimum:400},fe={2026:D,2027:{year:2027,brackets:{single:[[0,.1],[12800,.12],[52025,.22],[109125,.24],[208325,.32],[264550,.35],[661375,.37]],mfj:[[0,.1],[25600,.12],[104050,.22],[218250,.24],[416650,.32],[529100,.35],[793650,.37]],mfs:[[0,.1],[12800,.12],[52025,.22],[109125,.24],[208325,.32],[264550,.35],[396825,.37]],hoh:[[0,.1],[18250,.12],[69650,.22],[109100,.24],[208300,.32],[264550,.35],[661350,.37]]},standardDeduction:{single:16600,mfj:33200,mfs:16600,hoh:24925},ssWageBase:192300,seNetFactor:.9235,ssRate:.124,medicareRate:.029,addlMedicareRate:.009,addlMedicareThreshold:{single:2e5,hoh:2e5,mfj:25e4,mfs:125e3},seMinimum:400}};function O(e){let t=Object.keys(fe).map(Number).sort((e,t)=>e-t),n=t[0];for(let r of t)r<=e&&(n=r);return fe[n]}function pe(t,n,r=D){if(t<=0)return 0;let i=r.brackets[n],a=0;for(let n=0;n<i.length;n++){let r=e(i[n][0]),o=n+1<i.length?e(i[n+1][0]):1/0;if(t<=r)break;a+=(Math.min(t,o)-r)*i[n][1]}return Math.round(a)}function me(t,n,r=D){let i=r.brackets[n],a=i[0][1];for(let[n,r]of i)t>e(n)&&(a=r);return a}function he(t,n,r=0,i=D){let a=Math.max(0,Math.round(t*i.seNetFactor));if(a<e(i.seMinimum))return{netEarnings:a,socialSecurity:0,medicare:0,additionalMedicare:0,seTax:0,deductibleHalf:0};let o=Math.max(0,e(i.ssWageBase)-Math.max(0,r)),s=Math.round(Math.min(a,o)*i.ssRate),c=Math.round(a*i.medicareRate),l=Math.max(0,e(i.addlMedicareThreshold[n])-Math.max(0,r)),u=Math.round(Math.max(0,a-l)*i.addlMedicareRate),d=s+c;return{netEarnings:a,socialSecurity:s,medicare:c,additionalMedicare:u,seTax:d,deductibleHalf:Math.round(d/2)}}function k(t){let n=O(t.taxYear??D.year),r=Math.max(0,t.netProfit),i=Math.max(0,t.w2Wages??0),a=he(r,t.status,i,n),o=e(n.standardDeduction[t.status]),s=Math.max(0,r+i-a.deductibleHalf-o),c=Math.max(0,i-o),l=pe(s,t.status,n),u=l-pe(c,t.status,n),d=Math.round(r*Math.max(0,t.stateRate??0)),f=a.seTax+a.additionalMedicare+u,p=f+d;return{table:n.year,netProfit:r,se:a,standardDeduction:o,taxableIncome:s,incomeTaxOnSE:u,incomeTaxTotal:l,stateTax:d,federalTotal:f,total:p,effectiveRate:r>0?p/r:0,marginalRate:me(s,t.status,n)}}function A(e){return Math.min(60,Math.ceil(e.effectiveRate*100-1e-9))}function ge(t){let n=Math.round(t.currentYearEstimate*.9);if(t.priorYearTax==null||t.priorYearTax<=0)return n;let r=(t.priorYearAGI??0)>e(t.status===`mfs`?75e3:15e4)?1.1:1;return Math.min(n,Math.round(t.priorYearTax*r))}function _e(e,t){let n=[],r=0;for(let i of[1,2,3,4]){let a=Math.round(e*i/4),o=t[i-1]??0,s=Math.max(0,a-r-o);n.push({quarter:i,cumulativeTarget:a,paidBefore:r,paidThis:o,dueNow:s}),r+=o}return n}function ve(e){let t=e.split(/\r?\n/,1)[0]??``,n=[`,`,`;`,`	`].map(e=>[e,t.split(e).length-1]);return n.sort((e,t)=>t[1]-e[1]),n[0][1]>0?n[0][0]:`,`}function ye(e,t=ve(e)){let n=[],r=[],i=``,a=!1,o=e.replace(/^﻿/,``);for(let e=0;e<o.length;e++){let s=o[e];a?s===`"`?o[e+1]===`"`?(i+=`"`,e++):a=!1:i+=s:s===`"`?a=!0:s===t?(r.push(i),i=``):s===`
`||s===`\r`?(s===`\r`&&o[e+1]===`
`&&e++,r.push(i),i=``,r.some(e=>e.trim()!==``)&&n.push(r),r=[]):i+=s}return r.push(i),r.some(e=>e.trim()!==``)&&n.push(r),n}function be(e){let t=e==null?``:String(e);return/^[=+\-@\t\r]/.test(t)&&!/^-?\d/.test(t)&&(t=`'`+t),/[",\n\r;]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}function xe(e,t){return[e,...t].map(e=>e.map(be).join(`,`)).join(`\r
`)+`\r
`}function Se(e){let t=e.map(e=>e.trim().toLowerCase()),n=(...e)=>{for(let n of e){let e=t.findIndex(e=>n.test(e));if(e>=0)return e}return-1};return{date:n(/^date$/,/posted|posting|transaction date|^date/,/date/),amount:n(/^amount$/,/amount/,/^value$/,/net/),credit:n(/credit|deposit|money in|paid in/),debit:n(/debit|withdrawal|money out|paid out/),description:n(/^description$/,/description|memo|payee|merchant|details|name|source|narrative/)}}var Ce=`steadypay:v1`;function j(){return(crypto.randomUUID?.()??Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/-/g,``).slice(0,16)}function we(){let e=(e,t,n=!1)=>({id:j(),name:e,budget:t*100,business:n});return[e(`Housing`,1500),e(`Groceries`,500),e(`Utilities & phone`,180),e(`Transport`,200),e(`Health`,250),e(`Fun & eating out`,200),e(`Business software`,60,!0),e(`Business equipment`,0,!0)]}function M(){return{version:1,settings:{mode:`us`,currency:`USD`,filingStatus:`single`,taxRatePct:25,stateRatePct:0,w2Wages:0,priorYearTax:null,priorYearAGI:null,projection:`annualize`,expectedAnnualProfit:0,expectedMonthlyIncome:0,salary:0,salaryAuto:!0,trailingMonths:6,safetyPct:10,bufferMonths:3,openingBuffer:0,startMonth:null,theme:`system`,onboarded:!1},incomes:[],expenses:[],categories:we(),taxPayments:[],license:null,sample:!1}}function Te(e){let t=M();if(!e||typeof e!=`object`)return t;let n=e=>Array.isArray(e)?e:[];return{version:1,settings:{...t.settings,...e.settings??{}},incomes:n(e.incomes).filter(e=>e&&typeof e.amount==`number`&&typeof e.date==`string`),expenses:n(e.expenses).filter(e=>e&&typeof e.amount==`number`&&typeof e.date==`string`),categories:e.categories?n(e.categories):t.categories,taxPayments:n(e.taxPayments),license:e.license??null,sample:!!e.sample}}function Ee(){try{let e=localStorage.getItem(Ce);return e?Te(JSON.parse(e)):M()}catch{return M()}}function N(e){try{localStorage.setItem(Ce,JSON.stringify(e))}catch(e){console.error(`SteadyPay: could not save`,e)}}function De(){localStorage.removeItem(Ce)}function Oe(){navigator.storage?.persist?.().catch(()=>void 0)}var P={apiBase:`https://api.lemonsqueezy.com/v1/licenses`,networkEnabled:!1,storeId:null,productIds:[],checkoutUrl:``,revalidateEveryDays:7,acceptDemoKey:!0},ke=`STEADYPAY-PRO-DEMO-2027`,Ae=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function je(e){return e.trim().replace(/\s+/g,``)}function Me(e){return Ae.test(e)}async function Ne(e,t,n=globalThis.fetch?.bind(globalThis)){let r=je(e);return r?P.acceptDemoKey&&r.toUpperCase()===`STEADYPAY-PRO-DEMO-2027`?{ok:!0,license:{key:ke,source:`demo`,activatedAt:new Date().toISOString(),plan:`pro`}}:Me(r)?P.networkEnabled?Ie(r,t,n):{ok:!1,error:`License activation opens at launch. Your key looks right, so keep it handy.`}:{ok:!1,error:`That doesn't look like a SteadyPay license key. Check your purchase email.`}:{ok:!1,error:`Paste your license key first.`}}async function Pe(e,t,n){let r=await n(`${P.apiBase}/${e}`,{method:`POST`,headers:{Accept:`application/json`,"Content-Type":`application/x-www-form-urlencoded`},body:new URLSearchParams(t).toString()}),i=await r.json().catch(()=>({}));return{status:r.status,json:i}}function Fe(e){return e!=null&&e.store_id===P.storeId&&P.productIds.includes(e.product_id)}async function Ie(e,t,n){try{let{json:r}=await Pe(`activate`,{license_key:e,instance_name:t},n);if(!r.activated)return{ok:!1,error:r.error||`This key could not be activated.`};if(!Fe(r.meta))return{ok:!1,error:`This key belongs to a different product.`};let i=new Date().toISOString();return{ok:!0,license:{key:e,source:`lemonsqueezy`,instanceId:r.instance?.id,activatedAt:i,lastValidatedAt:i,plan:`pro`}}}catch{return{ok:!1,error:`Couldn't reach the license server. Check your connection and try again.`}}}async function Le(e,t=globalThis.fetch?.bind(globalThis)){if(e.source!==`lemonsqueezy`||!P.networkEnabled)return e;let n=e.lastValidatedAt?Date.parse(e.lastValidatedAt):0;if(Date.now()-n<P.revalidateEveryDays*864e5)return e;try{let{json:n}=await Pe(`validate`,{license_key:e.key,instance_id:e.instanceId??``},t),r=n.license_key?.status;return n.valid===!1&&(r===`disabled`||r===`expired`)?null:{...e,lastValidatedAt:new Date().toISOString()}}catch{return e}}async function Re(e,t=globalThis.fetch?.bind(globalThis)){e.source===`lemonsqueezy`&&P.networkEnabled&&e.instanceId&&await Pe(`deactivate`,{license_key:e.key,instance_id:e.instanceId},t).catch(()=>void 0)}function F(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function ze(e,t=document){return t.querySelector(e)}var Be=0;function I(e){let t=document.getElementById(`toast`);t||(t=document.createElement(`div`),t.id=`toast`,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),document.body.append(t)),t.innerHTML=F(e),t.classList.add(`show`),clearTimeout(Be),Be=window.setTimeout(()=>t.classList.remove(`show`),3200)}function L(e,t={}){let n=document.createElement(`dialog`);n.className=`sheet`+(t.wide?` wide`:``),n.innerHTML=e,document.body.append(n),n.addEventListener(`close`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.close(),e.target.closest(`[data-close]`)&&n.close()});let r=n.querySelector(`form`);return r?.addEventListener(`submit`,async e=>{if(e.preventDefault(),!t.onSubmit)return n.close();let i=await t.onSubmit(new FormData(r),r);if(typeof i==`string`){let e=n.querySelector(`.form-error`);e&&(e.textContent=i)}else i!==!1&&n.close()}),n.showModal(),t.onOpen?.(n),n.querySelector(`[autofocus]`)?.focus(),n}function Ve(e,t,n=`text/csv;charset=utf-8`){let r=new Blob([t],{type:n}),i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=e,document.body.append(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},500)}function He(e){return new Promise(t=>{let n=document.createElement(`input`);n.type=`file`,n.accept=e,n.addEventListener(`change`,()=>t(n.files?.[0]??null)),n.click()})}function Ue(){let e=document.createElement(`div`);e.id=`tip`,e.setAttribute(`role`,`tooltip`),document.body.append(e);let t=(t,n,r)=>{e.innerHTML=t.dataset.tip??``,e.classList.add(`show`);let i=e.getBoundingClientRect(),a=Math.min(window.innerWidth-i.width-8,Math.max(8,n-i.width/2)),o=r-i.height-14<8?r+18:r-i.height-14;e.style.transform=`translate(${a}px, ${o}px)`};document.addEventListener(`pointermove`,n=>{let r=n.target.closest?.(`[data-tip]`);r?t(r,n.clientX,n.clientY):e.classList.remove(`show`)}),document.addEventListener(`focusin`,e=>{let n=e.target.closest?.(`[data-tip]`);if(n){let e=n.getBoundingClientRect();t(n,e.left+e.width/2,e.top)}}),document.addEventListener(`focusout`,()=>e.classList.remove(`show`)),document.addEventListener(`scroll`,()=>e.classList.remove(`show`),!0)}var We={home:`<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>`,income:`<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>`,budget:`<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>`,tax:`<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,download:`<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>`,upload:`<path d="M12 20V9"/><path d="m7 14 5-5 5 5"/><path d="M5 4h14"/>`,lock:`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`,check:`<path d="m5 12.5 4.5 4.5L19 7.5"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,moon:`<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>`,chevL:`<path d="m15 6-6 6 6 6"/>`,chevR:`<path d="m9 6 6 6-6 6"/>`,trash:`<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>`,edit:`<path d="M4 20h4L19 9l-4-4L4 16z"/>`,shield:`<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>`,wifiOff:`<path d="M2 8.5a15 15 0 0 1 5-3M22 8.5A15 15 0 0 0 11 4.6M5 12a10 10 0 0 1 4-2.4M19 12a10 10 0 0 0-3-2M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".5"/><path d="m3 3 18 18"/>`,calendar:`<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`,file:`<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>`,sparkle:`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,x:`<path d="M6 6l12 12M18 6 6 18"/>`};function R(e,t=``){return`<svg class="ico ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${We[e]??``}</svg>`}function Ge(e){if(e<=0)return 1e4;let t=10**Math.floor(Math.log10(e));for(let n of[1,1.25,1.5,2,2.5,3,4,5,6,8,10])if(n*t>=e)return n*t;return 10*t}function Ke(e,t,n,r,i=4){if(r<=0)return``;let a=Math.min(i,n/2,r);return`M${e},${t+r}V${t+a}Q${e},${t} ${e+a},${t}H${e+n-a}Q${e+n},${t} ${e+n},${t+a}V${t+r}Z`}function qe(e,t,n,r=n){let i=Math.max(280,e.clientWidth||600),a=i<480?200:240,o={l:40,r:8,t:12,b:26},s=i-o.l-o.r,c=a-o.t-o.b;if(!t.length){e.innerHTML=``;return}let l=Ge(Math.max(...t.map(e=>Math.max(e.income,e.salaryTarget,e.bufferEnd)))),u=e=>o.t+c-e/l*c,d=s/t.length,f=Math.max(4,Math.min(28,d*.56)),p=[0,.5,1].map(e=>e*l),m=e=>o.l+d*e+d/2,h=`<svg width="${i}" height="${a}" viewBox="0 0 ${i} ${a}" role="img" aria-label="Monthly income, steady salary and buffer balance">`;for(let e of p)h+=`<line class="grid" x1="${o.l}" x2="${i-o.r}" y1="${u(e)}" y2="${u(e)}"/>`,h+=`<text class="axis" x="${o.l-6}" y="${u(e)+4}" text-anchor="end">${F(r(e))}</text>`;let g=t.length>14?Math.ceil(t.length/8):t.length>8&&i<480?2:1;t.forEach((e,n)=>{let r=m(n)-f/2,i=u(0)-u(e.income);if(h+=`<path class="bar-income${e.open?` open`:``}" d="${Ke(r,u(e.income),f,i)}"/>`,n%g===0||n===t.length-1){let t=n===0||e.month.endsWith(`-01`);h+=`<text class="axis" x="${m(n)}" y="${a-8}" text-anchor="middle">${F(C(e.month))}${t?` ’${e.month.slice(2,4)}`:``}</text>`}});let _=e=>e.map((e,t)=>`${t?`L`:`M`}${m(t).toFixed(1)},${u(e).toFixed(1)}`).join(``);h+=`<path class="line-buffer" d="${_(t.map(e=>e.bufferEnd))}"/>`,t.forEach((e,n)=>h+=`<circle class="dot-buffer" cx="${m(n)}" cy="${u(e.bufferEnd)}" r="${t.length>18?2.5:4}"/>`),t.some(e=>e.salaryTarget>0)&&(h+=`<path class="line-salary" d="${_(t.map(e=>e.salaryTarget))}"/>`),t.forEach((e,t)=>{let r=`<b>${F(C(e.month,!0))}${e.open?` (so far)`:``}</b><span><i class="sw sw-income"></i>Income ${F(n(e.income))}</span><span><i class="sw sw-tax"></i>Tax set aside ${F(n(e.tax))}</span><span><i class="sw sw-salary"></i>Salary paid ${F(n(e.paid))}${e.drawn?` (${F(n(e.drawn))} from buffer)`:``}</span>`+(e.shortfall>0?`<span class="warn">Short ${F(n(e.shortfall))}</span>`:``)+`<span><i class="sw sw-buffer"></i>Buffer ${F(n(e.bufferEnd))}</span>`;h+=`<rect class="hit" x="${o.l+d*t}" y="${o.t}" width="${d}" height="${c}" data-tip="${F(r)}"/>`}),h+=`</svg>`,e.innerHTML=h}function z(e,t,n=!1){let r=e.reduce((e,t)=>e+Math.max(0,t.value),0);return r<=0?`<div class="split ${n?`big`:``} empty"></div>`:`<div class="split ${n?`big`:``}">${e.filter(e=>e.value>0).map(e=>`<span class="${e.cls}" style="flex:${e.value}" data-tip="${F(`${e.label}: ${t(e.value)} (${Math.round(e.value/r*100)}%)`)}"></span>`).join(``)}</div>`}function Je(e=l()){let t=20270101,n=()=>(t=(t*1664525+0x3c6ef35f)%4294967296)/4294967296,r=M();r.sample=!0,r.settings.onboarded=!0,r.settings.mode=`us`,r.settings.taxRatePct=26,r.settings.expectedMonthlyIncome=62e4,r.settings.openingBuffer=15e4;let i=f(u(e),-13);r.settings.startMonth=i;let a=[`Northwind Studio`,`Acme Retainer`,`Upwork`,`Lumen Agency`,`YouTube AdSense`,`Gumroad sales`],o=[1.1,.55,1.6,.8,.35,1.3,1,.6,1.9,.7,1.2,.45,1.4,.5];for(let t=0;t<14;t++){let s=f(i,t),l=Number(s.slice(0,4)),u=Number(s.slice(5,7)),d=62e4*o[t],p=1+Math.floor(n()*3);for(let t=0;t<p;t++){let t=c(l,u,Math.min(m(l,u),2+Math.floor(n()*26)));if(t>e)continue;let i=Math.round(d/p*(.8+n()*.4)/100)*100;r.incomes.push({id:j(),date:t,amount:i,source:a[Math.floor(n()*a.length)]})}for(let t of r.categories){if(t.budget<=0&&!t.business)continue;let i=t.name===`Housing`?1:2+Math.floor(n()*3);for(let a=0;a<i;a++){let a=c(l,u,Math.min(m(l,u),1+Math.floor(n()*27)));if(a>e)continue;let o=t.budget>0?t.budget:4e4,s=Math.round(o/i*(.7+n()*.6)/100)*100;t.name===`Business equipment`&&n()>.15||r.expenses.push({id:j(),date:a,amount:s,categoryId:t.id,note:``})}}}return r.taxPayments.push({id:j(),taxYear:Number(e.slice(0,4)),quarter:1,date:c(Number(e.slice(0,4)),4,14),amount:41e4}),r.taxPayments.push({id:j(),taxYear:Number(e.slice(0,4)),quarter:2,date:c(Number(e.slice(0,4)),6,12),amount:41e4}),r.taxPayments=r.taxPayments.filter(t=>t.date<=e),r}var B=Ee(),V={budgetMonth:u(l()),chartRange:12,plannerYear:0,obStep:0},H=12,Ye=!0,U=()=>Ye,W=e=>i(e,B.settings.currency),G=e=>i(e,B.settings.currency,{cents:!1}),K=()=>B.settings.mode===`us`,Xe=e=>{try{return new Intl.NumberFormat(void 0,{style:`currency`,currency:B.settings.currency,notation:`compact`,maximumFractionDigits:1}).format(e/100)}catch{return G(e)}};function q(e,t=!0){e(B),N(B),t&&Y()}function Ze(){let e=location.hash.replace(/^#\/?/,``);return[`today`,`income`,`budget`,`taxes`,`settings`].includes(e)?e:`today`}function J(){let e=B.settings,t=l(),n=u(t),r=Math.min(.9,Math.max(0,e.taxRatePct/100)),i=oe({incomes:B.incomes,currentMonth:n,trailingMonths:e.trailingMonths,taxRate:r,safetyMargin:e.safetyPct/100,fallbackMonthlyIncome:e.expectedMonthlyIncome}),a=e.salaryAuto?i.salary:e.salary,s=B.incomes.reduce((e,t)=>e==null||u(t.date)<e?u(t.date):e,null),c=e.startMonth??s??n;s&&s<c&&(c=s),c>n&&(c=n);let f=ie({incomes:B.incomes,taxRate:r,salary:a,openingBuffer:e.openingBuffer,currentMonth:n,startMonth:c}),p=o(B.taxPayments.map(e=>e.amount)),m=K()?x(t).taxYear:d(t),h=o(B.incomes.filter(e=>d(e.date)===m).map(e=>e.amount)),g=ue(B.categories,B.expenses,m),_=m<d(t)?1:ee(t),v;v=e.projection===`manual`&&e.expectedAnnualProfit>0?e.expectedAnnualProfit:_<.12&&e.expectedMonthlyIncome>0?e.expectedMonthlyIncome*12:Math.round((h-g)/Math.max(_,.01));let y=k({netProfit:v,status:e.filingStatus,w2Wages:e.w2Wages,stateRate:e.stateRatePct/100,taxYear:m});return{today:t,month:n,taxRate:r,suggestion:i,salary:a,ledger:f,bufferTarget:a*e.bufferMonths,taxPaid:p,vault:f.taxSetAside-p,taxYear:m,ytdIncome:h,ytdBusiness:g,projectedProfit:v,estimate:y}}function Qe(){let e=B.settings.theme,t=e===`dark`||e===`system`&&matchMedia(`(prefers-color-scheme: dark)`).matches;document.documentElement.dataset.theme=t?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,t?`#121614`:`#f6f5f1`)}var $e=[[`today`,`Today`,`home`],[`income`,`Income`,`income`],[`budget`,`Budget`,`budget`],[`taxes`,`Taxes`,`tax`],[`settings`,`Settings`,`gear`]];function Y(){Qe();let e=document.getElementById(`app`);if(!B.settings.onboarded){e.innerHTML=_t();return}let t=Ze(),n=J(),r={today:rt,income:lt,budget:dt,taxes:pt,settings:ht}[t](n),i=document.documentElement.dataset.theme===`dark`;e.innerHTML=`
  <div class="shell">
    <aside class="side">
      <a class="brand" href="#/today" aria-label="SteadyPay home">${tt()}<span>SteadyPay</span></a>
      <nav class="nav" aria-label="Main">
        ${$e.map(([e,n,r])=>`<a href="#/${e}" class="${e===t?`on`:``}" ${e===t?`aria-current="page"`:``}>${R(r)}<span>${n===`Taxes`&&!K()?`Set-aside`:n}</span></a>`).join(``)}
      </nav>
      <div class="side-foot">
        <span class="privacy">${R(`shield`)} Data stays on this device</span>
      </div>
    </aside>
    <div class="main-col">
      <header class="top">
        <a class="brand mobile-only" href="#/today">${tt()}<span>SteadyPay</span></a>
        <h1 class="page-title">${F(et(t))}</h1>
        <div class="top-actions">
          ${B.sample?`<button class="chip warn-chip" data-act="clear-sample">Sample data · clear</button>`:``}
          <button class="icon-btn" data-act="theme" aria-label="Switch to ${i?`light`:`dark`} theme" title="Theme">${R(i?`sun`:`moon`)}</button>
        </div>
      </header>
      <main id="view" class="view view-${t}" tabindex="-1">${r}</main>
    </div>
    <button class="fab" data-act="add-income" aria-label="Log income">${R(`plus`)}</button>
  </div>`,nt(n)}function et(e){return e===`today`?new Date().toLocaleDateString(void 0,{month:`long`,year:`numeric`}):e===`taxes`?K()?`Taxes`:`Set-aside`:e[0].toUpperCase()+e.slice(1)}function tt(){return`<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="var(--brand)"/><g fill="#fff" opacity=".45"><rect x="7" y="15" width="3.2" height="10" rx="1.6"/><rect x="12.2" y="9" width="3.2" height="16" rx="1.6"/><rect x="17.4" y="18" width="3.2" height="7" rx="1.6"/><rect x="22.6" y="12" width="3.2" height="13" rx="1.6"/></g><path d="M6 14.5h20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`}function nt(e){let t=document.querySelector(`[data-chart="income"]`);if(!t)return;let n=U()?V.chartRange:Math.min(V.chartRange,H);qe(t,n>0?e.ledger.months.slice(-n):e.ledger.months,G,Xe)}function rt(e){let t=B.settings,n=e.ledger.months[e.ledger.months.length-1],r=n?n.fromDeposits:0,i=e.ledger.stillNeededThisMonth,a=e.salary>0?Math.min(100,r/e.salary*100):0,o=n?.income??0,s=``;s=e.salary<=0?`Tell SteadyPay what you need each month, or log a few months of income and it will suggest a safe salary.`:i<=0?`${R(`check`,`ok`)} Fully funded by this month's income. Anything more goes to your buffer.`:e.ledger.buffer>=i?`${G(r)} covered so far. If nothing else comes in, your buffer covers the remaining <b>${G(i)}</b>.`:`<span class="warn-text">${G(i)} still to cover and your buffer holds ${G(e.ledger.buffer)}.</span> Consider a lower salary until the buffer grows.`;let c=e.bufferTarget>0?Math.min(100,e.ledger.buffer/e.bufferTarget*100):0,l=ce(e.ledger.buffer,e.salary),u=x(e.today),d=S(e.today,u.due),f=ft(u.taxYear,e)[u.quarter-1]?.dueNow??0,p=[...B.incomes].sort((e,t)=>e.date<t.date?1:-1).slice(0,5),m=e.suggestion.average;return B.incomes.length?`
  ${it(e,a,s)}
  <div class="tiles">
    <section class="tile">
      <div class="tile-label"><i class="sw sw-buffer"></i>Steady fund (buffer)</div>
      <div class="tile-value">${G(e.ledger.buffer)}</div>
      <div class="meter"><span style="width:${c}%"></span></div>
      <div class="tile-sub">${e.bufferTarget>0?`${Math.round(c)}% of your ${t.bufferMonths}-month target (${G(e.bufferTarget)})`:`Set a salary to get a target`}${e.salary>0?` · ${l.toFixed(1)} months of pay`:``}</div>
    </section>
    <section class="tile">
      <div class="tile-label"><i class="sw sw-tax"></i>Tax set aside</div>
      <div class="tile-value">${G(Math.max(0,e.vault))}</div>
      <div class="tile-sub">${G(e.ledger.taxSetAside)} set aside − ${G(e.taxPaid)} paid${e.vault<0?` · <span class="warn-text">paid more than set aside</span>`:``}</div>
      ${K()?`<a class="tile-foot" href="#/taxes">${R(`calendar`)} Q${u.quarter} ${u.taxYear} due ${w(u.due,!1)} · ${d===0?`today`:`in ${d} day${d===1?``:`s`}`}${f>0?` · about ${G(f)}`:``}</a>`:`<a class="tile-foot" href="#/taxes">${R(`tax`)} ${t.taxRatePct}% of every deposit</a>`}
    </section>
    <section class="tile">
      <div class="tile-label"><i class="sw sw-income"></i>Income this month</div>
      <div class="tile-value">${G(o)}</div>
      <div class="tile-sub">${m>0?`Typical month: ${G(m)} · ${se(e.suggestion.volatility).toLowerCase()}`:`Keep logging to see your typical month`}</div>
    </section>
  </div>

  <section class="card">
    <div class="card-head">
      <h2>Income vs. your steady salary</h2>
      <div class="seg" role="group" aria-label="Range">
        ${[6,12,24,0].map(e=>`<button class="${V.chartRange===e?`on`:``}" data-act="range" data-n="${e}" ${!U()&&(e===0||e>H)?`data-pro="1"`:``}>${e===0?`All`:e+`m`}${!U()&&(e===0||e>H)?R(`lock`,`tiny`):``}</button>`).join(``)}
      </div>
    </div>
    <div class="legend">
      <span><i class="sw sw-income"></i>Income</span>
      <span><i class="sw sw-salary line"></i>Salary</span>
      <span><i class="sw sw-buffer"></i>Buffer balance</span>
    </div>
    <div class="chart" data-chart="income"></div>
    <details class="table-view"><summary>Show as table</summary>${ot(e.ledger.months.slice(-(U()&&V.chartRange===0?999:Math.min(V.chartRange||999,U()?999:H))))}</details>
  </section>

  ${at(e)}

  <section class="card">
    <div class="card-head"><h2>Recent deposits</h2><a class="link" href="#/income">All income ${R(`chevR`,`tiny`)}</a></div>
    <ul class="rows">${p.map(t=>ct(t,e)).join(``)}</ul>
  </section>`:`
    ${it(e,a,s)}
    <section class="card empty-state">
      ${st()}
      <h2>Log your first deposit</h2>
      <p>Every time a client pays you, add it here. SteadyPay tells you exactly how much to put aside for taxes, how much is this month's pay, and how much tops up your buffer.</p>
      <div class="row center gap">
        <button class="btn primary" data-act="add-income">${R(`plus`)} Log income</button>
        <button class="btn" data-act="import-csv">${R(`upload`)} Import bank CSV</button>
      </div>
      <button class="link" data-act="load-sample">Or explore with sample data</button>
    </section>`}function it(e,t,n){return`
  <section class="card hero">
    <div class="hero-top">
      <div>
        <div class="eyebrow">Your steady salary · ${F(C(e.month))}</div>
        <div class="hero-amt">${e.salary>0?G(e.salary):`—`}<small>/month</small></div>
      </div>
      <div class="hero-actions">
        <button class="btn primary" data-act="add-income">${R(`plus`)} Log income</button>
        <button class="btn ghost" data-act="edit-salary">Adjust</button>
      </div>
    </div>
    ${e.salary>0?`<div class="meter big" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t)}" aria-label="Salary funded"><span style="width:${t}%"></span></div>`:``}
    <p class="hero-note">${n}</p>
  </section>`}function at(e){let t=e.suggestion;if(t.basis===`none`)return``;let n=B.settings.salaryAuto,r=t.basis===`history`?`Your last ${t.monthsUsed} complete months averaged <b>${G(t.average)}</b> (lowest ${G(t.low)}). After ${B.settings.taxRatePct}% tax and a ${B.settings.safetyPct}% safety margin, a salary you can keep paying is`:`From your estimate of ${G(t.average)} a month, after ${B.settings.taxRatePct}% tax and a ${B.settings.safetyPct}% safety margin, a starting salary is`;return`
  <section class="card insight">
    <div class="insight-icon">${R(`sparkle`)}</div>
    <div>
      <h2>Safe salary: ${G(t.salary)}/mo</h2>
      <p>${r} <b>${G(t.salary)}</b>.${t.basis===`history`?` Income pattern: ${se(t.volatility).toLowerCase()}.`:``}</p>
      ${n?`<p class="muted small">${R(`check`,`tiny ok`)} Auto-salary is on: this updates as you log income.</p>`:t.salary===e.salary?``:`<button class="btn small" data-act="use-suggested">Use ${G(t.salary)}</button>`}
    </div>
  </section>`}function ot(e){return`<div class="table-wrap"><table class="tbl">
    <thead><tr><th>Month</th><th>Income</th><th>Tax</th><th>Salary paid</th><th>From buffer</th><th>Buffer</th></tr></thead>
    <tbody>${[...e].reverse().map(e=>`<tr><td>${C(e.month,!0)}${e.open?` <span class="muted">(so far)</span>`:``}</td><td>${G(e.income)}</td><td>${G(e.tax)}</td><td>${G(e.paid)}${e.shortfall>0?` <span class="warn-text">−${G(e.shortfall)}</span>`:``}</td><td>${e.drawn?G(e.drawn):`—`}</td><td>${G(e.bufferEnd)}</td></tr>`).join(``)}</tbody>
  </table></div>`}function st(){return`<svg class="empty-art" viewBox="0 0 220 110" aria-hidden="true">
    <g class="ea-bars"><rect x="20" y="52" width="18" height="46" rx="4"/><rect x="48" y="22" width="18" height="76" rx="4"/><rect x="76" y="70" width="18" height="28" rx="4"/><rect x="104" y="36" width="18" height="62" rx="4"/><rect x="132" y="80" width="18" height="18" rx="4"/><rect x="160" y="44" width="18" height="54" rx="4"/></g>
    <path class="ea-line" d="M12 58H208"/><circle class="ea-dot" cx="208" cy="58" r="5"/>
  </svg>`}function ct(e,t){let n=t.ledger.splits.get(e.id)??{tax:0,salary:0,buffer:0};return`<li class="row-item">
    <button class="row-main" data-act="edit-income" data-id="${F(e.id)}" aria-label="Edit ${F(e.source||`deposit`)} ${F(W(e.amount))}">
      <span class="row-date">${F(w(e.date,!1))}</span>
      <span class="row-title">${F(e.source||`Deposit`)}${e.note?`<small>${F(e.note)}</small>`:``}</span>
      <span class="row-amt">${W(e.amount)}</span>
    </button>
    <div class="row-split">
      ${z([{cls:`seg-tax`,value:n.tax,label:`Tax`},{cls:`seg-salary`,value:n.salary,label:`Salary`},{cls:`seg-buffer`,value:n.buffer,label:`Buffer`}],W)}
      <span class="split-legend">${G(n.tax)} tax · ${G(n.salary)} pay · ${G(n.buffer)} buffer</span>
    </div>
  </li>`}function lt(e){let t=[...B.incomes].sort((e,t)=>e.date<t.date?1:-1),n=f(e.month,-11),r=U()?t:t.filter(e=>u(e.date)>=n),i=t.length-r.length,a=d(e.today),s=B.incomes.filter(e=>d(e.date)===a),c=0,l=0,p=0;for(let t of s){let n=e.ledger.splits.get(t.id);n&&(c+=n.tax,l+=n.salary,p+=n.buffer)}let m=new Map;for(let e of r){let t=u(e.date);m.has(t)||m.set(t,[]),m.get(t).push(e)}return`
  <div class="toolbar">
    <button class="btn primary" data-act="add-income">${R(`plus`)} Log income</button>
    <button class="btn" data-act="import-csv">${R(`upload`)} Import CSV</button>
    <button class="btn" data-act="export-csv">${R(`download`)} Export CSV</button>
  </div>
  <section class="card">
    <div class="card-head"><h2>${a} so far: ${G(o(s.map(e=>e.amount)))}</h2></div>
    ${z([{cls:`seg-tax`,value:c,label:`Tax set aside`},{cls:`seg-salary`,value:l,label:`Paid as salary`},{cls:`seg-buffer`,value:p,label:`To buffer`}],W,!0)}
    <div class="legend">
      <span><i class="sw sw-tax"></i>Tax ${G(c)}</span>
      <span><i class="sw sw-salary"></i>Salary ${G(l)}</span>
      <span><i class="sw sw-buffer"></i>Buffer ${G(p)}</span>
    </div>
  </section>
  ${r.length===0?`<section class="card empty-state">${st()}<h2>No income logged yet</h2><p>Add deposits as they land, or import a CSV from your bank. Only the date and amount are needed.</p><button class="link" data-act="load-sample">Explore with sample data</button></section>`:``}
  ${[...m.entries()].map(([t,n])=>`
    <section class="card">
      <div class="card-head"><h2>${C(t,!0)}</h2><span class="muted">${G(o(n.map(e=>e.amount)))}</span></div>
      <ul class="rows">${n.map(t=>ct(t,e)).join(``)}</ul>
    </section>`).join(``)}
  ${i>0?ut(`${i} older deposit${i===1?` is`:`s are`} safely stored`,`Unlock multi-year history to browse, chart and export every year.`):``}`}function ut(e,t){return`<section class="card locked">
    <div class="lock-icon">${R(`lock`)}</div>
    <div><h2>${F(e)}</h2><p>${F(t)}</p><button class="btn primary small" data-act="go-pro">See SteadyPay Pro</button></div>
  </section>`}function dt(e){let t=V.budgetMonth,n=le(B.categories,B.expenses,t),r=n.filter(e=>!e.category.business),i=n.filter(e=>e.category.business),a=de(B.categories),s=o(r.map(e=>e.spent)),c=B.expenses.filter(e=>u(e.date)===t).sort((e,t)=>e.date<t.date?1:-1),l=new Map(B.categories.map(e=>[e.id,e.name])),d=U()?`0000-00`:f(e.month,-11),p=e.salary>0?a/e.salary:0,m=e=>{let t=e.ratio,n=t>1?`over`:t>.85?`near`:`ok`,r=t>1?`${G(-e.remaining)} over`:e.category.budget>0?`${G(e.remaining)} left`:e.spent>0?`no budget set`:``;return`<li class="cat ${n}">
      <button class="cat-main" data-act="edit-cat" data-id="${F(e.category.id)}">
        <span class="cat-name">${F(e.category.name)}</span>
        <span class="cat-nums"><b>${G(e.spent)}</b>${e.category.budget>0?` / ${G(e.category.budget)}`:``}</span>
      </button>
      <div class="meter ${n}"><span style="width:${Math.min(100,(Number.isFinite(t)?t:1)*100)}%"></span></div>
      <div class="cat-sub">${n===`over`?R(`info`,`tiny`):``}${F(r)}</div>
    </li>`};return`
  <div class="toolbar">
    <div class="month-nav">
      <button class="icon-btn" data-act="month-prev" aria-label="Previous month" ${f(t,-1)<d?`disabled`:``}>${R(`chevL`)}</button>
      <b>${C(t,!0)}</b>
      <button class="icon-btn" data-act="month-next" aria-label="Next month" ${t>=e.month?`disabled`:``}>${R(`chevR`)}</button>
    </div>
    <button class="btn primary" data-act="add-expense">${R(`plus`)} Expense</button>
    <button class="btn" data-act="add-cat">${R(`plus`)} Category</button>
  </div>
  <section class="card">
    <div class="budget-sum">
      <div><div class="tile-label">Spent (personal)</div><div class="tile-value">${G(s)}</div><div class="tile-sub">of ${G(a)} monthly budget</div></div>
      <div><div class="tile-label">Your salary</div><div class="tile-value">${e.salary>0?G(e.salary):`—`}</div>
      <div class="tile-sub">${e.salary>0?p>1?`<span class="warn-text">Budget is ${G(a-e.salary)} more than your salary</span>`:`Budget uses ${Math.round(p*100)}% of your salary`:`Set a salary to compare`}</div></div>
    </div>
  </section>
  <section class="card">
    <div class="card-head"><h2>Personal</h2><span class="muted small">Tap a category to edit</span></div>
    <ul class="cats">${r.map(m).join(``)}</ul>
  </section>
  ${i.length?`<section class="card">
    <div class="card-head"><h2>Business expenses</h2><span class="muted small">${K()?`Lower your tax estimate`:`Tracked separately`}</span></div>
    <ul class="cats">${i.map(m).join(``)}</ul>
  </section>`:``}
  <section class="card">
    <div class="card-head"><h2>Expenses in ${C(t)}</h2><span class="muted">${G(o(c.map(e=>e.amount)))}</span></div>
    ${c.length?`<ul class="rows">${c.map(e=>`<li class="row-item"><button class="row-main" data-act="edit-expense" data-id="${F(e.id)}">
      <span class="row-date">${F(w(e.date,!1))}</span>
      <span class="row-title">${F(l.get(e.categoryId)??`Uncategorized`)}${e.note?`<small>${F(e.note)}</small>`:``}</span>
      <span class="row-amt">${W(e.amount)}</span></button></li>`).join(``)}</ul>`:`<p class="muted empty-line">No expenses logged for ${C(t)}. Budgets work fine without logging every coffee: log the big ones, or import your bank CSV.</p>`}
  </section>`}function ft(e,t){let n=ge({currentYearEstimate:(e===t.taxYear?t.estimate:k({netProfit:t.projectedProfit,status:B.settings.filingStatus,w2Wages:B.settings.w2Wages,stateRate:0,taxYear:e})).federalTotal,priorYearTax:B.settings.priorYearTax,priorYearAGI:B.settings.priorYearAGI,status:B.settings.filingStatus});return _e(n,[1,2,3,4].map(t=>o(B.taxPayments.filter(n=>n.taxYear===e&&n.quarter===t).map(e=>e.amount)))).map(e=>({...e,required:n}))}function X(e,t,n,r=``){return`<label class="field"><span>${n}</span><input name="${e}" data-set="${e}" data-money inputmode="decimal" autocomplete="off" value="${t?F((t/100).toFixed(2).replace(/\.00$/,``)):``}" placeholder="0">${r?`<small>${r}</small>`:``}</label>`}function pt(e){let t=B.settings;if(!K())return mt(e);let n=e.estimate,r=A(n),i=x(e.today),a=V.plannerYear||i.taxYear,o=ft(a,e),s=b(a),c=(e,t,n=``)=>`<tr class="${n}"><td>${e}</td><td>${W(t)}</td></tr>`;return`
  <div class="notice">${R(`info`)}<p><b>Estimate, not tax advice.</b> SteadyPay uses ${O(e.taxYear).year} IRS figures, the standard deduction and no credits or QBI deduction, so it usually leans high. Confirm with a tax professional or the IRS Tax Withholding Estimator before you pay.</p></div>

  <section class="card next-due">
    <div>
      <div class="eyebrow">Next estimated payment · Q${i.quarter} ${i.taxYear}</div>
      <div class="hero-amt">${w(i.due)}</div>
      <p class="muted">${S(e.today,i.due)} days away · covers income earned ${F(i.covers)}${i.quarter===4?` ${i.taxYear}`:``}</p>
    </div>
    <div class="next-amt">
      <div class="tile-label">Suggested payment</div>
      <div class="tile-value">${G(o[i.quarter-1]?.dueNow??0)}</div>
      <div class="tile-sub">Tax set aside: ${G(Math.max(0,e.vault))}</div>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>${e.taxYear} tax estimate</h2><span class="muted small">Updates as you log income</span></div>
    <form class="grid-form" data-form="tax" onsubmit="return false">
      <label class="field"><span>Filing status</span><select data-set="filingStatus">${Object.keys(E).map(e=>`<option value="${e}" ${t.filingStatus===e?`selected`:``}>${E[e]}</option>`).join(``)}</select></label>
      <label class="field"><span>Profit projection</span><select data-set="projection"><option value="annualize" ${t.projection===`annualize`?`selected`:``}>From my income so far</option><option value="manual" ${t.projection===`manual`?`selected`:``}>I'll enter it</option></select></label>
      ${t.projection===`manual`?X(`expectedAnnualProfit`,t.expectedAnnualProfit,`Expected ${e.taxYear} profit`,`Income minus business expenses`):`<div class="field static"><span>Projected ${e.taxYear} profit</span><b>${G(e.projectedProfit)}</b><small>${G(e.ytdIncome)} income − ${G(e.ytdBusiness)} business expenses, annualized</small></div>`}
      ${X(`w2Wages`,t.w2Wages,`W-2 wages (if any)`,`From a day job; taxed through withholding`)}
      <label class="field"><span>State/local rate %</span><input data-set="stateRatePct" inputmode="decimal" value="${t.stateRatePct||``}" placeholder="0"><small>Flat add-on, optional</small></label>
      ${X(`priorYearTax`,t.priorYearTax,`${e.taxYear-1} total tax (optional)`,`Enables the safe-harbor amount`)}
      ${t.priorYearTax?X(`priorYearAGI`,t.priorYearAGI,`${e.taxYear-1} AGI`,t.filingStatus===`mfs`?`Over $75k → 110% rule`:`Over $150k → 110% rule`):``}
    </form>
    <div class="estimate">
      <table class="tbl compact">
        ${c(`Self-employment tax (15.3% × 92.35%)`,n.se.seTax)}
        ${n.se.additionalMedicare?c(`Additional Medicare tax (0.9%)`,n.se.additionalMedicare):``}
        ${c(`Federal income tax${t.w2Wages?` on this income`:``}`,n.incomeTaxOnSE)}
        ${n.stateTax?c(`State/local (flat)`,n.stateTax):``}
        ${c(`Estimated total`,n.total,`total`)}
      </table>
      <div class="rate-box">
        <div class="tile-label">Set aside from each deposit</div>
        <div class="tile-value">${r}%</div>
        <div class="tile-sub">Effective ${(n.effectiveRate*100).toFixed(1)}% · top bracket ${(n.marginalRate*100).toFixed(0)}%</div>
        ${r===t.taxRatePct?`<p class="small ok-text">${R(`check`,`tiny`)} You're using this rate</p>`:`<button class="btn primary small" data-act="apply-rate" data-rate="${r}">Use ${r}% (now ${t.taxRatePct}%)</button>`}
      </div>
    </div>
    <details class="explain"><summary>How this is calculated</summary>
      <ol>
        <li>Net earnings = profit ${G(n.netProfit)} × 92.35% = ${G(n.se.netEarnings)}.</li>
        <li>SE tax = 12.4% social security (up to the ${G(O(e.taxYear).ssWageBase*100)} wage base) + 2.9% Medicare = ${W(n.se.seTax)}.</li>
        <li>Taxable income = profit${t.w2Wages?` + W-2 wages`:``} − half of SE tax (${G(n.se.deductibleHalf)}) − standard deduction (${G(n.standardDeduction)}) = ${G(n.taxableIncome)}.</li>
        <li>Income tax from the ${O(e.taxYear).year} ${E[t.filingStatus].toLowerCase()} rate schedule${t.w2Wages?`, counting only the extra tax your freelance income adds`:``} = ${W(n.incomeTaxOnSE)}.</li>
      </ol>
      <p class="muted small">Sources: ${O(e.taxYear).year===2027?`Rev. Proc. 2026-35, SSA 2027 fact sheet`:`IRS Form 1040-ES (2026), Rev. Proc. 2025-32`}, IRS Topic 554 and Topic 560.</p>
    </details>
  </section>

  <section class="card">
    <div class="card-head"><h2>Quarterly planner</h2>
      <div class="seg">${[i.taxYear-1,i.taxYear,i.taxYear+1].filter(e=>e>=2026).map(e=>`<button class="${e===a?`on`:``}" data-act="plan-year" data-y="${e}">${e}</button>`).join(``)}</div>
    </div>
    ${U()?`
    <div class="table-wrap"><table class="tbl planner">
      <thead><tr><th>Quarter</th><th>Due</th><th>Target to date</th><th>Paid</th><th>Still to pay</th><th></th></tr></thead>
      <tbody>${o.map((t,n)=>{let r=s[n];return`<tr class="${r.due<e.today?`past`:``}"><td>Q${t.quarter}<small>${F(r.covers)}</small></td><td>${w(r.due)}</td><td>${G(t.cumulativeTarget)}</td><td>${t.paidThis?G(t.paidThis):`—`}</td><td><b>${G(t.dueNow)}</b></td><td><button class="btn small" data-act="add-payment" data-y="${a}" data-q="${t.quarter}" data-amt="${t.dueNow}">${t.paidThis?`Add`:`Record`}</button></td></tr>`}).join(``)}</tbody>
    </table></div>
    <p class="muted small">Required ${a} total: ${G(o[0]?.required??0)} (${B.settings.priorYearTax?`safe harbor: smaller of 90% of this year or 100/110% of last year`:`90% of this year’s estimated federal tax`}), split into four equal installments. Missed amounts roll into the next quarter. The January payment is optional if you file and pay in full by Feb 1.</p>
    ${B.taxPayments.filter(e=>e.taxYear===a).length?`<ul class="rows">${B.taxPayments.filter(e=>e.taxYear===a).sort((e,t)=>e.date<t.date?-1:1).map(e=>`<li class="row-item"><div class="row-main static"><span class="row-date">${w(e.date,!1)}</span><span class="row-title">Q${e.quarter} payment${e.note?`<small>${F(e.note)}</small>`:``}</span><span class="row-amt">${W(e.amount)}</span></div><button class="icon-btn" data-act="del-payment" data-id="${F(e.id)}" aria-label="Delete payment">${R(`trash`)}</button></li>`).join(``)}</ul>`:``}
    <div class="row gap"><button class="btn" data-act="pdf">${R(`file`)} Export PDF summary</button></div>
    `:`
    <div class="preview-lock">
      <table class="tbl planner blurred" aria-hidden="true"><tbody>${s.map(e=>`<tr><td>Q${e.quarter}</td><td>${w(e.due)}</td><td>$0,000</td><td>$0,000</td></tr>`).join(``)}</tbody></table>
      <div class="lock-over">${R(`lock`)}<b>Quarter planner is a Pro feature</b><p>Track what you owe and paid each quarter, catch up missed payments, and use the safe-harbor rule.</p><button class="btn primary small" data-act="go-pro">See SteadyPay Pro</button></div>
    </div>`}
  </section>

  <section class="card">
    <div class="card-head"><h2>Due dates</h2><span class="muted small">Form 1040-ES · calendar-year filers</span></div>
    <ul class="dues">${[...b(i.taxYear),...b(i.taxYear+1)].filter((e,t,n)=>n.findIndex(t=>t.due===e.due)===t).map(t=>{let n=S(e.today,t.due);return`<li class="${n<0?`past`:t.due===i.due?`next`:``}"><span class="due-date">${w(t.due)}</span><span>Q${t.quarter} ${t.taxYear}<small>${F(t.covers)}</small></span><span class="muted">${n<0?`passed`:n===0?`today`:`in ${n}d`}</span></li>`}).join(``)}</ul>
    <p class="muted small">If a date falls on a weekend or legal holiday, the IRS moves it to the next business day (already applied). Pay at irs.gov/payments (IRS Direct Pay or EFTPS).</p>
  </section>`}function mt(e){let t=B.settings;return`
  <div class="notice">${R(`info`)}<p><b>Set-aside mode.</b> Tax rules differ by country, so SteadyPay keeps it simple: choose the share of each deposit to put aside, then record payments when you pay. Check your local tax office for the right rate.</p></div>
  <section class="card">
    <div class="card-head"><h2>Set-aside rate</h2></div>
    <form class="grid-form" onsubmit="return false">
      <label class="field"><span>Percent of every deposit</span><input data-set="taxRatePct" inputmode="decimal" value="${t.taxRatePct}"><small>Common starting points: 20–30%</small></label>
      <div class="field static"><span>Set aside so far</span><b>${G(e.ledger.taxSetAside)}</b><small>${G(e.taxPaid)} paid · ${G(Math.max(0,e.vault))} waiting</small></div>
    </form>
  </section>
  <section class="card">
    <div class="card-head"><h2>Payments</h2><button class="btn small" data-act="add-payment" data-y="${d(e.today)}" data-q="1" data-amt="0">${R(`plus`)} Record payment</button></div>
    ${B.taxPayments.length?`<ul class="rows">${[...B.taxPayments].sort((e,t)=>e.date<t.date?1:-1).map(e=>`<li class="row-item"><div class="row-main static"><span class="row-date">${w(e.date,!1)}</span><span class="row-title">Tax payment${e.note?`<small>${F(e.note)}</small>`:``}</span><span class="row-amt">${W(e.amount)}</span></div><button class="icon-btn" data-act="del-payment" data-id="${F(e.id)}" aria-label="Delete payment">${R(`trash`)}</button></li>`).join(``)}</ul>`:`<p class="muted empty-line">No payments recorded yet.</p>`}
    ${U()?`<button class="btn" data-act="pdf">${R(`file`)} Export PDF summary</button>`:``}
  </section>`}function ht(e){let t=B.settings;return B.license,`
  <section class="card">
    <div class="card-head"><h2>Pay yourself a salary</h2></div>
    <form class="grid-form" onsubmit="return false">
      <label class="field check"><input type="checkbox" data-set="salaryAuto" ${t.salaryAuto?`checked`:``}><span>Auto-salary from my income history<small>Recalculates as you log income (currently ${G(e.suggestion.salary)})</small></span></label>
      ${t.salaryAuto?``:X(`salary`,t.salary,`Monthly salary`)}
      <label class="field"><span>Look-back window</span><select data-set="trailingMonths">${[3,6,9,12].map(e=>`<option value="${e}" ${t.trailingMonths===e?`selected`:``}>${e} months</option>`).join(``)}</select></label>
      <label class="field"><span>Safety margin %</span><input data-set="safetyPct" inputmode="decimal" value="${t.safetyPct}"><small>Salary = average after tax minus this</small></label>
      <label class="field"><span>Buffer target</span><select data-set="bufferMonths">${[1,2,3,4,6,9,12].map(e=>`<option value="${e}" ${t.bufferMonths===e?`selected`:``}>${e} month${e>1?`s`:``} of salary</option>`).join(``)}</select></label>
      ${X(`openingBuffer`,t.openingBuffer,`Savings you started with`,`Counts toward your buffer`)}
      ${X(`expectedMonthlyIncome`,t.expectedMonthlyIncome,`Typical monthly income (estimate)`,`Used until you have 2+ months of history`)}
    </form>
  </section>
  <section class="card">
    <div class="card-head"><h2>Region & taxes</h2></div>
    <form class="grid-form" onsubmit="return false">
      <label class="field"><span>Tax mode</span><select data-set="mode"><option value="us" ${t.mode===`us`?`selected`:``}>United States (1099 / self-employed)</option><option value="generic" ${t.mode===`generic`?`selected`:``}>Other country (simple set-aside)</option></select></label>
      <label class="field"><span>Currency</span><select data-set="currency">${[`USD`,`CAD`,`GBP`,`EUR`,`AUD`,`NZD`,`IDR`,`INR`,`PHP`,`SGD`,`MXN`,`BRL`,`ZAR`,`JPY`].map(e=>`<option ${t.currency===e?`selected`:``}>${e}</option>`).join(``)}</select></label>
      <label class="field"><span>Tax set-aside %</span><input data-set="taxRatePct" inputmode="decimal" value="${t.taxRatePct}"><small>${K()?`Estimator suggests ${A(e.estimate)}%`:`Of every deposit`}</small></label>
    </form>
  </section>
  <section class="card">
    <div class="card-head"><h2>Appearance</h2></div>
    <div class="seg wide">${[`system`,`light`,`dark`].map(e=>`<button class="${t.theme===e?`on`:``}" data-act="set-theme" data-t="${e}">${e[0].toUpperCase()+e.slice(1)}</button>`).join(``)}</div>
  </section>
  
  <section class="card">
    <div class="card-head"><h2>Your data</h2><span class="muted small">${R(`shield`,`tiny`)} Stored only in this browser</span></div>
    <div class="row wrap gap">
      <button class="btn" data-act="backup">${R(`download`)} Backup (JSON)</button>
      <button class="btn" data-act="restore">${R(`upload`)} Restore backup</button>
      <button class="btn" data-act="export-csv">${R(`download`)} Export CSV</button>
      <button class="btn" data-act="import-csv">${R(`upload`)} Import CSV</button>
      ${U()?`<button class="btn" data-act="pdf">${R(`file`)} PDF summary</button>`:``}
    </div>
    <p class="muted small">No account, no bank login, no tracking. Back up now and then; clearing browser data deletes your records.</p>
    <div class="row wrap gap danger-zone">
      ${B.sample?`<button class="btn" data-act="clear-sample">Clear sample data</button>`:`<button class="btn" data-act="load-sample">Load sample data</button>`}
      <button class="btn danger" data-act="erase">${R(`trash`)} Erase everything</button>
    </div>
  </section>
  <p class="muted small center about">SteadyPay 1.0.0 · Works offline · Estimates are not tax, legal or financial advice.</p>`}function gt(){return`<ul class="checks">
    <li>${R(`check`,`tiny`)} <b>Quarterly tax planner</b>: what to pay each quarter, safe-harbor, catch-ups</li>
    <li>${R(`check`,`tiny`)} <b>Multi-year history</b>: browse and chart every year, not just the last 12 months</li>
    <li>${R(`check`,`tiny`)} <b>PDF summary</b>: a clean yearly report for you or your accountant</li>
  </ul>
  <p class="muted small">$29 once (lifetime) or $4/month. One price, no bank login, data stays yours.</p>`}var Z={mode:`us`,currency:`USD`,status:`single`,annual:0,monthlyNeed:0,bufferMonths:3,savings:0,rate:25};function _t(){let e=V.obStep,t=`<div class="ob-dots" aria-hidden="true">${[0,1,2,3].map(t=>`<i class="${t<=e?`on`:``}"></i>`).join(``)}</div>`,n=``;if(e===0)n=`
      <div class="ob-logo">${tt()}</div>
      <h1>Steady pay from <span class="hl">unsteady</span> income.</h1>
      <p class="lead">For freelancers, creators and gig workers. Know what to set aside for taxes, pay yourself a calm monthly salary, and build a buffer for slow months.</p>
      <ul class="ob-points">
        <li>${R(`shield`)}<span><b>Private by design.</b> No account, no bank login. Everything stays on this device.</span></li>
        <li>${R(`wifiOff`)}<span><b>Works offline.</b> Install it like an app.</span></li>
        <li>${R(`sparkle`)}<span><b>Two-minute setup.</b> Three questions, then you're done.</span></li>
      </ul>
      <div class="ob-actions"><button class="btn primary big" data-act="ob-next">Get started</button><button class="link" data-act="load-sample">Explore with sample data</button></div>`;else if(e===1)n=`
      <h2>Where do you pay taxes?</h2>
      <div class="choice">
        <button class="choice-card ${Z.mode===`us`?`on`:``}" data-act="ob-mode" data-v="us"><b>United States</b><span>1099 / self-employed. Federal estimate, quarterly due dates.</span></button>
        <button class="choice-card ${Z.mode===`generic`?`on`:``}" data-act="ob-mode" data-v="generic"><b>Somewhere else</b><span>Simple percentage set-aside in your currency.</span></button>
      </div>
      ${Z.mode===`generic`?`<label class="field"><span>Currency</span><select id="ob-currency">${[`EUR`,`GBP`,`CAD`,`AUD`,`NZD`,`IDR`,`INR`,`PHP`,`SGD`,`MXN`,`BRL`,`ZAR`,`JPY`,`USD`].map(e=>`<option ${Z.currency===e?`selected`:``}>${e}</option>`).join(``)}</select></label>`:``}
      <div class="ob-actions"><button class="btn primary big" data-act="ob-next">Continue</button><button class="link" data-act="ob-back">Back</button></div>`;else if(e===2){let e=Z.annual>0?k({netProfit:Z.annual,status:Z.status,taxYear:d(l())}):null,t=e?A(e):Z.rate;n=`
      <h2>${Z.mode===`us`?`Your taxes, roughly`:`Your set-aside`}</h2>
      ${Z.mode===`us`?`
      <label class="field"><span>Filing status</span><select id="ob-status">${Object.keys(E).map(e=>`<option value="${e}" ${Z.status===e?`selected`:``}>${E[e]}</option>`).join(``)}</select></label>
      <label class="field"><span>What might you earn this year, after business costs?</span><input id="ob-annual" inputmode="decimal" placeholder="e.g. 65,000" value="${Z.annual?Z.annual/100:``}" autofocus><small>A guess is fine. You can change it anytime.</small></label>
      <div class="ob-result" id="ob-rate">${e?`Set aside <b>${t}%</b> of every deposit <span class="muted">(≈ ${G(e.total)} federal for the year)</span>`:`Enter an amount to see your set-aside rate.`}</div>`:`<label class="field"><span>Percent of each deposit to put aside for tax</span><input id="ob-rate-in" inputmode="decimal" value="${Z.rate}" autofocus><small>Common starting points are 20–30%. Check your local rules.</small></label>`}
      <div class="ob-actions"><button class="btn primary big" data-act="ob-next">Continue</button><button class="link" data-act="ob-back">Back</button></div>`}else n=`
      <h2>Your steady salary</h2>
      <label class="field"><span>What do you need each month to live comfortably?</span><input id="ob-need" inputmode="decimal" placeholder="e.g. 3,800" value="${Z.monthlyNeed?Z.monthlyNeed/100:``}" autofocus><small>Leave empty and SteadyPay will suggest one from your income.</small></label>
      <label class="field"><span>Buffer for slow months</span><select id="ob-buffer">${[1,2,3,4,6].map(e=>`<option value="${e}" ${Z.bufferMonths===e?`selected`:``}>${e} month${e>1?`s`:``} of salary</option>`).join(``)}</select></label>
      <label class="field"><span>Savings you already have for this (optional)</span><input id="ob-savings" inputmode="decimal" placeholder="0" value="${Z.savings?Z.savings/100:``}"></label>
      <div class="ob-actions"><button class="btn primary big" data-act="ob-finish">Start using SteadyPay</button><button class="link" data-act="ob-back">Back</button></div>`;return`<div class="ob"><div class="ob-card">${e>0?t:``}${n}</div><p class="ob-foot">Estimates only, not tax advice.</p></div>`}function Q(){let e=e=>document.getElementById(e)?.value;e(`ob-currency`)&&(Z.currency=e(`ob-currency`)),e(`ob-status`)&&(Z.status=e(`ob-status`)),e(`ob-annual`)!=null&&(Z.annual=Math.max(0,n(e(`ob-annual`))??0)),e(`ob-rate-in`)!=null&&(Z.rate=Math.min(90,Math.max(0,Number(e(`ob-rate-in`))||0))),e(`ob-need`)!=null&&(Z.monthlyNeed=Math.max(0,n(e(`ob-need`))??0)),e(`ob-buffer`)&&(Z.bufferMonths=Number(e(`ob-buffer`))),e(`ob-savings`)!=null&&(Z.savings=Math.max(0,n(e(`ob-savings`))??0))}function vt(){return`<datalist id="sources">${[...new Set(B.incomes.map(e=>e.source).filter(Boolean))].slice(0,30).map(e=>`<option value="${F(e)}">`).join(``)}</datalist>`}function yt(e){let t=e;L(`
    <form>
      <header><h2>${t?`Edit deposit`:`Log income`}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <label class="field big-amt"><span>Amount received</span><input name="amount" inputmode="decimal" required autofocus placeholder="0.00" value="${t?(t.amount/100).toFixed(2):``}" autocomplete="off"></label>
      <div class="two">
        <label class="field"><span>Date</span><input type="date" name="date" required value="${t?t.date:l()}"></label>
        <label class="field"><span>From</span><input name="source" list="sources" placeholder="Client or platform" value="${F(t?.source??``)}" maxlength="80"></label>
      </div>
      <label class="field"><span>Note (optional)</span><input name="note" value="${F(t?.note??``)}" maxlength="140"></label>
      ${vt()}
      <p class="form-error" role="alert"></p>
      <footer>
        ${t?`<button type="button" class="btn danger ghost" data-act-dlg="delete">${R(`trash`)} Delete</button>`:`<span></span>`}
        <button class="btn primary">${t?`Save`:`Add & split`}</button>
      </footer>
    </form>`,{onOpen:e=>{e.querySelector(`[data-act-dlg="delete"]`)?.addEventListener(`click`,()=>{confirm(`Delete this deposit?`)&&(q(e=>e.incomes=e.incomes.filter(e=>e.id!==t.id)),e.close(),I(`Deposit deleted`))})},onSubmit:e=>{let r=n(String(e.get(`amount`))),i=String(e.get(`date`));if(r==null||r<=0)return`Enter the amount you received.`;if(!ne(i))return`Pick a date.`;let a={id:t?.id??j(),date:i,amount:r,source:String(e.get(`source`)??``).trim(),note:String(e.get(`note`)??``).trim()||void 0};q(e=>{e.incomes=e.incomes.filter(e=>e.id!==a.id),e.incomes.push(a)}),t?I(`Saved`):bt(a)}})}function bt(e){let t=J(),n=t.ledger.splits.get(e.id);if(!n)return;let r=(e,t,n,r)=>`<li><i class="sw ${e}"></i><span><b>${t}</b><small>${r}</small></span><strong>${W(n)}</strong></li>`;L(`
    <form>
      <header><h2>Where ${W(e.amount)} goes</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      ${z([{cls:`seg-tax`,value:n.tax,label:`Tax`},{cls:`seg-salary`,value:n.salary,label:`Salary`},{cls:`seg-buffer`,value:n.buffer,label:`Buffer`}],W,!0)}
      <ul class="receipt">
        ${r(`sw-tax`,`Move to tax savings`,n.tax,`${B.settings.taxRatePct}% of this deposit`)}
        ${r(`sw-salary`,`This month's pay`,n.salary,t.ledger.stillNeededThisMonth>0?`${G(t.ledger.stillNeededThisMonth)} still needed this month`:`Salary fully funded`)}
        ${r(`sw-buffer`,`Top up your buffer`,n.buffer,n.buffer>0?`Covers future slow months`:`Nothing extra this time`)}
      </ul>
      <footer><span class="muted small">Tip: keep a separate savings account for tax.</span><button class="btn primary" autofocus>Done</button></footer>
    </form>`)}function xt(e){let t=e;if(!B.categories.length)return I(`Add a category first`);let r=V.budgetMonth===u(l())?l():`${V.budgetMonth}-01`;L(`
    <form>
      <header><h2>${t?`Edit expense`:`Add expense`}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <label class="field big-amt"><span>Amount</span><input name="amount" inputmode="decimal" required autofocus placeholder="0.00" value="${t?(t.amount/100).toFixed(2):``}"></label>
      <div class="two">
        <label class="field"><span>Date</span><input type="date" name="date" required value="${t?.date??r}"></label>
        <label class="field"><span>Category</span><select name="cat">${B.categories.map(e=>`<option value="${F(e.id)}" ${t?.categoryId===e.id?`selected`:``}>${F(e.name)}${e.business?` (business)`:``}</option>`).join(``)}</select></label>
      </div>
      <label class="field"><span>Note (optional)</span><input name="note" value="${F(t?.note??``)}" maxlength="140"></label>
      <p class="form-error" role="alert"></p>
      <footer>${t?`<button type="button" class="btn danger ghost" data-act-dlg="delete">${R(`trash`)} Delete</button>`:`<span></span>`}<button class="btn primary">Save</button></footer>
    </form>`,{onOpen:e=>e.querySelector(`[data-act-dlg="delete"]`)?.addEventListener(`click`,()=>{q(e=>e.expenses=e.expenses.filter(e=>e.id!==t.id)),e.close()}),onSubmit:e=>{let r=n(String(e.get(`amount`)));if(r==null||r<=0)return`Enter an amount.`;let i=String(e.get(`date`));if(!ne(i))return`Pick a date.`;let a={id:t?.id??j(),date:i,amount:r,categoryId:String(e.get(`cat`)),note:String(e.get(`note`)??``).trim()||void 0};q(e=>{e.expenses=e.expenses.filter(e=>e.id!==a.id),e.expenses.push(a)})}})}function St(e){let t=e?B.categories.find(t=>t.id===e):void 0;L(`
    <form>
      <header><h2>${t?`Edit category`:`New category`}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <label class="field"><span>Name</span><input name="name" required maxlength="40" value="${F(t?.name??``)}" autofocus></label>
      <label class="field"><span>Monthly budget</span><input name="budget" inputmode="decimal" value="${t?t.budget/100:``}" placeholder="0"></label>
      <label class="field check"><input type="checkbox" name="business" ${t?.business?`checked`:``}><span>Business expense<small>${K()?`Lowers your tax estimate (deductible costs)`:`Tracked separately from personal spending`}</small></span></label>
      <p class="form-error" role="alert"></p>
      <footer>${t?`<button type="button" class="btn danger ghost" data-act-dlg="delete">${R(`trash`)} Delete</button>`:`<span></span>`}<button class="btn primary">Save</button></footer>
    </form>`,{onOpen:e=>e.querySelector(`[data-act-dlg="delete"]`)?.addEventListener(`click`,()=>{let n=B.expenses.filter(e=>e.categoryId===t.id).length;confirm(n?`Delete "${t.name}" and its ${n} expense${n>1?`s`:``}?`:`Delete "${t.name}"?`)&&(q(e=>{e.categories=e.categories.filter(e=>e.id!==t.id),e.expenses=e.expenses.filter(e=>e.categoryId!==t.id)}),e.close())}),onSubmit:e=>{let r=String(e.get(`name`)??``).trim();if(!r)return`Give it a name.`;let i=Math.max(0,n(String(e.get(`budget`)??``))??0),a=e.get(`business`)===`on`;q(e=>{t?Object.assign(e.categories.find(e=>e.id===t.id),{name:r,budget:i,business:a}):e.categories.push({id:j(),name:r,budget:i,business:a})})}})}function Ct(e){L(`
    <form>
      <header><h2>Your monthly salary</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <p class="muted">This is what you pay yourself every month, no matter what came in. Good months fill your buffer; slow months draw from it.</p>
      <label class="field check"><input type="checkbox" name="auto" ${B.settings.salaryAuto?`checked`:``}><span>Use the safe salary SteadyPay suggests<small>Currently ${G(e.suggestion.salary)}${e.suggestion.basis===`history`?`, from your last ${e.suggestion.monthsUsed} months`:``}</small></span></label>
      <label class="field big-amt"><span>Or set your own</span><input name="salary" inputmode="decimal" value="${B.settings.salary?B.settings.salary/100:``}" placeholder="${e.suggestion.salary/100||``}"></label>
      <footer><span></span><button class="btn primary">Save</button></footer>
    </form>`,{onSubmit:t=>{let r=n(String(t.get(`salary`)??``)),i=t.get(`auto`)===`on`;q(t=>{r&&r>0&&r!==B.settings.salary?(t.settings.salary=r,t.settings.salaryAuto=!1):(t.settings.salaryAuto=i,!i&&!t.settings.salary&&(t.settings.salary=e.suggestion.salary))})}})}function wt(e,t,r){L(`
    <form>
      <header><h2>Record a tax payment</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <label class="field big-amt"><span>Amount paid</span><input name="amount" inputmode="decimal" required autofocus value="${r>0?(r/100).toFixed(2):``}"></label>
      <div class="two">
        <label class="field"><span>Date paid</span><input type="date" name="date" required value="${l()}"></label>
        ${K()?`<label class="field"><span>Applies to</span><select name="q">${[1,2,3,4].map(n=>`<option value="${n}" ${n===t?`selected`:``}>Q${n} ${e}</option>`).join(``)}</select></label>`:`<input type="hidden" name="q" value="1">`}
      </div>
      <label class="field"><span>Note (optional)</span><input name="note" maxlength="80" placeholder="${K()?`e.g. IRS Direct Pay confirmation #`:``}"></label>
      <p class="form-error" role="alert"></p>
      <footer><span></span><button class="btn primary">Save payment</button></footer>
    </form>`,{onSubmit:t=>{let r=n(String(t.get(`amount`)));if(r==null||r<=0)return`Enter the amount you paid.`;let i=String(t.get(`date`)),a={id:j(),taxYear:K()?e:d(i),quarter:Number(t.get(`q`)),date:i,amount:r,note:String(t.get(`note`)??``).trim()||void 0};q(e=>e.taxPayments.push(a)),I(`Payment recorded`)}})}function $(){L(`
    <form>
      <header><h2>SteadyPay Pro</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      ${gt()}
      <div class="price-row">
        <div class="price"><b>$29</b><span>once, lifetime</span></div>
        <div class="price"><b>$4</b><span>per month</span></div>
      </div>
      ${P.checkoutUrl?`<a class="btn primary block" href="${F(P.checkoutUrl)}" target="_blank" rel="noopener">Buy Pro</a>`:`<p class="notice small">${R(`info`)}<span>Checkout opens at launch. Have a key? Enter it below.</span></p>`}
      <label class="field"><span>License key</span><input name="key" autocomplete="off" spellcheck="false" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"></label>
      <p class="form-error" role="alert"></p>
      <footer><span class="muted small">Your key unlocks Pro on up to 3 devices.</span><button class="btn">Activate</button></footer>
    </form>`,{onSubmit:async e=>{let t=await Ne(String(e.get(`key`)??``),`SteadyPay on ${navigator.platform||`device`}`);if(!t.ok)return t.error;q(e=>e.license=t.license),I(`Pro unlocked. Thank you!`)}})}function Tt(){let e=J(),t=[...B.incomes].sort((e,t)=>e.date<t.date?-1:1),n=new Map(B.categories.map(e=>[e.id,e])),r=[];for(let n of t){let t=e.ledger.splits.get(n.id)??{tax:0,salary:0,buffer:0};r.push([n.date,`income`,(n.amount/100).toFixed(2),n.source,``,n.note??``,(t.tax/100).toFixed(2),(t.salary/100).toFixed(2),(t.buffer/100).toFixed(2)])}for(let e of[...B.expenses].sort((e,t)=>e.date<t.date?-1:1)){let t=n.get(e.categoryId);r.push([e.date,t?.business?`business_expense`:`expense`,(-e.amount/100).toFixed(2),``,t?.name??``,e.note??``,``,``,``])}for(let e of B.taxPayments)r.push([e.date,`tax_payment`,(-e.amount/100).toFixed(2),`Q${e.quarter} ${e.taxYear}`,``,e.note??``,``,``,``]);Ve(`steadypay-${l()}.csv`,xe([`date`,`type`,`amount`,`source`,`category`,`note`,`tax_set_aside`,`to_salary`,`to_buffer`],r)),I(`CSV exported`)}async function Et(){let e=await He(`.csv,text/csv,text/plain`);if(!e)return;let t=ye(await e.text());if(t.length<2)return I(`That file has no rows to import`);let r=t[0],i=Se(r),a=(e,t=!1)=>(t?`<option value="-1">—</option>`:``)+r.map((t,n)=>`<option value="${n}" ${n===e?`selected`:``}>${F(t||`Column ${n+1}`)}</option>`).join(``),o=r.includes(`type`)&&r.includes(`tax_set_aside`);L(`
    <form>
      <header><h2>Import ${F(e.name)}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${R(`x`)}</button></header>
      <p class="muted small">${t.length-1} rows found. Match the columns; positive amounts become income${o?` (SteadyPay export detected)`:``}.</p>
      <div class="two">
        <label class="field"><span>Date column</span><select name="date">${a(i.date)}</select></label>
        <label class="field"><span>Amount column</span><select name="amount">${a(i.amount>=0?i.amount:i.credit)}</select></label>
      </div>
      <div class="two">
        <label class="field"><span>Description column</span><select name="desc">${a(i.description,!0)}</select></label>
        <label class="field"><span>Date format</span><select name="df"><option value="mdy">MM/DD/YYYY (US)</option><option value="dmy" ${B.settings.mode===`generic`?`selected`:``}>DD/MM/YYYY</option></select></label>
      </div>
      <label class="field check"><input type="checkbox" name="neg"><span>Also import negative amounts as expenses<small>Into the category below</small></span></label>
      <label class="field"><span>Expense category</span><select name="cat">${B.categories.map(e=>`<option value="${F(e.id)}">${F(e.name)}</option>`).join(``)}</select></label>
      <p class="form-error" role="alert"></p>
      <footer><span class="muted small">Duplicates are skipped.</span><button class="btn primary">Import</button></footer>
    </form>`,{onSubmit:e=>{let a=Number(e.get(`date`)),s=Number(e.get(`amount`)),c=Number(e.get(`desc`)),l=e.get(`df`)===`dmy`,u=e.get(`neg`)===`on`,d=String(e.get(`cat`)??``),f=r.indexOf(`type`),p=(e,t,n)=>`${e}|${t}|${n.toLowerCase()}`,m=new Set(B.incomes.map(e=>p(e.date,e.amount,e.source))),h=new Set(B.expenses.map(e=>p(e.date,e.amount,e.note??``))),g=0,_=0,v=0,y=[],b=[];for(let e of t.slice(1)){let t=ne(e[a]??``,l),r=n(e[s]??``);if((r==null||r===0)&&i.debit>=0&&s===i.credit){let t=n(e[i.debit]??``);t&&(r=-Math.abs(t))}if(!t||r==null||r===0){v++;continue}if(o&&f>=0&&e[f]===`tax_payment`)continue;let x=c>=0?(e[c]??``).trim().slice(0,80):``;if(r>0){let e=p(t,r,x);if(m.has(e))continue;m.add(e),y.push({id:j(),date:t,amount:r,source:x}),g++}else if(u&&d){let e=p(t,-r,x);if(h.has(e))continue;h.add(e),b.push({id:j(),date:t,amount:-r,categoryId:d,note:x||void 0}),_++}}if(!g&&!_)return v?`Couldn't read ${v} rows. Check the column and date format.`:`Nothing new to import.`;q(e=>{e.incomes.push(...y),e.expenses.push(...b)}),I(`Imported ${g} deposit${g===1?``:`s`}${_?` and ${_} expense${_===1?``:`s`}`:``}${v?` · ${v} skipped`:``}`)}})}function Dt(){if(!U())return $();let e=J(),t=d(e.today),n=e.ledger.months.filter(e=>d(e.month)===t),r=ft(e.taxYear,e),i=b(e.taxYear),a=B.categories.map(e=>({c:e,spent:o(B.expenses.filter(n=>n.categoryId===e.id&&d(n.date)===t).map(e=>e.amount))})).filter(e=>e.spent>0),s=e.estimate,c=o(n.map(e=>e.income)),l=`<!doctype html><html><head><meta charset="utf-8"><title>SteadyPay summary ${t}</title><style>
    body{font:12px/1.45 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1b1f1d;margin:32px}
    h1{font-size:22px;margin:0}h2{font-size:14px;margin:22px 0 6px;border-bottom:1px solid #ddd;padding-bottom:4px}
    table{border-collapse:collapse;width:100%}td,th{padding:4px 6px;text-align:right;border-bottom:1px solid #eee}td:first-child,th:first-child{text-align:left}
    th{font-weight:600;color:#555}.kpis{display:flex;gap:24px;margin-top:14px}.kpis div{flex:1;border:1px solid #ddd;border-radius:8px;padding:8px 10px}
    .kpis b{display:block;font-size:18px}.muted{color:#666}.foot{margin-top:24px;color:#777;font-size:10px}
    @page{margin:14mm}</style></head><body>
    <h1>SteadyPay summary · ${t}</h1><div class="muted">Generated ${w(e.today)} · ${B.settings.currency}</div>
    <div class="kpis"><div>Income<b>${G(c)}</b></div><div>Tax set aside<b>${G(o(n.map(e=>e.tax)))}</b></div><div>Salary paid<b>${G(o(n.map(e=>e.paid)))}</b></div><div>Buffer now<b>${G(e.ledger.buffer)}</b></div></div>
    <h2>Month by month</h2><table><tr><th>Month</th><th>Income</th><th>Tax set aside</th><th>Salary paid</th><th>From buffer</th><th>Buffer end</th></tr>
    ${n.map(e=>`<tr><td>${C(e.month,!0)}${e.open?` (to date)`:``}</td><td>${W(e.income)}</td><td>${W(e.tax)}</td><td>${W(e.paid)}</td><td>${W(e.drawn)}</td><td>${W(e.bufferEnd)}</td></tr>`).join(``)}</table>
    ${K()?`<h2>${e.taxYear} federal estimate (not tax advice)</h2><table>
      <tr><td>Projected net profit</td><td>${W(s.netProfit)}</td></tr><tr><td>Self-employment tax</td><td>${W(s.se.seTax)}</td></tr>
      ${s.se.additionalMedicare?`<tr><td>Additional Medicare tax</td><td>${W(s.se.additionalMedicare)}</td></tr>`:``}
      <tr><td>Federal income tax (${E[B.settings.filingStatus]})</td><td>${W(s.incomeTaxOnSE)}</td></tr>
      ${s.stateTax?`<tr><td>State/local (flat)</td><td>${W(s.stateTax)}</td></tr>`:``}<tr><th>Estimated total</th><th>${W(s.total)}</th></tr></table>
      <h2>Quarterly estimated payments ${e.taxYear}</h2><table><tr><th>Quarter</th><th>Due</th><th>Target to date</th><th>Paid</th><th>Still to pay</th></tr>
      ${r.map((e,t)=>`<tr><td>Q${e.quarter}</td><td>${w(i[t].due)}</td><td>${W(e.cumulativeTarget)}</td><td>${W(e.paidThis)}</td><td>${W(e.dueNow)}</td></tr>`).join(``)}</table>`:``}
    ${a.length?`<h2>Spending by category ${t}</h2><table><tr><th>Category</th><th>Spent</th></tr>${a.map(e=>`<tr><td>${F(e.c.name)}${e.c.business?` (business)`:``}</td><td>${W(e.spent)}</td></tr>`).join(``)}</table>`:``}
    <p class="foot">Estimates use ${O(e.taxYear).year} IRS figures with the standard deduction and no credits. Not tax, legal or financial advice. Created with SteadyPay, which stores data only on your device.</p>
    </body></html>`,u=document.createElement(`iframe`);u.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0`,document.body.append(u);let f=u.contentDocument;f.open(),f.write(l),f.close(),setTimeout(()=>{u.contentWindow.focus(),u.contentWindow.print(),setTimeout(()=>u.remove(),1500)},250),I(`Choose "Save as PDF" in the print dialog`)}var Ot={"add-income":()=>yt(),"edit-income":e=>yt(B.incomes.find(t=>t.id===e.dataset.id)),"add-expense":()=>xt(),"edit-expense":e=>xt(B.expenses.find(t=>t.id===e.dataset.id)),"add-cat":()=>St(),"edit-cat":e=>St(e.dataset.id),"edit-salary":()=>Ct(J()),"use-suggested":()=>q(e=>{e.settings.salaryAuto=!0}),"month-prev":()=>{V.budgetMonth=f(V.budgetMonth,-1),Y()},"month-next":()=>{V.budgetMonth=f(V.budgetMonth,1),Y()},range:e=>{if(e.dataset.pro&&!U())return $();V.chartRange=Number(e.dataset.n),Y()},"plan-year":e=>{V.plannerYear=Number(e.dataset.y),Y()},"apply-rate":e=>{q(t=>{t.settings.taxRatePct=Number(e.dataset.rate)}),I(`Now setting aside ${e.dataset.rate}% of each deposit`)},"add-payment":e=>wt(Number(e.dataset.y),Number(e.dataset.q),Number(e.dataset.amt)),"del-payment":e=>{confirm(`Delete this payment?`)&&q(t=>t.taxPayments=t.taxPayments.filter(t=>t.id!==e.dataset.id))},theme:()=>q(e=>{e.settings.theme=document.documentElement.dataset.theme===`dark`?`light`:`dark`}),"set-theme":e=>q(t=>{t.settings.theme=e.dataset.t}),"go-pro":()=>$(),"enter-key":()=>$(),deactivate:async()=>{B.license&&confirm(`Remove the Pro license from this device?`)&&(await Re(B.license),q(e=>e.license=null))},"export-csv":()=>Tt(),"import-csv":()=>Et(),pdf:()=>Dt(),backup:()=>{Ve(`steadypay-backup-${l()}.json`,JSON.stringify(B,null,2),`application/json`),I(`Backup downloaded`)},restore:async()=>{let e=await He(`.json,application/json`);if(e)try{let t=Te(JSON.parse(await e.text()));if(!confirm(`Replace current data with this backup (${t.incomes.length} deposits, ${t.expenses.length} expenses)?`))return;t.settings.onboarded=!0,B=t,N(B),Y(),I(`Backup restored`)}catch{I(`That file isn't a SteadyPay backup`)}},"load-sample":()=>{if(B.incomes.length&&!confirm(`Replace your data with sample data? (Back up first if needed.)`))return;let e=B.license;B=Je(),B.license=e,N(B),location.hash=`#/today`,Y(),I(`Sample data loaded. Clear it anytime.`)},"clear-sample":()=>{let e=B.license;B=M(),B.license=e,V.obStep=0,N(B),Y()},erase:()=>{confirm(`Erase all SteadyPay data on this device? This cannot be undone.`)&&(De(),B=M(),V.obStep=0,Y())},"ob-next":()=>{Q(),V.obStep++,Y()},"ob-back":()=>{Q(),V.obStep=Math.max(0,V.obStep-1),Y()},"ob-mode":e=>{Q(),Z.mode=e.dataset.v,Z.mode===`us`?Z.currency=`USD`:Z.currency===`USD`&&(Z.currency=`EUR`),Y()},"ob-finish":()=>{Q(),q(e=>{let t=e.settings;t.mode=Z.mode,t.currency=Z.mode===`us`?`USD`:Z.currency,t.filingStatus=Z.status,Z.mode===`us`&&Z.annual>0?(t.taxRatePct=A(k({netProfit:Z.annual,status:Z.status,taxYear:d(l())})),t.expectedMonthlyIncome=Math.round(Z.annual/12)):Z.mode===`generic`&&(t.taxRatePct=Z.rate),Z.monthlyNeed>0&&(t.salary=Z.monthlyNeed,t.salaryAuto=!1,t.expectedMonthlyIncome||=Math.round(Z.monthlyNeed/(1-t.taxRatePct/100))),t.bufferMonths=Z.bufferMonths,t.openingBuffer=Z.savings,t.startMonth=u(l()),t.onboarded=!0}),location.hash=`#/today`,Oe()}};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);if(!t)return;let n=Ot[t.dataset.act];n&&(e.preventDefault(),n(t))}),document.addEventListener(`change`,e=>{let t=e.target,r=t.dataset?.set;r&&q(e=>{let i=e.settings;t instanceof HTMLInputElement&&t.type===`checkbox`?i[r]=t.checked:`money`in t.dataset?i[r]=t.value.trim()===``?r.startsWith(`prior`)?null:0:Math.max(0,n(t.value)??0):[`trailingMonths`,`bufferMonths`].includes(r)?i[r]=Number(t.value):[`taxRatePct`,`stateRatePct`,`safetyPct`].includes(r)?i[r]=Math.min(r===`safetyPct`?50:90,Math.max(0,Number(String(t.value).replace(`,`,`.`))||0)):i[r]=t.value,r===`salary`&&(e.settings.salaryAuto=!1)})}),document.addEventListener(`input`,e=>{let t=e.target;if(t.id!==`ob-annual`&&t.id!==`ob-status`)return;Q();let n=document.getElementById(`ob-rate`);if(n){if(Z.annual>0){let e=k({netProfit:Z.annual,status:Z.status,taxYear:d(l())});n.innerHTML=`Set aside <b>${A(e)}%</b> of every deposit <span class="muted">(≈ ${G(e.total)} federal for the year)</span>`}else n.textContent=`Enter an amount to see your set-aside rate.`}}),document.addEventListener(`change`,e=>{e.target.id===`ob-status`&&document.getElementById(`ob-annual`)?.dispatchEvent(new Event(`input`,{bubbles:!0}))}),window.addEventListener(`hashchange`,()=>{Y(),ze(`#view`)?.focus({preventScroll:!0}),window.scrollTo(0,0)});var kt=0;window.addEventListener(`resize`,()=>{clearTimeout(kt),kt=window.setTimeout(()=>nt(J()),120)}),matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,()=>B.settings.theme===`system`&&Y()),window.addEventListener(`storage`,e=>{e.key===`steadypay:v1`&&(B=Ee(),Y())}),document.addEventListener(`keydown`,e=>{e.key===`n`&&!e.metaKey&&!e.ctrlKey&&!e.target.closest(`input,select,textarea,dialog`)&&B.settings.onboarded&&(e.preventDefault(),yt())}),Ue(),Y(),B.license&&Le(B.license).then(e=>{e===null?q(e=>e.license=null):e!==B.license&&q(t=>t.license=e,!1)}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>void 0));