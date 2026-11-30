const NHS_FEVER = ['NHS: High temperature (fever) in children', 'https://www.nhs.uk/conditions/fever-in-children/'];
const AAP_FEVER = ['American Academy of Pediatrics (HealthyChildren.org): Fever, When to Call the Pediatrician', 'https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx'];
const NHS_SEIZURE = ['NHS: Febrile seizures', 'https://www.nhs.uk/conditions/febrile-seizures/'];
const ADA_SENS = ['American Dental Association (MouthHealthy): Sensitive Teeth', 'https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth'];
const CC_SENS = ['Cleveland Clinic: Sensitive Teeth, Causes, Treatment & Prevention', 'https://my.clevelandclinic.org/health/symptoms/10954-teeth-sensitivity'];
const NHS_TEETH = ['NHS: How to keep your teeth clean', 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/'];
const NIDCR_DECAY = ['NIDCR (NIH): Tooth Decay', 'https://www.nidcr.nih.gov/health-info/tooth-decay'];
module.exports = [
{
  slug: 'bachon-mein-bukhar-fever-kab-fikar-karein-aur-ghar-par-kya-karein',
  title: 'Bachon Mein Bukhar: Ghar Par Kya Karein, Kya Na Karein Aur Kab Fikar Karni Chahiye',
  category: 'Health & Disease Prevention',
  summary: 'Bache ka bukhar aksar jism ka infection se larne ka tareeqa hota hai aur chand din mein utar jata hai. Thermometer se kaise check karein, pani aur dawa ke usool kya hain, aur kin nishaniyon par foran doctor ya emergency jana zaroori hai.',
  tags: ['Bachon Mein Bukhar', 'Fever in Children', 'Bachon Ki Sehat', 'Health Tips in Urdu', 'Aapa.PK'],
  evidence: 'NHS (UK), American Academy of Pediatrics',
  takeaways: [
    'NHS ke mutabiq bachon mein 38C ya is se zyada temperature bukhar hai, aur yeh aam tor par 1 se 4 din mein mamool par aa jata hai.',
    '3 mahine se chhote bache ko 38C ya zyada bukhar ho to intezar na karein, foran doctor se rabta karein. 3 se 6 mahine ke bache ke liye NHS ki hadd 39C hai.',
    'Pani aur doodh zyada dein, zyada kapre ya kambal na lapetein. NHS thande pani ki pattiyon ya sponge se bhi mana karta hai, aur 16 saal se chhote bachon ko aspirin nahi deni chahiye.',
    'Gardan ka akarna, dabane se na mitne wale daane, saans mein mushkil, bohat sust hona ya pehli baar jhatka aana emergency ki nishaniyan hain.'
  ],
  sections: [
    { h: 'Raat ke do baje, tapta hua maatha', p: [
      'Bacha din bhar khelta raha, raat ko achanak jism garam, aankhein surkh aur maa ka dil baith jata hai. Ghar mein koi kehta hai thandi pattiyan rakho, koi kehta hai rajai mein lapet do ke paseena aa jaye. Is ghabrahat mein sab se zaroori sawal peeche reh jata hai: kya yeh bukhar khud utar jayega, ya abhi doctor ke paas jana chahiye?',
      'Britain ka idaara NHS kehta hai ke bukhar jism ka infection ke khilaaf ek qudrati aur sehatmand radd-e-amal hai. American Academy of Pediatrics (AAP) bhi yehi kehti hai ke bukhar aam tor par is baat ki nishani hai ke jism bimari se lar raha hai, aur zyada tar yeh be-zarar hota hai. Yaani thermometer ke number se zyada yeh dekhna zaroori hai ke bacha kaisa lag raha hai.'] },
    { h: 'Bukhar kisay kehte hain aur kaise check karein', p: [
      'NHS ke mutabiq bachon mein 38C ya is se zyada temperature bukhar hai (AAP isay 100.4°F likhti hai). Haath laga kar andaza theek nahi hota, is liye ghar mein ek digital thermometer zaroor rakhein.',
      'NHS ka tareeqa: thermometer ko baghal ke bilkul upar wale hisse mein rakhein, bache ka baazu narmi se band kar ke jism ke saath laga dein, aur utni der rakhein jitni thermometer ke parche par likhi ho (kuch thermometer tayyar hone par beep karte hain). Agar bacha abhi naha kar nikla ho ya kambal mein lipta ho to reading thori der ke liye zyada aa sakti hai. Chand minute ruk kar dobara check karein.'] },
    { h: 'Ghar par kya karein', p: [
      'NHS ki "karein" wali fehrist saada hai. Bache ko khoob pani aur mashroobat dein, aur maa ka doodh peene wale bache ko mamool ke mutabiq doodh pilati rahein. Khana zabardasti na dein, jab dil chahe tab dein. Bache ko ghar par rakhein aur baar baar dekhti rahein, raat ko bhi.',
      'Pani ki kami par nazar rakhein. NHS ke mutabiq is ki nishaniyan yeh hain: nappy ka zyada geela na hona, aankhon ka andar dhansna, aur rote waqt aansu na aana. AAP bhi sab se zaroori baat yehi batati hai ke bacha itna peeta rahe ke jism mein pani kam na ho.'] },
    { h: 'Kya na karein: pattiyan, rajai aur aspirin', p: [
      'Yahan NHS ki hidayat hamari kai purani aadaton se takrati hai. NHS kehta hai ke bache ko thanda karne ke liye us ke kapre na utarein aur na geele kapre ya sponge se us ka jism ponchein. Doosri taraf usay zyada kapron ya bhaari bistar mein bhi na lapetein. Yaani mausam ke hisaab se halke aaramdeh kapre, na barf jaisi pattiyan, na teen rajaiyan.',
      'Aspirin ke baare mein NHS ka usool sakht hai: 16 saal se chhote bachon ko aspirin na dein. Ghar mein baron ki jo goli pari ho woh bache ko tor kar dena theek nahi.'] },
    { h: 'Bukhar ki dawa ke usool', p: [
      'NHS ke mutabiq paracetamol ya ibuprofen tab dein jab bacha bechain ya takleef mein ho. Maqsad bache ko aaram dena hai, thermometer ka number girana nahi. Miqdar bache ki umar aur wazan par hoti hai, is liye dabbe par likhi hidayat parhein, aur shak ho to pharmacist ya doctor se poochein.',
      'NHS ki ehtiyatein yaad rakhne wali hain. 2 mahine se chhote bache ko paracetamol na dein. Ibuprofen 3 mahine se chhote ya 5 kg se kam wazan wale bache ko na dein, aur na us bache ko jise chickenpox (laakra kakra) ho ya jis ke jism mein pani ki kami ho. Damay (asthma) wale bache ko ibuprofen sirf tab dein jab doctor ne kaha ho.',
      'Dono dawaein baari baari dena bhi NHS ke mutabiq tabhi theek hai jab doctor ya koi sehat ka mahir aisa kahe.'] },
    { h: 'Bukhar ke saath jhatke (febrile seizure)', p: [
      'Kuch bachon ko tez bukhar ke saath jhatka aa jata hai, jo dekhne mein bohat khaufnaak lagta hai. NHS ke mutabiq yeh aam tor par 6 mahine se 6 saal ki umar ke bachon mein hota hai, aksar 2 se 3 minute rehta hai, aam tor par sangeen nahi hota aur is se bache ko lambe arse ka nuqsan pohanchne ka imkaan kam hai.',
      'Us waqt NHS ke mutabiq yeh karein: waqt note karein ke jhatka kab shuru aur kab khatam hua, bache ke sar ko haath ya kisi naram cheez se bachayein, aur aas paas ki khatarnak cheezen hata dein. Bache ko pakar kar rokne ki koshish na karein, munh mein kuch na dalein, aur thande pani se na ponchein. Jhatka rukne ke baad usay karwat par lita dein.',
      'Pehli baar jhatka aaye, 5 minute se zyada chale, saans mein mushkil ho, ya 24 ghante mein ek se zyada baar aaye to NHS ke mutabiq foran ambulance bulayein. Pakistan mein Rescue 1122 par call karein.'] },
    { h: 'Doctor se kab milein', p: [
      'Sab se chhote bachon mein intezar na karein. NHS aur AAP dono ke mutabiq 3 mahine se chhote bache ko 38C ya is se zyada bukhar ho to foran doctor se rabta karein. NHS 3 se 6 mahine ke bache ke liye yeh hadd 39C batata hai.',
      'Bukhar kitne din chale to dikhana chahiye? AAP ke mutabiq 2 saal se chhote bache mein 24 ghante se zyada, aur 2 saal ya bare bache mein 3 din se zyada. NHS ki hadd 5 din ya zyada hai. Ehtiyat ka taqaza hai ke pehle wali hadd par hi doctor ko dikha dein. AAP yeh bhi kehti hai ke agar bukhar baar baar 40C (104°F) se upar jaye, bacha bukhar utarne ke baad bhi bimar lage, ya haalat bigarti nazar aaye to doctor ko batayein. Bukhar ke saath daane, khana peena chhor dena ya pani ki kami ki nishaniyan hon to bhi der na karein.',
      'Aur yeh nishaniyan emergency hain, NHS ke mutabiq foran hospital pohanchein: gardan ka akar jana, aise daane jo sheeshe ka glass daba kar dekhne par bhi na mitein, roshni se takleef, haath pair ka ghair mamooli thanda hona, rang neela, salaiti ya bohat peela par jana, itni sustee ke bacha mushkil se jaage, musalsal rona ya uljhan, aur saans lene mein mushkil ya bohat tez saans.'] }
  ],
  refs: [NHS_FEVER, AAP_FEVER, NHS_SEIZURE]
},
{
  slug: 'danton-ki-sensitivity-thanda-garam-lagna-wajohat-aur-kya-karein',
  title: 'Danton Mein Thanda Garam Lagna: Sensitivity Ki Wajohat, Kya Karein Aur Kab Dentist Se Milein',
  category: 'Gharelu Totkay & Remedies',
  summary: 'Thanda pani ya garam chai peete hi daant mein tees uthna sensitivity kehlata hai. Yeh kyun hota hai, sakht brush aur khatti cheezon ka kya kirdar hai, sensitivity wala toothpaste kaise istemal karein aur dentist ko kab dikhana zaroori hai.',
  tags: ['Danton Ki Sensitivity', 'Sensitive Teeth', 'Danton Ki Sehat', 'Health Tips in Urdu', 'Aapa.PK'],
  evidence: 'American Dental Association, Cleveland Clinic, NHS (UK), NIDCR (US National Institutes of Health)',
  takeaways: [
    'Sensitivity tab hoti hai jab daant ki upar wali sakht teh ghis jaye ya masoorha peeche hat jaye aur neeche ki naram teh (dentin) khul jaye.',
    'Zor se ya sakht brush se daant ragarna, khatti cheezen, daant peesna aur masoorhon ki bimari is ki aam wajohat hain. Keera laga ya chatka hua daant bhi yehi takleef deta hai.',
    'Naram brush, halka haath, fluoride wala toothpaste aur sensitivity wala toothpaste madad karte hain, magar ADA ke mutabiq asar aane mein kai baar ka istemal lagta hai.',
    'Tez tees ya aisa dard jo jaye hi na, kisi bare masle ki nishani ho sakta hai. Usay bardasht karne ke bajaye dentist ko dikhayein.'
  ],
  sections: [
    { h: 'Ek ghoont thanda pani aur daant mein bijli', p: [
      'Sardiyon ki subah garam chai ka ghoont, ya garmiyon mein fridge ka pani, aur daant mein aisi tees ke aadmi gaal pakar kar reh jaye. Chand second mein dard chala jata hai, is liye hum isay mamooli samajh kar taal dete hain aur us taraf se chabana chhor dete hain.',
      'American Dental Association (ADA) ke mutabiq sensitive daant garam aur thandi cheezon par, aur kabhi kabhi brush ya floss karne par bhi dard dete hain. Cleveland Clinic is fehrist mein meethi aur khatti cheezen bhi shamil karta hai.'] },
    { h: 'Daant ke andar hota kya hai?', p: [
      'ADA ki wazahat asaan hai. Daant ke nazar aane wale hisse par ek sakht teh (enamel) hoti hai, aur masoorhe ke neeche jar par ek doosri hifazati teh. In dono ke neeche dentin hota hai, jo nisbatan kam sakht hai aur jis mein bareek bareek naaliyan hoti hain.',
      'Jab upar ki teh ghis jaye ya masoorha peeche hat kar jar ko nanga kar de, to yeh naaliyan khul jati hain. Phir thandak, garmi, khatti ya chipakne wali cheezen in ke raste daant ke andar ki ragon tak pohanch jati hain. Yehi woh tees hai.'] },
    { h: 'Sensitivity ki aam wajohat', p: [
      'Cleveland Clinic ki fehrist mein kai cheezen hamari roz ki aadatein hain. Bohat zor se ya sakht brush se daant ragarna upar ki teh ko ghisata hai aur masoorhon ko peeche dhakel sakta hai. Khatti cheezen bhi isi fehrist mein hain: Cleveland Clinic citrus phal (jaise limoo aur malta), tamatar, achaar aur chai ka naam leta hai.',
      'Doosri wajohat: masoorhon ki bimari ya masoorhon ka peeche hatna, jar ke qareeb mail (plaque) ka jamna, daant peesne ya bheenchne ki aadat, aur daant safaid karne wali kuch cheezen. Dentist ke paas filling ya safai ke baad bhi thori der ke liye sensitivity ho sakti hai.',
      'Kabhi wajah zyada sangeen hoti hai. ADA ke mutabiq keera lagna, daant ka toot ya chatak jana aur purani ghisi hui filling bhi yehi takleef dete hain. NIDCR likhta hai ke barha hua keera meethi, garam ya thandi cheez par daant mein sensitivity paida kar sakta hai. Is liye har sensitivity ko sirf "kamzor daant" samajh lena theek nahi.'] },
    { h: 'Brush ka tareeqa: zor nahi, tarteeb', p: [
      'Bohat se log samajhte hain ke jitna zor se ragrenge daant utne saaf honge. Haqeeqat is ke ulat hai. Cleveland Clinic naram reshon wala brush aur halke haath se rozana brush aur floss karne ka mashwara deta hai.',
      'NHS ke mutabiq din mein do baar, taqreeban 2 minute fluoride wale toothpaste se brush karein, jin mein se ek baar raat ko sone se bilkul pehle ho. Baron ke toothpaste mein kam az kam 1,350 ppm fluoride hona chahiye, jo dabbe par likha hota hai. Brush ke baad zaid toothpaste thook dein magar foran kulli na karein, kyunke NHS ke mutabiq kulli fluoride ko patla kar deti hai.'] },
    { h: 'Sensitivity wala toothpaste kaise kaam karta hai', p: [
      'ADA ke mutabiq desensitizing toothpaste mein aise ajza hote hain jo daant ki satah se rag tak ehsaas pohanchne ka rasta rokne mein madad karte hain. Sath hi ADA yeh bhi kehta hai ke farq mehsoos hone se pehle aam tor par kai baar ka istemal darkar hota hai. Yaani do din mein asar na dikhe to chhor na dein.',
      'Cleveland Clinic ek chhoti si tarkeeb batata hai: sone se pehle dukhne wali jagah par thora sa yeh toothpaste laga bhi sakte hain. Kaun sa toothpaste aap ke liye behtar hai, yeh dentist ya pharmacist se pooch lein.'] },
    { h: 'Khatti cheezen, achaar aur chai', p: [
      'Cleveland Clinic khatti cheezen jaise citrus phal aur achaar kam karne ka mashwara deta hai. Is ka matlab limoo ya achaar hamesha ke liye chhorna nahi, balke miqdar aur baar baar khane ki aadat par nazar rakhna hai. Kuch mouthwash mein bhi tezabi ajza hote hain. Agar mouthwash ke baad takleef barhti ho to dentist se naram formula poochein.',
      'NIDCR daant ko keere se bachane ke liye meethi aur nishaste wali cheezen aur baar baar ki snacking kam karne ko kehta hai. Chai ke saath har baar biscuit, aur din bhar thora thora meetha, daanton par musalsal hamla hai.',
      'Hamare gharon mein dukhte daant par laung, namak ya sarson ka tel lagana aam hai. Jin idaaron ke hawale is mazmoon mein hain un ki hidayat mein in ka zikr nahi milta, is liye hum in ke baare mein koi daawa nahi karte. Agar in se waqti aaram mile bhi, to asal wajah apni jagah rehti hai.'] },
    { h: 'Dentist kya kar sakta hai', p: [
      'ADA ke mutabiq hal wajah par munhasir hai. Dentist clinic mein fluoride gel laga sakta hai jo upar ki teh ko mazboot karta hai. Cleveland Clinic fluoride varnish, khuli hui jar ko dhakne wali bonding aur dentin sealant ka zikr karta hai. Agar keera ya nuqs ho to ADA ke mutabiq filling, crown ya bonding se usay theek kiya jata hai.',
      'Jab masoorha jar se hat chuka ho to ADA masoorhe ki paiwandkari (gum graft) ka zikr karta hai, aur shadeed aur musalsal sensitivity mein, jab baqi tareeqay kaam na karein, root canal ka. Daant peesne walon ke liye Cleveland Clinic mouth guard batata hai.'] },
    { h: 'Dentist se kab milein', p: [
      'Cleveland Clinic ka mashwara seedha hai: agar thanda, garam ya meetha khane peene par daant dukhte hain to dentist ko dikhayein aur dard ko nazar andaz na karein. Tez tees ya aisa dard jo jaye hi na, kisi zyada sangeen masle ka ishara ho sakta hai.',
      'Ilaaj na karwane ki soorat mein Cleveland Clinic ke mutabiq daant mein infection, keera, masoorhon ki bimari aur barhta hua dard ho sakta hai. NIDCR ke mutabiq daant ke infection se peep ki thaili (abscess), chehre par soojan aur bukhar ho sakta hai. Aisi koi alamat ho to usi din dentist ya doctor ke paas jayein.'] }
  ],
  refs: [ADA_SENS, CC_SENS, NHS_TEETH, NIDCR_DECAY]
}
];
