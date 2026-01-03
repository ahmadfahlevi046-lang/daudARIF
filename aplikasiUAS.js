/* ===== DATA GLOBAL ===== */
let resume = {
  identitas:{},
  masuk:{},
  diagnosa:{},
  pemeriksaan:{},
  tindakan:{},
  terapi:{},
  keluar:{}
};

/* ===== MENU ===== */
function menuIdentitas(){
content.innerHTML=`
<h3>Informasi Pasien</h3>
<input id="rm" placeholder="Nomor RM">
<input id="nama" placeholder="Nama Pasien">
<select id="jk"><option>L</option><option>P</option></select>
<input id="umur" placeholder="Umur">
<textarea id="alamat" placeholder="Alamat"></textarea>
<input id="dokter" placeholder="Dokter DPJP">
<button class="save" onclick="simpanIdentitas()">Simpan</button>`;
}

function simpanIdentitas(){
resume.identitas={
rm:rm.value,nama:nama.value,jk:jk.value,
umur:umur.value,alamat:alamat.value,dokter:dokter.value
};
alert("Identitas tersimpan");
}

function menuMasuk(){
content.innerHTML=`
<h3>Data Masuk</h3>
<input type="date" id="tglMasuk">
<input id="bagian" placeholder="Bagian">
<input id="kmr" placeholder="Kamar">
<button class="save" onclick="simpanMasuk()">Simpan</button>`;
}

function simpanMasuk(){
resume.masuk={tglMasuk:tglMasuk.value,bagian:bagian.value,kmr:kmr.value};
}

function menuDiagnosa(){
content.innerHTML=`
<h3>Diagnosa</h3>
<textarea id="alasan" placeholder="Alasan Masuk"></textarea>
<input id="utama" placeholder="Diagnosa Utama">
<button class="save" onclick="simpanDiagnosa()">Simpan</button>`;
}

function simpanDiagnosa(){
resume.diagnosa={alasan:alasan.value,utama:utama.value};
}

function menuPemeriksaan(){
content.innerHTML=`
<h3>Pemeriksaan</h3>
<textarea id="fisik"></textarea>
<textarea id="penunjang"></textarea>
<button class="save" onclick="simpanPemeriksaan()">Simpan</button>`;
}

function simpanPemeriksaan(){
resume.pemeriksaan={fisik:fisik.value,penunjang:penunjang.value};
}

function menuTindakan(){
content.innerHTML=`
<h3>Tindakan & Terapi</h3>
<input id="tindakan">
<textarea id="terapi"></textarea>
<button class="save" onclick="simpanTindakan()">Simpan</button>`;
}

function simpanTindakan(){
resume.tindakan={tindakan:tindakan.value};
resume.terapi={terapi:terapi.value};
}

function menuKeluar(){
content.innerHTML=`
<h3>Data Keluar</h3>
<input type="date" id="tglKeluar">
<button class="save" onclick="simpanKeluar()">Simpan</button>`;
}

function simpanKeluar(){
resume.keluar={tglKeluar:tglKeluar.value};
}

/* ===== RESUME ===== */
function menuResume(){
content.innerHTML=`
<h3>Resume Medis</h3>
<table class="resume-table">
<tr><td>Nama</td><td>${resume.identitas.nama}</td></tr>
<tr><td>Diagnosa</td><td>${resume.diagnosa.utama}</td></tr>
</table>`;
}

/* ===== LOGIN ===== */
function login(){
const u=username.value;
const p=password.value;

if(u==="admin" && p==="12345"){
loginPage.style.display="none";
}else{
alert("Login salah");
}
}
