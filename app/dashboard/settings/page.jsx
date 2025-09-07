"use client";
import Button from "@/app/components/Button";
import React, { useMemo, useState } from "react";

const tabs = [
    { key: "general", label: "General" },
    { key: "profile", label: "Profile" },
    { key: "security", label: "Security" },
    { key: "notifications", label: "Notifications" },
    { key: "appearance", label: "Appearance" },
    { key: "billing", label: "Billing" },
    { key: "integrations", label: "Integrations" },
    { key: "advanced", label: "Advanced" }
];

function Toggle({ checked, onChange, sr }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition ${checked ? "bg-indigo-600" : "bg-gray-300"}`}
        >
            <span className="sr-only">{sr}</span>
            <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition ${checked ? "translate-x-5" : "translate-x-0"}`}
            />
        </button>
    );
}

export default function Page() {
    const [active, setActive] = useState("general");
    const [saving, setSaving] = useState(false);
    const [savedAt, setSavedAt] = useState(null);

    const [general, setGeneral] = useState({
        company: "MyBrand Ltd.",
        website: "https://example.com",
        timezone: "Asia/Dhaka",
        language: "en",
        currency: "USD"
    });

    const [profile, setProfile] = useState({
        name: "Webefo",
        username: "webefo",
        email: "hello@example.com",
        phone: "+8801XXXXXXXXX",
        bio: "Building beautiful web experiences."
    });

    const [security, setSecurity] = useState({
        twofa: false,
        loginAlerts: true,
        sessionLength: "30",
        newPassword: "",
        confirmPassword: ""
    });

    const [notif, setNotif] = useState({
        productUpdates: true,
        weeklyReport: true,
        marketing: false,
        comments: true,
        mentions: true,
        outages: true
    });

    const [appearance, setAppearance] = useState({
        theme: "system",
        density: "comfortable",
        sidebar: true,
        animations: true
    });

    const [billing, setBilling] = useState({
        plan: "pro",
        cardName: "Webefo",
        cardLast4: "4242",
        address: "Road 12, Sector 4, Dhaka",
        vat: ""
    });

    const [integrations, setIntegrations] = useState({
        github: true,
        slack: true,
        googleAnalytics: false,
        stripe: false,
        webhooks: true,
        apiKey: "sk_live_xxxxxx"
    });

    const [advanced, setAdvanced] = useState({
        dataExport: "json",
        errorReporting: true,
        betaFeatures: false,
        dangerAck: false
    });

    const onSave = () => {
        setSaving(true);
        setTimeout(() => {
            setSaving(false);
            setSavedAt(new Date());
        }, 800);
    };

    const LastSaved = useMemo(
        () =>
            savedAt
                ? `Saved ${savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                : "Not saved yet",
        [savedAt]
    );

    return (
        <main className="min-h-screen bg-gray-50">
            <header className="border-b bg-white">
                <div className="mx-auto max-w-7xl px-6 py-6">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
                            <p className="text-sm text-gray-500">Manage account, security, notifications, and more</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-500">{LastSaved}</span>
                            <button onClick={onSave} disabled={saving} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60">
                                {saving ? "Saving..." : "Save changes"}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <section className="mx-auto max-w-7xl px-6 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <aside className="lg:col-span-3">
                        <nav className="sticky top-4 space-y-1 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-gray-100">
                            {tabs.map(t => (
                                <button
                                    key={t.key}
                                    onClick={() => setActive(t.key)}
                                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${active === t.key ? "bg-indigo-50 text-indigo-700" : "text-gray-700 hover:bg-gray-50"}`}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </nav>
                    </aside>

                    <div className="space-y-8 lg:col-span-9">
                        {active === "general" && (
                            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <h2 className="text-lg font-semibold text-gray-900">General</h2>
                                <p className="text-sm text-gray-500">Basic workspace information</p>
                                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">Company</label>
                                        <input value={general.company} onChange={e => setGeneral({ ...general, company: e.target.value })} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">Website</label>
                                        <input value={general.website} onChange={e => setGeneral({ ...general, website: e.target.value })} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">Timezone</label>
                                        <select value={general.timezone} onChange={e => setGeneral({ ...general, timezone: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2">
                                            <option value="Asia/Dhaka">Asia/Dhaka (GMT+6)</option>
                                            <option value="Asia/Kolkata">Asia/Kolkata (GMT+5:30)</option>
                                            <option value="UTC">UTC</option>
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Language</label>
                                            <select value={general.language} onChange={e => setGeneral({ ...general, language: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2">
                                                <option value="en">English</option>
                                                <option value="bn">Bangla</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Currency</label>
                                            <select value={general.currency} onChange={e => setGeneral({ ...general, currency: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2">
                                                <option value="USD">USD</option>
                                                <option value="BDT">BDT</option>
                                                <option value="EUR">EUR</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "profile" && (
                            <div className="space-y-6">
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
                                    <p className="text-sm text-gray-500">Personal details visible to your team</p>
                                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Full name</label>
                                            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
                                            <input value={profile.username} onChange={e => setProfile({ ...profile, username: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                                            <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
                                            <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Bio</label>
                                            <textarea rows={4} value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h3 className="text-base font-semibold text-gray-900">Avatar</h3>
                                    <div className="mt-4 flex items-center gap-4">
                                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">W</span>
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200">
                                            <input type="file" className="hidden" />
                                            <span>Upload new</span>
                                        </label>
                                        <button className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Remove</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "security" && (
                            <div className="space-y-6">
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h2 className="text-lg font-semibold text-gray-900">Security</h2>
                                    <p className="text-sm text-gray-500">Protect your account</p>
                                    <div className="mt-6 space-y-5">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Two-factor authentication</p>
                                                <p className="text-xs text-gray-500">Adds an extra layer of security at sign-in</p>
                                            </div>
                                            <Toggle checked={security.twofa} onChange={v => setSecurity({ ...security, twofa: v })} sr="Toggle 2FA" />
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Login alerts</p>
                                                <p className="text-xs text-gray-500">Email on new device logins</p>
                                            </div>
                                            <Toggle checked={security.loginAlerts} onChange={v => setSecurity({ ...security, loginAlerts: v })} sr="Toggle login alerts" />
                                        </div>
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                            <div className="sm:col-span-1">
                                                <label className="mb-1 block text-sm font-medium text-gray-700">Session length (mins)</label>
                                                <input value={security.sessionLength} onChange={e => setSecurity({ ...security, sessionLength: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium text-gray-700">New password</label>
                                                <input type="password" value={security.newPassword} onChange={e => setSecurity({ ...security, newPassword: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium text-gray-700">Confirm password</label>
                                                <input type="password" value={security.confirmPassword} onChange={e => setSecurity({ ...security, confirmPassword: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "notifications" && (
                            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                                <p className="text-sm text-gray-500">Choose what you want to hear about</p>
                                <div className="mt-6 space-y-5">
                                    {[
                                        ["Product updates", "productUpdates"],
                                        ["Weekly report", "weeklyReport"],
                                        ["Marketing emails", "marketing"],
                                        ["Comments", "comments"],
                                        ["Mentions", "mentions"],
                                        ["Service outages", "outages"]
                                    ].map(([label, key]) => (
                                        <div key={key} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-900">{label}</span>
                                            <Toggle checked={notif[key]} onChange={v => setNotif({ ...notif, [key]: v })} sr={label} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {active === "appearance" && (
                            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
                                <p className="text-sm text-gray-500">Personalize your UI</p>
                                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">Theme</label>
                                        <div className="flex items-center gap-3">
                                            {["system", "light", "dark"].map(v => (
                                                <button key={v} onClick={() => setAppearance({ ...appearance, theme: v })} className={`rounded-lg px-4 py-2 text-sm ring-1 ${appearance.theme === v ? "bg-indigo-50 text-indigo-700 ring-indigo-200" : "bg-white text-gray-700 ring-gray-200 hover:bg-gray-50"}`}>
                                                    {v.charAt(0).toUpperCase() + v.slice(1)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">Density</label>
                                        <select value={appearance.density} onChange={e => setAppearance({ ...appearance, density: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2">
                                            <option value="compact">Compact</option>
                                            <option value="comfortable">Comfortable</option>
                                            <option value="spacious">Spacious</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center justify-between sm:col-span-2">
                                        <span className="text-sm text-gray-900">Show sidebar</span>
                                        <Toggle checked={appearance.sidebar} onChange={v => setAppearance({ ...appearance, sidebar: v })} sr="Show sidebar" />
                                    </div>
                                    <div className="flex items-center justify-between sm:col-span-2">
                                        <span className="text-sm text-gray-900">Enable animations</span>
                                        <Toggle checked={appearance.animations} onChange={v => setAppearance({ ...appearance, animations: v })} sr="Enable animations" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "billing" && (
                            <div className="space-y-6">
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h2 className="text-lg font-semibold text-gray-900">Plan</h2>
                                    <p className="text-sm text-gray-500">Manage your subscription</p>
                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                                        {[
                                            { key: "free", name: "Free", desc: "Basic usage", price: "$0" },
                                            { key: "pro", name: "Pro", desc: "For teams", price: "$29" },
                                            { key: "business", name: "Business", desc: "Scale up", price: "$79" }
                                        ].map(p => (
                                            <button key={p.key} onClick={() => setBilling({ ...billing, plan: p.key })} className={`rounded-2xl border p-4 text-left transition ${billing.plan === p.key ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:bg-gray-50"}`}>
                                                <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                                                <p className="text-xs text-gray-500">{p.desc}</p>
                                                <p className="mt-2 text-lg font-semibold text-gray-900">{p.price}/mo</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h3 className="text-base font-semibold text-gray-900">Payment method</h3>
                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Name on card</label>
                                            <input value={billing.cardName} onChange={e => setBilling({ ...billing, cardName: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Last 4 digits</label>
                                            <input value={billing.cardLast4} onChange={e => setBilling({ ...billing, cardLast4: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Billing address</label>
                                            <input value={billing.address} onChange={e => setBilling({ ...billing, address: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="mb-1 block text-sm font-medium text-gray-700">VAT or Tax ID</label>
                                            <input value={billing.vat} onChange={e => setBilling({ ...billing, vat: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "integrations" && (
                            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <h2 className="text-lg font-semibold text-gray-900">Integrations</h2
                                >
                                <p className="text-sm text-gray-500">Connect your favorite tools</p>
                                <div className="mt-6 space-y-5">
                                    {[
                                        ["GitHub", "github"],
                                        ["Slack", "slack"],
                                        ["Google Analytics", "googleAnalytics"],
                                        ["Stripe", "stripe"],
                                        ["Webhooks", "webhooks"]
                                    ].map(([label, key]) => (
                                        <div key={key} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-900">{label}</span>
                                            <Toggle checked={integrations[key]} onChange={v => setIntegrations({ ...integrations, [key]: v })} sr={label} />
                                        </div>
                                    ))}
                                    <div className="pt-2">
                                        <label className="mb-1 block text-sm font-medium text-gray-700">API key</label>
                                        <div className="flex gap-2">
                                            <input value={integrations.apiKey} onChange={e => setIntegrations({ ...integrations, apiKey: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2" />
                                            <button onClick={() => navigator.clipboard.writeText(integrations.apiKey)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">Copy</button>
                                            <button onClick={() => setIntegrations({ ...integrations, apiKey: "sk_live_" + Math.random().toString(36).slice(2, 10) })} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700">Regenerate</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {active === "advanced" && (
                            <div className="space-y-6">
                                <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                    <h2 className="text-lg font-semibold text-gray-900">Advanced</h2>
                                    <p className="text-sm text-gray-500">Power features for admins</p>
                                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-sm font-medium text-gray-700">Data export format</label>
                                            <select value={advanced.dataExport} onChange={e => setAdvanced({ ...advanced, dataExport: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-indigo-500 focus:ring-2">
                                                <option value="json">JSON</option>
                                                <option value="csv">CSV</option>
                                                <option value="parquet">Parquet</option>
                                            </select>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-900">Error reporting</span>
                                            <Toggle checked={advanced.errorReporting} onChange={v => setAdvanced({ ...advanced, errorReporting: v })} sr="Error reporting" />
                                        </div>
                                        <div className="flex items-center justify-between sm:col-span-2">
                                            <span className="text-sm text-gray-900">Enable beta features</span>
                                            <Toggle checked={advanced.betaFeatures} onChange={v => setAdvanced({ ...advanced, betaFeatures: v })} sr="Beta features" />
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                                    <h3 className="text-base font-semibold text-red-700">Danger zone</h3>
                                    <p className="mt-1 text-sm text-red-600">Deleting the workspace is irreversible</p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <label className="flex items-center gap-2 text-sm text-red-700">
                                            <input type="checkbox" checked={advanced.dangerAck} onChange={e => setAdvanced({ ...advanced, dangerAck: e.target.checked })} className="h-4 w-4 rounded border-red-300 text-red-600 focus:ring-red-500" />
                                            I understand the consequences
                                        </label>
                                        <button disabled={!advanced.dangerAck} onClick={() => alert("Workspace scheduled for deletion")} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Delete workspace</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <div className="sticky bottom-4 z-10 mx-auto max-w-7xl px-6">
                <div className="rounded-2xl bg-white/80 p-3 shadow-lg backdrop-blur">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{LastSaved}</span>
                        <div className="flex items-center gap-3">
                            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="rounded-lg border border-gray-300 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Back to top</button>
                            <button onClick={onSave} disabled={saving} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60">
                                {saving ? "Saving..." : "Save changes"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ width: "200px" }} className="my-10 flex jutify-center align-center cursor-pointer">
                <Button className="group">
                    Go to Analytic page
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5">
                        <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Button>
            </div>
        </main>
    );
}
