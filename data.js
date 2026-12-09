const PRODUCT_PHOTO_IDS = {
  "pulse-pro-watch": "photo-1546868871-7041f2a55e12",
  "active-fit-2": "photo-1579586337278-3befd40fd17a",
  "pulse-mini-watch": "photo-1523275335684-37898b6baf30",
  "trail-mate-gps": "photo-1549482199-bc1ca6f58502",
  "luna-active": "photo-1617043786394-f977fa12eddf",
  "aero-buds-max": "photo-1572569511254-d8f925fe2cbb",
  "aero-buds-lite": "photo-1606741965326-cb990ae01bb2",
  "studio-buds-pro": "photo-1606220945770-b5b6c2c55bf1",
  "beat-pods-go": "photo-1590658268037-6bf12165a8df",
  "aero-buds-neo": "photo-1605464315542-bda3e2f4e605",
  "studio-one": "photo-1618366712010-f4ae9c647dcb",
  "studio-go": "photo-1556196148-1fb724238998",
  "bassline-wireless": "photo-1583394838336-acd977736f90",
  "cloud-comfort": "photo-1484704849700-f032a568e944",
  "studio-classic": "photo-1655931546470-7b2e167b5fef",
  "viewpro-27": "photo-1587831990711-23ca6441447b",
  "studio-display-24": "photo-1527443224154-c4a3942d3acf",
  "creator-qhd-32": "photo-1551739440-5dd934d3a94a",
  "gameedge-24": "photo-1626218174358-7769486c4b79",
  "viewlite-22": "photo-1619597455322-4fbbd820250a",
  "keychron-k2": "photo-1541140532154-b024d705b90a",
  "swift-wireless-mouse": "photo-1527864550417-7fd91fc51a46",
  "flexbook-stand": "photo-1593642632823-8f785ba67e45",
  "typepro-wireless": "photo-1511467687858-23d96c32e4ae",
  "dockmate-7-in-1": "photo-1616578273461-3a99ce422de6",
  "snapcharge-20k": "photo-1609091839311-d5365f9ff1c5",
  "arc-usb-c-charger": "photo-1583863788434-e58a36330cf0",
  "flexi-usb-c-cable": "photo-1492107376256-4026437926cd",
  "snapmag-wireless": "photo-1633381638729-27f730955c23",
  "shield-glass-duo": "photo-1664883410931-2edffc8be5e6"
};

const productPhotoUrl = (id) => {
  const photoId = PRODUCT_PHOTO_IDS[id];
  if (!photoId) throw new Error(`Missing product photo for ${id}.`);
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=85`;
};
const categoryData = [
  {
    category: "Smartwatches",
    products: [
      ["Pulse Pro Watch", "AMOLED · 7-day battery · GPS", 3499, 4.8, 2840, "Bestseller", 18,
        [["Pure White", "#f8fafc"]],
        { Display: "1.9″ AMOLED", Battery: "7 days", Connectivity: "Bluetooth 5.3 · GPS", Water: "5 ATM" }],
      ["Active Fit 2", "1.96″ display · 100+ sport modes", 1999, 4.6, 3460, "Just dropped", 3,
        [["Pure White", "#f8fafc"]],
        { Display: "1.96″ HD", Battery: "8 days", Connectivity: "Bluetooth 5.2", Water: "IP68" }],
      ["Pulse Mini Watch", "Always-on display · 5-day battery", 2799, 4.6, 1530, "New colour", 11,
        [["Pure White", "#f8fafc"]],
        { Display: "1.7″ AMOLED", Battery: "5 days", Connectivity: "Bluetooth 5.2", Water: "3 ATM" }],
      ["Trail Mate GPS", "Built-in GPS · 10-day battery", 5999, 4.7, 912, "Adventure ready", 6,
        [["Pure White", "#f8fafc"]],
        { Display: "1.5″ transflective", Battery: "10 days", Connectivity: "GPS · Bluetooth", Water: "5 ATM" }],
      ["Luna Active", "Sleep tracking · Water resistant", 2299, 4.5, 1380, "Everyday pick", 0,
        [["Pure White", "#f8fafc"]],
        { Display: "1.8″ LCD", Battery: "6 days", Connectivity: "Bluetooth 5.1", Water: "IP68" }]
    ]
  },
  {
    category: "Earbuds",
    products: [
      ["Aero Buds Max", "Adaptive ANC · 42h playtime", 2499, 4.7, 1920, "Fan favourite", 24,
        [["Midnight Black", "#111827"]],
        { Audio: "12 mm drivers", Battery: "42 hours", Connectivity: "Bluetooth 5.3", Noise: "Adaptive ANC" }],
      ["Aero Buds Lite", "Deep bass · 30h playtime · IPX5", 1299, 4.5, 5170, "Under ₹1,500", 0,
        [["Midnight Black", "#111827"]],
        { Audio: "10 mm drivers", Battery: "30 hours", Connectivity: "Bluetooth 5.3", Water: "IPX5" }],
      ["Studio Buds Pro", "Hybrid ANC · Spatial audio", 3999, 4.8, 1240, "Editor's pick", 14,
        [["Midnight Black", "#111827"]],
        { Audio: "12 mm drivers", Battery: "38 hours", Connectivity: "Bluetooth 5.3", Noise: "Hybrid ANC" }],
      ["Beat Pods Go", "Low-latency mode · 36h battery", 1799, 4.6, 2240, "Game on", 3,
        [["Midnight Black", "#111827"]],
        { Audio: "10 mm drivers", Battery: "36 hours", Connectivity: "Bluetooth 5.2", Latency: "Low-latency mode" }],
      ["Aero Buds Neo", "Clear calls · Fast USB-C charge", 999, 4.4, 3210, "Great value", 19,
        [["Midnight Black", "#111827"]],
        { Audio: "10 mm drivers", Battery: "28 hours", Connectivity: "Bluetooth 5.2", Charging: "USB-C fast charge" }]
    ]
  },
  {
    category: "Headphones",
    products: [
      ["Studio One", "Wireless · Hi-res audio · ANC", 4999, 4.9, 876, "Editor's pick", 9,
        [["Midnight Black", "#111827"]],
        { Audio: "40 mm Hi-res drivers", Battery: "36 hours", Connectivity: "Bluetooth 5.3", Noise: "Hybrid ANC" }],
      ["Studio Go", "40mm drivers · 50h battery", 2999, 4.7, 1240, "Fan favourite", 0,
        [["Midnight Black", "#111827"]],
        { Audio: "40 mm drivers", Battery: "50 hours", Connectivity: "Bluetooth 5.2", Weight: "238 g" }],
      ["Bassline Wireless", "Extra bass · Foldable design", 1999, 4.5, 1850, "Big sound", 16,
        [["Midnight Black", "#111827"]],
        { Audio: "40 mm bass drivers", Battery: "32 hours", Connectivity: "Bluetooth 5.2", Design: "Foldable" }],
      ["Cloud Comfort", "Memory foam · 45h playtime", 3499, 4.6, 947, "All-day comfort", 7,
        [["Midnight Black", "#111827"]],
        { Audio: "40 mm drivers", Battery: "45 hours", Connectivity: "Bluetooth 5.3", Cushions: "Memory foam" }],
      ["Studio Classic", "Over-ear · 3.5mm + Bluetooth", 2599, 4.5, 1320, "Classic sound", 12,
        [["Midnight Black", "#111827"]],
        { Audio: "40 mm drivers", Battery: "30 hours", Connectivity: "Bluetooth · 3.5 mm", Design: "Over-ear" }]
    ]
  },
  {
    category: "Monitors",
    products: [
      ["ViewPro 27", "27″ QHD · 165Hz · IPS panel", 18999, 4.8, 742, "Smooth visuals", 6,
        [["Pure White", "#f8fafc"]],
        { Resolution: "2560 × 1440", Refresh: "165 Hz", Panel: "IPS · 1 ms", Ports: "HDMI · DisplayPort" }],
      ["Studio Display 24", "24″ FHD · 100Hz · Eye-care", 9999, 4.6, 1130, "Desk upgrade", 3,
        [["Pure White", "#f8fafc"]],
        { Resolution: "1920 × 1080", Refresh: "100 Hz", Panel: "IPS · Eye-care", Ports: "HDMI · VGA" }],
      ["Creator QHD 32", "32″ 4K · 99% sRGB · USB-C", 32999, 4.8, 438, "Creator ready", 5,
        [["Pure White", "#f8fafc"]],
        { Resolution: "3840 × 2160", Refresh: "75 Hz", Panel: "IPS · 99% sRGB", Ports: "USB-C · HDMI" }],
      ["GameEdge 24", "24″ FHD · 180Hz · 1ms response", 13999, 4.7, 864, "Game on", 8,
        [["Pure White", "#f8fafc"]],
        { Resolution: "1920 × 1080", Refresh: "180 Hz", Panel: "IPS · 1 ms", Ports: "HDMI · DisplayPort" }],
      ["ViewLite 22", "22″ FHD · 75Hz · Slim bezel", 7499, 4.4, 1206, "Great value", 0,
        [["Pure White", "#f8fafc"]],
        { Resolution: "1920 × 1080", Refresh: "75 Hz", Panel: "VA · Slim bezel", Ports: "HDMI · VGA" }]
    ]
  },
  {
    category: "Laptop Accessories",
    products: [
      ["Keychron K2", "Wireless mechanical keyboard · 75%", 7499, 4.8, 624, "Work smarter", 12,
        [["Midnight Black", "#111827"]],
        { Layout: "75% · 84 keys", Switches: "Hot-swappable", Connectivity: "Bluetooth · USB-C", Battery: "4000 mAh" }],
      ["Swift Wireless Mouse", "Silent clicks · Adjustable 2400 DPI", 1499, 4.5, 1480, "All-day comfort", 15,
        [["Midnight Black", "#111827"]],
        { Sensor: "Up to 2400 DPI", Buttons: "6 silent buttons", Connectivity: "2.4 GHz wireless", Battery: "18 months" }],
      ["FlexBook Stand", "Aluminium laptop stand · 6 angles", 1899, 4.6, 952, "Better posture", 8,
        [["Pure White", "#f8fafc"]],
        { Material: "Aluminium alloy", Angles: "6 positions", Compatibility: "11–16″ laptops", Design: "Foldable" }],
      ["TypePro Wireless", "Multi-device keyboard · USB-C", 2499, 4.5, 1184, "Desk essential", 4,
        [["Midnight Black", "#111827"]],
        { Layout: "Full size · 104 keys", Connectivity: "Bluetooth · 2.4 GHz", Battery: "Rechargeable", Compatibility: "Mac · Windows" }],
      ["DockMate 7-in-1", "USB-C hub · 4K HDMI · 100W PD", 3299, 4.7, 706, "One hub, more", 0,
        [["Midnight Black", "#111827"]],
        { Ports: "7-in-1 USB-C", Display: "4K HDMI", Power: "100 W pass-through", Data: "USB 3.0" }]
    ]
  },
  {
    category: "Mobile Accessories",
    products: [
      ["SnapCharge 20K", "20,000mAh · 22.5W fast charge", 1999, 4.7, 2480, "Bestseller", 21,
        [["Pure White", "#f8fafc"]],
        { Capacity: "20,000 mAh", Output: "22.5 W", Ports: "USB-C · 2 × USB-A", Charging: "Fast charge" }],
      ["Arc USB-C Charger", "Compact 30W GaN · Foldable plug", 1799, 4.6, 936, "Travel ready", 8,
        [["Pure White", "#f8fafc"]],
        { Output: "30 W USB-C PD", Design: "GaN · foldable plug", Protection: "Over-current", Compatibility: "USB-C devices" }],
      ["Flexi USB-C Cable", "2m braided cable · 100W charge", 699, 4.5, 1640, "Tangle free", 26,
        [["Midnight Black", "#111827"]],
        { Length: "2 metres", Output: "100 W PD", Connector: "USB-C to USB-C", Build: "Braided nylon" }],
      ["SnapMag Wireless", "Magnetic wireless charger · 15W", 2299, 4.6, 716, "Snap & charge", 5,
        [["Midnight Black", "#111827"]],
        { Output: "15 W wireless", Input: "USB-C", Mount: "Magnetic alignment", Compatibility: "Qi-enabled phones" }],
      ["Shield Glass Duo", "Tempered glass · 2-screen protector pack", 499, 4.4, 1936, "Everyday shield", 3,
        [["Pure White", "#f8fafc"]],
        { Pack: "2 screen protectors", Material: "Tempered glass", Hardness: "9H", Fit: "Edge-to-edge" }]
    ]
  }
];

const products = categoryData.flatMap(({ category, products: items }) =>
  items.map(([name, description, price, rating, reviews, badge, stockCount, variants, specs]) => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const colors = variants.map(([colorName, hex]) => ({ name: colorName, hex }));
    const image = productPhotoUrl(id);
    const images = Object.fromEntries(colors.map(({ name: colorName }) => [colorName, image]));
    return {
      id,
      name,
      category,
      description,
      price,
      rating,
      reviews,
      badge,
      image: images[colors[0].name],
      images,
      stockCount,
      colors,
      specs
    };
  })
);
