import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft, Camera, Check, ShoppingBag, ShoppingCart,
  Eye, EyeOff, Trash2, CheckCircle2, List, Search,
  RotateCcw, Edit3, X, Minus, Plus, Receipt,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────
type Screen = "splash" | "login" | "register" | "home" | "nameList" | "addItems" | "viewList";
type CameraState = "idle" | "viewfinder" | "capturing" | "analyzing" | "preview";

interface ShoppingItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  checked: boolean;
}

interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingItem[];
  createdAt: string;
}

// ─── Mock product database (simulates AI recognition) ───────────
const PRODUCTS = [
  { name: "Leite Integral Itambé 1L", price: 4.99 },
  { name: "Pão de Forma Integral Seven Boys", price: 8.50 },
  { name: "Arroz Branco Tio João 5kg", price: 22.90 },
  { name: "Feijão Carioca Camil 1kg", price: 9.75 },
  { name: "Frango Inteiro Resfriado", price: 28.90 },
  { name: "Óleo de Soja Liza 900ml", price: 7.49 },
  { name: "Macarrão Espaguete Barilla 500g", price: 6.29 },
  { name: "Molho de Tomate Pomarola 340g", price: 3.99 },
  { name: "Queijo Mussarela Fatiado 500g", price: 19.90 },
  { name: "Iogurte Natural Nestlé 170g", price: 2.89 },
  { name: "Sabão em Pó OMO 1kg", price: 14.90 },
  { name: "Shampoo Pantene Hidratação 400ml", price: 18.90 },
  { name: "Desodorante Rexona Men 150ml", price: 12.50 },
  { name: "Café Pilão Extra Forte 500g", price: 16.90 },
  { name: "Açúcar Refinado União 1kg", price: 4.89 },
  { name: "Biscoito Oreo 130g", price: 5.49 },
  { name: "Refrigerante Coca-Cola 2L", price: 9.99 },
  { name: "Detergente Ypê Neutro 500ml", price: 2.99 },
  { name: "Farinha de Trigo Dona Benta 1kg", price: 5.75 },
  { name: "Manteiga President com Sal 200g", price: 11.90 },
];

const fmt = (v: number) => `R$ ${v.toFixed(2).replace(".", ",")}`;
const calcTotal = (items: ShoppingItem[]) => items.reduce((s, i) => s + i.price * i.quantity, 0);
const calcChecked = (items: ShoppingItem[]) =>
  items.filter(i => i.checked).reduce((s, i) => s + i.price * i.quantity, 0);

// ─── Panda SVG ──────────────────────────────────────────────────
function PandaFace({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <circle cx="22" cy="30" r="18" fill="#1A1A1A" />
      <circle cx="98" cy="30" r="18" fill="#1A1A1A" />
      <circle cx="60" cy="66" r="46" fill="white" />
      <ellipse cx="41" cy="58" rx="13" ry="15" fill="#1A1A1A" transform="rotate(-8 41 58)" />
      <ellipse cx="79" cy="58" rx="13" ry="15" fill="#1A1A1A" transform="rotate(8 79 58)" />
      <circle cx="41" cy="58" r="7" fill="white" />
      <circle cx="79" cy="58" r="7" fill="white" />
      <circle cx="42" cy="59" r="4" fill="#1A1A1A" />
      <circle cx="80" cy="59" r="4" fill="#1A1A1A" />
      <circle cx="44" cy="57" r="1.5" fill="white" />
      <circle cx="82" cy="57" r="1.5" fill="white" />
      <ellipse cx="60" cy="76" rx="5" ry="3.5" fill="#1A1A1A" />
      <path d="M53 84 Q60 92 67 84" stroke="#1A1A1A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.78h5.4c-.24 1.26-.96 2.32-2.04 3.04v2.52h3.3c1.94-1.78 3.06-4.4 3.06-7.34z" fill="#4285F4" />
      <path d="M10 20c2.7 0 4.96-.9 6.62-2.44l-3.3-2.52c-.9.6-2.04.96-3.32.96-2.56 0-4.72-1.72-5.5-4.04H1.08v2.6C2.74 17.78 6.1 20 10 20z" fill="#34A853" />
      <path d="M4.5 11.96c-.2-.6-.32-1.24-.32-1.96s.12-1.36.32-1.96V5.44H1.08A9.97 9.97 0 000 10c0 1.6.38 3.12 1.08 4.44l3.42-2.48z" fill="#FBBC04" />
      <path d="M10 3.96c1.44 0 2.72.5 3.74 1.46l2.8-2.8C14.96.9 12.7 0 10 0 6.1 0 2.74 2.22 1.08 5.44l3.42 2.52C5.28 5.68 7.44 3.96 10 3.96z" fill="#EA4335" />
    </svg>
  );
}

// ─── Camera Overlay ─────────────────────────────────────────────
function CameraOverlay({
  cameraState,
  detectedProduct,
  onCapture,
  onClose,
  onConfirm,
  onRetry,
}: {
  cameraState: CameraState;
  detectedProduct: { name: string; price: number } | null;
  onCapture: () => void;
  onClose: () => void;
  onConfirm: () => void;
  onRetry: () => void;
}) {
  return (
    <motion.div
      key="camera"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#060d08] z-50 flex flex-col"
    >
      {/* Capture flash */}
      <AnimatePresence>
        {cameraState === "capturing" && (
          <motion.div
            key="flash"
            className="absolute inset-0 bg-white z-10 pointer-events-none"
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.38 }}
          />
        )}
      </AnimatePresence>

      {/* ── Viewfinder / Capturing ── */}
      {(cameraState === "viewfinder" || cameraState === "capturing") && (
        <>
          <div className="flex items-center justify-between px-6 pt-14 pb-2 relative z-20">
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center">
              <X size={24} className="text-white" />
            </button>
            <span className="text-white/60 text-sm font-['Inter',sans-serif]">Escaneie o produto</span>
            <div className="w-10" />
          </div>

          <div className="flex-1 flex items-center justify-center relative z-20">
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse 280px 280px at center, transparent 40%, rgba(0,0,0,0.75) 100%)" }}
            />
            <div className="relative w-64 h-64">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-9 h-9 border-t-2 border-l-2 border-[#74C69D]" />
              <div className="absolute top-0 right-0 w-9 h-9 border-t-2 border-r-2 border-[#74C69D]" />
              <div className="absolute bottom-0 left-0 w-9 h-9 border-b-2 border-l-2 border-[#74C69D]" />
              <div className="absolute bottom-0 right-0 w-9 h-9 border-b-2 border-r-2 border-[#74C69D]" />
              {/* Scan line */}
              <motion.div
                animate={{ y: [0, 230, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1 right-1 h-0.5 bg-gradient-to-r from-transparent via-[#74C69D] to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center">
                  <ShoppingBag size={24} className="text-white/20" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 pb-12 flex flex-col items-center gap-4">
            <p className="text-white/35 text-xs font-['Inter',sans-serif]">
              A IA identificará o produto e preço automaticamente
            </p>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={onCapture}
              className="w-20 h-20 rounded-full border-4 border-white/80 flex items-center justify-center"
            >
              <div className="w-14 h-14 rounded-full bg-white" />
            </motion.button>
          </div>
        </>
      )}

      {/* ── Analyzing ── */}
      {cameraState === "analyzing" && (
        <div className="flex-1 flex flex-col items-center justify-center gap-7 px-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-[#1B4332] border-t-[#74C69D] rounded-full"
          />
          <div className="text-center">
            <p className="text-white text-xl font-bold font-['Poppins',sans-serif] mb-1.5">
              Analisando produto...
            </p>
            <p className="text-white/45 text-sm font-['Inter',sans-serif]">
              Identificando nome e extraindo preço
            </p>
          </div>
          <div className="flex flex-col gap-2 w-full max-w-[240px]">
            {["Lendo código de barras...", "Consultando base de dados...", "Extraindo valor..."].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.45 }}
                className="flex items-center gap-2.5"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.45 + 0.25, type: "spring" }}
                  className="w-4 h-4 rounded-full bg-[#2D7A4F] flex items-center justify-center flex-shrink-0"
                >
                  <Check size={8} className="text-white" strokeWidth={3} />
                </motion.div>
                <span className="text-white/55 text-xs font-['Inter',sans-serif]">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ── Preview ── */}
      {cameraState === "preview" && detectedProduct && (
        <>
          <div className="flex items-center px-6 pt-14 pb-4">
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-white/50">
              <X size={22} />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center px-6">
            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-2 bg-[#1B4332]/70 border border-[#74C69D]/25 rounded-full px-3 py-1.5">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-[#74C69D]"
                  />
                  <span className="text-[#74C69D] text-[11px] font-semibold font-['Poppins',sans-serif] tracking-wider uppercase">
                    Produto detectado
                  </span>
                  <span className="text-[#74C69D]/50 text-[10px] font-['Inter',sans-serif]">· 98% confiança</span>
                </div>
              </div>

              <div className="bg-white/8 border border-white/10 rounded-2xl p-5 mb-5">
                <p className="text-white/40 text-[10px] font-['Poppins',sans-serif] uppercase tracking-widest mb-1.5">
                  Nome do produto
                </p>
                <p className="text-white text-lg font-bold font-['Poppins',sans-serif] leading-snug mb-5">
                  {detectedProduct.name}
                </p>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/40 text-[10px] font-['Poppins',sans-serif] uppercase tracking-widest mb-1">
                      Preço identificado
                    </p>
                    <p className="text-[#74C69D] text-3xl font-bold font-['Poppins',sans-serif]">
                      {fmt(detectedProduct.price)}
                    </p>
                  </div>
                  <div className="bg-[#2D7A4F]/25 rounded-xl px-3 py-1.5 border border-[#74C69D]/20">
                    <span className="text-[#74C69D] text-xs font-semibold font-['Poppins',sans-serif]">
                      Por unidade
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="px-6 pb-10 space-y-3"
          >
            <button
              onClick={onConfirm}
              className="w-full py-4 bg-[#2D7A4F] text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/40 flex items-center justify-center gap-2.5"
            >
              <Check size={18} strokeWidth={2.5} />
              Adicionar à lista
            </button>
            <button
              onClick={onRetry}
              className="w-full py-3.5 bg-white/8 text-white/75 font-semibold rounded-2xl font-['Poppins',sans-serif] text-sm flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} />
              Escanear novamente
            </button>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

// ─── Item Card (shared) ─────────────────────────────────────────
function ItemCard({
  item,
  editable,
  onCheck,
  onQtyChange,
  onRemove,
}: {
  item: ShoppingItem;
  editable: boolean;
  onCheck: () => void;
  onQtyChange: (delta: number) => void;
  onRemove: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      className={`bg-white rounded-xl px-4 py-3.5 shadow-sm border transition-colors ${
        item.checked ? "border-[#2D7A4F] bg-[#F0FBF4]" : "border-[#D8F3DC]"
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onCheck}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
            item.checked ? "bg-[#2D7A4F] border-[#2D7A4F]" : "border-[#B7D8C3]"
          }`}
        >
          {item.checked && <Check size={11} className="text-white" strokeWidth={3} />}
        </button>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold font-['Poppins',sans-serif] leading-tight ${
            item.checked ? "line-through text-[#8FAF97]" : "text-[#1A2E1F]"
          }`}>
            {item.name}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            {editable ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onQtyChange(-1)}
                  className="w-6 h-6 rounded-md bg-[#E8F5EC] flex items-center justify-center"
                >
                  <Minus size={11} className="text-[#2D7A4F]" />
                </button>
                <span className="text-xs font-bold text-[#1A2E1F] font-['Poppins',sans-serif] w-4 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => onQtyChange(1)}
                  className="w-6 h-6 rounded-md bg-[#E8F5EC] flex items-center justify-center"
                >
                  <Plus size={11} className="text-[#2D7A4F]" />
                </button>
                <span className="text-xs text-[#8FAF97] font-['Inter',sans-serif]">× {fmt(item.price)}</span>
              </div>
            ) : (
              <span className="text-xs text-[#8FAF97] font-['Inter',sans-serif]">
                {item.quantity > 1 ? `${item.quantity} × ` : ""}{fmt(item.price)}
              </span>
            )}
          </div>
        </div>
        <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
          <p className={`text-sm font-bold font-['Poppins',sans-serif] ${
            item.checked ? "text-[#8FAF97]" : "text-[#2D7A4F]"
          }`}>
            {fmt(item.price * item.quantity)}
          </p>
          {editable && (
            <button onClick={onRemove} className="text-[#C7E3CF] hover:text-red-400 transition-colors">
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Total Footer ────────────────────────────────────────────────
function TotalFooter({ items }: { items: ShoppingItem[] }) {
  const total = calcTotal(items);
  const checked = calcChecked(items);
  const pct = items.length > 0 ? items.filter(i => i.checked).length / items.length : 0;

  return (
    <div className="flex-shrink-0 px-6 py-4 bg-white border-t border-[#D8F3DC]">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-[#8FAF97] font-['Inter',sans-serif] uppercase tracking-wide">
          {items.filter(i => i.checked).length}/{items.length} conferidos
        </span>
        <span className="text-xs text-[#5A7A65] font-['Inter',sans-serif]">
          Conf.: {fmt(checked)}
        </span>
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-base font-semibold text-[#1A2E1F] font-['Poppins',sans-serif]">
          Total da lista
        </span>
        <span className="text-2xl font-bold text-[#2D7A4F] font-['Poppins',sans-serif]">
          {fmt(total)}
        </span>
      </div>
      <div className="h-1.5 bg-[#E8F5EC] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#2D7A4F] rounded-full"
          animate={{ width: `${pct * 100}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
        />
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [direction, setDirection] = useState(1);
  const [lists, setLists] = useState<ShoppingList[]>([]);

  // New list flow
  const [currentListName, setCurrentListName] = useState("");
  const [currentItems, setCurrentItems] = useState<ShoppingItem[]>([]);
  const [savedListName, setSavedListName] = useState("");
  const [savedTotal, setSavedTotal] = useState(0);
  const [justSavedListId, setJustSavedListId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // View / edit
  const [viewingListId, setViewingListId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Camera (global within phone, used from addItems + viewList edit)
  const [cameraState, setCameraState] = useState<CameraState>("idle");
  const [detectedProduct, setDetectedProduct] = useState<{ name: string; price: number } | null>(null);
  const [cameraCtx, setCameraCtx] = useState<"create" | "edit">("create");

  // Auth
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPw, setRegPw] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [showRegPw, setShowRegPw] = useState(false);
  const [showRegConfirm, setShowRegConfirm] = useState(false);

  const go = (to: Screen, dir = 1) => { setDirection(dir); setScreen(to); };

  useEffect(() => {
    if (screen !== "splash") return;
    const t = setTimeout(() => go("login"), 2800);
    return () => clearTimeout(t);
  }, [screen]);

  // ── Camera ────────────────────────────────────────────────────
  const openCamera = (ctx: "create" | "edit") => {
    setCameraCtx(ctx);
    setCameraState("viewfinder");
  };

  const handleCapture = () => {
    setCameraState("capturing");
    setTimeout(() => {
      setCameraState("analyzing");
      setTimeout(() => {
        const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
        setDetectedProduct(p);
        setCameraState("preview");
      }, 1900);
    }, 420);
  };

  const handleConfirm = () => {
    if (!detectedProduct) return;
    const item: ShoppingItem = {
      id: Date.now().toString(),
      name: detectedProduct.name,
      price: detectedProduct.price,
      quantity: 1,
      checked: false,
    };
    if (cameraCtx === "create") {
      setCurrentItems(p => [...p, item]);
    } else {
      setLists(p => p.map(l =>
        l.id === viewingListId ? { ...l, items: [...l.items, item] } : l
      ));
    }
    setDetectedProduct(null);
    setCameraState("idle");
  };

  const handleRetry = () => { setDetectedProduct(null); setCameraState("viewfinder"); };
  const handleCloseCamera = () => { setDetectedProduct(null); setCameraState("idle"); };

  // ── Save new list ─────────────────────────────────────────────
  const saveList = () => {
    const id = Date.now().toString();
    setSavedListName(currentListName);
    setSavedTotal(calcTotal(currentItems));
    setJustSavedListId(id);
    setLists(p => [...p, {
      id,
      name: currentListName,
      items: [...currentItems],
      createdAt: new Date().toLocaleDateString("pt-BR"),
    }]);
    setShowSuccess(true);
  };

  // ── View / edit list ──────────────────────────────────────────
  const viewingList = lists.find(l => l.id === viewingListId) ?? null;

  const updateItem = (itemId: string, patch: Partial<ShoppingItem>) => {
    setLists(p => p.map(l =>
      l.id === viewingListId
        ? { ...l, items: l.items.map(i => i.id === itemId ? { ...i, ...patch } : i) }
        : l
    ));
  };

  const removeItem = (itemId: string) => {
    setLists(p => p.map(l =>
      l.id === viewingListId ? { ...l, items: l.items.filter(i => i.id !== itemId) } : l
    ));
  };

  // ── Shared style tokens ───────────────────────────────────────
  const v = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };
  const spring = { type: "spring", stiffness: 340, damping: 34 };
  const inp = "w-full px-4 py-3.5 rounded-xl bg-[#E8F5EC] border border-transparent focus:border-[#2D7A4F] focus:bg-white focus:outline-none text-[#1A2E1F] placeholder-[#8FAF97] transition-all text-sm font-['Inter',sans-serif]";
  const lbl = "block text-[10px] font-semibold text-[#2D7A4F] mb-1.5 uppercase tracking-widest font-['Poppins',sans-serif]";

  return (
    <div className="min-h-screen bg-[#0D1F16] flex items-center justify-center p-4 font-['Inter',sans-serif]">
      <div
        className="relative w-full max-w-[390px] h-[844px] bg-[#F5FBF7] rounded-[44px] overflow-hidden"
        style={{ boxShadow: "0 60px 120px rgba(0,0,0,0.6), 0 0 0 12px #1A3D2B, 0 0 0 14px #0D1F16" }}
      >
        {/* ── Screens ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait" custom={direction}>

          {/* SPLASH */}
          {screen === "splash" && (
            <motion.div key="splash" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 bg-[#1B4332] flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2D7A4F]/20" />
              <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#2D7A4F]/12" />
              <motion.div
                initial={{ scale: 0, rotate: -18 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.25, type: "spring", stiffness: 155, damping: 14 }}
                className="mb-8 relative"
              >
                <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center ring-4 ring-white/10">
                  <PandaFace size={116} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 300 }}
                  className="absolute -bottom-1 -right-1 w-11 h-11 bg-[#FF6347] rounded-full flex items-center justify-center shadow-lg"
                >
                  <Camera size={18} className="text-white" />
                </motion.div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="text-center">
                <h1 className="text-[44px] font-bold text-white font-['Poppins',sans-serif] leading-none tracking-tight">
                  Pandas<span className="text-[#74C69D]">Vision</span>
                </h1>
                <p className="text-[#74C69D] text-sm tracking-[0.22em] uppercase mt-2.5 font-medium font-['Inter',sans-serif]">
                  ListaInteligente
                </p>
                <p className="text-white/32 text-xs mt-1.5 font-['Inter',sans-serif]">Conferência de compras por imagem</p>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-20 flex gap-3">
                {[0, 1, 2].map(i => (
                  <motion.div key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.22, ease: "easeInOut" }}
                    className="w-2 h-2 rounded-full bg-[#74C69D]" />
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* LOGIN */}
          {screen === "login" && (
            <motion.div key="login" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 overflow-y-auto">
              <div className="min-h-full flex flex-col">
                <div className="bg-[#1B4332] px-7 pt-16 pb-10 rounded-b-[44px] relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#2D7A4F]/18" />
                  <div className="flex justify-center mb-5 relative">
                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center ring-4 ring-white/10">
                      <PandaFace size={80} />
                    </div>
                  </div>
                  <h1 className="text-[30px] font-bold text-white font-['Poppins',sans-serif] text-center">Bem-vindo!</h1>
                  <p className="text-[#74C69D] text-sm text-center mt-1.5 font-['Inter',sans-serif]">Entre para gerenciar suas compras</p>
                </div>
                <div className="flex-1 px-7 pt-8 pb-8">
                  <div className="mb-4"><label className={lbl}>Email</label>
                    <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="seu@email.com" className={inp} /></div>
                  <div className="mb-2"><label className={lbl}>Senha</label>
                    <div className="relative">
                      <input type={showLoginPw ? "text" : "password"} value={loginPw} onChange={e => setLoginPw(e.target.value)} placeholder="••••••••" className={`${inp} pr-12`} />
                      <button onClick={() => setShowLoginPw(!showLoginPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5A7A65]">
                        {showLoginPw ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-end mb-7">
                    <button className="text-xs text-[#2D7A4F] font-semibold font-['Poppins',sans-serif]">Esqueceu a senha?</button>
                  </div>
                  <button onClick={() => go("home")} className="w-full py-4 bg-[#2D7A4F] text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 mb-4 active:scale-95 transition-transform">Entrar</button>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1 h-px bg-[#D8F3DC]" /><span className="text-xs text-[#8FAF97] font-['Inter',sans-serif]">ou continue com</span><div className="flex-1 h-px bg-[#D8F3DC]" />
                  </div>
                  <button className="w-full py-3.5 bg-white border border-[#D8F3DC] rounded-2xl font-semibold font-['Poppins',sans-serif] text-sm text-[#1A2E1F] flex items-center justify-center gap-3 shadow-sm mb-8">
                    <GoogleIcon />Entrar com Google
                  </button>
                  <p className="text-center text-sm text-[#5A7A65] font-['Inter',sans-serif]">
                    Não tem conta?{" "}<button onClick={() => go("register")} className="text-[#2D7A4F] font-bold">Cadastre-se</button>
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* REGISTER */}
          {screen === "register" && (
            <motion.div key="register" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 overflow-y-auto">
              <div className="min-h-full flex flex-col">
                <div className="bg-[#1B4332] px-7 pt-16 pb-8 rounded-b-[44px] relative overflow-hidden">
                  <div className="absolute -top-8 -left-10 w-44 h-44 rounded-full bg-[#2D7A4F]/14" />
                  <button onClick={() => go("login", -1)} className="flex items-center gap-2 text-[#74C69D] mb-5 relative">
                    <ArrowLeft size={20} /><span className="text-sm font-medium font-['Poppins',sans-serif]">Voltar para login</span>
                  </button>
                  <h1 className="text-[30px] font-bold text-white font-['Poppins',sans-serif]">Criar conta</h1>
                  <p className="text-[#74C69D] text-sm mt-1.5 font-['Inter',sans-serif]">Preencha seus dados para começar</p>
                </div>
                <div className="flex-1 px-7 pt-7 pb-8">
                  <div className="mb-4"><label className={lbl}>Nome completo</label><input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="João Silva" className={inp} /></div>
                  <div className="mb-4"><label className={lbl}>Email</label><input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="seu@email.com" className={inp} /></div>
                  <div className="mb-4"><label className={lbl}>Senha</label>
                    <div className="relative">
                      <input type={showRegPw ? "text" : "password"} value={regPw} onChange={e => setRegPw(e.target.value)} placeholder="••••••••" className={`${inp} pr-12`} />
                      <button onClick={() => setShowRegPw(!showRegPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5A7A65]">{showRegPw ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                    </div>
                  </div>
                  <div className="mb-7"><label className={lbl}>Confirmar senha</label>
                    <div className="relative">
                      <input type={showRegConfirm ? "text" : "password"} value={regConfirm} onChange={e => setRegConfirm(e.target.value)} placeholder="••••••••" className={`${inp} pr-12`} />
                      <button onClick={() => setShowRegConfirm(!showRegConfirm)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5A7A65]">{showRegConfirm ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                    </div>
                    {regConfirm && regPw !== regConfirm && <p className="text-red-400 text-xs mt-1.5 font-['Inter',sans-serif]">Senhas não coincidem</p>}
                  </div>
                  <button onClick={() => go("home")} className="w-full py-4 bg-[#2D7A4F] text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 mb-6 active:scale-95 transition-transform">Criar conta</button>
                  <p className="text-center text-sm text-[#5A7A65] font-['Inter',sans-serif]">Já tem conta?{" "}<button onClick={() => go("login", -1)} className="text-[#2D7A4F] font-bold">Entrar</button></p>
                </div>
              </div>
            </motion.div>
          )}

          {/* HOME */}
          {screen === "home" && (
            <motion.div key="home" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 flex flex-col">
              <div className="bg-[#1B4332] px-6 pt-16 pb-6 rounded-b-[36px] relative overflow-hidden flex-shrink-0">
                <div className="absolute -top-6 -right-6 w-40 h-40 rounded-full bg-[#2D7A4F]/20" />
                <div className="flex items-start justify-between mb-5 relative">
                  <div>
                    <p className="text-[#74C69D] text-[10px] font-medium uppercase tracking-widest font-['Poppins',sans-serif]">Olá, João!</p>
                    <h1 className="text-[27px] font-bold text-white font-['Poppins',sans-serif] leading-tight mt-0.5">Minhas Listas</h1>
                    <p className="text-white/38 text-xs mt-0.5 font-['Inter',sans-serif]">
                      {lists.length === 0 ? "Nenhuma lista criada" : `${lists.length} lista${lists.length > 1 ? "s" : ""} salva${lists.length > 1 ? "s" : ""}`}
                    </p>
                  </div>
                  <div className="w-[52px] h-[52px] bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1 ring-2 ring-white/10">
                    <PandaFace size={38} />
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2.5">
                  <Search size={15} className="text-[#74C69D] flex-shrink-0" />
                  <span className="text-white/38 text-sm font-['Inter',sans-serif]">Buscar lista...</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                {lists.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center pb-16">
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 }}>
                      <div className="w-36 h-36 bg-[#D8F3DC] rounded-full flex items-center justify-center mb-7 mx-auto">
                        <ShoppingCart size={58} className="text-[#2D7A4F]" strokeWidth={1.4} />
                      </div>
                      <h3 className="text-xl font-bold text-[#1A2E1F] font-['Poppins',sans-serif] mb-2">Nenhuma lista ainda</h3>
                      <p className="text-sm text-[#5A7A65] font-['Inter',sans-serif] max-w-[190px] leading-relaxed">
                        Toque no <span className="font-bold text-[#2D7A4F]">+</span> para criar sua primeira lista de compras
                      </p>
                    </motion.div>
                  </div>
                ) : (
                  <div className="space-y-3 pb-24">
                    {lists.map((list, i) => {
                      const total = calcTotal(list.items);
                      const checked = list.items.filter(it => it.checked).length;
                      const pct = list.items.length > 0 ? checked / list.items.length : 0;
                      return (
                        <motion.button key={list.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.055 }}
                          onClick={() => { setViewingListId(list.id); setIsEditing(false); go("viewList"); }}
                          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#D8F3DC] text-left">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-[#D8F3DC] rounded-xl flex items-center justify-center flex-shrink-0">
                              <ShoppingBag size={22} className="text-[#2D7A4F]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-[#1A2E1F] font-['Poppins',sans-serif] text-sm truncate">{list.name}</h4>
                              <p className="text-xs text-[#5A7A65] font-['Inter',sans-serif] mt-0.5">
                                {list.items.length} {list.items.length === 1 ? "item" : "itens"} · {list.createdAt}
                              </p>
                            </div>
                            <div className="flex-shrink-0 text-right">
                              <p className="text-sm font-bold text-[#2D7A4F] font-['Poppins',sans-serif]">{fmt(total)}</p>
                              <p className="text-[10px] text-[#8FAF97] font-['Inter',sans-serif]">{checked}/{list.items.length} conf.</p>
                            </div>
                          </div>
                          {list.items.length > 0 && (
                            <div className="mt-3 h-1 bg-[#E8F5EC] rounded-full overflow-hidden">
                              <div className="h-full bg-[#2D7A4F] rounded-full transition-all" style={{ width: `${pct * 100}%` }} />
                            </div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="absolute bottom-8 right-6">
                <motion.button
                  whileTap={{ scale: 0.88 }} whileHover={{ scale: 1.06 }}
                  onClick={() => { setCurrentItems([]); setCurrentListName(""); go("nameList"); }}
                  className="w-16 h-16 bg-[#2D7A4F] rounded-full flex items-center justify-center shadow-2xl shadow-[#2D7A4F]/50"
                >
                  <Plus size={30} className="text-white" strokeWidth={2.5} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* NAME LIST */}
          {screen === "nameList" && (
            <motion.div key="nameList" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 flex flex-col">
              <div className="bg-[#1B4332] px-6 pt-16 pb-8 rounded-b-[36px] relative overflow-hidden flex-shrink-0">
                <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-[#2D7A4F]/14" />
                <button onClick={() => go("home", -1)} className="flex items-center gap-2 text-[#74C69D] mb-5">
                  <ArrowLeft size={20} /><span className="text-sm font-medium font-['Poppins',sans-serif]">Voltar</span>
                </button>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <List size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#74C69D] text-[10px] font-medium uppercase tracking-widest font-['Poppins',sans-serif]">Passo 1 de 2</p>
                    <h1 className="text-2xl font-bold text-white font-['Poppins',sans-serif] mt-0.5">Nova Lista</h1>
                  </div>
                </div>
              </div>
              <div className="flex-1 px-6 pt-8 overflow-y-auto">
                <label className={lbl}>Nome da lista</label>
                <input type="text" value={currentListName} onChange={e => setCurrentListName(e.target.value)}
                  placeholder="Ex: Mercado da semana" className={`${inp} text-base`} autoFocus />
                <p className="text-xs text-[#8FAF97] mt-2 mb-7 font-['Inter',sans-serif]">Escolha um nome fácil de identificar</p>
                <p className={lbl}>Sugestões rápidas</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {["Mercado da semana", "Churrasco", "Produtos de limpeza", "Farmácia"].map(s => (
                    <button key={s} onClick={() => setCurrentListName(s)}
                      className={`text-left px-3.5 py-3 bg-white border rounded-xl text-xs font-medium font-['Inter',sans-serif] transition-all ${currentListName === s ? "border-[#2D7A4F] bg-[#F0F9F3] text-[#2D7A4F]" : "border-[#D8F3DC] text-[#1A2E1F]"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-10 pt-4 flex-shrink-0">
                <button onClick={() => { if (currentListName.trim()) go("addItems"); }}
                  disabled={!currentListName.trim()}
                  className="w-full py-4 bg-[#2D7A4F] disabled:bg-[#B7D8C3] disabled:shadow-none text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 transition-all flex items-center justify-center gap-2">
                  Continuar <ArrowLeft size={16} className="rotate-180" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ADD ITEMS */}
          {screen === "addItems" && (
            <motion.div key="addItems" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 flex flex-col">
              <div className="bg-[#1B4332] px-6 pt-16 pb-5 rounded-b-[36px] relative overflow-hidden flex-shrink-0">
                <div className="absolute -top-4 -right-12 w-44 h-44 rounded-full bg-[#2D7A4F]/14" />
                <button onClick={() => go("nameList", -1)} className="flex items-center gap-2 text-[#74C69D] mb-4">
                  <ArrowLeft size={20} /><span className="text-sm font-medium font-['Poppins',sans-serif]">Voltar</span>
                </button>
                <div>
                  <p className="text-[#74C69D] text-[10px] font-medium uppercase tracking-widest font-['Poppins',sans-serif]">Passo 2 de 2</p>
                  <h1 className="text-xl font-bold text-white font-['Poppins',sans-serif] mt-0.5 leading-tight truncate max-w-[280px]">{currentListName}</h1>
                  <p className="text-white/38 text-xs mt-0.5 font-['Inter',sans-serif]">
                    {currentItems.length === 0
                      ? "Escaneie produtos para adicionar"
                      : `${currentItems.length} ${currentItems.length === 1 ? "item" : "itens"} · ${fmt(calcTotal(currentItems))}`}
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {currentItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center px-8 pb-10">
                    <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 }}>
                      <div className="w-28 h-28 bg-[#D8F3DC] rounded-full flex items-center justify-center mb-6 mx-auto">
                        <Camera size={48} className="text-[#2D7A4F]" strokeWidth={1.4} />
                      </div>
                      <h3 className="text-lg font-bold text-[#1A2E1F] font-['Poppins',sans-serif] mb-2">Câmera obrigatória</h3>
                      <p className="text-sm text-[#5A7A65] font-['Inter',sans-serif] leading-relaxed mb-8">
                        Aponte para qualquer produto e nossa IA identificará o nome e o preço automaticamente
                      </p>
                      <motion.button
                        whileTap={{ scale: 0.93 }}
                        onClick={() => openCamera("create")}
                        className="bg-[#2D7A4F] text-white font-bold px-8 py-4 rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 flex items-center gap-3 mx-auto"
                      >
                        <Camera size={20} />
                        Abrir câmera
                      </motion.button>
                    </motion.div>
                  </div>
                ) : (
                  <div className="px-6 py-4 space-y-2.5">
                    <AnimatePresence mode="popLayout">
                      {currentItems.map(item => (
                        <ItemCard
                          key={item.id}
                          item={item}
                          editable
                          onCheck={() => setCurrentItems(p => p.map(i => i.id === item.id ? { ...i, checked: !i.checked } : i))}
                          onQtyChange={d => setCurrentItems(p => p.map(i => i.id === item.id ? { ...i, quantity: Math.max(1, i.quantity + d) } : i))}
                          onRemove={() => setCurrentItems(p => p.filter(i => i.id !== item.id))}
                        />
                      ))}
                    </AnimatePresence>
                    <button
                      onClick={() => openCamera("create")}
                      className="w-full py-3.5 border-2 border-dashed border-[#B7D8C3] rounded-xl text-[#5A7A65] text-sm font-medium font-['Inter',sans-serif] flex items-center justify-center gap-2 hover:bg-[#F0F9F3] transition-colors"
                    >
                      <Camera size={17} className="text-[#2D7A4F]" />
                      Escanear mais produtos
                    </button>
                  </div>
                )}
              </div>

              <AnimatePresence>
                {currentItems.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }}
                    className="flex-shrink-0 bg-white border-t border-[#D8F3DC] px-6 py-4">
                    <div className="flex items-center justify-between mb-3.5">
                      <div>
                        <p className="text-[10px] text-[#8FAF97] font-['Inter',sans-serif] uppercase tracking-wide">{currentItems.length} {currentItems.length === 1 ? "item" : "itens"}</p>
                        <p className="text-base font-semibold text-[#1A2E1F] font-['Poppins',sans-serif]">Total estimado</p>
                      </div>
                      <p className="text-2xl font-bold text-[#2D7A4F] font-['Poppins',sans-serif]">{fmt(calcTotal(currentItems))}</p>
                    </div>
                    <button onClick={saveList}
                      className="w-full py-4 bg-[#2D7A4F] text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 flex items-center justify-center gap-2.5 active:scale-95 transition-transform">
                      <Check size={18} strokeWidth={2.5} />
                      Salvar Lista
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* VIEW LIST */}
          {screen === "viewList" && viewingList && (
            <motion.div key="viewList" custom={direction} variants={v} initial="enter" animate="center" exit="exit" transition={spring}
              className="absolute inset-0 flex flex-col">
              <div className="bg-[#1B4332] px-6 pt-16 pb-5 rounded-b-[36px] relative overflow-hidden flex-shrink-0">
                <div className="absolute -top-4 -right-10 w-40 h-40 rounded-full bg-[#2D7A4F]/14" />
                <div className="flex items-center justify-between mb-4 relative">
                  <button onClick={() => { go("home", -1); setIsEditing(false); }} className="flex items-center gap-1.5 text-[#74C69D]">
                    <ArrowLeft size={20} /><span className="text-sm font-medium font-['Poppins',sans-serif]">Listas</span>
                  </button>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold font-['Poppins',sans-serif] transition-all ${
                      isEditing ? "bg-[#FF6347] text-white shadow-md" : "bg-white/15 text-[#74C69D]"
                    }`}
                  >
                    {isEditing ? <><X size={13} /> Concluir</> : <><Edit3 size={13} /> Editar</>}
                  </button>
                </div>
                <p className="text-[#74C69D] text-[10px] font-medium uppercase tracking-widest font-['Poppins',sans-serif]">
                  {isEditing ? "Modo edição ativo" : `Criada em ${viewingList.createdAt}`}
                </p>
                <h1 className="text-xl font-bold text-white font-['Poppins',sans-serif] mt-0.5 leading-tight">
                  {viewingList.name}
                </h1>
                <p className="text-white/38 text-xs mt-0.5 font-['Inter',sans-serif]">
                  {viewingList.items.length} {viewingList.items.length === 1 ? "item" : "itens"}
                  {viewingList.items.length > 0 && ` · ${fmt(calcTotal(viewingList.items))}`}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {viewingList.items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center pb-10">
                    <div className="w-24 h-24 bg-[#D8F3DC] rounded-full flex items-center justify-center mb-4">
                      <Receipt size={38} className="text-[#2D7A4F]" strokeWidth={1.4} />
                    </div>
                    <p className="text-sm text-[#5A7A65] font-['Inter',sans-serif] mb-5">Nenhum item nesta lista</p>
                    {isEditing && (
                      <button onClick={() => openCamera("edit")}
                        className="bg-[#2D7A4F] text-white font-bold px-6 py-3 rounded-2xl font-['Poppins',sans-serif] text-sm flex items-center gap-2 shadow-lg shadow-[#2D7A4F]/30">
                        <Camera size={18} />Escanear produto
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5 pb-4">
                    <AnimatePresence mode="popLayout">
                      {viewingList.items.map(item => (
                        <ItemCard
                          key={item.id}
                          item={item}
                          editable={isEditing}
                          onCheck={() => updateItem(item.id, { checked: !item.checked })}
                          onQtyChange={d => updateItem(item.id, { quantity: Math.max(1, item.quantity + d) })}
                          onRemove={() => removeItem(item.id)}
                        />
                      ))}
                    </AnimatePresence>
                    {isEditing && (
                      <button onClick={() => openCamera("edit")}
                        className="w-full py-3.5 border-2 border-dashed border-[#B7D8C3] rounded-xl text-[#5A7A65] text-sm font-medium font-['Inter',sans-serif] flex items-center justify-center gap-2 hover:bg-[#F0F9F3] transition-colors">
                        <Camera size={17} className="text-[#2D7A4F]" />
                        Escanear mais produtos
                      </button>
                    )}
                  </div>
                )}
              </div>

              {viewingList.items.length > 0 && <TotalFooter items={viewingList.items} />}
            </motion.div>
          )}

        </AnimatePresence>

        {/* ── Camera overlay (global, top-level) ──────────────── */}
        <AnimatePresence>
          {cameraState !== "idle" && (
            <CameraOverlay
              cameraState={cameraState}
              detectedProduct={detectedProduct}
              onCapture={handleCapture}
              onClose={handleCloseCamera}
              onConfirm={handleConfirm}
              onRetry={handleRetry}
            />
          )}
        </AnimatePresence>

        {/* ── Success popup ────────────────────────────────────── */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/55 flex items-end z-50"
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                onClick={e => e.stopPropagation()}
                className="w-full bg-white rounded-t-[40px] px-8 pt-5 pb-10"
              >
                <div className="w-12 h-1.5 bg-[#D8F3DC] rounded-full mx-auto mb-7" />
                <motion.div
                  initial={{ scale: 0, rotate: -18 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.12, type: "spring", stiffness: 200, damping: 12 }}
                  className="w-24 h-24 bg-[#D8F3DC] rounded-full flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle2 size={50} className="text-[#2D7A4F]" strokeWidth={1.5} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}>
                  <h2 className="text-2xl font-bold text-[#1A2E1F] font-['Poppins',sans-serif] text-center mb-1.5">
                    Lista salva!
                  </h2>
                  <p className="text-sm text-[#5A7A65] font-['Inter',sans-serif] text-center mb-0.5">
                    "<span className="font-semibold text-[#1A2E1F]">{savedListName}</span>" salva com sucesso.
                  </p>
                  <p className="text-center mb-7">
                    <span className="text-sm text-[#5A7A65] font-['Inter',sans-serif]">Total: </span>
                    <span className="text-lg font-bold text-[#2D7A4F] font-['Poppins',sans-serif]">{fmt(savedTotal)}</span>
                  </p>
                  <button
                    onClick={() => {
                      setShowSuccess(false);
                      setCurrentListName("");
                      setCurrentItems([]);
                      setViewingListId(justSavedListId);
                      setIsEditing(false);
                      go("viewList");
                    }}
                    className="w-full py-4 bg-[#2D7A4F] text-white font-bold rounded-2xl font-['Poppins',sans-serif] text-sm tracking-wide shadow-lg shadow-[#2D7A4F]/30 mb-3 active:scale-95 transition-transform"
                  >
                    Ver lista
                  </button>
                  <button
                    onClick={() => {
                      setShowSuccess(false);
                      setCurrentListName("");
                      setCurrentItems([]);
                      go("home", -1);
                    }}
                    className="w-full py-3.5 bg-[#F0F9F3] text-[#2D7A4F] font-bold rounded-2xl font-['Poppins',sans-serif] text-sm"
                  >
                    Ir para home
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
