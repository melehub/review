LIB.push({id:'shaft',c:'SHAFTS',n:'Shafts, Keys & Couplings',d:'Shaft design (ASME, PSME, Machinery’s Handbook), keys, splines and every type of coupling.',topics:[

TOPIC('Shafts: classes & layout','Machine shaft vs transmission shaft, line shafts, countershafts, axles and spindles.',
P(`A <b>shaft</b> is a rotating machine element that transmits power from one place to another by torque delivered through a tangential force.`),
T(['Term','Meaning'],[
['Machine shaft','Forms an <b>integral part</b> of the machine itself (e.g., crankshaft)'],
['Transmission shaft','Transmits power between the source and the machines absorbing it'],
['Line shaft (main shaft)','Driven directly by a prime mover'],
['Countershaft / jackshaft / headshaft','Between the line shaft and the driven machine'],
['Axle','Stationary member loaded in <b>bending</b> with gears, pulleys or wheels rotating on it'],
['Spindle','A short shaft or axle on a machine']]),
UL(`Standard stock lengths: <b>16, 20, 24 ft</b>.`,`Materials: cold-rolled, hot-rolled or forged carbon steel.`,`Standard machinery shafting sizes: ½″–2½″ in 1/16″ steps; 2⅝″–4″ in 1/8″ steps; 4¼″–8″ in ¼″ steps.`),
MEM(`<b>Axle = Axed from torque</b> (it does not transmit torque, only carries bending); <b>shaft = Spins and transmits torque</b>.`)
),

TOPIC('Shaft stress formulas & the ASME code','Torsion, bending and combined loads using the ASME design stresses.',
F('Power and torque',r`P=2\pi TN\ \ (\text{SI})\qquad HP=\dfrac{2\pi TN}{33000}\ \ (T\text{ in lb-ft})\qquad T=\dfrac{63000\,HP}{N}\ (\text{lb-in})`),
F('Torsion and bending (solid)',r`S_{st}=\dfrac{16T}{\pi D^3}\qquad S_b=\dfrac{32M}{\pi D^3}`),
F('Hollow shaft, B = Di/Do',r`S_{st}=\dfrac{16T}{\pi D_o^3(1-B^4)}\qquad S_b=\dfrac{32M}{\pi D_o^3(1-B^4)}`),
F('Combined torsion + bending (ASME)',r`S_s=\dfrac{16}{\pi D^3}\sqrt{(K_mM)^2+(K_tT)^2}`),
P(`<b>Km and Kt</b> are combined shock and fatigue factors for bending and torsion. For axial load too (hollow shaft, column factor α):`),
F('',r`S_s=\dfrac{16}{\pi D_o^3(1-B^4)}\sqrt{\left[K_mM+\dfrac{\alpha F D_o(1+B^2)}{8}\right]^2+(K_tT)^2}`),
H('ASME code — allowable stresses (if not given)'),
T(['','Based on yield (Syt)','Based on ultimate (Sut)'],[['Shear design stress','Ssd = 0.30 Syt','Ssd = 0.18 Sut (use the <b>smaller</b>)'],['Normal design stress','Sd = 0.60 Syt','Sd = 0.36 Sut'],['Shaft with keyway','Multiply by <b>0.75</b>','']]),
T(['If no data given (commercial shafts)','Without keyway','With keyway'],[['Simple torsion','8,000 psi','6,000 psi'],['Simple bending','16,000 psi','12,000 psi']]),
TIP(`ASME rule: calculate both the yield-based and ultimate-based design stresses and use the <b>lower value</b>. Then multiply by 0.75 if the shaft has a keyway.`)
),

TOPIC('PSME code & shaft deflection (Machinery’s Handbook)','Standard power formulas and stiffness-based sizing.',
H('PSME code (D in inches, N in rpm, P in hp)'),
T(['Shaft','Stress','Nsf','Formula'],[['Main power-transmitting shaft','4,000 psi','15','P = D³N / 80'],['Line shafts carrying pulleys','6,000 psi','10','P = D³N / 53.5'],['Small short shafts','8,500 psi','7','P = D³N / 38']]),
H('Allowable twist: ≤ 0.08° per foot of shaft length'),
F('Machinery’s Handbook (D in inches, T in lb-in, P in hp)',r`D=0.29\sqrt[4]{T}\qquad D=4.6\sqrt[4]{\dfrac{P}{N}}`),
F('SI version (D in mm, T in N·mm, P in watts)',r`D=2.26\sqrt[4]{T}\qquad D=125.7\sqrt[4]{\dfrac{P}{N}}`),
F('1° twist in a length of 20 D',r`D=0.10\sqrt[4]{T}\qquad D=4.0\sqrt[4]{\dfrac{P}{N}}`),
H('Linear (lateral) deflection — L in ft, D in in'),
T(['Case','Max length between bearings'],[['No bending except own weight','L = 8.95 ∛(D²)'],['Bending action of pulleys','L = 5.2 ∛(D²)']]),
TIP(`Size a shaft by <b>both</b> strength and stiffness; the larger diameter governs. Stiffness (twist) usually controls long, lightly stressed line shafts.`)
),

TOPIC('Keys & keyways','Key types, shear and crushing stresses, the “ideal key” and factors for multiple keys.',
P(`A <b>key</b> is a mild-steel piece inserted between shaft and hub, <b>parallel to the shaft axis</b>, to prevent relative motion. The <b>keyway</b> is the slot in shaft and hub.`),
SV('key'),
T(['Key','Description'],[
['Flat','Rectangular section'],['Square','Square section, half the depth sunk in the shaft'],['Round','Circular section'],['Barth','Square key with the bottom two corners beveled'],
['Woodruff','Half-circular disk key (semi-cylindrical)'],['Gib-head taper','Flat taper key with a gib head for easy driving and removal'],['Saddle','Used <b>without a keyway</b> on the shaft (holds by friction)'],
['Kennedy (tangential)','Tapered square keys, diagonal dimension in the circumferential direction'],['Feather','Allows the hub to slide along the shaft but prevents rotation'],['Roll pin','Pressed into a small hole, slit closes, assembled radially']]),
F('Stresses',r`T=F\dfrac{D}{2}\qquad S_s=\dfrac{2T}{wLD}\ \ (\text{shear})\qquad S_c=\dfrac{4T}{hLD}\ \ (\text{compression/crushing})`),
F('Ideal key (equally strong in shear and crushing) and proportions',r`\dfrac{2S_s}{S_c}=\dfrac{h}{w}`,r`\text{same material: }w=\dfrac D4,\ \ L=1.2D`),
H('Multiple keys'),
T(['Keys','Capacity of one key (T = torque capacity)'],[['Double (90° apart)','T = (Tt / 2) × 1.2'],['Triple (120° apart)','T = (Tt / 3) × 1.15']]),
P(`Service factor for loading: smooth loading <b>1.5</b>, minor shock <b>2–2.25</b>, severe shock up to <b>4.5</b>.`),
H('Splines'),
P(`A <b>spline</b> is a key made integral with the shaft that fits in keyways broached in the hub (usually 4, 6, 8 or 10 splines).`),
F('',r`S_s=\dfrac{2T}{(wL)\,d\,N_s}\quad S_c=\dfrac{2T}{(hL)\,D_m\,N_s}\quad R_m=\dfrac12\left(\dfrac{D+d}{2}\right)\quad T_o=\dfrac{T}{N_s}\times1.1`),
MEM(`Key stresses: <b>“2 for shear, 4 for crush”</b>: Ss = 2T/(wLD), Sc = 4T/(hLD) — the crush area is only <b>h/2 × L</b>, which is why the 4 appears.`)
),

TOPIC('Couplings: types','Rigid and flexible couplings and what each is for.',
P(`A <b>coupling</b> connects lengths of shafts permanently (unlike a clutch, which can be disconnected).`),
T(['Type','Description'],[
['<b>RIGID</b> — only for perfectly aligned shafts','',],
['Flange coupling','Two flange halves connected by bolts'],
['Compression (clamp)','Two split cones connected by bolts give a wedging action that tightens on the shaft'],
['Collar coupling','Cylindrical collar pressed over the ends of two collinear shafts'],
['<b>FLEXIBLE</b> — tolerate misalignment','',],
['Chain coupling','Two chain sprockets connected with a short continuous roller or silent chain'],
['Oldham','Joins shafts with <b>lateral (parallel) misalignment</b>'],
['Flexible disk','All-metal; thin steel disks as flexible elements'],
['Gear type','Two hubs with external teeth, flange with internal teeth, bolted flanges'],
['Universal joint (Hooke’s coupling)','Shafts whose axes <b>intersect</b> (angular misalignment is permanent)'],
['Hydraulic (fluid)','Fluid gives angular flexibility between input and output shafts']]),
MEM(`<b>Oldham = Offset (parallel) shafts. Universal = intersecting (angle) shafts.</b>`)
),

TOPIC('Flange couplings, multiple bolt circles & taper pins','Bolt shear, bearing and torque calculations.',
F('Power, force and bolt shear (n bolts on bolt-circle Dbc, bolt diameter db)',r`T=\dfrac{P}{2\pi N}\qquad F=\dfrac{T}{D_{bc}/2}\qquad F_b=\dfrac{F}{n}`),
F('Stresses',r`S_s=\dfrac{8T}{\pi d_b^2D_{bc}\,n}\ \ (\text{bolt shear})\qquad S_c=\dfrac{2T}{d_b\,t_f\,D_{bc}\,n}\ \ (\text{bolt–flange bearing})`),
WARN(`<b>Safe torque is the LOWEST</b> torque from all failure modes (bolt shear, bolt/flange bearing, shaft torsion, key shear/crush). Compute each and take the smallest.`),
H('Multiple concentric bolt circles'),
F('',r`T=F_1R_1n_1+F_2R_2n_2+\dots\qquad\dfrac{\gamma_1}{R_1}=\dfrac{\gamma_2}{R_2}\quad\dfrac{S_{s1}}{G_1R_1}=\dfrac{S_{s2}}{G_2R_2}\quad\dfrac{F_1}{R_1}=\dfrac{F_2}{R_2}`),
P(`With the same bolt material and size, bolt force is <b>proportional to its radius</b> (F₁/R₁ = F₂/R₂): the outer bolts carry more.`),
H('Taper pins'),
F('D = shaft diameter, d = pin diameter, S = safe stress',r`d=1.13\sqrt{\dfrac{T}{DS}}\qquad d=2.83\sqrt{\dfrac{HP}{NDS}}\qquad S=\dfrac{1.27T}{Dd^2}`),
F('SI (P in watts, S in N/mm², N in rpm; d, D in mm)',r`d=110.3\sqrt{\dfrac{P}{NDS}}`)
)
]});

LIB.push({id:'pv',c:'PRESSURE',n:'Pressure Vessels',d:'Thin- and thick-walled cylinders and spheres, joint efficiency, Lamé, Birnie, Clavarino and Barlow.',topics:[

TOPIC('Thin-walled vessels','Hoop and longitudinal stress, spheres, joint efficiency.',
P(`A vessel is <b>thin-walled</b> when t/di ≤ 0.07 (Vallance) or t ≤ 0.1 di (Collins), and internal pressure Pi &lt; St/6. Stress is assumed uniform through the wall.`),
T(['Stress','Direction','Formula'],[
['Tangential (hoop / circumferential) <b>TTCH</b>','Tends to split the cylinder along its length','St = Pi di / 2te'],
['Longitudinal (axial / girth) <b>LAG</b>','Tends to tear the cylinder across (circumferential joint)','Sa = Pi di / 4te'],
['Sphere','Equal in all directions','S = Pi di / 4te']]),
F('Joint efficiency e = strength of joint / strength of solid plate',r`t=\dfrac{P_i d_i}{2 S_t\,e}`),
UL(`Hoop stress is <b>twice</b> the longitudinal stress — so a cylinder fails along a <b>longitudinal</b> seam first. The longitudinal joint governs the thickness.`,`A sphere needs <b>half</b> the wall thickness of a cylinder with the same radius, pressure and stress.`),
MEM(`<b>TTCH</b> = Tensile, Tangential, Circumferential, Hoop (2×). <b>LAG</b> = Longitudinal, Axial, Girth (1×). Sphere = LAG.`)
),

TOPIC('Thick-walled cylinders (Lamé)','General Lamé equations and the thickness formulas for brittle and ductile materials.',
P(`Thick-walled: t/di &gt; 0.07 (Vallance) or t &gt; 0.1 di, and Pi &gt; St/6. Stress varies across the wall.`),
F('Lamé — tangential, radial and axial stress at radius r',r`S_t=\dfrac{P_ir_i^2-P_or_o^2}{r_o^2-r_i^2}+\dfrac{r_i^2r_o^2(P_i-P_o)}{r^2(r_o^2-r_i^2)}`,r`S_r=\dfrac{P_ir_i^2-P_or_o^2}{r_o^2-r_i^2}-\dfrac{r_i^2r_o^2(P_i-P_o)}{r^2(r_o^2-r_i^2)}`,r`S_a=\dfrac{P_ir_i^2-P_or_o^2}{r_o^2-r_i^2}`),
F('Zero external pressure, at the inside (r = ri)',r`S_{t,max}=\dfrac{P_i(r_o^2+r_i^2)}{r_o^2-r_i^2}\qquad S_{r,max}=-P_i`),
F('Thickness equations',r`\text{Lam\'e (brittle, cast iron): }t=\dfrac{d_i}{2}\left[\sqrt{\dfrac{S_t+P_i}{S_t-P_i}}-1\right]`,r`\text{ductile (carbon steel, Ni alloys): }t=\dfrac{d_i}{2}\left[\sqrt{\dfrac{S_t}{S_t-2P_i}}-1\right]`,r`\text{max shear theory: }t=\dfrac{d_i}{2}\left[\sqrt{\dfrac{S_{st}}{S_{st}-P_i}}-1\right],\ \ S_{st}=\dfrac{S_t}{2}`),
H('Other theories'),
T(['Equation','For'],[
['Birnie (max-strain) t = (di/2)[√((St+(1−μ)Pi)/(St−(1+μ)Pi)) − 1]','<b>Open-end</b> cylinders'],
['Clavarino t = (di/2)[√((St+(1−2μ)Pi)/(St−(1+μ)Pi)) − 1]','<b>Closed-end</b> cylinders'],
['Octahedral shear (max distortion energy) t = (di/2)[√(St/(St−√3 Pi)) − 1]','Ductile materials'],
['Barlow St = Pi do / 2t','High-pressure pipe']]),
TIP(`Stress is <b>highest at the inside</b> wall. Quick selection: brittle → Lamé (St+Pi)/(St−Pi); ductile → Lamé with <b>2Pi</b>; open ends → Birnie; closed ends → Clavarino; pipes → Barlow.`)
)
]});

LIB.push({id:'cb',c:'CLUTCH · BRAKE',n:'Clutches & Brakes',d:'Disk and cone clutches, uniform pressure vs uniform wear, band and block brakes.',topics:[

TOPIC('Clutches: types','Jaw, friction, hydraulic and electromagnetic clutches.',
P(`A <b>clutch</b> connects shafts so the driven shaft rotates with the driving shaft and can <b>disconnect them at will</b>.`),
T(['Type','How it transmits torque'],[
['Jaw clutch','Jaws or teeth interlock (square-jaw, spiral/bevel jaw)'],
['Friction clutch','Frictional contact: plate/disk, cone, band, block, expanding-ring'],
['Hydraulic clutch','Moving fluid transmits torque'],
['Electromagnetic clutch','Magnetic field transmits torque']]),
UL(`Multiple-disk clutch with Nt total disks → number of friction pairs <b>n = Nt − 1</b>.`)
),

TOPIC('Disk clutch: uniform pressure vs uniform wear','Mean friction radius, axial force and torque for new and old clutches.',
T(['','Uniform pressure (NEW)','Uniform wear (OLD)'],[
['Mean friction radius','rm = (2/3)(ro³ − ri³)/(ro² − ri²)','rm = (ro + ri)/2'],
['Axial force','Fa = p π (ro² − ri²)','Fa = C · 2π (ro − ri)'],
['Torque (one pair)','T = (2π/3) f p (ro³ − ri³)','T = π f C (ro² − ri²)']]),
F('General torque, power and C',r`T=\left[fF_ar_m\right]n\qquad P=2\pi TN\qquad C=p_{max}\,r_i`),
UL(`In the uniform-wear case, <b>maximum pressure occurs at the inner radius</b>: C = pmax·ri = pmin·ro = pm·rm.`,`Uniform-wear torque is <b>lower</b> than uniform-pressure torque, so it is the conservative design assumption for a worn clutch.`),
MEM(`<b>NEW = uniform Pressure (2/3 rule). OLD = uniform Wear (simple average radius).</b> Wear → use C = pmax ri.`),
WARN(`Don’t forget n (friction pairs). A 5-plate clutch (Nt = 5) has n = 4 pairs, not 5.`)
),

TOPIC('Cone clutch','Cone angle, normal force and torque.',
F('Geometry',r`r_m=\dfrac{r_o+r_i}{2}\qquad a=r_o-r_i\qquad\sin\theta=\dfrac{r_o-r_i}{b}=\dfrac ab`),
F('Forces and torque (θ = cone half-angle, f = friction coefficient)',r`F_N=\dfrac{F_a}{\sin\theta}\qquad f=\dfrac{F_t}{F_N}`,r`T=F_t\,r_m=f\left(\dfrac{F_a}{\sin\theta}\right)r_m`),
UL(`Typical clutch cone angle ≈ <b>7.5°–30°</b>; small angles give a wedging action (higher normal force from the same axial force).`),
TIP(`The cone multiplies the normal force by <b>1/sinθ</b> — that’s why a cone clutch transmits more torque than a flat disk for the same axial push, but it may be harder to disengage.`)
),

TOPIC('Brakes: types & band brakes','Radial vs axial brakes and the band-brake equations.',
P(`<b>Brakes</b> are friction devices that regulate or stop motion (slow it, hold speed constant, hold at rest).`),
T(['Class','Examples','Force direction'],[['Radial','Band brakes, block (shoe) brakes','Radial'],['Axial','Disc and cone brakes (like clutches)','Axial']]),
UL(`<b>Simple band brake</b>: one end of the band attached to a fixed pin on the lever.`,`<b>Differential band brake</b>: tension in the band <i>assists</i> in applying the brake.`,`<b>Double block brake</b>: two blocks at opposite ends of the wheel eliminate unbalanced force on the shaft.`),
F('Band equations',r`\dfrac{F_1}{F_2}=e^{f\theta}\qquad T=(F_1-F_2)r`,r`p_{max}=\dfrac{F_1}{br}\qquad S_b=\dfrac{F_1}{bt}`),
UL(`F₁ = tension on the <b>tight side</b>, θ = angle of contact (rad), b = band width, t = band thickness, r = drum radius.`),
F('Operating force P from ΣM = 0 about the lever pivot',r`P=\dfrac{F_2\,a}{L}\ \ (\text{clockwise drum})\qquad P=\dfrac{F_1\,a}{L}\ \ (\text{counter-clockwise})`),
F('Differential band brake',r`P_{cw}=\dfrac{F_2a-F_1b}{L}\qquad P_{ccw}=\dfrac{F_1a-F_2b}{L}`),
H('Heat'),
F('Heat dissipated and lowering brake',r`H=fF_rV\qquad H=Wh`),
MEM(`Tight side F₁ = the end of the band the rotating drum <b>drags</b> along. Moment arm of the slack/tight end decides P: put the <b>smaller</b> tension on the arm that needs the larger moment.`)
),

TOPIC('Block (shoe) brakes','Moment about the pivot, self-locking and uniform pressure.',
F('Friction force',r`F_f=fF_N`),
F('Moment about the pivot (drum clockwise, example)',r`P=\dfrac{F_N(b-fh)}{a}\qquad(\text{counter-clockwise: } P=\dfrac{F_N(b+fh)}{a})`),
UL(`When f·h &gt; b the friction moment helps apply the brake — it becomes <b>self-locking (self-energizing)</b> and P goes to zero or negative.`,`<b>Short shoe</b> (θ ≤ 60°): assume uniform normal pressure: F_N = p·A, A = r θ w, T = f F_N r.`,`<b>Long shoe</b> (θ &gt; 60°): non-uniform; F_N = p_max · (2 r sin(θ/2) · w).`),
TIP(`Draw the free-body diagram of the <b>lever and shoe</b>, take moments about the pivot, and check which way the friction force acts on the shoe. Rotation direction decides whether friction adds (self-energizing) or subtracts from the moment.`)
)
]});

LIB.push({id:'brg',c:'BEARINGS',n:'Bearings, Flywheels & Springs',d:'Journal and rolling bearings, flywheel energy and punching, helical, leaf and special springs.',topics:[

TOPIC('Bearings: classification','Radial/thrust, sliding/rolling, and journal-bearing terms.',
T(['Classification','Meaning'],[
['Radial bearing','Load ⟂ to the direction of motion'],['Thrust bearing','Load acts <b>along the axis</b> of rotation'],
['Sliding-contact','Sliding between surfaces of moving and fixed elements'],['Rolling-contact','Steel balls or rollers between moving and fixed elements']]),
T(['Sliding-bearing type','Notes'],[
['Journal bearing','Journal = part of the shaft running in the bushing/sleeve'],
['Full journal','Angle of contact = 360°'],['Partial journal','Angle of contact ≤ 180° (120° common)'],
['Clearance bearing','Radius of bushing &gt; journal radius'],['Fitted bearing','Journal and bushing radii <b>equal</b>'],
['Thrust: step / collar / pivoted-segment','Step = shaft end touches bearing · Collar = collar on shaft · Pivoted-segment (Kingsbury/Michell) gives a converging film']]),
P(`<b>Properties of lubricants</b>: provide a low-friction film, protect from corrosion, help dissipate heat.`),
F('Viscosity (conversions)',r`1\ \text{reyn}=1\ \dfrac{lb\cdot s}{in^2}=6.9\times10^6\ \text{centipoise}\qquad 1\ \text{poise}=1\ \dfrac{dyne\cdot s}{cm^2}`,r`\mu_k=0.22\,SSU-\dfrac{180}{SSU}\ (\text{centistokes})`)
),

TOPIC('Journal bearing design equations','Clearance, eccentricity, Petroff, Sommerfeld and bearing modulus.',
F('Clearances',r`c_d=D-d=2c_r\qquad c_r=\dfrac{c_d}{2}\qquad \text{clearance ratio}=\dfrac{c_d}{d}`),
F('Film thickness and eccentricity',r`h_o\approx\dfrac{c_d}{4}\ (\text{assumed min. film})\qquad e=c_r-h_o\qquad\varepsilon=\dfrac{c_r-h_o}{c_r}`),
F('Pressure, torque, power',r`p=\dfrac{F}{D\,L}\qquad T_b=F\,f_b\dfrac D2\qquad P=2\pi T_fn=fWV_m`),
F('Petroff’s equation (frictional torque), Sommerfeld number, bearing modulus',r`T_f=\dfrac{4\mu\pi^2r^3Ln_s}{c_r}`,r`S=\dfrac{\mu n_s}{p}\left(\dfrac{D}{c_d}\right)^2=\dfrac{\mu n_s}{p}\left(\dfrac{r}{c_r}\right)^2`,r`BM=\dfrac{\mu n}{p}`),
UL(`μ in reyns, n_s in rev/s, r = journal radius (in).`,`L/D = 1, 0.5, 0.25 typical. L/D &gt; 1 = <b>long</b> bearing; L/D &lt; 1 = <b>short</b> bearing.`,`Heat dissipation: H = C_h L D Δt/778 (BTU/min).`),
TIP(`The Sommerfeld number groups all the bearing variables into one dimensionless number — a high S means a lightly loaded, thick-film bearing; a low S means heavy load and risk of metal-to-metal contact.`)
),

TOPIC('Rolling-contact bearings','Types of ball/roller bearings, life equations and equivalent load.',
T(['Type','Remember'],[
['Deep-groove','Balls assembled by eccentric displacement of the inner ring'],['Filling-slot','Notch lets more balls in → greater radial capacity'],
['Self-aligning','Compensates angular misalignment'],['Angular-contact','Contact line makes an angle with the face → radial + thrust'],
['Double-row','Two grooves per ring'],['Cylindrical roller','<b>Line</b> contact → high radial capacity'],
['Needle','Long thin cylindrical rollers'],['Tapered roller','Rolling elements are frustums of a cone → combined loads']]),
F('Life in millions of revolutions (C = dynamic capacity, P = equivalent load)',r`L_{ball}=\left(\dfrac CP\right)^3\qquad L_{roller}=\left(\dfrac CP\right)^{10/3}`),
F('Life in hours',r`L_h=\dfrac{16667}{rpm}\left(\dfrac CP\right)^3\quad(\text{ball})\qquad L_h=\dfrac{16667}{rpm}\left(\dfrac CP\right)^{10/3}\quad(\text{roller})`),
F('Equivalent dynamic load',r`F_e=C_rF_x\ \ (F_z/C_rF_x\le Q)\qquad F_e=0.56C_rF_x+C_tF_z\ \ (>Q)`),
UL(`Cr = rotation factor: 1 if inner race rotates, 1.2 if outer race rotates. Fx = radial load, Fz = thrust load.`,`Basic dynamic rating: Fr = (B₁₀)^{1/3} Fe — B₁₀ = desired revolutions (in millions) before 10 % failures.`,`Static load capacity Fs = Cs·Nb·Db² ; max load on one ball Fmax = 4.37 F/n.`),
MEM(`<b>Ball = 3, Roller = 10/3</b>. L10 life = life that 90 % of a group reaches.`)
),

TOPIC('Flywheels','Energy storage, coefficient of fluctuation, rim stress and punching.',
P(`A <b>flywheel</b> stores energy when supply exceeds demand and releases it when demand exceeds supply — an energy “reservoir”.`),
F('Energy released and coefficient of fluctuation',r`\Delta KE=\tfrac12I(\omega_1^2-\omega_2^2)=\tfrac12mk^2(\omega_1^2-\omega_2^2)=\dfrac Wg C_fv^2`,r`C_f=\dfrac{v_1-v_2}{v}=\dfrac{\omega_1-\omega_2}{\omega}=\dfrac{n_1-n_2}{n}\quad v=\dfrac{v_1+v_2}{2}`),
T(['Machine','Cf'],[['DC generator, direct drive','0.002'],['AC generator, direct drive','0.035'],['Punching / shearing / pressing','0.05–0.10'],['Stamp mills, crushers','0.20'],['Reciprocating pumps, compressors','0.03–0.05'],['Machine tools, looms, paper mills','0.025'],['Spinning mills','0.01–0.02'],['Gear drives','0.02']]),
F('Weight of rim, rim stress',r`W_R=\rho\,\text{Vol}=\rho\,\pi D_m b\,t\qquad S=\dfrac{\rho}{g}v^2`),
UL(`Total weight = rim + arms + hub; if not specified, W_arms+hub ≈ 0.1 W_rim.`,`Densities: cast iron ≈ <b>7200 kg/m³</b> (your notes print 72,000 — a typo), steel ≈ <b>7860 kg/m³</b>.`,`Rim speed limits: cast iron ≈ 6,000 fpm; cast steel ≈ 10,000 fpm.`),
H('Punching presses'),
F('Punching',r`S_s=\dfrac{F}{\pi d\,t}\qquad E=\tfrac12F\,t=\tfrac12(S_s\,\pi d\,t^2)`,r`\text{Power}=\dfrac{E}{\text{time}}`),
UL(`Pressure (tons): <b>F = 80 d·t for steel</b>, <b>65 d·t for brass</b> (d, t in inches).`,`Non-circular hole: equivalent d = perimeter/π (the notes use ⅓ perimeter).`,`Energy needed uses ½·F·t because the force falls to zero as the punch breaks through.`),
WARN(`Flywheel rim energy: use the <b>mean</b> rim diameter and consistent units (lb-ft vs ft-lb, rpm → rad/s). The factor of safety is <i>not</i> applied to the punching energy unless the problem says so.`)
),

TOPIC('Helical springs','Stress, Wahl factor, deflection, rate, coil end types and free length.',
F('Stress (round wire, Dm = mean coil diameter)',r`S=\dfrac{8KFD_m}{\pi d^3}`),
F('Wahl factor and spring index',r`K=\dfrac{4C-1}{4C-4}+\dfrac{0.615}{C}\qquad C=\dfrac{D_m}{d}=\dfrac{D_o-d}{d}`),
F('Deflection and rate',r`\delta=\dfrac{8FD_m^3n}{d^4G}=\dfrac{8FC^3n}{dG}\qquad k=\dfrac F\delta=\dfrac{F_2-F_1}{\delta_2-\delta_1}`),
T(['Square wire','Formula'],[['Stress','S = 2.4 K F Dm / b³'],['Deflection','δ = 5.575 F Dm³ n / (b⁴ G)']]),
T(['End type','Actual coils','Solid length','Free length'],[['Ground end','n','nd','np'],['Plain end','n','(n + 1)d','np + d'],['Squared &amp; ground','n + 2','(n + 2)d','np + 2d'],['Squared end','n + 2','(n + 3)d','np + 3d']]),
F('Wire length and free length',r`L=\pi D_mn\qquad FL=SL+\delta_{max}\qquad FL=CL+\delta`),
UL(`<b>Closely coiled</b>: coil plane almost ⟂ to axis, wire in torsion, helix angle &lt; 10°. <b>Open coiled</b>: gap between turns, large helix angle.`,`<b>Inactive coils</b> sit on the seat and give no spring action; <b>active turns</b> do.`,`Ks = 1 + 1/2C (stress concentration only); K_B (Bergsträsser) = (4C+2)/(4C−3).`),
MEM(`Spring formulas share <b>8·F·Dm·(…)</b>: stress has 8FDm/πd³ and deflection 8FDm³n/d⁴G. Typical good index C = 6–12.`)
),

TOPIC('Spring systems, impact & special springs','Series/parallel, nested springs, impact loading, leaf, Belleville and torsion springs.',
T(['Arrangement','Force','Deflection','Total rate'],[['Series','F same','δ add','1/k = Σ1/ki'],['Parallel','F add','δ same','k = Σki']]),
H('Concentric (nested) springs'),
F('',r`F=F_o+F_i\qquad \text{same height: }\delta_o=\delta_i\qquad\text{outer longer by }e:\ \delta_o=e+\delta_i`),
H('Impact loading on a spring'),
F('Falling weight W through height h',r`W(h+\delta)=\dfrac{F\delta}{2}\qquad\text{moving mass: }\dfrac{Wv^2}{2g}=\dfrac{F\delta}{2}\quad E=\tfrac12k\delta^2`),
H('Leaf (laminated) springs'),
F('Cantilever (quarter-elliptic) and semi-elliptic',r`6FL=S\,b\,n\,t^2\qquad \delta=\dfrac{SL^2}{Et}`,r`3FL=S(2bnt^2)\qquad\delta=\dfrac{SL^2}{4Et}\ (\text{no extra full leaf})`),
UL(`Combination: n = 2n_g + 3n_f (n_g = graduated leaves, n_f = full-length leaves).`),
H('Other springs'),
T(['Spring','Note'],[['Conical / volute','Telescoping spring: <b>rate increases with load</b>'],['Belleville (disc)','Stack of conical discs — high spring rate in a compact unit'],['Torsion (helical)','Load tends to wind up the coil; stress S = k₁·32M/πd³'],['Torsion (spiral)','Load increases the number of coils; flat strip (watches, clocks)']]),
TIP(`For nested springs, the <b>stiffer</b> spring takes more of the load; to find the force split, equalize deflections (same free-height) or apply δo = e + δi if heights differ.`)
)
]});
