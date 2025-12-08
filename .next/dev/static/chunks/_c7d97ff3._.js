(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/watches-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllBrands",
    ()=>getAllBrands,
    "getFeaturedWatches",
    ()=>getFeaturedWatches,
    "getPopularWatches",
    ()=>getPopularWatches,
    "getWatchBySlug",
    ()=>getWatchBySlug,
    "watches",
    ()=>watches
]);
const watches = [
    {
        id: "1",
        slug: "rolex-submariner-gold",
        name: "Submariner Gold Edition",
        brand: "Rolex",
        price: 12500,
        stock: 5,
        description: "The Rolex Submariner is a legendary diving watch, known for its precision and luxury. This gold edition features an 18k gold case with a stunning blue dial.",
        images: [
            "/luxury-gold-rolex-submariner-watch.jpg"
        ],
        tags: [
            "luxury",
            "diving",
            "gold"
        ],
        sku: "ROL-SUB-001",
        featured: true,
        popular: true
    },
    {
        id: "2",
        slug: "omega-seamaster-blue",
        name: "Seamaster Professional",
        brand: "Omega",
        price: 5200,
        salePrice: 4800,
        stock: 12,
        description: "The Omega Seamaster Professional is the watch of choice for those who demand precision. Features a ceramic bezel and co-axial escapement.",
        images: [
            "/omega-seamaster-blue-dial-professional-watch.jpg"
        ],
        tags: [
            "professional",
            "diving",
            "ceramic"
        ],
        sku: "OMG-SEA-002",
        featured: true
    },
    {
        id: "3",
        slug: "tag-heuer-carrera",
        name: "Carrera Chronograph",
        brand: "Tag Heuer",
        price: 3800,
        stock: 8,
        description: "The TAG Heuer Carrera is a racing-inspired chronograph with a sleek design. Perfect for those who appreciate motorsport heritage.",
        images: [
            "/tag-heuer-carrera-chronograph-racing-watch.jpg"
        ],
        tags: [
            "racing",
            "chronograph",
            "sport"
        ],
        sku: "TAG-CAR-003",
        popular: true
    },
    {
        id: "4",
        slug: "patek-philippe-nautilus",
        name: "Nautilus Steel",
        brand: "Patek Philippe",
        price: 35000,
        stock: 2,
        description: "The Patek Philippe Nautilus is an icon of luxury watchmaking. This steel version features the distinctive porthole design.",
        images: [
            "/patek-philippe-nautilus-steel-luxury-watch.jpg"
        ],
        tags: [
            "luxury",
            "steel",
            "iconic"
        ],
        sku: "PAT-NAU-004",
        featured: true
    },
    {
        id: "5",
        slug: "audemars-royal-oak",
        name: "Royal Oak Offshore",
        brand: "Audemars Piguet",
        price: 28000,
        salePrice: 25500,
        stock: 3,
        description: "The Audemars Piguet Royal Oak Offshore is a bold statement piece. Features an octagonal bezel and 'Grande Tapisserie' dial.",
        images: [
            "/audemars-piguet-royal-oak-offshore-luxury-watch.jpg"
        ],
        tags: [
            "luxury",
            "sport",
            "bold"
        ],
        sku: "AUD-ROY-005",
        popular: true
    },
    {
        id: "6",
        slug: "breitling-navitimer",
        name: "Navitimer B01",
        brand: "Breitling",
        price: 8500,
        stock: 6,
        description: "The Breitling Navitimer is the quintessential pilot's watch. Features an iconic slide rule bezel and in-house chronograph movement.",
        images: [
            "/breitling-navitimer-pilot-chronograph-watch.jpg"
        ],
        tags: [
            "pilot",
            "chronograph",
            "aviation"
        ],
        sku: "BRE-NAV-006",
        featured: true
    },
    {
        id: "7",
        slug: "cartier-santos",
        name: "Santos de Cartier",
        brand: "Cartier",
        price: 7200,
        stock: 9,
        description: "The Cartier Santos is one of the first modern wristwatches. Features an elegant square case with exposed screws.",
        images: [
            "/cartier-santos-elegant-square-watch.jpg"
        ],
        tags: [
            "elegant",
            "classic",
            "dress"
        ],
        sku: "CAR-SAN-007"
    },
    {
        id: "8",
        slug: "iwc-portugieser",
        name: "Portugieser Automatic",
        brand: "IWC",
        price: 9800,
        salePrice: 9200,
        stock: 4,
        description: "The IWC Portugieser is a refined dress watch with a clean dial and Arabic numerals. Perfect for the discerning gentleman.",
        images: [
            "/iwc-portugieser-automatic-dress-watch.jpg"
        ],
        tags: [
            "dress",
            "automatic",
            "refined"
        ],
        sku: "IWC-POR-008",
        popular: true
    }
];
function getWatchBySlug(slug) {
    return watches.find((w)=>w.slug === slug);
}
function getFeaturedWatches() {
    return watches.filter((w)=>w.featured);
}
function getPopularWatches() {
    return watches.filter((w)=>w.popular);
}
function getAllBrands() {
    return [
        ...new Set(watches.map((w)=>w.brand))
    ];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/admin-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminProvider",
    ()=>AdminProvider,
    "useAdmin",
    ()=>useAdmin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watches$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/watches-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const AdminContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const ADMIN_EMAIL = "adminsamir@gmail.com";
const ADMIN_PASSWORD = "samiradmin";
function AdminProvider({ children }) {
    _s();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watches$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["watches"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminProvider.useEffect": ()=>{
            const auth = localStorage.getItem("storgenius-admin-auth");
            if (auth === "true") {
                setIsAuthenticated(true);
            }
            const savedProducts = localStorage.getItem("storgenius-products");
            if (savedProducts) {
                setProducts(JSON.parse(savedProducts));
            }
        }
    }["AdminProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminProvider.useEffect": ()=>{
            localStorage.setItem("storgenius-products", JSON.stringify(products));
        }
    }["AdminProvider.useEffect"], [
        products
    ]);
    const login = (email, password)=>{
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            localStorage.setItem("storgenius-admin-auth", "true");
            return true;
        }
        return false;
    };
    const logout = ()=>{
        setIsAuthenticated(false);
        localStorage.removeItem("storgenius-admin-auth");
    };
    const addProduct = (product)=>{
        setProducts((prev)=>[
                ...prev,
                product
            ]);
    };
    const updateProduct = (id, product)=>{
        setProducts((prev)=>prev.map((p)=>p.id === id ? product : p));
    };
    const deleteProduct = (id)=>{
        setProducts((prev)=>prev.filter((p)=>p.id !== id));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AdminContext.Provider, {
        value: {
            isAuthenticated,
            login,
            logout,
            products,
            addProduct,
            updateProduct,
            deleteProduct
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/admin-context.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_s(AdminProvider, "r+GkQA0weRook6062CYAAGCopN8=");
_c = AdminProvider;
function useAdmin() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AdminContext);
    if (!context) {
        throw new Error("useAdmin must be used within an AdminProvider");
    }
    return context;
}
_s1(useAdmin, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AdminProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_c7d97ff3._.js.map