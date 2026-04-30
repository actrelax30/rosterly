export const athletes = [
  { id: 1, initials: 'MJ', name: 'Marcus Jones', pos: 'QB', year: 'Senior', gpa: 3.7, weight: 215, targetWeight: 215, calories: 4200, nilDeals: 5, medical: 'Cleared', status: 'Eligible', color: 'purple', city: 'Atlanta, GA', number: 1, dietary: 'Halal diet required', allergies: [] },
  { id: 2, initials: 'JT', name: 'Jordan Thomas', pos: 'WR', year: 'Junior', gpa: 3.4, weight: 183, targetWeight: 185, calories: 3700, nilDeals: 3, medical: 'Cleared', status: 'Eligible', color: 'blue', city: 'Jersey City, NJ', number: 11, dietary: 'No restrictions', allergies: [] },
  { id: 3, initials: 'DS', name: 'Devon Smith', pos: 'RB', year: 'Sophomore', gpa: 1.9, weight: 212, targetWeight: 210, calories: 3900, nilDeals: 1, medical: 'Cleared', status: 'GPA Watch', color: 'amber', city: 'Houston, TX', number: 24, dietary: 'No restrictions', allergies: [] },
  { id: 4, initials: 'KW', name: 'Kyle Williams', pos: 'OL', year: 'Senior', gpa: 2.9, weight: 310, targetWeight: 315, calories: 5200, nilDeals: 1, medical: 'Injured', status: 'Out', color: 'coral', city: 'Dallas, TX', number: 72, dietary: 'High protein', allergies: [] },
  { id: 5, initials: 'TP', name: 'Tyrone Parker', pos: 'LB', year: 'Junior', gpa: 3.1, weight: 235, targetWeight: 235, calories: 4000, nilDeals: 2, medical: 'Cleared', status: 'Eligible', color: 'teal', city: 'Miami, FL', number: 55, dietary: 'Lactose intolerant, Gluten-free', allergies: ['Lactose', 'Gluten'] },
  { id: 6, initials: 'AR', name: 'Andre Robinson', pos: 'CB', year: 'Freshman', gpa: 3.0, weight: 175, targetWeight: 178, calories: 3400, nilDeals: 0, medical: 'Pending', status: 'Eligible', color: 'blue', city: 'Memphis, TN', number: 21, dietary: 'No restrictions', allergies: ['Nuts (severe — Epi-pen)'] },
];

export const nilContracts = [
  { id: 1, athleteId: 1, athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'school', party: 'UC Athletics', type: 'Roster deal', value: 500000, installment: 41667, installmentPeriod: 'Monthly', paidToDate: 333333, expires: 'Aug 2026', status: 'Active', conditions: ['GPA 2.5+ — met', 'Full participation — met', 'Enrolled full-time — met'], terms: '1-year institutional NIL agreement. $41,667/mo. Athlete must maintain enrollment, academic eligibility, and team participation. $50,000 bonus if team reaches conference championship.', compliance: 'Filed' },
  { id: 2, athleteId: 2, athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', source: 'school', party: 'UC Athletics', type: 'Roster deal', value: 180000, installment: 15000, installmentPeriod: 'Monthly', paidToDate: 90000, expires: 'Aug 2026', status: 'Active', conditions: ['GPA 3.0+ — met (3.4)', 'Full participation — met', 'Community appearances — 1 of 2 done', 'Enrolled full-time — met'], terms: '1-year institutional NIL agreement. $15,000/mo. Athlete must maintain 3.0 GPA, full participation, and 2 community appearances per semester.', compliance: 'Filed' },
  { id: 3, athleteId: 5, athlete: 'Tyrone Parker', initials: 'TP', color: 'teal', source: 'school', party: 'Booster Collective', type: 'Collective deal', value: 220000, installment: 55000, installmentPeriod: 'Quarterly', paidToDate: 55000, expires: 'Jun 2026', status: 'Active', conditions: ['4 alumni events/yr — 1 done', 'School-branded social content — met', 'Enrolled full-time — met'], terms: 'Booster collective deal funded by donor pool. $55,000/qtr. Athlete agrees to 4 alumni/donor events per year and school-branded social content.', compliance: 'Filed' },
  { id: 4, athleteId: 3, athlete: 'Devon Smith', initials: 'DS', color: 'amber', source: 'school', party: 'UC Athletics', type: 'Roster deal', value: 95000, installment: 7917, installmentPeriod: 'Monthly', paidToDate: 15834, expires: 'Aug 2026', status: 'On Hold', conditions: ['GPA 2.5+ — BREACHED (1.9)', 'Full participation — met', 'Enrolled full-time — met'], terms: '1-year institutional NIL agreement. $7,917/mo. Contract conditions require minimum 2.5 GPA. Payout suspended pending academic review.', compliance: 'Filed' },
  { id: 5, athleteId: 1, athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'brand', party: 'Nike', type: 'Endorsement', value: 120000, installment: 10000, installmentPeriod: 'Monthly', paidToDate: 70000, expires: 'Aug 2026', status: 'Active', deliverable: 'Wear + 2 posts/mo', compliance: 'Filed' },
  { id: 6, athleteId: 2, athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', source: 'brand', party: 'Under Armour', type: 'Apparel', value: 55000, installment: 13750, installmentPeriod: 'Quarterly', paidToDate: 41250, expires: 'May 2026', status: 'Expiring', deliverable: 'Wear + 1 event/qtr', compliance: 'Filed' },
  { id: 7, athleteId: 1, athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'brand', party: 'Gatorade', type: 'Social media', value: 45000, installment: null, installmentPeriod: 'Per post', paidToDate: 18000, expires: 'Dec 2026', status: 'Active', deliverable: '4 posts/mo', compliance: 'Filed' },
  { id: 8, athleteId: 5, athlete: 'Tyrone Parker', initials: 'TP', color: 'teal', source: 'brand', party: 'Fanatics', type: 'Autograph', value: 12000, installment: null, installmentPeriod: 'Per event', paidToDate: 4000, expires: 'Jun 2026', status: 'Active', deliverable: 'Autograph sessions', compliance: 'Filed' },
  { id: 9, athleteId: 4, athlete: 'Kyle Williams', initials: 'KW', color: 'coral', source: 'brand', party: 'Local Dealership', type: 'Appearance', value: 8000, installment: null, installmentPeriod: 'One-time', paidToDate: 0, expires: 'Mar 2026', status: 'Pending', deliverable: '1 appearance', compliance: 'Pending' },
  { id: 10, athleteId: 2, athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', source: 'brand', party: 'BodyArmor', type: 'Social media', value: 8000, installment: null, installmentPeriod: 'Per post', paidToDate: 4000, expires: 'Aug 2026', status: 'Active', deliverable: '2 posts/mo', compliance: 'Filed' },
];

export const payouts = [
  { date: 'May 1, 2026', athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'school', party: 'UC Athletics', amount: 41667, method: 'Direct deposit', status: 'Scheduled' },
  { date: 'May 1, 2026', athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', source: 'school', party: 'UC Athletics', amount: 15000, method: 'Direct deposit', status: 'Scheduled' },
  { date: 'May 1, 2026', athlete: 'Devon Smith', initials: 'DS', color: 'amber', source: 'school', party: 'UC Athletics', amount: 7917, method: 'Direct deposit', status: 'On Hold' },
  { date: 'May 10, 2026', athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'brand', party: 'Nike', amount: 10000, method: 'Wire', status: 'Scheduled' },
  { date: 'May 15, 2026', athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', source: 'brand', party: 'BodyArmor', amount: 2000, method: 'Wire', status: 'Scheduled' },
  { date: 'Jun 1, 2026', athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', source: 'school', party: 'UC Athletics', amount: 41667, method: 'Direct deposit', status: 'Scheduled' },
  { date: 'Jun 1, 2026', athlete: 'Tyrone Parker', initials: 'TP', color: 'teal', source: 'school', party: 'Booster Collective', amount: 55000, method: 'Direct deposit', status: 'Scheduled' },
];

export const injuries = [
  { athleteId: 4, athlete: 'Kyle Williams', initials: 'KW', color: 'coral', injury: 'ACL sprain — R knee', date: 'Mar 12', estReturn: 'May 2026', clearedBy: 'Dr. Patel', nilImpact: 'Review needed', status: 'Out' },
  { athleteId: 6, athlete: 'Andre Robinson', initials: 'AR', color: 'blue', injury: 'Hamstring strain', date: 'Apr 10', estReturn: 'Apr 28', clearedBy: '—', nilImpact: 'No impact', status: 'Limited' },
  { athleteId: 5, athlete: 'Tyrone Parker', initials: 'TP', color: 'teal', injury: 'Concussion protocol', date: 'Apr 18', estReturn: 'TBD', clearedBy: 'Dr. Nguyen', nilImpact: 'Monitoring', status: 'Protocol' },
];

export const workouts = [
  { athleteId: 1, athlete: 'Marcus Jones', initials: 'MJ', color: 'purple', session: 'Film + Passing drill', duration: '90 min', load: 80, status: 'Done', notes: '—' },
  { athleteId: 2, athlete: 'Jordan Thomas', initials: 'JT', color: 'blue', session: 'Route running', duration: '60 min', load: 100, status: 'Done', notes: '—' },
  { athleteId: 3, athlete: 'Devon Smith', initials: 'DS', color: 'amber', session: 'Agility + Weights', duration: '75 min', load: 60, status: 'Partial', notes: 'Left early' },
  { athleteId: 4, athlete: 'Kyle Williams', initials: 'KW', color: 'coral', session: 'Rehab session', duration: '45 min', load: 40, status: 'Limited', notes: 'Knee protocol' },
  { athleteId: 5, athlete: 'Tyrone Parker', initials: 'TP', color: 'teal', session: 'Film review only', duration: '30 min', load: 15, status: 'Limited', notes: 'Concussion protocol' },
];

export const alerts = [
  { type: 'danger', text: "Devon Smith GPA 1.9 — NIL payout on hold", time: 'Today, 8:04 AM' },
  { type: 'warning', text: "Kyle Williams missed weigh-in — 3 days overdue", time: 'Yesterday' },
  { type: 'warning', text: "2 brand deals expiring in 14 days", time: 'Yesterday' },
  { type: 'info', text: "Marcus Jones new NIL deal filed — pending review", time: '2 days ago' },
  { type: 'info', text: "14 spring medical clearances due in 7 days", time: '3 days ago' },
];

export const courses = {
  2: [
    { course: 'COMM 301 — Sports Media', credits: 3, grade: 'A–', professor: 'Prof. Garcia' },
    { course: 'KINE 210 — Exercise Science', credits: 3, grade: 'B+', professor: 'Prof. Kim' },
    { course: 'MGMT 400 — Leadership', credits: 3, grade: 'A', professor: 'Prof. Johnson' },
    { course: 'ENGL 150 — Writing', credits: 3, grade: 'B', professor: 'Prof. Lee' },
  ],
};
