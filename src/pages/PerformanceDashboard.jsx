import { useState } from "react";

const STAT_CARDS = [
    { title: "Sessions", value: "230.816", change: "+12.5%", from: "From 204.234", icon: "👥", color: "#00d4aa" },
    { title: "Page Load Time", value: "230.816", change: "+12.5%", from: "From 204.234", icon: "✅", color: "#ff6b6b" },
    { title: "Page per Sessions", value: "230.816", change: "+12.5%", from: "From 204.234", icon: "📈", color: "#00d4aa" },
    { title: "Bounce Rate", value: "230.816", change: "+12.5%", from: "From 204.234", icon: "📋", color: "#f5a623" },
];

const POPULAR_PAGES = [
    { name: "Product_Page/Sneakers", value: 2429, max: 2500, color: "#ff6b6b" },
    { name: "Promo/Summer_sale", value: 2015, max: 2500, color: "#a78bfa" },
    { name: "Categories/Women", value: 1833, max: 2500, color: "#a78bfa" },
    { name: "Categories/Top_Suit", value: 1641, max: 2500, color: "#a78bfa" },
    { name: "Account/Profile", value: 1015, max: 2500, color: "#a78bfa" },
];

const BOTTOM_STATS = [
    { label: "Engagement", value: "940", color: "#ff6b6b" },
    { label: "Avg. Session Duration", value: "194", color: "#f5a623" },
    { label: "Page Clicks", value: "712", color: "#a78bfa" },
    { label: "Quick Backs", value: "578", color: "#00d4aa" },
];

function DonutChart({ segments, center, size = 120 }) {
    const r = 45;
    const cx = 60;
    const cy = 60;
    const circumference = 2 * Math.PI * r;

    let offset = 0;
    const paths = segments.map((seg, i) => {
        const len = (seg.pct / 100) * circumference;
        const dash = `${len} ${circumference - len}`;
        const rotate = `rotate(${(offset / circumference) * 360 - 90} ${cx} ${cy})`;
        offset += len;
        return (
            <circle
                key={i}
                cx={cx} cy={cy} r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth="12"
                strokeDasharray={dash}
                strokeDashoffset="0"
                transform={rotate}
                strokeLinecap="round"
            />
        );
    });
    return (
        <svg width={size} height={size} viewBox="0 0 120 120">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e293b" strokeWidth="12" />
            {paths}
            <text x={cx} y={cy - 6} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{center}</text>
        </svg>
    );
}

export default function PerformanceDashboard() {
    const [activeNav, setActiveNav] = useState("Dashboard");
    const [darkMode, setDarkMode] = useState(true);

    const bg = darkMode ? "bg-[#0d1b2a]" : "bg-gray-100";
    const card = darkMode ? "bg-[#112240]" : "bg-white";
    const sidebar = darkMode ? "bg-[#0a1628]" : "bg-[#1a1a2e]";
    const text = darkMode ? "text-white" : "text-gray-900";
    const subtext = darkMode ? "text-gray-400" : "text-gray-500";

    let sectionRendered = {};

    return (
        <div className={`flex h-[calc(85vh)] overflow-y-auto  ${text} font-sans overflow-hidden`}>
            <main className="p-7 md:ml-10 ml-1 lg:ml-10">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold ml-4 dark:text-white text-black">Performance Dashboard</h1>
                    
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3  lg:grid-cols-4 gap-4 mb-4">
                    {STAT_CARDS.map((s) => (
                        <div key={s.title} className={`${card} rounded-2xl p-4 flex flex-col gap-2 shadow-lg`}>
                            <div className="flex items-center justify-between">
                                <span className={`text-xs ${subtext}`}>{s.title}</span>
                                <span className="text-lg">{s.icon}</span>
                            </div>
                            <span className="text-2xl font-bold">{s.value}</span>
                            <div className="flex items-center gap-2">
                                <span className="bg-[#00d4aa]/20 text-[#00d4aa] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                                    {s.change}
                                </span>
                                <span className={`text-[10px] ${subtext}`}>{s.from}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 gap-4 mb-4">
                    <div className={`${card} rounded-2xl p-5 shadow-lg`}>
                        <h3 className="font-semibold mb-4">Operating System</h3>
                        <div className="flex justify-center mb-4">
                            <DonutChart
                                segments={[
                                    { pct: 82, color: "#00d4aa" },
                                    { pct: 18, color: "#334155" },
                                ]}
                                center="82%"
                            />
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-sm bg-[#00d4aa]"></span>
                                    <span className={subtext}>Windows OS</span>
                                </div>
                                <span className="font-semibold">82%</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-sm bg-[#334155]"></span>
                                    <span className={subtext}>Other OS</span>
                                </div>
                                <span className="font-semibold">18%</span>
                            </div>
                        </div>
                    </div>
                    <div className={`${card} rounded-2xl p-5 shadow-lg`}>
                        <h3 className="font-semibold mb-4">Browsers</h3>
                        <div className="flex justify-center mb-4">
                            <DonutChart
                                segments={[
                                    { pct: 52, color: "#ff6b6b" },
                                    { pct: 38, color: "#00d4aa" },
                                    { pct: 10, color: "#f5a623" },
                                ]}
                                center="9.261"
                            />
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                            {[
                                { label: "Google Chrome", pct: "52%", color: "#ff6b6b" },
                                { label: "Safari", pct: "38%", color: "#00d4aa" },
                                { label: "Mozilla Firefox", pct: "10%", color: "#f5a623" },
                            ].map((b) => (
                                <div key={b.label} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-sm" style={{ background: b.color }}></span>
                                        <span className={subtext}>{b.label}</span>
                                    </div>
                                    <span className="font-semibold">{b.pct}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={`${card} rounded-2xl p-5 shadow-lg`}>
                        <h3 className="font-semibold mb-4">Devices</h3>
                        <div className="flex justify-center mb-4">
                            <DonutChart
                                segments={[
                                    { pct: 52, color: "#60a5fa" },
                                    { pct: 38, color: "#ff6b6b" },
                                    { pct: 10, color: "#a78bfa" },
                                ]}
                                center="4.261"
                            />
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                            {[
                                { label: "Laptop / PC", pct: "52%", color: "#60a5fa" },
                                { label: "Mobile", pct: "38%", color: "#ff6b6b" },
                                { label: "Tablet", pct: "10%", color: "#a78bfa" },
                            ].map((d) => (
                                <div key={d.label} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-sm" style={{ background: d.color }}></span>
                                        <span className={subtext}>{d.label}</span>
                                    </div>
                                    <span className="font-semibold">{d.pct}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={`${card} rounded-2xl p-5 shadow-lg`}>
                        <h3 className="font-semibold mb-4">Popular Pages</h3>
                        <div className="flex flex-col gap-3">
                            {POPULAR_PAGES.map((p) => (
                                <div key={p.name}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className={`text-xs ${subtext} truncate w-36`}>{p.name}</span>
                                        <span className="text-xs font-bold">{p.value.toLocaleString()}</span>
                                    </div>
                                    <div className="h-1.5 rounded-full bg-[#1e293b] overflow-hidden">
                                        <div
                                            className="h-full rounded-full"
                                            style={{
                                                width: `${(p.value / p.max) * 100}%`,
                                                background: p.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {BOTTOM_STATS.map((s) => (
                        <div key={s.label} className={`${card} rounded-2xl p-5 shadow-lg`}>
                            <span className={`text-xs ${subtext}`}>{s.label}</span>
                            <p className="text-3xl font-bold mt-2 mb-3">{s.value}</p>
                            <div className="h-1.5 rounded-full bg-[#1e293b] overflow-hidden">
                                <div
                                    className="h-full rounded-full w-2/3"
                                    style={{ background: s.color }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}