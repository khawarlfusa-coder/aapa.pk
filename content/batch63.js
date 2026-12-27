const FDC_TURNIP = ['USDA FoodData Central: Turnips, raw', 'https://fdc.nal.usda.gov/food-details/170465/nutrients'];
const FDC_TGREENS = ['USDA FoodData Central: Turnip greens, raw', 'https://fdc.nal.usda.gov/food-details/170061/nutrients'];
const NHS_VITC = ['NHS: Vitamin C', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-c/'];
const NHS_CALC = ['NHS: Calcium', 'https://www.nhs.uk/conditions/vitamins-and-minerals/calcium/'];
const NHS_VITA = ['NHS: Vitamin A', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-a/'];
const NHS_VITK = ['NHS: Vitamin K', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-k/'];
const NHS_FOLATE = ['NHS: B vitamins and folic acid', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-b/'];
const NHS_WARF = ['NHS: Warfarin', 'https://www.nhs.uk/medicines/warfarin/'];
const NHS_CO = ['NHS: Carbon monoxide poisoning', 'https://www.nhs.uk/conditions/carbon-monoxide-poisoning/'];
const HSE_CO = ['UK HSE: Carbon monoxide awareness', 'https://www.hse.gov.uk/gas/domestic/co.htm'];
const GOV_CO = ['GOV.UK: Carbon monoxide, general information', 'https://www.gov.uk/government/publications/carbon-monoxide-properties-incident-management-and-toxicology/carbon-monoxide-general-information'];

module.exports = [
{
  slug: 'shalgam-ke-faiday-sardiyon-mein-vitamin-c-patton-ki-taqat-aur-ehtiyat',
  title: 'Shalgam Ke Faiday: Sardiyon Ki Sasti Sabzi, Patton Ki Asal Taqat Aur Ehtiyat',
  category: 'Nutrition & Desi Recipes',
  summary: 'Shalgam ko aksar log sirf salan ya achaar tak rakhte hain aur patte phenk dete hain. Jaaniye 100 gram mein asal mein kya milta hai, patte kyun qeemti hain aur kis ko ehtiyat karni chahiye.',
  tags: ['Shalgam', 'Turnip', 'Sardiyon Ki Sabzi', 'Vitamin C', 'Aapa.PK'],
  evidence: 'USDA food data aur NHS; shalgam se bimari theek hone ka koi daawa nahi',
  takeaways: [
    'USDA ke mutabiq 100 gram kachay shalgam mein taqreeban 28 calories, 1.8 gram fiber aur 21 mg vitamin C hota hai.',
    'Patte zyada ghizaiyat wale hain: 100 gram mein taqreeban 60 mg vitamin C, 190 mg calcium aur 194 microgram folate.',
    'Der tak pakane se vitamin C aur folate kam ho sakte hain, is liye bohat zyada na galayein.',
    'Warfarin lene wale hare patte achanak zyada ya kam karne se pehle doctor se poochein.'
  ],
  sections: [
    { h: 'Sardiyon ki apni sabzi', p: [
      'Sardi aati hai to thele par jamni-safed shalgam ke dher lag jate hain. Kahin shalgam gosht banta hai, kahin shab deg, kahin gobhi-gajar-shalgam ka achaar.',
      'Yeh sasti bhi hai aur halki bhi. Magar is ke baare mein bari bari baatein sunne se pehle dekh lete hain ke is mein asal mein hai kya.'] },
    { h: '100 gram shalgam mein kya hai', p: [
      'USDA FoodData Central ke mutabiq 100 gram kachay shalgam mein taqreeban 28 kcal, 92 gram ke qareeb pani, 6.4 gram carbohydrate, 1.8 gram fiber, 21 mg vitamin C, 191 mg potassium aur 30 mg calcium hota hai.',
      'NHS ke mutabiq 19 se 64 saal ke baalig ko roz 40 mg vitamin C chahiye. Yani 100 gram kachay shalgam se taqreeban aadhi zaroorat poori ho sakti hai. Pakane ke baad yeh miqdar kam reh jati hai.',
      'Kam calories aur zyada pani ki wajah se wazan ka khayal rakhne walon ke liye yeh achhi sabzi hai. Lekin shalgam khud charbi nahi ghulata.'] },
    { h: 'Patte mat phenkein', p: [
      'USDA ke mutabiq 100 gram kachay shalgam ke patton mein taqreeban 32 kcal, 3.2 gram fiber, 60 mg vitamin C, 190 mg calcium, 194 microgram folate, 579 microgram vitamin A aur 251 microgram vitamin K hota hai.',
      'Muqabla karein: NHS ke mutabiq baalig ko roz taqreeban 700 mg calcium aur 200 microgram folate chahiye. Aurat ke liye vitamin A ki zaroorat 600 microgram aur mard ke liye 700 microgram hai.',
      'Yeh ginti kachay patton ki hai. Saag banate waqt patte sukar kar thore reh jate hain aur kuch vitamins pakane mein kam ho jate hain, phir bhi sabzi wale se patte saath le lena faide ka sauda hai.'] },
    { h: 'Pakane ke behtar tareeqay', p: [
      'Shalgam ko itna pakayein ke naram ho jaye, ghante bhar galana zaroori nahi. Kam pani aur dhakkan band rakhne se ghizaiyat behtar bachti hai.',
      'Bareek kaat kar limoo aur kali mirch ke saath salad bana lein. Kacha khane se pehle mitti achhi tarah dho lein aur chhilka utaar lein.',
      'Patte kai baar saaf pani mein dhoyein, kyun ke un mein mitti chhupi rehti hai. Phir sarson ya palak ke saag mein mila dein, ya daal mein daal dein.'] },
    { h: 'Ek zaroori baat: tel aur namak', p: [
      'Sabzi halki hai, magar shalgam gosht mein ghee aur gosht ki charbi ho to plate bhaari ho jati hai. Tel andaze se nahi, chamach se daalein.',
      'Shalgam ka achaar swaad mein lajawab hai lekin us mein namak aur tel kaafi hota hai. High BP ya gurday ke masle mein achaar thora aur kabhi kabhi hi khayein.'] },
    { h: 'Kis ko ehtiyat karni chahiye', p: [
      'NHS ke mutabiq vitamin K wali hari sabziyan khoon patla karne wali dawa warfarin ke asar par farq daal sakti hain. Agar aap warfarin lete hain to shalgam ke patte achanak zyada khana ya bilkul chhor dena theek nahi. Pehle doctor ya dawa wali clinic se baat karein.',
      'Gurday ki bimari mein potassium ya doosri cheezon ka parhez diya gaya ho to apni khuraak doctor ya dietitian ke mashware se tay karein.',
      'Shalgam khane se kuch logon ko gas ya pait phoolna mehsoos ho sakta hai. Aisa ho to miqdar kam rakhein aur achhi tarah paka kar khayein.'] },
    { h: 'Doctor se kab milein', p: [
      'Kisi sabzi se sugar, BP ya khoon ki kami ka ilaaj khud se na karein, aur apni dawa band na karein.',
      'Thakan, saans phoolna, rang peela hona, bila wajah wazan girna ya pait ka dard aur kharabi jari rahe to doctor ko dikhayein. Koi cheez khane ke baad hont ya zuban soojh jaye ya saans mein dushwari ho to fori hospital jayein.'] }
  ],
  refs: [FDC_TURNIP, FDC_TGREENS, NHS_VITC, NHS_CALC, NHS_VITA, NHS_FOLATE, NHS_VITK, NHS_WARF]
},
{
  slug: 'gas-heater-aur-angeethi-se-carbon-monoxide-alamaat-bachao',
  title: 'Gas Heater Aur Angeethi Ka Khatra: Carbon Monoxide Ki Alamaat Aur Bachao',
  category: 'Health & Disease Prevention',
  summary: 'Sardiyon mein band kamre mein heater ya angeethi jalti rahe to ek be-rang, be-boo zehreeli gas jama ho sakti hai. Jaaniye is ki alamaat, fori qadam aur ghar ko mehfooz rakhne ke tareeqay.',
  tags: ['Gas Heater', 'Angeethi', 'Carbon Monoxide', 'Sardiyon Ki Hifazat', 'Aapa.PK'],
  evidence: 'NHS, UK Health and Safety Executive aur GOV.UK ki hidayat',
  takeaways: [
    'Carbon monoxide nazar nahi aati, us ki koi boo ya zaiqa nahi. Sirf naak se andaza nahi ho sakta.',
    'Sar dard, chakkar, matli aur thakan jo heater wale kamre mein barhe aur bahar jane par behtar ho, khatre ki nishani hai.',
    'Shak ho to heater band karein, sab bahar taazi hawa mein jayein aur fori medical madad lein.',
    'Sone se pehle heater aur angeethi zaroor band karein, aur angeethi ya barbecue kamre ke andar na jalayein.'
  ],
  sections: [
    { h: 'Woh khatra jo dikhta nahi', p: [
      'Thand mein sab khirkiyan band, darwazon ke neeche kapra, aur kamre mein heater ya angeethi. Kamra garam to ho jata hai, magar hawa ka raasta band ho jata hai.',
      'UK ke Health and Safety Executive (HSE) ke mutabiq carbon monoxide aik be-rang, be-boo aur be-zaiqa zehreeli gas hai jo gas, tel, lakri ya koyla poora na jalne par banti hai. Yeh khoon ko jism tak oxygen pohanchane se rokti hai aur bina kisi warning ke jaan le sakti hai.',
      'Yaad rahe, yeh gas leak se alag cheez hai. Gas ki boo aaye to woh leak hai, jab ke carbon monoxide ki koi boo nahi hoti.'] },
    { h: 'Kahan se banti hai', p: [
      'NHS ke mutabiq kharab, ghalat lage ya bina dekh bhaal wale gas heater, geyser, chulhe, mitti ke tandoor, lakri aur koyle ki aag, aur generator se yeh gas ban sakti hai.',
      'Band jagah mein gaari ya motorcycle ka engine chalta chhorna, aur kamre ke andar barbecue ya camping stove jalana bhi khatarnak hai. Load shedding mein generator kabhi ghar, seerhiyon ya band garage ke andar na chalayein.'] },
    { h: 'Alamaat: flu jaisi magar flu nahi', p: [
      'NHS ke mutabiq aam alamaat yeh hain: sar dard, chakkar, matli ya ulti, kamzori, thakan aur ghabrahat bhari uljhan, seene ya pathon mein dard, saans phoolna aur nazar mein masla.',
      'Ishara yeh hai ke takleef kisi khaas kamre mein barhti hai aur bahar jane par kam ho jati hai. Agar ghar ke kai log ek saath sar dard ya matli ki shikayat karein to heater ya geyser par shak zaroor karein.',
      'GOV.UK ke mutabiq bachay, hamla khawateen, buzurg aur dil, damay ya khoon ki kami wale log zyada khatre mein hote hain.'] },
    { h: 'Shak ho to fori kya karein', p: [
      'Sab ko foran bahar taazi hawa mein le jayein. Aasani se ho sake to heater, geyser ya chulha band karein, gas ka valve band karein aur darwaze khirkiyan khol dein.',
      'Jitni jaldi ho sake medical madad lein, chahe bahar aa kar tabiyat behtar lagne lage. Kisi ko saans mein mushkil ho, achanak uljhan ho, behoshi ho, kamzori ya seene mein dard ho to fori 1122 par call karein ya emergency le jayein.',
      'Doctor ke mashware tak us kamre mein wapas na jayein. Behosh shakhs ko nikalne ke liye khud khatre mein na parein; pehle darwaze khol kar doosron ko aawaz dein.'] },
    { h: 'Ghar ko mehfooz kaise rakhein', p: [
      'HSE ke mutabiq gas ka shola neele ke bajaye peela ya narangi ho, heater par ya aas paas kaala soot ya daagh ho, pilot baar baar bujhe ya khirkiyon par andar ki taraf zyada nami jame to aag theek nahi jal rahi. (Kuch decorative heaters ka shola qudrati tor par peela hota hai.)',
      'Heater aur geyser har sardi se pehle kisi maahir mistri se check aur saaf karwayein, aur chimney ya exhaust pipe band na hone dein.',
      'Kamre mein hawa aane ka raasta rakhein. Geyser ghusal khanay ya sone wale kamre ke andar na lagwayein.',
      'Jin kamron mein koi cheez jalti hai wahan carbon monoxide alarm laga sakte hain. Alarm achhi cheez hai, magar mistri ki checking ka badal nahi.'] },
    { h: 'Raat ko sone se pehle', p: [
      'Heater aur angeethi band kar ke soyein. Garmi ke liye razai, garam kapre aur mote moze istemal karein.',
      'Gas ka pressure chala jaye to heater ka knob khula na chhorein, warna gas wapas aane par kamre mein bhar sakti hai. Utte hi band karein aur boo aaye to maachis ya switch ko haath na lagayein, khirkiyan khol kar bahar niklein.'] },
    { h: 'Doctor se kab milein', p: [
      'Carbon monoxide ka zara sa bhi shak ho to intezar na karein, usi waqt hospital jayein.',
      'Agar sardiyon mein ghar par baar baar sar dard, chakkar ya thakan rehti ho to doctor ko yeh bhi batayein ke ghar mein kaun se heater ya geyser chalte hain, aur unhein check karwayein.'] }
  ],
  refs: [NHS_CO, HSE_CO, GOV_CO]
}
];
