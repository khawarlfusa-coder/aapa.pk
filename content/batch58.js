const NHS_HH = ['NHS: Excessive sweating (hyperhidrosis)', 'https://www.nhs.uk/conditions/excessive-sweating-hyperhidrosis/'];
const AAD_CAUSE = ['American Academy of Dermatology: Hyperhidrosis, causes', 'https://www.aad.org/public/diseases/a-z/hyperhidrosis-causes'];
const AAD_TREAT = ['American Academy of Dermatology: Hyperhidrosis, treatment', 'https://www.aad.org/public/diseases/a-z/hyperhidrosis-treatment'];
const NHS_NS = ['NHS: Night sweats', 'https://www.nhs.uk/conditions/night-sweats/'];
const PM_SESAME = ['PubMed: Cardoso et al. 2018, sesame intake, lipid profile and blood pressure (systematic review)', 'https://pubmed.ncbi.nlm.nih.gov/26853814/'];
const USDA_SESAME = ['USDA FoodData Central: Seeds, sesame seeds, whole, dried', 'https://fdc.nal.usda.gov/food-details/170150/nutrients'];
const NHS_FA = ['NHS: Food allergy', 'https://www.nhs.uk/conditions/food-allergy/'];
const NHS_CA = ['NHS: Calcium', 'https://www.nhs.uk/conditions/vitamins-and-minerals/calcium/'];

module.exports = [
{
  slug: 'zyada-paseena-aana-hyperhidrosis-wajohat-aur-kya-karein',
  title: 'Zyada Paseena Aana: Wajohat, Aasan Tareeqay Aur Doctor Ko Kab Dikhayein',
  category: 'Health & Disease Prevention',
  summary: 'Haath, pair ya baghlon se bohat zyada paseena aata hai? Jaaniye hyperhidrosis kya hai, kapdon aur aadaton mein kya badalna madadgar hai, aur kab doctor se milna chahiye.',
  tags: ['Zyada Paseena', 'Hyperhidrosis', 'Jild Ki Sehat', 'Rozmarra Sehat', 'Aapa.PK'],
  evidence: 'NHS (UK), American Academy of Dermatology',
  takeaways: [
    'Garmi ya warzish mein paseena aana normal hai. Masla tab hota hai jab jism ko thanda karne ki zaroorat na ho phir bhi bohat paseena aaye.',
    'Zyada tar logon mein zyada paseena kisi bimari ki wajah se nahi hota. Isay primary hyperhidrosis kehte hain aur aksar sirf aik do hissay (haath, pair, baghal, sar) mutasir hote hain.',
    'Dhili aur absorb karne wali kapron, roz mozay badalna aur pharmacist se tez antiperspirant lena pehle qadam hain.',
    'Raat ko kapray bheeg jayein, wazan bila wajah kam ho ya bukhar saath ho to doctor ko zaroor dikhayein.'
  ],
  sections: [
    { h: 'Haath milana bhi mushkil', p: [
      'Kisi ko salam karte waqt haath geela, mobile ki screen par paseena, baghlon par gol nishan aur jooton mein badboo. Bohat se log yeh sab chup chap bardasht karte hain kyun ke is baare mein baat karna sharminda karta hai. Hamare yahan garmiyon mein to sab ko paseena aata hai, lekin kuch logon ke liye sardi mein bhi yeh masla chalta rehta hai.',
      'NHS ke mutabiq zyada paseena aam hai aur poore jism ya kuch hissoon par ho sakta hai. Kabhi kabhi umar ke saath behtar bhi ho jata hai. Yani aap akelay nahi hain, aur is ke liye madad mojood hai.'] },
    { h: 'Kitna paseena zyada hai', p: [
      'Garmi mein ya doudne ke baad paseena aana jism ka thanda hone ka qudrati tareeqa hai. NHS kehta hai ke aap tab zyada paseena kar rahe ho sakte hain jab jism ko thanda karne ki zaroorat na ho phir bhi paseena aaye. Yeh bina kisi wajah ke bhi ho sakta hai, kisi doosri bimari ki wajah se bhi, ya kisi dawa ke asar se bhi.',
      'American Academy of Dermatology ke mutabiq primary hyperhidrosis ki pehchan mein yeh baatein dekhi jati hain: paseena 6 mahine se zyada rahe, hafte mein aik se zyada baar aaye, 24 saal ya us se kam umar mein shuru ho, khandan mein kisi ko ho, sirf aik do hissoon mein ho, rozmarra kaam mein rukawat dale aur neend ke dauran na aaye. In mein se do ya zyada baatein milen to doctor primary type ka andaza lagata hai.'] },
    { h: 'Wajohat: do qisam', p: [
      'AAD ke mutabiq zyada tar log primary hyperhidrosis mein hote hain. Aam taur par yeh log sehatmand hote hain. Maana jata hai ke paseena bhejne wali nason ke ishaaray zyada tez ho jate hain, jis se paseena zaroorat se zyada aata hai.',
      'Doosri qisam secondary hyperhidrosis hai, jis ki wajah koi dawa ya koi aur medical masla hota hai. AAD ki list mein kuch antibiotics, antivirals, insulin aur antidepressants shamil hain, magar har dawa ya har class se yeh nahi hota. Medical halaton mein diabetes, Parkinson ki bimari, rheumatoid arthritis, dil ki kamzori, stroke aur menopause ka zikr hai.',
      'Isi liye agar paseena achanak shuru hua ho, ya poore jism par ho, ya kisi dawa ke baad barha ho, to is ko mazaaq mein na taalen. Koi bhi dawa khud se band na karein, pehle usay likhne wale doctor se baat karein.'] },
    { h: 'Rozmarra mein kya badlein', p: [
      'NHS ke mashwaray seedhe hain. Dhile kapray pehnein taake paseena kam nazar aaye. Mozay aise lein jo nami jazb karein aur ho sakay to din mein kam az kam do baar badal lein. Chamray ke joote pehnein aur roz aik hi joota na pehnein.',
      'Tang kapray aur nylon jaise synthetic kapray na pehnein. Band boot ya sports shoes jin mein pair zyada paseena karte hain unse parhez karein. NHS yeh bhi kehta hai ke sharab aur masaledar khana paseena badha sakte hain, is liye agar aap ko lagta hai ke kisi cheez ke baad paseena barhta hai to us ka khayal rakhein.',
      'Hamare yahan cotton ka shalwar kameez is liye bhi acha rehta hai. Jism ke saath chipakne wala polyester wala kapra garmi aur paseena dono ko barha deta hai.'] },
    { h: 'Pharmacist aur dermatologist kya dete hain', p: [
      'NHS ke mutabiq pharmacist se bina nuskhe ke tez antiperspirant (deodorant se alag cheez), baghal ki shield jo kapron ko bachati hai, pair ka powder aur narm jild ke liye sabun ka badal mil sakta hai.',
      'AAD ke mutabiq ilaaj aksar jild par lagane wali cheez se shuru hota hai. Antiperspirant paseena bhejne wali ghilti ko waqti taur par band karta hai. Bina nuskhe wali choti dawai sirf halke masle mein kaam karti hai, bohat se marizon ko nuskhe wala antiperspirant chahiye hota hai. Isay raat ko sotay waqt khushk jild par lagaya jata hai taake jild kam jale.',
      'Aam khayal hai ke aluminum wale antiperspirant se Alzheimer ya chaati ka cancer hota hai. AAD likhta hai ke tehqeeq se yeh baat sabit nahi hui, aur American Cancer Society ke mutabiq bhi aluminum wale antiperspirant aur breast cancer ke darmiyan wazeh talluq nahi mila.',
      'Agar yeh sab kaam na kare to dermatologist mazeed options batata hai, jaise paseena kam karne wali goliyan, jild par lagane wali dawa, pani se halka bijli ka karant guzarna (iontophoresis), baghal mein botox ke injection ya sab se akhir mein surgery. Yeh sab doctor ke mashwaray se hi hona chahiye.'] },
    { h: 'Raat ka paseena aur doosri alamaat', p: [
      'NHS ke mutabiq raat ko bohat paseena tab fikar ki baat hai jab kapray aur bistar bheeg jayein halan ke kamra thanda ho. Is ki aam wajohat mein menopause ke garam jhonke, ghabrahat, kuch dawaen, khoon mein sugar ka kam hona aur sharab ya nasha shamil hain, aur kabhi kabhi wajah maloom nahi hoti.',
      'Agar raat ka paseena baar baar aaye, neend se jaga de ya pareshan kare, saath tez bukhar, khansi, dast ya bila wajah wazan ka girna ho, to GP ko dikhana chahiye.'] },
    { h: 'Doctor se kab milein', p: [
      'NHS ke mutabiq doctor se milein agar khud ke kiye gaye tareeqay madad na karein, paseena kam az kam 6 mahine se ho, rozmarra kaam mein rukawat banay, hafte mein kam az kam aik baar ho, raat ko ho, khandan mein kisi ko ho, ya aap kisi doosri bimari ke liye dawa le rahe hon.',
      'Agar achanak paseena shuru hua ho aur saath seene mein dard, saans ki takleef, chakkar ya behoshi ho to intezar na karein, foran emergency mein jayein.'] }
  ],
  refs: [NHS_HH, AAD_CAUSE, AAD_TREAT, NHS_NS]
},
{
  slug: 'til-ke-faiday-sardiyon-mein-gajak-revri-aur-til-ke-ladoo-kitne-theek-hain',
  title: 'Til Ke Faiday: Sardiyon Mein Gajak, Revri Aur Til Ke Ladoo Kitne Theek Hain',
  category: 'Nutrition & Desi Recipes',
  summary: 'Sardiyon mein til ke ladoo aur gajak ghar ghar milte hain. Jaaniye til mein kya hota hai, dil aur blood pressure par tehqeeq kya kehti hai, allergy ka khatra aur miqdar kitni theek hai.',
  tags: ['Til', 'Sesame', 'Sardiyon Ki Khuraak', 'Gajak', 'Aapa.PK'],
  evidence: 'USDA FoodData Central, PubMed systematic review, NHS',
  takeaways: [
    'Til mein chiknai, protein, fibre aur calcium, iron, magnesium jaise minerals hote hain, lekin yeh bohat energy wali cheez hai is liye chamach ke hisaab se khayein.',
    'Chand chhoti clinical studies mein til se blood pressure aur cholesterol mein behtari dekhi gayi, magar studies kam hain aur un mein khami hai, is liye ise dawa ya ilaaj na samjhein.',
    'Til se kuch logon ko sakht allergy ho sakti hai. Khujli, hoton ya zubaan ki sujan ya saans ki takleef par foran doctor.',
    'Gajak aur revri mein cheeni aur gur zyada hota hai. Sehat ke liye saada til sabziyon, salad ya roti par daalna behtar hai.'
  ],
  sections: [
    { h: 'Sardi aur til ka rishta', p: [
      'Jaise hi sardi shuru hoti hai, bazaar mein gajak, revri aur til ke ladoo nazar aane lagte hain. Dadi amma kehti hain ke til sardi mein jism ko garmi dete hain. Is baat ka koi pakka scientific saboot nahi, lekin yeh sach hai ke til ek ghani, taqatwar khuraak hai jis ka asal faida us ki ghiza mein chhupa hai.',
      'Aaiye dekhte hain ke tehqeeq aur ghiza ke ankray kya kehte hain, aur dadi ki baat mein se kya rakhna chahiye aur kya nahi.'] },
    { h: 'Til mein hota kya hai', p: [
      'USDA FoodData Central ke mutabiq 100 gram sukhe, saabut til mein taqreeban 573 calorie, 17.7 gram protein, 11.8 gram fibre aur 49.7 gram chiknai hoti hai. Minerals mein calcium taqreeban 975 mg, iron 14.6 mg, magnesium 351 mg aur zinc 7.75 mg dikhaye gaye hain.',
      'Yeh ankray 100 gram ke hain, jo aik din mein koi nahi khata. Aik chamach til taqreeban is ka bohat chhota hissa hota hai, is liye faida bhi chhota hi milta hai. Aur calcium ka yeh figure saabut til ka hai jis mein chhilka bhi shamil hota hai. Chhilka utarne ke baad ki cheezon mein mineral kam ho sakte hain.',
      'NHS ke mutabiq 19 se 64 saal ke adult ko rozana 700 mg calcium chahiye aur zyada tar log mutawazin khuraak se yeh hasil kar lete hain. Til ek achi madad hai, magar doodh, dahi aur daal sabzi ki jagah nahi leti.'] },
    { h: 'Dil, blood pressure aur cholesterol', p: [
      'Brazil ke tehqeeqi groups ne 2018 mein aik systematic review chhapa jis mein til aur us se bani cheezon par 7 clinical trials ko dekha gaya. Un mein se paanch trials mein, jin mein high blood pressure ke mareez thay, systolic ya diastolic pressure mein nimaya kami dekhi gayi. Do trials mein, jin mein cholesterol ke masail waale log thay, lipid profile behtar hua.',
      'Lekin review ke mutabiq til par tehqeeq abhi kam hai aur shamil studies mein bias ka khatra zyada tha, tareeqay ki tafseel kam thi. Is liye behtar andaza yeh hai: til ek sehatmand khuraak ka hissa ho sakta hai, lekin blood pressure ya cholesterol ki dawa chhodne ki wajah nahi hai.'] },
    { h: 'Gajak aur revri: sehat ka asli imtehan', p: [
      'Til mein khubiyan hain, lekin gajak aur revri banane mein bohat si cheeni ya gur milaya jata hai. Til kitna bhi acha ho, mithai mithai hi rehti hai. Diabetes, high blood pressure ya wazan ka masla ho to inhein bohat kam aur kabhi kabhar khayein, aur apne doctor ya dietician ki hidayat ke mutabiq.',
      'Saada til ke faide lene ka asaan raasta yeh hai: sabzi, daal ya chat par aik chamach bhoona hua til daal dein, roti ya parathay par laga lein, ya salad par chhirak dein. Is se bina zyada cheeni ke zaiqa bhi barh jata hai.'] },
    { h: 'Til ko kaise khayein', p: [
      'Til halka bhoon kar khushboo dar ho jata hai, lekin jalne na dein warna kadwa ho jata hai. Pisa hua ya halka kuta hua til ghar mein zyada achi tarah chabaya jata hai, saabut dana kabhi kabhi poora nikal jata hai. Yeh ek chhoti si amali baat hai, koi dawa nahi.',
      'Kuch ghar mein til ko saaf, khushk aur band dabbe mein rakhte hain. Tel wali cheez hone ki wajah se purana til ya garmi mein rakha hua til kasaila ho sakta hai, isliye khushbo ya zaiqay mein farq lage to phenk dein.',
      'Bachon ko til dete waqt miqdar kam rakhein aur pehli baar dete hain to dhyan se dekhein ke koi ri-action to nahi hua.'] },
    { h: 'Allergy: nazar andaz na karein', p: [
      'NHS ke mutabiq insan kisi bhi khane se allergic ho sakta hai, aur is mein til ka bhi zikr hai. Kuch bakery ya jaldi bikne wali cheezon ke upar til maujood hote hain, jahan kabhi kabhi log nazar nahi daalte.',
      'Agar til khane ke baad hoton, zubaan ya chehre par sujan, jild par daane ya khujli, ulti, pet dard ya saans lene mein dushwari ho to khana band kar dein aur foran madad lein. Saans ki takleef ya sujan ho to emergency mein jayein. Jin logon ko doosre khane se allergy ho, ya jinhein asthma ya eczema ho, un mein allergy ka imkan thoda zyada hota hai, is liye ehtiyat karein.'] },
    { h: 'Doctor se kab milein', p: [
      'Agar aap high blood pressure ya cholesterol ki dawa le rahe hain to til ko dawa ki jagah na lein, aur khuraak mein badi tabdeeli se pehle doctor se baat karein. Agar til khane ke baad kisi bhi qisam ki allergy ki alamat nazar aaye, ya diabetes mein sugar ka level bar bar barhne laga ho, to bhi apne doctor ko batayein.'] }
  ],
  refs: [USDA_SESAME, PM_SESAME, NHS_CA, NHS_FA]
}
];
