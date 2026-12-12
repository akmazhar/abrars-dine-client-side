import { useMemo, useState } from "react";

import {
  FiActivity,
  FiDollarSign,
  FiTrendingUp,
  FiBarChart2,
  FiArrowUpRight,
  FiShoppingBag,
} from "react-icons/fi";

// Demonstration data only — not connected to live sales records.
const BAR_CHART_DATA = [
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

const PERIOD_FILTERS = [
  { id: "all", label: "All Days" },
  { id: "first", label: "First Half" },
  { id: "second", label: "Second Half" },
];

const REPORT_FILTERS = [
  { id: "month", label: "Full Month" },
  { id: "days", label: "15 Days" },
];

const formatNumber = (value) =>
  Number(value).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  });

const Ratio = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedReport, setSelectedReport] = useState("month");

  // Reporting period
  const reportData = useMemo(() => {
    if (selectedReport === "days") {
      return BAR_CHART_DATA.slice(-8);
    }

    return BAR_CHART_DATA;
  }, [selectedReport]);

  // Daily comparison filter
  const filteredData = useMemo(() => {
    if (selectedPeriod === "first") {
      return reportData.slice(0, Math.ceil(reportData.length / 2));
    }

    if (selectedPeriod === "second") {
      return reportData.slice(Math.ceil(reportData.length / 2));
    }

    return reportData;
  }, [reportData, selectedPeriod]);

  // Calculate summary values
  const totalPrice = filteredData.reduce(
    (total, item) => total + item.price,
    0,
  );

  const totalSell = filteredData.reduce((total, item) => total + item.sell, 0);

  const averagePrice = filteredData.length
    ? totalPrice / filteredData.length
    : 0;

  const maxChartValue = Math.max(
    ...filteredData.flatMap((item) => [item.price, item.sell]),
    1,
  );

  const periodLabel =
    selectedPeriod === "first"
      ? "first half"
      : selectedPeriod === "second"
        ? "second half"
        : "selected period";

  // Statistics cards
  const statistics = [
    {
      title: "Total Price Value",
      value: formatNumber(totalPrice),
      description: "Combined price indicator",
      badge: "PRICE",
      icon: <FiDollarSign />,
      iconStyle: "from-[#F59E0B] to-[#D97706]",
      light: "bg-orange-50",
      text: "text-orange-600",
      border: "border-orange-100",
    },
    {
      title: "Total Sales Value",
      value: formatNumber(totalSell),
      description: "Combined sales indicator",
      badge: "SALES",
      icon: <FiTrendingUp />,
      iconStyle: "from-[#10B981] to-[#047857]",
      light: "bg-emerald-50",
      text: "text-emerald-600",
      border: "border-emerald-100",
    },
    {
      title: "Average Price Value",
      value: formatNumber(averagePrice),
      description: "Average per data point",
      badge: "AVERAGE",
      icon: <FiBarChart2 />,
      iconStyle: "from-[#6366F1] to-[#4338CA]",
      light: "bg-indigo-50",
      text: "text-indigo-600",
      border: "border-indigo-100",
    },
  ];

  return (
    <section className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#F8F5EC] via-[#FCFAF5] to-[#F3EDE1] px-4 py-8 font-sans sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* =================================
            TWO PANEL HEADER
        ================================= */}

        <section className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* PART 1: SALES & REVENUE OVERVIEW */}

          <header className="relative flex min-h-[280px] flex-col justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#211D18] via-[#34291F] to-[#553A20] p-6 shadow-xl sm:p-8">
            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[30px] border-white/[0.04]" />

            <div className="absolute -bottom-20 right-10 h-52 w-52 rounded-full bg-[#F59E0B]/10 blur-3xl" />

            <div className="absolute right-10 top-10 h-28 w-28 rounded-full bg-orange-400/10 blur-2xl" />

            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#F59E0B]/30 bg-white/10 px-4 py-2 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FBBF65] sm:text-xs">
                  Abrar's Dine / Analytics
                </span>
              </div>

              <h1 className="font-serif text-3xl font-black leading-tight text-white sm:text-4xl lg:text-[42px]">
                Sales & Revenue
                <span className="mt-1 block bg-gradient-to-r from-[#FBBF65] via-[#F59E0B] to-[#FDE6B0] bg-clip-text text-transparent">
                  Overview.
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                Monitor restaurant performance, explore sales indicators, and
                review business analytics through a clear visual dashboard.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white">
                  <FiActivity className="mr-2 inline text-[#F59E0B]" />
                  Performance Analytics
                </span>

                <span className="rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-4 py-2 text-xs font-semibold text-[#FBBF65]">
                  Sample Data
                </span>
              </div>
            </div>
          </header>

          {/* PART 2: DASHBOARD INSIGHTS */}

          <div className="flex min-h-[280px] flex-col justify-center rounded-[28px] border border-[#E9E1D3] bg-white p-6 shadow-lg sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-[#F59E0B]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B7791F] sm:text-xs">
                Dashboard Insights
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold leading-tight text-[#211D18] sm:text-3xl">
              Performance Summary
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-[#8A8175]">
              Key business indicators for the {periodLabel}. Review your
              selected reporting period and explore the restaurant's performance
              overview.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#F0E5D2] bg-[#FFF9ED] px-4 py-3 text-xs font-bold text-[#9A641B]">
                <FiActivity className="text-[#D97706]" />
                Performance Summary
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl bg-[#F5F3EF] px-4 py-3 text-xs font-bold text-[#62594D]">
                <FiBarChart2 className="text-[#D97706]" />
                Overview
              </span>
            </div>

            <div className="mt-7 border-t border-[#F0ECE3] pt-5">
              <p className="text-xs leading-6 text-[#A09687]">
                Explore the statistics and visual analytics below to understand
                the selected reporting period.
              </p>
            </div>
          </div>
        </section>

        {/* =================================
            STATISTICS CARDS
        ================================= */}

        <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {statistics.map((item) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-[26px] border ${item.border} bg-white p-6 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:p-7`}
            >
              <div
                className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${item.light} opacity-70 transition-transform duration-500 group-hover:scale-125`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.iconStyle} text-2xl text-white shadow-lg`}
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

                <h3 className="mt-2 break-words text-3xl font-black tracking-tight text-[#211D18] sm:text-4xl">
                  {item.value}
                </h3>

                <div className="mt-6 flex items-center justify-between border-t border-[#F0ECE3] pt-4">
                  <span className="text-xs font-medium text-[#9AA49C]">
                    {item.description}
                  </span>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${item.light} ${item.text}`}
                  >
                    <FiArrowUpRight />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* =================================
            VISUAL ANALYTICS
        ================================= */}

        <section className="overflow-hidden rounded-[30px] border border-[#E7DFD0] bg-white shadow-xl shadow-[#211D18]/5">
          {/* Chart Header */}

          <div className="border-b border-[#F0ECE3] bg-gradient-to-r from-white via-[#FCFBF8] to-[#F5F1E8]/60 px-5 py-7 sm:px-8 sm:py-8">
            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#211D18] to-[#F59E0B]" />

                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B7791F] sm:text-xs">
                    Visual Analytics
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-[#211D18] sm:text-3xl">
                  Price & Sales Performance
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-7 text-[#929B93]">
                  Compare daily price indicators and sales activity throughout
                  the selected reporting period.
                </p>
              </div>

              {/* Reporting Filters */}

              <div className="flex w-full flex-wrap gap-2 rounded-2xl border border-[#E9E3D7] bg-[#F5F1E8] p-1.5 sm:w-fit">
                {REPORT_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => {
                      setSelectedReport(filter.id);
                      setSelectedPeriod("all");
                    }}
                    aria-pressed={selectedReport === filter.id}
                    className={`flex-1 whitespace-nowrap rounded-xl px-4 py-3 text-xs font-bold transition-all duration-300 sm:flex-none sm:px-5 sm:text-sm ${
                      selectedReport === filter.id
                        ? "bg-gradient-to-r from-[#211D18] to-[#553A20] text-white shadow-lg"
                        : "text-[#69766D] hover:bg-white hover:text-[#211D18]"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart Body */}

          <div className="p-4 sm:p-7 lg:p-8">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-[#211D18]">
                  Daily Comparison
                </p>

                <p className="mt-1 text-xs text-[#929B93]">
                  {filteredData.length} Data Points · Selected reporting period
                </p>
              </div>

              {/* Period Filters */}

              <div className="flex w-full flex-wrap gap-2 rounded-2xl border border-[#E9E3D7] bg-[#F5F1E8] p-1.5 sm:w-fit">
                {PERIOD_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedPeriod(filter.id)}
                    aria-pressed={selectedPeriod === filter.id}
                    className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:flex-none sm:px-5 ${
                      selectedPeriod === filter.id
                        ? "bg-white text-[#211D18] shadow-md"
                        : "text-[#69766D] hover:text-[#211D18]"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Legend */}

            <div className="mb-6 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#211D18]" />

                <span className="text-xs font-semibold text-[#69766D]">
                  Price
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#F59E0B]" />

                <span className="text-xs font-semibold text-[#69766D]">
                  Sell
                </span>
              </div>
            </div>

            {/* Responsive Bar Chart */}

            <div className="overflow-x-auto pb-3">
              <div className="min-w-[620px]">
                <div className="relative h-[300px] border-b border-l border-[#E9E3D7] px-3 pt-3">
                  {/* Horizontal Grid Lines */}

                  {[0, 1, 2, 3, 4].map((line) => (
                    <div
                      key={line}
                      className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-[#E9E3D7]"
                      style={{ top: `${line * 25}%` }}
                    />
                  ))}

                  {/* Chart Bars */}

                  <div className="relative z-10 flex h-full items-end justify-around gap-2">
                    {filteredData.map((item) => (
                      <div
                        key={item.name}
                        className="flex h-full min-w-0 flex-1 items-end justify-center gap-1.5"
                      >
                        {/* Price Bar */}

                        <div
                          className="group/bar relative w-[42%] max-w-7 rounded-t-md bg-gradient-to-t from-[#211D18] to-[#65503A] transition-all duration-500 hover:brightness-110"
                          style={{
                            height: `${(item.price / maxChartValue) * 88}%`,
                          }}
                          title={`Day ${item.name}: Price ${formatNumber(item.price)}`}
                        >
                          <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-[#211D18] px-2 py-1 text-[10px] font-bold text-white group-hover/bar:block">
                            {formatNumber(item.price)}
                          </span>
                        </div>

                        {/* Sales Bar */}

                        <div
                          className="group/bar relative w-[42%] max-w-7 rounded-t-md bg-gradient-to-t from-[#D97706] to-[#FBBF65] transition-all duration-500 hover:brightness-105"
                          style={{
                            height: `${(item.sell / maxChartValue) * 88}%`,
                          }}
                          title={`Day ${item.name}: Sales ${formatNumber(item.sell)}`}
                        >
                          <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-[#D97706] px-2 py-1 text-[10px] font-bold text-white group-hover/bar:block">
                            {formatNumber(item.sell)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chart X Axis */}

                <div className="flex justify-around gap-2 px-3 pt-3">
                  {filteredData.map((item) => (
                    <span
                      key={item.name}
                      className="min-w-0 flex-1 text-center text-[10px] font-semibold text-[#929B93] sm:text-xs"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart Summary */}

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#F0ECE3] pt-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#F8F5EC] p-4">
                <p className="text-xs font-medium text-[#929B93]">
                  Reporting Period
                </p>

                <p className="mt-2 text-lg font-extrabold text-[#211D18]">
                  {selectedReport === "month" ? "Full Month" : "15 Days"}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F5EC] p-4">
                <p className="text-xs font-medium text-[#929B93]">
                  Data Points
                </p>

                <p className="mt-2 text-lg font-extrabold text-[#211D18]">
                  {filteredData.length}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F5EC] p-4">
                <p className="text-xs font-medium text-[#929B93]">
                  Total Sales Indicator
                </p>

                <p className="mt-2 text-lg font-extrabold text-[#211D18]">
                  {formatNumber(totalSell)}
                </p>
              </div>
            </div>

            {/* Sample Data Notice */}

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F59E0B]/30 bg-[#FFF9EB] p-4">
              <FiActivity className="mt-0.5 shrink-0 text-[#B7791F]" />

              <p className="text-xs leading-6 text-[#81704E]">
                <strong>Demo dashboard:</strong> The figures and chart above are
                illustrative sample data. They are not live restaurant sales,
                orders, or revenue records.
              </p>
            </div>
          </div>
        </section>

        {/* =================================
            DASHBOARD FOOTER
        ================================= */}

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#929B93]">
            © {new Date().getFullYear()} Abrar's Dine · Performance Dashboard
          </p>

          <p className="flex items-center gap-2 text-xs font-medium text-[#929B93]">
            <FiShoppingBag className="text-[#D97706]" />
            Restaurant Analytics
          </p>
        </div>
      </div>
    </section>
  );
};

export default Ratio;
