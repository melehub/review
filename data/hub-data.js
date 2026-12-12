/* ------------------------------------------------------------------
   RESOURCES for each subject hub (mesl.html, pipe.html, mdsp.html).

   To add something: copy one { ... } line inside a section's "items",
   change the title/desc/href, and save. To add a new section, copy a
   whole { title: ..., items: [ ... ] } block.

   type:  'quiz' (opens a quiz page) | 'pdf' | 'doc' | 'link'
   href:  path to the file, e.g. 'files/my-reviewer.pdf'
          (put PDFs/Word files in the "files" folder, quizzes in "quizzes")
------------------------------------------------------------------- */
window.HUB_DATA = {

  MESL: {
    name: 'MESL',
    full: 'Mathematics, Engineering Economics, Sciences, and Laws',                       // e.g. type the full subject name here
    blurb: 'Quizzes, problem solving and review materials for MESL.',
    sections: [
      { title: 'Quizzes', items: [
         { title: 'Flashing Notes', desc: 'PANGMALAKASAN PPT FILES', href: 'quizzes/flashingmesl.html', type: 'quiz' },
         { title: 'MESL Notes', desc: '400+ combined notes for MESL.', href: 'quizzes/meslcns.html', type: 'quiz' },
        { title: 'ME Review Exams — Daily Exam 17–21', desc: 'Sciences conversion, thermodynamics, fluid mechanics and fluid machineries. 118 questions with an exam filter.', href: 'quizzes/me-review-exams.html', type: 'quiz' },
         { title: 'PRIME Coaching Elements', desc: 'Parallel elements from PRIME Coaching 1', href: 'quizzes/meslcoaching.html', type: 'quiz' },
         { title: 'Bluebook', desc: 'Mix of both elements and problem solving from bluebook.', href: 'quizzes/bluebook.html', type: 'quiz' },
         { title: 'MESL Important Terms', desc: '722 MESL elements and terms in sets of 50.', href: 'quizzes/mesl-important-terms.html', type: 'quiz' }
      ]},
       
      { title: 'Problem solving', items: [
         { title: 'Bluebook', desc: 'Mix of both elements and problem solving from bluebook.', href: 'quizzes/bluebook.html', type: 'quiz' }
      ] },
       
      { title: 'Review materials & PDFs', items: [
         { title: '1.1 Algebra 01', href: 'files/1.1%20Algebra%2001.pdf', type: 'pdf' },
{ title: '1.2 Algebra 02', href: 'files/1.2%20Algebra%2002.pdf', type: 'pdf' },
{ title: '1.3 Algebra 03', href: 'files/1.3%20Algebra%2003.pdf', type: 'pdf' },
{ title: '2.1 Plane Trigonometry', href: 'files/2.1%20Plane%20Trigonometry.pdf', type: 'pdf' },
{ title: '3.1 Plane and Solid Geometry', href: 'files/3.1%20Plane%20and%20Solid%20Geometry.pdf', type: 'pdf' },
{ title: '4.1 Statistics and Spherical Trigonometry', href: 'files/4.1%20Statistics%20and%20Spherical%20Trigonometry.pdf', type: 'pdf' },
{ title: '5.1 Analytic Geometry', href: 'files/5.1%20Analytic%20Geometry.pdf', type: 'pdf' },
{ title: '5.2 Analytic Geometry', href: 'files/5.2%20Analytic%20Geometry.pdf', type: 'pdf' },
{ title: '6.1 Differential Calculus 01', href: 'files/6.1%20Differential%20Calculus%20O1.pdf', type: 'pdf' },
{ title: '6.2 Differential Calculus 02', href: 'files/6.2%20Differential%20Calculus%2002.pdf', type: 'pdf' },
{ title: '7.1 Integral Calculus 01', href: 'files/7.1%20Integral%20Calculus%2001.pdf', type: 'pdf' },
{ title: '7.2 Integral Calculus 02', href: 'files/7.2%20Integral%20Calculus%2002.pdf', type: 'pdf' },
{ title: '8.1 Differential Equations 01', href: 'files/8.1%20Differential%20Equations%2001.pdf', type: 'pdf' },
{ title: '8.2 Differential Equations 02', href: 'files/8.2%20Differential%20Equations%2002.pdf', type: 'pdf' },
{ title: '9.1 Advanced Math', href: 'files/9.1%20Advanced%20Math.pdf', type: 'pdf' },
{ title: '10.1 Engineering Economics 01', href: 'files/10.1%20Engineering%20Economics%2001.pdf', type: 'pdf' },
{ title: '10.2 Engineering Economics 02', href: 'files/10.2%20Engineering%20Economics%2002.pdf', type: 'pdf' },
{ title: '11.1 Engineering Mechanics 01', href: 'files/11.1%20Engineering%20Mechanics%2001.pdf', type: 'pdf' },
{ title: '11.2 Engineering Mechanics 02 & 03', href: 'files/11.2%20Engineering%20Mechanics%2002%20_%2003.pdf', type: 'pdf' }
      ] }
    ]
  },

  PIPE: {
    name: 'PIPE',
    full: 'Power & Industrial Plant Engineering',
    blurb: 'Terms, conceptual questions, exams and reviewers for PIPE.',
    sections: [
      { title: 'Terms & conceptual', items: [
         { title: 'Flashing Notes', desc: 'PANGMALAKASANG PPT FILES.', href: 'quizzes/flashingpipe.html', type: 'quiz' },
        { title: 'PIPE Final Refresher Terms', desc: 'All 366 conceptual questions from Final Refreshers 01–05, in order. Flashcard mode included.', href: 'quizzes/pipe-final-refresher-terms.html', type: 'quiz' },
        { title: 'Power Plant & Refrigeration Terms', desc: '1,134 terms and element questions, grouped in 50s in the original order.', href: 'quizzes/power-plant-terms-quiz.html', type: 'quiz' },
         { title: '445 PIPE Elements', desc: '445 Elements in PIPE.', href: 'quizzes/445elements.html', type: 'quiz' },
         { title: 'Bluebook PIPE Elements', desc: 'Bluebook Elements in PIPE.', href: 'quizzes/bluebookpipe.html', type: 'quiz' },
         { title: 'PIPE Coaching', desc: '1225 Questions for PIPE Elements', href: 'quizzes/pipecoaching.html', type: 'quiz' }
      ]},
       
      { title: 'Problem solving & mixed exams', items: [
        { title: 'PIPE Compiled Quiz (400+)', desc: '445 questions in 12 subjects — computations and terms mixed.', href: 'quizzes/pipe-compiled-quiz.html', type: 'quiz' },
        { title: 'Weekly Exam 05 — PIPE', desc: '83 items (17–100) from the weekly exam, with the answer key.', href: 'quizzes/pipe-weekly-exam-05.html', type: 'quiz' },
         { title: 'Practice Problems', desc: '51-item practice problems', href: 'quizzes/pipeprobs.html', type: 'quiz' }
      ]},
       
      { title: 'Review materials & PDFs', items: [
        { title: 'Chiller Part 1 — questions (Word)', desc: '102 questions with answer key.', href: 'files/Chiller_Part_1_Questions.docx', type: 'doc' },
        { title: 'Power Plant Terms — questions (Word)', desc: 'Terms-only questions, problem solving removed.', href: 'files/Power_Plant_Terms_Questions.docx', type: 'doc' },
         { title: '12.1 Thermodynamics 01', href: 'files/12.1%20Thermodynamics%2001.pdf', type: 'pdf' },
{ title: '12.2 Thermodynamics 02', href: 'files/12.2%20Thermodynamics%2002.pdf', type: 'pdf' },
{ title: '12.3 Thermodynamics 03 Solutions', href: 'files/12.3%20Thermodynamics%2003%20Solutions.pdf', type: 'pdf' },
{ title: '13.1 Fluid Mechanics 01', href: 'files/13.1%20Fluid%20Mechanics%2001.pdf', type: 'pdf' },
{ title: '13.2 Fluid Mechanics 02', href: 'files/13.2%20Fluid%20Mechanics%2002.pdf', type: 'pdf' },
{ title: '14.1 Power Cycles _ ICE', href: 'files/14.1%20Power%20Cycles%20_%20ICE.pdf', type: 'pdf' },
{ title: '15.1 Gas Turbines _ Fuels and Combustion', href: 'files/15.1%20Gas%20Turbines%20_%20Fuels%20and%20Combustion.pdf', type: 'pdf' },
{ title: '16.1 Fluid Machineries', href: 'files/16.1%20Fluid%20Machineries.pdf', type: 'pdf' },
{ title: '17.1 Diesel _ Hydro Power', href: 'files/17.1%20Diesel%20_%20Hydro%20Power.pdf', type: 'pdf' },
{ title: '18.1 Steam Power', href: 'files/18.1%20Steam%20Power.pdf', type: 'pdf' },
{ title: '19.1 Steam Plant Accessories', href: 'files/19.1%20Steam%20Plant%20Accessories.pdf', type: 'pdf' },
{ title: '20.1 Non-Conventional Power Plants', href: 'files/20.1%20Non-Conventional%20Power%20Plants.pdf', type: 'pdf' },
{ title: '21.1 Heat Transfer', href: 'files/21.1%20Heat%20Transfer.pdf', type: 'pdf' },
{ title: '22.1 Refrigeration', href: 'files/22.1%20Refrigeration.pdf', type: 'pdf' },
{ title: '23.1 Air-Conditioning', href: 'files/23.1%20Air-Conditioning.pdf', type: 'pdf' },
      ]}
    ]
  },

  MDSP: {
    name: 'MDSP',
    full: 'Machine Design & Shop Practice',
    blurb: 'Elements quizzes, problem solving and reviewers for MDSP.',
    sections: [
      { title: 'Elements', items: [
         { title: 'Flashing Notes', desc: 'PANGMALAKASANG PPT FILES.', href: 'quizzes/flashingmd.html', type: 'quiz' },
        { title: 'Machine Design Elements Quiz', desc: '2,083 questions across Elements 01–20. Pick an element from the dropdown.', href: 'quizzes/elements-quiz.html', type: 'quiz' },
         { title: 'Machine Design Final Refresher', desc: '502 questions: concept quizzes by refresher, plus one combined problem-solving quiz with worked solutions.', href: 'quizzes/finalrefresher.html', type: 'quiz' }
      ]},
      { title: 'Problem solving', items: [
         { title: 'Machine Design Final Refresher', desc: '502 questions: concept quizzes by refresher, plus one combined problem-solving quiz with worked solutions.', href: 'quizzes/finalrefresher.html', type: 'quiz' },
         { title: 'Ibong Tiririt 03', desc: 'Mix Problems from Ibong Tiririt MDSP 03.', href: 'quizzes/mdsp03.html', type: 'quiz' }
      ] },
      { title: 'Review materials & PDFs', items: [] }
    ]
  }
};
