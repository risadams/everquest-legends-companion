# Item import — EQL Wiki cross-check report

Source: `https://eqlwiki.com/api.php` (`{{Itempage}}` statsblock + dropsfrom)  ·  generated 2026-12-19

The EQL Wiki is authoritative for Legends itemization. This validates the curated notable-gear
list against the wiki and surfaces the stats curated data does not yet carry (haste %, AC, damage/delay,
attributes, click/worn effects). Curated prose (notable/farm) is never touched — a human folds the
harvested numbers into gear.ts after reviewing the mismatches below.

## Summary

`farmable now?` = does the wiki drop zone (or a quest) exist in the live classic Atlas.
**no** ⇒ Legends currently sources it from a not-yet-live (e.g. Kunark) zone — do NOT relocate
the curated entry into a zone players cannot visit; correct stats only and leave a review flag.

| item | era | farmable now? | slot | drop zone | drop mob | flags | curated is missing |
|---|---|---|---|---|---|---|---|
| Fishbone Earring | Classic | yes | ears → EAR | qeynos-hills → Qeynos Hills | Hadden |  | Effect: Enduring Breath; DEX+3 |
| Gorilla Hide Leggings | Classic | yes | legs → LEGS | kerra-isle → Kerra Isle | Lord Gongo | MAGIC ITEM | AC 6; STR+3 DEX+4 CHA-8 |
| Screaming Mace | — | yes | weapon → PRIMARY SECONDARY | crushbone → — | — | MAGIC ITEM | 8/35 1H Blunt; Effect: Screaming Mace |
| Guise of the Deceiver | Classic | yes | face → FACE | lower-guk → Lower Guk | A ghoul assassin |  | AC 4; Effect: Illusion: Dark Elf; CHA+13 |
| Polished Granite Tomahawk | — | yes | weapon → PRIMARY SECONDARY | **highpass → Highpass Hold** | Grenix Mucktail | MAGIC ITEM | 6/26 1H Slashing; Effect: Berserker Strength |
| Collar of Undead Protection | Classic | yes | neck → NECK | upper-guk → Upper Guk | a froglok gaz squire | MAGIC ITEM | AC 5 |
| Bracer of the Forlorn | Classic | yes | wrist → WRIST | **the-warrens → The Warrens** | Prince Bragnar | MAGIC ITEM | AC 6; WIS+3 INT-1 MANA+5 |
| Etched Chitin Shield | Classic | yes | shield → SECONDARY | **the-warrens → The Warrens** | The Muglwump | MAGIC ITEM | AC 11; Effect: Rune I; HP+10 |
| Flowing Black Silk Sash | Classic | yes | waist → WAIST | lower-guk → Lower Guk | a frenzied ghoul | MAGIC ITEM | Haste 21% |
| Short Sword of the Ykesha | Classic | yes | weapon → PRIMARY SECONDARY | lower-guk → Lower Guk | the ghoul lord |  | 9/24 1H Slashing; Effect: Ykesha |
| Dark Mail Gauntlets | Classic | yes | hands → HANDS | lower-guk → Lower Guk | a ghoul sentinel | MAGIC ITEM | AC 10; DEX+5 MANA+50 |
| Adamantite Band | Classic | yes | fingers → FINGER | lower-guk → Lower Guk | **a reanimated hand (Lower Guk)** |  | HP+75 |
| Imbued Shield of Paineel | Classic | yes | shield → SECONDARY | **the-hole → The Hole** | Dartain the Lost | MAGIC ITEM | AC 22; Effect: Enduring Breath; STR+4 |
| Loam Encrusted Choker | Classic | yes | neck → NECK | **the-hole → The Hole** | Rocksoul | MAGIC ITEM | AC 3; STR+4 CHA+3 MANA+10 |
| Loam Encrusted Sleeves | Classic | yes | arms → ARMS | **the-hole → The Hole** | Bejeweled Elemental |  | AC 4; INT+5 MANA+5 |
| Cloak of Flames | Classic | yes | back → BACK | nagafens-lair → Nagafen's Lair | Lord Nagafen |  | Haste 36%; AC 10; AGI+9 DEX+9 HP+50 |
| Golden Efreeti Boots | Classic | yes | feet → FEET | nagafens-lair → Nagafen's Lair | Efreeti Lord Djarn | MAGIC ITEM | AC 5; WIS+9 INT+9 |
| Rubicite Breastplate | Classic | yes | chest → CHEST | cazic-thule → Cazic Thule | Avatar of Fear | MAGIC ITEM | AC 19 |
| White Dragonscale Armor (Vox) | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Black Dragonscale Armor (Nagafen) | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Plane of Fear Class Armor | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Plane of Hate Class Armor | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Iksar Berserker Club | Kunark | yes | weapon → PRIMARY SECONDARY | kurns-tower → Karnor's Castle, Kurn's Tower | Skeletal Caretaker, an undead jester | MAGIC ITEM | Haste 35%; 9/18 1H Blunt; Effect: Fleeting Fury; STR+4 WIS+4 INT-2 |
| Carrion Beetle Leggings | Kunark | yes | legs → LEGS | field-of-bone → Field of Bone | carrion queen | MAGIC ITEM | AC 7; AGI+5 |
| Shrunken Goblin Skull Earring | Kunark | yes | ears → EAR | warsliks-woods → Warsliks Woods | Grachnist the Destroyer | MAGIC ITEM | AC 3; Effect: Grim Aura |
| Targishin’s Bone Mask | Kunark | yes | face → FACE | field-of-bone → Field of Bone | Targishin |  | AC 12 |
| Sarnak Headguard | Kunark | yes | head → HEAD | **dalnir → Crypt of Dalnir** | The Kly | MAGIC ITEM | AC 15; WIS+2 HP+11 |
| Staff of the Dreaded Gaze | Kunark | yes | weapon → PRIMARY | kaesora → Kaesora | Xalgoz | MAGIC ITEM | 13/36 2H Blunt; Effect: Invoke Fear; INT+6 MANA+40 |
| Kunzar Cloak | Kunark | yes | back → BACK | kaesora → Kaesora, Karnor's Castle | spectral librarian, caller of Sathir |  | AC 7; STA+2 WIS+2 INT+2 |
| Fungus Covered Great Staff | Kunark | yes | weapon → PRIMARY | old-sebilis → Old Sebilis | **myconid spore king — Drop confirmed on December 12, 2026.** | MAGIC ITEM | 18/35 2H Blunt; Effect: Fungal Regrowth; WIS+8 INT+8 CHA-10 |
| Fungus Covered Scale Tunic | Kunark | yes | chest → CHEST | old-sebilis → Old Sebilis | Myconid Spore King |  | AC 21; Effect: Fungal Regrowth; STR+2 AGI-10 DEX-10 INT+2 |
| Robe of Living Fungus | Kunark | yes | chest → CHEST | old-sebilis → Old Sebilis | myconid spore king |  | AC 10; STA+12 DEX+4 WIS+8 |
| Deepwater Helm | Kunark | yes | head → HEAD | old-sebilis → Old Sebilis | crypt caretaker | MAGIC ITEM | AC 21; Effect: Daring |
| Lamentation | Kunark | yes | weapon → PRIMARY SECONDARY | old-sebilis → Old Sebilis | sebilite guardian |  | 10/19 1H Slashing; STR+6 STA+6 HP+100 |
| Larrikan’s Mask | Kunark | yes | face → FACE | old-sebilis → Old Sebilis | sebilite guardian | MAGIC ITEM | AC 6; Effect: Superior Camouflage |
| Tree Weave | Kunark | yes | chest → CHEST | dreadlands → Burning Woods, Dreadlands | a forest giant ancient, Gorgul Paclock, a mountain giant patriarch | MAGIC ITEM | AC 25; STR+10 |
| Throneblade of the Ykesha | Kunark | yes | weapon → PRIMARY | city-of-mist → City of Mist, Chardok | Lord Ghiosk, a Chokidai Fleshripper |  | 33/51 2H Slashing; Effect: Ykesha; STR+6 INT+6 |
| Helm of Rile | Kunark | yes | head → HEAD | karnors-castle → Karnor's Castle | Construct of Sathir |  | AC 9; STR+9 AGI+5 |
| Signet Ring of Lord Everling | Classic | yes | fingers → FINGER | nektropos-castle → Nektropos Castle | Lord Rikantus Everling |  | AC 10; STR+7 DEX+5 INT+7 HP+15 MANA+15 |
| Unstoppable Girdle | Classic | yes | waist → WAIST | nektropos-castle → Nektropos Castle | The Juggernaught |  | AC 15; STR+25 HP+35 |
| Necklace of Superiority | Kunark | **no** | neck → NECK | **karnors-castle → Charasis** | Drusella Sathir | MAGIC ITEM | AC 5; STR+5 STA+5 AGI+5 DEX+5 WIS+5 INT+5 CHA+5 HP+10 MANA+10 |
| Kunark Class Armor | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Cloak of Piety | Kunark | yes | back → BACK | old-sebilis → Old Sebilis | Trakanon | MAGIC ITEM | Haste 34%; AC 12; STR+12 WIS+12 INT+12 |
| Mana Robe | Kunark | yes | chest → CHEST | old-sebilis → Old Sebilis | Trakanon | MAGIC ITEM | AC 14; Effect: Mana Conversion; INT+8 MANA+500 |
| Dragon Hero Bracer | Kunark | yes | wrist → WRIST | skyfire-mountains → Dreadlands, Emerald Jungle, Skyfire Mountains, Timorous Deep | Gorenaire, Severilous, Talendor, Faydedar |  | AC 11; STR+10 AGI+5 |
| Shield of the Red Dragon | Kunark | yes | shield → SECONDARY | skyfire-mountains → Skyfire Mountains | Talendor | MAGIC ITEM | AC 25; STR+10 AGI-5 CHA+10 |
| Incarnadine Breastplate | Kunark | yes | chest → CHEST | chardok → Chardok | Overking Bathezid | MAGIC ITEM | AC 35; Effect: Gather Shadows; STR+15 DEX+15 INT+5 HP+25 |
| Ring of Unholy Conquest | Kunark | ? | fingers → FINGERS | veeshans-peak → — | — | NO TRADE | AC 15; STR+10 STA+10 INT+7 |
| Shroud of Veeshan | Kunark | yes | back → BACK | veeshans-peak → Veeshan's Peak | Phara Dar | NO TRADE | AC 15; STR+8 STA+8 AGI+8 DEX+8 WIS+12 INT+12 CHA+8 HP+55 MANA+110 |

## Mismatches to reconcile (10)

### Fishbone Earring
- classes (wiki): `ALL`

### Gorilla Hide Leggings
- classes (wiki): `ALL`

### Screaming Mace
- classes (wiki): `WAR CLR PAL RNG SHD DRU MNK BRD ROG SHM`

### Guise of the Deceiver
- classes (wiki): `BRD ROG`

### Polished Granite Tomahawk
- drop zone: curated `highpass` vs wiki **Highpass Hold**
- classes (wiki): `WAR PAL RNG SHD BRD ROG`

### Collar of Undead Protection
- classes (wiki): `ALL`

### Bracer of the Forlorn
- drop zone: curated `the-warrens` vs wiki **The Warrens**
- classes (wiki): `WAR CLR PAL SHD BRD`

### Etched Chitin Shield
- drop zone: curated `the-warrens` vs wiki **The Warrens**
- classes (wiki): `WAR CLR PAL RNG SHD DRU SHM`

### Flowing Black Silk Sash
- classes (wiki): `ALL`

### Short Sword of the Ykesha
- classes (wiki): `WAR PAL RNG SHD BRD ROG`

### Dark Mail Gauntlets
- classes (wiki): `WAR PAL RNG SHD BRD ROG`

### Adamantite Band
- drop mob: curated `Drops from a reanimated hand in Lower Guk; also a reward from the Call of Flame quest.` vs wiki **a reanimated hand (Lower Guk)**
- classes (wiki): `ALL`

### Imbued Shield of Paineel
- drop zone: curated `the-hole` vs wiki **The Hole**
- classes (wiki): `WAR CLR PAL SHD BRD`

### Loam Encrusted Choker
- drop zone: curated `the-hole` vs wiki **The Hole**
- classes (wiki): `NEC WIZ MAG ENC`

### Loam Encrusted Sleeves
- drop zone: curated `the-hole` vs wiki **The Hole**
- classes (wiki): `NEC WIZ MAG ENC`

### Cloak of Flames
- classes (wiki): `ALL`

### Golden Efreeti Boots
- classes (wiki): `ALL`

### Rubicite Breastplate
- classes (wiki): `WAR CLR PAL RNG SHD BRD ROG SHM`

### Iksar Berserker Club
- classes (wiki): `WAR CLR PAL RNG SHD DRU MNK BRD ROG SHM`

### Carrion Beetle Leggings
- classes (wiki): `WAR CLR PAL RNG SHD DRU MNK BRD ROG SHM`

### Shrunken Goblin Skull Earring
- classes (wiki): `ALL`

### Targishin’s Bone Mask
- classes (wiki): `ALL`

### Sarnak Headguard
- drop zone: curated `dalnir` vs wiki **Crypt of Dalnir**
- classes (wiki): `WAR CLR PAL SHD BRD`

### Staff of the Dreaded Gaze
- classes (wiki): `NEC`

### Kunzar Cloak
- classes (wiki): `ALL`

### Fungus Covered Great Staff
- drop mob: curated `myconid-spore-king` vs wiki **myconid spore king — Drop confirmed on December 12, 2026.**
- classes (wiki): `ALL`

### Fungus Covered Scale Tunic
- classes (wiki): `WAR CLR PAL RNG SHD DRU MNK BRD ROG SHM`

### Robe of Living Fungus
- classes (wiki): `CLR DRU MNK`

### Deepwater Helm
- classes (wiki): `PAL`

### Lamentation
- classes (wiki): `WAR RNG SHD`

### Larrikan’s Mask
- classes (wiki): `ALL`

### Tree Weave
- classes (wiki): `WAR CLR PAL RNG SHD DRU MNK BRD ROG SHM`

### Throneblade of the Ykesha
- classes (wiki): `WAR PAL RNG SHD BER`

### Helm of Rile
- classes (wiki): `ALL`

### Signet Ring of Lord Everling
- classes (wiki): `SHD NEC WIZ MAG ENC`

### Unstoppable Girdle
- classes (wiki): `BER, WAR`

### Necklace of Superiority
- drop zone: curated `karnors-castle` vs wiki **Charasis**
- classes (wiki): `ALL`

### Cloak of Piety
- classes (wiki): `ALL`

### Mana Robe
- classes (wiki): `NEC WIZ MAG ENC`

### Dragon Hero Bracer
- classes (wiki): `WAR CLR PAL RNG SHD MNK BRD ROG SHM BST BER`

### Shield of the Red Dragon
- classes (wiki): `WAR CLR PAL RNG SHD DRU BRD ROG SHM`

### Incarnadine Breastplate
- classes (wiki): `WAR SHD`

### Ring of Unholy Conquest
- classes (wiki): `ALL`

### Shroud of Veeshan
- classes (wiki): `ALL`
