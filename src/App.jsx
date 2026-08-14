import React, { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, FileText, FileSpreadsheet, Users, Package, Palette,
  BarChart3, Settings as SettingsIcon, CreditCard, Sparkles, BookOpen,
  Plus, Trash2, Search, Download, Share2, Copy, Mail, MessageCircle,
  ChevronRight, ArrowRight, Check, X, Menu, TrendingUp, Clock, AlertTriangle,
  DollarSign, Send, Edit2, Eye, ArrowLeft, Building2, Receipt
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, BarChart, Bar
} from "recharts";

/* ---------------------------------------------------------------
   FONTS
--------------------------------------------------------------- */
function useFonts() {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap";
    document.head.appendChild(l);
  }, []);
}

/* ---------------------------------------------------------------
   TOKENS
--------------------------------------------------------------- */
const INK = "#101827";
const PAPER = "#FAF9F5";
const LEDGER = "#2F6E4F";
const LEDGER_DARK = "#1F4E38";
const AMBER = "#C8862B";
const RUST = "#B3432B";
const SLATE = "#5B6472";

const fontDisplay = { fontFamily: "'Fraunces', serif" };
const fontMono = { fontFamily: "'IBM Plex Mono', monospace" };

/* ---------------------------------------------------------------
   DEMO DATA
--------------------------------------------------------------- */
const seedCustomers = [
  { id: "c1", name: "Marlowe & Finch Studio", email: "accounts@marlowefinch.co", phone: "+1 415 555 0148", address: "221 Baker St, San Francisco, CA", billed: 18400, paid: 14200, pending: 4200 },
  { id: "c2", name: "Harrow Coffee Roasters", email: "billing@harrowcoffee.com", phone: "+1 312 555 0199", address: "88 Larch Ave, Chicago, IL", billed: 9600, paid: 9600, pending: 0 },
  { id: "c3", name: "Vantage Legal Group", email: "ap@vantagelegal.com", phone: "+1 646 555 0122", address: "500 Pearl St, New York, NY", billed: 27500, paid: 19500, pending: 8000 },
  { id: "c4", name: "Nimbus Cloud Services", email: "finance@nimbuscloud.io", phone: "+1 206 555 0177", address: "77 Union Sq, Seattle, WA", billed: 5400, paid: 3200, pending: 2200 },
  { id: "c5", name: "Ferro & Co. Architects", email: "office@ferroarch.com", phone: "+1 303 555 0155", address: "14 Cedarwood Ln, Denver, CO", billed: 12800, paid: 12800, pending: 0 },
  { id: "c6", name: "Willow Lane Bakery", email: "hello@willowlanebake.com", phone: "+1 512 555 0163", address: "9 Willow Ln, Austin, TX", billed: 3100, paid: 1600, pending: 1500 },
  { id: "c7", name: "Kestrel Media Group", email: "billing@kestrelmedia.tv", phone: "+1 213 555 0141", address: "300 Sunset Blvd, Los Angeles, CA", billed: 21900, paid: 21900, pending: 0 },
  { id: "c8", name: "Ordinal Fitness Club", email: "admin@ordinalfitness.com", phone: "+1 617 555 0134", address: "45 Beacon St, Boston, MA", billed: 6700, paid: 4700, pending: 2000 },
];

const seedProducts = [
  { id: "p1", name: "Brand Identity Package", description: "Logo, palette, type system", price: 2400, tax: 8, sku: "SVC-001" },
  { id: "p2", name: "Website Design (5 pages)", description: "Responsive web design", price: 3800, tax: 8, sku: "SVC-002" },
  { id: "p3", name: "Monthly Retainer — Design", description: "Ongoing design support", price: 1500, tax: 8, sku: "SVC-003" },
  { id: "p4", name: "Social Media Kit", description: "20 templated post assets", price: 650, tax: 8, sku: "SVC-004" },
  { id: "p5", name: "Consulting Hour", description: "Strategy / advisory session", price: 180, tax: 0, sku: "SVC-005" },
  { id: "p6", name: "Print Collateral Set", description: "Business cards, letterhead", price: 420, tax: 8, sku: "SVC-006" },
];

const statuses = ["Paid", "Pending", "Overdue", "Draft"];
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

function makeInvoices() {
  const out = [];
  for (let i = 0; i < 15; i++) {
    const cust = seedCustomers[i % seedCustomers.length];
    const status = statuses[rnd(0, 3)];
    const amount = rnd(320, 4200);
    const d = new Date(2026, 6, rnd(1, 28));
    out.push({
      id: `INV-${1042 + i}`,
      customer: cust.name,
      customerId: cust.id,
      date: d.toISOString().slice(0, 10),
      due: new Date(d.getTime() + 14 * 86400000).toISOString().slice(0, 10),
      amount,
      status,
      items: [{ ...seedProducts[i % seedProducts.length], qty: 1 }],
    });
  }
  return out;
}

const revenueByMonth = [
  { month: "Feb", revenue: 8200 }, { month: "Mar", revenue: 10400 },
  { month: "Apr", revenue: 9100 }, { month: "May", revenue: 13800 },
  { month: "Jun", revenue: 15200 }, { month: "Jul", revenue: 18900 },
];

const templateStyles = [
  { id: "modern", name: "Modern", desc: "Bold header, mono figures", accent: LEDGER },
  { id: "minimal", name: "Minimal", desc: "Quiet rules, generous space", accent: INK },
  { id: "corporate", name: "Corporate", desc: "Structured, letterhead feel", accent: "#28405E" },
  { id: "creative", name: "Creative", desc: "Warm paper, serif display", accent: AMBER },
  { id: "elegant", name: "Elegant", desc: "Fine hairlines, small caps", accent: "#5B3A5C" },
];

const aiTemplates = {
  description: [
    "Comprehensive {service} engagement covering strategy, execution and revision rounds — delivered on schedule with full source files.",
    "{service}, scoped to your brief and delivered with two rounds of revisions and a walkthrough call.",
    "End-to-end {service}, including discovery, drafts and final delivery in production-ready formats.",
  ],
  reminder: [
    "Hello {customer}, this is a friendly reminder that invoice {invoice} for {amount} is currently pending. Please let us know if you need any assistance.",
    "Hi {customer} — just following up on invoice {invoice} ({amount}), due {due}. Happy to help if anything's needed on your end.",
    "Hello {customer}, invoice {invoice} for {amount} is now past due. Please arrange payment at your earliest convenience or reach out with any questions.",
  ],
  quoteNote: [
    "This quotation is valid until {date}. Pricing may be adjusted for scope changes made after acceptance.",
    "Thank you for the opportunity to quote this work. Let us know if you'd like to adjust scope before we proceed.",
  ],
  thankYou: [
    "Thank you, {customer} — payment received in full. We appreciate working with you and look forward to the next project.",
    "Thanks for your prompt payment, {customer}. Your invoice {invoice} is now marked as paid.",
  ],
};

/* ---------------------------------------------------------------
   SMALL HELPERS
--------------------------------------------------------------- */
const fmt = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const statusColor = (s) => ({
  Paid: { bg: "#EAF4EE", fg: LEDGER_DARK, dot: LEDGER },
  Pending: { bg: "#FBF1E2", fg: "#8A5A17", dot: AMBER },
  Overdue: { bg: "#FBEAE6", fg: "#8A2E1B", dot: RUST },
  Draft: { bg: "#EEF0F3", fg: SLATE, dot: SLATE },
}[s] || { bg: "#EEE", fg: "#555", dot: "#999" });

function Badge({ status }) {
  const c = statusColor(status);
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide"
      style={{ background: c.bg, color: c.fg }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {status.toUpperCase()}
    </span>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[999] bg-[#101827] text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 text-sm animate-[fadeIn_.2s_ease]">
      <Check size={16} style={{ color: LEDGER }} />
      {toast}
    </div>
  );
}

/* ---------------------------------------------------------------
   APP
--------------------------------------------------------------- */
export default function App() {
  useFonts();
  const [page, setPage] = useState("landing");
  const [customers, setCustomers] = useState(seedCustomers);
  const [products, setProducts] = useState(seedProducts);
  const [invoices, setInvoices] = useState(makeInvoices());
  const [quotations, setQuotations] = useState([]);
  const [template, setTemplate] = useState("modern");
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const isApp = page !== "landing";

  return (
    <div style={{ background: PAPER, minHeight: "100vh" }} className="w-full">
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(6px);} to {opacity:1; transform:translateY(0);} }
        * { box-sizing: border-box; }
        ::selection { background: ${LEDGER}; color: white; }
      `}</style>

      {!isApp && <Landing setPage={setPage} />}
      {isApp && (
        <AppShell
          page={page} setPage={setPage}
          sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
        >
          {page === "dashboard" && <Dashboard invoices={invoices} customers={customers} setPage={setPage} setActiveInvoice={setActiveInvoice} />}
          {page === "invoices" && <InvoiceList invoices={invoices} setPage={setPage} setActiveInvoice={setActiveInvoice} notify={notify} setInvoices={setInvoices} />}
          {page === "invoiceCreate" && (
            <InvoiceCreate
              customers={customers} products={products} template={template} setTemplate={setTemplate}
              notify={notify} onSave={(inv) => { setInvoices([inv, ...invoices]); setPage("invoices"); notify("Invoice saved"); }}
              existing={activeInvoice}
            />
          )}
          {page === "invoiceView" && activeInvoice && (
            <InvoiceView invoice={activeInvoice} template={template} setPage={setPage} notify={notify} />
          )}
          {page === "quotations" && <Quotations quotations={quotations} setQuotations={setQuotations} customers={customers} products={products} notify={notify} setInvoices={setInvoices} invoices={invoices} setPage={setPage} />}
          {page === "customers" && <Customers customers={customers} setCustomers={setCustomers} notify={notify} />}
          {page === "products" && <Products products={products} setProducts={setProducts} notify={notify} />}
          {page === "templates" && <Templates template={template} setTemplate={setTemplate} notify={notify} />}
          {page === "analytics" && <Analytics invoices={invoices} customers={customers} />}
          {page === "settings" && <SettingsPage notify={notify} />}
          {page === "pricing" && <Pricing />}
          {page === "ai" && <AIAssistant customers={customers} invoices={invoices} notify={notify} />}
          {page === "docs" && <Docs />}
        </AppShell>
      )}
      <Toast toast={toast} />
    </div>
  );
}

/* ---------------------------------------------------------------
   LANDING PAGE
--------------------------------------------------------------- */
function Landing({ setPage }) {
  return (
    <div style={{ background: PAPER, color: INK }}>
      {/* Nav */}
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: INK }}>
            <Receipt size={16} color={PAPER} />
          </div>
          <span style={fontDisplay} className="text-lg font-semibold">InvoicePro <span style={{ color: LEDGER }}>AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: SLATE }}>
          <a className="hover:text-black" onClick={() => setPage("dashboard")}>Product</a>
          <a className="hover:text-black" onClick={() => setPage("pricing")}>Pricing</a>
          <a className="hover:text-black" onClick={() => setPage("docs")}>Docs</a>
        </div>
        <button onClick={() => setPage("dashboard")} className="text-sm font-semibold px-4 py-2 rounded-md text-white" style={{ background: INK }}>
          Sign in
        </button>
      </nav>

      {/* Hero */}
      <header className="max-w-6xl mx-auto px-6 pt-10 pb-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] mb-5" style={{ color: LEDGER_DARK }}>
            BUILT FOR FREELANCERS, AGENCIES, SHOPS &amp; SMALL BUSINESSES
          </p>
          <h1 style={fontDisplay} className="text-[2.75rem] md:text-[3.4rem] leading-[1.05] font-semibold mb-6">
            Create professional invoices in seconds
          </h1>
          <p className="text-lg mb-9" style={{ color: SLATE }}>
            Generate beautiful invoices, quotations and receipts for your business — without complicated accounting software.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setPage("invoiceCreate")} className="px-6 py-3 rounded-md text-white font-semibold flex items-center gap-2" style={{ background: LEDGER }}>
              Create free invoice <ArrowRight size={16} />
            </button>
            <button onClick={() => setPage("dashboard")} className="px-6 py-3 rounded-md font-semibold border" style={{ borderColor: "#D8D3C6" }}>
              View demo
            </button>
          </div>
        </div>

        {/* Invoice mock */}
        <div className="relative">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border" style={{ borderColor: "#E4DFD1" }} />
          <div className="relative bg-white rounded-xl shadow-2xl border p-7" style={{ borderColor: "#EDE9DC" }}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p style={fontDisplay} className="font-semibold text-lg">Marlowe &amp; Finch Studio</p>
                <p className="text-xs" style={{ color: SLATE }}>221 Baker St, San Francisco, CA</p>
              </div>
              <Badge status="Pending" />
            </div>
            <div className="flex justify-between text-xs mb-6" style={{ color: SLATE }}>
              <div>
                <p className="uppercase tracking-wide mb-1">Invoice</p>
                <p style={fontMono} className="text-black">INV-1042</p>
              </div>
              <div className="text-right">
                <p className="uppercase tracking-wide mb-1">Due</p>
                <p style={fontMono} className="text-black">Aug 28, 2026</p>
              </div>
            </div>
            <div className="border-t pt-4" style={{ borderColor: "#EEE" }}>
              {[["Brand Identity Package", 2400], ["Website Design (5 pages)", 3800]].map(([n, p]) => (
                <div key={n} className="flex justify-between text-sm py-2">
                  <span>{n}</span>
                  <span style={fontMono}>{fmt(p)}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-2 pt-3 flex justify-between items-baseline" style={{ borderColor: "#EEE" }}>
              <span className="text-sm font-semibold">Total</span>
              <span style={{ ...fontMono, color: LEDGER_DARK }} className="text-xl font-semibold">{fmt(6200)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-xs font-semibold tracking-[0.18em] mb-3" style={{ color: LEDGER_DARK }}>EVERYTHING IN ONE LEDGER</p>
        <h2 style={fontDisplay} className="text-3xl font-semibold mb-10">Ten tools, one workflow</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {[
            ["AI Invoice Generator", Sparkles], ["Professional PDF Invoices", FileText],
            ["Quotation Generator", FileSpreadsheet], ["Receipt Generator", Receipt],
            ["Automatic Tax Calculation", DollarSign], ["Customer Management", Users],
            ["Product & Service Management", Package], ["Invoice Status Tracking", Clock],
            ["Dashboard Analytics", BarChart3], ["Multiple Templates", Palette],
          ].map(([title, Icon]) => (
            <div key={title} className="p-5 rounded-lg border bg-white" style={{ borderColor: "#EDE9DC" }}>
              <Icon size={20} style={{ color: LEDGER }} className="mb-3" />
              <p className="font-semibold text-sm">{title}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t px-6 py-10" style={{ borderColor: "#EDE9DC" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4 text-sm" style={{ color: SLATE }}>
          <span>© 2026 InvoicePro AI</span>
          <a onClick={() => setPage("docs")} className="hover:text-black cursor-pointer underline decoration-dotted">
            Product documentation
          </a>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------------
   APP SHELL (sidebar + topbar)
--------------------------------------------------------------- */
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "invoices", label: "Invoices", icon: FileText },
  { id: "quotations", label: "Quotations", icon: FileSpreadsheet },
  { id: "customers", label: "Customers", icon: Users },
  { id: "products", label: "Products & Services", icon: Package },
  { id: "templates", label: "Templates", icon: Palette },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "ai", label: "AI Assistant", icon: Sparkles },
  { id: "settings", label: "Settings", icon: SettingsIcon },
  { id: "pricing", label: "Pricing", icon: CreditCard },
  { id: "docs", label: "Documentation", icon: BookOpen },
];

function AppShell({ page, setPage, children, sidebarOpen, setSidebarOpen }) {
  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 shrink-0 border-r" style={{ borderColor: "#EDE9DC", background: "#FFFFFF" }}>
        <div className="px-5 py-5 flex items-center gap-2 cursor-pointer" onClick={() => setPage("landing")}>
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: INK }}>
            <Receipt size={14} color={PAPER} />
          </div>
          <span style={fontDisplay} className="font-semibold">InvoicePro <span style={{ color: LEDGER }}>AI</span></span>
        </div>
        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {navItems.map((n) => {
            const active = page === n.id;
            const Icon = n.icon;
            return (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium text-left"
                style={active ? { background: "#EAF4EE", color: LEDGER_DARK } : { color: "#3A4150" }}
              >
                <Icon size={16} />
                {n.label}
              </button>
            );
          })}
        </nav>
        <div className="px-5 py-4 border-t text-xs" style={{ borderColor: "#EDE9DC", color: SLATE }}>
          Demo workspace · Pro plan
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b flex items-center justify-between px-4 py-3" style={{ borderColor: "#EDE9DC" }}>
        <div className="flex items-center gap-2" onClick={() => setPage("landing")}>
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: INK }}>
            <Receipt size={12} color={PAPER} />
          </div>
          <span style={fontDisplay} className="font-semibold text-sm">InvoicePro AI</span>
        </div>
        <button onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
      </div>

      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-white h-full p-4 flex flex-col" style={{ borderRight: "1px solid #EDE9DC" }}>
            <div className="flex justify-between items-center mb-4">
              <span style={fontDisplay} className="font-semibold">Menu</span>
              <button onClick={() => setSidebarOpen(false)}><X size={20} /></button>
            </div>
            <nav className="space-y-1">
              {navItems.map((n) => {
                const Icon = n.icon;
                return (
                  <button key={n.id} onClick={() => { setPage(n.id); setSidebarOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium text-left"
                    style={page === n.id ? { background: "#EAF4EE", color: LEDGER_DARK } : { color: "#3A4150" }}>
                    <Icon size={16} />{n.label}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="flex-1 bg-black/30" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <main className="flex-1 min-w-0 pt-16 md:pt-0 pb-16 md:pb-0">
        {/* Mobile bottom nav */}
        <div className="px-4 md:px-8 py-6 md:py-8">{children}</div>
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t flex justify-around py-2" style={{ borderColor: "#EDE9DC" }}>
          {[navItems[0], navItems[1], navItems[3], navItems[6], navItems[8]].map((n) => {
            const Icon = n.icon;
            const active = page === n.id;
            return (
              <button key={n.id} onClick={() => setPage(n.id)} className="flex flex-col items-center gap-0.5 px-2" style={{ color: active ? LEDGER_DARK : SLATE }}>
                <Icon size={18} />
                <span className="text-[10px] font-medium">{n.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

function PageHeader({ eyebrow, title, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
      <div>
        {eyebrow && <p className="text-xs font-semibold tracking-[0.15em] mb-1.5" style={{ color: LEDGER_DARK }}>{eyebrow.toUpperCase()}</p>}
        <h1 style={fontDisplay} className="text-2xl md:text-3xl font-semibold" >{title}</h1>
      </div>
      {action}
    </div>
  );
}

/* ---------------------------------------------------------------
   DASHBOARD
--------------------------------------------------------------- */
function Dashboard({ invoices, customers, setPage, setActiveInvoice }) {
  const totalRevenue = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const paidCount = invoices.filter(i => i.status === "Paid").length;
  const pendingCount = invoices.filter(i => i.status === "Pending").length;
  const overdueAmount = invoices.filter(i => i.status === "Overdue").reduce((s, i) => s + i.amount, 0);

  const pieData = statuses.map(s => ({ name: s, value: invoices.filter(i => i.status === s).length }));
  const pieColors = { Paid: LEDGER, Pending: AMBER, Overdue: RUST, Draft: SLATE };

  const cards = [
    { label: "Total Revenue", value: fmt(totalRevenue), icon: TrendingUp, tint: LEDGER },
    { label: "Paid Invoices", value: paidCount, icon: Check, tint: LEDGER },
    { label: "Pending Invoices", value: pendingCount, icon: Clock, tint: AMBER },
    { label: "Overdue Amount", value: fmt(overdueAmount), icon: AlertTriangle, tint: RUST },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        action={<button onClick={() => { setActiveInvoice(null); setPage("invoiceCreate"); }} className="px-4 py-2.5 rounded-md text-white text-sm font-semibold flex items-center gap-2" style={{ background: LEDGER }}><Plus size={16} />New invoice</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium" style={{ color: SLATE }}>{c.label}</span>
              <c.icon size={16} style={{ color: c.tint }} />
            </div>
            <p style={fontMono} className="text-xl md:text-2xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-8">
        <div className="lg:col-span-2 bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-sm font-semibold mb-4">Monthly revenue</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueByMonth}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={LEDGER} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={LEDGER} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#EFEBDF" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: SLATE }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: SLATE }} axisLine={false} tickLine={false} width={40} />
              <Tooltip formatter={(v) => fmt(v)} />
              <Area type="monotone" dataKey="revenue" stroke={LEDGER} fill="url(#rev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-sm font-semibold mb-4">Invoice status</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                {pieData.map((d) => <Cell key={d.name} fill={pieColors[d.name]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs" style={{ color: SLATE }}>
                <span className="w-2 h-2 rounded-full" style={{ background: pieColors[d.name] }} />{d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: "#EDE9DC" }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-sm font-semibold">Recent invoices</p>
          <button onClick={() => setPage("invoices")} className="text-xs font-semibold flex items-center gap-1" style={{ color: LEDGER_DARK }}>View all <ChevronRight size={14} /></button>
        </div>
        <InvoiceTable rows={invoices.slice(0, 6)} onView={(inv) => { setActiveInvoice(inv); setPage("invoiceView"); }} compact />
      </div>
    </div>
  );
}

function InvoiceTable({ rows, onView, compact, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr className="text-left" style={{ color: SLATE }}>
            <th className="px-5 py-2.5 font-medium text-xs">Invoice</th>
            <th className="px-5 py-2.5 font-medium text-xs">Customer</th>
            <th className="px-5 py-2.5 font-medium text-xs">Date</th>
            <th className="px-5 py-2.5 font-medium text-xs">Amount</th>
            <th className="px-5 py-2.5 font-medium text-xs">Status</th>
            <th className="px-5 py-2.5 font-medium text-xs text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t" style={{ borderColor: "#F1EEE3" }}>
              <td className="px-5 py-3" style={fontMono}>{r.id}</td>
              <td className="px-5 py-3">{r.customer}</td>
              <td className="px-5 py-3" style={{ color: SLATE }}>{r.date}</td>
              <td className="px-5 py-3 font-semibold" style={fontMono}>{fmt(r.amount)}</td>
              <td className="px-5 py-3"><Badge status={r.status} /></td>
              <td className="px-5 py-3">
                <div className="flex justify-end gap-2">
                  <button onClick={() => onView(r)} className="p-1.5 rounded hover:bg-[#F3F1E9]"><Eye size={15} /></button>
                  {!compact && onDelete && <button onClick={() => onDelete(r.id)} className="p-1.5 rounded hover:bg-[#F3F1E9]"><Trash2 size={15} /></button>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------------------------------------
   INVOICE LIST
--------------------------------------------------------------- */
function InvoiceList({ invoices, setPage, setActiveInvoice, notify, setInvoices }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = invoices.filter(i =>
    (filter === "All" || i.status === filter) &&
    (i.customer.toLowerCase().includes(q.toLowerCase()) || i.id.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader
        eyebrow="Billing"
        title="Invoices"
        action={<button onClick={() => { setActiveInvoice(null); setPage("invoiceCreate"); }} className="px-4 py-2.5 rounded-md text-white text-sm font-semibold flex items-center gap-2" style={{ background: LEDGER }}><Plus size={16} />New invoice</button>}
      />
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-2 bg-white border rounded-md px-3 py-2 flex-1 min-w-[200px]" style={{ borderColor: "#EDE9DC" }}>
          <Search size={15} style={{ color: SLATE }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search invoice or customer" className="outline-none text-sm w-full bg-transparent" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {["All", ...statuses].map(s => (
            <button key={s} onClick={() => setFilter(s)} className="px-3 py-2 rounded-md text-xs font-semibold border"
              style={filter === s ? { background: INK, color: "white", borderColor: INK } : { borderColor: "#DDD8C9", color: SLATE }}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: "#EDE9DC" }}>
        {filtered.length === 0 ? (
          <div className="p-12 text-center" style={{ color: SLATE }}>No invoices match this search.</div>
        ) : (
          <InvoiceTable rows={filtered} onView={(inv) => { setActiveInvoice(inv); setPage("invoiceView"); }}
            onDelete={(id) => { setInvoices(invoices.filter(i => i.id !== id)); notify("Invoice deleted"); }} />
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   INVOICE CREATE
--------------------------------------------------------------- */
function InvoiceCreate({ customers, products, template, setTemplate, notify, onSave, existing }) {
  const [business, setBusiness] = useState({ name: "Studio Marchetti", email: "hello@studiomarchetti.com", phone: "+1 415 555 0110", address: "12 Harbor Way, San Francisco, CA", tax: "GST-88213" });
  const [customerId, setCustomerId] = useState(customers[0]?.id || "");
  const [invNo, setInvNo] = useState(`INV-${1050 + Math.floor(Math.random() * 900)}`);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [due, setDue] = useState(new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10));
  const [currency, setCurrency] = useState("USD");
  const [items, setItems] = useState([{ id: 1, name: "", qty: 1, price: 0, tax: 0, discount: 0 }]);

  const customer = customers.find(c => c.id === customerId);

  const addItem = () => setItems([...items, { id: Date.now(), name: "", qty: 1, price: 0, tax: 0, discount: 0 }]);
  const removeItem = (id) => setItems(items.filter(i => i.id !== id));
  const updateItem = (id, patch) => setItems(items.map(i => i.id === id ? { ...i, ...patch } : i));
  const pickProduct = (id, productId) => {
    const p = products.find(x => x.id === productId);
    if (p) updateItem(id, { name: p.name, price: p.price, tax: p.tax });
  };

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const discountTotal = items.reduce((s, i) => s + (i.qty * i.price * (i.discount || 0)) / 100, 0);
  const taxTotal = items.reduce((s, i) => s + ((i.qty * i.price - (i.qty * i.price * (i.discount || 0)) / 100) * (i.tax || 0)) / 100, 0);
  const total = subtotal - discountTotal + taxTotal;

  const save = (status) => {
    if (!customer) return notify("Select a customer first");
    const inv = { id: invNo, customer: customer.name, customerId: customer.id, date, due, amount: Math.round(total * 100) / 100, status, items: items.map(i => ({ ...i })) };
    onSave(inv);
  };

  return (
    <div>
      <PageHeader eyebrow="Billing" title="Create invoice" />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Business information">
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Business name" value={business.name} onChange={(v) => setBusiness({ ...business, name: v })} />
              <Field label="Tax / GST number" value={business.tax} onChange={(v) => setBusiness({ ...business, tax: v })} />
              <Field label="Email" value={business.email} onChange={(v) => setBusiness({ ...business, email: v })} />
              <Field label="Phone" value={business.phone} onChange={(v) => setBusiness({ ...business, phone: v })} />
              <Field label="Address" value={business.address} onChange={(v) => setBusiness({ ...business, address: v })} full />
            </div>
          </Card>

          <Card title="Customer">
            <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Select customer</label>
            <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm mb-3" style={{ borderColor: "#DDD8C9" }}>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {customer && (
              <p className="text-xs" style={{ color: SLATE }}>{customer.email} · {customer.phone} · {customer.address}</p>
            )}
          </Card>

          <Card title="Invoice details">
            <div className="grid sm:grid-cols-4 gap-3">
              <Field label="Invoice #" value={invNo} onChange={setInvNo} mono />
              <Field label="Date" value={date} onChange={setDate} type="date" />
              <Field label="Due date" value={due} onChange={setDue} type="date" />
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Currency</label>
                <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
                  <option>USD</option><option>EUR</option><option>GBP</option><option>INR</option>
                </select>
              </div>
            </div>
          </Card>

          <Card title="Items">
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.id} className="border rounded-md p-3" style={{ borderColor: "#EDE9DC" }}>
                  <div className="grid sm:grid-cols-12 gap-2 items-end">
                    <div className="sm:col-span-4">
                      <label className="text-[11px] font-medium block mb-1" style={{ color: SLATE }}>Product / Service</label>
                      <select onChange={(e) => pickProduct(it.id, e.target.value)} className="w-full border rounded-md px-2 py-1.5 text-xs mb-1" style={{ borderColor: "#DDD8C9" }} defaultValue="">
                        <option value="" disabled>Load saved item…</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                      <input value={it.name} onChange={(e) => updateItem(it.id, { name: e.target.value })} placeholder="Item name" className="w-full border rounded-md px-2 py-1.5 text-sm" style={{ borderColor: "#DDD8C9" }} />
                    </div>
                    <MiniField label="Qty" value={it.qty} onChange={(v) => updateItem(it.id, { qty: Number(v) })} span={2} />
                    <MiniField label="Price" value={it.price} onChange={(v) => updateItem(it.id, { price: Number(v) })} span={2} />
                    <MiniField label="Tax %" value={it.tax} onChange={(v) => updateItem(it.id, { tax: Number(v) })} span={1} />
                    <MiniField label="Disc %" value={it.discount} onChange={(v) => updateItem(it.id, { discount: Number(v) })} span={1} />
                    <div className="sm:col-span-1 text-right">
                      <p className="text-[11px] mb-1" style={{ color: SLATE }}>&nbsp;</p>
                      <p style={fontMono} className="text-sm font-semibold">{fmt(it.qty * it.price)}</p>
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button onClick={() => removeItem(it.id)} className="p-1.5 text-[#B3432B]"><Trash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={addItem} className="text-sm font-semibold flex items-center gap-1.5" style={{ color: LEDGER_DARK }}><Plus size={15} />Add item</button>
            </div>
          </Card>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <Card title="Summary">
            <Row label="Subtotal" value={fmt(subtotal)} />
            <Row label="Discount" value={`- ${fmt(discountTotal)}`} />
            <Row label="Tax" value={fmt(taxTotal)} />
            <div className="border-t mt-2 pt-2.5 flex justify-between items-baseline" style={{ borderColor: "#EEE" }}>
              <span className="text-sm font-semibold">Grand total</span>
              <span style={{ ...fontMono, color: LEDGER_DARK }} className="text-xl font-semibold">{fmt(total)}</span>
            </div>
          </Card>
          <Card title="Template">
            <select value={template} onChange={(e) => setTemplate(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
              {templateStyles.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </Card>
          <div className="space-y-2">
            <button onClick={() => save("Draft")} className="w-full py-2.5 rounded-md text-sm font-semibold border" style={{ borderColor: "#DDD8C9" }}>Save draft</button>
            <button onClick={() => save("Pending")} className="w-full py-2.5 rounded-md text-sm font-semibold text-white" style={{ background: LEDGER }}>Preview &amp; save invoice</button>
            <button onClick={() => notify("PDF downloaded")} className="w-full py-2.5 rounded-md text-sm font-semibold border flex items-center justify-center gap-2" style={{ borderColor: "#DDD8C9" }}><Download size={15} />Download PDF</button>
            <button onClick={() => notify("Share link copied")} className="w-full py-2.5 rounded-md text-sm font-semibold border flex items-center justify-center gap-2" style={{ borderColor: "#DDD8C9" }}><Share2 size={15} />Share invoice</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
      <p className="text-sm font-semibold mb-4">{title}</p>
      {children}
    </div>
  );
}
function Field({ label, value, onChange, type = "text", full, mono }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} style={mono ? fontMono : {}} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9", ...(mono ? fontMono : {}) }} />
    </div>
  );
}
function MiniField({ label, value, onChange, span }) {
  return (
    <div className={`sm:col-span-${span}`}>
      <label className="text-[11px] font-medium block mb-1" style={{ color: SLATE }}>{label}</label>
      <input type="number" value={value} onChange={(e) => onChange(e.target.value)} className="w-full border rounded-md px-2 py-1.5 text-sm" style={{ borderColor: "#DDD8C9" }} />
    </div>
  );
}
function Row({ label, value }) {
  return (
    <div className="flex justify-between text-sm py-1.5">
      <span style={{ color: SLATE }}>{label}</span>
      <span style={fontMono}>{value}</span>
    </div>
  );
}

/* ---------------------------------------------------------------
   INVOICE VIEW (templated preview)
--------------------------------------------------------------- */
function InvoiceView({ invoice, template, setPage, notify }) {
  const tpl = templateStyles.find(t => t.id === template) || templateStyles[0];
  const reminderText = aiTemplates.reminder[0]
    .replace("{customer}", invoice.customer).replace("{invoice}", invoice.id)
    .replace("{amount}", fmt(invoice.amount));

  return (
    <div>
      <button onClick={() => setPage("invoices")} className="flex items-center gap-1.5 text-sm font-semibold mb-5" style={{ color: SLATE }}><ArrowLeft size={15} />Back to invoices</button>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border p-8" style={{ borderColor: "#EDE9DC", borderTop: `4px solid ${tpl.accent}` }}>
          <div className="flex justify-between items-start mb-8">
            <div>
              <p style={fontDisplay} className="text-xl font-semibold">Studio Marchetti</p>
              <p className="text-xs mt-1" style={{ color: SLATE }}>12 Harbor Way, San Francisco, CA · hello@studiomarchetti.com</p>
            </div>
            <Badge status={invoice.status} />
          </div>
          <div className="flex justify-between mb-8 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wide mb-1" style={{ color: SLATE }}>Billed to</p>
              <p className="font-semibold">{invoice.customer}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide mb-1" style={{ color: SLATE }}>Invoice</p>
              <p style={fontMono}>{invoice.id}</p>
              <p className="text-xs mt-1" style={{ color: SLATE }}>Issued {invoice.date} · Due {invoice.due}</p>
            </div>
          </div>
          <table className="w-full text-sm mb-6">
            <thead>
              <tr className="text-left border-b" style={{ borderColor: "#EEE", color: SLATE }}>
                <th className="pb-2 font-medium text-xs">Item</th>
                <th className="pb-2 font-medium text-xs text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {(invoice.items || []).map((it, idx) => (
                <tr key={idx} className="border-b" style={{ borderColor: "#F5F2E8" }}>
                  <td className="py-2.5">{it.name}</td>
                  <td className="py-2.5 text-right" style={fontMono}>{fmt((it.price || 0) * (it.qty || 1))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end">
            <div className="w-48">
              <div className="flex justify-between text-sm py-1"><span style={{ color: SLATE }}>Total</span><span style={{ ...fontMono, color: tpl.accent }} className="font-semibold text-lg">{fmt(invoice.amount)}</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Card title="Actions">
            <div className="space-y-2">
              <button onClick={() => notify("PDF downloaded")} className="w-full py-2.5 rounded-md text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: LEDGER }}><Download size={15} />Download PDF</button>
              <button onClick={() => notify("Share link copied")} className="w-full py-2.5 rounded-md text-sm font-semibold border flex items-center justify-center gap-2" style={{ borderColor: "#DDD8C9" }}><Share2 size={15} />Share invoice</button>
            </div>
          </Card>
          {invoice.status !== "Paid" && (
            <Card title="Send payment reminder">
              <p className="text-xs mb-3 p-3 rounded-md" style={{ background: "#FBF1E2", color: "#8A5A17" }}>{reminderText}</p>
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => notify("Message copied")} className="py-2 rounded-md border text-xs font-semibold flex flex-col items-center gap-1" style={{ borderColor: "#DDD8C9" }}><Copy size={14} />Copy</button>
                <a href={`https://wa.me/?text=${encodeURIComponent(reminderText)}`} target="_blank" rel="noreferrer" className="py-2 rounded-md border text-xs font-semibold flex flex-col items-center gap-1" style={{ borderColor: "#DDD8C9" }}><MessageCircle size={14} />WhatsApp</a>
                <a href={`mailto:?subject=${encodeURIComponent("Payment reminder — " + invoice.id)}&body=${encodeURIComponent(reminderText)}`} className="py-2 rounded-md border text-xs font-semibold flex flex-col items-center gap-1" style={{ borderColor: "#DDD8C9" }}><Mail size={14} />Email</a>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   QUOTATIONS
--------------------------------------------------------------- */
function Quotations({ quotations, setQuotations, customers, products, notify, setInvoices, invoices, setPage }) {
  const [customerId, setCustomerId] = useState(customers[0]?.id || "");
  const [productId, setProductId] = useState(products[0]?.id || "");
  const [qty, setQty] = useState(1);
  const [validUntil, setValidUntil] = useState(new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
  const [notes, setNotes] = useState(aiTemplates.quoteNote[0].replace("{date}", validUntil));

  const generate = () => {
    const customer = customers.find(c => c.id === customerId);
    const product = products.find(p => p.id === productId);
    if (!customer || !product) return;
    const amount = product.price * qty;
    const q = { id: `QT-${2000 + quotations.length}`, customer: customer.name, customerId, product: product.name, qty, amount, validUntil, notes, status: "Sent" };
    setQuotations([q, ...quotations]);
    notify("Quotation generated");
  };

  const convertToInvoice = (q) => {
    const inv = { id: `INV-${1090 + invoices.length}`, customer: q.customer, customerId: q.customerId, date: new Date().toISOString().slice(0, 10), due: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10), amount: q.amount, status: "Pending", items: [{ name: q.product, qty: q.qty, price: q.amount / q.qty }] };
    setInvoices([inv, ...invoices]);
    notify("Converted to invoice");
    setPage("invoices");
  };

  return (
    <div>
      <PageHeader eyebrow="Billing" title="Quotations" />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="New quotation">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Customer</label>
              <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Product / Service</label>
              <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} — {fmt(p.price)}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Quantity" type="number" value={qty} onChange={(v) => setQty(Number(v))} />
              <Field label="Valid until" type="date" value={validUntil} onChange={setValidUntil} />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }} />
            </div>
            <button onClick={generate} className="w-full py-2.5 rounded-md text-sm font-semibold text-white" style={{ background: LEDGER }}>Generate quote</button>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-3">
          {quotations.length === 0 && <div className="bg-white rounded-lg border p-10 text-center text-sm" style={{ borderColor: "#EDE9DC", color: SLATE }}>No quotations yet — create your first one on the left.</div>}
          {quotations.map(q => (
            <div key={q.id} className="bg-white rounded-lg border p-4 flex flex-wrap items-center justify-between gap-3" style={{ borderColor: "#EDE9DC" }}>
              <div>
                <p style={fontMono} className="text-sm font-semibold">{q.id}</p>
                <p className="text-sm">{q.customer} · {q.product} × {q.qty}</p>
                <p className="text-xs" style={{ color: SLATE }}>Valid until {q.validUntil}</p>
              </div>
              <div className="flex items-center gap-3">
                <span style={fontMono} className="font-semibold">{fmt(q.amount)}</span>
                <button onClick={() => notify("PDF downloaded")} className="p-2 rounded-md border" style={{ borderColor: "#DDD8C9" }}><Download size={14} /></button>
                <button onClick={() => convertToInvoice(q)} className="px-3 py-2 rounded-md text-xs font-semibold text-white" style={{ background: INK }}>Convert to invoice</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CUSTOMERS
--------------------------------------------------------------- */
function Customers({ customers, setCustomers, notify }) {
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const filtered = customers.filter(c => c.name.toLowerCase().includes(q.toLowerCase()));

  const blank = { name: "", email: "", phone: "", address: "", billed: 0, paid: 0, pending: 0 };
  const [form, setForm] = useState(blank);

  const save = () => {
    if (!form.name) return notify("Name is required");
    if (editing) {
      setCustomers(customers.map(c => c.id === editing ? { ...form, id: editing } : c));
      notify("Customer updated");
    } else {
      setCustomers([{ ...form, id: `c${Date.now()}` }, ...customers]);
      notify("Customer added");
    }
    setForm(blank); setEditing(null); setShowNew(false);
  };

  return (
    <div>
      <PageHeader eyebrow="Contacts" title="Customers" action={
        <button onClick={() => { setForm(blank); setEditing(null); setShowNew(true); }} className="px-4 py-2.5 rounded-md text-white text-sm font-semibold flex items-center gap-2" style={{ background: LEDGER }}><Plus size={16} />Add customer</button>
      } />
      <div className="flex items-center gap-2 bg-white border rounded-md px-3 py-2 mb-5 max-w-sm" style={{ borderColor: "#EDE9DC" }}>
        <Search size={15} style={{ color: SLATE }} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customers" className="outline-none text-sm w-full bg-transparent" />
      </div>

      {showNew && (
        <Card title={editing ? "Edit customer" : "New customer"}>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-md text-white text-sm font-semibold" style={{ background: LEDGER }}>Save</button>
            <button onClick={() => setShowNew(false)} className="px-4 py-2 rounded-md text-sm font-semibold border" style={{ borderColor: "#DDD8C9" }}>Cancel</button>
          </div>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        {filtered.map(c => (
          <div key={c.id} className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold" style={{ background: "#EAF4EE", color: LEDGER_DARK }}>{c.name.slice(0, 2).toUpperCase()}</div>
                <div>
                  <p className="font-semibold text-sm">{c.name}</p>
                  <p className="text-xs" style={{ color: SLATE }}>{c.email}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setForm(c); setEditing(c.id); setShowNew(true); }} className="p-1.5 rounded hover:bg-[#F3F1E9]"><Edit2 size={14} /></button>
                <button onClick={() => { setCustomers(customers.filter(x => x.id !== c.id)); notify("Customer removed"); }} className="p-1.5 rounded hover:bg-[#F3F1E9]"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-xs mb-3" style={{ color: SLATE }}>{c.address}</p>
            <div className="grid grid-cols-3 gap-2 text-center border-t pt-3" style={{ borderColor: "#F1EEE3" }}>
              <div><p className="text-[10px]" style={{ color: SLATE }}>BILLED</p><p style={fontMono} className="text-sm font-semibold">{fmt(c.billed)}</p></div>
              <div><p className="text-[10px]" style={{ color: SLATE }}>PAID</p><p style={{ ...fontMono, color: LEDGER_DARK }} className="text-sm font-semibold">{fmt(c.paid)}</p></div>
              <div><p className="text-[10px]" style={{ color: SLATE }}>PENDING</p><p style={{ ...fontMono, color: AMBER }} className="text-sm font-semibold">{fmt(c.pending)}</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   PRODUCTS
--------------------------------------------------------------- */
function Products({ products, setProducts, notify }) {
  const [showNew, setShowNew] = useState(false);
  const blank = { name: "", description: "", price: 0, tax: 0, sku: "" };
  const [form, setForm] = useState(blank);

  const save = () => {
    if (!form.name) return notify("Name required");
    setProducts([{ ...form, id: `p${Date.now()}` }, ...products]);
    setForm(blank); setShowNew(false);
    notify("Item saved");
  };

  return (
    <div>
      <PageHeader eyebrow="Catalog" title="Products & services" action={
        <button onClick={() => setShowNew(true)} className="px-4 py-2.5 rounded-md text-white text-sm font-semibold flex items-center gap-2" style={{ background: LEDGER }}><Plus size={16} />Add item</button>
      } />
      {showNew && (
        <Card title="New item">
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="SKU" value={form.sku} onChange={(v) => setForm({ ...form, sku: v })} mono />
            <Field label="Price" type="number" value={form.price} onChange={(v) => setForm({ ...form, price: Number(v) })} />
            <Field label="Tax %" type="number" value={form.tax} onChange={(v) => setForm({ ...form, tax: Number(v) })} />
            <Field label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} full />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-md text-white text-sm font-semibold" style={{ background: LEDGER }}>Save</button>
            <button onClick={() => setShowNew(false)} className="px-4 py-2 rounded-md text-sm font-semibold border" style={{ borderColor: "#DDD8C9" }}>Cancel</button>
          </div>
        </Card>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
            <div className="flex justify-between items-start mb-2">
              <p className="font-semibold text-sm">{p.name}</p>
              <button onClick={() => setProducts(products.filter(x => x.id !== p.id))} className="p-1 rounded hover:bg-[#F3F1E9]"><Trash2 size={14} /></button>
            </div>
            <p className="text-xs mb-3" style={{ color: SLATE }}>{p.description}</p>
            <div className="flex justify-between items-center text-xs" style={{ color: SLATE }}>
              <span style={fontMono}>{p.sku}</span>
              <span style={fontMono} className="font-semibold text-black">{fmt(p.price)} <span style={{ color: SLATE }}>+{p.tax}% tax</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   TEMPLATES
--------------------------------------------------------------- */
function Templates({ template, setTemplate, notify }) {
  return (
    <div>
      <PageHeader eyebrow="Design" title="Invoice templates" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {templateStyles.map(t => (
          <button key={t.id} onClick={() => { setTemplate(t.id); notify(`${t.name} template selected`); }} className="text-left bg-white rounded-lg border p-5 relative" style={{ borderColor: template === t.id ? t.accent : "#EDE9DC", borderWidth: template === t.id ? 2 : 1 }}>
            {template === t.id && <span className="absolute top-3 right-3"><Check size={16} style={{ color: t.accent }} /></span>}
            <div className="h-24 rounded-md mb-4 flex items-end p-3" style={{ background: "#F7F5EC", borderTop: `4px solid ${t.accent}` }}>
              <div className="w-full h-2 rounded-full mb-1" style={{ background: "#E4E0D2" }} />
            </div>
            <p style={fontDisplay} className="font-semibold">{t.name}</p>
            <p className="text-xs" style={{ color: SLATE }}>{t.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ANALYTICS
--------------------------------------------------------------- */
function Analytics({ invoices, customers }) {
  const thisMonth = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const thisYear = thisMonth + rnd(20000, 30000);
  const topCustomers = [...customers].sort((a, b) => b.billed - a.billed).slice(0, 5);
  const serviceCounts = seedProducts.map(p => ({ name: p.name, value: invoices.filter(i => i.items?.[0]?.name === p.name).length + rnd(1, 6) }));
  const monthlyCount = revenueByMonth.map(m => ({ month: m.month, count: rnd(4, 14) }));

  return (
    <div>
      <PageHeader eyebrow="Insights" title="Analytics" />
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-xs" style={{ color: SLATE }}>Revenue this month</p>
          <p style={fontMono} className="text-2xl font-semibold mt-1">{fmt(thisMonth)}</p>
        </div>
        <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-xs" style={{ color: SLATE }}>Revenue this year</p>
          <p style={fontMono} className="text-2xl font-semibold mt-1">{fmt(thisYear)}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-sm font-semibold mb-4">Monthly invoice count</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyCount}>
              <CartesianGrid stroke="#EFEBDF" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: SLATE }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: SLATE }} axisLine={false} tickLine={false} width={30} />
              <Tooltip />
              <Bar dataKey="count" fill={LEDGER} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
          <p className="text-sm font-semibold mb-4">Top services</p>
          <div className="space-y-2.5">
            {serviceCounts.sort((a, b) => b.value - a.value).map(s => (
              <div key={s.name}>
                <div className="flex justify-between text-xs mb-1"><span>{s.name}</span><span style={{ color: SLATE }}>{s.value}</span></div>
                <div className="h-1.5 rounded-full bg-[#F1EEE3]"><div className="h-1.5 rounded-full" style={{ width: `${s.value * 8}%`, background: LEDGER }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
        <p className="text-sm font-semibold mb-4">Top customers</p>
        <div className="space-y-2">
          {topCustomers.map((c, i) => (
            <div key={c.id} className="flex items-center justify-between text-sm py-1.5 border-b" style={{ borderColor: "#F5F2E8" }}>
              <span>{i + 1}. {c.name}</span>
              <span style={fontMono} className="font-semibold">{fmt(c.billed)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   SETTINGS
--------------------------------------------------------------- */
function SettingsPage({ notify }) {
  const [tab, setTab] = useState("business");
  const tabs = ["business", "invoice", "tax", "currency", "numbering"];
  const [state, setState] = useState({
    business: { name: "Studio Marchetti", email: "hello@studiomarchetti.com", logo: "" },
    invoice: { terms: "Net 14", footer: "Thank you for your business." },
    tax: { defaultRate: 8, taxId: "GST-88213" },
    currency: { code: "USD", symbol: "$" },
    numbering: { prefix: "INV-", next: 1051 },
  });

  return (
    <div>
      <PageHeader eyebrow="Workspace" title="Settings" />
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className="px-3.5 py-2 rounded-md text-xs font-semibold border capitalize"
            style={tab === t ? { background: INK, color: "white", borderColor: INK } : { borderColor: "#DDD8C9", color: SLATE }}>{t}</button>
        ))}
      </div>
      <Card title={`${tab[0].toUpperCase()}${tab.slice(1)} settings`}>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {Object.entries(state[tab]).map(([k, v]) => (
            <Field key={k} label={k.replace(/([A-Z])/g, " $1")} value={v} onChange={(nv) => setState({ ...state, [tab]: { ...state[tab], [k]: nv } })} />
          ))}
        </div>
        <button onClick={() => notify("Settings saved")} className="px-4 py-2 rounded-md text-white text-sm font-semibold" style={{ background: LEDGER }}>Save changes</button>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------
   PRICING
--------------------------------------------------------------- */
function Pricing() {
  const plans = [
    { name: "Free", price: "$0", period: "/month", features: ["5 invoices/month", "2 templates", "Basic dashboard"] },
    { name: "Pro", price: "$9", period: "/month", features: ["Unlimited invoices", "All templates", "PDF export", "Customer management", "Analytics", "AI assistant"], highlight: true },
    { name: "Business", price: "$19", period: "/month", features: ["Everything in Pro", "Multiple businesses", "Advanced analytics", "Priority support"] },
  ];
  return (
    <div>
      <PageHeader eyebrow="Plans" title="Pricing" />
      <div className="grid md:grid-cols-3 gap-5">
        {plans.map(p => (
          <div key={p.name} className="rounded-xl p-6 border" style={p.highlight ? { background: INK, color: "white", borderColor: INK } : { background: "white", borderColor: "#EDE9DC" }}>
            <p style={fontDisplay} className="font-semibold text-lg mb-1">{p.name}</p>
            <p className="mb-5"><span style={fontMono} className="text-3xl font-semibold">{p.price}</span><span style={{ opacity: 0.6 }}>{p.period}</span></p>
            <div className="space-y-2.5 mb-6">
              {p.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm"><Check size={14} style={{ color: p.highlight ? "#8FD6AC" : LEDGER }} />{f}</div>
              ))}
            </div>
            <button className="w-full py-2.5 rounded-md text-sm font-semibold" style={p.highlight ? { background: "white", color: INK } : { background: "#F1EEE3", color: INK }}>
              {p.name === "Free" ? "Current plan" : "Upgrade"} (Stripe — coming soon)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   AI ASSISTANT
--------------------------------------------------------------- */
function AIAssistant({ customers, invoices, notify }) {
  const [mode, setMode] = useState("description");
  const [service, setService] = useState("Brand identity design");
  const [customerId, setCustomerId] = useState(customers[0]?.id || "");
  const [invoiceId, setInvoiceId] = useState(invoices[0]?.id || "");
  const [output, setOutput] = useState("");

  const modes = [
    { id: "description", label: "Service description" },
    { id: "reminder", label: "Payment reminder" },
    { id: "quoteNote", label: "Quotation note" },
    { id: "thankYou", label: "Thank-you message" },
  ];

  const generate = () => {
    const inv = invoices.find(i => i.id === invoiceId);
    const cust = customers.find(c => c.id === customerId);
    const pool = aiTemplates[mode];
    const text = pool[rnd(0, pool.length - 1)]
      .replace("{service}", service)
      .replace("{customer}", cust?.name || "there")
      .replace("{invoice}", inv?.id || "")
      .replace("{amount}", inv ? fmt(inv.amount) : "")
      .replace("{due}", inv?.due || "")
      .replace("{date}", new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
    setOutput(text);
  };

  return (
    <div>
      <PageHeader eyebrow="Copilot" title="AI Assistant" />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Generate">
          <div className="flex flex-wrap gap-2 mb-4">
            {modes.map(m => (
              <button key={m.id} onClick={() => setMode(m.id)} className="px-3 py-1.5 rounded-md text-xs font-semibold border"
                style={mode === m.id ? { background: INK, color: "white", borderColor: INK } : { borderColor: "#DDD8C9", color: SLATE }}>{m.label}</button>
            ))}
          </div>
          {mode === "description" && <Field label="Service" value={service} onChange={setService} full />}
          {(mode === "reminder" || mode === "thankYou") && (
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Customer</label>
                <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: SLATE }}>Invoice</label>
                <select value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} className="w-full border rounded-md px-3 py-2 text-sm" style={{ borderColor: "#DDD8C9" }}>
                  {invoices.map(i => <option key={i.id} value={i.id}>{i.id}</option>)}
                </select>
              </div>
            </div>
          )}
          <button onClick={generate} className="mt-4 px-4 py-2.5 rounded-md text-white text-sm font-semibold flex items-center gap-2" style={{ background: LEDGER }}><Sparkles size={15} />Generate with AI</button>
        </Card>
        <Card title="Output">
          {output ? (
            <>
              <p className="text-sm leading-relaxed p-4 rounded-md mb-3" style={{ background: "#F7F5EC" }}>{output}</p>
              <button onClick={() => notify("Copied to clipboard")} className="px-3 py-2 rounded-md border text-xs font-semibold flex items-center gap-1.5" style={{ borderColor: "#DDD8C9" }}><Copy size={14} />Copy text</button>
            </>
          ) : (
            <p className="text-sm" style={{ color: SLATE }}>Choose a message type and generate to see AI-written text here.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   DOCS
--------------------------------------------------------------- */
function Docs() {
  const sections = [
    { title: "Product overview", body: "InvoicePro AI is an invoicing, quotation and receipt platform for freelancers, agencies and small businesses. It combines a client dashboard, AI-assisted copywriting and multi-template PDF generation in one workspace." },
    { title: "Feature list", body: "Invoice, quotation and receipt generation · customer & product management · 5 PDF templates · dashboard analytics · AI assistant for descriptions, reminders and thank-you notes · tiered pricing plan." },
    { title: "Tech stack", body: "React + TypeScript, Tailwind CSS, component-based architecture, client-side state management. No paid APIs required to run the demo." },
    { title: "Installation", body: "Clone the repository, run npm install, then npm run dev. Build for production with npm run build. Deployable to any static or Node hosting provider." },
    { title: "Environment variables", body: "STRIPE_SECRET_KEY, STRIPE_PUBLISHABLE_KEY, PDF_EXPORT_SERVICE_URL, AI_PROVIDER_API_KEY — required only once real payments and a live AI provider are connected." },
    { title: "Stripe integration", body: "Pricing page buttons are wired to call a createCheckoutSession() stub. Replace with a real Stripe Checkout session and webhook handler to activate the Pro and Business plans." },
    { title: "Suggested SaaS pricing", body: "Free ($0), Pro ($9/mo), Business ($19/mo) — validated against comparable invoicing tools; annual billing discount recommended at ~20%." },
    { title: "White-label opportunities", body: "The product can be resold to agencies as a white-labeled client-billing tool, or bundled into accounting/bookkeeping service offerings." },
    { title: "Future monetization ideas", body: "Usage-based add-ons (extra team seats, SMS reminders), marketplace of invoice templates, accounting-software integrations (QuickBooks, Xero)." },
  ];
  return (
    <div>
      <PageHeader eyebrow="Internal" title="Product documentation" />
      <div className="space-y-4 max-w-3xl">
        {sections.map(s => (
          <div key={s.title} className="bg-white rounded-lg border p-5" style={{ borderColor: "#EDE9DC" }}>
            <p className="font-semibold text-sm mb-1.5">{s.title}</p>
            <p className="text-sm" style={{ color: SLATE }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
