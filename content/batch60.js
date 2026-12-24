const NHS_COUGH = ['NHS: Cough', 'https://www.nhs.uk/conditions/cough/'];
const NHS_BABY = ['NHS: Foods to avoid giving babies and young children', 'https://www.nhs.uk/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/'];
const NHS_BOTU = ['NHS: Botulism', 'https://www.nhs.uk/conditions/botulism/'];
const NHS_CROUP = ['NHS: Croup', 'https://www.nhs.uk/conditions/croup/'];
const COCHRANE = ['PubMed: Oduwole et al. 2018, Cochrane review, honey for acute cough in children', 'https://pubmed.ncbi.nlm.nih.gov/29633783/'];
const AAP = ['HealthyChildren.org (AAP): Coughs and colds, medicines or home remedies', 'https://www.healthychildren.org/English/health-issues/conditions/chest-lungs/Pages/Coughs-and-Colds-Medicines-or-Home-Remedies.aspx'];

const FDC_MARIE = ['USDA FoodData Central: Marie biscuit', 'https://fdc.nal.usda.gov/food-details/2707971/nutrients'];
const FDC_RUSK = ['USDA FoodData Central: Crackers, rusk toast', 'https://fdc.nal.usda.gov/food-details/174981/nutrients'];
const NHS_LABEL = ['NHS: Food labels', 'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/how-to-read-food-labels/'];
const NHS_SUGAR = ['NHS: Sugar, the facts', 'https://www.nhs.uk/live-well/eat-well/food-types/how-does-sugar-in-our-diet-affect-our-health/'];
const NHS_FAT = ['NHS: Fat, the facts', 'https://www.nhs.uk/live-well/eat-well/food-types/different-fats-nutrition/'];

module.exports = [
{
  slug: 'bachon-ki-khansi-mein-shahad-sach-kya-hai-aur-kis-umar-mein-nahi',
  title: 'Bachon Ki Khansi Mein Shahad: Sach Kya Hai Aur Kis Umar Mein Bilkul Nahi',
  category: 'Gharelu Totkay & Remedies',
  summary: 'Bachay raat bhar khans rahe hon to shahad sab se pehle yaad aata hai. Jaaniye tehqeeq kya kehti hai, aik saal se kam bachay ko shahad kyun nahi dena, aur kab foran doctor ke paas jana hai.',
  tags: ['Bachon Ki Khansi', 'Shahad', 'Honey', 'Gharelu Totkay', 'Aapa.PK'],
  evidence: 'Moderate certainty (Cochrane 2018), NHS, AAP',
  takeaways: [
    '12 mahine se kam umar ke bachay ko shahad kabhi nahi dena, na chaat bhar, na doodh ya pani mein. Is se infant botulism ka khatra hai.',
    'Aik saal se bare bachon mein tehqeeq ke mutabiq shahad khansi ko kuch kam kar sakta hai, lekin asar mamooli hai aur ilaaj nahi.',
    'American Academy of Pediatrics ke mutabiq 4 saal se kam bachon ko bazaari khansi zukam ki dawa nahi deni chahiye.',
    'Saans lene mein mushkil, neelay hont, bohat susti ya bhonkne jaisi khansi ho to foran madad lein.'
  ],
  sections: [
    { h: 'Raat ki khansi aur ammi ka totka', p: [
      'Sardi ki raat, bacha khans khans kar uth jata hai, aur ammi kitchen mein shahad ki bottle dhoondhti hain. Dadi kehti hain "aik chammach chatao, subah tak theek". Yeh totka kitna theek hai, aur kahan khatarnak ho sakta hai, dono jaanna zaroori hai.',
      'Pehli baat: zyada tar khansi nazla ya flu ki wajah se hoti hai. NHS ke mutabiq khansi aam taur par 3 se 4 hafton mein khud theek ho jati hai. Ghar ka koi bhi totka beemari khatam nahi karta, bas bachay ko aaraam dene mein madad kar sakta hai.'] },
    { h: 'Aik saal se pehle shahad bilkul nahi', p: [
      'Yeh sab se ahem baat hai. NHS ke mutabiq shahad mein kabhi kabhi aisay bacteria hotay hain jo chhote bachay ki aanton mein zeher (toxin) bana sakte hain. Is ko infant botulism kehte hain aur yeh bohat sangeen bimari hai.',
      'Is liye 12 mahine se kam bachay ko shahad na dein, chahe woh "asli" ya "ghar ka" shahad ho. Nayi paida hone wale bachay ko shahad chatane (ghutti) ka riwaj bhi isi wajah se chhorna chahiye.',
      'NHS ke mutabiq agar bacha dhila ya latka hua lage, doodh peene mein mushkil ho, rone ki awaz kamzor ho, ya qabz ke saath bohat sust ho to yeh botulism ki nishaniyan ho sakti hain. Aisi soorat mein foran aspataal jayen.'] },
    { h: 'Bare bachon mein tehqeeq kya kehti hai', p: [
      '2018 ke Cochrane review mein 6 trials shamil thay jin mein 1 se 18 saal ke 899 bachay thay. Natija yeh tha ke shahad khansi ki taadad ko kuch bhi na dene ya nakli dawa (placebo) ke muqable mein shayad behtar kam karta hai.',
      'Aik aam khansi ki dawa dextromethorphan ke muqable mein farq shayad bohat kam ya na hone ke barabar tha. Yeh bhi dekha gaya ke 3 din tak faida nazar aaya, us ke baad placebo ya salbutamol par koi khaas bartari shayad nahi rahi.',
      'Kuch bachon mein shahad ke baad bechaini, neend na aana ya pait ki shikayat bhi hui. Yani shahad madadgar ho sakta hai, magar jadu nahi.'] },
    { h: 'Kitna aur kaise', p: [
      'American Academy of Pediatrics ki site ke mutabiq aik saal ya us se bare bachay ko zaroorat par 2 se 5 mL shahad diya ja sakta hai, yani taqreeban aadha se aik chai ka chammach.',
      'NHS chhote bachon ke liye aik aur baat kehta hai: 4 saal ya us se kam umar ke bachon ko meethi cheezein, shahad samet, kam se kam deni chahiyen, kyun ke yeh daanton ko kharab karti hain. Is liye shahad ko rozana ki aadat na banayein, sirf takleef ke dauran, aur raat ko dene ke baad daant saaf karwayein.',
      'Garam doodh ya pani chhote bachay ko dete waqt ehtiyat karein. NHS chhote bachon ko garam drinks dene se mana karta hai.'] },
    { h: 'Aur kya madad karta hai', p: [
      'Bachay ko baar baar thora thora pani ya doodh dein taake balgham patla rahe. Band naak ke liye saline (namkeen pani) ke qatray AAP tajweez karta hai.',
      'AAP ke mutabiq 4 saal se kam bachon ko bazaari khansi aur zukam ki dawa nahi deni chahiye, aur 4 se 6 saal mein sirf doctor ke kehne par. Apni marzi se syrup ya antibiotic mat dein.',
      'Bachay ke aas paas cigarette ya dhuan na hone dein, aur ghar mein hawa bohat khushk na ho.'] },
    { h: 'Doctor se kab milein', p: [
      'NHS ke mutabiq foran emergency jayen agar bachay ko saans lene mein mushkil ho (pasliyon ke neechay pait andar khinche ya ghur ghur ki awaz aaye), hont ya jild neeli ya peeli ho jaye, bacha bohat sota rahe ya uthana mushkil ho, ya nigalne mein mushkil ke saath raal tapke.',
      'Agar khansi bhonkne jaisi ho ya andar saans lete waqt seeti jaisi awaz aaye to croup ho sakta hai, doctor ko dikhayein. Khansi 3 haftay se zyada rahe, bacha bohat beemar lage, ya seene mein dard ho to bhi der na karein.',
      'Yeh article aam maloomat hai, kisi khaas bachay ka ilaaj nahi.'] }
  ],
  refs: [NHS_COUGH, NHS_BABY, NHS_BOTU, COCHRANE, AAP, NHS_CROUP]
},
{
  slug: 'chai-ke-saath-biscuit-aur-rusk-roz-ka-hisaab-aur-behtar-intikhab',
  title: 'Chai Ke Saath Biscuit Aur Rusk: Roz Ka Hisaab Aur Behtar Intikhab',
  category: 'Weight Loss & Diet',
  summary: 'Do chai, chand biscuit, thora sa rusk. Din ke end par yeh kitna ban jata hai? Calories, cheeni aur fat ka seedha hisaab aur aasan tabdeeliyan.',
  tags: ['Chai Biscuit', 'Rusk', 'Wazan', 'Snacking', 'Aapa.PK'],
  evidence: 'USDA FoodData Central, NHS (UK)',
  takeaways: [
    'USDA ke data ke mutabiq aik Marie biscuit (7 gram) mein taqreeban 28 calories hoti hain. Chaar biscuit matlab taqreeban 114 calories.',
    'Din mein do dafa chaar chaar biscuit ho to taqreeban 228 calories aur 12 gram cheeni, chai ki cheeni is ke ilawa.',
    'Sada lagne wale biscuit mein bhi saturated fat NHS ke mayar ke mutabiq zyada ho sakta hai.',
    'Band karna zaroori nahi: ginti, plate aur behtar saathi se farq parta hai.'
  ],
  sections: [
    { h: '"Bas chai ke saath do"', p: [
      'Subah ki chai ke saath biscuit, dopahar mein mehman aaye to rusk, shaam ko phir chai. Do biscuit se baat shuru hoti hai aur dabba khali ho jata hai. Masla aik biscuit nahi, masla yeh hai ke hum gintay hi nahi.',
      'Chai aur biscuit ko band karna zaroori nahi. Bas yeh samajhna zaroori hai ke din bhar mein yeh kitna ban jata hai.'] },
    { h: 'Biscuit mein kya hota hai', p: [
      'Amreeki idaray USDA ke FoodData Central ke mutabiq 100 gram Marie biscuit mein taqreeban 406 calories, 21 gram cheeni, 10.6 gram fat jis mein 5.3 gram saturated fat, aur 370 milligram sodium hota hai. Aik biscuit taqreeban 7 gram ka hota hai.',
      'Yani aik biscuit mein taqreeban 28 calories aur dedh gram cheeni. Pakistani brands ka hisaab alag ho sakta hai, is liye apne packet ka label zaroor dekhein.',
      'NHS ke mayar ke mutabiq 100 gram mein 5 gram se zyada saturated fat "zyada" ginti jati hai. Is hisaab se sada lagne wala Marie biscuit bhi is line se thora upar hai.'] },
    { h: 'Rusk ka kya', p: [
      'USDA mein "rusk toast" ki entry mein 100 gram par taqreeban 407 calories hain. Yani vazan ke hisaab se rusk biscuit se halka nahi. Khasta aur sookha hone ki wajah se halka lagta hai, lekin pani nikal chuka hota hai.',
      'Yeh entry hamare cake rusk se mukhtalif cheez hai. Desi cake rusk mein cheeni aur ghee ya tel aam taur par shamil hota hai, is liye label par calories, cheeni aur saturates dekhein. Label na ho to isay mithai wali cheez samajh kar kam khayein.'] },
    { h: 'Din ka hisaab', p: [
      'Misaal: do chai, har aik ke saath chaar Marie biscuit. Taqreeban 228 calories aur 12 gram cheeni sirf biscuit se. Chai mein daali hui cheeni aur doodh alag.',
      'NHS ke mutabiq baligh ko free sugar rozana 30 gram se zyada nahi leni chahiye, taqreeban 7 sugar cubes. Sirf biscuit aur do cup meethi chai se yeh had bohat jaldi poori ho sakti hai.',
      'Wazan sirf aik cheez se nahi barhta. Lekin agar yeh calories baqi khane ke upar roz shamil hon to aahista aahista farq par sakta hai.'] },
    { h: 'Aasan tabdeeliyan', p: [
      'Dabbay se seedha na khayein. Plate mein do biscuit nikaalein aur dabba wapas almari mein rakh dein.',
      'Chai ke saath bhunay chanay, thore se moongphali ke daane, ya koi phal rakhein. Chanay aur moongphali pait zyada der bhara rakhne mein madad kar sakte hain, magar miqdar muthi bhar hi rakhein.',
      'Chai mein cheeni aahista aahista kam karein, pehle aadha chammach, phir us se bhi kam. Aur dopahar ya raat ka khana waqt par khayein, warna chai ke waqt bhook zyada lagti hai.',
      'Mehmanon ke liye bhi phal ya chanay ki plate rakh sakti hain, sirf biscuit zaroori nahi.',
      'Bachon ke liye bhi yahi usool hai. School se aate hi biscuit ka packet pakrane ke bajaye kata hua phal, dahi ya roti ka chhota roll saamne rakhein. NHS chhote bachon ke liye biscuit aur cake jaisi ziada saturated fat wali cheezein kam rakhne ka mashwara deta hai.'] },
    { h: 'Label parhne ka tareeqa', p: [
      'NHS ke mutabiq 100 gram mein cheeni 22.5 gram se zyada ho to "zyada", saturated fat 5 gram se zyada ho to "zyada", aur namak 1.5 gram se zyada ho to "zyada".',
      'Ingredients ki list bhi dekhein. Jo cheez pehle likhi ho woh sab se zyada hoti hai. "Partially hydrogenated" tel likha ho to is se bachein, NHS ke mutabiq is mein trans fat ho sakta hai.',
      '"Digestive" ya "sugar free" naam dekh kar yeh na samjhein ke calories kam hongi. Number khud parhein.'] },
    { h: 'Doctor se kab milein', p: [
      'Agar sugar (diabetes), dil ki bimari, high cholesterol ya blood pressure ho to apne doctor ya dietitian se snacks ke baare mein mashwara karein.',
      'Bina koshish ke wazan barhe ya ghate, bohat pyaas aur baar baar peshab aaye, ya hamesha thakawat rahe to test karwayein. Yeh article aam maloomat hai, kisi ki khaas diet ka plan nahi.'] }
  ],
  refs: [FDC_MARIE, FDC_RUSK, NHS_LABEL, NHS_SUGAR, NHS_FAT, ['NHS: Foods to avoid giving babies and young children', NHS_BABY[1]]]
}
];
