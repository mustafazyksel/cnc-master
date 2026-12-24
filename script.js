const tools={
turnrpm:{cat:"CNC TORNA",title:"Devir sayısı hesaplama",desc:"Kesme hızı ve iş parçası çapından teorik iş mili devrini bulur.",formula:"n = (1000 × Vc) / (π × D)",fields:[["vc","Kesme hızı (Vc)","m/dak"],["d","Parça çapı (D)","mm"]],calc:v=>[(1000*v.vc)/(Math.PI*v.d),"dev/dak","Teorik iş mili devri."]},
turnvc:{cat:"CNC TORNA",title:"Kesme hızı hesaplama",desc:"Devir sayısı ve parça çapından kesme hızını hesaplar.",formula:"Vc = (π × D × n) / 1000",fields:[["n","Devir sayısı (n)","dev/dak"],["d","Parça çapı (D)","mm"]],calc:v=>[(Math.PI*v.d*v.n)/1000,"m/dak","Hesaplanan kesme hızı."]},
turnfeed:{cat:"CNC TORNA",title:"İlerleme hızı hesaplama",desc:"Devir ve devir başına ilerleme değerinden dakikalık ilerlemeyi bulur.",formula:"Vf = n × f",fields:[["n","Devir sayısı (n)","dev/dak"],["f","Devir başına ilerleme (f)","mm/dev"]],calc:v=>[v.n*v.f,"mm/dak","Dakikadaki ilerleme hızı."]},
turntime:{cat:"CNC TORNA",title:"Boyuna tornalama süresi",desc:"Tornalama boyu, devir ve ilerlemeyle yaklaşık kesme süresini hesaplar.",formula:"t = L / (n × f)",fields:[["l","Tornalama boyu (L)","mm"],["n","Devir sayısı (n)","dev/dak"],["f","Devir başına ilerleme (f)","mm/dev"]],calc:v=>[v.l/(v.n*v.f),"dakika","Tek paso için yaklaşık kesme süresi; yaklaşma ve geri dönüş dahil değildir."]},
taper:{cat:"CNC TORNA",title:"Koniklik hesaplama",desc:"Büyük çap, küçük çap ve konik boyundan koniklik oranını hesaplar.",formula:"K = (D − d) / L",fields:[["D","Büyük çap (D)","mm"],["d","Küçük çap (d)","mm"],["l","Konik boy (L)","mm"]],calc:v=>[(v.D-v.d)/v.l,"oran","Koniklik oranı. Yüzde için sonucu 100 ile çarp."],format:x=>"1 : "+(1/x).toLocaleString("tr-TR",{maximumFractionDigits:2})},
millrpm:{cat:"CNC FREZE",title:"Freze devir sayısı",desc:"Kesme hızı ve freze çapından teorik iş mili devrini hesaplar.",formula:"n = (1000 × Vc) / (π × D)",fields:[["vc","Kesme hızı (Vc)","m/dak"],["d","Freze çapı (D)","mm"]],calc:v=>[(1000*v.vc)/(Math.PI*v.d),"dev/dak","Teorik freze devri."]},
millfeed:{cat:"CNC FREZE",title:"Freze ilerleme hızı",desc:"Devir, diş sayısı ve diş başına ilerlemeyle tabla ilerlemesini bulur.",formula:"Vf = n × z × fz",fields:[["n","Devir sayısı (n)","dev/dak"],["z","Diş sayısı (z)","adet"],["fz","Diş başına ilerleme (fz)","mm/diş"]],calc:v=>[v.n*v.z*v.fz,"mm/dak","Teorik tabla ilerleme hızı."]},
drillrpm:{cat:"DELİK DELME",title:"Matkap devir sayısı",desc:"Kesme hızı ve matkap çapından teorik delme devrini hesaplar.",formula:"n = (1000 × Vc) / (π × D)",fields:[["vc","Kesme hızı (Vc)","m/dak"],["d","Matkap çapı (D)","mm"]],calc:v=>[(1000*v.vc)/(Math.PI*v.d),"dev/dak","Teorik matkap devri."]},
tap:{cat:"DELİK VE DİŞ",title:"Kılavuz ön delik çapı",desc:"Metrik standart kaba diş için yaklaşık ön delik çapını hesaplar.",formula:"Matkap çapı ≈ Anma çapı − Diş adımı",fields:[["d","Anma çapı","mm"],["p","Diş adımı","mm"]],calc:v=>[v.d-v.p,"mm","Yaklaşık değerdir; diş standardı ve malzemeye göre tabloyla doğrula."]}
};
const $=id=>document.getElementById(id);let selected="turnrpm";
function choose(id){selected=id;const t=tools[id];document.querySelectorAll(".tool-tab").forEach(b=>b.classList.toggle("active",b.dataset.tool===id));$("calc-category").textContent=t.cat;$("calc-title").textContent=t.title;$("calc-desc").textContent=t.desc;$("formula").textContent=t.formula;$("calc-fields").innerHTML=t.fields.map(([k,l,u])=>`<div class="field"><label for="v-${k}">${l}</label><div class="input-wrap"><input id="v-${k}" type="number" min="0" step="any" placeholder="Değer gir"><span>${u}</span></div></div>`).join("");$("result").innerHTML='<div><small>HESAPLAMA SONUCU</small><strong>—</strong><p>Değerleri girerek hesaplamayı başlat.</p></div><span class="result-mark">＝</span>';}
$("tools").addEventListener("click",e=>{const b=e.target.closest("[data-tool]");if(b)choose(b.dataset.tool)});
$("calculate").addEventListener("click",()=>{const t=tools[selected],v={};for(const [k] of t.fields){const el=$("v-"+k);if(!el.value||Number(el.value)<=0){$("result").querySelector("strong").textContent="Değerleri kontrol et";$("result").querySelector("p").textContent="Tüm değerler sıfırdan büyük olmalıdır.";return;}v[k]=Number(el.value);}const [n,u,ex]=t.calc(v);if(!Number.isFinite(n)||n<=0){$("result").querySelector("strong").textContent="Hesaplanamadı";$("result").querySelector("p").textContent="Girilen değerleri kontrol et.";return;}const shown=t.format?t.format(n):n.toLocaleString("tr-TR",{maximumFractionDigits:2});$("result").querySelector("strong").innerHTML=shown+(t.format?"":` <span>${u}</span>`);$("result").querySelector("p").textContent=ex;

saveHistory({
    title: t.title,
    result: shown + (t.format ? "" : " " + u)
});
});
const g = [
["G00","Hızlı konumlama hareketi."],
["G01","Doğrusal ilerlemeli hareket."],
["G02","Saat yönünde dairesel interpolasyon."],
["G03","Saat yönünün tersinde dairesel interpolasyon."],
["G04","Bekleme süresi (dwell)."],
["G09","Tam duruş kontrolü."],
["G10","Program üzerinden ofset veya veri ayarı (üniteye bağlı)."],
["G17","XY düzlemi seçimi."],
["G18","XZ düzlemi seçimi."],
["G19","YZ düzlemi seçimi."],
["G20","İnç ölçü sistemi."],
["G21","Metrik ölçü sistemi (mm)."],
["G28","Referans noktasına dönüş."],
["G30","İkinci referans noktasına dönüş."],
["G31","Atlama (skip) fonksiyonu."],
["G40","Takım yarıçap telafisini iptal eder."],
["G41","Takım yarıçap telafisi sol."],
["G42","Takım yarıçap telafisi sağ."],
["G43","Takım boyu telafisi pozitif."],
["G44","Takım boyu telafisi negatif."],
["G49","Takım boyu telafisini iptal eder."],
["G50","Tornada maksimum iş mili devri sınırı (kontrole bağlı)."],
["G53","Makine koordinat sisteminde hareket."],
["G54","Birinci iş parçası koordinat sistemi."],
["G55","İkinci iş parçası koordinat sistemi."],
["G56","Üçüncü iş parçası koordinat sistemi."],
["G57","Dördüncü iş parçası koordinat sistemi."],
["G58","Beşinci iş parçası koordinat sistemi."],
["G59","Altıncı iş parçası koordinat sistemi."],
["G61","Tam duruş modu."],
["G64","Kesintisiz kesme modu."],
["G68","Koordinat döndürme (kontrole bağlı)."],
["G69","Koordinat döndürmeyi iptal eder."],
["G70","Tornada finiş çevrimi (kontrole bağlı)."],
["G71","Tornada boyuna kaba talaş çevrimi."],
["G72","Tornada alın kaba talaş çevrimi."],
["G73","Tornada profil tekrar çevrimi."],
["G74","Tornada alın kanal/kademeli delik çevrimi (kontrole bağlı)."],
["G75","Tornada dış/iç kanal açma çevrimi."],
["G76","Tornada çok pasolu vida açma çevrimi."],
["G80","Delik delme çevrimini iptal eder."],
["G81","Basit delik delme çevrimi."],
["G82","Beklemeli delik delme çevrimi."],
["G83","Kademeli delik delme çevrimi."],
["G84","Kılavuz çekme çevrimi."],
["G85","Delik işleme çevrimi."],
["G86","Delik işleme ve durdurma çevrimi."],
["G87","Ters delik işleme çevrimi."],
["G88","Manuel müdahaleli delik işleme çevrimi."],
["G89","Beklemeli delik işleme çevrimi."],
["G90","Mutlak programlama."],
["G91","Artımsal programlama."],
["G92","Koordinat veya hız sınırı işlevi (kontrole bağlı)."],
["G94","Dakikadaki ilerleme modu (mm/dak)."],
["G95","Devir başına ilerleme modu (mm/dev)."],
["G96","Sabit kesme hızı modu."],
["G97","Sabit devir modu."],
["G98","Delik çevriminde başlangıç düzlemine dönüş (freze kontrolüne bağlı)."],
["G99","Delik çevriminde R düzlemine dönüş (freze kontrolüne bağlı)."]
];
const m = [
["M00","Programı durdurur."],
["M01","İsteğe bağlı durdurma."],
["M02","Program sonu."],
["M03","İş milini saat yönünde çalıştırır."],
["M04","İş milini saat yönünün tersinde çalıştırır."],
["M05","İş milini durdurur."],
["M06","Takım değiştirme komutu (tezgâha bağlı)."],
["M07","İkinci soğutma sistemi (tezgâha bağlı)."],
["M08","Soğutma sıvısını açar."],
["M09","Soğutma sıvısını kapatır."],
["M10","Bağlama mekanizması komutu (tezgâha bağlı)."],
["M11","Bağlama mekanizmasını serbest bırakma (tezgâha bağlı)."],
["M13","İş mili saat yönü ve soğutma birlikte (tezgâha bağlı)."],
["M19","İş milini belirli açıda yönlendirir."],
["M30","Program sonu ve sıfırlama."],
["M41","Düşük iş mili dişli kademesi (tezgâha bağlı)."],
["M42","Yüksek iş mili dişli kademesi (tezgâha bağlı)."],
["M48","İsteğe bağlı durdurmayı etkinleştirir (kontrole bağlı)."],
["M49","İsteğe bağlı durdurmayı devre dışı bırakır (kontrole bağlı)."],
["M98","Alt program çağırma."],
["M99","Alt programdan dönüş veya program döngüsü."],
];
let kind="g";function renderCodes(){const arr=kind==="g"?g:m;const q=$("code-search").value.toLocaleLowerCase("tr");$("code-list").innerHTML=arr.filter(([c,d])=>(c+" "+d).toLocaleLowerCase("tr").includes(q)).map(([c,d])=>`<div class="code-row"><code>${c}</code><span>${d}</span></div>`).join("")||'<p class="calc-note">Eşleşen kod bulunamadı.</p>';}$("code-list").addEventListener("click",()=>{});$("code-search").addEventListener("input",renderCodes);document.querySelectorAll(".seg").forEach(b=>b.addEventListener("click",()=>{kind=b.dataset.kind;document.querySelectorAll(".seg").forEach(x=>x.classList.toggle("active",x===b));renderCodes();}));document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));choose("turnrpm");renderCodes();
// İNÇ - MİLİMETRE DÖNÜŞÜMÜ
function convertUnit(type) {
    const input = document.getElementById("unit-value");
    const result = document.getElementById("unit-result");

    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value) || value < 0) {
        result.textContent = "Lütfen sıfır veya daha büyük bir değer gir.";
        return;
    }

    let answer;

    if (type === "inch") {
        answer = value * 25.4;
        result.textContent =
            `${value} inç = ${answer.toLocaleString("tr-TR")} mm`;
    } else {
        answer = value / 25.4;
        result.textContent =
            `${value} mm = ${answer.toLocaleString("tr-TR", {
                maximumFractionDigits: 5
            })} inç`;
    }
}
document.getElementById("inch-to-mm")
    .addEventListener("click", () => convertUnit("inch"));

document.getElementById("mm-to-inch")
    .addEventListener("click", () => convertUnit("mm"));
    // CNC MASTER HESAPLAMA GECMISI

const HISTORY_KEY = "cncMasterHistory";

function getHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
}
function saveHistory(item) {
    const history = getHistory();

    history.unshift({
        ...item,
        date: new Date().toLocaleString("tr-TR")
    });

    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history.slice(0, 30))
    );

    renderHistory();
}
function renderHistory() {
    const container = document.getElementById("history-list");
    if (!container) return;

    const history = getHistory();

    if (history.length === 0) {
        container.innerHTML = "<p>Henüz kayıtlı hesaplama bulunmuyor.</p>";
        return;
    }

    container.innerHTML = history.map(item => `
        <div class="history-item">
            <strong>${item.title}</strong>
            <span>${item.result}</span>
            <small>${item.date}</small>
        </div>
    `).join("");
}
document.getElementById("clear-history")
    ?.addEventListener("click", () => {
        if (confirm("Tüm hesaplama geçmişi silinsin mi?")) {
            localStorage.removeItem(HISTORY_KEY);
            renderHistory();
        }
    });

renderHistory();

const educationSearch = document.getElementById("education-search");

if (educationSearch) {
    educationSearch.addEventListener("input", function () {
        const query = this.value.toLocaleLowerCase("tr");
        const cards = document.querySelectorAll(".education-card");
        let visibleCount = 0;

        cards.forEach(card => {
            const content = card.textContent.toLocaleLowerCase("tr");
            const match = content.includes(query);

            card.style.display = match ? "" : "none";

            if (match) visibleCount++;
        });

        document.getElementById("education-empty").style.display =
            visibleCount === 0 ? "block" : "none";
    });
}

// CNC MASTER KATALOG ARAMASI

const catalogSearch = document.getElementById("catalog-search");

if (catalogSearch) {
    catalogSearch.addEventListener("input", function () {
        const query = this.value.toLocaleLowerCase("tr");
        const cards = document.querySelectorAll(".catalog-card");
        let visibleCount = 0;

        cards.forEach(card => {
            const content = card.textContent.toLocaleLowerCase("tr");
            const match = content.includes(query);

            card.style.display = match ? "" : "none";

            if (match) visibleCount++;
        });

        document.getElementById("catalog-empty").style.display =
            visibleCount === 0 ? "block" : "none";
    });
}

/* CNC MASTER ANA MENÜ GEÇİŞ SİSTEMİ */

(function () {
    const dashboard = document.getElementById("dashboard");

    if (!dashboard) return;

    const sections = Array.from(document.querySelectorAll("section"));
    
    function showDashboard() {
        sections.forEach(section => {
            section.classList.add("page-hidden");
        });

        dashboard.classList.remove("page-hidden");
        window.scrollTo(0, 0);
    }

    function showSection(section) {
        sections.forEach(item => {
            item.classList.add("page-hidden");
        });

        section.classList.remove("page-hidden");

        let homeButton = section.querySelector(".home-return");

        if (!homeButton) {
            homeButton = document.createElement("button");
            homeButton.className = "home-return";
            homeButton.textContent = "← ANA MENÜYE DÖN";
            homeButton.type = "button";

            homeButton.addEventListener("click", showDashboard);

            section.prepend(homeButton);
        }

        window.scrollTo(0, 0);
    }

    dashboard.addEventListener("click", function (event) {
        const card = event.target.closest(".dashboard-card");

        if (!card) return;

        const targetId = card.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) return;

        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        event.preventDefault();
        showSection(targetSection);
    });

    showDashboard();
})();
// CNC SÖZLÜĞÜ ARAMA

(() => {
    const search = document.getElementById("glossary-search");
    const cards = document.querySelectorAll(".glossary-card");
    const empty = document.getElementById("glossary-empty");

    if (!search || !empty) return;

    search.addEventListener("input", () => {
        const value = search.value.toLocaleLowerCase("tr-TR").trim();
        let visible = 0;

        cards.forEach(card => {
            const match = card.textContent
                .toLocaleLowerCase("tr-TR")
                .includes(value);

            card.style.display = match ? "" : "none";

            if (match) visible++;
        });

        empty.style.display = visible === 0 ? "block" : "none";
    });
})();

/* CNC MASTER - 3D CNC ATÖLYESİ */

(() => {
    const viewer = document.getElementById("cnc3d-viewer");

    if (!viewer) return;

    let started = false;

    async function startCNC3D() {
        if (started) return;
        started = true;

        try {
            const THREE = await import(
                "https://esm.sh/three@0.160.0"
            );

            const { OrbitControls } = await import(
                "https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js"
            );

            viewer.innerHTML = "";

            const scene = new THREE.Scene();
            scene.background = new THREE.Color("#111a22");

            const camera = new THREE.PerspectiveCamera(
                45, 1, 0.1, 1000
            );

            camera.position.set(7, 5, 8);

            const renderer = new THREE.WebGLRenderer({
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );

            viewer.appendChild(renderer.domElement);

            const controls = new OrbitControls(
                camera,
                renderer.domElement
            );

            controls.enableDamping = true;
            controls.target.set(0, 0.5, 0);
            controls.minDistance = 4;
            controls.maxDistance = 15;

            scene.add(
                new THREE.AmbientLight(0xffffff, 1.5)
            );

            const light = new THREE.DirectionalLight(
                0xffffff, 2
            );

            light.position.set(5, 8, 6);
            scene.add(light);

            const clickableParts = [];

            function addPart(
                geometry,
                color,
                position,
                name,
                description,
                rotation
            ) {
                const material =
                    new THREE.MeshStandardMaterial({
                        color,
                        metalness: 0.45,
                        roughness: 0.4
                    });

                const mesh = new THREE.Mesh(
                    geometry,
                    material
                );

                mesh.position.set(...position);

                if (rotation) {
                    mesh.rotation.set(...rotation);
                }

                mesh.userData = { name, description };

                scene.add(mesh);
                clickableParts.push(mesh);

                return mesh;
            }

            // TEZGAH GÖVDESİ
            addPart(
                new THREE.BoxGeometry(6, 0.45, 2.2),
                "#52616c",
                [0, 0, 0],
                "Tezgâh Gövdesi",
                "CNC torna tezgâhının ana taşıyıcı bölümüdür."
            );

            // FENER MİLİ
            addPart(
                new THREE.BoxGeometry(1.7, 2.3, 2),
                "#87949c",
                [-2, 1.25, 0],
                "Fener Mili Gövdesi",
                "İş milini barındırır ve iş parçasının dönmesini sağlar."
            );

            // AYNA
            addPart(
                new THREE.CylinderGeometry(0.85, 0.85, 0.45, 48),
                "#c0c7cc",
                [-1, 1.2, 0],
                "Ayna",
                "İş parçasını bağlamak ve merkezlemek için kullanılır.",
                [0, 0, Math.PI / 2]
            );

            // İŞ PARÇASI
            addPart(
                new THREE.CylinderGeometry(0.32, 0.32, 2.1, 40),
                "#e0a54b",
                [0.2, 1.2, 0],
                "İş Parçası",
                "Kesici takım yardımıyla işlenen parçadır.",
                [0, 0, Math.PI / 2]
            );

            // TAKIM TUTUCU
            addPart(
                new THREE.BoxGeometry(1, 0.55, 0.8),
                "#d17a32",
                [1.2, 0.75, 0.7],
                "Takım Tutucu",
                "Kesici takımı sabitler ve doğru konumda tutar."
            );

            // KESİCİ TAKIM
            addPart(
                new THREE.BoxGeometry(0.65, 0.15, 0.2),
                "#e4e8eb",
                [0.85, 1.08, 0.7],
                "Kesici Takım",
                "İş parçasından talaş kaldırarak şekil verir."
            );

            // KORUYUCU BÖLÜM
            addPart(
                new THREE.BoxGeometry(2.2, 1.5, 0.18),
                "#344d5d",
                [1.8, 1.1, -0.9],
                "Koruyucu Bölüm",
                "İşleme alanını çevreleyen güvenlik bölümüdür."
            );

            const grid = new THREE.GridHelper(
                12, 12, 0x52616c, 0x29343d
            );

            grid.position.y = -0.25;
            scene.add(grid);

            // PARÇALARA DOKUNMA
            const raycaster = new THREE.Raycaster();
            const pointer = new THREE.Vector2();

            renderer.domElement.addEventListener(
                "pointerdown",
                event => {
                    const rect =
                        renderer.domElement.getBoundingClientRect();

                    pointer.x =
                        ((event.clientX - rect.left) /
                        rect.width) * 2 - 1;

                    pointer.y =
                        -((event.clientY - rect.top) /
                        rect.height) * 2 + 1;

                    raycaster.setFromCamera(pointer, camera);

                    const hits = raycaster.intersectObjects(
                        clickableParts
                    );

                    if (hits.length > 0) {
                        const part = hits[0].object;

                        document.getElementById(
                            "cnc3d-title"
                        ).textContent = part.userData.name;

                        document.getElementById(
                            "cnc3d-description"
                        ).textContent = part.userData.description;
                    }
                }
            );

            // EKRAN BOYUTUNA UYUM
            function resize() {
                const width = viewer.clientWidth;
                const height = viewer.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;
                camera.updateProjectionMatrix();

                renderer.setSize(width, height);
            }

            const observer = new ResizeObserver(resize);
            observer.observe(viewer);
            resize();

            // ANİMASYON
            function animate() {
                requestAnimationFrame(animate);
                controls.update();
                renderer.render(scene, camera);
            }

            animate();

        } catch (error) {
            console.error("3D model hatası:", error);
            started = false;

            viewer.innerHTML =
                '<p style="padding:20px;color:#ff8c32;">3D model yüklenemedi. İnternet bağlantısını kontrol et.</p>';
        }
    }

    // 3D BÖLÜMÜ GÖRÜNÜR OLUNCA BAŞLAT
    const visibilityObserver = new IntersectionObserver(
        entries => {
            if (entries[0].isIntersecting) {
                startCNC3D();
                visibilityObserver.disconnect();
            }
        }
    );

    visibilityObserver.observe(viewer);
})();
