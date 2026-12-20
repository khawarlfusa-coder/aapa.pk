const HSPH_A = ['Harvard T.H. Chan School of Public Health: Vitamin A', 'https://nutritionsource.hsph.harvard.edu/vitamin-a/'];
const NHS_A = ['NHS: Vitamin A', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-a/'];
const PM_COOK = ['PubMed: Ghavami et al. 2012, food preparation and carotenoid bioavailability from carrots', 'https://pubmed.ncbi.nlm.nih.gov/21923982/'];
const PM_CONV = ['PubMed: Tang 2010, bioconversion of provitamin A carotenoids to vitamin A', 'https://pubmed.ncbi.nlm.nih.gov/20200262/'];
const PM_SKIN = ['PubMed: Priyadarshani 2018, insights of hypercarotenaemia', 'https://pubmed.ncbi.nlm.nih.gov/29460797/'];
const PM_HEART = ['PubMed: Zurbau et al. 2020, fruit and vegetable sources and cardiovascular outcomes', 'https://pubmed.ncbi.nlm.nih.gov/33000670/'];
const AAP = ['HealthyChildren.org (AAP): Pacifiers & Thumb Sucking', 'https://www.healthychildren.org/English/ages-stages/baby/crying-colic/Pages/Pacifiers-and-Thumb-Sucking.aspx'];
const ADA = ['MouthHealthy (American Dental Association): Thumbsucking', 'https://www.mouthhealthy.org/all-topics-a-z/thumbsucking'];
const AAPD = ['American Academy of Pediatric Dentistry: Parent FAQ', 'https://www.aapd.org/resources/parent/faq/'];

module.exports = [
{
  slug: 'gajar-ke-faiday-sardiyon-mein-aankhein-vitamin-a-kacchi-ya-paki-aur-halwa',
  title: 'Gajar Ke Faiday: Aankhon Ka Sach, Kacchi Ya Paki, Aur Gajar Ka Halwa Kitna Theek Hai',
  category: 'Nutrition & Desi Recipes',
  summary: 'Sardiyon ki laal aur narangi gajar sehat ke liye achi hai, magar kya is se ainak utar sakti hai? Jaaniye vitamin A, pakane ka tareeqa, peeli jild aur halway ke baare mein sach.',
  tags: ['Gajar', 'Vitamin A', 'Aankhon Ki Sehat', 'Sardiyon Ki Khuraak', 'Aapa.PK'],
  evidence: 'NHS (UK), Harvard Nutrition Source, PubMed reviews aur studies',
  takeaways: [
    'Narangi gajar mein beta-carotene hota hai jise jism vitamin A mein badal sakta hai. Vitamin A aankhon, quwwat-e-mudafiat aur jild ke liye zaroori hai.',
    'Gajar aankhon ki sehat mein madad karti hai, lekin ainak ka number khatam nahi karti.',
    'Aik choti study mein tel mein halka bhooni hui gajar se beta-carotene kacchi gajar ke muqable mein kaafi behtar jazb hua.',
    'Gajar ka halwa mazay ki cheez hai, magar is mein cheeni, doodh aur ghee bohat hota hai, is liye miqdar ka khayal rakhein.'
  ],
  sections: [
    { h: 'Sardiyan aayin, gajar aayi', p: [
      'December aate hi rehriyon par laal aur narangi gajar ke dher lag jate hain. Koi salad mein kaatta hai, koi gajar matar banata hai, aur ghar mein halway ki khushboo to aani hi hai. Ammi aur nani aksar kehti hain: gajar khao, aankhein tez hongi, ainak utar jayegi.',
      'Is baat mein kuch sach hai aur kuch mubaligha. Aaiye dono ko alag karte hain.'] },
    { h: 'Gajar mein khaas cheez kya hai', p: [
      'Narangi gajar ka rang beta-carotene ki wajah se hota hai. Yeh aik aisa pigment hai jise jism zaroorat ke mutabiq vitamin A mein badal leta hai. NHS ke mutabiq vitamin A quwwat-e-mudafiat ko sahi kaam karne, kam roshni mein dekhne, aur jild ki sehat ke liye zaroori hai.',
      'NHS bataata hai ke 19 se 64 saal ke mardon ko rozana taqreeban 700 microgram aur khawateen ko 600 microgram vitamin A chahiye hota hai. Har mulk ke idaray ke numbers thore mukhtalif hote hain, magar asal baat yeh hai ke rang birangi sabziyan aur phal, doodh, dahi aur anda shamil hon to aam taur par khuraak se hi zaroorat poori ho sakti hai.',
      'Yaad rakhein ke har jism beta-carotene ko barabar tareeqay se vitamin A mein nahi badalta. Tehqeeq ke mutabiq logon ke darmiyan is mein kaafi farq hota hai, is liye sirf gajar par bharosa na karein.'] },
    { h: 'Kya gajar se ainak utar jati hai', p: [
      'Seedha jawab: nahi. Harvard Nutrition Source isay aadha sach kehta hai. Vitamin A aankh ko kam roshni ke saath adjust karne mein madad deta hai, aur is ki kami ho to raat ko dekhne mein mushkil ho sakti hai. Lekin agar door ya qareeb ki nazar kamzor hai, to woh aankh ki banawat ka masla hai jo gajar se theek nahi hota.',
      'Agar bachay ko board nazar nahi aata ya woh TV ke bilkul paas baithta hai, to gajar ka juice pilane ke saath aankhon ka test zaroor karwayein.'] },
    { h: 'Kacchi ya paki, kaun si behtar', p: [
      'Dono theek hain. Kacchi gajar chabane mein mazay ki hai aur fibre deti hai. Lekin beta-carotene chiknai ke saath behtar jazb hota hai. Aik choti si study mein stir-fry ki hui gajar se beta-carotene kacchi gajar ke muqable mein kaafi zyada jazb hua.',
      'Is ka matlab yeh nahi ke sabzi ko tel mein dubo dein. Gajar matar, gajar methi, ya thore se tel mein halki bhooni hui sabzi kaafi hai. Salad khate waqt saath khana bhi ho to thori chiknai mil hi jati hai.'] },
    { h: 'Dil ki sehat aur wazan', p: [
      'Bohat si observational studies ko jama karne wale aik bare tajziye mein phal aur sabziyan zyada khane walon mein dil ki bimari ka khatra kam dekha gaya, aur sabziyon mein gajar bhi un mein shamil thi jin ka taalluq behtar natayij se tha. Lekin us tehqeeq mein saboot ka darja bohat kamzor se darmiyana tak tha, is liye gajar ko dil ki dawa na samjhein.',
      'Wazan sambhalne walon ke liye sabut gajar aik achi snack hai, biscuit ya namko ki jagah kaat kar rakh lein. Juice banane se fibre ka bara hissa nikal jata hai, is liye sabut gajar juice se behtar hai.'] },
    { h: 'Haath peelay par jayein to', p: [
      'Lambe arsay tak bohat zyada carotene wali cheezein ya beta-carotene supplements lene se hatheliyon aur pair ke talwon ka rang peela ya narangi ho sakta hai. Isay carotenaemia kehte hain. Thyroid ki kami ya sugar wale logon mein yeh aam khuraak se bhi ho sakta hai.',
      'Agar aankhon ka safed hissa bhi peela ho jaye to yeh gajar wali baat nahi, yarqan ho sakta hai, foran doctor ko dikhayein.'] },
    { h: 'Gajar ka halwa aur sugar', p: [
      'Halway mein gajar zaroor hai, magar cheeni, khoya, doodh aur ghee bhi hai. Is liye isay sabzi nahi, meetha samjhein. Choti katori, kam cheeni, aur roz roz ke bajaye kabhi kabhi.',
      'Sugar ke mareez kacchi ya sabzi wali gajar munasib miqdar mein le sakte hain, lekin juice aur halway se ehtiyat karein aur apne doctor ya dietitian se miqdar pooch lein.'] },
    { h: 'Doctor se kab milein', p: [
      'Doctor se milein agar raat ko dekhne mein mushkil ho, nazar dhundli hone lage, aankhein bohat khushk rahein, jild ya aankhon ka peelapan samajh na aaye, ya bachay ka wazan aur qad barh na raha ho. Vitamin A ki goliyan ya capsule khud se na lein, kyunke zyada vitamin A nuqsan de sakta hai, khaas taur par hamal mein.'] }
  ],
  refs: [NHS_A, HSPH_A, PM_COOK, PM_CONV, PM_SKIN, PM_HEART]
},
{
  slug: 'bachon-ka-angootha-choosna-kab-fikar-karein-daant-aur-aadat-chhurane-ke-tareeqay',
  title: 'Bachon Ka Angootha Choosna: Kab Fikar Karein Aur Aadat Pyar Se Kaise Churayein',
  category: 'Health & Disease Prevention',
  summary: 'Bacha angootha choosta hai to kya daant kharab honge? Jaaniye kis umar tak yeh aam baat hai, kab dentist ko dikhana chahiye aur bina daant dapat ke aadat kaise churayi jaye.',
  tags: ['Angootha Choosna', 'Bachon Ke Daant', 'Parenting', 'Bachon Ki Sehat', 'Aapa.PK'],
  evidence: 'American Academy of Pediatrics, American Dental Association, American Academy of Pediatric Dentistry',
  takeaways: [
    'Choti umar mein angootha ya ungli choosna qudrati amal hai, is se bacha khud ko tasalli deta hai.',
    'Zyada tar bachay 2 se 4 saal ke darmiyan khud hi chhor dete hain.',
    'Pakke daant aane ke baad bhi aadat jari rahe to daanton ki seedh aur munh ki banawat mutasir ho sakti hai.',
    'Daant, mazaaq aur saza se aadat aksar aur pakki hoti hai. Tareef, masroofiyat aur sabr behtar kaam karte hain.'
  ],
  sections: [
    { h: 'Munh se angootha nikalo wali jang', p: [
      'Bacha so raha hai to angootha munh mein, TV dekh raha hai to angootha munh mein. Dadi kehti hain mirchain laga do, khala kehti hain daant bahar nikal aayenge, aur ammi har paanch minute baad haath kheench deti hain. Nateeja? Bacha chup kar choosne lagta hai.',
      'Sab se pehle yeh samajh lein ke chhotay bachay ke liye choosna fitri cheez hai. American Academy of Pediatrics ke mutabiq sucking se kuch bachon ko sukoon milta hai. Neend, thakan, boriyat ya ghabrahat mein yeh zyada nazar aati hai.'] },
    { h: 'Kis umar tak aam baat hai', p: [
      'American Dental Association ke mutabiq bachay aam taur par 2 se 4 saal ke darmiyan, ya samnay ke pakke daant aane ke waqt tak, yeh aadat chhor dete hain. American Academy of Pediatric Dentistry kehti hai ke yeh aadat tab masla banti hai jab bohat lambe arsay tak chale, aur agar 3 saal ke baad bhi angootha choosna jari ho to dentist munh mein lagane wala aala tajweez kar sakta hai.',
      'Is liye 1 ya 2 saal ke bachay par sakhti ki zaroorat nahi. Nazar rakhein, fikar na karein.'] },
    { h: 'Daanton par kya asar ho sakta hai', p: [
      'Agar bacha zor se aur der tak choosta rahe to oopar ke daant bahar ko aa sakte hain, daanton ki seedh badal sakti hai aur taloo ki shakal par asar par sakta hai. Jo bacha sirf angootha munh mein halka sa rakhta hai, us mein masle ka imkan kam hota hai.',
      'Achi khabar yeh hai ke AAP ke mutabiq agar pakke samnay wale daant aane se pehle aadat chhoot jaye to daanton ke band hone ka tareeqa aksar khud theek ho jata hai. Agar na ho aur oopar ke daant bahar nikle rahein to braces jaise ilaj ki zaroorat par sakti hai.'] },
    { h: 'Aadat churane ke narm tareeqay', p: [
      'Pehla qadam hai nazar andaz karna. Har baar tokne se bachay ko tawajjo milti hai aur zid bhi.',
      'Jab bacha angootha na chooste hue khel raha ho to tareef karein. Deewar par chhota sa chart bana lein aur har achay din par aik sitara lagayein. Hafte ke aakhir mein pasand ki kahani ya park ka chakkar inaam ho sakta hai.',
      'Agar boriyat mein choosta hai to haath masroof karein: rang bharna, matti se khelna, roti ka peera banana, blocks. Agar ghabrahat mein choosta hai to wajah dhoondein, jaise naya school, naya bhai ya behan, ya ghar mein tanao, aur usay gale laga kar tasalli dein.'] },
    { h: 'Raat ko aur baray bachay', p: [
      '4 saal ya us se baray bachay ko faisla mein shamil karein. Us se poochein ke woh kaun sa tareeqa aazmana chahta hai. Dentist bhi bachay ko pyar se samjha sakta hai ke daanton par kya asar hota hai.',
      'ADA ke mutabiq agar doosray tareeqay kaam na karein to raat ko angoothe par patti ya haath par moza yaad dahani ke liye istemal kiya ja sakta hai. Karwi dawa ya munh ka aala sirf dentist ya bachon ke doctor ke mashware se lein. Mirch, achaar ka masala ya koi ghair zaroori cheez angoothe par na lagayein, woh aankh mein ja sakti hai aur bachay ko takleef deti hai.',
      'Agar koi bhi tareeqa bachay ko dara de ya pareshan kare to foran rok dein. AAP ke mutabiq zyada dabao faide se zyada nuqsan kar sakta hai.'] },
    { h: 'Doctor se kab milein', p: [
      'Dentist ya bachon ke doctor se milein agar 4 saal ke baad bhi aadat zor se jari ho, pakke daant aane lage hon, daant ya taloo ki shakal badalti dikhe, angoothe par zakham, sujan ya infection ho, bolne mein farq mehsoos ho, ya aadat ke saath bacha bohat ghabraya hua aur pareshan rehta ho. 3 saal ke baad routine dental check up mein is ka zikr zaroor karein.'] }
  ],
  refs: [AAP, ADA, AAPD]
}
];
