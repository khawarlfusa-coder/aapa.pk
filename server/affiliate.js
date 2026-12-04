// Amazon Associates links, shown at the end of articles. Search links (not fixed ASINs) never go stale.
// Only everyday tools/gadgets: no supplements, no product that claims to treat anything.
const TAG = process.env.AMAZON_TAG || '9252888-20';
const link = q => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${TAG}`;

const RULES = [
  [/hichki|hiccup/, ['Insulated water bottle 1 liter', 'Paper lunch bags', 'Food diary notebook']],
  [/nas-charhna|muscle-cramp/, ['Electric heating pad', 'Hot water bottle with cover', 'Insulated water bottle 1 liter']],
  [/masoorh|gum-disease/, ['Extra soft bristle toothbrush', 'Interdental brushes pack', '2 minute sand timer for brushing']],
  [/nazar-ki-kamzori/, ['Kids outdoor play ball set', 'Desk lamp with adjustable brightness', 'Hard shell kids eyeglass case']],
  [/nakseer|nosebleed/, ['Cool mist humidifier', 'Reusable gel ice pack', 'Kids nail clipper set']],
  [/pait-ke-keere|worms/, ['Liquid hand soap pump bottle', 'Nail brush for scrubbing', 'Kids nail clipper set']],
  [/juein|head-lice/, ['Fine tooth metal lice comb', 'Hair clips for sectioning', 'Wide tooth comb']],
  [/thande-haath|raynaud/, ['Thermal winter gloves', 'Wool socks pack', 'Warm winter beanie hat']],
  [/bukhar-fever/, ['Digital thermometer for kids', 'Kids insulated water bottle', 'Small notebook for symptom diary']],
  [/danton|sensitive-teeth/, ['Extra soft bristle toothbrush', 'Reusable drinking straws', '2 minute sand timer for brushing']],
  [/chhaale|mouth-ulcers/, ['Extra soft bristle toothbrush', 'Reusable drinking straws', 'Measuring spoons set']],
  [/kaan-ka-dard|ear-infection/, ['Digital forehead thermometer', 'Liquid hand soap pump bottle', 'Kids insulated water bottle']],
  [/khurrate|snoring/, ['Bed wedge pillow', 'Body pillow for side sleepers', 'Earplugs for sleeping']],
  [/ispaghol|psyllium/, ['Measuring spoons set', 'Insulated water bottle 1 liter', 'Airtight glass storage jars']],
  [/diabetic-foot|pair-ki-dekhbhal/, ['Long handle foot inspection mirror', 'Seamless cotton socks pack', 'Closed-toe house slippers']],
  [/ehriyan|cracked-heels/, ['Pumice stone for feet', 'Cotton socks pack', 'Closed-back house slippers']],
  [/khansi|cough/, ['Cool mist humidifier', 'Digital forehead thermometer', 'Insulated thermos flask']],
  [/-dast-|diarrh/, ['Liquid hand soap pump bottle', 'Water filter pitcher', 'Digital forehead thermometer']],
  [/namoniya|pneumonia/, ['Digital forehead thermometer', 'Liquid hand soap pump bottle', 'Cool mist humidifier']],
  [/dry-fruits|badam|akhrot/, ['Airtight glass storage jars', 'Digital kitchen scale', 'Nut cracker tool']],
  [/nakhun|nail/, ['Stainless steel nail clipper', 'Glass nail file', 'Reusable rubber dishwashing gloves']],
  [/kalonji|black-seed/, ['Airtight spice containers', 'Upper arm blood pressure monitor', 'Food diary notebook']],
  [/oily-skin|blackheads/, ['Oil blotting papers for face', 'Soft cotton face towel set', 'Non-comedogenic SPF 30 sunscreen']],
  [/hothon|lips/, ['Cool mist humidifier', 'Insulated water bottle 1 liter', 'Warm winter neck scarf']],
  [/gale-ki-kharash|sore-throat/, ['Cool mist humidifier', 'Insulated thermos flask', 'Digital forehead thermometer']],
  [/pishab|uti/, ['Insulated water bottle 1 liter', 'Reusable drinking straws', 'Toilet step stool']],
  [/methi|fenugreek/, ['Airtight spice containers', 'Electric spice grinder', 'Food diary notebook']],
  [/protein/, ['Digital kitchen scale', 'Meal prep containers', 'Pressure cooker for lentils']],
  [/hepatitis/, ['Disposable gloves first aid kit', 'Personal grooming kit with travel case', 'Digital forehead thermometer']],
  [/paratha|oats|naashte/, ['Digital kitchen scale', 'Airtight oats storage container', 'Non-stick tawa']],
  [/screen-time/, ['Children picture story books', 'Kids sand timer', 'Analog alarm clock without phone']],
  [/thyroid/, ['Digital forehead thermometer', 'Food diary notebook', 'Weekly pill organizer']],
  [/vitamin-b12/, ['Insulated food jar for yogurt', 'Meal prep containers', 'Food diary notebook']],
  [/fatty-liver/, ['Digital kitchen scale', 'Step counter pedometer', 'Portion control plates']],
  [/lehsan/, ['Garlic press', 'Airtight spice containers', 'Electric spice grinder']],
  [/smog/, ['Portable HEPA air purifier', 'Indoor air quality monitor', 'Window draft sealing strips']],
  [/anda/, ['Electric egg boiler', 'Non-stick frying pan', 'Oil spray bottle for cooking']],
  [/blood-pressure|namak/, ['Upper arm blood pressure monitor', 'Digital kitchen scale', 'Salt-free herb and spice blend']],
  [/neend|sleep/, ['Sleep eye mask', 'White noise machine', 'Analog alarm clock without phone']],
  [/pani|water/, ['Insulated water bottle 1 liter', 'Fruit infuser water bottle']],
  [/wazan|weight/, ['Digital kitchen scale', 'Body weight bathroom scale', 'Portion control plates']],
  [/vitamin-d/, ['SPF 50 sunscreen', 'Wide brim sun hat']],
  [/khoon|anemia|iron/, ['Manual citrus juicer', 'Weekly pill organizer']],
  [/diabetes/, ['Digital kitchen scale', 'Portion control plates', 'Step counter pedometer']],
  [/periods|cramps/, ['Electric heating pad', 'Hot water bottle with cover']],
  [/baal-jharne|hair/, ['Wide tooth comb', 'Silk pillowcase', 'Soft hair ties without metal']],
  [/qabz|fibre/, ['Toilet step stool', 'Food diary notebook', 'Meal prep containers']],
  [/cholesterol/, ['Digital kitchen scale', 'Oil spray bottle for cooking', 'Step counter pedometer']],
  [/shehad-limoo|limoo/, ['Manual citrus juicer', 'Insulated water bottle 1 liter', 'Reusable drinking straws']],
  [/dandruff|roosi/, ['Wide tooth comb', 'Silk pillowcase', 'Extra cotton towel set']],
  [/sunscreen|dhabbe/, ['SPF 50 sunscreen', 'Wide brim sun hat', 'Compact umbrella']],
  [/typhoid/, ['Digital forehead thermometer', 'Insulated water bottle 1 liter', 'Hand sanitizer pump bottle']],
  [/bachon-ko-sabzi|picky/, ['Kids bento lunch box', 'Vegetable cutter shapes set', 'Kids apron and utensil set']],
  [/gout|uric/, ['Insulated water bottle 1 liter', 'Digital kitchen scale', 'Food diary notebook']],
  [/ghutnon|osteoarthritis/, ['Electric heating pad', 'Hot water bottle with cover', 'Step counter pedometer']],
  [/kamar-dard/, ['Electric heating pad', 'Hot water bottle with cover', 'Step counter pedometer']],
  [/migraine/, ['Sleep eye mask', 'Insulated water bottle 1 liter', 'Food diary notebook']],
  [/bachon|stunting/, ['Baby food masher', 'Toddler divided feeding plates', 'Food diary notebook']],
  [/adrak|ginger/, ['Electric kettle with infuser', 'Insulated water bottle 1 liter', 'Food diary notebook']],
  [/hamal|pregnan/, ['Weekly pill organizer', 'Meal prep containers', 'Insulated water bottle 1 liter']],
  [/menopause/, ['Handheld portable fan', 'Cotton bed sheet set', 'Food diary notebook']],
  [/haldi|turmeric/, ['Airtight spice containers', 'Electric spice grinder', 'Food diary notebook']],
  [/zukam|flu/, ['Digital forehead thermometer', 'Cool mist humidifier', 'Insulated water bottle 1 liter']],
  [/dil-ka-daura|heart/, ['Upper arm blood pressure monitor', 'Digital kitchen scale', 'Step counter pedometer']],
  [/chai|cheeni/, ['Digital kitchen scale', 'Insulated water bottle 1 liter', 'Food diary notebook']],
  [/acidity|gas/, ['Food diary notebook', 'Meal prep containers']],
  [/ajwain|saunf/, ['Airtight spice containers', 'Electric spice grinder', 'Food diary notebook']],
  [/khushk-jild/, ['Cool mist humidifier', 'Compact umbrella', 'Soft cotton gloves']],
  [/aankhon|screen/, ['Adjustable laptop stand', 'Desk lamp with adjustable brightness', 'Analog kitchen timer']],
  [/acne|muhasay/, ['Soft cotton face towel set', 'Silk pillowcase', 'Non-comedogenic SPF 30 sunscreen']],
  [/charbi|belly/, ['Body tape measure', 'Body weight bathroom scale', 'Step counter pedometer']],
  [/dalchini|cinnamon/, ['Digital kitchen scale with grams', 'Airtight spice containers', 'Food diary notebook']],
  [/dengue|machar/, ['Mosquito net for bed', 'Window mosquito mesh screen', 'Digital forehead thermometer']],
  [/calcium|haddi/, ['Digital kitchen scale', 'Insulated food jar for yogurt', 'Food diary notebook']],
  [/kaale-halkay|dark-circles/, ['Reusable cooling gel eye mask', 'Silk pillowcase', 'Wedge pillow for sleeping elevated']],
  [/chalna|qadam|walking/, ['Step counter pedometer', 'Walking shoes with cushioning', 'Insulated water bottle 1 liter']],
  [/jhuriyan|wrinkle/, ['SPF 50 sunscreen', 'UV protection sunglasses', 'Wide brim sun hat']]
];
const DEFAULT = ['Digital kitchen scale', 'Insulated water bottle 1 liter'];

function box(slug) {
  const items = (RULES.find(([re]) => re.test(slug)) || [, DEFAULT])[1];
  const li = items.map(q => `<li><a href="${link(q)}" target="_blank" rel="sponsored nofollow noopener">${q}</a></li>`).join('');
  return `<div class="affiliate-box" style="margin:28px 0;padding:16px 18px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc">` +
    `<h3 style="margin:0 0 8px;font-size:1.05rem">Roz ki madad ke liye kuch cheezen (Amazon)</h3><ul style="margin:0 0 8px 18px">${li}</ul>` +
    `<p style="margin:0;font-size:.8rem;color:#64748b">As an Amazon Associate I earn from qualifying purchases. Yeh links affiliate hain: aap ki qeemat nahi barhti, hamein chhota sa commission mil sakta hai. Yeh cheezen koi bimari theek nahi karti aur doctor ke mashware ka mutabadal nahi.</p></div>`;
}
module.exports = { box };
