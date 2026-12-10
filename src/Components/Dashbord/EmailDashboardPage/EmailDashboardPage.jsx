
import {  useState } from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import {
  alertData,
  metricsData,
  tabItems,
  subscriptionsData,
  mailboxesData,
  domainsData,
  quickStats,
  mailboxes,
  aliasDomains,
  comparisonPlans,
  recentActivities,
} from "./EmailDashboarData";

export default function EmailDashboardPage() {

  const [selectedProvider, setSelectedProvider] = useState("All Providers");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("mailboxes");
  const [billingCycle, setBillingCycle] = useState("monthly");

  const filteredMailboxes = mailboxesData.filter((mailbox) => {
    const matchesSearch =
      mailbox.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mailbox.email.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedProvider === "All Providers") return matchesSearch;
    if (selectedProvider === "Google Workspace") return matchesSearch && mailbox.provider.includes("Google");
    if (selectedProvider === "Microsoft 365") return matchesSearch && mailbox.provider.includes("M365");
    return matchesSearch;
  });

  return (
    <div className="bg-[#f9f9ff] text-[#141b2c] min-h-screen font-sans overflow-x-hidden">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="ml-[250px] min-h-screen">
        <TopHeader />

        {/* Dynamic Page Container */}
        <div className="p-6 max-w-[1280px] mx-auto">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#000000] mb-1">Email Services</h2>
              <p className="text-[#44474d] text-base max-w-2xl">
                Purchase and manage secure professional email accounts for your business. Enterprise-grade stability and security for every mailbox.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#c5c6ce] rounded-lg text-sm font-semibold hover:bg-[#e9edff] transition-colors">
                <span className="material-symbols-outlined">sync</span>
                Email Migration Support
              </button>
              <button className="flex items-center gap-2 px-8 py-2.5 bg-[#0051d5] text-white rounded-lg text-sm font-semibold shadow-md hover:bg-[#0051d5]/90 transition-transform active:scale-[0.98]">
                <span className="material-symbols-outlined">add</span>
                Buy Email Service
              </button>
            </div>
          </div>

          {/* Global Alert Notification */}
          <div className="mb-10 bg-[#ffdad6]/20 border border-[#ba1a1a]/20 p-6 rounded-xl flex items-center gap-6 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-[#ba1a1a]/10 flex items-center justify-center text-[#ba1a1a]">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-[#93000a] text-sm">{alertData.title}</p>
              <p className="text-sm text-[#44474d]">
                Your Google Workspace Business Starter (rsdigitalsolutions.com) expires in{" "}
                <span className="font-bold">{alertData.daysLeft}</span>. Renew now to avoid service interruption.
              </p>
            </div>
            <button className="px-6 py-1.5 bg-[#ba1a1a] text-white rounded-lg text-xs font-semibold">
              Renew Now
            </button>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {metricsData.map((metric, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border transition-all ${
                  metric.isError
                    ? "bg-[#ffdad6]/10 border-[#ba1a1a]/20"
                    : "bg-white border-[#c5c6ce]/30 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]"
                }`}
              >
                <p className={`text-xs font-semibold mb-2 ${metric.isError ? "text-[#ba1a1a]" : "text-[#44474d]"}`}>
                  {metric.title}
                </p>
                <div className="flex items-end justify-between">
                  <h3 className={`text-2xl font-bold ${metric.isError ? "text-[#ba1a1a]" : "text-[#000000]"}`}>
                    {metric.value} {metric.total && <span className="text-sm font-normal text-[#75777e]">{metric.total}</span>}
                  </h3>
                  {metric.badge && (
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${metric.badgeStyle}`}>
                      {metric.badge}
                    </span>
                  )}
                  {metric.progress && (
                    <div className="w-16 h-1.5 bg-[#e9edff] rounded-full overflow-hidden">
                      <div className="bg-[#0051d5] h-full" style={{ width: metric.progress }}></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="border-b border-[#c5c6ce] mb-10 overflow-x-auto">
            <div className="flex gap-10 min-w-max">
              {tabItems.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-1 py-4 text-sm font-semibold transition-colors ${
                    activeTab === tab.id
                      ? "border-b-2 border-[#0051d5] text-[#0051d5]"
                      : "text-[#44474d] hover:text-[#0051d5]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subscriptions Grid View */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-bold text-[#000000]">My Active Subscriptions</h4>
              <a href="#" className="text-[#0051d5] text-sm font-semibold flex items-center gap-1 hover:underline">
                View all services <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {subscriptionsData.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl border border-[#c5c6ce]/30 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-[#e9edff] rounded-lg flex items-center justify-center">
                        <img src={sub.logo} alt={sub.title} className="w-8 h-8 object-contain" />
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${sub.badgeStyle}`}>
                        {sub.badgeText}
                      </span>
                    </div>

                    <h5 className="text-lg font-bold text-[#000000]">{sub.title}</h5>
                    <p className="text-sm text-[#0051d5] font-semibold mb-8">{sub.plan}</p>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-[#44474d]">Domain</span>
                        <span className="font-semibold">{sub.domain}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#44474d]">Users</span>
                        <span className="font-semibold">{sub.users}</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[12px]">
                          <span className="text-[#44474d]">Storage</span>
                          <span className="font-bold">
                            {sub.storageUsed} / {sub.storageTotal}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#e9edff] rounded-full overflow-hidden">
                          <div className="bg-[#316bf3] h-full" style={{ width: sub.progress }}></div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm pt-2 border-t border-[#c5c6ce]/20">
                        <span className="text-[#44474d]">{sub.cycleLabel}</span>
                        <span className="font-semibold">{sub.billingCycle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex flex-wrap gap-2">
                    <button className="flex-1 bg-[#316bf3] text-white py-2 rounded-lg text-sm font-semibold hover:bg-[#0051d5] transition-all">
                      Manage
                    </button>
                    <button className="p-2 border border-[#c5c6ce] rounded-lg hover:bg-[#e9edff] transition-colors">
                      <span className="material-symbols-outlined text-[20px]">person_add</span>
                    </button>
                    <button className="p-2 border border-[#c5c6ce] rounded-lg hover:bg-[#e9edff] transition-colors">
                      <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Dynamic Mailbox Management Table */}
          <section className="mb-16">
            <div className="bg-white rounded-xl border border-[#c5c6ce]/30 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] overflow-hidden">
              <div className="p-6 border-b border-[#c5c6ce]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h4 className="text-lg font-bold text-[#000000]">Mailbox Management</h4>
                  <p className="text-sm text-[#44474d]">Manage individual users and monitor storage across providers.</p>
                </div>

                <div className="flex items-center gap-6">
                  {/* Provider Filter */}
                  <div className="flex items-center gap-2 bg-[#f9f9ff] rounded-lg px-4 py-1.5 border border-[#c5c6ce]">
                    <span className="material-symbols-outlined text-[20px] text-[#75777e]">filter_list</span>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="bg-transparent border-none focus:outline-none text-xs font-semibold p-0 cursor-pointer"
                    >
                      <option>All Providers</option>
                      <option>Google Workspace</option>
                      <option>Microsoft 365</option>
                    </select>
                  </div>

                  {/* Search Input Filter */}
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search mailboxes..."
                      className="pl-10 pr-4 py-1.5 bg-[#f9f9ff] border border-[#c5c6ce] rounded-lg text-xs w-full focus:border-[#0051d5] focus:outline-none transition-colors"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#75777e] text-[18px]">
                      search
                    </span>
                  </div>
                </div>
              </div>

              {/* Table Data */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f9f9ff] text-[#44474d] border-b border-[#c5c6ce]/30 text-xs">
                      <th className="px-6 py-4 font-semibold">User</th>
                      <th className="px-4 py-4 font-semibold">Provider</th>
                      <th className="px-4 py-4 font-semibold">Storage Used</th>
                      <th className="px-4 py-4 font-semibold">Status</th>
                      <th className="px-4 py-4 font-semibold">Last Login</th>
                      <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#c5c6ce]/20">
                    {filteredMailboxes.map((user) => (
                      <tr key={user.id} className="hover:bg-[#f1f3ff] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${user.avatarStyle}`}>
                              {user.avatar}
                            </div>
                            <div>
                              <p className="font-semibold text-[#000000] text-sm">{user.name}</p>
                              <p className="text-xs text-[#44474d]">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${user.providerColor}`}></span>
                            <span className="text-sm">{user.provider}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-1.5 bg-[#e9edff] rounded-full overflow-hidden">
                              <div className={`h-full ${user.progressColor}`} style={{ width: user.progress }}></div>
                            </div>
                            <span className={`text-xs font-semibold ${user.isNearLimit ? "text-[#ba1a1a]" : "text-[#000000]"}`}>
                              {user.storageUsed} / {user.storageTotal} GB
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${user.statusStyle}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-[#44474d]">{user.lastLogin}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-[#75777e] hover:text-[#0051d5]">
                            <span className="material-symbols-outlined">more_vert</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-[#f9f9ff] flex justify-center">
                <button className="text-[#0051d5] text-sm font-semibold hover:underline">
                  View all 28 mailboxes
                </button>
              </div>
            </div>
          </section>

          {/* Domain & DNS Management Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            <div className="bg-white rounded-xl border border-[#c5c6ce]/30 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] p-6">
              <h4 className="text-lg font-bold text-[#000000] mb-4">Email Domains</h4>
              <div className="space-y-4">
                {domainsData.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-4 rounded-xl border ${
                      item.actionRequired
                        ? "bg-[#ba1a1a]/5 border-[#ba1a1a]/20"
                        : "bg-[#f9f9ff] border-[#c5c6ce]/30"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`material-symbols-outlined ${
                          item.actionRequired ? "text-[#ba1a1a]" : "text-[#0051d5]"
                        }`}
                      >
                        {item.actionRequired ? "report" : "verified"}
                      </span>
                      <div>
                        <p className="font-semibold text-[#000000] text-sm">{item.domain}</p>
                        <p className={`text-xs ${item.actionRequired ? "text-[#ba1a1a]" : "text-[#44474d]"}`}>
                          {item.status}
                        </p>
                      </div>
                    </div>
                    {item.actionRequired ? (
                      <button className="px-4 py-1 bg-[#ba1a1a] text-white rounded-lg text-xs font-bold">
                        Fix Now
                      </button>
                    ) : (
                      <span className="material-symbols-outlined text-[#c5c6ce]">chevron_right</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>


          {/* DNS Health Card */}
      <section className="bg-white rounded-xl border border-[#c5c6ce]/30 shadow-sm p-6 flex flex-col max-w-md">
        <h4 className="text-lg font-bold text-[#000000] mb-4">Email DNS Health</h4>
        <div className="flex-1 flex flex-col justify-center items-center py-4 text-center">
          <div className="relative w-32 h-32 flex items-center justify-center mb-4">
            <svg className="w-full h-full -rotate-90">
              <circle
                className="text-[#e9edff]"
                cx="64"
                cy="64"
                fill="transparent"
                r="58"
                stroke="currentColor"
                strokeWidth="8"
              />
              <circle
                className="text-[#0051d5]"
                cx="64"
                cy="64"
                fill="transparent"
                r="58"
                stroke="currentColor"
                strokeDasharray="364.4"
                strokeDashoffset="43.7"
                strokeWidth="8"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-[#000000]">88</span>
              <span className="text-xs text-[#75777e]">SCORE</span>
            </div>
          </div>

          <div className="p-4 bg-[#f9f9ff] rounded-xl w-full">
            <div className="flex gap-4 text-left">
              <span className="material-symbols-outlined text-[#0051d5]">lightbulb</span>
              <div>
                <p className="text-sm font-semibold text-[#000000]">DNS Recommendation</p>
                <p className="text-xs text-[#44474d]">
                  Add a DMARC policy for 'rsdigitalmail.in' to improve email deliverability and security scores.
                </p>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-[#0051d5] text-white rounded-lg text-sm font-semibold hover:bg-[#0051d5]/90 transition-colors">
              Fix DNS Issue
            </button>
          </div>
        </div>
      </section>

      {/* Platform Comparison Section */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-[#000000] mb-2">
            Choose Your Business Email Platform
          </h2>
          <p className="text-[#44474d] text-sm max-w-xl mx-auto">
            Compare leading enterprise email suites and deploy in minutes directly from your dashboard.
          </p>

          <div className="mt-6 inline-flex items-center bg-[#e9edff] p-1 rounded-full border border-[#c5c6ce]">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                billingCycle === "monthly"
                  ? "bg-white text-[#000000] shadow-sm font-bold"
                  : "text-[#44474d] hover:text-[#000000]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                billingCycle === "yearly"
                  ? "bg-white text-[#000000] shadow-sm font-bold"
                  : "text-[#44474d] hover:text-[#000000]"
              }`}
            >
              Yearly{" "}
              <span className="text-[10px] bg-[#0051d5]/10 text-[#0051d5] px-1.5 py-0.5 rounded font-bold ml-1">
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {comparisonPlans.map((plan) => (
            <div key={plan.id} className={plan.cardStyle}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0051d5] text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                  Popular Choice
                </div>
              )}
              <div className="mb-6">
                <p
                  className={`text-xs font-bold uppercase tracking-widest mb-2 ${
                    plan.id === "cloudcore-enterprise" ? "text-[#8ce7ff]" : "text-[#0051d5]"
                  }`}
                >
                  {plan.provider}
                </p>
                <h4
                  className={`text-lg font-bold ${
                    plan.id === "cloudcore-enterprise" ? "text-white" : "text-[#000000]"
                  }`}
                >
                  {plan.name}
                </h4>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={`text-2xl font-bold ${
                      plan.id === "cloudcore-enterprise" ? "text-white" : "text-[#000000]"
                    }`}
                  >
                    ₹{plan.price}
                  </span>
                  <span
                    className={`text-xs ${
                      plan.id === "cloudcore-enterprise" ? "text-white/70" : "text-[#75777e]"
                    }`}
                  >
                    {plan.unit}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-2 text-xs ${
                      plan.id === "cloudcore-enterprise" ? "text-white/80" : "text-[#44474d]"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        plan.id === "cloudcore-enterprise" ? "text-[#8ce7ff]" : "text-[#0051d5]"
                      }`}
                    >
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-2.5 text-xs ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Analytics & Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Email Security Score */}
        <div className="bg-white p-6 rounded-xl border border-[#c5c6ce]/30 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-bold text-[#000000]">Email Security</h4>
            <span className="px-3 py-1 bg-[#0051d5]/10 text-[#0051d5] font-bold text-xs rounded-full">
              Score: 91/100
            </span>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#f9f9ff] flex items-center justify-center text-[#0051d5] border border-[#c5c6ce]/20">
                <span className="material-symbols-outlined">shield</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Spam Filtering</span>
                  <span className="text-[#0051d5]">Optimal</span>
                </div>
                <div className="w-full h-1.5 bg-[#e9edff] rounded-full">
                  <div className="h-full w-[95%] bg-[#0051d5] rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#f9f9ff] flex items-center justify-center text-[#0051d5] border border-[#c5c6ce]/20">
                <span className="material-symbols-outlined">security</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Identity Protection</span>
                  <span className="text-[#0051d5]">High</span>
                </div>
                <div className="w-full h-1.5 bg-[#e9edff] rounded-full">
                  <div className="h-full w-[88%] bg-[#0051d5] rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#f9f9ff] border border-[#c5c6ce]/30 rounded-xl">
              <p className="text-xs text-[#44474d] italic">
                "All your corporate mail domains currently have MFA enforced, protecting against 99% of bulk automated attacks."
              </p>
            </div>
          </div>
        </div>

        {/* Usage Analytics Chart */}
        <div className="bg-white p-6 rounded-xl border border-[#c5c6ce]/30 shadow-sm">
          <h4 className="text-lg font-bold text-[#000000] mb-4">Usage Analytics</h4>
          <div className="h-48 flex items-end gap-2 px-4 py-4 border-b border-l border-[#c5c6ce]/30 mb-4">
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[40%]">
              <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-[#000000] text-white text-[10px] px-2 py-1 rounded">
                1.2k
              </div>
            </div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[65%]"></div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[85%]"></div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[55%]"></div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[70%]"></div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[95%]"></div>
            <div className="flex-1 bg-[#dbe2f9] rounded-t hover:bg-[#0051d5] transition-all cursor-pointer relative group h-[80%]"></div>
          </div>

          <div className="flex justify-between text-[11px] font-bold text-[#44474d]">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>

          <div className="mt-6 flex justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#0051d5] rounded-sm"></span>
              <span className="text-xs text-[#44474d]">Sent</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#dbe2f9] rounded-sm"></span>
              <span className="text-xs text-[#44474d]">Received</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#ba1a1a] rounded-sm"></span>
              <span className="text-xs text-[#44474d]">Spam Blocked</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-white p-6 rounded-xl border border-[#c5c6ce]/30 shadow-sm overflow-hidden">
          <h4 className="text-lg font-bold text-[#000000] mb-4">Recent Activity</h4>
          <div className="space-y-6 relative before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#c5c6ce]/30">
            {recentActivities.map((act) => (
              <div key={act.id} className="relative pl-8">
                <div
                  className={`absolute left-0 top-1 w-6 h-6 rounded-full border flex items-center justify-center ${act.iconStyle}`}
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {act.icon}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#000000]">{act.title}</p>
                <p className="text-xs text-[#44474d]">{act.description}</p>
                <span className="text-[10px] text-[#75777e] font-bold uppercase mt-1 block">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 text-[#0051d5] text-xs font-semibold hover:bg-[#0051d5]/5 rounded-lg transition-colors">
            See Detailed Logs
          </button>
        </div>
      </div>

      {/* Migration CTA & Billing Summary Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0051d5] rounded-2xl p-6 flex items-center gap-6 overflow-hidden relative text-white">
          <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h4 className="text-xl font-bold mb-2">Need to Migrate?</h4>
            <p className="text-white/80 text-sm mb-6">
              Moving from another provider? Our experts handle the full migration of emails, contacts, and calendars with zero downtime.
            </p>
            <button className="px-6 py-2.5 bg-white text-[#0051d5] font-bold rounded-xl shadow-md hover:bg-[#f9f9ff] transition-transform active:scale-95 text-xs">
              Talk to a Migration Expert
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#c5c6ce]/30 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h4 className="text-lg font-bold text-[#000000] mb-2">Billing Summary</h4>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[#44474d]">Monthly Recurring</span>
              <span className="font-bold">₹10,450.00</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[#44474d]">Pending Invoices</span>
              <span className="font-bold text-[#ba1a1a]">1 Unpaid</span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[#c5c6ce]/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#75777e]">help</span>
              <span className="text-sm text-[#44474d]">Still have questions?</span>
            </div>
            <a href="#" className="text-[#0051d5] font-bold text-xs hover:underline">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    

        </div>
      </main>
    </div>
  );
}