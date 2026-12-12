/* Illustrations for the Power & Industrial Plant Library */
SVGS.extint=`<svg viewBox="0 0 560 250" role="img" aria-label="Intensive versus extensive: cut the system in half">
<rect x="20" y="40" width="230" height="110" rx="10" class="fl"/>
<text x="30" y="30" class="a">WHOLE SYSTEM</text>
<text x="36" y="70">m = 2 kg</text><text x="36" y="90">V = 2 m³</text><text x="36" y="110">T = 300 K</text><text x="36" y="130">P = 100 kPa</text>
<text x="150" y="70">U = 800 kJ</text><text x="150" y="90">ρ = 1 kg/m³</text>
<line x1="270" y1="95" x2="300" y2="95" class="ax"/><path class="ax" d="M294 89 L304 95 L294 101"/>
<text x="262" y="78" class="m" style="font-size:11px">cut in half</text>
<rect x="320" y="40" width="105" height="110" rx="10" class="fk"/><rect x="435" y="40" width="105" height="110" rx="10" class="fk"/>
<text x="330" y="30" class="a">EACH HALF</text>
<text x="330" y="70" class="r">m = 1 kg ↓</text><text x="330" y="90" class="r">V = 1 m³ ↓</text><text x="330" y="110" class="a">T = 300 K =</text><text x="330" y="130" class="a">P = 100 kPa =</text>
<text x="330" y="146" class="r" style="font-size:11px">U = 400 ↓</text>
<text x="445" y="70" class="r">m = 1 kg ↓</text><text x="445" y="90" class="r">V = 1 m³ ↓</text><text x="445" y="110" class="a">T = 300 K =</text><text x="445" y="130" class="a">P = 100 kPa =</text><text x="445" y="146" class="a" style="font-size:11px">ρ = 1 =</text>
<text x="20" y="188" class="r">Value changes (halves)  →  EXTENSIVE: m, V, U, H, S, E, total momentum</text>
<text x="20" y="210" class="a">Value stays the same  →  INTENSIVE: T, P, ρ, v, SG, specific properties (u, h, s, c)</text>
<text x="20" y="236" class="m">Trick: extensive ÷ mass = specific property = intensive</text>
</svg>`;

SVGS.phase=`<svg viewBox="0 0 640 320" role="img" aria-label="Phase regions of water on a T-v diagram">
<line class="ax" x1="60" y1="260" x2="540" y2="260"/><line class="ax" x1="60" y1="260" x2="60" y2="20"/>
<path d="M110 215 Q150 120 270 70 Q390 125 490 215 Z" class="fl" opacity=".7"/>
<path class="cv" d="M110 215 Q150 120 270 70"/><path class="cv" d="M270 70 Q390 125 490 215" style="stroke:var(--bad)"/>
<circle class="pt" cx="270" cy="70" r="5"/><text x="278" y="62" class="r">Critical point</text>
<line class="dash" x1="70" y1="160" x2="530" y2="160"/><text x="330" y="152" class="m" style="font-size:11px">constant-P line: T = Tsat while inside the dome</text>
<text x="76" y="110" class="a">COMPRESSED</text><text x="76" y="126" class="a">(SUBCOOLED)</text><text x="76" y="142" class="a">LIQUID</text>
<text x="200" y="215" class="a">SATURATED MIXTURE</text><text x="206" y="231" class="m">(liquid + vapor, use x)</text>
<text x="400" y="100" class="r">SUPERHEATED</text><text x="400" y="116" class="r">VAPOR</text>
<text x="86" y="250" class="m" style="font-size:11px">sat. liquid x = 0</text><text x="396" y="250" class="m" style="font-size:11px">sat. vapor x = 1</text>
<text x="500" y="278" class="m">v →</text><text x="66" y="34" class="m">T ↑</text>
<text x="60" y="292" class="m">At the same P:  T &lt; Tsat → compressed liquid  ·  T = Tsat → saturated</text><text x="60" y="310" class="m">T &gt; Tsat → superheated vapor</text>
</svg>`;

SVGS.hs=`<svg viewBox="0 0 560 280" role="img" aria-label="Reversible and actual turbine expansion on an h-s diagram">
<line class="ax" x1="60" y1="250" x2="530" y2="250"/><line class="ax" x1="60" y1="250" x2="60" y2="20"/>
<text x="496" y="270" class="m">s (entropy) →</text><text x="66" y="34" class="m">h ↑</text>
<path class="ln" d="M110 70 Q200 55 300 30" /><text x="306" y="40" class="m" style="font-size:11px">P₁ (high)</text>
<path class="ln" d="M130 200 L390 125" /><text x="396" y="125" class="m" style="font-size:11px">P₂ (low)</text>
<circle class="pt" cx="190" cy="63" r="5"/><text x="170" y="56" class="a">1</text>
<line class="dash" x1="190" y1="63" x2="190" y2="183" style="stroke:var(--accent);stroke-width:2.4"/><circle class="pt" cx="190" cy="183" r="5" style="fill:var(--accent)"/>
<text x="158" y="198" class="a">2s</text><text x="62" y="130" class="a">isentropic</text><text x="62" y="146" class="a">(reversible)</text>
<line class="red" x1="190" y1="63" x2="280" y2="157"/><circle class="pt" cx="280" cy="157" r="5"/><text x="288" y="168" class="r">2a (actual)</text>
<line class="ax" x1="190" y1="183" x2="278" y2="183" style="stroke:var(--bad);stroke-dasharray:4 3"/><text x="196" y="212" class="r">entropy generated (s₂a &gt; s₂s)</text>
<text x="300" y="70" class="a">Δhs = h₁ − h₂s  (ideal work)</text><text x="300" y="88" class="r">Δha = h₁ − h₂a  (actual work)</text>
<text x="300" y="112" style="font-size:13px">ηT = Δha / Δhs  &lt; 1  →  irreversible</text>
<text x="60" y="244" class="m" style="font-size:11px"></text>
</svg>`;

SVGS.select=`<svg viewBox="0 0 620 300" role="img" aria-label="Hydraulic turbine selection by head and flow">
<line class="ax" x1="60" y1="270" x2="540" y2="270"/><line class="ax" x1="60" y1="270" x2="60" y2="20"/>
<text x="440" y="290" class="m">Flow rate Q (volume) →</text><text x="66" y="32" class="m">Head H ↑</text>
<rect x="70" y="30" width="150" height="70" rx="8" class="fb"/><text x="82" y="54" class="r">PELTON (impulse)</text><text x="82" y="72" class="m">high head, low flow</text><text x="82" y="90" class="m">≥ 150 m · 1300 ft +</text>
<rect x="70" y="106" width="270" height="80" rx="8" class="fg"/><text x="82" y="130" style="fill:#9a6b00">FRANCIS (reaction)</text><text x="82" y="148" class="m">medium head, medium flow</text><text x="82" y="166" class="m">30–150 m · 110–800 ft</text>
<rect x="70" y="192" width="440" height="72" rx="8" class="fk"/><text x="82" y="216" style="fill:var(--good)">KAPLAN / PROPELLER (reaction)</text><text x="82" y="234" class="m">low head, very large flow · up to ≈ 70 ft (6–30 m)</text><text x="82" y="252" class="m">adjustable blades = Kaplan · fixed blades = propeller</text>
<text x="360" y="60" class="m" style="font-size:11px">Between 800–1300 ft:</text><text x="360" y="76" class="m" style="font-size:11px">Francis or impulse</text>
<text x="360" y="150" class="m" style="font-size:11px">70–110 ft: propeller or Francis</text>
</svg>`;

SVGS.impreac=`<svg viewBox="0 0 700 310" role="img" aria-label="Pressure and velocity through impulse and reaction stages">
<text x="14" y="20" class="r">IMPULSE STAGE</text>
<line class="ax" x1="30" y1="130" x2="250" y2="130"/>
<rect x="60" y="150" width="40" height="40" class="fl"/><text x="62" y="174" style="font-size:11px">Nozzle</text>
<rect x="130" y="150" width="60" height="40" class="fb"/><text x="136" y="174" style="font-size:11px">Moving</text>
<polyline class="red" points="30,40 60,40 100,120 190,120 250,120" /><text x="160" y="56" class="r" style="font-size:11px">Pressure: drops ONLY in nozzle</text>
<polyline class="cv" points="30,120 60,120 100,50 130,50 190,100 250,100"/><text x="106" y="40" class="a" style="font-size:11px">Velocity ↑ in nozzle, ↓ in blades</text>
<text x="14" y="214" class="m" style="font-size:11px">Expansion in the nozzle · blades only turn the jet</text>
<text x="14" y="232" class="m" style="font-size:11px">Pelton wheel · Curtis &amp; Rateau stages · no draft tube</text>
<text x="300" y="20" class="a">REACTION STAGE</text>
<line class="ax" x1="310" y1="130" x2="540" y2="130"/>
<rect x="340" y="150" width="50" height="40" class="fl"/><text x="344" y="174" style="font-size:11px">Fixed</text>
<rect x="410" y="150" width="60" height="40" class="fb"/><text x="414" y="174" style="font-size:11px">Moving</text>
<polyline class="red" points="310,40 340,40 390,80 410,80 470,120 540,120"/><text x="360" y="56" class="r" style="font-size:11px">Pressure drops in BOTH</text>
<polyline class="cv" points="310,120 340,120 390,70 410,90 470,60 540,90"/><text x="400" y="40" class="a" style="font-size:11px">Velocity rises in each row</text>
<text x="300" y="214" class="m" style="font-size:11px">Water fills the runner · pressure + velocity do the work</text>
<text x="300" y="232" class="m" style="font-size:11px">Francis · Kaplan · propeller · Parsons steam · draft tube used</text>
<text x="14" y="268" class="m">Degree of reaction R = (pressure/enthalpy drop in rotor) ÷ (total drop in stage)</text><text x="14" y="286" class="m">Impulse R = 0  ·  Parsons (50 % reaction) R = 0.5</text>
</svg>`;

SVGS.rankine=`<svg viewBox="0 0 640 310" role="img" aria-label="Rankine cycle on a T-s diagram">
<line class="ax" x1="60" y1="260" x2="540" y2="260"/><line class="ax" x1="60" y1="260" x2="60" y2="20"/>
<text x="500" y="278" class="m">s →</text><text x="66" y="34" class="m">T ↑</text>
<path d="M100 220 Q150 100 260 50 Q380 100 470 220 Z" class="fl" opacity=".55"/>
<path class="ln" d="M100 220 Q150 100 260 50 Q380 100 470 220"/>
<polyline class="cv" points="140,214 130,196 150,150 190,100 215,76 260,50 330,50"/>
<line class="red" x1="330" y1="50" x2="330" y2="214" /><line class="cv" x1="330" y1="214" x2="140" y2="214"/>
<circle class="pt" cx="330" cy="50" r="5"/><text x="338" y="48" class="r">1  turbine inlet (superheated)</text>
<circle class="pt" cx="330" cy="214" r="5"/><text x="338" y="226" class="r">2  turbine exit (wet mix, x &lt; 1)</text>
<circle class="pt" cx="140" cy="214" r="5"/><text x="110" y="238" class="a">3  sat. liquid</text>
<circle class="pt" cx="134" cy="200" r="5" style="fill:var(--accent)"/><text x="66" y="190" class="a">4  after pump</text>
<text x="196" y="156" class="a">4→1 boiler</text><text x="206" y="172" class="m" style="font-size:11px">(P const, heat in)</text>
<text x="240" y="206" class="a">2→3 condenser (P, T const)</text>
<text x="344" y="140" class="r">1→2 turbine (isentropic ideal)</text>
<text x="60" y="286" class="m">3→4 pump (isentropic, tiny work)</text><text x="60" y="304" class="m">wnet = (h₁−h₂) − (h₄−h₃)  ·  ηRankine = wnet / (h₁−h₄)</text>
</svg>`;

SVGS.carnot=`<svg viewBox="0 0 660 290" role="img" aria-label="Carnot cycle on a T-s diagram">
<line class="ax" x1="60" y1="240" x2="530" y2="240"/><line class="ax" x1="60" y1="240" x2="60" y2="20"/>
<text x="496" y="258" class="m">s →</text><text x="66" y="34" class="m">T ↑</text>
<rect x="150" y="70" width="230" height="120" class="fl"/>
<line class="red" x1="150" y1="70" x2="380" y2="70"/><line class="cv" x1="150" y1="190" x2="380" y2="190" style="stroke:var(--good)"/>
<text x="196" y="62" class="r">1→2  isothermal heat IN at T_H (reversible)</text>
<text x="396" y="136" class="a">2→3  isentropic</text><text x="396" y="152" class="a">expansion</text>
<text x="194" y="212" style="fill:var(--good)">3→4  isothermal heat OUT at T_L</text>
<text x="66" y="126" class="a" style="font-size:11px">4→1</text><text x="66" y="142" class="a" style="font-size:11px">isentropic</text><text x="66" y="158" class="a" style="font-size:11px">compression</text>
<text x="190" y="136" style="font-size:14px">W_net</text>
<text x="60" y="264" class="m">2 isothermal + 2 adiabatic (isentropic) reversible processes</text><text x="60" y="282" class="m">η = 1 − T_L/T_H  (absolute temperatures)</text>
</svg>`;

SVGS.vcycle=`<svg viewBox="0 0 620 330" role="img" aria-label="Vapor-compression refrigeration cycle">
<rect x="200" y="20" width="160" height="50" rx="10" class="fb"/><text x="228" y="50" style="fill:var(--bad)">COMPRESSOR</text>
<rect x="430" y="110" width="120" height="80" rx="10" class="fg"/><text x="446" y="146">CONDENSER</text><text x="446" y="164" class="m" style="font-size:11px">heat OUT (QH)</text>
<rect x="190" y="230" width="180" height="50" rx="10" class="fl"/><text x="200" y="260" class="a">EXPANSION VALVE</text>
<rect x="10" y="110" width="120" height="80" rx="10" class="fk"/><text x="30" y="146">EVAPORATOR</text><text x="22" y="164" class="m" style="font-size:11px">heat IN (QL) = cooling</text>
<path class="ln" d="M130 130 L130 45 L200 45"/><path class="ln" d="M360 45 L490 45 L490 110"/><path class="ln" d="M490 190 L490 255 L370 255"/><path class="ln" d="M190 255 L70 255 L70 190"/>
<text x="76" y="40" class="a">1 sat. vapor (low P)</text><text x="376" y="38" class="r">2 superheated (high P)</text><text x="500" y="226" class="r" style="font-size:11px">3 sat. liquid</text><text x="76" y="228" class="a" style="font-size:11px">4 liquid + vapor</text>
<text x="20" y="300" class="m">1→2 isentropic compression  ·  2→3 condensation</text><text x="20" y="318" class="m">3→4 throttling (h const, IRREVERSIBLE)  ·  4→1 evaporation</text>
<text x="196" y="130" class="m">COP = (h₁−h₄)/(h₂−h₁)</text><text x="196" y="150" class="m">1 TR = 3.516 kW</text>
</svg>`;
