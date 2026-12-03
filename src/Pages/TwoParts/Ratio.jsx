import { useEffect, useState } from "react";
import moment from "moment";
import { BarChart } from "keep-react";
import {
  FiActivity,
  FiCalendar,
  FiTrendingUp,
  FiBarChart2,
  FiArrowUpRight,
  FiClock,
  FiDollarSign,
  FiShoppingBag,
} from "react-icons/fi";

const BarChartData = [
  { name: "02", price: 340, sell: 140 },
  { name: "04", price: 300, sell: 200 },
  { name: "06", price: 170, sell: 120 },
  { name: "08", price: 190, sell: 130 },
  { name: "10", price: 450, sell: 120 },
  { name: "12", price: 400, sell: 213 },
  { name: "14", price: 250, sell: 180 },
  { name: "16", price: 320, sell: 150 },
  { name: "18", price: 280, sell: 160 },
  { name: "20", price: 390, sell: 110 },
  { name: "22", price: 220, sell: 90 },
  { name: "24", price: 360, sell: 170 },
  { name: "26", price: 410, sell: 140 },
  { name: "28", price: 280, sell: 200 },
  { name: "30", price: 330, sell: 160 },
];

const filterButtons = [
  { id: "all", label: "All Days" },
  { id: "first", label: "First Half" },
  { id: "second", label: "Second Half" },
];

const Ratio = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [currentTime, setCurrentTime] = useState(() => moment());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(moment());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const filteredData =
    selectedPeriod === "first"
      ? BarChartData.slice(0, 8)
      : selectedPeriod === "second"
        ? BarChartData.slice(8)
        : BarChartData;

  const totalPrice = filteredData.reduce(
    (total, item) => total + item.price,
    0,
  );

  const totalSell = filteredData.reduce((total, item) => total + item.sell, 0);

  const averagePrice = filteredData.length
    ? totalPrice / filteredData.length
    : 0;

  const formattedNumber = (value) =>
    value.toLocaleString("en-BD", {
      maximumFractionDigits: 2,
    });

  const periodLabel =
    selectedPeriod === "all"
      ? "Full Month"
      : selectedPeriod === "first"
        ? "First Half"
        : "Second Half";

  const statistics = [
    {
      title: "Total Price Value",
      value: formattedNumber(totalPrice),
      description: "Combined price indicator",
      icon: <FiDollarSign />,
      badge: "PRICE",
      color: "from-[#F59E0B] to-[#D97706]",
      light: "bg-orange-50",
      text: "text-orange-600",
      border: "border-orange-100",
      shadow: "shadow-orange-500/10",
    },
    {
      title: "Total Sales Value",
      value: formattedNumber(totalSell),
      description: "Combined sales indicator",
      icon: <FiTrendingUp />,
      badge: "SALES",
      color: "from-[#10B981] to-[#047857]",
      light: "bg-emerald-50",
      text: "text-emerald-600",
      border: "border-emerald-100",
      shadow: "shadow-emerald-500/10",
    },
    {
      title: "Average Price Value",
      value: formattedNumber(averagePrice),
      description: "Average per data point",
      icon: <FiBarChart2 />,
      badge: "AVERAGE",
      color: "from-[#6366F1] to-[#4338CA]",
      light: "bg-indigo-50",
      text: "text-indigo-600",
      border: "border-indigo-100",
      shadow: "shadow-indigo-500/10",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-[#F5F1E8] via-[#F9F7F1] to-[#EAF2EC] px-4 py-8 font-sans sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Dashboard Header */}
        <header className="relative mb-10 overflow-hidden rounded-[30px] bg-gradient-to-br from-[#10392C] via-[#174C3A] to-[#216448] p-6 shadow-2xl shadow-[#174C3A]/20 sm:p-9 lg:p-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
          <div className="absolute -bottom-32 right-36 h-72 w-72 rounded-full bg-[#B58A42]/10 blur-3xl" />
          <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-emerald-400/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#E8C77D]/30 bg-white/10 px-4 py-2 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#E8C77D] opacity-50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#E8C77D]" />
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F1D69A] sm:text-xs">
                  Abrar's Dine / Analytics
                </span>
              </div>

              <h1 className="font-serif text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                Sales & Revenue
                <span className="mt-1 block bg-gradient-to-r from-[#F1D69A] via-[#D4A853] to-[#F8E5B5] bg-clip-text text-transparent">
                  Overview.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                Monitor restaurant performance, explore sales indicators, and
                review your business analytics through an elegant visual
                dashboard.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90">
                  <FiActivity className="mr-2 inline text-[#E8C77D]" />
                  Performance Analytics
                </span>

                <span className="rounded-full border border-[#E8C77D]/30 bg-[#B58A42]/15 px-4 py-2 text-xs font-semibold text-[#F1D69A]">
                  Sample Data
                </span>
              </div>
            </div>

            {/* Live Clock */}
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:min-w-[270px]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F1D69A] to-[#B58A42] text-xl text-[#10392C] shadow-lg">
                  <FiCalendar />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
                    Current Date
                  </p>

                  <p className="mt-1 text-base font-extrabold text-white">
                    {currentTime.format("DD MMMM, YYYY")}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <FiClock className="text-[#E8C77D]" />

                <span className="text-sm font-bold tabular-nums text-[#F1D69A]">
                  {currentTime.format("hh:mm:ss A")}
                </span>

                <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-white/40">
                  Live Clock
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-7 rounded-full bg-[#D4A853]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B58A42] sm:text-xs">
                Dashboard Insights
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#183D30] sm:text-3xl">
              Performance Summary
            </h2>

            <p className="mt-2 text-sm text-[#879188]">
              Key business indicators for {periodLabel.toLowerCase()}.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#174C3A]/10 bg-white px-4 py-2 text-xs font-bold text-[#174C3A] shadow-sm">
            <FiActivity className="text-emerald-500" />
            Overview
          </span>
        </div>

        {/* Statistics Cards */}
        <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {statistics.map((item, index) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-[26px] border ${item.border} bg-white p-6 shadow-lg ${item.shadow} transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-7`}
            >
              <div
                className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${item.light} opacity-70 transition-transform duration-500 group-hover:scale-125`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-2xl text-white shadow-lg`}
                  >
                    {item.icon}
                  </div>

                  <span
                    className={`rounded-full ${item.light} px-3 py-1.5 text-[10px] font-extrabold tracking-wider ${item.text}`}
                  >
                    {item.badge}
                  </span>
                </div>

                <p className="mt-7 text-sm font-semibold text-[#849087]">
                  {item.title}
                </p>

                <h3 className="mt-2 break-words text-3xl font-black tracking-tight text-[#183D30] sm:text-4xl">
                  {item.value}
                </h3>

                <div className="mt-6 flex items-center justify-between border-t border-[#F0ECE3] pt-4">
                  <span className="text-xs font-medium text-[#9AA49C]">
                    {item.description}
                  </span>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${item.light} ${item.text} transition-transform duration-300 group-hover:translate-x-1`}
                  >
                    <FiArrowUpRight />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Chart Section */}
        <section className="overflow-hidden rounded-[30px] border border-[#E7DFD0] bg-white shadow-xl shadow-[#174C3A]/5">
          {/* Chart Header */}
          <div className="border-b border-[#F0ECE3] bg-gradient-to-r from-white via-[#FCFBF8] to-[#F5F1E8]/60 px-5 py-7 sm:px-8 sm:py-8">
            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#174C3A] to-[#D4A853]" />

                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B58A42] sm:text-xs">
                    Visual Analytics
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#183D30] sm:text-3xl">
                  Price & Sales Performance
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-7 text-[#929B93]">
                  Compare daily price indicators and sales activity throughout
                  the selected reporting period.
                </p>
              </div>

              {/* Filters */}
              <div className="flex w-full flex-wrap gap-2 rounded-2xl border border-[#E9E3D7] bg-[#F5F1E8] p-1.5 sm:w-fit">
                {filterButtons.map((button) => (
                  <button
                    key={button.id}
                    type="button"
                    onClick={() => setSelectedPeriod(button.id)}
                    aria-pressed={selectedPeriod === button.id}
                    className={`flex-1 whitespace-nowrap rounded-xl px-4 py-3 text-xs font-bold transition-all duration-300 sm:flex-none sm:px-5 sm:text-sm ${
                      selectedPeriod === button.id
                        ? "bg-gradient-to-r from-[#174C3A] to-[#216448] text-white shadow-lg shadow-[#174C3A]/20"
                        : "text-[#69766D] hover:bg-white hover:text-[#174C3A]"
                    }`}
                  >
                    {button.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart Body */}
          <div className="p-4 sm:p-7 lg:p-8">
            {/* Chart Legend */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2.5">
                  <span className="h-3.5 w-3.5 rounded-md bg-[#174C3A] shadow-sm shadow-[#174C3A]/30" />
                  <span className="text-xs font-bold text-[#59665D] sm:text-sm">
                    Price
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="h-3.5 w-3.5 rounded-md bg-[#D4A853] shadow-sm shadow-[#D4A853]/30" />
                  <span className="text-xs font-bold text-[#59665D] sm:text-sm">
                    Sell
                  </span>
                </div>
              </div>

              <span className="flex items-center gap-2 rounded-full bg-[#EAF1ED] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#174C3A]">
                <FiActivity className="text-emerald-500" />
                Daily Comparison
              </span>
            </div>

            {/* Responsive Chart */}
            <div className="w-full overflow-x-auto rounded-[22px] border border-[#EAE6DC] bg-gradient-to-br from-[#FCFBF8] to-[#F5F8F3] p-3 sm:p-5">
              <div className="min-w-[560px]">
                <BarChart
                  height={350}
                  width="100%"
                  barSize={22}
                  barRadius={[6, 6, 0, 0]}
                  dataKey="price"
                  secondaryDataKey="sell"
                  chartData={filteredData}
                  showBg={true}
                  showLegend={true}
                  showTooltip={true}
                  showXaxis={true}
                  showYaxis={true}
                />
              </div>
            </div>

            {/* Chart Footer */}
            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#F0ECE3] pt-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1ED] text-xl text-[#174C3A]">
                  <FiShoppingBag />
                </div>

                <div>
                  <p className="text-sm font-extrabold text-[#344B3E]">
                    {filteredData.length} Data Points
                  </p>

                  <p className="mt-1 text-xs text-[#9AA49C]">
                    Selected reporting period
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#D4A853]/30 bg-[#FFF8E9] px-4 py-2 text-xs font-bold text-[#98702C]">
                  {periodLabel}
                </span>

                <span className="rounded-full border border-[#174C3A]/10 bg-[#EAF1ED] px-4 py-2 text-xs font-bold text-[#174C3A]">
                  {filteredData.length} Days
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Note */}
        <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-[#D4A853]/20 bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-[#78847B]">
            <span className="font-bold text-[#174C3A]">Analytics Notice:</span>{" "}
            This dashboard currently displays sample data for demonstration. It
            is not connected to live restaurant sales records.
          </p>

          <span className="w-fit shrink-0 rounded-full bg-[#FFF4DA] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#98702C]">
            Demo Mode
          </span>
        </div>
      </div>
    </main>
  );
};

export default Ratio;
