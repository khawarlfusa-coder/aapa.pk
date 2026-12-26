const FDC_BEET = ['USDA FoodData Central: Beets, raw', 'https://fdc.nal.usda.gov/food-details/169145/nutrients'];
const FDC_GREENS = ['USDA FoodData Central: Beet greens, raw', 'https://fdc.nal.usda.gov/food-details/170375/nutrients'];
const NHS_IRON = ['NHS: Iron', 'https://www.nhs.uk/conditions/vitamins-and-minerals/iron/'];
const NHS_FOLATE = ['NHS: B vitamins and folic acid', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-b/'];
const BP_2024 = ['PubMed: Gronroos 2024, beetroot juice and blood pressure in hypertension, meta-analysis', 'https://pubmed.ncbi.nlm.nih.gov/39069465/'];
const BP_2017 = ['PubMed: Bahadoran 2017, beetroot juice and blood pressure, meta-analysis', 'https://pubmed.ncbi.nlm.nih.gov/29141968/'];
const NHS_URINE = ['NHS: Blood in urine', 'https://www.nhs.uk/symptoms/blood-in-urine/'];
const NIDDK_STONE = ['NIDDK: Eating, diet and nutrition for kidney stones', 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition'];
const NHS_NAPPY = ['NHS: Nappy rash', 'https://www.nhs.uk/conditions/baby/caring-for-a-newborn/nappy-rash/'];
const HC_NAPPY = ['HealthyChildren.org (AAP): Common diaper rashes and treatments', 'https://www.healthychildren.org/English/ages-stages/baby/diapers-clothing/Pages/Diaper-Rash.aspx'];
const NHS_FEVER = ['NHS: High temperature (fever) in children', 'https://www.nhs.uk/conditions/fever-in-children/'];

module.exports = [
{
  slug: 'chukandar-ke-faiday-khoon-ki-kami-blood-pressure-aur-asal-sach',
  title: 'Chukandar Ke Faiday: Kya Waqai Khoon Banata Hai? BP Aur Folate Ka Asal Sach',
  category: 'Nutrition & Desi Recipes',
  summary: 'Chukandar ko har ghar mein khoon banane wali sabzi kaha jata hai. Jaaniye is mein iron asal mein kitna hai, blood pressure par tehqeeq kya kehti hai aur kis ko ehtiyat karni chahiye.',
  tags: ['Chukandar', 'Beetroot', 'Khoon Ki Kami', 'Blood Pressure', 'Aapa.PK'],
  evidence: 'USDA food data, NHS, meta-analyses; BP par saboot kam darjay ka',
  takeaways: [
    'USDA ke mutabiq 100 gram kachay chukandar mein taqreeban 43 calories, 2.8 gram fiber aur sirf 0.8 mg iron hota hai.',
    'Laal rang khoon banne ki nishani nahi. Khoon ki kami ho to sirf chukandar kaafi nahi, test aur doctor zaroori hain.',
    'Folate is ki asal khoobi hai: 100 gram mein taqreeban 109 microgram.',
    'Chukandar ke juice se oopar wala BP kuch kam ho sakta hai, magar yeh dawa ka badal nahi.'
  ],
  sections: [
    { h: 'Sardiyon ki laal sabzi', p: [
      'Sardiyan aate hi thele par chukandar nazar aane lagta hai. Koi salad mein kaatta hai, koi gajar ke saath juice nikalta hai, aur dadi kehti hain "beta yeh khao, khoon banega".',
      'Chukandar achhi sabzi hai, is mein shak nahi. Magar "khoon banane" wali baat ko ginti ke saath dekhna zaroori hai.'] },
    { h: '100 gram chukandar mein kya hai', p: [
      'USDA FoodData Central ke mutabiq 100 gram kachay chukandar mein taqreeban 43 kcal, 9.6 gram carbohydrate (jis mein 6.8 gram qudrati sugar), 2.8 gram fiber, 1.6 gram protein, 325 mg potassium, 109 microgram folate aur 0.8 mg iron hota hai.',
      'Vitamin C is mein kam hai, taqreeban 4.9 mg. Yani is ki asal taaqat folate aur fiber hai, iron ya vitamin C nahi.'] },
    { h: 'Khoon ki kami: asal baat', p: [
      'NHS ke mutabiq 19 se 49 saal ki khawateen ko roz 14.8 mg iron chahiye, aur 19 saal se upar mardon ko 8.7 mg. 100 gram chukandar ke 0.8 mg se yeh hisaab poora nahi hota.',
      'Folate khoon ke liye zaroori vitamin hai. NHS ke mutabiq baalig ko roz 200 microgram folate chahiye, aur 100 gram kacha chukandar is ka aadhay se kuch zyada de sakta hai. Pakane se folate kam ho sakta hai.',
      'Hamal mein ya hamal ki planning par NHS 400 microgram folic acid ki goli ka mashwara deta hai. Sabzi is goli ki jagah nahi le sakti.',
      'Thakan, chakkar, saans phoolna ya rang peela hona jari rahe to CBC test karwayein. Khoon ki kami ki wajah jaane bagair sirf juice peete rehna waqt zaya karna hai.'] },
    { h: 'Blood pressure par tehqeeq', p: [
      'Chukandar mein qudrati nitrate hota hai. 2017 ke aik meta-analysis mein chukandar ka juice peene walon ka oopar wala BP ausatan taqreeban 3.6 mmHg aur neechay wala taqreeban 1.3 mmHg kam mila.',
      '2024 ke aik aur jaize mein high BP wale logon mein clinic par napa gaya oopar wala BP taqreeban 5 mmHg kam mila, lekin neechay wale ya 24 ghante ke BP par wazeh asar nahi mila. Likhne walon ne khud saboot ko kam darjay ka kaha.',
      'Is liye juice pasand hai to pee sakte hain, magar BP ki dawa apni marzi se band ya kam hargiz na karein. Pehle se BP kam rehta ho ya dawa chal rahi ho to doctor ko bata dein.'] },
    { h: 'Laal peshab se ghabrayein nahi', p: [
      'NHS ke mutabiq chukandar khane ke baad peshab gulabi ho sakta hai aur yeh khoon jaisa lagta hai.',
      'Lekin agar aap ne chukandar nahi khaya, ya rang baar baar laal ya bhoora aaye, ya saath jalan, dard ya bukhar ho to isay chukandar samajh kar nazar andaz na karein.'] },
    { h: 'Khane ke asaan tareeqay', p: [
      'Kaddukas karke salad mein, dahi ke raite mein, ya ubaal kar limoo aur kali mirch ke saath. Juice ke muqable mein poori sabzi khane se fiber bhi milta hai.',
      'Is ke patte bhi na phenkein. USDA ke mutabiq 100 gram kachay patton mein taqreeban 22 kcal, 3.7 gram fiber, 30 mg vitamin C, 2.6 mg iron aur 762 mg potassium hota hai. Achhi tarah dho kar saag ya daal mein daal sakte hain.',
      'Sugar ke mareez juice ke bajaye thora sa poora chukandar len aur apne meal plan ke hisaab se chalein.'] },
    { h: 'Doctor se kab milein', p: [
      'Gurday ki bimari ya potassium ka parhez ho, ya pehle pathri ban chuki ho, to chukandar aur is ke patte zyada khane se pehle doctor ya dietitian se poochein. NIDDK ke mutabiq pathri ki qism ke hisaab se khuraak badalni par sakti hai.',
      'Khoon ki kami ki alamaat, bohat zyada mahwari, kaala pakhana ya bila wajah wazan ghatna ho to fori tor par doctor ko dikhayein.'] }
  ],
  refs: [FDC_BEET, FDC_GREENS, NHS_IRON, NHS_FOLATE, BP_2017, BP_2024, NHS_URINE, NIDDK_STONE]
},
{
  slug: 'bachon-mein-nappy-rash-diaper-ki-laali-wajohat-aur-kya-karein',
  title: 'Bachay Ko Nappy Rash: Diaper Wali Laali Ki Wajohat Aur Ghar Par Kya Karein',
  category: 'Beauty & Skin Care',
  summary: 'Sardiyon mein der tak diaper bandha rahe to bachay ki jild laal ho sakti hai. Jaaniye nappy rash mein kya karna hai, talcum powder kyun nahi aur kab doctor ko dikhana zaroori hai.',
  tags: ['Nappy Rash', 'Diaper Rash', 'Bachon Ki Jild', 'Nawzaida', 'Aapa.PK'],
  evidence: 'NHS aur American Academy of Pediatrics',
  takeaways: [
    'Geela ya ganda diaper jaldi badlein; yahi sab se ahem qadam hai.',
    'Jild ko naram saaf karein, thapthapa kar sukhayein aur kuch der khula chhorein.',
    'Talcum powder aur antiseptic cream nappy rash par na lagayein.',
    'Rash theek na ho, phaile, chhaale ya peelay chhilkay banein ya bukhar ho to doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Raat bhar ka diaper aur subah ki laali', p: [
      'Sardi ki raat mein ammi sochti hain "bachay ki neend kharab na ho" aur diaper subah tak waisa hi rehta hai. Subah kholo to neechay laal nishan aur bacha chirchira.',
      'Ghabrayein nahi. NHS ke mutabiq nappy rash bachon mein aam hai aur aksar ghar par theek ho jata hai. American Academy of Pediatrics ki site ke mutabiq kam se kam aadhay bachon ko kabhi na kabhi yeh hota hai.'] },
    { h: 'Yeh hota kyun hai', p: [
      'Sab se aam wajah jild ka der tak peshab ya pakhane se lagay rehna hai. Dast ho to chance aur barh jata hai.',
      'Diaper ka ragarna, sabun ya detergent se allergy, khushboo ya alcohol wale wipes, aur kuch dawayein jaise antibiotic bhi wajah ban sakti hain.',
      'Alamaat mein laal ya kachi jild, daane, chhaale, khushk chhilkay wali jild, kharish ya dard aur bachay ka be-chain hona shamil hai.'] },
    { h: 'Ghar par kya karein', p: [
      'Diaper geela ya ganda hote hi badlein. Saaf pani ya bina khushboo aur bina alcohol wale wipes se saaf karein, phir thapthapa kar sukhayein, zor se na ragrein.',
      'Jab mumkin ho bachay ko kuch der bina diaper ke narm kapray par litayein. Sardi mein kamra garam rakhein aur dhaanp kar rakhein.',
      'Diaper achhi tarah jazb karne wala ho aur tight na bandhein. Cloth nappy ke oopar plastic ka kapra ya cover na lagayein.',
      'Bachay ko rozana nehla sakte hain, magar din mein 2 baar se zyada nahi, warna jild khushk ho sakti hai.'] },
    { h: 'Barrier cream', p: [
      'Barrier cream jild aur gandagi ke darmiyan aik dhaal ka kaam karti hai. AAP ki site zinc oxide ya petrolatum wali bina khushboo cream ko achha intekhab kehti hai, aur achhi moti teh lagane ka mashwara deti hai.',
      'NHS patli teh lagane ka kehta hai. Kaunsi cream aur kitni lagani hai, apne pharmacist ya bachon ke doctor se pooch lein.',
      'Agar cream par gandagi nahi lagi to har baar usay ragar kar utarne ki zaroorat nahi.'] },
    { h: 'Yeh galtiyan na karein', p: [
      'Talcum powder na chhirkein. NHS is se aur antiseptic cream ya lotion se mana karta hai.',
      'Rash par sabun, baby lotion ya bubble bath na lagayein, yeh jalan barha sakte hain.',
      'Apni marzi se antibiotic ya steroid wali cream na lagayein. Ghar mein pari kisi bare ki tube bachay ke liye nahi hoti.'] },
    { h: 'Fungal ya bacterial infection ki nishaniyan', p: [
      'Chamakdaar gehri laal ya gulabi jagah jis ke kinaray wazeh hon, chhote daanay hon aur jild ki tehon mein zyada ho, to yeast (fungal) infection ho sakta hai. Antibiotic course ke baad yeh ho sakta hai.',
      'Peelay chhilkay, pani risna, peep wale daanay ya maqad ke gird tez laali bacterial infection ki nishani ho sakti hai. In dono mein doctor ki dawa chahiye.'] },
    { h: 'Doctor se kab milein', p: [
      'Rash ghar ki dekhbhal se theek na ho, barhta jaye ya doosre hisson tak phaile, bachay ko bukhar ho ya woh bohat takleef mein lage to doctor ko dikhayein.',
      '3 mahinay se chhote bachay ko bukhar ho to intezar na karein, foran doctor ya hospital jayein. Chhaale, zakhm, khoon, doodh na peena ya gair mamooli susti bhi fori mashwaray wali alamaat hain.'] }
  ],
  refs: [NHS_NAPPY, HC_NAPPY, NHS_FEVER]
}
];
