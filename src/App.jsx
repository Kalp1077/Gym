import { useEffect, useState } from "react";
import { Menu, X, Dumbbell, ArrowUpRight, Check, Phone, Mail, MapPin } from "lucide-react";

const programs = [
	{
		number: "01",
		title: "Strength Training",
		text: "Build power, improve form, and get stronger with guided weight training.",
		image: "photo-1583454110551-21f2fa2afe61",
	},
	{
		number: "02",
		title: "Personal Training",
		text: "One-to-one coaching and a workout plan designed around your goals.",
		image: "photo-1534438327276-14e5300c3a48",
	},
	{
		number: "03",
		title: "Cardio & Conditioning",
		text: "Improve stamina and endurance with energetic, full-body sessions.",
		image: "photo-1534258936925-c58bed479fcb",
	},
];

const plans = [
	{
		name: "STARTER",
		price: "999",
		duration: "1 month",
		features: [
			"Gym floor access",
			"Basic workout guidance",
			"Locker access",
		],
	},
	{
		name: "PRO",
		price: "2,499",
		duration: "3 months",
		featured: true,
		features: [
			"Everything in Starter",
			"Personal fitness assessment",
			"Diet guidance",
			"Group workout sessions",
		],
	},
	{
		name: "ELITE",
		price: "7,999",
		duration: "12 months",
		features: [
			"Everything in Pro",
			"Priority trainer support",
			"Monthly progress review",
			"Guest pass",
		],
	},
];

export default function App() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [form, setForm] = useState({
		name: "",
		email: "",
		goal: "Build muscle",
	});
	const [submitted, setSubmitted] = useState(false);
	const [showIntro, setShowIntro] = useState(true);
	const closeMenu = () => setMenuOpen(false);

	useEffect(() => {
		const timer = window.setTimeout(() => setShowIntro(false), 3600);
		return () => window.clearTimeout(timer);
	}, []);

	function handleSubmit(event) {
		event.preventDefault();
		setSubmitted(true);
		setForm({ name: "", email: "", goal: "Build muscle" });
	}

	return (
		<div className="site-shell">
			{showIntro && (
				<div className="intro-screen" role="status">
					<Dumbbell className="intro-dumbbell" size={58} aria-hidden="true" />
					<p>READY. SET. BUILD.</p>
					<div className="intro-progress">
						<span />
					</div>
				</div>
			)}
			<header className="header">
				<a className="brand" href="#home" onClick={closeMenu}>
					<span className="brand-mark">
						<Dumbbell size={22} />
					</span>
					<span>
						PRO<span className="red">BUILDER</span>
					</span>
				</a>
				<button
					type="button"
					className="menu-toggle"
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle navigation"
					aria-expanded={menuOpen}
					aria-controls="primary-navigation"
				>
					{menuOpen ? <X /> : <Menu />}
				</button>
				<nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"}>
					{["Home", "About", "Programs", "Membership", "Contact"].map((item) => (
						<a
							key={item}
							href={`#${item.toLowerCase()}`}
							onClick={closeMenu}
						>
							{item}
						</a>
					))}
					<a
						className="nav-cta"
						href="#membership"
						onClick={closeMenu}
					>
						Join now <ArrowUpRight size={16} />
					</a>
				</nav>
			</header>

			<main>
				<section className="hero" id="home">
					<div className="hero-overlay"></div>
					<div className="hero-content">
						<p className="eyebrow">
							<span></span> YOUR FITNESS. YOUR RULES.
						</p>
						<h1>
							BUILD YOUR
							<br />
							<span>BEST</span> VERSION.
						</h1>
						<p className="hero-copy">
							No shortcuts. No excuses. Just expert coaching, focused training, and
							a stronger you.
						</p>
						<div className="hero-actions">
							<a className="btn btn-red" href="#membership">
								Explore memberships{" "}
								<ArrowUpRight size={18} />
							</a>
							<a className="text-link" href="#programs">
								Explore programs <span>↗</span>
							</a>
						</div>
						<div className="hero-stats">
							<div>
								<strong>01</strong>
								<span>TRAIN WITH PURPOSE</span>
							</div>
							<div>
								<strong>100%</strong>
								<span>COMMITMENT</span>
							</div>
							<div>
								<strong>YOU</strong>
								<span>COME FIRST</span>
							</div>
						</div>
					</div>
					<div className="hero-side-text">
						STRENGTH • DISCIPLINE • PROGRESS
					</div>
				</section>

				<section className="intro section" id="about">
					<div className="section-kicker">01 / ABOUT PRO BUILDER</div>
					<div className="intro-grid">
						<h2>
							MORE THAN A
							<br />
							GYM. IT'S A <span className="red">MINDSET.</span>
						</h2>
						<div className="intro-text">
							<p>
								PRO BUILDER is a place to challenge limits, build healthy habits,
								and become stronger every day. Whether you're just starting out or
								chasing a new personal best, your journey starts here.
							</p>
							<a
								className="under-link"
								href="#contact"
							>
								Start your journey{" "}
								<ArrowUpRight size={16} />
							</a>
						</div>
					</div>
					<div className="feature-strip">
						<div>
							<strong>01</strong>
							<span>Modern equipment</span>
						</div>
						<div>
							<strong>02</strong>
							<span>Supportive community</span>
						</div>
						<div>
							<strong>03</strong>
							<span>Goal-focused training</span>
						</div>
						<div>
							<strong>04</strong>
							<span>Positive energy</span>
						</div>
					</div>
				</section>

				<section className="programs section" id="programs">
					<div className="section-top">
						<div>
							<div className="section-kicker">02 / WHAT WE DO</div>
							<h2>
								FIND YOUR <span className="red">POWER.</span>
							</h2>
						</div>
						<p>Choose your focus. We'll help you put in the work.</p>
					</div>
					<div className="program-grid">
						{programs.map((program) => (
							<article
								className="program-card"
								key={program.number}
							>
								<div
									className="program-image"
									style={{
										backgroundImage: `url(https://images.unsplash.com/${program.image}?auto=format&fit=crop&w=900&q=85)`,
									}}
								>
									<span>{program.number}</span>
								</div>
								<div className="program-info">
									<h3>{program.title}</h3>
									<p>{program.text}</p>
									<a
										href="#contact"
										aria-label={`Ask about ${program.title}`}
									>
										<ArrowUpRight />
									</a>
								</div>
							</article>
						))}
					</div>
				</section>

				<section className="quote-band">
					<p>
						“THE ONLY BAD WORKOUT
						<br />
						IS THE ONE THAT <span>NEVER HAPPENED.</span>”
					</p>
					<span>SHOW UP. PUT IN THE WORK.</span>
				</section>

				<section className="membership section" id="membership">
					<div className="section-top">
						<div>
							<div className="section-kicker">03 / MEMBERSHIP</div>
							<h2>
								INVEST IN <span className="red">YOURSELF.</span>
							</h2>
						</div>
						<p>
							Simple plans. Serious progress. Pick the membership that works for
							you.
						</p>
					</div>
					<div className="plans-grid">
						{plans.map((plan) => (
							<article
								className={
									plan.featured ? "plan-card featured" : "plan-card"
								}
								key={plan.name}
							>
								{plan.featured && (
									<div className="popular">MOST POPULAR</div>
								)}
								<p className="plan-name">{plan.name}</p>
								<div className="price">
									<span>₹</span>
									{plan.price}
								</div>
								<p className="duration">/ {plan.duration}</p>
								<div className="plan-line"></div>
								<ul>
									{plan.features.map((feature) => (
										<li key={feature}>
											<Check size={16} />
											{feature}
										</li>
									))}
								</ul>
								<a
									className={
										plan.featured
											? "btn btn-red plan-btn"
											: "btn btn-outline plan-btn"
									}
									href="#contact"
								>
									Choose plan{" "}
									<ArrowUpRight size={17} />
								</a>
							</article>
						))}
					</div>
					<p className="price-note">
						* Sample prices for this demo website. Update them according to your
						gym.
					</p>
				</section>

				<section className="contact section" id="contact">
					<div className="contact-left">
						<div className="section-kicker">04 / TAKE THE FIRST STEP</div>
						<h2>
							READY TO
							<br />
							<span className="red">GET STRONGER?</span>
						</h2>
						<p>
							Tell us a little about your goal. Our team will get in touch with
							you.
						</p>
						<a className="contact-detail" href="tel:+919876543210">
							<span>
								<Phone size={17} />
							</span>
							+91 98765 43210
						</a>
						<a className="contact-detail" href="mailto:hello@probuildergym.com">
							<span>
								<Mail size={17} />
							</span>
							hello@probuildergym.com
						</a>
						<div className="contact-detail">
							<span>
								<MapPin size={17} />
							</span>
							Your city, India
						</div>
					</div>
					<form className="contact-form" onSubmit={handleSubmit}>
						<h3>LET'S TALK FITNESS.</h3>
						<label>
							Your name
							<input
								required
								value={form.name}
								onChange={(e) =>
									setForm({ ...form, name: e.target.value })
								}
								placeholder="Enter your name"
								autoComplete="name"
								name="name"
							/>
						</label>
						<label>
							Email address
							<input
								required
								type="email"
								value={form.email}
								onChange={(e) =>
									setForm({ ...form, email: e.target.value })
								}
								placeholder="you@example.com"
								autoComplete="email"
								name="email"
							/>
						</label>
						<label>
							Your fitness goal
							<select
								name="goal"
								value={form.goal}
								onChange={(e) =>
									setForm({ ...form, goal: e.target.value })
								}
							>
								<option>Build muscle</option>
								<option>Lose weight</option>
								<option>Improve fitness</option>
								<option>Stay healthy</option>
							</select>
						</label>
						<button
							className="btn btn-red submit-btn"
							type="submit"
						>
							Send enquiry{" "}
							<ArrowUpRight size={18} />
						</button>
						{submitted && (
							<p className="success-message">
								Thanks! Your demo enquiry has been submitted.
							</p>
						)}
					</form>
				</section>
			</main>

			<footer className="footer">
				<a className="brand" href="#home">
					<span className="brand-mark">
						<Dumbbell size={21} />
					</span>
					<span>
						PRO<span className="red">BUILDER</span>
					</span>
				</a>
				<p>BUILD STRENGTH. BUILD CONFIDENCE.</p>
				<div className="socials">
					<a href="#contact" aria-label="Instagram">
						◎
					</a>
					<a href="#contact" aria-label="Facebook">
						f
					</a>
				</div>
				<small>© 2026 PRO BUILDER. ALL RIGHTS RESERVED.</small>
			</footer>
		</div>
	);
}
