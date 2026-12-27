import { useEffect, useState } from 'react';
import { Activity, ArrowLeftRight, BookOpen, Boxes, ChartNoAxesCombined, CircleHelp, GraduationCap, Image, LayoutDashboard, Menu, Settings, ShieldCheck, ShoppingBag, Wallet, Users } from 'lucide-react';

type Module = {id:string; title:string; subtitle:string; icon: typeof Wallet; status:string; description:string};
const modules: Module[] = [
 {id:'overview',title:'نمای کلی',subtitle:'وضعیت اکوسیستم',icon:LayoutDashboard,status:'فعال',description:'نمای کلی داشبورد و وضعیت سرویس‌های مرکزی.'},
 {id:'dex',title:'صرافی غیرمتمرکز',subtitle:'Swap و نقدینگی',icon:ArrowLeftRight,status:'در انتظار اتصال',description:'اتصال DEX پس از تأیید آدرس قراردادها، ABI و شبکه APZ انجام می‌شود.'},
 {id:'nft',title:'مدیریت NFT',subtitle:'ERC-721 و ERC-1155',icon:Image,status:'در انتظار اتصال',description:'نمایش دارایی‌های NFT پس از تعیین شبکه، ایندکسر و قراردادهای معتبر.'},
 {id:'wallet',title:'کیف پول چندارزی',subtitle:'اتصال کیف پول غیرامانی',icon:Wallet,status:'آماده اتصال مرورگر',description:'اتصال از طریق کیف پول مرورگر؛ کلید خصوصی و عبارت بازیابی هرگز به سرور ارسال نمی‌شوند.'},
 {id:'market',title:'تحلیل بازار',subtitle:'داده و نمودار بازار',icon:ChartNoAxesCombined,status:'اسکلت اولیه',description:'منبع داده بازار باید جداگانه پیکربندی و محدودیت‌های API مدیریت شود.'},
 {id:'education',title:'آموزش',subtitle:'بورس، بلاکچین و علوم کامپیوتر',icon:GraduationCap,status:'برنامه‌ریزی‌شده',description:'ماژول LMS در فاز بعدی توسعه قرار دارد.'},
 {id:'commerce',title:'تجارت الکترونیک',subtitle:'فروشگاه و پرداخت',icon:ShoppingBag,status:'برنامه‌ریزی‌شده',description:'درگاه پرداخت فقط پس از انتخاب ارائه‌دهنده و تکمیل الزامات حقوقی فعال می‌شود.'},
 {id:'family',title:'خانواده و سرگرمی',subtitle:'بازی و محتوای کودک',icon:Users,status:'برنامه‌ریزی‌شده',description:'پروفایل‌های خانواده و محتوای متناسب با سن در فاز بعدی.'}
];
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';
export default function App(){
 const [active,setActive]=useState('overview'); const [health,setHealth]=useState('در حال بررسی'); const [network,setNetwork]=useState('پیکربندی نشده'); const [address,setAddress]=useState('');
 const current=modules.find(m=>m.id===active)!;
 useEffect(()=>{fetch(`${API}/api/health`).then(r=>r.json()).then(d=>setHealth(d.status==='ok'?'سالم':'نامشخص')).catch(()=>setHealth('API در دسترس نیست'));},[]);
 async function connect(){const eth=(window as any).ethereum;if(!eth){alert('کیف پول EVM مانند MetaMask در این مرورگر نصب نیست.');return;}try{const accounts=await eth.request({method:'eth_requestAccounts'});setAddress(accounts?.[0]||'');const chain=await eth.request({method:'eth_chainId'});setNetwork(`Chain ID: ${parseInt(chain,16)}`);}catch(e){alert(e instanceof Error?e.message:'اتصال لغو شد');}}
 return <div className="app"><aside className="sidebar"><div className="brand"><div className="mark">AP</div><div><b>APZ Chain</b><small>ECOSYSTEM DASHBOARD</small></div></div><div className="nav-label">داشبورد اصلی</div>{modules.map(m=><button key={m.id} className={`nav-item ${active===m.id?'selected':''}`} onClick={()=>setActive(m.id)}><m.icon size={18}/><span>{m.title}</span></button>)}<div className="side-bottom"><ShieldCheck size={17}/> معماری ماژولار و غیرامانی</div></aside>
 <main><header><div><span className="eyebrow">APZ ECOSYSTEM / CONTROL CENTER</span><h1>داشبورد اصلی APZ Chain</h1><p>مرکز مدیریت خدمات مالی، آموزشی و تجاری اکوسیستم</p></div><button className="connect" onClick={connect}><Wallet size={17}/>{address?`${address.slice(0,6)}…${address.slice(-4)}`:'اتصال کیف پول'}</button></header>
 <section className="hero"><div><span className="pill"><Activity size={14}/> کنترل پنل اکوسیستم</span><h2>یک زیرساخت، چندین تجربه دیجیتال</h2><p>ماژول‌ها مستقل توسعه می‌یابند و از طریق API Gateway و آداپتورهای مشخص به هم متصل می‌شوند.</p></div><div className="hero-art"><div className="orbit o1"></div><div className="orbit o2"></div><div className="core">APZ</div></div></section>
 <section className="stats"><div className="stat"><span>وضعیت API</span><b className={health==='سالم'?'good':'muted'}>{health}</b><small>Gateway health check</small></div><div className="stat"><span>شبکه بلاکچین</span><b>{network}</b><small>شناسه شبکه از کیف پول</small></div><div className="stat"><span>آدرس کیف پول</span><b className="address">{address||'متصل نیست'}</b><small>بدون نگهداری کلید خصوصی</small></div></section>
 <div className="section-head"><div><span className="eyebrow">PRODUCT MODULES</span><h2>ماژول‌های اکوسیستم</h2></div><span className="count">۰{modules.length-1} ماژول تخصصی</span></div>
 <section className="module-grid">{modules.filter(m=>m.id!=='overview').map(m=><button className={`module-card ${active===m.id?'active-card':''}`} key={m.id} onClick={()=>setActive(m.id)}><div className="module-top"><span className="module-icon"><m.icon size={21}/></span><span className="status">{m.status}</span></div><h3>{m.title}</h3><p>{m.subtitle}</p><span className="open-link">مشاهده ماژول ←</span></button>)}</section>
 <section className="detail"><div className="detail-icon"><current.icon size={23}/></div><div><span className="eyebrow">MODULE DETAIL</span><h2>{current.title}</h2><p>{current.description}</p></div></section>
 <footer><span>© 2026 APZ Chain Dashboard</span><span><CircleHelp size={14}/> نسخه زیرساختی 0.1.0 · اطلاعات شبکه تأییدنشده</span></footer></main></div>
}
