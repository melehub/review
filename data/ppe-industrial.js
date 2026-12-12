LIB.push({id:'heat',c:'HEAT TRANSFER',n:'Heat Transfer',d:'Conduction, convection, radiation, thermal circuits and heat exchangers.',topics:[

TOPIC('Modes of heat transfer','Conduction, convection and radiation — and the laws behind each.',
T(['Mode','How heat moves','Law'],[
['Conduction','Molecular communication through solids or stagnant fluids; bodies in contact','Fourier: q = −kA dT/dx'],
['Convection','Mixing and motion of fluid particles. <b>Free (natural)</b>: caused by density differences; <b>forced</b>: by a fan or pump','Newton’s cooling: q = hAΔT'],
['Radiation','Electromagnetic waves through space — no medium needed; anything above absolute zero emits','Stefan–Boltzmann: q = εσA(T₁⁴ − T₂⁴)']]),
F('Basic equations (k = thermal conductivity, h = film coefficient)',r`q=\dfrac{kA\,\Delta T}{L}\qquad q=hA\,\Delta T\qquad q=\varepsilon\sigma A(T_1^4-T_2^4)\quad\sigma=5.67\times10^{-8}\ \tfrac{W}{m^2K^4}`),
UL(`Temperatures in radiation <b>must be absolute</b> (K or °R).`,`Emissivity ε: 0 (perfect reflector) to 1 (blackbody). Absorptivity = emissivity for a gray body at equilibrium (Kirchhoff).`),
MEM(`<b>Conduction = Contact. Convection = Currents (moving fluid). Radiation = Rays (waves).</b>`)
),

TOPIC('Conduction through walls, pipes & spheres; thermal circuit','Series/parallel resistances and overall coefficient.',
F('Resistances',r`R_{cond,wall}=\dfrac{L}{kA}\qquad R_{conv}=\dfrac{1}{hA}\qquad R_{cyl}=\dfrac{\ln(r_2/r_1)}{2\pi kL}\qquad R_{sphere}=\dfrac{1/r_1-1/r_2}{4\pi k}`),
F('Series wall and overall coefficient',r`q=\dfrac{\Delta T_{total}}{\sum R}=UA\,\Delta T\qquad \dfrac{1}{UA}=\sum R`),
F('Cylinder and sphere heat flow',r`q_{cyl}=\dfrac{2\pi kL(T_1-T_2)}{\ln(r_2/r_1)}\qquad q_{sph}=\dfrac{4\pi k(T_1-T_2)}{1/r_1-1/r_2}`),
UL(`<b>Series layers</b>: resistances <b>add</b>; same heat flow through each layer. <b>Parallel paths</b>: conductances (1/R) add.`,`<b>Critical radius of insulation</b> (cylinder): r_c = k_ins/h_o. Adding insulation up to r_c <i>increases</i> heat loss.`),
TIP(`Draw the thermal circuit like an electrical one: ΔT = “voltage”, q = “current”, R = “resistance”. Total R then gives q directly.`)
),

TOPIC('Heat exchangers & LMTD','Parallel vs counterflow and the log-mean temperature difference.',
F('LMTD and heat duty',r`\Delta T_{lm}=\dfrac{\Delta T_{max}-\Delta T_{min}}{\ln(\Delta T_{max}/\Delta T_{min})}\qquad q=UA\,\Delta T_{lm}`),
T(['','Parallel (co-current) flow','Counterflow'],[['Direction','Both fluids flow the same way','Fluids flow opposite ways'],['LMTD','Smaller','<b>Larger</b> for the same terminal temperatures'],['Outlet temperatures','Cold outlet cannot exceed hot outlet','Cold outlet <b>can exceed</b> hot outlet'],['Area needed','More','Less — most efficient']]),
F('Energy balance',r`q=\dot m_hc_{p,h}(T_{h1}-T_{h2})=\dot m_cc_{p,c}(T_{c2}-T_{c1})`),
UL(`If ΔT₁ = ΔT₂, LMTD = ΔT (the log formula is 0/0); use the arithmetic mean if the two differ by less than ~ 50 %.`,`Phase-change (condenser, boiler): one fluid at constant temperature → parallel and counterflow give the same LMTD.`),
TIP(`Condenser ΔTs: ΔT₁ = Tsat − T_cw,in and ΔT₂ = Tsat − T_cw,out. Use LMTD to size the area.`)
)
]});

LIB.push({id:'pump',c:'PUMPS',n:'Pumps',d:'Dynamic vs positive displacement, centrifugal and reciprocating pumps, heads, cavitation, NPSH and affinity laws.',topics:[

TOPIC('Pump classification: dynamic vs positive displacement','The big split — and what each produces.',
P(`A <b>pump</b> transfers fluid from a region of low pressure to one at the same or higher pressure.`),
T(['','Dynamic (kinetic)','Positive displacement'],[
['Principle','Impeller adds <b>velocity</b> to the liquid which is converted to pressure','Traps a confined amount of liquid and forces it from suction to discharge'],
['Produces','<b>Pressure by creating flow</b>','<b>Flow by creating pressure</b>'],
['Flow vs head','Flow falls as head rises (varies with discharge pressure)','Nearly constant flow regardless of pressure'],
['Examples','Centrifugal, axial-flow, mixed-flow','Reciprocating (piston, plunger, diaphragm), rotary (gear, lobe, vane, screw)'],
['Relief valve needed?','No (can run against closed valve briefly)','<b>YES</b> — closed discharge could burst the line']]),
UL(`<b>Centrifugal pump</b>: impeller + volute casing; head ∝ (tip speed)²; suited to high flow, moderate head.`,`<b>Radial</b> (high head, low flow) → <b>mixed</b> → <b>axial (propeller)</b> (low head, high flow): the same pattern as turbines.`),
MEM(`<b>Dynamic = Dynamic speed → pressure.</b> <b>Positive displacement = Push a fixed volume.</b> Reciprocating pumps are the typical <b>boiler feed pumps</b> for steam plants.`)
),

TOPIC('Reciprocating and rotary pumps','Simplex, duplex, triplex, air chambers and rotary types.',
UL(`<b>Reciprocating pump</b>: piston/cylinder (plunger or diaphragm); single-acting or double-acting.`,`<b>Simplex</b> = one cylinder, <b>duplex</b> = two, <b>triplex</b> = three; the more cylinders, the smoother the flow.`,`<b>Air chamber (surge dampener)</b>: smooths pulsating flow.`,`<b>Slip</b> = (theoretical − actual delivery) ÷ theoretical.`),
F('Capacity of a reciprocating pump',r`Q=\dfrac{\pi}{4}D^2\,L\,N\,n_c\,a\ \ (a=1\text{ single-acting},\ 2\text{ double-acting, ignoring rod})`,r`\eta_v=\dfrac{Q_{actual}}{Q_{theoretical}}`),
T(['Rotary pump','How it moves the fluid'],[['External gear','Two meshing gears trap fluid between teeth and casing'],['Internal gear','Gear inside a ring gear with a crescent'],['Lobe','Two lobes (impellers) trap and carry the fluid'],['Vane','Sliding vanes in an eccentric rotor'],['Screw','Intermeshing screws push the fluid axially (smooth, high pressure)']]),
TIP(`Rotary PD pumps suit <b>viscous</b> liquids (oils); centrifugals struggle with viscosity.`)
),

TOPIC('Pump heads, power & efficiency','Total dynamic head, water horsepower and the three efficiencies.',
F('Total dynamic head (TDH)',r`TDH=h_s+h_{f}+\dfrac{V_d^2-V_s^2}{2g}+\dfrac{P_d-P_s}{\gamma}=\text{static head}+\text{friction head}+\text{velocity head}+\text{pressure head}`),
F('Power and efficiency',r`WHP=\gamma\,Q\,TDH\qquad BHP=\dfrac{WHP}{\eta_{pump}}\qquad P_{motor}=\dfrac{BHP}{\eta_{motor}}\qquad\eta_{overall}=\eta_p\eta_{motor}`),
UL(`<b>Static head</b> = vertical lift (suction lift + discharge height). <b>Friction head</b> = pipe and fitting losses. <b>Velocity head</b> V²/2g. <b>Pressure head</b> P/γ.`,`In SI: P(kW) = γQH(kN/m³·m³/s·m); in English: WHP = Q(gpm)·H(ft)/3960 for water.`),
H('Pumps in combination'),
T(['Arrangement','Effect'],[['Series','<b>Heads add</b>, flow stays the same'],['Parallel','<b>Flows add</b>, head stays the same']]),
MEM(`<b>Series = Stack (head adds, like stacking bricks high).</b> <b>Parallel = Parallel lanes (flow adds).</b>`)
),

TOPIC('Cavitation, NPSH & affinity laws','Why pumps cavitate and how to prevent it; scaling with speed and diameter.',
P(`<b>Cavitation</b> is the spontaneous vaporization of liquid when the local pressure drops below the vapor pressure (on the suction side). Bubbles collapse at higher pressure, causing noise, vibration, erosion and loss of head and capacity.`),
F('Net positive suction head',r`NPSH_a=\dfrac{P_{atm}\pm P_{surface}-P_{v}}{\gamma}\pm h_{static}-h_{f,suction}\ \ (+\text{ flooded},\ -\text{ lift})`,r`\text{No cavitation if }NPSH_a>NPSH_r`),
T(['Cause','Remedy'],[['High suction lift / low suction head','Raise the supply level, lower the pump'],['High liquid temperature (high Pv)','Cool the liquid'],['Excessive speed or flow','Reduce speed or flow rate'],['High suction friction','Shorten/enlarge the suction pipe, fewer fittings'],['Low supply pressure','Pressurize the supply tank']]),
F('Affinity (similarity) laws',r`\dfrac{Q_2}{Q_1}=\dfrac{N_2}{N_1}\quad\dfrac{H_2}{H_1}=\left(\dfrac{N_2}{N_1}\right)^2\quad\dfrac{P_2}{P_1}=\left(\dfrac{N_2}{N_1}\right)^3`,r`\text{diameter change at constant }N:\ \ Q\propto D^3\ \ H\propto D^2\ \ P\propto D^5`),
F('Specific speed',r`N_s=\dfrac{N\sqrt{Q}}{H^{3/4}}\quad\text{low }N_s\to\text{radial};\ \text{high }N_s\to\text{axial}`),
WARN(`<b>NPSH available vs required:</b> NPSHa belongs to the <i>system</i>; NPSHr is a characteristic of the <i>pump</i> (from the manufacturer). A pump cavitates when NPSHa falls <b>below</b> NPSHr.`),
MEM(`<b>Q goes with N, H with N², P with N³</b> — “one, two, three”.`)
)
]});

LIB.push({id:'comp',c:'FANS & COMPRESSORS',n:'Fans, Blowers & Compressors',d:'Fan classification and laws, compressor types, work equations, clearance and multistage compression.',topics:[

TOPIC('Fans and blowers','Classification by pressure rise, fan types and fan laws.',
P(`A <b>fan</b> applies power to a gas to increase its energy content so that it flows. In your notes the ASME classification is by pressure rise: <b>fan</b> (low rise, up to about 2 psig), <b>blower</b> (higher rise, between about 1 and 50 psig) and <b>compressor</b> (above about 50 psig).`),
T(['Fan type','Remember'],[['Axial (propeller, tube-axial, vane-axial)','Air moves parallel to the shaft; high flow, low pressure'],['Centrifugal','Air turns 90° through the impeller; <b>backward-curved</b> (efficient, non-overloading), <b>forward-curved</b> (low speed, high flow, may overload), <b>radial</b> (dirty air)'],['Forced-draft fan','Pushes air <b>into</b> the furnace — resistance on discharge'],['Induced-draft fan','Pulls gases <b>out</b> of the furnace — resistance on suction']]),
F('Fan power and efficiency',r`P_{air}=Q\,P_{total}=Q\,\gamma_{air}h\qquad\eta_{static}=\dfrac{Q\,P_s}{P_{shaft}}\qquad\eta_{mech}=\dfrac{P_{air}}{P_{shaft}}`),
F('Fan laws (same fan, speed change)',r`\dfrac{Q_2}{Q_1}=\dfrac{N_2}{N_1}\quad\dfrac{P_2}{P_1}=\left(\dfrac{N_2}{N_1}\right)^2\quad\dfrac{Power_2}{Power_1}=\left(\dfrac{N_2}{N_1}\right)^3`),
UL(`Total pressure = static pressure + velocity pressure. Fans in series add pressure; fans in parallel add flow.`),
TIP(`Same laws as pumps: flow ∝ N, pressure ∝ N², power ∝ N³. Doubling speed needs 8× the power.`)
),

TOPIC('Compressor types & compressors vs pumps','Positive displacement and dynamic compressors.',
P(`A <b>compressor</b> raises the pressure of air or gas by reducing its volume. <b>Compressors vs pumps</b>: both raise pressure and move fluid, but gases are <b>compressible</b>, so compressors <b>reduce the volume</b> of the gas.`),
T(['Class','Types'],[
['Positive displacement','<b>Reciprocating</b> (piston, diaphragm) · <b>Screw</b> (helical lobe) · <b>Sliding-vane</b> · <b>Straight-lobe</b> (roots blower)'],
['Dynamic','<b>Centrifugal</b> (radial) · <b>Axial</b> — a rapidly rotating element accelerates the gas, then velocity is converted to pressure (diffuser)']]),
UL(`Typical use: reciprocating — high pressure, low flow; centrifugal/axial — large flow; screw — continuous medium-pressure industrial air.`,`Accessories: inlet filter, intercooler/aftercooler, receiver tank (with drain), safety valve, unloader.`),
MEM(`<b>Pump moves liquid; compressor squeezes gas.</b> Dynamic = Done by velocity; Positive displacement = Done by trapping a volume.`)
),

TOPIC('Compressor work, clearance & multistage','Isothermal, isentropic and polytropic work; volumetric efficiency; intercooling.',
F('Work per unit mass or volume (steady flow, P₁V₁ at suction)',r`W_{iso}=P_1V_1\ln\dfrac{P_2}{P_1}\qquad W_{isen}=\dfrac{k}{k-1}P_1V_1\left[\left(\dfrac{P_2}{P_1}\right)^{\frac{k-1}{k}}-1\right]\qquad W_{poly}=\dfrac{n}{n-1}P_1V_1\left[\left(\dfrac{P_2}{P_1}\right)^{\frac{n-1}{n}}-1\right]`),
UL(`Work required: <b>isothermal &lt; polytropic &lt; isentropic</b> — cooling during compression saves work. <b>Isothermal efficiency</b> = W_isothermal ÷ W_actual.`),
F('Clearance volume and volumetric efficiency',r`\eta_{v,clearance}=1+c-c\left(\dfrac{P_2}{P_1}\right)^{1/n}\qquad c=\dfrac{V_c}{V_d}\qquad\eta_{v,actual}<\eta_{v,clearance}`),
UL(`<b>Actual volumetric efficiency is less than the clearance volumetric efficiency</b> because of valve pressure drop, heat loss to the incoming air and leakage.`,`<b>Compression ratio</b> r = P₂/P₁. A higher r reduces volumetric efficiency.`),
H('Multistage compression with intercooling'),
F('Equal ratio per stage for minimum work (N stages)',r`r_{stage}=\left(\dfrac{P_{N}}{P_1}\right)^{1/N}\qquad P_{int}=\sqrt{P_1P_3}\ (\text{two stages})`),
UL(`Intercooling returns the gas to the original temperature between stages (ideally T₃ = T₁) → <b>minimum total work</b> with equal work in each stage.`,`Reasons for staging: lower discharge temperature, higher volumetric efficiency, lower work, less mechanical stress.`),
WARN(`<b>Intercooler</b> cools gas <i>between</i> stages (saves work); <b>aftercooler</b> cools gas <i>after the last stage</i> (removes moisture; does not save compressor work).`)
)
]});

LIB.push({id:'refrig',c:'REFRIGERATION',n:'Refrigeration',d:'Vapor-compression cycle, COP/TR/EER, superheat vs subcooling, multi-pressure, air-cycle, absorption and steam-jet systems.',topics:[

TOPIC('Refrigeration basics & the vapor-compression cycle','Components, processes and the pH-diagram logic.',
SV('vcycle'),
P(`<b>Refrigeration</b> is the process of extracting heat from a lower-temperature source and transferring it to a higher-temperature sink. Methods: <b>mechanical (vapor compression)</b>, <b>air cycle</b>, <b>absorption</b>, <b>steam jet</b>, <b>ice</b>.`),
T(['Process','Device','Nature'],[['1→2','Compressor','Isentropic compression (vapor from the evaporator, low P → high P)'],['2→3','Condenser','Constant-pressure heat rejection (vapor → liquid)'],['3→4','Expansion device (throttle)','<b>Isenthalpic (h = const) — irreversible</b>'],['4→1','Evaporator','Constant-pressure heat absorption (liquid + vapor → vapor)']]),
T(['Expansion device','Notes'],[['Capillary tube','Small systems (domestic refrigerators)'],['Thermostatic expansion valve (TXV)','Controls superheat at evaporator exit'],['Float valve','Maintains liquid at a constant level (flooded systems)'],['Float switch','Closes at maximum level']]),
F('Performance',r`q_{RE}=h_1-h_4\qquad w_c=h_2-h_1\qquad COP=\dfrac{h_1-h_4}{h_2-h_1}\qquad Q_{cond}=h_2-h_3`),
F('Capacity units',r`1\ \text{TR}=3.516\ kW=211\ \tfrac{kJ}{min}=12{,}000\ \tfrac{Btu}{h}\qquad EER=\dfrac{Btu/h}{W}=3.412\,COP\qquad\dfrac{kW}{TR}=\dfrac{3.516}{COP}`),
WARN(`<b>Throttling is irreversible and isenthalpic</b> — it is the weakest link in the cycle; an expansion <i>turbine</i> would be reversible but is impractical for liquid.`)
),

TOPIC('Superheating, subcooling & terms','Degree of superheat/subcool and their effects; volumetric efficiency; heat exchanger.',
UL(`<b>Degree of superheat</b> = actual temperature entering the compressor − evaporator (saturation) temperature.`,`<b>Degree of subcooling</b> = condenser (saturation) temperature − actual temperature entering the expansion valve.`),
T(['Modification','Effect'],[['Subcooling the liquid','↑ refrigerating effect (h₃ lower) → ↑ COP; also prevents flash gas in the liquid line'],['Superheating the suction vapor','↑ refrigerating effect if the superheat is useful (inside the evaporator) but ↑ compressor work and specific volume; protects against liquid slugging'],['Liquid–suction heat exchanger','Subcools liquid with cold vapor — improves effect; use with caution']]),
F('Volumetric efficiency of the compressor',r`\eta_v=\dfrac{\text{actual volume flow at suction}}{\text{displacement rate}}\qquad\eta_{clearance}=1+c-c\left(\dfrac{v_1}{v_2}\right)`),
H('Definitions'),
UL(`<b>Refrigerant</b>: working fluid that absorbs heat in the evaporator by changing state from liquid to gas. <b>Primary</b> refrigerant undergoes the cycle (R-12, R-22, R-134a, R-717 NH₃, R-744 CO₂, R-290 propane); <b>secondary</b> (brine, glycol) carries cold from the evaporator to the load.`,`<b>Condenser types</b>: air-cooled (natural draft or forced draft), water-cooled, evaporative. <b>Compressor types</b>: reciprocating (small commercial), rotary, centrifugal (large), screw.`),
TIP(`Subcooling is <b>always</b> beneficial; superheating helps only if it occurs inside the refrigerated space. Both change the cycle on the P–h diagram: subcooling shifts point 3 to the left, superheat extends point 1 to the right.`)
),

TOPIC('Multi-pressure systems, air-cycle, absorption & steam-jet','Alternatives to the simple vapor-compression cycle.',
T(['System','Principle','Key points'],[
['Multi-pressure','Two or more low-side pressures (between expansion valve and compressor suction)','Uses a <b>flash tank</b>: heat balance m·h₃ = x·m·h_g + (1−x)m·h_f; reduces throttling loss'],
['Air-cycle','<b>Reverse Brayton</b> cycle — a gas (air) is the refrigerant; compression → cooling → expansion with work','The only commercial air-cooling process where a gas is the refrigerant throughout; ideal for <b>aircraft</b>'],
['Absorption','Replaces the compressor with an <b>absorber–generator</b> set; heat (steam, gas, solar) drives it','Refrigerant is absorbed by an absorbent; COP = Q_evap / Q_generator. NH₃–H₂O or LiBr–H₂O'],
['Steam-jet','<b>Water is the refrigerant</b>; boils at low pressure (vacuum) maintained by a steam ejector','Water boils rapidly at very low pressure, cooling the remaining water; used above 0 °C (chilled water)']]),
F('Absorption COP',r`COP_{abs}=\dfrac{Q_{evap}}{Q_{generator}+W_{pump}}\approx\dfrac{Q_{evap}}{Q_{generator}}`),
MEM(`<b>Absorption = heat-driven (no compressor, just a small pump). Air-cycle = air is the refrigerant (reverse Brayton). Steam-jet = water is the refrigerant.</b>`),
TIP(`Only the <b>refrigerant</b> changes phase in vapor-compression, absorption and steam-jet; the air cycle keeps the gas as a gas throughout — that’s the identifying feature.`)
)
]});

LIB.push({id:'aircon',c:'AIR CONDITIONING',n:'Air Conditioning & Cooling Towers',d:'Psychrometric terms, processes, bypass factor, sensible heat factor, cooling towers, dryers and evaporators.',topics:[

TOPIC('Psychrometric terms that confuse everyone','Dry-bulb, wet-bulb, dew point, humidity ratio, relative humidity and percent saturation.',
P(`<b>Air conditioning</b> is the automatic control of temperature, humidity, purity and movement of air in a space. <b>Psychrometrics</b> studies the properties of moist air.`),
T(['Term','Meaning','Order for unsaturated air'],[
['Dry-bulb temperature (tdb)','Actual air temperature (ordinary thermometer)','Highest'],
['Wet-bulb temperature (twb)','Wetted-wick thermometer; temperature of air in an <b>adiabatic saturation</b> process','Middle'],
['Dew-point temperature (tdp)','Temperature at which water vapor starts to <b>condense</b> (constant-pressure cooling); = Tsat at the vapor pressure','Lowest'],
['Wet-bulb depression','tdb − twb','0 when saturated']]),
T(['Humidity measure','Definition','Formula'],[
['Humidity ratio (specific humidity) W','kg water vapor per kg dry air','W = 0.622 Pv/(P − Pv)'],
['Relative humidity φ','Actual vapor pressure ÷ saturation vapor pressure at the same tdb','φ = Pv/Pg'],
['Percent saturation (degree of saturation, percentage humidity) μ','Actual humidity ratio ÷ humidity ratio of <b>saturated</b> air at the same tdb and P','μ = W/Ws']]),
F('Enthalpy and specific volume of moist air (per kg dry air)',r`h=1.006\,t+W(2501+1.86\,t)\ \tfrac{kJ}{kg}\qquad v=\dfrac{R_aT}{P-P_v}`),
WARN(`<b>Relative humidity ≠ percent saturation.</b> RH compares <i>vapor pressures</i>; percent saturation compares <i>humidity ratios</i>. They are close but not equal (percent saturation is slightly lower than RH, except at 0 and 100 %).`),
MEM(`For unsaturated air: <b>tdb &gt; twb &gt; tdp</b>. At saturation (100 % RH) all three are equal.`),
TIP(`Dew point = “surface temperature where it sweats”. If a cooling coil is colder than the air’s dew point, dehumidification occurs.`)
),

TOPIC('Psychrometric processes & coil factors','Heating, cooling, humidifying, dehumidifying, mixing, bypass factor and sensible heat factor.',
T(['Process','Path on psychrometric chart','Result'],[
['Sensible heating','Horizontal → right','↑ tdb, W constant, RH ↓'],
['Sensible cooling','Horizontal → left','↓ tdb, W constant, RH ↑ (until the dew point)'],
['Humidifying (isothermal)','Vertical ↑','W ↑, tdb ≈ const (steam)'],
['Adiabatic humidifying / evaporative cooling','Along constant twb, up-left','W ↑, tdb ↓'],
['Cooling and dehumidifying','Down-left to the coil/ADP line','tdb ↓ and W ↓'],
['Heating and humidifying (cooling tower air)','Up-right','Both ↑'],
['Chemical dehumidification','Along constant h roughly, down-right','W ↓, tdb ↑'],
['Adiabatic mixing of two airstreams','Straight line between the two states','m₁h₁ + m₂h₂ = (m₁+m₂)h₃ and m₁W₁ + m₂W₂ = (m₁+m₂)W₃']]),
F('Coil factors',r`BF=\dfrac{t_{out}-t_{coil}}{t_{in}-t_{coil}}\qquad CF=1-BF`),
UL(`<b>Bypass factor (BF)</b>: fraction of air that passes through the coil <b>without contacting</b> the coil surface. Better coils → lower BF.`,`<b>Apparatus dew point (ADP)</b>: the effective coil-surface temperature.`),
F('Heat loads and ratios',r`Q_{sensible}=\dot m\,c_{pa}\,\Delta t\qquad Q_{latent}=\dot m\,\Delta W\,h_{fg}\qquad SHF=\dfrac{Q_s}{Q_s+Q_l}\ (\text{room sensible heat factor, RSHF})`),
UL(`<b>Grand sensible heat factor (GSHF)</b> uses the totals including outdoor air loads; <b>room sensible heat factor</b> uses the room loads only.`),
MEM(`<b>BF = By-passed fraction.</b> SHF = Sensible share of the Heat. 1 ton of air-conditioning = 1 TR = 3.516 kW.`)
),

TOPIC('Cooling towers','Range, approach, makeup water and tower types.',
P(`A <b>cooling tower</b> rejects heat by evaporative cooling of condenser water. Hot water is distributed at the top, falls over fill into the basin, cooled by atmospheric air.`),
F('Performance terms',r`\text{Range}=t_{hot}-t_{cold}\qquad\text{Approach}=t_{cold}-t_{wb,in}\qquad\eta=\dfrac{\text{Range}}{\text{Range}+\text{Approach}}`),
F('Water balance (makeup = evaporation + drift + blowdown)',r`\dot m_{makeup}=\dot m_{evap}+\dot m_{drift}+\dot m_{blowdown}\qquad\dot m_{evap}=\dot m_{air}(W_2-W_1)`),
T(['Type','How air moves'],[['Natural draft','Tall hyperbolic stack; density difference creates the draft; no fans'],['Mechanical draft — forced','Fan at the bottom <b>pushes</b> air into the tower'],['Mechanical draft — induced','Fan at the top <b>pulls</b> air through; most popular (two or more fans on top)'],['Spray pond / cooling pond','Man-made water body; cooling by spray']]),
UL(`<b>Drift eliminators</b> prevent water droplets and mist from leaving the tower.`,`<b>Approach can never be zero</b> (water can’t cool below the wet-bulb); <b>range</b> is set by the heat load and flow.`),
MEM(`<b>Range = Run of the water (hot − cold). Approach = Air’s limit (cold − wet-bulb).</b>`)
),

TOPIC('Dryers, evaporators & moisture terms','Moisture content bases and evaporator economy.',
UL(`<b>Bone-dry weight</b>: constant final weight of a hygroscopic substance after drying out. <b>Gross weight</b> = bone-dry + moisture.`),
F('Moisture content',r`\%MC_{wet\ basis}=\dfrac{W_{water}}{W_{gross}}\times100\qquad\%MC_{dry\ basis}=\dfrac{W_{water}}{W_{bone\ dry}}\times100`),
T(['Dryer class','Notes'],[['Direct (convection)','Hot gas contacts the material (rotary, tray, tunnel, spray)'],['Indirect (conduction)','Heated surface (drum, steam-tube rotary)'],['Radiation/dielectric','Infrared, microwave']]),
H('Evaporators'),
P(`<b>Evaporators</b> remove water from a liquid (e.g., sugar juice) or produce distilled water by condensing the steam.`),
F('Capacity and economy',r`\text{economy}=\dfrac{\text{kg vapor evaporated}}{\text{kg steam supplied}}\qquad\text{multiple-effect economy}\approx\text{number of effects}`),
UL(`<b>Boiling-point rise</b> (elevation) from dissolved solids reduces the effective temperature difference.`),
TIP(`Wet basis vs dry basis: wet-basis moisture can never exceed 100 %; dry-basis can.`)
),

TOPIC('Cranes, conveyors, pipes & fire protection','Quick-reference terms from your Industrial Plant notes.',
H('Hoisting and conveying'),
T(['Equipment','Notes'],[
['Crane','Machine for lifting/lowering a load and moving it; bridge (overhead) cranes run on parallel elevated runways; boom, telescopic or fixed arm'],
['Belt conveyor','Continuous, troughed belt; high capacities (coal, ores, copra)'],
['Screw conveyor','Endless helicoid screw in a trough (pulverized coal, flour, grains)'],
['Bucket elevator','Buckets on a chain/belt lift materials vertically'],
['Flight (chain) conveyor','Metal flights attached to a chain drag material in a trough'],
['Bumper / limit stop','Cushioning device minimizing shock; limit device stops motion beyond a point']]),
H('Pipes'),
UL(`<b>Pipe vs tube</b>: pipe has a round section conforming to nominal pipe size and schedule; <b>nominal size</b> is a label, not the exact diameter.`,`<b>Black pipe</b>: steel pipe not galvanized. <b>Galvanized pipe</b>: zinc-coated. <b>Wrought</b> = worked (wrought steel/wrought iron pipe). <b>Cast iron</b>: drainage, resistant to corrosion and abrasion.`,`<b>Mill length / random length</b>: pipe supplied in whatever length comes off the mill. <b>Bell-and-spigot</b>: common joint in cast-iron pipe; <b>butt weld</b>: welded joint of ends.`),
H('Fire protection'),
T(['Class','Fire involves'],[['A','Ordinary combustibles — wood, cloth, paper, rubber, plastics'],['B','Flammable liquids and gases'],['C','Energized electrical equipment'],['D','Combustible metals (Mg, Na, K, Ti)'],['K','Cooking oils and fats']]),
UL(`<b>Dry standpipe</b>: pipes not normally filled with water; <b>wet standpipe</b>: always filled. Sprinklers, hose reels and fire pumps are the main systems.`,`Water is used on class A; foam/CO₂/dry chemical on class B; non-conducting agents (CO₂, dry chemical) on class C; special dry powder on class D.`),
TIP(`Fire class memory: <b>A = Ash (ordinary combustibles), B = Barrel (flammable liquids and gases), C = Current (electrical), D = Dangerous metals, K = Kitchen (cooking oils).</b>`)
)
]});
