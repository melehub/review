/* Illustrations for the Machine Design Library (inline SVG, themed by library.html CSS) */
SVGS.ss=`<svg viewBox="0 0 560 290" role="img" aria-label="Engineering stress-strain curve">
<rect x="60" y="40" width="64" height="200" class="fl" opacity=".55"/>
<line class="ax" x1="60" y1="240" x2="530" y2="240"/><line class="ax" x1="60" y1="240" x2="60" y2="24"/>
<path class="cv" d="M60 240 L100 158 L112 138 L124 160 L178 156 C235 148 285 80 335 76 C365 74 385 88 405 118"/>
<circle class="pt" cx="100" cy="158" r="5"/><circle class="pt" cx="112" cy="138" r="5"/><circle class="pt" cx="124" cy="160" r="5"/><circle class="pt" cx="335" cy="76" r="5"/><circle class="pt" cx="405" cy="118" r="5"/>
<line class="dash" x1="335" y1="76" x2="60" y2="76"/><line class="dash" x1="335" y1="76" x2="335" y2="240"/><line class="dash" x1="405" y1="118" x2="405" y2="240"/>
<text x="64" y="58" class="m">Stress σ</text><text x="470" y="262" class="m">Strain ε →</text>
<text x="64" y="104" class="a">Elastic</text><text x="64" y="118" class="a">region</text>
<text x="140" y="120" class="r">Upper yield</text><text x="140" y="134" class="r" style="font-size:11px">(then lower yield ↓)</text>
<text x="8" y="196" class="m" style="font-size:11px">Proportional</text><text x="8" y="209" class="m" style="font-size:11px">limit (P)</text><line class="dash" x1="52" y1="170" x2="97" y2="160"/>
<text x="190" y="190" class="a">Plastic region (strain hardening)</text>
<text x="300" y="66" class="r">Ultimate (UTS)</text><text x="395" y="140" class="r">Rupture / fracture</text>
<path d="M118 228 L180 228" class="ln"/><text x="118" y="222" class="m" style="font-size:11px">slope = E</text>
</svg>`;

SVGS.carbon=`<svg viewBox="0 0 560 170" role="img" aria-label="Carbon content scale">
<rect x="10" y="40" width="80" height="54" class="fk"/><text x="20" y="62">Wrought</text><text x="20" y="78">iron</text><text x="20" y="108" class="m" style="font-size:11px">≈ 0 %C</text>
<rect x="90" y="40" width="85" height="54" class="fl" style="fill:#f3f4ff"/><text x="100" y="62">Low C</text><text x="100" y="78" class="m">&lt; 0.3</text>
<rect x="175" y="40" width="85" height="54" class="fl" style="fill:#dfe2ff"/><text x="185" y="62">Medium</text><text x="185" y="78" class="m">0.3–0.45</text>
<rect x="260" y="40" width="85" height="54" class="fg"/><text x="270" y="62">High</text><text x="270" y="78" class="m">0.45–0.75</text>
<rect x="345" y="40" width="95" height="54" class="fb" style="fill:#f9d4da"/><text x="355" y="62">Very high</text><text x="355" y="78" class="m">0.75–1.5</text>
<rect x="440" y="40" width="110" height="54" class="fb"/><text x="450" y="62">Cast iron</text><text x="450" y="78" class="m">&gt; 2.14 (3–4.5)</text>
<text x="10" y="24" class="a">STEELS (plain carbon) →</text>
<line class="ax" x1="90" y1="124" x2="440" y2="124"/><path class="ax" d="M432 118 L442 124 L432 130"/>
<text x="90" y="146" class="a">↑ hardness · ↑ strength · ↑ difficulty to machine/weld</text>
<text x="90" y="162" class="r">↓ ductility · ↓ toughness</text>
</svg>`;

SVGS.tooth=`<svg viewBox="0 0 660 300" role="img" aria-label="Gear tooth nomenclature">
<path class="cv" d="M40 190 L70 110 L115 110 L145 190 L190 190 L220 110 L265 110 L295 190 L340 190 L370 110 L415 110 L445 190 L490 190"/>
<line class="dash" x1="30" y1="110" x2="505" y2="110"/><line class="dash" x1="30" y1="150" x2="505" y2="150" style="stroke:var(--bad)"/><line class="dash" x1="30" y1="190" x2="505" y2="190"/>
<text x="508" y="114">Addendum circle</text><text x="508" y="154" class="r">Pitch circle</text><text x="508" y="194">Root circle</text>
<text x="196" y="102" class="m" style="font-size:11px">top land</text><text x="150" y="208" class="m" style="font-size:11px">bottom land</text>
<line class="ln" x1="24" y1="110" x2="24" y2="150"/><text x="2" y="134" class="a" style="font-size:11px">a</text>
<line class="ln" x1="24" y1="150" x2="24" y2="190"/><text x="2" y="174" class="a" style="font-size:11px">d</text>
<text x="0" y="98" class="a" style="font-size:11px">a = addendum</text><text x="0" y="214" class="a" style="font-size:11px">d = dedendum</text>
<line class="red" x1="55" y1="150" x2="130" y2="150"/><text x="68" y="142" class="r" style="font-size:11px">tooth t</text>
<text x="146" y="143" class="r" style="font-size:11px">space</text>
<line class="ln" x1="92" y1="236" x2="242" y2="236"/><line class="ln" x1="92" y1="228" x2="92" y2="244"/><line class="ln" x1="242" y1="228" x2="242" y2="244"/>
<text x="124" y="256" class="a">circular pitch Pc = t + space</text>
<text x="40" y="282" class="m">Whole depth = a + d · Working depth = 2a · Clearance = d − a · Backlash = space − t</text>
</svg>`;

SVGS.thread=`<svg viewBox="0 0 560 270" role="img" aria-label="Screw thread terms">
<path class="cv" d="M40 200 L70 120 L90 120 L120 200 L140 200 L170 120 L190 120 L220 200 L240 200 L270 120 L290 120 L320 200"/>
<line class="dash" x1="40" y1="120" x2="400" y2="120"/><line class="dash" x1="40" y1="160" x2="400" y2="160" style="stroke:var(--bad)"/><line class="dash" x1="40" y1="200" x2="400" y2="200"/>
<text x="404" y="124">Major Ø (crest)</text><text x="404" y="164" class="r">Pitch Ø (effective)</text><text x="404" y="204">Minor Ø (root)</text>
<line class="ln" x1="80" y1="100" x2="180" y2="100"/><line class="ln" x1="80" y1="92" x2="80" y2="108"/><line class="ln" x1="180" y1="92" x2="180" y2="108"/><text x="108" y="90" class="a">pitch p</text>
<text x="76" y="116" class="m" style="font-size:11px">crest</text><text x="124" y="218" class="m" style="font-size:11px">root</text>
<text x="146" y="170" class="m" style="font-size:11px">flank</text>
<text x="300" y="104" class="a" style="font-size:11px">60° (V-thread)</text>
<line class="ln" x1="336" y1="120" x2="336" y2="200"/><text x="344" y="236" class="m" style="font-size:11px"></text>
<text x="312" y="170" class="m" style="font-size:11px">depth</text>
<text x="40" y="250" class="m">Pitch Ø = (major + minor)/2 · Lead = n × pitch (n = number of starts) · Slope = p/2</text>
</svg>`;

SVGS.belt=`<svg viewBox="0 0 560 420" role="img" aria-label="Open and crossed belt">
<circle cx="150" cy="120" r="60" class="fg"/><circle cx="400" cy="120" r="35" class="fg"/><circle cx="150" cy="120" r="5" fill="var(--ink)"/><circle cx="400" cy="120" r="5" fill="var(--ink)"/>
<line class="cv" x1="156" y1="60" x2="403.5" y2="85"/><line class="cv" x1="156" y1="180" x2="403.5" y2="155"/>
<line class="dash" x1="150" y1="120" x2="400" y2="120"/><text x="250" y="112" class="m" style="font-size:11px">C</text>
<text x="120" y="124" class="m" style="font-size:11px">D₁</text><text x="388" y="136" class="m" style="font-size:11px">D₂</text>
<text x="10" y="20" class="a">OPEN BELT — same direction · θ = 180° ± 2 sin⁻¹[(D₂−D₁)/2C]</text>
<text x="10" y="38" class="m">+ for the larger pulley, − for the smaller</text>
<circle cx="150" cy="330" r="60" class="fg"/><circle cx="400" cy="330" r="35" class="fg"/><circle cx="150" cy="330" r="5" fill="var(--ink)"/><circle cx="400" cy="330" r="5" fill="var(--ink)"/>
<line class="cv" x1="172.8" y1="274.5" x2="386.7" y2="362.4"/><line class="cv" x1="172.8" y1="385.5" x2="386.7" y2="297.6"/>
<text x="10" y="230" class="a">CROSSED BELT — opposite directions · θ = 180° + 2 sin⁻¹[(D₁+D₂)/2C]</text>
<text x="10" y="248" class="m">same angle of contact on both pulleys · longer than open belt</text>
<text x="10" y="412" class="m">Length: open L = π/2(D₁+D₂)+2C+(D₂−D₁)²/4C · crossed L = π/2(D₁+D₂)+2C+(D₁+D₂)²/4C</text>
</svg>`;

SVGS.key=`<svg viewBox="0 0 560 270" role="img" aria-label="Key between shaft and hub">
<circle cx="160" cy="140" r="112" class="fl"/><circle cx="160" cy="140" r="72" class="fg"/>
<rect x="148" y="58" width="24" height="24" class="fk" style="fill:#c6f0d9"/>
<line class="red" x1="130" y1="68" x2="190" y2="68" stroke-dasharray="4 3"/>
<text x="150" y="150" class="m">shaft D</text><text x="104" y="232" class="m" style="font-size:11px">hub</text>
<line class="ln" x1="188" y1="70" x2="300" y2="40"/><text x="302" y="38" class="a">square key  w = h = D/4</text>
<line class="ln" x1="175" y1="64" x2="300" y2="84"/><text x="302" y="86" class="r">shear plane (width w × length L)</text>
<line class="ln" x1="172" y1="75" x2="300" y2="130"/><text x="302" y="134" class="a">crushing area (h/2 × L)</text>
<text x="302" y="176" class="m">Shear: Ss = 2T/(w L D)</text><text x="302" y="196" class="m">Crush: Sc = 4T/(h L D)</text>
<text x="302" y="222" class="m">Half the key depth sits in the shaft,</text><text x="302" y="238" class="m">half in the hub.</text>
</svg>`;

SVGS.mohr=`<svg viewBox="0 0 560 290" role="img" aria-label="Mohr's circle">
<line class="ax" x1="60" y1="150" x2="520" y2="150"/><line class="ax" x1="130" y1="270" x2="130" y2="20"/>
<circle cx="290" cy="150" r="110" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4" opacity=".75"/>
<circle cx="290" cy="150" r="4" fill="var(--ink)"/>
<line class="red" x1="290" y1="150" x2="290" y2="40"/><circle class="pt" cx="290" cy="40" r="5"/>
<line class="ln" x1="368" y1="72" x2="212" y2="228"/>
<circle class="pt" cx="368" cy="72" r="5"/><circle class="pt" cx="212" cy="228" r="5"/>
<circle cx="180" cy="150" r="5" fill="var(--good)"/><circle cx="400" cy="150" r="5" fill="var(--good)"/>
<text x="500" y="168" class="m">σ →</text><text x="138" y="30" class="m">τ ↑</text>
<text x="372" y="66" class="a">(σx , τxy)</text><text x="160" y="248" class="a">(σy , −τxy)</text>
<text x="296" y="94" class="r">R = τmax</text>
<text x="150" y="172" class="m">σ₂</text><text x="404" y="172" class="m">σ₁</text>
<text x="262" y="172" class="m" style="font-size:11px">center c</text>
<text x="60" y="284" class="m">c = (σx+σy)/2 · R = √[((σx−σy)/2)²+τxy²] · σ₁,₂ = c ± R · τmax = R</text>
</svg>`;

SVGS.fillet=`<svg viewBox="0 0 560 260" role="img" aria-label="Fillet weld throat">
<rect x="40" y="30" width="26" height="170" class="fb" style="fill:#e9ecf6;stroke:var(--mute)"/><rect x="40" y="200" width="330" height="26" class="fb" style="fill:#e9ecf6;stroke:var(--mute)"/>
<polygon points="66,200 66,120 146,200" class="fg"/>
<line class="red" x1="66" y1="200" x2="106" y2="160"/>
<text x="112" y="186" class="r">throat t = 0.707 b</text>
<line class="ln" x1="54" y1="120" x2="54" y2="200" style="stroke:var(--accent)"/><text x="14" y="164" class="a">b</text>
<line class="ln" x1="66" y1="214" x2="146" y2="214" style="stroke:var(--accent)"/><text x="100" y="244" class="a">b (leg)</text>
<text x="230" y="70" class="a">Fillet weld = right triangle with equal legs b</text>
<text x="230" y="96" class="m">Failure is assumed to occur on the throat plane.</text>
<text x="230" y="126" class="m">Area per weld = 0.707 b × L</text>
<text x="230" y="150" class="m">F = Ss × 0.707 b × L  (per weld)</text>
<text x="230" y="174" class="m">Two welds: F = Ss × 2 × 0.707 b L</text>
</svg>`;

SVGS.soder=`<svg viewBox="0 0 560 270" role="img" aria-label="Soderberg diagram">
<line class="ax" x1="60" y1="230" x2="520" y2="230"/><line class="ax" x1="60" y1="230" x2="60" y2="20"/>
<line class="red" x1="60" y1="70" x2="440" y2="230"/><text x="300" y="116" class="r">Soderberg failure line</text>
<line class="cv" x1="60" y1="150" x2="250" y2="230"/><text x="200" y="196" class="a">design line (÷ N)</text>
<circle class="pt" cx="60" cy="70" r="5"/><text x="68" y="64">Sn (endurance)</text>
<circle class="pt" cx="440" cy="230" r="5"/><text x="404" y="252">Sy (yield)</text>
<circle cx="150" cy="192" r="6" fill="var(--good)"/><text x="160" y="186" class="m" style="font-size:11px">(Sm , Sa)</text>
<text x="490" y="222" class="m">Sm →</text><text x="66" y="34" class="m">Sa ↑</text>
<text x="60" y="266" class="m">1/N = Sm/Sy + Sa/Sn  (Goodman: replace Sy with Su)</text>
</svg>`;

SVGS.beams=`<svg viewBox="0 0 560 250" role="img" aria-label="Beam types">
<g><rect x="20" y="30" width="14" height="70" fill="var(--mute)"/><rect x="34" y="55" width="150" height="10" class="fl"/><line class="red" x1="184" y1="20" x2="184" y2="52"/><path class="red" d="M178 44 L184 54 L190 44"/>
<text x="20" y="120" class="a">Cantilever</text><text x="20" y="138" class="m" style="font-size:11px">δ = FL³/3EI · M = FL</text></g>
<g><rect x="200" y="55" width="150" height="10" class="fl"/><polygon points="205,65 195,85 215,85" fill="var(--mute)"/><polygon points="345,65 335,85 355,85" fill="var(--mute)"/><line class="red" x1="275" y1="20" x2="275" y2="52"/><path class="red" d="M269 44 L275 54 L281 44"/>
<text x="200" y="120" class="a">Simply supported</text><text x="200" y="138" class="m" style="font-size:11px">δ = FL³/48EI · M = FL/4</text></g>
<g><rect x="376" y="30" width="12" height="70" fill="var(--mute)"/><rect x="388" y="55" width="130" height="10" class="fl"/><rect x="518" y="30" width="12" height="70" fill="var(--mute)"/><line class="red" x1="453" y1="20" x2="453" y2="52"/><path class="red" d="M447 44 L453 54 L459 44"/>
<text x="386" y="120" class="a">Fixed–fixed</text><text x="386" y="138" class="m" style="font-size:11px">δ = FL³/192EI · M = FL/8</text></g>
<text x="20" y="190" class="m">Point load F at the end (cantilever) or at midspan (others). Notice 3 → 48 → 192:</text>
<text x="20" y="210" class="m">each support condition makes the beam stiffer by a factor of 16 and 4 respectively.</text>
</svg>`;
