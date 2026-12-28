---
title: "Track Your Expenses in a Spreadsheet"
slug: "track-expenses-in-a-spreadsheet"
image: "/images/track-expenses-in-a-spreadsheet.jpg"
imageAlt: "Original illustration of monthly expenses being tracked in a spreadsheet"
description: "Build a simple expense tracker in Excel or Google Sheets with categories, SUMIF totals, a worked sample month and a weekly 10-minute routine."
category: "How-To"
date: "2026-12-20"
updated: "2026-12-20"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "A plain spreadsheet can show where your money went without another subscription. Set up five columns, add category totals with SUMIF, and review the sheet for ten minutes each week."
tags: "expense tracking, spreadsheets, Excel, Google Sheets, budgeting, SUMIF"
featured: false
---

An expense tracker does not need to be clever. It needs to be quick enough that you still use it in week three, and clear enough that a month later you can answer one question: where did the money go? A spreadsheet in Microsoft Excel or Google Sheets does that job well, provided you resist turning it into a miniature accounting system on day one.

This guide uses five columns, a short category list, and one summarising formula. If you are still choosing an app, our comparison of [CSV, Excel and Google Sheets](/blog/csv-vs-excel-vs-google-sheets) explains the differences.

## Start with five columns, not fifteen

Create a sheet called **Expenses** with these headings in row 1:

| Column | Heading | What goes in it |
| --- | --- | --- |
| A | Date | The date you paid |
| B | Description | A short label, such as "Weekly shop" |
| C | Category | One word from your category list |
| D | Amount | The amount paid, as a number |
| E | Paid with | Cash, debit card, credit card, or bank transfer |

That is enough: every extra column is another decision per purchase, and friction kills trackers. Format column A as a date and column D as currency or a two-decimal number, entering amounts as plain numbers (`62.40`, not text) so formulas can add them. A cell that refuses to join a total is usually stored as text — see our guide to [spreadsheet formulas beginners should learn](/blog/spreadsheet-formulas-beginners-should-learn).

## Categories you will actually keep separate

Categories turn a list of purchases into an answer. Keep the list to around eight to twelve: Housing, Utilities, Groceries, Transport, Eating out, Health, Subscriptions, Household, Fun, and Other is a workable starting set.

The test for a category is whether you would act differently if it grew. Merge "coffee" and "lunches" into Eating out if both lead to the same decision; split taxis from a monthly pass if only taxis worry you.

Spelling matters more than it looks. `Groceries`, `groceries ` with a trailing space, and `Grocery` are three different values to a formula. The fix is a drop-down list for column C, so you pick a category instead of typing it. In Excel, select the cells and use **Data > Data Validation** to allow a list, following Microsoft's guide to [creating a drop-down list in Excel](https://support.microsoft.com/Excel/get-started/create-a-drop-down-list). In Google Sheets, use **Data > Data validation** to add a drop-down rule, as in Google's guide to [creating an in-cell drop-down list](https://support.google.com/docs/answer/186103?hl=en-GB).

## A worked sample month

These entries are invented purely to illustrate the arithmetic — they are not anyone's real spending:

| Date | Description | Category | Amount (£) |
| --- | --- | --- | --- |
| 2nd | Rent | Housing | 650.00 |
| 3rd | Weekly shop | Groceries | 62.40 |
| 5th | Bus pass top-up | Transport | 18.00 |
| 7th | Electricity bill | Utilities | 85.20 |
| 9th | Lunch with a friend | Eating out | 28.75 |
| 10th | Weekly shop | Groceries | 48.15 |
| 12th | Music subscription | Subscriptions | 12.99 |
| 15th | Internet bill | Utilities | 42.00 |
| 17th | Weekly shop | Groceries | 55.00 |
| 19th | Train ticket | Transport | 24.50 |
| 22nd | Takeaway | Eating out | 16.25 |

The Amount column totals **£1,043.24**. By category: Housing £650.00, Groceries £165.55, Utilities £127.20, Eating out £45.00, Transport £42.50, and Subscriptions £12.99 — which add back to £1,043.24. That agreement is the check that matters: if the summary and the raw list disagree, something was missed or double-counted.

Check groceries by hand: £62.40 + £48.15 + £55.00 = £165.55. Utilities are £85.20 + £42.00 = £127.20, transport £18.00 + £24.50 = £42.50, and eating out £28.75 + £16.25 = £45.00.

Groceries (£165.55) are about 15.9% of the total and eating out (£45.00) about 4.3% — our [percentage calculator](/tools/percentage-calculator) checks shares like that. When comparing months, use percentage change, not raw difference, as our explainer on [percentage change with examples](/blog/percentage-change-explained-with-examples) shows.

## Let SUMIF build the summary

Typing category totals by hand defeats the purpose. Put your category names in a summary area, say columns G and H, and let `SUMIF` add up matching rows. It sums values in a range that meet a criterion you specify, in both Excel and Google Sheets.

With expense rows 2 to 12, categories in column C, amounts in column D, and the word Groceries in G2, this formula in H2 returns the groceries total:

```text
=SUMIF($C$2:$C$12, G2, $D$2:$D$12)
```

Read it as: look through C2:C12, find rows equal to G2, and add the matching amounts from D2:D12. Copy it down beside each category and the summary updates itself. The dollar signs lock the ranges so they do not drift as you copy; G2 is left unlocked so it becomes G3, G4, and so on.

Make sure the ranges cover new entries — widen them as the list grows, or use whole-column references such as `$C:$C`. And note that `SUMIF` handles one criterion; "groceries paid by debit card" needs `SUMIFS`. Microsoft's [SUMIF function reference](https://support.microsoft.com/en-US/excel/sumif-function) and Google's [SUMIF help page](https://support.google.com/docs/answer/3093583) document the syntax and limits.

With several months of rows, a pivot table adds a second view — category down the side, month across the top. See Google's guide to [creating and using pivot tables](https://support.google.com/docs/answer/1272900?co=GENIE.Platform%3DDesktop&hl=en-GB) or Microsoft's [overview of PivotTables and PivotCharts](https://support.microsoft.com/en-us/excel/overview-of-pivottables-and-pivotcharts).

## The weekly ten-minute routine

Trackers fail on rhythm, not features. Pick one fixed slot each week:

1. **Minutes 0–4: catch up.** Add missed purchases from receipts, your banking app, or card notifications — check a record rather than reconstructing from memory.
2. **Minutes 4–6: tidy.** Fill blank categories, fix descriptions you will not recognise later, and confirm amounts are numbers, not text.
3. **Minutes 6–8: reconcile.** Compare the week's sheet total with what actually left your accounts. A gap usually means a cash purchase or a duplicated row.
4. **Minutes 8–10: look, don't judge.** Glance at the category totals and note one thing — a forgotten subscription, a category creeping up. Then stop.

At month end, compare categories with the previous month and write one sentence about what changed and why, while you remember.

## Keep private details out of the sheet

An expense sheet maps your life: rent, shops, subscriptions. Treat it accordingly. **Never store bank passwords, PINs, or full card numbers in a spreadsheet** — the tracker needs amounts and categories, not credentials. If you note which card paid, "Debit card" or the last four digits is plenty.

Share with specific people, not "anyone with the link", keep descriptions general ("Pharmacy" is enough), and export a backup occasionally.

## Mistakes that quietly break totals

- **Inconsistent category names** — fixed by the drop-down list, if you use it on every row.
- **Amounts stored as text**, often from pasting a bank export with currency symbols. The total looks plausible but is short.
- **Refunds entered as positive amounts.** Record a refund as a negative in the same category, so the total reflects what you actually spent.
- **Transfers counted as spending.** Moving money between your own accounts is not an expense; leave it out.
- **Editing the summary instead of the data.** If a total looks wrong, fix the underlying row. Typing over a `SUMIF` result destroys the formula.
- **Backfilling last year first.** Start with the current month; you do not need history to learn your patterns.

## Who this suits, and who should skip it

This suits households wanting visibility without another subscription, students learning where income goes, and anyone who prefers owning their data.

Skip it as your main system for business accounting — invoicing, VAT or sales-tax reporting, payroll, stock, or audited accounts. A personal tracker has no double-entry checks or audit log; use dedicated accounting software and take advice on record-keeping where you operate.

## Frequently Asked Questions

### How often should I update the spreadsheet?

Weekly. A fixed ten-minute session catches almost everything while records are fresh; monthly-only updates become reconstruction, and cash purchases get lost.

### Should I track income in the same sheet?

Keep it separate — a second sheet, or a type column marking money in versus out, each summarised with its own `SUMIF`.

### What if my bank lets me export transactions?

Exporting saves typing, but clean the file first: exports include transfers between your own accounts and pending items. Copy only the rows you want into Expenses.

### How many categories should I use?

Eight to twelve. Fewer hides decisions; more turns the weekly session into an argument about classification.

### Excel or Google Sheets — which is better here?

Either; these formulas behave the same in both. Sheets suits phone-and-computer access, Excel a local file. Exporting between them later may need small drop-down repairs.

## Sources

- [Microsoft Support: SUMIF function](https://support.microsoft.com/en-US/excel/sumif-function)
- [Google Docs Editors Help: SUMIF](https://support.google.com/docs/answer/3093583)
- [Microsoft Support: Create a drop-down list](https://support.microsoft.com/Excel/get-started/create-a-drop-down-list)
- [Google Docs Editors Help: Create an in-cell drop-down list](https://support.google.com/docs/answer/186103?hl=en-GB)
- [Google Docs Editors Help: Create and use pivot tables](https://support.google.com/docs/answer/1272900?co=GENIE.Platform%3DDesktop&hl=en-GB)
- [Microsoft Support: Overview of PivotTables and PivotCharts](https://support.microsoft.com/en-us/excel/overview-of-pivottables-and-pivotcharts)
