LIB.push({id:'belt',c:'FLEXIBLE',n:'Belts, Chains & Wire Ropes',d:'Flat and V-belts, compound drives, roller chains and sprockets, wire ropes and elevators.',topics:[

TOPIC('Belts: types, materials & belt geometry','Flat, V, round and timing belts; open vs crossed belt, lengths and contact angle.',
T(['Belt','Used when'],[['Flat belt','Moderate power, pulleys not more than <b>8 m</b> apart'],['V-belt','Great power, pulleys <b>very near</b> each other'],['Circular (rope)','Great power, pulleys <b>more than 8 m</b> apart'],['Toothed (timing)','Paired with toothed pulleys where speed ratio must be maintained']]),
T(['Material','Use'],[['Oak-tanned leather','Standard for flat belts'],['Chrome leather','Where very flexible material is desired'],['Rubber belt','Moisture, acids, alkalies'],['Fabric / canvas','Light power transmission']]),
SV('belt'),
F('Belt length (open) and contact angle',r`L_o=\dfrac\pi2(D_1+D_2)+2C+\dfrac{(D_2-D_1)^2}{4C}\qquad\theta=180^\circ\pm2\sin^{-1}\dfrac{D_2-D_1}{2C}`),
F('Crossed belt',r`L_c=\dfrac\pi2(D_1+D_2)+2C+\dfrac{(D_1+D_2)^2}{4C}\qquad\theta=180^\circ+2\sin^{-1}\dfrac{D_1+D_2}{2C}`),
F('Crossed − open',r`L_c-L_o=\dfrac{D_1D_2}{C}`),
F('Belt speed (with slip s)',r`v=\pi D_1N_1=\pi D_2N_2\qquad v_{driver}=\pi D_1N_1(1-s)\ \ v_{driven}=\pi D_2N_2(1+s)`),
UL(`Max speed: flat leather ≤ 6000 fpm (leather belt 7000–8000), V-belts ≈ 4500 fpm.`,`Coefficient of friction: iron/steel 0.3; paper pulley 0.5. Density: leather 0.035 lb/in³, rubber 0.045 lb/in³.`),
MEM(`In the open-belt angle, use <b>+ for the larger pulley</b> (wraps more than 180°) and <b>− for the smaller</b>. The smaller pulley decides the power capacity.`)
),

TOPIC('Belt tension, power & compound drives','Tension ratio, centrifugal tension, power transmitted and speed ratio of compound drives.',
F('Tension ratio (F₁ tight, F₂ slack, Fc centrifugal)',r`\dfrac{F_1}{F_2}=e^{f\theta}\ \ (\text{Fc ignored})\qquad\dfrac{F_1-F_c}{F_2-F_c}=e^{f\theta}`),
F('Centrifugal force',r`F_c=\dfrac{wv^2}{gr}=\dfrac{12\rho btv^2}{g}\ \ (\text{English: }\rho\text{ lb/in}^3,\ b,t\text{ in},\ v\text{ ft/s})`),
F('Net pull and power',r`F_1-F_2=(F_1-F_c)\dfrac{e^{f\theta}-1}{e^{f\theta}}\qquad P=(F_1-F_2)v\qquad T=(F_1-F_2)r`),
F('Allowable (design) tension',r`F_1-F_2=bt\left[S_d-\dfrac{12\rho v^2}{g}\right]\dfrac{e^{f\theta}-1}{e^{f\theta}}`),
H('Compound belt drives'),
F('Pulleys 1,3,5 are drivers; 2,4,6 are driven',r`VR=\dfrac{n_{last}}{n_{first}}=\dfrac{D_1\times D_3\times D_5}{D_2\times D_4\times D_6}`),
UL(`<b>Resisting torque</b> uses the small pulley’s radius; <b>driving torque</b> uses the large pulley’s radius.`,`The smaller pulley has the smaller angle of contact, so it limits power.`),
TIP(`Always find the angle of contact on the <b>smaller pulley</b> first — that’s where slipping begins. Convert θ to radians for e^{fθ}.`)
),

TOPIC('V-belts & leather/rubber belts','Standard sections, belt length designation, rated horsepower and number of belts.',
T(['Section','b × t (in)'],[['A','½ × 11/32 (nominal 13/32)'],['B','21/32 × 13/32'],['C','7/8 × 17/32'],['D','1¼ × ¾'],['E','1½ × 29/32']]),
P(`Length designation: <b>B75</b> → section B, nominal length 76.8 in. <b>V-V drive</b>: both pulleys are sheaves. <b>V-flat drive</b>: driver is a sheave, driven has a plane surface.`),
F('V-belt tension ratio (α = half the groove angle)',r`\dfrac{F_1-F_c}{F_2-F_c}=e^{f\theta/\sin\alpha}`),
F('Design',r`\text{Design HP}=(\text{power})\,N_{sf}\qquad\text{Adjusted HP}=K_\theta K_L(\text{Rated HP})\qquad N_b=\dfrac{\text{Design HP}}{\text{Adjusted HP}}`),
UL(`Kθ = arc-of-contact factor, KL = length-correction factor. Round up N_b to the next whole belt.`,`Leather belt strength: S_d = 400 η (ksi). Joint strength factors: cementing 1.0, wire lacing 0.88, metal hooks 0.35.`,`Rubber belt: HP = (V_m·b/2400)·N_p·K_θ (b in inches, N_p = plies). Thickness/width steps: ½–1 in by ⅛; 1–4 by ¼; 4–7 by ½; 7–12 by 1 (max width 8″ for belts).`),
TIP(`V-belts grip by the <b>wedging action</b> in the groove: the effective friction is f/sin α, so they transmit more power than flat belts at the same tension.`)
),

TOPIC('Roller chains & sprockets','Chain numbers, pitch diameter, length, center distance and design recommendations.',
T(['Chain type','Description'],[['Block / bush','Early power-transmission chain'],['Bush roller chain','Pin, bush and free-turning roller (protects sprocket from wear)'],['Silent (inverted-tooth)','Eliminates bad effects of stretching; noiseless']]),
T(['Chain No.','25','35','40','41','50','60','80','100','120','140','160','180','200','240'],[['Pitch (in)','¼','⅜','½','½','⅝','¾','1','1¼','1½','1¾','2','2¼','2½','3']]),
MEM(`Chain number: the digits before the final 0 are the pitch in <b>eighths of an inch</b> — <b>40 → 4/8 = ½″, 60 → 6/8 = ¾″, 80 → 8/8 = 1″, 120 → 12/8 = 1½″</b> (25 and 35 are the small exceptions).`),
F('Pitch diameter and outside diameter of sprocket (p = pitch, N = teeth)',r`D=\dfrac{p}{\sin(180^\circ/N)}\qquad D_o=p\left[0.60+\cot\dfrac{180^\circ}{N}\right]`),
F('Chain length (in pitches) and center distance',r`L=2C+\dfrac{N_1+N_2}{2}+\dfrac{(N_2-N_1)^2}{40C}`,r`C=\dfrac p8\left[(2L-N_2-N_1)+\sqrt{(2L-N_2-N_1)^2-0.810(N_2-N_1)^2}\right]`),
F('Maximum pitch (n = small sprocket rpm)',r`p\le\left(\dfrac{900}{n}\right)^{2/3}`),
H('Design recommendations'),
UL(`Minimum teeth on the small sprocket: <b>17</b> (unless very low speed, ≈ 100 rpm). Typical: 12 (low), 17 (moderate), 21 (high), 27 (max quietness).`,`Maximum speed ratio: <b>7</b>. Larger sprocket: no more than <b>120 teeth</b>.`,`Center distance: <b>30 to 50 pitches</b>. Arc of contact on the small sprocket ≥ <b>120°</b>.`,`Lubrication types: I manual · II drip · III bath/disc · IV oil stream.`),
TIP(`Chains give a <b>positive</b>, no-slip velocity ratio (unlike belts). Use an <b>even number of links</b> to avoid an offset link, and odd tooth counts so wear is distributed.`)
),

TOPIC('Wire ropes & elevators','Rope construction, strength, bending load and the PSME elevator rule.',
P(`<b>Wire rope</b> = cold-drawn wires wrapped into <b>strands</b>, wrapped into a helix about a <b>core</b> (usually hemp or pulp). Designation <b>6×19 IPS, 1″</b>: 6 strands × 19 wires, grade (IPS = improved plow steel), 1-inch nominal diameter.`),
T(['Construction','Use'],[['6×7','Haulage, tramways, guy wires'],['6×19','General purpose, hoists, cranes'],['6×37','High-speed elevators, cranes, hoists'],['8×19','Extra flexible hoisting']]),
T(['Lay','Meaning'],[['Regular lay','Wires and strands twisted in <b>opposite</b> directions'],['Lang lay','Wires and strands twisted in the <b>same</b> direction'],['Preformed','Strands mechanically shaped to the helical form (low internal stress)'],['Non-preformed','Strands bent into place → high stresses in straight, unloaded rope']]),
F('Loads (w = unit weight, Ar = metal area, dr = rope diameter, ds = sheave diameter, dw = wire diameter)',r`F_t=\left(1+\dfrac ag\right)(W_L+W_r)+F_b\qquad W_r=wL\qquad S_t=\dfrac{F_t}{A_r}`),
F('Bending and strength',r`S_b=\dfrac{F_b}{A_r}=E_r\dfrac{d_w}{d_s}\ (E_r\approx12\times10^6\text{ psi})\qquad F_u=76{,}000\,d_r^2`),
F('Empirical (6×19)',r`w=1.6d_r^2\ \text{(lb/ft)}\qquad A_r\approx0.4d_r^2\ (\text{fiber core})\quad0.475d_r^2\ (\text{IWRC})\qquad d_w=0.063d_r\qquad d_s=34d_r`),
F('Factor of safety',r`N_{sf}=\dfrac{F_u-F_b}{F_t}`),
UL(`Common Nsf: small hoist 7, hot-ladle crane 8, guys 3.5, misc. hoisting 5, haulage/cranes/derricks 6.`),
H('Elevators (PSME)'),
F('',r`\text{no. of elevators}=\dfrac{\text{persons}}{220}\qquad\text{persons}=\dfrac{A_F}{9.3}\ (A_F\text{ in m}^2)`),
UL(`Rated load: platform area ≤ 4.65 m² → W = 35.10A² + 326.224A (kg); area &gt; 4.65 m² → W = 2.458A² + 611.36A − 621.4 (kg).`),
TIP(`The bending stress is often the <b>largest</b> stress in a rope — use a big sheave (ds ≥ 34 dr), because Sb ∝ dw/ds.`)
)
]});

LIB.push({id:'fast',c:'FASTENERS',n:'Fasteners & Joints',d:'Screw threads, bolts, power screws, riveted joints and welded joints.',topics:[

TOPIC('Screw threads: terms & series','Major, minor and pitch diameters, lead, thread series and classes.',
SV('thread'),
T(['Term','Meaning'],[
['Major diameter (nominal)','Largest diameter of the thread — the size by which the screw is specified'],['Minor (root/core) diameter','Smallest diameter'],['Pitch (effective) diameter','Mean of major and minor diameters'],
['Pitch','Distance from a point on one thread to the corresponding point on the next (axial)'],['Lead','Axial distance advanced in one revolution'],['Crest / root / flank','Top surface / bottom surface / surface joining them'],
['Depth of thread','Perpendicular distance between crest and root'],['Thread angle','Angle included by the flanks'],['Slope','Half the pitch']]),
UL(`<b>Bolt</b>: passes through holes and is secured by a nut. <b>Screw</b>: goes into a threaded hole (no nut). A bolt + nut = screw fastening.`),
T(['Series','Use'],[['UNC (coarse)','General use'],['UNF (fine)','Automobile and aircraft work'],['UNEF (extra fine)','Aeronautical equipment'],['8UN','Bolts for high-pressure pipe flanges, cylinder heads, studs']]),
T(['Class','Tolerance'],[['1A / 1B','Widest tolerances — quick, easy assembly even with bruised threads'],['2A / 2B','Normal production, most widely used'],['3A / 3B','Closest fit, <b>allowance is zero</b>']]),
P(`A = external thread, B = internal thread. Designation <b>2-6UNC-1A-RH</b> (nominal size 2 in, 6 threads/in, series UNC, class 1A external, right hand). Metric <b>M-20×3-5g</b>: M = metric, 20 mm nominal, pitch 3 mm, tolerance 5g (g = external, h = internal).`),
T(['Thread form','Angle'],[['V-thread (American / Unified)','60°'],['Sellers','60°, flat crest P/8'],['Whitworth','55°']]),
MEM(`<b>A = external</b> (bolt, “A” on the outside) and <b>B = internal</b> (nut, “B” inside the Bolt’s partner). Class <b>3 = closest</b> fit, class <b>1 = loosest</b>.`)
),

TOPIC('Bolt strength, tension & torque','Working strength of bolts, initial tension and tightening torque (Vallance and Faires).',
F('Working strength of a bolt',r`W=S_t\left(0.55d^2-0.25d\right)\quad(W\text{ lb},\ S_t\text{ psi},\ d\text{ in})`),
F('Initial tension (D = nominal diameter)',r`F_i=16{,}000\,D`),
F('Tightening torque',r`\text{Vallance: }T=0.2\,F_aD\qquad\text{Faires: }T=C\,D\,F_i\ (C=0.2\text{ as received},\ 0.15\text{ lubricated})`),
F('Bolt tensile stress / load',r`\text{Vallance: }S_w=C\,A_r^{0.418}\ \ F_a=C\,A_r^{1.418}\qquad\text{Faires: }S_d=\dfrac{S_y}{6}A_s^{0.5}\ \ F_e=\dfrac{S_y}{6}A_s^{1.5}`),
UL(`Vallance C = 5,000 (carbon steel), 10,000 (bronze), 15,000 (alloy steel). Ar / As = stress (tensile) area in in².`,`Depth of tap (Vallance): cast iron 1.5D, cast steel 1.25D. Faires: cast iron 1.5D, steel &amp; wrought iron D.`,`Bolt elongation: δ = lead × number of turns.`),
H('Bolt circle and spacing'),
F('',r`D_{bc}=D_i+2D_b\qquad Z=\dfrac{\pi D_{bc}}{N_T}`),
H('Thread stresses'),
F('Thread shear (Di = root diameter, t = nut thickness, Nt = threads engaged), tensile and compressive',r`S_s=\dfrac{F}{\pi D_i tN_t}\qquad S_t=\dfrac{F}{A_s}\qquad S_c=\dfrac{F}{\frac\pi4(D_o^2-D_i^2)N_t}`),
H('Set screws'),
F('Power and torque transmitted by a single set screw (D shaft in., d screw in.)',r`P=\dfrac{DNd^{2.3}}{50}\qquad T=1250\,Dd^{2.3}\ \text{(lb-in)}`),
TIP(`Tightening torque ≈ <b>0.2·D·F</b> is the “universal” rule: about 80–90 % of the torque is lost to friction; only ≈ 10 % becomes bolt tension.`)
),

TOPIC('Power screws','Thread forms, torque to raise/lower a load, efficiency, self-locking.',
P(`<b>Power screws</b> move machine parts against resisting forces (jacks, presses, lathe lead screws, tensile testers). Efficiency of conventional power screws is only <b>30–70 %</b>; <b>ball screws ≈ 90 %</b>.`),
T(['Thread','Shape','Factor b'],[['Square / Sellers square','Rectangular','1'],['Acme','29°','0.968'],['Trapezoidal metric','30°','0.966'],['American Standard coarse','60°','0.866'],['Buttress','45°/7° asymmetrical','—']]),
MEM(`b = <b>cos of the half-thread angle</b> (taken in the normal plane): square cos 0° = 1, Acme cos 14.5° = 0.968, American std cos 30° = 0.866.`),
F('Geometry',r`L=n\,P\ (\text{single}=P,\ \text{double}=2P,\ \text{triple}=3P)\qquad\tan\alpha=\dfrac{L}{\pi D_m}\qquad D_o=D_i+\dfrac L2`),
F('Thread torque (f = thread friction, Dm = mean diameter)',r`T_f(\text{raise})=\dfrac{WD_m}{2}\left[\dfrac{b\tan\alpha+f}{b-f\tan\alpha}\right]\qquad T_f(\text{lower})=\dfrac{WD_m}{2}\left[\dfrac{b\tan\alpha-f}{b+f\tan\alpha}\right]`),
F('Collar friction and total torque',r`T_c=\dfrac{f_cWD_c}{2}\qquad D_c=\dfrac{D_o+D_i}{2}\qquad T_{tot}=T_c+T_f\qquad P_i=2\pi T_{tot}N`),
F('Efficiency and velocity',r`e=\dfrac{P_o}{P_i}=\dfrac{WL}{2\pi T_{tot}}=\dfrac{\tan\alpha}{\tan(\alpha+\phi)+\dfrac{f_cD_c}{D_m}}\qquad V=NL`),
UL(`<b>Self-locking</b> (load will not lower by itself): the lowering torque is positive, i.e. <b>f ≥ b·tan α</b>. A self-locking screw has efficiency &lt; 50 %.`),
TIP(`Raising: friction adds (+f). Lowering: friction opposes the load (−f). If lowering torque comes out <i>negative</i>, the screw would overhaul — a brake is needed.`)
),

TOPIC('Riveted joints','Types, failure modes, joint efficiency and rivet diameter.',
P(`A <b>rivet</b> has a head, shank and tail; it makes a <b>permanent</b> fastening between plates (boilers, tanks, ships, bridges).`),
T(['Joint','Description'],[['Lap','Plates overlap; riveted through the overlap'],['Butt (single/double strap)','Plates butt together; one or two cover straps (straps) riveted over the joint'],['Single / double / triple riveted','Number of rows of rivets'],['Chain riveting','Rivets in adjacent rows are in line'],['Zig-zag riveting','Rivets in adjacent rows are staggered']]),
T(['Term','Meaning'],[['Pitch p','Center of one rivet to the next, parallel to the seam'],['Back pitch pb','Perpendicular distance between center lines of successive rows'],['Diagonal pitch pd','Between centers of rivets in adjacent rows (zig-zag)'],['Margin m','Distance from rivet-hole center to the nearest plate edge']]),
H('Failure modes and strengths (per pitch)'),
F('Tearing between rivets, shear, crushing (bearing)',r`F_t=S_t(p-d)t\qquad F_s=S_s\dfrac\pi4d^2n\ (\times2\text{ if double shear})\qquad F_c=S_c\,d\,t\,n`),
F('Efficiency',r`e=\dfrac{\text{least of }F_t,F_s,F_c}{S_{tm}\,p\,t}\qquad d\approx1.2\sqrt t\ \text{to}\ 1.4\sqrt t`),
UL(`S_tm = tensile strength of the (solid) plate material. Always compare the <b>three</b> strengths and take the smallest.`,`Strength of the unpunched plate per pitch = S_t · p · t.`),
TIP(`Joint efficiency can never exceed 100 %. Typical best values: single-riveted lap ≈ 50–60 %, triple-riveted butt ≈ 80–90 %.`)
),

TOPIC('Welded joints','Welding processes, joint types, fillet weld throat and electrode codes.',
P(`A <b>welded joint</b> is a permanent joint obtained by fusion of the edges of the parts, with or without pressure and filler material.`),
T(['Process','Description'],[
['<b>1. Fusion welding</b>','Molten metal supplied to the joint, from the parent metal or a filler'],
['Thermit','Mixture of iron oxide + aluminum is ignited; oxide reduced to molten iron'],
['Gas welding','Oxy-acetylene or hydrogen flame; welding rod supplies metal; flux removes slag'],
['Electric arc','Heat from a continuous arc; the work forms one electrode and the rod the other. Unshielded arc (bare rod) vs shielded arc (coated rod)'],
['<b>2. Forge welding</b>','Heated in a forge then hammered (electric-resistance welding is an example)'],
['<b>3. Soldering</b>','Alloy of lead and tin (solder) applied in the molten state between the pieces'],
['<b>4. Brazing</b>','Non-ferrous filler (copper alloy) is melted and applied to the pieces']]),
T(['Joint','Notes'],[['Lap / fillet joint','Overlapping plates; triangular fillet weld. Single transverse, double transverse or parallel fillet'],['Butt joint','Square, single-V, single-U, double-V, double-U'],['Others','T-joint, corner joint, edge joint']]),
SV('fillet'),
F('Strength of welds',r`\text{butt: }F=S_t\,t\,L\qquad\text{fillet: }F=S_s(2L\cdot b\cos45^\circ)\ \ (\text{two fillets})\ \ \text{throat}=0.707b`),
H('Electrode code (example E6010)'),
UL(`<b>E</b> = electrode · <b>60</b> = minimum tensile strength in ksi (60,000 psi) · <b>1</b> = welding position (1 = all positions) · <b>0</b> = type of coating and current. Coded by ASTM &amp; AWS.`),
TIP(`Fillet-weld problems: the throat is <b>0.707 × leg</b>, and the weld is assumed to fail in <b>shear</b> on the throat. Don’t forget how many welds (one side or both).`)
)
]});

LIB.push({id:'shop',c:'SHOP PRACTICE',n:'Machine Shop Practice',d:'Drill-press and lathe operations, cutting tools, cutting speed, taper, milling and planing formulas.',topics:[

TOPIC('Drill press operations','Drilling, reaming, tapping, counterboring and friends.',
T(['Operation','What it does'],[
['Drilling','Producing a hole by removing metal from a solid using a <b>twist drill</b>'],
['Reaming','Sizing and producing a <b>smooth round hole</b> from a previously drilled hole'],
['Tapping','Cutting <b>internal threads</b> with a tap'],
['Counterboring','Enlarging the top of a drilled hole to a given depth, leaving a <b>square shoulder</b> for a bolt or cap-screw head'],
['Countersinking','Producing a <b>tapered (cone-shaped)</b> enlargement at the end of a hole'],
['Spot-facing','Smoothing and squaring the surface around a hole as a seat for a cap-screw head or nut'],
['Center drilling','Drilling a small starting hole for a lathe center']]),
H('Twist-drill parts'),
P(`Shank (taper shank), neck, flutes, body, land, margin, <b>lip (cutting edge)</b>, <b>chisel edge</b> (dead center), heel, lip clearance, helix angle (rake).`),
MEM(`<b>Counter-bore = square shoulder. Counter-sink = cone (sink = slope).</b> Ream = smooth finish; Tap = thread.`)
),

TOPIC('Lathe operations & cutting tools','Facing, turning, taper, threading, knurling and tool angles.',
T(['Lathe operation','Description'],[
['Facing','Machining the <b>end</b> of the workpiece flat (feed perpendicular to the axis)'],['Turning (straight/taper/contour/form)','Reducing diameter; taper, contour and form-turning shape the profile'],
['Chamfering','Beveling the end'],['Cut-off (parting)','Cutting the workpiece off'],['Threading','Cutting threads with a single-point tool'],['Boring','Enlarging an existing hole'],['Drilling','Drilling on the lathe axis'],['Knurling','Pressing a diamond pattern for grip']]),
F('Taper',r`\text{Taper}=\dfrac{D_{large}-d_{small}}{\text{taper length}}`),
H('Single-point cutting tool'),
P(`Parts: <b>point, face, flank, shank, nose radius, cutting edge</b>. Angles: <b>side rake</b>, back rake, end/side relief, end/side cutting-edge angles.`),
TIP(`When a question asks “what operation makes the end flat / square”? → <b>facing</b>. “Making a tapered end” → taper turning or chamfering (a small 45° taper).`)
),

TOPIC('Cutting speed, feed & machining time','The formulas the board loves: V = πDN, T = L/fN, milling feed and planer time.',
F('Cutting speed and turning time',r`V=\pi DN\ (D\text{ in ft},\ N\text{ rpm}\to\text{fpm})\qquad T=\dfrac{L}{fN}\ (f\text{ in/rev})`),
F('Milling',r`f_m=f_t\,n_t\,N\qquad T=\dfrac{6.3D}{W}=\dfrac{12.6D\cos A}{D+4d}\ \ (\text{teeth in cutter})`),
UL(`fm = table feed (in/min), ft = feed per tooth, nt = number of teeth, N = rpm; D = cutter diameter, W = width of cut, d = depth of cut, A = helix angle.`),
F('Planing / shaping time (L = stroke length ft, W = width in, Vc = cutting speed, Vr = return speed)',r`T=\dfrac WL\left[L\left(\dfrac1{V_c}+\dfrac1{V_r}\right)+0.025\right]`),
TIP(`Always convert diameter to <b>feet</b> for V = πDN in fpm (or use V = πDN/12 with D in inches). Machining time = length of cut ÷ (feed × rpm); add approach and overtravel if the problem gives them.`),
WARN(`Don’t confuse <b>feed per revolution</b> (lathe, drill) with <b>feed per tooth</b> (mill) and <b>table feed (in/min)</b>.`)
)
]});
