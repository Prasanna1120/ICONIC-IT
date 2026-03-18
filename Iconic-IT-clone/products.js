// Product Data - Organized by Categories
const products = {
    'new-laptops': [
        {
            id: 1,
            brand: "HP",
            name: "HP 240 G10 Laptop",
            specs: ["Intel Core i5-13th Gen", "16GB RAM", "512GB SSD", "14\" FHD Display", "Intel Iris Xe Graphics", "Windows 11 Home"],
            badge: "Best Seller",
            category: "new-laptops",
            image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRZTWJf4rsS-RvV6-ovaL92S79DurMo-eQAdgT3Yo_vh8B0Dfo"
        },
        {
            id: 2,
            brand: "Dell",
            name: "Dell Latitude 5450 Laptop",
            specs: ["Intel Core i7-13th Gen", "16GB RAM", "512GB SSD", "14\" FHD Display", "Intel Arc Graphics", "Windows 11 Pro"],
            badge: "Premium",
            category: "new-laptops",
            image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/latitude-notebooks/latitude-14-5450-laptop/mg/notebook-latitude-14-5450nt-gallery-6.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=553&qlt=100,1&resMode=sharp2&size=553,402&chrss=full"
        },
        {
            id: 3,
            brand: "Lenovo",
            name: "Lenovo Legion Pro 7i Gen 10",
            specs: ["Intel core Ultra 9 275HX", "upto 64GB RAM", "upto 2TB SSD", "16\" 240Hz refresh rate", "Backlit Keyboard", "Windows 11 Home"],
            badge: "Power Performer",
            category: "new-laptops",
            image: "https://p4-ofp.static.pub//fes/cms/2024/05/20/bck35fhess1td0jtxhbqx1a2s9ofzk318843.png"
        },
        {
            id: 4,
            brand: "Samsung",
            name: "Samsung Galaxy Tab S11 Ultra",
            specs: ["MediaTek Dimensity 9400+", "16GB RAM", "upto 1TB SSD", "14.6\" 120Hz refresh rate", "13MP + 8MP rear Cameras", "single 12MP ultra-wide front camera"," hexagon-shaped S Pen"],
            badge: "New",
            category: "new-laptops",
            image: "https://images.indianexpress.com/2025/09/WABeta-7.jpg?w=1200"
        },
        {
            id: 5,
            brand: "Microsoft",
            name: "Microsoft Surface Laptop 7th Edition",
            specs: ["Snapdragon X Plus", "16GB RAM", "1TB SSD", "15 Display\" ", "120Hz dynamic refresh rate", "precision haptic touchpad"],
            badge: "Copilot Key",
            category: "new-laptops",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc9Ig6yNOsmufrHdhe8yW6XVXxAmPF11BtMw&s"
        },
        {
            id: 6,
            brand: "HP",
            name: "HPE DL380 Server",
            specs: ["Intel Xeon-Silver Gen11 ", "32GB RAM", "1TB SSD", "96W SS Battery","3 Years NBD Support" ],
            badge: "Server",
            category: "new-laptops",
            image: "https://assets.ext.hpe.com/is/image/hpedam/s00012714?$zoom$"
        },
        {
            id: 7,
            brand: "HP",
            name: "HP Victus Gaming Laptop",
            specs: ["Intel Core i5-12th Gen", "16GB RAM", "512GB SSD", "15.6\" FHD 144Hz", "NVIDIA RTX 3050", "Windows 11 Home"],
            badge: "Gaming",
            category: "new-laptops",
            image: "https://in-media.apjonlinecdn.com/catalog/product/C/9/C91SXPA-3_T1762275242.png"
        },
        {
            id: 8,
            brand: "Acer",
            name: "Acer Aspire 7 Gaming",
            specs: ["Intel Core i5-12th Gen", "8GB RAM", "512GB SSD", "15.6\" FHD Display", "NVIDIA GTX 1650", "Windows 11 Home"],
            badge: "Gaming",
            category: "new-laptops",
            image: "https://media.assettype.com/digitalterminal/2024-09-12/j7kixzwe/Acer-Aspire-7.jpg?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true"
        },
        {
            id: 9,
            brand: "Acer",
            name: "Acer Nitro V Gaming",
            specs: ["Intel Core i5-13420H", "16GB RAM", "512GB SSD", "15.6\" FHD 144Hz", "NVIDIA RTX 2050", "Windows 11 Home"],
            badge: "144Hz",
            category: "new-laptops",
            image: "https://cdn.assets.prezly.com/26bcc88a-0478-40a1-8f29-cf52ef86196c/nitro_v15_special_angle_2.png"
        },
        {
            id: 10,
            brand: "ASUS",
            name: "ASUS ROG Strix G15",
            specs: ["AMD Ryzen 9 5900HX", "32GB RAM", "1TB SSD", "15.6\" FHD 300Hz", "NVIDIA RTX 3070", "Windows 11 Home"],
            badge: "Pro Gaming",
            category: "new-laptops",
            image: "https://dlcdnwebimgs.asus.com/files/media/8b74e7ee-b66a-4420-894e-3c3b980312ee/v2/img/design/color/strix-g-2022-green.png"
        },
        {
            id: 11,
            brand: "MSI",
            name: "MSI GF63 Thin",
            specs: ["Intel Core i7-11800H", "16GB RAM", "512GB SSD", "15.6\" FHD 144Hz", "NVIDIA RTX 3050 Ti", "Windows 11 Home"],
            badge: "Thin & Light",
            category: "new-laptops",
            image: "https://storage-asset.msi.com/global/picture/product/product_3_20180523133256_5b04fd08de29b.webp"
        },
        {
            id: 12,
            brand: "Apple",
            name: "MacBook Air M2",
            specs: ["Apple M2 Chip", "8GB Unified Memory", "256GB SSD", "13.6\" Liquid Retina", "18hr Battery Life", "macOS Ventura"],
            badge: "Premium",
            category: "new-laptops",
            image: "https://image.sggp.org.vn/w1000/Uploaded/2026/yfsgf/2022_07_30/acc89nhchucca3pmacc80nhicc80nh2022-07-30lucc81c200843_LOAJ.png.webp"
        },
        {
            id: 13,
            brand: "HP",
            name: "HP Envy Desktop PC",
            specs: ["Intel i7-13th Gen", "64gb Ram", "2TB SSD", "NVIDIA GeForce RTX 4060 Ti", "Windows 11 Pro"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/mRWZizXNAWUvR36LFVEbA-vr6IdNrfUvd86qmdKwbiE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzUxU0grMjhoWDBM/LmpwZw"
        },
        {
            id: 14,
            brand: "DELL",
            name: "Dell OptiPlex 7070 SFF Desktop",
            specs: ["Intel i7-9700", "64gb Ram", "2TB SSD", "Intel UHD Graphics", "Windows 11"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/4-QstqGAuo4YMnXPUGS7zuQtHty0lLpLMPEkXvtSfFo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFHeTRUbVg1Z0wu/anBn"
        },
        {
            id: 15,
            brand: "LENOVO",
            name: "Lenovo ThinkCentre AIO",
            specs: ["Intel Ultra X7 Series 3", "64gb Ram", "1TB SSD", "Intel Arc B390 Graphics", "Windows 11"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/nZGXv1_Kj5ksIxIDoNuhnnMTLhfmMd9czBmvVCajnP0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wNC1v/ZnAuc3RhdGljLnB1/Yi8vZmVzL2Ntcy8y/MDI1LzA0LzI1L2Nu/YmpobXhwaDFjNGp0/cTVmcnBvNW5pYXM4/ZHFrdTE3MDc0Ny5w/bmc"
        },
    ],
    
    'refurbished': [
        {
            id: 101,
            brand: "HP",
            name: "HP EliteBook 840 G6 (Refurbished)",
            specs: ["Intel Core i5-8th Gen", "16GB RAM", "256GB SSD", "14\" FHD Display", "Touch SCreen", "1 Month Warranty"],
            badge: "Best Seller",
            category: "refurbished",
            image: "https://m.media-amazon.com/images/I/61zOY7dIkIL.jpg"
        },
        {
            id: 102,
            brand: "Dell",
            name: "Dell Latitude 5410 (Refurbished)",
            specs: ["Intel Core i5-10th Gen", "16GB RAM", "256GB SSD", "14\" FHD Display", "1 Month Warranty"],
            badge: "Premium",
            category: "refurbished",
            image: "https://aryanitonline.com/wp-content/uploads/2024/08/DELL-LATITUDE-7400.webp"
        },
        {
            id: 103,
            brand: "Lenovo",
            name: "Lenovo ThinkPad X13 (Refurbished)",
            specs: ["Intel Core i5-11th Gen", "16GB RAM", "256GB SSD", "13.3\" FHD Display", "1 Month Warranty"],
            badge: "Business",
            category: "refurbished",
            image: "https://s3ng.cashify.in/cashify/store/product/d09cf29defa14adeb2968357cc860226.jpg?w=700&dpr=1.3"
        },
        {
            id: 104,
            brand: "HP",
            name: "HP 240 G8 (Refurbished)",
            specs: ["Intel Core i3-10th Gen", "8GB RAM", "256GB SSD", "14\" FHD Display", "1 Month Warranty"],
            badge: "Value Pick",
            category: "refurbished",
            image: "https://www.popularcomputer.in/wp-content/uploads/2024/04/A1-1.png"
        },
        {
            id: 105,
            brand: "Dell",
            name: "Dell Latitude 5320 (Refurbished)",
            specs: ["Intel Core i5-11th Gen", "8GB RAM", "256GB SSD", "14\" FHD Display", "1 Month Warranty"],
            badge: "Best Seller",
            category: "refurbished",
            image: "https://docconcepts.com/wp-content/uploads/2021/12/00.jpg"
        },
    ],
    
    'accessories': [
        {
            id: 201,
            brand: "HP",
            name: "HP M050 Wired Mouse",
            specs: ["1000 DPI", "USB-plug and play", "Optical Sensor", "1 Year Warranty"],
            badge: "Premium",
            category: "accessories",
            image: "https://www.bbassets.com/media/uploads/p/l/40329900_1-hp-m050-wired-mouse-with-optical-engine-1200-dpi-3-keys-black.jpg"
        },
        {
            id: 202,
            brand: "Dell",
            name: "DELL MS116",
            specs: [ "USB-plug and play","Optical Mouse", "1 Year Warranty"],
            badge: "Premium",
            category: "accessories",
            image: "https://www.bbassets.com/media/uploads/p/l/40195877_2-dell-ms116-usb-optical-mouse-wired.jpg"
        },
        {
            id: 203,
            brand: "HP",
            name: "HP CM675 Wireless Mouse",
            specs: ["1200 DPI", "2.4GHz wireless", "Optical sensor", "1 Year Warranty"],
            badge: "Value",
            category: "accessories",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxLgALoH2KzVIhz3gTSaOz7bWVk5TGOi0g9Q&s"
        },
        {
            id: 204,
            brand: "DELL",
            name: "DELL WM118 Wireless Mouse",
            specs: ["1000 DPI", "2.4GHz Wireless", "18 Months battery life",  "3 years Warranty"],
            badge: "Essential",
            category: "accessories",
            image: "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/222019_0_CI77oZrmX.png?updatedAt=1766429913256"
        },
        {
            id: 205,
            brand: "ZEBRONICS",
            name: "ZEBRONICS DAZZLE Wierless Mouse",
            specs: ["1200 DPI", "2.4GHz wireless", "USB Nano Receiver", "6 Months Warranty"],
            badge: "High Precision",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/71Q+aNUKdWL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 206,
            brand: "HAMMOK",
            name: "Hammok ARIA USB Mouse",
            specs: ["1000 DPI", "1.3M Cable lenght", "Optical Sensor", "Windows, Mac OS X", "6 Months Warranty"],
            badge: "Sturdy Finish",
            category: "accessories",
            image: "https://dukaan.b-cdn.net/1000x1000/webp/media/9bcc7565-4cbb-4736-86cc-6c8073c16073.png"
        },
        {
            id: 207,
            brand: "Frontech",
            name: "Frontech MS-0009",
            specs: ["1000 DPI", "USB 2.0", "Plug and play", "1.2mtr", "1 year warranty"],
            badge: "Best Price",
            category: "accessories",
            image: "https://cdn.dotpe.in/longtail/store-items/436311/82BhMswF.webp"
        },
        {
            id: 208,
            brand: "ZEBRONICS",
            name: "Zebronics ACTIVE Wireless Mouse",
            specs: ["1200 DPI", "2.4GHz", "6 Months Warranty"],
            badge: "Active",
            category: "accessories",
            image: "https://zebronics.com/cdn/shop/files/Zeb-Active-pic1.jpg?v=1727939637&width=2048"
        },
        {
            id: 209,
            brand: "Logitech",
            name: "Logitech M90",
            specs: ["Large Size", "72% Recycled Plastic","Windows, Mac OS", "3-year hardware warranty"],
            badge: "Smooth Cursor",
            category: "accessories",
            image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/mouse/9/q/r/m90-1000-dpi-optical-tracking-ambidextrous-logitech-original-imahh6y2gqfhvzwf.jpeg?q=70"
        },
        {
            id: 210,
            brand: "Logitech",
            name: "Logitech M170 wireless Mouse",
            specs: ["1000 DPI", "10m range", "12-month battery life", "1 Year Warranty"],
            badge: "Best Value",
            category: "accessories",
            image: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=500,height=500,quality=75/product/logitech-m170-wireless-mouse-grey-black-front-view.png"
        },
        {
            id: 211,
            brand: "SanDisk",
            name: "SanDisk Pendrive",
            specs: ["128GB", "USB 3.0 Flash Drive", "130 MB/s", "10x faster than USB 2.0", "SecureAccess Sofware"],
            badge: "Ultra",
            category: "accessories",
            image: "https://dpmartcloud.s3.ap-south-1.amazonaws.com/images/668e6881065c1.webp?p=full"
        },
        {
            id: 212,
            brand: "SanDisk",
            name: "SanDisk Pendrive",
            specs: ["64GB", "USB 3.0 Flash Drive", "130 MB/s", "10x faster than USB 2.0", "SecureAccess Sofware"],
            badge: "Ultra",
            category: "accessories",
            image: "https://www.sandisk.com/content/dam/store/en-us/assets/products/usb-flash-drives/extreme-pro-dual-drive-usb/gallery/sandisk-extreme-pro-dual-drive-usb-front.png.thumb.1280.1280.png"
        },
        {
            id: 213,
            brand: "LAPCARE",
            name: "Lapcare BOLT",
            specs: ["10000 mAh Capacity", "LED Indicator", "Smart Chip", "2 USB & 1 Type-C", "1 Micro USB Port"],
            badge: "Power Bank",
            category: "accessories",
            image: "https://www.lapcare.com/cdn/shop/files/1_d094702a-fe3a-4e14-aa1b-428b2b9bdb54.webp?v=1757326156&width=2048"
        },
        {
            id: 214,
            brand: "LAPCARE",
            name: "Lapcare LWS-004",
            specs: ["Foam Ear Pads", "Adjustable Microphone", "Long Cord", "40mm driver Unit", "3.5mm audio Port"],
            badge: "STEREO HEADSET",
            category: "accessories",
            image: "https://dealcliq.com/cdn/shop/files/61SERvvX1jL.jpg?v=1754223226&width=1946"
        },
        {
            id: 215,
            brand: "LAPCARE",
            name: "Lapcare LHP-300",
            specs: ["RGB Lights", "Adjustable Microphone", "Gaming", "40mm driver Unit", "3.5mm audio Port"],
            badge: "Gaming",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/61JJ+i7C3OL.jpg"
        },
        {
            id: 216,
            brand: "HP",
            name: "HP 115 wireless Combo",
            specs: ["2.4 GHz USB Type-A", "10m Range", "6 months Battery life", "Multi-Surface Tracking",],
            badge: "Comfort",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/518121WLIWL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 217,
            brand: "DELL",
            name: "Dell KB216",
            specs: ["USB wired","Multimedia Integration", "1.5m cable","Plug-n-play", "1 year Warranty"],
            badge: "Chiclet",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/61mwM6q4smL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 218,
            brand: "Logitech",
            name: "Logitech MK235",
            specs: ["1000 DPI","10m Range", "2.4GHz wireless Nano USB receiver",],
            badge: "Encryption",
            category: "accessories",
            image: "https://www.logitech.com/content/dam/logitech/en/products/combos/mk235/gallery/mk235-gallery-01-new.png"
        },
        {
            id: 219,
            brand: "Logitech",
            name: "Logitech MK120",
            specs: ["Wired USB", "150cm Cable", "1000 DPI", "Spill Resistant", "3years limited Hardware Warranty"],
            badge: "Combo",
            category: "accessories",
            image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/206123_0_q8xcw4.png"
        },
        {
            id: 220,
            brand: "Logitech",
            name: "Logitech MK220",
            specs: ["Wireless Combo", "2.4GHz USB receiver", "Spill resistant", "24 months-Battery Life", "10m Range"],
            badge: "Combo",
            category: "accessories",
            image: "https://www.myimaginestore.com/media/catalog/product/cache/4a48ac28cbb6e9c41470e5be5a6d3043/m/k/mk220-gallery-1.png"
        },
        {
            id: 221,
            brand: "HAMMOK",
            name: "Hammok Mejestic",
            specs: ["Silent Keys", "2.4GHz USB receiver", "1000 DPI", "power-save mode"],
            badge: "Combo",
            category: "accessories",
            image: "https://myhammok.com/wp-content/uploads/2024/04/Majestic-Wireless-Combo-Black-1-scaled.jpg"
        },
        {
            id: 222,
            brand: "HP",
            name: "HP LaserJet Pro MFP M126a",
            specs: ["High-speed USB 2.0","21 pages per minute", "128 Mb Memory", "1200 DPI Optical resolution", "Laser Technology"],
            badge: "Printer",
            category: "accessories",
            image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/printer/6/m/2/laserjet-pro-mfp-m126a-plus-hp-original-imahfz5rbnggfue3.jpeg?q=70"
        },
        {
            id: 223,
            brand: "EPSON",
            name: "Epson EcoTank ET-4850",
            specs: ["High-speed USB 2.0","15 pages per minute", "2.4-inch Color touchscreen", "4800 X 1200 DPI Vibrant Graphics", "Supports printing, scanning, copying & faxing"],
            badge: "Printer",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/718RAxDlxUL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 224,
            brand: "Canon",
            name: "Canon PIXMA G6020",
            specs: ["Wireless Connectivity","13 pages per minute", "Duplex Printing", "4800 X 1200 DPI( black & Color )", "Supports Printing, Scanning & Copying "],
            badge: "Printer",
            category: "accessories",
            image: "https://crdms.images.consumerreports.org/prod/products/cr/models/400025-all-in-one-inkjet-printers-canon-pixma-g6020-10010014.png"
        },
        {
            id: 225,
            brand: "ADNet",
            name : "Power of Speed",
            specs: ["USB to Type-C", "Data & Sync", "1.2 Meter", "3.4 Amp", "Knitted Charging"],
            badge: "Cable",
            category: "accessories",
            image: "https://static.vecteezy.com/system/resources/thumbnails/056/614/188/small/usb-c-to-usb-a-charging-cable-on-a-black-background-modern-technology-accessory-png.png"
        },
        {
            id: 226,
            brand: "KDM",
            name: "KC-20",
            specs: ["Type-C to Type-B", "Data & Sync", "1.2 Meter", "3.4 A", "Fast Charing"],
            badge: "Cable",
            category: "accessories",
            image: "https://png.pngtree.com/png-clipart/20240404/original/pngtree-transparent-background-usb-cables-set-type-a-b-and-c-plugs-png-image_14753886.png"
        },
        {
            id: 227,
            brand: "Ultima",
            name: "",
            specs: ["Type-DP to Type-VGA", "4K Ultra HD", ],
            badge: "Cable",
            category: "accessories",
            image: "https://www.cablechick.com.au/product_images/15cm-displayport-to-dvi-cable.jpg"
        },
        {
            id: 228,
            brand: "KINGFAST",
            name: "WiFi + BT 2 in 1 Donggle",
            specs: ["600Mbps", "BT 5.0","5G Connectivity" ],
            badge: "Donggle",
            category: "accessories",
            image: "https://www.tpstech.in/cdn/shop/files/d494d611-bcdd-441f-9ce1-7fd4da7cfd90.jpg?v=1760173985"
        },
        {
            id: 229,
            brand: "KINGFAST",
            name: "Type C HUB (8 in 1)",
            specs: ["PD Charge 100W", "USB 3.0","SD/TF","HDMI port","RJ45 port" ],
            badge: "HUB",
            category: "accessories",
            image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/docking-station/e/i/m/1-pd-fast-charging-100mbps-ethernet-sd-tf-card-slot-for-for-type-original-imagr5vzpasjsdes.jpeg?q=70"
        },
        {
            id: 230,
            brand: "Ultima",
            name: "DP to HDMI",
            specs: ["1080p Resolution", "240Hz Refresh-rate","Supports HDR and HDCP 2.3" ],
            badge: "Cable",
            category: "accessories",
            image: "https://www.gannetindia.com/attachments/305166.jpg"
        },
        {
            id: 231,
            brand: "Tp-Link",
            name: "Type-C to RJ45",
            specs: ["100Mbps High-Speed", "2-meter braided","Strong-Connectivity" ],
            badge: "Cable",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/41+CwSPn8YL.jpg"
        },
        {
            id: 232,
            brand: "i-tek",
            name: "Printer Cable",
            specs: ["USB 2.0", "Type-A to Type-B","480Mbps " ],
            badge: "Cable",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/41r13dXQcXL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 233,
            brand: "",
            name: "HDMI TO HDMI Cable",
            specs: ["1080P with 30Hz", "Type-HDMI to Type-HDMI","18Gbps bandwidth" ],
            badge: "Cable",
            category: "accessories",
            image: "https://www.portronics.com/cdn/shop/files/Image1_d74f3541-e2bd-4a00-bc48-56551501fd41.png?v=1699004471"
        },
        {
            id: 234,
            brand: "D-Link",
            name: "RJ45 Connecters",
            specs: ["3-50 micro-inches", "Gold Plating","180-degree bending " ],
            badge: "RJ45",
            category: "accessories",
            image: "https://makerbazar.in/cdn/shop/products/dlink-rj45-connector-500x500.webp?v=1668242761"
        },
        {
            id: 235,
            brand: "D-Link",
            name: "CAT6 Networking Cable",
            specs: ["250 MHz Bandwidth", "4K streaming","High-speed Internet" ],
            badge: "Cable",
            category: "accessories",
            image: "https://varietyinfotech.com/wp-content/uploads/Cable-2.jpg"
        },
        {
            id: 236,
            brand: "HP / Dell / Lenovo",
            name: "Laptop Power Cable",
            specs: ["3-pin Connector", "Supports 100W","1.8m Cable","Copper wiring", "3-years Warranty" ],
            badge: "Cable",
            category: "accessories",
            image: "https://m.media-amazon.com/images/I/61Q6qdwTkLL._AC_UF1000,1000_QL80_.jpg"
        },
        {
            id: 237,
            brand: "HP / Dell / Lenovo",
            name: "Desktop Power Cable",
            specs: ["3-pin Connector", "Supports 100W","1m Cable","Copper wiring", "3-years Warranty" ],
            badge: "Cable",
            category: "accessories",
            image: "https://elcor.in/wp-content/uploads/2020/02/power-cable-1-Copy.jpg"
        },
        {
            id: 238,
            brand: "Adjustable ",
            name: "Display Floor Mount Trolly Stand",
            specs: ["Supports screen size of 32' to 100'","Weight capacities from 45kg to 150kg","Powder-coated steel"  ],
            badge: "Mount Kit",
            category: "accessories",
            image: "https://imgs.search.brave.com/TG1GanW78LcAB_IzV02mulleNWf-29LAJHpGAdjqwxw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/MzFncis5akRFbEwu/anBn"
        },
        {
            id: 239,
            brand: "Adjustable ",
            name: "Display Floor Mount Trolly Stand",
            specs: ["Supports screen size of 32' to 100'","Weight capacities from 45kg to 150kg","Powder-coated steel"  ],
            badge: "Mount Kit",
            category: "accessories",
            image: "https://imgs.search.brave.com/OJ4XbQe11aoLEE0SFawd5ga7TpWzSJqfAokA28PNhqo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFjdTYwOHVOTUwu/anBn"
        },
        {
            id: 240,
            brand: "HP",
            name: "HP Envy Desktop PC",
            specs: ["Intel i7-13th Gen", "64gb Ram", "2TB SSD", "NVIDIA GeForce RTX 4060 Ti", "Windows 11 Pro"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/mRWZizXNAWUvR36LFVEbA-vr6IdNrfUvd86qmdKwbiE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzUxU0grMjhoWDBM/LmpwZw"
        },
        {
            id: 241,
            brand: "DELL",
            name: "Dell OptiPlex 7070 SFF Desktop",
            specs: ["Intel i7-9700", "64gb Ram", "2TB SSD", "Intel UHD Graphics", "Windows 11"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/4-QstqGAuo4YMnXPUGS7zuQtHty0lLpLMPEkXvtSfFo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFHeTRUbVg1Z0wu/anBn"
        },
        {
            id: 242,
            brand: "LENOVO",
            name: "Lenovo ThinkCentre AIO",
            specs: ["Intel Ultra X7 Series 3", "64gb Ram", "1TB SSD", "Intel Arc B390 Graphics", "Windows 11"],
            badge: "Desktop",
            category: "accessories",
            image: "https://imgs.search.brave.com/nZGXv1_Kj5ksIxIDoNuhnnMTLhfmMd9czBmvVCajnP0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wNC1v/ZnAuc3RhdGljLnB1/Yi8vZmVzL2Ntcy8y/MDI1LzA0LzI1L2Nu/YmpobXhwaDFjNGp0/cTVmcnBvNW5pYXM4/ZHFrdTE3MDc0Ny5w/bmc"
        },
    ]
};

// Modal State
let isModalOpen = false;

// DOM Elements (Cached)
let modal, modalOverlay, modalContent, modalCloseBtn, modalBody;

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Cache DOM elements
    modal = document.getElementById('productModal');
    modalOverlay = document.getElementById('modalOverlay');
    modalContent = document.getElementById('modalContent');
    modalCloseBtn = document.getElementById('modalCloseBtn');
    modalBody = document.getElementById('modalBody');
    
    // Remove loader
    setTimeout(() => {
        gsap.to('.loader', {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                document.querySelector('.loader').style.display = 'none';
                initAnimations();
            }
        });
    }, 2000);
    
    // Create particles
    createParticles();
    
    // Render all products initially
    renderProducts('all');
    
    // Initialize cursor
    initCursor();
    
    // Setup category buttons
    setupCategoryButtons();
    
    // Setup modal event listeners
    setupModalEventListeners();
    
    console.log('Products page initialized successfully');
});

// PARTICLES
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        container.appendChild(particle);
    }
}

// CATEGORY BUTTONS
function setupCategoryButtons() {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            filterProducts(category);
        });
    });
}

// FILTER PRODUCTS
function filterProducts(category) {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    renderProducts(category);
}

// RENDER PRODUCTS
function renderProducts(category) {
    const grid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    
    if (!grid) {
        console.error('productsGrid not found');
        return;
    }
    
    grid.innerHTML = '';
    
    let productsToRender = [];
    
    if (category === 'all') {
        Object.values(products).forEach(categoryProducts => {
            productsToRender = [...productsToRender, ...categoryProducts];
        });
    } else {
        productsToRender = products[category] || [];
    }
    
    if (productsToRender.length === 0) {
        noProducts.style.display = 'block';
        return;
    } else {
        noProducts.style.display = 'none';
    }
    
    productsToRender.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.setAttribute('data-category', product.category);
        
        // Check if accessory for specific styling
        const isAccessory = product.category === 'accessories';
        card.classList.add(isAccessory ? 'accessory-card' : 'laptop-card');
        
        const specsHTML = product.specs.map(spec => 
            `<span class="spec-tag">${spec}</span>`
        ).join('');
        
        // NO USAGE SECTION - Removed completely
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-specs">
                    ${specsHTML}
                </div>
                <button class="view-details-btn" type="button">
                    <i class="fas fa-eye"></i>
                    <span>View Details</span>
                </button>
            </div>
        `;
        
        grid.appendChild(card);
        
        // Animate in
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.05,
            ease: "power3.out"
        });
        
        // Attach click event to this specific card's button
        const viewBtn = card.querySelector('.view-details-btn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openModal(product);
            });
        }
    });
    
    console.log('Rendered', productsToRender.length, 'products');
}

// MODAL EVENT LISTENERS
function setupModalEventListeners() {
    if (!modal || !modalOverlay || !modalCloseBtn || !modalContent) {
        console.error('Modal elements not found');
        return;
    }
    
    modalCloseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
    });
    
    modalOverlay.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
    });
    
    modalContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isModalOpen) {
            closeModal();
        }
    });
}

// OPEN MODAL
function openModal(product) {

    if (!product || !modal || !modalBody) return;

    // Smart icon detection
    const getSpecIcon = (spec) => {

        spec = spec.toLowerCase();

        if (spec.includes("ram")) return "fa-memory";
        if (spec.includes("ssd")) return "fa-hard-drive";
        if (spec.includes("display") || spec.includes("hz")) return "fa-desktop";
        if (spec.includes("intel") || spec.includes("ryzen") || spec.includes("chip")) return "fa-microchip";
        if (spec.includes("windows") || spec.includes("macos")) return "fa-window-maximize";
        if (spec.includes("battery")) return "fa-battery-full";
        if (spec.includes("graphics") || spec.includes("rtx") || spec.includes("gtx")) return "fa-gamepad";

        return "fa-circle-check";
    };

    const specsGrid = product.specs.map(spec => {

        const icon = getSpecIcon(spec);

        return `
        <div class="modal-spec-item">
            <i class="fas ${icon} spec-icon"></i>
            <span>${spec}</span>
        </div>
        `;
        
    }).join("");

    modalBody.innerHTML = `

        <div class="modal-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="modal-product-info">

            <div class="modal-product-brand">${product.brand}</div>

            <h2 class="modal-product-title">${product.name}</h2>

            ${product.badge ? `<span class="product-badge modal-badge">${product.badge}</span>` : ''}

            <h3 class="spec-title">Specifications</h3>

            <div class="modal-specs-grid">
                ${specsGrid}
            </div>

        </div>
    `;

    isModalOpen = true;

    modal.classList.add('active');

    document.body.style.overflow = 'hidden';
}


// CLOSE MODAL
function closeModal() {
    if (!modal) return;
    
    isModalOpen = false;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}


// GSAP ANIMATIONS
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out"
    });
    
    gsap.to('.products-header h1', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out"
    });
    
    gsap.to('.products-header p', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "power3.out"
    });
    
    gsap.to('.category-menu', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.8,
        ease: "power3.out"
    });
    
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: '.navbar' }
    });
}


// CUSTOM CURSOR
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 768 && cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX - 10,
                y: e.clientY - 10,
                duration: 0.1
            });
            
            gsap.to(follower, {
                x: e.clientX - 20,
                y: e.clientY - 20,
                duration: 0.3
            });
        });
        
        document.querySelectorAll('a, button, .product-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 1.5, opacity: 0.5 });
                gsap.to(follower, { scale: 1.5, opacity: 0.2 });
            });
            
            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, opacity: 1 });
                gsap.to(follower, { scale: 1, opacity: 1 });
            });
        });
    }
}


// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    // Toggle active classes
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Handle Newsletter
function handleNewsletter(e) {
    e.preventDefault();

    const emailInput = document.getElementById("Email");
    const email = emailInput.value.trim();

    // Email validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Email subject & body
    const subject = "Customer Requirement - ICONIC IT";
    const body = `Hello ICONIC IT,

    My Email: ${email}

    I would like to know more about your products and services,
    Please contact me.

    Thank you.`;

    // Mailto link
    const mailtoLink = `mailto:shobha@iconic-it.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Reset form
    emailInput.value = "";
};

// GLOBAL FUNCTIONS
window.filterProducts = filterProducts;
window.openModal = openModal;
window.closeModal = closeModal;