LIB.push({id:'som',c:'STRENGTH',n:'Strength of Materials',d:'Simple stresses, torsion, bending, beams, thermal and combined stress, Mohr’s circle, fatigue and stress concentration.',topics:[

TOPIC('Simple stresses: tension, compression, bearing, shear','Which area to use for which stress — the number-one source of mistakes.',
P(`Stress is <b>force per unit area</b>. The only skill you really need: pick the correct <b>area</b>.`),
F('Direct stress',r`S=\dfrac{F}{A}`),
T(['Stress','Area to use','Formula'],[
['Tension / compression','Cross-section ⟂ to load: solid round A = πD²/4 · hollow A = π/4 (Do² − Di²)','S = F/A'],
['Bearing (contact pressure)','<b>Projected area</b>: pin → d × t · shaft in bearing → D × L','Sb = F / projected area'],
['Direct shear','Area being <b>cut</b>: single shear πd²/4 · <b>double shear 2 × πd²/4</b> · punching π d t','Ss = F / shear area']]),
F('Design stress',r`S_d=\dfrac{S_y}{N_{sf}}\ \ (\text{ductile})\qquad S_d=\dfrac{S_u}{N_{sf}}\ \ (\text{brittle})`),
UL(`Bearing differs from compressive stress: it is the <b>contact pressure</b> between separate bodies.`,`In a clevis with a pin in double shear, each shear plane carries F/2.`),
TIP(`For every problem, sketch the cut: “what area would I tear/crush/slice?” If a bolt is sheared across two planes, double the area. For punching a hole: shear area = <b>perimeter × thickness = πdt</b>.`)
),

TOPIC('Strain, Hooke’s law & strain energy','Axial and shear deformation, bulk modulus and stored energy.',
F('Axial deformation',r`\delta=\dfrac{FL}{AE}`,r`\varepsilon=\dfrac{\delta}{L}`),
F('Shear deformation',r`S_s=G\varepsilon_s\quad\Rightarrow\quad \delta_s=\dfrac{FL}{AG}`),
F('Poisson’s ratio & bulk modulus',r`\nu=\dfrac{E}{2G}-1`,r`K=\dfrac{E}{3(1-2\nu)}`,r`D=\dfrac{E(1-\nu)}{(1-2\nu)(1+\nu)}\ \ (\text{constrained modulus})`),
F('Strain energy',r`U=\tfrac12 F\,\delta=\dfrac{F^2L}{2AE}`),
P(`<b>Tri-axial stress</b>: strain in one direction = direct strain + the Poisson (indirect) strains caused by the other two:`),
F('',r`\varepsilon_x=\dfrac{S_x}{E}-\nu\left(\dfrac{S_y}{E}+\dfrac{S_z}{E}\right)`),
TIP(`Springs-in-series logic applies here: a bar with different sections in series → add the δ of each part. Bars in parallel share the deformation (δ equal) but not the force.`)
),

TOPIC('Torsion','Shear stress and twist in round shafts, solid and hollow.',
F('Torsional shear stress (outer fiber) and twist',r`S_s=\dfrac{Tc}{J}=\dfrac{T}{Z_p}`,r`\theta=\dfrac{TL}{JG}`),
T(['Section','J (polar moment)','Max shear stress'],[
['Solid circular, diameter D','πD⁴/32','16T / πD³'],
['Hollow, Do, Di, B = Di/Do','π(Do⁴ − Di⁴)/32','16T Do / π(Do⁴ − Di⁴) = 16T / [πDo³(1 − B⁴)]']]),
UL(`Polar section modulus Zp = J/c`,`T = maximum torque · L = length · G = shear modulus`,`Power: P = 2πTN (SI) or HP = 2πTN/33000 (T in lb-ft, N in rpm)`),
TIP(`16T/πD³ is the formula you will use the most. Notice the D³: doubling the diameter cuts the stress by <b>8×</b>, while twist (D⁴) drops by 16×.`)
),

TOPIC('Bending (flexure)','The flexure formula, section moduli, and rectangular/circular beams.',
F('Flexure formula',r`S_b=\dfrac{Mc}{I}=\dfrac{M}{Z}\qquad Z=\dfrac{I}{c}`),
T(['Section','I','c','Max bending stress'],[
['Solid circular','πD⁴/64','D/2','32M / πD³'],
['Hollow circular','π(Do⁴ − Di⁴)/64','Do/2','32M Do / π(Do⁴ − Di⁴)'],
['Rectangle b × h','bh³/12','h/2','6M / bh²']]),
H('Shear stress in beams'),
F('',r`\text{rectangle: }S_s=\dfrac{3V}{2bh}\qquad\text{circle: }S_s=\dfrac{4V}{3A}=\dfrac{16V}{3\pi D^2}`),
P(`The <b>maximum shear</b> in a beam occurs at the <b>neutral axis</b> and is <i>1.5×</i> the average for a rectangle (1.33× for a circle). Bending stress is maximum at the outer fiber.`),
MEM(`Rectangle: <b>6M over b-h-squared</b> (bending) and <b>3V over 2-b-h</b> (shear). Circle: <b>32 for bending, 16 for torsion</b> — the same πD³ underneath.`)
),

TOPIC('Beam formulas & deflection','Moment and deflection coefficients for cantilever, simply supported and fixed beams.',
SV('beams','Maximum moment and deflection for a point load.'),
T(['Beam','Load','Max moment','Max deflection','End slope'],[
['Cantilever','Point load F at free end','FL','FL³ / 3EI','FL² / 2EI'],
['Cantilever','Uniform w (W = wL)','wL² / 2','wL⁴ / 8EI','wL³ / 6EI'],
['Simply supported','Point load F at center','FL / 4','FL³ / 48EI','FL² / 16EI'],
['Simply supported','Uniform w','wL² / 8','5wL⁴ / 384EI','wL³ / 24EI'],
['Fixed–fixed','Point load F at center','FL / 8','FL³ / 192EI','0'],
['Fixed–fixed','Uniform w','wL² / 12 (at ends)','wL⁴ / 384EI','0']]),
P(`<b>Cantilever with end moment M</b>: δ = ML²/2EI, θ = ML/EI. <b>Simply supported with load F at distance a from one end (b from the other)</b>: M = (ab/L)F.`),
MEM(`Point load denominators: <b>3 – 48 – 192</b> (cantilever, simple, fixed). Uniform load: <b>8 – 384/5 – 384</b>. Moments for a point load: <b>FL, FL/4, FL/8</b>.`),
TIP(`Fixed-ends beams are <b>4× stiffer</b> than simply supported and 64× stiffer than a cantilever of the same length. If a quiz option has the right number but wrong support type, it is a trap.`)
),

TOPIC('Thermal stress, combined stress & buckling','Restrained expansion, axial + bending + torsion, and columns.',
F('Thermal elongation / stress (restrained)',r`\delta=\alpha L\,\Delta t\qquad \varepsilon=\alpha\,\Delta t\qquad S=\alpha E\,\Delta t`),
P(`A <b>free</b> member expands with no stress; if both ends are fixed (restrained), compressive stress S = αEΔt develops. Area changes by 2α, volume by 3α.`),
H('Combined stress shortcuts (shafts of diameter D)'),
T(['Loads','Max shear','Max normal'],[
['Axial + bending','—','S = F/A + Mc/I'],
['Bending + torsion','(16/πD³)√(T² + M²)','(16/πD³)[M + √(M² + T²)]'],
['Axial + torsion','(16/πD³)√[T² + (FD/8)²]','(16/πD³)[FD/8 + √(T² + (FD/8)²)]'],
['Axial + bending + torsion','(16/πD³)√[T² + (M + FD/8)²]','(16/πD³)[(M + FD/8) + √(T² + (M + FD/8)²)]']]),
H('Buckling'),
P(`<b>Buckling</b> is loss of stability of a compression member; it depends on slenderness (L/k) rather than material strength. <b>Radius of gyration</b> k = √(I/A); for a solid round shaft k = D/4. If the axial load is compressive, multiply the axial term FD/8 by the <b>buckling (column) factor</b>:`),
F('',r`B=\dfrac{1}{1-0.0044\,(L/k)}`),
TIP(`When a problem gives both bending and torsion, <b>always combine</b> — never add the two stresses directly. Memorize the pair: √(T²+M²) for shear and M+√(T²+M²) for normal.`)
),

TOPIC('Mohr’s circle (principal stresses)','Find maximum/minimum normal and shear stresses graphically or by formula.',
SV('mohr'),
F('Principal and maximum shear stresses',r`c=\dfrac{\sigma_x+\sigma_y}{2}`,r`R=\sqrt{\left(\dfrac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}`,r`\sigma_{1,2}=c\pm R\qquad\tau_{max}=R`),
UL(`Principal planes: shear stress is <b>zero</b> (σ₁ and σ₂ are on the horizontal axis).`,`Maximum shear planes are <b>45°</b> from the principal planes (90° on the circle).`,`On the circle, angles are doubled (2θ).`),
TIP(`Memorize <b>the center is the average of σx and σy</b> and <b>the radius is the maximum shear</b>. Everything else follows: σ₁ = center + R, σ₂ = center − R.`)
),

TOPIC('Variable stress & fatigue (Soderberg / Goodman)','Mean and alternating stress, and the design equations for fatigue.',
F('Definitions',r`S_m=\tfrac12(S_{max}+S_{min})\qquad S_a=\tfrac12(S_{max}-S_{min})`),
T(['Loading','Profile','Mean Sm','Alternating Sa'],[
['Reversed','Smin = −Smax','0','Smax'],
['Repeated','Smin = 0','Smax/2','Smax/2'],
['Fluctuating','Both positive/varying','½(Smax + Smin)','½(Smax − Smin)'],
['Alternating','General','½(Smax + Smin)','½(Smax − Smin)']]),
SV('soder','Soderberg line. Design line = failure line divided by N.'),
F('Fatigue design equations',r`\dfrac{1}{N}=\dfrac{S_m}{S_y}+\dfrac{S_a}{S_n}\ \ (\text{Soderberg — ductile})`,r`\dfrac{1}{N}=\dfrac{S_m}{S_u}+\dfrac{S_a}{S_n}\ \ (\text{Goodman — brittle})`),
MEM(`<b>Soderberg = Strong on Yield (ductile), Goodman = Good for Ultimate (brittle)</b>. For a fully reversed load, Sm = 0 → N = Sn / Sa.`)
),

TOPIC('Stress concentration & notch sensitivity','Why holes, keyways and shoulders weaken a part under fatigue.',
P(`<b>Stress concentration</b> makes actual stress in a member higher than the nominal value from the elementary equations.`),
MEM(`The raisers spell <b>“THANKS G”</b>: <b>T</b>hreads, <b>H</b>oles, <b>A</b>brupt section changes, <b>N</b>otches, <b>K</b>eyways, <b>S</b>plines, <b>G</b>rooves.`),
F('Stress concentration factor and notch sensitivity',r`k=\dfrac{S_{max}}{S_{N}}`,r`q=\dfrac{k_f-1}{k_t-1}\qquad q=\dfrac{1}{1+a/r}`),
UL(`kt = theoretical (static) factor; kf = fatigue factor (kf = 1 + q(kt − 1)).`,`r = notch radius (in). <b>a = 0.0025</b> for quenched &amp; tempered steels, <b>a = 0.01</b> for annealed &amp; normalized steels.`,`q = 0 means no notch effect; q = 1 means full effect.`),
H('Shaft with a transverse radial hole'),
F('',r`S_b=\dfrac{M}{\dfrac{\pi D^3}{32}-\dfrac{dD^2}{6}}\qquad S_s=\dfrac{T}{\dfrac{\pi D^3}{16}-\dfrac{dD^2}{6}}`),
TIP(`Ductile materials under <b>static</b> load may ignore stress concentration; under <b>fatigue</b> always apply it (via kf).`)
)
]});

LIB.push({id:'mech',c:'MECHANICS',n:'Engineering Mechanics',d:'Statics, friction, cables, kinematics, projectiles, circular motion, work-energy, impulse and impact.',topics:[

TOPIC('Vectors & static equilibrium','Components, resultants, dot and cross products, and equilibrium conditions.',
T(['Branch','Deals with'],[['Statics','Forces and effects on bodies at rest'],['Dynamics','Motion and effect of forces on moving bodies'],['Kinematics','Motion <b>without</b> considering forces'],['Kinetics','Forces and their effect on acceleration']]),
F('Components and resultant',r`A_x=A\cos\theta\quad A_y=A\sin\theta\quad |A|=\sqrt{A_x^2+A_y^2}\quad\theta=\tan^{-1}\dfrac{A_y}{A_x}`),
F('Two forces at an angle (law of cosines / sines)',r`R^2=F_1^2+F_2^2-2F_1F_2\cos\theta\qquad \dfrac{R}{\sin\theta}=\dfrac{F_2}{\sin\alpha}`),
T(['Product','Formula','Use'],[['Dot (scalar)','A·B = |A||B|cosθ = AxBx + AyBy + AzBz','Work. θ = 90° → 0 (perpendicular)'],['Cross (vector)','A×B = |A||B|sinθ (determinant i,j,k)','Torque. θ = 0° → 0 (parallel)']]),
F('Static equilibrium',r`\sum F_x=0,\quad\sum F_y=0,\quad\sum M=0`),
TIP(`Dot product = work (a <i>scalar</i>, “d<b>o</b>t → <b>o</b>ne number”). Cross product = torque (a vector perpendicular to both).`)
),

TOPIC('Friction','Static, sliding, rolling and belt friction.',
P(`<b>Static</b> friction acts between stationary surfaces; <b>dynamic</b> between surfaces in relative motion; <b>rolling</b> with surface rotation.`),
F('Coulomb friction',r`F_f\le\mu N\quad(\text{about to slip: }F_f=\mu N)\qquad \mu=\tan\phi`),
UL(`φ = angle of friction; N = normal reaction.`,`<b>Inclined plane</b>: a block just doesn’t slide when the incline angle θ = φ (max inclination without sliding).`),
F('Rolling friction and belt (rope) friction',r`F_f=\mu\dfrac{W}{r}`,r`\dfrac{T_1}{T_2}=e^{f\theta}\quad(\theta\text{ in radians},\ T_1=\text{tight side})`),
TIP(`Belt-friction problems: convert the wrap angle to <b>radians</b> before using e^{fθ}. 180° = π rad, one full wrap = 2π.`)
),

TOPIC('Cables: parabolic and catenary','Suspended cables with uniform load.',
T(['Cable','Load distributed along','Use when'],[['Parabolic','The <b>span</b> (horizontal)','Span/sag L/d &gt; 10 (flat cables, suspension bridges)'],['Catenary','The <b>length</b> of the cable','L/d ≤ 10 (sagging cables like power lines)']]),
H('Parabolic cable (symmetrical supports)'),
F('x = half-span, d = sag',r`H=\dfrac{wx^2}{2d}\qquad T=\sqrt{(wx)^2+H^2}`,r`S\approx L+\dfrac{8d^2}{3L}-\dfrac{32d^4}{5L^3}`),
H('Catenary'),
F('c = H/w (parameter)',r`y=c\cosh\dfrac{x}{c}\quad s=c\sinh\dfrac{x}{c}\quad y^2=c^2+s^2`,r`T=wy\quad H=wc\quad x=c\ln\dfrac{s+y}{c}`),
UL(`Total length of symmetrical catenary = 2s; span = 2x.`,`<b>Unsymmetrical supports</b>: T₁ = wy₁, T₂ = wy₂; span = x₁ + x₂; length = s₁ + s₂.`),
MEM(`<b>Parabola = Planar span (load per horizontal foot). Catenary = Cable length.</b> The catenary tension at any point is just <b>T = w · y</b>.`)
),

TOPIC('Kinematics: straight line & rotation','Constant-acceleration equations and the rotational twins.',
T(['Linear','Rotational'],[['v₂ = v₁ ± at','ω₂ = ω₁ ± αt'],['v₂² = v₁² ± 2aS','ω₂² = ω₁² ± 2αθ'],['S = v₁t ± ½at²','θ = ω₁t ± ½αt²'],['s = vt (constant velocity)','θ = ωt (constant ω)']]),
F('Link between rotation and translation',r`s=r\theta\qquad v=r\omega\qquad a=r\alpha`),
UL(`θ in <b>radians</b>, ω in rad/s, α in rad/s². 1 rev = 2π rad; N rpm → ω = 2πN/60.`),
H('Free-falling body'),
F('',r`v_2=v_1\pm gt\quad v_2^2=v_1^2\pm2gS\quad S=v_1t\pm\tfrac12gt^2`,r`\text{thrown up: }h_{max}=\dfrac{v_1^2}{2g},\quad t_{up}=\dfrac{v_1}{g},\quad t_{flight}=\dfrac{2v_1}{g}`),
TIP(`Sign rule: use <b>+g going down, −g going up</b>. At maximum height, v = 0. Time up = time down; total flight = 2v/g. (This is the “time to return” trap: many students give v/g.)`)
),

TOPIC('Projectile motion','Horizontal, vertical components, maximum height and range.',
F('Components',r`v_{ox}=v_o\cos\theta\quad v_{oy}=v_o\sin\theta\quad x=v_{ox}t`,r`y=v_{oy}t-\tfrac12gt^2`),
F('Height, range and trajectory',r`h=\dfrac{v_o^2\sin^2\theta}{2g}\qquad R=\dfrac{v_o^2\sin2\theta}{g}`,r`y=x\tan\theta-\dfrac{gx^2}{2v_o^2\cos^2\theta}`),
UL(`Horizontal velocity is <b>constant</b> (ax = 0); vertical motion is free fall (ay = −g).`,`Maximum range occurs at <b>θ = 45°</b> (no drag).`,`Complementary angles (θ and 90° − θ) give the <b>same range</b>.`),
TIP(`Always split into x and y first. The only quantity shared by both directions is <b>time</b>.`)
),

TOPIC('Circular motion, pendulums & banking','Centrifugal force, critical velocity, conical pendulum and banked curves.',
F('Centrifugal force',r`CF=m\omega^2r=\dfrac{W}{g}\dfrac{v^2}{r}`),
P(`Centrifugal force is a pseudo force directed <b>away</b> from the axis; centripetal force acts <b>toward</b> the center.`),
H('Vertical circle'),
UL(`<b>Top</b>: tension and velocity are <b>minimum</b>; <b>bottom</b>: tension and velocity are <b>maximum</b>.`),
F('Critical velocity at the top (liquid doesn’t spill)',r`v_{critical}=\sqrt{gR}\qquad\omega_{min}=\sqrt{g/R}`),
H('Pendulums'),
F('Simple pendulum',r`t=2\pi\sqrt{\dfrac{L}{g}}\qquad f=\dfrac{1}{2\pi}\sqrt{\dfrac{g}{L}}`),
F('Conical pendulum',r`\tan\theta=\dfrac{v^2}{gR}\qquad t=2\pi\sqrt{\dfrac{h}{g}}`),
H('Banking of curves'),
F('Frictionless (ideal angle) and with friction',r`\tan\theta=\dfrac{v^2}{gR}`,r`\tan(\theta+\phi)=\dfrac{v^2}{gR}\quad(\text{impending slipping out})\qquad\tan(\theta-\phi)=\dfrac{v^2}{gR}\quad(\text{slipping down})`),
MEM(`Banking and conical pendulum share <b>tanθ = v²/gR</b>. Critical top speed <b>√(gR)</b>. A satellite just above the surface also uses v = √(gR).`)
),

TOPIC('Work, energy, impulse, momentum & impact','Conservation laws, restitution and moments of inertia.',
F('Work-energy',r`W=Fs\qquad P=\dfrac{W}{t}\qquad PE=mgh\qquad KE=\tfrac12mv^2`,r`KE_A\pm\text{work}\pm Wh=KE_B`),
F('Impulse and momentum',r`F\,\Delta t=mv_2-mv_1\qquad p=mv`),
P(`<b>Conservation of momentum</b>: momentum lost by one body = momentum gained by the other: m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′.`),
F('Coefficient of restitution',r`e=\dfrac{v_2'-v_1'}{v_1-v_2}\qquad e=\sqrt{\dfrac{h_2}{h_1}}\ \ (\text{dropped ball})`),
T(['Collision','e'],[['Perfectly elastic','1'],['Elastic / inelastic','0 &lt; e &lt; 1'],['Perfectly inelastic','0']]),
H('Rotating bodies'),
F('',r`I=mk^2=\dfrac{W}{g}k^2\quad KE_R=\tfrac12I\omega^2\quad T=I\alpha`,r`KE_{total}=\tfrac12mv^2+\tfrac12I\omega^2`),
UL(`<b>Radius of oscillation</b> and center of percussion: Q = k₀²/r.`,`Average force of a blow (pile driver): F = Ws/d (W = hammer weight, s = total drop height, d = pile penetration).`),
TIP(`Perfectly inelastic collision: bodies <b>move together</b> afterward → use momentum only, e = 0. Energy is <i>not</i> conserved in any real collision.`)
)
]});
