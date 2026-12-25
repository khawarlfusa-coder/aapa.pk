const FDC_GUAVA = ['USDA FoodData Central: Guavas, common, raw', 'https://fdc.nal.usda.gov/food-details/173044/nutrients'];
const FDC_ORANGE = ['USDA FoodData Central: Oranges, raw, all commercial varieties', 'https://fdc.nal.usda.gov/food-details/169097/nutrients'];
const NHS_VITC = ['NHS: Vitamin C', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-c/'];
const NHS_FIBRE = ['NHS: How to get more fibre into your diet', 'https://www.nhs.uk/live-well/eat-well/digestive-health/how-to-get-more-fibre-into-your-diet/'];
const NHS_5 = ['NHS: 5 A Day, what counts', 'https://www.nhs.uk/live-well/eat-well/5-a-day/5-a-day-what-counts/'];
const COCHRANE_C = ['PubMed: Hemila and Chalker 2013, Cochrane review, vitamin C and the common cold', 'https://pubmed.ncbi.nlm.nih.gov/23440782/'];
const FDA = ['FDA: Selecting and serving produce safely', 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely'];
const NIDDK = ['NIDDK: Eating and nutrition for chronic kidney disease', 'https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/eating-nutrition'];

const NHS_CAT = ['NHS: Catarrh', 'https://www.nhs.uk/conditions/catarrh/'];
const NHS_COUGH = ['NHS: Cough', 'https://www.nhs.uk/conditions/cough/'];
const NHS_SINUS = ['NHS: Sinusitis', 'https://www.nhs.uk/conditions/sinusitis-sinus-infection/'];
const NHS_COLD = ['NHS: Common cold', 'https://www.nhs.uk/conditions/common-cold/'];

module.exports = [
{
  slug: 'amrood-ke-faiday-vitamin-c-fiber-qabz-aur-sugar-ke-mareez',
  title: 'Amrood Ke Faiday: Vitamin C Aur Fiber Ka Khazana, Magar Kis Ko Ehtiyat',
  category: 'Nutrition & Desi Recipes',
  summary: 'Sardiyon ka sasta phal amrood vitamin C aur fiber mein bohat aage hai. Jaaniye qabz, sugar aur nazla ke baray mein asal baat, khane ka sahi tareeqa aur kis ko ehtiyat karni chahiye.',
  tags: ['Amrood', 'Guava', 'Vitamin C', 'Fiber', 'Aapa.PK'],
  evidence: 'USDA food data, NHS, Cochrane 2013',
  takeaways: [
    'USDA ke mutabiq 100 gram kachay amrood mein taqreeban 68 calories, 5.4 gram fiber aur 228 mg vitamin C hota hai.',
    'Vitamin C mein amrood malte se kaafi aage hai: barabar wazan mein taqreeban 4 guna.',
    'Vitamin C nazla zukam se bachne ki guarantee nahi. Aam logon mein is se nazla lagne ke imkaan mein wazeh kami nahi mili.',
    'Gurday ki bimari ya potassium ke parhez wale log pehle doctor se poochein.'
  ],
  sections: [
    { h: 'Thele wala amrood aur namak mirch', p: [
      'Sardiyon ki dhoop mein thele wala amrood kaat kar namak mirch chhirak de to kaun rukta hai? Yeh phal sasta bhi hai aur har mohallay mein milta bhi hai.',
      'Ammi kehti hain "amrood khao, pait saaf rahega" aur koi kehta hai "is se khansi ho jati hai". Aaiye dekhte hain ke ginti kya kehti hai aur kahan ehtiyat zaroori hai.',
      'Ghar mein bachon ko chips ke bajaye phal dene ki aadat daalni ho to mausam ka amrood achha aghaz hai.'] },
    { h: '100 gram amrood mein kya hai', p: [
      'USDA FoodData Central ke mutabiq 100 gram kachay amrood mein taqreeban 68 kcal, 5.4 gram fiber, taqreeban 9 gram qudrati sugar, 417 mg potassium aur 228 mg vitamin C hota hai.',
      'Muqabla karein to 100 gram malte (orange) mein taqreeban 47 kcal, 2.4 gram fiber aur 53 mg vitamin C hota hai. Yani vitamin C aur fiber dono mein amrood aage hai.',
      'Yaad rahe ke yeh figures aik khaas qism ke data se hain. Aap ke bazaar ke amrood mein qism aur pakne ke hisaab se farq ho sakta hai.'] },
    { h: 'Vitamin C: faida aur haqeeqat', p: [
      'NHS ke mutabiq 19 se 64 saal ke baalig ko roz 40 mg vitamin C chahiye, aur jism isay jama nahi rakhta, is liye yeh roz ki khuraak se lena parta hai. Aik darmiyana amrood hi is zaroorat se zyada de sakta hai.',
      'Magar 2013 ke Cochrane review mein vitamin C ke supplements se aam logon mein nazla lagne ke imkaan mein wazeh kami nahi mili. Baqaida lene walon mein nazla thora chhota hua, lekin bimari shuru hone ke baad lene se koi pakka faida nazar nahi aaya.',
      'Yeh tehqeeq supplements par thi, amrood par nahi. Is liye amrood ko aik achi ghiza samjhein, nazla ki dawa nahi.'] },
    { h: 'Qabz aur pait ke liye', p: [
      'NHS ke mutabiq fiber wali ghizayein hazme mein madad karti hain aur qabz se bachao mein kaam aati hain. Baalig ko roz taqreeban 30 gram fiber ka hadaf diya jata hai, aur 100 gram amrood is ka achha hissa de deta hai.',
      'Fiber aik dam bohat barha dein to gas aur phulaao ho sakta hai, is liye dheere dheere barhayein aur paani bhi piyen. Beej bohat sakht hote hain; chhote bachon ko beej nikaal kar aur naram tukre dein, aur khate waqt nazar rakhein.'] },
    { h: 'Sugar ke mareez aur wazan', p: [
      'Amrood mein calories kam aur fiber zyada hai, is liye yeh meethay biscuit ya mithai se behtar snack ho sakta hai. Lekin is mein bhi qudrati sugar hai, is liye miqdar ka khayal rakhein aur apne doctor ke diye hue plan ke mutabiq chalein.',
      'Poora phal khayein, juice nahi. NHS ke mutabiq juice nikalne se phal ki sugar azaad ho jati hai, is liye juice aur smoothie ko din mein 150 ml tak mehdood rakhne ka mashwara hai.',
      'NHS ke mutabiq aik portion phal 80 gram hota hai. Din mein mukhtalif phal aur sabziyan mila kar 5 portion ka hadaf rakhein.',
      'Wazan kam karne wale bhi isay shaam ke snack mein shamil kar sakte hain, magar sirf amrood khane se wazan kam nahi hota. Poori khuraak aur chalna phirna asal cheez hai.'] },
    { h: 'Khane ka sahi tareeqa', p: [
      'Khane se pehle amrood ko behte paani se achhi tarah dhoyein, chahe chheel kar khana ho. FDA ke mutabiq dhone se jaraseem kam hotay hain, aur kharab ya daba hua hissa kaat kar phenk dena chahiye.',
      'Thele se kata hua phal der tak khula raha ho to us se bachein. Namak zyada na chhirkein, khaas taur par agar blood pressure hai.',
      'Kuch log amrood ke patton ka kahwa bhi peete hain. Is par mazboot tehqeeq nahi mili, is liye isay dawa ka badal na banayein.'] },
    { h: 'Doctor se kab milein', p: [
      'Agar gurday ki bimari hai ya doctor ne potassium kam rakhne ko kaha hai to amrood shuru karne se pehle poochein. NIDDK ke mutabiq kharab gurday potassium ko sahi tarah bahar nahi nikaal sakte.',
      'Qabz 2 se 3 hafton se zyada rahe, pakhane mein khoon aaye, wazan bila wajah ghatne lage ya pait mein shadeed dard ho to sirf phal par bharosa na karein, doctor ko dikhayein.'] }
  ],
  refs: [FDC_GUAVA, FDC_ORANGE, NHS_VITC, NHS_FIBRE, NHS_5, COCHRANE_C, FDA, NIDDK]
},
{
  slug: 'gale-mein-balgham-girna-postnasal-drip-wajohat-kya-karein-aur-kab-doctor',
  title: 'Gale Mein Balgham Girna: Wajohat, Ghar Par Kya Karein Aur Kab Doctor',
  category: 'Health & Disease Prevention',
  summary: 'Baar baar gala saaf karna aur naak ke peeche se balgham girna pareshan karta hai. Jaaniye is ki aam wajohat, namak paani aur bhaap ka mehfooz tareeqa aur woh alamaat jin mein doctor zaroori hai.',
  tags: ['Balgham', 'Postnasal Drip', 'Nazla', 'Sinus', 'Aapa.PK'],
  evidence: 'NHS guidance',
  takeaways: [
    'NHS ke mutabiq balgham jism ka infection se nimatne ka tareeqa hai, aam taur par khud theek ho jata hai.',
    'Pani peena, namak paani se gharare aur naak dhona, aur kamray mein nami aaraam de sakte hain.',
    'Bachon ko garam paani ke bartan se bhaap na dein, jalne ka khatra hai.',
    'Kuch hafton se zyada rahe, khoon aaye ya saans mein mushkil ho to doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Woh "khunn khunn" jo rukti hi nahi', p: [
      'Sardiyon mein ghar ka koi na koi banda baar baar gala saaf karta sunai deta hai. Lagta hai jaise gale mein kuch atka hua hai aur naak ke peeche se kuch beh raha hai.',
      'NHS is ko catarrh kehta hai: naak aur sinus mein balgham ka jama hona aur gale mein phlegm. Is ki alamaat mein band ya behti naak, gale mein gola sa mehsoos hona, baar baar nigalna ya khansna, aur kaanon mein charchrahat shamil hain.'] },
    { h: 'Aam wajohat', p: [
      'NHS ke mutabiq nazla, flu aur sinusitis jaisay infection, dhuan aur aloodgi (cigarette ka dhuan bhi), dhool, pollen ya paaltu janwaron se allergy, aur naak ke andar ke masail jaise polyps is ki wajah ho sakte hain.',
      'Infection mein naak aur gale ki andaruni jhilli soojh kar zyada balgham banati hai. Is liye nazle ke baad kuch din balgham reh jana aam baat hai.',
      'Balgham jism ka jaraseem aur gard ko bahar nikalne ka qudrati tareeqa hai. Ghabrane ke bajaye yeh dekhein ke yeh kab se hai aur saath mein aur kya alamaat hain.'] },
    { h: 'Ghar par kya karein', p: [
      'Pani khoob piyen. Jab gala saaf karne ka dil kare to zor se khansne ke bajaye thanda paani ghoont ghoont piyen.',
      'Kamray mein hawa khushk ho to humidifier istemal karein, ya garam shower chala kar bathroom mein kuch der baithein, is se balgham dheela hota hai.',
      'Bare log namak wale neem garam paani se gharare kar sakte hain. NHS ke mutabiq yeh bachon ke liye munasib nahi.',
      'Dhuwen, cigarette aur dhool se door rahein. Agar ghar mein koi sigarette peeta hai to use bahar peene ko kahein, behtar hai ke chhor de.',
      'Smog ke dinon mein khirkiyan band rakhein aur bahar jate waqt mask pehnein, taake aloodgi se naak aur gala kam chiren.'] },
    { h: 'Namak paani se naak dhona', p: [
      'NHS ka tareeqa: taqreeban aadha litre (1 pint) paani ubaal kar thanda karein. Us mein 1 chammach (teaspoon) namak aur 1 teaspoon meetha soda (bicarbonate of soda) milayein. Haath dho lein.',
      'Sink ke upar khare ho kar hatheli mein thora mahlool lein, aik naak se andar kheenchein aur munh se saans lete hue paani wapas girne dein. Din mein 3 baar tak dohra sakte hain.',
      'Sirf ubla hua paani istemal karein, nalke ka seedha paani nahi. Bacha hua mahlool usi din ke liye dhak kar rakhein aur agle din naya banayein.'] },
    { h: 'Bhaap, shahad aur dawaiyan', p: [
      'Bachon ko garam paani ke bartan ke upar bhaap na dein. NHS ke mutabiq is se jalne ka khatra hai, shower wala bathroom behtar hai.',
      'Khansi ke liye garam limoo shahad kuch aaraam de sakta hai, magar is ke saboot mehdood hain. 12 mahine se kam bachay ko shahad bilkul na dein.',
      'Nazla viral hota hai, is liye antibiotic se faida nahi hota. NHS ke mutabiq 6 saal se kam bachon ko naak kholne wali (decongestant) dawa nahi deni chahiye. Koi bhi dawa dene se pehle pharmacist ya doctor se poochein, khaas taur par hamal mein ya blood pressure ho to.'] },
    { h: 'Doctor se kab milein', p: [
      'Balgham kuch hafton se zyada rahe, ya naye masle shuru hon jaise gale mein dard, nigalne mein mushkil ya soongne ki his khatam hona, to doctor ko dikhayein.',
      'Khansi 3 hafton se zyada ho, wazan bila wajah ghat raha ho, seene mein dard ho, saans lene mein mushkil ho ya balgham mein khoon aaye to jaldi madad lein. Pakistan mein lambi khansi mein TB ka test bhi karwana zaroori ho sakta hai, doctor se poochein.',
      'Gaalon, aankhon ya maathay ke gird dard aur sooj ke saath sinus ka masla 3 hafton mein theek na ho, ya dard ki dawa se araam na aaye aur haalat bigre to bhi doctor zaroori hai.'] }
  ],
  refs: [NHS_CAT, NHS_COUGH, NHS_SINUS, NHS_COLD]
}
];
