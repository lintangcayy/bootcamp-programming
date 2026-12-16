const PRODUCTS = [
    {
        "id": 1,
        "name": "Knit Cardigan Earth Tone",
        "description": "Outer rajut ringan bernuansa hangat dengan potongan nyaman untuk aktivitas harian.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
        "price": 145000
    },
    {
        "id": 2,
        "name": "Minimalist Leather Tote Bag",
        "description": "Tas jinjing berkapasitas lega dengan desain minimalis untuk kebutuhan sehari-hari.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
        "price": 215000
    },
    {
        "id": 3,
        "name": "Wireless Mechanical Keyboard",
        "description": "Keyboard nirkabel ringkas dengan keycaps nyaman untuk mengetik kode dan dokumen.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        "price": 320000
    },
    {
        "id": 4,
        "name": "Over-Ear Wireless Headphones",
        "description": "Headphone nirkabel dengan bantalan empuk dan suara jernih untuk fokus mendengarkan.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        "price": 385000
    },
    {
        "id": 5,
        "name": "Insulated Stainless Tumbler",
        "description": "Tumbler stainless steel berdinding ganda untuk menjaga suhu minuman lebih lama.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
        "price": 135000
    },
    {
        "id": 6,
        "name": "Classic Straight Denim Jeans",
        "description": "Celana denim potongan lurus berbahan katun tebal yang rapi dan mudah dipadupadankan.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
        "price": 194000
    },
    {
        "id": 7,
        "name": "Gold Analog Wristwatch",
        "description": "Jam tangan analog bernuansa emas klasik dengan dial bersih dan strap nyaman.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
        "price": 180000
    },
    {
        "id": 8,
        "name": "Desk Organizer & Notebook Set",
        "description": "Paket buku catatan garis dan perlengkapan meja kerja untuk mencatat rencana proyek.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
        "price": 100000
    },
    {
        "id": 9,
        "name": "Portable Fast Powerbank",
        "description": "Powerbank berkapasitas praktis dengan pengisian cepat untuk mendukung mobilitas harian.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
        "price": 224000
    },
    {
        "id": 10,
        "name": "Ceramic Pour-Over Mug",
        "description": "Cangkir keramik tebal bernuansa hangat yang nyaman untuk kopi atau teh pagi.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
        "price": 84000
    },
    {
        "id": 11,
        "name": "Relaxed Linen Shirt",
        "description": "Kemeja katun linen adem dengan jatuh kain lembut untuk gaya kasual maupun semi-formal.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
        "price": 169000
    },
    {
        "id": 12,
        "name": "Classic Acetate Sunglasses",
        "description": "Kacamata hitam frame asetat dengan lensa perlindungan UV untuk aktivitas luar ruang.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
        "price": 135000
    },
    {
        "id": 13,
        "name": "Felt Laptop Sleeve 14 Inch",
        "description": "Sleeve laptop berbahan felt lembut dengan lapisan pelindung bagian dalam.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",
        "price": 139000
    },
    {
        "id": 14,
        "name": "USB-C Multiport Hub",
        "description": "Hub USB-C ringkas dengan port tambahan untuk menghubungkan perangkat eksternal dan display.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
        "price": 255000
    },
    {
        "id": 15,
        "name": "Aromatherapy Reed Diffuser",
        "description": "Pengharum ruangan reed diffuser dengan aroma lembut untuk menciptakan suasana tenang.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
        "price": 125000
    },
    {
        "id": 16,
        "name": "Structured Crop Jacket",
        "description": "Jaket berpotongan rapi yang memberi siluet tegas dan serbaguna untuk berbagai acara.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        "price": 244000
    },
    {
        "id": 17,
        "name": "Compact Card Holder",
        "description": "Dompet kartu ramping dengan beberapa slot terorganisir untuk kartu identitas dan ATM.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
        "price": 100000
    },
    {
        "id": 18,
        "name": "Ergonomic Wireless Mouse",
        "description": "Mouse nirkabel ergonomis dengan klik senyap dan presisi nyaman untuk kerja panjang.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
        "price": 154000
    },
    {
        "id": 19,
        "name": "True Wireless Earbuds",
        "description": "Earbuds nirkabel ringan dengan casing pengisian saku untuk panggilan dan audio harian.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        "price": 244000
    },
    {
        "id": 20,
        "name": "Waffle Cotton Bath Towel",
        "description": "Handuk katun tekstur waffle yang cepat menyerap air dan terasa ringan di kulit.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=800&q=80",
        "price": 144000
    },
    {
        "id": 21,
        "name": "Pleated Midi Skirt",
        "description": "Rok midi berwiru halus dengan pinggang elastis yang nyaman dipakai seharian.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
        "price": 155000
    },
    {
        "id": 22,
        "name": "Woven Canvas Belt",
        "description": "Ikat pinggang kanvas anyam dengan kepala gesper logam yang kokoh dan kasual.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
        "price": 99000
    },
    {
        "id": 23,
        "name": "Extended Desk Mat",
        "description": "Alas meja lebar berpermukaan halus yang menjaga stabilitas mouse dan keyboard.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=800&q=80",
        "price": 129000
    },
    {
        "id": 24,
        "name": "Compact Bluetooth Speaker",
        "description": "Speaker portabel bertenaga jernih dengan ukuran ringkas untuk ruangan maupun meja kerja.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        "price": 289000
    },
    {
        "id": 25,
        "name": "Minimalist Ceramic Vase",
        "description": "Vas keramik dekoratif berbentuk bersih untuk mempercantik sudut meja atau rak.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80",
        "price": 139000
    },
    {
        "id": 26,
        "name": "Everyday Cotton Tee Series 1",
        "description": "Kaos katun lembut dengan jahitan rapi yang menjadi dasar nyaman untuk gaya santai.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        "price": 114000
    },
    {
        "id": 27,
        "name": "Crossbody Sling Pouch Series 1",
        "description": "Tas selempang ringkas dengan kompartemen utama untuk ponsel, kunci, dan dompet.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        "price": 174000
    },
    {
        "id": 28,
        "name": "Aluminum Laptop Stand Series 1",
        "description": "Dudukan laptop kokoh untuk posisi layar lebih sejajar mata dan sirkulasi udara baik.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
        "price": 210000
    },
    {
        "id": 29,
        "name": "Braided USB-C Cable 1.5m Series 1",
        "description": "Kabel data dan pengisian daya berlapis anyaman kuat dengan konektor presisi.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        "price": 94000
    },
    {
        "id": 30,
        "name": "Linen Cushion Cover Series 1",
        "description": "Sarung bantal sofa berbahan linen natural dengan ritsleting tersembunyi yang rapi.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
        "price": 110000
    },
    {
        "id": 31,
        "name": "Tailored Chino Trousers Series 2",
        "description": "Celana chino potongan bersih dengan bahan stretch ringan untuk mobilitas harian.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
        "price": 205000
    },
    {
        "id": 32,
        "name": "Minimalist Hoop Earrings Series 2",
        "description": "Anting hoop berdesain simpel dengan finishing halus untuk tampilan sehari-hari.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
        "price": 99000
    },
    {
        "id": 33,
        "name": "Dot Grid Planner Journal Series 2",
        "description": "Buku planner dot-grid tebal untuk sketsa alur kerja, wireframe, dan catatan harian.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
        "price": 119000
    },
    {
        "id": 34,
        "name": "Desktop Condenser Microphone Series 2",
        "description": "Mikrofon meja dengan tangkapan suara jelas untuk rapat daring dan rekaman.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
        "price": 325000
    },
    {
        "id": 35,
        "name": "Glass Pantry Jar Set Series 2",
        "description": "Toples kaca tutup kedap udara untuk menyimpan biji kopi, teh, atau camilan kering.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80",
        "price": 135000
    },
    {
        "id": 36,
        "name": "Soft Fleece Hoodie Series 3",
        "description": "Hoodie bahan fleece hangat dengan saku depan fungsional untuk cuaca sejuk.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
        "price": 230000
    },
    {
        "id": 37,
        "name": "Textured Pashmina Scarf Series 3",
        "description": "Pashmina bertekstur lembut dengan daya jatuh rapi dan mudah dibentuk.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
        "price": 100000
    },
    {
        "id": 38,
        "name": "Cable Management Pouch Series 3",
        "description": "Organizer kabel dan charger dengan sekat elastis agar aksesori tidak berantakan.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
        "price": 114000
    },
    {
        "id": 39,
        "name": "Smart Fitness Band Series 3",
        "description": "Gelang pintar ringan untuk memantau langkah harian, waktu aktivitas, dan notifikasi.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80",
        "price": 294000
    },
    {
        "id": 40,
        "name": "Scented Soy Wax Candle Series 3",
        "description": "Lilin aromaterapi berbahan soy wax dengan pembakaran bersih dan aroma menenangkan.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80",
        "price": 130000
    },
    {
        "id": 41,
        "name": "Ribbed Knit Top Series 4",
        "description": "Atasan rajut rib elastis yang pas di badan dan cocok untuk layering.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
        "price": 159000
    },
    {
        "id": 42,
        "name": "Everyday Canvas Cap Series 4",
        "description": "Topi kasual dengan pengaturan ukuran belakang yang nyaman untuk beraktivitas.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
        "price": 115000
    },
    {
        "id": 43,
        "name": "Minimalist Pen & Marker Set Series 4",
        "description": "Set pulpen tinta lancar dengan desain bodi nyaman digenggam untuk mencatat cepat.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80",
        "price": 99000
    },
    {
        "id": 44,
        "name": "1080p Webcam Clip Series 4",
        "description": "Webcam ringkas dengan klip stabil untuk panggilan video dan presentasi daring.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80",
        "price": 275000
    },
    {
        "id": 45,
        "name": "Bamboo Serving Tray Series 4",
        "description": "Nampan kayu bambu ringan dengan pegangan samping untuk menyajikan minuman atau camilan.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
        "price": 165000
    },
    {
        "id": 46,
        "name": "Lightweight Windbreaker Series 5",
        "description": "Jaket windbreaker ringan tahan angin yang praktis dibawa saat bepergian.",
        "category": "Apparel",
        "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
        "price": 255000
    },
    {
        "id": 47,
        "name": "Travel Passport Sleeve Series 5",
        "description": "Sarung paspor dan dokumen perjalanan tipis dengan ruang tiket dan kartu.",
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        "price": 144000
    },
    {
        "id": 48,
        "name": "Study Desk Lamp Series 5",
        "description": "Lampu meja dengan pencahayaan terang merata dan desain ringkas untuk ruang belajar.",
        "category": "Workspace",
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
        "price": 210000
    },
    {
        "id": 49,
        "name": "Mini Handheld Fan Series 5",
        "description": "Kipas genggam isi ulang dengan beberapa tingkat kecepatan angin untuk cuaca panas.",
        "category": "Electronics",
        "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
        "price": 144000
    },
    {
        "id": 50,
        "name": "Microfiber Drying Mat Series 5",
        "description": "Keset pengering piring berdaya serap tinggi yang mudah dilipat dan disimpan.",
        "category": "Home & Living",
        "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
        "price": 110000
    }
];

const CATEGORY_VARIANTS = {
    "Apparel": {
        colors: ["Hitam", "Cream", "Coklat Tua", "Army Green"],
        sizes: ["S", "M", "L", "XL"]
    },
    "Accessories": {
        colors: ["Hitam", "Coklat Tua", "Emas", "Cream"],
        sizes: ["All Size"]
    },
    "Workspace": {
        colors: ["Hitam", "Abu-Abu", "Putih", "Cream"],
        sizes: ["Standar", "Compact"]
    },
    "Electronics": {
        colors: ["Hitam", "Putih", "Navy", "Abu-Abu"],
        sizes: ["Standar"]
    },
    "Home & Living": {
        colors: ["Cream", "Putih", "Coklat Tua", "Sage"],
        sizes: ["Standar", "Large"]
    }
};

function getProductVariants(product) {
    const preset = CATEGORY_VARIANTS[product.category] || {
        colors: ["Hitam", "Putih", "Cream"],
        sizes: ["Standar"]
    };
    return {
        colors: product.colors || preset.colors,
        sizes: product.sizes || preset.sizes
    };
}

const SHIPPING_COST = 15000;

let state = {
    searchQuery: "",
    category: "all",
    sortBy: "default",
    currentPage: 1,
    perPage: 9,
    cart: [],
    directBuyItem: null
};

const els = {
    searchInput: document.getElementById("searchInput"),
    categoryFilter: document.getElementById("categoryFilter"),
    priceSort: document.getElementById("priceSort"),
    perPageSelect: document.getElementById("perPageSelect"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    productsGrid: document.getElementById("productsGrid"),
    paginationContainer: document.getElementById("paginationContainer"),
    resultInfo: document.getElementById("resultInfo"),
    catalogSummary: document.getElementById("catalogSummary"),
    cartToastAlert: document.getElementById("cartToastAlert"),
    navCartCount: document.getElementById("navCartCount"),
    cartTotalItemsLabel: document.getElementById("cartTotalItemsLabel"),
    cartItemsList: document.getElementById("cartItemsList"),
    cartSubtotalText: document.getElementById("cartSubtotalText"),
    cartShippingText: document.getElementById("cartShippingText"),
    cartGrandTotalText: document.getElementById("cartGrandTotalText"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    checkoutModalEl: document.getElementById("checkoutModal"),
    checkoutSummaryItems: document.getElementById("checkoutSummaryItems"),
    checkoutTotalText: document.getElementById("checkoutTotalText"),
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutConfirmation: document.getElementById("checkoutConfirmation"),
    confirmOrderBtn: document.getElementById("confirmOrderBtn")
};

function formatIDR(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

function showToast(msg) {
    if (!els.cartToastAlert) return;
    els.cartToastAlert.textContent = msg;
    els.cartToastAlert.classList.remove("d-none");
    clearTimeout(showToast._timeout);
    showToast._timeout = setTimeout(() => {
        els.cartToastAlert.classList.add("d-none");
    }, 2200);
}

function getFilteredAndSortedProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
        const matchesCategory = state.category === "all" || item.category === state.category;
        const matchesSearch = !query ||
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (state.sortBy === "price-asc") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
        sorted.sort((a, b) => b.price - a.price);
    } else {
        sorted.sort((a, b) => a.id - b.id);
    }

    return sorted;
}

function renderCatalog() {
    const items = getFilteredAndSortedProducts();
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / state.perPage));

    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }

    const startIdx = (state.currentPage - 1) * state.perPage;
    const endIdx = Math.min(startIdx + state.perPage, totalItems);
    const pageItems = items.slice(startIdx, endIdx);

    els.catalogSummary.textContent = `Total database: ${PRODUCTS.length} produk`;

    if (totalItems === 0) {
        els.resultInfo.textContent = "Menampilkan 0 produk";
        els.productsGrid.innerHTML = `
            <div class="col-12">
                <div class="card border-0 shadow-sm p-4 text-center">
                    <p class="mb-2 fw-semibold">Produk tidak ditemukan</p>
                    <p class="small text-muted mb-3">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
                    <div>
                        <button type="button" class="btn btn-sm btn-store-primary" id="emptyResetBtn">Reset Filter</button>
                    </div>
                </div>
            </div>
        `;
        const emptyResetBtn = document.getElementById("emptyResetBtn");
        if (emptyResetBtn) {
            emptyResetBtn.addEventListener("click", resetAllFilters);
        }
        els.paginationContainer.innerHTML = "";
        return;
    }

    els.resultInfo.textContent = `Menampilkan ${startIdx + 1}-${endIdx} dari ${totalItems} produk (Halaman ${state.currentPage} / ${totalPages})`;

    els.productsGrid.innerHTML = pageItems.map((product) => `
        <div class="col-12 col-sm-6 col-lg-4">
            <div class="card product-card h-100 shadow-sm">
                <div class="product-img-box">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="card-body d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="product-cat-pill">${product.category}</span>
                            <span class="small text-muted">#${product.id}</span>
                        </div>
                        <h2 class="h6 fw-bold mb-1">${product.name}</h2>
                        <p class="product-desc mb-3">${product.description}</p>
                    </div>

                    <div>
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label for="colorSelect-${product.id}" class="form-label small text-muted mb-1">Warna</label>
                                <select class="form-select form-select-sm variant-color" id="colorSelect-${product.id}" data-id="${product.id}">
                                    ${getProductVariants(product).colors.map((c) => `<option value="${c}">${c}</option>`).join("")}
                                </select>
                            </div>
                            <div class="col-6">
                                <label for="sizeSelect-${product.id}" class="form-label small text-muted mb-1">Ukuran</label>
                                <select class="form-select form-select-sm variant-size" id="sizeSelect-${product.id}" data-id="${product.id}">
                                    ${getProductVariants(product).sizes.map((s) => `<option value="${s}">${s}</option>`).join("")}
                                </select>
                            </div>
                        </div>

                        <div class="d-flex align-items-center justify-content-between gap-2 pt-2 border-top">
                            <span class="store-price text-nowrap">${formatIDR(product.price)}</span>
                            <div class="d-flex align-items-center gap-1">
                                <button type="button" class="btn btn-sm btn-outline-secondary buy-now-btn" data-id="${product.id}">
                                    Beli
                                </button>
                                <button type="button" class="btn btn-sm btn-store-primary add-cart-btn" data-id="${product.id}">
                                    <i class="bi bi-cart-plus me-1"></i> Tambah
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join("");

    els.productsGrid.querySelectorAll(".add-cart-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-id"));
            const colorEl = document.getElementById(`colorSelect-${id}`);
            const sizeEl = document.getElementById(`sizeSelect-${id}`);
            const selectedColor = colorEl ? colorEl.value : "Default";
            const selectedSize = sizeEl ? sizeEl.value : "Standar";
            addToCart(id, selectedColor, selectedSize);
        });
    });

    els.productsGrid.querySelectorAll(".buy-now-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-id"));
            const product = PRODUCTS.find((p) => p.id === id);
            if (!product) return;

            const colorEl = document.getElementById(`colorSelect-${id}`);
            const sizeEl = document.getElementById(`sizeSelect-${id}`);
            const selectedColor = colorEl ? colorEl.value : "Default";
            const selectedSize = sizeEl ? sizeEl.value : "Standar";

            state.directBuyItem = {
                product,
                color: selectedColor,
                size: selectedSize,
                qty: 1
            };

            const modalInstance = bootstrap.Modal.getOrCreateInstance(els.checkoutModalEl);
            modalInstance.show();
        });
    });

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    if (totalPages <= 1) {
        els.paginationContainer.innerHTML = "";
        return;
    }

    let html = `
        <li class="page-item ${state.currentPage === 1 ? "disabled" : ""}">
            <button class="page-link" type="button" data-page="${state.currentPage - 1}" aria-label="Sebelumnya">
                <i class="bi bi-chevron-left"></i>
            </button>
        </li>
    `;

    for (let page = 1; page <= totalPages; page++) {
        html += `
            <li class="page-item ${page === state.currentPage ? "active" : ""}">
                <button class="page-link" type="button" data-page="${page}">${page}</button>
            </li>
        `;
    }

    html += `
        <li class="page-item ${state.currentPage === totalPages ? "disabled" : ""}">
            <button class="page-link" type="button" data-page="${state.currentPage + 1}" aria-label="Berikutnya">
                <i class="bi bi-chevron-right"></i>
            </button>
        </li>
    `;

    els.paginationContainer.innerHTML = html;

    els.paginationContainer.querySelectorAll("button.page-link").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetPage = Number(btn.getAttribute("data-page"));
            if (targetPage >= 1 && targetPage <= totalPages && targetPage !== state.currentPage) {
                state.currentPage = targetPage;
                renderCatalog();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    });
}

function buildVariantKey(productId, color, size) {
    return `${productId}__${color}__${size}`;
}

function addToCart(productId, selectedColor = "Default", selectedSize = "Standar") {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const variantKey = buildVariantKey(productId, selectedColor, selectedSize);
    const existing = state.cart.find((entry) => entry.variantKey === variantKey);
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({
            variantKey,
            product,
            color: selectedColor,
            size: selectedSize,
            qty: 1
        });
    }

    renderCart();
    showToast(`"${product.name}" (${selectedColor}, ${selectedSize}) ditambahkan ke keranjang.`);
}

function updateCartQty(variantKey, delta) {
    const idx = state.cart.findIndex((entry) => entry.variantKey === variantKey);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
    }
    renderCart();
}

function removeCartItem(variantKey) {
    state.cart = state.cart.filter((entry) => entry.variantKey !== variantKey);
    renderCart();
}

function renderCart() {
    let itemCount = 0;
    let subtotal = 0;

    if (state.cart.length === 0) {
        els.cartItemsList.innerHTML = `
            <div class="text-center py-5 text-muted small">
                <i class="bi bi-bag-x fs-3 d-block mb-2"></i>
                Keranjang masih kosong. Klik tombol <strong>Tambah</strong> pada produk.
            </div>
        `;
    } else {
        els.cartItemsList.innerHTML = state.cart.map((entry) => {
            const lineTotal = entry.product.price * entry.qty;
            itemCount += entry.qty;
            subtotal += lineTotal;

            return `
                <div class="d-flex align-items-center justify-content-between gap-2 py-2 border-bottom">
                    <div class="d-flex align-items-center gap-2 min-w-0">
                        <img src="${entry.product.image}" alt="${entry.product.name}" class="cart-thumb">
                        <div class="text-truncate">
                            <div class="small fw-bold text-truncate">${entry.product.name}</div>
                            <div class="small text-muted text-truncate">Warna: ${entry.color} &bull; Ukuran: ${entry.size}</div>
                            <div class="small text-muted">${formatIDR(entry.product.price)} &times; ${entry.qty}</div>
                            <div class="small fw-semibold store-price">${formatIDR(lineTotal)}</div>
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-1 flex-shrink-0">
                        <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 qty-dec" data-key="${entry.variantKey}">-</button>
                        <span class="small fw-semibold px-1">${entry.qty}</span>
                        <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 qty-inc" data-key="${entry.variantKey}">+</button>
                        <button type="button" class="btn btn-sm btn-link text-danger p-0 ms-1 qty-del" data-key="${entry.variantKey}" aria-label="Hapus">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    els.cartItemsList.querySelectorAll(".qty-dec").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(btn.getAttribute("data-key"), -1));
    });
    els.cartItemsList.querySelectorAll(".qty-inc").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(btn.getAttribute("data-key"), 1));
    });
    els.cartItemsList.querySelectorAll(".qty-del").forEach((btn) => {
        btn.addEventListener("click", () => removeCartItem(btn.getAttribute("data-key")));
    });

    const shipping = subtotal > 0 ? SHIPPING_COST : 0;
    const grandTotal = subtotal + shipping;

    els.navCartCount.textContent = String(itemCount);
    els.cartTotalItemsLabel.textContent = `${itemCount} item dipilih`;
    els.cartSubtotalText.textContent = formatIDR(subtotal);
    els.cartShippingText.textContent = formatIDR(shipping);
    els.cartGrandTotalText.textContent = formatIDR(grandTotal);
    els.proceedCheckoutBtn.disabled = state.cart.length === 0;
}

function resetAllFilters() {
    state.searchQuery = "";
    state.category = "all";
    state.sortBy = "default";
    state.currentPage = 1;

    els.searchInput.value = "";
    els.categoryFilter.value = "all";
    els.priceSort.value = "default";
    renderCatalog();
}

els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    state.currentPage = 1;
    renderCatalog();
});

els.categoryFilter.addEventListener("change", (e) => {
    state.category = e.target.value;
    state.currentPage = 1;
    renderCatalog();
});

els.priceSort.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    state.currentPage = 1;
    renderCatalog();
});

els.perPageSelect.addEventListener("change", (e) => {
    state.perPage = Number(e.target.value);
    state.currentPage = 1;
    renderCatalog();
});

els.resetFiltersBtn.addEventListener("click", resetAllFilters);

els.clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    renderCart();
    showToast("Keranjang berhasil dikosongkan.");
});

if (els.checkoutModalEl) {
    els.checkoutModalEl.addEventListener("hidden.bs.modal", () => {
        state.directBuyItem = null;
    });

    els.checkoutModalEl.addEventListener("show.bs.modal", () => {
        els.checkoutConfirmation.classList.add("d-none");
        els.checkoutConfirmation.innerHTML = "";
        if (els.confirmOrderBtn) {
            els.confirmOrderBtn.classList.remove("d-none");
        }

        const itemsToCheckout = state.directBuyItem ? [state.directBuyItem] : state.cart;

        let subtotal = 0;
        els.checkoutSummaryItems.innerHTML = itemsToCheckout.map((entry) => {
            const lineTotal = entry.product.price * entry.qty;
            subtotal += lineTotal;
            return `
                <div class="d-flex justify-content-between py-1">
                    <span>${entry.product.name} <span class="text-muted">[${entry.color}, ${entry.size}]</span> (${entry.qty}x)</span>
                    <span class="fw-semibold">${formatIDR(lineTotal)}</span>
                </div>
            `;
        }).join("");

        const shipping = subtotal > 0 ? SHIPPING_COST : 0;
        const grandTotal = subtotal + shipping;

        els.checkoutSummaryItems.innerHTML += `
            <div class="d-flex justify-content-between py-1 text-muted">
                <span>Biaya Kirim</span>
                <span>${formatIDR(shipping)}</span>
            </div>
        `;
        els.checkoutTotalText.textContent = formatIDR(grandTotal);
    });
}

if (els.checkoutForm) {
    els.checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const isDirectBuy = Boolean(state.directBuyItem);
        if (!isDirectBuy && state.cart.length === 0) return;

        const name = document.getElementById("customerName").value.trim();
        const payment = document.getElementById("paymentMethod").value;
        const totalStr = els.checkoutTotalText.textContent;
        const orderId = "INV-" + Math.floor(100000 + Math.random() * 900000);

        let paymentDetailHtml = "";

        if (payment === "Transfer Bank") {
            paymentDetailHtml = `
                <div class="mt-2 pt-2 border-top">
                    <div class="fw-semibold mb-1">Nomor Rekening Tujuan Transfer:</div>
                    <div>BCA: <strong>1234-5678-90</strong> a.n. <strong>LuminaStore Official</strong></div>
                    <div>Mandiri: <strong>1370-0987-6543-2</strong> a.n. <strong>LuminaStore Official</strong></div>
                    <div class="text-muted mt-1">Nominal transfer: <strong>${totalStr}</strong> (Cantumkan <strong>${orderId}</strong>)</div>
                </div>
            `;
        } else if (payment === "E-Wallet") {
            paymentDetailHtml = `
                <div class="mt-2 pt-2 border-top">
                    <div class="fw-semibold mb-1">Nomor E-Wallet Tujuan Pembayaran:</div>
                    <div>DANA / OVO / GoPay: <strong>0812-3456-7890</strong> a.n. <strong>LuminaStore Official</strong></div>
                    <div class="text-muted mt-1">Nominal kirim: <strong>${totalStr}</strong> (Catatan: <strong>${orderId}</strong>)</div>
                </div>
            `;
        } else if (payment === "QRIS") {
            paymentDetailHtml = `
                <div class="mt-2 pt-2 border-top text-center">
                    <div class="fw-semibold mb-2">Scan Kode QRIS Berikut:</div>
                    <div class="d-inline-block p-2 bg-white border rounded">
                        <svg width="148" height="148" viewBox="0 0 148 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QRIS Pembayaran">
                            <rect width="148" height="148" fill="#ffffff"/>
                            <rect x="10" y="10" width="36" height="36" fill="none" stroke="#211720" stroke-width="6"/>
                            <rect x="20" y="20" width="16" height="16" fill="#211720"/>
                            <rect x="102" y="10" width="36" height="36" fill="none" stroke="#211720" stroke-width="6"/>
                            <rect x="112" y="20" width="16" height="16" fill="#211720"/>
                            <rect x="10" y="102" width="36" height="36" fill="none" stroke="#211720" stroke-width="6"/>
                            <rect x="20" y="112" width="16" height="16" fill="#211720"/>
                            <rect x="56" y="14" width="8" height="8" fill="#211720"/>
                            <rect x="72" y="14" width="8" height="8" fill="#211720"/>
                            <rect x="84" y="22" width="8" height="8" fill="#211720"/>
                            <rect x="56" y="30" width="16" height="8" fill="#211720"/>
                            <rect x="78" y="38" width="8" height="8" fill="#211720"/>
                            <rect x="14" y="56" width="8" height="8" fill="#211720"/>
                            <rect x="30" y="56" width="8" height="8" fill="#211720"/>
                            <rect x="46" y="64" width="16" height="8" fill="#211720"/>
                            <rect x="70" y="56" width="8" height="16" fill="#211720"/>
                            <rect x="88" y="64" width="16" height="8" fill="#211720"/>
                            <rect x="114" y="56" width="16" height="8" fill="#211720"/>
                            <rect x="122" y="72" width="8" height="8" fill="#211720"/>
                            <rect x="22" y="78" width="16" height="8" fill="#211720"/>
                            <rect x="52" y="84" width="8" height="8" fill="#211720"/>
                            <rect x="68" y="84" width="16" height="8" fill="#211720"/>
                            <rect x="96" y="84" width="8" height="16" fill="#211720"/>
                            <rect x="112" y="92" width="16" height="8" fill="#211720"/>
                            <rect x="56" y="104" width="8" height="8" fill="#211720"/>
                            <rect x="72" y="112" width="16" height="8" fill="#211720"/>
                            <rect x="96" y="112" width="8" height="8" fill="#211720"/>
                            <rect x="114" y="114" width="16" height="16" fill="#211720"/>
                            <rect x="56" y="124" width="24" height="8" fill="#211720"/>
                            <rect x="88" y="128" width="16" height="8" fill="#211720"/>
                        </svg>
                    </div>
                    <div class="small fw-semibold mt-1">NMID: ID1026LUMINASTORE &bull; ${orderId}</div>
                    <div class="small text-muted">Total bayar: <strong>${totalStr}</strong></div>
                </div>
            `;
        }

        els.checkoutConfirmation.classList.remove("d-none");
        els.checkoutConfirmation.innerHTML = `
            <strong>Pesanan ${orderId} berhasil dibuat!</strong><br>
            Penerima: <strong>${name}</strong> &bull; Pembayaran: <strong>${payment}</strong> &bull; Total: <strong>${totalStr}</strong>.
            ${paymentDetailHtml}
        `;

        if (els.confirmOrderBtn) {
            els.confirmOrderBtn.classList.add("d-none");
        }

        if (isDirectBuy) {
            state.directBuyItem = null;
        } else {
            state.cart = [];
            renderCart();
        }
        els.checkoutForm.reset();
    });
}

renderCatalog();
renderCart();