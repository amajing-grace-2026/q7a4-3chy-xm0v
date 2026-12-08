/* Mesin soal Matematika. Setiap kunci DIHITUNG dari angka acak berbenih (seed), bukan diketik. */
(function(root){
'use strict';
function Rng(s){var a=s>>>0;function n(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
 return{f:n,i:function(x,y){return x+Math.floor(n()*(y-x+1))},p:function(a){return a[Math.floor(n()*a.length)]},s:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(n()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}}}
function N(x){return(x<0?'−':'')+Math.abs(Math.round(x*1000)/1000).toLocaleString('id-ID',{maximumFractionDigits:3})}
function Rp(x){return'Rp'+N(x)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function kpk(a,b){return a/gcd(a,b)*b}
function F(a,b){var g=gcd(a,b)||1;a/=g;b/=g;if(b<0){a=-a;b=-b}return b===1?N(a):(a<0?'−':'')+Math.abs(a)+'/'+b}
/* teks, benar, pengecoh, pembahasan, formatter */
function mk(r,teks,benar,salah,bahas,fmt){fmt=fmt||N;var B=typeof benar==='string'?benar:fmt(benar),o=[B];
 r.s(salah).forEach(function(v){var s=typeof v==='string'?v:fmt(v);if(o.length<4&&o.indexOf(s)<0&&s.indexOf('NaN')<0)o.push(s)});
 var st=1;while(o.length<4){if(typeof benar==='string')throw Error('pengecoh kurang: '+teks);var u=Math.abs(benar)>=1000?1000:1,v=benar+(st%2?1:-1)*Math.ceil(st/2)*u;st++;if(benar>0&&v<=0)continue;var t=fmt(v);if(o.indexOf(t)<0)o.push(t)}
 var op=r.s(o);return{teks:teks,opsi:op,kunci:op.indexOf(B),bahas:bahas}}
function sat(u){return function(x){return N(x)+' '+u}}
function suku(k,v,awal){if(!k)return'';var s=k<0?(awal?'−':' − '):(awal?'':' + '),a=Math.abs(k);return s+(a===1&&v?'':a)+v}
function lin(a,b,v){return suku(a,v||'x',true)+suku(b,'',!a)}
function tabel(h,b){return'<table class="dt"><tr>'+h.map(function(x){return'<th>'+x+'</th>'}).join('')+'</tr><tr>'+b.map(function(x){return'<td>'+x+'</td>'}).join('')+'</tr></table>'}
var ORANG=['Rani','Bagas','Sari','Dimas','Laras','Yusuf','Maya','Galih','Tiwi','Arif'],TOKO=['Toko Melati','Koperasi sekolah','Toko Sejahtera','Toko Harapan'];
var G=[];function add(id,topik,judul,fn){G.push({id:id,topik:topik,judul:judul,fn:fn})}

/* ===== BILANGAN ===== */
add('b1','bil','Operasi bilangan bulat',function(r){var a=r.i(5,25),b=r.i(3,12),c=r.i(2,9),d=r.i(4,30),v=a-b*-c-d;
 return mk(r,'Hasil dari '+a+' − '+b+' × (−'+c+') − '+d+' adalah …',v,[a-b*c-d,(a-b)*-c-d,a+b*c+d,v-10],['Kerjakan perkalian dulu: '+b+' × (−'+c+') = −'+b*c+'.','Mengurangi bilangan negatif sama dengan menambah: '+a+' + '+b*c+' − '+d+'.','Hasilnya '+N(v)+'.'])});
add('b2','bil','Perubahan suhu',function(r){var a=-r.i(4,15),n=r.i(3,8),k=r.i(2,4),v=a+n*k;
 return mk(r,'Suhu sebuah ruang pendingin mula-mula '+N(a)+'°C. Setelah mesin dimatikan, suhunya naik '+k+'°C setiap 10 menit. Suhu setelah '+n*10+' menit adalah …',v,[a-n*k,-a+n*k,a+k,a+n],[n*10+' menit berarti naik '+n+' kali.','Kenaikan: '+n+' × '+k+' = '+n*k+'°C.','Suhu akhir: '+N(a)+' + '+n*k+' = '+N(v)+'°C.'],function(x){return N(x)+'°C'})});
add('b3','bil','Pecahan dalam uang',function(r){var p=r.p([[2,3],[2,5],[3,4],[3,5],[4,5]]),a=p[0],b=p[1],k=r.i(2,8)*a*b*1000,T=k*5,s1=T/a,s2=T/b,v=T-s1-s2;
 return mk(r,r.p(ORANG)+' memiliki uang '+Rp(T)+'. Sebanyak 1/'+a+' bagian untuk membeli buku dan 1/'+b+' bagian ditabung. Sisa uangnya …',v,[s1+s2,T-s1,T-s2,(T-s1)-(T-s1)/b],['Buku: '+Rp(T)+' ÷ '+a+' = '+Rp(s1)+'.','Ditabung: '+Rp(T)+' ÷ '+b+' = '+Rp(s2)+'.','Sisa: '+Rp(T)+' − '+Rp(s1)+' − '+Rp(s2)+' = '+Rp(v)+'.'],Rp)});
add('b4','bil','Perbandingan berbalik nilai',function(r){var x=r.p([[6,20,8],[8,15,10],[9,20,12],[10,18,12],[12,15,18],[5,24,8],[6,30,10],[8,21,12],[15,16,20]]),p=x[0],h=x[1],q=x[2],v=p*h/q;
 return mk(r,'Sebuah pekerjaan selesai dalam '+h+' hari oleh '+p+' pekerja. Jika dikerjakan '+q+' pekerja dengan kemampuan sama, pekerjaan selesai dalam …',v,[Math.round(h*q/p),h-(q-p),h,v+2,v-1],['Pekerja bertambah, waktu berkurang: perbandingan berbalik nilai.','Total kerja: '+p+' × '+h+' = '+p*h+' pekerja-hari.','Waktu: '+p*h+' ÷ '+q+' = '+v+' hari.'],sat('hari'))});
add('b5','bil','Skala peta',function(r){var s=r.p([200000,500000,250000,400000]),c=r.i(2,9)*2,v=s*c/100000;
 return mk(r,'Jarak dua kota pada peta berskala 1 : '+N(s)+' adalah '+c+' cm. Jarak sebenarnya …',v,[v*10,v/10,v*2,v/2],['Jarak sebenarnya = '+c+' × '+N(s)+' = '+N(s*c)+' cm.','1 km = 100.000 cm.',N(s*c)+' ÷ 100.000 = '+N(v)+' km.'],sat('km'))});
add('b6','bil','Diskon bertingkat',function(r){var h=r.i(2,9)*100000,a=r.p([10,20,30,40]),b=r.p([5,10,20,25]),t=h*(100-a)/100,v=t*(100-b)/100;
 return mk(r,r.p(TOKO)+' memberi diskon '+a+'%, lalu tambahan diskon '+b+'% dari harga setelah diskon pertama. Harga tas semula '+Rp(h)+'. Harga yang dibayar …',v,[h*(100-a-b)/100,t,h*(100-b)/100,h-v],['Setelah diskon pertama: '+(100-a)+'% × '+Rp(h)+' = '+Rp(t)+'.','Diskon kedua dihitung dari '+Rp(t)+'.','Dibayar: '+(100-b)+'% × '+Rp(t)+' = '+Rp(v)+'.'],Rp)});
add('b7','bil','Bilangan berpangkat',function(r){var a=r.p([2,3,5]),m=r.i(4,9),n=r.i(3,6),e=r.p([2,3]),k=m+n-e,S=function(x){return a+'<sup>'+x+'</sup>'};
 return mk(r,'Bentuk sederhana dari '+S(m)+' × '+S(n)+' ÷ '+S(e)+' adalah …',S(k),[S(m*n-e),S(m+n+e),S(m*n),S(k+1),S(k-1)],['Perkalian basis sama: pangkat dijumlah, '+m+' + '+n+' = '+(m+n)+'.','Pembagian basis sama: pangkat dikurang, '+(m+n)+' − '+e+' = '+k+'.'])});
add('b8','bil','Persentase keuntungan',function(r){var m=r.i(2,9)*50000,p=r.p([10,15,20,25,30]),j=m*(100+p)/100;
 return mk(r,'Pak Budi membeli sepeda bekas '+Rp(m)+' lalu menjualnya '+Rp(j)+'. Persentase keuntungannya …',p,[p+5,p-5,100-p,p+10],['Untung: '+Rp(j)+' − '+Rp(m)+' = '+Rp(j-m)+'.','Persentase dihitung dari harga beli.','('+N(j-m)+' ÷ '+N(m)+') × 100% = '+p+'%.'],function(x){return x+'%'})});
add('b9','bil','KPK dalam jadwal',function(r){var x=r.p([[6,8],[8,12],[10,15],[6,9],[9,12],[12,18],[10,12],[12,15]]),v=kpk(x[0],x[1]);
 return mk(r,'Lampu A menyala setiap '+x[0]+' detik dan lampu B setiap '+x[1]+' detik. Keduanya baru saja menyala bersama. Keduanya akan menyala bersama lagi setelah …',v,[x[0]*x[1],x[0]+x[1],gcd(x[0],x[1]),v+x[1]],['Cari KPK dari '+x[0]+' dan '+x[1]+'.','Kelipatan bersama terkecilnya '+v+'.','Jadi '+v+' detik lagi.'],sat('detik'))});
/* ===== ALJABAR ===== */
add('a1','alj','Persamaan linear',function(r){var x=r.i(-6,9)||4,a=r.i(4,9),c=r.i(1,3),b=r.i(-9,9),d=a*x+b-c*x;
 return mk(r,'Nilai x yang memenuhi '+lin(a,b)+' = '+lin(c,d)+' adalah …',x,[-x,x+1,x-2,x+3],['Kumpulkan x di kiri: '+lin(a-c,0)+' = '+N(d-b)+'.','x = '+N(d-b)+' ÷ '+(a-c)+' = '+N(x)+'.'])});
add('a2','alj','Sistem persamaan (SPLDV)',function(r){var p=r.i(2,7)*1000,q=r.i(8,14)*500;if(p===q)q+=500;var a=r.i(2,4),b=r.i(1,3),c=a-1,d=b+2,v=p+q;
 return mk(r,'Harga '+a+' buku dan '+b+' pensil '+Rp(a*p+b*q)+'. Harga '+c+' buku dan '+d+' pensil '+Rp(c*p+d*q)+'. Harga 1 buku dan 1 pensil …',v,[p,q,v+1000,v-500,v+500],['Misal buku = x dan pensil = y.',lin(a,0)+' + '+suku(b,'y',true)+' = '+N(a*p+b*q)+' dan '+lin(c,0)+' + '+suku(d,'y',true)+' = '+N(c*p+d*q)+'.','Eliminasi menghasilkan x = '+N(p)+' dan y = '+N(q)+'.','Jumlahnya '+Rp(v)+'.'],Rp)});
add('a3','alj','Barisan aritmetika',function(r){var a=r.i(8,20),b=r.i(2,6),n=r.i(9,16),v=a+(n-1)*b;
 return mk(r,'Baris pertama gedung berisi '+a+' kursi. Setiap baris berikutnya bertambah '+b+' kursi. Banyak kursi pada baris ke-'+n+' …',v,[a+n*b,v-b,n*b,v+2*b,a*n],['Rumus suku ke-n: a + (n − 1)b.',a+' + ('+n+' − 1) × '+b+' = '+v+'.'],sat('kursi'))});
add('a4','alj','Fungsi linear',function(r){var a=r.i(2,6),b=r.i(-7,7),p=r.i(1,3),q=p+r.i(1,3),t=q+r.i(2,5),v=a*t+b;
 return mk(r,'Diketahui f(x) = ax + b, f('+p+') = '+N(a*p+b)+' dan f('+q+') = '+N(a*q+b)+'. Nilai f('+t+') …',v,[a*t-b,v+a,v-a,a*t+2*b],['a = ('+N(a*q+b)+' − ('+N(a*p+b)+')) ÷ ('+q+' − '+p+') = '+a+'.','b = '+N(a*p+b)+' − '+a*p+' = '+N(b)+'.','f('+t+') = '+a*t+' + ('+N(b)+') = '+N(v)+'.'])});
add('a5','alj','Gradien garis',function(r){var x=r.i(-4,3),y=r.i(-5,5),d=r.i(2,5),m=r.p([-3,-2,-1,2,3,4]),y2=y+m*d;
 return mk(r,'Gradien garis yang melalui titik ('+N(x)+', '+N(y)+') dan ('+N(x+d)+', '+N(y2)+') adalah …',F(m,1),[F(-m,1),F(1,m),F(m+1,1),F(-1,m),F(m-1,1)],['Gradien = selisih y ÷ selisih x.','('+N(y2)+' − ('+N(y)+')) ÷ ('+N(x+d)+' − ('+N(x)+')) = '+N(m*d)+' ÷ '+d+' = '+N(m)+'.'])});
add('a6','alj','Pertidaksamaan',function(r){var b=r.i(3,9)*1000,n=r.i(6,15),s=r.i(1,b/1000-1)*1000,o=r.i(2,5)*5000,u=o+n*b+s;
 return mk(r,r.p(ORANG)+' membawa '+Rp(u)+'. Ongkos perjalanan '+Rp(o)+', sisanya untuk membeli roti seharga '+Rp(b)+' per bungkus. Roti terbanyak yang dapat dibeli …',n,[n+1,n-1,Math.floor(u/b),n+3],['Misal banyak roti n: '+N(b)+'n + '+N(o)+' ≤ '+N(u)+'.',N(b)+'n ≤ '+N(u-o)+', sehingga n ≤ '+N(Math.floor((u-o)/b*100)/100)+(s?' (dibulatkan ke bawah)':'')+'.','Banyak roti bulat, jadi paling banyak '+n+'.'],sat('bungkus'))});
add('a7','alj','Model tarif',function(r){var a=r.i(5,10)*1000,b=r.i(3,6)*1000,k=r.i(6,18),T=a+b*k;
 return mk(r,'Tarif kurir: biaya awal '+Rp(a)+' ditambah '+Rp(b)+' per km. Jika biaya totalnya '+Rp(T)+', jarak pengantaran …',k,[k+1,k-1,k+2,Math.round(T/b)+1],['Biaya jarak: '+Rp(T)+' − '+Rp(a)+' = '+Rp(b*k)+'.','Jarak: '+N(b*k)+' ÷ '+N(b)+' = '+k+' km.'],sat('km'))});
add('a8','alj','Menyederhanakan bentuk aljabar',function(r){var a=r.i(2,5),b=r.i(2,5),c=r.i(1,6),d=r.i(2,3),e=r.i(1,5),A=a*b-d,B=a*c+d*e;if(!A){A=a*(b+1)-d;b++}
 return mk(r,'Bentuk sederhana dari '+a+'('+lin(b,c)+') − '+d+'('+lin(1,-e)+') adalah …',lin(A,B),[lin(A,a*c-d*e),lin(A+2*d,B),lin(A,c+d*e),lin(A+1,B),lin(A,B+1)],['Kalikan ke dalam kurung: '+lin(a*b,a*c)+' − '+suku(d,'x',true)+' + '+d*e+'.','Gabungkan suku sejenis: '+lin(A,B)+'.'])});
add('a9','alj','Barisan geometri',function(r){var a=r.i(2,9)*10,k=r.i(4,7),m=r.p([10,15,20,30]),v=a*Math.pow(2,k);
 return mk(r,'Sebanyak '+a+' bakteri membelah menjadi dua setiap '+m+' menit. Banyak bakteri setelah '+k*m+' menit …',v,[v/2,v*2,a*k*2,a*k],['Banyak pembelahan: '+k*m+' ÷ '+m+' = '+k+' kali.',a+' × 2<sup>'+k+'</sup> = '+a+' × '+Math.pow(2,k)+' = '+N(v)+'.'],sat('bakteri'))});
/* ===== GEOMETRI ===== */
add('g1','geo','Teorema Pythagoras',function(r){var t=r.p([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25]]);
 return mk(r,'Tangga sepanjang '+t[2]+' m bersandar pada tembok. Jarak kaki tangga ke tembok '+t[0]+' m. Tinggi ujung tangga dari tanah …',t[1],[t[2]-t[0],t[1]+1,t[2]+t[0],t[1]-1],['Tinggi² = '+t[2]+'² − '+t[0]+'² = '+t[2]*t[2]+' − '+t[0]*t[0]+' = '+t[1]*t[1]+'.','Tinggi = '+t[1]+' m.'],sat('m'))});
add('g2','geo','Luas lingkaran',function(r){var k=r.i(1,4)*7,v=22*k*k/7,K=44*k/7;
 return mk(r,'Taman berbentuk lingkaran berdiameter '+2*k+' m. Dengan π = 22/7, luas taman …',v,[K,v*4,v*2,v/2],['Jari-jari = '+2*k+' ÷ 2 = '+k+' m.','Luas = 22/7 × '+k+' × '+k+' = '+N(v)+' m².'],sat('m²'))});
add('g3','geo','Volume dan debit',function(r){var p=r.i(5,12)*10,l=r.i(3,6)*10,t=r.i(4,8)*10,L=p*l*t/1000,d=r.p([2,4,5].filter(function(x){return L%x===0}).concat([1])),v=L/d;
 return mk(r,'Akuarium balok berukuran '+p+' cm × '+l+' cm × '+t+' cm diisi air dengan debit '+d+' liter per menit sampai penuh. Waktu yang diperlukan …',v,[v*10,L+d,v/2,v+d*3],['Volume: '+p+' × '+l+' × '+t+' = '+N(p*l*t)+' cm³ = '+N(L)+' liter.','Waktu: '+N(L)+' ÷ '+d+' = '+N(v)+' menit.'],sat('menit'))});
add('g4','geo','Sudut segitiga',function(r){var x=r.i(15,30),a=r.i(2,3),b=r.i(5,20),C=180-x-(a*x+b);
 return mk(r,'Besar sudut-sudut segitiga adalah x°, ('+a+'x + '+b+')°, dan '+C+'°. Nilai x adalah …',x,[x+5,x-4,x+10,x*2],['Jumlah sudut segitiga 180°.','x + '+a+'x + '+b+' + '+C+' = 180, sehingga '+(a+1)+'x = '+(180-b-C)+'.','x = '+x+'.'])});
add('g5','geo','Kesebangunan',function(r){var o=r.p([150,160,120]),k=r.i(3,9),b=r.p([50,60,80,100]);
 return mk(r,'Pada saat yang sama, anak setinggi '+o+' cm memiliki bayangan '+b+' cm dan tiang memiliki bayangan '+N(k*b/100)+' m. Tinggi tiang …',k*o/100,[k*b/100,(k+1)*o/100,(k-1)*o/100,k*o/50],['Perbandingan tinggi dan bayangan sama.','Bayangan tiang '+k*b+' cm, yaitu '+k+' kali bayangan anak.','Tinggi tiang: '+k+' × '+o+' = '+k*o+' cm = '+N(k*o/100)+' m.'],sat('m'))});
add('g6','geo','Luas gabungan',function(r){var p=r.i(8,20),l=r.i(5,p-2),w=r.i(1,2),v=(p+2*w)*(l+2*w)-p*l;
 return mk(r,'Kolam persegi panjang berukuran '+p+' m × '+l+' m dikelilingi jalan selebar '+w+' m. Luas jalan …',v,[(p+w)*(l+w)-p*l,2*(p+l)*w,(p+2*w)*(l+2*w),v+4],['Ukuran luar: '+(p+2*w)+' m × '+(l+2*w)+' m (lebar jalan di dua sisi).','Luas jalan: '+(p+2*w)*(l+2*w)+' − '+p*l+' = '+v+' m².'],sat('m²'))});
add('g7','geo','Transformasi titik',function(r){var x=r.i(-5,6),y=r.i(2,7),a=r.i(2,5),b=r.i(1,6),X=x+a,Y=y+b,P=function(p,q){return'('+N(p)+', '+N(q)+')'};
 return mk(r,'Titik A'+P(x,y)+' digeser '+a+' satuan ke kanan dan '+b+' satuan ke atas, lalu dicerminkan terhadap sumbu-x. Koordinat akhirnya …',P(X,-Y),[P(-X,Y),P(X,Y),P(x-a,-Y),P(X,-Y+1),P(X+1,-Y)],['Setelah digeser: '+P(X,Y)+'.','Pencerminan terhadap sumbu-x mengubah tanda y: '+P(X,-Y)+'.'])});
add('g8','geo','Garis sejajar',function(r){var x=r.i(12,25),a=r.i(2,4),b=r.i(5,20),c=180-(a*x+b);
 return mk(r,'Dua garis sejajar dipotong sebuah garis. Dua sudut dalam sepihak besarnya ('+a+'x + '+b+')° dan '+c+'°. Nilai x adalah …',x,[x+3,x-5,x+8,x*2],['Jumlah sudut dalam sepihak 180°.',a+'x + '+b+' + '+c+' = 180, sehingga '+a+'x = '+a*x+'.','x = '+x+'.'])});
add('g9','geo','Banyak kubus dalam kotak',function(r){var s=r.i(2,5),a=r.i(3,6),b=r.i(2,5),c=r.i(2,4),v=a*b*c;
 return mk(r,'Kotak berukuran '+a*s+' cm × '+b*s+' cm × '+c*s+' cm diisi penuh kubus bersisi '+s+' cm. Banyak kubus …',v,[v*s,(a+b+c)*s,v*s*s,a*b],['Sepanjang sisi kotak muat '+a+', '+b+', dan '+c+' kubus.','Banyak kubus: '+a+' × '+b+' × '+c+' = '+v+'.'])});
/* ===== DATA & PELUANG ===== */
add('d1','dat','Rata-rata',function(r){var n=r.i(4,9),m=r.i(65,80),k=r.i(1,2),v=(m+k)*(n+1)-m*n;
 return mk(r,'Rata-rata nilai '+n+' siswa adalah '+m+'. Setelah nilai seorang siswa baru digabungkan, rata-ratanya menjadi '+(m+k)+'. Nilai siswa baru itu …',v,[m+k,v-n,v+k*2,m+2*k],['Jumlah awal: '+n+' × '+m+' = '+n*m+'.','Jumlah baru: '+(n+1)+' × '+(m+k)+' = '+(n+1)*(m+k)+'.','Nilai siswa baru: '+v+'.'])});
add('d2','dat','Median',function(r){var a=[],i;for(i=0;i<8;i++)a.push(r.i(50,95));var s=a.slice().sort(function(x,y){return x-y}),v=(s[3]+s[4])/2,m=(a[3]+a[4])/2;
 return mk(r,'Median dari data '+a.join(', ')+' adalah …',v,[m,s[3],s[4],v+2,v-1.5].filter(function(x){return x!==v}),['Urutkan: '+s.join(', ')+'.','Ada 8 data, median = rata-rata data ke-4 dan ke-5.','('+s[3]+' + '+s[4]+') ÷ 2 = '+N(v)+'.'])});
add('d3','dat','Membaca tabel',function(r){var d=['Senin','Selasa','Rabu','Kamis','Jumat'],a=d.map(function(){return r.i(4,18)*5}),i=r.i(0,3),p=r.p([20,25,50]),b=r.i(2,4)*20;a[i]=b;a[i+1]=b*(100+p)/100;
 return mk(r,'Banyak pengunjung perpustakaan:'+tabel(d,a)+'Persentase kenaikan pengunjung dari '+d[i]+' ke '+d[i+1]+' adalah …',p,[a[i+1]-b,p+10,100-p,p+5,p*2],['Kenaikan: '+N(a[i+1])+' − '+b+' = '+N(a[i+1]-b)+'.','('+N(a[i+1]-b)+' ÷ '+b+') × 100% = '+p+'%.'],function(x){return N(x)+'%'})});
add('d4','dat','Peluang kejadian',function(r){var a=r.i(3,8),b=r.i(2,7),c=r.i(2,6),T=a+b+c;if(a===b)b++,T++;
 return mk(r,'Kotak berisi '+a+' bola merah, '+b+' bola biru, dan '+c+' bola hijau. Satu bola diambil acak. Peluang terambil bola bukan biru …',F(T-b,T),[F(b,T),F(a,T),F(1,T),F(T-b,T+1),F(c,T),F(T-b-1,T)],['Banyak bola: '+T+'.','Bukan biru: '+a+' + '+c+' = '+(T-b)+'.','Peluang: '+(T-b)+'/'+T+' = '+F(T-b,T)+'.'])});
add('d5','dat','Dua dadu',function(r){var s=r.i(3,11),n=s<=7?s-1:13-s;
 return mk(r,'Dua dadu dilempar bersamaan. Peluang jumlah mata dadu '+s+' adalah …',F(n,36),[F(n+1,36),F(1,6),F(s,36),F(n,12),F(n+3,36)],['Banyak hasil: 6 × 6 = 36.','Pasangan berjumlah '+s+' ada '+n+'.','Peluang: '+n+'/36 = '+F(n,36)+'.'])});
add('d6','dat','Frekuensi harapan',function(r){var n=r.i(4,15)*20,v=n/4;
 return mk(r,'Dua keping uang logam dilempar bersama sebanyak '+n+' kali. Frekuensi harapan muncul '+r.p(['dua angka','dua gambar'])+' adalah …',v,[n/2,n/4*3,n/8,v+10],['Peluangnya 1/4 (satu dari empat hasil).','1/4 × '+n+' = '+v+' kali.'],sat('kali'))});
add('d7','dat','Diagram lingkaran',function(r){var k=r.i(2,6),T=k*72,x=r.p([40,50,60,70,80]),y=r.p([90,100,110]),z=360-x-y,v=T*z/360;
 return mk(r,'Diagram lingkaran kegemaran '+T+' siswa: sudut Musik '+x+'°, sudut Olahraga '+y+'°, sisanya Membaca. Banyak siswa yang gemar Membaca …',v,[T*x/360,T*y/360,T*(x+y)/360,z],['Sudut Membaca: 360° − '+x+'° − '+y+'° = '+z+'°.',z+'/360 × '+T+' = '+v+' siswa.'],sat('siswa'))});
/* ===== TINGKAT SD (dipakai LKPD) ===== */
add('s1','sd','Penjumlahan dan pengurangan',function(r){var a=r.i(250,900),b=r.i(100,400),c=r.i(50,240),v=a+b-c;return mk(r,N(a)+' + '+N(b)+' − '+N(c)+' = …',v,[v+10,v-10,v+100,a+b+c],[N(a)+' + '+N(b)+' = '+N(a+b)+'.',N(a+b)+' − '+N(c)+' = '+N(v)+'.'])});
add('s2','sd','Perkalian',function(r){var a=r.i(12,49),b=r.i(6,15),v=a*b;return mk(r,a+' × '+b+' = …',v,[v+a,v-a,v+10,v-b],[a+' × '+b+' = '+N(v)+'.'])});
add('s3','sd','Pembagian',function(r){var b=r.i(4,15),v=r.i(12,48);return mk(r,N(b*v)+' ÷ '+b+' = …',v,[v+1,v-2,v+10,v+b],['Cari bilangan yang jika dikali '+b+' hasilnya '+N(b*v)+'.',b+' × '+v+' = '+N(b*v)+', jadi jawabannya '+v+'.'])});
add('s4','sd','Pecahan berpenyebut sama',function(r){var d=r.p([7,9,11,13]),a=r.i(1,d-3),b=r.i(1,d-a-1),v=F(a+b,d);return mk(r,a+'/'+d+' + '+b+'/'+d+' = …',v,[F(a+b,2*d),F(a+b+1,d),F(a*b,d*d),F(a+b,d+1),F(d,a+b)],['Penyebut sama, jumlahkan pembilang: '+a+' + '+b+' = '+(a+b)+'.','Hasil: '+v+'.'])});
add('s5','sd','Waktu',function(r){var h=r.i(7,15),m=r.i(1,5)*10,d=r.i(4,14)*10,t=h*60+m+d,J=function(x){return String(Math.floor(x/60)).padStart(2,'0')+'.'+String(x%60).padStart(2,'0')};return mk(r,'Pelajaran dimulai pukul '+J(h*60+m)+' dan berlangsung '+d+' menit. Pelajaran selesai pukul …',J(t),[J(t+10),J(t-10),J(t+60),J(t-30)],[d+' menit = '+Math.floor(d/60)+' jam '+d%60+' menit.','Pukul '+J(h*60+m)+' ditambah '+d+' menit adalah pukul '+J(t)+'.'])});
add('s6','sd','Keliling dan luas',function(r){var p=r.i(8,20),l=r.i(4,p-1);return mk(r,'Kebun persegi panjang memiliki panjang '+p+' m dan lebar '+l+' m. Kelilingnya …',2*(p+l),[p*l,p+l,2*p+l,2*(p+l)+4],['Keliling = 2 × (panjang + lebar).','2 × ('+p+' + '+l+') = '+2*(p+l)+' m.'],sat('m'))});
add('s7','sd','Uang kembalian',function(r){var a=r.i(2,5),h=r.i(3,9)*1000,v=100000-a*h;return mk(r,r.p(ORANG)+' membeli '+a+' buku seharga '+Rp(h)+' per buku dan membayar dengan Rp100.000. Uang kembaliannya …',v,[a*h,v+1000,v-h,100000-h],['Harga semua buku: '+a+' × '+Rp(h)+' = '+Rp(a*h)+'.','Kembalian: Rp100.000 − '+Rp(a*h)+' = '+Rp(v)+'.'],Rp)});
var TOPIK={bil:'Bilangan',alj:'Aljabar',geo:'Geometri dan Pengukuran',dat:'Data dan Peluang',sd:'Dasar berhitung (SD)'};
function buat(g,seed){var q=g.fn(Rng(seed));q.id=g.id;q.topik=g.topik;q.judul=g.judul;return q}
function set(topik,n,seed){var r=Rng(seed),pool=G.filter(function(g){return topik.indexOf(g.topik)>=0||topik.indexOf(g.id)>=0}),o=[];while(o.length<n&&pool.length)r.s(pool).forEach(function(g){if(o.length<n)o.push(buat(g,Math.floor(r.f()*4e9)))});return o}
function tryout(no){var s=no*7919+17;return set(['bil'],8,s).concat(set(['alj'],8,s+1),set(['geo'],8,s+2),set(['dat'],6,s+3))}
root.Soal={G:G,TOPIK:TOPIK,set:set,tryout:tryout,buat:buat,Rng:Rng};
})(window);
