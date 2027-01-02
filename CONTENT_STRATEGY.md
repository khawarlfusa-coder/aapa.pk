# Aapa.PK content strategy (Oct 2026)

Goal: AdSense approval -> traffic from the 667K Facebook page -> revenue (ads first, shop second).

## Rules for every article
1. Original, written in natural Roman Urdu (conversational, desi examples: chai, roti, achaar). No copying from Healthline or anywhere else; Healthline is only a structure model (key takeaways, short sections, sources, "when to see a doctor").
2. 600-900 words, 5-8 sections, clear H2s.
3. Every number traces to a source listed in `refs` (CDC, NIH, WHO, UNICEF NNS 2018, ACP, IDF, Mayo, AHA, National Academies). Number not verified = not written.
4. No invented doctors, no "medically reviewed by", no cure/guarantee claims, no supplement pushing. Always a "doctor se kab milein" section.
5. Pakistan angle where real data exists (NNS 2018, IDF Diabetes Atlas).

## Cadence
2 new articles/day (rotate categories). Backlog topics: diabetes warning signs (IDF: Pakistan 26.7% in 2021 atlas, ~27% undiagnosed), PCOS basics, constipation/fibre, hair fall causes, kidney stones & water, cholesterol & desi khana, heat stroke prevention, Ramadan-style fasting basics, back pain & posture, iron-rich desi recipes, sehri/iftar for diabetics, child nutrition (NNS stunting), sunscreen & pigmentation, dandruff, migraine triggers.
Published through 2026-11-12 (batch1-23): all of the above except heat stroke prevention, Ramadan fasting basics, sehri/iftar for diabetics (keep for Feb 2027). Fresh backlog: UTI in women, knee pain & joints (older women), oily skin & blackheads, chapped lips & cold sores, sugar-free desi sweets, children screen time & sleep, hepatitis B/C in Pakistan, gout & uric acid, breakfast myths (paratha vs oats).

## Facebook loop (traffic)
Post each article as link + 1-line hook + image in the morning (9-11am PKT) and evening (8-10pm). Use the clean `/article/<slug>` URL. Reuse best performers as Reels (30-60s text-over-video).

## Weekly
Monday: check Search Console (indexed pages, queries). Rewrite 5 old thin posts (359 are 2016 FB imports) or noindex the thinnest.

## AdSense re-apply when
20+ original articles live, About + Contact pages, no fake credentials anywhere, pages indexed in Search Console.

## Publishing
`node scripts/publish.js content/batchN.js` -> commit -> push main -> Vercel deploys.

## Niche focus (owner request, Oct 2026)
Mix daily: gharelu totkay/remedies (only with honest evidence level: "limited evidence" when so), weight loss, women's health (periods, PCOS, iron, pregnancy nutrition basics, menopause), everyday health, Healthline-style explainers.
Published 2026-11-24 (batch34): phati ehriyan, lambi khansi. Published 2026-11-25 (batch35): ispaghol evidence check, sugar ke mareez ke pair ki dekhbhal. Published 2026-11-27 (batch36): bachon mein kaan ka dard, khurrate (snoring). Published 2026-11-28 (batch37): munh ke chhaale, bachon mein qabz. Published 2026-11-30 (batch38): bachon mein bukhar, danton ki sensitivity. Fresh ideas next: sardiyon mein thande haath pair, nazar ki kamzori bachon mein, sar ki juein, masoorhon se khoon aana, bachon mein pait ke keere.
Backlog adds (Nov 2026, most earlier items now published): thyroid (hypothyroid) alamaat khawateen mein, UTI/peshab ki jalan khawateen mein, methi dana evidence check, kalonji evidence check, typhoid/XDR Pakistan, hothon ka phatna sardiyon mein, nakhun ki sehat, protein kitna chahiye (daal/chanay), bachon ko sabzi khilane ke tareeqay, gale ki kharash aur namak ke gharare. Older adds: PCOS basics, period cramps (what helps, what doesn't), pregnancy nutrition basics, menopause symptoms, ajwain/saunf/adrak remedies (what evidence exists), honey-lemon water myth check, apple cider vinegar claims, hair fall causes, constipation & fibre.

## Amazon affiliate
Tag 9252888-20 (Associates account of the owner, tax info still pending as of 2026-10-20). Links are added automatically at the end of each article by server/affiliate.js (RULES by slug keyword; add a rule when a new topic needs different products). Only tools/gadgets, never supplements or "cure" products. Disclosure text must stay in the box and on About.

Published 2026-12-01 (batch39): sar ki juein (head lice), sardiyon mein thande haath pair (Raynaud/chilblains). Fresh ideas next: nazar ki kamzori bachon mein, masoorhon se khoon aana, bachon mein pait ke keere, naak se khoon aana (nakseer), sardiyon mein joron ka akarna.

Published 2026-12-02 (batch40): nakseer (naak se khoon aana), bachon mein pait ke keere. Fresh ideas next: nazar ki kamzori bachon mein, masoorhon se khoon aana, sardiyon mein joron ka akarna, bachon mein nazla zukam, khushk jild sardiyon mein.

Published 2026-12-03 (batch41): masoorhon se khoon aana, bachon mein nazar ki kamzori. Fresh ideas next: sardiyon mein joron ka akarna, bachon mein nazla zukam, munh ki badbu, hichki (hiccups) kya karein, pair ki nas charhna (muscle cramps).

Published 2026-12-04 (batch42): hichki (hiccups), pair ki nas charhna (leg cramps). Fresh ideas next: sardiyon mein joron ka akarna, munh ki badbu, khushk jild sardiyon mein, aankh phadakna, seene ki jalan raat ko, bachon ka bistar geela karna.

Published 2026-12-05 (batch43): munh ki badbu, bachon ka bistar geela karna. Fresh ideas next: sardiyon mein joron ka akarna, khushk jild sardiyon mein, aankh phadakna, seene ki jalan raat ko, bachon mein nazla zukam, kaan ka mail (ear wax).

Published 2026-12-07 (batch44): kaan ka mail (ear wax), aankh phadakna (eyelid twitching). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, aankh mein guhanjni (stye), kaan mein awaz aana (tinnitus), ungliyan chatkhana (knuckle cracking) ka sach. Fetch note: mayoclinic.org and aao.org return 403 to automated fetch; nhs.uk, nei.nih.gov, my.clevelandclinic.org work (curl with browser UA).

Published 2026-12-07 (batch45, 2nd run of the day): aankh ki guhanjni (stye), ungliyan chatkhana (knuckle cracking) ka sach. Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, kaan mein awaz aana (tinnitus), aankhon ka khushk hona (dry eyes), nakhun chabana (nail biting) ki aadat. Fetch note: pubmed.ncbi.nlm.nih.gov pages need cookies; use eutils efetch (db=pubmed&id=PMID&rettype=abstract&retmode=text) to read abstracts.
Push fixed 2026-12-07: GitHub login saved in Git Credential Manager; batch19-45 pushed and verified live (HTTP 200) on aapa.pk. Each run: compare git ls-remote origin main with local HEAD before claiming anything is live.

## SEO / indexing (2026-12-07)
Search Console: 50 indexed, 383 'Discovered - currently not indexed'. Fixed in server/ssr.js: homepage topic index, /category/<slug> hubs, related-articles block, BreadcrumbList. Posts under 500 words are noindex,follow and excluded from the sitemap (362 old 2016 imports). Keep every new article 600+ words. Weekly: rewrite a few old thin posts past 500 words (they become indexable automatically), best candidates first: topics with Facebook demand.
Rewritten 2026-12-07 (content/rewrite1.js, same slugs): kaan mein pani, sunburn, dehydration, daad (ringworm), haath pairon ka pasina. Next rewrite candidates: iron-deficiency-symptoms-in-urdu, home-remedies-for-toenail-fungus, constipation-home-remedies-in-urdu, sleeping-pills-side-effects, nakhun-khane-ki-aadat (nail biting), istemal-shuda-oil (reused cooking oil), kiya-aap-jante-hain-energy-drink. Use content/rewriteN.js so daily batchN numbering is not disturbed.

Published 2026-12-09 (batch46): kaan mein seeti/awaz (tinnitus), aankhon ka khushk hona (dry eyes). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, nakhun chabana (nail biting, rewrite candidate), awaz ka baith jana (hoarseness), chakkar aana (vertigo), ungliyon ka sun hona (pins and needles). Fetch note: nidcd.nih.gov and who.int Q&A pages fetch fine with curl + browser UA.

Published 2026-12-10 (batch47): awaz ka baith jana (hoarseness), chakkar aana (vertigo). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, nakhun chabana (nail biting, rewrite candidate), ungliyon ka sun hona (pins and needles), munh ka khushk hona (dry mouth), paon ki badbu, bachon mein daant nikalna (teething).

Published 2026-12-11 (batch48): bachon mein daant nikalna (teething), haath pair/ungliyon ka sun hona (pins and needles). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, nakhun chabana (nail biting, rewrite candidate), munh ka khushk hona (dry mouth), paon ki badbu, bachon ka angootha choosna, kandhe ka jam jana (frozen shoulder). Fetch note: cdc.gov and ods.od.nih.gov returned 403 to curl on this run; nhs.uk, fda.gov, healthychildren.org, mouthhealthy.org, niddk.nih.gov, ninds.nih.gov worked.

Rewritten 2026-12-11 (content/rewrite2.js, same slugs): home-remedies-for-toenail-fungus (nakhun ka fungus), kiya-aap-jante-hain-energy-drink (energy drinks). Next rewrite candidates: sleeping-pills-side-effects, istemal-shuda-oil (reused cooking oil), nakhun-khane-ki-aadat (only AAD source fetched; Cleveland Clinic/KidsHealth URLs 404, find a second source first). Skip iron-deficiency-symptoms-in-urdu and constipation-home-remedies-in-urdu: they overlap with newer articles on the same topic.

Published 2026-12-12 (batch49): munh ka khushk hona (dry mouth), paon ki badbu (smelly feet). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, kandhe ka jam jana (frozen shoulder), athlete's foot (ungliyon ke beech khujli), zyada paseena (hyperhidrosis). Fetch note: nhs.uk, nidcr.nih.gov, mouthhealthy.org, rcpod.org.uk, dermnetnz.org worked with curl + browser UA; Cleveland Clinic smelly-feet and apma.org foot-odor URLs 404.

Traffic features (2026-12-12, server/ssr.js): WhatsApp + Facebook share buttons at top and bottom of every article, "Aapa.PK page follow karein" box, and 2 inline "Yeh bhi parhein" links before section 4. Check with `node scripts/check_ssr.js`. Monetization notes: AdSense code + ads.txt are in place but the account is not approved; Amazon.com affiliate links are a weak fit for Pakistani readers (a Daraz affiliate ID from the owner would fit better); do not add popunder networks (Adsterra/Monetag style) since they hurt trust and AdSense review.

Published 2026-12-13 (batch50): kandhe ka jam jana (frozen shoulder), paon ki ungliyon ke beech khujli (athlete's foot). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, bachon mein nazla zukam, nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), gardan ka dard (mobile/takiya), tennis elbow (kohni ka dard). Fetch note: nhs.uk, orthoinfo.aaos.org, aad.org (prevent page), dermnetnz.org worked with curl + browser UA; cdc.gov 403, medlineplus.gov no response, niams shoulder-problems URL 404.

Published 2026-12-14 (batch51): gardan ka dard (takiya/mobile), bachon mein nazla zukam (khansi ke sharbat ka sach). Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), tennis elbow (kohni ka dard), ehri ka dard (plantar fasciitis), bachon mein khasra (measles) aur vaccine. Fetch note: nhs.uk, orthoinfo.aaos.org, my.clevelandclinic.org, fda.gov, healthychildren.org worked with curl + browser UA; niams neck-pain URL 404.

Published 2026-12-15 (batch52): ehri ka dard (plantar fasciitis), bachon mein khasra (measles) aur teeka. Fresh ideas next: sardiyon mein joron ka akarna, seene ki jalan raat ko, nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), tennis elbow (kohni ka dard), bachon mein chicken pox (laakra kakra), kalai ka dard (carpal tunnel). Fetch note: nhs.uk, orthoinfo.aaos.org, who.int fact sheets worked with curl + browser UA; epi.gov.pk schedule page, unicef.org/pakistan/immunization and the EMRO Pakistan EPI page 404 (so no Pakistan-specific schedule numbers were written, only WHO's 9 months / 15-18 months guidance).

Published 2026-12-16 (batch53): sardiyon mein joron ka akarna (winter joint stiffness), bachon mein chicken pox (laakra kakra). Fresh ideas next: seene ki jalan raat ko, nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), tennis elbow (kohni ka dard), kalai ka dard (carpal tunnel), bachon mein eczema, sardiyon mein weight barhna. Fetch note: nhs.uk, cdc.gov (chickenpox, arthritis), health.clevelandclinic.org, massgeneralbrigham.org, sydney.edu.au, emro.who.int and eutils efetch worked; arthritis.org 403, versusarthritis.org weather pages 404, PMC captcha. No current source found on whether varicella is in Pakistan's EPI schedule, so the article says to ask the doctor.

Published 2026-12-17 (batch54): seene ki jalan raat ko (heartburn/GERD), sardiyon mein wazan barhna (winter weight gain). Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), tennis elbow (kohni ka dard), kalai ka dard (carpal tunnel), bachon mein eczema. Fetch note: nhs.uk, niddk.nih.gov, pubmed eutils worked with curl + browser UA; cdc.gov 403; NHS sleep page removed.

Published 2026-12-18 (batch55): kohni ka dard (tennis elbow), bachon mein eczema. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, zyada paseena (hyperhidrosis), kalai ka dard (carpal tunnel), bachon mein dast ke baad khuraak, sardiyon mein bachon ki jild. Fetch note: nhs.uk, orthoinfo.aaos.org, niams.nih.gov worked with curl + browser UA; aad.org moisturizing URL 404.

Published 2026-12-19 (batch56): kalai ka dard (carpal tunnel), shakarkandi ke faiday. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon ka angootha choosna, bachon mein dast ke baad khuraak, sardiyon mein moongphali/til, gajar ke faiday, sardiyon mein kam pani peena. Fetch note: nhs.uk, orthoinfo.aaos.org, niams.nih.gov, nutritionsource.hsph.harvard.edu, USDA FDC API (DEMO_KEY), pubmed eutils worked; ninds.nih.gov and ods.od.nih.gov 403; no Python on this PC (use node).

Published 2026-12-20 (batch57): gajar ke faiday, bachon ka angootha choosna. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, sardiyon mein moongphali/til, sardiyon mein kam pani peena, zyada paseena (hyperhidrosis). Fetch note: healthychildren.org, mouthhealthy.org, aapd.org, nhs.uk, nutritionsource, pubmed eutils worked; USDA FDC DEMO_KEY returned 400/404 this run.

Published 2026-12-22 (batch58): zyada paseena aana (hyperhidrosis), til ke faiday (sesame). Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, sardiyon mein kam pani peena, gur vs cheeni, raat ko neend na aana, bachon ki khansi mein shahad (honey) ka sach. Fetch note: nhs.uk, aad.org (hyperhidrosis-causes/-treatment), pubmed eutils, USDA FDC DEMO_KEY (worked this run) fine with curl + browser UA.

Published 2026-12-23 (batch59): sardiyon mein kam pani peena, gur ya cheeni. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), bachon ki khansi mein shahad ka sach, sardiyon mein bachon ki jild, chai ke saath biscuit/rusk. Fetch note: nhs.uk, pubmed eutils, USDA FDC DEMO_KEY worked with curl + browser UA; mayoclinic 403. get_cover: "kettle" gave a clean object photo; avoid "teapot" (singing bowl).

Published 2026-12-24 (batch60): bachon ki khansi mein shahad ka sach, chai ke saath biscuit/rusk. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), sardiyon mein bachon ki jild, sardiyon mein moongphali, gale mein balgham. Fetch note: nhs.uk, healthychildren.org, pubmed eutils, USDA FDC DEMO_KEY (Marie biscuit fdcId 2707971) worked.

Published 2026-12-25 (batch61): amrood ke faiday, gale mein balgham (postnasal drip). Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), sardiyon mein bachon ki jild, sardiyon mein moongphali. Fetch note: nhs.uk, fda.gov, niddk.nih.gov, pubmed eutils, USDA FDC DEMO_KEY worked. get_cover: StockSnap has no guava/tissue photos; "fruit basket" and "salt" worked.
Published 2026-12-26 (batch62): chukandar ke faiday, bachon mein nappy rash. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), shalgam/mooli ke faiday, sardi mein hont/nazla wale sawal. get_cover: "beets" and "newborn" worked; avoid flat-lays with easter eggs.

Published 2026-12-27 (batch63): shalgam ke faiday, gas heater/angeethi carbon monoxide safety. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), sardiyon mein nahane ka garam pani, mooli ke faiday. Fetch note: nhs.uk, hse.gov.uk, gov.uk, USDA FDC DEMO_KEY worked; cdc.gov 403. get_cover: StockSnap has no turnip photo (used red radishes); "heater" worked.

Published 2026-12-28 (batch64): mooli ke faiday, sardiyon mein garam pani se nahana. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), sardiyon mein moongphali, sardiyon mein dhoop aur vitamin D. get_cover: "towels" n=3 is a clean folded-towel photo; beach/soap results were unsuitable or already used (check md5 for duplicates).

Published 2026-12-30 (batch65): jalne par first aid (burns), kinnow/malta (juice vs phal). Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, raat ko neend na aana (rewrite), palak/saag aur iron ka sach, sardiyon mein dhoop aur vitamin D. Fetch note: nhs.uk, who.int, archive.jpma.org.pk worked; ods.od.nih.gov and PubMed blocked; USDA DEMO_KEY rate-limited.

Published 2026-12-31 (batch66): palak/saag aur iron ka sach, kam neend aur wazan. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, sardiyon mein dhoop aur vitamin D, chanay/lobia ke faiday, raat ko der se khana. Fetch note: nhs.uk, nhlbi.nih.gov, niddk.nih.gov, nutritionsource, USDA DEMO_KEY, pubmed eutils worked; cdc.gov and ods.od.nih.gov 403. get_cover: "spinach" n=0 is already used by the iron article; "kale" n=0 and "pillows" n=0 worked.

Published 2027-01-01 (batch67): sar dard (tension headache), chanay aur lobia ke faiday. Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, sardiyon mein dhoop aur vitamin D, raat ko der se khana, moongphali. get_cover: "headache" n=0 is already used by the migraine article; "frustrated" n=1 and "legumes" n=0 worked.
og images: scripts/make_og.js only handles posts dated 2026 (hardcoded year), so publish.js prints "og images made: 0" from 2027 on. Until the owner approves changing that line, run its code in memory with "2026" replaced by "2027" after publish.js.

Published 2027-01-02 (batch68): raat ko der se khana aur wazan, haathon ke masse (warts). Fresh ideas next: nakhun chabana (nail biting, rewrite candidate), bachon mein dast ke baad khuraak, sardiyon mein dhoop aur vitamin D, moongphali, waqt se pehle safed baal. Fetch note: nhs.uk, aad.org, dermnetnz.org, niddk.nih.gov, news.harvard.edu, pubmed eutils worked with curl + browser UA. get_cover: "alarm" n=4 is already used by the acidity article; "alarm" n=1 and "garlic" n=4 worked.
