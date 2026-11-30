/* ------------------------------------------------------------------
   FORMULAS for the Formulas tracker (formulas.html).

   >>> The 8 entries below are SAMPLES so you can see how it works.
   >>> Replace them with your own formulas.

   Each formula:
     id       a short unique id (never change it later — progress is saved against it)
     subject  'MESL' | 'PIPE' | 'MDSP'
     category group name, e.g. 'Thermodynamics'
     name     what you want to be asked ("Reynolds number")
     latex    the formula in LaTeX (use \\ for each backslash inside quotes)
     vars     (optional) what the symbols mean
------------------------------------------------------------------- */
window.FORMULAS = [
  { id: 'pipe-gas-law',  subject: 'PIPE', category: 'Thermodynamics', name: 'Ideal gas law', latex: 'PV = mRT', vars: 'P pressure, V volume, m mass, R specific gas constant, T absolute temperature' },
  { id: 'pipe-carnot',   subject: 'PIPE', category: 'Thermodynamics', name: 'Carnot efficiency', latex: '\\eta = 1 - \\dfrac{T_L}{T_H}', vars: 'T_L sink temperature, T_H source temperature (absolute)' },
  { id: 'pipe-thermal',  subject: 'PIPE', category: 'Thermodynamics', name: 'Thermal efficiency', latex: '\\eta_{th} = \\dfrac{W_{net}}{Q_{in}}', vars: 'W_net net work output, Q_in heat added' },
  { id: 'pipe-reynolds', subject: 'PIPE', category: 'Fluid mechanics', name: 'Reynolds number', latex: 'Re = \\dfrac{\\rho v D}{\\mu}', vars: 'ρ density, v velocity, D diameter, μ dynamic viscosity' },
  { id: 'pipe-bernoulli',subject: 'PIPE', category: 'Fluid mechanics', name: 'Bernoulli equation', latex: '\\dfrac{P}{\\gamma} + \\dfrac{v^2}{2g} + z = \\text{constant}', vars: 'γ specific weight, g gravity, z elevation head' },
  { id: 'pipe-cop',      subject: 'PIPE', category: 'Refrigeration', name: 'Refrigeration COP', latex: 'COP = \\dfrac{Q_{L}}{W_{in}}', vars: 'Q_L refrigerating effect, W_in compressor work' },
  { id: 'mdsp-torsion',  subject: 'MDSP', category: 'Shafts', name: 'Torsional shear stress (solid shaft)', latex: '\\tau = \\dfrac{16T}{\\pi d^3}', vars: 'T torque, d shaft diameter' },
  { id: 'mdsp-bending',  subject: 'MDSP', category: 'Shafts', name: 'Bending stress (solid round)', latex: '\\sigma = \\dfrac{32M}{\\pi d^3}', vars: 'M bending moment, d diameter' }
];
