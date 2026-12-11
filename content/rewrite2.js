// Rewrites of old thin 2016 posts (same slugs, so old Facebook links keep working). publish.js rewrites an existing slug in place.
const NHS_NAILFUNGUS = ['NHS: Fungal nail infection', 'https://www.nhs.uk/conditions/fungal-nail-infection/'];
const AAD_NAILFUNGUS = ['American Academy of Dermatology: Nail fungus diagnosis and treatment', 'https://www.aad.org/public/diseases/a-z/nail-fungus-treatment'];
const NCCIH_ENERGY = ['NCCIH (NIH): Energy Drinks', 'https://www.nccih.nih.gov/health/energy-drinks'];
const FDA_CAFFEINE = ['FDA: Spilling the Beans: How Much Caffeine is Too Much?', 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much'];
module.exports = [
{
  slug: 'home-remedies-for-toenail-fungus',
  title: 'Nakhun Ka Fungus (Toenail Fungus): Alamaat, Wajohat Aur Kya Karein',
  category: 'Beauty & Skin Care',
  summary: 'Pair ka nakhun mota, peela ya bhurbhura ho raha hai to yeh fungus ho sakta hai. NHS aur AAD ke mutabiq is ki pehchan, dawa mein kitna waqt lagta hai, bachao ki aadatein aur kab doctor ko dikhana zaroori hai.',
  tags: ['Nakhun Ka Fungus', 'Toenail Fungus', 'Pairon Ki Dekhbhal', 'Skin Care in Urdu', 'Aapa.PK'],
  evidence: 'NHS, American Academy of Dermatology',
  takeaways: [
    'Nakhun ka fungus aam tor par pair ke nakhun mein hota hai: nakhun mota, safed ya peela aur bhurbhura ho jata hai.',
    'NHS ke mutabiq yeh sangeen nahi hota, magar theek hone mein lamba waqt leta hai: nakhun par lagane wali dawa 6 se 12 mahine tak chalti hai.',
    'Pair saaf aur khushk rakhna, roz saaf jurabein aur apna alag tauliya aur nail cutter is se bachao ki bunyad hain.',
    'Sugar ke mareez aur kamzor mudafiat wale log nakhun ke fungus par khud tajurbe na karein, doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Nakhun ka fungus kaisa dikhta hai?', p: [
      'Pair ke angoothe ka nakhun kinare se peela parne laga, phir aahista aahista mota aur bhadda ho gaya, aur ab kaatne par bhurbhura ho kar toot-ta hai. Yeh nakhun ke fungus ki aam kahani hai.',
      'NHS ke mutabiq yeh infection zyada tar pair ke nakhunon mein hota hai, magar kabhi kabhi haath ke nakhunon mein bhi ho sakta hai. Yeh aam tor par nakhun ke kinare se shuru hota hai, phir poore nakhun mein phail kar usay mota aur safed ya peela kar deta hai. Nakhun bhurbhura ho jata hai, aur kabhi poora nakhun ukhar bhi sakta hai jis se aas paas ki jild sooj kar dard karti hai.',
      'Tasalli ki baat yeh hai ke NHS ke mutabiq yeh infection sangeen nahi hota. Mushkil sirf yeh hai ke is ke theek hone mein bohat waqt lagta hai.'] },
    { h: 'Yeh hota kyun hai?', p: [
      'Fungus ko garmi aur nami pasand hai. NHS ke mutabiq jab pair musalsal garam aur geele rahein to infection ka khatra barh jata hai, jaise der tak band joote pehanne aur pairon mein pasina aane se.',
      'Hamare yahan is ka matlab hai: garmi mein poora din band joote, geeli jurabein, wuzu ya nahane ke baad ungliyon ke beech pani reh jana, aur ghar mein sab ka ek hi tauliya ya nail cutter. Pair ki ungliyon ke beech ki fungal kharish (athlete\'s foot) ka waqt par khayal na rakha jaye to woh bhi nakhun tak phail sakti hai.'] },
    { h: 'Har kharab nakhun fungus nahi hota', p: [
      'American Academy of Dermatology (AAD) ke mutabiq nakhun ki kuch doosri halatein, jaise nakhun ka psoriasis ya nakhun ki chot, dekhne mein bilkul fungus jaisi lagti hain. Isi liye doctor zaroorat parne par nakhun ka chhota sa namoona le kar test karwata hai.',
      'Is ka faida yeh hai ke mahinon tak ghalat cheez ki dawa lagane se bach jate hain. Agar nakhun ka rang ya shakal badal rahi hai aur aap ko yaqeen nahi, to pehle tashkhees karwana behtar hai.'] },
    { h: 'Dawa mein itna waqt kyun lagta hai?', p: [
      'NHS ke mutabiq pharmacist nakhun par brush se lagane wali antifungal dawa tajweez kar sakta hai. Yeh qisam ke hisaab se roz ya hafte mein lagayi jati hai, aur 6 se 12 mahine tak istemal karni parti hai. Farq nazar aane mein kai mahine lag sakte hain. Yeh dawa 18 saal se kam umar, hamla ya doodh pilane wali khawateen ke liye munasib na ho, yeh bhi mumkin hai, is liye pooch kar lein.',
      'Wajah seedhi hai: AAD ke mutabiq nakhun aahista barhte hain, is liye nataij mein waqt lagta hai. NHS ke mutabiq infection tab theek samjha jata hai jab nakhun ki jar se sehatmand naya nakhun ugta nazar aaye. Beech mein dawa chhor dena sab se aam ghalti hai.',
      'Agar pharmacy ki dawa kaam na kare to doctor khane wali antifungal goliyan likh sakta hai, jo NHS ke mutabiq 6 mahine tak leni par sakti hain. In se pehle aur dauran jigar ka blood test karwaya ja sakta hai, aur in ke side effects mein sar dard, kharish wale daane, pait dard, matli aur dast shamil hain. Jigar ya gurde ki bimari mein yeh goliyan nahi di jatin. Bohat kharab nakhun kabhi kabhi jagah sun kar ke nikalna bhi parta hai.'] },
    { h: 'Gharelu totkon ka sach', p: [
      'Sirka, lehsan, tea tree oil ya toothpaste lagane ke mashware aam hain, magar NHS aur AAD ki in hidayat mein in mein se kisi ka zikr ilaj ke taur par nahi milta. Is liye in se pakke nataij ki umeed na rakhein, aur jild par jalan ho to foran band kar dein.',
      'Jo cheez ghar par waqai kaam ki hai, woh safai aur khushki ki aadatein hain. Yeh dawa ka asar barhati hain aur infection ko doosre nakhunon aur ghar walon tak phailne se rokti hain.'] },
    { h: 'Bachao ki aadatein', p: [
      'NHS ki fehrist ke mutabiq: pair saaf aur khushk rakhein, roz saaf jurabein pehnein, nakhun chhote rakhein, aur ungliyon ke beech ki fungal kharish ka jald khayal karein taake woh nakhun tak na pohanche. Joote aise hon jo pair mein theek aayein, aage se tang ya oonchi heel wale na hon. Purane joote phenk dein.',
      'Jo kaam nahi karne: aise joote na pehnein jin mein pair garam aur pasine se geele rahein, tauliya kisi ke saath share na karein, doosron ke joote na pehnein, aur nail cutter ya qainchi alag rakhein. Gym ya swimming pool ke ghusalkhane mein chappal pehan kar jayein.'] },
    { h: 'Doctor se kab milein?', p: [
      'NHS ke mutabiq doctor ko dikhayein agar infection shadeed hai aur pharmacy ki dawa se farq nahi para, ya infection doosre nakhunon tak phail gaya hai.',
      'Do qisam ke log bilkul intezar na karein: sugar ke mareez, kyunke un mein pair ke masail zyada sangeen ho sakte hain, aur woh log jin ki mudafiat kamzor hai, jaise chemotherapy ya transplant ke mareez. Nakhun ke gird ki jild sooj jaye ya dard kare to bhi dikha dein.'] }
  ],
  refs: [NHS_NAILFUNGUS, AAD_NAILFUNGUS]
},
{
  slug: 'kiya-aap-jante-hain-energy-drink-pine-se-aap-ko-kia-hosakta-hai',
  title: 'Energy Drink Peene Se Kya Hota Hai: Caffeine, Cheeni Aur Bachon Ke Liye Khatre',
  category: 'Nutrition & Desi Recipes',
  summary: 'Energy drink mein asal cheez caffeine aur cheeni hai. NCCIH (NIH) aur FDA ke mutabiq is mein kitni caffeine hoti hai, dil aur neend par kya asar parta hai, bachon ke liye yeh kyun mana hai aur thakan ke behtar hal.',
  tags: ['Energy Drink', 'Caffeine', 'Bachon Ki Sehat', 'Nutrition in Urdu', 'Aapa.PK'],
  evidence: 'NCCIH (NIH), FDA',
  takeaways: [
    'NCCIH ke mutabiq 16 ounce (taqreeban aadha litre) ki energy drink mein 70 se 240 mg caffeine hoti hai, jab ke coffee ke ek cup mein taqreeban 100 mg.',
    'Isi size ki ek drink mein 54 se 62 gram cheeni ho sakti hai, jo poore din ki had se zyada hai.',
    'FDA ke mutabiq zyada tar baalighon ke liye din mein 400 mg tak caffeine aam tor par nuqsan se nahi jori jati, magar har shakhs ki bardasht alag hai.',
    'Bachon aur teenagers ke liye maahireen energy drinks se mana karte hain.'
  ],
  sections: [
    { h: 'Energy drink mein hota kya hai?', p: [
      'Imtihan ki raat ho, lamba safar ho ya gym se pehle, bohat se naujawan energy drink ka can khol lete hain. Naam se lagta hai ke is mein koi khaas taqat hai, magar asal kaam do cheezen karti hain: caffeine aur cheeni.',
      'America ke idaare NCCIH (NIH) ke mutabiq caffeine in drinks ka bunyadi juz hai. Is ke ilawa in mein guarana, taurine, ginseng aur B vitamins jaisi cheezen bhi ho sakti hain. Guarana khud caffeine ka zariya hai, is liye is ke hone se drink ki kul caffeine aur barh jati hai.'] },
    { h: 'Caffeine ka hisaab', p: [
      'NCCIH ke mutabiq 16 ounce (taqreeban aadha litre) ki energy drink mein 70 se 240 mg caffeine hoti hai. Muqable ke liye: cola ke 12 ounce ke can mein taqreeban 35 mg, aur coffee ke 8 ounce ke cup mein taqreeban 100 mg hoti hai.',
      'FDA ke mutabiq zyada tar baalighon ke liye din mein 400 mg tak caffeine aam tor par manfi asraat se nahi jori jati. Magar FDA yeh bhi kehta hai ke har shakhs ki hassasiyat alag hoti hai, aur kuch bimariyan aur dawaen caffeine ka asar barha deti hain.',
      'Masla yeh hai ke hum sirf energy drink nahi peete. Subah ki chai, dopahar ki chai, shaam ki coffee aur cola, sab ki caffeine jama hoti hai. NCCIH ke mutabiq energy drinks mein caffeine ki miqdar bohat mukhtalif hoti hai aur label se hamesha asaani se pata nahi chalti. Is liye can par likhi miqdar zaroor parhein.'] },
    { h: 'Cheeni: chhupa hua bojh', p: [
      'NCCIH ke mutabiq 16 ounce ki ek energy drink mein 54 se 62 gram added sugar ho sakti hai, jo poore din ke liye tajweez ki gayi ziyada se ziyada miqdar se bhi zyada hai.',
      'Yani jo shakhs wazan kam karna chahta hai ya jise sugar ka khatra hai, us ke liye roz ka ek can khamoshi se bohat sari faltu cheeni jism mein daal deta hai. Thori der ki chusti ke baad thakan wapas aa jati hai aur haath doosre can ki taraf barhta hai.'] },
    { h: 'Dil, neend aur ghabrahat par asar', p: [
      'NCCIH ke mutabiq caffeine ki bari miqdar dil aur khoon ki naliyon ke sangeen masail paida kar sakti hai, jaise dil ki dharkan ka be-tarteeb hona, dharkan tez hona aur blood pressure barhna. Caffeine ka talluq ghabrahat, neend ke masail, hazme ki kharabi aur pani ki kami se bhi ho sakta hai.',
      'Yeh sirf kitabi baat nahi. NCCIH ke mutabiq America mein 2007 se 2011 ke darmiyan energy drinks se juri emergency visits dugni ho gayin.',
      'Faiday ki baat karein to NCCIH ke mutabiq kuch tehqeeq mein energy drinks se jismani bardasht behtar hui aur chaukasi barhi, magar pathon ki taqat par asar ka saboot kam hai, aur in se haathon ki sabit-qadmi kam bhi ho sakti hai.'] },
    { h: 'Bachon aur teenagers ke liye kyun mana hai?', p: [
      'FDA ke mutabiq maahireen, jin mein American Academy of Pediatrics shamil hai, bachon aur teenagers ke liye energy drinks se mana karte hain, kyunke in mein cheeni aur caffeine dono zyada hoti hain.',
      'FDA ke mutabiq bachon aur teenagers mein zyada caffeine se dil ki dharkan tez hona, dharkan ka mehsoos hona, high blood pressure, ghabrahat, neend ke masail, hazme ki kharabi aur pani ki kami ho sakti hai. NCCIH ke mutabiq caffeine bachon ke abhi barhte hue dil aur aasabi nizam ko nuqsan pohancha sakti hai, aur zyada energy drinks teenagers ki neend ka nizam bigar sakti hain.',
      'Is liye school ke tiffin, tuition ya cricket match ke liye bachon ko energy drink dena munasib nahi. Un ke liye pani aur doodh behtar hain.'] },
    { h: 'Thakan ka behtar hal', p: [
      'Aksar thakan ki asal wajah neend ki kami, pani kam peena ya khana chhor dena hoti hai, aur energy drink in mein se kisi ko theek nahi karti. Raat ki poori neend, din bhar pani, aur waqt par saada khana, jaise anda, daal, dahi ya phal, zyada der tak saath dete hain.',
      'Agar caffeine leni hi hai to chai ya coffee ka ek cup kaafi hai, jis mein cheeni aap ke apne haath mein hoti hai. Sham ke baad caffeine se bachein taake neend kharab na ho.'] },
    { h: 'Doctor se kab milein?', p: [
      'Energy drink ya zyada caffeine ke baad agar dil bohat tez ya be-tarteeb dharke, seene mein dard ho, saans phoole ya behoshi jaisa mehsoos ho to foran emergency jayein.',
      'FDA ke mutabiq hamla khawateen, hamal ki koshish karne wali ya doodh pilane wali khawateen, aur woh log jinhein koi bimari hai ya jo dawaen lete hain, caffeine ki had ke baare mein apne doctor se mashwara karein. Agar roz ki thakan hafton se chal rahi hai to is ki wajah, jaise khoon ki kami ya thyroid, check karwana energy drink se behtar hal hai.'] }
  ],
  refs: [NCCIH_ENERGY, FDA_CAFFEINE]
}
];
