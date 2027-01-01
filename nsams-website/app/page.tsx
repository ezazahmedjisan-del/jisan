"use client";

import { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowUpRight, BarChart3, Bell, CheckCircle2,
  ChevronRight, CircleHelp, ClipboardList, Cpu, Database, FileText, Gauge,
  Globe2, MapPin, Menu, Radio, Search, ShieldCheck, Smartphone, Truck,
  Users, Wifi, X
} from "lucide-react";

type Vehicle = { id: string; plate: string; zone: string; device: string; status: string; cases: number };
const demoVehicles: Vehicle[] = [
  { id: "NS-000128", plate: "DHK-TA-128", zone: "Mirpur Zone", device: "SVMU-DEMO-128", status: "Demo online", cases: 1 },
  { id: "NS-000245", plate: "DHK-TA-245", zone: "Uttara Zone", device: "SVMU-DEMO-245", status: "Demo offline", cases: 0 },
  { id: "NS-000316", plate: "DHK-TA-316", zone: "Mohammadpur Zone", device: "SVMU-DEMO-316", status: "Demo online", cases: 2 }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const result = useMemo(() => demoVehicles.find(v => [v.id, v.plate].some(x => x.toLowerCase() === query.trim().toLowerCase())), [query]);

  function doSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearched(true);
  }

  return (
    <main>
      <div className="topline"><div className="wrap topline-inner"><span><span className="live-dot" /> NSAMS concept platform · Demonstration environment</span><span className="top-right">বাংলাদেশের পরিবহন ব্যবস্থাপনায় প্রযুক্তির সহায়তা</span></div></div>
      <header className="header">
        <div className="wrap nav">
          <a className="brand" href="#home" aria-label="NSAMS home"><span className="brand-mark"><Truck size={25}/></span><span><b>NSAMS</b><small>SMART TRANSPORT SYSTEM</small></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#about" onClick={() => setMenuOpen(false)}>পরিচিতি</a><a href="#system" onClick={() => setMenuOpen(false)}>সিস্টেম</a><a href="#device" onClick={() => setMenuOpen(false)}>ডিভাইস</a><a href="#dashboard" onClick={() => setMenuOpen(false)}>ড্যাশবোর্ড</a>
            <a className="nav-login" href="#admin"><ShieldCheck size={16}/> অ্যাডমিন লগইন</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> NATIONAL SMART AUTO-RICKSHAW MANAGEMENT SYSTEM</div>
            <h1>স্মার্ট পরিবহন,<br/><em>নিরাপদ বাংলাদেশ।</em></h1>
            <p>অটোরিকশা ব্যবস্থাপনায় ডিজিটাল নিবন্ধন, স্মার্ট ডিভাইস পর্যবেক্ষণ এবং যাচাইকৃত সড়ক-নিরাপত্তা তথ্যের সমন্বিত প্রস্তাবিত প্ল্যাটফর্ম।</p>
            <div className="hero-actions"><a className="btn btn-gold" href="#vehicle-search">গাড়ি খুঁজুন <ArrowUpRight size={17}/></a><a className="btn btn-outline" href="#about">প্রকল্প সম্পর্কে জানুন</a></div>
            <div className="hero-note"><ShieldCheck size={16}/> প্রস্তাবিত সিস্টেম · সরকারি অনুমোদন সাপেক্ষে</div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-card">
              <div className="visual-head"><span><span className="live-dot"/> DEVICE CONCEPT</span><span className="mini-tag">SVMU</span></div>
              <div className="device-render"><div className="device-antenna"/><div className="device-body"><div className="device-logo"><Truck size={28}/><b>NSAMS</b></div><div className="device-lights"><i/><i/></div></div><div className="device-mount"/></div>
              <div className="visual-foot"><span><Radio size={15}/> LoRa link</span><span><MapPin size={15}/> Zone status</span><span><Gauge size={15}/> Speed alert</span></div>
            </div>
            <div className="float-chip chip-a"><Cpu size={17}/> Compact SVMU</div><div className="float-chip chip-b"><ShieldCheck size={17}/> Verified review</div>
          </div>
        </div>
        <div className="hero-bottom"><div className="wrap bottom-inner"><span>SMART MOBILITY</span><span>·</span><span>ACCOUNTABLE OPERATIONS</span><span>·</span><span>ROAD SAFETY</span></div></div>
      </section>

      <section className="search-section" id="vehicle-search">
        <div className="wrap search-card">
          <div className="search-title"><div className="section-icon"><Search/></div><div><h2>যানবাহনের তথ্য অনুসন্ধান</h2><p>NSAMS ID অথবা নিবন্ধন নম্বর দিয়ে খুঁজুন</p></div></div>
          <form className="search-form" onSubmit={doSearch}><input value={query} onChange={e => {setQuery(e.target.value); setSearched(false);}} placeholder="যেমন: NS-000128 অথবা DHK-TA-128" aria-label="Vehicle ID or registration"/><button className="btn btn-green" type="submit"><Search size={17}/> অনুসন্ধান</button></form>
          {searched && <div className={result ? "search-result found" : "search-result"}>{result ? <><CheckCircle2 size={18}/><div><b>{result.id} · {result.plate}</b><span>জোন: {result.zone} · ডিভাইস: {result.status} · নিশ্চিতকৃত কেস: {result.cases}</span><small>এটি কেবল নমুনা তথ্য; বাস্তব গাড়ির রেকর্ড নয়।</small></div></> : <><CircleHelp size={18}/><div><b>নমুনা রেকর্ড পাওয়া যায়নি</b><span>ডেমো হিসেবে NS-000128, NS-000245 অথবা NS-000316 ব্যবহার করে দেখুন।</span></div></>}</div>}
          <div className="search-privacy"><ShieldCheck size={14}/> চালকের ব্যক্তিগত তথ্য পাবলিক সার্চে দেখানো হবে না।</div>
        </div>
      </section>

      <section className="section wrap" id="about">
        <div className="section-heading"><div><span className="kicker">THE INITIATIVE</span><h2>একটি সমন্বিত পরিবহন ব্যবস্থাপনা</h2></div><p>NSAMS-এর লক্ষ্য অটোরিকশা নিষিদ্ধ করা নয়; বরং প্রযুক্তি ও স্বচ্ছ প্রশাসনিক প্রক্রিয়ার মাধ্যমে চলাচলকে আরও সুশৃঙ্খল করা।</p></div>
        <div className="feature-grid">
          <article className="feature"><span className="feature-icon"><Database/></span><h3>ডিজিটাল প্রোফাইল</h3><p>প্রতিটি অনুমোদিত যানবাহনের জন্য স্বতন্ত্র আইডি, নিবন্ধন ও ডিভাইস তথ্য।</p><span className="feature-no">01</span></article>
          <article className="feature"><span className="feature-icon"><Radio/></span><h3>স্মার্ট পর্যবেক্ষণ</h3><p>গতি ও নির্ধারিত জোন-সংক্রান্ত সম্ভাব্য ঘটনা ডিভাইস থেকে সংগ্রহ।</p><span className="feature-no">02</span></article>
          <article className="feature"><span className="feature-icon"><ClipboardList/></span><h3>যাচাইকৃত কেস</h3><p>সেন্সর ইভেন্ট সরাসরি জরিমানা নয়; অনুমোদিত কর্মকর্তার যাচাইয়ের পর সিদ্ধান্ত।</p><span className="feature-no">03</span></article>
          <article className="feature"><span className="feature-icon"><BarChart3/></span><h3>স্বচ্ছ রিপোর্টিং</h3><p>জোনভিত্তিক তথ্য, ডিভাইস অবস্থা ও প্রশাসনিক কার্যক্রমের অডিট রেকর্ড।</p><span className="feature-no">04</span></article>
        </div>
      </section>

      <section className="system-section" id="system"><div className="wrap"><div className="section-heading light"><div><span className="kicker">HOW IT WORKS</span><h2>ঘটনা থেকে যাচাইকৃত সিদ্ধান্ত</h2></div><p>প্রযুক্তি তথ্য দেবে, চূড়ান্ত সিদ্ধান্ত নেবে দায়িত্বপ্রাপ্ত কর্তৃপক্ষ।</p></div>
        <div className="flow">
          <div className="flow-step"><span>01</span><Radio/><b>ডিভাইস পর্যবেক্ষণ</b><small>গতি ও জোন স্ট্যাটাস</small></div><ChevronRight className="flow-arrow"/>
          <div className="flow-step"><span>02</span><Activity/><b>সম্ভাব্য ইভেন্ট</b><small>সার্ভারে তথ্য সংরক্ষণ</small></div><ChevronRight className="flow-arrow"/>
          <div className="flow-step"><span>03</span><Users/><b>অ্যাডমিন যাচাই</b><small>প্রমাণ ও তথ্য পর্যালোচনা</small></div><ChevronRight className="flow-arrow"/>
          <div className="flow-step"><span>04</span><CheckCircle2/><b>চূড়ান্ত সিদ্ধান্ত</b><small>আপিল ও অডিটসহ</small></div>
        </div>
      </div></section>

      <section className="section wrap device-section" id="device">
        <div className="device-copy"><span className="kicker">HARDWARE CONCEPT</span><h2>কমপ্যাক্ট স্মার্ট মনিটরিং ইউনিট</h2><p>SVMU হবে ছোট, সাশ্রয়ী এবং গাড়ির হ্যান্ডেলের পাশে নিরাপদে স্থাপনযোগ্য একটি মনিটরিং ডিভাইস। চূড়ান্ত যন্ত্রাংশ ও মাপ বাস্তব পরীক্ষার পর নির্ধারণ করা হবে।</p>
          <ul className="check-list"><li><CheckCircle2/> ESP32 কন্ট্রোলার ও GPS মডিউল</li><li><CheckCircle2/> LoRa যোগাযোগ ও অফলাইন ডেটা সংরক্ষণ</li><li><CheckCircle2/> গতি পর্যবেক্ষণ ও সতর্কতা অ্যালার্ম</li><li><CheckCircle2/> বিদ্যুৎ সুরক্ষা ও মজবুত কেসিং</li></ul><a className="text-link" href="#admin">ডিভাইস ব্যবস্থাপনা <ArrowUpRight size={16}/></a></div>
        <div className="device-panel"><div className="panel-top"><span>NSAMS / SVMU</span><span className="mini-tag">CONCEPT V1</span></div><div className="device-large"><div className="device-antenna"/><div className="device-body"><div className="device-logo"><Truck size={34}/><b>NSAMS</b></div><div className="device-lights"><i/><i/></div></div><div className="device-mount"/></div><div className="device-specs"><div><Cpu/><span><b>Controller</b><small>ESP32 based</small></span></div><div><MapPin/><span><b>Position</b><small>GPS module</small></span></div><div><Wifi/><span><b>Connectivity</b><small>LoRa gateway</small></span></div></div><p className="disclaimer">Illustrative concept only — not a tested production device.</p></div>
      </section>

      <section className="dashboard-section" id="dashboard"><div className="wrap"><div className="section-heading"><div><span className="kicker">SYSTEM OVERVIEW</span><h2>পরিচালন ব্যবস্থার এক নজর</h2></div><span className="demo-pill"><span className="live-dot"/> DEMO DATA</span></div>
        <div className="stats-grid"><div className="stat-card"><span className="stat-icon"><Truck/></span><small>নমুনা নিবন্ধিত গাড়ি</small><b>1,248</b><em>Demo figure</em></div><div className="stat-card"><span className="stat-icon"><Wifi/></span><small>নমুনা সক্রিয় ডিভাইস</small><b>1,106</b><em>Demo figure</em></div><div className="stat-card"><span className="stat-icon"><Bell/></span><small>যাচাইয়ের অপেক্ষায়</small><b>18</b><em>Demo figure</em></div><div className="stat-card"><span className="stat-icon"><FileText/></span><small>নমুনা নিশ্চিত কেস</small><b>76</b><em>Demo figure</em></div></div>
        <div className="dashboard-note"><AlertTriangle size={18}/><span>এই পরিসংখ্যানগুলো কেবল UI প্রদর্শনের জন্য তৈরি ডেমো ডেটা। কোনো বাস্তব যানবাহন, সেন্সর বা সরকারি ডেটাবেসের সঙ্গে সংযুক্ত নয়।</span></div>
      </div></section>

      <section className="section wrap admin-section" id="admin"><div className="admin-box"><div><span className="kicker">SECURE ADMINISTRATION</span><h2>অনুমোদিত প্রশাসনিক প্রবেশ</h2><p>ভূমিকা ও অনুমতিভিত্তিক ড্যাশবোর্ড, কেস যাচাই, ডিভাইস ব্যবস্থাপনা এবং অডিট লগের জন্য নিরাপদ লগইন।</p><span className="admin-status"><ShieldCheck size={15}/> Authentication integration pending</span></div><a className="btn btn-green disabled-link" href="#admin" aria-disabled="true" onClick={e => e.preventDefault()}>অ্যাডমিন লগইন <ArrowUpRight size={17}/></a></div></section>

      <footer className="footer"><div className="wrap footer-main"><div className="brand footer-brand"><span className="brand-mark"><Truck size={25}/></span><span><b>NSAMS</b><small>SMART TRANSPORT SYSTEM</small></span></div><p>প্রযুক্তির সহায়তায় আরও নিরাপদ ও সুশৃঙ্খল পরিবহন ব্যবস্থার প্রস্তাব।</p><a href="#home">উপরে ফিরে যান ↑</a></div><div className="wrap footer-bottom"><span>© 2027 NSAMS Concept Platform</span><span>Prototype · Not an official government service</span></div></footer>

      {reportOpen && <div className="modal-backdrop" onClick={() => setReportOpen(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setReportOpen(false)}><X/></button><span className="kicker">PUBLIC REPORTING</span><h2>ঘটনা রিপোর্টিং</h2><p>ভিডিও রিপোর্টিং ফিচারটি পরবর্তী পর্যায়ে নিরাপদ আপলোড ও মডারেশনসহ যুক্ত হবে।</p><button className="btn btn-green" onClick={() => setReportOpen(false)}>ঠিক আছে</button></div></div>}
      <button className="report-fab" onClick={() => setReportOpen(true)}><FileText size={17}/> ঘটনা রিপোর্ট</button>
    </main>
  );
}
