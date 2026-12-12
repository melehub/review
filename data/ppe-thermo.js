LIB.push({id:'thermo',c:'THERMO',n:'Thermodynamics',d:'Systems, intensive vs extensive, reversible vs irreversible, phase identification, processes, gas laws, the laws of thermodynamics and Carnot.',topics:[

TOPIC('Systems, boundaries & processes','Closed, open and isolated systems; control mass vs control volume; state, path and process.',
P(`<b>Thermodynamics</b> studies the relations between heat and other forms of energy. The <b>system</b> is the part of the universe being studied; the <b>surroundings</b> are everything outside; the <b>boundary</b> (real or imaginary, fixed or moving) separates them. <b>Universe = system + surroundings.</b>`),
T(['System','Mass crosses?','Energy crosses?','Also called','Work equation'],[
['Closed','NO','YES','Non-flow · control <b>mass</b>','Wn = ∫P dV'],
['Open','YES','YES','Steady-flow · control <b>volume</b>','Ws = −∫V dP'],
['Isolated','NO','NO','—','—']]),
UL(`<b>State</b>: the condition of a system described by its properties.`,`<b>Process</b>: any change from one equilibrium state to another. <b>Path</b>: the series of states passed through.`,`<b>Quasi-static (quasi-equilibrium) process</b>: the system stays infinitesimally close to equilibrium at all times.`,`<b>State postulate</b>: the state of a simple compressible system is completely fixed by <b>two independent intensive properties</b>.`),
F('Non-flow vs steady-flow work',r`W_n=\int P\,dV\qquad W_s=-\int V\,dP\quad(\text{incompressible: }W_s=V(P_1-P_2))`),
MEM(`<b>Closed = Closed to matter</b> (energy may cross). <b>Open = both cross.</b> <b>Isolated = nothing crosses.</b> A thermos flask is (nearly) isolated; a sealed piston-cylinder is closed; a turbine, pump or nozzle is open.`),
WARN(`<b>Closed ≠ isolated.</b> A closed system can still exchange heat and work. Only an isolated system exchanges neither energy nor mass.`)
),

TOPIC('Intensive vs extensive properties','The classic board question — how to tell them apart in two seconds.',
SV('extint','The “cut it in half” test.'),
P(`<b>Extensive properties</b> depend on the <b>size (mass)</b> of the system and are <b>additive</b>. <b>Intensive properties</b> are <b>independent of size</b> and do not add up when systems are combined.`),
T(['','Extensive','Intensive'],[
['Depends on size?','YES','NO'],
['Cut the system in half','Value <b>halves</b>','Value <b>stays the same</b>'],
['Two systems combined','Values <b>add</b>','Values do <b>not</b> add (they equalize at equilibrium)'],
['Written as','Capital letters: V, U, H, S, E (and m)','Lowercase: v, u, h, s, plus T, P, ρ']]),
H('Lists to memorize'),
T(['Extensive','Intensive'],[
['Mass m · Total volume V · Weight','Temperature T · Pressure P'],
['Energy E, internal energy U, enthalpy H, entropy S','Density ρ · Specific volume v · Specific weight γ'],
['Total (linear) momentum · Kinetic energy · Potential energy','Specific gravity (relative density) · Velocity · Elevation'],
['Heat capacity (m·c) · Total heat Q · Work W','Specific heats cp, cv · Specific energy e, u, h, s'],
['Number of moles n · Total charge','Viscosity · Quality x · Mole fraction · Molar properties']]),
H('The rule that solves every “is this intensive or extensive?” question'),
UL(`<b>Extensive ÷ mass (or ÷ moles) = a specific property = intensive.</b> Example: V/m = v, U/m = u, H/m = h.`,`<b>Ratio of two extensive properties = intensive.</b> Example: ρ = m/V.`,`<b>Extensive × intensive = extensive.</b> Example: m·c, P·V, m·h.`,`<b>Extensive + extensive of the same kind = extensive</b>, but intensive properties are <b>never added</b>.`),
H('Traps that appear on boards'),
UL(`<b>Pressure is intensive</b> even though force is extensive (force/area). <b>Temperature is intensive</b> even though heat is extensive.`,`<b>Specific heat is intensive; heat capacity (mc) is extensive.</b>`,`<b>Density, specific volume, specific gravity are intensive</b>; mass and total volume are extensive. Your notes list: intensive — density, specific gravity, temperature, pressure; extensive — total volume, energy, total mass, total momentum.`,`<b>Velocity is intensive</b>, but <b>momentum (mv) is extensive</b>.`,`<b>Quality x</b> (mass of vapor ÷ total mass) is intensive.`,`<b>Heat and work are not properties at all</b> — they are path functions. They are extensive in magnitude, but do not call them “extensive properties”.`),
H('Property vs path function'),
T(['','Point (state) function — property','Path function'],[
['Examples','P, T, v, u, h, s','Heat Q, work W'],
['Differential','Exact (dP, du, dh, ds)','Inexact (δQ, δW)'],
['Over a cycle','∮ d(property) = 0','Net Q and W are generally ≠ 0']]),
TIP(`When in doubt, <b>imagine slicing the system with a wall in the middle</b>. If the number on the gauge changes, it is extensive. If both halves read the same, it is intensive.`),
MEM(`<b>Intensive = “In The Same”</b> after cutting. <b>Extensive = “EXTra amount”</b> — more stuff, more value.`)
),

TOPIC('Reversible vs irreversible processes','What each really means, and how to decide which one you have from given temperatures or data.',
P(`A <b>reversible process</b> can be reversed without leaving <b>any trace</b> on the surroundings — both system and surroundings return exactly to their initial states. It is an <b>idealization (a theoretical limit)</b>. Every real process is <b>irreversible</b>.`),
H('What makes a process irreversible'),
UL(`<b>Friction</b> (mechanical, fluid/viscous, electrical resistance).`,`<b>Heat transfer through a finite temperature difference.</b>`,`<b>Unrestrained (free) expansion</b> of a gas.`,`<b>Throttling</b> (flow through a valve or porous plug), <b>mixing</b> of different substances, <b>chemical reaction/combustion</b>, inelastic deformation, hysteresis.`),
T(['Reversible (ideal)','Irreversible (real)'],[
['Frictionless, quasi-static compression/expansion','Any process with friction or turbulence'],
['Heat transfer with ΔT → 0 (isothermal transfer at the same temperature)','Heat flow from a hot body to a cold body'],
['Isentropic turbine, pump, compressor, nozzle','Actual turbine, pump, compressor, nozzle (η &lt; 100 %)'],
['Carnot cycle (all four processes)','Rankine, Otto, Diesel, Brayton cycles as actually operated'],
['Frictionless pendulum, ideal spring','Free expansion, throttling, mixing, spontaneous reaction']]),
H('The decision tools — what to compute from given data'),
P(`<b>1. Entropy generation (universal test).</b> Entropy of the system + surroundings:`),
F('',r`S_{gen}=\Delta S_{universe}=\Delta S_{system}+\Delta S_{surroundings}\qquad\Delta S_{reservoir}=\dfrac{Q}{T}\ (Q\text{ into the reservoir is }+)`),
T(['Result','Meaning'],[['S_gen &gt; 0','<b>Irreversible</b> (possible, real)'],['S_gen = 0','<b>Reversible</b> (ideal limit)'],['S_gen &lt; 0','<b>Impossible</b> (violates the second law)']]),
P(`<b>2. Heat engine given TH, TL, QH and QL (or W).</b> Compare the actual efficiency with the Carnot efficiency between the same reservoirs, using <b>absolute</b> temperatures:`),
F('',r`\eta_{actual}=\dfrac{W}{Q_H}=1-\dfrac{Q_L}{Q_H}\qquad\eta_{Carnot}=1-\dfrac{T_L}{T_H}`,r`\text{Clausius: }\ \oint\dfrac{\delta Q}{T}=\dfrac{Q_H}{T_H}-\dfrac{Q_L}{T_L}`),
T(['Compare','Clausius ∮δQ/T','Verdict'],[['η &lt; η_Carnot (QL/TL &gt; QH/TH)','&lt; 0','Irreversible (real, possible)'],['η = η_Carnot','= 0','Reversible'],['η &gt; η_Carnot','&gt; 0','<b>Impossible</b>']]),
P(`<b>Worked example.</b> An engine takes 1000 kJ from a 800 K source and rejects 600 kJ to a 300 K sink. η = 1 − 600/1000 = <b>40 %</b>; Carnot limit = 1 − 300/800 = <b>62.5 %</b>. Since 40 % &lt; 62.5 % (or 1000/800 − 600/300 = −0.75 kJ/K &lt; 0) the engine is <b>irreversible but possible</b>. If it rejected only 200 kJ, η = 80 % &gt; 62.5 % → <b>impossible</b>. If it rejected exactly 375 kJ → η = 62.5 % → <b>reversible</b>.`),
P(`<b>3. Refrigerator / heat pump.</b> Compare actual COP with the Carnot COP:`),
F('',r`COP_{R,Carnot}=\dfrac{T_L}{T_H-T_L}\qquad COP_{HP,Carnot}=\dfrac{T_H}{T_H-T_L}`),
UL(`Actual COP <b>lower</b> than Carnot → irreversible (real). <b>Equal</b> → reversible. <b>Higher</b> → impossible.`),
P(`<b>4. Adiabatic flow devices (turbine, compressor, nozzle, pump).</b> The reversible adiabatic process is <b>isentropic</b> (s₂ = s₁). Compare the exit entropy or exit enthalpy:`),
T(['Given data','Verdict'],[
['Adiabatic, s₂ &gt; s₁','<b>Irreversible</b> (entropy generated)'],['Adiabatic, s₂ = s₁','<b>Reversible = isentropic</b>'],['Adiabatic, s₂ &lt; s₁','<b>Impossible</b>'],
['Turbine: h₂actual &gt; h₂isentropic (η_T &lt; 1)','Irreversible'],['Compressor: h₂actual &gt; h₂isentropic (η_C &lt; 1)','Irreversible']]),
SV('hs','Reversible (isentropic) vs real turbine expansion: any adiabatic device with s₂ > s₁ is irreversible.'),
F('Ideal gas — entropy change from temperature and pressure data',r`s_2-s_1=c_p\ln\dfrac{T_2}{T_1}-R\ln\dfrac{P_2}{P_1}\qquad\Delta S_{gen}=m(s_2-s_1)\ \ (\text{adiabatic})`),
P(`<b>Example.</b> Air (cp = 1.005, R = 0.287 kJ/kg·K) is compressed adiabatically from 100 kPa, 300 K to 500 kPa, 500 K. s₂ − s₁ = 1.005 ln(500/300) − 0.287 ln(5) = 0.5134 − 0.4619 = <b>+0.0515 kJ/kg·K &gt; 0</b> → irreversible. The reversible (isentropic) exit would be T₂s = 300·(5)^(0.286) = 475 K; since the real exit is hotter (500 K &gt; 475 K), the compressor is irreversible, η_C = (475−300)/(500−300) ≈ 87.5 %.`),
P(`<b>5. Descriptive cues in the problem statement:</b>`),
T(['Words / data','Treat as'],[
['“frictionless”, “quasi-static”, “infinitesimal ΔT”, “isentropic”, “Carnot”, “ideal”','Reversible'],
['“friction”, “throttling”, “free expansion”, “mixing”, “across a finite temperature difference”, “efficiency less than 100 %”, “actual”','Irreversible'],
['“a heat engine with η greater than Carnot”, “heat flows cold → hot with no work”, “S_gen negative”','Impossible'],
['Heat leaves a 500 K body into a 300 K surrounding','Irreversible (ΔT finite)']]),
H('Reversible work: max or min?'),
UL(`Work-<b>producing</b> devices (turbine, engine) deliver the <b>maximum</b> work when reversible.`,`Work-<b>consuming</b> devices (compressor, pump) require the <b>minimum</b> work when reversible.`),
WARN(`<b>Isothermal ≠ automatically reversible</b> and <b>adiabatic ≠ automatically reversible.</b> An adiabatic process can be reversible <i>or</i> irreversible; an <b>isentropic</b> process is specifically a <b>reversible adiabatic</b> process. Heat transfer at constant temperature is reversible only if the source is at (practically) the same temperature as the system.`),
MEM(`<b>S-G-Z</b>: S_gen <b>G</b>reater than <b>Z</b>ero = <b>Real</b>. Zero = Reversible. Below zero = Rubbish (impossible). “<b>Real = Positive, Rubbish = Negative.</b>”`)
),

TOPIC('Identifying the state from data: compressed, saturated, superheated','Use T, P, v, h or s to name the phase of water or any pure substance.',
SV('phase'),
P(`A <b>pure substance</b> has a fixed chemical composition throughout (water, nitrogen, helium, CO₂; ice-water-steam mixtures are fine). <b>Air is a pure substance as a gas, but liquid air + gaseous air is NOT</b>, because components condense at different temperatures.`),
H('Rule 1 — given T and P (compare with saturation values from the steam table)'),
T(['Condition','Name'],[
['T &lt; Tsat at the given P (equivalently P &gt; Psat at the given T)','<b>Compressed liquid = Subcooled liquid</b>'],
['T = Tsat at the given P','<b>Saturated</b> — liquid, vapor or a mixture; T and P are <b>not independent</b>, so you need quality x or v'],
['T &gt; Tsat at the given P (equivalently P &lt; Psat at the given T)','<b>Superheated vapor</b>']]),
H('Rule 2 — given v, u, h or s at the saturation state (use f for liquid, g for vapor)'),
T(['Condition','Name'],[['v &lt; vf (also h &lt; hf, s &lt; sf)','Compressed (subcooled) liquid'],['vf &lt; v &lt; vg','Saturated liquid–vapor <b>mixture</b>'],['v = vf  /  v = vg','Saturated liquid / saturated vapor'],['v &gt; vg','Superheated vapor']]),
F('Quality (only meaningful inside the dome)',r`x=\dfrac{m_{vapor}}{m_{total}}=\dfrac{v-v_f}{v_{fg}}=\dfrac{h-h_f}{h_{fg}}=\dfrac{s-s_f}{s_{fg}}\qquad(x=0\text{ sat. liquid},\ x=1\text{ sat. vapor})`),
H('Worked examples (water)'),
T(['Given','Compare','Verdict'],[
['100 °C, 50 kPa','Psat(100 °C) = 101.3 kPa; P is lower','<b>Superheated vapor</b>'],
['100 °C, 200 kPa','P &gt; 101.3 kPa','<b>Compressed liquid</b>'],
['150 kPa, 120 °C','Tsat(150 kPa) = 111.4 °C; T is higher','<b>Superheated vapor</b>'],
['5 MPa, 200 °C','Tsat(5 MPa) = 263.9 °C; T is lower','<b>Compressed liquid</b>'],
['100 kPa, v = 1.0 m³/kg','vg(100 kPa) = 1.694; vf = 0.001043','<b>Mixture</b>, x = (1.0 − 0.001)/1.693 ≈ 0.59']]),
H('Terms that sound alike'),
UL(`<b>Degree of superheat</b> = T − Tsat. <b>Degree of subcooling</b> = Tsat − T (liquid).`,`<b>Compressed liquid</b> is defined from the <b>pressure</b> side (P &gt; Psat at that T); <b>subcooled liquid</b> from the <b>temperature</b> side (T &lt; Tsat at that P). It is the same region.`,`<b>Critical point (water): 22.06 MPa, 373.95 °C.</b> Above it there is no liquid–vapor distinction (supercritical fluid). <b>Triple point (water): 0.01 °C, 0.6117 kPa.</b>`,`<b>Latent heat</b> of fusion: ice 334 kJ/kg (144 Btu/lb); of vaporization: water 2257 kJ/kg (970 Btu/lb) at 1 atm.`),
TIP(`Fastest approach on an exam: <b>look up Tsat at the given P</b> and compare. If a problem gives both T and P and asks for quality, check first — if T ≠ Tsat the quality does not exist.`)
),

TOPIC('Properties: energy, enthalpy, entropy, specific heat','The thermodynamic properties and how they differ.',
T(['Property','Definition','Notes'],[
['Pressure','Force per unit area. Pabs = Pgage + Patm','1 atm = 101.325 kPa = 14.7 psi = 760 mmHg = 1.013 bar = 10.33 m H₂O'],
['Temperature','Measure of molecular kinetic energy','°F = 1.8°C + 32 · R = °F + 460 · K = °C + 273 · ΔK = ΔC, ΔR = ΔF'],
['Specific volume','v = V/m = 1/ρ','Specific gravity SG = ρ/ρstd = γ/γstd'],
['Internal energy U','Sum of all <b>microscopic</b> forms of energy','Function of T for an ideal gas'],
['Enthalpy H','H = U + PV (h = u + Pv)','Heat at constant pressure; flow energy included'],
['Entropy S','Measure of molecular disorder; the energy <b>unavailable</b> to do work','Δs = ∫δQrev/T'],
['Specific heat c','Energy to raise 1 unit mass by 1 degree','Q = m c ΔT']]),
F('Specific heats of an ideal gas',r`c_p-c_v=R\qquad k=\dfrac{c_p}{c_v}\qquad c_p=\dfrac{kR}{k-1}\qquad c_v=\dfrac{R}{k-1}`),
F('Water and air constants',r`c_{p,water}=4.187\ \tfrac{kJ}{kg\,K}\quad c_{p,ice}=2.093\quad R_{air}=0.287\ \tfrac{kJ}{kg\,K}\quad k_{air}=1.4\quad c_{p,air}\approx1.0\quad c_{v,air}=0.7186`),
UL(`Energy: 1 Btu = 1.055 kJ = 778 ft·lbf; 1 cal = 4.187 J.`,`Specific heat ratio k: monatomic (Ar, He, Ne, Hg) ≈ 1.667; diatomic (air, H₂, N₂, CO, O₂) ≈ 1.4; CH₄ 1.32, NH₃ 1.30, CO₂ 1.29.`),
WARN(`<b>Internal energy vs enthalpy:</b> for a flowing fluid use <b>h</b> (it already contains the P·v flow work); for a closed, non-flow system use <b>u</b>. <b>Entropy ≠ heat/T in general</b> — only for a reversible heat transfer.`)
),

TOPIC('Thermodynamic processes: isobaric, isothermal, isentropic, polytropic','What each name means and the formulas to compute Q, W, ΔU, ΔH and ΔS.',
T(['Process','Constant','PVⁿ = C with n =','Other names'],[
['Isometric','Volume','n = ∞','Isochoric, isovolumic'],
['Isobaric','Pressure','n = 0','—'],
['Isothermal','Temperature','n = 1','—'],
['Isentropic','Entropy (reversible adiabatic)','n = k','Adiabatic*'],
['Polytropic','General: PVⁿ = C','any n','Includes all the above']]),
F('Ideal-gas relations',r`\dfrac{T_2}{T_1}=\left(\dfrac{V_1}{V_2}\right)^{n-1}=\left(\dfrac{P_2}{P_1}\right)^{\frac{n-1}{n}}\qquad n=\dfrac{\ln(P_2/P_1)}{\ln(V_1/V_2)}`),
T(['Process','Wn (non-flow)','Ws (steady flow)','Q','ΔU','ΔH','ΔS'],[
['Isometric','0','V(P₁−P₂)','m cv ΔT','m cv ΔT','m cp ΔT','m cv ln(T₂/T₁)'],
['Isobaric','P(V₂−V₁)','0','m cp ΔT','m cv ΔT','m cp ΔT','m cp ln(T₂/T₁)'],
['Isothermal','P₁V₁ ln(V₂/V₁) = mRT ln(V₂/V₁)','= Wn','= W','0','0','mR ln(V₂/V₁)'],
['Isentropic','(P₂V₂−P₁V₁)/(1−k)','k·Wn','0','−Wn','m cp ΔT','0'],
['Polytropic','(P₂V₂−P₁V₁)/(1−n)','n·Wn','m cn ΔT','m cv ΔT','m cp ΔT','m cn ln(T₂/T₁)']]),
F('Polytropic specific heat',r`c_n=c_v\,\dfrac{k-n}{1-n}`),
F('General energy statements',r`W_n=Q-\Delta U\qquad W_s=Q-\Delta H-\Delta KE-\Delta PE`),
H('Identify the process from data'),
UL(`Given only T and P at two states: compute <b>n = ln(P₂/P₁) ÷ [ln(P₂/P₁) − ln(T₂/T₁)]</b>. If n = k (≈ 1.4 for air) the process is isentropic; n = 1 isothermal; 1 &lt; n &lt; k means the gas loses heat during compression (a real compressor with cooling).`,`<b>Adiabatic*</b>: no heat transfer (Q = 0). If it is also reversible (frictionless) it is <b>isentropic</b>. An adiabatic but irreversible process is <i>not</i> isentropic (entropy increases).`,`<b>Isothermal vs adiabatic</b>: in an isothermal process heat is added or removed to hold T constant; in an adiabatic process there is no heat transfer and T changes.`),
MEM(`<b>“Kanin” — remember cn = cv(k − n)/(1 − n)</b> (your notes). n values: <b>0 – 1 – k – ∞ = isobaric – isothermal – isentropic – isometric.</b>`)
),

TOPIC('Gas laws & mixtures','Charles, Boyle, Gay-Lussac, Avogadro, Dalton and Amagat.',
T(['Law','Constant','Equation'],[
['Boyle','Temperature','P₁V₁ = P₂V₂'],['Charles','Pressure','V₁/T₁ = V₂/T₂'],['Gay-Lussac','Volume','P₁/T₁ = P₂/T₂'],['Avogadro','P and T','V₁/n₁ = V₂/n₂ (equal volumes → equal moles)'],['Combined','None','P₁V₁/T₁ = P₂V₂/T₂']]),
F('Ideal gas equation',r`PV=mRT=n\bar{R}T\qquad\bar R=8.314\ \tfrac{kJ}{kmol\,K}\qquad R=\dfrac{\bar R}{MW}`),
UL(`<b>Use absolute</b> pressure and temperature. Avogadro’s number N_A = 6.022×10²³ per mole.`),
H('Gas mixtures'),
T(['Law','Statement','Equation'],[
['<b>Dalton</b> (partial pressures)','Total pressure = sum of the pressures each gas would exert alone at the mixture T and V','P = Pa + Pb + Pc · Px/Pt = Vx/Vt (mole fraction)'],
['<b>Amagat</b> (partial volumes)','Total volume = sum of the volumes each gas would occupy alone at the mixture T and P','V = Va + Vb + Vc']]),
F('Mixture specific heats (mass fractions)',r`c_p=\dfrac{m_a}{m_t}c_{pa}+\dfrac{m_b}{m_t}c_{pb}+\dots\qquad c_v=\dfrac{m_a}{m_t}c_{va}+\dots`),
MEM(`<b>D</b>alton → <b>D</b>ifferent <b>P</b>ressures. <b>A</b>magat → <b>A</b>dds <b>V</b>olumes. Mole fraction = volume fraction = pressure fraction for ideal gases.`),
TIP(`Mass fraction ≠ mole fraction. Use mass fractions for cp and cv of the mixture; use mole (volume) fractions for pressure and gas constants via molecular weight.`)
),

TOPIC('Laws of thermodynamics','Zeroth, first, second (Kelvin-Planck and Clausius) and third; perpetual-motion machines.',
T(['Law','Statement','Remember'],[
['Zeroth','If A = B and B = C in temperature, then A = C','Thermal equilibrium → <b>thermometer</b> working principle. Formulated by R. H. Fowler'],
['First','Energy cannot be created or destroyed, only converted','<b>Conservation of energy</b>'],
['Second','Processes occur in a certain direction only; entropy of an isolated system never decreases','Heat → work only via a heat engine'],
['Third','Entropy of a system approaches a constant (zero for a perfect crystal) as T → 0 K','Absolute zero cannot be reached']]),
F('First law',r`\text{Open (steady flow): }Q=W_s+\Delta H+\Delta KE+\Delta PE\qquad\text{Closed (non-flow): }Q=W_n+\Delta U`),
H('Second-law statements — two forms of the same law'),
T(['','Kelvin–Planck','Clausius'],[
['About','Heat <b>engine</b>','Heat <b>pump / refrigerator</b>'],
['Statement','No heat engine can produce net work while exchanging heat with a <b>single reservoir</b>','No device can transfer heat from a <b>cooler</b> body to a <b>warmer</b> body without leaving an effect (input work)'],
['Impossible device','100 % efficient engine (Qin = W)','Refrigerator with no work input']]),
H('Perpetual-motion machines (PMM)'),
UL(`<b>PMM1</b> — creates energy from nothing (work output with no energy input): violates the <b>first</b> law.`,`<b>PMM2</b> — converts heat from a single reservoir entirely into work (100 % efficiency): violates the <b>second</b> law.`,`<b>PMM3</b> — a machine that keeps moving forever because it has no friction: not forbidden by the first two laws, but impossible in practice because friction (irreversibility) can never be fully removed.`),
MEM(`<b>K-P-E = Kelvin-Planck about Engines.</b> <b>Clausius = Cooler-to-warmer needs work (Clausius = Cold → hot).</b>`)
),

TOPIC('Carnot cycle, heat engines & COP','Efficiency, COP of refrigerators and heat pumps, Carnot principles.',
SV('carnot'),
P(`The <b>Carnot cycle</b> has four reversible processes: <b>isothermal heat addition → isentropic expansion → isothermal heat rejection → isentropic compression</b>. It is the most efficient cycle between two reservoirs, but it cannot be built in practice.`),
F('Efficiency and COP (all temperatures absolute)',r`\eta=\dfrac{W_{net}}{Q_H}=1-\dfrac{Q_L}{Q_H}=1-\dfrac{T_L}{T_H}`,r`COP_R=\dfrac{Q_L}{W}=\dfrac{T_L}{T_H-T_L}\qquad COP_{HP}=\dfrac{Q_H}{W}=\dfrac{T_H}{T_H-T_L}\qquad COP_{HP}=COP_R+1`),
T(['Device','Goal','Efficiency measure'],[['Heat engine','Produce work','η = W/QH (always &lt; 1)'],['Refrigerator','Remove heat QL from cold space','COP_R = QL/W (can exceed 1)'],['Heat pump','Deliver heat QH to a warm space','COP_HP = QH/W (always &gt; 1)']]),
H('Carnot principles'),
UL(`No heat engine is more efficient than a reversible one operating between the same two reservoirs.`,`All reversible engines between the same reservoirs have the same efficiency.`,`Efficiency depends only on TH and TL — raise TH or lower TL to improve it.`),
TIP(`Always convert to <b>Kelvin or Rankine</b> in Carnot formulas. Using °C is the most common mistake on board problems.`)
)
]});

LIB.push({id:'fluid',c:'FLUIDS',n:'Fluid Mechanics',d:'Fluid properties and the confusing terms, Mach number, pipe flow, weirs, drag and lift.',topics:[

TOPIC('Fluid properties & confusing terms','Density, specific weight, specific gravity, viscosity and compressibility.',
T(['Property','Meaning','Formula / values'],[
['Density ρ','Mass per unit volume','Water 1000 kg/m³ (62.4 lb/ft³)'],
['Specific weight γ','Weight per unit volume','γ = ρg · water 9.81 kN/m³ (62.4 lbf/ft³)'],
['Specific gravity SG','Ratio to the standard fluid (water for liquids, air for gases) — dimensionless','SG = ρ/ρstd = γ/γstd'],
['Specific volume v','Volume per unit mass','v = 1/ρ'],
['Dynamic (absolute) viscosity μ','Resistance to flow when an external force acts','Pa·s · 1 poise = 1 dyne·s/cm² = 0.1 Pa·s'],
['Kinematic viscosity ν','Inherent resistance to flow; μ/ρ','ν = μ/ρ · stoke = cm²/s'],
['Bulk modulus K','Pressure change per fractional volume change (isothermal compressibility is its inverse)','K = −dP/(dV/V)'],
['Coefficient of volume expansion β','Density variation with T at constant P','Δρ/ρ ≈ −β ΔT']]),
H('Types of fluids'),
T(['Type','Meaning'],[['Ideal fluid','No viscosity, incompressible, no shear resistance, no friction'],['Real fluid','Compressible, viscous, has friction and turbulence'],['Newtonian','Shear stress is a linear function of velocity gradient — air, water, gases, steam'],['Non-Newtonian','Gels, slurries, pastes, electrolyte solutions']]),
WARN(`<b>Specific weight vs specific gravity vs density:</b> density has units (kg/m³), specific weight has force units (N/m³), specific gravity has <b>no units</b>. Dynamic vs kinematic viscosity: μ includes force units; ν does not.`)
),

TOPIC('Mach number, buoyancy & hydrostatics','Compressibility regimes, Archimedes and hydrostatic pressure.',
F('Mach number and speed of sound',r`Ma=\dfrac{V}{c}\qquad c=\sqrt{kRT}\ (\text{ideal gas})\qquad c=\sqrt{\dfrac{K}{\rho}}\ (\text{liquid})`),
T(['Mach number','Regime'],[['Ma &lt; 0.3','Incompressible approximation OK'],['0.3 – 0.8','Subsonic (compressible)'],['0.8 – 1.2','Transonic'],['Ma = 1','Sonic'],['1.2 – 5','Supersonic'],['&gt; 5','Hypersonic']]),
F('Hydrostatics and buoyancy',r`P=P_o+\gamma h\qquad F_B=\gamma_{fluid}\,V_{displaced}`),
UL(`<b>Archimedes’ principle</b>: buoyant force = weight of fluid displaced. A body floats if its average density is less than the fluid’s.`,`<b>Pascal’s law</b>: pressure applied to a confined fluid is transmitted equally in all directions.`,`<b>Metacenter</b>: the point where the line of action of buoyancy through the displaced centre meets the body’s centerline — floating bodies are stable if the metacenter is above the center of gravity.`),
TIP(`Mach 0.3 is the cutoff for treating a gas flow as incompressible — that’s why Mach number is “needed”: it tells you when density changes matter.`)
),

TOPIC('Pipe flow: continuity, Bernoulli, friction','Flow equations and the friction factor for laminar and turbulent flow.',
F('Continuity and Bernoulli (with pump work)',r`\dot m_1=\dot m_2\ \Rightarrow\ A_1V_1=A_2V_2\ (\text{incompressible})`,r`\dfrac{P_1}{\gamma}+\dfrac{V_1^2}{2g}+z_1+h_{pump}=\dfrac{P_2}{\gamma}+\dfrac{V_2^2}{2g}+z_2+h_{f}`),
F('Friction head loss (Darcy) and friction factor',r`h_f=f\dfrac{L}{D}\dfrac{V^2}{2g}\qquad f_{laminar}=\dfrac{64}{Re}\qquad f_{turbulent,smooth}=\dfrac{0.316}{Re^{0.25}}`),
F('Reynolds number',r`Re=\dfrac{\rho VD}{\mu}=\dfrac{VD}{\nu}`),
T(['Re (pipe)','Flow'],[['&lt; 2000','Laminar'],['2000 – 4000','Transition'],['&gt; 4000','Turbulent']]),
UL(`<b>Morse’s equation</b> (older notation, used in your notes): hf = 2f (L/D)(V²/g) — here f is the Fanning factor (f_Darcy = 4 f_Fanning).`,`Minor losses: hm = K V²/2g (fittings, valves, entrance and exit).`),
WARN(`Know which friction factor is meant: <b>Darcy</b> f = 4 × <b>Fanning</b> f. Darcy: hf = f(L/D)(V²/2g). Fanning: hf = 4f(L/D)(V²/2g) = 2f(L/D)(V²/g).`)
),

TOPIC('Weirs, drag & lift','Discharge over notches, and the forces on bodies in a flow.',
UL(`<b>Weir / notch</b>: an obstruction over which water flows, used to measure discharge. Rectangular weir Q = 1.84 L H^{3/2} (m³/s, SI, Francis formula), triangular (V-notch, 90°) Q = 1.38 H^{5/2}.`,`<b>Drag force</b> opposes the oncoming flow: F_D = ½ C_D ρ A V². A = projected area.`,`<b>Lift force</b> is perpendicular to the flow and requires relative motion: F_L = ½ C_L ρ A V². No motion, no lift.`,`<b>Stokes’ law</b>: drag on a small sphere in a viscous fluid at low Re, F = 6π μ r V — basis of the falling-sphere viscometer.`),
F('Drag and lift',r`F_D=\tfrac12C_D\rho AV^2\qquad F_L=\tfrac12C_L\rho AV^2`),
TIP(`For both drag and lift, “projected area” is the area seen from the flow direction for drag, and the plan (wing) area for lift.`)
)
]});
