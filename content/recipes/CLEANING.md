# Recipe cleaning log

How `recipes.json` was produced from the raw import in `raw/`. The raw files are untouched.

- **Site:** `raw/site-recipes.json`, 43 records (raw `id` 2–44) from https://sawscookbook2025.vercel.app/.
- **PDF:** the 2025 cookbook (19 recipes, mostly condensed versions of site recipes). Its pages are the flipbook images in `public/cookbook/2025/`. Page numbers below are the printed ones; printed page *n* is image *n* + 3.
- **Result:** 46 recipes: 43 site records − 2 duplicates = 41, plus 5 recipes that are only in the PDF. (The PDF's "Neal's Rajma" is the site's Neal's Dal Makhani, so it isn't counted as new.)

## Rules applied to every recipe

**Structure**
- `ingredients` and `steps` were single run-on strings on the site. They were split into lists by hand, one ingredient or step per item. Where the source grouped ingredients ("Marinade", "For the sauce"), the groups became `{ heading, items }` sections.
- Inline notes that were really instructions ("In a pan, add besan, roast it…") were moved from ingredients into steps. Non-ingredients ("Waffle Maker", "To Assemble: rice on the bottom…") were moved into steps.
- Step numbering and labels ("Step 1:", "1.", "Sauté Base:") were removed because the page numbers steps. Short phase labels that help ("Marinate the paneer:", "Cook (10–15 min):") were kept at the start of the step.
- References to notes that don't exist ("see note 2") were removed.
- First-person blog asides were trimmed where they didn't help ("I've found that…", "Tedious I know, but…"). The instructions themselves weren't changed except where noted per recipe.

**Text**
- Typos and grammar fixed (e.g. "recipie" → "recipe", "protien" → "protein", "cucmber" → "cucumber"). Each one is listed per recipe.
- Units in ingredients normalized: `tablespoon`/`Tbsp.` → `tbsp`, `teaspoon` → `tsp`, `ounce` → `oz`, `pound` → `lb`, `grams` → `g`; fractions as `½ ¼ ¾ ⅓ ⅛`; ranges with an en dash (`2–3`); `1 1/2` → `1½`. Ingredient casing is sentence case ("Kosher salt", not "Kosher Salt").
- Spelling made consistent: chili (not chilli/chile), asafetida, cilantro or coriander as the submitter wrote it.
- Emoji and numbering were removed from health benefits, which became a bullet list (`benefits`). Placeholder values ("-", "n/a", empty) were dropped.

**Fields**
- `slug`: from the cleaned title, lowercase and hyphenated, shortened where the title is long. Slugs are stable: they're stored, not derived at build time.
- `author`: the submitter's name. "Rohan" became "Rohan Patel" (from the PDF).
- `submitted`: the form date as ISO `YYYY-MM-DD`; omitted where the site had none.
- `category`: one of Breakfast, Lunch, Dinner, Snack, Dessert, Drink. The submitter's choice was kept; free-text answers were mapped (see per recipe).
- `time`, `cost`, `servings`: shortened to a consistent form ("30 min", "1 hr 15 min", "About $15", "$10–15"). Soaking and marinating are kept as "+ 3–4 hr soaking". `servings` is set only where the source states a yield. The PDF says "1 serving" on almost every page, which looks like a template default, so it wasn't used.
- `nutrition`: reduced to the same core fields in the same order: Calories, Protein, Carbs, Fat, Saturated fat, Fiber, Sugar, Sodium (or Salt where only salt was given). Long micronutrient lists (vitamins, cholesterol, potassium…) were dropped; they're still in the raw file. "~" became "About". When the basis isn't one serving (per waffle, per can, whole pan), `nutritionNote` says so.
- `source`: the URL the submitter gave (tracking fragments like `#ingredients` and `?v=…` removed), or a short note ("Family recipe", "Neal's own recipe"). "My mom" became "Family recipe".
- `image`: `/cookbook/recipes/<slug>.webp`. Every photo was resized and converted to WebP (see "Porting to the site" below); three of the site's `.jpg` files were already WebP inside. The site picks some photos by the submitter's name (`/ompatel.webp`, `/sofiakhan.png`, `/simeonskinder.jpeg`, `/jayanipitta.jpg`). These are food photos named after the submitter, not headshots, and they match their recipes, so they're kept. The exception: because the site looks the photo up by author, Chickpea Chaat shows Jayani Pitta's Butternut Squash Curry photo, so Chickpea Chaat has no image (see Flagged #19).

**Tags**

The site's tags came from a Google Form checkbox list. They were split on commas, which broke two answers in half ("Meals for People with Disabilities or Health conditions (if so" + "list the conditions on the next question)"; "High in Carbs and Fat" + "which helps during fasting days"). They also mixed diets with goals, and were often wrong (a chicken recipe tagged Vegan, a recipe with ghee tagged Vegan and Jain). All tags were re-derived from each recipe's ingredients, using these 8 tags:

| Tag | Rule |
| --- | --- |
| Vegetarian | No meat, fish or eggs. (Egg dishes are not tagged Vegetarian; see Flagged.) |
| Vegan | No animal products. An "X or Y" choice in the recipe counts if one option is plant-based (e.g. "ghee or oil"). Optional garnishes and serve-with suggestions don't count. Vegan recipes are also tagged Vegetarian and Dairy-Free so those filters include them. |
| Dairy-Free | No dairy, same "or" and optional rules. Replaces "Meals for lactose intolerant". |
| Gluten-Free | Only where the submitter or the PDF says gluten-free **and** no ingredient contains wheat, semolina or regular flour. |
| High Protein | At least 15 g protein in the listed nutrition. Not tagged when protein isn't listed. |
| Under $10 | The stated cost is $10 or less. Replaces "Meals under $10". |
| Quick | Total time, including soaking, is 15 min or less. Replaces "Meals under 10 min", which was often wrong. |
| Dorm Friendly | Kept where the submitter or PDF said so. This one is subjective, so it wasn't re-derived. |

Dropped tags: "South Asian Focused" and "Heart Health" (on almost every recipe and the premise of the whole site, so not useful as filters; see Flagged); "Meals for vegetarians (high protien)" (split into Vegetarian and High Protein by the rules above); the two broken "health conditions" halves; "Jain" (wrong on 1 of 2 recipes and left with a single recipe); "goated"; "low carb" (one recipe, and its title already says Low-Carb); "Can be vegan if using oil rather than ghee" (covered by the Vegan rule); "Vegetarian but not high protein" (became Vegetarian); "Gluten free" (became Gluten-Free); "High in Carbs and Fat" / "which helps during fasting days" (moved into that recipe's description).

Below, each recipe lists only what's specific to it. Tag changes are written old → new, using the raw tag text shortened as: SA = South Asian Focused, HH = Heart Health, VHP = Meals for vegetarians (high protien), HP = High Protein snacks/ meals, LI = Meals for lactose intolerant, $10 = Meals under $10, 10min = Meals under 10 min, Dorm = Dorm friendly meals, HC = the split health-conditions tag.

## Merged duplicates

### Paneer Kathi Roll: raw 7 + raw 32 → `paneer-kathi-roll`
- The two records have identical ingredients, steps and nutrition. Kept **raw 32** (submitted 2025-11-12, the newer one), because it has health benefits; raw 7 has none. Dropped raw 7.
- Category: raw 7 "Dinner", raw 32 "Lunch" → **Lunch** (matches raw 32 and the PDF's Lunch section).
- Time "30 mins" (raw 7: "30 mins(20 mins cook time, 10 mins prep time)") → "30 min". Cost "$80" → "About $80 to stock up; many ingredients are only needed in small amounts" (raw 7's note).
- Ingredients regrouped into Filling / Marinade / To serve / Mint-cilantro chutney. Added "2 tbsp oil" to the main list because step 2 uses it and it wasn't listed. "1 small red pepper" → "1 small red bell pepper" (same for green).
- Steps: dropped "Remove the kawan paratha from the plastic wrapping" (a brand detail); "about to 1 to 1½ minutes" → "1–1½ min"; "Add cilantro" → "stir in some of the cilantro".
- Description: "an easy 20 minute recipe that consist of" → "ready in about 30 minutes" (grammar, and to match the stated time).
- Storage typo "refigerated" → "refrigerated".
- Source: `#ingredients` fragment removed.
- Tags: VHP, HP, SA, HH → **Vegetarian** (12 g protein is under the High Protein threshold).

### Palak Paneer: raw 8 + raw 31 → `palak-paneer`
- Identical recipe. Kept **raw 31** (2025-11-12, has health benefits). Dropped raw 8 (2025-03-31, same text with numbered steps).
- Time: raw 31 "45 mins" → "45 min". Cost: raw 8 "$40", raw 31 "$30" → **About $30** (newer).
- Steps: the section headers "Pan Fry the Paneer" / "Make Spinach Sauce" were merged into the first step of each section; "(see note 2)" and "(see note 3)" removed (the notes aren't included).
- Tags: VHP, HP, SA, HH → **Vegetarian** (13.9 g protein).

## Per-recipe changes (site records)

### Cheat's Black Dhal (raw 2) → `cheats-black-dhal`
- Image: `/ompatel.webp` (a photo of this dhal, named after the submitter) → `cheats-black-dhal.webp`.
- Step 2: "1 tbsp olive oil" → "the last 1 tbsp oil". The ingredient list has 3 tbsp rapeseed oil used 1 + 1 + 1, and no olive oil. Steps 2 and 3 were split into 3 steps.
- "small pack coriander" → "1 small bunch coriander"; "400ml can coconut milk" → "1 (400 ml) can coconut milk"; "chilli" → "chili". Oven temperature now also gives 400°F.
- Servings "4" added (step 3 divides into four bowls).
- Storage: the three-section text was condensed to one paragraph; the "tips for longevity" (container material, coldest shelf) were dropped.
- Cost "$14.00 (Approximately)" → "About $14".
- Tags: HC, VHP, LI, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Gluten-Free, High Protein**. Gluten-Free: the description says "If you're eating gluten-free", and there's no gluten in the ingredients. 17 g protein.

### Lentil Dosas (raw 3) → `lentil-dosas`
- Description typos: "ith" → "with", "recipie" ×2 → "recipe", "prepration" → "preparation"; reworded for grammar; "(adai)" added since the steps call them adai.
- Ingredients: "Tbsp." → "tbsp", "chile" → "chili", `1 1" piece` → "1 (1-inch) piece".
- Steps: removed the quantities repeated from the ingredient list; the "Do Ahead" note moved to storage.
- Time "40 minutes Total time(plus soaking)" → "40 min + 2–4 hr soaking" (soak time from step 1). Servings "12–14 dosas" (from step 4).
- Cost "$60 - it would cost this much to buy the ingredients a whole, but you can use almost all of the ingredients over 20 times." → "About $60 for pantry quantities that last 20+ batches".
- Nutrition "800 calories - High Protein(does not include how much)" → Calories "About 800 kcal" with a note that the basis isn't stated.
- Tags: VHP, HP, SA, HH → **Vegetarian**. Not Vegan (ghee or clarified butter). Not High Protein: no protein figure.

### Mutton Keema Aloo Cutlets (raw 4) → `mutton-keema-aloo-cutlets`
- Image: `/sofiakhan.png` (a photo of the cutlets, named after the submitter) → `mutton-keema-aloo-cutlets.webp`.
- **Steps were cut off** after mixing the filling, with nothing on shaping, breading or baking, though egg, breadcrumbs and oil spray are in the ingredients. Steps 6–8 (shape about 2 tbsp each; dip in egg, coat in crumbs, press; spray and bake at 400°F for 10–15 min, +10 min from frozen) were added from the cited source (moonrice.net), summarized in our own words. Servings "16 cutlets" is from the same source.
- Existing steps condensed (steps 2–4 had separate "grate the ginger"/"chop the garlic" items; combined). "mix ground 1 lb ground mutton" duplication removed.
- Time "15 mins cook time, 15 mins prep time" → "30 min". Cost "Would fall around $10-$15" → "$10–15".
- Nutrition: kept the core fields (micronutrients dropped) and noted it's per cutlet (the source's 16 servings).
- Tags: HP, SA → **none**. 7 g protein per cutlet; contains meat and egg.

### Tandoori Salmon (raw 5) → `tandoori-salmon`
- Image: `/simeonskinder.jpeg` (a photo of tandoori salmon, named after the submitter) → `tandoori-salmon.webp`.
- Category "Can be for lunch and dinner" → **Dinner**.
- Ingredients reformatted from "Name – qty" to "qty name". Steps: added the black pepper and fenugreek leaves (listed but never used) to the marinade, and the chaat masala (also listed but unused) as a finishing sprinkle.
- Time "Total time including preparation might be around 40 minutes." → "45 min (including 30 min marinating)" (5 + 30 + 10–15 from the steps). Servings "2" (2 fillets).
- Cost "The cost is around 25 dollars but this all depends on…" → "About $25, depending on the salmon and which spices you already have".
- Tags: HP, SA, HH → **High Protein** (31 g).

### Chickpea Chaat (raw 6) → `chickpea-chaat`
- Image: `/jayanipitta.jpg` → none. The site picks this photo by author name, and it's Jayani Pitta's Butternut Squash Curry, not chaat (Flagged #19).
- **Steps were incomplete**: the tomatoes, pomegranate, chaat masala, lemon and the boiled potato were listed but never added. Steps 2–3 now add them. No source URL, so this is our completion; please confirm with the submitter.
- Description: "More over" → "Moreover", reworded; "cucmber" → "cucumber" (steps).
- Nutrition was prose ("14.5 grams of protein per 1 can of chickpeas…") → Protein / Fiber with a note that it's per can.
- Source: empty → "Family recipe" (assumed; flagged).
- Tags: VHP, Dorm, HP, SA → **Vegetarian, Dorm Friendly**. Not High Protein: no per-serving figure.

### Butternut Squash Curry (raw 9) → `butternut-squash-curry`
- Image: `/jayanipitta.jpg` (a photo of this squash curry, named after the submitter; the site also shows it on Chickpea Chaat) → `butternut-squash-curry.webp`.
- Description: "is the perfect dish to turn into warm, summer dish" → "makes a comforting curry" (grammar).
- Nutrition "Fibre" → Fiber; Carbs/Sugar/Protein/Salt kept (no calories given).
- Storage "A week, refrigerated" → "Refrigerate for up to a week."
- Tags: VHP, HP, SA → **Vegetarian** (14 g protein).

### Sabudana Waffle Fries (raw 10) → `sabudana-waffles`
- Title "Sabudana Waffle Fries" → **"Sabudana Waffles"**. They're waffles, not fries, and the PDF and the source both call them Sabudana Waffles.
- Ingredients: "washed in soaked" → "washed and soaked"; "Waffle Maker" removed from ingredients (it's in the steps); "Special salt if fasting" merged into the salt line; "1 medium sized potato" → "1 medium potato, boiled and mashed" (the steps use it mashed).
- Steps typos: "till it finds in" → "until it fills", "crispy from both sisters" → "crispy on both sides", "5Heat" → "Heat". "Form a flat patty" → "Form the mixture into flat patties".
- Time "10 min(plus 10 min prep time)" → "20 min + 4–6 hr soaking" (step 1 soaks for 4–6 hours).
- Tags: "Meals under  10 min", SA, "High in Carbs and Fat", "which helps during fasting days" → **Vegetarian, Vegan, Dairy-Free, Gluten-Free**. Not Quick (needs hours of soaking). The fasting note is already in the description. Gluten-Free per the PDF ("gluten-free"); the ingredients are tapioca, potato and peanuts.
- Source: `#wprm-recipe-container-1139` fragment removed.

### Sooji Upma (raw 11) → `sooji-upma`
- Title "Sooji Upma (Indian Semolina Breakfast Dish)" → "Sooji Upma" (the descriptor is in the description).
- **Carrots, peas, chili powder and sugar were listed but never used** in the steps. Added a step 3 ("Stir in the carrots, peas, chili powder and sugar") before the semolina goes in, which is where they go in the cited Serious Eats recipe.
- "semolina flour" → "semolina (sooji)". The description now mentions the oil-instead-of-ghee vegan option (from the dropped tag).
- Cost "Budget was not provided in the article, but I estimate $10" → "About $10".
- Tags: $10, VHP, SA, HH, "Can be vegan if using oil rather than ghee" → **Vegetarian, Vegan, Dairy-Free, High Protein, Under $10, Quick**. Quick: 15 min. High Protein from the listed 23 g, but see Flagged.

### Chhole (raw 12) → `chhole`
- Steps: "Makes 6 servings." moved to `servings: 6`; ingredient quantities repeated in the steps removed.
- "chopped (1-inch)" → "cut into 1-inch pieces".
- Nutrition: dropped calcium, iron, magnesium, potassium, vitamin C (they're mentioned in benefits).
- Image: the site's `/Chhole.jpg` is actually a WebP file (6000×4000); it was converted like the rest.
- Cost "Estimate about ~$15" → "About $15".
- Tags: VHP, LI, HP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free** (6 g protein).

### Baingan Bharta (raw 13) → `baingan-bharta`
- Title "Baingan Bharta (Punjabi Spicy Roasted Eggplant)" → "Baingan Bharta"; "Punjabi spicy roasted eggplant" moved into the description.
- Kept as its own recipe, separate from raw 14 (Smoked Eggplant Bharta): different submitter, source and method (oven-roasted vs. flame-smoked with peas).
- Step 3 split into two. "1/4-1/2" → "¼–½".
- Benefits: dropped "The recipe is vegetarian and vegan." (that's what tags are for).
- Cost "~$10-15" → "$10–15".
- Tags: LI, Vegan, SA, HH, "Vegetarian but not high protein" → **Vegetarian, Vegan, Dairy-Free**.

### Bharta (Smoked Eggplant) (raw 14) → `smoked-eggplant-bharta`
- Title "Bharta (Smoked Eggplant)" → **"Smoked Eggplant Bharta"**, to tell it apart from Baingan Bharta (the PDF calls it "Bharta / Smoked Eggplant").
- "1 ½-inch ginger root" → "1 (½-inch) piece ginger". Read as half an inch; it could also mean 1½ inches (flagged).
- "(do not use food processor)" → "chopped by hand (not in a food processor)". Step 5 ("Wipe out the food processor bowl") merged into step 4, and the "measuring cup" → "small cup".
- Nutrition: dropped mono/poly/trans fat and potassium.
- Cost "$9-10" → "$9–10" (Under $10). Time "~ 1 hour" → "1 hr".
- Tags: Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10**.

### Gujarati Eggplant and Potato Curry (raw 15) → `gujarati-eggplant-and-potato-curry`
- Ingredients had instructions mixed in ("In a pan, add besan, roast it until you smell the nuttiness", "Cut the tomatoes, add them to the blender…", "To fry Eggplants and Potatoes"). These were moved to the steps; ingredients now say "dry-roasted", "pureed", "for frying".
- Steps 1–19 condensed to 10. Step 1 ("Prep the vegetables, peanuts and roasted besan") was a summary of the next steps, so it was removed. "add in the spices as listed in the ingredient list below" → the spices are named. "Makes 4 servings." → `servings: 4`. "I suggest buying small Indian Aubergines/ Ravaiya" → "(Indian ravaiya are best)" in the ingredient.
- Description: "This recipe for … also called Aakha Ringan Bateta nu Shak, is the perfect choice" → starts with the Gujarati name; "peanut and sesame masala" added from the ingredients.
- Source: `?v=7516fd43adaa` query removed.
- Tags: VHP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free** (13 g protein).

### Quinoa Upma (raw 16) → `quinoa-upma`
- Cost "2.86" → "About $2.86".
- Steps: "To make quinoa veg upma," and "on a medium flame" (repeated in every step) trimmed; the last two steps merged.
- Nutrition: dropped cholesterol, vitamins, folic acid, calcium, iron, potassium, zinc.
- PDF cross-check: same recipe. The PDF's "FIBER: 22.8 G" is the carbohydrate figure in the wrong row, so the site's 6.9 g fiber was kept. The PDF cites samosastreet.com; the site cites tarladalal.com, whose text matches. Kept tarladalal.
- Tags: $10, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10**.

### Bajra Gajar Palak Paratha (raw 17) → `bajra-gajar-palak-paratha`
- "Bajra (black millet) flour" → "bajra (pearl millet) flour". Bajra is pearl millet; "black millet" is a mistranslation. Also added in the description.
- "Bajra … flour for rolling" merged into the flour line as "plus more for rolling".
- Cost "1.41 per batch" → "About $1.41 per batch". Servings "8 parathas" (step 2). Nutrition noted as per paratha.
- Tags: $10, SA, HH, "Gluten free" → **Vegetarian, Vegan, Dairy-Free, Gluten-Free, Under $10**. Vegan: curd is only a serving suggestion.

### Elaichi Lassi (raw 18) → `elaichi-lassi`
- Category "Beverage" → **Drink**.
- "yoghurt" → "yogurt"; "10 spoons granulated white sugar" → "10 spoonfuls granulated sugar" (spoon size unknown; flagged); nuts marked "chopped" (the steps chop them).
- Steps: the "revving a scooter" line was rephrased plainly.
- Nutrition: "Sodium ~0 g" dropped. "~" → "About".
- Benefits: emoji and numbering removed; "Mood & Energy Booster" claim dropped (it overstates).
- Source "My recipe!" → "Neal's own recipe".
- Tags: $10, SA → **Vegetarian, Under $10, Quick** (5 min).
- The PDF has a different Neal Parekh recipe on this theme, "Elaichi Winter Smoothie". It was added separately (see below).

### Neal's Signature Protein Bars (raw 19) → `neals-signature-protein-bars`
- **Ingredients and steps replaced with the PDF version.** The site version is "2 cups protein powder, 2 cups almond flour, 1½ cups maple syrup, 10 oz chocolate chips, 16 oz almond butter, 1 cup cacao" with one step ("mix with your hand"). The PDF has about a quarter of those amounts, adds milk and salt, and gives 7 steps, including chilling. The nutrition figures are identical in both. The PDF is the published version and is complete enough to follow, so it's used here. The site quantities are still in the raw file.
- PDF "2/4 CUP CHOCOLATE CHIPS" → "½ cup chocolate chips". That's the literal value and matches the site's chips-to-flour ratio, but it may be a typo (flagged). Step 7's "drizzle rest of melted chocolate" refers to chocolate never melted earlier, so the ingredient reads "plus extra melted chocolate to drizzle".
- Time "30 minutes" (site) → "10 min + 1 hr chilling" (PDF).
- Description: "cacao powder, and chocolate protein powder" → "cocoa and protein powder" (the PDF allows vanilla or chocolate); "guilt-free" and "everything a homemade protein bar should be" dropped.
- Storage "Store in open with lid on the container - should last more than two weeks" → "Keep in a lidded container; they last more than two weeks." (The PDF version contains milk; see Flagged.)
- Benefits: "Mood & Craving Control" dropped; "With nearly 9g of protein" reworded.
- Source "My recipe" → "Neal's own recipe".
- Tags: VHP, LI, Dorm, HP, Jain, goated → **Vegetarian, Dorm Friendly**. Not High Protein (8.8 g). Not Dairy-Free: the PDF version adds milk, and chocolate chips and protein powder often contain dairy.

### Indian Kitchiri (raw 20) → `indian-kitchari`
- Title "Indian Kitchiri" → **"Indian Kitchari"**, and the description's "Kithchiri"/"kitchiri" → "kitchari". The raw record spells it three ways; "kitchari" is the common English spelling.
- "Makes four servings." → `servings: 4`.
- Benefits: "vitamins like iron, magnesium…" → "plus iron, magnesium…" (those are minerals).
- Tags: VHP, LI, HP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free** (7 g protein).

### Neal's Dal Makhani (raw 21) → `neals-dal-makhani`
- Same recipe as the PDF's **"Neal's Rajma"** (same ingredients, quantities, steps and nutrition). Merged: the site title is kept and the PDF title is flagged.
- Servings "4–6" from the PDF. Time "30 minutes active cooking and 90 minutes waiting time for pressure cooking" → "30 min active + 90 min pressure cooking".
- Description: "whole moong dal and kidney beans" → "whole moong and kidney beans (rajma)".
- Benefits: emoji removed; "Healthy Fats from Ghee" and "Nutrient-Dense" items dropped as overstated; the rest condensed.
- Source "My recipe" → "Neal's own recipe".
- Tags: HC, $10, VHP, Dorm, HP, Vegan, Jain, HH → **Vegetarian, High Protein, Under $10, Dorm Friendly**. **Not Vegan** (ghee is the only fat, plus optional cream or butter). **Not Jain** (onion, garlic, ginger).

### Bhindi Masala (raw 22) → `bhindi-masala`
- "8 -10" → "8–10"; "two 10-ounce bags" → "2 (10 oz) bags"; "--it's hot enough" → reworded.
- Tags: VHP, LI, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free**.

### Marinated Bean Salad (raw 23) → `marinated-bean-salad`
- Description "Simple easy to go meal!" → "A simple, easy grab-and-go meal: …" plus a short summary of the dish (written by us).
- **"2 tbsp avocado oil" was listed twice** under Salsa Verde. The steps use 1 tbsp (salad) + 2 tbsp (salsa), so the duplicate was removed.
- "2, 15oz cans" → "2 (15 oz) cans"; "6oz jar" → "1 (6 oz) jar". "sweetener" in step 1 → "maple syrup".
- Nutrition "n/a" → dropped.
- Tags: VHP, LI, Vegan, HH → **Vegetarian, Vegan, Dairy-Free**.

### Green Romesco and Couscous Salad with Roasted Zucchini (raw 24) → `green-romesco-couscous-salad`
- Description: "white bean and couscous salad" → "kidney bean and couscous salad" (the recipe uses kidney beans). "I add roasted zucchini…" → third person.
- "Diamond Crystal kosher salt (use half if using Morton's)" moved into the ingredient line. Salad oil: "3 tbsp … divided" plus a separate "2 tbsp extra-virgin olive oil" → the steps use 1 tbsp + "1–2 tbsp", so the second line was removed and the step says "the remaining 1–2 tbsp".
- Steps regrouped into 6; "My preferred way is…" → a parenthetical alternative.
- Cost "30-35$" → "$30–35". Source: empty → omitted.
- Tags: VHP, Vegan → **Vegetarian, Vegan, Dairy-Free** (10 g protein).

### Mushroom Zaatar Galette with Whipped Feta & Ricotta (raw 25) → `mushroom-zaatar-galette`
- Title "Zaatar" → "Za'atar" (matches the ingredient list).
- Cost "middle" → omitted. Source: empty → omitted.
- Steps: "Prepare the filling" / "Assemble and bake" headers merged into steps; added "garnish with herbs" to the last step (dill or mint is listed but unused).
- Tags: VHP, HP, HH → **Vegetarian** (9 g protein).

### This One-Pan Chicken Kadhai (raw 26) → `one-pan-chicken-kadhai`
- Title "This One-Pan Chicken Kadhai" → **"One-Pan Chicken Kadhai"**.
- Description "High Protein Indian Foods over 85g of Protein for just 597cals." → a full sentence with the same numbers. The nutrition is for the whole pan (250 g chicken); noted.
- Ingredients were one dash-separated line → a list; "Aamchur" → "amchur"; "Ginger" → "Fresh ginger, julienned, to garnish" (the steps use it that way).
- **Storage "1 week" → "Refrigerate for 3–4 days."** Food-safety guidance for cooked chicken is 3–4 days (flagged).
- Cost "20$ - 30$" → "$20–30". Benefits "High Protien" → "High protein".
- Tags: HP, SA, HH → **High Protein** (88 g).

### HEALTHY GREEK CHICKEN & RICE BOWL (raw 27) → `greek-chicken-rice-bowl`
- Title (all caps) → **"Greek Chicken & Rice Bowl"**; "Healthy" dropped.
- "For Cooking ½ tbsp olive oil" merged into the chicken oil line. "To Assemble" ingredients moved to the last step. "Kaizen rice" brand → "another low-carb rice".
- Time "35 min" → "35 min + 2 hr marinating" (step 1).
- **Storage "1-1.5 weeks" → "Refrigerate for 3–4 days."** (food safety; flagged).
- Health benefits "-" → omitted. Source: empty → omitted.
- Tags: HP, SA, HH → **High Protein** (51 g).

### Macro-Friendly Chicken Biryani Bowl (raw 28) → `chicken-biryani-bowl`
- "Optional spices (not tracked individually):" heading removed; the note moved to `nutritionNote`. "0% fat Greek yogurt" from the steps moved into the ingredient line. Garnish line added from the optional step.
- "110g cooked, skinless chicken" → "110 g skinless chicken" (the steps cook it, so "cooked" contradicted them).
- Cost "$5-6" → "$5–6". Servings "1".
- PDF cross-check: the PDF's "Chicken Biryani Bowl" is a condensed version; the site's fuller one was kept.
- Tags: $10, HP, SA, HH → **High Protein, Under $10**.

### Low-Carb Chicken & Mushroom Cabbage Rolls (raw 29) → `chicken-mushroom-cabbage-rolls`
- **Tagged "Vegan" on the site but made with ground chicken.** Removed.
- **Napa cabbage leaves were missing from the ingredients** even though the steps use them. Added "Napa cabbage leaves" (no quantity given; flagged). Sesame seeds (garnish in the last step) also added.
- Category "dinner/ snack" → **Dinner**. Submission date: empty → omitted.
- **Storage "1 week" → "Refrigerate for 3–4 days."** (food safety; flagged).
- Benefits "Low card, high fiber, high protien" → "Low carb", "High fiber", "High protein".
- Cost "8$" → "About $8".
- Tags: $10, HP, Vegan, SA, "low carb" → **Dairy-Free, High Protein, Under $10**.

### Crunchy Spicy Chickpea Bites (High-Protein Vegan Snack) (raw 30) → `crunchy-spicy-chickpea-bites`
- Title: "(High-Protein Vegan Snack)" removed. At 8.2 g per serving it doesn't meet the High Protein rule anyway.
- Description: "the ultimate high-protein, guilt-free snack" → "A crunchy vegan snack".
- Storage "1 month shelf" → "Keeps for up to 1 month at room temperature."
- Tags: $10, HP, Vegan, SA → **Vegetarian, Vegan, Dairy-Free, Under $10**.

### Foxtail Millet Pongal (raw 33) → `foxtail-millet-pongal`
- Time "Prep: 1 hour 10 minutes, Cook: 35 minutes, Total: 1 hour 45 minutes" → "1 hr 45 min (including 1 hr soaking)". Servings "4" (from the nutrition note).
- Steps: "Top with the cashews" added to the last step (they were fried and set aside, then never used).
- PDF cross-check: the PDF version differs (1 tsp pepper, 3 cups water, ghee optional, no cashews or green chilies). The site version matches its cited source (Archana's Kitchen) and is more complete, so it was kept.
- Tags: $10, VHP, SA, HH → **Vegetarian, Gluten-Free, Under $10**. Gluten-Free because the benefits say gluten-free (see Flagged about asafetida). Not High Protein (11 g).

### Pomegranate Chaat (raw 34) → `pomegranate-chaat`
- "2 Pomegranates, deseeded" → "seeded"; ingredient casing.
- Steps: "Prepare ingredients (5 minutes)" etc. → "Prepare (5 min)".
- Servings "4" (from the nutrition note).
- Tags: $10, 10min, VHP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10, Quick, Dorm Friendly**. Dorm Friendly from the PDF ("DORM FRIENDLY"). Not High Protein (2 g).

### Winter Protein Bowl (raw 35) → `winter-protein-bowl`
- A stray "Ingredients" heading was removed from inside the ingredient list. "(winter produce)" removed from the ingredient line. "½ tsp cumin" → "½ tsp cumin seeds" (step 1 sizzles seeds).
- Steps were "Heat oil (30 sec). Add cumin…" fragments → full sentences; "→" arrows → words.
- Cost "$10, depending on paneer/tofu brand\n(Quinoa, cauliflower, yogurt, and spices are inexpensive…)" → "About $10, depending on the paneer or tofu".
- Source: empty → "Family recipe" (assumed; flagged). Servings "1".
- Tags: $10, VHP, HP, SA, HH → **Vegetarian, High Protein, Under $10** (22–26 g).

### Chickpea Shakshuka (raw 36) → `chickpea-shakshuka`
- Author "Rohan" → **"Rohan Patel"** (PDF). Submission date: empty → omitted.
- Description: "This 10-Minute High-Protein Chickpea Shakshuka is" → "A comforting, one-pan meal…"; "truly", "incredibly" trimmed.
- Ingredient: "Feta and fresh parsley, to garnish (optional)" added (step 5 uses them).
- Steps: "Poach the Eggs (4 min)" and "Cover and Finish (4 min)" kept as two steps without the time labels (they overlap).
- PDF cross-check: the PDF version is different (1 onion, green chilies, turmeric, coriander, optional spinach, 25 minutes). Kept the site version, which has quantities. The PDF variant is flagged.
- Cost "Under $10 (approx. $4-$6, depending on the cost of eggs)" → "About $4–6, depending on eggs". Servings "1".
- Tags: $10, 10min, LI, HP, SA, HH → **Dairy-Free, High Protein, Under $10, Quick, Dorm Friendly**. Dorm Friendly from the description. Not Vegetarian (eggs; see Flagged).

### Aloo Palak (raw 37) → `aloo-palak`
- **The ingredient list had no quantities** ("Spinach, tomato, oil, potato…"). It was split into a list; quantities can't be recovered from the submission (flagged). "garlic red chili" was read as two items (garlic, red chili powder); "tumeric" → "turmeric". "Ground coriander" comes from "coriander" in a list of spices.
- Description: "a popular vegetarian dish in Southeast Asia" → **"across South Asia"**.
- Steps: blog asides ("Tedious I know, but washing greens has always made me feel calm…", "Tip: I use my food processor…") trimmed to the instructions.
- Nutrition "1 cup: around 110 calories, 4g of protein, 17g of carbs, 3.5G of fiber" → fields, with "Per cup."
- Source: `#aloo_palak` fragment removed.
- Tags: VHP → **Vegetarian** (4 g protein).

### Puda (raw 38) → `puda`
- Author "Rohan" → **"Rohan Patel"**. Submission date: empty → omitted.
- Description: "supercharges the classic Gujarati into" (missing noun) → "The classic Gujarati chickpea-flour pancake, supercharged…"; "designed for the Winter cookbook" and "serious-macro goals" trimmed.
- "(winter vegetable)" removed from ingredient lines.
- Cost "Under $10 (approx. $5-$6 per serving)" → "About $5–6 per serving". Time "10-12 minutes" → "10–12 min".
- Tags: $10, VHP, HP, SA, HH → **Vegetarian, High Protein, Under $10** (58.5 g).

### Carrot halwa | Gajar ka halwa (raw 39) → `gajar-ka-halwa`
- Title → **"Gajar ka Halwa"**.
- **Ingredients and steps disagreed.** The ingredients list "½ cup condensed milk", but the steps use "2 cups milk" and "half cup of sugar"; raisins are listed but never used. Now: "2 cups milk", "½ cup sugar (or ½ cup condensed milk)", and the raisins are fried with the nuts and used as garnish. "1/4 chopped nuts" (missing unit) → "¼ cup chopped nuts". Flagged.
- Steps: "roast your bits" → "roast the nuts"; "had half cup of sugar" → "Add the sugar"; "evapored" → "evaporated". The ghee in the steps (1 tbsp + 1 tbsp) adds up to more than the listed 1½ tbsp, so the second step says "the rest of the ghee".
- Description: "made of fresh carrots and milk that gets transformed into" → reworded.
- Tags: SA → **Vegetarian**.

### Pesara Pappu Vegetable Upma (raw 40) → `pesara-pappu-vegetable-upma`
- Quantities in words ("Half cup", "Eight to ten") → numbers. "dry roasted" moved from the ingredient to step 1 (it was in both). "cumin" → "cumin seeds".
- Benefits: "Cumin and ginger support digestion" → "Cumin supports digestion" (there's no ginger in this recipe).
- Source "My mom" → "Family recipe".
- PDF cross-check: the PDF version differs (1 cup semolina or millet rava, ¼ cup dal, carrots/peas/spinach, 25 minutes). Kept the site version; flagged.
- Tags: 10min, VHP, HP, SA, HH → **Vegetarian, Vegan, Dairy-Free, High Protein, Quick** (18 g; "oil or ghee" counts as vegan).

### Veg Kolhapuri (raw 41) → `veg-kolhapuri`
- Image file on the site was "Veg Kolhapur.jpg" (typo in the filename) → `veg-kolhapuri.webp`.
- "(microwave in water 60–90 sec to soften)" removed from the cashew line (it's step 1). Dried red chilies were listed but unused; added to step 2.
- Steps: "→" arrows → words.
- Source "My mom" → "Family recipe".
- PDF cross-check: the PDF version uses dry coconut and Kolhapuri masala instead of Kitchen King masala and cashews. Kept the site version; flagged.
- Tags: $10, VHP, LI, Vegan → **Vegetarian, Vegan, Dairy-Free, Under $10**.

### Gujarati Cauliflower & Peas Sabzi (Gobi Matar Shaak) (raw 42) → `gujarati-cauliflower-peas-sabzi`
- Title kept (the Gujarati name is useful for search).
- "1 tsp sugar (Gujarati style)" → "1 tsp sugar". Steps: "→" arrows → words.
- Cost "$4–$6 total" → "$4–6".
- Tags: $10, 10min, VHP, LI, Dorm, HP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10, Quick, Dorm Friendly**. Quick: 12–15 min. Not High Protein (5–6 g).

### High-Protein Winter Veg Moong Dal Chilla (raw 43) → `moong-dal-chilla`
- **The steps use a green chili that wasn't in the ingredients.** Added "1 green chili".
- "soaked 3–4 hours" moved from the ingredient to step 1; "(about ½ cup – winter produce)" → "(about ½ cup)"; "(for 4–5 chillas)" → `servings: "4–5 chillas"`.
- Time "20–25 minutes (plus 3–4 hours inactive soaking time for dal)" → "20–25 min + 3–4 hr soaking".
- Cost "Approximately $8 (most ingredients are pantry spices and lentils)." → "About $8".
- Tags: $10, VHP, LI, HP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10**. Not High Protein: 7 g per chilla, though the title says "High-Protein" (flagged).

### Quick & Healthy Moong dal sprouts salad (raw 44) → `moong-sprouts-salad`
- Title → **"Moong Sprouts Salad"** ("Quick & Healthy" dropped; casing fixed).
- "(winter fruit)" removed; "deseeded" → "seeded".
- Steps: the trailing "*" and "**" footnote markers (no footnotes) removed, and the last step reworded.
- Tags: $10, VHP, HP, Vegan, SA, HH → **Vegetarian, Vegan, Dairy-Free, Under $10, Quick** (15 min). Not High Protein (6 g).

## Added from the PDF (not on the site)

These 5 recipes are in the published 2025 cookbook but not on the site. They were added so that the index matches the flipbook. Ingredients, steps, nutrition and health-benefit tags are transcribed from the PDF; the PDF has no descriptions, so **the one-line descriptions were written by us**. Times are the PDF's. Servings are "1" where the PDF says so, which may be its template default (see the Servings note above). If you'd rather keep the index to the site's recipes only, delete these 5 entries.

- **Masala Egg Scramble with Spinach & Peas** → `masala-egg-scramble` (Nithya Mamalayan, family recipe, PDF p. 2). Breakfast. "1/4 CHOPPED ONION" → "¼ cup chopped onion" (unit assumed). Tags: **Dairy-Free, High Protein, Quick**.
- **Elaichi Winter Smoothie** → `elaichi-winter-smoothie` (Neal Parekh, "traditional Punjabi lassi techniques", p. 5). The PDF lists it under Breakfast; categorized as **Drink**. Tags: **Vegetarian, High Protein, Quick**.
- **Sheet-Pan Cauliflower & Chickpea Masala** → `sheet-pan-cauliflower-chickpea-masala` (Nithya Mamalayan, p. 11). Lunch. No quantities in the PDF. The oven temperature appears in step 3 ("BAKE 20 MINUTES AT 425°F"), so "Heat the oven to 425°F" was added as step 1. Tags: **Vegetarian, Vegan, Dairy-Free**.
- **Baked Masala Salmon** → `baked-masala-salmon` (Nithya Mamalayan, p. 18). Dinner. No quantities in the PDF. Tags: **High Protein**.
- **Date & Nut Ladoo** → `date-nut-ladoo` (Nithya Mamalayan, "traditional North Indian dish", p. 23). Snack (the PDF's section). Tags: **Vegetarian, Vegan, Dairy-Free, Quick** (ghee is optional).

PDF recipes that match site recipes are noted on those recipes above. Neal's Rajma (p. 17) = Neal's Dal Makhani.

## Porting to the site

Changes made when this data replaced the placeholder recipes on the site (2026-12-01).

**Images.** All 40 photos were resized to at most 1200 px on the long side (never enlarged), rotated per their EXIF orientation, and saved as WebP at quality 72 in `public/cookbook/recipes/<slug>.webp`. A one-off script did this with `sharp`; it isn't committed. Total size went from 14.2 MB to 3.9 MB. Five photos that were already small JPEGs grew slightly as WebP: Foxtail Millet Pongal 159 KB → 159 KB, Greek Chicken & Rice Bowl 124 → 164 KB, Pesara Pappu Upma 44 → 53 KB, Veg Kolhapuri 103 → 134 KB, Butternut Squash Curry 120 → 152 KB. The full-size originals are on the `claude/cookbook-recipes-data-backup` branch. Every `image` path changed from `/cookbook/<slug>.<ext>` to `/cookbook/recipes/<slug>.webp`.

**Prep and cook times.** The site's recipe type has optional `prepTime` and `cookTime`, shown under the total time. They were added only where the submitter gave a prep/cook split in the raw `cookingTime`, and each pair adds up to the total:

| Recipe | Raw `cookingTime` | `prepTime` | `cookTime` |
| --- | --- | --- | --- |
| Mutton Keema Aloo Cutlets | "15 mins cook time, 15 mins prep time" | 15 min | 15 min |
| Paneer Kathi Roll | raw 7: "30 mins(20 mins cook time, 10 mins prep time)" | 10 min | 20 min |
| Palak Paneer | raw 8: "45 minutes(30 mins cook time, 15 mins prep time)" | 15 min | 30 min |
| Sabudana Waffles | "10 min(plus 10 min prep time)" | 10 min | 10 min |
| Foxtail Millet Pongal | "Prep: 1 hour 10 minutes, Cook: 35 minutes, Total: 1 hour 45 minutes" | 1 hr 10 min | 35 min |

Not split:
- Pomegranate Chaat ("Prep: 10 minutes Total: 10 minutes"): all prep, so a split would only repeat the total.
- Neal's Dal Makhani ("30 minutes active … 90 minutes waiting time for pressure cooking"): that's active vs. waiting time, not prep vs. cook.

**Tips.** The type also has an optional `notes` (shown as Tips). None were added: the submissions' tips were already placed in the steps, storage or description, and moving them would be new editing.

## Flagged: please review

Things we couldn't settle from the data. Each one has a default in `recipes.json` that's easy to change.

1. **PDF-only recipes added.** The 5 recipes above weren't on the site, and 2 of them (Sheet-Pan Masala, Baked Masala Salmon) have no quantities. Keep, fill in, or delete?
2. **Paneer Kathi Roll attribution.** The site says Ariana Patel (source: ministryofcurry.com). The PDF says "Nithya Mamalayan: family recipe" with a spicecravings.com URL, but its ingredients match the site version. Kept Ariana Patel.
3. **Neal's Dal Makhani vs. Neal's Rajma.** The PDF retitled it "Neal's Rajma". Being moong + rajma rather than urad, the PDF title may be the intended one. Kept the site title.
4. **Neal Wasudev.** The site's photo map points both "Neal Parekh" and "Neal Wasudev" at the same image (`/neal.png`; no recipe uses it), and Neal Wasudev isn't in the PDF's contributor list. This could be a second Neal or a mistake. Kept as submitted for the two November recipes.
5. **Neal Parekh vs. "Neil Parekh".** The PDF's thank-you page says "Neil"; everywhere else says "Neal". Kept "Neal".
6. **Egg dishes aren't tagged Vegetarian** (Chickpea Shakshuka, Masala Egg Scramble). Many South Asian vegetarians don't eat eggs. If you'd rather count eggs as vegetarian, add the tag to those two.
7. **Dropped "Heart Health" and "South Asian Focused" tags.** They're on 29 and 36 of 43 records, and the whole site is about South Asian heart health, so they don't narrow anything. They could come back as a badge if you want them.
8. **Storage times for cooked chicken** were changed from 1 week (Chicken Kadhai, Cabbage Rolls) and 1–1.5 weeks (Greek Bowl) to 3–4 days, the standard food-safety guidance. Mushroom galette "1 week" and roasted chickpea bites "1 month at room temperature" were left as submitted but seem long.
9. **Nutrition that looks like the whole recipe, not a serving:** Sooji Upma (590 kcal, 23 g protein; this decides its High Protein tag), Lentil Dosas (800 kcal), Chicken Kadhai (noted as whole pan). Moong Dal Chilla's 7 g looks per chilla; its title says "High-Protein" but it isn't tagged.
10. **Completed or corrected steps** that you may want to check with the submitters: Mutton Keema Aloo Cutlets (from the source), Chickpea Chaat (ours), Sooji Upma (from the source), Gajar ka Halwa (milk/sugar vs. condensed milk; raisins), Tandoori Salmon (unused spices placed), Cheat's Black Dhal ("olive oil" → oil).
11. **Ingredients without quantities:** Aloo Palak (none at all), Napa cabbage in the Cabbage Rolls, and most PDF-only recipes.
12. **Possibly wrong amounts left as submitted:** Elaichi Lassi "3 tbsp cardamom powder" and "10 spoonfuls sugar" (spoon size unknown); Pomegranate Chaat "4 cucumbers" for 2 pomegranates; Smoked Eggplant Bharta "1 ½-inch ginger" read as ½ inch; Neal's Protein Bars "2/4 cup" chips read as ½ cup; Marinated Bean Salad lists a poblano in the salsa that the steps never use.
13. **Gluten-Free and asafetida.** Foxtail Millet Pongal is tagged Gluten-Free (the submitter says so), but store-bought asafetida (hing) is usually cut with wheat flour. Same for Sabudana Waffles if you add hing. The tag assumes gluten-free hing.
14. **Protein bars dairy.** The site said lactose-intolerant-friendly; the PDF version adds 1–2 tbsp milk. Not tagged Dairy-Free. Swap in a plant milk and dairy-free chips/protein to make it so.
15. **Diverging versions where the site was kept over the PDF:** Chickpea Shakshuka, Pesara Pappu Upma, Foxtail Millet Pongal, Veg Kolhapuri. The PDF versions are shorter and use different ingredients. The protein bars went the other way (PDF kept).
16. **Assumed sources:** Chickpea Chaat and Winter Protein Bowl had an empty source and are marked "Family recipe". Green Romesco, Mushroom Galette, Chicken Kadhai, Greek Bowl and Chicken Biryani Bowl had empty sources and show none.
17. **Missing submission dates:** Low-Carb Cabbage Rolls, Chickpea Shakshuka, Puda.
18. **Lunch vs. Dinner** categories are the submitters' choices and are somewhat arbitrary (e.g. Chicken Kadhai is Lunch, Chicken Biryani Bowl is Dinner).
19. **Chickpea Chaat has no photo.** The site picks some photos by the submitter's name, so Chickpea Chaat shows Jayani Pitta's Butternut Squash Curry photo. It's left without one. If there's a real chaat photo, add it.
