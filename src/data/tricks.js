export const categories = [
  {
    slug: 'multiplication',
    title: 'Multiplication Mastery',
    tagline: 'Two-digit products in your head, no carrying columns.',
    icon: '×',
    tricks: [
      {
        slug: 'multiply-by-11',
        title: 'Multiply any number by 11',
        summary: 'Use neighboring digit sums to multiply whole numbers and decimals by 11 in your head.',
        steps: [
          'For a two-digit number, leave one space between the digits.',
          'Add the two digits and write the sum in that space.',
          'If the sum is 10 or more, write its last digit and carry 1 to the left.',
          'For longer numbers, bring down the outside digits and add each neighboring pair from right to left.',
        ],
        example: {
          problem: '11 × 47',
          working: '4 and 7 → 4+7 = 11 → carry 1 into the 4 → 5, 1, 7',
          answer: '517',
        },
        youtubeId: '',
        introduction:
          'Multiplying by 11 looks like a job for long multiplication, but the number 11 has a useful place-value pattern. Instead of multiplying every digit separately, keep the outside digits and add the neighbors in between. The method works for two-digit numbers, longer whole numbers, and decimals.',
        workedExamples: [
          {
            problem: '35 × 11',
            steps: ['Keep the outside digits: 3 _ 5.', 'Add the neighbors: 3 + 5 = 8.', 'Fill the space: 385.'],
            answer: '385',
          },
          {
            problem: '78 × 11',
            steps: ['Keep the outside digits: 7 _ 8.', 'Add the neighbors: 7 + 8 = 15.', 'Write 5 in the middle and carry 1 to 7: 858.'],
            answer: '858',
          },
          {
            problem: '243 × 11',
            steps: ['Bring down 3.', 'Add neighboring digits: 4 + 3 = 7, then 2 + 4 = 6.', 'Bring down 2: 2673.'],
            answer: '2673',
          },
          {
            problem: '687 × 11',
            steps: ['Bring down 7.', '8 + 7 = 15: write 5 and carry 1.', '6 + 8 + 1 = 15: write 5 and carry 1.', '6 + 1 = 7, giving 7557.'],
            answer: '7557',
          },
        ],
        extensions: [
          {
            title: 'Longer numbers',
            body: 'For 51,243 × 11, start with the rightmost digit and add neighboring pairs: 3, 4 + 3 = 7, 2 + 4 = 6, 1 + 2 = 3, 5 + 1 = 6, then bring down 5. The result is 563,673.',
          },
          {
            title: 'Decimals',
            body: 'Ignore the decimal point while calculating. For 4.2 × 11, solve 42 × 11 = 462, then restore the one decimal place: 46.2.',
          },
        ],
        commonMistakes: [
          'Writing a two-digit neighbor sum in one place instead of carrying its first digit to the left.',
          'Forgetting to include a carry in the next neighboring sum.',
          'Adding digits that are not next to each other in a longer number.',
          'Putting a decimal point back in the wrong position after solving the whole-number version.',
        ],
        faqs: [
          {
            question: 'Why does the multiply-by-11 pattern work?',
            answer: 'Writing a number as place values and multiplying by 10 + 1 creates each original digit plus its neighboring digit. That is why the middle places become sums of adjacent digits.',
          },
          {
            question: 'What if two neighboring digits add to 10 or more?',
            answer: 'Write the last digit of the sum in the current place and carry the extra 1 to the next place on the left. Include that carry in the next sum.',
          },
          {
            question: 'Can I use this trick for a five-digit number?',
            answer: 'Yes. Bring down the last digit, add each neighboring pair from right to left, and bring down the first digit at the end. Carry whenever a pair reaches 10 or more.',
          },
          {
            question: 'Does the method work with decimals?',
            answer: 'Yes. Temporarily remove the decimal point, multiply the resulting whole number by 11, and restore the original number of decimal places in the answer.',
          },
        ],
      },
      {
        slug: 'cross-multiplication',
        title: 'Cross multiplication for 2-digit × 2-digit',
        summary: 'One diagonal pattern replaces the whole long-multiplication grid.',
        steps: [
          'Multiply the units digits — this gives your last digit (carry any overflow).',
          'Cross-multiply and add: (first × units) + (units × first) of the other number.',
          'Multiply the tens digits for the leading part.',
          'Stack the three results with the right carries.',
        ],
        example: {
          problem: '23 × 42',
          working: 'units: 3×2=6 · cross: 2×2 + 3×4 = 16 · tens: 2×4=8 → 8, 16, 6 → carry',
          answer: '966',
        },
        introduction:
          'Two two-digit numbers can be multiplied in three place-value moves: units, cross-products, and tens. Keeping those moves separate makes the calculation easier to track mentally than a full written grid.',
        workedExamples: [
          { problem: '12 × 34', steps: ['Units: 2 × 4 = 8.', 'Cross: 1 × 4 + 2 × 3 = 10.', 'Tens: 1 × 3 = 3.', 'Combine 3 | 10 | 8 and carry: 408.'], answer: '408' },
          { problem: '27 × 43', steps: ['Units: 7 × 3 = 21: write 1, carry 2.', 'Cross: 2 × 3 + 7 × 4 + 2 = 36: write 6, carry 3.', 'Tens: 2 × 4 + 3 = 11.', 'The answer is 1161.'], answer: '1161' },
          { problem: '56 × 18', steps: ['Units: 6 × 8 = 48: write 8, carry 4.', 'Cross: 5 × 8 + 6 × 1 + 4 = 50: write 0, carry 5.', 'Tens: 5 × 1 + 5 = 10.', 'The answer is 1008.'], answer: '1008' },
        ],
        extensions: [
          { title: 'Numbers with zeros', body: 'For 40 × 23, the units and cross-products are zero, leaving 4 × 2 tens groups: 920.' },
          { title: 'Estimate first', body: 'Round both factors before starting. For 56 × 18, 60 × 20 is about 1,200, so an answer near 1,000 is sensible.' },
        ],
        commonMistakes: [
          'Forgetting the carry from the units product before calculating the cross-product.',
          'Using only one of the two cross-products.',
          'Putting the cross-product in the wrong place value.',
          'Skipping an estimate and accepting an answer with an impossible size.',
        ],
        faqs: [
          { question: 'Why are there three parts?', answer: 'The three parts come from the units, tens, and cross terms when each number is written as tens plus units.' },
          { question: 'Where do carries go?', answer: 'Carry from the units part into the cross part, then carry from the cross part into the tens part.' },
          { question: 'Does this work for larger numbers?', answer: 'It is designed for two-digit factors. Larger numbers can be split into two-digit blocks, but another method may be quicker.' },
        ],
      },
      {
        slug: 'multiply-by-5-25-50-125',
        title: 'Multiply by 5, 25, 50 and 125 instantly',
        summary: 'Trade an ugly multiplier for a friendly power of 10.',
        steps: [
          'Notice 5 = 10/2, 25 = 100/4, 50 = 100/2, 125 = 1000/8.',
          'Multiply by the round number instead (×10, ×100, ×1000).',
          'Then divide by 2, 4 or 8 — all easy halvings.',
        ],
        example: {
          problem: '48 × 25',
          working: '48 × 100 = 4800, then ÷4',
          answer: '1200',
        },
        introduction:
          'Multipliers such as 5, 25, 50, and 125 are fractions of powers of ten. Replacing them with ×10, ×100, or ×1000 turns a difficult multiplication into a shift followed by an easy division.',
        workedExamples: [
          { problem: '76 × 5', steps: ['Multiply by 10: 760.', 'Halve: 760 ÷ 2 = 380.'], answer: '380' },
          { problem: '36 × 125', steps: ['Multiply by 1000: 36,000.', 'Divide by 8: 36,000 ÷ 8 = 4,500.'], answer: '4500' },
          { problem: '84 × 50', steps: ['Multiply by 100: 8,400.', 'Halve: 8,400 ÷ 2 = 4,200.'], answer: '4200' },
        ],
        extensions: [
          { title: 'Decimals', body: 'The same relationships work with decimals. For 2.4 × 25, calculate 240 ÷ 4 = 60, then restore the decimal place: 60.' },
          { title: 'Divide instead', body: 'To divide by 5, multiply by 2 and divide by 10. For 145 ÷ 5, double 145 to 290, then move the decimal: 29.' },
        ],
        commonMistakes: [
          'Dividing by 4 when the multiplier is 50 instead of dividing by 2.',
          'Forgetting to restore decimal places after using a power of ten.',
          'Dividing by 8 too early without first multiplying by 1000 for ×125.',
        ],
        faqs: [
          { question: 'Why does multiplying by 25 mean dividing by 4?', answer: 'Because 25 is one quarter of 100, so n × 25 equals n × 100 ÷ 4.' },
          { question: 'Which multiplier is easiest?', answer: 'Choose the relationship that creates the easiest halving. ×50 is usually ×100 then ÷2, while ×125 is ×1000 then ÷8.' },
          { question: 'Can I use this with fractions?', answer: 'Yes. Treat the fraction carefully, apply the power-of-ten relationship, and keep track of the denominator.' },
        ],
      },
    ],
  },
  {
    slug: 'squares-cubes',
    title: 'Squares & Cubes',
    tagline: 'Skip the calculator on perfect squares and cubes.',
    icon: '²',
    tricks: [
      {
        slug: 'square-ending-in-5',
        title: 'Square any number ending in 5',
        summary: 'The last two digits are always 25 — the rest is one multiplication.',
        steps: [
          'Drop the 5, keep the leading digit(s) as n.',
          'Multiply n by (n + 1).',
          'Write that result, then tack 25 on the end.',
        ],
        example: {
          problem: '65²',
          working: 'n = 6 → 6 × 7 = 42 → append 25',
          answer: '4225',
        },
        introduction:
          'Every whole number ending in 5 has a square ending in 25. The digits before 5 can be multiplied by the next whole number, then 25 is attached to give the exact result.',
        workedExamples: [
          { problem: '35²', steps: ['Drop the 5: n = 3.', 'Multiply 3 × 4 = 12.', 'Append 25: 1225.'], answer: '1225' },
          { problem: '105²', steps: ['Drop the 5: n = 10.', 'Multiply 10 × 11 = 110.', 'Append 25: 11025.'], answer: '11025' },
          { problem: '125²', steps: ['Drop the 5: n = 12.', 'Multiply 12 × 13 = 156.', 'Append 25: 15625.'], answer: '15625' },
        ],
        extensions: [
          { title: 'Why it works', body: 'Write the number as 10n + 5. Its square is 100n² + 100n + 25, which is 100n(n + 1) + 25.' },
          { title: 'Quick checking', body: 'The final two digits must be 25. Estimate the leading part to catch a multiplication error.' },
        ],
        commonMistakes: [
          'Using n × n instead of n × (n + 1).',
          'Appending 25 to the wrong number of place values.',
          'Forgetting that n includes every digit before the final 5.',
        ],
        faqs: [
          { question: 'Does this work for numbers ending in 5 only?', answer: 'Yes. The fixed final 25 comes from the final 5, so the shortcut does not apply unchanged to other endings.' },
          { question: 'What is n for 205?', answer: 'n is 20. Calculate 20 × 21 = 420 and append 25 to get 42,025.' },
          { question: 'Can I square a decimal ending in 5?', answer: 'Yes, but first account for the decimal places. The whole-number shortcut supplies the digits before restoring the decimal point.' },
        ],
      },
      {
        slug: 'square-near-round-number',
        title: 'Square numbers near a round number',
        summary: 'Use (a+b)(a−b) = a² − b² in reverse to dodge big multiplications.',
        steps: [
          'Pick a nearby round number as your anchor.',
          'Find the difference between your number and the anchor.',
          "Square the anchor (easy, it's round) and adjust by twice the difference.",
        ],
        example: {
          problem: '98²',
          working: 'anchor 100 → 100² = 10000, difference −2 → 10000 − 2×100×2 + 2²',
          answer: '9604',
        },
        introduction:
          'A number close to 10, 100, or another friendly anchor can be squared using the difference from that anchor. The identity (a + b)² = a² + 2ab + b² keeps the arithmetic small.',
        workedExamples: [
          { problem: '103²', steps: ['Use 100 as the anchor: difference +3.', 'Add 2 × 100 × 3 = 600 to 10,000.', 'Add 3² = 9: 10,609.'], answer: '10609' },
          { problem: '47²', steps: ['Use 50 as the anchor: difference −3.', 'Start with 2,500 and subtract 2 × 50 × 3 = 300.', 'Add 3² = 9: 2,209.'], answer: '2209' },
          { problem: '202²', steps: ['Use 200 as the anchor: difference +2.', 'Start with 40,000 and add 800.', 'Add 4: 40,804.'], answer: '40804' },
        ],
        extensions: [
          { title: 'Choose the closest anchor', body: 'Use 10, 50, 100, or 200 depending on which makes the difference smallest and the anchor square familiar.' },
          { title: 'Numbers below an anchor', body: 'Subtract 2ad when the number is a − d, then add d². The final adjustment is positive because a square cannot lose the difference term only.' },
        ],
        commonMistakes: [
          'Forgetting the final difference squared term.',
          'Using the wrong sign for a number below the anchor.',
          'Calculating 2ab with the difference twice or not at all.',
        ],
        faqs: [
          { question: 'Which anchor should I choose?', answer: 'Choose a nearby number whose square you know or can calculate instantly, usually a multiple of 10 or 100.' },
          { question: 'Why is the difference squared always added?', answer: 'The expansion of (a − d)² includes +d², just as (a + d)² does.' },
          { question: 'Can this method cube numbers?', answer: 'The same idea extends to cubes, but it has more terms. For quick mental work, use this version for squares.' },
        ],
      },
    ],
  },
  {
    slug: 'fast-arithmetic',
    title: 'Fast Arithmetic',
    tagline: 'Everyday addition, subtraction and percentages, sped up.',
    icon: '+',
    tricks: [
      {
        slug: 'compensation-addition',
        title: 'Add awkward numbers by rounding first',
        summary: 'Round one number up, then pay back the difference.',
        steps: [
          'Round the messier number to the nearest 10 or 100.',
          'Add the rounded, friendly number.',
          'Subtract back the amount you added extra.',
        ],
        example: {
          problem: '256 + 98',
          working: '256 + 100 = 356, then −2',
          answer: '354',
        },
        introduction:
          'Compensation makes an awkward addend friendly. Round one number to a nearby ten or hundred, add it mentally, and then subtract the small amount you added too much.',
        workedExamples: [
          { problem: '47 + 29', steps: ['Round 29 up to 30.', '47 + 30 = 77.', 'Pay back 1: 77 − 1 = 76.'], answer: '76' },
          { problem: '398 + 247', steps: ['Round 398 up to 400.', '400 + 247 = 647.', 'Pay back 2: 647 − 2 = 645.'], answer: '645' },
          { problem: '1,002 + 596', steps: ['Round 596 up to 600.', '1,002 + 600 = 1,602.', 'Pay back 4: 1,602 − 4 = 1,598.'], answer: '1598' },
        ],
        extensions: [
          { title: 'Subtract with compensation', body: 'Round the number being subtracted, then return the difference. For 725 − 198, calculate 725 − 200 + 2 = 527.' },
          { title: 'Use friendly pairs', body: 'Look for combinations that make 10, 100, or 1,000. Rearranging the addends can remove most of the mental work.' },
        ],
        commonMistakes: [
          'Forgetting to subtract the amount used to round up.',
          'Paying back the wrong difference after rounding.',
          'Rounding in the wrong direction when subtraction needs a different adjustment.',
        ],
        faqs: [
          { question: 'Why does compensation work?', answer: 'You temporarily replace a number with a nearby number, then undo exactly that change. The final total stays equal to the original problem.' },
          { question: 'Should I round tens or hundreds?', answer: 'Choose whichever creates the smaller, easier correction. Round to hundreds for numbers close to a hundred boundary.' },
          { question: 'Can I compensate both numbers?', answer: 'Yes. Add or subtract the corrections separately and keep a quick estimate to check the result.' },
        ],
      },
      {
        slug: 'quick-percentages',
        title: 'Estimate percentages by chaining 10%s',
        summary: 'Every percentage is a combination of easy 10% and 1% chunks.',
        steps: [
          'Find 10% by moving the decimal point one place.',
          'Halve it for 5%, or divide by 10 again for 1%.',
          'Add the chunks you need together.',
        ],
        example: {
          problem: '17% of 250',
          working: '10% = 25, 5% = 12.5, 2% = 5 → 25+12.5+5',
          answer: '42.5',
        },
        introduction:
          'Percentages become manageable when they are split into 10%, 5%, 1%, and other familiar chunks. Find the chunks, then add them instead of using a long formula.',
        workedExamples: [
          { problem: '15% of 80', steps: ['10% of 80 is 8.', '5% is half of 8: 4.', 'Add 8 + 4 = 12.'], answer: '12' },
          { problem: '12% of 300', steps: ['10% is 30.', '2% is 1% twice: 3 + 3 = 6.', 'Add 30 + 6 = 36.'], answer: '36' },
          { problem: '35% of 60', steps: ['30% is 18.', '5% is 3.', 'Add 18 + 3 = 21.'], answer: '21' },
        ],
        extensions: [
          { title: 'Find 1% first', body: 'For 1% of a number, divide by 100. Build unusual percentages from that base, such as 13% = 10% + 3%.' },
          { title: 'Use benchmark percentages', body: '50% is half, 25% is a quarter, and 75% is three quarters. These can be faster than chaining several 10% chunks.' },
        ],
        commonMistakes: [
          'Confusing 1% with 10% and moving the decimal one place instead of two.',
          'Adding the wrong percentage chunks.',
          'Reporting the percentage itself instead of the amount it represents.',
        ],
        faqs: [
          { question: 'How do I find 1% quickly?', answer: 'Divide the number by 100, which moves the decimal point two places to the left.' },
          { question: 'What if the percentage is over 100%?', answer: 'Find 100% first, then add the extra percentage. For 120%, calculate the number plus 20% of the number.' },
          { question: 'Can I use this for discounts?', answer: 'Yes. Find the discount amount, then subtract it from the original price.' },
        ],
      },
    ],
  },
  {
    slug: 'exam-maths',
    title: 'Exam Maths',
    tagline: 'Shortcuts built for the clock ticking down in an exam hall.',
    icon: '✓',
    tricks: [
      {
        slug: 'divisibility-shortcuts',
        title: 'Spot divisibility without dividing',
        summary: 'Quick checks for 3, 4, 6, 8, 9 and 11 save a full division.',
        steps: [
          'Digit sum divisible by 3 → number is divisible by 3 (by 9 if the sum is too).',
          'Last two digits divisible by 4 → whole number is divisible by 4.',
          'Alternating digit sum divisible by 11 → number is divisible by 11.',
        ],
        example: {
          problem: 'Is 3168 divisible by 4?',
          working: 'last two digits: 68 → 68 ÷ 4 = 17, whole number',
          answer: 'Yes',
        },
        introduction:
          'Divisibility rules let you test common factors by inspecting only a few digits. They are especially useful for checking answers and simplifying fractions under time pressure.',
        workedExamples: [
          { problem: 'Is 7,425 divisible by 3?', steps: ['Add the digits: 7 + 4 + 2 + 5 = 18.', '18 is divisible by 3.', 'Therefore 7,425 is divisible by 3.'], answer: 'Yes' },
          { problem: 'Is 5,712 divisible by 8?', steps: ['Check the last three digits: 712.', '712 ÷ 8 = 89.', 'Therefore the whole number is divisible by 8.'], answer: 'Yes' },
          { problem: 'Is 4,356 divisible by 9?', steps: ['Add the digits: 4 + 3 + 5 + 6 = 18.', '18 is divisible by 9.', 'Therefore 4,356 is divisible by 9.'], answer: 'Yes' },
        ],
        extensions: [
          { title: 'Combine tests', body: 'A number divisible by both 2 and 3 is divisible by 6. Check the last digit for 2 and the digit sum for 3.' },
          { title: 'Use the rules to simplify', body: 'Before dividing a fraction, test both numerator and denominator for common factors such as 2, 3, 5, or 9.' },
        ],
        commonMistakes: [
          'Checking the whole number for the rule when only the last two or three digits matter.',
          'Confusing divisibility by 3 with divisibility by 9.',
          'Forgetting that divisibility by 6 requires both divisibility by 2 and by 3.',
        ],
        faqs: [
          { question: 'Why do only the last digits matter for 4 and 8?', answer: 'Powers of 10 are divisible by 4 and 8, so earlier place values contribute complete groups that leave no remainder.' },
          { question: 'How is the rule for 3 different from 9?', answer: 'Both use the digit sum, but the sum must be divisible by 3 for the first rule and by 9 for the second.' },
          { question: 'Is every even number divisible by 6?', answer: 'No. It must also have a digit sum divisible by 3. For example, 14 is even but not divisible by 6.' },
        ],
      },
      {
        slug: 'unit-digit-of-powers',
        title: 'Find the last digit of a huge power',
        summary: "Unit digits repeat in short cycles — you don't need the full number.",
        steps: [
          'Find the unit digit of the base.',
          'List its power cycle (most repeat every 2 or 4 steps).',
          'Use the exponent mod the cycle length to pick the right digit.',
        ],
        example: {
          problem: 'Last digit of 7²³',
          working: 'cycle of 7: 7,9,3,1 (length 4) → 23 mod 4 = 3 → third digit',
          answer: '3',
        },
        introduction:
          'The last digits of powers repeat in short cycles. Find the cycle for the base, reduce the exponent to a position in that cycle, and read off the final digit without calculating the full power.',
        workedExamples: [
          { problem: 'Last digit of 2¹⁰', steps: ['Cycle of 2: 2, 4, 8, 6.', '10 mod 4 = 2.', 'Take the second cycle digit: 4.'], answer: '4' },
          { problem: 'Last digit of 3¹⁷', steps: ['Cycle of 3: 3, 9, 7, 1.', '17 mod 4 = 1.', 'Take the first cycle digit: 3.'], answer: '3' },
          { problem: 'Last digit of 9²⁶', steps: ['Cycle of 9: 9, 1.', '26 mod 2 = 0, so use the second digit.', 'The last digit is 1.'], answer: '1' },
        ],
        extensions: [
          { title: 'Handle a zero remainder', body: 'If the exponent divides evenly by the cycle length, use the final digit in the cycle rather than position zero.' },
          { title: 'Bases ending in 0, 1, 5, or 6', body: 'These bases keep the same last digit for every positive power, so no cycle list is needed.' },
        ],
        commonMistakes: [
          'Using the remainder zero as the first cycle position.',
          'Reading the cycle from the wrong starting power.',
          'Calculating the entire power even though only the units digit is required.',
        ],
        faqs: [
          { question: 'Why do the cycles repeat?', answer: 'There are only ten possible units digits, so repeated multiplication must eventually return to a previous units digit and then cycle.' },
          { question: 'What does a remainder of zero mean?', answer: 'It means the answer uses the last position in the cycle, not position zero.' },
          { question: 'Do negative bases work?', answer: 'Yes. Track the sign separately, then apply the units-digit cycle to the absolute value.' },
        ],
      },
    ],
  },
]

export const allTricks = categories.flatMap((cat) =>
  cat.tricks.map((t) => ({ ...t, categorySlug: cat.slug, categoryTitle: cat.title }))
)

export function findTrick(categorySlug, trickSlug) {
  const cat = categories.find((c) => c.slug === categorySlug)
  return cat?.tricks.find((t) => t.slug === trickSlug)
}
