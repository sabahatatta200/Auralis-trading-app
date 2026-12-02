(() => {
  'use strict';

  const STORAGE_KEY = 'auralisStateV2';
  const MARKET_SAVE_EVERY = 5;
  const page = document.body.dataset.page || 'dashboard';
  const app = document.getElementById('app');

  // Simulated market: every coin name is made up and every price is generated locally in the browser.
  const STOCKS = [
    {symbol:'KVR-USD',name:'Kovra',sector:'Store of Value',type:'Crypto',base:11682,prevClose:11497,volatility:.0048,marketCap:'$232B',volume:'$4.9B',network:'Kovra',supply:'19.9M KVR',desc:'Kovra is a simulated store-of-value coin with a fixed maximum supply, used here for practice trades only.'},
    {symbol:'LMX-USD',name:'Lumexa',sector:'Layer 1',type:'Crypto',base:482.6,prevClose:473.5,volatility:.0060,marketCap:'$58.2B',volume:'$2.9B',network:'Lumexa',supply:'120.7M LMX',desc:'Lumexa is a simulated smart-contract network for apps and tokens, used here for practice trades only.'},
    {symbol:'VYN-USD',name:'Vynta',sector:'Layer 1',type:'Crypto',base:252.40,prevClose:245.10,volatility:.0085,marketCap:'$132B',volume:'$8.9B',network:'Vynta',supply:'524M VYN',desc:'Vynta is a simulated high-speed network for low-cost payments and apps.'},
    {symbol:'NXH-USD',name:'Nexhub',sector:'Infrastructure',type:'Crypto',base:7.84,prevClose:7.61,volatility:.0086,marketCap:'$3.1B',volume:'$240M',network:'Nexhub',supply:'390M NXH',desc:'Nexhub is a simulated hub token linking a family of connected chains.'},
    {symbol:'PRL-USD',name:'Parlane',sector:'Payments',type:'Crypto',base:3.18,prevClose:3.08,volatility:.0080,marketCap:'$189B',volume:'$6.4B',network:'Parlane Ledger',supply:'59.4B PRL',desc:'Parlane is a simulated settlement token built for fast transfers.'},
    {symbol:'MRD-USD',name:'Meridia',sector:'Layer 1',type:'Crypto',base:1.05,prevClose:1.01,volatility:.0075,marketCap:'$37B',volume:'$1.4B',network:'Meridia',supply:'35.4B MRD',desc:'Meridia is a simulated research-led smart-contract network.'},
    {symbol:'PUPZ-USD',name:'Pupzy',sector:'Meme',type:'Crypto',base:.286,prevClose:.274,volatility:.0105,marketCap:'$43B',volume:'$2.9B',network:'Pupzy',supply:'150B PUPZ',desc:'Pupzy is a simulated community meme coin with very jumpy prices.'},
    {symbol:'GLC-USD',name:'Glacira',sector:'Layer 1',type:'Crypto',base:39.84,prevClose:38.12,volatility:.0090,marketCap:'$16.8B',volume:'$780M',network:'Glacira',supply:'422M GLC',desc:'Glacira is a simulated platform for custom chains and tokenized assets.'},
    {symbol:'BRG-USD',name:'Bridgewell',sector:'Infrastructure',type:'Crypto',base:27.62,prevClose:26.74,volatility:.0082,marketCap:'$18.8B',volume:'$1.2B',network:'Multi-chain',supply:'680M BRG',desc:'Bridgewell is a simulated data-feed token that brings outside data to smart contracts.'},
    {symbol:'WVN-USD',name:'Weavenet',sector:'Infrastructure',type:'Crypto',base:8.42,prevClose:8.11,volatility:.0087,marketCap:'$13.1B',volume:'$410M',network:'Weavenet',supply:'1.56B WVN',desc:'Weavenet is a simulated multi-chain network with shared security.'},
    {symbol:'QLC-USD',name:'Quillcoin',sector:'Payments',type:'Crypto',base:124.30,prevClose:121.80,volatility:.0068,marketCap:'$9.5B',volume:'$820M',network:'Quillcoin',supply:'76.4M QLC',desc:'Quillcoin is a simulated payments coin with fast block times.'},
    {symbol:'KVC-USD',name:'Kovra Cash',sector:'Payments',type:'Crypto',base:604.20,prevClose:590.70,volatility:.0077,marketCap:'$12.0B',volume:'$660M',network:'Kovra Cash',supply:'19.9M KVC',desc:'Kovra Cash is a simulated payments offshoot of Kovra with larger blocks.'},
    {symbol:'SGM-USD',name:'Sigmora',sector:'Layer 1',type:'Crypto',base:0.42,prevClose:0.405,volatility:.0092,marketCap:'$3.5B',volume:'$180M',network:'Sigmora',supply:'8.3B SGM',desc:'Sigmora is a simulated network with quick finality and low fees.'},
    {symbol:'LNDR-USD',name:'Lendara',sector:'DeFi',type:'Crypto',base:326.70,prevClose:315.90,volatility:.0091,marketCap:'$4.9B',volume:'$430M',network:'Multi-chain',supply:'15.1M LNDR',desc:'Lendara is a simulated lending and borrowing token.'},
    {symbol:'HZN-USD',name:'Horizonet',sector:'Layer 1',type:'Crypto',base:6.18,prevClose:5.94,volatility:.0094,marketCap:'$7.7B',volume:'$470M',network:'Horizonet',supply:'1.25B HZN',desc:'Horizonet is a simulated network focused on easy-to-use apps.'},
    {symbol:'OBJ-USD',name:'Objecta',sector:'Layer 1',type:'Crypto',base:4.12,prevClose:3.96,volatility:.0110,marketCap:'$14.2B',volume:'$1.7B',network:'Objecta',supply:'3.45B OBJ',desc:'Objecta is a simulated smart-contract network for consumer and finance apps.'},
    {symbol:'RVA-USD',name:'Rivana',sector:'Layer 1',type:'Crypto',base:4.06,prevClose:3.94,volatility:.0088,marketCap:'$10.1B',volume:'$360M',network:'Rivana',supply:'2.49B RVA',desc:'Rivana is a simulated payments and messaging-app network.'},
    {symbol:'BLMP-USD',name:'Blimpcoin',sector:'Meme',type:'Crypto',base:.0000138,prevClose:.0000131,volatility:.0180,marketCap:'$5.8B',volume:'$1.1B',network:'Lumexa',supply:'420.7T BLMP',desc:'Blimpcoin is a simulated meme token with a huge supply and wild price swings.'}
  ];

  const SYMBOL_MAP = Object.fromEntries(STOCKS.map(s => [s.symbol, s]));

  const seedTrades = [
    {id:'T-1001',symbol:'KVR-USD',side:'Buy',qty:1.8,price:11600,total:20880,date:'2026-06-11T14:12:00',type:'Market'},
    {id:'T-1002',symbol:'LMX-USD',side:'Buy',qty:22.5,price:475,total:10687.5,date:'2026-06-28T15:44:00',type:'Market'},
    {id:'T-1003',symbol:'VYN-USD',side:'Buy',qty:22,price:248,total:5456,date:'2026-07-07T16:08:00',type:'Market'},
    {id:'T-1004',symbol:'PRL-USD',side:'Buy',qty:3200,price:3.12,total:9984,date:'2026-07-21T13:39:00',type:'Market'}
  ];

  const defaultState = () => ({
    version: 1,
    session: false,
    account: {email:'demo@auralis.test',password:'auralis123',name:'Demo Trader',createdAt:'2026-06-10T09:00:00'},
    cash: 52992.5,
    practiceFunds: 100000,
    realizedPnl: 0,
    holdings: {
      'KVR-USD':{qty:1.8,avg:11600},
      'LMX-USD':{qty:22.5,avg:475},
      'VYN-USD':{qty:22,avg:248},
      'PRL-USD':{qty:3200,avg:3.12}
    },
    watchlist:['KVR-USD','LMX-USD','VYN-USD','PRL-USD','NXH-USD','PUPZ-USD'],
    orders: seedTrades.map(t => ({...t,status:'Filled',createdAt:t.date,filledAt:t.date,fillPrice:t.price})),
    activity:[
      {id:'A-1',kind:'fundsAdded',title:'Opening practice balance',detail:'$100,000 of virtual money to practice with',amount:100000,date:'2026-06-10T09:02:00'},
      ...seedTrades.map(t => ({id:'A-'+t.id,kind:'trade',title:`${t.side} ${t.symbol}`,detail:`${formatQty(t.qty,t.symbol)} ${coinTicker(t.symbol)} @ ${money(t.price)}`,amount:t.side==='Buy'?-t.total:t.total,date:t.date}))
    ],
    notifications:[
      {id:'N-1',title:'Practice account ready',body:'Your $100,000 virtual balance is ready. It is not real money.',date:'2026-06-10T09:02:00',read:false,type:'funds'},
      {id:'N-2',title:'Market movement alert',body:'One of your tracked assets is moving in the 24-hour practice market.',date:'2026-08-23T10:42:00',read:false,type:'chart'},
      {id:'N-3',title:'Risk reminder',body:'Auralis is a paper-trading simulator. Prices are simulated and no real money or coins are involved.',date:'2026-08-23T09:12:00',read:true,type:'shield'}
    ],
    settings:{theme:'dark',reducedMotion:false,compact:false,priceAlerts:true,orderAlerts:true},
    selectedSymbol:'LMX-USD',
    market:{},
    ui:{marketCategory:'All',orderFilter:'All',activityFilter:'All',settingsTab:'General',chartRange:'1D',indicators:['SMA']}
  });

  let state = loadState();
  let tickCount = 0;
  let marketTimer = null;
  let resizeTimer = null;
  let chartResizeBound = false;

  function loadState(){
    try{
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if(!parsed || parsed.version !== 1) return defaultState();
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        account:{...base.account,...parsed.account},
        settings:{...base.settings,...parsed.settings},
        ui:{...base.ui,...parsed.ui},
        holdings:parsed.holdings || base.holdings,
        market:parsed.market || {},
        notifications:parsed.notifications || base.notifications,
        activity:parsed.activity || base.activity,
        orders:parsed.orders || base.orders,
        watchlist:parsed.watchlist || base.watchlist
      };
    }catch(e){ return defaultState(); }
  }

  function saveState(){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch(e){ toast('Storage limit reached','Some changes could not be saved.','error'); }
  }

  function money(v, decimals){
    const n = Number(v || 0);
    let d = decimals;
    if(d == null){
      const a=Math.abs(n);
      d=a>0&&a<0.01?8:a<1?6:a<10?4:2;
    }
    return n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:d,maximumFractionDigits:d});
  }
  function coinTicker(symbol){ return String(symbol||'').replace('-USD',''); }
  function formatQty(v,symbol=''){ const n=Number(v||0); const a=Math.abs(n); const d=a<1?6:a<100?4:2; return n.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:0}); }
  function num(v, d=2){ return Number(v||0).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}); }
  function pct(v){ const n=Number(v||0); return `${n>=0?'+':''}${n.toFixed(2)}%`; }
  function signedMoney(v){ const n=Number(v||0); return `${n>=0?'+':''}${money(n)}`; }
  function esc(v){ return String(v ?? '').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
  function uid(prefix='ID'){ return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`; }
  function nowISO(){ return new Date().toISOString(); }
  function formatDate(v){ return new Date(v).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}); }
  function relativeTime(v){
    const sec = Math.max(0,(Date.now()-new Date(v).getTime())/1000);
    if(sec<60) return 'just now';
    if(sec<3600) return `${Math.floor(sec/60)}m ago`;
    if(sec<86400) return `${Math.floor(sec/3600)}h ago`;
    if(sec<604800) return `${Math.floor(sec/86400)}d ago`;
    return new Date(v).toLocaleDateString('en-US',{month:'short',day:'numeric'});
  }
  function clamp(v,min,max){ return Math.max(min,Math.min(max,v)); }
  function hash(str){ let h=2166136261; for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619);} return h>>>0; }
  function seededRandom(seed){ let x=seed||1; return () => {x=(Math.imul(1664525,x)+1013904223)>>>0; return x/4294967296;}; }

  function icon(name, cls=''){
    const paths={
      dashboard:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
      markets:'<path d="M3 17l5-5 4 4 8-9"/><path d="M14 7h6v6"/><path d="M3 21h18"/>',
      trade:'<path d="M4 7h12"/><path d="m13 4 3 3-3 3"/><path d="M20 17H8"/><path d="m11 14-3 3 3 3"/>',
      portfolio:'<path d="M4 7h16v12H4z"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M4 12h16"/>',
      orders:'<path d="M6 3h12a2 2 0 0 1 2 2v16l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
      star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
      activity:'<path d="M3 12h4l2-5 4 10 2-5h6"/><circle cx="12" cy="12" r="9" opacity=".18"/>',
      settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.08a1.7 1.7 0 0 0-.4-1.1 1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 3.8 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2V9.6h.08a1.7 1.7 0 0 0 1.1-.4 1.7 1.7 0 0 0 .6-1A1.7 1.7 0 0 0 3.44 6.3l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8.15 3.8a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2h4.01v.08a1.7 1.7 0 0 0 .4 1.1 1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 8.15c.08.38.29.72.6 1 .31.26.69.4 1.1.4H21v4.01h-.08a1.7 1.7 0 0 0-1.1.4c-.31.28-.52.62-.6 1.04Z"/>',
      search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
      menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
      chevronDown:'<path d="m6 9 6 6 6-6"/>',
      chevronRight:'<path d="m9 6 6 6-6 6"/>',
      arrowUp:'<path d="m12 19V5M6 11l6-6 6 6"/>',
      arrowDown:'<path d="m12 5v14M18 13l-6 6-6-6"/>',
      plus:'<path d="M12 5v14M5 12h14"/>',
      minus:'<path d="M5 12h14"/>',
      x:'<path d="m6 6 12 12M18 6 6 18"/>',
      eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
      eyeOff:'<path d="m3 3 18 18"/><path d="M10.6 6.2A10 10 0 0 1 12 6c6 0 9.5 6 9.5 6a15 15 0 0 1-3 3.7M6.1 6.1C3.8 7.7 2.5 12 2.5 12s3.5 6 9.5 6c1.4 0 2.7-.3 3.8-.8"/>',
      chart:'<path d="M4 19V9M10 19V5M16 19v-7M22 19V3"/>',
      shield:'<path d="M12 3 4 6v5c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
      info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
      check:'<path d="m5 12 4 4L19 6"/>',
      copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>',
      logout:'<path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/>',
      download:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
      refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
      filter:'<path d="M4 5h16M7 12h10M10 19h4"/>',
      user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      moon:'<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>',
      monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
      trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
      clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      dollar:'<circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.7-.9-1.8-1.5-3-1.5-1.7 0-3 1-3 2.3 0 1.5 1.3 2.2 3 2.7s3 1.2 3 2.7C15 16 13.7 17 12 17c-1.4 0-2.6-.6-3.3-1.6M12 5v14"/>',
      pie:'<path d="M12 3v9h9A9 9 0 1 1 12 3Z"/><path d="M15 3.6A9 9 0 0 1 20.4 9H15V3.6Z"/>',
      more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
    };
    return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.info}</svg>`;
  }

  function cryptoLogo(symbol){
    const s=SYMBOL_MAP[symbol]||{type:'Crypto'};
    const label=symbol.replace('-USD','').slice(0,4);
    return `<div class="symbol-logo ${s.type==='Crypto'?'crypto':''}">${esc(label)}</div>`;
  }

  function applyTheme(){
    const theme=state.settings.theme||'dark';
    const resolved=theme==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):theme;
    document.documentElement.dataset.theme=resolved;
  }
  applyTheme();

  function ensureMarket(){
    STOCKS.forEach(crypto=>{
      if(!state.market[crypto.symbol]){
        const rand=seededRandom(hash(crypto.symbol));
        const history=[];
        let p=crypto.base*(.985+rand()*.03);
        for(let i=0;i<120;i++){
          p*=1+(rand()-.495)*crypto.volatility*2.7;
          history.push({t:Date.now()-(119-i)*60000,p:Number(p.toFixed(p<0.01?8:p<1?6:4))});
        }
        const price=history.at(-1).p;
        state.market[crypto.symbol]={price,open:crypto.base*.996,high:Math.max(crypto.base,price)*1.008,low:Math.min(crypto.base,price)*.992,prevClose:crypto.prevClose,volume:parseFloat(crypto.volume)||0,history};
      }
    });
  }
  ensureMarket();


  function compactUsd(v){
    const n=Number(v||0),a=Math.abs(n);
    if(a>=1e12) return '$'+(n/1e12).toFixed(2)+'T';
    if(a>=1e9) return '$'+(n/1e9).toFixed(1)+'B';
    if(a>=1e6) return '$'+(n/1e6).toFixed(1)+'M';
    return money(n);
  }

  function updateFeedBadge(){
    const b=document.getElementById('feedBadge'); if(!b)return;
    b.innerHTML=`<span class="live-dot"></span> SIMULATED PRICES`;
    b.title='Prices are generated by a local simulator in your browser. Orders use virtual money only.';
  }

  function quote(symbol){ return state.market[symbol] || state.market['KVR-USD']; }
  function changePct(symbol){ const q=quote(symbol); return ((q.price-q.prevClose)/q.prevClose)*100; }
  function dayChange(symbol){ const q=quote(symbol); return q.price-q.prevClose; }

  function tickMarket(){
    STOCKS.forEach(crypto=>{
      const q=quote(crypto.symbol);
      const drift=(Math.random()-.498)*crypto.volatility;
      const magnet=(crypto.base-q.price)/crypto.base*0.00002;
      let next=Math.max(.00000001,q.price*(1+drift+magnet));
      if(next<0.01) next=Number(next.toFixed(8)); else if(next<1) next=Number(next.toFixed(6)); else next=Math.round(next*100)/100;
      q.price=next;
      q.high=Math.max(q.high,next);
      q.low=Math.min(q.low,next);
      q.history.push({t:Date.now(),p:next});
      if(q.history.length>180) q.history.shift();
    });
    tickCount++;
    processPendingOrders();
    if(tickCount%MARKET_SAVE_EVERY===0) saveState();
    updateLiveUI();
  }

  function startMarket(){
    if(marketTimer) clearInterval(marketTimer);
    marketTimer=setInterval(tickMarket,1000);
    updateFeedBadge();
  }

  function portfolioMetrics(){
    let marketValue=0,cost=0,unrealized=0,day=0;
    for(const [symbol,pos] of Object.entries(state.holdings)){
      if(!pos || pos.qty<=0) continue;
      const q=quote(symbol);
      marketValue += pos.qty*q.price;
      cost += pos.qty*pos.avg;
      unrealized += pos.qty*(q.price-pos.avg);
      day += pos.qty*(q.price-q.prevClose);
    }
    const equity=state.cash+marketValue;
    const totalPnl=equity-state.practiceFunds;
    return {marketValue,cost,unrealized,day,equity,totalPnl,cash:state.cash,buyingPower:state.cash};
  }

  function holding(symbol){ return state.holdings[symbol] || {qty:0,avg:0}; }

  function addNotification(title,body,type='info'){
    state.notifications.unshift({id:uid('N'),title,body,date:nowISO(),read:false,type});
    state.notifications=state.notifications.slice(0,50);
  }

  function executeOrder(order, fromPending=false){
    const q=quote(order.symbol);
    const price=q.price;
    const total=price*order.qty;
    const pos=holding(order.symbol);
    if(order.side==='Buy'){
      if(state.cash+1e-8<total){
        order.status='Rejected'; order.reason='Insufficient buying power';
        addNotification(`${order.symbol} order rejected`,`Insufficient USD balance for ${formatQty(order.qty,order.symbol)} ${coinTicker(order.symbol)}.`,'info');
        saveState(); return false;
      }
      const newQty=pos.qty+order.qty;
      const newAvg=newQty>0?((pos.qty*pos.avg)+(order.qty*price))/newQty:0;
      state.holdings[order.symbol]={qty:Number(newQty.toFixed(6)),avg:Number(newAvg.toFixed(4))};
      state.cash-=total;
    }else{
      if(pos.qty+1e-8<order.qty){
        order.status='Rejected'; order.reason='Not enough crypto balance';
        addNotification(`${order.symbol} order rejected`,`You do not own enough ${coinTicker(order.symbol)} to sell ${formatQty(order.qty,order.symbol)}.`,'info');
        saveState(); return false;
      }
      state.cash+=total;
      state.realizedPnl += (price-pos.avg)*order.qty;
      const remain=pos.qty-order.qty;
      if(remain<=1e-8) delete state.holdings[order.symbol];
      else state.holdings[order.symbol]={qty:Number(remain.toFixed(6)),avg:pos.avg};
    }
    order.status='Filled'; order.fillPrice=price; order.filledAt=nowISO(); order.total=total;
    state.activity.unshift({id:uid('A'),kind:'trade',title:`${order.side} ${order.symbol}`,detail:`${formatQty(order.qty,order.symbol)} ${coinTicker(order.symbol)} @ ${money(price)}`,amount:order.side==='Buy'?-total:total,date:order.filledAt});
    addNotification(`${order.symbol} ${order.side.toLowerCase()} filled`,`${formatQty(order.qty,order.symbol)} ${coinTicker(order.symbol)} filled at ${money(price)}.`,'trade');
    saveState();
    return true;
  }

  function processPendingOrders(){
    let changed=false;
    state.orders.filter(o=>o.status==='Pending').forEach(o=>{
      const p=quote(o.symbol).price;
      let trigger=false;
      if(o.type==='Limit') trigger=o.side==='Buy'?p<=o.limitPrice:p>=o.limitPrice;
      if(o.type==='Stop') trigger=o.side==='Buy'?p>=o.stopPrice:p<=o.stopPrice;
      if(trigger){ executeOrder(o,true); changed=true; }
    });
    if(changed){ saveState(); if(page==='orders'||page==='portfolio'||page==='activity') renderCurrentPage(); }
  }

  function placeOrder({symbol,side,type,qty,limitPrice,stopPrice}){
    qty=Number(qty);
    if(!SYMBOL_MAP[symbol]) return {ok:false,msg:'Choose a valid symbol.'};
    if(!Number.isFinite(qty)||qty<=0) return {ok:false,msg:'Enter a quantity greater than 0.'};
    if(qty>100000) return {ok:false,msg:'Quantity is too large for this demo.'};
    const order={id:uid('O'),symbol,side,type,qty:Number(qty.toFixed(6)),status:type==='Market'?'Processing':'Pending',createdAt:nowISO()};
    if(type==='Limit'){
      limitPrice=Number(limitPrice); if(!Number.isFinite(limitPrice)||limitPrice<=0) return {ok:false,msg:'Enter a valid limit price.'};
      order.limitPrice=limitPrice;
    }
    if(type==='Stop'){
      stopPrice=Number(stopPrice); if(!Number.isFinite(stopPrice)||stopPrice<=0) return {ok:false,msg:'Enter a valid stop price.'};
      order.stopPrice=stopPrice;
    }
    state.orders.unshift(order);
    if(type==='Market'){
      executeOrder(order,false);
      if(order.status==='Rejected') return {ok:false,msg:order.reason||'Order rejected.'};
    }else{
      addNotification(`${symbol} ${type.toLowerCase()} order placed`,`${side} ${formatQty(qty,symbol)} ${coinTicker(symbol)}. Waiting for trigger.`,'clock');
      saveState(); toast('Order placed',`${type} ${side.toLowerCase()} order is pending.`,'success');
    }
    return {ok:true,order};
  }

  function cancelOrder(id){
    const o=state.orders.find(x=>x.id===id);
    if(!o||o.status!=='Pending') return;
    o.status='Cancelled'; o.cancelledAt=nowISO();
    addNotification(`${o.symbol} order cancelled`,`${o.type} ${o.side.toLowerCase()} order was cancelled.`,'clock');
    saveState(); toast('Order cancelled',`${o.symbol} order removed.`,'success'); renderCurrentPage();
  }

  function navLink(key,label,file,iconName){
    const active=page===key?'active':'';
    return `<a class="nav-link ${active}" href="${file}" aria-label="${esc(label)}">${icon(iconName)}<span>${esc(label)}</span></a>`;
  }
  function mobileLink(key,label,file,iconName){
    return `<a class="mobile-nav-link ${page===key?'active':''}" href="${file}">${icon(iconName)}<span>${esc(label)}</span></a>`;
  }
  function pageTitle(){
    return ({dashboard:['Overview','Your practice account at a glance'],markets:['Markets','Simulated prices for 18 coins'],trade:['Practice trade','Place paper orders with virtual money'],portfolio:['Portfolio','Virtual balances, allocation & results'],orders:['Orders','Pending and completed practice orders'],watchlist:['Watchlist','Coins you want to follow'],activity:['History','Practice trades and practice-fund changes'],settings:['Settings','Appearance, alerts & demo data']})[page]||['Auralis','Paper-trading simulator'];
  }

  function shell(content){
    const [title,sub]=pageTitle();
    return `<div class="app-shell auralis-shell">
      <div class="sim-ribbon">Portfolio demo by Sabahat Atta &middot; paper-trading simulator with virtual money. Not a real exchange: no real money, coins or investment advice.</div>
      <header class="auralis-header">
        <div class="auralis-header-main">
          <a class="auralis-brand" href="dashboard.html"><img src="images/logo.svg" alt="Auralis"><span class="auralis-wordmark">Auralis</span><span class="brand-tag">SIMULATOR</span></a>
          <nav class="auralis-nav" aria-label="Primary">
            ${navLink('dashboard','Overview','dashboard.html','dashboard')}
            ${navLink('markets','Markets','markets.html','markets')}
            ${navLink('trade','Practice trade','trade.html','trade')}
            ${navLink('portfolio','Portfolio','portfolio.html','portfolio')}
            ${navLink('watchlist','Watchlist','watchlist.html','star')}
            ${navLink('activity','History','activity.html','activity')}
            ${navLink('orders','Orders','orders.html','orders')}
          </nav>
          <div class="auralis-tools">
            <button class="icon-btn mobile-menu" id="mobileMenu" aria-label="Open navigation">${icon('menu')}</button>
            <button class="icon-btn" id="notificationsBtn" aria-label="Notifications">${icon('bell')}${state.notifications.some(n=>!n.read)?'<span class="badge-dot"></span>':''}</button>
            <a class="avatar-link" href="settings.html" aria-label="Open settings"><span class="account-avatar">${esc((state.account.name||'AT').split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase())}</span></a>
          </div>
        </div>
        <div class="auralis-contextbar">
          <div class="page-heading"><span class="context-kicker">AURALIS SIMULATOR / ${esc(title.toUpperCase())}</span><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>
          <div class="global-search">
            ${icon('search')}
            <input id="globalSearch" autocomplete="off" placeholder="Find a coin, ticker, or category" aria-label="Search crypto">
            <div class="search-results" id="searchResults"></div>
          </div>
          <div class="paper-badge" id="feedBadge"><span class="live-dot"></span> SIMULATED PRICES</div>
          <a class="control-link" href="settings.html">${icon('settings')}<span>Settings</span></a>
          <button class="control-link signout-top" id="logoutSide">${icon('logout')}<span>Exit</span></button>
        </div>
      </header>
      <section class="main-area auralis-main">
        <div class="content" id="pageContent">${content}${siteFooter()}</div>
      </section>
      <nav class="mobile-bottom" aria-label="Mobile navigation">
        ${mobileLink('dashboard','Overview','dashboard.html','dashboard')}
        ${mobileLink('markets','Markets','markets.html','markets')}
        ${mobileLink('trade','Trade','trade.html','trade')}
        ${mobileLink('portfolio','Portfolio','portfolio.html','portfolio')}
        ${mobileLink('settings','More','settings.html','settings')}
      </nav>
    </div><div class="toast-stack" id="toastStack"></div>`;
  }

  function siteFooter(){
    return `<footer class="site-footer"><nav><a href="https://sabahatatta200.github.io/Portfolio/">Portfolio</a><a href="https://github.com/sabahatatta200/Auralis-trading-app">Source code</a></nav><p>© 2026 Auralis, a portfolio demo by Sabahat Atta. Paper-trading simulator: prices are simulated and all money is virtual.</p></footer>`;
  }

  function setupShell(){
    document.getElementById('logoutSide')?.addEventListener('click',logout);
    document.getElementById('mobileMenu')?.addEventListener('click',openMobileMenu);
    const search=document.getElementById('globalSearch');
    search?.addEventListener('input',()=>renderSearchResults(search.value));
    search?.addEventListener('focus',()=>{if(search.value.trim()) renderSearchResults(search.value);});
    search?.addEventListener('keydown',e=>{
      if(e.key==='Enter'){
        const hits=searchCryptos(search.value); if(hits[0]) goTrade(hits[0].symbol);
      }
      if(e.key==='Escape') document.getElementById('searchResults')?.classList.remove('show');
    });
    document.addEventListener('click',globalClickOnce,{once:true});
    document.getElementById('notificationsBtn')?.addEventListener('click',e=>{e.stopPropagation();toggleNotifications();});
  }

  function globalClickOnce(){
    document.addEventListener('click',e=>{
      if(!e.target.closest('.global-search')) document.getElementById('searchResults')?.classList.remove('show');
      if(!e.target.closest('#notificationsBtn')&&!e.target.closest('#notificationDropdown')) document.getElementById('notificationDropdown')?.remove();
    });
  }

  function searchCryptos(term){
    const q=String(term||'').trim().toLowerCase(); if(!q) return [];
    return STOCKS.filter(s=>s.symbol.toLowerCase().includes(q)||s.name.toLowerCase().includes(q)||s.sector.toLowerCase().includes(q)).slice(0,8);
  }
  function renderSearchResults(term){
    const box=document.getElementById('searchResults'); if(!box) return;
    const hits=searchCryptos(term);
    if(!String(term).trim()){box.classList.remove('show');return;}
    box.innerHTML=hits.length?hits.map(s=>{
      const c=changePct(s.symbol);
      return `<div class="search-item" data-symbol="${s.symbol}">${cryptoLogo(s.symbol)}<div class="symbol-meta"><strong>${s.symbol}</strong><span>${esc(s.name)}</span></div><div class="search-price mono"><strong>${money(quote(s.symbol).price)}</strong><span class="${c>=0?'positive':'negative'}">${pct(c)}</span></div></div>`;
    }).join(''):`<div class="empty-state" style="padding:22px"><p>No matching crypto assets.</p></div>`;
    box.classList.add('show');
    box.querySelectorAll('.search-item').forEach(el=>el.addEventListener('click',()=>goTrade(el.dataset.symbol)));
  }
  function goTrade(symbol){ state.selectedSymbol=symbol; saveState(); location.href=`trade.html?symbol=${encodeURIComponent(symbol)}`; }

  function toggleNotifications(){
    const existing=document.getElementById('notificationDropdown'); if(existing){existing.remove();return;}
    const drop=document.createElement('div'); drop.className='dropdown'; drop.id='notificationDropdown';
    drop.innerHTML=`<div class="dropdown-head"><strong>Notifications</strong><button class="text-link" id="markRead">Mark all read</button></div>${state.notifications.slice(0,7).map(n=>`<div class="notification-item ${n.read?'':'unread'}"><div class="notification-icon">${icon(n.type==='trade'?'trade':n.type==='funds'?'dollar':n.type==='chart'?'chart':n.type==='shield'?'shield':'bell')}</div><div><strong>${esc(n.title)}</strong><p>${esc(n.body)}</p><time>${relativeTime(n.date)}</time></div></div>`).join('')}`;
    document.body.appendChild(drop);
    document.getElementById('markRead')?.addEventListener('click',()=>{state.notifications.forEach(n=>n.read=true);saveState();drop.remove();renderCurrentPage();});
  }

  function openMobileMenu(){
    openModal('Navigation',`<div style="display:grid;gap:6px">${[
      ['Overview','dashboard.html','dashboard'],['Markets','markets.html','markets'],['Practice trade','trade.html','trade'],['Portfolio','portfolio.html','portfolio'],['Watchlist','watchlist.html','star'],['History','activity.html','activity'],['Orders','orders.html','orders'],['Settings','settings.html','settings']
    ].map(x=>`<a class="nav-link" href="${x[1]}">${icon(x[2])}<span style="display:inline">${x[0]}</span></a>`).join('')}<button class="nav-link" id="logoutMobile" style="border:0;background:transparent;cursor:pointer">${icon('logout')}<span style="display:inline">Sign out</span></button></div>`,'');
    document.getElementById('logoutMobile')?.addEventListener('click',logout);
  }

  function openModal(title,body,foot=''){
    closeModal();
    const el=document.createElement('div'); el.className='modal-backdrop'; el.id='modalBackdrop';
    el.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h3>${esc(title)}</h3><button class="icon-btn" id="modalClose" aria-label="Close">${icon('x')}</button></div><div class="modal-body">${body}</div>${foot?`<div class="modal-foot">${foot}</div>`:''}</div>`;
    document.body.appendChild(el); document.body.style.overflow='hidden';
    el.addEventListener('click',e=>{if(e.target===el)closeModal();}); document.getElementById('modalClose')?.addEventListener('click',closeModal);
    document.addEventListener('keydown',modalEscape,{once:true});
  }
  function modalEscape(e){if(e.key==='Escape')closeModal();}
  function closeModal(){document.getElementById('modalBackdrop')?.remove();document.body.style.overflow='';}

  function toast(title,msg,type='success'){
    let stack=document.getElementById('toastStack');
    if(!stack){stack=document.createElement('div');stack.className='toast-stack';stack.id='toastStack';document.body.appendChild(stack);}
    const t=document.createElement('div');t.className='toast';
    t.innerHTML=`<div class="toast-icon ${type==='error'?'error':''}">${icon(type==='error'?'info':'check')}</div><div><strong>${esc(title)}</strong><p>${esc(msg)}</p></div><button class="toast-close">${icon('x')}</button>`;
    stack.appendChild(t);t.querySelector('.toast-close').addEventListener('click',()=>t.remove());setTimeout(()=>t.remove(),4500);
  }

  function logout(){ state.session=false;saveState();location.href='index.html'; }

  function sparkline(symbol, points=30){
    const q=quote(symbol); const arr=q.history.slice(-points).map(x=>x.p); if(arr.length<2)return '';
    const min=Math.min(...arr),max=Math.max(...arr),range=max-min||1;
    const pts=arr.map((p,i)=>`${(i/(arr.length-1))*100},${28-((p-min)/range)*24}`).join(' ');
    const up=arr.at(-1)>=arr[0]; const color=up?'#4cdfa6':'#ff7897';
    return `<svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  }

  function cryptoRow(symbol){
    const s=SYMBOL_MAP[symbol],q=quote(symbol),c=changePct(symbol),watched=state.watchlist.includes(symbol);
    return `<div class="crypto-row" data-live-symbol="${symbol}"><div class="crypto-identity">${cryptoLogo(symbol)}<div class="symbol-meta"><strong>${symbol}</strong><span class="company-name">${esc(s.name)}</span></div></div><div class="spark">${sparkline(symbol)}</div><div class="crypto-price mono"><strong data-live-price>${money(q.price)}</strong><span class="${c>=0?'positive':'negative'}" data-live-change>${pct(c)}</span></div><div class="row-actions"><button class="star-btn ${watched?'active':''}" data-watch="${symbol}" aria-label="${watched?'Remove from':'Add to'} watchlist">${icon('star')}</button></div></div>`;
  }

  function bindWatchButtons(scope=document){
    scope.querySelectorAll('[data-watch]').forEach(btn=>btn.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();toggleWatch(btn.dataset.watch);
    }));
  }
  function toggleWatch(symbol){
    const i=state.watchlist.indexOf(symbol);
    if(i>=0){state.watchlist.splice(i,1);toast('Removed from watchlist',`${symbol} removed.`);}
    else{state.watchlist.push(symbol);toast('Added to watchlist',`${symbol} added.`);}
    saveState();renderCurrentPage();
  }

  function dashboardContent(){
    const m=portfolioMetrics();
    const symbols=state.watchlist.slice(0,6);
    const movers=[...STOCKS].sort((a,b)=>Math.abs(changePct(b.symbol))-Math.abs(changePct(a.symbol))).slice(0,4);
    const focus=SYMBOL_MAP[state.selectedSymbol]?state.selectedSymbol:'LMX-USD', fs=SYMBOL_MAP[focus], fq=quote(focus), fc=changePct(focus), ft=coinTicker(focus);
    const held=Object.values(state.holdings).filter(x=>x.qty>0).length;
    return `<section class="auralis-hero">
        <div class="auralis-hero-copy"><span class="hero-eyebrow">PAPER-TRADING SIMULATOR</span><h2>Practice crypto trading with virtual money.</h2><p>Prices are simulated in your browser and every order uses virtual dollars. Nothing here is real money, a real exchange or investment advice.</p><div class="hero-actions"><button class="btn primary" id="quickTradeBtn">${icon('trade')} Place a practice trade</button><button class="btn" id="fundsBtn">${icon('plus')} Add / remove practice funds</button></div></div>
        <div class="balance-orbit"><span class="orbit-label">Practice account value (virtual)</span><strong class="orbit-value mono">${money(m.equity)}</strong><span class="orbit-return ${m.totalPnl>=0?'positive':'negative'}">${signedMoney(m.totalPnl)} all-time</span><div class="orbit-grid"><div><span>Today</span><strong class="${m.day>=0?'positive':'negative'}">${signedMoney(m.day)}</strong></div><div><span>Virtual cash</span><strong>${money(m.cash)}</strong></div><div><span>Assets held</span><strong>${held}</strong></div></div></div>
      </section>
      <div class="discovery-ribbon">
        ${['VYN-USD','LMX-USD','KVR-USD','BRG-USD','PRL-USD'].map(sym=>{const c=changePct(sym),x=SYMBOL_MAP[sym];return `<button class="ribbon-asset ${sym===focus?'active':''}" data-click-symbol="${sym}" data-live-symbol="${sym}">${cryptoLogo(sym)}<span><small>${esc(x.name)}</small><strong class="mono" data-live-price>${money(quote(sym).price)}</strong></span><em class="${c>=0?'positive':'negative'} mono" data-live-change>${pct(c)}</em></button>`}).join('')}
      </div>
      <div class="auralis-dashboard-grid section-gap">
        <div class="card canvas-card">
          <div class="canvas-head"><div><span class="section-eyebrow">SIMULATED CHART</span><div class="chart-symbol">${cryptoLogo(focus)}<div><strong>${esc(fs.name)} / USD</strong><div class="muted" style="font-size:11px;margin-top:3px">${ft}/USD · simulated price</div></div></div></div><div class="canvas-quote" data-live-symbol="${focus}"><div class="chart-price mono" id="dashChartPrice" data-live-price>${money(fq.price)}</div><span class="delta ${fc>=0?'up':'down'}" id="dashChartChange" data-live-change>${pct(fc)}</span></div></div>
          <div class="canvas-controls"><div class="pill-tabs" id="dashRanges">${['1D','1W','1M','3M','1Y'].map(r=>`<button class="pill-tab ${state.ui.chartRange===r?'active':''}" data-range="${r}">${r}</button>`).join('')}</div><a class="card-link" href="trade.html?symbol=${encodeURIComponent(focus)}">Open in practice trade →</a></div>
          <div class="chart-wrap"><canvas id="dashboardChart" aria-label="Selected crypto price chart"></canvas><div class="chart-watermark">${ft}</div></div>
          <div class="canvas-stats"><div><span>24h high</span><strong class="mono">${money(fq.high)}</strong></div><div><span>24h low</span><strong class="mono">${money(fq.low)}</strong></div><div><span>Market cap</span><strong>${fs.marketCap}</strong></div><div><span>Network</span><strong>${esc(fs.network)}</strong></div></div>
        </div>
        <div class="auralis-side-stack">
          <div class="card action-studio"><div class="card-head"><div><span class="section-eyebrow">QUICK ACTIONS</span><h3 class="card-title">What do you want to practice?</h3></div><span class="badge green">Virtual</span></div><div class="action-lanes"><button data-quick-side="Buy"><span class="lane-icon">${icon('arrowDown')}</span><div><strong>Practice a buy</strong><small>Uses virtual dollars</small></div>${icon('chevronRight')}</button><button data-quick-side="Sell"><span class="lane-icon">${icon('arrowUp')}</span><div><strong>Practice a sell</strong><small>Sell from your virtual holdings</small></div>${icon('chevronRight')}</button><a href="markets.html"><span class="lane-icon">${icon('search')}</span><div><strong>Browse the markets</strong><small>Simulated prices for 18 coins</small></div>${icon('chevronRight')}</a></div></div>
          <div class="card radar-card"><div class="card-head"><div><span class="section-eyebrow">MOVERS</span><h3 class="card-title">Biggest simulated moves</h3></div><a class="card-link" href="markets.html">Markets</a></div><div class="movers">${movers.map(s=>moverRow(s.symbol)).join('')}</div></div>
        </div>
      </div>
      <div class="card watchlist-card signal-card section-gap"><div class="card-head" style="padding:18px 18px 4px"><div><span class="section-eyebrow">WATCHLIST</span><h3 class="card-title">Coins you are following</h3><div class="card-subtitle">Simulated prices, generated in your browser</div></div><a class="card-link" href="watchlist.html">Open watchlist</a></div>${symbols.length?symbols.map(cryptoRow).join(''):`${emptyState('star','Watchlist is empty','Star coins on the Markets page to keep them close.','Open markets','markets.html')}`}</div>`;
  }

  function metricCard(label,value,ic,delta,up,foot){
    return `<div class="card metric-card"><div class="metric-top"><span class="metric-label">${esc(label)}</span><div class="metric-icon">${icon(ic)}</div></div><div><div class="metric-value mono">${value}</div><div class="metric-foot"><span class="delta ${up?'up':'down'}">${up?icon('arrowUp'):icon('arrowDown')} ${delta}</span> · ${esc(foot)}</div></div></div>`;
  }
  function moverRow(symbol){
    const s=SYMBOL_MAP[symbol],c=changePct(symbol),q=quote(symbol);
    return `<div class="mover" data-click-symbol="${symbol}">${cryptoLogo(symbol)}<div class="symbol-meta"><strong>${symbol}</strong><span>${esc(s.name)}</span></div><div class="mover-change mono"><strong>${money(q.price)}</strong><span class="${c>=0?'positive':'negative'}">${pct(c)}</span></div></div>`;
  }
  function emptyState(ic,title,text,button,file){return `<div class="empty-state"><div class="empty-icon">${icon(ic)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${button?`<a class="btn small" href="${file}">${esc(button)}</a>`:''}</div>`;}

  function bindDashboard(){
    document.getElementById('quickTradeBtn')?.addEventListener('click',()=>goTrade(state.selectedSymbol||'LMX-USD'));
    document.querySelectorAll('[data-quick-side]').forEach(b=>b.addEventListener('click',()=>{sessionStorage.setItem('auralisSide',b.dataset.quickSide);goTrade(state.selectedSymbol||'LMX-USD')}));
    document.querySelectorAll('[data-click-symbol]').forEach(el=>el.addEventListener('click',()=>{state.selectedSymbol=el.dataset.clickSymbol;saveState();renderCurrentPage();}));
    bindWatchButtons();
    document.getElementById('fundsBtn')?.addEventListener('click',openFundsModal);
    document.querySelectorAll('#dashRanges [data-range]').forEach(btn=>btn.addEventListener('click',()=>{state.ui.chartRange=btn.dataset.range;saveState();renderDashboardChart();document.querySelectorAll('#dashRanges .pill-tab').forEach(x=>x.classList.toggle('active',x===btn));}));
    renderDashboardChart();
  }

  function marketsContent(){
    const cat=state.ui.marketCategory||'All';
    const cats=['All','Layer 1','DeFi','Infrastructure','Payments','Store of Value','Meme'];
    const filtered=cat==='All'?STOCKS:STOCKS.filter(s=>s.sector===cat);
    const advances=STOCKS.filter(s=>changePct(s.symbol)>=0).length;
    const leader=[...STOCKS].sort((a,b)=>changePct(b.symbol)-changePct(a.symbol))[0];
    const laggard=[...STOCKS].sort((a,b)=>changePct(a.symbol)-changePct(b.symbol))[0];
    return `<div class="content-head auralis-page-intro"><div><span class="section-eyebrow">MARKETS</span><h2>The simulated market</h2><p>18 coins with prices generated by a local simulator. Filter by category and open any coin in the practice trade screen.</p></div><div class="head-actions"><button class="btn" id="refreshMarket">${icon('refresh')} Step simulation</button></div></div>
      <section class="discovery-summary"><div class="summary-main"><span class="hero-eyebrow">MARKET BREADTH</span><strong>${advances} <small>rising</small></strong><p>${STOCKS.length-advances} assets are lower across the current 24h comparison.</p></div><div class="summary-pair"><div><span>Leader</span><strong>${leader.symbol}</strong><em class="positive">${pct(changePct(leader.symbol))}</em></div><div><span>Cooling</span><strong>${laggard.symbol}</strong><em class="negative">${pct(changePct(laggard.symbol))}</em></div></div></section>
      <div class="section-gap market-categories">${cats.map(c=>`<button class="category-btn ${c===cat?'active':''}" data-category="${c}">${c}</button>`).join('')}</div>
      <div class="market-card-grid section-gap">${filtered.map(marketAssetCard).join('')}</div>`;
  }

  function marketAssetCard(s){
    const q=quote(s.symbol),c=changePct(s.symbol),w=state.watchlist.includes(s.symbol);
    return `<article class="market-asset-card" data-live-symbol="${s.symbol}"><div class="asset-card-top"><div class="crypto-identity">${cryptoLogo(s.symbol)}<div><strong>${s.symbol}</strong><span>${esc(s.name)}</span></div></div><button class="star-btn ${w?'active':''}" data-watch="${s.symbol}" aria-label="Toggle watchlist">${icon('star')}</button></div><div class="asset-card-price"><strong class="mono" data-live-price>${money(q.price)}</strong><span class="${c>=0?'positive':'negative'} mono" data-live-change>${pct(c)}</span></div><div class="asset-spark spark">${sparkline(s.symbol,36)}</div><div class="asset-card-meta"><span>${esc(s.sector)}</span><span>${esc(s.marketCap)}</span></div><button class="asset-open" data-trade-symbol="${s.symbol}">Practice trade ${icon('chevronRight')}</button></article>`;
  }

  function marketTableRow(s){
    const q=quote(s.symbol),c=changePct(s.symbol),w=state.watchlist.includes(s.symbol);
    return `<tr data-live-symbol="${s.symbol}"><td><div class="symbol-cell">${cryptoLogo(s.symbol)}<div><strong>${s.symbol}</strong><div class="company">${esc(s.name)}</div></div></div></td><td class="mono"><strong data-live-price>${money(q.price)}</strong></td><td class="mono ${c>=0?'positive':'negative'}" data-live-change>${pct(c)}</td><td class="mono">${money(q.low)} – ${money(q.high)}</td><td>${esc(s.marketCap)}</td><td><span class="badge">${esc(s.sector)}</span></td><td><button class="star-btn ${w?'active':''}" data-watch="${s.symbol}">${icon('star')}</button></td><td class="action-cell"><button class="btn small" data-trade-symbol="${s.symbol}">Trade</button></td></tr>`;
  }
  function bindMarkets(){
    document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{state.ui.marketCategory=b.dataset.category;saveState();renderCurrentPage();}));
    document.querySelectorAll('[data-trade-symbol]').forEach(b=>b.addEventListener('click',()=>goTrade(b.dataset.tradeSymbol)));
    document.querySelectorAll('[data-click-symbol]').forEach(el=>el.addEventListener('click',()=>goTrade(el.dataset.clickSymbol)));
    bindWatchButtons();
    document.getElementById('refreshMarket')?.addEventListener('click',()=>{tickMarket();toast('Simulation stepped','Simulated prices updated.');});
  }

  function selectedTradeSymbol(){
    const qs=new URLSearchParams(location.search); const sym=qs.get('symbol');
    if(sym&&SYMBOL_MAP[sym]){state.selectedSymbol=sym;saveState();return sym;}
    return SYMBOL_MAP[state.selectedSymbol]?state.selectedSymbol:'LMX-USD';
  }

  function tradeContent(){
    const symbol=selectedTradeSymbol(),s=SYMBOL_MAP[symbol],q=quote(symbol),c=changePct(symbol),pos=holding(symbol),ticker=coinTicker(symbol);
    const side=sessionStorage.getItem('auralisSide')||'Buy';sessionStorage.removeItem('auralisSide');
    const indicators=state.ui.indicators||['SMA'];
    return `<div class="content-head auralis-page-intro"><div><span class="section-eyebrow">PRACTICE TRADE</span><h2>${ticker}/USD paper order</h2><p>Place a practice order with virtual dollars against simulated prices.</p></div><div class="head-actions"><button class="btn ${state.watchlist.includes(symbol)?'':'ghost'}" id="tradeWatch">${icon('star')} ${state.watchlist.includes(symbol)?'On watchlist':'Add to watchlist'}</button></div></div>
      <div class="trade-layout auralis-trade-layout">
        <aside class="card trade-ticket studio-ticket">
          <div class="studio-asset"><div class="quote-identity">${cryptoLogo(symbol)}<div><span class="section-eyebrow">PAPER ORDER</span><h2>${ticker}/USD</h2><p>${esc(s.name)} · ${esc(s.sector)}</p></div></div><div class="studio-live" data-live-symbol="${symbol}"><strong class="mono" data-live-price>${money(q.price)}</strong><span class="${c>=0?'positive':'negative'}" data-live-change>${pct(c)}</span></div></div>
          <div class="buy-sell"><button class="side-btn buy ${side==='Buy'?'active':''}" data-side="Buy">Buy</button><button class="side-btn sell ${side==='Sell'?'active':''}" data-side="Sell">Sell</button></div>
          <div class="ticket-fields">
            <div class="form-group"><label class="form-label">Order type</label><div class="segmented" id="orderTypes"><button class="segment active" data-order-type="Market">Market</button><button class="segment" data-order-type="Limit">Limit</button><button class="segment" data-order-type="Stop">Stop</button></div></div>
            <div class="form-group"><label class="form-label" for="orderQty">Coin amount</label><div class="input-suffix"><input class="input mono" id="orderQty" type="number" min="0" step="0.000001" value="${ticker==='KVR'?'0.001':'1'}"><span class="suffix">${ticker}</span></div></div>
            <div class="form-group hidden" id="limitGroup"><label class="form-label" for="limitPrice">Desired limit</label><div class="input-suffix"><input class="input mono" id="limitPrice" type="number" min="0" step="0.01" value="${q.price.toFixed(q.price<1?6:2)}"><span class="suffix">USD</span></div></div>
            <div class="form-group hidden" id="stopGroup"><label class="form-label" for="stopPrice">Activation price</label><div class="input-suffix"><input class="input mono" id="stopPrice" type="number" min="0" step="0.01" value="${q.price.toFixed(q.price<1?6:2)}"><span class="suffix">USD</span></div></div>
            <div class="ticket-summary"><div class="summary-row"><span>Reference price</span><strong class="mono" id="ticketPrice">${money(q.price)}</strong></div><div class="summary-row"><span>Order estimate</span><strong class="mono" id="ticketEstimate">${money((ticker==='KVR'?0.001:1)*q.price)}</strong></div><div class="summary-row"><span>Virtual cash</span><strong class="mono">${money(state.cash)}</strong></div><div class="summary-row"><span>${ticker} held (virtual)</span><strong class="mono">${formatQty(pos.qty,symbol)} ${ticker}</strong></div></div>
            <div class="form-error" id="orderError"></div>
            <button class="btn primary wide studio-submit" id="submitOrder">Place practice buy</button>
            <div class="ticket-note">Paper trading only. Orders use virtual money; limit and stop orders wait for their simulated triggers. Not investment advice.</div>
          </div>
        </aside>
        <div class="grid trade-canvas-stack">
          <div class="card trade-chart market-canvas-large">
            <div class="quote-head"><div><span class="section-eyebrow">SIMULATED CHART</span><div class="quote-number quote-number-left" data-live-symbol="${symbol}"><strong class="mono" data-live-price>${money(q.price)}</strong><span class="${c>=0?'positive':'negative'}" data-live-change>${signedMoney(dayChange(symbol))} (${pct(c)})</span></div></div><div class="range-stats compact-range"><div class="range-stat"><span>Open</span><strong class="mono">${money(q.open)}</strong></div><div class="range-stat"><span>High</span><strong class="mono">${money(q.high)}</strong></div><div class="range-stat"><span>Low</span><strong class="mono">${money(q.low)}</strong></div></div></div>
            <div class="canvas-controls"><div class="indicator-bar"><span class="muted" style="font-size:10px;font-weight:800">Layers</span>${['SMA','EMA','BOLL'].map(i=>`<button class="indicator-btn ${indicators.includes(i)?'active':''}" data-indicator="${i}">${i==='BOLL'?'Bands':i}</button>`).join('')}</div><div class="pill-tabs" id="tradeRanges">${['1D','1W','1M','3M','1Y'].map(r=>`<button class="pill-tab ${state.ui.chartRange===r?'active':''}" data-range="${r}">${r}</button>`).join('')}</div></div>
            <div class="chart-wrap trade-canvas-wrap"><canvas id="tradeChart" aria-label="${ticker} price chart"></canvas><div class="chart-watermark">${ticker}</div></div>
            <div class="analysis-grid" id="analysisGrid">${analysisCards(symbol)}</div>
          </div>
          <div class="card asset-notes"><div><span class="section-eyebrow">COIN NOTES</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p></div><div class="asset-note-grid"><div><span>Market cap</span><strong>${esc(s.marketCap)}</strong></div><div><span>Network</span><strong>${esc(s.network)}</strong></div><div><span>Supply</span><strong>${esc(s.supply)}</strong></div><div><span>Your virtual balance</span><strong class="mono">${formatQty(pos.qty,symbol)} ${ticker}</strong></div></div></div>
        </div>
      </div>`;
  }

  function indicatorValues(symbol){
    const prices=historicSeries(symbol,state.ui.chartRange||'1D').map(x=>x.p);
    const smaVals=sma(prices,20),emaVals=ema(prices,20),rsiVals=rsi(prices,14),macdVals=macd(prices),bollVals=bollinger(prices,20,2);
    return {prices,sma:smaVals,ema:emaVals,rsi:rsiVals,macd:macdVals,boll:bollVals};
  }
  function analysisCards(symbol){
    const v=indicatorValues(symbol); const last=v.prices.at(-1);
    const r=v.rsi.at(-1);const m=v.macd.line.at(-1);const sig=v.macd.signal.at(-1);const bU=v.boll.upper.at(-1),bL=v.boll.lower.at(-1);
    let rLabel=r>70?'Overbought':r<30?'Oversold':'Neutral';
    let mLabel=m>sig?'Bullish momentum':'Bearish momentum';
    let bLabel=last>bU?'Above upper band':last<bL?'Below lower band':'Inside bands';
    return `<div class="analysis-card"><span>RSI (14)</span><strong class="mono">${Number.isFinite(r)?r.toFixed(1):'—'}</strong><small>${rLabel}</small></div><div class="analysis-card"><span>MACD</span><strong class="mono ${m>=sig?'positive':'negative'}">${Number.isFinite(m)?m.toFixed(2):'—'}</strong><small>${mLabel}</small></div><div class="analysis-card"><span>Bollinger</span><strong class="mono">${Number.isFinite(bU)?money(bU):'—'}</strong><small>${bLabel}</small></div>`;
  }

  function bindTrade(){
    const symbol=selectedTradeSymbol();
    let side=document.querySelector('.side-btn.active')?.dataset.side||'Buy';
    let type='Market';
    document.querySelectorAll('[data-side]').forEach(b=>b.addEventListener('click',()=>{side=b.dataset.side;document.querySelectorAll('[data-side]').forEach(x=>x.classList.toggle('active',x===b));document.querySelector('[data-side="Buy"]').classList.toggle('buy',true);document.querySelector('[data-side="Sell"]').classList.toggle('sell',true);updateOrderButton();}));
    document.querySelectorAll('[data-order-type]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.orderType;document.querySelectorAll('[data-order-type]').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('limitGroup').classList.toggle('hidden',type!=='Limit');document.getElementById('stopGroup').classList.toggle('hidden',type!=='Stop');updateOrderButton();}));
    document.querySelectorAll('[data-indicator]').forEach(b=>b.addEventListener('click',()=>{const i=b.dataset.indicator;const arr=state.ui.indicators||[];const idx=arr.indexOf(i);if(idx>=0)arr.splice(idx,1);else arr.push(i);state.ui.indicators=arr;saveState();b.classList.toggle('active');renderTradeChart();}));
    document.querySelectorAll('#tradeRanges [data-range]').forEach(b=>b.addEventListener('click',()=>{state.ui.chartRange=b.dataset.range;saveState();document.querySelectorAll('#tradeRanges .pill-tab').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('analysisGrid').innerHTML=analysisCards(symbol);renderTradeChart();}));
    const qty=document.getElementById('orderQty'); qty?.addEventListener('input',updateTicketEstimate);
    document.getElementById('tradeWatch')?.addEventListener('click',()=>toggleWatch(symbol));
    document.getElementById('submitOrder')?.addEventListener('click',()=>{
      const result=placeOrder({symbol,side,type,qty:qty.value,limitPrice:document.getElementById('limitPrice')?.value,stopPrice:document.getElementById('stopPrice')?.value});
      const err=document.getElementById('orderError');
      if(!result.ok){err.textContent=result.msg;err.classList.add('show');return;}
      err.classList.remove('show');
      if(type==='Market'){ const filled=result.order; renderCurrentPage(); setTimeout(()=>toast('Practice order filled',`${filled.side} ${filled.qty} ${filled.symbol} at ${money(filled.fillPrice)} (virtual).`,'success'),0); } else {qty.value=coinTicker(symbol)==='KVR'?'0.001':'1';updateTicketEstimate();}
    });
    function updateOrderButton(){document.getElementById('submitOrder').textContent=`Place practice ${side.toLowerCase()}`;}
    function updateTicketEstimate(){const n=Number(qty.value||0);document.getElementById('ticketEstimate').textContent=money(n*quote(symbol).price);}
    updateOrderButton(); renderTradeChart();
  }

  function portfolioContent(){
    const m=portfolioMetrics();
    const positions=Object.entries(state.holdings).filter(([,p])=>p.qty>0).sort((a,b)=>b[1].qty*quote(b[0]).price-a[1].qty*quote(a[0]).price);
    const colors=['#9b8cff','#62d4ff','#4cdfa6','#ffd36a','#c088ff','#ff7897','#6f8cff','#79f0d0'];
    const alloc=positions.map(([sym,p],i)=>({sym,value:p.qty*quote(sym).price,pct:m.marketValue?100*p.qty*quote(sym).price/m.marketValue:0,color:colors[i%colors.length]}));
    let angle=0;const grad=alloc.map(a=>{const st=angle;angle+=a.pct*3.6;return `${a.color} ${st}deg ${angle}deg`;}).join(',');
    return `<div class="content-head"><div><span class="section-eyebrow">PORTFOLIO</span><h2>Virtual balances</h2><p>Your virtual cash, simulated coin balances, allocation and practice results in one place.</p></div><div class="head-actions"><button class="btn" id="portfolioFunds">${icon('dollar')} Add / remove practice funds</button><button class="btn primary" id="portfolioTrade">${icon('trade')} Trade</button></div></div>
      <div class="card portfolio-hero"><div><span class="muted" style="font-size:11px;font-weight:800">Total practice value (virtual)</span><div class="portfolio-value mono" data-portfolio-equity>${money(m.equity)}</div><div class="portfolio-pnl"><span class="delta ${m.totalPnl>=0?'up':'down'}">${m.totalPnl>=0?icon('arrowUp'):icon('arrowDown')} ${signedMoney(m.totalPnl)} total return</span><span class="muted" style="font-size:11px">24h <strong class="${m.day>=0?'positive':'negative'}">${signedMoney(m.day)}</strong></span></div></div><div class="book-row" style="min-width:min(340px,100%)"><div class="book-cell"><span>Virtual cash</span><strong class="mono">${money(m.cash)}</strong></div><div class="book-cell"><span>Market value</span><strong class="mono">${money(m.marketValue)}</strong></div></div></div>
      <div class="grid grid-3 section-gap">
        ${metricCard('Unrealized P&L',signedMoney(m.unrealized),'chart',pct(m.cost?m.unrealized/m.cost*100:0),m.unrealized>=0,'Open positions')}
        ${metricCard('Realized P&L',signedMoney(state.realizedPnl),'activity',money(Math.abs(state.realizedPnl)),state.realizedPnl>=0,'Closed trades')}
        ${metricCard('Buying power',money(m.buyingPower),'dollar',money(m.cash),true,'Virtual cash for practice orders')}
      </div>
      <div class="grid grid-2 section-gap">
        <div class="card card-pad"><div class="card-head"><div><h3 class="card-title">Allocation</h3><div class="card-subtitle">By current market value</div></div></div>${positions.length?`<div class="allocation-wrap"><div class="donut" style="background:conic-gradient(${grad||'#263247 0 360deg'})"><div class="donut-center"><strong>${positions.length}</strong><span>positions</span></div></div><div class="allocation-list">${alloc.map(a=>`<div class="allocation-item"><span class="allocation-dot" style="background:${a.color}"></span><span>${a.sym}</span><strong>${a.pct.toFixed(1)}%</strong></div>`).join('')}</div></div>`:emptyState('pie','No allocation yet','Make a practice buy to create your first position.','Trade now','trade.html')}</div>
        <div class="card card-pad"><div class="card-head"><div><h3 class="card-title">Performance snapshot</h3><div class="card-subtitle">Practice result vs. practice funds added</div></div></div><div class="chart-wrap" style="height:220px"><canvas id="portfolioChart"></canvas></div></div>
      </div>
      <div class="card table-card section-gap"><div class="card-head" style="padding:16px 16px 0"><div><h3 class="card-title">Positions</h3><div class="card-subtitle">Live simulated crypto balances</div></div></div>${positions.length?`<div class="table-scroll"><table class="data-table"><thead><tr><th>Asset</th><th>Amount</th><th>Avg cost</th><th>Price</th><th>Market value</th><th>24h P&L</th><th>Total return</th><th></th></tr></thead><tbody>${positions.map(([sym,p])=>positionRow(sym,p)).join('')}</tbody></table></div>`:emptyState('portfolio','No positions','Your open holdings will appear here.','Browse markets','markets.html')}</div>`;
  }
  function positionRow(sym,p){
    const s=SYMBOL_MAP[sym],q=quote(sym),value=p.qty*q.price,day=p.qty*(q.price-q.prevClose),ret=p.qty*(q.price-p.avg),retPct=p.avg?100*(q.price-p.avg)/p.avg:0;
    return `<tr data-live-symbol="${sym}"><td><div class="symbol-cell">${cryptoLogo(sym)}<div><strong>${sym}</strong><div class="company">${esc(s.name)}</div></div></div></td><td class="mono">${formatQty(p.qty,sym)}</td><td class="mono">${money(p.avg)}</td><td class="mono" data-live-price>${money(q.price)}</td><td class="mono">${money(value)}</td><td class="mono ${day>=0?'positive':'negative'}">${signedMoney(day)}</td><td><strong class="mono ${ret>=0?'positive':'negative'}">${signedMoney(ret)}</strong><div class="company ${ret>=0?'positive':'negative'}">${pct(retPct)}</div></td><td class="action-cell"><button class="btn small" data-trade-symbol="${sym}">Trade</button></td></tr>`;
  }
  function bindPortfolio(){
    document.getElementById('portfolioFunds')?.addEventListener('click',openFundsModal);document.getElementById('portfolioTrade')?.addEventListener('click',()=>goTrade(state.selectedSymbol||'LMX-USD'));
    document.querySelectorAll('[data-trade-symbol]').forEach(b=>b.addEventListener('click',()=>goTrade(b.dataset.tradeSymbol)));renderPortfolioChart();
  }

  function ordersContent(){
    const filter=state.ui.orderFilter||'All'; const options=['All','Pending','Filled','Cancelled','Rejected'];
    const orders=state.orders.filter(o=>filter==='All'||o.status===filter).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
    const pending=state.orders.filter(o=>o.status==='Pending').length,filled=state.orders.filter(o=>o.status==='Filled').length;
    return `<div class="content-head"><div><span class="section-eyebrow">ORDERS</span><h2>Practice orders</h2><p>Pending, filled, cancelled and rejected paper orders.</p></div><div class="head-actions"><a class="btn primary" href="trade.html">${icon('plus')} New practice order</a></div></div>
      <div class="grid grid-3"><div class="card metric-card"><div class="metric-top"><span class="metric-label">Pending orders</span><div class="metric-icon">${icon('clock')}</div></div><div class="metric-value">${pending}</div><div class="metric-foot">Waiting for a trigger</div></div><div class="card metric-card"><div class="metric-top"><span class="metric-label">Filled orders</span><div class="metric-icon">${icon('check')}</div></div><div class="metric-value">${filled}</div><div class="metric-foot">All-time simulated fills</div></div><div class="card metric-card"><div class="metric-top"><span class="metric-label">Realized P&L</span><div class="metric-icon">${icon('activity')}</div></div><div class="metric-value mono ${state.realizedPnl>=0?'positive':'negative'}">${signedMoney(state.realizedPnl)}</div><div class="metric-foot">From completed sells</div></div></div>
      <div class="filter-row section-gap">${options.map(x=>`<button class="filter-btn ${filter===x?'active':''}" data-order-filter="${x}">${x}</button>`).join('')}</div>
      <div class="card table-card section-gap">${orders.length?`<div class="table-scroll"><table class="data-table"><thead><tr><th>Order</th><th>Asset</th><th>Side</th><th>Type</th><th>Amount</th><th>Trigger / fill</th><th>Status</th><th>Created</th><th></th></tr></thead><tbody>${orders.map(orderRow).join('')}</tbody></table></div>`:emptyState('orders','No matching orders','Try a different status filter or place a new practice trade.','New practice order','trade.html')}</div>`;
  }
  function orderRow(o){
    const trigger=o.type==='Limit'?money(o.limitPrice):o.type==='Stop'?money(o.stopPrice):o.fillPrice?money(o.fillPrice):'Market';
    return `<tr><td class="mono subtle">${esc(o.id.slice(-9))}</td><td><div class="symbol-cell">${cryptoLogo(o.symbol)}<div><strong>${o.symbol}</strong><div class="company">${esc(SYMBOL_MAP[o.symbol]?.name||'')}</div></div></div></td><td><span class="badge ${o.side==='Buy'?'green':'red'}">${o.side}</span></td><td>${o.type}</td><td class="mono">${formatQty(o.qty,o.symbol)}</td><td class="mono">${trigger}</td><td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td><td>${formatDate(o.createdAt)}</td><td class="action-cell">${o.status==='Pending'?`<button class="btn small danger" data-cancel-order="${o.id}">Cancel</button>`:`<button class="btn small" data-order-trade="${o.symbol}">Trade again</button>`}</td></tr>`;
  }
  function bindOrders(){
    document.querySelectorAll('[data-order-filter]').forEach(b=>b.addEventListener('click',()=>{state.ui.orderFilter=b.dataset.orderFilter;saveState();renderCurrentPage();}));
    document.querySelectorAll('[data-cancel-order]').forEach(b=>b.addEventListener('click',()=>cancelOrder(b.dataset.cancelOrder)));
    document.querySelectorAll('[data-order-trade]').forEach(b=>b.addEventListener('click',()=>goTrade(b.dataset.orderTrade)));
  }

  function watchlistContent(){
    const list=state.watchlist.map(s=>SYMBOL_MAP[s]).filter(Boolean);
    return `<div class="content-head"><div><span class="section-eyebrow">WATCHLIST</span><h2>Your watchlist</h2><p>Coins you starred, with simulated prices. Open one to place a practice trade.</p></div><div class="head-actions"><a class="btn" href="markets.html">${icon('plus')} Add coins</a></div></div>
      <div class="card table-card">${list.length?`<div class="table-scroll"><table class="data-table"><thead><tr><th>Asset</th><th>Price</th><th>24h change</th><th>24h range</th><th>Category</th><th>Mini trend</th><th></th></tr></thead><tbody>${list.map(s=>watchRow(s)).join('')}</tbody></table></div>`:emptyState('star','Nothing saved yet','Open Markets and use the star button to build your watchlist.','Browse markets','markets.html')}</div>`;
  }
  function watchRow(s){const q=quote(s.symbol),c=changePct(s.symbol);return `<tr data-live-symbol="${s.symbol}"><td><div class="symbol-cell">${cryptoLogo(s.symbol)}<div><strong>${s.symbol}</strong><div class="company">${esc(s.name)}</div></div></div></td><td class="mono" data-live-price>${money(q.price)}</td><td class="mono ${c>=0?'positive':'negative'}" data-live-change>${pct(c)}</td><td class="mono">${money(q.low)} – ${money(q.high)}</td><td>${esc(s.sector)}</td><td><div class="spark">${sparkline(s.symbol)}</div></td><td class="action-cell"><button class="btn small" data-watch-trade="${s.symbol}">Trade</button><button class="star-btn active" data-watch="${s.symbol}" style="display:inline-grid">${icon('star')}</button></td></tr>`}
  function bindWatchlist(){document.querySelectorAll('[data-watch-trade]').forEach(b=>b.addEventListener('click',()=>goTrade(b.dataset.watchTrade)));bindWatchButtons();}

  function activityContent(){
    const f=state.ui.activityFilter||'All';const filters=['All','Trades','Practice funds'];
    const items=state.activity.filter(a=>f==='All'||(f==='Trades'&&a.kind==='trade')||(f==='Practice funds'&&a.kind!=='trade')).sort((a,b)=>new Date(b.date)-new Date(a.date));
    return `<div class="content-head"><div><span class="section-eyebrow">HISTORY</span><h2>Practice history</h2><p>Every practice trade and practice-fund change, newest first.</p></div><div class="head-actions"><button class="btn" id="exportActivity">${icon('download')} Export CSV</button></div></div><div class="filter-row">${filters.map(x=>`<button class="filter-btn ${f===x?'active':''}" data-activity-filter="${x}">${x}</button>`).join('')}</div><div class="card card-pad section-gap"><div class="card-head"><div><h3 class="card-title">Recent activity</h3><div class="card-subtitle">Newest events first</div></div><span class="badge">${items.length} events</span></div>${items.length?`<div class="activity-list">${items.map(activityRow).join('')}</div>`:emptyState('activity','No activity here','Transactions matching this filter will appear here.')}</div>`;
  }
  function activityRow(a){const isTrade=a.kind==='trade',positive=Number(a.amount)>=0;return `<div class="activity-item"><div class="activity-icon">${icon(isTrade?'trade':a.kind==='fundsRemoved'?'arrowUp':'dollar')}</div><div class="activity-main"><strong>${esc(a.title)}</strong><span>${esc(a.detail||'')} · ${formatDate(a.date)}</span></div><div class="activity-amount mono"><strong class="${a.amount==null?'':positive?'positive':'negative'}">${a.amount==null?'—':signedMoney(a.amount)}</strong><span>${isTrade?'Practice trade':a.kind==='fundsRemoved'?'Funds removed':'Funds added'}</span></div></div>`}
  function bindActivity(){
    document.querySelectorAll('[data-activity-filter]').forEach(b=>b.addEventListener('click',()=>{state.ui.activityFilter=b.dataset.activityFilter;saveState();renderCurrentPage();}));
    document.getElementById('exportActivity')?.addEventListener('click',exportActivityCsv);
  }

  function settingsContent(){
    const tab=state.ui.settingsTab||'General';
    return `<div class="content-head"><div><span class="section-eyebrow">SETTINGS</span><h2>Personalize the simulator</h2><p>Manage appearance, alerts, local account details and practice data.</p></div></div>
      <div class="grid settings-layout">
        <div class="card settings-nav">${['General','Account','Notifications','Data & reset'].map(x=>`<button class="${tab===x?'active':''}" data-settings-tab="${x}">${x}</button>`).join('')}</div>
        <div class="card settings-panel">${settingsTabContent(tab)}</div>
      </div>`;
  }
  function settingsTabContent(tab){
    if(tab==='Account') return `<section class="settings-section"><h3>Local practice profile</h3><p>Update the local demo profile used inside this browser. No account data is sent anywhere.</p><div class="form-group"><label class="form-label" for="profileName">Display name</label><input class="input" id="profileName" value="${esc(state.account.name)}"></div><div class="form-group" style="margin-top:14px"><label class="form-label" for="profileEmail">Email</label><input class="input" id="profileEmail" type="email" value="${esc(state.account.email)}"></div><div style="margin-top:14px"><button class="btn primary" id="saveProfile">Save profile</button></div><div class="divider"></div><div class="setting-row"><div><strong>Practice status</strong><p>Your account only executes simulated crypto trades using virtual USD and virtual coin balances.</p></div><span class="badge green">Active</span></div><div class="setting-row"><div><strong>Practice funds</strong><p>Virtual dollars added minus virtual dollars removed.</p></div><strong class="mono">${money(state.practiceFunds)}</strong></div></section>`;
    if(tab==='Notifications') return `<section class="settings-section"><h3>Notifications</h3><p>Choose which in-app crypto demo trading events should create alerts.</p>${toggleRow('Order fills','Notify when paper orders fill or are rejected.','orderAlerts',state.settings.orderAlerts)}${toggleRow('Price movement alerts','Show movement notifications for coins on your watchlist.','priceAlerts',state.settings.priceAlerts)}<div class="divider"></div><button class="btn" id="markAllNotifications">${icon('check')} Mark all notifications read</button></section>`;
    if(tab==='Data & reset') return `<section class="settings-section"><h3>Data & reset</h3><p>Your trading state is stored in this browser using localStorage. Export or reset it anytime.</p><div class="setting-row"><div><strong>Local storage key</strong><p>The complete app state is saved under one browser storage key.</p></div><span class="badge mono">${STORAGE_KEY}</span></div><div class="setting-row"><div><strong>Export demo state</strong><p>Download your current holdings, orders, activity, and preferences as JSON.</p></div><button class="btn small" id="exportState">${icon('download')} Export</button></div><div class="setting-row"><div><strong>Import demo state</strong><p>Restore a previously exported Auralis JSON file.</p></div><label class="btn small" for="importStateFile">${icon('plus')} Import</label><input id="importStateFile" type="file" accept="application/json" class="hidden"></div><div class="divider"></div><div class="danger-zone"><div><strong>Reset demo data</strong><p>Erase all local trades and restore the original $100,000 virtual practice account.</p></div><button class="btn danger" id="resetDemo">${icon('trash')} Reset</button></div></section>`;
    return `<section class="settings-section"><h3>General</h3><p>Control appearance and accessibility preferences across every Auralis page. All prices come from a local simulator; the app never connects to an exchange or moves real money.</p><div class="setting-row"><div><strong>Appearance</strong><p>Choose a color theme for the trading interface.</p></div></div><div class="theme-options">${[['dark','Dark','Easy on the eyes','moon'],['light','Light','Bright workspace','sun'],['system','System','Follow device theme','monitor']].map(([id,name,desc,ic])=>`<button class="theme-option ${state.settings.theme===id?'active':''}" data-theme-choice="${id}">${icon(ic)}<strong>${name}</strong><span>${desc}</span></button>`).join('')}</div><div class="divider"></div>${toggleRow('Reduced motion','Minimize UI animation where possible.','reducedMotion',state.settings.reducedMotion)}${toggleRow('Compact density','Use a tighter table and card layout on supported screens.','compact',state.settings.compact)}</section>`;
  }
  function toggleRow(title,desc,key,checked){return `<div class="setting-row"><div><strong>${esc(title)}</strong><p>${esc(desc)}</p></div><label class="switch"><input type="checkbox" data-setting-toggle="${key}" ${checked?'checked':''}><span class="slider"></span></label></div>`;}
  function bindSettings(){
    document.querySelectorAll('[data-settings-tab]').forEach(b=>b.addEventListener('click',()=>{state.ui.settingsTab=b.dataset.settingsTab;saveState();renderCurrentPage();}));
    document.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>{state.settings.theme=b.dataset.themeChoice;saveState();applyTheme();renderCurrentPage();}));
    document.querySelectorAll('[data-setting-toggle]').forEach(i=>i.addEventListener('change',()=>{state.settings[i.dataset.settingToggle]=i.checked;saveState();toast('Preference updated','Your setting has been saved.');}));
    document.getElementById('saveProfile')?.addEventListener('click',()=>{
      const name=document.getElementById('profileName').value.trim(),email=document.getElementById('profileEmail').value.trim();
      if(!name||!/^\S+@\S+\.\S+$/.test(email)){toast('Check profile details','Enter a display name and valid email.','error');return;}
      state.account.name=name;state.account.email=email;saveState();toast('Profile saved','Account details updated locally.');renderCurrentPage();
    });
    document.getElementById('markAllNotifications')?.addEventListener('click',()=>{state.notifications.forEach(n=>n.read=true);saveState();toast('Notifications cleared','All notifications marked as read.');});
    document.getElementById('exportState')?.addEventListener('click',()=>downloadFile('auralis-state.json',JSON.stringify(state,null,2),'application/json'));
    document.getElementById('importStateFile')?.addEventListener('change',importStateFile);
    document.getElementById('resetDemo')?.addEventListener('click',confirmReset);
  }

  function openFundsModal(){
    const m=portfolioMetrics();
    openModal('Add / remove practice funds',`<p class="muted" style="font-size:12px;line-height:1.6;margin:0 0 14px">Practice funds are virtual dollars inside this simulator. They are not real money and cannot be paid in or out.</p><div class="buy-sell"><button class="side-btn buy active" data-fund-side="Add">Add</button><button class="side-btn sell" data-fund-side="Remove">Remove</button></div><div class="form-group" style="margin-top:16px"><label class="form-label" for="fundAmount">Virtual amount</label><div class="input-suffix"><input class="input mono" id="fundAmount" type="number" min="1" step="100" value="1000"><span class="suffix">USD</span></div></div><div class="ticket-summary" style="margin-top:14px"><div class="summary-row"><span>Virtual cash</span><strong>${money(m.cash)}</strong></div><div class="summary-row"><span>Practice account value</span><strong>${money(m.equity)}</strong></div></div><div class="form-error" id="fundError" style="margin-top:12px"></div>`,`<button class="btn" id="fundCancel">Cancel</button><button class="btn primary" id="fundSubmit">Add practice funds</button>`);
    let side='Add';
    document.querySelectorAll('[data-fund-side]').forEach(b=>b.addEventListener('click',()=>{side=b.dataset.fundSide;document.querySelectorAll('[data-fund-side]').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('fundSubmit').textContent=`${side} practice funds`;}));
    document.getElementById('fundCancel')?.addEventListener('click',closeModal);
    document.getElementById('fundSubmit')?.addEventListener('click',()=>{
      const amount=Number(document.getElementById('fundAmount').value);const err=document.getElementById('fundError');
      if(!Number.isFinite(amount)||amount<=0){err.textContent='Enter an amount greater than 0.';err.classList.add('show');return;}
      if(side==='Remove'&&amount>state.cash){err.textContent='You cannot remove more than your virtual cash.';err.classList.add('show');return;}
      if(side==='Add'){state.cash+=amount;state.practiceFunds+=amount;}else{state.cash-=amount;state.practiceFunds-=amount;}
      const added=side==='Add';
      state.activity.unshift({id:uid('A'),kind:added?'fundsAdded':'fundsRemoved',title:added?'Practice funds added':'Practice funds removed',detail:'Virtual dollars (simulator only)',amount:added?amount:-amount,date:nowISO()});
      addNotification(added?'Practice funds added':'Practice funds removed',`${money(amount)} of virtual money ${added?'added to':'removed from'} your practice balance.`,'funds');saveState();closeModal();toast(added?'Practice funds added':'Practice funds removed',`${money(amount)} virtual dollars.`);renderCurrentPage();
    });
  }

  function exportActivityCsv(){
    const rows=[['Date','Type','Title','Detail','Amount'],...state.activity.sort((a,b)=>new Date(b.date)-new Date(a.date)).map(a=>[a.date,a.kind,a.title,a.detail||'',a.amount??''])];
    const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');downloadFile('auralis-practice-history.csv',csv,'text/csv');toast('CSV exported','Activity history downloaded.');
  }
  function downloadFile(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function importStateFile(e){
    const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(data.version!==1)throw new Error('Unsupported version');state={...defaultState(),...data,settings:{...defaultState().settings,...data.settings},ui:{...defaultState().ui,...data.ui}};saveState();applyTheme();toast('State imported','Your demo account was restored.');renderCurrentPage();}catch(err){toast('Import failed','Choose a valid Auralis state JSON file.','error');}};reader.readAsText(file);
  }
  function confirmReset(){
    openModal('Reset demo data',`<p class="muted" style="font-size:12px;line-height:1.7;margin:0">This will erase locally stored orders, activity, watchlist changes, funds, and settings, then restore the original practice account.</p>`,`<button class="btn" id="resetCancel">Keep data</button><button class="btn danger" id="resetConfirm">Reset everything</button>`);
    document.getElementById('resetCancel')?.addEventListener('click',closeModal);document.getElementById('resetConfirm')?.addEventListener('click',()=>{localStorage.removeItem(STORAGE_KEY);state=defaultState();ensureMarket();state.session=true;saveState();applyTheme();closeModal();toast('Demo reset','Original practice account restored.');renderCurrentPage();});
  }

  function loginContent(){
    return `<div class="login-shell auralis-login">
      <section class="login-panel">
        <p class="demo-ribbon">Portfolio demo by Sabahat Atta &middot; not a real exchange</p>
        <div class="brand-lockup"><img src="images/logo.svg" alt="Auralis"><span>Auralis</span><span class="brand-tag">SIMULATOR</span></div>
        <div class="login-copy"><span class="hero-eyebrow">PAPER TRADING · VIRTUAL MONEY</span><h1>Practice crypto trading with virtual money.</h1><p>Auralis is a paper-trading simulator. You start with $100,000 of virtual dollars, prices are simulated in your browser, and no real money or coins are ever involved.</p></div>
        <form class="login-form" id="loginForm" novalidate>
          <div class="form-group"><label class="form-label" for="loginEmail">Demo email</label><input class="input" id="loginEmail" type="email" autocomplete="off" value="demo@auralis.test" placeholder="demo@auralis.test"></div>
          <div class="form-group"><label class="form-label" for="loginPassword">Demo password</label><div class="input-wrap"><input class="input with-action" id="loginPassword" type="password" autocomplete="off" value="auralis123" placeholder="auralis123"><button class="input-action" type="button" id="togglePassword" aria-label="Show password">${icon('eye')}</button></div></div>
          <div class="form-row"><label class="check"><input type="checkbox" id="rememberLogin" checked> Keep this demo session</label><button class="text-link" type="button" id="forgotPassword">Reset a demo password</button></div>
          <div class="form-error" id="loginError"></div>
          <button class="btn primary wide" type="submit" style="min-height:50px">Enter the demo</button>
          <div class="form-row" style="justify-content:center"><span class="muted" style="font-size:12px">Want your own profile?</span><button class="text-link" type="button" id="createAccount">Create a local demo account</button></div>
        </form>
        <div class="demo-credentials"><strong>Demo account</strong><br>Email: <span class="mono">demo@auralis.test</span><br>Password: <span class="mono">auralis123</span><br><span class="subtle">Everything stays in this browser. Do not use a real password.</span></div>
        <footer class="login-footer"><a href="https://sabahatatta200.github.io/Portfolio/">Portfolio</a><a href="https://github.com/sabahatatta200/Auralis-trading-app">Source code</a><span>© 2026 Auralis, a portfolio demo by Sabahat Atta</span></footer>
      </section>
      <aside class="login-visual" aria-hidden="true"><div class="visual-card auralis-preview"><div class="preview-top"><span class="hero-eyebrow">AURALIS SIMULATOR</span><span class="live-chip"><span class="live-dot"></span> SIMULATED PRICES</span></div><div class="preview-copy"><h3>Learn the mechanics.<br>Risk nothing.</h3><p>Browse a simulated market, place paper orders and review the results with virtual money.</p></div><div class="preview-board"><div class="preview-balance"><span>Starting virtual balance</span><strong class="mono">$100,000.00</strong><em>virtual</em></div><div class="fake-chart">${fakeHeroChart()}</div></div><div class="preview-modes"><span>01 · Browse</span><span>02 · Practice</span><span>03 · Review</span></div></div></aside>
    </div><div class="toast-stack" id="toastStack"></div>`;
  }
  function fakeHeroChart(){
    const pts=[];for(let i=0;i<70;i++){const y=80-Math.sin(i/7)*13-i*.42-Math.sin(i/2.4)*4;pts.push(`${i/69*100},${clamp(y,12,92)}`)}
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b8cff" stop-opacity=".32"/><stop offset="1" stop-color="#9b8cff" stop-opacity="0"/></linearGradient></defs><path d="M ${pts.join(' L ')} L 100 100 L 0 100 Z" fill="url(#heroFill)"/><polyline points="${pts.join(' ')}" fill="none" stroke="#62d4ff" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`;
  }
  function bindLogin(){
    const pw=document.getElementById('loginPassword');
    document.getElementById('togglePassword')?.addEventListener('click',e=>{const show=pw.type==='password';pw.type=show?'text':'password';e.currentTarget.innerHTML=icon(show?'eyeOff':'eye');e.currentTarget.setAttribute('aria-label',show?'Hide password':'Show password');});
    document.getElementById('loginForm')?.addEventListener('submit',e=>{
      e.preventDefault();const email=document.getElementById('loginEmail').value.trim(),password=pw.value;const err=document.getElementById('loginError');
      if(email===state.account.email&&password===state.account.password){state.session=true;saveState();location.href='dashboard.html';return;}
      err.textContent='Use the demo account shown below, or create a local demo account.';err.classList.add('show');
    });
    document.getElementById('forgotPassword')?.addEventListener('click',()=>openModal('Reset a demo password',`<p class="muted" style="font-size:12px;line-height:1.7;margin:0">This demo never sends e-mail. The demo account is <strong class="mono" style="color:var(--text)">demo@auralis.test</strong> with password <strong class="mono" style="color:var(--text)">auralis123</strong>. If you created a local demo account and forgot its password, clear this site's browser data (key <strong>${STORAGE_KEY}</strong>) to restore the demo account.</p>`));
    document.getElementById('createAccount')?.addEventListener('click',openCreateAccount);
  }
  function openCreateAccount(){
    openModal('Create a local demo account',`<p class="muted" style="font-size:12px;line-height:1.6;margin:0 0 12px">Stored only in this browser. Do not use a real password.</p><div class="form-group"><label class="form-label" for="newName">Display name</label><input class="input" id="newName" placeholder="Any name"></div><div class="form-group" style="margin-top:12px"><label class="form-label" for="newEmail">Email (any made-up address)</label><input class="input" id="newEmail" type="email" placeholder="you@example.test"></div><div class="form-group" style="margin-top:12px"><label class="form-label" for="newPassword">Demo password</label><input class="input" id="newPassword" type="password" autocomplete="new-password" placeholder="Minimum 6 characters"></div><div class="form-error" id="signupError" style="margin-top:12px"></div>`,`<button class="btn" id="signupCancel">Cancel</button><button class="btn primary" id="signupSubmit">Create local demo account</button>`);
    document.getElementById('signupCancel')?.addEventListener('click',closeModal);document.getElementById('signupSubmit')?.addEventListener('click',()=>{
      const name=document.getElementById('newName').value.trim(),email=document.getElementById('newEmail').value.trim(),password=document.getElementById('newPassword').value;const err=document.getElementById('signupError');
      if(!name||!/^\S+@\S+\.\S+$/.test(email)||password.length<6){err.textContent='Enter a name, valid email, and a password with at least 6 characters.';err.classList.add('show');return;}
      state.account={name,email,password,createdAt:nowISO()};state.session=true;saveState();location.href='dashboard.html';
    });
  }

  function historicSeries(symbol,range='1D'){
    const cfg={
      '1D':{n:90,span:1,amp:1},'1W':{n:100,span:7,amp:2.4},'1M':{n:110,span:30,amp:4.3},'3M':{n:120,span:90,amp:7},'1Y':{n:140,span:365,amp:12}
    }[range]||{n:90,span:1,amp:1};
    if(range==='1D') return quote(symbol).history.slice(-cfg.n);
    const s=SYMBOL_MAP[symbol],q=quote(symbol),rand=seededRandom(hash(symbol+range));let p=q.price*(.72+rand()*.18);const arr=[];
    for(let i=0;i<cfg.n;i++){
      const trend=(q.price-p)/(cfg.n-i+22)*(.055+cfg.amp*.002);const noise=(rand()-.5)*s.volatility*14*cfg.amp;p=Math.max(.00000001,p*(1+noise)+trend);arr.push({t:Date.now()-((cfg.n-1-i)/cfg.n)*cfg.span*86400000,p});
    }
    const shift=q.price-arr.at(-1).p;return arr.map((x,i)=>({...x,p:Math.max(.00000001,x.p+shift*(i/(arr.length-1)))}));
  }

  function sma(arr,n){return arr.map((_,i)=>i<n-1?NaN:arr.slice(i-n+1,i+1).reduce((a,b)=>a+b,0)/n)}
  function ema(arr,n){const a=2/(n+1);let last=arr[0];return arr.map((v,i)=>{last=i===0?v:a*v+(1-a)*last;return last;})}
  function rsi(arr,n=14){
    const out=Array(arr.length).fill(NaN);let gain=0,loss=0;
    for(let i=1;i<arr.length;i++){
      const d=arr[i]-arr[i-1],g=Math.max(d,0),l=Math.max(-d,0);
      if(i<=n){gain+=g;loss+=l;if(i===n){gain/=n;loss/=n;out[i]=loss===0?100:100-100/(1+gain/loss);}}
      else{gain=(gain*(n-1)+g)/n;loss=(loss*(n-1)+l)/n;out[i]=loss===0?100:100-100/(1+gain/loss);}
    }return out;
  }
  function macd(arr){const f=ema(arr,12),s=ema(arr,26),line=arr.map((_,i)=>f[i]-s[i]),signal=ema(line,9),hist=line.map((v,i)=>v-signal[i]);return {line,signal,hist};}
  function bollinger(arr,n=20,k=2){const mid=sma(arr,n),upper=[],lower=[];for(let i=0;i<arr.length;i++){if(i<n-1){upper.push(NaN);lower.push(NaN);continue;}const w=arr.slice(i-n+1,i+1),m=mid[i],sd=Math.sqrt(w.reduce((a,v)=>a+(v-m)*(v-m),0)/n);upper.push(m+k*sd);lower.push(m-k*sd)}return {mid,upper,lower};}

  function renderLineChart(canvasId,symbol,range,overlays=[]){
    const canvas=document.getElementById(canvasId);if(!canvas)return;const rect=canvas.getBoundingClientRect();if(rect.width<20||rect.height<20)return;
    const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const W=rect.width,H=rect.height,pad={l:10,r:56,t:14,b:26};const series=historicSeries(symbol,range),vals=series.map(x=>x.p);const ind={};if(overlays.includes('SMA'))ind.SMA=sma(vals,20);if(overlays.includes('EMA'))ind.EMA=ema(vals,20);if(overlays.includes('BOLL'))ind.BOLL=bollinger(vals,20,2);
    const all=[...vals];if(ind.BOLL){all.push(...ind.BOLL.upper.filter(Number.isFinite),...ind.BOLL.lower.filter(Number.isFinite));}
    const min=Math.min(...all),max=Math.max(...all),margin=(max-min||1)*.08,yMin=min-margin,yMax=max+margin;const x=i=>pad.l+i/(series.length-1)*(W-pad.l-pad.r),y=v=>pad.t+(yMax-v)/(yMax-yMin)*(H-pad.t-pad.b);
    const css=getComputedStyle(document.documentElement),line=css.getPropertyValue('--line').trim(),muted=css.getPropertyValue('--muted').trim(),green=css.getPropertyValue('--green').trim(),red=css.getPropertyValue('--red').trim(),blue=css.getPropertyValue('--blue').trim(),purple=css.getPropertyValue('--purple').trim();
    ctx.clearRect(0,0,W,H);ctx.lineWidth=1;ctx.strokeStyle=line;ctx.setLineDash([3,5]);ctx.font='10px system-ui';ctx.fillStyle=muted;
    for(let i=0;i<5;i++){const yy=pad.t+i/4*(H-pad.t-pad.b);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(W-pad.r,yy);ctx.stroke();const value=yMax-i/4*(yMax-yMin);ctx.setLineDash([]);ctx.fillText(value>=1000?value.toLocaleString('en-US',{maximumFractionDigits:0}):value<0.01?value.toFixed(8):value<1?value.toFixed(6):value.toFixed(2),W-pad.r+8,yy+3);ctx.setLineDash([3,5]);}
    ctx.setLineDash([]);
    if(ind.BOLL){drawSeries(ctx,ind.BOLL.upper,x,y,purple,1,0.65);drawSeries(ctx,ind.BOLL.lower,x,y,purple,1,0.65);}
    if(ind.SMA)drawSeries(ctx,ind.SMA,x,y,'#fbbf24',1.3,.9);if(ind.EMA)drawSeries(ctx,ind.EMA,x,y,blue,1.3,.9);
    const up=vals.at(-1)>=vals[0],color=up?green:red;const grad=ctx.createLinearGradient(0,pad.t,0,H-pad.b);grad.addColorStop(0,up?'rgba(45,212,160,.24)':'rgba(251,113,133,.22)');grad.addColorStop(1,'rgba(0,0,0,0)');
    ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.lineTo(x(vals.length-1),H-pad.b);ctx.lineTo(x(0),H-pad.b);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
    drawSeries(ctx,vals,x,y,color,2,1);
    ctx.fillStyle=muted;ctx.textAlign='left';ctx.fillText(range,W-pad.r-10,H-6);ctx.textAlign='start';
  }
  function drawSeries(ctx,arr,x,y,color,width=1,alpha=1){ctx.save();ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.beginPath();let started=false;arr.forEach((v,i)=>{if(!Number.isFinite(v))return;if(!started){ctx.moveTo(x(i),y(v));started=true}else ctx.lineTo(x(i),y(v));});ctx.stroke();ctx.restore();}
  function renderDashboardChart(){renderLineChart('dashboardChart',SYMBOL_MAP[state.selectedSymbol]?state.selectedSymbol:'LMX-USD',state.ui.chartRange||'1D',[])}
  function renderTradeChart(){renderLineChart('tradeChart',selectedTradeSymbol(),state.ui.chartRange||'1D',state.ui.indicators||[])}
  function renderPortfolioChart(){
    const canvas=document.getElementById('portfolioChart');if(!canvas)return;const m=portfolioMetrics(),base=state.practiceFunds||100000;const fake=historicSeries('KVR-USD','3M').map((x,i,a)=>({t:x.t,p:base+(m.equity-base)*(i/(a.length-1))+(x.p-quote('KVR-USD').price)*24}));
    const backup=state.market.__PORTFOLIO__;state.market.__PORTFOLIO__={history:fake,price:m.equity,prevClose:base,open:base,high:m.equity,low:base};const sBak=SYMBOL_MAP.__PORTFOLIO__;SYMBOL_MAP.__PORTFOLIO__={symbol:'__PORTFOLIO__',volatility:.001};renderLineChart('portfolioChart','__PORTFOLIO__','1D',[]);if(backup)state.market.__PORTFOLIO__=backup;else delete state.market.__PORTFOLIO__;if(sBak)SYMBOL_MAP.__PORTFOLIO__=sBak;else delete SYMBOL_MAP.__PORTFOLIO__;
  }

  function updateLiveUI(){
    document.querySelectorAll('[data-live-symbol]').forEach(el=>{
      const symbol=el.dataset.liveSymbol;if(!SYMBOL_MAP[symbol])return;const q=quote(symbol),c=changePct(symbol);
      el.querySelectorAll('[data-live-price]').forEach(x=>x.textContent=money(q.price));
      el.querySelectorAll('[data-live-change]').forEach(x=>{x.textContent=x.closest('.quote-number')?`${signedMoney(dayChange(symbol))} (${pct(c)})`:pct(c);x.classList.toggle('positive',c>=0);x.classList.toggle('negative',c<0);});
      const spark=el.querySelector('.spark');if(spark&&tickCount%3===0)spark.innerHTML=sparkline(symbol);
    });
    if(page==='dashboard'){
      const ds=SYMBOL_MAP[state.selectedSymbol]?state.selectedSymbol:'LMX-USD',price=document.getElementById('dashChartPrice'),chg=document.getElementById('dashChartChange'),c=changePct(ds);
      if(price)price.textContent=money(quote(ds).price);if(chg){chg.className=`delta ${c>=0?'up':'down'}`;chg.textContent=pct(c);}
      if(tickCount%3===0&&state.ui.chartRange==='1D')renderDashboardChart();
    }
    if(page==='trade'){
      const symbol=selectedTradeSymbol();const tp=document.getElementById('ticketPrice'),est=document.getElementById('ticketEstimate'),qty=document.getElementById('orderQty');
      if(tp)tp.textContent=money(quote(symbol).price);if(est&&qty)est.textContent=money(Number(qty.value||0)*quote(symbol).price);
      if(tickCount%3===0&&state.ui.chartRange==='1D'){renderTradeChart();const ag=document.getElementById('analysisGrid');if(ag)ag.innerHTML=analysisCards(symbol);}
    }
    if(page==='portfolio'){
      const eq=document.querySelector('[data-portfolio-equity]');if(eq)eq.textContent=money(portfolioMetrics().equity);
    }
  }

  function renderCurrentPage(){
    applyTheme();
    document.documentElement.dataset.compact=state.settings.compact?'true':'false';
    if(page==='login'){
      app.innerHTML=loginContent();bindLogin();return;
    }
    const content={dashboard:dashboardContent,markets:marketsContent,trade:tradeContent,portfolio:portfolioContent,orders:ordersContent,watchlist:watchlistContent,activity:activityContent,settings:settingsContent}[page];
    app.innerHTML=shell(content?content():dashboardContent());setupShell();
    ({dashboard:bindDashboard,markets:bindMarkets,trade:bindTrade,portfolio:bindPortfolio,orders:bindOrders,watchlist:bindWatchlist,activity:bindActivity,settings:bindSettings}[page]||bindDashboard)();
  }

  function bindResize(){
    if(chartResizeBound)return;chartResizeBound=true;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(page==='dashboard')renderDashboardChart();if(page==='trade')renderTradeChart();if(page==='portfolio')renderPortfolioChart();},120);});
  }

  function init(){
    if(page==='login'){
      if(state.session){location.href='dashboard.html';return;}
      renderCurrentPage();return;
    }
    if(!state.session){location.href='index.html';return;}
    renderCurrentPage();bindResize();startMarket();
  }

  init();
})();
