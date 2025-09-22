"use client";
import { useEffect, useRef, useState } from "react";

const baseSvg = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const ICONS = {
  Tree: (p)=> (<svg {...baseSvg} {...p}><path d="M18 20V14l-6-6-6 6v6"/><path d="M12 22h0"/><path d="M12 2v2"/><path d="M8 6h8"/></svg>),
  CheckCircle: (p)=> (<svg {...baseSvg} {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-8.77"/><path d="M22 4L12 14.01l-3-3"/></svg>),
  Bed: (p)=> (<svg {...baseSvg} {...p}><path d="M2 20v-2a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v2"/><path d="M2 17a2 2 0 1 1 0 4"/><path d="M20 17a2 2 0 1 1 0 4"/><path d="M8 8V4h8v4"/><path d="M16 12H8"/></svg>),
  Wifi: (p)=> (<svg {...baseSvg} {...p}><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.14a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12" y2="20"/></svg>),
  Home: (p)=> (<svg {...baseSvg} {...p}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>),
  // Replaced with an air-conditioning indoor unit icon
  ThermometerHalf: (p)=> (
    <svg {...baseSvg} {...p}>
      <rect x="3" y="5" width="18" height="8" rx="2"/>
      <line x1="6" y1="9" x2="18" y2="9"/>
      <path d="M7 16c1 1 3 1 5 1s4 0 5-1"/>
    </svg>
  ),
  // New: Refrigerator icon
  Fridge: (p)=> (
    <svg {...baseSvg} {...p}>
      <rect x="6" y="3" width="12" height="18" rx="2"/>
      <line x1="6" y1="12" x2="18" y2="12"/>
      <line x1="15" y1="8" x2="15" y2="10"/>
      <line x1="15" y1="14" x2="15" y2="16"/>
    </svg>
  ),
  // New: Water heater icon (unit + hot water lines)
  WaterHeater: (p)=> (
    <svg {...baseSvg} {...p}>
      <rect x="3" y="4" width="8" height="12" rx="2"/>
      <circle cx="7" cy="8" r="1"/>
      <path d="M12 9h6"/>
      <path d="M18 9v6"/>
      <path d="M16 15c.6 1 1.8 1 2.4 0"/>
    </svg>
  ),
  // New: Parking icon (P in a rounded square)
  Parking: (p)=> (
    <svg {...baseSvg} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <path d="M9 17V7h5a3 3 0 1 1 0 6H9"/>
    </svg>
  ),
  Tv: (p)=> (<svg {...baseSvg} {...p}><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>),
  Shower: (p)=> (<svg {...baseSvg} {...p}><path d="M9 10a1 1 0 0 1-1-1v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-1 1z"/><path d="M15 10a1 1 0 0 1-1-1v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-1 1z"/><path d="M12 21v-8a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8"/><path d="M18 21v-8a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8"/><path d="M6 10a1 1 0 0 1-1-1v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-1 1z"/><path d="M12 21v-8a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8"/></svg>),
  Car: (p)=> (<svg {...baseSvg} {...p}><path d="M19.7 13.7l-2.4-1.2a2 2 0 0 0-2.4 0L12 13.7V17h-2v-3.3L7.7 12.5a2 2 0 0 0-2.4 0l-2.4 1.2"/><path d="M18 2h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M4 2h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2"/><path d="M22 17h-2a2 2 0 0 1-2-2v-3a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2H2"/><path d="M12 17v-4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4"/></svg>),
  ChevronDown: (p)=> (<svg {...baseSvg} {...p}><polyline points="6 9 12 15 18 9"/></svg>),
  Star: (p)=> (<svg {...baseSvg} fill="currentColor" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>),
};

const content = {
  th: { hero:{headline:"ดิโอลนิว รีสอร์ท", subheadline:"ริมคลองสระบัว — เงียบสงบ ใกล้วัดหน้าพระเมรุ ห้องกว้าง Wi-Fi ฟรี เดินเพียง 5 นาทีถึงวัดหน้าพระเมรุ", cta1:"จองห้องพัก", cta2:"แชท LINE / โทรหาเรา", badge:"จากกรุงเทพฯ ~2 ชม. | จากสถานีรถไฟอยุธยา ~6 กม."}, slogan:"พักผ่อนแบบไทย ๆ ริมคลอง ท่ามกลางความเงียบสงบ", whyStayHere:{ title:"ทำไมต้องเลือกพักกับเรา?", items:[ {icon:<ICONS.Tree/>,text:"ติดคลองสระบัว — ลมเย็น เงียบสงบ"}, {icon:<ICONS.CheckCircle/>,text:"เดิน 5 นาทีถึงวัดหน้าพระเมรุ (สร้างปี พ.ศ. 2046)"}, {icon:<ICONS.Bed/>,text:"ห้องกว้างขวาง สะอาด สว่างสบาย"}, {icon:<ICONS.Wifi/>,text:"Wi-Fi ฟรี + ที่จอดรถในสถานที่"}, {icon:<ICONS.Home/>,text:"เจ้าของดูแลเอง เป็นกันเอง"} ] }, roomTypes:{ title:"ประเภทห้องพัก", standard:"ห้องมาตรฐาน: พักได้ 2–3 ท่าน เหมาะกับคู่รัก เพื่อน หรือครอบครัวเล็ก ๆ มีแอร์ เคเบิลทีวี ตู้เย็น และห้องน้ำในตัวพร้อมฝักบัวน้ำอุ่น", group:"เหมาพักยกหลัง: เหมาะสำหรับทริปครอบครัวหรือกลุ่มเพื่อน ต้องการความเป็นส่วนตัว (สอบถามรายละเอียดเพิ่มเติม)", viewPhotos:"ดูรูป", inquire:"สอบถาม/จอง" }, facilities:{ title:"สิ่งอำนวยความสะดวก", items:[ {icon:<ICONS.ThermometerHalf/>,text:"แอร์"},{icon:<ICONS.Tv/>,text:"เคเบิลทีวี"},{icon:<ICONS.Bed/>,text:"ตู้เย็น"},{icon:<ICONS.Shower/>,text:"เครื่องทำน้ำอุ่น"},{icon:<ICONS.Wifi/>,text:"Wi-Fi"},{icon:<ICONS.Car/>,text:"ที่จอดรถ"} ] }, location:{ title:"แผนที่และการเดินทาง", text:"ใกล้วัดหน้าพระเมรุ — เดินเพียง 5 นาที", fromBkk:"จากกรุงเทพฯ ใช้เวลาประมาณ 2 ชั่วโมงโดยรถยนต์", fromTrain:"จากสถานีรถไฟอยุธยา ~6 กม.", mapPlaceholder:"ใส่โค้ดฝัง Google Maps ของ The Old New Resource ที่นี่" }, gallery:{ title:"แกลเลอรี" }, reviews:{ title:"คำชมจากผู้เข้าพัก", items:[ {name:"คุณพร",rating:5,text:"ที่พักสะอาดและเงียบสงบมากครับ เจ้าของใจดีเป็นกันเองสุดๆ"}, {name:"คุณวิภา",rating:5,text:"บ้านสวยมากเหมือนในรูปเลยค่ะ เดินไปวัดหน้าพระเมรุแป๊บเดียว สะดวกมากค่ะ"} ] }, faq:{ title:"คำถามที่พบบ่อย", questions:[ {q:"เวลาลงทะเบียนเข้า/ออก",a:"Check-in: 14:00 น. / Check-out: 12:00 น. (เที่ยง)"}, {q:"นโยบายเด็ก/เสริมเตียง/สัตว์เลี้ยง",a:"เด็กอายุต่ำกว่า 12 ปีพักฟรี (ไม่มีค่าใช้จ่ายเพิ่ม) แต่ไม่มีเตียงเสริมให้บริการ และขออภัยที่ไม่อนุญาตให้นำสัตว์เลี้ยงเข้าพัก"}, {q:"ที่จอดรถ / Wi-Fi",a:"มีที่จอดรถในบริเวณที่พัก และมี Wi-Fi ฟรีในทุกพื้นที่"}, {q:"การจองเหมาหลังทำอย่างไร",a:"กรุณาติดต่อเราโดยตรงทาง LINE หรือโทรศัพท์ เพื่อสอบถามรายละเอียดและราคาสำหรับกลุ่ม"}, {q:"การยกเลิก/เลื่อนวันเข้าพัก",a:"นโยบายการยกเลิกขึ้นอยู่กับแพลตฟอร์มที่ใช้จอง หรือติดต่อเราโดยตรงเพื่อความยืดหยุ่น"} ] }, contact:{ title:"ติดต่อและจองห้องพัก", formTitle:"สอบถามข้อมูลเพิ่มเติม", formName:"ชื่อ", formPhone:"เบอร์โทร / อีเมล", formDate:"วันที่เข้าพัก (ถ้ามี)", formGuests:"จำนวนผู้เข้าพัก", formMessage:"ข้อความ", send:"ส่ง", replyNote:"เราจะติดต่อกลับภายใน 1-2 ชั่วโมง", ctaPhone:"โทรเลย", ctaLine:"แชท LINE", ctaFacebook:"Facebook/IG" }, footer:{ address:"ที่ตั้ง: ใกล้วัดหน้าพระเมรุ จ.พระนครศรีอยุธยา", privacy:"นโยบายความเป็นส่วนตัว", terms:"ข้อกำหนดและเงื่อนไข", copyright:"ลิขสิทธิ์ © 2024 The Old New Resource. สงวนลิขสิทธิ์" } },
  en: { hero:{headline:"The Old New Resource", subheadline:"A White Thai House by Sa Bua Canal Spacious rooms, free Wi-Fi, just a 5-minute walk to Wat Na Phra Meru.", cta1:"Book Now", cta2:"Chat on LINE / Call Us", badge:"From Bangkok ~2 hrs | From Ayutthaya Train Station ~6 km."}, slogan:"Experience tranquil Thai living by the canal.", whyStayHere:{ title:"Why Stay Here?", items:[ {icon:<ICONS.Tree/>,text:"Located by Sa Bua Canal — cool breeze, peaceful"}, {icon:<ICONS.CheckCircle/>,text:"5-minute walk to Wat Na Phra Meru (built in 1493)"}, {icon:<ICONS.Bed/>,text:"Spacious, clean, and bright rooms"}, {icon:<ICONS.Wifi/>,text:"Free Wi-Fi + onsite parking"}, {icon:<ICONS.Home/>,text:"Friendly owner-operated guesthouse"} ] }, roomTypes:{ title:"Room Types", standard:"Standard Room: Accommodates 2-3 guests. Ideal for couples, friends, or small families. Comes with air-con, cable TV, fridge, and an en-suite bathroom with a water heater.", group:"Full House Rental: Perfect for family or friend groups seeking privacy (inquire for details).", viewPhotos:"View Photos", inquire:"Inquire / Book" }, facilities:{ title:"Facilities", items:[ {icon:<ICONS.ThermometerHalf/>,text:"Air-conditioning"},{icon:<ICONS.Tv/>,text:"Cable TV"},{icon:<ICONS.Bed/>,text:"Refrigerator"},{icon:<ICONS.Shower/>,text:"Water Heater"},{icon:<ICONS.Wifi/>,text:"Wi-Fi"},{icon:<ICONS.Car/>,text:"Parking"} ] }, location:{ title:"Location & Getting Here", text:"Near Wat Na Phra Meru — just a 5-minute walk.", fromBkk:"Approximately 2 hours by car from Bangkok.", fromTrain:"~6 km from Ayutthaya Train Station.", mapPlaceholder:"Insert the Google Maps embed code for The Old New Resource here." }, gallery:{ title:"Gallery" }, reviews:{ title:"Guest Reviews", items:[ {name:"Porn",rating:5,text:"The place is very clean and peaceful. The owner is very kind and friendly."}, {name:"Wipha",rating:5,text:"The house is as beautiful as in the photos. It's a short walk to Wat Na Phra Meru. Very convenient!"} ] }, faq:{ title:"Frequently Asked Questions", questions:[ {q:"Check-in / Check-out time",a:"Check-in: 2:00 PM / Check-out: 12:00 PM (noon)"}, {q:"Children / Extra bed / Pets policy",a:"Children under 12 stay free (no extra charge), but no extra beds are provided. Pets are not allowed."}, {q:"Parking / Wi-Fi",a:"On-site parking is available, and free Wi-Fi is accessible in all areas."}, {q:"How to book the entire house",a:"Please contact us directly via LINE or phone to inquire about group bookings and pricing."}, {q:"Cancellation / Postponement",a:"Cancellation policies depend on the booking platform. Contact us directly for more flexibility."} ] }, contact:{ title:"Contact & Booking", formTitle:"Inquire for more information", formName:"Name", formPhone:"Phone / Email", formDate:"Date of Stay (if any)", formGuests:"Number of Guests", formMessage:"Message", send:"Send", replyNote:"We will get back to you within 1-2 hours", ctaPhone:"Call Now", ctaLine:"Chat on LINE", ctaFacebook:"Facebook/IG" }, footer:{ address:"Location: Near Wat Na Phra Meru, Phra Nakhon Si Ayutthaya", privacy:"Privacy Policy", terms:"Terms and Conditions", copyright:"Copyright © 2024 The Old New Resource. All Rights Reserved." } }
};

const CONTACT_INFO = { phone:"081-XXX-XXXX", lineLink:"https://line.me/ti/p/your_line_id", facebookLink:"#" };
// Cover images used elsewhere in the page (hero/room cards)
const heroSrc = '/images/S__193019916.jpg'; // set to requested image
// Gallery images that exist in public/images right now
const galleryLocal = [
  '/images/162250237.jpg',
  '/images/162251455.jpg',
  '/images/5179801.jpg',
  '/images/69147634.jpg',
  '/images/69147636.jpg',
  '/images/69147768.jpg',
  '/images/70041303.jpg',
  '/images/74578748.jpg',
  '/images/S__193019909.jpg',
  '/images/S__193019911.jpg',
  '/images/S__193019912.jpg',
  '/images/S__193019913.jpg',
  '/images/S__193019915.jpg',
  '/images/S__193019916.jpg',
  '/images/S__193019918.jpg',
];

export default function Home(){
  const [lang,setLang]=useState('th');
  const [openFaq,setOpenFaq]=useState(null);
  const [formStatus,setFormStatus]=useState(null);
  const formRef=useRef(null);
  const t=content[lang];
  const toggleFaq=(i)=>setOpenFaq(openFaq===i?null:i);
  const handleSubmit=(e)=>{e.preventDefault(); setFormStatus('success'); setTimeout(()=>{setFormStatus(null); formRef.current?.reset();},3000)};
  const onImgError = (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = '1';
    e.currentTarget.src = 'https://placehold.co/1200x800?text=Photo+coming+soon';
  };
  // Lightbox state and handlers
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const openLightbox = (idx)=>{ setLightboxIndex(idx); setIsLightboxOpen(true); try{document.body.style.overflow='hidden';}catch{} };
  const closeLightbox = ()=>{ setIsLightboxOpen(false); try{document.body.style.overflow='';}catch{} };
  const nextImage = ()=> setLightboxIndex((i)=> (i+1) % galleryLocal.length);
  const prevImage = ()=> setLightboxIndex((i)=> (i-1+galleryLocal.length) % galleryLocal.length);
  useEffect(()=>{
    if(!isLightboxOpen) return;
    const onKey = (e)=>{
      if(e.key==='Escape') return closeLightbox();
      if(e.key==='ArrowRight') return nextImage();
      if(e.key==='ArrowLeft') return prevImage();
    };
    window.addEventListener('keydown', onKey);
    return ()=> window.removeEventListener('keydown', onKey);
  }, [isLightboxOpen]);
  return (
    <div className="min-h-screen">
      <div className="fixed top-4 right-4 z-50">
        <button onClick={()=>setLang(lang==='th'?'en':'th')} className="rounded-full bg-white px-4 py-2 font-bold shadow-lg transition-all duration-300 hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400">{lang==='th'?'English':'ไทย'}</button>
      </div>

      <main className="mx-auto max-w-7xl">
        <section id="hero" className="relative flex h-[75vh] w-full flex-col items-center justify-center text-white">
          <img src={heroSrc} alt="The Old New Resource exterior" onError={onImgError} className="absolute inset-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 bg-black/40" />
          <div className="z-10 text-center">
            <h1 className="mb-4 text-3xl font-bold md:text-5xl lg:text-6xl">{t.hero.headline}</h1>
            <p className="mb-6 text-xl md:text-2xl">{t.hero.subheadline}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#contact" className="w-full rounded-full bg-white px-8 py-3 font-bold text-stone-800 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-stone-200 sm:w-auto">{t.hero.cta1}</a>
              <a href={`tel:${CONTACT_INFO.phone}`} className="w-full rounded-full border-2 border-white px-8 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white/20 sm:w-auto">{t.hero.cta2}</a>
            </div>
            <div className="mt-8 text-sm font-semibold opacity-80 md:text-base">{t.hero.badge}</div>
          </div>
        </section>

        <section id="why-stay" className="p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.slogan}</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.whyStayHere.items.map((item,i)=> (
              <div key={i} className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-100 text-lime-600">{item.icon}</div>
                <p className="flex-1 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="room-types" className="bg-white p-8 md:p-16">
          <h2 className="mb-12 text-center text-3xl font-bold text-stone-700">{t.roomTypes.title}</h2>
          <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-24">
            <div className="w-full max-w-sm rounded-xl bg-stone-50 p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <img src="/images/room-1.jpg" alt="Standard Room" onError={onImgError} className="mb-4 h-48 w-full rounded-md object-cover"/>
              <h3 className="mb-4 text-center text-2xl font-bold">{lang==='th'?'ห้องมาตรฐาน':'Standard Room'}</h3>
              <p className="mb-6 text-center text-sm text-stone-600">{t.roomTypes.standard}</p>
            </div>
            <div className="w-full max-w-sm rounded-xl bg-stone-50 p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl">
              <img src="/images/house-2.jpg" alt="Full House Rental" onError={onImgError} className="mb-4 h-48 w-full rounded-md object-cover"/>
              <h3 className="mb-4 text-center text-2xl font-bold">{lang==='th'?'เหมาพักยกหลัง':'Full House Rental'}</h3>
              <p className="mb-6 text-center text-sm text-stone-600">{t.roomTypes.group}</p>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#gallery" className="w-full rounded-full bg-primary px-8 py-3 text-center font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary/90 sm:w-auto">{t.roomTypes.viewPhotos}</a>
            <a href="#contact" className="w-full rounded-full border-2 border-primary px-8 py-3 text-center font-bold text-primary shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary/10 sm:w-auto">{t.roomTypes.inquire}</a>
          </div>
        </section>

        <section id="facilities" className="p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.facilities.title}</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {t.facilities.items.map((item,i)=> {
              const label = String(item.text).toLowerCase();
              let iconEl = item.icon;
              if (label.includes('ตู้เย็น') || label.includes('refrigerator')) iconEl = <ICONS.Fridge/>;
              else if (label.includes('เครื่องทำน้ำอุ่น') || label.includes('water heater')) iconEl = <ICONS.WaterHeater/>;
              else if (label.includes('ที่จอดรถ') || label.includes('parking')) iconEl = <ICONS.Parking/>;
              else if (label.includes('แอร์') || label.includes('air-')) iconEl = <ICONS.ThermometerHalf/>;
              return (
                <div key={i} className="flex flex-col items-center justify-center rounded-xl bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <div className="text-3xl text-primary">{iconEl}</div>
                  <p className="mt-2 text-center text-sm font-medium">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="location" className="bg-stone-50 p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.location.title}</h2>
          <p className="mb-4 text-center text-stone-600">{t.location.text}</p>
          <div className="mb-8 flex flex-col items-center justify-center gap-4 text-center text-sm md:flex-row md:gap-8">
            <p>{t.location.fromBkk}</p>
            <p>{t.location.fromTrain}</p>
          </div>
          <div className="h-96 w-full overflow-hidden rounded-xl shadow-lg">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3869.697072528779!2d100.56490651478796!3d14.364491789886295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2007e9d7d9d7f%3A0x8670c521f7c1d3c0!2sWat%20Na%20Phra%20Meru!5e0!3m2!1sen!2sth!4v1678250280848!5m2!1sen!2sth" width="100%" height="100%" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google Maps Location"></iframe>
          </div>
        </section>

        <section id="gallery" className="p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.gallery.title}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {galleryLocal.map((src,i)=> (
              <button key={i} onClick={()=>openLightbox(i)} className="aspect-video w-full overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl focus:outline-none" aria-label={`Open image ${i+1}`}>
                <img src={src} alt={`Gallery image ${i+1}`} onError={onImgError} className="h-full w-full object-cover"/>
              </button>
            ))}
          </div>
        </section>

        {isLightboxOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90" onClick={closeLightbox}>
            <button onClick={(e)=>{e.stopPropagation(); prevImage();}} aria-label="Previous image" className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
              <svg {...baseSvg} width="32" height="32"><polyline points="15 6 7 12 15 18"/><line x1="7" y1="12" x2="21" y2="12"/></svg>
            </button>
            <img src={galleryLocal[lightboxIndex]} onError={onImgError} alt={`Large view ${lightboxIndex+1}`} className="max-h-[85vh] max-w-[90vw] select-none object-contain" onClick={(e)=>e.stopPropagation()}/>
            <button onClick={(e)=>{e.stopPropagation(); nextImage();}} aria-label="Next image" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
              <svg {...baseSvg} width="32" height="32"><polyline points="9 6 17 12 9 18"/><line x1="3" y1="12" x2="17" y2="12"/></svg>
            </button>
            <button onClick={(e)=>{e.stopPropagation(); closeLightbox();}} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20">Esc to close</button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">{lightboxIndex+1} / {galleryLocal.length}</div>
          </div>
        )}

        <section id="reviews" className="bg-white p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.reviews.title}</h2>
          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-16">
            {t.reviews.items.map((review,i)=> (
              <div key={i} className="w-full max-w-lg rounded-xl bg-stone-50 p-6 shadow-md transition-shadow duration-300 hover:shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div className="font-bold">{review.name}</div>
                  <div className="flex text-amber-500">{Array.from({length:review.rating}).map((_,j)=>(<ICONS.Star key={j}/>))}</div>
                </div>
                <p className="text-sm italic text-stone-600">"{review.text}"</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.faq.title}</h2>
          <div className="mx-auto max-w-3xl">
            {t.faq.questions.map((item,i)=> (
              <div key={i} className="mb-4 rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                <button onClick={()=>toggleFaq(i)} className="flex w-full items-center justify-between p-6 text-left font-bold">
                  <span>{item.q}</span>
                  <ICONS.ChevronDown className={`transform transition-transform duration-300 ${openFaq===i?'rotate-180':'rotate-0'}`}/>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq===i?'max-h-96 opacity-100':'max-h-0 opacity-0'}`}>
                  <div className="p-6 pt-0 text-sm text-stone-600">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-stone-50 p-8 md:p-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-stone-700">{t.contact.title}</h2>
          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-16">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
              <h3 className="mb-4 text-center text-2xl font-bold">{t.contact.formTitle}</h3>
              <form onSubmit={handleSubmit} ref={formRef}>
                <input type="text" name="name" placeholder={t.contact.formName} className="mb-4 w-full rounded-md border p-3"/>
                <input type="text" name="contact" placeholder={t.contact.formPhone} className="mb-4 w-full rounded-md border p-3"/>
                <input type="text" name="date" placeholder={t.contact.formDate} className="mb-4 w-full rounded-md border p-3"/>
                <input type="number" name="guests" placeholder={t.contact.formGuests} className="mb-4 w-full rounded-md border p-3"/>
                <textarea name="message" placeholder={t.contact.formMessage} rows={4} className="mb-4 w-full rounded-md border p-3"/>
                <button type="submit" className="w-full rounded-full bg-primary px-8 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:bg-primary/90">{t.contact.send}</button>
              </form>
              {formStatus && (
                <div className={`mt-4 rounded-md p-3 text-center ${formStatus==='success'?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>
                  {formStatus==='success'?'ข้อความของคุณถูกส่งแล้ว!':'เกิดข้อผิดพลาดในการส่งข้อความ กรุณาลองใหม่'}
                </div>
              )}
            </div>
            <div className="flex w-full max-w-md flex-col items-center gap-4 text-center lg:items-start">
              <p className="font-bold text-stone-700">{t.contact.replyNote}</p>
              <a href={`tel:${CONTACT_INFO.phone}`} className="w-full rounded-full border-2 border-primary px-8 py-3 font-bold text-primary shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary/10">{t.contact.ctaPhone}</a>
              <a href={CONTACT_INFO.lineLink} target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-green-500 px-8 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-green-600">{t.contact.ctaLine}</a>
              <a href={CONTACT_INFO.facebookLink} target="_blank" rel="noopener noreferrer" className="w-full rounded-full border-2 border-blue-600 px-8 py-3 font-bold text-blue-600 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-600/10">{t.contact.ctaFacebook}</a>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 z-50 w-full bg-white px-4 py-3 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] md:hidden">
        <div className="flex justify-around gap-4">
          <a href="#contact" className="flex-1 rounded-full bg-primary px-4 py-2 text-center font-bold text-white transition-all duration-300 active:scale-95">{t.hero.cta1}</a>
          <a href={`tel:${CONTACT_INFO.phone}`} className="flex-1 rounded-full border-2 border-primary px-4 py-2 text-center font-bold text-primary transition-all duration-300 active:scale-95">{t.hero.cta2}</a>
        </div>
      </div>

      <footer className="bg-stone-800 p-8 text-center text-sm text-white md:p-12">
        <p className="mb-2">{t.footer.address}</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="underline hover:no-underline">{t.footer.privacy}</a>
          <span className="opacity-50">|</span>
          <a href="#" className="underline hover:no-underline">{t.footer.terms}</a>
        </div>
        <p className="mt-4 text-xs opacity-50">{t.footer.copyright}</p>
      </footer>
    </div>
  );
}
