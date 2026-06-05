import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search, Moon, Sun, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MENU = [
	{ label: 'Home', to: '/' },
	{ label: 'About', to: '/about' },
	{ label: 'Services', to: '/services', mega: 'services' },
	{ label: 'Departments', to: '/departments', mega: 'departments' },
	{ label: 'Doctors', to: '/doctors' },
	{ label: 'Solutions', to: '/solutions', mega: 'solutions' },
	{ label: 'Pricing', to: '/pricing' },
	{ label: 'Blogs', to: '/blogs' },
	{ label: 'Contact', to: '/contact' },
];

const SERVICES = [
	{ id: 'hospital', title: 'Hospital Management', desc: 'EHR, scheduling, resources', icon: '🏥' },
	{ id: 'appointment', title: 'Appointment System', desc: 'Smart scheduling & reminders', icon: '📅' },
	{ id: 'pharmacy', title: 'Pharmacy', desc: 'Inventory & dispensing', icon: '💊' },
	{ id: 'lab', title: 'Laboratory', desc: 'Auto reporting & workflows', icon: '🧪' },
	{ id: 'billing', title: 'Billing', desc: 'Claims & payments', icon: '💳' },
	{ id: 'icu', title: 'ICU Monitoring', desc: 'Realtime vitals & alerts', icon: '🫀' },
	{ id: 'ai', title: 'AI Healthcare', desc: 'Predictive analytics & triage', icon: '🤖' },
];

const DEPARTMENTS = ['Cardiology','Neurology','Orthopedics','Pediatrics','Oncology','Radiology','ICU','Emergency'];

const SOLUTIONS = [
	{ title: 'Multi‑Hospital SaaS', desc: 'Centralized multi-site ops', icon: '🏢' },
	{ title: 'AI Analytics', desc: 'Predictive insights', icon: '📊' },
	{ title: 'Telemedicine', desc: 'Secure virtual care', icon: '📞' },
	{ title: 'Healthcare ERP', desc: 'Enterprise workflows', icon: '⚙️' },
	{ title: 'Cloud Infra', desc: 'Compliant hosting', icon: '☁️' },
];

export default function Navbar() {
	const [mobileOpen, setMobileOpen] = useState(false);
	const [megaOpen, setMegaOpen] = useState(null);
	const [searchOpen, setSearchOpen] = useState(false);
	const [dark, setDark] = useState(false);
	const location = useLocation();

	useEffect(() => {
		setMegaOpen(null);
		setMobileOpen(false);
	}, [location.pathname]);

	useEffect(() => {
		document.body.dataset.theme = dark ? 'dark' : 'light';
	}, [dark]);

	return (
		<header className="navbar" style={{ position: 'fixed', left:0, right:0, zIndex:130, top: 48 }}>
			<div className="nav-inner">
				<div className="nav-left">
					<Link to="/" className="brand">
						<div className="logo">M</div>
						<div className="brand-text">MedCore</div>
						<div className="logo-badge">AI</div>
					</Link>
				</div>

				<nav className="nav-desktop">
					<div className="nav-center">
						{MENU.map(item => (
							<div key={item.label} className="nav-item" onMouseEnter={() => item.mega && setMegaOpen(item.mega)} onMouseLeave={() => item.mega && setMegaOpen(null)}>
								<NavLink to={item.to} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
									{item.label} {item.mega ? <ChevronDown size={14} style={{ marginLeft: 6 }} /> : null}
								</NavLink>

								{item.mega === 'services' && (
									<AnimatePresence>
										{megaOpen === 'services' && (
											<motion.div className="mega-menu" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:8 }} transition={{ duration:0.18 }}>
												<div className="mega-grid">
													{SERVICES.map(s => (
														<div key={s.id} className="mega-col">
															<div className="mega-item">
																<div className="mega-icon">{s.icon}</div>
																<div>
																	<div className="mega-title">{s.title}</div>
																	<div className="mega-desc">{s.desc}</div>
																</div>
															</div>
														</div>
													))}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								)}

								{item.mega === 'departments' && (
									<AnimatePresence>
										{megaOpen === 'departments' && (
											<motion.div className="mega-menu" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:8 }} transition={{ duration:0.18 }}>
												<div className="mega-grid cols-2">
													{DEPARTMENTS.map(d => (
														<div key={d} className="mega-dept card-sm">{d}</div>
													))}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								)}

								{item.mega === 'solutions' && (
									<AnimatePresence>
										{megaOpen === 'solutions' && (
											<motion.div className="mega-menu" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:8 }} transition={{ duration:0.18 }}>
												<div className="mega-grid">
													{SOLUTIONS.map(s => (
														<div key={s.title} className="mega-col">
															<div className="mega-item">
																<div className="mega-icon">{s.icon}</div>
																<div>
																	<div className="mega-title">{s.title}</div>
																	<div className="mega-desc">{s.desc}</div>
																</div>
															</div>
														</div>
													))}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								)}
							</div>
						))}
					</div>

					<div className="nav-actions">
						<button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search"><Search /></button>
						<button className="icon-btn" onClick={() => setDark(d => !d)} aria-label="Toggle theme">{dark ? <Sun /> : <Moon />}</button>
						<Link to="/login" className="btn btn-ghost">Login</Link>
						<Link to="/apply" className="btn btn-outline">Hospital Apply</Link>
						<Link to="/apply" className="btn btn-primary nav-cta">Get Started</Link>
					</div>
				</nav>

				<button aria-label="Open mobile" className="mobile-menu-btn" onClick={() => setMobileOpen(v => !v)}>
					{mobileOpen ? <X /> : <Menu />}
				</button>
			</div>

			<AnimatePresence>
				{mobileOpen && (
					<motion.aside className="mobile-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 120 }}>
						<div className="mobile-inner">
							<div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
								<Link to="/" className="brand"><div className="logo">M</div><div className="brand-text">MedCore</div></Link>
								<button onClick={() => setMobileOpen(false)}><X /></button>
							</div>
							<div style={{ marginTop:18, display:'flex', flexDirection:'column', gap:8 }}>
								{MENU.map(m => (
									<Link key={m.label} to={m.to} onClick={() => setMobileOpen(false)} className="mobile-link">{m.label}</Link>
								))}
							</div>
							<div style={{ marginTop:18, display:'flex', gap:8 }}>
								<Link to="/login" className="btn btn-ghost">Login</Link>
								<Link to="/apply" className="btn btn-primary">Apply</Link>
							</div>
							<div style={{ marginTop:12 }}>
								<label style={{ display:'flex', gap:10, alignItems:'center' }}><input type="checkbox" onChange={(e)=>setDark(e.target.checked)} /> Dark mode</label>
							</div>
						</div>
					</motion.aside>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{searchOpen && (
					<motion.div className="search-modal" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
						<div className="search-card card">
							<div style={{ display:'flex', gap:8, alignItems:'center' }}>
								<Search />
								<input autoFocus placeholder="Search pages, features, hospitals..." className="form-input" />
								<button className="btn btn-ghost" onClick={() => setSearchOpen(false)}>Close</button>
							</div>
							<div style={{ marginTop:12 }} className="text-muted">Recent: Dashboard, ICU, Billing</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

		</header>
	);
}

