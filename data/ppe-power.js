LIB.push({id:'cycles',c:'CYCLES',n:'Gas Power Cycles & Engines',d:'Otto, Diesel, dual and Brayton cycles, engine efficiencies and gas turbine improvements.',topics:[

TOPIC('Engine basics: ECE vs ICE, SI vs CI','External vs internal combustion, spark vs compression ignition, 2-stroke vs 4-stroke.',
T(['Term','Meaning'],[
['External combustion engine (ECE)','Heat is produced <b>outside</b> the work-producing unit; combustor is separate. Example: steam engine, steam turbine plant'],
['Internal combustion engine (ICE)','Combustion happens <b>inside</b> the work unit; products of combustion become the working fluid'],
['Heat engine','Converts heat to mechanical work using a working fluid'],
['Spark-ignition (SI) engine','Air–fuel mixture is taken in; <b>gasoline</b>; ignited by a spark. Ideal cycle: <b>Otto</b>'],
['Compression-ignition (CI) engine','Air alone is compressed; fuel injected; ignites by the heat of compression. Ideal cycle: <b>Diesel</b> (dual for modern engines)']]),
T(['','Otto','Diesel'],[['Heat addition','Constant volume','Constant pressure'],['Ignition','Spark','Compression (self-ignition)'],['Compression ratio','6–10','14–22 (higher)'],['Fuel rating','Octane number','Cetane number'],['Efficiency at the same r','<b>Higher</b>','Lower — but diesel can use a much higher r so it is more efficient in practice']]),
UL(`<b>Four-stroke</b>: intake, compression, power, exhaust = 2 revolutions per power stroke. <b>Two-stroke</b>: one power stroke every revolution.`,`Piston displacement per cylinder = (π/4)D²L; per minute = (π/4)D²L·N·n_cyl / (1 for 2-stroke, ½ for 4-stroke).`),
MEM(`<b>Otto = constant Volume (“O-tto”, “V” for spark), Diesel = constant Pressure.</b> <b>Dual (Sabathe, limited-pressure) = both.</b> Octane for gasoline, Cetane for diesel.`)
),

TOPIC('Otto, Diesel and dual cycles','Processes and efficiency formulas.',
T(['Cycle','Processes'],[
['Otto','1-2 isentropic compression · 2-3 constant-volume heat addition · 3-4 isentropic expansion · 4-1 constant-volume heat rejection'],
['Diesel','1-2 isentropic compression · 2-3 constant-pressure heat addition · 3-4 isentropic expansion · 4-1 constant-volume heat rejection'],
['Dual (limited pressure, Sabathe, mixed)','Heat added partly at constant V and partly at constant P — a more realistic model of modern diesels']]),
F('Efficiencies (r = compression ratio, rc = cutoff ratio = V₃/V₂)',r`\eta_{Otto}=1-\dfrac{1}{r^{\,k-1}}\qquad\eta_{Diesel}=1-\dfrac{1}{r^{\,k-1}}\left[\dfrac{r_c^{\,k}-1}{k(r_c-1)}\right]`),
F('Net work and mean effective pressure',r`W_{net}=MEP\,(V_{max}-V_{min})`),
UL(`<b>Air-standard assumptions</b> (cold-air standard): working fluid is air behaving as an ideal gas with constant specific heats at 25 °C; all processes reversible; combustion replaced by heat addition; exhaust replaced by heat rejection.`,`In the Diesel cycle, as cutoff ratio rc → 1 the efficiency approaches the Otto efficiency. Efficiency <b>increases with r</b>.`),
TIP(`For the Otto cycle the efficiency depends only on r and k, not on the heat added. For Diesel, a larger cutoff ratio (more fuel) <b>lowers</b> efficiency.`)
),

TOPIC('Engine performance & efficiencies','Indicated, brake, friction power and the efficiencies used in diesel plants.',
F('Powers',r`IP=\dfrac{P_{mi}\,L\,A\,N\,n_c}{k_s}\qquad BP=2\pi TN\qquad FP=IP-BP`),
F('Efficiencies',r`\eta_m=\dfrac{BP}{IP}\qquad\eta_{brake\ thermal}=\dfrac{BP}{m_f\,HV}\qquad\eta_{indicated\ thermal}=\dfrac{IP}{m_f\,HV}\qquad\eta_{overall}=\eta_{gen}\times\eta_{brake\ thermal}`),
F('Specific fuel consumption and heat rate',r`bsfc=\dfrac{m_f}{BP}\ (\text{kg/kWh})\qquad\text{heat rate}=\dfrac{\text{heat input}}{\text{kWh}}\ (\text{kJ/kWh})=\dfrac{3600}{\eta}`),
UL(`<b>Mechanical efficiency</b> = BP/IP. <b>Volumetric efficiency</b> = actual air intake ÷ piston displacement.`,`<b>Indicated</b> power is measured from the <b>engine indicator</b> (P–V diagram); <b>brake</b> power from a <b>dynamometer / prony brake</b> (torque × speed).`,`Engines at higher elevation lose power (lower air density).`),
H('Diesel power plant — items in your notes'),
T(['Item','Function'],[['Governor','Controls engine speed under varying load'],['Purifier','Purifies fuel oil and lube oil (removes water/sediment)'],['Injector (atomizer)','Atomizes fuel into a fine spray'],['Engine indicator','Traces the actual P–V diagram'],['Tachometer','Measures speed'],['Dynamometer','Measures torque / brake power'],['Thermocouple','Measures temperature (two dissimilar metals joined at one end)'],['Pressure regulator','Keeps pressure constant by controlling the suction valve']]),
TIP(`Diesel engines are an excellent prime mover for small-to-medium electric plants (low fuel cost, quick start-up). For the heat balance (useful work, exhaust, jacket water, radiation), see the table in your notes — it always sums to 100 % of the fuel’s heating value.`)
),

TOPIC('Gas turbine (Brayton) cycle','Processes, efficiency, back-work ratio and the improvements.',
P(`The <b>Brayton (Joule) cycle</b> is the ideal cycle of the gas turbine: <b>1-2 isentropic compression → 2-3 isobaric heat addition → 3-4 isentropic expansion → 4-1 isobaric heat rejection</b> (open cycle exhausts to the atmosphere; closed cycle recirculates the gas).`),
F('Ideal efficiency (rp = pressure ratio)',r`\eta=1-\dfrac{1}{r_p^{(k-1)/k}}\qquad w_{net}=w_T-w_C\qquad BWR=\dfrac{w_C}{w_T}`),
F('Component efficiencies',r`\eta_C=\dfrac{h_{2s}-h_1}{h_{2a}-h_1}\qquad\eta_T=\dfrac{h_3-h_{4a}}{h_3-h_{4s}}`),
UL(`<b>Back-work ratio</b> is high (40–60 %) — most of the turbine output drives the compressor.`,`Gas turbines are lighter, more compact and start fast; they use air as the working fluid and no boiler or condenser.`),
H('Improvements'),
T(['Method','What it does','Result'],[
['Regeneration','Exhaust heat preheats the compressed air','↑ thermal efficiency (needs T₄ &gt; T₂)'],
['Intercooling (multi-stage compression)','Cools air between compressor stages','↓ compressor work, ↑ net work'],
['Reheat (multi-stage expansion)','Re-heats gas between turbine stages','↑ turbine work, ↑ net work'],
['Combined (intercool + reheat + regeneration)','All three','Efficiency approaching Ericsson cycle']]),
WARN(`<b>Reheat and intercooling alone do not raise efficiency much</b> — they raise net work. Efficiency rises mainly with <b>regeneration</b> (which cuts the heat required). Without regeneration, reheat actually lowers efficiency slightly.`),
TIP(`For equal pressure ratio in each stage of a multi-stage compressor, intermediate pressure P_i = √(P₁ P₂) (two stages) for minimum work.`)
),

TOPIC('Other cycles: Carnot, Stirling, Ericsson','Two isothermal processes with regeneration.',
T(['Cycle','Processes','Notes'],[
['Carnot','2 isothermal + 2 isentropic','Same η as the others if between the same T limits; impractical'],
['Stirling','2 isothermal + 2 <b>constant-volume</b> (with regeneration)','External combustion; η = Carnot (with perfect regeneration)'],
['Ericsson','2 isothermal + 2 <b>constant-pressure</b> (with regeneration)','External combustion; η = Carnot (with perfect regeneration)']]),
TIP(`Stirling and Ericsson both reach Carnot efficiency <b>only</b> with perfect regeneration. The words “isothermal heat addition/rejection” point to Carnot, Stirling or Ericsson.`)
)
]});

LIB.push({id:'fuel',c:'FUELS',n:'Fuels & Combustion',d:'Fuel classes, coal analysis, heating values, oil properties, octane/cetane and combustion air.',topics:[

TOPIC('Fuels & combustion basics','Solid, liquid and gaseous fuels; coal rank and grade.',
P(`A <b>fuel</b> releases heat on combustion. <b>Combustion</b> is the chemical union of fuel with oxygen — an exothermic reaction fast enough to liberate useful heat.`),
T(['Class','Examples'],[['Solid','Coal, coke, peat, briquettes, wood, charcoal, bagasse and waste products'],['Liquid','Petroleum and derivatives (gasoline, kerosene, diesel, fuel oil), synthetic liquid fuels, shale oil, alcohols'],['Gaseous','Natural gas, manufactured/by-product gases, LPG (propane and butane)'],['Nuclear','Natural uranium, thorium']]),
H('Coal classification'),
UL(`<b>By rank</b> (degree of metamorphism): <b>peat → lignite → sub-bituminous → bituminous → semi-anthracite → anthracite</b>. Higher rank = more fixed carbon, less volatile matter and moisture, higher heating value.`,`<b>By grade</b>: size, calorific value, ash, ash-softening temperature and sulfur.`),
H('Coal analysis'),
T(['','Proximate analysis','Ultimate analysis'],[['Determines','Moisture, volatile matter, fixed carbon, ash (the 4th by difference)','Percent C, H, O, N, S (and ash)'],['Method','Heating the sample in stages; moisture at ≈ 105 °C (220–230 °F) for 1 h; ash at 1290–1380 °F','Chemical analysis']]),
MEM(`<b>Proximate = Practical (4 items: M-V-F-A)</b>, <b>Ultimate = elements (C-H-O-N-S).</b> Fixed carbon = 100 − (M + VM + Ash).`)
),

TOPIC('Heating value & oil properties','HHV vs LHV and flash point, fire point, pour point, cloud point and the rest.',
T(['','Higher (gross) heating value, HHV','Lower (net) heating value, LHV'],[['Water in combustion products','Condensed — in the <b>liquid</b> state','Remains as <b>vapor</b>'],['Includes latent heat of vaporization','Yes','No'],['Value','Higher','Lower: LHV = HHV − 2442(9H + M) kJ/kg']]),
F('Dulong (kJ/kg, mass fractions of C, H, O, S)',r`HHV=33{,}820\,C+144{,}212\left(H-\dfrac O8\right)+9{,}304\,S`),
H('Oil and grease terms'),
T(['Term','Meaning'],[
['Flash point','Temperature at which oil gives off vapor that <b>burns momentarily</b> when ignited'],
['Fire point','Temperature at which vapor burns <b>continuously</b> (always higher than the flash point)'],
['Pour point','Temperature at which oil will no longer pour freely'],
['Cloud point','Temperature at which <b>paraffin (wax) separates</b> from the oil'],
['Dropping point','Temperature at which <b>grease melts</b>'],
['Aniline point','Temperature at which equal parts of oil and aniline dissolve in each other (indicates aromatics)'],
['Conradson number','Carbon residue after destructive distillation, % by weight'],
['Octane number','Ignition quality of <b>gasoline</b> = % by volume of iso-octane in the reference mixture'],
['Cetane number','Ignition quality of <b>diesel</b> = % cetane in the standard fuel'],
['Viscosity index','How much viscosity changes with temperature (high VI = small change)']]),
MEM(`<b>Flash first, Fire later</b> (flash &lt; fire). <b>Octane = resists knocking (gasoline). Cetane = ignites easily (diesel)</b> — opposite qualities.`),
WARN(`Higher octane means <b>greater resistance to knock</b>; higher cetane means <b>shorter ignition delay</b>. A fuel good for one is poor for the other.`)
),

TOPIC('Combustion air & flue gas','Theoretical air, excess air and gas analysis basics.',
F('Theoretical air–fuel ratio (kg air per kg fuel; mass fractions)',r`\dfrac{A}{F}_{th}=11.5\,C+34.5\left(H-\dfrac O8\right)+4.3\,S`),
F('Excess air and equivalence',r`\%\text{ excess air}=\dfrac{\text{actual air}-\text{theoretical air}}{\text{theoretical air}}\times100\qquad\text{actual air}=(1+e)\times\text{theoretical}`),
UL(`Air composition: by mass 23.2 % O₂, 76.8 % N₂; by volume 21 % O₂, 79 % N₂ (N₂/O₂ = 3.76 mol per mol).`,`Complete combustion: C → CO₂, H → H₂O, S → SO₂. Incomplete combustion gives CO.`,`Too little air → CO, smoke, soot, wasted fuel. Too much air → cools the furnace and carries heat out of the stack. <b>Optimum</b> is a small excess (10–20 % for oil/gas, more for coal).`),
H('Burners and firing — terms'),
UL(`<b>Draft</b>: pressure difference that moves the gases (natural: chimney; mechanical: forced-draft, induced-draft, balanced-draft).`,`<b>Forced draft fan</b> pushes air into the furnace; <b>induced draft fan</b> pulls gases out of the stack.`),
TIP(`CO₂ in the flue gas is highest at theoretical air and drops as excess air increases — use it as a check on combustion.`)
)
]});

LIB.push({id:'steam',c:'STEAM PLANT',n:'Steam Power Plant',d:'Rankine cycle, improvements, boilers, steam turbines (impulse vs reaction), efficiencies and plant terms.',topics:[

TOPIC('Rankine cycle (ideal and actual)','Processes, formulas and what changes in the real cycle.',
SV('rankine'),
T(['Process','Device','Type'],[['1→2','Turbine','Isentropic expansion (ideal) / irreversible adiabatic (actual)'],['2→3','Condenser','Constant-pressure heat rejection'],['3→4','Pump','Isentropic compression of liquid (tiny work)'],['4→1','Boiler','Constant-pressure heat addition']]),
F('Cycle formulas',r`w_T=h_1-h_2\qquad w_P=h_4-h_3=v_f(P_4-P_3)\qquad q_{in}=h_1-h_4`,r`\eta_{Rankine}=\dfrac{(h_1-h_2)-(h_4-h_3)}{h_1-h_4}\qquad\text{steam rate}=\dfrac{3600}{w_{net}}\ \dfrac{kg}{kW\cdot h}`),
F('Actual cycle',r`\eta_T=\dfrac{h_1-h_{2a}}{h_1-h_{2s}}\qquad\eta_P=\dfrac{h_{4s}-h_3}{h_{4a}-h_3}`),
UL(`<b>Theoretical computations neglect pump work</b>, because it is tiny compared to turbine work. In actual calculations it should not be neglected.`,`Turbine exit at 2 should be a wet mixture; moisture content must stay low (≈ &lt; 10–12 %) to protect blades.`),
H('Ways to improve Rankine efficiency'),
T(['Method','Effect on efficiency','Drawback'],[
['Lower condenser pressure','↑ (more work)','Limited by cooling-water temperature; more moisture at exit'],
['Raise boiler pressure','↑','More moisture at turbine exit; stronger (costly) equipment'],
['Superheat the steam','↑','Metallurgical limit on temperature'],
['Reheat','↑ slightly; mostly reduces moisture, ↑ work','Extra cost'],
['Regeneration (feedwater heating)','↑','Extra heaters'],
['Combined cycle / cogeneration','↑↑ overall use of energy','Complexity']]),
TIP(`Pump work: w_P = v_f ΔP — use v_f at condenser pressure (≈ 0.001 m³/kg for water). Quick check: 10 MPa raises w_P to only ~10 kJ/kg compared with ~1000 kJ/kg turbine work.`)
),

TOPIC('Reheat, regenerative and combined cycles; cogeneration','What each improvement does and the open vs closed feedwater heater.',
T(['Cycle','Description','Why'],[
['Reheat','Steam is expanded in HP turbine, returned to the boiler (reheater), then expanded in LP turbine','Reduces moisture, increases work and slightly increases efficiency'],
['Regenerative','Bleeds steam from the turbine to heat the feedwater','Raises average temperature of heat addition → ↑ efficiency'],
['Reheat-regenerative','Both','Standard in modern plants'],
['Combined gas–steam','Exhaust of a gas turbine (Brayton) supplies heat to a steam (Rankine) cycle through a heat-recovery steam generator','Efficiency ≈ 55–60 %'],
['Cogeneration','Production of more than one useful energy form (process heat and electricity) from the same fuel','Total energy utilization may exceed 80 %']]),
T(['Feedwater heater','How it works','Pump needed?'],[['Open (direct contact)','Bled steam <b>mixes</b> with feedwater; leaves as saturated liquid','Yes — one pump for each open heater'],['Closed (surface)','Heat transferred through tube walls — streams do not mix; drains cascade back','No extra pump for the drain (trap/throttle)']]),
F('Mass fraction bled to an open heater (y)',r`y=\dfrac{h_f-h_{in}}{h_{bleed}-h_{in}}`),
MEM(`<b>Reheat = for dryness. Regeneration = for efficiency.</b> “Reheat gets rid of Rain, Regeneration Raises Rate (efficiency).”`),
TIP(`Cogeneration: a back-pressure turbine exhausts at process-steam pressure — the heat is not wasted to the condenser.`)
),

TOPIC('Steam generators (boilers)','Fire-tube vs water-tube, types, accessories, capacity and efficiency.',
T(['','Fire-tube boiler','Water-tube boiler'],[
['Hot gases flow','<b>Inside</b> the tubes','<b>Outside</b> the tubes'],['Water is','Outside the tubes (in the shell)','<b>Inside</b> the tubes'],['Pressure / capacity','Low pressure, small capacity — cheapest','High pressure and capacity, quick steaming, safer against explosion'],['Examples','Locomotive, Scotch marine, HRT','Babcock & Wilcox, Stirling, power-plant boilers']]),
T(['Boiler component','Function'],[
['Furnace / water walls','Combustion; water walls absorb radiant heat'],['Superheater','Raises steam above saturation temperature'],['Reheater','Reheats steam after the HP turbine'],['Economizer','Heats the <b>feedwater</b> using flue gas'],['Air preheater','Heats the <b>combustion air</b> using flue gas'],['Steam drum','Separates steam from water']]),
UL(`<b>Power boiler</b>: generates steam at more than 15 psig (≈ 1.055 kg/cm² gage). <b>Heating boiler</b>: low-pressure steam/hot water for heating.`,`<b>Boiler setting</b>: brickwork/refractory around the boiler; expansion joints are provided vertically and horizontally.`),
H('Capacity and efficiency'),
F('Boiler horsepower, equivalent evaporation, factor of evaporation',r`1\ \text{BHP}=34.5\ \tfrac{lb}{h}\ \text{from and at }212^\circ F=15.65\ \tfrac{kg}{h}=9.81\ kW\ (33{,}475\ \tfrac{Btu}{h})`,r`m_{eq}=\dfrac{m_s(h_s-h_{fw})}{2257}\qquad FE=\dfrac{h_s-h_{fw}}{2257}\quad(\text{from and at }100^\circ C)`),
F('Boiler efficiency',r`\eta_{boiler}=\dfrac{m_s(h_s-h_{fw})}{m_f\,HHV}\qquad\eta_{net}=\dfrac{m_s(h_s-h_{fw})-\text{auxiliary power}}{m_f\,HHV}`),
UL(`Include reheat (m_r(h_r2 − h_r1)) and blowdown terms in the output when given.`,`Boiler-room rules in your notes: no part of the steam generator should be closer than 2 m from any wall; rooms need two doors at opposite ends.`),
WARN(`Don’t mix <b>economizer</b> (feedwater) with <b>air preheater</b> (air), nor <b>superheater</b> (steam only) with <b>reheater</b> (steam that has already done work).`)
),

TOPIC('Steam turbines: impulse vs reaction','Blade types, compounding (Curtis, Rateau) and the difference at a glance.',
SV('impreac'),
P(`A <b>steam turbine</b> converts the heat energy of steam into mechanical work by expansion through one or more stages. Principal parts: <b>rotor</b>, <b>casing</b>, <b>bearings</b>, <b>shaft seals</b>, <b>steam control (governing)</b> and <b>oil system</b>.`),
T(['','Impulse turbine','Reaction turbine'],[
['Pressure drop','Occurs <b>only in the stationary nozzles</b>','Occurs in <b>both</b> stationary and moving blades'],
['Blades','Symmetrical (inlet = exit angle), no pressure change across them','Aerofoil-shaped (like a nozzle), pressure falls while steam passes'],
['Steam expands in','The nozzle','The blading'],
['Admission','Partial (steam hits part of the circumference)','Full (all around)'],
['Degree of reaction R','0','≈ 0.5 (Parsons)'],
['Optimum blade-speed ratio u/V₁','cos α / 2 (single stage)','cos α'],
['Size per stage','Larger drop per stage → fewer stages; compact','Smaller drop per stage → many stages; longer'],
['Examples','De Laval, Curtis, Rateau','Parsons']]),
H('Compounding of impulse turbines'),
T(['Stage','What happens'],[
['<b>Velocity-compounded (Curtis)</b>','One nozzle with a large pressure drop (big velocity), followed by <b>several rows of moving blades with fixed blades between</b> that take the velocity out in steps'],
['<b>Pressure-compounded (Rateau)</b>','<b>Several sets of nozzles</b>, each with a small pressure drop; velocity is completely absorbed in each row of moving blades']]),
H('Cylinder arrangement'),
UL(`<b>Single cylinder</b>, <b>double-flow</b> (steam enters the center and splits in opposite directions).`,`<b>Tandem-compound</b>: HP single-flow connected to a double-flow LP on the <b>same shaft</b>. <b>Cross-compound</b>: the HP and LP are on <b>different shafts</b>.`,`<b>Condensing</b> turbines exhaust to a condenser vacuum; <b>back-pressure (non-condensing)</b> exhaust at process pressure (cogeneration); <b>extraction</b> turbines bleed steam for heating.`),
MEM(`<b>Impulse = Immediate drop (nozzle). Reaction = Reaction in every row.</b> Curtis = Compounded in Velocity (Curtis→Chain of velocity). Rateau = Reduces pressure Row by row.`),
WARN(`In an impulse stage the <b>moving blades do not change the steam pressure</b>; the water/steam jet’s <b>kinetic energy</b> is converted. In a reaction stage, a <b>pressure drop across the moving blades</b> provides additional thrust (like a rocket).`)
),

TOPIC('Turbine efficiencies & Willans line','Stage, engine and thermal efficiency; the straight-line steam-consumption relation.',
SV('hs','Real turbines always generate entropy: h₂a is above h₂s.'),
F('Turbine work and power output',r`W_T'=\dot m_s(h_1-h_{2s})\ (\text{ideal})\qquad W_T=\dot m_s(h_1-h_{2a})=W_T'\,\eta_{st}`,r`P_{turbine}=\dot m_s(h_1-h_2)\,\eta_T\qquad\eta_T=\eta_{st}\times\eta_m\qquad P_{gen}=\dot m_s(h_1-h_2)\eta_T\eta_e`),
F('Efficiencies',r`\eta_{brake\ thermal}=\dfrac{\text{turbine output}}{\dot m_s(h_1-h_{f2})}\qquad\eta_{combined}=\dfrac{\text{generator output}}{\dot m_s(h_1-h_{f2})}\qquad\eta_{Rankine}=\dfrac{h_1-h_2}{h_1-h_{f2}}`),
F('Stage efficiency (measures irreversible entropy increase)',r`\eta_{st}=0.94\,(BE)-(2\text{–}5\%)\ \text{(rotation and leakage)}\qquad\eta_{st,moist}=\eta_{st}-ME,\ \ ME=(1-x)+\dfrac{\Delta h_i}{3490}`),
H('Power ratings'),
UL(`<b>Internal power</b> = torque × rotor speed. <b>Nominal rating</b>: declared capacity expected as the maximum load.`,`<b>Capability</b>: manufacturer’s guaranteed maximum continuous output of a clean turbine. <b>Overload capacity</b> = capability − rating.`),
H('Willans line'),
P(`The <b>Willans line</b> is a <b>straight line</b> relating steam consumption to load for a steam turbine-generator: <b>m_s = (slope)·Load + b</b>, with the no-load steam consumption b ≈ 10 % of the full-load steam flow (your example). Use two data points (no-load, full-load) to write the line, then substitute the partial load.`),
F('Example',r`\dot m_{s,full}=6\times5000\ \tfrac{kg}{h}=30{,}000;\ \ \dot m_{s,no\ load}=0.1\times30{,}000=3000\ \Rightarrow\ \dot m_s(3000\text{ kW})=3000+\dfrac{30000-3000}{5000}(3000)=19{,}200\ \tfrac{kg}{h}`),
TIP(`Willans line = “linear interpolation”. Steam rate (kg/kWh) is NOT constant with load, but total steam flow is linear in load.`)
),

TOPIC('Steam plant auxiliaries','Condensers, feedwater pumps, deaerators, fans and chimneys — terms in your notes.',
T(['Item','Function'],[
['Condenser','Condenses exhaust steam and keeps a vacuum so the turbine expands to low pressure; surface type (cooling water in tubes) vs jet/direct-contact'],
['Feedwater pump','Raises feedwater pressure to boiler pressure (often a multistage centrifugal)'],
['Deaerator','Removes dissolved oxygen/CO₂ (prevents corrosion); doubles as an open feedwater heater'],
['Cooling tower','Rejects condenser heat to the atmosphere by evaporative cooling'],
['Air ejector / vacuum pump','Removes non-condensable gases from the condenser'],
['Fans, chimney','Provide draft and dispose of flue gases at height'],
['Foundation','Part of a structure that transmits loads to the supporting soil; monolithic or block foundations for machines']]),
F('Air/gas power (fans)',r`hp_{air}=\dfrac{Q\,\Delta P}{\eta}`),
TIP(`Condenser vacuum lowers P₂ and raises the Rankine efficiency — but the limit is the saturation pressure of the cooling-water temperature.`)
)
]});

LIB.push({id:'hydro',c:'HYDRO',n:'Hydroelectric Power & Turbines',d:'Impulse vs reaction hydraulic turbines (Pelton, Francis, Kaplan, propeller), selection by head, performance and plant parts.',topics:[

TOPIC('Hydro plant: components & types','Dam, penstock, surge chamber, draft tube and the plant classification by head.',
P(`<b>Hydroelectric power</b> is produced by falling water that rotates a turbine: the potential energy of water at a high level is converted to mechanical energy by the turbine. Most hydro plants cope with <b>peak load</b> (easily started and stopped).`),
T(['Component','Function'],[
['Reservoir','Stores water (rainy season) for the dry period'],['Dam','Concrete structure enclosing the reservoir; stores water and creates head'],['Spillway','A weir that discharges excess water to maintain the plant’s head'],
['Intake / trash rack','Racks or screens prevent trash and debris entering the penstock/runner'],['Silt sluice','Collects and discharges mud'],
['Penstock','Conduit leading water from reservoir to turbine'],['Tailrace','Channel carrying water from turbine to the tailwater'],
['Surge tank / chamber','Standpipe at atmospheric pressure attached to the penstock; <b>reduces water hammer</b> when turbine load drops'],['Water hammer','Pressure surge from sudden stoppage of flow in a pipe'],
['Wicket gates','Control the <b>power and speed</b> of the turbine (guide vanes)'],['Jet deflector (impulse)','Minimizes speed rise after sudden load rejection'],
['Draft tube (reaction)','Connects turbine outlet to tailwater; recovers energy head and lets the turbine sit above tailwater'],['Tailwater','Water discharged from the turbine']]),
H('Plant types'),
T(['Type','Description'],[
['Run-of-the-river','Low head; uses the natural flow with a pondage (water behind the dam) — little storage'],
['Storage (reservoir)','Seasonal storage for steady output'],
['Pumped-storage (hydraulic accumulator)','Uses off-peak energy to pump water uphill, then generates extra energy at peak load']]),
T(['Classification by head','Head'],[['Low','6 – 30 m'],['Medium','30 – 150 m'],['High','150 m and above']]),
UL(`<b>Medium and low head plants use reaction turbines; high head plants use impulse turbines.</b>`),
TIP(`Pumped storage = a battery: <b>charge</b> (pump) at night when power is cheap, <b>discharge</b> (turbine) at peak.`)
),

TOPIC('Impulse vs reaction hydraulic turbines','The difference, when each is used, and the quick comparison.',
SV('select'),
T(['','Impulse turbine (Pelton)','Reaction turbine (Francis, Kaplan, propeller)'],[
['Energy form at runner','All <b>kinetic</b> energy of a high-velocity jet','Combined <b>pressure and velocity</b> energy'],
['Water in contact with runner','Only a small part of the circumference at an instant (jet at atmospheric pressure)','Water <b>fills</b> the runner and all passages'],
['Casing','Not under pressure (open)','Pressurized casing / scroll'],
['Draft tube','<b>NO draft tube</b>','<b>Has draft tube</b> (up to ≈ 5 m / 15 ft above tailwater)'],
['Head','<b>High</b> (≥ 150 m / 1300 ft+), low flow','Low and medium head, large flow'],
['Flow direction','Tangential','Radial/mixed (Francis), axial (Kaplan, propeller)'],
['Specific speed','Low','Medium to high'],
['Efficiency (your notes)','80 – 90 %','85 – 90 % overall; Francis 90–94 %, Kaplan ≈ 93 %, propeller ≈ 80 %'],
['Head formula','h = P/γ + V²/2g','h = P/γ + z + (V_A² − V_B²)/2g']]),
H('When to use which (selection by net head — your notes)'),
T(['Net head','Turbine'],[['Up to 70 ft','Propeller type'],['70 – 110 ft','Propeller / Francis'],['110 – 800 ft','Francis'],['800 – 1300 ft','Impulse / Francis'],['1300 ft and above','Impulse (Pelton)']]),
MEM(`<b>HIGH head → Pelton (P = Peak of the mountain). MEDIUM → Francis (F = Fair, in the middle). LOW head, large flow → Kaplan/Propeller (K = Kiddie-pool, almost flat).</b> Head goes <b>Pelton ⟶ Francis ⟶ Kaplan = High ⟶ Low</b>; flow goes the other way.`),
WARN(`<b>The Pelton wheel is not “the same as” a waterwheel</b>: it is an impulse turbine, working at atmospheric pressure, <b>above</b> tailwater with <b>no draft tube</b>. If a question mentions a draft tube, the turbine is a reaction type.`)
),

TOPIC('Pelton, Francis, Kaplan & propeller in detail','Parts, features, flow path and the difference between Kaplan and propeller.',
T(['Turbine','Named after / alias','Type','Head','Flow path','Key features'],[
['Pelton','Lester Pelton; tangential wheel','Impulse','Highest (≥ 150 m)','Tangential, jet strikes buckets','Nozzle with <b>spear (needle) valve</b>, double-cup buckets, <b>jet deflector</b>, multi-jet for more power; excellent part-load efficiency; no draft tube'],
['Francis','James B. Francis','Reaction','Medium (30–150 m)','<b>Radial inward</b>, exits axially (mixed flow)','Spiral casing (scroll), stay vanes, <b>wicket gates</b>, fixed runner blades, draft tube; η = 90–94 %'],
['Propeller','—','Reaction','Very low','Axial, inward then axial','<b>Fixed</b> blades; fewer blades; good only near design flow; η ≈ 80 %'],
['Kaplan','Viktor Kaplan','Reaction','Low, large volume','Axial','<b>Adjustable blade pitch</b> + adjustable wicket gates (double regulated); flat efficiency at part load; η ≈ 93 %']]),
H('Kaplan vs propeller — one difference'),
UL(`<b>Kaplan = adjustable blades</b>; <b>propeller = fixed blades</b>. Both are axial-flow reaction turbines for very low head and large flow.`),
H('Other terms'),
UL(`<b>Specific speed Ns</b> (low → impulse, medium → Francis, high → Kaplan/propeller): used to predict performance and select the turbine type.`,`<b>Speed ratio (peripheral coefficient)</b> φ = u/√(2gh): Pelton ≈ 0.43–0.48; Francis ≈ 0.6–0.9; Kaplan ≈ 1.4–2.0.`,`<b>Cavitation</b> (vapor bubbles from low pressure) can occur at the runner exit of reaction turbines — controlled by <b>draft-tube height</b> above tailwater (Thoma coefficient).`,`<b>Cross-flow (Banki), Turgo</b> turbines are used for small/micro hydro. Pumps run backwards as turbines in some micro plants.`),
MEM(`Francis = <b>F</b>low goes <b>in</b> from the <b>f</b>ront (radial inward) and out axially. Kaplan = <b>K</b>hanges (changes) the blade angle. Pelton = <b>P</b>ressure removed before the wheel (nozzle).`),
TIP(`Kaplan is the best choice for a river with big seasonal flow variations because both the gates and blades adjust: the efficiency curve stays flat.`)
),

TOPIC('Hydro performance formulas','Gross and net head, power, efficiencies, speed and specific speed.',
F('Heads',r`h_g=h_{hw}-h_{tw}\qquad h_f=f\dfrac LD\dfrac{V^2}{2g}\ (\text{Darcy})\qquad h=h_g-h_f\ (\text{net head})\qquad e_p=\dfrac{h}{h_g}`),
F('Power and efficiency',r`Q=AV\qquad P_w=\gamma Q h\qquad e_t=\dfrac{P_t}{P_w}\qquad P_e=\gamma Qh\,(e_te_e)`),
F('Hydraulic and total efficiency',r`e_h=\dfrac{h_u}{h}\qquad e_{total}=e_h\,e_m\,e_v`),
F('Generator speed (f in Hz, p poles)',r`N=\dfrac{120f}{p}`),
F('Peripheral coefficient (speed ratio) and specific speed',r`\phi=\dfrac{V_p}{V_j}=\dfrac{\pi DN}{\sqrt{2gh}}\qquad N_s=\dfrac{N\sqrt{HP}}{h^{5/4}}\ (\text{English; }h\text{ in ft})\qquad N_s=\dfrac{0.2623\,N\sqrt{kW}}{h^{5/4}}\ (\text{SI; }h\text{ in m})`),
UL(`<b>Gross head</b> = headwater elevation − tailwater elevation (static head). <b>Net head</b> = gross head − friction head loss in the penstock.`,`For an impulse turbine the head is measured to the nozzle centerline (Z); for a reaction turbine to the tailwater level (draft-tube exit).`),
WARN(`Always use the <b>net head</b> in turbine formulas, not the gross head. Convert pole count: a 60 Hz, 12-pole generator turns at 120(60)/12 = 600 rpm.`)
)
]});

LIB.push({id:'nuke',c:'NUCLEAR & OTHER',n:'Nuclear, Geothermal & Renewable',d:'Fission vs fusion, reactor types, geothermal plant types, solar, wind and other renewable sources.',topics:[

TOPIC('Nuclear power: fission vs fusion & reactor parts','Core principles and the reactor components.',
T(['','Fission','Fusion'],[['Process','<b>Splitting</b> heavy nuclei (U-235, Pu-239)','<b>Combining</b> two light nuclei (deuterium + tritium)'],['Status','Used in all power reactors','Experimental (very high temperature needed)'],['Fuel','Natural uranium (0.7 % U-235), enriched uranium','Hydrogen isotopes']]),
UL(`<b>Isotopes</b>: same chemical properties but different atomic weights (different number of neutrons).`,`<b>Alpha particle</b> = 2 protons + 2 neutrons (helium nucleus, +2 charge). <b>Beta particle</b> = electron from the nucleus. <b>Gamma rays</b> = electromagnetic radiation, most penetrating.`,`<b>Artificial fuel</b> by breeding: U-238 → Pu-239 (fast breeder); Th-232 → U-233.`),
T(['Reactor part','Function'],[
['Fuel core','Fissionable material (U-235 with U-238) — the source of energy'],
['Moderator','<b>Slows neutrons</b> to thermal energy (graphite/carbon, beryllium, light or heavy water)'],
['Control rods','Absorb neutrons to <b>control the chain reaction</b> (boron, cadmium)'],
['Coolant','Removes heat from the core (water, heavy water, CO₂, liquid sodium)'],
['Reflector, shield','Reflect neutrons back; shield protects against radiation'],
['Pressure vessel, containment','Contain pressure and radioactive materials']]),
F('Mass–energy',r`E=\Delta m\,c^2`),
TIP(`Moderator = <b>slows</b> neutrons. Control rod = <b>absorbs</b> neutrons. Coolant = <b>carries away heat</b>. Three jobs, three different parts.`)
),

TOPIC('Reactor types: PWR, BWR, CANDU, gas-cooled, fast breeder','The difference and where each is used.',
T(['Reactor','Key points'],[
['Pressurized water reactor (PWR)','High-pressure (non-boiling) light water serves as moderator and coolant; connected to a <b>steam generator</b> (two loops). Example in your notes: <b>Morong, Bataan — 620 MW</b> (Luzon grid)'],
['Boiling water reactor (BWR)','Feedwater flows <b>directly</b> through the reactor and boils; steam goes to the turbine (single loop). Simplest, but more risk of contamination'],
['Heavy-water reactor (CANDU)','Heavy water (deuterium) moderator/coolant; can use natural uranium'],
['Gas-cooled reactor','Uses CO₂ as coolant; high temperature at low pressure; high pumping power'],
['Fast reactor (breeder)','<b>No moderator</b>; fast (high-energy) neutrons; produces more fissile fuel (Pu-239) than it consumes'],
['Thermal reactor','Uses a moderator to slow neutrons to thermal energy'],
['Experimental reactor','The PRR-1 at Diliman, Quezon City — 1 MW (first Philippine research reactor, in your notes)']]),
MEM(`<b>PWR = Pressurized, two loops (steam generator). BWR = Boils inside the reactor, one loop.</b>`)
),

TOPIC('Geothermal power plants','Dry steam, flash and binary — and the terms in the notes.',
P(`<b>Geothermal power</b> uses heat from the earth, extracted by drilling steam wells. It uses the same standard components as a steam plant. Philippine plants shown in your notes include <b>Tiwi (Albay, 330 MW)</b> and <b>Mak-Ban (Makiling–Banahaw, Laguna–Batangas)</b>.`),
T(['Type','Description'],[
['Dry (vapor-dominated) steam','Dry or superheated steam from the well <b>directly runs the turbine</b> — the only form currently tapped commercially in such fields'],
['Hot-water (water-dominated), separated / flashed','Well produces hot water and steam; a <b>separator</b> removes steam; <b>flasher</b> flashes the separated hot water at lower pressure for more steam (single or double flash)'],
['Binary cycle','Hot water heats a <b>secondary working fluid</b> with a low boiling point (isobutane/pentane) — no brine contact with the turbine'],
['Geopressured brines / hot dry rock','Under development']]),
UL(`<b>Magma</b>: molten rock. <b>Fumarole / vent</b>: crack in the earth through which geothermal substances escape. <b>Effluent</b>: what comes from the well (steam, hot water or both).`),
WARN(`Geothermal steam usually carries <b>non-condensable gases (H₂S, CO₂)</b> and minerals, so turbines and condensers need special materials and gas extraction.`)
),

TOPIC('Solar, wind and other renewable sources','Non-conventional energy terms and formulas.',
P(`<b>Non-conventional (renewable) sources</b> are energy flows that are replenished as they are used.`),
H('Solar'),
UL(`Forms of solar radiation: <b>beam (direct)</b>, <b>diffuse</b> (direction changed by scattering) and <b>total / global</b> = beam + diffuse.`,`<b>Pyranometer</b>: instrument that measures total solar radiation. <b>Photovoltaic (PV) cell</b>: converts sunlight directly to electricity.`,`<b>Flat-plate collector</b>: absorber surface with <b>high absorptivity and low emissivity</b>; performance measured by collector efficiency.`,`<b>Solar constant</b> ≈ 1367 W/m² (energy above the atmosphere on a surface perpendicular to the sun’s rays).`),
F('Collector efficiency',r`\eta_c=\dfrac{Q_{useful}}{I\,A_c}\qquad Q_{sun}=Q_w+Q_{loss}`),
H('Wind'),
F('Wind power (ρ = air density, A = swept area, V = wind speed)',r`P=\tfrac12\rho AV^3\,C_p\qquad C_p\le0.593\ (\text{Betz limit})`),
UL(`Power ∝ V³ — doubling the wind speed gives 8× power.`),
H('Others'),
UL(`<b>Biomass</b> (wood, bagasse, biogas), <b>ocean thermal (OTEC)</b>, <b>tidal</b>, <b>wave</b>, <b>fuel cell</b> (chemical energy → electricity, with an electrolyte and anode/cathode).`)
)
]});

LIB.push({id:'econ',c:'LOADS',n:'Plant Loads & Economics',d:'Load curve, load factor, capacity factor, utilization, demand and diversity.',topics:[

TOPIC('Load curves & plant factors','The family of “factors” — what each one divides by what.',
UL(`<b>Load curve</b>: power vs time (hours, days, months). <b>Load-duration curve</b>: loads arranged in descending order — the total time during which the load equaled or exceeded each value (8760 h in a year).`,`<b>Peak load</b> (maximum demand), <b>base load</b> (minimum constant), <b>average load</b> = energy produced ÷ time period.`),
T(['Factor','Formula','Typical meaning'],[
['Load factor','Average load ÷ Peak load','How steadily the plant is loaded (≤ 1)'],
['Capacity factor (plant capacity factor)','Actual energy produced ÷ (Rated capacity × Hours in period)','How much of the plant’s potential was used'],
['Utilization factor (plant use factor)','Actual energy produced ÷ (Rated capacity × Hours <b>in service</b>)','Like capacity factor but counts only the hours the plant was operating'],
['Operation (service) factor','Hours in service ÷ Total hours in period','Fraction of time the plant was running'],
['Demand factor','Maximum demand ÷ Connected load','&lt; 1'],
['Diversity factor','Sum of individual maximum demands ÷ Maximum demand of the system','≥ 1'],
['Reserve over peak','Plant capacity − Peak load','Margin for outages']]),
F('Relations',r`\text{Capacity factor}=\text{Load factor}\times\dfrac{\text{Peak load}}{\text{Rated capacity}}\qquad CF=UF\times\text{Operation factor}`),
H('Terms'),
UL(`<b>Firm power</b>: power always available even in the lowest-flow (worst) conditions. <b>Dump (secondary) power</b>: hydro power in excess, made available by surplus water.`,`<b>Base-load plants</b>: nuclear, coal, large hydro run-of-river; <b>peaking plants</b>: gas turbine, diesel, pumped storage hydro.`),
MEM(`<b>Load factor</b> uses the <b>Peak</b> (Load/Peak). <b>Capacity factor</b> uses the <b>Capacity</b>. <b>Utilization factor</b> uses <b>Use</b> (hours in service).`),
WARN(`<b>Capacity factor vs utilization factor</b> differ only in the time base: calendar hours vs hours actually in service. Capacity factor ≤ utilization factor.`)
)
]});
