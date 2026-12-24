const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbweQLcGyfu_FkVBgtfoQy4F9fS0BDLwn6_UOgQf1LHbg7ACHeytBIcAuiiDkOCcVAtHXQ/exec';

const APP_SHELL_HTML = `
  <header>
    <h1>Sistem Pengurusan Stok</h1>
    <p>Unit HIV / STI / Hep C • JKWPKL &amp; Putrajaya</p>
  </header>

  <div class="stats-bar">
    <div class="stat-pill"><i class="fa-solid fa-circle-check" style="color:var(--success);"></i> Status: Aktif</div>
    <div class="stat-pill" id="pillFasiliti"><i class="fa-solid fa-hospital"></i> JKWPKL &amp; Putrajaya</div>
    <div class="stat-pill"><i class="fa-solid fa-database" style="color:var(--blue);"></i> Cloud Data Access</div>
    <div class="stat-pill hidden" id="pillLevel"></div>
  </div>

  <div class="container">
    <div id="authSection" class="card auth-card">
      <div id="authMsg" class="msg hidden"></div>

      <div id="loginForm">
        <div class="auth-icon-box"><i class="fa-solid fa-lock"></i></div>
        <h2 class="auth-title">Log Masuk Sistem</h2>
        <p class="auth-subtitle">Masukkan ID Pengguna &amp; Kata Laluan Fasiliti Anda</p>

        <label for="loginId"><i class="fa-regular fa-user"></i> ID Pengguna</label>
        <input type="text" id="loginId" placeholder="Contoh: kk_kl1, pkc_admin atau admin" autocomplete="username">

        <label for="loginPass"><i class="fa-solid fa-key"></i> Kata Laluan</label>
        <input type="password" id="loginPass" placeholder="Masukkan kata laluan" autocomplete="current-password" onkeydown="if(event.key==='Enter') handleLogin()">

        <button class="btn btn-primary btn-block" id="btnLogin" onclick="handleLogin()">
          <i class="fa-solid fa-right-to-bracket"></i> Log Masuk
        </button>

        <button type="button" class="btn btn-neutral btn-block hidden" id="btnInstallPwa" onclick="pasangPwa()">
          <i class="fa-solid fa-download"></i> Pasang Aplikasi di Telefon / PC
        </button>

        <a href="./panduan.html" class="btn btn-neutral btn-block" style="text-decoration:none; margin-top:8px;">
          <i class="fa-solid fa-book-open"></i> Panduan Pengguna Sistem
        </a>

        <p class="auth-link" style="margin-top:10px; margin-bottom:0;">
          <a href="#" onclick="toggleAuth('forgot'); return false;"><i class="fa-solid fa-unlock-keyhole"></i> Lupa Kata Laluan?</a>
        </p>

        <p class="auth-link">
          Belum mempunyai akaun fasiliti? <a href="#" onclick="toggleAuth(true); return false;">Mohon Daftar ID Baru</a>
        </p>
      </div>

      <div id="forgotForm" class="hidden">
        <div class="auth-icon-box"><i class="fa-solid fa-unlock-keyhole"></i></div>
        <h2 class="auth-title">Lupa Kata Laluan</h2>
        <p class="auth-subtitle">Kata laluan sementara akan dihantar ke e-mel yang didaftarkan</p>

        <label for="forgotIdentifier"><i class="fa-regular fa-envelope"></i> ID Pengguna atau E-mel Berdaftar</label>
        <input type="text" id="forgotIdentifier" placeholder="Contoh: siti_kkkl atau nama@moh.gov.my" autocomplete="username" onkeydown="if(event.key==='Enter') handleForgotPassword()">

        <button type="button" class="btn btn-primary btn-block" id="btnForgot" onclick="handleForgotPassword()">
          <i class="fa-solid fa-paper-plane"></i> Hantar Kata Laluan Sementara
        </button>

        <p class="auth-link">
          Teringat kata laluan anda? <a href="#" onclick="toggleAuth(false); return false;">Kembali ke Log Masuk</a>
        </p>
      </div>

      <div id="registerForm" class="hidden">
        <div class="auth-icon-box"><i class="fa-solid fa-user-shield"></i></div>
        <h2 class="auth-title">Mohon Akaun Fasiliti</h2>
        <p class="auth-subtitle">Pendaftaran memerlukan pengesahan SuperAdmin JKWPKL</p>

        <label for="regFasiliti"><i class="fa-regular fa-hospital"></i> Pilih Fasiliti / PKD</label>
        <select id="regFasiliti" onchange="kemaskiniInfoLevelDaftar()">
          <option value="" disabled selected>-- Sila pilih satu fasiliti --</option>
          <optgroup label="Pengurusan (Level 1 - SuperAdmin)">
            <option value="0">JKWPKL (Ibu Pejabat)</option>
          </optgroup>
          <optgroup label="Hospital (Level 3)">
            <option value="1">Hospital Kuala Lumpur</option>
            <option value="2">Hospital Tunku Azizah</option>
          </optgroup>
          <optgroup label="Pejabat Kesihatan Titiwangsa">
            <option value="PKTT">Pejabat Kesihatan Titiwangsa (PKTT) [Level 2]</option>
            <option value="10">Klinik Kesihatan Kuala Lumpur</option>
            <option value="9">Klinik Kesihatan Kg Pandan</option>
            <option value="7">Klinik Kesihatan Dato' Keramat</option>
            <option value="20">Klinik Kesihatan Setapak</option>
          </optgroup>
          <optgroup label="Pejabat Kesihatan Kepong">
            <option value="PKK">Pejabat Kesihatan Kepong (PKK) [Level 2]</option>
            <option value="8">Klinik Kesihatan Jinjang</option>
            <option value="4">Klinik Kesihatan Batu Muda</option>
            <option value="19">Klinik Kesihatan Sentul</option>
            <option value="18">Klinik Kesihatan Segambut</option>
          </optgroup>
          <optgroup label="Pejabat Kesihatan Lembah Pantai">
            <option value="PKLP">Pejabat Kesihatan Lembah Pantai (PKLP) [Level 2]</option>
            <option value="22">Klinik Kesihatan Tanglin</option>
            <option value="12">Klinik Kesihatan Petaling Bahagia</option>
            <option value="11">Klinik Kesihatan Muhibbah</option>
          </optgroup>
          <optgroup label="Pejabat Kesihatan Cheras">
            <option value="PKC">Pejabat Kesihatan Cheras (PKC) [Level 2]</option>
            <option value="5">Klinik Kesihatan Cheras</option>
            <option value="6">Klinik Kesihatan Cheras Baru</option>
            <option value="3">Klinik Kesihatan Bandar Tun Razak</option>
            <option value="21">Klinik Kesihatan Sungai Besi</option>
            <option value="17">Klinik Kesihatan Salak Selatan</option>
          </optgroup>
          <optgroup label="Pejabat Kesihatan Putrajaya">
            <option value="PKPJ">Pejabat Kesihatan Putrajaya (PKPJ) [Level 2]</option>
            <option value="13">Klinik Kesihatan Presint 9</option>
            <option value="14">Klinik Kesihatan Presint 11</option>
            <option value="15">Klinik Kesihatan Presint 14</option>
            <option value="16">Klinik Kesihatan Presint 18</option>
          </optgroup>
        </select>

        <div id="regLevelPreview" class="level-preview-box hidden"></div>

        <label for="regNama"><i class="fa-regular fa-user"></i> Nama Penuh Pegawai</label>
        <input type="text" id="regNama" placeholder="Contoh: Dr. Ahmad / PPP Siti">

        <label for="regEmel"><i class="fa-regular fa-envelope"></i> Alamat E-mel Aktif</label>
        <input type="email" id="regEmel" placeholder="Contoh: nama@moh.gov.my atau emel lain">

        <label for="regId"><i class="fa-regular fa-id-badge"></i> ID Pengguna Pilihan (huruf/nombor/titik/_)</label>
        <input type="text" id="regId" placeholder="Contoh: siti_kkkl">

        <label for="regPass"><i class="fa-solid fa-key"></i> Kata Laluan (min. 8 aksara)</label>
        <input type="password" id="regPass" minlength="8" placeholder="Sekurang-kurangnya 8 aksara" oninput="semakPadananKataLaluan()">

        <label for="regPassConfirm"><i class="fa-solid fa-lock"></i> Sahkan Kata Laluan</label>
        <input type="password" id="regPassConfirm" minlength="8" placeholder="Taip semula kata laluan" oninput="semakPadananKataLaluan()" onkeydown="if(event.key==='Enter') handleRegister()">
        <div id="regPassMatchHint" class="pass-match-hint hidden"></div>

        <button class="btn btn-primary btn-block" id="btnReg" onclick="handleRegister()">
          <i class="fa-solid fa-paper-plane"></i> Hantar Permohonan Akaun
        </button>

        <p class="auth-link">
          Sudah mempunyai akaun aktif? <a href="#" onclick="toggleAuth(false); return false;">Kembali ke Log Masuk</a>
        </p>
      </div>
    </div>

    <div id="appSection" class="hidden">
      <div class="user-bar">
        <div class="user-info">
          <div class="user-avatar"><i class="fa-solid fa-user"></i></div>
          <div>
            <div style="font-weight:800; color:var(--primary); font-size:0.95rem;" id="userDisplay"></div>
            <div style="font-size:0.79rem; color:#64748b; font-weight:600;" id="fasilitiDisplay"></div>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="./panduan.html" class="btn btn-neutral btn-sm" style="text-decoration:none;">
            <i class="fa-solid fa-book-open"></i> Panduan
          </a>
          <button type="button" class="btn btn-neutral btn-sm" onclick="bukaModalTukarPass()">
            <i class="fa-solid fa-key"></i> Tukar Kata Laluan
          </button>
          <button type="button" class="btn btn-neutral btn-sm hidden" id="btnInstallPwaDash" onclick="pasangPwa()">
            <i class="fa-solid fa-download"></i> Pasang Aplikasi
          </button>
          <button class="btn btn-default btn-sm" id="btnRefresh" onclick="muatData()">
            <i class="fa-solid fa-arrows-rotate"></i> Segar Semula
          </button>
          <button class="btn btn-out btn-sm" onclick="logout()">
            <i class="fa-solid fa-power-off"></i> Log Keluar
          </button>
        </div>
      </div>

      <div id="appMsg" class="msg hidden"></div>

      <div class="nav-tabs">
        <button class="tab-btn active" id="btnTabStor" onclick="switchTab('tabStor', this)">
          <i class="fas fa-boxes-stacked"></i> Semakan Baki Stor
        </button>
        <button class="tab-btn" id="btnTabMohon" onclick="switchTab('tabMohon', this)">
          <i class="fas fa-file-signature"></i> Mohon Stok
        </button>
        <button class="tab-btn" id="btnTabDeclare" onclick="switchTab('tabDeclare', this)">
          <i class="fas fa-clipboard-check"></i> Declare Stor Sendiri
        </button>
        <button class="tab-btn" id="btnTabBatch" onclick="switchTab('tabBatch', this)">
          <i class="fas fa-calendar-xmark"></i> Batch &amp; Tarikh Luput <span id="badgeAlertLuput" class="count-pill hidden">0</span>
        </button>
        <button class="tab-btn" id="btnTabKadPetak" onclick="switchTab('tabKadPetak', this)">
          <i class="fas fa-print"></i> Kad Petak (KEW.PS-4)
        </button>
        <button class="tab-btn pkd-tab hidden" id="btnTabPKD" onclick="switchTab('tabPKD', this)">
          <i class="fas fa-hospital-user"></i> Lulus &amp; Pantau Klinik PKD <span id="badgePendingPKD" class="count-pill hidden">0</span>
        </button>
        <button class="tab-btn admin-tab hidden" id="btnTabSuperStok" onclick="switchTab('tabSuperStok', this)">
          <i class="fas fa-dolly"></i> Urus &amp; Lulus Stor Utama <span id="badgePendingStok" class="count-pill hidden">0</span>
        </button>
        <button class="tab-btn admin-tab hidden" id="btnTabSuperSemuaStor" onclick="switchTab('tabSuperSemuaStor', this)">
          <i class="fas fa-network-wired"></i> Semua Stor Fasiliti
        </button>
        <button class="tab-btn admin-tab hidden" id="btnTabSuperUsers" onclick="switchTab('tabSuperUsers', this)">
          <i class="fas fa-users-gear"></i> Kelulusan Akaun <span id="badgePendingUsers" class="count-pill hidden">0</span>
        </button>
      </div>

      <div id="tabStor" class="card stripe-teal tab-content">
        <div class="section-header">
          <i class="fas fa-warehouse"></i>
          <div>
            <h3>Senarai Inventori &amp; Semakan Baki Stor</h3>
            <p class="subtitle">Semakan masa nyata baki stok di Stor Utama JKWPKL dan Stor PKD berkaitan</p>
          </div>
        </div>
        <input type="text" id="cariStorInput" placeholder="Cari nama atau kod item (Contoh: HIV, Fail, Buku)..." onkeyup="tapisJadualStor()">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kod Item</th>
                <th>Nama Item</th>
                <th>Unit</th>
                <th>Baki Stor Utama (JKWPKL)</th>
                <th>Luput Terdekat (Stor Utama)</th>
                <th id="thBakiPKD" class="hidden">Baki Stor PKD</th>
              </tr>
            </thead>
            <tbody id="tableStorUtama">
              <tr><td colspan="6">Memuatkan senarai inventori...</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="tabMohon" class="tab-content hidden">
        <div class="card stripe-blue">
          <div class="section-header">
            <i class="fas fa-file-signature"></i>
            <div>
              <h3>Borang Permohonan Stok</h3>
              <p class="subtitle">Pilih stor sasaran bekalan dan item yang ingin dimohon</p>
            </div>
          </div>
          <label for="mohonSasaran"><i class="fa-solid fa-building-circle-arrow-right"></i> Mohon Bekalan Daripada (Sasaran Stor)</label>
          <select id="mohonSasaran" onchange="kemaskiniDropdownItemMohon()"></select>
          <div id="mohonSasaranHint" class="info-hint"></div>
          <div class="grid-2">
            <div>
              <label for="mohonItem">Pilih Item</label>
              <select id="mohonItem"></select>
            </div>
            <div>
              <label for="mohonQty">Kuantiti Dimohon</label>
              <input type="number" id="mohonQty" min="1" step="1" placeholder="Masukkan jumlah kuantiti (nombor bulat)">
            </div>
          </div>
          <button class="btn btn-primary" style="margin-top:10px;" id="btnMohon" onclick="hantarPermohonan()">
            <i class="fa-solid fa-paper-plane"></i> Hantar Permohonan
          </button>
        </div>

        <div class="card">
          <h3 style="font-size:1.02rem; margin-bottom:10px;"><i class="fa-solid fa-clock-rotate-left" style="color:var(--primary-light); margin-right:8px;"></i> Rekod Permohonan Stor Anda</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID Mohon</th>
                  <th>Tarikh</th>
                  <th>Kepada Stor</th>
                  <th>Item</th>
                  <th>Dimohon</th>
                  <th>Diluluskan</th>
                  <th>Status</th>
                  <th>Diproses Oleh</th>
                </tr>
              </thead>
              <tbody id="tablePermohonan"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabDeclare" class="tab-content hidden">
        <div class="card stripe-orange">
          <div class="section-header">
            <i class="fas fa-file-invoice"></i>
            <div>
              <h3>Isytihar (Declare) Baki Stor Fasiliti Anda</h3>
              <p class="subtitle">Kemas kini baki fizikal semasa yang berada di stor fasiliti anda</p>
            </div>
          </div>
          <div class="grid-2">
            <div>
              <label for="declareItem">Pilih Item</label>
              <select id="declareItem"></select>
            </div>
            <div>
              <label for="declareQty">Baki Fizikal Semasa di Stor Anda</label>
              <input type="number" id="declareQty" min="0" step="1" placeholder="Masukkan baki sebenar (termasuk 0 jika habis)">
            </div>
            <div>
              <label for="declareBatch">No. Batch / Lot <span class="optional-tag">(Pilihan)</span></label>
              <input type="text" id="declareBatch" placeholder="Contoh: LOT2601A" style="text-transform:uppercase;">
            </div>
            <div>
              <label for="declareExpiry">Tarikh Luput <span class="optional-tag">(Pilihan)</span></label>
              <input type="date" id="declareExpiry">
            </div>
          </div>
          <button class="btn btn-in" style="margin-top:10px;" id="btnDeclare" onclick="hantarDeclare()">
            <i class="fa-solid fa-floppy-disk"></i> Simpan Baki Stor Fasiliti
          </button>
        </div>

        <div class="card stripe-teal">
          <h3 style="font-size:1.02rem; margin-bottom:10px;"><i class="fa-solid fa-boxes-packing" style="color:var(--teal); margin-right:8px;"></i> Rekod Baki Semasa Stor Anda</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Kod Item</th>
                  <th>Nama Item</th>
                  <th>Baki Semasa</th>
                  <th>Luput Terdekat</th>
                  <th>Kemas Kini Terakhir</th>
                  <th>Oleh</th>
                </tr>
              </thead>
              <tbody id="tableFasiliti"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabPKD" class="tab-content hidden">
        <div class="card stripe-purple">
          <div class="section-header">
            <i class="fas fa-clipboard-check" style="background:#ede9fe; color:#6d28d9;"></i>
            <div>
              <h3>Kelulusan Permohonan Stok Klinik (Kepada Stor PKD Anda)</h3>
              <p class="subtitle">Laras angka pada <strong>Kuantiti Lulus</strong> jika perlu sebelum menekan Lulus. Baki Stor PKD akan ditolak dan stok klinik ditambah secara automatik.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID &amp; Tarikh</th>
                  <th>Klinik Pemohon</th>
                  <th>Item</th>
                  <th>Dimohon</th>
                  <th>Baki Stor PKD Anda</th>
                  <th>Kuantiti Lulus</th>
                  <th>Tindakan PKD</th>
                </tr>
              </thead>
              <tbody id="tablePKDPending"></tbody>
            </table>
          </div>
        </div>

        <div class="card stripe-blue">
          <div class="section-header">
            <i class="fas fa-hospital-user" style="background:#e0f2fe; color:#0284c7;"></i>
            <div>
              <h3 id="pkdHeaderTitle">Pemantauan Baki Stok Klinik di Bawah PKD</h3>
              <p class="subtitle">Senarai baki stok semasa bagi klinik-klinik kesihatan seliaan anda</p>
            </div>
          </div>
          <div class="grid-2">
            <div>
              <label for="filterKlinikPKD">Tapis Mengikut Klinik</label>
              <select id="filterKlinikPKD" onchange="renderJadualPKD()">
                <option value="ALL">-- Semua Stor dalam PKD Ini --</option>
              </select>
            </div>
            <div>
              <label for="cariItemPKD">Cari Nama / Kod Item</label>
              <input type="text" id="cariItemPKD" placeholder="Taip nama item..." onkeyup="renderJadualPKD()">
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Fasiliti / Klinik</th>
                  <th>Kod Item</th>
                  <th>Nama Item</th>
                  <th>Baki Semasa</th>
                  <th>Luput Terdekat</th>
                  <th>Tarikh Kemas Kini</th>
                  <th>Pegawai</th>
                </tr>
              </thead>
              <tbody id="tablePKDStok"></tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.02rem; margin-bottom:10px;"><i class="fa-solid fa-clipboard-list" style="color:#0284c7; margin-right:8px;"></i> Status Semua Permohonan Stok Klinik Bawah PKD Ini</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tarikh</th>
                  <th>Fasiliti</th>
                  <th>Kepada Stor</th>
                  <th>Item</th>
                  <th>Dimohon</th>
                  <th>Diluluskan</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody id="tablePKDMohon"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabSuperStok" class="tab-content hidden">
        <div class="card stripe-purple">
          <div class="section-header">
            <i class="fas fa-clipboard-check"></i>
            <div>
              <h3>Kelulusan Permohonan Stok (Kepada Stor Utama JKWPKL)</h3>
              <p class="subtitle">Laras angka pada <strong>Kuantiti Lulus</strong> jika perlu sebelum menekan Lulus. Baki Stor Utama ditolak dan stok pemohon ditambah secara automatik.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID &amp; Tarikh</th>
                  <th>Fasiliti &amp; Daerah</th>
                  <th>Item</th>
                  <th>Dimohon</th>
                  <th>Baki Stor Utama</th>
                  <th>Kuantiti Lulus</th>
                  <th>Tindakan</th>
                </tr>
              </thead>
              <tbody id="tableAdminPending"></tbody>
            </table>
          </div>
        </div>

        <div class="card stripe-green">
          <div class="section-header">
            <i class="fas fa-box-open"></i>
            <div>
              <h3>Item Masuk (Restock) / Daftar Item Baharu Stor Utama</h3>
              <p class="subtitle">Masukkan Kod Item sedia ada untuk tambah stok (+), atau Kod baharu untuk daftar item baharu.</p>
            </div>
          </div>
          <div class="grid-2">
            <div>
              <label for="admKod">Kod Item (Contoh: ITM-001)</label>
              <input type="text" id="admKod" list="senaraiKodItemList" placeholder="ITM-001">
              <datalist id="senaraiKodItemList"></datalist>
            </div>
            <div>
              <label for="admQty">Kuantiti Masuk (+)</label>
              <input type="number" id="admQty" min="1" step="1" placeholder="Contoh: 100">
            </div>
            <div>
              <label for="admNama">Nama Item (Wajib jika Kod Item baharu)</label>
              <input type="text" id="admNama" placeholder="Kosongkan jika item sudah sedia ada">
            </div>
            <div>
              <label for="admUnit">Unit (Wajib jika Kod Item baharu)</label>
              <input type="text" id="admUnit" placeholder="Kit / Botol / Tin / Buah / Unit">
            </div>
            <div>
              <label for="admBatch">No. Batch / Lot <span class="optional-tag">(Pilihan)</span></label>
              <input type="text" id="admBatch" placeholder="Contoh: LOT2601A" style="text-transform:uppercase;">
            </div>
            <div>
              <label for="admExpiry">Tarikh Luput <span class="optional-tag">(Pilihan)</span></label>
              <input type="date" id="admExpiry">
            </div>
          </div>
          <button class="btn btn-admin" style="margin-top:10px;" id="btnTambahStok" onclick="hantarTambahStokAdmin()">
            <i class="fa-solid fa-plus-circle"></i> Simpan Masuk ke Stor Utama
          </button>
        </div>

        <div class="card">
          <h3 style="font-size:1.02rem; margin-bottom:10px;"><i class="fa-solid fa-list-check" style="color:var(--purple); margin-right:8px;"></i> Sejarah &amp; Pemantauan Permohonan (Stor Utama &amp; PKD)</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tarikh</th>
                  <th>Fasiliti</th>
                  <th>Kepada Stor</th>
                  <th>Item</th>
                  <th>Dimohon</th>
                  <th>Diluluskan</th>
                  <th>Status</th>
                  <th>Diproses Oleh</th>
                </tr>
              </thead>
              <tbody id="tableAdminHistory"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabSuperSemuaStor" class="tab-content hidden">
        <div class="card stripe-teal">
          <div class="section-header">
            <i class="fas fa-network-wired"></i>
            <div>
              <h3>Pemantauan Baki Semua Stor Fasiliti (JKWPKL &amp; Putrajaya)</h3>
              <p class="subtitle">Akses penuh Level 1 (SuperAdmin) ke atas baki stok di semua PKD, Klinik Kesihatan, dan Hospital</p>
            </div>
          </div>
          <div class="grid-2">
            <div>
              <label for="filterDaerahSuper">Tapis Mengikut PKD / Kategori</label>
              <select id="filterDaerahSuper" onchange="renderSemuaStorSuper()">
                <option value="ALL">-- Semua Daerah &amp; Hospital --</option>
                <option value="JKWPKL">JKWPKL (Ibu Pejabat)</option>
                <option value="Hospital">Hospital (HKL &amp; HTA)</option>
                <option value="PK Titiwangsa">Pejabat Kesihatan Titiwangsa</option>
                <option value="PK Kepong">Pejabat Kesihatan Kepong</option>
                <option value="PK Lembah Pantai">Pejabat Kesihatan Lembah Pantai</option>
                <option value="PK Cheras">Pejabat Kesihatan Cheras</option>
                <option value="PK Putrajaya">Pejabat Kesihatan Putrajaya</option>
              </select>
            </div>
            <div>
              <label for="cariSemuaStorSuper">Cari Fasiliti atau Nama Item</label>
              <input type="text" id="cariSemuaStorSuper" placeholder="Contoh: KK Cheras, HIV Test Kit..." onkeyup="renderSemuaStorSuper()">
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Daerah / Kategori</th>
                  <th>Nama Fasiliti</th>
                  <th>Kod Item</th>
                  <th>Nama Item</th>
                  <th>Baki Stor</th>
                  <th>Luput Terdekat</th>
                  <th>Tarikh Kemas Kini</th>
                  <th>Oleh</th>
                </tr>
              </thead>
              <tbody id="tableAdminFasiliti"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabSuperUsers" class="tab-content hidden">
        <div class="card stripe-purple">
          <div class="section-header">
            <i class="fas fa-user-check"></i>
            <div>
              <h3>Permohonan Pendaftaran Akaun Baharu (Menunggu Kelulusan)</h3>
              <p class="subtitle">Sahkan pegawai sebelum membenarkan akses ke stor fasiliti berkaitan</p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID &amp; Tarikh Daftar</th>
                  <th>Nama &amp; E-mel Pegawai</th>
                  <th>Fasiliti &amp; Daerah</th>
                  <th>Tahap Akses</th>
                  <th>Tindakan SuperAdmin</th>
                </tr>
              </thead>
              <tbody id="tablePendingUsers"></tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.02rem; margin-bottom:10px;"><i class="fa-solid fa-users" style="color:var(--primary-light); margin-right:8px;"></i> Senarai Keseluruhan Akaun Pengguna Berdaftar</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID Pengguna</th>
                  <th>Nama Pegawai</th>
                  <th>E-mel</th>
                  <th>Fasiliti</th>
                  <th>Tahap Akses</th>
                  <th>Status Akaun</th>
                  <th>Disahkan Oleh</th>
                </tr>
              </thead>
              <tbody id="tableAllUsers"></tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabBatch" class="tab-content hidden">
        <div class="expiry-grid">
          <div class="expiry-kpi expired">
            <div class="kpi-num" id="kpiLuput">0</div>
            <div class="kpi-label">Sudah Luput</div>
          </div>
          <div class="expiry-kpi critical">
            <div class="kpi-num" id="kpiKritikal">0</div>
            <div class="kpi-label">Kritikal (&le; 30 Hari)</div>
          </div>
          <div class="expiry-kpi soon">
            <div class="kpi-num" id="kpiHampir">0</div>
            <div class="kpi-label">Hampir Luput (31–90 Hari)</div>
          </div>
          <div class="expiry-kpi safe">
            <div class="kpi-num" id="kpiSelamat">0</div>
            <div class="kpi-label">Selamat (&gt; 90 Hari)</div>
          </div>
        </div>

        <div class="card stripe-orange">
          <div class="section-header">
            <i class="fas fa-calendar-plus" style="background:#ffedd5; color:#c2410c;"></i>
            <div>
              <h3 id="batchFormTitle">Rekod / Kemas Kini No. Batch &amp; Tarikh Luput</h3>
              <p class="subtitle">Satu item boleh mempunyai beberapa no. batch berbeza. Gunakan no. batch yang sama untuk mengemas kini kuantiti atau tarikh luput.</p>
            </div>
          </div>
          <div class="grid-2">
            <div id="batchStorWrap" class="hidden" style="grid-column: 1 / -1;">
              <label for="batchStor">Pilih Stor / Fasiliti (SuperAdmin)</label>
              <select id="batchStor"></select>
            </div>
            <div>
              <label for="batchItem">Pilih Item</label>
              <select id="batchItem"></select>
            </div>
            <div>
              <label for="batchNo">No. Batch / Lot</label>
              <input type="text" id="batchNo" placeholder="Contoh: LOT2601A" style="text-transform:uppercase;">
            </div>
            <div>
              <label for="batchExpiry">Tarikh Luput</label>
              <input type="date" id="batchExpiry">
            </div>
            <div>
              <label for="batchQty">Kuantiti Batch</label>
              <input type="number" id="batchQty" min="0" step="1" placeholder="Masukkan kuantiti batch (0 jika habis)">
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <button class="btn btn-primary" id="btnSimpanBatch" onclick="simpanBatch()">
              <i class="fa-solid fa-floppy-disk"></i> Simpan Batch &amp; Tarikh Luput
            </button>
            <button type="button" class="btn btn-neutral btn-sm hidden" id="btnBatalEditBatch" onclick="resetFormBatch()">
              <i class="fa-solid fa-rotate-left"></i> Batal Edit
            </button>
          </div>
        </div>

        <div class="card stripe-teal">
          <div class="section-header">
            <i class="fas fa-calendar-check"></i>
            <div>
              <h3>Senarai Tarikh Luput Mengikut No. Batch (FEFO)</h3>
              <p class="subtitle">Disusun bermula daripada tarikh luput paling hampir supaya stok lama digunakan dahulu (First Expired, First Out)</p>
            </div>
          </div>
          <div class="grid-3">
            <div>
              <label for="cariBatchInput">Cari Item / Kod / No. Batch</label>
              <input type="text" id="cariBatchInput" placeholder="Contoh: HIV, LOT2601..." onkeyup="renderJadualBatch()">
            </div>
            <div>
              <label for="filterBatchStatus">Tapis Status Luput</label>
              <select id="filterBatchStatus" onchange="renderJadualBatch()">
                <option value="ALL">-- Semua Status --</option>
                <option value="Luput">Sudah Luput</option>
                <option value="Kritikal">Kritikal (&le; 30 Hari)</option>
                <option value="Hampir Luput">Hampir Luput (31–90 Hari)</option>
                <option value="Selamat">Selamat (&gt; 90 Hari)</option>
                <option value="AKTIF">Ada Baki Sahaja (&gt; 0)</option>
              </select>
            </div>
            <div>
              <label for="filterBatchStor">Tapis Stor / Fasiliti</label>
              <select id="filterBatchStor" onchange="renderJadualBatch()">
                <option value="ALL">-- Semua Stor --</option>
              </select>
            </div>
          </div>
          <div class="table-wrap" style="margin-top:8px;">
            <table>
              <thead>
                <tr>
                  <th>Stor / Fasiliti</th>
                  <th>Kod &amp; Nama Item</th>
                  <th>No. Batch</th>
                  <th>Tarikh Luput</th>
                  <th>Kuantiti</th>
                  <th>Status Luput</th>
                  <th>Dikemaskini Oleh</th>
                  <th>Tindakan</th>
                </tr>
              </thead>
              <tbody id="tableBatchStok">
                <tr><td colspan="8">Belum ada rekod batch &amp; tarikh luput.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="tabKadPetak" class="tab-content hidden">
        <div class="card stripe-purple kp-controls-card">
          <div class="section-header">
            <i class="fas fa-file-lines"></i>
            <div>
              <h3>Cetakan Kad Petak Rasmi (KEW.PS-4)</h3>
              <p class="subtitle">Tatacara Pengurusan Stor 53 &mdash; Pratonton dan cetak rekod transaksi keluar-masuk stok mengikut saiz A4 / PDF</p>
            </div>
          </div>

          <div class="grid-2">
            <div>
              <label for="kpStor">Pilih Stor / Fasiliti</label>
              <select id="kpStor" onchange="kemaskiniLokasiDefaultKadPetak()"></select>
            </div>
            <div>
              <label for="kpItem">Pilih Item (Nombor Kod)</label>
              <select id="kpItem"></select>
            </div>
            <div>
              <label for="kpTarikhMula">Tarikh Mula <span class="optional-tag">(Pilihan)</span></label>
              <input type="date" id="kpTarikhMula">
            </div>
            <div>
              <label for="kpTarikhTamat">Tarikh Tamat <span class="optional-tag">(Pilihan)</span></label>
              <input type="date" id="kpTarikhTamat">
            </div>
          </div>

          <div class="grid-2" style="margin-top:8px;">
            <div>
              <label for="kpNoKad">No. Kad <span class="optional-tag">(Pilihan Cetakan)</span></label>
              <input type="text" id="kpNoKad" placeholder="Contoh: JKWPKL/ITM-001/1" oninput="renderKadPetakDariCache()">
            </div>
            <div>
              <label for="kpRujKawalan">Ruj. Kawalan Stok <span class="optional-tag">(Pilihan Cetakan)</span></label>
              <input type="text" id="kpRujKawalan" placeholder="Contoh: KKM/JKWPKL/HIV/01" oninput="renderKadPetakDariCache()">
            </div>
            <div>
              <label for="kpKumpulan">Kumpulan Stok <span class="optional-tag">(Pilihan Cetakan)</span></label>
              <input type="text" id="kpKumpulan" value="Non-Drug (HIV/STI/Hep C)" oninput="renderKadPetakDariCache()">
            </div>
            <div>
              <label for="kpLokasi">Lokasi Stok <span class="optional-tag">(Pilihan Cetakan)</span></label>
              <input type="text" id="kpLokasi" placeholder="Contoh: Stor Non Drug KKT" oninput="renderKadPetakDariCache()">
            </div>
          </div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
            <button type="button" class="btn btn-primary" id="btnJanaKadPetak" onclick="muatKadPetak()">
              <i class="fa-solid fa-magnifying-glass"></i> Jana Kad Petak
            </button>
            <button type="button" class="btn btn-in" id="btnCetakKadPetak" onclick="cetakKadPetak()">
              <i class="fa-solid fa-print"></i> Cetak / Simpan PDF (A4)
            </button>
          </div>
          <div id="kpSourceNote" class="info-hint hidden" style="margin-top:12px;"></div>
        </div>

        <div id="kadPetakPreviewArea">
          <div class="card kp-empty-card" style="text-align:center; color:#64748b; padding:34px 20px;">
            <i class="fa-solid fa-file-invoice" style="font-size:2rem; color:#94a3b8; margin-bottom:10px; display:block;"></i>
            Pilih <strong>Stor / Fasiliti</strong> dan <strong>Item</strong> di atas, kemudian klik <strong>Jana Kad Petak</strong> untuk memaparkan borang rasmi <strong>KEW.PS-4</strong>.
          </div>
        </div>
      </div>
    </div>
  </div>

  <div id="changePassModal" class="confirm-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="changePassTitle">
    <div class="confirm-box">
      <h3 class="confirm-title" id="changePassTitle"><i class="fa-solid fa-key" style="color:var(--primary-light);"></i> Tukar Kata Laluan</h3>
      <p class="confirm-text" style="margin-bottom:14px;">Masukkan kata laluan semasa dan kata laluan baharu (minimum 8 aksara).</p>

      <label for="cpOldPass">Kata Laluan Semasa</label>
      <input type="password" id="cpOldPass" placeholder="Masukkan kata laluan semasa" autocomplete="current-password">

      <label for="cpNewPass">Kata Laluan Baharu (min. 8 aksara)</label>
      <input type="password" id="cpNewPass" minlength="8" placeholder="Sekurang-kurangnya 8 aksara" autocomplete="new-password" oninput="semakPadananTukarPass()">

      <label for="cpNewPassConfirm">Sahkan Kata Laluan Baharu</label>
      <input type="password" id="cpNewPassConfirm" minlength="8" placeholder="Taip semula kata laluan baharu" autocomplete="new-password" oninput="semakPadananTukarPass()" onkeydown="if(event.key==='Enter') handleChangePassword()">
      <div id="cpPassMatchHint" class="pass-match-hint hidden"></div>

      <div class="confirm-actions" style="margin-top:16px;">
        <button type="button" class="btn btn-neutral btn-sm" onclick="tutupModalTukarPass()">Batal</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnSimpanPass" onclick="handleChangePassword()">
          <i class="fa-solid fa-floppy-disk"></i> Simpan Kata Laluan
        </button>
      </div>
    </div>
  </div>

  <div id="confirmModal" class="confirm-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">
    <div class="confirm-box">
      <h3 class="confirm-title" id="confirmTitle">Pengesahan Tindakan</h3>
      <p class="confirm-text" id="confirmText"></p>
      <div class="confirm-actions">
        <button type="button" class="btn btn-neutral btn-sm" id="confirmCancelBtn">Batal</button>
        <button type="button" class="btn btn-primary btn-sm" id="confirmOkBtn">Sahkan</button>
      </div>
    </div>
  </div>

  <footer>
    <div class="footer-card">
      <p class="footer-unit">UNIT HIV/STI/HEPC JKWPKL &amp; PUTRAJAYA</p>
      <p class="footer-copy">&copy; 2025 - 2026 JKWPKL. Semua Hak Cipta Terpelihara.</p>
      <p class="footer-warn">UNTUK KEGUNAAN DALAMAN JABATAN SAHAJA.</p>
    </div>
  </footer>
`;

let currentUser = null;
let senaraiStorCache = [];
let bakiStorPKDMapCache = null;
let pkdDataCache = null;
let superStokFasilitiCache = [];
let batchDataCache = null;
let senaraiFasilitiCache = [];
let senaraiStorKadPetakCache = [];
let kadPetakDataCache = null;
let memorySessionFallback = null;
let deferredPwaPrompt = null;

function ambilSesiSelamat() {
  try { return sessionStorage.getItem('stor_jkwpkl_v3_user'); }
  catch (e) { return memorySessionFallback; }
}

function simpanSesiSelamat(valStr) {
  memorySessionFallback = valStr;
  try { sessionStorage.setItem('stor_jkwpkl_v3_user', valStr); } catch (e) {}
}

function padamSesiSelamat() {
  memorySessionFallback = null;
  try { sessionStorage.removeItem('stor_jkwpkl_v3_user'); } catch (e) {}
}

function showConfirmModal(title, text, okBtnClass) {
  return new Promise(resolve => {
    const modal = document.getElementById('confirmModal');
    const box = modal.querySelector('.confirm-box');
    const titleEl = document.getElementById('confirmTitle');
    const textEl = document.getElementById('confirmText');
    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');

    box.className = 'confirm-box';
    titleEl.textContent = title;
    textEl.textContent = text;
    cancelBtn.classList.remove('hidden');
    okBtn.textContent = 'Sahkan';
    okBtn.className = 'btn btn-sm ' + (okBtnClass || 'btn-primary');

    const cleanup = (result) => {
      modal.classList.add('hidden');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
      resolve(result);
    };

    okBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
    modal.onclick = (e) => { if (e.target === modal) cleanup(false); };
    modal.classList.remove('hidden');
  });
}

function showNoticeModal(title, text, isOk = true) {
  return new Promise(resolve => {
    const modal = document.getElementById('confirmModal');
    const box = modal.querySelector('.confirm-box');
    const titleEl = document.getElementById('confirmTitle');
    const textEl = document.getElementById('confirmText');
    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');

    box.className = 'confirm-box ' + (isOk ? 'notice-ok' : 'notice-err');
    const iconHtml = isOk
      ? '<i class="fa-solid fa-circle-check" style="color:var(--success); font-size:1.25rem;"></i>'
      : '<i class="fa-solid fa-triangle-exclamation" style="color:var(--danger); font-size:1.25rem;"></i>';
    titleEl.innerHTML = iconHtml + ' <span>' + escapeHtml(title) + '</span>';
    textEl.textContent = text;
    textEl.style.whiteSpace = 'pre-line';
    cancelBtn.classList.add('hidden');
    okBtn.textContent = 'Faham / OK';
    okBtn.className = 'btn btn-sm ' + (isOk ? 'btn-in' : 'btn-out');

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        cleanup();
      }
    };

    const cleanup = () => {
      modal.classList.add('hidden');
      cancelBtn.classList.remove('hidden');
      okBtn.textContent = 'Sahkan';
      box.className = 'confirm-box';
      textEl.style.whiteSpace = '';
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
      document.removeEventListener('keydown', onKeyDown);
      resolve(true);
    };

    okBtn.onclick = cleanup;
    modal.onclick = (e) => { if (e.target === modal) cleanup(); };
    document.addEventListener('keydown', onKeyDown);
    modal.classList.remove('hidden');
    setTimeout(() => okBtn.focus(), 20);
  });
}

function notifyAction(msgElId, okTitle, errTitle, resOrMsg, isOkOverride) {
  const hasObj = resOrMsg && typeof resOrMsg === 'object';
  const ok = isOkOverride !== undefined ? Boolean(isOkOverride) : Boolean(hasObj && resOrMsg.success);
  const fallback = ok ? 'Tindakan berjaya disimpan.' : 'Tindakan gagal atau tiada respons sah daripada pelayan. Sila cuba lagi.';
  const msg = hasObj
    ? (resOrMsg.message || fallback)
    : (resOrMsg ? String(resOrMsg) : fallback);
  showMsg(msgElId, msg, ok);
  return showNoticeModal(ok ? okTitle : errTitle, msg, ok);
}

function daftarkanDelegasiJadual() {
  const handlePendingClick = (e) => {
    const btn = e.target.closest('button[data-action="proses-mohon"]');
    if (!btn) return;
    prosesMohon(
      btn.getAttribute('data-reqid'),
      btn.getAttribute('data-tindakan'),
      Number(btn.getAttribute('data-qtyasal')),
      btn
    );
  };

  const tblPKD = document.getElementById('tablePKDPending');
  const tblAdmin = document.getElementById('tableAdminPending');
  if (tblPKD) tblPKD.addEventListener('click', handlePendingClick);
  if (tblAdmin) tblAdmin.addEventListener('click', handlePendingClick);

  const tblUsers = document.getElementById('tablePendingUsers');
  if (tblUsers) {
    tblUsers.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action="proses-akaun"]');
      if (!btn) return;
      prosesAkaun(btn.getAttribute('data-uid'), btn.getAttribute('data-tindakan'), btn);
    });
  }

  const tblBatch = document.getElementById('tableBatchStok');
  if (tblBatch) {
    tblBatch.addEventListener('click', (e) => {
      const editBtn = e.target.closest('button[data-action="edit-batch"]');
      if (editBtn) {
        editBatch(
          editBtn.getAttribute('data-stor'),
          editBtn.getAttribute('data-kod'),
          editBtn.getAttribute('data-batch'),
          editBtn.getAttribute('data-exp'),
          editBtn.getAttribute('data-qty')
        );
        return;
      }
      const delBtn = e.target.closest('button[data-action="padam-batch"]');
      if (delBtn) {
        padamBatch(
          delBtn.getAttribute('data-stor'),
          delBtn.getAttribute('data-kod'),
          delBtn.getAttribute('data-batch'),
          delBtn
        );
      }
    });
  }
}

function kemaskiniInfoLevelDaftar() {
  const kod = document.getElementById('regFasiliti').value;
  const box = document.getElementById('regLevelPreview');
  if (!kod) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  if (kod === '0') {
    box.innerHTML = '<strong>Tahap Akses: LEVEL 1 (SuperAdmin JKWPKL)</strong> — Akses penuh semua stor &amp; kelulusan Stor Utama.';
  } else if (['PKTT', 'PKK', 'PKLP', 'PKC', 'PKPJ'].includes(kod)) {
    box.innerHTML = '<strong>Tahap Akses: LEVEL 2 (Admin PKD)</strong> — Luluskan permohonan stok klinik seliaan, pantau klinik &amp; mohon stok dari Stor Utama JKWPKL.';
  } else if (['1', '2'].includes(kod)) {
    box.innerHTML = '<strong>Tahap Akses: LEVEL 3 (Hospital)</strong> — Mohon stok dari Stor Utama JKWPKL &amp; declare baki stor hospital.';
  } else {
    box.innerHTML = '<strong>Tahap Akses: LEVEL 3 (Klinik Kesihatan)</strong> — Boleh mohon stok daripada Stor PKD atau Stor Utama JKWPKL &amp; declare baki stor klinik.';
  }
}

async function runBackend(actionName, payloadObj, callback, onErrorCallback) {
  const targetMsgId = currentUser ? 'appMsg' : 'authMsg';

  if (typeof google !== 'undefined' && google.script && google.script.run) {
    const runner = google.script.run
      .withSuccessHandler(callback)
      .withFailureHandler(err => {
        if (onErrorCallback) onErrorCallback();
        const msg = err && err.message ? err.message : String(err);
        if (msg.toLowerCase().includes('tamat tempoh') || msg.toLowerCase().includes('tidak sah')) {
          handleSessionExpired(msg);
        } else {
          showMsg(targetMsgId, 'Ralat Sistem: ' + msg, false);
          if (actionName !== 'logoutUser') {
            showNoticeModal('Ralat Sistem', msg, false);
          }
        }
      });

    if (actionName === 'registerUser') runner.registerUser(payloadObj.data);
    else if (actionName === 'loginUser') runner.loginUser(payloadObj.userId, payloadObj.password);
    else if (actionName === 'logoutUser') runner.logoutUser(payloadObj.user);
    else if (actionName === 'getDashboardData') runner.getDashboardData(payloadObj.user);
    else if (actionName === 'submitPermohonan') runner.submitPermohonan(payloadObj.user, payloadObj.kodItem, payloadObj.kuantiti, payloadObj.kodSasaran);
    else if (actionName === 'declareStokFasiliti') runner.declareStokFasiliti(payloadObj.user, payloadObj.kodItem, payloadObj.bakiBaharu, payloadObj.noBatch, payloadObj.tarikhLuput);
    else if (actionName === 'simpanBatchStok') runner.simpanBatchStok(payloadObj.user, payloadObj.dataBatch);
    else if (actionName === 'padamBatchStok') runner.padamBatchStok(payloadObj.user, payloadObj.kodFasilitiTarget, payloadObj.kodItem, payloadObj.noBatch);
    else if (actionName === 'prosesPermohonanAdmin') runner.prosesPermohonanAdmin(payloadObj.adminUser, payloadObj.idMohon, payloadObj.tindakan, payloadObj.kuantitiLulusInput);
    else if (actionName === 'tambahStokStorUtama') runner.tambahStokStorUtama(payloadObj.adminUser, payloadObj.dataItem);
    else if (actionName === 'prosesAkaunPengguna') runner.prosesAkaunPengguna(payloadObj.adminUser, payloadObj.targetUserId, payloadObj.tindakan);
    else if (actionName === 'forgotPassword') runner.forgotPassword(payloadObj.identifier);
    else if (actionName === 'changePassword') runner.changePassword(payloadObj.user, payloadObj.currentPassword, payloadObj.newPassword);
    else if (actionName === 'getKadPetakData') runner.getKadPetakData(payloadObj.user, payloadObj.filter);
    return;
  }

  const cleanUrl = GAS_WEB_APP_URL.replace(/\/a\/macros\/[^/]+\/s\//, '/macros/s/');

  try {
    const response = await fetch(cleanUrl, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action: actionName }, payloadObj))
    });

    const rawText = await response.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (parseErr) {
      throw new Error('Pelayan memulangkan halaman HTML. Pastikan fungsi doPost(e) terkini telah di-deploy sebagai "New version" dengan akses "Anyone".');
    }

    if (data && data.sessionExpired) {
      if (onErrorCallback) onErrorCallback();
      handleSessionExpired(data.message);
      return;
    }

    callback(data);
  } catch (err) {
    if (onErrorCallback) onErrorCallback();
    showMsg(targetMsgId, err.message, false);
    if (actionName !== 'logoutUser') {
      showNoticeModal('Ralat Sambungan Pelayan', err.message, false);
    }
  }
}

function handleSessionExpired(message) {
  const msg = message || 'Sesi anda telah tamat tempoh (6 jam). Sila log masuk semula.';
  logout(true);
  showMsg('authMsg', msg, false);
  showNoticeModal('Sesi Tamat Tempoh', msg, false);
}

function escapeHtml(str) {
  return String(str === null || str === undefined ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showMsg(elId, text, isOk) {
  const el = document.getElementById(elId);
  if (!el) return;
  const icon = isOk ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-triangle-exclamation"></i>';
  el.innerHTML = icon + ' <span>' + escapeHtml(text) + '</span>';
  el.className = 'msg ' + (isOk ? 'ok' : 'err');
  el.classList.remove('hidden');
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => el.classList.add('hidden'), 10000);
}

function formatBadge(status) {
  if (status === 'Diluluskan' || status === 'Aktif') return `<span class="badge approved"><i class="fa-solid fa-check"></i> ${escapeHtml(status)}</span>`;
  if (status === 'Diluluskan (Separa)') return `<span class="badge partial"><i class="fa-solid fa-circle-half-stroke"></i> Diluluskan (Separa)</span>`;
  if (status === 'Ditolak') return `<span class="badge rejected"><i class="fa-solid fa-xmark"></i> Ditolak</span>`;
  return `<span class="badge pending"><i class="fa-regular fa-clock"></i> ${escapeHtml(status)}</span>`;
}

function formatSasaranBadge(kodSasaran, namaSasaran) {
  if (!kodSasaran || kodSasaran === 'STOR_UTAMA') {
    return `<span class="badge lvl1"><i class="fa-solid fa-warehouse"></i> Stor Utama JKWPKL</span>`;
  }
  return `<span class="badge lvl2"><i class="fa-solid fa-building-shield"></i> ${escapeHtml(namaSasaran || kodSasaran)}</span>`;
}

function formatRoleBadge(role) {
  if (role === 'SuperAdmin') return `<span class="badge lvl1">Level 1 • SuperAdmin</span>`;
  if (role === 'AdminPKD') return `<span class="badge lvl2">Level 2 • Admin PKD</span>`;
  return `<span class="badge lvl3">Level 3 • Fasiliti</span>`;
}

function formatExpiryBadge(statusLuput, bakiHari, kuantiti) {
  if (kuantiti !== undefined && Number(kuantiti) <= 0) return `<span class="badge exp-none"><i class="fa-regular fa-circle"></i> Habis (0)</span>`;
  if (statusLuput === 'Luput') {
    const teksHari = bakiHari !== null && bakiHari !== undefined ? ` (${Math.abs(bakiHari)} hari lepas)` : '';
    return `<span class="badge exp-expired"><i class="fa-solid fa-skull-crossbones"></i> Luput${teksHari}</span>`;
  }
  if (statusLuput === 'Kritikal') return `<span class="badge exp-critical"><i class="fa-solid fa-triangle-exclamation"></i> Kritikal (${bakiHari} hari)</span>`;
  if (statusLuput === 'Hampir Luput') return `<span class="badge exp-soon"><i class="fa-regular fa-clock"></i> Hampir Luput (${bakiHari} hari)</span>`;
  if (statusLuput === 'Selamat') return `<span class="badge exp-ok"><i class="fa-solid fa-shield-halved"></i> Selamat (${bakiHari} hari)</span>`;
  return `<span class="badge exp-none">Tiada Tarikh</span>`;
}

function formatNearestExpiryCell(near) {
  if (!near || !near.tarikhLuputPaparan) return '<span style="color:#94a3b8; font-size:0.78rem;">-</span>';
  let cls = 'exp-ok';
  let icon = 'fa-regular fa-calendar-check';
  if (near.statusLuput === 'Luput') { cls = 'exp-expired'; icon = 'fa-solid fa-triangle-exclamation'; }
  else if (near.statusLuput === 'Kritikal') { cls = 'exp-critical'; icon = 'fa-solid fa-triangle-exclamation'; }
  else if (near.statusLuput === 'Hampir Luput') { cls = 'exp-soon'; icon = 'fa-regular fa-clock'; }
  return `<span class="badge ${cls}"><i class="${icon}"></i> ${escapeHtml(near.tarikhLuputPaparan)}</span>` +
    `<div style="font-size:0.68rem;color:#64748b;margin-top:2px;">Batch: ${escapeHtml(near.noBatch)}</div>`;
}

function toggleAuth(mode, keepMsg = false) {
  if (!keepMsg) document.getElementById('authMsg').classList.add('hidden');
  let view = 'login';
  if (mode === true || mode === 'register') view = 'register';
  else if (mode === 'forgot') view = 'forgot';

  document.getElementById('loginForm').classList.toggle('hidden', view !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', view !== 'register');
  const forgotEl = document.getElementById('forgotForm');
  if (forgotEl) forgotEl.classList.toggle('hidden', view !== 'forgot');
}

function semakPadananKataLaluan() {
  const passEl = document.getElementById('regPass');
  const confirmEl = document.getElementById('regPassConfirm');
  const hintEl = document.getElementById('regPassMatchHint');
  if (!passEl || !confirmEl || !hintEl) return true;

  const pass = passEl.value;
  const confirm = confirmEl.value;

  if (!confirm) {
    hintEl.className = 'pass-match-hint hidden';
    hintEl.innerHTML = '';
    confirmEl.classList.remove('input-err', 'input-ok');
    return true;
  }

  if (pass === confirm) {
    hintEl.className = 'pass-match-hint ok';
    hintEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>Kata laluan sepadan.</span>';
    confirmEl.classList.remove('input-err');
    confirmEl.classList.add('input-ok');
    return true;
  }
  hintEl.className = 'pass-match-hint err';
  hintEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <span>Amaran: Kata laluan tidak sepadan dengan kotak pertama.</span>';
  confirmEl.classList.remove('input-ok');
  confirmEl.classList.add('input-err');
  return false;
}

async function handleRegister() {
  const passConfirmEl = document.getElementById('regPassConfirm');
  const passConfirm = passConfirmEl ? passConfirmEl.value : '';
  const data = {
    kodFasiliti: document.getElementById('regFasiliti').value,
    nama: document.getElementById('regNama').value.trim(),
    emel: document.getElementById('regEmel').value.trim(),
    userId: document.getElementById('regId').value.trim().toLowerCase(),
    password: document.getElementById('regPass').value
  };

  if (!data.kodFasiliti || !data.nama || !data.emel || !data.userId || !data.password || !passConfirm) {
    return notifyAction('authMsg', '', 'Maklumat Tidak Lengkap', 'Sila pilih fasiliti dan lengkapkan semua maklumat pendaftaran termasuk pengesahan kata laluan.', false);
  }
  if (!/^[a-z0-9._-]{3,40}$/.test(data.userId)) {
    return notifyAction('authMsg', '', 'ID Pengguna Tidak Sah', 'ID Pengguna mesti 3–40 aksara (huruf, nombor, titik, sengkang atau garis bawah sahaja).', false);
  }
  if (data.password.length < 8) {
    return notifyAction('authMsg', '', 'Kata Laluan Terlalu Pendek', 'Kata laluan mesti sekurang-kurangnya 8 aksara.', false);
  }
  if (data.password !== passConfirm) {
    semakPadananKataLaluan();
    const warnMsg = 'Kata laluan di kotak kedua tidak sama dengan kata laluan di kotak pertama. Sila semak dan taip semula sebelum menghantar permohonan.';
    showMsg('authMsg', warnMsg, false);
    await showNoticeModal('Amaran: Kata Laluan Tidak Sepadan', warnMsg, false);
    if (passConfirmEl) passConfirmEl.focus();
    return;
  }

  const btn = document.getElementById('btnReg');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghantar Permohonan...';

  runBackend('registerUser', { data }, async res => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Hantar Permohonan Akaun';
    const ok = !!(res && res.success);
    const msg = (res && res.message)
      ? res.message
      : (ok ? 'Permohonan akaun berjaya dihantar! Menunggu kelulusan SuperAdmin (JKWPKL).' : 'Pendaftaran gagal atau tiada respons sah daripada pelayan. Sila cuba lagi.');

    showMsg('authMsg', msg, ok);
    if (ok) {
      document.getElementById('regFasiliti').value = '';
      document.getElementById('regNama').value = '';
      document.getElementById('regEmel').value = '';
      document.getElementById('regId').value = '';
      document.getElementById('regPass').value = '';
      if (passConfirmEl) passConfirmEl.value = '';
      semakPadananKataLaluan();
      document.getElementById('regLevelPreview').classList.add('hidden');
      toggleAuth(false, true);
      await showNoticeModal('Permohonan Akaun Berjaya Dihantar', msg, true);
    } else {
      await showNoticeModal('Pendaftaran Akaun Gagal', msg, false);
    }
  }, () => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Hantar Permohonan Akaun';
  });
}

function handleLogin() {
  const userId = document.getElementById('loginId').value.trim();
  const password = document.getElementById('loginPass').value;
  if (!userId || !password) {
    return notifyAction('authMsg', '', 'Maklumat Tidak Lengkap', 'Sila masukkan ID Pengguna dan Kata Laluan.', false);
  }

  const btn = document.getElementById('btnLogin');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengesahkan...';

  runBackend('loginUser', { userId, password }, res => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Log Masuk';
    if (!res || !res.success) {
      return notifyAction('authMsg', '', 'Log Masuk Gagal', res, false);
    }
    currentUser = res.user;
    simpanSesiSelamat(JSON.stringify(currentUser));
    paparDashboardPengguna();
    if (currentUser.mustChangePassword) {
      showNoticeModal(
        'Tukar Kata Laluan Sementara',
        'Anda sedang log masuk menggunakan kata laluan sementara. Sila tetapkan kata laluan baharu anda sekarang demi keselamatan akaun.',
        true
      ).then(() => bukaModalTukarPass());
    }
  }, () => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Log Masuk';
  });
}

async function handleForgotPassword() {
  const inputEl = document.getElementById('forgotIdentifier');
  const identifier = inputEl ? inputEl.value.trim() : '';
  if (!identifier) {
    await notifyAction('authMsg', '', 'Maklumat Tidak Lengkap', 'Sila masukkan ID Pengguna atau alamat e-mel yang didaftarkan.', false);
    if (inputEl) inputEl.focus();
    return;
  }

  const btn = document.getElementById('btnForgot');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghantar...';

  runBackend('forgotPassword', { identifier }, async res => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Hantar Kata Laluan Sementara';
    if (res && res.success) {
      if (inputEl) inputEl.value = '';
      toggleAuth(false, true);
    }
    await notifyAction('authMsg', 'Permintaan Set Semula Diproses', 'Gagal Menetapkan Semula Kata Laluan', res);
  }, () => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Hantar Kata Laluan Sementara';
  });
}

function semakPadananTukarPass() {
  const passEl = document.getElementById('cpNewPass');
  const confirmEl = document.getElementById('cpNewPassConfirm');
  const hintEl = document.getElementById('cpPassMatchHint');
  if (!passEl || !confirmEl || !hintEl) return true;

  const pass = passEl.value;
  const confirm = confirmEl.value;
  if (!confirm) {
    hintEl.className = 'pass-match-hint hidden';
    hintEl.innerHTML = '';
    confirmEl.classList.remove('input-err', 'input-ok');
    return true;
  }
  if (pass === confirm) {
    hintEl.className = 'pass-match-hint ok';
    hintEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>Kata laluan baharu sepadan.</span>';
    confirmEl.classList.remove('input-err');
    confirmEl.classList.add('input-ok');
    return true;
  }
  hintEl.className = 'pass-match-hint err';
  hintEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <span>Amaran: Kata laluan baharu tidak sepadan.</span>';
  confirmEl.classList.remove('input-ok');
  confirmEl.classList.add('input-err');
  return false;
}

function bukaModalTukarPass() {
  const modal = document.getElementById('changePassModal');
  if (!modal) return;
  document.getElementById('cpOldPass').value = '';
  document.getElementById('cpNewPass').value = '';
  document.getElementById('cpNewPassConfirm').value = '';
  semakPadananTukarPass();
  modal.onclick = (e) => { if (e.target === modal) tutupModalTukarPass(); };
  modal.classList.remove('hidden');
  setTimeout(() => document.getElementById('cpOldPass').focus(), 20);
}

function tutupModalTukarPass() {
  const modal = document.getElementById('changePassModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.onclick = null;
}

async function handleChangePassword() {
  const oldEl = document.getElementById('cpOldPass');
  const newEl = document.getElementById('cpNewPass');
  const confirmEl = document.getElementById('cpNewPassConfirm');

  const currentPassword = oldEl.value;
  const newPassword = newEl.value;
  const confirmPassword = confirmEl.value;

  if (!currentPassword) {
    await showNoticeModal('Maklumat Tidak Lengkap', 'Sila masukkan kata laluan semasa anda.', false);
    oldEl.focus();
    return;
  }
  if (newPassword.length < 8) {
    await showNoticeModal('Kata Laluan Terlalu Pendek', 'Kata laluan baharu mesti sekurang-kurangnya 8 aksara.', false);
    newEl.focus();
    return;
  }
  if (newPassword !== confirmPassword) {
    semakPadananTukarPass();
    await showNoticeModal('Amaran: Kata Laluan Tidak Sepadan', 'Kata laluan baharu pada kotak kedua tidak sama dengan kotak pertama.', false);
    confirmEl.focus();
    return;
  }
  if (newPassword === currentPassword) {
    await showNoticeModal('Kata Laluan Sama', 'Kata laluan baharu mestilah berbeza daripada kata laluan semasa.', false);
    newEl.focus();
    return;
  }

  const btn = document.getElementById('btnSimpanPass');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menyimpan...';

  runBackend('changePassword', { user: currentUser, currentPassword, newPassword }, async res => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Simpan Kata Laluan';
    if (res && res.success) {
      if (res.token && currentUser) {
        currentUser.token = res.token;
        currentUser.mustChangePassword = false;
        simpanSesiSelamat(JSON.stringify(currentUser));
      }
      tutupModalTukarPass();
      await notifyAction('appMsg', 'Kata Laluan Berjaya Ditukar', 'Gagal Menukar Kata Laluan', res);
    } else {
      await showNoticeModal('Gagal Menukar Kata Laluan', (res && res.message) ? res.message : 'Sila semak kata laluan semasa anda.', false);
    }
  }, () => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Simpan Kata Laluan';
  });
}

function paparDashboardPengguna() {
  document.getElementById('userDisplay').textContent = currentUser.nama + ' (' + currentUser.userId + ')';
  document.getElementById('fasilitiDisplay').textContent = currentUser.fasiliti + ' • ' + currentUser.daerah;
  document.getElementById('pillFasiliti').innerHTML = '<i class="fa-solid fa-hospital"></i> ' + escapeHtml(currentUser.fasiliti);

  const pillLvl = document.getElementById('pillLevel');
  pillLvl.classList.remove('hidden', 'level-1', 'level-2', 'level-3');

  const isSuper = currentUser.role === 'SuperAdmin';
  const isPKD = currentUser.role === 'AdminPKD';

  if (isSuper) {
    pillLvl.classList.add('level-1');
    pillLvl.innerHTML = '<i class="fa-solid fa-crown"></i> Level 1: SuperAdmin';
  } else if (isPKD) {
    pillLvl.classList.add('level-2');
    pillLvl.innerHTML = '<i class="fa-solid fa-building-shield"></i> Level 2: Admin PKD';
  } else {
    pillLvl.classList.add('level-3');
    pillLvl.innerHTML = '<i class="fa-solid fa-user-doctor"></i> Level 3: Fasiliti';
  }

  document.getElementById('btnTabMohon').classList.toggle('hidden', isSuper);
  document.getElementById('btnTabDeclare').classList.toggle('hidden', isSuper);
  document.getElementById('btnTabPKD').classList.toggle('hidden', !isPKD);
  document.getElementById('btnTabSuperStok').classList.toggle('hidden', !isSuper);
  document.getElementById('btnTabSuperSemuaStor').classList.toggle('hidden', !isSuper);
  document.getElementById('btnTabSuperUsers').classList.toggle('hidden', !isSuper);

  document.getElementById('authSection').classList.add('hidden');
  document.getElementById('appSection').classList.remove('hidden');

  if (isSuper) switchTab('tabSuperStok', document.getElementById('btnTabSuperStok'));
  else if (isPKD) switchTab('tabPKD', document.getElementById('btnTabPKD'));
  else switchTab('tabStor', document.getElementById('btnTabStor'));

  muatData();
}

function sediakanPilihanSasaranMohon() {
  const selSasaran = document.getElementById('mohonSasaran');
  const hintBox = document.getElementById('mohonSasaranHint');
  const nilaiSemasa = selSasaran.value;
  selSasaran.innerHTML = '';

  if (currentUser.role === 'AdminPKD') {
    selSasaran.innerHTML = '<option value="STOR_UTAMA">Stor Utama JKWPKL (Ibu Pejabat)</option>';
    hintBox.innerHTML = '<i class="fa-solid fa-circle-info"></i> Pejabat Kesihatan Daerah (PKD) hanya dibenarkan memohon bekalan daripada <strong>Stor Utama JKWPKL</strong>.';
  } else if (currentUser.pkdCode) {
    const labelPKD = currentUser.pkdNama || ('Stor PKD (' + currentUser.pkdCode + ')');
    selSasaran.innerHTML = `
      <option value="${escapeHtml(currentUser.pkdCode)}">${escapeHtml(labelPKD)} — [Mohon daripada PKD]</option>
      <option value="STOR_UTAMA">Stor Utama JKWPKL — [Mohon daripada Ibu Pejabat]</option>
    `;
    if (nilaiSemasa === 'STOR_UTAMA' || nilaiSemasa === currentUser.pkdCode) selSasaran.value = nilaiSemasa;
    hintBox.innerHTML = '<i class="fa-solid fa-circle-info"></i> Klinik boleh memilih untuk memohon stok daripada <strong>Stor PKD Seliaan</strong> atau terus daripada <strong>Stor Utama JKWPKL</strong>.';
  } else {
    selSasaran.innerHTML = '<option value="STOR_UTAMA">Stor Utama JKWPKL (Ibu Pejabat)</option>';
    hintBox.innerHTML = '<i class="fa-solid fa-circle-info"></i> Hospital memohon bekalan terus daripada <strong>Stor Utama JKWPKL</strong>.';
  }
  kemaskiniDropdownItemMohon();
}

function kemaskiniDropdownItemMohon() {
  const selSasaran = document.getElementById('mohonSasaran');
  const selMohon = document.getElementById('mohonItem');
  const sasaran = selSasaran.value || 'STOR_UTAMA';
  const itemSemasa = selMohon.value;

  selMohon.innerHTML = senaraiStorCache.map(item => {
    let bakiPaparan = Number(item.baki);
    let labelBaki = 'Baki Stor Utama';
    if (sasaran !== 'STOR_UTAMA') {
      bakiPaparan = (bakiStorPKDMapCache && bakiStorPKDMapCache[item.kod] !== undefined) ? Number(bakiStorPKDMapCache[item.kod]) : 0;
      labelBaki = 'Baki Stor PKD';
    }
    return `<option value="${escapeHtml(item.kod)}">${escapeHtml(item.kod)} - ${escapeHtml(item.nama)} (${labelBaki}: ${bakiPaparan} ${escapeHtml(item.unit)})</option>`;
  }).join('');

  if (itemSemasa) selMohon.value = itemSemasa;
}

function logout(skipServerCall) {
  const oldUser = currentUser;
  if (!skipServerCall && oldUser && oldUser.token) {
    runBackend('logoutUser', { user: oldUser }, () => {}, () => {});
  }
  currentUser = null;
  padamSesiSelamat();
  tutupModalTukarPass();
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    try {
      navigator.serviceWorker.controller.postMessage({ type: 'CLEAR_CACHE' });
    } catch (e) {}
  }
  document.getElementById('loginPass').value = '';
  document.getElementById('pillFasiliti').innerHTML = '<i class="fa-solid fa-hospital"></i> JKWPKL &amp; Putrajaya';
  document.getElementById('pillLevel').classList.add('hidden');
  document.getElementById('appSection').classList.add('hidden');
  document.getElementById('authSection').classList.remove('hidden');
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(tabId).classList.remove('hidden');
  btn.classList.add('active');
}

function renderJadualStor(items) {
  const adaKolumPKD = Boolean(bakiStorPKDMapCache !== null && (currentUser.role === 'AdminPKD' || currentUser.pkdCode));
  const thPKD = document.getElementById('thBakiPKD');
  thPKD.classList.toggle('hidden', !adaKolumPKD);

  if (adaKolumPKD) {
    thPKD.textContent = currentUser.role === 'AdminPKD'
      ? 'Baki Stor PKD Anda (' + currentUser.kodFasiliti + ')'
      : 'Baki Stor PKD (' + currentUser.pkdCode + ')';
  }

  const colSpanCount = adaKolumPKD ? 6 : 5;
  const tbodyStor = document.getElementById('tableStorUtama');

  if (!items.length) {
    tbodyStor.innerHTML = `<tr><td colspan="${colSpanCount}">Tiada item sepadan ditemui.</td></tr>`;
    return;
  }

  tbodyStor.innerHTML = items.map(item => {
    const warnaStok = item.baki > 0 ? 'color:var(--primary); font-weight:800;' : 'color:var(--danger); font-weight:700;';
    let kolumPKDHtml = '';
    if (adaKolumPKD) {
      const bakiPKD = (bakiStorPKDMapCache && bakiStorPKDMapCache[item.kod] !== undefined) ? Number(bakiStorPKDMapCache[item.kod]) : 0;
      const warnaPKD = bakiPKD > 0 ? 'color:#0369a1; font-weight:800;' : 'color:var(--danger); font-weight:700;';
      kolumPKDHtml = `<td class="num-col" style="${warnaPKD}">${bakiPKD}</td>`;
    }
    return `
      <tr>
        <td><strong>${escapeHtml(item.kod)}</strong></td>
        <td>${escapeHtml(item.nama)}</td>
        <td>${escapeHtml(item.unit)}</td>
        <td class="num-col" style="${warnaStok}">${Number(item.baki)}</td>
        <td>${formatNearestExpiryCell(item.luputTerdekat)}</td>
        ${kolumPKDHtml}
      </tr>`;
  }).join('');
}

function tapisJadualStor() {
  const q = document.getElementById('cariStorInput').value.toLowerCase();
  const tertapis = senaraiStorCache.filter(i =>
    String(i.kod).toLowerCase().includes(q) || String(i.nama).toLowerCase().includes(q)
  );
  renderJadualStor(tertapis);
}

function renderJadualPKD() {
  if (!pkdDataCache) return;
  const klinikFilter = document.getElementById('filterKlinikPKD').value;
  const q = document.getElementById('cariItemPKD').value.toLowerCase();

  const tertapis = pkdDataCache.stokKlinik.filter(f => {
    const sepadanKlinik = klinikFilter === 'ALL' || f.fasiliti === klinikFilter;
    const sepadanTeks = String(f.nama).toLowerCase().includes(q) || String(f.kod).toLowerCase().includes(q);
    return sepadanKlinik && sepadanTeks;
  });

  const tbody = document.getElementById('tablePKDStok');
  tbody.innerHTML = tertapis.length
    ? tertapis.map(f => `
        <tr>
          <td><strong>${escapeHtml(f.fasiliti)}</strong></td>
          <td>${escapeHtml(f.kod)}</td>
          <td>${escapeHtml(f.nama)}</td>
          <td class="num-col"><strong style="color:var(--primary);">${Number(f.baki)}</strong></td>
          <td>${formatNearestExpiryCell(f.luputTerdekat)}</td>
          <td>${escapeHtml(f.tarikh)}</td>
          <td>${escapeHtml(f.oleh)}</td>
        </tr>`).join('')
    : '<tr><td colspan="7">Tiada rekod baki stok ditemui bagi pilihan ini.</td></tr>';
}

function renderSemuaStorSuper() {
  const daerahVal = document.getElementById('filterDaerahSuper').value;
  const q = document.getElementById('cariSemuaStorSuper').value.toLowerCase();

  const tertapis = superStokFasilitiCache.filter(f => {
    const sepadanDaerah = daerahVal === 'ALL' || f.daerah === daerahVal;
    const sepadanTeks = String(f.fasiliti).toLowerCase().includes(q) ||
                        String(f.nama).toLowerCase().includes(q) ||
                        String(f.kod).toLowerCase().includes(q);
    return sepadanDaerah && sepadanTeks;
  });

  const tbody = document.getElementById('tableAdminFasiliti');
  tbody.innerHTML = tertapis.length
    ? tertapis.map(f => `
        <tr>
          <td><span class="badge lvl2">${escapeHtml(f.daerah)}</span></td>
          <td><strong>${escapeHtml(f.fasiliti)}</strong></td>
          <td>${escapeHtml(f.kod)}</td>
          <td>${escapeHtml(f.nama)}</td>
          <td class="num-col"><strong style="color:var(--primary);">${Number(f.baki)}</strong></td>
          <td>${formatNearestExpiryCell(f.luputTerdekat)}</td>
          <td>${escapeHtml(f.tarikh)}</td>
          <td>${escapeHtml(f.oleh)}</td>
        </tr>`).join('')
    : '<tr><td colspan="8">Tiada rekod pengisytiharan baki bagi tapisan ini.</td></tr>';
}

function sediakanDropdownBatch() {
  const selItem = document.getElementById('batchItem');
  const itemSemasa = selItem.value;
  selItem.innerHTML = senaraiStorCache.map(item =>
    `<option value="${escapeHtml(item.kod)}">${escapeHtml(item.kod)} - ${escapeHtml(item.nama)} (${escapeHtml(item.unit)})</option>`
  ).join('');
  if (itemSemasa) selItem.value = itemSemasa;

  const storWrap = document.getElementById('batchStorWrap');
  const selStor = document.getElementById('batchStor');
  const isSuper = currentUser && currentUser.role === 'SuperAdmin';
  storWrap.classList.toggle('hidden', !isSuper);
  if (isSuper) {
    const storSemasa = selStor.value;
    selStor.innerHTML = senaraiFasilitiCache.map(f =>
      `<option value="${escapeHtml(f.kod)}">${escapeHtml(f.nama)} (${escapeHtml(f.daerah)})</option>`
    ).join('');
    selStor.value = storSemasa || 'STOR_UTAMA';
  }

  const selFilterStor = document.getElementById('filterBatchStor');
  const prevFilter = selFilterStor.value;
  let optionsHtml = '';
  if (isSuper) {
    const allList = (batchDataCache && batchDataCache.semuaBatch) || [];
    const unikStor = [];
    const seen = {};
    allList.forEach(x => {
      if (!seen[x.kodFasiliti]) { seen[x.kodFasiliti] = true; unikStor.push({ kod: x.kodFasiliti, nama: x.fasiliti }); }
    });
    optionsHtml = '<option value="ALL">-- Semua Stor (JKWPKL &amp; 28 Fasiliti) --</option>' +
      unikStor.map(s => `<option value="${escapeHtml(s.kod)}">${escapeHtml(s.nama)}</option>`).join('');
  } else if (currentUser && currentUser.role === 'AdminPKD') {
    const pkdList = (batchDataCache && batchDataCache.batchPKD) || [];
    const unikStor = [];
    const seen = {};
    pkdList.forEach(x => {
      if (!seen[x.kodFasiliti]) { seen[x.kodFasiliti] = true; unikStor.push({ kod: x.kodFasiliti, nama: x.fasiliti }); }
    });
    optionsHtml = '<option value="ALL">-- Semua Stor Daerah Ini --</option>' +
      '<option value="STOR_UTAMA">Stor Utama JKWPKL (Rujukan)</option>' +
      unikStor.map(s => `<option value="${escapeHtml(s.kod)}">${escapeHtml(s.nama)}</option>`).join('');
  } else {
    optionsHtml = '<option value="SENDIRI">Stor Fasiliti Saya</option>' +
      '<option value="STOR_UTAMA">Stor Utama JKWPKL (Rujukan)</option>' +
      '<option value="ALL">Kedua-dua Stor</option>';
  }
  selFilterStor.innerHTML = optionsHtml;
  const validValues = Array.from(selFilterStor.options).map(o => o.value);
  selFilterStor.value = validValues.includes(prevFilter) ? prevFilter : ((isSuper || (currentUser && currentUser.role === 'AdminPKD')) ? 'ALL' : 'SENDIRI');
}

function renderJadualBatch() {
  if (!batchDataCache || !currentUser) return;
  const sum = batchDataCache.expirySummary || { luput: 0, kritikal: 0, hampirLuput: 0, selamat: 0 };
  document.getElementById('kpiLuput').textContent = sum.luput || 0;
  document.getElementById('kpiKritikal').textContent = sum.kritikal || 0;
  document.getElementById('kpiHampir').textContent = sum.hampirLuput || 0;
  document.getElementById('kpiSelamat').textContent = sum.selamat || 0;

  const urgentCount = (sum.luput || 0) + (sum.kritikal || 0);
  const badgeLuput = document.getElementById('badgeAlertLuput');
  badgeLuput.textContent = urgentCount;
  badgeLuput.classList.toggle('hidden', urgentCount === 0);

  const q = (document.getElementById('cariBatchInput').value || '').toLowerCase();
  const statusFilter = document.getElementById('filterBatchStatus').value || 'ALL';
  const storFilter = document.getElementById('filterBatchStor').value || 'ALL';

  const isSuper = currentUser.role === 'SuperAdmin';
  const isPKD = currentUser.role === 'AdminPKD';

  let sumber = [];
  if (isSuper) sumber = batchDataCache.semuaBatch || [];
  else if (isPKD) sumber = storFilter === 'STOR_UTAMA' ? (batchDataCache.batchStorUtama || []) : (batchDataCache.batchPKD || []);
  else if (storFilter === 'SENDIRI') sumber = batchDataCache.batchSendiri || [];
  else if (storFilter === 'STOR_UTAMA') sumber = batchDataCache.batchStorUtama || [];
  else sumber = (batchDataCache.batchSendiri || []).concat(batchDataCache.batchStorUtama || []);

  const tertapis = sumber.filter(x => {
    const matchStor = storFilter === 'ALL' || storFilter === 'SENDIRI' || x.kodFasiliti === storFilter;
    const matchText = !q ||
      String(x.kod).toLowerCase().includes(q) ||
      String(x.nama).toLowerCase().includes(q) ||
      String(x.noBatch).toLowerCase().includes(q) ||
      String(x.fasiliti).toLowerCase().includes(q);
    let matchStatus = true;
    if (statusFilter === 'AKTIF') matchStatus = Number(x.kuantiti) > 0;
    else if (statusFilter !== 'ALL') matchStatus = Number(x.kuantiti) > 0 && x.statusLuput === statusFilter;
    return matchStor && matchText && matchStatus;
  });

  const tbody = document.getElementById('tableBatchStok');
  if (!tertapis.length) {
    tbody.innerHTML = '<tr><td colspan="8">Tiada rekod batch &amp; tarikh luput sepadan ditemui.</td></tr>';
    return;
  }

  tbody.innerHTML = tertapis.map(b => {
    const bolehUbah = isSuper || b.kodFasiliti === currentUser.kodFasiliti;
    const safeStor = escapeHtml(b.kodFasiliti);
    const safeKod = escapeHtml(b.kod);
    const safeBatch = escapeHtml(b.noBatch);
    const safeExp = escapeHtml(b.tarikhLuput);
    const tindakanHtml = bolehUbah
      ? `<button type="button" class="btn btn-edit btn-sm"
            data-action="edit-batch" data-stor="${safeStor}" data-kod="${safeKod}" data-batch="${safeBatch}" data-exp="${safeExp}" data-qty="${Number(b.kuantiti)}"
            title="Kemas kini batch ini"><i class="fa-solid fa-pen"></i></button>
         <button type="button" class="btn btn-out btn-sm"
            data-action="padam-batch" data-stor="${safeStor}" data-kod="${safeKod}" data-batch="${safeBatch}"
            title="Padam rekod batch"><i class="fa-solid fa-trash"></i></button>`
      : '<span style="color:#94a3b8; font-size:0.74rem;">Lihat sahaja</span>';

    return `
      <tr>
        <td><strong>${escapeHtml(b.fasiliti)}</strong><br><span style="font-size:0.72rem;color:#64748b;">${escapeHtml(b.daerah)}</span></td>
        <td><strong>${safeKod}</strong> - ${escapeHtml(b.nama)}</td>
        <td><span class="badge batch-code">${safeBatch}</span></td>
        <td style="font-weight:700; white-space:nowrap;">${escapeHtml(b.tarikhLuputPaparan)}</td>
        <td class="num-col"><strong style="color:var(--primary);">${Number(b.kuantiti)}</strong></td>
        <td>${formatExpiryBadge(b.statusLuput, b.bakiHari, b.kuantiti)}</td>
        <td style="font-size:0.76rem; color:#475569;">${escapeHtml(b.oleh)}<br><span style="color:#94a3b8;">${escapeHtml(b.tarikh)}</span></td>
        <td style="white-space:nowrap;">${tindakanHtml}</td>
      </tr>`;
  }).join('');
}

function muatData() {
  if (!currentUser) return;
  const btnRef = document.getElementById('btnRefresh');
  btnRef.disabled = true;
  btnRef.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memuatkan...';

  runBackend('getDashboardData', { user: currentUser }, data => {
    btnRef.disabled = false;
    btnRef.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i> Segar Semula';

    if (!data || data.success === false) {
      const errMsg = (data && data.message) ? data.message : 'Gagal memuatkan data papan pemuka.';
      if (data && (data.sessionExpired || errMsg.toLowerCase().includes('tamat tempoh') || errMsg.toLowerCase().includes('tidak sah'))) {
        handleSessionExpired(errMsg);
      } else {
        showMsg('appMsg', errMsg, false);
      }
      return;
    }

    if (data.userInfo) {
      currentUser.pkdCode = data.userInfo.pkdCode || '';
      currentUser.pkdNama = data.userInfo.pkdNama || '';
      simpanSesiSelamat(JSON.stringify(currentUser));
    }

    senaraiStorCache = data.storUtama || [];
    bakiStorPKDMapCache = data.bakiStorPKDMap || null;
    batchDataCache = data.batchData || null;
    senaraiFasilitiCache = (data.superAdminData && data.superAdminData.senaraiFasiliti) || [];
    if (currentUser && currentUser.role === 'SuperAdmin') {
      senaraiStorKadPetakCache = senaraiFasilitiCache.slice();
    } else if (currentUser && currentUser.role === 'AdminPKD' && data.pkdData && Array.isArray(data.pkdData.senaraiFasiliti)) {
      senaraiStorKadPetakCache = data.pkdData.senaraiFasiliti.slice();
    } else if (currentUser) {
      senaraiStorKadPetakCache = [{ kod: currentUser.kodFasiliti, nama: currentUser.fasiliti, daerah: currentUser.daerah }];
    } else {
      senaraiStorKadPetakCache = [];
    }

    tapisJadualStor();
    sediakanPilihanSasaranMohon();
    sediakanDropdownBatch();
    sediakanDropdownKadPetak();
    renderJadualBatch();

    const selDeclare = document.getElementById('declareItem');
    const declareSemasa = selDeclare.value;
    selDeclare.innerHTML = senaraiStorCache.map(item =>
      `<option value="${escapeHtml(item.kod)}">${escapeHtml(item.kod)} - ${escapeHtml(item.nama)} (${escapeHtml(item.unit)})</option>`
    ).join('');
    if (declareSemasa) selDeclare.value = declareSemasa;

    const datalistKod = document.getElementById('senaraiKodItemList');
    if (datalistKod) {
      datalistKod.innerHTML = senaraiStorCache.map(item =>
        `<option value="${escapeHtml(item.kod)}">${escapeHtml(item.nama)} (${escapeHtml(item.unit)})</option>`
      ).join('');
    }

    const tbodyMohon = document.getElementById('tablePermohonan');
    const listMohon = data.permohonan || [];
    tbodyMohon.innerHTML = listMohon.length
      ? listMohon.map(m => `
          <tr>
            <td><strong>${escapeHtml(m.id)}</strong></td>
            <td>${escapeHtml(m.tarikh)}</td>
            <td>${formatSasaranBadge(m.kodSasaran, m.namaSasaran)}</td>
            <td>${escapeHtml(m.nama)}</td>
            <td class="num-col">${Number(m.kuantitiMohon)}</td>
            <td class="num-col"><strong>${escapeHtml(m.kuantitiLulus)}</strong></td>
            <td>${formatBadge(m.status)}</td>
            <td>${escapeHtml(m.diprosesOleh)}</td>
          </tr>`).join('')
      : '<tr><td colspan="8">Tiada rekod permohonan bagi stor anda.</td></tr>';

    const tbodyFas = document.getElementById('tableFasiliti');
    const listStokFas = data.stokFasiliti || [];
    tbodyFas.innerHTML = listStokFas.length
      ? listStokFas.map(f => `
          <tr>
            <td><strong>${escapeHtml(f.kod)}</strong></td>
            <td>${escapeHtml(f.nama)}</td>
            <td class="num-col"><strong style="color:var(--primary);">${Number(f.baki)}</strong></td>
            <td>${formatNearestExpiryCell(f.luputTerdekat)}</td>
            <td>${escapeHtml(f.tarikh)}</td>
            <td>${escapeHtml(f.oleh)}</td>
          </tr>`).join('')
      : '<tr><td colspan="6">Belum ada pengisytiharan baki stok bagi stor anda.</td></tr>';

    if (data.pkdData) {
      pkdDataCache = data.pkdData;
      document.getElementById('pkdHeaderTitle').textContent = 'Pemantauan Baki Stok Klinik Bawah ' + pkdDataCache.daerah;

      const mohonKlinik = pkdDataCache.permohonanKlinik || [];
      const pendingPKD = mohonKlinik.filter(m => m.kodSasaran === pkdDataCache.kodPKD && m.status === 'Dalam Proses');

      const badgePKD = document.getElementById('badgePendingPKD');
      badgePKD.textContent = pendingPKD.length;
      badgePKD.classList.toggle('hidden', pendingPKD.length === 0);

      const tbodyPKDPending = document.getElementById('tablePKDPending');
      tbodyPKDPending.innerHTML = pendingPKD.length
        ? pendingPKD.map(m => {
            const qtyM = Number(m.kuantitiMohon);
            const bakiPKD = Number(m.bakiSemasaStor);
            const maxBolehLulus = Math.min(qtyM, bakiPKD);
            const stokKosong = bakiPKD <= 0;
            const warnaBaki = bakiPKD >= qtyM ? 'color:#15803d; font-weight:700;' : 'color:#dc2626; font-weight:800;';
            const safeId = escapeHtml(m.id);
            return `
              <tr>
                <td><strong>${safeId}</strong><br><span style="font-size:0.74rem;color:#64748b;">${escapeHtml(m.tarikh)}</span></td>
                <td><strong>${escapeHtml(m.fasiliti)}</strong><br><span style="font-size:0.74rem;color:#64748b;">Oleh: ${escapeHtml(m.pemohon)}</span></td>
                <td><strong>${escapeHtml(m.kod)}</strong> - ${escapeHtml(m.nama)}</td>
                <td class="num-col"><strong>${qtyM}</strong></td>
                <td class="num-col" style="${warnaBaki}">${bakiPKD}</td>
                <td>
                  <input type="number" id="qtyLulus_${safeId}" class="qty-adjust-input"
                    min="1" max="${maxBolehLulus}" step="1" value="${maxBolehLulus}" ${stokKosong ? 'disabled' : ''}>
                </td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-in btn-sm"
                    data-action="proses-mohon" data-reqid="${safeId}" data-tindakan="Diluluskan" data-qtyasal="${qtyM}"
                    ${stokKosong ? 'disabled title="Baki Stor PKD 0"' : ''}><i class="fa-solid fa-check"></i> Lulus</button>
                  <button type="button" class="btn btn-out btn-sm"
                    data-action="proses-mohon" data-reqid="${safeId}" data-tindakan="Ditolak" data-qtyasal="${qtyM}"><i class="fa-solid fa-xmark"></i> Tolak</button>
                </td>
              </tr>`;
          }).join('')
        : '<tr><td colspan="7">Tiada permohonan stok baharu daripada klinik kepada Stor PKD anda.</td></tr>';

      const unikKlinik = [...new Set(pkdDataCache.stokKlinik.map(x => x.fasiliti))];
      const selKlinik = document.getElementById('filterKlinikPKD');
      const nilaiSemasa = selKlinik.value;
      selKlinik.innerHTML = '<option value="ALL">-- Semua Stor dalam ' + escapeHtml(pkdDataCache.daerah) + ' --</option>' +
        unikKlinik.map(k => `<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('');
      if (unikKlinik.includes(nilaiSemasa)) selKlinik.value = nilaiSemasa;

      renderJadualPKD();

      const tbodyPKDMohon = document.getElementById('tablePKDMohon');
      tbodyPKDMohon.innerHTML = mohonKlinik.length
        ? mohonKlinik.map(m => `
            <tr>
              <td><strong>${escapeHtml(m.id)}</strong></td>
              <td>${escapeHtml(m.tarikh)}</td>
              <td><strong>${escapeHtml(m.fasiliti)}</strong></td>
              <td>${formatSasaranBadge(m.kodSasaran, m.namaSasaran)}</td>
              <td>${escapeHtml(m.nama)}</td>
              <td class="num-col">${Number(m.kuantitiMohon)}</td>
              <td class="num-col"><strong>${escapeHtml(m.kuantitiLulus)}</strong></td>
              <td>${formatBadge(m.status)}</td>
            </tr>`).join('')
        : '<tr><td colspan="8">Tiada rekod permohonan stok daripada klinik seliaan.</td></tr>';
    }

    if (data.superAdminData) {
      const sa = data.superAdminData;
      superStokFasilitiCache = sa.semuaStokFasiliti || [];
      renderSemuaStorSuper();

      const pendingStok = sa.semuaPermohonan.filter(m => m.status === 'Dalam Proses' && (!m.kodSasaran || m.kodSasaran === 'STOR_UTAMA'));
      const historyStok = sa.semuaPermohonan.filter(m => !(m.status === 'Dalam Proses' && (!m.kodSasaran || m.kodSasaran === 'STOR_UTAMA')));

      const badgeStok = document.getElementById('badgePendingStok');
      badgeStok.textContent = pendingStok.length;
      badgeStok.classList.toggle('hidden', pendingStok.length === 0);

      const tbodyPending = document.getElementById('tableAdminPending');
      tbodyPending.innerHTML = pendingStok.length
        ? pendingStok.map(m => {
            const qtyM = Number(m.kuantitiMohon);
            const bakiS = Number(m.bakiSemasaStor);
            const maxBolehLulus = Math.min(qtyM, bakiS);
            const stokKosong = bakiS <= 0;
            const warnaBaki = bakiS >= qtyM ? 'color:#15803d; font-weight:700;' : 'color:#dc2626; font-weight:800;';
            const safeId = escapeHtml(m.id);
            return `
              <tr>
                <td><strong>${safeId}</strong><br><span style="font-size:0.74rem;color:#64748b;">${escapeHtml(m.tarikh)}</span></td>
                <td><strong>${escapeHtml(m.fasiliti)}</strong><br><span style="font-size:0.74rem;color:#64748b;">${escapeHtml(m.daerah)} • Oleh: ${escapeHtml(m.pemohon)}</span></td>
                <td><strong>${escapeHtml(m.kod)}</strong> - ${escapeHtml(m.nama)}</td>
                <td class="num-col"><strong>${qtyM}</strong></td>
                <td class="num-col" style="${warnaBaki}">${bakiS}</td>
                <td>
                  <input type="number" id="qtyLulus_${safeId}" class="qty-adjust-input"
                    min="1" max="${maxBolehLulus}" step="1" value="${maxBolehLulus}" ${stokKosong ? 'disabled' : ''}>
                </td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-in btn-sm"
                    data-action="proses-mohon" data-reqid="${safeId}" data-tindakan="Diluluskan" data-qtyasal="${qtyM}"
                    ${stokKosong ? 'disabled title="Baki Stor Utama 0"' : ''}><i class="fa-solid fa-check"></i> Lulus</button>
                  <button type="button" class="btn btn-out btn-sm"
                    data-action="proses-mohon" data-reqid="${safeId}" data-tindakan="Ditolak" data-qtyasal="${qtyM}"><i class="fa-solid fa-xmark"></i> Tolak</button>
                </td>
              </tr>`;
          }).join('')
        : '<tr><td colspan="7">Tiada permohonan stok baharu kepada Stor Utama JKWPKL.</td></tr>';

      const tbodyHistory = document.getElementById('tableAdminHistory');
      tbodyHistory.innerHTML = historyStok.length
        ? historyStok.map(m => `
            <tr>
              <td><strong>${escapeHtml(m.id)}</strong></td>
              <td>${escapeHtml(m.tarikh)}</td>
              <td><strong>${escapeHtml(m.fasiliti)}</strong></td>
              <td>${formatSasaranBadge(m.kodSasaran, m.namaSasaran)}</td>
              <td>${escapeHtml(m.nama)}</td>
              <td class="num-col">${Number(m.kuantitiMohon)}</td>
              <td class="num-col"><strong>${escapeHtml(m.kuantitiLulus)}</strong></td>
              <td>${formatBadge(m.status)}</td>
              <td>${escapeHtml(m.diprosesOleh)}</td>
            </tr>`).join('')
        : '<tr><td colspan="9">Belum ada sejarah permohonan yang telah diproses.</td></tr>';

      const semuaUsers = sa.senaraiPengguna || [];
      const pendingUsers = semuaUsers.filter(u => u.statusAkaun === 'Menunggu Kelulusan');

      const badgeUsers = document.getElementById('badgePendingUsers');
      badgeUsers.textContent = pendingUsers.length;
      badgeUsers.classList.toggle('hidden', pendingUsers.length === 0);

      const tbodyPendingUsers = document.getElementById('tablePendingUsers');
      tbodyPendingUsers.innerHTML = pendingUsers.length
        ? pendingUsers.map(u => {
            const safeUid = escapeHtml(u.userId);
            return `
              <tr>
                <td><strong>${safeUid}</strong><br><span style="font-size:0.74rem;color:#64748b;">${escapeHtml(u.tarikhDaftar)}</span></td>
                <td><strong>${escapeHtml(u.nama)}</strong><br><span style="font-size:0.75rem;color:#2563eb;">${escapeHtml(u.emel)}</span></td>
                <td><strong>${escapeHtml(u.fasiliti)}</strong><br><span style="font-size:0.74rem;color:#64748b;">${escapeHtml(u.daerah)}</span></td>
                <td>${formatRoleBadge(u.role)}</td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-in btn-sm"
                    data-action="proses-akaun" data-uid="${safeUid}" data-tindakan="Aktif"><i class="fa-solid fa-user-check"></i> Luluskan</button>
                  <button type="button" class="btn btn-out btn-sm"
                    data-action="proses-akaun" data-uid="${safeUid}" data-tindakan="Ditolak"><i class="fa-solid fa-user-xmark"></i> Tolak</button>
                </td>
              </tr>`;
          }).join('')
        : '<tr><td colspan="5">Tiada pendaftaran akaun baharu yang menunggu kelulusan.</td></tr>';

      const tbodyAllUsers = document.getElementById('tableAllUsers');
      tbodyAllUsers.innerHTML = semuaUsers.length
        ? semuaUsers.map(u => `
            <tr>
              <td><strong>${escapeHtml(u.userId)}</strong></td>
              <td>${escapeHtml(u.nama)}</td>
              <td>${escapeHtml(u.emel)}</td>
              <td>${escapeHtml(u.fasiliti)}</td>
              <td>${formatRoleBadge(u.role)}</td>
              <td>${formatBadge(u.statusAkaun)}</td>
              <td>${escapeHtml(u.diluluskanOleh)}</td>
            </tr>`).join('')
        : '<tr><td colspan="7">Tiada pengguna berdaftar.</td></tr>';
    }
  }, () => {
    btnRef.disabled = false;
    btnRef.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i> Segar Semula';
  });
}

function hantarPermohonan() {
  const kodSasaran = document.getElementById('mohonSasaran').value || 'STOR_UTAMA';
  const kodItem = document.getElementById('mohonItem').value;
  const kuantiti = Number(document.getElementById('mohonQty').value);
  if (!kuantiti || !Number.isInteger(kuantiti) || kuantiti <= 0) {
    return notifyAction('appMsg', '', 'Kuantiti Tidak Sah', 'Sila masukkan kuantiti permohonan nombor bulat lebih daripada 0.', false);
  }
  const btn = document.getElementById('btnMohon');
  btn.disabled = true;
  runBackend('submitPermohonan', { user: currentUser, kodItem, kuantiti, kodSasaran }, res => {
    btn.disabled = false;
    notifyAction('appMsg', 'Permohonan Stok Berjaya Dihantar', 'Permohonan Stok Gagal', res);
    if (res && res.success) { document.getElementById('mohonQty').value = ''; muatData(); }
  }, () => { btn.disabled = false; });
}

function hantarDeclare() {
  const kodItem = document.getElementById('declareItem').value;
  const qtyVal = document.getElementById('declareQty').value;
  const qtyNum = Number(qtyVal);
  const noBatch = document.getElementById('declareBatch').value.trim().toUpperCase();
  const tarikhLuput = document.getElementById('declareExpiry').value.trim();

  if (qtyVal === '' || isNaN(qtyNum) || !Number.isInteger(qtyNum) || qtyNum < 0) {
    return notifyAction('appMsg', '', 'Baki Tidak Sah', 'Sila masukkan angka baki fizikal nombor bulat (0 atau lebih).', false);
  }
  if ((noBatch && !tarikhLuput) || (!noBatch && tarikhLuput)) {
    return notifyAction('appMsg', '', 'Maklumat Batch Tidak Lengkap', 'Sila lengkapkan kedua-dua No. Batch dan Tarikh Luput, atau kosongkan kedua-duanya.', false);
  }
  const btn = document.getElementById('btnDeclare');
  btn.disabled = true;
  runBackend('declareStokFasiliti', { user: currentUser, kodItem, bakiBaharu: qtyNum, noBatch, tarikhLuput }, res => {
    btn.disabled = false;
    notifyAction('appMsg', 'Baki Stor Berjaya Disimpan', 'Gagal Mengisytiharkan Baki', res);
    if (res && res.success) {
      document.getElementById('declareQty').value = '';
      document.getElementById('declareBatch').value = '';
      document.getElementById('declareExpiry').value = '';
      muatData();
    }
  }, () => { btn.disabled = false; });
}

function editBatch(kodStor, kodItem, noBatch, tarikhLuput, qty) {
  if (currentUser && currentUser.role === 'SuperAdmin') document.getElementById('batchStor').value = kodStor;
  document.getElementById('batchItem').value = kodItem;
  document.getElementById('batchNo').value = noBatch;
  document.getElementById('batchExpiry').value = tarikhLuput;
  document.getElementById('batchQty').value = qty;
  document.getElementById('batchFormTitle').textContent = 'Kemas Kini Batch: ' + noBatch + ' (' + kodItem + ')';
  document.getElementById('btnBatalEditBatch').classList.remove('hidden');
  document.getElementById('batchNo').focus();
  document.getElementById('tabBatch').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFormBatch() {
  document.getElementById('batchNo').value = '';
  document.getElementById('batchExpiry').value = '';
  document.getElementById('batchQty').value = '';
  document.getElementById('batchFormTitle').textContent = 'Rekod / Kemas Kini No. Batch & Tarikh Luput';
  document.getElementById('btnBatalEditBatch').classList.add('hidden');
}

function simpanBatch() {
  const kodItem = document.getElementById('batchItem').value;
  const noBatch = document.getElementById('batchNo').value.trim().toUpperCase();
  const tarikhLuput = document.getElementById('batchExpiry').value.trim();
  const qtyVal = document.getElementById('batchQty').value;
  const qtyNum = Number(qtyVal);
  const kodFasiliti = (currentUser && currentUser.role === 'SuperAdmin')
    ? (document.getElementById('batchStor').value || 'STOR_UTAMA')
    : currentUser.kodFasiliti;

  if (!kodItem || !noBatch || !tarikhLuput) {
    return notifyAction('appMsg', '', 'Maklumat Batch Tidak Lengkap', 'Sila pilih Item, masukkan No. Batch dan Tarikh Luput.', false);
  }
  if (qtyVal === '' || isNaN(qtyNum) || !Number.isInteger(qtyNum) || qtyNum < 0) {
    return notifyAction('appMsg', '', 'Kuantiti Batch Tidak Sah', 'Kuantiti batch mestilah nombor bulat 0 atau lebih.', false);
  }

  const btn = document.getElementById('btnSimpanBatch');
  btn.disabled = true;
  runBackend('simpanBatchStok', {
    user: currentUser,
    dataBatch: { kodFasiliti, kodItem, noBatch, tarikhLuput, kuantiti: qtyNum }
  }, res => {
    btn.disabled = false;
    notifyAction('appMsg', 'Rekod Batch & Tarikh Luput Disimpan', 'Gagal Menyimpan Batch', res);
    if (res && res.success) { resetFormBatch(); muatData(); }
  }, () => { btn.disabled = false; });
}

async function padamBatch(kodStor, kodItem, noBatch, btnEl) {
  const ok = await showConfirmModal('Padam Rekod Batch', 'Adakah anda pasti mahu memadam rekod batch "' + noBatch + '" bagi item ' + kodItem + '?', 'btn-out');
  if (!ok) return;
  btnEl.disabled = true;
  runBackend('padamBatchStok', { user: currentUser, kodFasilitiTarget: kodStor, kodItem, noBatch }, res => {
    notifyAction('appMsg', 'Rekod Batch Dipadam', 'Gagal Memadam Batch', res);
    if (!res || !res.success) btnEl.disabled = false;
    muatData();
  }, () => { btnEl.disabled = false; });
}

async function prosesAkaun(targetUserId, tindakan, btnEl) {
  const mesejSah = tindakan === 'Aktif'
    ? 'Luluskan pendaftaran akaun bagi ID "' + targetUserId + '"?'
    : 'Tolak pendaftaran akaun bagi ID "' + targetUserId + '"?';
  const ok = await showConfirmModal(
    tindakan === 'Aktif' ? 'Luluskan Akaun Pengguna' : 'Tolak Akaun Pengguna',
    mesejSah,
    tindakan === 'Aktif' ? 'btn-in' : 'btn-out'
  );
  if (!ok) return;

  const rowButtons = btnEl.closest('tr') ? Array.from(btnEl.closest('tr').querySelectorAll('button')) : [btnEl];
  rowButtons.forEach(b => { b.disabled = true; });

  runBackend('prosesAkaunPengguna', { adminUser: currentUser, targetUserId, tindakan }, res => {
    notifyAction(
      'appMsg',
      tindakan === 'Aktif' ? 'Akaun Berjaya Diluluskan' : 'Pendaftaran Akaun Ditolak',
      'Tindakan Akaun Gagal',
      res
    );
    if (!res || !res.success) rowButtons.forEach(b => { b.disabled = false; });
    muatData();
  }, () => { rowButtons.forEach(b => { b.disabled = false; }); });
}

async function prosesMohon(idMohon, tindakan, qtyMohonAsal, btnEl) {
  let qtyLulus = 0;
  const namaStorPelulus = currentUser.role === 'AdminPKD' ? 'Stor PKD anda' : 'Stor Utama JKWPKL';
  let mesejSah = '';

  if (tindakan === 'Diluluskan') {
    const inputEl = document.getElementById('qtyLulus_' + idMohon);
    qtyLulus = Number(inputEl.value);
    if (!qtyLulus || !Number.isInteger(qtyLulus) || qtyLulus <= 0) {
      return notifyAction('appMsg', '', 'Kuantiti Lulus Tidak Sah', 'Kuantiti lulus mesti nombor bulat sekurang-kurangnya 1.', false);
    }
    if (qtyLulus > qtyMohonAsal) {
      return notifyAction('appMsg', '', 'Kuantiti Lulus Melebihi Permohonan', 'Kuantiti lulus tidak boleh melebihi jumlah dimohon.', false);
    }
    const notaSepara = qtyLulus < qtyMohonAsal ? ' (KELULUSAN SEPARA daripada ' + qtyMohonAsal + ' dimohon)' : '';
    mesejSah = 'Sahkan kelulusan ' + qtyLulus + ' unit untuk ' + idMohon + notaSepara + '? Baki akan ditolak daripada ' + namaStorPelulus + ' dan dikreditkan ke stor pemohon.';
  } else {
    mesejSah = 'Tolak permohonan ' + idMohon + '?';
  }

  const ok = await showConfirmModal(
    tindakan === 'Diluluskan' ? 'Sahkan Kelulusan Stok' : 'Tolak Permohonan Stok',
    mesejSah,
    tindakan === 'Diluluskan' ? 'btn-in' : 'btn-out'
  );
  if (!ok) return;

  const rowButtons = btnEl.closest('tr') ? Array.from(btnEl.closest('tr').querySelectorAll('button')) : [btnEl];
  rowButtons.forEach(b => { b.disabled = true; });

  runBackend('prosesPermohonanAdmin', { adminUser: currentUser, idMohon, tindakan, kuantitiLulusInput: qtyLulus }, res => {
    notifyAction(
      'appMsg',
      tindakan === 'Diluluskan' ? 'Permohonan Stok Diluluskan' : 'Permohonan Stok Ditolak',
      'Gagal Memproses Permohonan',
      res
    );
    if (!res || !res.success) rowButtons.forEach(b => { b.disabled = false; });
    muatData();
  }, () => { rowButtons.forEach(b => { b.disabled = false; }); });
}

function hantarTambahStokAdmin() {
  const qtyNum = Number(document.getElementById('admQty').value);
  const noBatch = document.getElementById('admBatch').value.trim().toUpperCase();
  const tarikhLuput = document.getElementById('admExpiry').value.trim();

  if (!qtyNum || !Number.isInteger(qtyNum) || qtyNum <= 0) {
    return notifyAction('appMsg', '', 'Kuantiti Masuk Tidak Sah', 'Kuantiti masuk mestilah nombor bulat lebih daripada 0.', false);
  }
  if ((noBatch && !tarikhLuput) || (!noBatch && tarikhLuput)) {
    return notifyAction('appMsg', '', 'Maklumat Batch Tidak Lengkap', 'Sila lengkapkan kedua-dua No. Batch dan Tarikh Luput, atau kosongkan kedua-duanya.', false);
  }

  const dataItem = {
    kod: document.getElementById('admKod').value,
    kuantiti: qtyNum,
    nama: document.getElementById('admNama').value,
    unit: document.getElementById('admUnit').value,
    noBatch,
    tarikhLuput
  };
  const btn = document.getElementById('btnTambahStok');
  btn.disabled = true;
  runBackend('tambahStokStorUtama', { adminUser: currentUser, dataItem }, res => {
    btn.disabled = false;
    notifyAction('appMsg', 'Stok Stor Utama Berjaya Dikemas Kini', 'Gagal Menambah Stok', res);
    if (res && res.success) {
      document.getElementById('admKod').value = '';
      document.getElementById('admQty').value = '';
      document.getElementById('admNama').value = '';
      document.getElementById('admUnit').value = '';
      document.getElementById('admBatch').value = '';
      document.getElementById('admExpiry').value = '';
      muatData();
    }
  }, () => { btn.disabled = false; });
}

function isPwaStandalone() {
  try {
    return (
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      (window.matchMedia && window.matchMedia('(display-mode: window-controls-overlay)').matches) ||
      window.navigator.standalone === true
    );
  } catch (e) {
    return false;
  }
}

function isIOSDevice() {
  const ua = (navigator.userAgent || '').toLowerCase();
  return /iphone|ipad|ipod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function setButangInstallVisible(show) {
  const ids = ['btnInstallPwa', 'btnInstallPwaDash'];
  ids.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.classList.toggle('hidden', !show);
  });
}

function kemaskiniButangInstallPwa() {
  setButangInstallVisible(!isPwaStandalone());
}

async function pasangPwa() {
  if (isPwaStandalone()) {
    setButangInstallVisible(false);
    return showNoticeModal('Aplikasi Telah Dipasang', 'Anda sedang membuka sistem ini melalui aplikasi yang telah dipasang.', true);
  }

  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    const choice = await deferredPwaPrompt.userChoice;
    deferredPwaPrompt = null;
    if (choice && choice.outcome === 'accepted') {
      setButangInstallVisible(false);
      await showNoticeModal('Aplikasi Sedang Dipasang', 'Ikon Sistem Pengurusan Stok sedang ditambah ke skrin utama peranti anda.', true);
    } else {
      kemaskiniButangInstallPwa();
    }
    return;
  }

  const panduan = isIOSDevice()
    ? 'Untuk memasang pada iPhone / iPad (Safari):\n\n1. Tekan butang Kongsi (Share — ikon kotak dengan anak panah ke atas).\n2. Tatal ke bawah dan pilih "Add to Home Screen" (Tambah ke Skrin Utama).\n3. Tekan "Add" di penjuru kanan atas.'
    : 'Prom pemasangan automatik tidak dicetuskan oleh pelayar ini buat masa sekarang (contoh: pelayar bukan Chrome/Edge, prom pernah ditutup, atau aplikasi sudah dipasang).\n\nCara pasang secara manual:\n1. Android (Chrome / Edge): Tekan menu ⋮ di penjuru atas → pilih "Pasang aplikasi" atau "Add to Home screen".\n2. PC / Laptop (Chrome / Edge): Klik ikon Pasang/Install di bahagian kanan bar alamat, atau menu ⋮ → "Install page as app".\n3. Jika ikon sudah ada pada telefon/PC, semak skrin utama atau laci aplikasi anda.';

  await showNoticeModal('Cara Pasang Aplikasi (PWA)', panduan, true);
}

function injectKadPetakStyles() {
  if (document.getElementById('kpPrintStyles')) return;
  const style = document.createElement('style');
  style.id = 'kpPrintStyles';
  style.textContent = `
    .kp-sheet-wrap { overflow-x: auto; padding-bottom: 12px; }
    .kp-sheet {
      background: #ffffff;
      color: #000000;
      width: 100%;
      max-width: 794px;
      margin: 0 auto 20px;
      padding: 20px 24px 18px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11px;
      line-height: 1.3;
    }
    .kp-sheet * { font-family: Arial, Helvetica, sans-serif !important; }
    .kp-top-right { text-align: right; font-weight: 700; font-size: 11px; }
    .kp-top-right .kp-form-code { font-size: 12px; letter-spacing: 0.3px; }
    .kp-title { text-align: center; font-weight: 700; font-size: 15px; margin: 2px 0 1px; letter-spacing: 0.6px; }
    .kp-subtitle { text-align: center; font-size: 11px; font-style: italic; margin-bottom: 10px; }
    .kp-meta-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 11px; }
    .kp-meta-table td { padding: 3px 5px; border: none; vertical-align: bottom; color: #000000; }
    .kp-meta-val { border-bottom: 1px solid #000000 !important; font-weight: 700; }
    .kp-table { width: 100%; border-collapse: collapse; table-layout: fixed; border: 1.5px solid #000000; font-size: 10.5px; }
    .kp-table th, .kp-table td {
      border: 1px solid #000000;
      padding: 4px 5px;
      color: #000000;
      vertical-align: middle;
      word-wrap: break-word;
    }
    .kp-table th { background: #f1f5f9 !important; font-weight: 700; text-align: center; font-size: 10px; }
    .kp-table td.kp-num { text-align: right; font-variant-numeric: tabular-nums; }
    .kp-table td.kp-center { text-align: center; }
    .kp-table tr.kp-blank-row td { height: 22px; }
    .kp-table tr.kp-carry-row td { font-weight: 700; background: #f8fafc !important; }
    .kp-table tr.kp-total-row td { font-weight: 700; background: #f1f5f9 !important; }
    .kp-page-info { text-align: right; font-size: 9.5px; color: #475569; margin-top: 6px; }
    @page { size: A4 portrait; margin: 10mm; }
    @media print {
      body { background: #ffffff !important; background-image: none !important; }
      header, .stats-bar, .user-bar, #appMsg, .nav-tabs, footer,
      .kp-controls-card, .kp-empty-card, #confirmModal, #changePassModal, #authSection {
        display: none !important;
      }
      .container, #appSection, #tabKadPetak, #kadPetakPreviewArea, .kp-sheet-wrap {
        max-width: 100% !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
        box-shadow: none !important;
        border: none !important;
      }
      #tabKadPetak { display: block !important; }
      .kp-sheet {
        max-width: 100% !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        page-break-after: always;
        break-after: page;
      }
      .kp-sheet:last-child { page-break-after: auto; break-after: auto; }
      .kp-table th, .kp-table tr.kp-carry-row td, .kp-table tr.kp-total-row td {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .kp-table tr.kp-blank-row td { height: 24px; }
    }
  `;
  document.head.appendChild(style);
}

function sediakanDropdownKadPetak() {
  const selStor = document.getElementById('kpStor');
  const selItem = document.getElementById('kpItem');
  if (!selStor || !selItem) return;

  const storSemasa = selStor.value;
  selStor.innerHTML = senaraiStorKadPetakCache.map(f =>
    `<option value="${escapeHtml(f.kod)}">${escapeHtml(f.nama)}${f.daerah ? ' (' + escapeHtml(f.daerah) + ')' : ''}</option>`
  ).join('');
  if (storSemasa && senaraiStorKadPetakCache.some(f => f.kod === storSemasa)) {
    selStor.value = storSemasa;
  }
  selStor.disabled = senaraiStorKadPetakCache.length <= 1;

  const itemSemasa = selItem.value;
  selItem.innerHTML = senaraiStorCache.map(item =>
    `<option value="${escapeHtml(item.kod)}">${escapeHtml(item.kod)} - ${escapeHtml(item.nama)} (${escapeHtml(item.unit)})</option>`
  ).join('');
  if (itemSemasa && senaraiStorCache.some(i => i.kod === itemSemasa)) {
    selItem.value = itemSemasa;
  }

  kemaskiniLokasiDefaultKadPetak();
}

function kemaskiniLokasiDefaultKadPetak() {
  const selStor = document.getElementById('kpStor');
  const lokasiEl = document.getElementById('kpLokasi');
  if (!selStor || !lokasiEl) return;
  const found = senaraiStorKadPetakCache.find(f => f.kod === selStor.value);
  if (found && (!lokasiEl.value || lokasiEl.dataset.autoFilled === '1')) {
    lokasiEl.value = found.nama;
    lokasiEl.dataset.autoFilled = '1';
  }
  if (kadPetakDataCache && kadPetakDataCache.meta && kadPetakDataCache.meta.kodFasiliti !== selStor.value) {
    renderKadPetakDariCache();
  }
}

function muatKadPetak() {
  const selStor = document.getElementById('kpStor');
  const selItem = document.getElementById('kpItem');
  const mulaEl = document.getElementById('kpTarikhMula');
  const tamatEl = document.getElementById('kpTarikhTamat');
  const kodFasiliti = selStor ? selStor.value : '';
  const kodItem = selItem ? selItem.value : '';
  const tarikhMula = mulaEl ? mulaEl.value : '';
  const tarikhTamat = tamatEl ? tamatEl.value : '';

  if (!kodItem) {
    return notifyAction('appMsg', '', 'Item Belum Dipilih', 'Sila pilih satu item rasmi untuk menjana Kad Petak KEW.PS-4.', false);
  }
  if (tarikhMula && tarikhTamat && tarikhMula > tarikhTamat) {
    return notifyAction('appMsg', '', 'Julat Tarikh Tidak Sah', 'Tarikh Mula tidak boleh melebihi Tarikh Tamat.', false);
  }

  const btn = document.getElementById('btnJanaKadPetak');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menjana...';

  runBackend('getKadPetakData', { user: currentUser, filter: { kodFasiliti, kodItem, tarikhMula, tarikhTamat } }, res => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Jana Kad Petak';

    if (!res || !res.success) {
      return notifyAction('appMsg', '', 'Gagal Menjana Kad Petak', res, false);
    }

    kadPetakDataCache = res;
    const lokasiEl = document.getElementById('kpLokasi');
    if (lokasiEl && (!lokasiEl.value || lokasiEl.dataset.autoFilled === '1')) {
      lokasiEl.value = res.meta.namaFasiliti || '';
      lokasiEl.dataset.autoFilled = '1';
    }
    const noKadEl = document.getElementById('kpNoKad');
    if (noKadEl && !noKadEl.value) {
      noKadEl.placeholder = (res.meta.kodFasiliti || 'STOR') + '/' + (res.meta.kodItem || 'ITM') + '/1';
    }

    const noteEl = document.getElementById('kpSourceNote');
    if (noteEl) {
      noteEl.classList.remove('hidden');
      if (res.meta.sumberData === 'LogKadPetak') {
        noteEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> Data transaksi rasmi daripada tab <strong>LogKadPetak</strong> (' + res.rows.length + ' transaksi dalam tempoh dipilih).';
      } else if (res.meta.sumberData === 'LogStorUtama') {
        noteEl.innerHTML = '<i class="fa-solid fa-circle-info"></i> Menggunakan sandaran sejarah daripada <strong>LogStorUtama</strong> kerana rekod <strong>LogKadPetak</strong> bagi item ini belum wujud lagi (' + res.rows.length + ' transaksi).';
      } else {
        noteEl.innerHTML = '<i class="fa-solid fa-circle-info"></i> Belum ada rekod keluar-masuk dalam <strong>LogKadPetak</strong>. Baki semasa stor (' + Number(res.meta.bakiSemasaStor || 0) + ') dipaparkan sebagai <em>Baki dibawa ke hadapan</em>.';
      }
    }

    renderKadPetakDariCache();
  }, () => {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Jana Kad Petak';
  });
}

function renderKadPetakDariCache() {
  const container = document.getElementById('kadPetakPreviewArea');
  if (!container || !kadPetakDataCache || !kadPetakDataCache.meta) return;

  injectKadPetakStyles();

  const meta = kadPetakDataCache.meta;
  const allRows = Array.isArray(kadPetakDataCache.rows) ? kadPetakDataCache.rows : [];
  const ROWS_PER_PAGE = 25;

  const noKad = (document.getElementById('kpNoKad')?.value || '').trim();
  const rujKawalan = (document.getElementById('kpRujKawalan')?.value || '').trim();
  const kumpulanStok = (document.getElementById('kpKumpulan')?.value || '').trim() || meta.kumpulanStok || '';
  const lokasiEl = document.getElementById('kpLokasi');
  if (lokasiEl && document.activeElement === lokasiEl) {
    lokasiEl.dataset.autoFilled = '0';
  }
  const lokasiStok = (lokasiEl?.value || '').trim() || meta.namaFasiliti || '';

  const chunks = [];
  if (allRows.length === 0) {
    chunks.push([]);
  } else {
    for (let i = 0; i < allRows.length; i += ROWS_PER_PAGE) {
      chunks.push(allRows.slice(i, i + ROWS_PER_PAGE));
    }
  }

  let runningOpening = Number(meta.bakiBawaKeHadapan) || 0;
  const totalPages = chunks.length;

  const sheetsHtml = chunks.map((pageRows, pageIdx) => {
    const pageTerima = pageRows.reduce((s, r) => s + (Number(r.terima) || 0), 0);
    const pageKeluar = pageRows.reduce((s, r) => s + (Number(r.keluar) || 0), 0);
    const pageClosing = pageRows.length > 0 ? (Number(pageRows[pageRows.length - 1].baki) || 0) : runningOpening;

    const filledRowsHtml = pageRows.map(r => `
      <tr>
        <td class="kp-center">${Number(r.bil)}</td>
        <td class="kp-center">${escapeHtml(r.tarikhPaparan)}</td>
        <td>${escapeHtml(r.noRujukan)}</td>
        <td class="kp-num">${r.terima > 0 ? Number(r.terima) : ''}</td>
        <td class="kp-num">${r.hargaSeunit ? escapeHtml(r.hargaSeunit) : ''}</td>
        <td class="kp-num">${r.keluar > 0 ? Number(r.keluar) : ''}</td>
        <td class="kp-num"><strong>${Number(r.baki)}</strong></td>
        <td>${escapeHtml(r.pegawaiStor)}</td>
      </tr>
    `).join('');

    const blanksCount = Math.max(0, ROWS_PER_PAGE - pageRows.length);
    const blankRowsHtml = Array.from({ length: blanksCount }).map(() => `
      <tr class="kp-blank-row">
        <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
      </tr>
    `).join('');

    const currentOpening = runningOpening;
    runningOpening = pageClosing;

    const rangeLabel = (meta.tarikhMula || meta.tarikhTamat)
      ? `Tempoh: ${meta.tarikhMula || 'Awal'} hingga ${meta.tarikhTamat || 'Terkini'} • `
      : '';

    return `
      <div class="kp-sheet">
        <div class="kp-top-right">
          <div class="kp-form-code">KEW. PS-4</div>
          <div>No. Kad: ${escapeHtml(noKad || '________________')}</div>
        </div>
        <div class="kp-title">KAD PETAK</div>
        <div class="kp-subtitle">(Tatacara Pengurusan Stor 53)</div>

        <table class="kp-meta-table">
          <tr>
            <td style="width:18%;">Ruj. Kawalan Stok:</td>
            <td class="kp-meta-val" style="width:32%;">${escapeHtml(rujKawalan || ' ')}</td>
            <td style="width:16%; padding-left:14px;">Nombor Kod:</td>
            <td class="kp-meta-val" style="width:34%;">${escapeHtml(meta.kodItem)}</td>
          </tr>
          <tr>
            <td>Perihal Stok:</td>
            <td class="kp-meta-val" colspan="3">${escapeHtml(meta.namaItem)}${meta.unit ? ' (' + escapeHtml(meta.unit) + ')' : ''}</td>
          </tr>
          <tr>
            <td>Kumpulan Stok:</td>
            <td class="kp-meta-val">${escapeHtml(kumpulanStok)}</td>
            <td style="padding-left:14px;">Lokasi Stok:</td>
            <td class="kp-meta-val">${escapeHtml(lokasiStok)}</td>
          </tr>
        </table>

        <table class="kp-table">
          <colgroup>
            <col style="width:6%;">
            <col style="width:12%;">
            <col style="width:24%;">
            <col style="width:9%;">
            <col style="width:11%;">
            <col style="width:9%;">
            <col style="width:10%;">
            <col style="width:19%;">
          </colgroup>
          <thead>
            <tr>
              <th rowspan="2">Bil.</th>
              <th rowspan="2">Tarikh:</th>
              <th rowspan="2">No. Ruj BTB atau No. Ruj. BPPS</th>
              <th colspan="4">Kuantiti</th>
              <th rowspan="2">Pegawai Stor</th>
            </tr>
            <tr>
              <th>Terima</th>
              <th>Seunit (RM)</th>
              <th>Keluar</th>
              <th>Baki</th>
            </tr>
          </thead>
          <tbody>
            <tr class="kp-carry-row">
              <td></td>
              <td></td>
              <td>Baki dibawa ke hadapan</td>
              <td></td>
              <td></td>
              <td></td>
              <td class="kp-num">${Number(currentOpening)}</td>
              <td></td>
            </tr>
            ${filledRowsHtml}
            ${blankRowsHtml}
            <tr class="kp-total-row">
              <td colspan="3" style="text-align:right;">JUMLAH TERIMA=</td>
              <td class="kp-num">${Number(pageTerima)}</td>
              <td colspan="1" style="text-align:right; font-size:9.5px;">JUMLAH KELUAR=</td>
              <td class="kp-num">${Number(pageKeluar)}</td>
              <td class="kp-num">${Number(pageClosing)}</td>
              <td></td>
            </tr>
            <tr class="kp-carry-row">
              <td></td>
              <td colspan="5">Baki dipindahkan ke hadapan</td>
              <td class="kp-num">${Number(pageClosing)}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <div class="kp-page-info">${escapeHtml(rangeLabel)}Helaian ${pageIdx + 1} / ${totalPages}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `<div class="kp-sheet-wrap">${sheetsHtml}</div>`;
}

function cetakKadPetak() {
  if (!kadPetakDataCache || !kadPetakDataCache.meta) {
    return notifyAction('appMsg', '', 'Tiada Kad Petak Dijana', 'Sila klik "Jana Kad Petak" terlebih dahulu sebelum mencetak.', false);
  }
  injectKadPetakStyles();
  window.print();
}

Object.assign(window, {
  handleLogin,
  handleRegister,
  handleForgotPassword,
  bukaModalTukarPass,
  tutupModalTukarPass,
  semakPadananTukarPass,
  handleChangePassword,
  toggleAuth,
  kemaskiniInfoLevelDaftar,
  semakPadananKataLaluan,
  muatData,
  logout,
  switchTab,
  tapisJadualStor,
  kemaskiniDropdownItemMohon,
  hantarPermohonan,
  hantarDeclare,
  renderJadualPKD,
  hantarTambahStokAdmin,
  renderSemuaStorSuper,
  simpanBatch,
  resetFormBatch,
  renderJadualBatch,
  kemaskiniLokasiDefaultKadPetak,
  muatKadPetak,
  renderKadPetakDariCache,
  cetakKadPetak,
  pasangPwa
});

function mountApp() {
  const root = document.getElementById('root');
  if (!root) return;
  root.innerHTML = APP_SHELL_HTML;
  daftarkanDelegasiJadual();
  kemaskiniButangInstallPwa();

  const savedSession = ambilSesiSelamat();
  if (savedSession) {
    try {
      currentUser = JSON.parse(savedSession);
      paparDashboardPengguna();
    } catch (e) {
      padamSesiSelamat();
    }
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  kemaskiniButangInstallPwa();
});

window.addEventListener('appinstalled', () => {
  deferredPwaPrompt = null;
  setButangInstallVisible(false);
});

if (window.matchMedia) {
  const mqStandalone = window.matchMedia('(display-mode: standalone)');
  if (typeof mqStandalone.addEventListener === 'function') {
    mqStandalone.addEventListener('change', kemaskiniButangInstallPwa);
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
