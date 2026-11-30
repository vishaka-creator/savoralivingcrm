# Roadmap

- [x] Add a product-focused introduction and illustrative static workspace image at entry and signup, preserving existing account flows

- [x] Fix vulnerable supporting packages and verify signed-in CRM pages after updates

- [x] Sync tab cleanup: exclude Debit/Credit ledger, Boxes Stock, Sales sheet tabs from sync (user confirmed full exclusion)
- [x] Add `toA1Range` helper (quote-escaping for sheet names) and use it when building sync ranges

- [x] Add editable ware influencer stock, stock on sales, remarks, cost price, and MRP
- [x] Rename the landing headline to Savora CRM Dashboard

- [x] Add private JPEG/PDF uploads for each ware
- [x] Separate influencer and showroom remarks
- [x] Show the latest editor and change on Overview
- [x] Improve desktop/mobile layouts across the CRM
- [x] Add calendar event editing with Google Calendar updates
- [x] Replace separate sales sets/pieces columns with editable Actual sales in pieces, and use product names in the top-five chart
- [x] Retint the whole app to a cool porcelain background (blue-grey paper, white cards, terracotta accent kept)
- [x] Add a Sales section to the Edit form (like Influencer & Showroom) and show it in the Remarks column
- [x] Replace the Actual sales column with editable Sets can be made (from stock); low stock below 5 pcs
- [x] Add Ask CRM AI assistant page (sets buildable, low stock, remarks questions)
- [x] Add Bar / Pie switch to the Overview charts (remembered per device)
- [x] Sales by collection pie names the top seller; AI recommendation on Sets buildable
- [x] Editable sets-to-build-tomorrow number per collection
- [x] Collection colours: Zebra gold, Orchid parakeet, Mahjong baby pink, Le Cirque blue, Mini brown
- [x] Sync menu: sync all collections or just one (incl. in-app collections like Parakeet)
- [ ] Include Sales remarks in ware search and add .xlsx / Google Sheets-compatible exports
- [ ] Verify add/edit/delete persistence after reload and run Google Sheets sync successfully
- [x] View-only access for outsiders: new sign-ups can only look; current team stays editors (upgrade in Admin)
- [x] Sales by collection pie refreshes right after a collection/ware update
- [x] Pencil button on Major events to edit them
- [x] Sync menu: pick any sheet tab by name — bring its wares into a collection, or send a collection's CRM data out to that tab
- [ ] Contacts: import contacts from the Savora Google account (savora.living@gmail.com) — blocked: Gmail connection was declined
- [x] Contacts: remarks field on each contact (e.g. their post / role), editable and shown beside the contact
- [x] AI recommendation: which collections have low wares, with sets buildable and what to restock first
- [x] Dinner sets for 4 and 6 below the ware list in every collection: pieces with pcs in stock & enough for, editable per-set numbers and recipes, AI help with Apply
- [x] Overview collections list: select collections with checkboxes and delete them (with confirmation; removes their wares, stock, recipes, sales and costing)
