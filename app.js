// ============================================================
//  BEEF BURGER — app.js
//  ⚠️  غيّر رقم الواتساب
// ============================================================
const WHATSAPP_NUMBER = "9647838300705";

// ============================================================
//  MENU DATA — مقسّم لفئات
// ============================================================
const categories = [
  {
    id: "burgers",
    name: "🍔 البرغر",
    items: [
      { id:1,  name:"برجر دجاج",   shortDesc:"برجر دجاج مشوي طازج مع خضار وصلصات",         fullDesc:"برجر دجاج مشوي طازج مع خس، طماطم، بصل، مايونيز وصلصة خاصة في خبز سمسم.",      ingredients:["دجاج مشوي","خس","طماطم","بصل","مايونيز","صلصة خاصة","خبز سمسم"], calories:"520 سعرة", time:"12 دقيقة", price:2500, img:"https://img.youm7.com/ArticleImgs/2020/1/4/44182-%D8%AE%D8%B7%D9%88%D8%A7%D8%AA-%D8%B9%D9%85%D9%84-%D8%A8%D8%B1%D8%AC%D8%B1-%D8%A7%D9%84%D8%AF%D8%AC%D8%A7%D8%AC.jpg" },
      { id:2,  name:"برجر لحم",    shortDesc:"باتي لحم بقري طازج مع جبن وخضار",             fullDesc:"باتي لحم بقري طازج 180غ مشوي مع جبن شيدر مذاب، خس، طماطم، بصل مقرمش وصلصة خاصة.", ingredients:["لحم بقري 180غ","جبن شيدر","خس","طماطم","بصل","صلصة خاصة"], calories:"650 سعرة", time:"15 دقيقة", price:3500, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
      { id:3,  name:"زنجر",        shortDesc:"فيليه دجاج مقرمش بتتبيلة الزنجر الخاصة",      fullDesc:"فيليه دجاج مقرمش بتتبيلة الزنجر المميزة مع خس طازج، طماطم، جبن وصلصة المطعم.", ingredients:["دجاج مقرمش زنجر","خس","طماطم","جبن","صلصة خاصة"], calories:"600 سعرة", time:"15 دقيقة", price:3000, img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
      { id:4,  name:"دبل برجر",    shortDesc:"باتيّان لحم بقري مع دبل جبن وصلصة BBQ",       fullDesc:"باتيّان من اللحم البقري الطازج مع طبقتين جبن شيدر، بصل مكرمل وصلصة BBQ المدخّنة.", ingredients:["لحم بقري 2×160غ","جبن شيدر×2","بصل مكرمل","صلصة BBQ","مخلل"], calories:"950 سعرة", time:"18 دقيقة", price:5000, img:"https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80" },
      { id:5,  name:"دبل زنجر",    shortDesc:"دبل فيليه زنجر مقرمش مع جبن وصلصة خاصة",     fullDesc:"فيليتان من دجاج الزنجر المقرمش مع دبل جبن، خس، طماطم وصلصة المطعم الخاصة.",    ingredients:["دجاج زنجر×2","دبل جبن","خس","طماطم","صلصة خاصة"], calories:"850 سعرة", time:"18 دقيقة", price:5000, img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80" },
    ]
  },
  {
    id: "wraps",
    name: "🌯 الرولات",
    items: [
      { id:6,  name:"فاهيتا دجاج", shortDesc:"دجاج مشوي مع خضار ملونة في خبز التورتيلا",    fullDesc:"شرائح دجاج مشوية متبّلة مع فلفل ملون، بصل، خس، طماطم وكريم تشيز في خبز تورتيلا طازج.", ingredients:["دجاج مشوي","فلفل ملون","بصل","خس","طماطم","كريم تشيز","تورتيلا"], calories:"480 سعرة", time:"12 دقيقة", price:2000, img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80" },
      { id:7,  name:"تويستر",      shortDesc:"دجاج مقرمش في رول مقرمش مع صلصة تويستر",      fullDesc:"قطع دجاج مقرمش في خبز التورتيلا مع خس طازج، طماطم، جبن مبشور وصلصة التويستر الخاصة.", ingredients:["دجاج مقرمش","خس","طماطم","جبن مبشور","صلصة تويستر","تورتيلا"], calories:"520 سعرة", time:"12 دقيقة", price:2500, img:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80" },
      { id:8,  name:"كرسبي رول",   shortDesc:"رول دجاج مقرمش بتتبيلة مميزة",                fullDesc:"رول دجاج مقرمش ذهبي اللون بتتبيلة مميزة، محشو بالجبن والخضار وصلصة الثوم.",     ingredients:["دجاج مقرمش","جبن","خضار","صلصة ثوم","عجينة مقرمشة"], calories:"450 سعرة", time:"10 دقيقة", price:3000, img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80" },
    ]
  },
  {
    id: "rice",
    name: "🍚 الريزو",
    items: [
      { id:9,  name:"ريزو",        shortDesc:"أرز بسمتي مع دجاج مشوي وصلصة المطعم",         fullDesc:"أرز بسمتي طويل الحبة مطبوخ بتوابل خاصة، مع قطع دجاج مشوية وصلصة الكريمة البيضاء.", ingredients:["أرز بسمتي","دجاج مشوي","صلصة كريمة","توابل خاصة","زعتر"], calories:"680 سعرة", time:"20 دقيقة", price:2500, img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80" },
      { id:10, name:"ريزو دبل",    shortDesc:"ريزو بحجم أكبر مع دبل دجاج وصلصة فاخرة",      fullDesc:"حجم عائلي من الريزو مع ضعف كمية الدجاج المشوي وصلصة الكريمة الفاخرة.",           ingredients:["أرز بسمتي كبير","دجاج مشوي دبل","صلصة كريمة فاخرة","توابل"], calories:"1100 سعرة", time:"25 دقيقة", price:4500, img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80" },
    ]
  },
  {
    id: "pizza",
    name: "🍕 البيتزا",
    items: [
      { id:11, name:"بيتزا",       shortDesc:"بيتزا طازجة بمكوّنات متنوعة وعجينة مقرمشة",   fullDesc:"بيتزا طازجة بعجينة مقرمشة محضّرة يومياً، مع صلصة الطماطم، جبن الموتزاريلا، زيتون، فلفل ملون وبصل.", ingredients:["عجينة طازجة","صلصة طماطم","موتزاريلا","زيتون","فلفل ملون","بصل"], calories:"800 سعرة", time:"25 دقيقة", price:5000, img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" },
    ]
  },
  {
    id: "extras",
    name: "🍟 الإضافات",
    items: [
      { id:12, name:"ناكيت كرسبي", shortDesc:"قطع دجاج مقرمشة صغيرة — وجبة خفيفة لذيذة",   fullDesc:"قطع دجاج مقرمشة ذهبية اللون متبّلة بتوابل المطعم الخاصة. مثالية كوجبة خفيفة أو إضافة.", ingredients:["دجاج مقرمش","توابل خاصة","صلصة غمس"], calories:"320 سعرة", time:"8 دقيقة",  price:1000, img:"https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80" },
      { id:13, name:"بطاطس صغير",  shortDesc:"بطاطس مقلية مقرمشة حجم صغير",                 fullDesc:"بطاطس مقلية ذهبية مقرمشة من الخارج وطرية من الداخل، مع كاتشب.",                 ingredients:["بطاطس طازجة","زيت نباتي","ملح","كاتشب"], calories:"280 سعرة", time:"8 دقيقة",  price:1000, img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
      { id:14, name:"بطاطس كبير",  shortDesc:"بطاطس مقلية مقرمشة حجم كبير",                 fullDesc:"حجم عائلي من البطاطس المقلية الذهبية المقرمشة مع كاتشب ومايونيز.",               ingredients:["بطاطس طازجة كبير","زيت نباتي","ملح","كاتشب","مايونيز"], calories:"480 سعرة", time:"8 دقيقة",  price:2000, img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&q=80" },
      { id:15, name:"بطاطس بل جبن",shortDesc:"بطاطس مقرمشة مع صلصة الجبن الكريمية",         fullDesc:"بطاطس مقلية مقرمشة مغطاة بصلصة الجبن الكريمية الدافئة.",                        ingredients:["بطاطس مقلية","صلصة جبن كريمية","جبن مبشور"], calories:"580 سعرة", time:"10 دقيقة", price:2500, img:"https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&q=80" },
      { id:16, name:"بطاطس دايمنت",shortDesc:"بطاطس دايمنت مقرمشة بشكل مميز",               fullDesc:"بطاطس دايمنت ذهبية اللون بشكل مربعات مقرمشة مع صلصة خاصة.",                    ingredients:["بطاطس دايمنت","زيت نباتي","توابل","صلصة خاصة"], calories:"420 سعرة", time:"10 دقيقة", price:2500, img:"https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=600&q=80" },
      { id:17, name:"بطاطس مع دجاج",shortDesc:"بطاطس مقرمشة مع قطع دجاج مشوية",            fullDesc:"بطاطس مقلية مقرمشة مع قطع دجاج مشوية متبّلة وصلصة الكريمة.",                   ingredients:["بطاطس مقلية","قطع دجاج مشوي","صلصة كريمة","توابل"], calories:"650 سعرة", time:"12 دقيقة", price:3500, img:"https://images.unsplash.com/photo-1598679253544-2c97992403ea?w=600&q=80" },
      { id:18, name:"بيبسي",       shortDesc:"مشروب بيبسي بارد — 330مل",                    fullDesc:"علبة بيبسي مثلجة وباردة 330مل.",                                                ingredients:["بيبسي 330مل"], calories:"150 سعرة", time:"فوري", price:500, img:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&q=80" },
    ]
  },
];

// Flat list for cart/modal lookup
const menuItems = categories.flatMap(c => c.items);

let cart = [];
let activeCategory = "burgers";

function fmt(n) { return n.toLocaleString("ar-IQ") + " دينار"; }

// ---- RENDER MENU ----
function renderMenu() {
  // Render category tabs
  const tabsEl = document.getElementById("categoryTabs");
  tabsEl.innerHTML = categories.map(cat => `
    <button class="cat-tab ${cat.id === activeCategory ? 'active' : ''}"
      onclick="switchCategory('${cat.id}')">
      ${cat.name}
    </button>
  `).join("");

  // Render items for active category
  const cat = categories.find(c => c.id === activeCategory);
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = cat.items.map(item => `
    <div class="menu-card" id="card-${item.id}">
      <div class="card-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy"
          onerror="this.parentElement.innerHTML='<div class=card-img-fallback>🍔</div>'"/>
        <div class="card-img-overlay">
          <button class="btn-details" onclick="openModal(${item.id})">🔍 عرض التفاصيل</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.shortDesc}</div>
        <div class="card-meta">
          <span>⏱ ${item.time}</span>
          <span>🔥 ${item.calories}</span>
        </div>
        <div class="card-footer">
          <div class="card-price">${fmt(item.price)}</div>
          <button class="btn-add" onclick="addToCart(${item.id})">+ أضف</button>
        </div>
      </div>
    </div>
  `).join("");
}

function switchCategory(id) {
  activeCategory = id;
  renderMenu();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

// ---- MODAL ----
function openModal(id) {
  const item = menuItems.find(m => m.id === id);
  if (!item) return;
  document.getElementById("modalImg").src           = item.img;
  document.getElementById("modalImg").alt           = item.name;
  document.getElementById("modalName").textContent  = item.name;
  document.getElementById("modalDesc").textContent  = item.fullDesc;
  document.getElementById("modalPrice").textContent = fmt(item.price);
  document.getElementById("modalTime").textContent  = item.time;
  document.getElementById("modalCal").textContent   = item.calories;
  document.getElementById("modalAddBtn").onclick    = () => { addToCart(id); closeModal(); };
  document.getElementById("modalIngredients").innerHTML =
    item.ingredients.map(i => `<li>${i}</li>`).join("");
  document.getElementById("modal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  document.getElementById("modal").classList.remove("open");
  document.body.style.overflow = "";
}

// ---- CART ----
function addToCart(id) {
  const item = menuItems.find(m => m.id === id);
  const ex = cart.find(c => c.id === id);
  if (ex) { ex.qty++; } else { cart.push({ id:item.id, name:item.name, price:item.price, qty:1 }); }
  renderCart();
  showToast("✅ تم إضافة " + item.name);
  document.getElementById("order-section").scrollIntoView({ behavior: "smooth" });
}
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  renderCart();
}
function removeFromCart(id) { cart = cart.filter(c => c.id !== id); renderCart(); }
function getTotal() { return cart.reduce((s,c) => s + c.price * c.qty, 0); }

function renderCart() {
  const cartEmpty    = document.getElementById("cartEmpty");
  const cartItemsEl  = document.getElementById("cartItems");
  const cartTotal    = document.getElementById("cartTotal");
  const totalPrice   = document.getElementById("totalPrice");
  const customerForm = document.getElementById("customerForm");
  if (!cart.length) {
    cartEmpty.style.display="block"; cartItemsEl.innerHTML="";
    cartTotal.style.display="none"; customerForm.style.display="none"; return;
  }
  cartEmpty.style.display="none"; cartTotal.style.display="flex";
  customerForm.style.display="flex"; totalPrice.textContent=fmt(getTotal());
  cartItemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">${fmt(c.price)} × ${c.qty} = ${fmt(c.price*c.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${c.id},-1)">−</button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="changeQty(${c.id},+1)">+</button>
        <button class="btn-remove" onclick="removeFromCart(${c.id})">🗑</button>
      </div>
    </div>`).join("");
}

// ---- WHATSAPP ----
function sendToWhatsApp() {
  if (!cart.length) { showToast("🛒 السلة فارغة!"); return; }
  const name    = document.getElementById("customerName").value.trim();
  const phone   = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const note    = document.getElementById("customerNote").value.trim();
  if (!name)  { showToast("⚠️ من فضلك أدخل اسمك"); return; }
  if (!phone) { showToast("⚠️ من فضلك أدخل رقم هاتفك"); return; }
  let msg = "🔥 *طلب جديد من BEEF BURGER*\n";
  msg += "━━━━━━━━━━━━━━━━\n";
  msg += "👤 *الاسم:* " + name + "\n📞 *الهاتف:* " + phone + "\n";
  if (address) msg += "📍 *العنوان:* " + address + "\n";
  msg += "━━━━━━━━━━━━━━━━\n🛒 *الطلبات:*\n";
  cart.forEach(c => { msg += "  • " + c.name + " × " + c.qty + " — " + fmt(c.price*c.qty) + "\n"; });
  msg += "━━━━━━━━━━━━━━━━\n💰 *الإجمالي: " + fmt(getTotal()) + "*\n";
  if (note) msg += "\n📝 *ملاحظات:* " + note + "\n";
  msg += "\nشكراً لطلبك من BEEF BURGER 🍔🔥";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
}

// ---- TOAST ----
function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t=document.createElement("div"); t.id="toast"; t.className="toast"; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2500);
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu(); renderCart();
  document.getElementById("modal").addEventListener("click", function(e){ if(e.target===this) closeModal(); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });
});
