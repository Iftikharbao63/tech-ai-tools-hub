---
title: "CSV vs Excel vs Google Sheets: Which to Send?"
slug: "csv-vs-excel-vs-google-sheets"
image: "/images/csv-vs-excel-vs-google-sheets.jpg"
imageAlt: "Original illustration of the same spreadsheet data shown as a CSV file, an Excel workbook and a Google Sheet"
description: "CSV, Excel and Google Sheets compared with one dataset: formatting, formulas, multiple sheets, compatibility, and which format to send in each situation."
category: "Software & Apps"
date: "2026-12-19"
updated: "2026-12-31"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "The same table can travel as a plain CSV, an Excel workbook or a shared Google Sheet. Here is what each choice keeps, loses and risks, with worked examples."
tags: "CSV, Excel, Google Sheets, spreadsheets, file formats, data"
featured: false
---

“Send the spreadsheet” offers three choices — CSV, an Excel workbook, or a Google Sheets link — and they are not interchangeable. One is plain text, one a rich workbook file, one a living cloud document. The wrong pick can strip formulas, mangle codes and dates, or grant unintended editing access. One small dataset and three scenarios show how to choose.

## One dataset, three ways

Imagine a tiny stock list for a community book sale:

| Code | Title | Copies | Price each |
|---|---|---|---|
| 00123 | The Left Hand of Darkness | 4 | 6.50 |
| 00456 | A Wizard of Earthsea | 2 | 5.00 |
| 00789 | The Dispossessed | 3 | 7.25 |

As a CSV file, that table is simply text. CSV stands for comma-separated values: each line is a row, and commas separate the fields.

```csv
Code,Title,Copies,Price each
00123,The Left Hand of Darkness,4,6.50
00456,A Wizard of Earthsea,2,5.00
00789,The Dispossessed,3,7.25
```

That is the whole file: no formatting, formulas, second sheet or note that Code is text. Fields containing commas are wrapped in double quotes. Almost every spreadsheet, database and reporting tool can read this simple format.

In Excel (.xlsx), cells carry formatting, formulas, filters, charts and several worksheets; formulas recalculate when inputs change. In Google Sheets, stored in Drive, you get similar features plus live sharing, comments and version history, and can download Excel or single-sheet CSV copies.

In short: CSV carries values, Excel carries a workbook, and Google Sheets carries a shared, living workbook.

## What each format keeps and loses

| Feature | CSV | Excel (.xlsx) | Google Sheets |
|---|---|---|---|
| Basic rows and columns | Yes | Yes | Yes |
| Formatting and column widths | No | Yes | Yes |
| Formulas that recalculate | No, values only | Yes | Yes |
| Multiple sheets or tabs | No, one table | Yes | Yes |
| Charts, notes and comments | No | Yes | Yes |
| Live sharing and co-editing | No | Depends on storage | Yes, built in |
| Opens in most data tools | Yes | Usually | Via export or import |
| Readable as plain text | Yes | No | No |

Saving a workbook as CSV keeps only the active worksheet as text and values; formatting, graphics and other sheets are lost, as Microsoft states in its help pages. And CSV records no column types — it cannot say “Code is a label” — so the receiving program must guess. Excel and Sheets store types, so a text-formatted code stays a code.

## Compatibility in practice

CSV is the universal exchange format: Excel and Sheets (**File → Import**) read it, as do databases and website upload tools, usually with exact specified headings. Excel files also travel well — Sheets can import and edit .xlsx — though specialised features may differ. A Sheets link needs access permission and, for editing, generally a Google account; for outsiders, offline use or a fixed record, download and send a file instead.

Ask: does the recipient need to *use the data*, *use the workbook*, or *work in the document with me*? Data points to CSV, workbook to Excel, and working together to Sheets.

## Worked example: choosing for three scenarios

**Uploading products to a website:** send CSV with exactly the specified headings. Keep your formatted master separately and check leading-zero codes before uploading.

**Sending a budget to your accountant:** send the Excel workbook (or shared Sheet). CSV would discard other sheets, formulas and notes, hiding how totals were calculated. For fixed figures, send a file copy; a shared Sheet keeps changing.

**A weekly team rota:** share a Google Sheet, editors for the team, view-only for others. One living document beats “rota-final-2” email copies; keep an occasional downloaded backup.

Each format is best for a job: exchange, workbook or collaboration.

## The classic traps: leading zeros and mangled dates

With no column types in CSV, spreadsheet programs guess each value’s type. Two guesses cause endless confusion.

**Leading zeros disappear.** Our code `00123` is a label, not a quantity. When Excel or Sheets decides the field is a number, it stores 123, because the number 123 has no leading zeros. The zeros were part of the code, so the data has changed. The same happens to some postcodes, product codes, membership numbers and phone numbers.

Fix it by importing, not double-clicking: in Excel use **Data → From Text/CSV** and set the column to Text; in Sheets use **File → Import** and turn off conversion of text to numbers, dates and formulas. Senders can prevent it by sending Excel with the column formatted as text.

**Dates get reinterpreted.** `03/04/2026` is 3 April in UK order but 4 March in US order; different regional settings may swap day and month. Year-month-day (`2026-04-03`) is clearer, and importing as text preserves what was sent. Treat long ID numbers as text too: arithmetic is for quantities, labels stay labels. New to formulas? See [spreadsheet formulas beginners should learn](/blog/spreadsheet-formulas-beginners-should-learn).

## A safe-import workflow that keeps the original untouched

Most CSV damage happens in the first ten seconds, when a program guesses types before you have seen the data. This workflow avoids that, whichever program you use:

1. **Keep the received file untouched** and work on an imported copy. If anything goes wrong you can start again — once `00123` has become `123`, the zeros are not hiding somewhere waiting to be restored.
2. **Import, do not double-click.** In Excel use **Data → From Text/CSV**; in Sheets use **File → Import**, landing the data in a new spreadsheet or sheet rather than replacing something you still need.
3. **Check the preview before loading:** columns split in the right places, headings in their own cells, accented characters correct. A preview that looks wrong will not improve after import.
4. **Set label columns to Text.** Codes, membership and phone numbers and long IDs are labels, not quantities. In Excel set those columns to Text during import; in Sheets untick converting text to numbers, dates and formulas if values must stay exactly as written.
5. **Convert deliberately afterwards,** column by column, then save your working copy as a workbook or Sheet — never over the original CSV.

### Illustrative example: codes, dates and currency in one file

This example is illustrative — invented to show the failure modes, not taken from a real shop:

```csv
Code,Item,Restock date,Price
00123,"Notebook, A5 dotted",03/04/2026,6.50
00456,"Pen set, black",2026-04-10,5.00
```

Opened carelessly, three things can change at once: `00123` becomes `123`, `03/04/2026` may be read as 4 March instead of 3 April, and the price may gain a currency symbol or a different decimal separator. Note the quoted field `"Notebook, A5 dotted"`: the quotes mark the comma inside the name as text, not a column boundary. Imported with the workflow above — Code as Text, dates checked in the preview, price converted only once you know its currency — every value survives as sent. Add any total in your workbook copy with a formula rather than trusting one typed into the CSV; see [spreadsheet formulas beginners should learn](/blog/spreadsheet-formulas-beginners-should-learn).

## Delimiters, commas inside fields and encoding

The **delimiter** separates fields. Comma is usual but not universal: in many European locales the comma is the decimal separator, so programs there often export semicolon-separated files — `00123;Notebook;6,50`. Open that with comma settings and each row lands in one cell; import it, choose semicolon, and the columns appear. Both Sheets' import dialogue and Excel's preview let you pick the separator; tabs are another common choice.

**Encoding** is how characters are stored. UTF-8 is the modern default and handles accents, currency symbols and non-Latin scripts. Read a UTF-8 file with an older encoding and text garbles — `café` becomes `cafÃ©`. Do not retype it: import again and choose UTF-8 (in Excel, file origin `65001: Unicode (UTF-8)`). When sending, prefer "CSV UTF-8" if offered, especially with accents or symbols such as £ or €.

## Sharing and permissions: decide who can do what

An attached file is a fixed copy: your original never changes, but you cannot take the copy back. A shared Sheet stays live, so set the access level first: **Viewer** to read, **Commenter** for feedback, **Editor** only for people who must alter data — editors can usually reshare, so the audience can grow beyond those you chose. "Anyone with the link" means anyone who obtains it. For a fixed record, download and send a file copy; see [how to share files safely online](/blog/how-to-share-files-safely-online).

## Where JSON fits, briefly

JSON, with named fields and nested lists, suits app data better than flat tables. Our [beginner’s guide to JSON](/blog/what-is-json-beginners-guide) explains it, and the [JSON Formatter](/tools/json-formatter) indents cramped files. For rows and columns, CSV is simpler.

## Keeping files findable

Name exports with date and purpose (`book-sale-stock-2026-12-19.csv`) and keep masters separate from copies. See [organising your downloads folder](/blog/organise-your-downloads-folder) for a simple system.

## Who should use which, at a glance

If you run a small shop, club or household budget, you will probably use all three in the same month. Keep the master figures where you can see formulas and notes, export CSV when another system needs the values, and share a Sheet only when other people genuinely need to edit. If you only ever receive files, your main skill is importing CSVs carefully and asking for the workbook when totals need explaining. If you only send files, labelling codes as text and naming exports clearly will prevent most recipient confusion.

## Common mistakes to avoid

**Saving the only copy as CSV; double-clicking a CSV full of codes; inventing import headings.** Keep the workbook, import with code columns as Text, and match specified headings exactly.

**Sharing a Sheets link unchecked, or live when a fixed record was needed.** Check permissions; send a file copy for fixed figures.

**Assuming Excel and Sheets are identical.** After converting, check totals and formulas.

**Editing the only CSV and saving over it; fixing garbled accents or one-column rows by hand; giving Editor access by default.** Keep the original as your way back, re-import with the correct delimiter and UTF-8 instead of retyping, and grant Editor only deliberately — most recipients need Viewer or Commenter.

## The bottom line

CSV for moving plain values, Excel for the workbook with sheets and formulas, Sheets for working together in one living document. Keep a master, import CSVs deliberately, and check sharing permissions.

One last check before you send any of the three: open the file the way the recipient will. If they will open it on a phone, a wide spreadsheet with frozen panes and filters can be painful to read, while a simple CSV or a shared sheet link opens cleanly. If the file contains anything sensitive, remember that a shared link keeps working after you send it, whereas an attached file is a fixed copy — choose the one that matches how much control you need to keep. Whichever format you choose, a spreadsheet you update weekly — like the [expense tracker in our step-by-step guide](/blog/track-expenses-in-a-spreadsheet) — belongs in Excel or Sheets, not CSV, because CSV cannot keep the formulas.

## Frequently Asked Questions

### Can Excel and Google Sheets open CSV files?

Yes; Sheets lists .csv among its import formats. Importing controls separators and text conversion.

### Why did my codes lose their leading zeros?

The spreadsheet guessed `00123` was the number 123. Import with the column as Text, or send Excel formatted as text.

### What happens to formulas when I save as CSV?

CSV saves displayed values from the active sheet only. Keep the workbook for calculations.

### Should I share a Google Sheets link or send a file?

Link for ongoing co-editing with correct permissions; a downloaded file for fixed copies or importing elsewhere.

### Which format is best for uploading data to a website?

Usually CSV with the exact specified headings. Check for stripped zeros and swapped dates first.

### Can I convert between all three?

Yes, but conversions can lose features, so verify totals, dates and codes afterwards.

### Why did my CSV open with everything in one column?

The delimiter does not match your settings — often a semicolon-separated file from a locale where commas are decimal separators. Import the file and choose the correct separator instead of double-clicking it.

### Why are accented characters garbled in my CSV?

The file was probably saved as UTF-8 but read with an older encoding, so `café` becomes `cafÃ©`. Re-import and select UTF-8; when sending, choose the CSV UTF-8 option if offered.

## Sources

- [Save a workbook to text format (.txt or .csv) — Microsoft Support](https://support.microsoft.com/en-gb/excel/save-a-workbook-to-text-format-txt-or-csv)
- [Excel formatting and features that are not transferred to other file formats — Microsoft Support](https://support.microsoft.com/excel/excel-formatting-and-features-that-are-not-transferred-to-other-file-formats)
- [Import data from a CSV, HTML, or text file — Microsoft Support](https://support.microsoft.com/en-us/excel/import-data-from-a-csv-html-or-text-file)
- [Text Import Wizard — Microsoft Support](https://support.microsoft.com/en-us/excel/text-import-wizard)
- [Import data sets and spreadsheets into Google Sheets — Google Docs Editors Help](https://support.google.com/docs/answer/40608)
- [Document sharing basics in Google Docs — Google Workspace Learning Center](https://support.google.com/a/users/answer/9305685)
