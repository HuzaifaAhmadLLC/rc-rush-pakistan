/* RC Rush PK - product catalog (PKR) */
const PRODUCTS = [
  {
    id: 'rc-001',
    name: 'Thunder Rock Crawler 4x4',
    category: 'off-road',
    categoryLabel: 'Off-Road Crawler',
    price: 8500,
    oldPrice: 9990,
    badge: 'Best Seller',
    badgeClass: '',
    rating: 4.8,
    reviews: 124,
    scale: '1:18',
    speed: '20 km/h',
    battery: 'Rechargeable (USB)',
    runtime: '25-30 min',
    control: '2.4GHz Remote',
    drive: '4WD',
    age: '6+ years',
    stock: 'In Stock',
    description: 'A rugged 4x4 rock crawler built for rough surfaces, carpets, garden tracks, and uneven Pakistani streets. Strong suspension, grippy tires, and responsive 2.4GHz control make it a top pick for kids and hobby beginners.',
    features: ['4-wheel drive for better grip', 'Shock-absorbing suspension', '2.4GHz interference-free control', 'Rechargeable battery included', 'Durable off-road tires'],
    images: [
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-002',
    name: 'Drift King Racer',
    category: 'drift',
    categoryLabel: 'Drift & Racing',
    price: 6500,
    oldPrice: 7500,
    badge: 'Hot',
    badgeClass: 'alt',
    rating: 4.6,
    reviews: 89,
    scale: '1:24',
    speed: '25 km/h',
    battery: 'Rechargeable (USB)',
    runtime: '20-25 min',
    control: '2.4GHz Remote',
    drive: 'RWD',
    age: '8+ years',
    stock: 'In Stock',
    description: 'Built for smooth floors and street-style drifting. The Drift King Racer delivers quick acceleration, sharp steering, and a sporty body that looks as good as it drives.',
    features: ['Drift-ready tires', 'Sporty racing body', 'Fast steering response', 'Rechargeable battery', 'Great for indoor/outdoor smooth surfaces'],
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-003',
    name: 'Monster Torque Truck',
    category: 'monster',
    categoryLabel: 'Monster Truck',
    price: 9200,
    oldPrice: 10500,
    badge: 'New',
    badgeClass: 'dark',
    rating: 4.7,
    reviews: 56,
    scale: '1:16',
    speed: '18 km/h',
    battery: 'Rechargeable',
    runtime: '25 min',
    control: '2.4GHz Remote',
    drive: '2WD High Torque',
    age: '6+ years',
    stock: 'In Stock',
    description: 'Big wheels, aggressive stance, and monster-truck attitude. Perfect for kids who want a tough-looking RC car with strong road presence and easy controls.',
    features: ['Oversized monster tires', 'High-torque motor', 'Impact-resistant body', 'Easy-to-use remote', 'Great gift choice'],
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-004',
    name: 'Stunt Spinner 360',
    category: 'stunt',
    categoryLabel: 'Stunt Car',
    price: 5800,
    oldPrice: 6900,
    badge: 'Popular',
    badgeClass: 'alt',
    rating: 4.5,
    reviews: 73,
    scale: '1:20',
    speed: '15 km/h',
    battery: 'Rechargeable (USB)',
    runtime: '20-25 min',
    control: '2.4GHz Remote',
    drive: 'Dual-side',
    age: '5+ years',
    stock: 'In Stock',
    description: 'A fun stunt RC car that flips, spins, and keeps going. Double-sided driving means the fun does not stop when it rolls over — ideal for younger RC fans.',
    features: ['360° spins and flips', 'Double-sided driving', 'LED lights', 'Rechargeable battery', 'Kid-friendly controls'],
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-005',
    name: 'Desert Buggy X-Pro',
    category: 'off-road',
    categoryLabel: 'Off-Road Buggy',
    price: 7800,
    oldPrice: 8900,
    badge: 'Value Pick',
    badgeClass: '',
    rating: 4.6,
    reviews: 41,
    scale: '1:18',
    speed: '22 km/h',
    battery: 'Rechargeable',
    runtime: '25 min',
    control: '2.4GHz Remote',
    drive: '4WD',
    age: '8+ years',
    stock: 'In Stock',
    description: 'A fast off-road buggy with a sleek shell and stable handling. Great for open spaces, driveways, and park runs. A solid balance of speed and control.',
    features: ['Aerodynamic buggy design', 'Stable handling', '4WD traction', 'Responsive remote', 'Rechargeable battery'],
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-006',
    name: 'Street Racer GT',
    category: 'drift',
    categoryLabel: 'Drift & Racing',
    price: 7200,
    oldPrice: 8200,
    badge: 'Fast',
    badgeClass: 'dark',
    rating: 4.7,
    reviews: 62,
    scale: '1:20',
    speed: '28 km/h',
    battery: 'Rechargeable (USB)',
    runtime: '20 min',
    control: '2.4GHz Remote',
    drive: 'RWD',
    age: '8+ years',
    stock: 'In Stock',
    description: 'A sleek street racer for speed lovers. The GT body, low profile, and quick response make it perfect for racing on smooth surfaces.',
    features: ['High-speed racing performance', 'Low-profile GT body', 'Precise steering', 'USB rechargeable', 'Great for racing with friends (2.4GHz)'],
    images: [
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-007',
    name: 'Mega Climb Crawler Pro',
    category: 'off-road',
    categoryLabel: 'Off-Road Crawler',
    price: 11500,
    oldPrice: 13500,
    badge: 'Premium',
    badgeClass: '',
    rating: 4.9,
    reviews: 38,
    scale: '1:16',
    speed: '18 km/h',
    battery: 'Rechargeable (Upgraded)',
    runtime: '30-35 min',
    control: '2.4GHz Remote',
    drive: '4WD',
    age: '8+ years',
    stock: 'Low Stock',
    description: 'Our premium crawler for serious RC fans. Stronger build, better torque, and improved suspension for climbing over obstacles and rough terrain.',
    features: ['Upgraded motor & torque', 'Metal-look rugged body', 'Longer runtime battery', 'Superior suspension travel', 'Best for outdoor terrain'],
    images: [
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'rc-008',
    name: 'Flip Master Storm',
    category: 'stunt',
    categoryLabel: 'Stunt Car',
    price: 6200,
    oldPrice: 7200,
    badge: 'Kids Favorite',
    badgeClass: 'alt',
    rating: 4.6,
    reviews: 95,
    scale: '1:22',
    speed: '16 km/h',
    battery: 'Rechargeable (USB)',
    runtime: '25 min',
    control: '2.4GHz Remote',
    drive: 'Dual-side',
    age: '5+ years',
    stock: 'In Stock',
    description: 'A colorful stunt machine with bright LEDs and wild flips. Built to survive tumbles and keep kids entertained indoors and outdoors.',
    features: ['LED stunt lights', '360 rotation', 'Double-sided action', 'Durable shell', 'Easy controls for kids'],
    images: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop'
    ]
  }
];

function getProductById(id) { return PRODUCTS.find(p => p.id === id); }
function formatPKR(amount) { return 'Rs. ' + Number(amount).toLocaleString('en-PK'); }
function getCart() { try { return JSON.parse(localStorage.getItem('rcrush_cart') || '[]'); } catch { return []; } }
function saveCart(cart) { localStorage.setItem('rcrush_cart', JSON.stringify(cart)); updateCartCount(); }
function addToCart(id, qty = 1) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += qty; else cart.push({ id, qty });
  saveCart(cart);
}
function removeFromCart(id) { saveCart(getCart().filter(i => i.id !== id)); }
function updateQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
}
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartTotal() { return getCart().reduce((s, i) => { const p = getProductById(i.id); return s + (p ? p.price * i.qty : 0); }, 0); }
function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = cartCount();
}
function getOrders() { try { return JSON.parse(localStorage.getItem('rcrush_orders') || '[]'); } catch { return []; } }
function saveOrders(orders) { localStorage.setItem('rcrush_orders', JSON.stringify(orders)); }
function placeOrder(order) { const orders = getOrders(); orders.unshift(order); saveOrders(orders); localStorage.removeItem('rcrush_cart'); updateCartCount(); }
