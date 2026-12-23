const NHS_WATER = ['NHS: Water, drinks and hydration', 'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/'];
const NHS_DEHY = ['NHS: Dehydration', 'https://www.nhs.uk/conditions/dehydration/'];
const PM_KENEFICK = ['PubMed: Kenefick et al. 2004, thirst sensations and AVP responses at rest and during exercise in the cold', 'https://pubmed.ncbi.nlm.nih.gov/15354034/'];
const NHS_SUGAR = ['NHS: Sugar, the facts', 'https://www.nhs.uk/live-well/eat-well/food-types/how-does-sugar-in-our-diet-affect-our-health/'];
const PM_NRCS = ['PubMed: Bettani et al. 2024, mineral content of sugarcane and non-centrifugal raw cane sugar', 'https://pubmed.ncbi.nlm.nih.gov/39147532/'];
const NHS_IRON = ['NHS: Iron (vitamins and minerals)', 'https://www.nhs.uk/conditions/vitamins-and-minerals/iron/'];
const NHS_IDA = ['NHS: Iron deficiency anaemia, treatment', 'https://www.nhs.uk/conditions/iron-deficiency-anaemia/treatment/'];

module.exports = [
{
  slug: 'sardiyon-mein-kam-pani-peena-pyaas-kyun-kam-lagti-hai-aur-kya-karein',
  title: 'Sardiyon Mein Kam Pani Peena: Pyaas Kam Kyun Lagti Hai Aur Kya Karein',
  category: 'Health & Disease Prevention',
  summary: 'Sardi mein pyaas kam lagti hai to pani bhi kam piya jata hai. Jaaniye tehqeeq kya kehti hai, dehydration ki nishaniyan kya hain, aur chai, soup aur kehwa se hydration kaise poori rakhein.',
  tags: ['Sardiyon Mein Pani', 'Hydration', 'Dehydration', 'Winter Health', 'Aapa.PK'],
  evidence: 'NHS (UK), PubMed (Kenefick et al. 2004)',
  takeaways: [
    'Aik chhoti tehqeeq mein thande mahol mein pyaas ka ehsaas kam hua, is liye sardi mein pyaas par bharosa karna kaafi nahi.',
    'NHS ke mutabiq aam taur par din mein 6 se 8 glass ya cup fluid kaafi guide hai, aur chai, doodh ya kam cheeni wale drinks bhi is mein ginay jatay hain.',
    'Pani ka rang andaza lagane ka aasan tareeqa hai: peshab halka peela ho to theek, gehra peela ho to zyada fluid ki zaroorat ho sakti hai.',
    'Chhote bachay aur buzurg dehydration ke zyada khatre mein hotay hain, unka khaas khayal rakhein.'
  ],
  sections: [
    { h: 'Gilaas wahin ka wahin', p: [
      'Sardiyon ki subah razai se nikalna mushkil, aur thanda pani peena us se bhi mushkil. Dopahar tak ginti karo to shayad do chai ke cup aur aik gilaas pani hi piya ho. Garmiyon mein bottle har waqt haath mein hoti hai, lekin sardi mein hum bhool hi jatay hain.',
      'Is ka yeh matlab nahi ke sardi mein jism ko fluid ki zaroorat khatam ho jati hai. Bas yeh hota hai ke yaad dilane wala ishaara, yaani pyaas, halka par jata hai.'] },
    { h: 'Tehqeeq kya kehti hai', p: [
      'Medicine and Science in Sports and Exercise mein 2004 mein chhapi aik tehqeeq mein aath aur nau jawan mardon ke do chhote groups ko 4 degree Celsius aur 27 degree Celsius mahol mein rakha gaya. Natije mein thande mahol mein, chahe jism mein pani poora ho ya kam, pyaas ka ehsaas 40 fisad tak kam hua, aur yeh kami aaram ke dauran aur halki warzish mein bhi nazar aayi.',
      'Yeh tehqeeq bohat chhoti thi aur sirf jawan mardon par hui, is liye isay har kisi par seedha laagu nahi kiya ja sakta. Phir bhi iska seedha sa paigham hai: sardi mein sirf pyaas ka intizar karna bharosemand tareeqa nahi.'] },
    { h: 'Kitna fluid kaafi hai', p: [
      'NHS ki rehnumai ke mutabiq zyada tar logon ko din mein itna peena chahiye ke un ka peshab saaf halka peela rahe. Eatwell Guide din mein 6 se 8 cup ya glass fluid tajweez karti hai, aur NHS saaf kehta hai ke yeh sirf aik guide hai.',
      'Is se zyada ki zaroorat un halaton mein ho sakti hai: hamal ya doodh pilane ka dauran, garam mahol, lambi jismani mehnat, ya bimari aur us se sehatyabi. Yani agar aap ghar ke andar heater ya anghethi ke paas bethi hain, ya zukam bukhar mein hain, to apne aap ko is guide se neechay na rakhein.'] },
    { h: 'Chai, doodh aur soup bhi ginay jayenge', p: [
      'Acchi khabar yeh hai ke NHS ke mutabiq pani ke saath saath kam fat wala doodh aur kam cheeni wale drinks, jin mein chai aur coffee bhi shamil hain, rozana ki miqdar mein ginay jatay hain. Yani sardi ki chai bekar nahi, lekin chai mein cheeni ke chammach barhne se woh sehat ke liye theek nahi rehti.',
      'Hamare ghar mein garam soup, saada kehwa (bina cheeni ke), daal ka paani aur doodh sab fluid ka hissa ban sakte hain. Jis ko thanda pani nahi bhata woh halka garam pani ya chai se shuru kar sakta hai, asal baat yeh hai ke fluid din bhar andar jata rahe.',
      'NHS bachon ke liye pani aur doodh ko behtareen drinks kehta hai, aur meethay fizzy drinks aur juice drinks se door rehne ka mashwara deta hai.'] },
    { h: 'Dehydration ki nishaniyan', p: [
      'NHS ke mutabiq dehydration mein pyaas, sar dard, chakkar ya halka sa sar ghoomna, gehra peela aur tez boo wala peshab, kam peshab aana, thakawat aur munh, honton ya zubaan ka khushk hona ho sakta hai.',
      'Chhote bachon mein ankhein dhansi hui, rote waqt aansoo na aana ya saada se kam geelay pampers jaise ishaarey dekhne chahiyen. NHS ke mutabiq bache aur buzurg dehydration ke zyada khatre mein hain.'] },
    { h: 'Aasan aadatein jo kaam aati hain', p: [
      'Subah uthte hi aik glass pani, chahe halka garam ho. Har chai ke saath aik chhota glass pani bhi rakh lein. Dopahar ke khane mein soup ya daal shamil karein. Mobile par roz ka aik do alarm lagana bhi shuru mein kaam karta hai jab tak aadat na ban jaye.',
      'Bachon ke school bag mein pani ki bottle rakhein aur buzurgon ke paas pani ka glass nazar ke saamne rakhein. Aksar buzurg khud nahi maangte, aur yehi unke liye khatra ban jata hai.',
      'Peshab ka rang din mein aik do baar dekh lein. Yeh sab se sasta aur seedha ishaara hai.'] },
    { h: 'Doctor se kab milein', p: [
      'NHS ke mutabiq agar bohat thakawat ho, khare hone par chakkar na jaye, peshab gehra peela ho ya bahut kam aaye, bache ke aansoo na niklein ya bachay ke sir ka naram hissa andar ki taraf dhans jaye to foran GP ya 111 se rabta karein.',
      'Agar jild, honton ya zubaan ka rang neela, grey, peela ya dhabbedar ho jaye, jild thandi ho, saans lene mein dikkat ho, ya insaan uljha hua ya bohat neend mein ho to isay emergency samjhein aur foran aspataal jayen.',
      'Dil, gurdon ya jigar ke marizon ko apne doctor se pooch kar hi fluid ki miqdar tai karni chahiye, kyun ke un ke liye zyada pani bhi masla ban sakta hai. Yeh article koi ilaaj ya khaas miqdar ka mashwara nahi, sirf aam maloomat hai.'] }
  ],
  refs: [NHS_WATER, NHS_DEHY, PM_KENEFICK]
},
{
  slug: 'gur-ya-cheeni-sardiyon-mein-kaun-sa-meetha-behtar-hai-sach-aur-hisaab',
  title: 'Gur Ya Cheeni: Sardiyon Mein Kaun Sa Meetha Behtar Hai? Sach Aur Hisaab',
  category: 'Nutrition & Desi Recipes',
  summary: 'Sardiyon mein gur ko sehatmand kaha jata hai. Kya gur waqai cheeni se behtar hai, khoon ki kami mein madad karta hai, aur chai, gajak aur halwe mein kitna khayein? Sach jaaniye.',
  tags: ['Gur', 'Cheeni', 'Free Sugar', 'Sardiyon Ki Ghiza', 'Aapa.PK'],
  evidence: 'NHS (UK), PubMed (Bettani et al. 2024)',
  takeaways: [
    'Khane ya chai mein khud daala hua gur bhi "added sugar" ki list mein aata hai, is liye ise bhi hisaab mein ginna chahiye.',
    'Kachi ganne ki cheeni (gur jaisi kam processed cheeni) mein kuch minerals hotay hain, lekin un ki miqdar aik jaisi nahi hoti. Yeh gur ke ek jaisay faiday ka wada nahi.',
    'Gur khoon ki kami ka ilaaj nahi. Iron ki kami ho to doctor se test karwayein.',
    'UK ki sarkari hidayat mein baligh log free sugar rozana 30 gram se zyada na lein, yaani taqreeban 7 sugar cubes.'
  ],
  sections: [
    { h: 'Sardi aayi, gur aaya', p: [
      'Sardiyon mein gur ki khushboo har ghar mein aati hai: gur wale chawal, gajak, tilon ke ladoo, gur ki chai. Bahut se log samajhte hain ke cheeni zehar hai aur gur dawai hai. Is liye chai mein cheeni chhor kar gur daal liya jata hai.',
      'Seedha sawal yeh hai: kya gur waqai behtar hai, ya sirf naam ka farq hai? Aaiye dekhte hain jo hum tehqeeq se jaan sakte hain.'] },
    { h: 'Gur kya hota hai', p: [
      'Gur ganne ke ras ko ubal kar banaya jata hai. Isi se milti julti cheez ko tehqeeq mein non-centrifugal raw cane sugar kaha jata hai, yani woh cheeni jise machine se saaf (refine) nahi kiya jata.',
      '2024 mein Food Research International mein chhapi aik tehqeeq mein ganne aur us se bani aisi cheeni ke minerals dekhe gaye. Muhaqqiqin ne dekha ke ganne ke minerals zyada tar ras mein hotay hain, aur is ki kachi cheeni se kuch minerals, jaise magnesium, copper, potassium aur manganese, miltay hain.'] },
    { h: 'Phir kya gur behtar hai?', p: [
      'Isi tehqeeq ne yeh bhi bataya ke aik hi ganne ki qisam se, mukhtalif haalaat mein bani chaar cheeniyon mein minerals ka farq taqreeban 250 fisad tha. Is ki wajah se muhaqqiqin ne kaha ke minerals ke liye aik mayar tai karna munasib nahi, kyun ke yeh ganne par nirbhar karta hai.',
      'Isi liye yeh kehna ghalat hoga ke har gur mein itne minerals hain. Aap ke bazaar ka gur kis ganne se, kis tarah bana, yeh pata nahi hota. Aur chai ya halwe mein hum thori si miqdar daalte hain, to minerals bhi utne hi thore milte hain.',
      'Tehqeeq ke mutabiq 25 gram kachi cheeni aik baligh mard ki rozana manganese ki zaroorat ka 22 se 76 fisad poora kar sakti thi, lekin yeh sirf un chaar nomoon par tha, har gur par nahi. Hum sirf itna keh sakte hain ke gur mein kuch minerals mil sakte hain, lekin woh ise "sehat wali meethai" nahi bana dete.'] },
    { h: 'Hisaab mein kaun aata hai', p: [
      'NHS ke mutabiq "free sugars" woh hain jo khane ya peenay mein daali jayen, chahe ghar mein ya factory mein. Is mein shehad aur syrup bhi shamil hain, chahe woh qudrati hon. Gur chai ya halwe mein daala jaye to woh bhi khana pakate waqt shamil ki gayi meethai hai, isliye sehat ke hisaab se isay cheeni jaisa hi ginna samajhdari hai.',
      'UK ki sarkari hidayat hai ke free sugars rozana ki calories ka 5 fisad se zyada na hon. Baligh ke liye is ka matlab 30 gram, yaani taqreeban 7 sugar cubes. Bachon ke liye miqdar kam hai: 7 se 10 saal ke bachon ke liye 24 gram aur 4 se 6 saal ke liye 19 gram.',
      'NHS ke mutabiq zyada meetha khane se wazan barh sakta hai aur daanton ki kharabi ka khatra barhta hai. Sugar daanton ke kharab hone ki aik badi wajah hai.'] },
    { h: 'Khoon ki kami aur gur', p: [
      'Hamare yahan aam baat hai ke "gur se khoon banta hai". NHS ke mutabiq iron ke achay zariye jigar, laal gosht, lobiya aur chanay jaisi phaliyan, mewe, khushk phal jaise khubani aur fortified cereals hain. Is list mein gur nahi.',
      'Aur NHS iron ki kami wali anaemia ke ilaaj mein pehle wajah dhoondhne ka kehta hai, jaise ulcer ya bhaari periods, aur phir doctor khoon ke test ke baad iron ki goliyan tajweez karta hai. Yani yeh ghar ke totke se tai karne wali baat nahi.',
      'Agar thakawat, rangat peeli, chakkar ya saans phoolna ho to gur khane se pehle khoon ka test karwayein.'] },
    { h: 'Sardi mein gur ka samajhdar istemal', p: [
      'Agar aap ko gur ka zaiqa pasand hai to koi masla nahi, bas isay mithai samajh kar khayein, dawai samajh kar nahi. Chai mein aik chhota tukra, ya gajak ke chhote tukray, aur saath mein tilon ya moongphali ki wajah se pait bhar jana behtar hai.',
      'Chai mein mithas aahista aahista kam karna bhi kaam karta hai. Aik hafta aadha chammach, phir us se kam. Zubaan jaldi aadi ho jati hai.',
      'Gur ya cheeni ki jagah phal, khajoor ya khushk mewa khana bhi aik tareeqa hai, lekin NHS khushk phal ko bhi free sugars mein ginta hai, is liye unhein bhi khane ke dauran aur kam miqdar mein khayein.'] },
    { h: 'Doctor se kab milein', p: [
      'Agar aap ko sugar ya diabetes hai, ya sugar ka khatra hai, to gur aur cheeni donon ke baare mein apne doctor ya dietitian se baat karein. Un ke liye "gur theek hai" ka mashwara sab ke liye nahi hota.',
      'Agar wazan achanak barhe ya ghate, bohat pyaas aur baar baar peshab aaye, ya thakawat ho to test karwayein. Yeh article koi ilaaj ya khaas miqdar ka mashwara nahi, sirf aam maloomat hai.'] }
  ],
  refs: [NHS_SUGAR, PM_NRCS, NHS_IRON, NHS_IDA]
}
];
