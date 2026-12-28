---
title: "Spreadsheet Formulas Beginners Should Learn"
slug: "spreadsheet-formulas-beginners-should-learn"
image: "/images/spreadsheet-formulas-beginners-should-learn.jpg"
imageAlt: "Original illustration of a beginner spreadsheet with simple formulas highlighted"
description: "Learn SUM, AVERAGE, COUNT, IF, lookups and absolute references in Excel and Google Sheets with a worked mini-budget and common errors explained."
category: "Software & Apps"
date: "2026-12-17"
updated: "2026-12-17"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "A small set of formulas does most everyday spreadsheet work. Learn them once, with a worked budget, and totals, averages, decisions and lookups become routine."
tags: "spreadsheets, Excel, Google Sheets, formulas, beginners, budgeting"
featured: false
---

You do not need hundreds of spreadsheet functions. For budgets, lists, coursework and small-business admin, a short set does most useful work: adding up, averaging, counting, making a simple decision, looking a value up in a table, and copying a formula without it drifting. Learn those ideas and you can read many other formulas at sight.

The examples work in Microsoft Excel and Google Sheets unless stated otherwise. Names and basic syntax match for the formulas here, but newer functions may be missing from older Excel. XLOOKUP, for example, is not available in Excel 2016 or 2019, according to Microsoft.

## How to read a formula

Every formula starts with an equals sign; without it, the sheet treats your entry as text or a plain number. A function name follows, then its inputs (arguments) in brackets, separated by commas in most English-language settings. `=SUM(B2:B6)` means “add B2 down to B6”. The colon defines a range.

Prefer cell references to typed numbers. `=B2+B3` updates automatically when B2 changes; `=120+80` hides where the numbers came from and must be edited by hand. Keep raw figures in cells and let formulas refer to them, so anyone can trace a result back to visible inputs. One warning: some regional settings use semicolons instead of commas between arguments. If a copied formula is rejected, check the separator before assuming the logic is wrong.

## SUM, AVERAGE, COUNT and COUNTA

| Function | Example | Returns |
| --- | --- | --- |
| `SUM` | `=SUM(B2:B6)` | Total of the numbers |
| `AVERAGE` | `=AVERAGE(B2:B6)` | Mean of the numbers |
| `COUNT` | `=COUNT(B2:B6)` | How many cells contain numbers |
| `COUNTA` | `=COUNTA(A2:A6)` | How many cells are not empty |

Google describes SUM as returning “the sum of a series of numbers and/or cells”, with syntax `SUM(value1, [value2, ...])`, so one range, several cells, or a mixture all work. AVERAGE ignores empty cells and text, but counts a genuine zero — spending nothing differs from having no record.

COUNT counts only numbers (dates included, as sheets store them as numbers). COUNTA counts anything non-empty, including words. So `=COUNTA(A2:A6)` on item names and `=COUNT(B2:B6)` on amounts should agree; if they differ, a row is probably incomplete. That is a small, genuinely useful data-quality check.

## IF: a simple decision

IF tests a condition and returns one result if true, another if false: `IF(logical_test, value_if_true, value_if_false)`. Text results need quotation marks; numbers and references do not. If C2 is actual spending and B2 is planned spending:

`=IF(C2>B2,"Over","Within plan")`

Read it aloud: “If C2 is greater than B2, show Over, otherwise show Within plan.” Reading formulas as sentences is a fast way to spot mistakes. Keep beginner IFs to one clear decision; long nested chains are hard to audit, and a lookup table is often clearer when several outcomes are possible.

## Lookups: VLOOKUP, XLOOKUP, INDEX and MATCH

A lookup answers “what price belongs to this code?” You supply a key, a table to search, and which value to bring back.

**VLOOKUP** is the long-established option: `VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])`. It searches the first column of the table and returns a value from a numbered column in the same row. Two traps cause most errors: the key must be in the first column (it cannot look left), and leaving out the final argument assumes an approximate match. For exact matches, end with `FALSE`: `=VLOOKUP(A2,$F$2:$G$10,2,FALSE)`.

**XLOOKUP**, in current Excel and Google Sheets, names the search and return columns separately: `XLOOKUP(lookup_value, lookup_array, return_array)`, with optional extras such as what to show if nothing is found. The return column can sit left of the search column, and exact match is the default, removing both VLOOKUP traps. The trade-off is compatibility with older Excel.

**INDEX with MATCH** is the flexible older alternative: MATCH finds a value’s position, INDEX returns the value at that position elsewhere: `=INDEX(G2:G10,MATCH(A2,F2:F10,0))`. The `0` requests an exact match. It looks less friendly, but works almost everywhere and in any direction.

| Lookup | Best for | Watch out for |
| --- | --- | --- |
| VLOOKUP | Older files | Cannot look left; approximate by default |
| XLOOKUP | New files | Missing from Excel 2016/2019 |
| INDEX + MATCH | Flexibility, compatibility | Two functions to read |

## Absolute references: the dollar sign

References are relative by default: copy `=B2*C2` down a row and it becomes `=B3*C3`, usually what you want. Sometimes one reference must stay fixed — a rate, a total, a lookup table. Dollar signs lock it: `$B$1` always points at B1. Mixed references lock one part: `$B1` locks the column, `B$1` locks the row. Microsoft notes a relative reference changes when copied, while an absolute one stays the same; in Excel, selecting a reference and pressing F4 cycles through the options. Sheets uses the same idea — without locks, a lookup table slides down as you copy, and bottom rows fall out of range.

## A worked mini-budget

These practice figures are invented; substitute your own. Headings in row 1, items in rows 2–6:

| Item | Planned | Actual |
| --- | ---: | ---: |
| Groceries | 240 | 263 |
| Transport | 80 | 74 |
| Utilities | 120 | 118 |
| Eating out | 60 | 85 |
| Subscriptions | 25 | 25 |

1. B7, total planned: `=SUM(B2:B6)` → 525. C7, total actual: `=SUM(C2:C6)` → 565.
2. C8, average actual per item: `=AVERAGE(C2:C6)` → 113.
3. C9, completeness check: `=COUNT(C2:C6)` → 5, matching `=COUNTA(A2:A6)`.
4. D2: `=IF(C2>B2,"Over","Within plan")`, copied to D6. Groceries and eating out show “Over”.
5. E2, share of actual spending: `=C2/$C$7`, copied to E6 and formatted as a percentage. The locks keep the total fixed; groceries are about 46.5%. To check percentage arithmetic outside a sheet, try our [percentage calculator](/tools/percentage-calculator).
6. Put categories in F2:G6 (Groceries → Essentials, Eating out → Optional, and so on). Then `=VLOOKUP(A2,$F$2:$G$6,2,FALSE)` returns each row’s category, or in current software `=XLOOKUP(A2,$F$2:$F$6,$G$2:$G$6,"Not listed")` shows friendly text instead of an error.

The same pattern scales to stock lists and invoices. See our [free AI tools for small businesses](/blog/best-free-ai-tools-small-business-2026) for the wider toolkit, [how AI is changing everyday work](/blog/how-ai-is-changing-everyday-work) for context, and [free note-taking apps](/blog/best-free-note-taking-apps-2026) for organising notes around your numbers. Budgets also invite comparisons with last month, and [percentage change explained with examples](/blog/percentage-change-explained-with-examples) shows how to express that difference correctly.

## Common errors

- `#DIV/0!` — dividing by zero or an empty cell. Forgetting the locks in `=C2/C7` makes copies divide by C8, C9 and eventually an empty cell. Check the denominator first.
- `#REF!` — a referenced row, column or sheet was deleted. Undo if possible, otherwise repoint the formula.
- `#N/A` — a lookup found nothing. Check spelling, stray spaces, and numbers stored as text in one table but as numbers in another.
- `#VALUE!` — arithmetic on text, such as “about 50” instead of 50.
- `#NAME?` — a misspelt function, or XLOOKUP opened in older Excel.

Click the cell, read the formula bar, and check each reference against the sheet. Most beginner errors are one wrong range, not a broken spreadsheet.

## Who this is for — and who should skip it

These formulas suit budgets, coursework, clubs and small businesses. If data is large, edited by many people at once, or needs strict controls, a database or accounting software will serve you better. And if a sheet already works and nobody must change it, resist rewriting it for elegance alone.

**Bottom line:** learn SUM, AVERAGE, COUNT and COUNTA for summaries, IF for one decision, one lookup matching your software, and dollar signs whenever a reference must not move. Build the mini-budget, remove the locks deliberately, and fix the errors. That teaches more than reading a long function list.

When the spreadsheet is finished, the format you send it in matters as much as the formulas — see [CSV vs Excel vs Google Sheets](/blog/csv-vs-excel-vs-google-sheets) for which file to send in each situation. And if money is the thing you want to organise, our guide to [tracking your expenses in a spreadsheet](/blog/track-expenses-in-a-spreadsheet) builds a complete tracker with these same formulas.

## Frequently Asked Questions

### Do these formulas work in Excel and Google Sheets?

The core ones — SUM, AVERAGE, COUNT, COUNTA, IF, VLOOKUP, INDEX with MATCH — share names and basic syntax. XLOOKUP works in Sheets and current Excel, but not Excel 2016 or 2019, so check who will open the file.

### Why is COUNT smaller than COUNTA?

COUNT counts only numbers; COUNTA counts every non-empty cell, including text. On a column of names COUNT may return zero. Use COUNT for amounts, COUNTA for entries.

### Should I learn VLOOKUP or XLOOKUP first?

For new files in current Excel or Sheets, XLOOKUP is easier to read and harder to misuse. If you share with older Excel users, learn VLOOKUP with FALSE, or INDEX with MATCH.

### Why did my copied formula change its references?

Relative references move by the distance you copy. Lock what must stay fixed with dollar signs, such as `$C$7` or `$F$2:$G$6`, before copying.

### How can I practise safely?

Duplicate the file or sheet tab and experiment on the copy, deliberately triggering `#DIV/0!` and `#N/A`, then fixing them. One untouched original makes every experiment reversible.

## Sources & Further Reading

- [Microsoft Support: XLOOKUP syntax and availability](https://support.microsoft.com/Excel/functions/xlookup-function)
- [Microsoft Support: VLOOKUP, exact and approximate matches](https://support.microsoft.com/excel/vlookup-function)
- [Microsoft Support: IF and avoiding nested-formula pitfalls](https://support.microsoft.com/en-gb/excel/if-function-nested-formulas-and-avoiding-pitfalls)
- [Microsoft Support: relative, absolute and mixed references](https://support.microsoft.com/en-gb/excel/switch-between-relative-absolute-and-mixed-references)
- [Google Help: SUM syntax and sample usage](https://support.google.com/docs/answer/3093669)
- [Google Sheets function list: IF, VLOOKUP and XLOOKUP](https://support.google.com/docs/table/25273)
