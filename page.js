 "use client";
import {useMemo,useState} from "react";

const demo = [
 {brand:"BOSCH", article:"0986494123", name:"Тормозные колодки", category:"Тормозная система", price:"4 500 ₽"},
 {brand:"MANN-FILTER", article:"W 712/95", name:"Масляный фильтр", category:"Фильтры", price:"1 250 ₽"},
 {brand:"NGK", article:"ILZKBR7B8G", name:"Свеча зажигания", category:"Двигатель", price:"1 890 ₽"}
];
const categories=["Все товары","Тормозная система","Двигатель","Подвеска","Фильтры","Электрика","Кузовные детали","Другое"];
export default function Home(){
 const [items,setItems]=useState(demo),[q,setQ]=useState(""),[cat,setCat]=useState("Все товары");
 const [vin,setVin]=useState(""),[part,setPart]=useState(""),[comment,setComment]=useState(""),[file,setFile]=useState(null),[notice,setNotice]=useState("");
 const filtered=useMemo(()=>items.filter(p=>(cat==="Все товары"||p.category===cat)&&[p.brand,p.article,p.name].some(v=>v.toLowerCase().includes(q.toLowerCase()))),[items,q,cat]);
 async function upload(e){
  const f=e.target.files?.[0]; if(!f)return;
  const fd=new FormData();fd.append("file",f);
  const r=await fetch("/api/products",{method:"POST",body:fd});const d=await r.json();
  if(r.ok){setItems(d.products);setNotice(`Загружено товаров: ${d.products.length}`)}else setNotice(d.error||"Не удалось загрузить файл");
 }
 async function send(e){
  e.preventDefault();setNotice("");
  const clean=vin.trim().toUpperCase();
  if(!/^[A-HJ-NPR-Z0-9]{17}$/.test(clean)){setNotice("Введите корректный VIN из 17 символов или приложите фото VIN.");return}
  const fd=new FormData();fd.append("vin",clean);fd.append("part",part);fd.append("comment",comment);if(file)fd.append("photo",file);
  const r=await fetch("/api/lead",{method:"POST",body:fd});const d=await r.json();
  setNotice(r.ok?"Заявка отправлена! Мы свяжемся с вами.":(d.error||"Не удалось отправить заявку."));
  if(r.ok){setVin("");setPart("");setComment("");setFile(null)}
 }
 return <main>
  <header><a className="logo" href="#">PRIMARY <i>PARTS</i></a><span>АВТОЗАПЧАСТИ С ЗАБОТОЙ О ВАС</span></header>
  <section className="hero"><div className="eyebrow">ВАШ АВТОМОБИЛЬ · НАША ЗАБОТА</div><h1>Найти запчасть<br/><em>легко.</em></h1><p>Подберём подходящие детали. Вам не обязательно разбираться в артикулах — просто расскажите, что нужно.</p><a className="cta" href="#request">Подобрать по VIN <b>↗</b></a></section>
  <section className="catalog" id="catalog"><div className="section-head"><div><div className="eyebrow">МАГАЗИН</div><h2>Каталог запчастей</h2></div><label className="upload">Загрузить прайс<input type="file" accept=".xlsx,.xls,.csv" onChange={upload}/></label></div>
   <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Поиск по артикулу, бренду или названию"/>
   <div className="chips">{categories.map(c=><button className={cat===c?"chip active":"chip"} onClick={()=>setCat(c)} key={c}>{c}</button>)}</div>
   <div className="products">{filtered.map((p,i)=><article className="product" key={i}><div className="part-icon">✳</div><small>{p.category}</small><h3>{p.name}</h3><div className="meta">{p.brand} · {p.article}</div><strong>{p.price||"Цена по запросу"}</strong><a href="#request" onClick={()=>setPart(p.name+" / "+p.brand+" "+p.article)}>Уточнить совместимость →</a></article>)}</div>
   {filtered.length===0&&<p className="muted">Ничего не найдено. Оставьте заявку — поможем с подбором.</p>}
  </section>
  <section className="request" id="request"><div className="eyebrow">ПЕРСОНАЛЬНЫЙ ПОДБОР</div><h2>Не знаете, какая деталь нужна?</h2><p>Отправьте VIN — без него заявка не поступит специалисту.</p>
   <form onSubmit={send}><label>VIN автомобиля <sup>ОБЯЗАТЕЛЬНО</sup><input value={vin} onChange={e=>setVin(e.target.value.toUpperCase())} maxLength="17" placeholder="17 символов VIN" required/><small>{vin.length}/17 символов</small></label>
    <label>Фотография VIN (дополнительно)<input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
    <label>Какая запчасть нужна?<input value={part} onChange={e=>setPart(e.target.value)} placeholder="Например, передние колодки"/></label>
    <label>Комментарий<textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Опишите, что требуется"/></label>
    <button className="submit">Отправить заявку</button>{notice&&<p className="notice">{notice}</p>}
   </form>
  </section>
  <footer><b>PRIMARY PARTS</b><span>Подбор без лишних сложностей.</span></footer>
 </main>
}