// Rewrites of old thin 2016 posts (same slugs, so old Facebook links keep working). publish.js rewrites an existing slug in place.
const CC_EARWATER = ['Cleveland Clinic: How To Get Water Out of Your Ear', 'https://health.clevelandclinic.org/how-to-get-water-out-of-your-ear'];
const CC_SWIMMER = ["Cleveland Clinic: Swimmer's Ear (Otitis Externa)", 'https://my.clevelandclinic.org/health/diseases/8381-swimmers-ear-otitis-externa'];
const NHS_EARINF = ['NHS: Ear infections', 'https://www.nhs.uk/conditions/ear-infections/'];
const NHS_SUNBURN = ['NHS: Sunburn', 'https://www.nhs.uk/conditions/sunburn/'];
const AAD_SUNBURN = ['American Academy of Dermatology: How to treat sunburn', 'https://www.aad.org/public/everyday-care/injured-skin/burns/treat-sunburn'];
const NHS_DEHYD = ['NHS: Dehydration', 'https://www.nhs.uk/conditions/dehydration/'];
const CC_DEHYD = ['Cleveland Clinic: Dehydration', 'https://my.clevelandclinic.org/health/diseases/9013-dehydration'];
const NHS_RINGWORM = ['NHS: Ringworm', 'https://www.nhs.uk/conditions/ringworm/'];
const AAD_RINGWORM = ['American Academy of Dermatology: Ringworm diagnosis and treatment', 'https://www.aad.org/public/diseases/a-z/ringworm-treatment'];
const NHS_SWEAT = ['NHS: Excessive sweating (hyperhidrosis)', 'https://www.nhs.uk/conditions/excessive-sweating-hyperhidrosis/'];
const AAD_SWEAT = ['American Academy of Dermatology: Hyperhidrosis self-care', 'https://www.aad.org/public/diseases/a-z/hyperhidrosis-self-care'];
module.exports = [
{
  slug: 'kaan-main-pani-jae-tou-aap-ko-ye-karna-chahiye',
  title: 'Kaan Mein Pani Chala Jaye To Kya Karein: Nikalne Ke Mehfooz Tareeqay',
  category: 'Gharelu Totkay & Remedies',
  summary: 'Nahate ya tairte hue kaan mein pani phans jaye to ghabrane ki zaroorat nahi. Cleveland Clinic aur NHS ke mutabiq pani nikalne ke mehfooz tareeqay, kya na karein, infection ki alamaat aur doctor se kab milein.',
  tags: ['Kaan Mein Pani', 'Kaan Ki Dekhbhal', 'Swimmer Ear', 'Gharelu Totkay', 'Aapa.PK'],
  evidence: 'Cleveland Clinic, NHS',
  takeaways: [
    'Cleveland Clinic ke mutabiq zyada tar suraton mein kaan ka pani ghar par hi nikala ja sakta hai: sar ko ek taraf jhukayein aur kaan ke upar wale hisse ko upar aur peeche ki taraf kheenchein.',
    'Ungli, cotton bud ya koi nokeeli cheez kaan mein na dalein. Is se infection, mail ka jamao, jild ka zakhm ya parde mein suraakh ho sakta hai.',
    'Kaan mein ruka hua pani infection (swimmer\'s ear) ki sab se aam wajah hai, kyunke jaraseem garam aur nam jagah mein palte hain.',
    'Kaan ka dard 3 din mein theek na ho, ya kaan se ratubat aaye, soojan ho ya sunne mein farq aaye to doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Kaan mein pani phansna: aam si baat', p: [
      'Nahate hue sar zara terha hua, ya bachay ne nehar ya pool mein chhalang lagai, aur kaan mein pani chala gaya. Awaz dabi dabi si aati hai, kaan bhaari lagta hai aur andar gudgudi hoti hai. Cleveland Clinic ke mutabiq aksar yeh pani thori der mein khud beh jata hai aur baat khatam ho jati hai.',
      'Masla tab hota hai jab pani kaan ki naali mein tika rahe. Aisi surat mein zyada tar log foran ungli ya cotton bud ki taraf barhte hain, aur yahi sab se bari ghalti hai.'] },
    { h: 'Pehla tareeqa: sar jhukayein, kaan kheenchein', p: [
      'Cleveland Clinic sab se pehle yeh tareeqa batata hai. Sar ko ek taraf jhukayein, is tarah ke mutasir kaan neeche ki taraf ho. Phir kaan ke upar wale hisse ko upar aur peeche ki taraf kheenchein. Kaan ki naali ka bahar wala hissa narm haddi (cartilage) ka hota hai aur thora hil sakta hai, is liye naali khul jati hai aur pani ko rasta mil jata hai.',
      'Pani na nikle to kaan ko halka sa hilayein. Narmi se karein. Agar kaam na bane to agla tareeqa aazmayein, kyunke kaan ko zyada chherna faide ke bajaye nuqsan de sakta hai.'] },
    { h: 'Doosra tareeqa: hair dryer, magar ehtiyaat se', p: [
      'Cleveland Clinic ke mutabiq agla qadam hair dryer hai. Garmi sab se kam rakhein ya band kar dein, aur dryer ko kaan se itna door rakhein ke jild na jale. Is tareeqe mein sabr chahiye.',
      'Isi mazmoon mein kaan mein chand qatre rubbing alcohol ya alcohol wale kaan sukhane ke qatron ka zikr bhi hai, jo pani ko jaldi sukha dete hain. Doosre ajza wale qatre ENT mahir ki ijazat ke baghair istemal na karein. Agar kaan mein dard ho ya ratubat aa rahi ho to khud kuch na dalein aur doctor ko dikhayein.'] },
    { h: 'Yeh kaam bilkul na karein', p: [
      'Cleveland Clinic ke mutabiq kaan mein ungli, cotton bud ya koi bhi nokeeli cheez dal kar kuredna masle ko barhata hai. Is se kaan ka infection, mail ka zyada jamao, parde mein suraakh, aur jild ki kharash ya zakhm ho sakta hai.',
      'NHS bhi yahi kehta hai: mail nikalne ke liye kaan ke andar cotton bud ya ungli na dalein. Hamare gharon mein machis ki teeli ya hairpin ka istemal bhi dekha jata hai. Yeh sab isi fehrist mein aate hain.'] },
    { h: 'Ruka hua pani infection kaise banta hai?', p: [
      'Cleveland Clinic ke mutabiq kaan ki naali ka infection, jise swimmer\'s ear kehte hain, kai wajohat se hota hai, magar naali mein phansa hua pani sab se aam wajah hai. Jaraseem aur fungus garam aur nam jagah mein palte hain, aur ruka hua pani unhein yahi mahaul deta hai.',
      'Yeh aam masla hai: Cleveland Clinic ke mutabiq taqreeban har 10 mein se 1 shakhs ko zindagi mein kabhi na kabhi hota hai, aur bare bachon aur kam umar naujawanon mein zyada dekha jata hai. Kaan ko cotton bud se kuredna bhi khatra barhata hai, kyunke naali par kharash aati hai aur hifazat karne wala mail nikal jata hai.',
      'Alamaat: kaan mein bhaari pan, kharish, dard jo kaan ki lau kheenchne se barhe, kaan se ratubat, dabi hui awaz, aur bahar wale kaan mein surkhi ya soojan.'] },
    { h: 'Agli baar pani se kaise bachein?', p: [
      'Cleveland Clinic ke mutabiq zyada tar baligh logon ke kaan ki naali qudrati tor par neeche ki taraf jhuki hoti hai jo pani ko bahar rakhti hai, is liye aksar kuch karne ki zaroorat nahi parti.',
      'Agar aap ke saath baar baar aisa hota hai to tairte waqt earplug ya swimming cap istemal karein. Garmiyon mein nehar ya tubewell par nahane wale bachon ke liye yeh baat khaas tor par kaam ki hai.'] },
    { h: 'Doctor se kab milein?', p: [
      'NHS ke mutabiq doctor ko dikhayein agar kaan ka dard 3 din mein behtar na ho, ya aap ko ya bache ko baar baar kaan ka infection hota ho.',
      'NHS ke mutabiq foran muaina karwayein agar kaan ke masle ke saath bohat tez bukhar ho, kaan ke gird soojan ho, kaan se ratubat beh rahi ho, sunne mein tabdeeli ya nayi kami aaye, ya chakkar aur ulti ho. Sugar ke mareez aur kamzor mudafiat wale log bhi dair na karein.',
      'Cleveland Clinic ke mutabiq swimmer\'s ear ka ilaaj doctor ke likhe hue kaan ke qatron se hota hai, aur ilaaj ke saath sunne ke masail aam tor par 7 se 10 din mein theek ho jate hain.'] }
  ],
  refs: [CC_EARWATER, CC_SWIMMER, NHS_EARINF]
},
{
  slug: 'sunburn-treatment-in-urdu',
  title: 'Dhoop Se Jali Hui Jild (Sunburn): Fori Kya Karein Aur Kya Na Karein',
  category: 'Beauty & Skin Care',
  summary: 'Tez dhoop mein jild jal jaye to pehle chand ghante sab se ahem hote hain. NHS aur American Academy of Dermatology ke mutabiq thandak ka sahi tareeqa, kaun si cheezein na lagayein, chhalon ka kya karein aur doctor se kab milein.',
  tags: ['Sunburn', 'Dhoop Se Jali Jild', 'Jild Ki Dekhbhal', 'Garmi', 'Aapa.PK'],
  evidence: 'NHS, American Academy of Dermatology',
  takeaways: [
    'NHS ke mutabiq sunburn dhoop se jild ko pohanchne wala nuqsan hai, jo aam tor par 7 din ke andar behtar ho jata hai.',
    'Foran dhoop se hat jayein, jild ko thande pani ya geele tauliye se thanda karein, be-khushbu moisturiser lagayein aur khoob pani piyein.',
    'Baraf, ice pack ya petroleum jelly jali hui jild par na lagayein. Chhale na phorein aur utarti hui jild na kheenchein.',
    'Jild par chhale ya soojan ho, tez bukhar, chakkar, sar dard ya pathon mein khichao ho, ya sunburn chhote bache ko ho to foran doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Sunburn sirf goron ka masla nahi', p: [
      'Hum aksar samajhte hain ke sanwli jild dhoop se nahi jalti. American Academy of Dermatology (AAD) ke mutabiq zyada dair baghair hifazat ke dhoop mein rehne se kisi bhi rang ki jild jal sakti hai.',
      'NHS ke mutabiq sunburn mein jild chhoone par garam lagti hai, dukhti hai, aur chand din baad chhilke utarne lagte hain. Gori jild surkh ya gulabi ho jati hai, jab ke gehri rangat wali jild mein rang ka farq nazar na aaye, yeh mumkin hai. Is liye sirf rang dekh kar andaza na lagayein. Khet mein kaam, chhat par kapre sukhana ya dopahar ka lamba safar, sab is ke liye kaafi hain.'] },
    { h: 'Sab se pehle: dhoop se hat jayein aur jild thandi karein', p: [
      'NHS aur AAD dono ka pehla mashwara ek hai: jitni jaldi ho sake dhoop se nikal jayein, behtar hai ke kamre ke andar chale jayein.',
      'Phir jild ko thanda karein. NHS ke mutabiq thande pani se nahayein ya geela tauliya rakhein. Chhote bachon ko zyada thanda na hone dein. AAD ke mutabiq dard kam karne ke liye baar baar thande pani se nahaya ja sakta hai, aur nahane ke baad jild ko ragarne ke bajaye narmi se thapthapa kar sukhayein.'] },
    { h: 'Kya lagayein?', p: [
      'NHS ke mutabiq aftersun cream ya spray, ya koi be-khushbu moisturiser lagayein. AAD ka mashwara hai ke aloe vera ya soy wala moisturiser lagayein, aur tab lagayein jab jild nahane ke baad abhi halki nam ho.',
      'AAD ke mutabiq aram ke liye calamine lotion bhi lagaya ja sakta hai, ya mutasir jagah par thanda geela kapra rakha ja sakta hai.',
      'Dard ke liye NHS paracetamol ya ibuprofen ka zikr karta hai, dabbe par likhi hidayaat ke mutabiq. Koi purani bimari ho ya aap pehle se dawa le rahe hon to pharmacist ya doctor se pooch lein.'] },
    { h: 'Pani zyada piyein', p: [
      'AAD ke mutabiq sunburn jism ke pani ko jild ki satah ki taraf kheench leta hai, is liye is dauran zyada pani peena pani ki kami se bachata hai. NHS bhi khoob pani peene aur sharab se parhez ka kehta hai.'] },
    { h: 'Yeh ghaltiyan na karein', p: [
      'NHS ki "na karein" wali fehrist yaad rakhne wali hai: jali hui jild par petroleum jelly na lagayein. Baraf ya ice pack na rakhein. Chhale na phorein. Utarti hui jild ko na khujayein aur na kheench kar utarein. Jali hui jagah par tang kapre na pehnein.',
      'Hamare yahan jali hui jild par baraf ragarne ka riwaj aam hai, magar NHS saaf mana karta hai. Thanda pani kaafi hai.'] },
    { h: 'Chhale par jayein to?', p: [
      'AAD ke mutabiq chhale parne ka matlab hai ke jalan doosre darje ki hai. Chhalon ko khud theek hone dein aur na phorein, kyunke chhale jild ko bharne mein madad dete hain aur infection se bachate hain.',
      'NHS ke mutabiq jab tak jild poori tarah theek na ho jaye, jali hui jagah ko seedhi dhoop se dhaanp kar rakhein.'] },
    { h: 'Aainda bachao', p: [
      'AAD ke mutabiq saaye mein rahein aur dhoop se bachane wale kapre pehnein: lambi aasteen, poori shalwar ya pant, chaure kinare wali topi aur UV se bachane wali ainak. Jo jild kapron se bahar ho us par SPF 30 ya is se zyada wali broad-spectrum, water-resistant sunscreen lagayein. Dupatta ya chadar se sar aur gardan dhaanpna bhi isi usool ka hissa hai.',
      'Yeh sirf waqti takleef ki baat nahi. NHS aur AAD dono ke mutabiq sunburn jild ke cancer ka khatra barhata hai.'] },
    { h: 'Doctor se kab milein?', p: [
      'NHS ke mutabiq foran tibbi madad lein agar dhoop mein rehne ke baad jild par chhale ya soojan ho, bukhar bohat tez ho ya garmi sardi aur kapkapi mehsoos ho, bohat thakan, chakkar ya matli ho, sar dard ho, pathon mein khichao ho, ya sunburn shirkhwar ya chhote bache ko hua ho.',
      'NHS ke mutabiq shadeed sunburn heat exhaustion aur heatstroke tak le ja sakta hai, jo bohat sanjeeda ho sakte hain.'] }
  ],
  refs: [NHS_SUNBURN, AAD_SUNBURN]
},
{
  slug: 'janiye-dehydration-se-kese-bach-sakte-hain',
  title: 'Pani Ki Kami (Dehydration): Alamaat, Bachao Aur Doctor Se Kab Milein',
  category: 'Health & Disease Prevention',
  summary: 'Garmi, dast ya bukhar mein jism ka pani tezi se kam hota hai. NHS aur Cleveland Clinic ke mutabiq pani ki kami ki alamaat baron aur bachon mein, peshab ke rang se pehchan, ORS kab zaroori hai aur khatre ki nishaniyan.',
  tags: ['Dehydration', 'Pani Ki Kami', 'Garmi', 'ORS', 'Aapa.PK'],
  evidence: 'NHS, Cleveland Clinic',
  takeaways: [
    'NHS ke mutabiq dehydration ka matlab hai ke jism jitna pani le raha hai us se zyada kho raha hai. Shirkhwar, bache aur buzurg zyada khatre mein hote hain.',
    'Alamaat: pyaas, gehra peela aur tez bu wala peshab, peshab kam aana, sar dard, chakkar, thakan, aur khushk munh, hont aur zaban.',
    'NHS ke mutabiq din bhar itna pani piyein ke peshab ka rang halka rahe. Garmi, warzish, bukhar aur dast mein zyada piyein.',
    'Dast ya ulti mein sirf pani kaafi nahi: NHS ke mutabiq cheeni, namak aur ma\'daniyaat bhi wapas dene hote hain, jis ke liye ORS hai.',
    'Ghunoodgi, uljhan, tez saans, thandi ya neeli jild khatre ki nishaniyan hain. Foran aspatal jayein.'
  ],
  sections: [
    { h: 'Pani ki kami hoti kya hai?', p: [
      'NHS ke mutabiq dehydration ka matlab hai ke aap ka jism jitna pani le raha hai us se zyada kho raha hai, aur ilaaj na ho to yeh barh kar sanjeeda masla ban sakta hai.',
      'Cleveland Clinic ke mutabiq yeh garmi ke din zyada pasine se, ya bukhar, dast aur ulti mein ho sakta hai, aur tab bhi jab aap kaafi pani na piyein ya aisi dawa le rahe hon jo peshab barhati hai. Jacobabad ki garmi ho ya Karachi ki habs, hamare mausam mein yeh khatra saal ke kai maheene rehta hai.'] },
    { h: 'Baron mein alamaat', p: [
      'NHS ke mutabiq baron aur bachon mein alamaat yeh hain: pyaas lagna, sar dard aur sar halka mehsoos hona, gehra peela aur tez bu wala peshab, mamool se kam peshab aana, chakkar, thakan, khushk munh, hont aur zaban, aur dhansi hui aankhein.',
      'Cleveland Clinic is fehrist mein kamzori, pathon ka khichao, qabz aur dil ki tez dharkan bhi shamil karta hai. Us ke mutabiq peshab ka rang halka aur saaf hona chahiye. Yeh ghar baithe pehchan ka sab se asaan tareeqa hai.'] },
    { h: 'Shirkhwar aur chhote bachon mein nishaniyan', p: [
      'Bacha bata nahi sakta ke use pyaas lagi hai, is liye nishaniyan aap ko dekhni hoti hain. NHS ke mutabiq shirkhwar mein yeh alamaat ho sakti hain: sar ke upar ka narm hissa (taalu) andar ko dhansa hua, dhansi hui aankhein, rote waqt aansu kam ya bilkul na aana, mamool se kam geele nappy, aur ghunoodgi ya chirchira pan.',
      'Cleveland Clinic ke mutabiq shirkhwar mein din bhar mein 6 se kam geele diaper, aur zara bare bachon mein 8 ghante tak peshab na aana pani ki kami ki nishani hai.'] },
    { h: 'Kin logon ko zyada khatra hai?', p: [
      'NHS ke mutabiq pani ki kami zyada asaani se hoti hai agar aap ko sugar (diabetes) ho, ulti ya dast lage hon, aap zyada dair dhoop ya garam jagah mein rahe hon, warzish mein bohat pasina aaya ho, tez bukhar ho, ya aap peshab barhane wali dawa (diuretic) lete hon.',
      'Cleveland Clinic ke mutabiq 65 saal aur is se zyada umar ke logon ko khatra zyada hai, kyunke unhein pyaas ka ehsaas utni asaani se nahi hota. Ghar ke buzurgon ko, khaas tor par jin ki yaaddasht kamzor ho, baar baar pani pesh karein.'] },
    { h: 'Halki kami mein ghar par kya karein?', p: [
      'NHS ke mutabiq alamaat hon to pani ya doosre mashroobat piyein. Agar matli ho ya ulti hui ho to chhote chhote ghoont se shuru karein aur aahista aahista miqdar barhayein.',
      'NHS ke mutabiq caffeine wale mashroobat aur sharab se parhez karein, kyunke yeh pani ki kami barhate hain. Yaani aisi haalat mein karak chai ya cola pani ka badal nahi.'] },
    { h: 'Dast aur ulti mein ORS kyun zaroori hai?', p: [
      'NHS ke mutabiq agar ulti ya dast se bohat pani nikal raha ho to jism ko sirf pani nahi, kho jane wali cheeni, namak aur ma\'daniyaat bhi wapas chahiye hoti hain. Is ke liye oral rehydration solution (ORS) hota hai, jo powder ki shakal mein milta hai aur pani mein ghol kar piya jata hai.',
      'Bachon ke liye NHS ki hidayaat: maa ka doodh ya formula jari rakhein aur thori thori miqdar zyada baar dein. ORS ke chhote chhote ghoont baqaidgi se dein. Formula ko patla na karein. Chhote bachon ko phalon ka juice ya soda wali botal na dein, kyunke is se dast ya ulti barh sakti hai.'] },
    { h: 'Roz ka bachao', p: [
      'NHS ke mutabiq baqaidgi se pani peena khatra kam karta hai, aur din bhar itna piyein ke peshab ka rang halka rahe. Jab khatra zyada ho, jaise garmi, warzish, ulti ya dast, to zyada piyein.',
      'Jin ki dekhbhal aap karte hain un ke liye NHS ke mashware: khane ke saath pani zaroor dein, peene ko mil baithne ka mauqa banayein, aur pani wali ghiza dein jaise soup aur tarbooz kharbooze jaise phal. Lassi aur shorba bhi isi kaam aate hain.'] },
    { h: 'Doctor ya emergency kab?', p: [
      'NHS ke mutabiq foran muaina karwayein agar ghair mamooli thakan ho ya bacha sust lage, khare hone par chakkar aaye aur na jaye, peshab gehra peela ya bohat kam ho, saans ya dharkan tez ho, ya bache ke aansu na aayein aur taalu dhansa hua ho.',
      'NHS ke mutabiq yeh emergency hai: jild, hont ya zaban ka neela, sleti ya zard hona, thandi jild, saans lene mein mushkil, uljhan, ya itni ghunoodgi ke jagana mushkil ho. Yeh shock ki alamaat ho sakti hain. Foran qareebi aspatal ki emergency mein jayein.'] }
  ],
  refs: [NHS_DEHYD, CC_DEHYD]
},
{
  slug: 'home-remedies-for-ringworm-in-urdu',
  title: 'Daad (Ringworm): Wajah, Dawa Kitne Din Lagayein Aur Phailne Se Kaise Rokein',
  category: 'Health & Disease Prevention',
  summary: 'Daad keere se nahi, fungus se hota hai, aur adhoora ilaaj ise wapas le aata hai. NHS aur American Academy of Dermatology ke mutabiq pehchan, antifungal dawa ki muddat, sar ke daad ka farq, phailao ki roktham aur doctor se kab milein.',
  tags: ['Daad', 'Ringworm', 'Fungal Infection', 'Jild Ki Bimari', 'Aapa.PK'],
  evidence: 'NHS, American Academy of Dermatology',
  takeaways: [
    'NHS ke mutabiq ringworm ek aam fungal infection hai. Naam ke bawajood is ka keeron se koi taalluq nahi.',
    'Aam pehchan gol, challe jaisa, khushk aur kharish wala nishan hai, jo jism par kahin bhi ho sakta hai.',
    'NHS ke mutabiq antifungal dawa rozana 4 hafton tak lagani par sakti hai, aur nishan ghayab ho jaye tab bhi poori muddat lagana zaroori hai.',
    'Sar ke daad ke liye aam tor par doctor ki likhi hui goliyan aur shampoo chahiye hote hain. Cream kaafi nahi hoti.',
    'Tauliya, kanghi aur chadar alag rakhein, aur nishan ko na khujayein, warna yeh jism ke doosre hisson tak phail sakta hai.'
  ],
  sections: [
    { h: 'Daad keera nahi, fungus hai', p: [
      'Angrezi naam "ringworm" se lagta hai ke yeh kisi keere ka kaam hai, aur hamare yahan bhi kai log yahi samajhte hain. NHS saaf kehta hai: ringworm ek aam fungal infection hai aur keeron se nahi hota.',
      'Is ghalatfehmi ka nuqsan yeh hai ke log pait ke keeron ki dawa ya be-buniyaad totkay aazmate rehte hain aur asal ilaaj, yaani antifungal dawa, mein dair ho jati hai.'] },
    { h: 'Daad ki pehchan', p: [
      'NHS ke mutabiq asal alamat ek nishan (rash) hai jo aas paas ki jild se surkh ya gehra nazar aata hai, aur chhilke daar, khushk, sooja hua ya kharish wala ho sakta hai. Yeh aam tor par challe ki shakal ka hota hai, magar chehre, gardan aur sar par mukhtalif dikh sakta hai.',
      'Daad jism par kahin bhi ho sakta hai, sar ki jild aur raanon ke darmiyan bhi. NHS ke mutabiq kabhi nishan barhta aur phailta hai ya ek se zyada nishan ban jate hain, aur chehre ya sar par ho to wahan ke baal jagah jagah se jhar sakte hain. Sanwli jild par is ka rang kam numayan hota hai.'] },
    { h: 'Yeh lagta kaise hai?', p: [
      'NHS ke mutabiq daad qareebi rabte se phailta hai: mutasir insaan ya janwar se, mutasir cheezon se jaise chadar, kanghi aur tauliya, aur kabhi kabhar mutasir mitti se.',
      'Ghar mein paltu billi ya bakri ke bache se khelne wale bachon mein yeh aam dekha jata hai. NHS ke mutabiq agar janwar ke baal jagah jagah se ur rahe hon to use janwaron ke doctor ko dikhayein.'] },
    { h: 'Ilaaj: antifungal dawa, poori muddat tak', p: [
      'NHS ke mutabiq pehle pharmacist se baat karein. Woh nishan dekh kar munasib antifungal dawa bata sakta hai, jo jagah ke hisaab se cream, gel, spray ya goli ho sakti hai.',
      'Sab se ahem baat muddat hai. NHS ke mutabiq dawa rozana 4 hafton tak lagani par sakti hai, aur nishan chale jane ke baad bhi sahi muddat tak jari rakhna zaroori hai. American Academy of Dermatology (AAD) ke mutabiq jild ke daad ki zyada tar creamein din mein do baar, do se chaar hafte lagai jati hain.',
      'AAD khabardar karta hai ke dawa waqt se pehle chhor dene se infection poori tarah khatam nahi hota aur phir is ka ilaaj mushkil ho jata hai. Yahi wajah hai ke daad "baar baar wapas aata hai". AAD ke mutabiq theek hote waqt pehle chhilke khatam hote hain aur surkhi baad mein jati hai, is liye surkhi dekh kar ghabrayein nahi.'] },
    { h: 'Sar aur nakhun ka daad alag maamla hai', p: [
      'NHS ke mutabiq sar ki jild par daad ho to aam tor par doctor ki likhi hui antifungal goliyan aur shampoo chahiye hote hain. AAD bhi yahi kehta hai ke sar ke daad ke liye nuskhe wali dawa zaroori hai.',
      'AAD ke mutabiq sar ka daad bohat tezi se lagta hai, is liye mareez ke saath rehne wale tamam logon ko antifungal shampoo istemal karna chahiye taake ghar wale ek doosre ko dobara na lagayein. Nakhun ke daad ke liye bhi nuskhe wali dawa chahiye, aur chunke nakhun aahista barhte hain is liye waqt lagta hai.'] },
    { h: 'Phailne se kaise rokein?', p: [
      'NHS ki hidayaat: ilaaj jald az jald shuru karein. Tauliye aur chadarein baqaidgi se dhoyein. Jild saaf rakhein aur janwar ya mitti ko chhoone ke baad haath dhoyein. Mutasir shakhs ke saath tauliya, kanghi ya chadar share na karein.',
      'Nishan ko na khujayein, kyunke NHS ke mutabiq is se daad jism ke doosre hisson tak phail sakta hai. AAD ke mutabiq dawa lagane ke baad haath dhona isi liye zaroori hai, aur fungus cheezon par lambe arse tak zinda reh sakta hai.',
      'Walidain ke liye tasalli: NHS ke mutabiq ilaaj shuru hone ke baad bacha school ja sakta hai. Ustani ko bata dena kaafi hai.'] },
    { h: 'Doctor se kab milein?', p: [
      'NHS ke mutabiq doctor ko dikhayein agar pharmacist ki batai hui antifungal dawa se behtari na ho, daad sar ki jild par ho, ya aap ki mudafiat kamzor ho, maslan chemotherapy, steroid ya sugar (diabetes) ki wajah se.',
      'AAD ke mutabiq agar daad jild ke bare hisse par phaila ho to nuskhe wali antifungal dawa ki zaroorat par sakti hai.'] }
  ],
  refs: [NHS_RINGWORM, AAD_RINGWORM]
},
{
  slug: 'hath-pairon-main-pasina-aane-se-payen-chutkara-is-zabardst-tip-se',
  title: 'Haath Pairon Mein Zyada Pasina: Wajohat, Kya Karein Aur Doctor Se Kab Milein',
  category: 'Beauty & Skin Care',
  summary: 'Hatheliyon aur talwon ka har waqt geela rehna sharmindagi deta hai, magar is ka hal maujood hai. NHS aur American Academy of Dermatology ke mutabiq wajohat, kapron aur jooton ke usool, antiperspirant ka sahi istemal aur doctor se kab milein.',
  tags: ['Zyada Pasina', 'Hyperhidrosis', 'Haath Pairon Ka Pasina', 'Jild Ki Dekhbhal', 'Aapa.PK'],
  evidence: 'NHS, American Academy of Dermatology',
  takeaways: [
    'NHS ke mutabiq zyada pasina aam masla hai jo poore jism ya sirf kuch hisson ko mutasir kar sakta hai, aur is ke liye tadabeer aur ilaaj maujood hain.',
    'Deodorant sirf bu chhupata hai. Pasina kam karne ke liye antiperspirant chahiye.',
    'Pairon ke liye: nami jazb karne wali juraabein din mein kam az kam do baar badlein, chamre ke joote pehnein aur roz ek hi joota na pehnein.',
    'Masaledar khana, caffeine aur ghabrahat pasina barha sakte hain. Apne triggers pehchanne ke liye diary rakhein.',
    'Pasina 6 maah se ho, raat ko aaye, ya roz ke kaam mein rukawat bane to doctor ko dikhayein.'
  ],
  sections: [
    { h: 'Jab pasina zaroorat se zyada ho', p: [
      'Imtihan mein parcha geela ho jana, haath milate hue jhijhak, ya chappal mein pair ka phisalna: jin logon ki hatheliyan aur talwe har waqt geele rehte hain woh yeh uljhan khoob jante hain.',
      'NHS ke mutabiq garmi ya warzish mein pasina aana mamool ki baat hai, lekin agar pasina tab bhi aaye jab jism ko thanda hone ki zaroorat na ho to yeh zaroorat se zyada pasina (hyperhidrosis) ho sakta hai. Yeh aam masla hai aur kabhi kabhi umar ke saath khud behtar ho jata hai.'] },
    { h: 'Wajah kya hoti hai?', p: [
      'NHS ke mutabiq zyada pasina baghair kisi wazeh wajah ke bhi ho sakta hai, kisi doosri tibbi haalat ki wajah se bhi, aur kisi dawa ke zimni asar ke tor par bhi.',
      'Is liye agar pasina achanak shuru hua ho ya aap koi dawa le rahe hon to khud andaze lagane ke bajaye doctor se baat karna behtar hai.'] },
    { h: 'Deodorant nahi, antiperspirant', p: [
      'American Academy of Dermatology (AAD) ke mutabiq antiperspirant pasina kam karta hai, deodorant nahi karta. Deodorant sirf jism ki bu ko chhupane ya rokne ke liye hota hai. Bohat se log saalon deodorant badalte rehte hain aur asal farq se be-khabar rehte hain.',
      'NHS ke mutabiq pharmacy se baghair nuskhe ke zyada taqatwar antiperspirant mil jate hain. AAD ke mutabiq doctor ka likha hua antiperspirant sone se pehle khushk jild par lagaya jata hai, aur doctor ki hidayat ke mutabiq hatheliyon aur pairon par bhi lagaya ja sakta hai.'] },
    { h: 'Pairon ka khayal', p: [
      'NHS ki hidayaat: nami jazb karne wali juraabein pehnein aur mumkin ho to din mein kam az kam do baar badlein. Chamre ke joote pehnein aur roz mukhtalif joota pehnne ki koshish karein. Band boot ya sports shoes se bachein jo pairon ka pasina barhate hain.',
      'AAD ke mutabiq ek hi joota lagataar do din na pehnein, taake use sookhne ka waqt mile. Jab mauqa mile joote utaar dein, kyunke is se bu, jild ki kharash aur infection se bachao hota hai. Nami kheenchne wali (moisture wicking) juraabein, aur nami jazb karne wale insole aur foot powder bhi madadgar hain.',
      'Hamare mausam mein khuli chappal ya sandal aksar band joote se behtar rehti hai. AAD ke mutabiq chamre jaisi qudrati cheez se bane joote aur sandal hawa ko guzarne dete hain.'] },
    { h: 'Kapre aur roz ki aadatein', p: [
      'NHS ke mutabiq dheele kapre pehnein, aur tang kapron aur nylon jaise masnooi kapre se bachein. AAD suti (cotton) jaise hawadar kapre ka mashwara deta hai, aur yeh ke ek fazil jora saath rakhein. Baghal ke pasine se kapron ko bachane ke liye underarm shield bhi milte hain.',
      'NHS ke mutabiq pharmacy se foot powder aur jild par narm rehne wale sabun ke mutabadil bhi mil sakte hain.'] },
    { h: 'Apne triggers pehchanein', p: [
      'AAD ek sada tareeqa batata hai: pasine ki diary. Likhte jayein ke pasina kab aaya aur us se pehle aap kya kar rahe the. Triggers har shakhs ke alag hote hain.',
      'AAD ke mutabiq aam triggers mein garmi, masaledar khana aur caffeine shamil hain, yaani coffee, caffeine wali chai, cola aur chocolate. Ghabrahat, khauf aur tension bhi pasina shuru kar sakte hain. NHS bhi masaledar khane aur sharab ko pasina barhane wali cheezon mein ginta hai. Agar har cup chai ke baad hatheliyan bheegti hain to yeh diary mein saaf nazar aa jayega.',
      'AAD yeh bhi yaad dilata hai ke zyada pasine se jism mein pani ki kami ho sakti hai, is liye pani peete rahein.'] },
    { h: 'Doctor kya ilaaj kar sakta hai?', p: [
      'NHS ke mutabiq agar koi wazeh wajah na ho aur kuch kaam na kare to doctor jild ke mahir (dermatologist) ke paas bhej sakta hai. Mumkin ilaaj mein pasina kam karne wali goliyan, jild par lagane wali cream, aur iontophoresis shamil hain, jis mein mutasir hisse par pani ke zariye halka sa barqi current guzara jata hai.',
      'NHS baghal ke pasine ke liye botox injection aur kuch suraton mein surgery ka bhi zikr karta hai. Kaun sa ilaaj munasib hai, yeh faisla mahir doctor muaine ke baad karta hai.'] },
    { h: 'Doctor se kab milein?', p: [
      'NHS ke mutabiq doctor ko dikhayein agar zyada pasine ke saath yeh baatein hon: ghar ki tadabeer kaam na kar rahi hon, masla kam az kam 6 maah se ho, roz ke kaam mein rukawat banta ho, hafte mein kam az kam ek baar hota ho, raat ko pasina aata ho, khandan mein bhi yeh masla ho, ya aap kisi aur bimari ki dawa le rahe hon.',
      'AAD ke mutabiq agar zyada pasina aap ko pareshan ya udaas rakhta hai to is par baat karna bhi ilaaj ka hissa hai. Yeh sharm ki nahi, tibbi baat hai.'] }
  ],
  refs: [NHS_SWEAT, AAD_SWEAT]
}
];
