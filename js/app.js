const C={E:'var(--E)',S:'var(--S)',G:'var(--G)'};
const pill=k=>`<span class="pill ${k}">${D.pillars[k].n}</span>`;
const ph=(t)=>`<div class="ph" data-slot="foto">[FOTO BELUM TERSEDIA]<br>${t}</div>`;
const stat=s=>`<div class="card stat"><b>${s[0]}</b><span>${s[1]}</span></div>`;
const pj=p=>`<article class="card" data-k="${p[1].join('')}">${p[4]?`<img class="pj" src="${p[4]}" alt="${p[0]}" loading="lazy" onerror="this.outerHTML='<div class=&quot;ph&quot;>[FOTO BELUM TERSEDIA]</div>'">`:ph(p[0])}${p[1].map(pill).join('')}<h3>${p[0]}</h3><p>${p[2]}</p><small style="color:var(--mut)">${p[3]}</small></article>`;
const pillarCard=k=>{const P=D.pillars[k];return `<div class="card pillar" style="--c:${C[k]}"><h3>${P.n}</h3><p>${P.d}</p><a href="#esg" data-go="${k}">Lihat detail ${P.t}</a></div>`};

const pages={
home:()=>`
<div class="hero"><div class="wrap hz"><div>
<h1>Real Actions,<br>Sustainable Impact.</h1>
<p>ParagonCorp memandang keberlanjutan sebagai proses jangka panjang, diwujudkan lewat semangat “Beyond Business” dan “Goodness That Grows”.</p>
<a class="btn" href="#esg">Baca ESG Report</a><a class="btn ghost" href="#projects">Lihat proyek</a>
</div><div class="hp"><div><b>10.000+</b>karyawan (Paragonian)</div><div><b>41</b>pusat distribusi</div><div><b>1.600+</b>variasi produk (SKU)</div></div></div></div>
<section><div class="wrap"><h2>Tentang ParagonCorp</h2>
<p>Didirikan tahun 1985 oleh Nurhayati Subakat, ParagonCorp berkembang menjadi salah satu manufaktur kosmetik dan produk perawatan diri terkemuka di Indonesia, dengan kantor pusat di Jakarta Selatan dan jangkauan operasional di Indonesia dan Malaysia.</p>
<div class="grid g3" style="margin-top:28px">${D.stats.slice(0,3).map(stat).join('')}</div></div></section>
<section class="alt"><div class="wrap"><h2>Komitmen ESG dalam tiga pilar</h2>
<div class="grid g3">${['E','S','G'].map(pillarCard).join('')}</div></div></section>
<section><div class="wrap"><h2>Capaian utama</h2>
<div class="grid g3">${D.stats.slice(3).map(stat).join('')}</div>
<p style="margin-top:20px"><span class="tag">Catatan</span> Seluruh angka bersumber dari ESG Report; angka tahun/periode pelaporan: ${NA}.</p></div></section>
<section class="alt"><div class="wrap"><h2>Proyek pilihan</h2>
<div class="grid g3">${D.projects.slice(2,5).map(pj).join('')}</div>
<p style="margin-top:24px"><a class="btn" href="#projects" style="background:var(--deep);color:#fff">Semua proyek</a></p></div></section>`,

about:()=>`
<section><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">Tentang ParagonCorp</h1>
<p>PT Paragon Technology and Innovation (ParagonCorp) adalah manufaktur kosmetik dan produk perawatan diri terkemuka di Indonesia, berkantor pusat di Jakarta Selatan dengan jangkauan di Indonesia dan Malaysia. Didukung lebih dari 10.000 Paragonian, 41 pusat distribusi, fasilitas manufaktur dan R&D terpadu, serta lebih dari 1.600 SKU.</p>
<h2 style="margin-top:48px">Sejarah</h2>
<div class="tl"><div><b>1985</b><br>Nurhayati Subakat mendirikan perusahaan dengan nama PT Pusaka Tradisi Ibu.</div>
<div><b>1999</b><br>Perusahaan mulai memproduksi kosmetik halal tersertifikasi.</div>
<div><b>2011</b><br>Resmi bertransformasi menjadi PT Paragon Technology and Innovation (ParagonCorp).</div></div>
<p><span class="tag">Catatan</span> Tonggak sejarah lain: ${NA}.</p></div></section>
<section class="alt"><div class="wrap"><div class="grid g2">
<div class="card"><h3>Visi</h3><p>Menerapkan tata kelola perusahaan terbaik dan perbaikan berkelanjutan.</p></div>
<div class="card"><h3>Misi</h3><p>Menjaga kelestarian bumi serta mendukung pendidikan dan kesehatan masyarakat.</p></div></div></div></section>
<section><div class="wrap"><h2>Bidang usaha</h2>
<p>Manufaktur kosmetik dan produk perawatan diri, dengan merek: ${D.brands}.</p>
<h2 style="margin-top:48px">Nilai utama (Core Values)</h2>
<div class="grid g4">${D.values.map(v=>`<div class="card"><h3>${v[0]}</h3><span style="color:var(--mut)">${v[1]}</span></div>`).join('')}</div>
<h2 style="margin-top:48px">Fokus CSR dan pilar dampak sosial</h2>
<div class="grid g2"><div class="card"><h3>Empat fokus utama CSR</h3><p>Pendidikan, Kesehatan, Lingkungan, dan Pemberdayaan Perempuan.</p></div>
<div class="card"><h3>Tiga pilar dampak sosial</h3><p>Paraversa, Beneva, dan Nurhayati Subakat Entrepreneurship Institute (NSEI).</p></div></div></div></section>`,

esg:()=>`
<section><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">ESG Report</h1>
<p>Laporan ini mengonsolidasikan inisiatif operasional, program pemberdayaan masyarakat, konservasi alam, serta kerangka tata kelola yang transparan dan kolaboratif untuk menciptakan dampak positif bagi manusia, lingkungan, dan ekosistem bisnis.</p>
<div class="card" style="display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><h3 style="margin:0">Unduh ESG Report lengkap</h3><span style="color:var(--mut)">Format PDF, tersedia untuk diunduh</span></div><a class="btn" id="dl" href="assets/esg-report.pdf" download="ESG-Report-ParagonCorp.pdf" style="background:var(--deep);color:#fff;margin:0">Unduh PDF</a></div>
<div class="tabs" style="margin-top:36px" role="group" aria-label="Pilih pilar">${['E','S','G'].map(k=>`<button data-p="${k}" aria-pressed="${k==='E'}">${D.pillars[k].n}</button>`).join('')}</div>
<div id="pl"></div></div></section>
<section class="alt"><div class="wrap"><h2>Skala konservasi hutan</h2>
<div class="card"><p style="margin:0">Jambi: 4.000 hektare</p><div class="bar" style="width:100%"></div>
<p style="margin:16px 0 0">Kalimantan: 1.000 hektare</p><div class="bar" style="width:25%"></div>
<small style="color:var(--mut)">Konservasi bersama Indika Nature dan CFES (sekitar).</small></div></div></section>
<section><div class="wrap"><h2>Matriks proyek terhadap pilar ESG</h2><div class="scroll"><table><thead><tr><th>Program</th><th>E</th><th>S</th><th>G</th></tr></thead><tbody>
${D.projects.map(p=>`<tr><td>${p[0]}</td>${['E','S','G'].map(k=>`<td>${p[1].includes(k)?`<span class="dot" style="background:${C[k]}" title="${D.pillars[k].n}"></span>`:''}</td>`).join('')}</tr>`).join('')}
</tbody></table></div></div></section>
<section class="alt"><div class="wrap"><h2>Sumber & referensi</h2><div class="grid g2">${D.src.map(s=>`<a class="card" href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div></div></section>`,

projects:()=>`
<section><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">Projects</h1>
<p>Sembilan program dan inisiatif utama ParagonCorp, dipetakan ke pilar Environmental, Social, dan Governance.</p>
<div class="tabs" role="group" aria-label="Filter kategori"><button data-f="" aria-pressed="true">Semua</button>${['E','S','G'].map(k=>`<button data-f="${k}" aria-pressed="false">${D.pillars[k].n}</button>`).join('')}</div>
<div class="grid g3" id="pg">${D.projects.map(pj).join('')}</div>
<p style="margin-top:24px"><span class="tag">Catatan</span> Foto dokumentasi belum tersedia di berkas. Ganti dengan menambahkan URL gambar pada elemen ke-5 tiap proyek di objek <code>D.projects</code>.</p></div></section>`,

contact:()=>`
<section><div class="wrap"><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">Contact</h1>
<div class="grid g2"><div class="card"><h3>Kantor pusat</h3><p>Jl. Swadarma Raya, Ulujami, Pesanggrahan, Jakarta Selatan, DKI Jakarta 12250.</p>
<h3>Email & telepon</h3><p>Email: <a href="mailto:customercare@paracorpgroup.com">customercare@paracorpgroup.com</a><br>Telepon: <a href="tel:08041401123">0804 140 1123</a> (Customer Care)</p></div>
<div class="card"><h3>Kanal resmi</h3><p>Situs resmi: <a href="https://www.paragon-innovation.com" target="_blank" rel="noopener">www.paragon-innovation.com</a><br>Instagram: <a href="https://www.instagram.com/paragoncorp/" target="_blank" rel="noopener">@paragoncorp</a><br>LinkedIn: <a href="https://www.linkedin.com/company/paragoncorp/" target="_blank" rel="noopener">ParagonCorp</a><br>TikTok: <a href="https://www.tiktok.com/@paragoncorp" target="_blank" rel="noopener">@paragoncorp</a></p>
<p>Informasi mengenai aktivitas, inovasi, program keberlanjutan, dan capaian perusahaan disampaikan melalui situs web serta kanal komunikasi resmi ParagonCorp.</p></div></div><div class="card" style="margin-top:20px"><h3>Kirim pesan</h3>
<form class="fm" id="cf" novalidate>
<div class="r"><label>Nama<input name="nama" autocomplete="name" required><span class="er"></span></label>
<label>Email<input name="email" type="email" autocomplete="email" required><span class="er"></span></label></div>
<label>Keperluan<select name="topik"><option>Pertanyaan umum</option><option>Laporan ESG</option><option>Kolaborasi program</option><option>Media</option><option>Lainnya</option></select></label>
<label>Pesan<textarea name="pesan" rows="5" required></textarea><span class="er"></span></label>
<div><button class="btn" type="submit" style="background:var(--deep);color:#fff;margin:0">Kirim pesan</button></div>
<div id="fs" role="status"></div></form></div></div></section>`
};

const app=document.getElementById('app'),nv=document.getElementById('nv'),bg=document.getElementById('bg');
function pillarView(k){const P=D.pillars[k];document.getElementById('pl').innerHTML=`<div class="card pillar" style="--c:${C[k]}"><h2 style="color:${C[k]}">${P.n}</h2><p>${P.d}</p><div class="grid g3">${P.items.map(i=>`<div><h3>${i[0]}</h3><p style="color:var(--mut)">${i[1]}</p></div>`).join('')}</div></div>`}
function route(){const h=(location.hash||'#home').slice(1);const k=pages[h]?h:'home';
app.innerHTML=`<div class="page on">${pages[k]()}</div>`;
nv.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+k));
nv.classList.remove('open');bg.setAttribute('aria-expanded','false');window.scrollTo(0,0);
if(k==='esg'){pillarView('E');app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{app.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));pillarView(b.dataset.p)})}
if(k==='contact')wireForm();
if(k==='projects'){app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{app.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));app.querySelectorAll('#pg article').forEach(a=>a.style.display=(!b.dataset.f||a.dataset.k.includes(b.dataset.f))?'':'none')})}
app.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>{const b=app.querySelector(`[data-p="${a.dataset.go}"]`);b&&b.click()},0)));
document.title=({home:'Home',about:'About',esg:'ESG Report',projects:'Projects',contact:'Contact'})[k]+' · ParagonCorp ESG'}

function wireForm(){const f=document.getElementById('cf');if(!f)return;const st=document.getElementById('fs');
f.onsubmit=async e=>{e.preventDefault();let ok=true;const v={};
[['nama','Isi nama Anda.'],['email','Isi email yang valid, contoh: nama@domain.com.'],['pesan','Tulis pesan Anda.']].forEach(([n,m])=>{const el=f.elements[n],er=el.parentNode.querySelector('.er');const bad=!el.value.trim()||(n==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));el.setAttribute('aria-invalid',bad);er.textContent=bad?m:'';if(bad)ok=false});
if(!ok)return;['nama','email','topik','pesan'].forEach(n=>v[n]=f.elements[n].value.trim());
const b=f.querySelector('button');b.disabled=true;st.className='';st.textContent='';
try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'contact','bot-field':'',...v}).toString()});if(!r.ok)throw 0;
f.reset();st.className='ok';st.textContent='Pesan terkirim. Terima kasih, tim ParagonCorp akan menindaklanjuti.'}
catch(x){st.className='bad';st.textContent='Pesan belum terkirim. Coba lagi beberapa saat lagi.'}
b.disabled=false}}
bg.onclick=()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
window.addEventListener('hashchange',route);route();
