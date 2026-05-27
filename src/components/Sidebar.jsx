const sections = [
	{
		title: "Today",
		value: "12",
		tone: "from-cyan-400/20 to-cyan-500/5",
	},
	{
		title: "Pinned",
		value: "04",
		tone: "from-amber-400/20 to-amber-500/5",
	},
	{
		title: "Restored",
		value: "31",
		tone: "from-violet-400/20 to-violet-500/5",
	},
];

const links = ["Overview", "Recents", "Collections", "Timeline"];

function Sidebar() {
	return (
		<aside className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl">
			<div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
				<p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
					Navigation
				</p>
				<div className="mt-4 space-y-2">
					{links.map((item, index) => (
						<div
							key={item}
							className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
								index === 0
									? "border-cyan-400/25 bg-cyan-400/10 text-cyan-100"
									: "border-white/5 bg-white/5 text-slate-300 hover:border-white/10 hover:bg-white/8"
							}`}
						>
							<span>{item}</span>
							<span className="text-xs uppercase tracking-[0.22em] text-slate-500">
								{index === 0 ? "active" : "open"}
							</span>
						</div>
					))}
				</div>
			</div>

			<div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
				{sections.map((section) => (
					<div
						key={section.title}
						className={`rounded-3xl border border-white/10 bg-gradient-to-br ${section.tone} p-4`}
					>
						<div className="text-xs uppercase tracking-[0.2em] text-slate-400">
							{section.title}
						</div>
						<div className="mt-2 text-2xl font-semibold text-white">{section.value}</div>
					</div>
				))}
			</div>
		</aside>
	);
}

export default Sidebar;
