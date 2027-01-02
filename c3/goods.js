/* Names and effects of goods, made by a script. Each line: number, name (effect), type i g e, weight, numbers of gear. After the empty line: set effects. A window sends numbers, C3G.open(D) puts the texts in: C3G.open turns D.buy and D.sell rows [number, price, left, {h: has, b: in storage, s: stock number, g: more about the gear}] and D.sets into what the windows know */
(()=>{const T=`501	Red Potion (recovers 45 to 65 HP)	i	7
502	Orange Potion (recovers 105 to 145 HP)	i	10
503	Yellow Potion (recovers 175 to 235 HP)	i	13
504	White Potion (recovers 325 to 405 HP)	i	15
505	Blue Potion (recovers 40 to 60 SP)	i	15
506	Green Potion (cures poison, silence, blindness, confusion and hallucination)	i	7
507	Red Herb (recovers 18 to 28 HP)	i	3
508	Yellow Herb (recovers 38 to 58 HP)	i	5
509	White Herb (recovers 75 to 115 HP)	i	7
510	Blue Herb (recovers 15 to 30 SP)	i	7
511	Green Herb (cures poison)	i	3
512	Apple (recovers 16 to 22 HP)	i	2
513	Banana (recovers 17 to 21 HP)	i	2
514	Grape (recovers 10 to 15 SP)	i	2
515	Carrot (recovers 18 to 20 HP)	i	2
516	Potato (recovers 15 to 23 HP)	i	2
517	Meat (recovers 70 to 100 HP)	i	15
518	Honey (recovers 70 to 100 HP and 20 to 40 SP)	i	10
519	Milk (recovers 27 to 37 HP)	i	3
520	Hinalle Leaflet (recovers 175 to 235 HP)	i	1
521	Aloe Leaflet (recovers 325 to 405 HP)	i	2
522	Mastela Fruit (recovers 400 to 600 HP)	i	3
523	Holy Water (cures curse)	i	3
525	Panacea (cures poison, silence, blindness, confusion, curse and hallucination)	i	10
526	Royal Jelly (cures poison, silence, blindness, confusion and curse · recovers 325 to 405 HP and 40 to 60 SP)	i	15
528	Monster's Feed (recovers 72 to 108 HP)	i	15
529	Candy (recovers 45 to 65 HP)	i	3
530	Candy Cane (recovers 105 to 145 HP)	i	4
531	Apple Juice (recovers 25 to 35 HP)	i	4
532	Banana Juice (recovers 26 to 34 HP)	i	4
533	Grape Juice (recovers 15 to 25 SP)	i	4
534	Carrot Juice (recovers 27 to 33 HP)	i	4
535	Pumpkin (recovers 19 HP)	i	2
536	Ice Cream (recovers 105 to 145 HP · 25% chance: frozen solid for 10 s)	i	8
537	Pet Food (recovers 50 to 90 HP)	i	1
538	Well-baked Cookie (recovers 160 to 200 HP)	i	3
539	Piece of Cake (recovers 270 to 330 HP)	i	10
540	Falcon Food (recovers 185 to 225 HP)	i	5
541	PecoPeco Food (recovers 325 to 405 HP)	i	5
542	Festival Cookie (recovers 325 to 405 HP)	i	1
543	Festival Rainbow Cake (recovers 325 to 405 HP)	i	1
544	Raw Fish (recovers 25 to 60 HP)	i	3
545	Slim Red Potion (recovers 45 to 65 HP)	i	2
546	Slim Yellow Potion (recovers 175 to 235 HP)	i	3
547	Slim White Potion (recovers 325 to 405 HP)	i	5
548	Cheese (recovers 10 to 15 SP)	i	5
549	Yam (recovers 50 to 100 HP · 15% chance: stun for 3 s)	i	8
550	Rice Cake (recovers 10 to 15 HP)	i	1
554	Mochi (recovers 105 to 145 HP · Stun for 3 s · 15% chance: blindness for 2 s)	i	8
555	Traditional Rice Cake (recovers 105 to 145 HP)	i	2
556	Rice Cake Stick (recovers 20 to 25 HP)	i	1
557	Neatly Sliced Rice Cake (recovers 25 to 30 HP)	i	1
560	Handmade White Chocolate (recovers 50 HP and 50 SP)	i	8
561	White Chocolate (recovers 50 HP and 50 SP)	i	8
562	Doublecrust Swiss Fondue (recovers 70 to 100 HP)	i	15
563	Doublecrust Swiss Fondue (recovers 375 to 445 HP)	i	15
565	Vita500 (recovers 142 to 274 HP)	i	10
566	Tom Yum Goong (cures poison, silence, blindness, confusion, curse and hallucination · recovers 244 to 350 HP and 10 to 30 SP)	i	15
567	Shrimp (recovers 117 to 192 HP)	i	4
568	Lemon (recovers 10 to 20 SP)	i	4
570	Lucky Candy (recovers 45 to 65 HP)	i	3
571	Lucky Candy Cane (recovers 105 to 145 HP)	i	4
572	Lucky Cookie (recovers 160 to 200 HP)	i	3
573	Chocolate Drink (cures poison, silence, blindness, confusion, curse and hallucination · recovers 330 to 410 HP and 45 to 65 SP)	i	15
574	Egg (recovers 33 to 42 HP)	i	3
576	Prickly Fruit (recovers 150 to 300 HP and 20 to 30 SP)	i	6
577	Bag of Grain (recovers 60 to 70 HP)	i	2
578	Strawberry (recovers 16 to 28 SP)	i	2
579	Fresh Fish (recovers 100 to 150 HP)	i	2
580	Bread (recovers 50 to 90 HP)	i	2
581	Edible Mushroom (recovers 20 to 30 HP)	i	2
582	Orange (recovers 10 to 20 HP and 10 to 20 SP)	i	2
583	Ketupat Sayur (cures poison, silence, blindness, confusion, curse and hallucination · recovers 325 to 405 HP and 40 to 60 SP)	i	15
584	Fish Cake Soup (recovers 40 to 70 HP)	i	6
585	Brusti (recovers 15 to 20 HP · Casts Magnificat Lv 3)	i	4
586	Mother's Cake (recovers 325 to 405 HP)	i	10
587	Red Prickly Fruit (recovers 270 to 330 HP and 20 to 30 SP)	i	6
588	Spaghetti (recovers 40 to 70 HP)	i	10
589	Pizza (recovers 375 to 445 HP)	i	15
590	Pretzel (recovers 50 to 90 HP)	i	2
596	Cute Strawberry-Choco (recovers 1 to 100 SP)	i	10
597	Lovely Choco-Tart (recovers 10 to 400 HP)	i	10
598	Light Red Potion (recovers 45 to 65 HP)	i	1
599	Light Orange Potion (recovers 105 to 145 HP)	i	1
601	Fly Wing (jumps to a random place on the map)	i	5
602	Butterfly Wing (back to the save point)	i	5
603	Old Blue Box (something unknown is inside)	i	20
604	Dead Branch (calls a monster out of the group branch of dead tree)	i	5
605	Anodyne (casts Endure Lv 1)	i	10
606	Aloevera (casts Provoke Self Lv 1)	i	10
607	Yggdrasil Berry (recovers 100% HP and 100% SP)	i	30
608	Yggdrasil Seed (recovers 50% HP and 50% SP)	i	30
609	Amulet	i	10		Amulet (material for arrows, Soul Haunted Bread and Immortal Stew)
610	Yggdrasil Leaf (raises a fallen person, Resurrection Lv 1)	i	10
612	Mini Furnace (opens the workbench, level 21)	i	20
613	Iron Hammer (opens the workbench, level 1)	i	20
614	Golden Hammer (opens the workbench, level 2)	i	30
615	Oridecon Hammer (opens the workbench, level 3)	i	40
616	Old Card Album (something unknown is inside)	i	5
617	Old Purple Box (something unknown is inside)	i	20
618	Worn Out Scroll	i	2
619	Unripe Apple (A gift that Poring loves, it helps to win one as a pet)	i	5
620	Orange Juice (A gift that Drops loves, it helps to win one as a pet)	i	5
621	Bitter Herb (A gift that Poporing loves, it helps to win one as a pet)	i	5
622	Rainbow Carrot (A gift that Lunatic loves, it helps to win one as a pet)	i	5
623	Earthworm the Dude (A gift that Picky loves, it helps to win one as a pet)	i	5
624	Rotten Fish (A gift that Chonchon loves, it helps to win one as a pet)	i	5
625	Rusty Iron (A gift that Steel Chonchon loves, it helps to win one as a pet)	i	5
626	Monster Juice (A gift that Hunter Fly loves, it helps to win one as a pet)	i	5
627	Sweet Milk (A gift that Savage Babe loves, it helps to win one as a pet)	i	5
628	Well-Dried Bone (A gift that Baby Desert Wolf loves, it helps to win one as a pet)	i	5
629	Singing Flower (A gift that Rocker loves, it helps to win one as a pet)	i	5
630	Dew Laden Moss (A gift that Spore loves, it helps to win one as a pet)	i	5
631	Deadly Noxious Herb (A gift that Poison Spore loves, it helps to win one as a pet)	i	5
632	Fatty Chubby Earthworm (A gift that Peco Peco loves, it helps to win one as a pet)	i	5
633	Sweet Potato (A gift that Smokie loves, it helps to win one as a pet)	i	5
634	Tropical Banana (A gift that Yoyo loves, it helps to win one as a pet)	i	5
635	Orc Trophy (A gift that Orc Warrior loves, it helps to win one as a pet)	i	5
636	No Recipient (A gift that Munak loves, it helps to win one as a pet)	i	5
637	Old Broom (A gift that Dokebi loves, it helps to win one as a pet)	i	5
638	Silver Knife of Chastity (A gift that Sohee loves, it helps to win one as a pet)	i	5
639	Armlet of Obedience (A gift that Isis loves, it helps to win one as a pet)	i	5
640	Shining Stone (A gift that Petite loves, it helps to win one as a pet)	i	5
641	Contract in Shadow (A gift that Deviruchi loves, it helps to win one as a pet)	i	5
642	Book of the Devil (A gift that Baphomet Jr. loves, it helps to win one as a pet)	i	5
644	Gift Box (something unknown is inside)	i	20
645	Concentration Potion (attack speed +4 × AGI / 200, Concentration for 30 min)	i	10
656	Awakening Potion (attack speed +6 × AGI / 200, Awakening for 30 min)	i	15
657	Berserk Potion (attack speed +9 × AGI / 200, Berserk for 30 min)	i	20
658	Union of Tribe (gives the guild 500000 to 1000000 EXP)	i	50
659	Her Heart (A gift that Bongun loves, it helps to win one as a pet)	i	5
660	Forbidden Red Candle (A gift that Zealotus loves, it helps to win one as a pet)	i	5
661	Soft Apron (A gift that Alice loves, it helps to win one as a pet)	i	5
662	Authoritative Badge (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 3 min)	i	3
664	Gift Box (something unknown is inside)	i	20
665	Gift Box (something unknown is inside)	i	20
666	Gift Box (something unknown is inside)	i	20
667	Gift Box (something unknown is inside)	i	20
669	Tempting Rice-Cake Soup (recovers 10% HP and 10% SP)	i	10
673	Bronze Coin (counts something, RouletteBronze, 2 times)	i	4
678	Poison Bottle (for Assassin Cross or for Guillotine Cross and its 4th job: deadly poison for 60 s · attack speed +9 × AGI / 200, the strongest for 60 s · Not for Assassin Cross, not for Guillotine Cross and its 4th job: takes 100% of max HP, takes 100% of max SP)	i	10
679	Pilule (10% chance: deadly poison for 10 s · Poison for 50 s)	i	30
681	Sweet Memory of Marriage (when married: a change of clothes, only looks for 10 min)	i	1
684	Durian (ATK +10 for 60 s · MATK +10, not shown in the window for 60 s)	i	30
685	Ramadan (recovers 100% HP and 50% SP)	i	30
686	Level 3 Earth Spike (casts Earth Spike Lv 3)	i	1
687	Level 5 Earth Spike (casts Earth Spike Lv 5)	i	1
688	Level 3 Cold Bolt (casts Cold Bolt Lv 3)	i	1
689	Level 5 Cold Bolt (casts Cold Bolt Lv 5)	i	1
690	Level 3 Fire Bolt (casts Fire Bolt Lv 3)	i	1
691	Level 5 Fire Bolt (casts Fire Bolt Lv 5)	i	1
692	Level 3 Lightening Bolt (casts Lightning Bolt Lv 3)	i	1
693	Level 5 Lightening Bolt (casts Lightning Bolt Lv 5)	i	1
694	Level 3 Soul Strike (casts Soul Strike Lv 3)	i	1
695	Level 5 Soul Strike (casts Soul Strike Lv 5)	i	1
696	Level 1 Fire Ball (casts Fire Ball Lv 1)	i	1
697	Level 5 Fire Ball (casts Fire Ball Lv 5)	i	1
698	Level 1 Fire Wall (casts Fire Wall Lv 1)	i	1
699	Level 5 Fire Wall (casts Fire Wall Lv 5)	i	1
700	Level 1 Frost Diver (casts Frost Diver Lv 1)	i	1
7037	Coupon	i	0
9894	[Scroll] Adrenaline Lv.5 Scroll (casts Adrenaline Rush Lv 5)	i	1
9895	[Scroll] Abrasive (critical +30 for 5 min)	i	1
9909	[Scroll] Ex Def Potion (DEF +3% for 30 min · MDEF +3% for 30 min)	i	1
11500	Light Yellow Potion (recovers 175 to 235 HP)	i	1
11501	Light White Potion (recovers 325 to 405 HP)	i	1
11502	Light Blue Potion (recovers 40 to 60 SP)	i	1
11506	Fanta Orange (recovers 50 to 70 HP and 10 to 12 SP)	i	1
11507	Fanta Grape (recovers 50 to 70 HP and 10 to 12 SP)	i	1
11508	Karada Meguricha (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11509	Black Tea Kochakaden (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11510	Coca Cola Zero (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11511	Diet Coca Cola (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11512	Coca Cola (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11513	Protect Neck Candy (recovers 5 to 25 HP)	i	0.1
11515	Coconut (recovers 300 to 400 HP · With Little Robot Know-It-All worn: goes to Dimensional Rift)	i	12
11516	Asai Fruit (recovers 16 to 22 HP)	i	2
11517	Puri Potion (recovers 400 to 600 HP)	i	10
11519	Beef Toast (recovers 170 to 250 HP)	i	4
11527	Baklava (recovers 1200 HP and 440 SP)	i	60
11528	Kanafeh (recovers 300 HP and 240 SP)	i	20
11529	Maamoul (recovers 120 HP and 60 SP)	i	10
11530	Jujube (recovers 30 HP)	i	10
11531	Coffee (recovers 10 SP)	i	10
11532	Nasi Goreng (recovers 17 to 23 HP)	i	2
11533	Satay (recovers 17 to 23 HP)	i	2
11534	Coconut Juice (recovers 17 to 23 HP)	i	5
11535	Almond Chocolate (recovers 8 to 16 SP)	i	20
11538	Fresh Octopus Legs (recovers 35 to 60 HP and 5 to 10 SP)	i	3
11550	Pumpkin Cake (recovers 5% HP and 5% SP)	i	4
11563	Hot Tea (recovers 100 SP · With Little Robot Know-It-All worn: goes to Lutie, the Snow Village)	i	2
11564	Sweet Canape (recovers 1000 HP)	i	2
11568	Red Slim Potion (recovers 45 to 65 HP)	i	2
11571	Green Potion (cures poison, silence, blindness and confusion)	i	7
11573	White Slim Potion (recovers 325 to 405 HP)	i	5
11574	Yellow Slim Potion (recovers 175 to 235 HP)	i	3
11578	Candy Bar (recovers 105 to 145 HP)	i	4
11580	Candy (recovers 45 to 65 HP)	i	3
11586	Hand-made White Chocolate (recovers 50 HP and 50 SP)	i	8
11588	Fresh Strawberries (recovers 32 to 56 HP and 16 to 28 SP)	i	1
11589	Cold Snow Cone (recovers 5% HP and 5% SP)	i	5
11590	Skewer No.5 (recovers 760 to 810 HP and 10 SP)	i	30
11592	Trans Candy Red (recovers 45 HP · Looks like Bloody Murderer for 10 min: Max HP +20%)	i	3
11593	Trans Candy Blue (recovers 45 HP · Looks like Bathory for 10 min: Max SP +20%)	i	3
11594	Trans Candy Yellow (recovers 45 HP · Looks like Jakk for 10 min: HP from Pumpkin +2000% · HP from Cookie Bat +2000%)	i	3
11595	Trans Candy Green (recovers 45 HP · Looks like Quve for 10 min: Hit +20 · Critical +20 · Flee +30)	i	3
11596	Blood In Skull (recovers 600 to 800 HP)	i	5
11597	Iron Worm	i	1
11598	Bitter Cacao Bean	i	0
11599	Superstar Potion	i	1
11600	Shining Holy Water (recovers 1000 HP, always the same · Damage taken from the episode 16 DEF group -10% for 3 min)	i	1.5
11601	Delicious Anchovy (recovers 30 to 46 HP)	i	2
11602	Catnip Fruit (recovers 36 to 40 HP)	i	0.1
11616	Delicious Meat (recovers 100 to 150 HP)	i	5
11620	Bear Rope	i	1
11621	Red Syrup (recovers 325 HP · Lv 60)	i	7		Red Syrup (recovers 325 HP)
11622	Yellow Syrup (recovers 900 HP · Lv 60)	i	10		Yellow Syrup (recovers 900 HP)
11623	White Syrup (recovers 1800 HP · Lv 60)	i	14		White Syrup (recovers 1800 HP)
11624	Blue Syrup (recovers 180 SP · Lv 60)	i	10		Blue Syrup (recovers 180 SP)
11626	Recooked Melon Bread (cures blindness, hallucination, confusion, silence, poison, curse, bleeding, dpoison, fear and decagi · recovers 325 HP and 80 SP)	i	3
11701	Girl's Bouquet (recovers 105 to 145 HP)	i	5
11704	Ketupat (recovers 70 to 90 HP)	i	1
11708	Fore Flank Sirloin (recovers 30 to 50 HP and 1 to 5 SP)	i	10
11709	Fanta Zero Lemon (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11710	Sakura Mist (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11711	Sakura Milk Tea (recovers 50 to 70 HP and 10 to 12 SP)	i	10
11712	Flower (recovers 50 to 70 HP and 10 to 12 SP)	i	10
12000	Level 5 Frost Diver (casts Frost Diver Lv 5)	i	1
12001	Level 3 Heal (casts Heal Lv 3)	i	1
12002	Level 5 Heal (casts Heal Lv 5)	i	1
12003	Level 1 Teleport (jumps to a random place on the map)	i	1
12004	Quiver (gives 500 Arrow)	i	25
12006	Steel Arrow Quiver (gives 500 Steel Arrow)	i	25
12007	Oridecon Arrow Quiver (gives 500 Oridecon Arrow)	i	25
12008	Fire Arrow Quiver (gives 500 Fire Arrow)	i	25
12010	Wind Arrow Quiver (gives 500 Arrow of Wind)	i	25
12011	Stone Arrow Quiver (gives 500 Stone Arrow)	i	25
12012	Crystal Arrow Quiver (gives 500 Crystal Arrow)	i	25
12016	Speed Potion (walking speed +50%, only the highest counts; beside Increase AGI and the like only the higher one for 5 s)	i	10
12017	Slow Potion (walking speed much lower for 5 s)	i	10
12018	Firecracker	i	2
12019	Holy Egg (raises a fallen person, Resurrection Lv 2)	i	15
12020	Cursed Water (casts Weapon Enchantment Lv 8)	i	3
12023	Wrapped Box (something unknown is inside)	i	20
12024	Red Pouch (calls a monster out of the group red pouch of surprise)	i	5
12025	Dano Festival Egg (something unknown is inside)	i	20
12026	Dano Festival Egg (something unknown is inside)	i	20
12027	Giggling Box (recovers 9% of max HP · 30% chance: curse for 30 s)	i	20
12028	Box of Thunder (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 20 s)	i	20
12029	Box of Gloom (casts Improve Concentration Lv 1)	i	20
12030	Box of Resentment (ATK +20 for 60 s)	i	20
12031	Box of Drowsiness (MATK +20, not shown in the window for 60 s)	i	20
12032	Box of Storms (casts Weapon Enchantment Lv 2)	i	20
12033	Box of Sunlight (sees hidden and cloaked ones for 30 s)	i	20
12034	Box of Panting (gives 9% of max SP · 30% chance: silence for 30 s)	i	20
12040	Stone of Sage (lets the homunculus evolve)	i	30
12041	Fried Grasshopper Legs (STR +1 for 20 min · recovers 5% of max HP)	i	5
12042	Seasoned Sticky Webfoot (STR +2 for 20 min · recovers 5% of max HP)	i	5
12043	Bomber Steak (STR +3 for 20 min · recovers 5% of max HP)	i	5
12044	Herb Marinade Beef (STR +4 for 20 min · recovers 5% of max HP)	i	5
12045	Lutie Lady's Pancake (STR +5 for 20 min · recovers 10% of max HP)	i	5
12046	Grape Juice Herbal Tea (INT +1 for 20 min · Gives 5% of max SP)	i	5
12047	Autumn Red Tea (INT +2 for 20 min · Gives 5% of max SP)	i	5
12048	Honey Herbal Tea (INT +3 for 20 min · Gives 5% of max SP)	i	5
12049	Morocc Fruit Wine (INT +4 for 20 min · Gives 5% of max SP)	i	5
12050	Mastela Fruit Wine (INT +5 for 20 min · Gives 10% of max SP)	i	5
12051	Steamed Crab Nippers (VIT +1 for 20 min · recovers 5% of max HP)	i	5
12052	Assorted Seafood (VIT +2 for 20 min · recovers 5% of max HP)	i	5
12053	Clam Soup (VIT +3 for 20 min · recovers 5% of max HP)	i	5
12054	Seasoned Jellyfish (VIT +4 for 20 min · recovers 5% of max HP)	i	5
12055	Spicy Fried Bao (VIT +5 for 20 min · recovers 10% of max HP)	i	5
12056	Frog Egg Squid Ink Soup (AGI +1 for 20 min · recovers 3% of max HP, gives 1% of max SP)	i	5
12057	Smooth Noodle (AGI +2 for 20 min · recovers 3% of max HP, gives 1% of max SP)	i	5
12058	Tentacle Cheese Gratin (AGI +3 for 20 min · recovers 3% of max HP, gives 1% of max SP)	i	5
12059	Lutie Cold Noodle (AGI +4 for 20 min · recovers 3% of max HP, gives 1% of max SP)	i	5
12060	Steamed Bat Wing in Pumpkin (AGI +5 for 20 min · recovers 6% of max HP, gives 2% of max SP)	i	5
12061	Honey Grape Juice (DEX +1 for 20 min · recovers 2% of max HP, gives 2% of max SP)	i	5
12062	Chocolate Mousse Cake (DEX +2 for 20 min · recovers 2% of max HP, gives 2% of max SP)	i	5
12063	Fruit Mix (DEX +3 for 20 min · recovers 2% of max HP, gives 2% of max SP)	i	5
12064	Cream Sandwich (DEX +4 for 20 min · recovers 2% of max HP, gives 2% of max SP)	i	5
12065	Green Salad (DEX +5 for 20 min · recovers 5% of max HP, gives 5% of max SP)	i	5
12066	Fried Monkey Tails (LUK +1 for 20 min · recovers 3% of max HP, gives 2% of max SP)	i	5
12067	Mixed Juice (LUK +2 for 20 min · recovers 3% of max HP, gives 2% of max SP)	i	5
12068	Fried Sweet Potato (LUK +3 for 20 min · recovers 4% of max HP, gives 2% of max SP)	i	5
12069	Steamed Ancient Lips (LUK +4 for 20 min · recovers 4% of max HP, gives 2% of max SP)	i	5
12070	Fried Scorpion Tails (LUK +5 for 20 min · recovers 5% of max HP, gives 2% of max SP)	i	5
12071	Shiny Marinade Beef (STR +6 for 20 min · recovers 10% of max HP, gives 2% of max SP)	i	5
12072	Whole Roast (STR +7 for 20 min · recovers 10% of max HP, gives 4% of max SP)	i	5
12073	Bearfoot Special (STR +8 for 20 min · recovers 15% of max HP, gives 6% of max SP)	i	5
12074	Tendon Satay (STR +9 for 20 min · recovers 15% of max HP, gives 8% of max SP)	i	5
12075	Steamed Tongue (STR +10 for 20 min · recovers 20% of max HP, gives 20% of max SP)	i	5
12076	Red Mushroom Wine (INT +6 for 20 min · recovers 2% of max HP, gives 10% of max SP)	i	5
12077	Special Royal Jelly Herbal Tea (INT +7 for 20 min · recovers 4% of max HP, gives 10% of max SP)	i	5
12078	Royal Family Tea (INT +8 for 20 min · recovers 6% of max HP, gives 10% of max SP)	i	5
12079	Tristan XII (INT +9 for 20 min · recovers 8% of max HP, gives 15% of max SP)	i	5
12080	Dragon Breath Cocktail (INT +10 for 20 min · recovers 10% of max HP, gives 20% of max SP)	i	5
12081	Awfully Bitter Bracer (VIT +6 for 20 min · recovers 13% of max HP)	i	5
12082	Sumptuous Feast (VIT +7 for 20 min · recovers 16% of max HP)	i	5
12083	Giant Burito (VIT +8 for 20 min · recovers 19% of max HP)	i	5
12084	Ascending Dragon Soup (VIT +9 for 20 min · recovers 22% of max HP)	i	5
12085	Immortal Stew (VIT +10 for 20 min · recovers 25% of max HP)	i	5
12086	Chile Shrimp Gratin (AGI +6 for 20 min · recovers 7% of max HP, gives 2% of max SP)	i	5
12087	Steamed Alligator with Vegetable (AGI +7 for 20 min · recovers 8% of max HP, gives 2% of max SP)	i	5
12088	Incredibly Spicy Curry (AGI +8 for 20 min · recovers 9% of max HP, gives 2% of max SP)	i	5
12089	Special Meat Stew (AGI +9 for 20 min · recovers 10% of max HP, gives 2% of max SP)	i	5
12090	Steamed Desert Scorpions (AGI +10 for 20 min · recovers 15% of max HP, gives 5% of max SP)	i	5
12091	Peach Cake (DEX +6 for 20 min · recovers 5% of max HP, gives 6% of max SP)	i	5
12092	Soul Haunted Bread (DEX +7 for 20 min · recovers 5% of max HP, gives 7% of max SP)	i	5
12093	Special Toast (DEX +8 for 20 min · recovers 5% of max HP, gives 8% of max SP)	i	5
12094	Heavenly Fruit Juice (DEX +9 for 20 min · recovers 5% of max HP, gives 9% of max SP)	i	5
12095	Hwergelmir's Tonic (DEX +10 for 20 min · recovers 10% of max HP, gives 10% of max SP)	i	5
12096	Lucky Soup (LUK +6 for 20 min · recovers 6% of max HP, gives 3% of max SP)	i	5
12097	Assorted Shish Kebob (LUK +7 for 20 min · recovers 7% of max HP, gives 3% of max SP)	i	5
12098	Strawberry Flavored Rice Ball (LUK +8 for 20 min · recovers 9% of max HP, gives 3% of max SP)	i	5
12099	Blood Flavored Soda (LUK +9 for 20 min · recovers 10% of max HP, gives 4% of max SP)	i	5
12100	Cooked Nine Tail's Tails (LUK +10 for 20 min · recovers 14% of max HP, gives 8% of max SP)	i	5
12101	Citron (flee +30 for 3 min)	i	30
12102	Grilled Skewer (hit +30 for 3 min)	i	30
12103	Bloody Branch (calls a monster out of the group bloody dead branch)	i	20
12104	Random Quiver (something unknown is inside)	i	20
12105	Taming Gift Set (something unknown is inside, 3 times)	i	20
12106	Jewelry Box (something unknown is inside)	i	20
12107	Wrapped Mask (something unknown is inside)	i	20
12108	Scroll Package (something unknown is inside, 5 times)	i	20
12109	Poring Box (calls a monster out of the group poring box)	i	20
12110	First Aid Kit (something unknown is inside, 5 times)	i	20
12111	Bundle of Food (something unknown is inside, 3 times)	i	20
12114	Fire Elemental Converter (casts Weapon Enchantment Lv 4)	i	1
12115	Water Elemental Converter (casts Weapon Enchantment Lv 2)	i	1
12116	Earth Elemental Converter (casts Weapon Enchantment Lv 3)	i	1
12117	Wind Elemental Converter (casts Weapon Enchantment Lv 5)	i	1
12118	Fireproof Potion (damage taken from Water attacks +15% · Damage taken from Earth attacks 0% · Damage taken from Fire attacks -20% · Damage taken from Wind attacks 0% for 20 min)	i	1
12119	Coldproof Potion (damage taken from Water attacks -20% · Damage taken from Earth attacks 0% · Damage taken from Fire attacks 0% · Damage taken from Wind attacks +15% for 20 min)	i	1
12120	Earthproof Potion (damage taken from Water attacks 0% · Damage taken from Earth attacks -20% · Damage taken from Fire attacks +15% · Damage taken from Wind attacks 0% for 20 min)	i	1
12121	Thunderproof Potion (damage taken from Water attacks 0% · Damage taken from Earth attacks +15% · Damage taken from Fire attacks 0% · Damage taken from Wind attacks -20% for 20 min)	i	1
12122	Sesame Pastry (hit +30 for 3 min)	i	7
12123	Honey Pastry (flee +30 for 3 min)	i	7
12124	Rainbow Cake (ATK +10 for 60 s · MATK +10 for 60 s)	i	7
12125	Outdoor Cooking Kit (opens the cooking pot, level 11)	i	2
12126	Home Cooking Kit (opens the cooking pot, level 12)	i	3
12127	Professional Cooking Kit (opens the cooking pot, level 13)	i	5
12128	Royal Cooking Kit (opens the cooking pot, level 14)	i	7
12129	Fantastic Cooking Kit (opens the cooking pot, level 15)	i	7
12130	Cookie Bag (something unknown is inside, 3 times)	i	7
12131	Lucky Potion	i	10
12135	Green Ale (recovers 50% of max HP, gives 50% of max SP · 10% chance: confusion for 10 s)	i	3
12143	Red Can (recovers 25% HP and 25% SP)	i	30
12144	Lightning Sphere Pack (gives 500 Surplus Lightning Sphere)	i	35
12145	Blind Sphere Pack (gives 500 Surplus Blind Sphere)	i	35
12146	Poison Sphere Pack (gives 500 Surplus Poison Sphere)	i	35
12147	Freezing Sphere Pack (gives 500 Surplus Freezing Sphere)	i	35
12148	Flare Sphere Pack (gives 500 Surplus Flare Sphere)	i	35
12149	Cartridge (gives 500 Bullet)	i	25
12150	Blood Cartridge (gives 500 Surplus Bloody Shell)	i	25
12151	Silver Cartridge (gives 500 Surplus Silver Bullet)	i	25
12153	Bowman Scroll 1 (hires the mercenary 6017 for 30 min)	i	10
12154	Bowman Scroll 2 (hires the mercenary 6018 for 30 min)	i	10
12155	Bowman Scroll 3 (hires the mercenary 6019 for 30 min)	i	10
12156	Bowman Scroll 4 (hires the mercenary 6020 for 30 min)	i	10
12157	Bowman Scroll 5 (hires the mercenary 6021 for 30 min)	i	10
12158	Bowman Scroll 6 (hires the mercenary 6022 for 30 min)	i	10
12159	Bowman Scroll 7 (hires the mercenary 6023 for 30 min)	i	10
12160	Bowman Scroll 8 (hires the mercenary 6024 for 30 min)	i	10
12161	Bowman Scroll 9 (hires the mercenary 6025 for 30 min)	i	10
12162	Bowman Scroll 10 (hires the mercenary 6026 for 30 min)	i	10
12163	Fencer Scroll 1 (hires the mercenary 6037 for 30 min)	i	10
12164	Fencer Scroll 2 (hires the mercenary 6038 for 30 min)	i	10
12165	Fencer Scroll 3 (hires the mercenary 6039 for 30 min)	i	10
12166	Fencer Scroll 4 (hires the mercenary 6040 for 30 min)	i	10
12167	Fencer Scroll 5 (hires the mercenary 6041 for 30 min)	i	10
12168	Fencer Scroll 6 (hires the mercenary 6042 for 30 min)	i	10
12169	Fencer Scroll 7 (hires the mercenary 6043 for 30 min)	i	10
12170	Fencer Scroll 8 (hires the mercenary 6044 for 30 min)	i	10
12171	Fencer Scroll 9 (hires the mercenary 6045 for 30 min)	i	10
12172	Fencer Scroll 10 (hires the mercenary 6046 for 30 min)	i	10
12173	Spearman Scroll 1 (hires the mercenary 6027 for 30 min)	i	10
12174	Spearman Scroll 2 (hires the mercenary 6028 for 30 min)	i	10
12175	Spearman Scroll 3 (hires the mercenary 6029 for 30 min)	i	10
12176	Spearman Scroll 4 (hires the mercenary 6030 for 30 min)	i	10
12177	Spearman Scroll 5 (hires the mercenary 6031 for 30 min)	i	10
12178	Spearman Scroll 6 (hires the mercenary 6032 for 30 min)	i	10
12179	Spearman Scroll 7 (hires the mercenary 6033 for 30 min)	i	10
12180	Spearman Scroll 8 (hires the mercenary 6034 for 30 min)	i	10
12181	Spearman Scroll 9 (hires the mercenary 6035 for 30 min)	i	10
12182	Spearman Scroll 10 (hires the mercenary 6036 for 30 min)	i	10
12184	Mercenary Red Potion (heals the mercenary: 1000 HP, 0 SP)	i	10
12185	Mercenary Blue Potion (heals the mercenary: 0 HP, 100 SP)	i	10
12186	Old Red Box (something unknown is inside)	i	20
12187	Old Green Box (something unknown is inside)	i	20
12188	Grace Moon Cake (recovers 50% HP and 50% SP)	i	30
12189	Old Red Box (something unknown is inside)	i	20
12190	Moon Cake (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 3 min)	i	30
12191	Special Moon Cake (attack speed +4 × AGI / 200, Concentration for 10 min · Walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 10 min)	i	30
12192	Pumpkin Pie (recovers 5% HP and 5% SP)	i	3
12193	Pretzel (recovers 5% HP and 5% SP)	i	2
12194	Hometown Gift (something unknown is inside, 3 times)	i	20
12195	Plain Rice Cake (recovers 0% HP and 20% SP)	i	10
12196	Hearty Rice Cake (recovers 50% HP and 0% SP)	i	10
12197	Salty Rice Cake (recovers 10% HP and 10% SP)	i	10
12198	Lucky Rice Cake (LUK +21 for 20 min)	i	10
12200	X-mas Cake (recovers 5% of max HP · Casts Magnificat Lv 3)	i	5
12201	Commonplace Red Box	i	20
12202	Steamed Tongue (STR +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12203	Steamed Scorpion (AGI +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12204	Dragon Breath Cocktail (INT +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12205	Hwergelmir's Tonic (DEX +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12206	Cooked Nine Tail's Tails (LUK +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12207	Stew Of Immortality (VIT +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12208	Battle Manual (base and Job EXP +50% for 30 min)	i	1
12209	Life Insurance (no EXP is lost at the next death for 30 min)	i	1
12211	Kafra Card (opens the storage)	i	1
12212	Giant Fly Wing (cash shop service, PartyCall)	i	1
12213	Neuralizer (cash shop service, Reset)	i	0
12215	LV10 Blessing Scroll (blessing Lv 10 for 4 min)	i	1
12216	LV10 Agil Scroll (from 16 HP left: Increase AGI Lv 10 for 4 min · takes 15 HP, always the same)	i	1
12217	LV5 Aspersio Scroll (from every Holy Water in the bag 1: weapon becomes Holy, Aspersio Lv 5 for 3 min · uses up 1 Holy Water)	i	1
12218	LV5 Assumptio Scroll (assumptio Lv 5 for 100 s)	i	1
12219	LV10 Wind Walker Scroll (wind Walk Lv 10 for 250 s)	i	1
12220	LV5 Adrenaline Scroll (with a one-handed axe or a two-handed axe or a mace: Adrenaline Rush Lv 5 for 150 s)	i	1
12221	Megaphone	i	1
12225	Sweet Candy Cane (A gift that Christmas Goblin loves, it helps to win one as a pet)	i	5
12226	Examination 1 (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · recovers 100% of max HP, gives 100% of max SP · STR +10 for 90 min · DEX +5 for 90 min · ATK +22 for 90 min · MATK +15 for 90 min)	i	5
12227	Examination 2 (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · recovers 100% of max HP, gives 100% of max SP · INT +8 for 90 min · VIT +7 for 90 min · LUK +7 for 90 min · ATK +10 for 90 min)	i	5
12228	Examination 3 (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · recovers 100% of max HP, gives 100% of max SP · AGI +15 for 90 min · ATK +52 for 90 min · MATK +10 for 90 min)	i	5
12229	Examination 4 (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · recovers 100% of max HP, gives 100% of max SP · STR +3 for 90 min · AGI +5 for 90 min · VIT +10 for 90 min · MATK +52 for 90 min)	i	5
12230	Examination 5 (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · recovers 100% of max HP, gives 100% of max SP · INT +3 for 90 min · DEX +12 for 90 min · ATK +20 for 90 min · MATK +20 for 90 min)	i	5
12231	Examination 6 (recovers 100% of max HP, gives 100% of max SP · Walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 90 min · STR +6 for 90 min · DEX +6 for 90 min · AGI +6 for 90 min · INT +6 for 90 min · VIT +6 for 90 min · LUK +6 for 90 min · ATK +24 for 90 min · MATK +24 for 90 min)	i	5
12232	Ginger Bread (attack speed +0 × AGI / 200, Awakening for 15 min · Walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 15 min)	i	15
12233	Kvass (recovers 100% HP and 100% SP)	i	20
12234	Fierce Cacao 99% (recovers 25% HP and 0% SP)	i	10
12235	Chocolate Strawberry (gives 5% of max SP · Blessing Lv 5 for 4 min)	i	10
12236	Chocolate Tart (recovers 5% of max HP · Casts Angelus Lv 5)	i	10
12238	New Year Rice Cake (10% chance: deadly poison for 10 s · Poison for 50 s)	i	10
12240	Old Yellow Box (something unknown is inside)	i	20
12241	Mercenary Concentration Potion (the mercenary attack speed +0 × AGI / 200, Concentration for 30 min)	i	10
12242	Mercenary Awakening Potion (the mercenary attack speed +0 × AGI / 200, Awakening for 30 min)	i	15
12243	Mercenary Berserk Potion (the mercenary attack speed +0 × AGI / 200, Berserk for 30 min)	i	20
12244	Old Gift Box (something unknown is inside)	i	20
12245	Green Ale (recovers 100% HP and 0% SP)	i	50
12246	Mystical Card Album (something unknown is inside)	i	5
12247	Halo-Halo (all six stats +3 for 10 min · Lv 20)	i	10		Halo-Halo (all six stats +3 for 10 min)
12248	Fancy Ball Box (something unknown is inside)	i	1
12249	Payment Statement for Kafra Employee	i	1
12257	Cold Medicine (recovers 25% HP and 25% SP · Lv 50)	i	10		Cold Medicine (recovers 25% HP and 25% SP)
12263	Field Manual (base and Job EXP +50% for 30 min)	i	0
12264	Bubble Gum (drops +100% for 30 min)	i	1
12265	Life Insurrance (no EXP is lost at the next death for 30 min)	i	1
12269	Tasty Pink Ration (ATK +15 for 10 min)	i	7
12270	Tasty White Ration (MATK +15, not shown in the window for 10 min)	i	7
12271	Military Ration A (recovers 5% HP and 0% SP)	i	7
12272	Military Ration B (hit +33 for 10 min)	i	7
12273	Military Ration C (flee +33 for 10 min)	i	7
12276	Mimic Scroll (hires the mercenary 2058 for 30 min)	i	1
12277	Disguise Scroll (hires the mercenary 2059 for 30 min)	i	1
12278	Alice Scroll (hires the mercenary 2060 for 30 min)	i	1
12290	Mysterious Can Magic Powder (recovers 5% of max HP · Blessing Lv 5 for 2 min)	i	10
12291	Mysterious PET Bottle (recovers 5% of max HP · Increase AGI Lv 5 for 2 min)	i	10
12292	Unripe Yggdrasilberry (recovers 20% HP and 0% SP)	i	20
12293	Dried Yggdrasilberry (recovers 0% HP and 20% SP)	i	20
12326	Large Firecracker	i	1
12327	Charm Of Luck (LUK +20 for 1 h)	i	5
12328	Charm Of Happiness (all six stats +10 for 20 s)	i	10
12335	Grilled Delicious Skewer (recovers 60% HP and 60% SP)	i	35
12336	Grilled Mushroom (recovers 30% HP and 30% SP)	i	30
12337	Grilled Sausages (recovers 20% HP and 20% SP)	i	20
12338	Grilled Corn (STR +2 for 3 min · INT +2 for 3 min · AGI +2 for 3 min)	i	10
12341	Special Alloy Trap Box (gives 500 Special Alloy Trap)	i	10
12350	Angeling Potion (blessing Lv 5 for 2 min · Casts Angelus Lv 5)	i	10
12351	Scream Megaphone (casts Crazy Uproar Lv 1)	i	5
12353	Small Bottle (weapon becomes Water for 90 s)	i	1
12354	Buche De Noel (natural HP recovery +3% · Natural SP recovery +3% · Hit +3 · Critical +7 for 10 min)	i	5
12355	Xmas Gift (something unknown is inside)	i	10
12356	Louise Costume Box (something unknown is inside)	i	10
12357	Shiny Wing Gown (A gift that White Lady loves, it helps to win one as a pet)	i	5
12358	Fan Of Wind (A gift that Mao Guai loves, it helps to win one as a pet)	i	5
12359	Very Soft Plant (A gift that Leaf Cat loves, it helps to win one as a pet)	i	5
12360	Very Red Juice (A gift that Loli Ruri loves, it helps to win one as a pet)	i	5
12362	Kuloren (A gift that Shinobi loves, it helps to win one as a pet)	i	5
12364	Staff Of Leader (A gift that Goblin Leader loves, it helps to win one as a pet)	i	5
12365	Charming Lotus (A gift that Evil Nymph loves, it helps to win one as a pet)	i	5
12366	Girl's Doll (A gift that Miyabi Doll loves, it helps to win one as a pet)	i	5
12367	Luxury Whisky Bottle (A gift that Dullahan loves, it helps to win one as a pet)	i	5
12368	Splendid Mirror (A gift that Medusa loves, it helps to win one as a pet)	i	5
12369	Oilpalm Coconut (A gift that Stone Shooter loves, it helps to win one as a pet)	i	5
12371	Magical Lithography (A gift that Golem loves, it helps to win one as a pet)	i	5
12372	Hell Contract (A gift that Nightmare Terror loves, it helps to win one as a pet)	i	5
12373	Boy's Pure Heart (A gift that Succubus loves, it helps to win one as a pet)	i	1
12374	Ice Fireworks (A gift that Imp loves, it helps to win one as a pet)	i	5
12376	Mysterious Can2 (recovers 3% of max HP · Casts Gloria Lv 2)	i	10
12377	Mysterious PET Bottle2 (gives 3% of max SP · Casts Magnificat Lv 1)	i	10
12378	Rice Cake Soup (recovers 50% HP and 50% SP)	i	10
12379	Pope Cookie (ATK +3% · MATK +3% · Damage taken from any element attacks -3% for 20 min)	i	1
12380	Job Change Flute (hires the mercenary 2034 for 30 min)	i	1
12381	Ancient Languages Scroll (only in Odin Temple: hires the mercenary 2037 for 30 min)	i	1
12382	Ancient Languages Scroll (only in Odin Temple: hires the mercenary 2038 for 30 min)	i	1
12383	Vulcan Bullet Magazine (gives 1000 Vulcan Bullet)	i	50
12392	Repair A (in a mado: recovers 200 to 300 HP · only for Blacksmith)	i	0.1		Repair A (in a mado: recovers 200 to 300 HP)
12393	Repair B (in a mado: recovers 300 to 400 HP · only for Blacksmith)	i	0.1		Repair B (in a mado: recovers 300 to 400 HP)
12394	Repair C (in a mado: recovers 400 to 500 HP · only for Blacksmith)	i	0.1		Repair C (in a mado: recovers 400 to 500 HP)
12395	Tantan Noodle (A gift that Green Maiden loves, it helps to win one as a pet)	i	5
12396	Gift Box? (dice 1 of 9: jumps to a random place on the map · Dice 2 of 9: back to the save point · Dice 3 of 9: recovers 50% of max HP · Dice 4 of 9: gives 50% of max SP · Dice 5 of 9: gives Apple · Dice 6 of 9: casts Reverse Orcish Lv 1)	i	1
12397	Gift Box? (dice 1 of 9: casts Detoxify Lv 1 · Dice 2 of 9: casts Pick Stone Lv 1 · Dice 3 of 9: casts Frost Joker Lv 1 · Dice 4 of 9: casts Scream Lv 1 · Dice 5 of 9: gives Jellopy · Dice 6 of 9: casts Ruwach Lv 1)	i	1
12399	Castle Treasure Box (changes the Zeny in the purse, 2 times)	i	100
12400	Water Of Blessing	i	1
12404	Acti Potion (ATK +2% · MATK +2% · Healing received from skills +10% · HP from healing items +10% for 2 min)	i	1
12405	Underripe Yggseed (recovers 30% of max HP, gives 30% of max SP · Blessing Lv 5 for 140 s)	i	5
12406	Psychic ArmorS (armor becomes Neutral Lv 1 for 10 s)	i	1
12411	HE Battle Manual (base and Job EXP +200% for 15 min)	i	1
12412	HE Bubble Gum (drops +200% for 15 min)	i	1
12414	Guarana Candy (attack speed +0 × AGI / 200, Concentration for 30 min · Increase AGI Lv 5 for 140 s)	i	1
12417	Boost500 (attack speed +10% for 500 s)	i	5
12418	Full SwingK (ATK +50 for 500 s)	i	5
12419	Mana Plus (MATK +50 for 500 s)	i	5
12420	Stamina Up M (max HP +5% for 500 s)	i	5
12421	Falmons F (max SP +5% for 500 s)	i	1
12422	HP Increase Potion (Small) (max HP +500, +3.33 more for each Base level for 500 s · recovers 1% of max HP)	i	2
12423	HP Increase Potion (Medium) (max HP +1500, +3.33 more for each Base level for 500 s · recovers 2% of max HP)	i	4
12424	HP Increase Potion (Large) (max HP +2500, +3.33 more for each Base level for 500 s · recovers 5% of max HP)	i	8
12425	SP Increase Potion (Small) (max SP: Base Lv / 10 - 5 percent more for 500 s · Gives 2% of max SP)	i	2
12426	SP Increase Potion (Medium) (max SP: Base Lv / 10 + 0 percent more for 500 s · Gives 4% of max SP)	i	4
12427	SP Increase Potion (Large) (max SP: Base Lv / 10 + 5 percent more for 500 s · Gives 8% of max SP)	i	8
12428	Concentrated White Potion Z (natural HP recovery +20% for 500 s · recovers 1000 HP, always the same)	i	7
12436	Vitata 500 (natural SP recovery +20% · Max SP +5% for 500 s · recovers 200 SP)	i	5
12437	Concentrated Ceromain Soup (attack speed +10% for 500 s)	i	5
12438	F Giant Fly Wing (cash shop service, PartyCall)	i	1
12439	F Old Battle Manual (base and Job EXP +50% for 30 min)	i	1
12440	F Insurance (no EXP is lost at the next death for 30 min)	i	1
12441	F Old Bubble Gum (drops +100% for 30 min)	i	1
12442	F Kafra Card (opens the storage)	i	1
12443	F Neuralizer (cash shop service, Reset)	i	0
12445	F Str Dish10 (STR +10 for 30 min · recovers 20% of max HP, gives 10% of max SP)	i	1
12446	F Agi Dish10 (AGI +10 for 30 min · recovers 15% of max HP, gives 5% of max SP)	i	1
12447	F Int Dish10 (INT +10 for 30 min · recovers 10% of max HP, gives 20% of max SP)	i	1
12448	F Dex Dish10 (DEX +10 for 30 min · recovers 10% of max HP, gives 10% of max SP)	i	1
12449	F Luk Dish10 (LUK +10 for 30 min)	i	1
12450	F Vit Dish10 (VIT +10 for 30 min)	i	1
12466	F Blessing 10 Scroll (casts Blessing Lv 10)	i	1
12467	F Inc Agi 10 Scroll (casts Increase AGI Lv 10)	i	1
12468	F Aspersio 5 Scroll (casts Aspersio Lv 5)	i	1
12470	F Wind Walk 10 Scroll (casts Wind Walk Lv 10)	i	1
12471	F Adrenaline Scroll (casts Adrenaline Rush Lv 5)	i	1
12472	F Convex Mirror (shows on the map where the MVP is for 10 min)	i	1
12475	Cure Free (cures silence, bleeding, poison, curse, orcish and changeundead · recovers 500 HP)	i	1
12478	Box of Opportunity (something unknown is inside)	i	1
12490	Christmas Music Box	i	0
12491	Curious Snowball	i	0
12492	Crumpled Paper (something unknown is inside)	i	1
12494	E Giant Fly Wing (cash shop service, PartyCall)	i	1
12495	E Battle Manual (base and Job EXP +50% for 30 min)	i	1
12496	E Insurance (no EXP is lost at the next death for 30 min)	i	1
12497	E Bubble Gum (drops +100% for 30 min)	i	1
12498	E Kafra Card	i	1
12499	E Neuralizer	i	0
12501	Steamed Tongue (STR +10 for 30 min)	i	1
12502	Steamed Desert Scorpions (AGI +10 for 30 min)	i	1
12503	Dragon Breath Cocktail (INT +10 for 30 min)	i	1
12504	Hwergelmir's Tonic (DEX +10 for 30 min)	i	1
12505	Cooked Nine Tail (LUK +10 for 30 min)	i	1
12506	Immortal Stew (VIT +10 for 30 min)	i	1
12522	Blessing Scroll Lv 10 (casts Blessing Lv 10)	i	1
12523	Increase Agility Scroll Lv 10 (casts Increase AGI Lv 10)	i	1
12524	Aspersio Scroll Lv 5 (casts Aspersio Lv 5)	i	1
12525	Assumptio Scroll Lv 5 (casts Assumptio Lv 5)	i	1
12526	Wind Walk Scroll Lv 10 (casts Wind Walk Lv 10)	i	1
12527	Adrenaline Scroll (casts Adrenaline Rush Lv 5)	i	1
12528	Convex Mirror (shows on the map where the MVP is for 10 min)	i	1
12536	NY Rice Cake Soup (recovers 20% HP and 20% SP)	i	10
12537	Gift Chocolate Basket (something unknown is inside)	i	1
12538	Firecracker Basket (something unknown is inside)	i	1
12539	Splendid Box (something unknown is inside)	i	10
12540	GM Warp Box (something unknown is inside)	i	1
12541	Fortune Cookie1 (something unknown is inside)	i	1
12542	Fortune Cookie2 (something unknown is inside)	i	1
12543	Fortune Cookie3 (something unknown is inside)	i	1
12544	Mystic Tree Branch	i	1
12546	Suspicious Dish (poison for 50 s)	i	5
12548	Shabby Purchase Street Stall License (opens a buying stall, 2 places)	i	1
12553	Brysinggamen Piece Box	i	1
12554	Asprika Piece Box	i	1
12555	Brynhild Piece Box	i	1
12556	Sleipnir Piece Box	i	1
12557	Mjolnir Piece Box	i	1
12558	Magingiorde Piece Box	i	1
12559	Tenkaippin Strong	i	20
12560	Tenkaippin Clean	i	20
12561	Mysterious Seed (goes to Bifrost Bridge)	i	1
12562	Bubble Gum Plus (drops +100% for 1 h)	i	1
12563	BM75	i	1
12564	3D Glasses Box (something unknown is inside)	i	1
12573	Fruit Basket (something unknown is inside, 3 times)	i	5
12579	Valkyrie Ring Box (something unknown is inside)	i	1
12583	Public Relations box (gives PR Team Ticket)	i	1
12584	Development Team box (gives Develop Team Ticket)	i	1
12585	Marketing Team box (gives Marketing Team Ticket)	i	1
12586	Operation Team box (gives Operating Team Ticket)	i	1
12587	A Summer Night's Box (gives Mystical Card Album)	i	1
12588	A Summer Night's Box2 (gives Bloody Branch)	i	1
12589	A Summer Night's Box3 (gives Jewelry Box)	i	1
12592	Cyclops Box1	i	1
12593	Cyclops Box2	i	1
12594	Cyclops Box3	i	1
12597	Opor Ayam	i	15
12598	Dendeng Balado	i	15
12599	Kurma	i	10
12601	Fresh Watermelon Juice (recovers 5% HP and 5% SP)	i	10
12602	Special Box I (something unknown is inside)	i	10
12603	Special Box II (something unknown is inside)	i	10
12604	Special Box III (something unknown is inside)	i	10
12605	Special Box IV (something unknown is inside)	i	10
12606	Special Box V (something unknown is inside)	i	10
12607	Lolli Pop Box (something unknown is inside)	i	1
12608	Splendid Box2 (something unknown is inside)	i	10
12609	Old Ore Box (something unknown is inside)	i	10
12612	Old Coin Bag (something unknown is inside)	i	1
12613	Improved Coin Bag (something unknown is inside)	i	1
12614	Intermediate Coin Bag (something unknown is inside)	i	1
12615	Minor Coin Bag (something unknown is inside)	i	1
12616	S Grade Coin Bag (something unknown is inside)	i	1
12617	A Grade Coin Bag (something unknown is inside)	i	1
12618	B Grade Coin Bag (something unknown is inside)	i	1
12619	C Grade Coin Bag (something unknown is inside)	i	1
12620	D Grade Coin Bag (something unknown is inside)	i	1
12621	E Grade Coin Bag (something unknown is inside)	i	1
12623	Advanced Weapons Box (something unknown is inside)	i	1
12624	Delicious Jelly (recovers 3% HP and 3% SP)	i	5
12626	Wander Man Scroll (hires the mercenary 2213 for 30 min)	i	1
12627	Wicked Nymph Scroll (hires the mercenary 2214 for 30 min)	i	1
12628	Kasa Scroll (hires the mercenary 2215 for 30 min)	i	1
12629	Salamander Scroll (hires the mercenary 2216 for 30 min)	i	1
12630	Teddy Bear Scroll (hires the mercenary 2217 for 30 min)	i	1
12633	Malangdo Cat Can (for 20 min: EXP from everything +10% · Drops from everything +20%)	i	5
12636	Malangdo Canned Specialties (goes to Malangdo)	i	0
12637	Sow Bug Pocket (gives 200 Sow Bug)	i	50
12638	Dried Squid Box (gives 200 Dried Squid)	i	200
12639	Flying Fish Box (gives 200 Flying Fish)	i	200
12640	Starfish Box (gives 200 Starfish)	i	50
12645	J Aspersio 5 Scroll C (weapon becomes Holy, Aspersio Lv 1 for 3 min)	i	1
12646	Fried Octopus Legs (recovers 5% of max HP, gives 5% of max SP · LUK +9 for 10 min · ATK +20 for 10 min · MATK +20, not shown in the window for 10 min)	i	3
12647	Sea Ink (something unknown is inside)	i	3
12648	Comprehensive Set Of Potions (gives 10 Red Potion · Gives 10 Orange Potion · Gives 10 Yellow Potion · Gives 10 White Potion · Gives 10 Blue Potion)	i	10
12649	Level 70 Bounty (gives 5 Bearfoot Special · Gives 5 Incredibly Spicy Curry · Gives 5 Royal Family Tea · Gives 5 Giant Burito · Gives 5 Special Toast · Gives 5 Strawberry Flavored Rice Ball)	i	1
12650	Level 90 Bounty (gives 5 Field Manual)	i	1
12651	Level 110 Bounty (gives Advanced Weapons Box · Gives Octopus Hstick Box, 3 times)	i	1
12652	Level 130 Bounty (gives 10 Improved Coin Bag)	i	1
12653	Level 150 Bounty (gives Seagod's Protection Box, 3 times · Gives Evil Snake Lord Hat [1])	i	1
12655	Brain Powder	i	10
12656	Magical Powder	i	20
12657	Madness Powder	i	30
12658	Transformation Scroll(Deviruchi) (looks like Deviruchi for 20 min: Attack speed +10 · Hit +5)	i	1
12659	Transformation Scroll(Raydric) (looks like Raydric Archer for 20 min: Ranged physical damage +25%)	i	1
12660	Transformation Scroll(Mavka) (looks like Mavka for 20 min: Ranged physical damage +25%)	i	1
12661	Transformation Scroll(Marduk) (looks like Marduk for 20 min: MATK +25)	i	1
12662	Transformation Scroll(Banshee) (looks like Banshee for 20 min: MATK +25)	i	1
12663	Transformation Scroll(Poring) (looks like Poring for 20 min: Critical damage +5%)	i	1
12664	Transformation Scroll(Golem) (looks like Golem for 20 min: 2% chance: casts Endure Lv 5 on oneself when hit by physical attacks and skills, from afar 1% · Damage taken from Neutral attacks -2%)	i	1
12666	Thai Perfume MATK (MATK +24 for 10 min)	i	1
12667	Thai Perfume ATK (ATK +24 for 10 min)	i	1
12668	Thai Perfume ASPD (attack speed +3% for 10 min)	i	1
12669	Thai Perfume CAST (variable cast time -5% for 10 min)	i	1
12670	Beast Powder	i	10
12671	99lv Battle Manual	i	1
12672	Start New Box (gives 2 Old Purple Box · Gives 2 Field Manual · Gives 3 Summon Male GameMaster Scroll · Gives 2 Summon Female GameMaster Scroll)	i	1
12674	God Material Box (something unknown is inside)	i	50
12690	Headgear Card Album (something unknown is inside)	i	5
12691	Armor Card Album (something unknown is inside)	i	5
12692	Shield Card Album (something unknown is inside)	i	5
12693	Garment Card Album (something unknown is inside)	i	5
12694	Shoes Card Album (something unknown is inside)	i	5
12695	Accessory Card Album (something unknown is inside)	i	5
12698	Weapon Card Album (something unknown is inside)	i	5
12699	Tikbalang Harness (A gift that Tikbalang loves, it helps to win one as a pet)	i	5
12700	Inside-out Shirt (goes to Port Malaya)	i	1
12712	Green Beer (recovers 0% HP and 50% SP)	i	10
12713	Monster Extract	i	1
12717	Paralyze	i	2
12718	Leech End	i	2
12719	Oblivion Curse	i	2
12720	Disheart	i	2
12721	Toxin	i	2
12722	Pyrexia	i	2
12723	Magic Mushroom	i	2
12724	Venom Bleed	i	2
12725	Nauthiz Rune (for Rune Knight and its 4th job: casts Refresh Lv 1)	i	1
12726	Raido Rune (for Rune Knight and its 4th job: casts Crush Strike Lv 1)	i	1
12727	Berkana Rune (for Rune Knight and its 4th job: casts Millennium Shield Lv 1)	i	1
12728	Isa Rune (for Rune Knight and its 4th job: casts Vitality Activation Lv 1)	i	1
12729	Othila Rune (for Rune Knight and its 4th job: casts Fighting Spirit Lv 1)	i	1
12730	Uruz Rune (for Rune Knight and its 4th job: casts Abundance Lv 1)	i	1
12731	Thurisaz Rune (for Rune Knight and its 4th job: casts Giant Growth Lv 1)	i	1
12732	Wyrd Rune (for Rune Knight and its 4th job: casts Storm Blast Lv 1)	i	1
12733	Hagalaz Rune (for Rune Knight and its 4th job: casts Stone Hard Skin Lv 1)	i	1
12734	Luxurious Rune (makes runes, chance +8% · only for Knight)	i	10		Luxurious Rune (makes runes, chance +8%)
12735	Ancient Rune (makes runes, chance +30% · only for Knight)	i	10		Ancient Rune (makes runes, chance +30%)
12736	Mystic Rune (makes runes, chance +60% · only for Knight)	i	10		Mystic Rune (makes runes, chance +60%)
12737	General Rune (makes runes, chance +4% · only for Knight)	i	10		General Rune (makes runes, chance +4%)
12738	Rare Rune (makes runes, chance +15% · only for Knight)	i	10		Rare Rune (makes runes, chance +15%)
12745	Skull Scroll	i	1
12746	Destruction Scroll	i	1
12747	Royal Scroll	i	1
12748	Immune Scroll	i	1
12749	Mystic Scroll	i	1
12750	Battle Scroll	i	1
12751	Armor Scroll	i	1
12752	Prayer Scroll	i	1
12753	Soul Scroll	i	1
12755	Chinese Fireworks	i	1
12756	Chinese New Year Envelope (something unknown is inside)	i	1
12757	Loyal Ring1 Box	i	0
12758	Loyal Ring2 Box	i	0
12759	Loyal Ring3 Box	i	0
12760	Bubble Gum Green (STR +10 for 20 min)	i	1
12761	Bubble Gum Yellow (INT +10 for 20 min)	i	1
12762	Bubble Gum Orange (DEX +10 for 20 min)	i	1
12763	Bubble Gum Red (AGI +10 for 20 min)	i	1
12765	Summer Knight Box	i	1
12775	Greater Agimat of Ancient Spirit (for 20 min: Physical damage against Demons +10% · Magic damage against Demons +10%)	i	60
12778	Bapho Jr Scroll (hires the mercenary 2325 for 30 min)	i	1
12779	Galapago Scroll (hires the mercenary 2326 for 30 min)	i	1
12785	Dragon Egg (something unknown is inside)	i	1
12786	Character Position Change Coupon (counts something, CharMoves, 2 times)	i	0
12787	Diabolic Scroll (hires the mercenary 2342 for 30 min)	i	1
12788	No100 Firecracker	i	2
12789	Juicy Fruit	i	10		Juicy Fruit (pet gift)
12791	Combat Pill (ATK +5% · MATK +5% · Max HP -3% · Max SP -3% for 10 min)	i	15
12792	P Combat Pill (ATK +10% · MATK +10% · Max HP -5% · Max SP -5% for 10 min)	i	15
12793	Combat Pill Box10 (gives 10 Combat Pill)	i	0
12794	P Combat Pill Box10 (gives 10 P Combat Pill)	i	0
12797	Wish Maiden Scroll (hires the mercenary 2344 for 30 min)	i	1
12798	Zealotus Scroll (hires the mercenary 2345 for 30 min)	i	1
12800	Ktullanux Scroll (hires the mercenary 2346 for 30 min)	i	1
12801	Eddga Scroll (hires the mercenary 2347 for 30 min)	i	1
12804	Crew Egg (something unknown is inside)	i	1
12805	Mystic Powder (flee +20 · LUK +10 for 5 min)	i	1
12806	Scaraba Scroll (hires the mercenary 2378 for 30 min)	i	1
12820	Mao Guai Scroll (hires the mercenary 2348 for 30 min)	i	1
12821	Loli Ruri Scroll (hires the mercenary 2349 for 30 min)	i	1
12822	Songpyun Box50 (gives 50 Korean Rice Cake)	i	1
12823	Sedora Scroll (hires the mercenary 2350 for 30 min)	i	1
12824	Chepet Scroll (hires the mercenary 2351 for 30 min)	i	1
12825	Flip Seed (something unknown is inside)	i	1
12826	Wind Type Scroll (something unknown is inside)	i	1
12827	Water Type Scroll (something unknown is inside)	i	1
12828	Fire Type Scroll (something unknown is inside)	i	1
12829	Earth Type Scroll (something unknown is inside)	i	1
12830	Ancient Tree Wooden Box (gives 50 Dead Branch · Gives 2 Bloody Branch)	i	5
12832	Mysterious Water (not during Berserk: +4% of max HP every 3 s for 10 min)	i	1
12833	Union of Organization (gives the guild 1000000 EXP)	i	50
12834	Nucleus of Undead (something unknown is inside)	i	1
12835	Heart of Girl (something unknown is inside)	i	1
12846	Little Unripe Apple (A gift that Little Poring loves, it helps to win one as a pet)	i	5
12849	Combination Kit (below Base Lv 20: opens the cooking pot, level 30 · From Base Lv 20: opens the cooking pot, level 11)	i	1
12850	Heaven Scroll (something unknown is inside)	i	1
12851	Vocation Scroll (something unknown is inside)	i	1
12852	Wisdom Scroll (something unknown is inside)	i	1
12853	Patron Scroll (something unknown is inside)	i	1
12855	Pope Scroll (something unknown is inside)	i	1
12863	Treasure Chest Summoned II (calls a monster by dice)	i	0
12883	Almighty (MATK +30 · ATK +30 for 30 min · STR +10 for 30 min · AGI +10 for 30 min · INT +10 for 30 min · DEX +10 for 30 min · LUK +10 for 30 min · VIT +10 for 30 min)	i	1
12884	Infinite Concentration Potion (attack speed +4 × AGI / 200, Concentration for 30 min)	i	0
12885	Infinite Awakening Potion (attack speed +6 × AGI / 200, Awakening for 30 min)	i	0
12886	Infinite Berserk Potion (attack speed +9 × AGI / 200, Berserk for 30 min)	i	0
12889	Weapon Box(Spear) (something unknown is inside)	i	20
12890	Weapon Box(Mace) (something unknown is inside)	i	20
12891	Weapon Box(Dagger) (something unknown is inside)	i	20
12892	Weapon Box(Axe) (something unknown is inside)	i	20
12893	Weapon Box(Bow) (something unknown is inside)	i	20
12894	Weapon Box(Sword) (something unknown is inside)	i	20
12895	Weapon Box(Knuckle) (something unknown is inside)	i	20
12896	Weapon Box(Book) (something unknown is inside)	i	20
12897	Weapon Box(Guitar) (something unknown is inside)	i	20
12898	Weapon Box(Whip) (something unknown is inside)	i	20
12899	Weapon Box(Staff) (something unknown is inside)	i	20
12902	Bubble Gum Box (gives 10 Bubble Gum)	i	1
12903	Steamed Tongue Box (gives 10 Steamed Tongue)	i	1
12904	Steamed Scorpion Box (gives 10 Steamed Scorpion)	i	1
12905	Dragon Breath Cocktail Box (gives 10 Dragon Breath Cocktail)	i	1
12906	Hwergelmir's Tonic Box (gives 10 Hwergelmir's Tonic)	i	1
12907	Nine Tail Dish Box (gives 10 Cooked Nine Tail's Tails)	i	1
12908	Stew Of Immortality Box (gives 10 Stew Of Immortality)	i	1
12909	Kafra Card Box (gives 10 Kafra Card)	i	1
12910	Giant Fly Wing Box (gives 10 Giant Fly Wing)	i	1
12911	Neuralizer Box (gives Neuralizer)	i	1
12912	Convex Mirror Box (gives 10 Convex Mirror)	i	1
12913	Blessing 10 Scroll Box (gives 10 LV10 Blessing Scroll)	i	1
12914	Increase AGI 10 scroll Box (gives 10 LV10 Agil Scroll)	i	1
12915	Aspersio 5 Scroll Box (something unknown is inside)	i	1
12916	Assumptio 5 Scroll Box (gives 10 LV5 Assumptio Scroll)	i	1
12917	Wind Walk 10 Scroll Box (gives 10 LV10 Wind Walker Scroll)	i	1
12918	Adrenaline 5 Scroll Box (gives 10 LV5 Adrenaline Scroll)	i	1
12919	Megaphone Box (gives 10 Megaphone)	i	1
12920	Enriched Elunium Box (gives 10 Enriched Elunium)	i	1
12921	Enriched Oridecon Box (gives 10 Enriched Oridecon)	i	1
12922	Token of Siegfried Box (gives 10 Token Of Siegfried)	i	1
12923	December Lucky Box (something unknown is inside)	i	1
12926	December Lucky Box (something unknown is inside)	i	1
12927	Aspersio Scroll Box (gives 10 Sacred Scroll)	i	1
12928	Sacred Scroll (casts Aspersio Lv 5)	i	1
12933	Summer Hat Pack (something unknown is inside)	i	1
12935	Infiltrator Box (something unknown is inside)	i	1
12936	Muramasa Box (something unknown is inside)	i	1
12937	Excalibur Box (something unknown is inside)	i	1
12938	Combat Knife Box (something unknown is inside)	i	0
12939	Dagger of Counter Box (something unknown is inside)	i	0
12940	Kaiser Knuckle Box (something unknown is inside)	i	0
12941	Poll Axe Box (something unknown is inside)	i	0
12942	Mighty Staff Box (something unknown is inside)	i	0
12943	Light Epsilon Box (something unknown is inside)	i	0
12944	Ballista Box (something unknown is inside)	i	0
12945	Sage's Diary Box (something unknown is inside)	i	0
12946	Asura Box (something unknown is inside)	i	0
12947	Apple of Archer Box (something unknown is inside)	i	0
12948	Bunny Band Box (something unknown is inside)	i	0
12949	Sakkat Box (something unknown is inside)	i	1
12950	Grand Circlet Box (something unknown is inside)	i	1
12951	Elven Ears Box (something unknown is inside)	i	0
12952	Steel Flower Box (something unknown is inside)	i	0
12953	Critical Ring Box (something unknown is inside)	i	0
12954	Earring Box (something unknown is inside)	i	0
12955	Ring Box (something unknown is inside)	i	1
12956	Necklace Box (something unknown is inside)	i	0
12957	Glove Box (something unknown is inside)	i	0
12958	Brooch Box (something unknown is inside)	i	0
12959	Rosary Box (something unknown is inside)	i	0
12960	Safety Ring Box (something unknown is inside)	i	0
12961	Vesper Core 01 Box (something unknown is inside)	i	1
12962	Vesper Core 02 Box (something unknown is inside)	i	1
12963	Vesper Core 03 Box (something unknown is inside)	i	1
12964	Vesper Core 04 Box (something unknown is inside)	i	1
12965	Emergency Level 1 Scroll Box (gives Emergency Level 1 Scroll)	i	1
12966	Emergency Level 2 Scroll Box (gives Emergency Level 2 Scroll)	i	1
12967	Emergency Level 3 Scroll Box (gives Emergency Level 3 Scroll)	i	1
12968	Emergency Level 1 Scroll (casts Item Emergency Call Lv 1)	i	1
12969	Emergency Level 2 Scroll (casts Item Emergency Call Lv 2)	i	1
12970	Emergency Level 3 Scroll (casts Item Emergency Call Lv 3)	i	1
12971	Teleport Scroll Box 1 (gives 10 Teleport Scroll 1)	i	1
12972	Teleport Scroll Box 2 (gives 10 Teleport Scroll 2)	i	1
12973	Teleport Scroll Box 3 (gives 10 Teleport Scroll 3)	i	1
12974	Teleport Scroll Box 4 (gives 10 Teleport Scroll 4)	i	1
12975	Teleport Scroll Box 5 (gives 10 Teleport Scroll 5)	i	1
12976	Teleport Scroll Box 6 (gives 10 Teleport Scroll 6)	i	1
12977	Teleport Scroll 1 (cash shop service, Tele)	i	1
12978	Teleport Scroll 2 (cash shop service, Tele)	i	1
12979	Teleport Scroll 3 (cash shop service, Tele)	i	1
12980	Teleport Scroll 4 (cash shop service, Tele)	i	1
12981	Teleport Scroll 5 (cash shop service, Tele)	i	1
12982	Teleport Scroll 6 (cash shop service, Tele)	i	1
12995	White Herb Box (gives 15 White Herb)	i	1
12996	Blue Herb Box (gives 15 Blue Herb)	i	1
12997	Elunium Box (gives 5 Elunium)	i	1
12998	Oridecon Box (gives 5 Oridecon)	i	1
12999	Dead Branch Box (gives 3 Dead Branch)	i	1
13500	Life Insurrance Box (gives 10 Life Insurrance Certificate)	i	1
13501	Experience Scroll Box (something unknown is inside)	i	1
13502	Refined Drooping Cat Box (something unknown is inside)	i	1
13503	Baphomet Horns Box (something unknown is inside)	i	1
13504	Refined Deviruchi Hat Box (something unknown is inside)	i	1
13505	Executioner Box (something unknown is inside)	i	1
13506	Refined Bloody Axe Box (something unknown is inside)	i	1
13507	Tomahawk Box (something unknown is inside)	i	1
13508	Rudra Bow Box (something unknown is inside)	i	1
13509	Cutlas Box (something unknown is inside)	i	1
13510	Solar Sword Box (something unknown is inside)	i	1
13511	Refined Swordbreaker Box (something unknown is inside)	i	1
13512	Refined Mailbreaker Box (something unknown is inside)	i	1
13513	Moonlight Dagger Box (something unknown is inside)	i	1
13514	Wrench Box (something unknown is inside)	i	1
13515	Grape Box (gives 10 Grape)	i	1
13516	Royal Jelly Box (gives 5 Royal Jelly)	i	1
13517	Yggdrasil Berry Box (gives 3 Yggdrasil Berry)	i	1
13531	Light Red Potion Box (gives 50 Light Red Potion)	i	1
13532	Light Orange Potion Box (gives 50 Light Orange Potion)	i	1
13533	Light Yellow Potion Box (gives 50 Light Yellow Potion)	i	1
13534	Light White Potion Box (gives 50 Light White Potion)	i	1
13535	Light Concentration Potion Box (gives 20 Light Concentration Potion)	i	1
13536	Light Awakening Potion Box (gives 20 Light Awakening Potion)	i	1
13537	Light Berserk Potion Box (gives 20 Light Berserk Potion)	i	1
13538	Meteor Storm Scroll Box (gives 10 Meteor Storm Scroll)	i	1
13539	Storm Gust Scroll Box (gives 10 Storm Gust Scroll)	i	1
13540	Lord of Vermilion Scroll Box (gives 10 Lord of Vermilion Scroll)	i	1
13541	Lex Aeterna Scroll Box (gives 10 Lex Aeterna Scroll)	i	1
13542	Magnificat Scroll Box (gives 10 Magnificat Scroll)	i	1
13547	Repair Weapon Scroll Box (something unknown is inside)	i	1
13548	Big Bun Box (gives 10 Big Bun)	i	1
13549	Pill Box (gives 10 Pill)	i	1
13550	Fish Slice Box (gives 10 Superb Fish Slice)	i	1
13551	Chewy Ricecake Box (gives 10 Chewy Ricecake)	i	1
13552	Pastry Box (gives 10 Oriental Pastry)	i	1
13553	Dungeon Teleport Scroll 5 Box (gives 5 Dungeon Teleport Scroll)	i	1
13569	PVP Teleport Scroll Box (gives 10 PVP Teleport Scroll)	i	1
13570	Giant Fly Wing 50 Box (gives 50 Giant Fly Wing)	i	1
13571	Giant Fly Wing 100 Box (gives 100 Giant Fly Wing)	i	1
13572	Hwergelmir's Tonic 30 Box (gives 30 Hwergelmir's Tonic)	i	1
13573	Hwergelmir's Tonic 50 Box (gives 50 Hwergelmir's Tonic)	i	1
13574	Nine Tail Dish 30 Box (gives 30 Cooked Nine Tail's Tails)	i	1
13575	Nine Tail Dish 50 Box (gives 50 Cooked Nine Tail's Tails)	i	1
13576	Increase Agility Scroll 30 Box (gives 30 LV10 Agil Scroll)	i	1
13577	Increase Agility Scroll 50 Box (gives 50 LV10 Agil Scroll)	i	1
13578	Stew of Immortality 30 Box (gives 30 Stew Of Immortality)	i	1
13579	Stew of Immortality 50 Box (gives 50 Stew Of Immortality)	i	1
13580	Life Insurrance 30 Box (gives 30 Life Insurance)	i	1
13581	Life Insurrance 50 Box (gives 50 Life Insurance)	i	1
13582	Convex Mirror 5 Box (gives 5 Convex Mirror)	i	1
13583	Convex Mirror 30 Box (gives 30 Convex Mirror)	i	1
13584	Blessing Scroll 30 Box (gives 30 LV10 Blessing Scroll)	i	1
13585	Blessing Scroll 50 Box (gives 50 LV10 Blessing Scroll)	i	1
13586	Adrenaline Rush Scroll 30 Box (gives 30 LV5 Adrenaline Scroll)	i	1
13587	Adrenaline Rush Scroll 50 Box (gives 50 LV5 Adrenaline Scroll)	i	1
13588	Assumptio Scroll 30 Box (gives 30 LV5 Assumptio Scroll)	i	1
13589	Assumptio Scroll 50 Box (gives 50 LV5 Assumptio Scroll)	i	1
13590	Aspersio Scroll 30 Box (something unknown is inside)	i	1
13591	Aspersio Scroll 50 Box (something unknown is inside)	i	1
13592	Steamed Scorpion 30 Box (gives 30 Steamed Scorpion)	i	1
13593	Steamed Scorpion 50 Box (gives 50 Steamed Scorpion)	i	1
13594	Wind Walk Scroll 30 Box (gives 30 LV10 Wind Walker Scroll)	i	1
13595	Wind Walk Scroll 50 Box (gives 50 LV10 Wind Walker Scroll)	i	1
13596	Dragon Breath Cocktail 30 Box (gives 30 Dragon Breath Cocktail)	i	1
13597	Dragon Breath Cocktail 50 Box (gives 50 Dragon Breath Cocktail)	i	1
13598	Field Manual Box (gives Battle Manual)	i	1
13599	Field Manual 5 Box (gives 5 Battle Manual)	i	1
13600	Token of Siegfried 5 Box (gives 5 Token Of Siegfried)	i	1
13601	Token of Siegfried 20 Box (gives 20 Token Of Siegfried)	i	1
13602	Kafra Card 30 Box (gives 30 Kafra Card)	i	1
13603	Kafra Card 50 Box (gives 50 Kafra Card)	i	1
13604	Steamed Tongue 30 Box (gives 30 Steamed Tongue)	i	1
13605	Steamed Tongue 50 Box (gives 50 Steamed Tongue)	i	1
13606	Bubble Gum Box (gives Bubble Gum)	i	1
13607	Bubble Gum 5 Box (gives 5 Bubble Gum)	i	1
13608	Megaphone Box (gives Megaphone)	i	1
13609	Megaphone 5 Box (gives 5 Megaphone)	i	1
13610	Enriched Elunium 5 Box (gives 5 Enriched Elunium)	i	1
13611	Enriched Oridecon 5 Box (gives 5 Enriched Oridecon)	i	1
13612	Arrest Handcuffs Box (something unknown is inside)	i	1
13624	Evasion Scroll Box (gives Evasion Scroll)	i	1
13625	Concentration Scroll Box (gives Concentration Scroll)	i	1
13646	Refined Infiltrator Box (something unknown is inside)	i	1
13647	Refined Muramasa Box (something unknown is inside)	i	1
13648	Refined Excalibur Box (something unknown is inside)	i	1
13649	Refined Combat Knife Box (something unknown is inside)	i	1
13650	Refined Dagger of Counter Box (something unknown is inside)	i	1
13651	Refined Kaiser Knuckle Box (something unknown is inside)	i	1
13652	Refined Pole Axe Box (something unknown is inside)	i	1
13653	Refined Mighty Staff Box (something unknown is inside)	i	1
13654	Refined Light Epsilon Box (something unknown is inside)	i	1
13655	Refined Ballista Box (something unknown is inside)	i	1
13656	Refined Sage's Diary Box (something unknown is inside)	i	1
13657	Refined Ashura Box (something unknown is inside)	i	1
13658	Refined Apple of Archer Box (something unknown is inside)	i	1
13659	Refined Bunny Band Box (something unknown is inside)	i	1
13660	Refined Sakkat Box (something unknown is inside)	i	1
13661	Refined Grand Circlet Box (something unknown is inside)	i	1
13662	Refined Elven Ears Box (something unknown is inside)	i	1
13663	Refined Romantic Flower Box (something unknown is inside)	i	1
13664	Refined Critical Ring Box (something unknown is inside)	i	1
13665	Refined Earring Box (something unknown is inside)	i	1
13666	Refined Ring Box (something unknown is inside)	i	1
13667	Refined Necklace Box (something unknown is inside)	i	1
13668	Refined Glove Box (something unknown is inside)	i	1
13669	Refined Brooch Box (something unknown is inside)	i	1
13670	Refined Rosary Box (something unknown is inside)	i	1
13671	Refined Safety Ring Box (something unknown is inside)	i	1
13672	Refined Vesper Core 01 Box (something unknown is inside)	i	1
13673	Refined Vesper Core 02 Box (something unknown is inside)	i	1
13674	Refined Vesper Core 03 Box (something unknown is inside)	i	1
13675	Refined Vesper Core 04 Box (something unknown is inside)	i	1
13676	Refined Drooping Cat Box (something unknown is inside)	i	1
13677	Refined Majestic Goat Box (something unknown is inside)	i	1
13678	Refined Deviruchi Hat Box (something unknown is inside)	i	1
13679	Refined Executioner Box (something unknown is inside)	i	1
13680	Punksutawney Phil's Lucky Box (something unknown is inside)	i	1
13681	Serpent's Surprise (something unknown is inside)	i	1
13682	Refined Rudra Bow Box (something unknown is inside)	i	1
13683	Lovely Groove Pack (something unknown is inside)	i	1
13684	Refined Solar Sword Box (something unknown is inside)	i	1
13685	Refined Swordbreaker Box (something unknown is inside)	i	1
13686	Refined Mailbreaker Box (something unknown is inside)	i	1
13687	Apocalypse Survivor Fire Sale Box (something unknown is inside)	i	1
13688	Refined Wrench Box (something unknown is inside)	i	1
13689	Bok Choy Box (gives 100 Bok Choy)	i	1
13690	Green Maiden Cake Box (gives 100 Green Maiden's Cake)	i	1
13710	Gym Pass Box (gives 10 Gym Pass)	i	1
13711	Small Life Potion 10 Box (gives 10 Small Life Potion)	i	1
13712	Small Life Potion 30 Box (gives 30 Small Life Potion)	i	1
13713	Small Life Potion 50 Box (gives 50 Small Life Potion)	i	1
13714	Medium Life Potion 10 Box (gives 10 Medium Life Potion)	i	1
13715	Medium Life Potion 30 Box (gives 30 Medium Life Potion)	i	1
13716	Medium Life Potion 50 Box (gives 50 Medium Life Potion)	i	1
13717	Abrasive 5 Box (gives 5 Abrasive)	i	1
13718	Abrasive 10 Box (gives 10 Abrasive)	i	1
13719	Regeneration Potion 5 Box (gives 5 Regeneration Potion)	i	1
13720	Regeneration 10 Box (gives 10 Regeneration Potion)	i	1
13721	Dungeon Teleport Scroll 10 Box (gives 10 Dungeon Teleport Scroll)	i	1
13722	Pecopeco Hairband Box (something unknown is inside)	i	1
13723	Red Glasses Box (something unknown is inside)	i	1
13724	Whisper Mask Box (something unknown is inside)	i	1
13725	Ramen Hat Box (something unknown is inside)	i	1
13734	Peco Peco Hairband Box (something unknown is inside)	i	1
13735	Red Glasses Box (something unknown is inside)	i	1
13736	Whisper Mask Box (something unknown is inside)	i	1
13737	Ramen Hat Box (something unknown is inside)	i	1
13738	Glass of Illusion 5 Box (gives 5 Glass of Illusion)	i	1
13739	Glass of Illusion 10 Box (gives 10 Glass of Illusion)	i	1
13740	Shadow Armor Scroll 5 Box (gives 5 Shadow Armor Scroll)	i	1
13741	Shadow Armor Scroll 10 Box (gives 10 Shadow Armor Scroll)	i	1
13742	Shadow Armor Scroll 30 Box (gives 30 Shadow Armor Scroll)	i	1
13743	Holy Armor Scroll 5 Box (gives 5 Holy Armor Scroll)	i	1
13744	Holy Armor Scroll 10 Box (gives 10 Holy Armor Scroll)	i	1
13745	Holy Armor Scroll 30 Box (gives 30 Holy Armor Scroll)	i	1
13746	Small Defense Potion 10 Box (gives 10 Small Defense Potion)	i	1
13747	Small Defense Potion 30 Box (gives 30 Small Defense Potion)	i	1
13748	Small Defense Potion 50 Box (gives 50 Small Defense Potion)	i	1
13749	Big Defense Potion 10 Box (gives 10 Big Defense Potion)	i	1
13750	Big Defense Potion 30 Box (gives 30 Big Defense Potion)	i	1
13751	Big Defense Potion 50 Box (gives 50 Big Defense Potion)	i	1
13752	Small Magic Defense Potion 10 Box (gives 10 Small Magic Defense Potion)	i	1
13753	Small Magic Defense Potion 30 Box (gives 30 Small Magic Defense Potion)	i	1
13754	Small Magic Defense Potion 50 Box (gives 50 Small Magic Defense Potion)	i	1
13755	Big Magic Defense Potion 10 Box (gives 10 Big Magic Defense Potion)	i	1
13756	Big Magic Defense Potion 30 Box (gives 30 Big Magic Defense Potion)	i	1
13757	Big Magic Defense Potion 50 Box (gives 50 Big Magic Defense Potion)	i	1
13758	Field Manual 300% Box (gives 20 Field Manual 300%)	i	1
13759	Blue Herb Box (gives 50 Blue Herb)	i	1
13760	Honey Box (gives 100 Honey)	i	1
13761	Empty Bottle Box (gives 500 Empty Bottle)	i	1
13762	Royal Jelly Box (gives 70 Royal Jelly)	i	1
13765	Fully Closed Certificate (something unknown is inside)	i	1
13766	Nagan Box (something unknown is inside)	i	1
13767	Skewer Box (something unknown is inside)	i	1
13768	Survival Rod Box (something unknown is inside)	i	1
13769	Quadrille Box (something unknown is inside)	i	1
13770	Great Axe Box (something unknown is inside)	i	1
13771	Bloody Roar Box (something unknown is inside)	i	1
13772	Hardback Box (something unknown is inside)	i	1
13773	Refined Fireblend Box (something unknown is inside)	i	1
13774	Immaterial Sword Box (something unknown is inside)	i	1
13775	Unholy Touch Box (something unknown is inside)	i	1
13776	Cloak Of Survival Box (something unknown is inside)	i	1
13777	Masquerade Box (something unknown is inside)	i	1
13778	Orc Hero Helm Box (something unknown is inside)	i	1
13779	Evil Wing Ears Box (something unknown is inside)	i	1
13780	Dark Blindfold Box (something unknown is inside)	i	1
13781	Refined Drooping Cat Box (something unknown is inside)	i	1
13782	Corsair Box (something unknown is inside)	i	1
13783	Bloody Iron Ball Box (something unknown is inside)	i	1
13784	Spiritual Ring Box (something unknown is inside)	i	1
13785	Nagan Box (something unknown is inside)	i	1
13786	Refined Brocca Box (something unknown is inside)	i	1
13787	Refined Staff of Survival Box (something unknown is inside)	i	1
13788	Refined Quadrille Box (something unknown is inside)	i	1
13789	Refined Great Axe Box (something unknown is inside)	i	1
13790	Refined Bloody Roar Box (something unknown is inside)	i	1
13791	Refined Hardcover Book Box (something unknown is inside)	i	1
13792	Fire Brand Box (something unknown is inside)	i	1
13793	Black Friday Groove Pack (something unknown is inside)	i	1
13794	Cyber Monday Lucky Box (something unknown is inside)	i	1
13795	Refined Manteau of Survival Box (something unknown is inside)	i	1
13796	Butterfly Mask Box (something unknown is inside)	i	1
13797	Refined Helmet of Orc Hero Box (something unknown is inside)	i	1
13798	Refined Wing of Diablo Box (something unknown is inside)	i	1
13799	Refined Dark Blinder Box (something unknown is inside)	i	1
13800	Refined Drooping Cat Box (something unknown is inside)	i	1
13801	Refined Corsair Box (something unknown is inside)	i	1
13802	Refined Bloodied Shackle Ball Box (something unknown is inside)	i	1
13803	Refined Spiritual Ring Box (something unknown is inside)	i	1
13804	I Love You Firecracker Box (gives 10 I Love You Firecracker)	i	1
13805	Whiteday Firecracker Box (gives 10 Whiteday Firecracker)	i	1
13806	Valentine's Day Firecracker Box (gives 10 Valentine's Day Firecracker)	i	1
13807	Birthday Firecracker Box (gives 10 Birthday Firecracker)	i	1
13808	Xmas Firecracker Box (gives 10 Xmas Firecracker)	i	1
13809	Blue Gemstone Box (gives 100 Blue Gemstone)	i	1
13810	Light Blue Potion Box (gives 25 Light Blue Potion)	i	1
13811	Food Box Vol 1 (something unknown is inside)	i	1
13812	Food Box Vol 2 (something unknown is inside)	i	1
13813	Food Box Vol 3 (something unknown is inside)	i	1
13814	Healing Box (something unknown is inside)	i	1
13815	Knife Goblin Taming Box (gives 10 Knife Goblin Ring)	i	1
13816	Flail Goblin Taming Box (gives 10 Flail Goblin Ring)	i	1
13817	Hammer Goblin Taming Box (gives 10 Hammer Goblin Ring)	i	1
13818	Red Deleter Taming Box (gives 10 Holy Marble)	i	1
13819	Diabolic Taming Box (gives 10 Red Burning Stone)	i	1
13820	Wanderer Taming Box (gives 10 Vagabond's Skull)	i	1
13821	Green Apple Box (gives 10 Green Apple)	i	1
13822	Barbeque Box (gives 10 Whole Barbecue)	i	1
13823	Meat Skewer Box (gives 10 Meat Veg Skewer)	i	1
13824	Spirit Liquor Box (gives 10 Spirit Liquor)	i	1
13825	Old Green Box (something unknown is inside)	i	20
13826	Power Box 1 (something unknown is inside)	i	1
13827	Power Box 2 (something unknown is inside)	i	1
13828	Resist Box 1 (something unknown is inside)	i	1
13829	Resist Box 2 (something unknown is inside)	i	1
13830	Stat Boost 1 (something unknown is inside)	i	1
13831	Stat Boost 2 (something unknown is inside)	i	1
13832	Stat Boost 3 (something unknown is inside)	i	1
13833	Stat Boost 4 (something unknown is inside)	i	1
13834	Dungeon Teleport Scroll II 5 Box (gives 5 Dungeon Teleport Scroll II)	i	1
13835	Dungeon Teleport Scroll II 10 Box (gives 10 Dungeon Teleport Scroll II)	i	1
13836	Steamed Tongue Box (gives Steamed Tongue)	i	1
13837	Steamed Desert Scorpions Box (gives Steamed Desert Scorpions)	i	1
13838	Dragon Breath Cocktail Box (gives Dragon Breath Cocktail)	i	1
13839	Hwergelmir's Tonic Box (gives Hwergelmir's Tonic)	i	1
13840	Cooked Nine Tail Box (gives Cooked Nine Tail)	i	1
13841	Immortal Stew Box (gives Immortal Stew)	i	1
13842	Payment Statement for Kafra Employee Box (gives Payment Statement for Kafra Employee)	i	1
13843	Field Manual Box (gives Field Manual 25%)	i	1
13844	Heroic Stone Box (gives Heroic Stone)	i	1
13845	Mystery Travel Sack A (something unknown is inside)	i	1
13846	Mystery Travel Sack B (something unknown is inside)	i	1
13847	Mystery Travel Sack C (something unknown is inside)	i	1
13848	Mystery Travel Sack D (something unknown is inside)	i	1
13849	Yellow Butterfly Wing 5 Box (gives 5 Yellow Butterfly Wing)	i	1
13850	Yellow Butterfly Wing Box (gives 10 Yellow Butterfly Wing)	i	1
13851	Green Butterfly Wing 5 Box (gives 5 Green Butterfly Wing)	i	1
13852	Green Butterfly Wing Box (gives 10 Green Butterfly Wing)	i	1
13853	Red Butterfly Wing 5 Box (gives 5 Red Butterfly Wing)	i	1
13854	Red Butterfly Wing Box (gives 10 Red Butterfly Wing)	i	1
13855	Blue Butterfly Wing 5 Box (gives 5 Blue Butterfly Wing)	i	1
13856	Blue Butterfly Wing Box (gives 10 Blue Butterfly Wing)	i	1
13857	Candy 5 Box (gives 5 Jumping Candy)	i	1
13858	Candy 10 Box (gives 10 Jumping Candy)	i	1
13859	Directive Envelope A (gives Directive)	i	1
13860	Directive Envelope B (gives Directive)	i	1
13861	Small Field Manual Box (gives 4 Battle Manual)	i	1
13863	Repair Weapon Scroll 10 Box (something unknown is inside)	i	1
13864	Hockey Mask Box (something unknown is inside)	i	1
13865	Observer Box (something unknown is inside · Lv 35)	i	1		Observer Box (something unknown is inside)
13866	Flying Angel Box (gives Flapping Angel Wing)	i	1
13867	Neko Mimi Box (gives Neko Mimi)	i	1
13868	Moonlight Flower Hat Box (gives Moonlight Flower Hat)	i	1
13869	Baby Chick Hat Box (gives Chick Hat)	i	1
13870	Beauty Gift Certificate Box (gives Hairstyle Coupon)	i	1
13871	Mage Card Box (something unknown is inside)	i	1
13872	Acolyte Card Box (something unknown is inside)	i	1
13873	Archer Card Box (something unknown is inside)	i	1
13874	Swordman Card Box (something unknown is inside)	i	1
13875	Thief Card Box (something unknown is inside)	i	1
13876	Merchant Card Box (something unknown is inside)	i	1
13877	Clock Tower Card Box (something unknown is inside)	i	1
13878	Geffenia Card Box (something unknown is inside)	i	1
13879	Owl Card Box (something unknown is inside)	i	1
13880	Ghost Card Box (something unknown is inside)	i	1
13881	Nightmare Card Box (something unknown is inside)	i	1
13882	Curse Card Box (gives 4 Magnolia Card)	i	1
13883	Sleep Card Box (gives 4 Plankton Card)	i	1
13884	Freeze Card Box (gives 4 Marina Card)	i	1
13885	Stun Card Box (gives 4 Savage Babe Card)	i	1
13886	Silence Card Box (gives 4 Metaller Card)	i	1
13887	Blind Card Box (gives 4 Familiar Card)	i	1
13888	Chaos Card Box (gives 4 Requiem Card)	i	1
13889	Elunium Box (gives 10 Elunium)	i	1
13890	Oridecon Box (gives 10 Oridecon)	i	1
13891	Fire Converter Box (gives 10 Elemental Converter)	i	1
13892	Water Converter Box (gives 10 Elemental Converter)	i	1
13893	Wind Converter Box (gives 10 Elemental Converter)	i	1
13894	Earth Converter Box (gives 10 Elemental Converter)	i	1
13896	Mimic Summoning 5 Box (gives 5 Mimic Scroll)	i	1
13897	Disguise Summoning 5 Box (gives 5 Disguise Scroll)	i	1
13898	Alice Summoning 5 Box (gives 5 Alice Scroll)	i	1
13899	Mimic Summoning 10 Box (gives 10 Mimic Scroll)	i	1
13900	Disguise Summoning 10 Box (gives 10 Disguise Scroll)	i	1
13901	Alice Summoning 10 Box (gives 10 Alice Scroll)	i	1
13902	Fish Head Hat Box (gives Fish Head Hat)	i	1
13903	Santa Poring Box (gives Santa Poring Hat [1])	i	1
13904	Bell Ribbon Box (gives Bell Ribbon [1])	i	1
13905	XM Hardcore Set Box (something unknown is inside)	i	1
13906	XM Kitty Set Box (something unknown is inside)	i	1
13907	XM Softcore Set Box (something unknown is inside)	i	1
13908	XM Deviruchi Set Box (something unknown is inside)	i	1
13909	MVP Hunting Box (something unknown is inside)	i	1
13910	XM Brewing Set Box (something unknown is inside)	i	1
13912	Party Blessing 10 Scroll Box (gives 10 Party Blessing 10 Scroll)	i	1
13913	Party Increase Agi 10 Scroll Box (gives 10 Party Increase Agi 10 Scroll)	i	1
13914	Party Assumptio 5 Scroll Box (gives 10 Party Assumptio 5 Scroll)	i	1
13915	Love Angel Magic Powder Box (something unknown is inside)	i	1
13916	Squirrel Magic Powder Box (something unknown is inside)	i	1
13917	Gogo Magic Powder Box (something unknown is inside)	i	1
13918	Koneko Hat Box (gives Koneko Hat)	i	1
13919	Baphomet Horns Box (gives Gigantic Majestic Goat)	i	1
13920	Flying Evil Wing Box (gives Flying Evil Wing [1])	i	1
13921	Gentleman's Pipe Box (gives Gentleman's Pipe)	i	1
13922	Bunny Top Hat Box (gives Bunny Top Hat)	i	1
13923	Dark Randgris Helm Box (gives Dark Randgris Helm [1])	i	1
13924	Orc Hero Headdress Box (gives Orc Hero Headdress [1])	i	1
13925	Lucky Scroll08 (something unknown is inside)	i	1
13926	Crusader Card Box (something unknown is inside)	i	1
13927	Alchemist Card Box (something unknown is inside)	i	1
13928	Rogue Card Box (something unknown is inside)	i	1
13929	Bard Dancer Card Box (something unknown is inside)	i	1
13930	Sage card box (something unknown is inside)	i	1
13931	Monk Card Box (something unknown is inside)	i	1
13932	Sylph Box (gives 4 Hill Wind Card)	i	1
13933	Undine Box (gives 4 Laurell Weinder Card)	i	1
13934	Salamander Box (gives 4 Red Ferus Card)	i	1
13935	Soul Box (gives 4 Death Word Card)	i	1
13936	Gnome Box (gives 4 Pitman Card)	i	1
13937	Robo Eye Box (gives Robo Eye)	i	1
13938	Maiden's Twin Ribbon Box (gives Twin Ribbon [1])	i	1
13939	Diadem Box (gives Diadem [1])	i	1
13941	Valentine Scroll (something unknown is inside)	i	1
13942	Love Angel Magic Powder Box 30 Days (something unknown is inside)	i	1
13943	Squirrel Magic Powder Box 30 Days (something unknown is inside)	i	1
13944	Gogo Magic Powder Box 30 Days (something unknown is inside)	i	1
13951	Western Outlaw Box (something unknown is inside)	i	1
13952	Lever Action Rifle Box (something unknown is inside)	i	1
13953	All In One Ring Box (something unknown is inside)	i	1
13954	Spiritual Tunic Box (something unknown is inside)	i	1
13955	Recuvative Armor Box (something unknown is inside)	i	1
13956	Shell Of Resistance Box (something unknown is inside)	i	1
13957	Silf Manteau Box (something unknown is inside)	i	1
13958	Refresh Shoes Box (something unknown is inside)	i	1
13959	Crunch Toast Box (something unknown is inside)	i	1
13961	Mochi Box (gives 5 Mochi)	i	1
13962	Defolty Doll Hat Box (gives Defolty Doll Hat [1])	i	1
13963	Glaris Doll Hat Box (gives Glaris Doll Hat [1])	i	1
13964	Sorin Doll Hat Box (gives Sorin Doll Hat [1])	i	1
13965	Tailring Doll Hat Box (gives Telling Doll Hat [1])	i	1
13966	Vinit Doll Hat Box (gives Bennit Doll Hat [1])	i	1
13967	W Doll Hat Box (gives W Doll Hat [1])	i	1
13968	Bubble Gum Hat Box (something unknown is inside)	i	1
13969	July Jubilee Groove Pack (something unknown is inside)	i	1
13970	Iron Box (gives 10 Iron)	i	1
13971	Steel Box (gives 10 Steel)	i	1
13972	Coal Box (gives 10 Coal)	i	1
13973	Poison Bottle Box (gives 30 Poison Bottle)	i	1
13975	Diary Magic Powder Box (something unknown is inside)	i	1
13976	Mini Heart Magic Powder Box (something unknown is inside)	i	1
13977	Freshman Magic Powder Box (something unknown is inside)	i	1
13978	Kid Magic Powder Box (something unknown is inside)	i	1
13979	Magic Magic Powder Box (something unknown is inside)	i	1
13980	JJangu Magic Powder Box (something unknown is inside)	i	1
13981	Diary Magic Powder Box 30 Days (something unknown is inside)	i	1
13982	Mini Heart Magic Powder Box 30 Days (something unknown is inside)	i	1
13983	Freshman Magic Powder Box 30 Days (something unknown is inside)	i	1
13984	Kid Magic Powder Box 30 Days (something unknown is inside)	i	1
13985	Magic Magic Powder Box 30 Days (something unknown is inside)	i	1
13986	JJangu Magic Powder Box 30 Days (something unknown is inside)	i	1
13987	Rough Oridecon 5 Box (gives 5 Rough Oridecon)	i	1
13988	Rough Oridecon 50 Box (gives 50 Rough Oridecon)	i	1
13989	Acid Bomb 10 Box (something unknown is inside)	i	1
13990	JOB Battle Manual Box (gives 10 JOB Battle Manual)	i	1
13991	Tiger Mask Box (gives Tiger Mask)	i	1
13992	Pussy Cat Bell Box (gives Neko Mimi)	i	1
13993	Alice Hat Box (gives Alice Doll [1])	i	1
13994	Speed Potion 5 Box (gives 5 Speed Potion)	i	1
13995	Speed Potion 10 Box (gives 10 Speed Potion)	i	1
13996	Big Bun 100 Box (gives 100 Big Bun)	i	1
13997	Big Bun 500 Box (gives 500 Big Bun)	i	1
13998	Giant Fly Wing 500 Box (gives 500 Giant Fly Wing)	i	1
13999	Pill 100 Box (gives 100 Pill)	i	1
14000	Pill 500 Box (gives 500 Pill)	i	1
14004	Poison Bottle 10 Box (gives 10 Poison Bottle)	i	1
14005	Poison Bottle 5 Box (gives 5 Poison Bottle)	i	1
14006	Evolved Drooping Cat Box (gives Koneko Hat)	i	1
14007	Evolved Rabbits Headband Box (gives Bunny Top Hat)	i	1
14008	Evolved Helmet Of Orc Hero Box (gives Orc Hero Headdress [1])	i	1
14009	Love Angel Magic Powder Box (something unknown is inside)	i	1
14010	Squillroll Magic Powder Box (something unknown is inside)	i	1
14011	Gogo Magic Powder Box (something unknown is inside)	i	1
14012	Love Angel Magic Powder Box 30 Days (something unknown is inside)	i	1
14013	Squillroll Magic Powder Box 30 Days (something unknown is inside)	i	1
14014	Gogo Magic Powder Box 30 Days (something unknown is inside)	i	1
14015	Western Outlaw Box (something unknown is inside)	i	1
14016	Lever Action Rifle Box (something unknown is inside)	i	1
14017	All In One Ring Box (something unknown is inside)	i	1
14018	Spiritual Tunic Box (something unknown is inside)	i	1
14019	Recuvative Armor Box (something unknown is inside)	i	1
14020	Shell Of Resistance Box (something unknown is inside)	i	1
14021	Silf Manteau Box (something unknown is inside)	i	1
14022	Refresh Shoes Box (something unknown is inside)	i	1
14023	Crunch Toast Box (something unknown is inside)	i	1
14028	SantaPoring Cap Box (gives Santa Poring Hat [1])	i	1
14035	Alice Summoning 10 Box) (gives 10 Alice Scroll)	i	1
14036	New Style Box (gives Hairstyle Coupon)	i	1
14037	Repair Weapon Scroll Box (something unknown is inside)	i	1
14038	Repair Weapon Scroll 10 Box (something unknown is inside)	i	1
14039	Hockey Mask Box (something unknown is inside)	i	1
14040	Observer Box (something unknown is inside)	i	1
14053	Little Angel Doll Box (gives Little Angel Doll)	i	1
14054	Poring 3 Hats Box (gives Triple Poring Hat)	i	1
14055	Refined Nagan Box (something unknown is inside)	i	1
14056	Refined Brocca Box (something unknown is inside)	i	1
14057	Refined Survivor's Rod Box (something unknown is inside)	i	1
14058	Refined Quadrille Box (something unknown is inside)	i	1
14059	Refined Great Axe Box (something unknown is inside)	i	1
14060	Refined Bloody Roar Box (something unknown is inside)	i	1
14061	Refined Hardcover Book Box (something unknown is inside)	i	1
14062	Refined Fireblend Box (something unknown is inside)	i	1
14063	Refined Immaterial Sword Box (something unknown is inside)	i	1
14064	Refined Unholy Touch Box (something unknown is inside)	i	1
14065	Refined Survivor's Manteau Box (something unknown is inside)	i	1
14066	Refined Masquerade Box (something unknown is inside)	i	1
14067	Refined Helmet of Orc Hero Box (something unknown is inside)	i	1
14068	Refined Wing of Diablo Box (something unknown is inside)	i	1
14069	Refined Dark Blinder Box (something unknown is inside)	i	1
14070	Refined Drooping Cat Box (something unknown is inside)	i	1
14071	Refined Corsair Box (something unknown is inside)	i	1
14072	Refined Bloodied Shackle Ball Box (something unknown is inside)	i	1
14073	Refined Spiritual Ring Box (something unknown is inside)	i	1
14074	Wine Glass of Illusion 5 Box (gives 5 Glass of Illusion)	i	1
14076	Scroll of Shadow Armor 5 Box (gives 5 Shadow Armor Scroll)	i	1
14077	Scroll of Shadow Armor 10 Box (gives 10 Shadow Armor Scroll)	i	1
14078	Scroll of Shadow Armor 30 Box (gives 30 Shadow Armor Scroll)	i	1
14079	Scroll of Holy Armor 5 Box (gives 5 Holy Armor Scroll)	i	1
14080	Scroll of Holy Armor 10 Box (gives 10 Holy Armor Scroll)	i	1
14081	Scroll of Holy Armor 30 Box (gives 30 Holy Armor Scroll)	i	1
14083	Small Physical Defense Potion 30 Box (gives 30 Small Defense Potion)	i	1
14084	Small Physical Defense Potion 50 Box (gives 50 Small Defense Potion)	i	1
14086	Large Physical Defense Potion 30 Box (gives 30 Big Defense Potion)	i	1
14087	Large Physical Defense Potion 50 Box (gives 50 Big Defense Potion)	i	1
14089	Small Magical Defense Potion 30 Box (gives 30 Small Magic Defense Potion)	i	1
14090	Small Magical Defense Potion 50 Box (gives 50 Small Magic Defense Potion)	i	1
14092	Large Magical Defense Potion 30 Box (gives 30 Big Magic Defense Potion)	i	1
14093	Large Magical Defense Potion 50 Box (gives 50 Big Magic Defense Potion)	i	1
14098	Pecopeco Hairband Box (something unknown is inside)	i	1
14099	Red Glasses Box (something unknown is inside)	i	1
14100	Whisper Mask Box (something unknown is inside)	i	1
14101	Ramen Hat Box (something unknown is inside)	i	1
14103	Gym Membership Card Box (gives Gym Pass)	i	1
14108	Large Life Potion 30 Box (gives 30 Medium Life Potion)	i	1
14109	Large Life Potion 50 Box (gives 50 Medium Life Potion)	i	1
14113	Regeneration Potion 10 Box (gives 10 Regeneration Potion)	i	1
14115	Refined Infiltrator Box (something unknown is inside)	i	1
14116	Refined Muramasa Box (something unknown is inside)	i	1
14117	Refined Excalibur Box (something unknown is inside)	i	1
14118	Combat Knife Box (something unknown is inside)	i	1
14119	Counter Dagger Box (something unknown is inside)	i	1
14120	Refined Kaiser Knuckle Box (something unknown is inside)	i	1
14121	Refined Mighty Staff Box (something unknown is inside)	i	1
14122	Light Epsilon Box (something unknown is inside)	i	1
14123	Refined Ballista Box (something unknown is inside)	i	1
14124	Sage's Diary Box (something unknown is inside)	i	1
14125	Asura Box (something unknown is inside)	i	1
14126	Apple of Archer Box (something unknown is inside)	i	1
14127	Bunny Band Box (something unknown is inside)	i	1
14128	Refined Sakkat Box (something unknown is inside)	i	1
14129	Refined Grand Circlet Box (something unknown is inside)	i	1
14130	Elven Ears Box (something unknown is inside)	i	1
14131	Steel Flower Box (something unknown is inside)	i	1
14132	Critical Ring Box (something unknown is inside)	i	1
14133	Earring Box (something unknown is inside)	i	1
14134	Ring Box (something unknown is inside)	i	1
14135	Necklace Box (something unknown is inside)	i	1
14136	Glove Box (something unknown is inside)	i	1
14137	Brooch Box (something unknown is inside)	i	1
14138	Rosary Box (something unknown is inside)	i	1
14139	Safety Ring Box (something unknown is inside)	i	1
14140	Refined Vesper Core 01 Box (something unknown is inside)	i	1
14141	Refined Vesper Core 02 Box (something unknown is inside)	i	1
14142	Refined Vesper Core 03 Box (something unknown is inside)	i	1
14143	Refined Vesper Core 04 Box (something unknown is inside)	i	1
14144	Vigorgra Box1 (something unknown is inside)	i	1
14145	Vigorgra Box2 (something unknown is inside)	i	1
14146	Candy-Gram Lucky Box (something unknown is inside)	i	1
14147	Candy-Gram Lucky Crate (something unknown is inside)	i	1
14148	Vigorgra Box5 (something unknown is inside)	i	1
14149	Vigorgra Box6 (something unknown is inside)	i	1
14150	Vigorgra Box7 (something unknown is inside)	i	1
14151	Vigorgra Box8 (something unknown is inside)	i	1
14154	1 Hour Survival Pack (something unknown is inside)	i	1
14155	Weekend Hunting Pack (something unknown is inside)	i	1
14156	Battle Manual Box (gives 10 Battle Manual)	i	1
14171	Aspersio 5 Scroll Box (something unknown is inside)	i	1
14175	Megaphone 10 Box (gives 10 Megaphone)	i	1
14194	Lv10 Blessing Scroll Box 50 (gives 50 LV10 Blessing Scroll)	i	1
14198	Lv5 Assumptio Scroll Box 50 (gives 50 LV5 Assumptio Scroll)	i	1
14199	Aspersio Scroll 30 Box (something unknown is inside)	i	1
14200	Aspersio Scroll 50 Box (something unknown is inside)	i	1
14208	Battle Manual 5 Box (gives 5 Battle Manual)	i	1
14215	Bubble Gum Box (gives Bubble Gum)	i	1
14217	Megaphone Box (gives Megaphone)	i	1
14221	Mystical Amplification Scroll 10 Box (gives 10 Mystical Amplification Scroll)	i	1
14222	Mystical Amplification Scroll 30 Box (gives 30 Mystical Amplification Scroll)	i	1
14223	Mystical Amplification Scroll 50 Box (gives 50 Mystical Amplification Scroll)	i	1
14224	Quagmire Scroll 10 Box (gives 10 Quagmire Scroll)	i	1
14225	Quagmire Scroll 30 Box (gives 30 Quagmire Scroll)	i	1
14226	Quagmire Scroll 50 Box (gives 50 Quagmire Scroll)	i	1
14227	Healing Staff Box (something unknown is inside)	i	1
14228	Praccsinos Box (something unknown is inside)	i	1
14229	Cherry Blossom Scroll (something unknown is inside)	i	1
14232	Yggdrasil Berry 10 Box (gives 10 Yggdrasil Berry)	i	1
14233	Dead Branch 10 Box (gives 10 Dead Branch)	i	1
14234	Dead Branch 25 Box (gives 25 Dead Branch)	i	1
14235	Field Manual 2 Box (gives 2 Battle Manual)	i	1
14236	Steamed Tongue 20 Box (gives 20 Steamed Tongue)	i	1
14237	Steamed Desert Scorpions Box (20) (gives 20 Steamed Scorpion)	i	1
14238	Immortal Stew 20 Box (gives 20 Stew Of Immortality)	i	1
14239	Dragon Breath Cocktail 20 Box (gives 20 Dragon Breath Cocktail)	i	1
14240	Hwergelmir's Tonic 20 Box (gives 20 Hwergelmir's Tonic)	i	1
14241	Nine Tail Dish 20 Box (gives 20 Cooked Nine Tail's Tails)	i	1
14242	Beholder Ring Box (something unknown is inside)	i	1
14243	Hallow Ring Box (something unknown is inside)	i	1
14244	Clamorous Ring Box (something unknown is inside)	i	1
14245	Chemical Ring Box (something unknown is inside)	i	1
14246	Insecticide Ring Box (something unknown is inside)	i	1
14247	Fisher Ring Box (something unknown is inside)	i	1
14248	Decussate Ring Box (something unknown is inside)	i	1
14249	Bloody Ring Box (something unknown is inside)	i	1
14250	Satanic Ring Box (something unknown is inside)	i	1
14251	Dragon Ring Box (something unknown is inside)	i	1
14252	Neutral Ring Box2 (something unknown is inside)	i	1
14253	Hallow Ring Box2 (something unknown is inside)	i	1
14254	Clamorous Ring Box2 (something unknown is inside)	i	1
14255	Chemical Ring Box2 (something unknown is inside)	i	1
14256	Insecticide Ring Box2 (something unknown is inside)	i	1
14257	Fisher Ring Box2 (something unknown is inside)	i	1
14258	Decussate Ring Box2 (something unknown is inside)	i	1
14259	Bloody Ring Box2 (something unknown is inside)	i	1
14260	Satanic Ring Box2 (something unknown is inside)	i	1
14261	Dragon Ring Box2 (something unknown is inside)	i	1
14262	Diary Magic Powder Box (something unknown is inside)	i	1
14263	Mini Heart Magic Powder Box (something unknown is inside)	i	1
14264	Freshman Magic Powder Box (something unknown is inside)	i	1
14265	Kid Magic Powder Box (something unknown is inside)	i	1
14266	Magic Magic Powder Box (something unknown is inside)	i	1
14267	JJangu Magic Powder Box (something unknown is inside)	i	1
14268	Diary Magic Powder Box (something unknown is inside)	i	1
14269	Mini Heart Magic Powder Box (something unknown is inside)	i	1
14270	Freshman Magic Powder Box (something unknown is inside)	i	1
14271	Kid Magic Powder Box (something unknown is inside)	i	1
14272	Magic Magic Powder Box (something unknown is inside)	i	1
14273	JJangu Magic Powder Box (something unknown is inside)	i	1
14280	Healing Staff Box (something unknown is inside)	i	1
14281	Fraxinus Box (something unknown is inside)	i	1
14282	Emperium Box (gives Emperium)	i	1
14283	Written Oath Of Marriage Box (gives Written Oath Of Marriage)	i	1
14284	Neo Muffler Box (something unknown is inside · Lv 95)	i	1		Neo Muffler Box (something unknown is inside)
14285	Neo Valkyrja's Shield Box (something unknown is inside · Lv 95)	i	1		Neo Valkyrja's Shield Box (something unknown is inside)
14286	Neo Skull Ring Box (something unknown is inside · Lv 95)	i	1		Neo Skull Ring Box (something unknown is inside)
14287	Barricade Repair Kit (something unknown is inside)	i	1
14288	Guardian Stone Repair Kit (something unknown is inside)	i	1
14289	New Clothing Dye Coupon Box (gives Clothing Dye Coupon)	i	1
14290	Original Clothing Dye Coupon Box (gives Clothing Dye Coupon II)	i	1
14296	Angel Scroll (something unknown is inside)	i	1
14297	Devil Scroll (something unknown is inside)	i	1
14298	Surprise Scroll (something unknown is inside)	i	1
14299	Leaves of Grass Box (gives Leaves Of Grass)	i	1
14300	Mask Of Ifrit Box (gives Mask Of Ifrit [1])	i	1
14301	Ears Of Ifrit Box (gives Ears Of Ifrit)	i	1
14302	Filir Hat Box (gives Filir Hat)	i	1
14303	Angel Spirit Box (gives Angel Spirit)	i	1
14304	Scuba Mask Box (gives Scuba Gear)	i	1
14305	Neko Mimi Kafra Band Box (gives Neko Mimi Kafra [1])	i	1
14308	Ardor Scroll (something unknown is inside)	i	1
14309	Gangster Scarf Box (gives Gangster Scarf)	i	1
14310	Ninja's Scroll Box (gives Ninja Scroll)	i	1
14314	Phreeoni Scroll Box (gives 10 Phreeoni Scroll)	i	1
14315	Ghostring Scroll Box (gives 10 Ghostring Scroll)	i	1
14316	July7 Scroll (something unknown is inside)	i	1
14317	Bacsojin Scroll (something unknown is inside)	i	1
14318	Antenna Box (gives Radio Antenna)	i	1
14319	Tiraya Bonnet Box (gives Striped Hat [1])	i	1
14320	Balloon Hat Box (gives Tam [1])	i	1
14321	Holy Sabre Box (something unknown is inside)	i	1
14322	Book of Prayer Box (something unknown is inside)	i	1
14323	Phenomena Whip Box (something unknown is inside)	i	1
14324	Staff of Darkness Box (something unknown is inside)	i	1
14325	Monk Knuckle Box (something unknown is inside)	i	1
14326	Mace of Madness Box (something unknown is inside)	i	1
14327	Spear of Excellent Box (something unknown is inside)	i	1
14328	Bow of Evil Box (something unknown is inside)	i	1
14329	Katar of Speed Box (something unknown is inside)	i	1
14330	Sharpshooter Revolver Box (something unknown is inside)	i	1
14331	Guild Member Hat Box (something unknown is inside · Lv 10)	i	1		Guild Member Hat Box (something unknown is inside)
14332	Party Member Hat Box (something unknown is inside · Lv 10)	i	1		Party Member Hat Box (something unknown is inside)
14333	Boyfriend Hat Box (something unknown is inside · Lv 10)	i	1		Boyfriend Hat Box (something unknown is inside)
14334	Friend Hat Box (something unknown is inside · Lv 10)	i	1		Friend Hat Box (something unknown is inside)
14335	Girlfriend Hat Box (something unknown is inside · Lv 10)	i	1		Girlfriend Hat Box (something unknown is inside)
14336	Holy Marcher Hat Box (something unknown is inside · Lv 10)	i	1		Holy Marcher Hat Box (something unknown is inside)
14337	Guild Member Hat Box (something unknown is inside · Lv 10)	i	1		Guild Member Hat Box (something unknown is inside)
14338	Party Member Hat Box (something unknown is inside · Lv 10)	i	1		Party Member Hat Box (something unknown is inside)
14339	Boyfriend Hat Box (something unknown is inside · Lv 10)	i	1		Boyfriend Hat Box (something unknown is inside)
14340	Friend Hat Box (something unknown is inside · Lv 10)	i	1		Friend Hat Box (something unknown is inside)
14341	Girlfriend Hat Box (something unknown is inside · Lv 10)	i	1		Girlfriend Hat Box (something unknown is inside)
14342	Holy Marcher Hat Box	i	1
14343	Spiked Scarf Box (something unknown is inside)	i	1
14344	Rainbow Scarf Box (something unknown is inside)	i	1
14345	Animal Scroll (something unknown is inside)	i	1
14346	Brazilian Flag Hat Box (gives Brazilian Flag Hat [1])	i	1
14349	Mental Potion 20 Box (gives 20 Mental Potion)	i	1
14350	Mental Potion 50 Box (gives 50 Mental Potion)	i	1
14351	Tyr's Blessing 20 Box (gives 20 Tyr's Blessing)	i	1
14352	Tyr's Blessing 50 Box (gives 50 Tyr's Blessing)	i	1
14355	Mental Potion Box(20) (gives 20 Mental Potion)	i	1
14356	Mental Potion Box(50) (gives 50 Mental Potion)	i	1
14357	Tyr's Blessing Box(20) (gives 20 Tyr's Blessing)	i	1
14358	Tyr's Blessing Box(50) (gives 50 Tyr's Blessing)	i	1
14359	Tao Gunka Scroll Box (gives 10 Tao Gunka Scroll)	i	1
14360	Mistress Scroll Box (gives 10 Mistress Scroll)	i	1
14361	Orc HeroS Box (gives 10 Orc Hero Scroll)	i	1
14362	Orc LoadS Box (gives 10 Orc Lord Scroll)	i	1
14363	Heart Scroll (something unknown is inside)	i	1
14364	JOB Battle Manual Box (gives JOB Battle Manual)	i	1
14365	JOB Battle Manual Box(5) (gives 5 JOB Battle Manual)	i	1
14366	JOB Battle Manual Box(10) (gives 10 JOB Battle Manual)	i	1
14367	JOB Battle Manual Box (gives JOB Battle Manual)	i	1
14370	Goddess of Blessing Box (gives Goddess Of Blessing)	i	1
14371	Angel of Blessing Box (gives Angel Blessing)	i	1
14372	Powder Snow Box (gives Snow Powder)	i	1
14373	Small Hearts Box (gives Small Hearts)	i	1
14374	Extravagant Firework Box (gives Large Firecracker)	i	1
14375	Celestial Axe Box (gives Celestial Axe)	i	1
14376	Angeling Potion Box (gives Angeling Potion)	i	1
14377	Scream Megaphone Box (gives Scream Megaphone)	i	1
14378	Dungeon Teleport Scroll 3 Box (gives Dungeon Teleport Scroll 3)	i	1
14379	Love Daddy Box (gives Love Daddy Hat)	i	1
14380	Anubis Hat Box (gives Anubis Helm)	i	1
14381	Piercing Box M (gives Staff of Piercing)	i	1
14382	Lich Bone Box M (gives Lich's Bone Wand [2])	i	1
14383	Long Horn Box M (gives Long Horn [1])	i	1
14384	Hunting Spear Box M (gives Hunting Spear [1])	i	1
14385	Death Note Box M (gives Book of the Dead [2])	i	1
14386	Destruction Box M (gives Staff of Destruction [1])	i	1
14387	Rider Insignia Box M (gives Crest of the Rider [1])	i	1
14388	Mithril Cape Box M (gives Mithril Magic Manteau [1])	i	1
14389	Sniping Box M (gives Sniping Suit [1])	i	1
14390	Orleans Box M (gives Orlean's Gloves [1])	i	1
14391	Spiritual Box M (gives Spiritual Ring)	i	1
14392	Variant Box M (gives Variant Shoes)	i	1
14393	Universal Amulet Box (gives Universal Amulet)	i	1
14394	Cute Santa Hat Box (gives Twin Pompom By JB [1])	i	1
14395	Master's Hat Box (gives Ship Captain Hat [1])	i	1
14396	Red Minstrel Hat Box (gives Red Minstrel Hat [1])	i	1
14397	Bonus Box 01 (something unknown is inside)	i	1
14398	Bonus Box 02 (something unknown is inside)	i	1
14399	Bonus Box 03 (something unknown is inside)	i	1
14400	Bonus Box 04 (something unknown is inside)	i	1
14401	Bonus Box 05 (something unknown is inside)	i	1
14402	Bonus Box 06 (something unknown is inside)	i	1
14403	Bonus Box 07 (something unknown is inside)	i	1
14404	Bonus Box 08 (something unknown is inside)	i	1
14405	Bonus Box 09 (something unknown is inside)	i	1
14406	Bonus Box 10 (something unknown is inside)	i	1
14407	Xmas Scroll (something unknown is inside)	i	1
14408	New Year Scroll (something unknown is inside)	i	1
14409	Twin Pompom By JB Box (gives Twin Pompom By JB [1])	i	1
14410	Ship Captain Hat Box (gives Ship Captain Hat [1])	i	1
14412	Bonus Box 01 (something unknown is inside)	i	1
14413	Bonus Box 02 (something unknown is inside)	i	1
14414	Bonus Box 03 (something unknown is inside)	i	1
14415	Bonus Box 04 (something unknown is inside)	i	1
14416	Bonus Box 05 (something unknown is inside)	i	1
14417	Bonus Box 06 (something unknown is inside)	i	1
14418	Bonus Box 07 (something unknown is inside)	i	1
14419	Bonus Box 08 (something unknown is inside)	i	1
14420	Bonus Box 09 (something unknown is inside)	i	1
14421	Bonus Box 10 (something unknown is inside)	i	1
14422	Shaman's Document Box (gives Shaman's Document)	i	1
14423	Broken Sword Box	i	1
14424	Bijofnil Feather Box (gives Bijofnil Feather)	i	1
14426	Fortune Sword Box (something unknown is inside)	i	1
14427	Ice Pick Box (something unknown is inside)	i	1
14428	Kamaitachi Box (something unknown is inside)	i	1
14429	Spirited Guitar Box (something unknown is inside)	i	1
14430	Doom Slayer Box (something unknown is inside)	i	1
14431	Huuma Blaze Shuriken Box (something unknown is inside)	i	1
14432	Odin's Blessing Box (something unknown is inside)	i	1
14433	Ring of Flame Lord Box (something unknown is inside)	i	1
14434	Ring of Resonance Box (something unknown is inside)	i	1
14435	Student Cap Box (something unknown is inside)	i	1
14436	Ulle's Cap Box (something unknown is inside)	i	1
14437	Sphinx Hat Box (something unknown is inside)	i	1
14438	Honglyun's Sword Box (gives Honglyun's Sword [1])	i	1
14439	Power Of Thor Box (something unknown is inside)	i	0
14440	Dice Hat Box (gives Dice Hat)	i	1
14441	King Tiger Doll Hat Box (gives King Tiger Doll Hat [1])	i	1
14442	Wondering Wolf Helm Box (gives Wandering Wolf Helm [1])	i	1
14443	Pizza Hat Box (gives Pizza Hat)	i	1
14444	Icecream Hat Box (gives Icecream Hat)	i	1
14447	Pirate's Pride Box (gives Pirate's Pride [1])	i	1
14448	Necromancer's Hood Box (gives Necromancer's Hood)	i	1
14449	Huginn's First Egg (something unknown is inside)	i	200
14450	Huginn's Second Egg (something unknown is inside)	i	200
14451	Huginn's Third Egg	i	0
14452	Huginn's Fourth Egg	i	0
14453	Huginn's Fifth Egg	i	0
14454	Huginn's Sixth Egg	i	0
14455	Munin's First Egg	i	0
14456	Munin's Second Egg	i	0
14457	Munin's Third Egg	i	0
14458	Munin's Fourth Egg	i	0
14459	Magic Rabbit Hat Box (gives Rabbit Magic Hat)	i	1
14461	Ashura Fairy Hat Box (gives Asara Fairy Hat)	i	1
14463	Purple Cowboy Hat Box (gives Purple Cowboy Hat [1])	i	1
14469	Ox Tail Egg (something unknown is inside)	i	1
14485	Academy Badge Box (gives Academy Of Badge)	i	1
14486	Academy Fresh Hat Box (gives Academy Freshman Hat)	i	1
14487	Academy Gradu Cap Box (gives Academy Graduating Cap)	i	1
14488	Blue Pajamas Hat Box (gives Blue Night Cap)	i	10
14489	Pink Pajamas Hat Box (gives Pink Night Cap)	i	10
14490	Shark Hat Box (gives Shark Hat)	i	1
14491	Sting Hat Box (gives Sting hat)	i	1
14494	Samambaia Box (gives Samambaia [1])	i	1
14495	Aquarius Diadem Box (gives Aquarius Diadem)	i	1
14496	Aquarius Crown Box (gives Aquarius Crown)	i	1
14497	Pisces Diadem Box (gives Pisces Diadem)	i	1
14498	Pisces Crown Box (gives Pisces Crown)	i	1
14499	Peacock Feather Box (gives Peacock Feather [1])	i	1
14500	Life Insurrance Certificate (no EXP is lost at the next death for 1 h)	i	1
14509	Light Concentration Potion (attack speed +4 × AGI / 200, Concentration for 30 min)	i	2
14510	Light Awakening Potion (attack speed +6 × AGI / 200, Awakening for 30 min)	i	2
14511	Light Berserk Potion (attack speed +9 × AGI / 200, Berserk for 30 min)	i	2
14532	Field Manual 25% (base and Job EXP +25% for 30 min)	i	1
14533	Field Manual 100% (base and Job EXP +100% for 1 h)	i	1
14546	I Love You Firecracker	i	2
14547	Whiteday Firecracker	i	2
14548	Valentine's Day Firecracker	i	2
14549	Birthday Firecracker	i	2
14550	Xmas Firecracker	i	2
14588	Party Blessing 10 Scroll (casts Party Blessing Lv 10)	i	1
14589	Party Increase Agi 10 Scroll (casts Party Increase AGI Lv 10)	i	1
14590	Party Assumptio 5 Scroll (casts Party Assumptio Lv 5)	i	1
14607	Luxurious Western Food (all six stats +3 for 1 h)	i	60
14608	Manchu-Han Imperial Feast (all six stats +6 for 1 h)	i	120
14609	Spoiled Cuisine (recovers 10% HP and 10% SP)	i	30
14623	Golden Treasure Box (something unknown is inside)	i	1
14624	Blue Scroll (something unknown is inside)	i	1
14626	Indigo Scroll (something unknown is inside)	i	0
14627	Christmas Scroll (something unknown is inside)	i	1
14628	Costume Festival Box (something unknown is inside)	i	1
14629	Costume Enchant Stone Box (something unknown is inside)	i	1
14643	Violet Scroll (something unknown is inside)	i	0
14663	Sealed Dark Lord Scroll (something unknown is inside)	i	1
14664	Bi Hwang Scroll (something unknown is inside)	i	0
14665	Jung Bi Scroll (something unknown is inside)	i	0
14666	Je Un Scroll (something unknown is inside)	i	0
14667	Yong Kwang Scroll (something unknown is inside)	i	0
14672	Steel Fighter (20Lv) Egg (something unknown is inside)	i	1
14673	Steel Fighter (25Lv) Scroll (something unknown is inside)	i	1
14674	Cup Of Boza (VIT +10 · Damage taken from Fire attacks -5% for 2 min)	i	1
14675	Shadow Stat Box (something unknown is inside)	i	1
14679	Article Sealed Storm Scroll (something unknown is inside)	i	1
14681	Costume Enchant Stone Box 2 (something unknown is inside)	i	1
14682	Sealed Beelzebub Scroll (something unknown is inside)	i	1
14689	Sealed Kiel-D-01 Scroll (something unknown is inside)	i	1
14695	Costume Enchant Stone Box 3 (something unknown is inside)	i	1
14696	Sealed Gloom Under Night Scroll (something unknown is inside)	i	1
14704	Gemstone Shadow Box (something unknown is inside)	i	1
14705	Sealed Fallen Bishop Scroll (something unknown is inside)	i	1
14713	Sealed Ifrit Scroll (something unknown is inside)	i	1
14718	Sealed Turtle General Gachapon (something unknown is inside)	i	1
14725	Sealed Bacsojin Scroll (something unknown is inside)	i	1
14726	Greed Shadow Box (something unknown is inside)	i	1
14727	Heal Shadow Box (something unknown is inside)	i	1
14728	Hiding Shadow Box (something unknown is inside)	i	1
14729	Cloaking Shadow Box (something unknown is inside)	i	1
14730	Costume Festival Box II (something unknown is inside)	i	1
14731	Teleport Shadow Box (something unknown is inside)	i	1
14732	Steal Shadow Box (something unknown is inside)	i	1
14733	Sealed Paraoh Scroll (something unknown is inside)	i	1
14739	Sealed General Egnigem Cenia Scroll (something unknown is inside)	i	1
14740	Sealed Vesper Scroll (something unknown is inside)	i	1
14758	Safe To Smelting Scroll (something unknown is inside)	i	1
14841	[Scroll] Korean Rice Cake (recovers 10% HP and 0% SP)	i	1
14843	[Scroll] Life Insurance (no EXP is lost at the next death for 30 min)	i	1
14844	[Scroll] Kafra Card (opens the storage)	i	1
14845	[Scroll] Blessing Lv.10 Scroll (casts Blessing Lv 10)	i	1
14846	[Scroll] Increase Agility Lv.10 Scroll (casts Increase AGI Lv 10)	i	1
14847	[Scroll] Small Life Potion (not during Berserk: +5% of max HP every 5 s for 10 min)	i	1
14861	[Scroll] Ghostring Scroll (the effect of the card or item with this number for 60 s)	i	1
14862	[Scroll] Tyr's Blessing (flee +30 for 5 min · Hit +30 for 5 min · ATK +20 for 5 min · MATK +20, not shown in the window for 5 min)	i	1
14866	[Scroll] Holy Armor Scroll (armor becomes Neutral Lv 1 for 30 min)	i	1
16100	Angry Mouth Box (something unknown is inside)	i	1
16101	Lucky Box (something unknown is inside)	i	1
16102	Claymore Box (something unknown is inside)	i	1
16103	Jamadhar Box (something unknown is inside)	i	1
16104	Two-Handed Axe Box (something unknown is inside)	i	1
16105	Lance Box (something unknown is inside)	i	1
16106	Huuma Giant Wheel Shuriken Box (something unknown is inside)	i	1
16107	Orcish Axe Box (something unknown is inside)	i	1
16108	Spike Box (something unknown is inside)	i	1
16109	Giant Encyclopedia Box (something unknown is inside)	i	1
16110	Fist Box (something unknown is inside)	i	1
16111	Guitar Box (something unknown is inside)	i	1
16112	Rante Whip Box (something unknown is inside)	i	1
16113	Damascus Box (something unknown is inside)	i	1
16114	Flamberge Box (something unknown is inside)	i	1
16115	Stunner Box (something unknown is inside)	i	1
16116	Lucky Box (something unknown is inside)	i	1
16117	Claymore Box (something unknown is inside)	i	1
16118	Jamadhar Box (something unknown is inside)	i	1
16119	Two-Handed Axe Box (something unknown is inside)	i	1
16120	Lance Box (something unknown is inside)	i	1
16121	Huuma Giant Wheel Shuriken Box (something unknown is inside)	i	1
16122	Orcish Axe Box (something unknown is inside)	i	1
16123	Pike Box (something unknown is inside)	i	1
16124	Giant Encyclopedia Box (something unknown is inside)	i	1
16125	Fist Box (something unknown is inside)	i	1
16126	Guitar Box (something unknown is inside)	i	1
16127	Rante Whip Box (something unknown is inside)	i	1
16128	Damascus Box (something unknown is inside)	i	1
16129	Flamberge Box (something unknown is inside)	i	1
16130	Stunner Box (something unknown is inside)	i	1
16131	Lady Tanee Doll Box (gives Tanigumi Girl Doll)	i	1
16132	Lunatic Hat Box (gives Lunatic Hat)	i	1
16133	Staff Of Light Box (gives Staff Of Light)	i	1
16134	Frog King Hat Box (gives Frog King Hat [1])	i	1
16135	Satanic Bone Helm Box (gives Satanic Bone Helm [1])	i	1
16136	Goddess of Blessing Box (gives 10 Goddess Of Blessing)	i	1
16137	Angel of Blessing Box (gives 10 Angel Blessing)	i	1
16138	Snow Powder Box (gives 10 Snow Powder)	i	1
16139	Small Hearts Box (gives 10 Small Hearts)	i	1
16140	Extravagant Firework Box (gives 10 Large Firecracker)	i	1
16141	Gold Earring Box (gives Gold Earring)	i	1
16142	Green Jewel Bag Box (gives Lucky Bag)	i	1
16143	Fashion Glasses Box (gives Fashion Glasses)	i	1
16144	Hairband of Stars Box (gives Hairband Of Stars)	i	1
16145	Tassel for Durumagi Box (gives Tassel for Durumagi)	i	1
16146	Pet Soul Ring Box (gives Pet Soul Ring)	i	1
16147	Beautiful Badges Box (gives Beautiful Badges)	i	1
16148	Jade Trinket Box (gives Jade Trinket)	i	1
16149	Summer Fan Box (gives Summer Fan)	i	1
16150	Ring of Death Box (gives Death Loop [1])	i	1
16151	Queen's Coronet Box (gives Queen's Coronet)	i	1
16152	Afro Box (gives Afro)	i	1
16153	Masked Ball Box (gives Masked Ball)	i	1
16154	Spring Box (gives Spring)	i	1
16155	Horn of Hell Box (gives Horn Of Hell)	i	1
16185	Raven Cap Box (gives Raven Cap [1])	i	1
16186	Baby Dragon Hat Box (gives Baby Dragon Hat [1])	i	1
16187	Angry Mouth Box (something unknown is inside)	i	1
16189	Side Cap Box (gives Side Cap)	i	1
16192	Kwati Hat Box (gives Kwati Hat [1])	i	1
16193	Tucan Hat Box (gives Tucan Hat [1])	i	1
16194	Jaguar Hat Box (gives Jaguar Hat [1])	i	1
16195	Tw March Scroll	i	1
16196	Freya's Spiritual Shield Box (lends Freyja Spirit Shield for 168 h)	i	1
16197	Freya's Spiritual Shield Box (lends Freyja Spirit Shield for 720 h)	i	1
16198	Freya's Spiritual Shield Box (lends Freyja Spirit Shield for 1440 h)	i	1
16199	Freya's Spiritual Shield Box (lends Freyja Spirit Shield for 2160 h)	i	1
16200	Freya's Spiritual Robe Box (lends Freyja Soul Robe7 for 168 h)	i	1
16201	Freya's Spiritual Robe Box (lends Freyja Soul Robe7 for 720 h)	i	1
16202	Freya's Spiritual Robe Box (lends Freyja Soul Robe7 for 1440 h)	i	1
16203	Freya's Spiritual Robe Box (lends Freyja Soul Robe7 for 2160 h)	i	1
16204	Freya's Spiritual Scarf Box (lends Freyja Soul Scarf for 168 h)	i	1
16205	Freya's Spiritual Scarf Box (lends Freyja Soul Scarf for 720 h)	i	1
16206	Freya's Spiritual Scarf Box (lends Freyja Soul Scarf for 1440 h)	i	1
16207	Freya's Spiritual Scarf Box (lends Freyja Soul Scarf for 2160 h)	i	1
16208	Freya's Spiritual Sandals Box (lends Freyja Sprit Sandals for 168 h)	i	1
16209	Freya's Spiritual Sandals Box (lends Freyja Sprit Sandals for 720 h)	i	1
16210	Freya's Spiritual Sandals Box (lends Freyja Sprit Sandals for 1440 h)	i	1
16211	Freya's Spiritual Sandals Box (lends Freyja Sprit Sandals for 2160 h)	i	1
16212	Freya's Spiritual Circlet Box (lends Freyja SCirclet7 for 168 h)	i	1
16213	Freya's Spiritual Circlet Box (lends Freyja SCirclet7 for 720 h)	i	1
16214	Freya's Spiritual Circlet Box (lends Freyja SCirclet7 for 1440 h)	i	1
16215	Freya's Spiritual Circlet Box (lends Freyja SCirclet7 for 2160 h)	i	1
16216	Freya's Spiritual Bracelet Box (lends Freyja's Spirit Bracelet for 168 h)	i	1
16217	Freya's Spiritual Bracelet Box (lends Freyja's Spirit Bracelet for 720 h)	i	1
16218	Freya's Spiritual Bracelet Box (lends Freyja's Spirit Bracelet for 1440 h)	i	1
16219	Freya's Spiritual Bracelet Box (lends Freyja's Spirit Bracelet for 2160 h)	i	1
16220	Marionette Accessory Box (something unknown is inside)	i	1
16221	Whisper Accessory Box (something unknown is inside)	i	1
16222	Incubus Accessory Box (something unknown is inside)	i	1
16223	Marionette Accessory Box (something unknown is inside)	i	1
16224	Whisper Accessory Box (something unknown is inside)	i	1
16225	Incubus Accessory Box (something unknown is inside)	i	1
16226	Aries Diadem Box (gives Aries Diadem [1])	i	1
16227	Aries Crown Box (gives Aries Crown [1])	i	1
16228	RJC Katusa Box (gives RJC Katusa Flower [1])	i	1
16229	Scarlet Rose Box (gives Scarlet Rose)	i	1
16230	Taurus Diadem Box (gives Taurus Diadem)	i	1
16231	Taurus Crown Box (gives Taurus Crown)	i	1
16232	Reginleif Box (gives Hairband Of Reginleif)	i	1
16233	Festival Grand Circlet Box (gives Festival Grand Circlet)	i	1
16234	Festival Bunny Band Box (gives Festival Bunny Band)	i	1
16235	Octopus Hat Box (gives Octopus Hat)	i	1
16236	Leaf Cat Hat Box (gives Leaf Cat Hat)	i	1
16237	Fur Seal Hat Box (gives Seal Hat)	i	1
16238	Wild Rose Hat Box (gives Wild Rose Hat [1])	i	1
16239	Saci Hat Box (gives Luxury Hat [1])	i	1
16240	Whikebain's Black Ears Box (gives Hyuke's Black Cat Ears)	i	1
16241	Chicken Hat Box (gives Chicken Hat [1])	i	1
16242	Whikebine's Black Cat Ears Box (gives Hyuke's Black Cat Ears)	i	1
16243	Chicken Hat Box Box (gives Chicken Hat [1])	i	1
16244	Dolor Hat Box (gives Dolor Hat [1])	i	1
16245	Tw April Scroll (something unknown is inside)	i	1
16246	Crown Of Deceit Box (gives Crown of Deceit [1])	i	1
16247	Dragon Arhat Mask Box (gives Dragon Arhat Mask)	i	1
16248	Tiger Arhat Mask Box (gives Tiger Arhat Mask)	i	1
16250	Valkyrie's Gift Box (gives Valkyrie Helmet)	i	0
16251	Gemini Diadem Box (gives Gemini Diadem [1])	i	1
16252	Gemini Crown Box (gives Gemini Crown [1])	i	1
16253	Rabbit Scroll	i	1
16254	Energizing Potion Box (something unknown is inside)	i	1
16255	Energizing Potion Box (something unknown is inside)	i	1
16256	Rag DS Helm Box (something unknown is inside)	i	1
16257	Buddah Scroll (something unknown is inside)	i	1
16258	HD Bradium 5 Box (gives 5 HD Bradium)	i	1
16259	HD Carnium 5 Box (gives 5 HD Carnium)	i	1
16260	HD Bradium 10 Box (gives 10 HD Bradium)	i	1
16261	HD Carnium 10 Box (gives 10 HD Carnium)	i	1
16266	Indonesia Beret Box (gives Red Beret)	i	1
16267	HE Battle Manual Box (gives 10 HE Battle Manual)	i	1
16268	HE Bubble Gum Box (gives 10 HE Bubble Gum)	i	1
16269	Cancer Diadem Box (gives Cancer Diadem)	i	1
16270	Cancer Crown Box (gives Cancer Crown)	i	1
16271	Hockey Mask Box (something unknown is inside · Lv 50)	i	1		Hockey Mask Box (something unknown is inside)
16272	Observer Box (something unknown is inside · Lv 35)	i	1		Observer Box (something unknown is inside)
16273	Leo Crown Box (something unknown is inside)	i	1
16274	Leo Diadem Box (something unknown is inside)	i	1
16275	Recuvative Armor Box (something unknown is inside)	i	1
16276	Shell of Resistance Box (something unknown is inside)	i	1
16277	Silf Manteau Box (something unknown is inside)	i	1
16278	Refresh Shoes Box (something unknown is inside)	i	1
16279	Crunch Toast Box (something unknown is inside)	i	1
16280	Western Outlaw Box (something unknown is inside)	i	1
16281	Lever Action Rifle Box (something unknown is inside)	i	1
16282	Staff of Healing Box (something unknown is inside)	i	1
16283	Fraxinus Box (something unknown is inside)	i	1
16284	Guild Member Hat Box (something unknown is inside · Lv 10)	i	1		Guild Member Hat Box (something unknown is inside)
16285	Party Member Hat Box (something unknown is inside · Lv 10)	i	1		Party Member Hat Box (something unknown is inside)
16286	Boyfriend Hat Box (something unknown is inside · Lv 10)	i	1		Boyfriend Hat Box (something unknown is inside)
16287	Girlfriend Hat Box (something unknown is inside · Lv 10)	i	1		Girlfriend Hat Box (something unknown is inside)
16288	Friend Hat Box (something unknown is inside · Lv 10)	i	1		Friend Hat Box (something unknown is inside)
16289	Claymore Box (something unknown is inside)	i	1
16290	Two-Handed Axe Box (something unknown is inside)	i	1
16291	Lance Box (something unknown is inside)	i	1
16292	Jamadhar Box (something unknown is inside)	i	1
16293	Huuma Giant Wheel Shuriken Box (something unknown is inside)	i	1
16294	Orcish Axe Box (something unknown is inside)	i	1
16295	Spike Box (something unknown is inside)	i	1
16296	Giant Encyclopedia Box (something unknown is inside)	i	1
16297	Fist Box (something unknown is inside)	i	1
16298	Guitar Box (something unknown is inside)	i	1
16299	Rante Whip Box (something unknown is inside)	i	1
16300	Damascus Box (something unknown is inside)	i	1
16301	Flamberge Box (something unknown is inside)	i	1
16302	Stunner Box (something unknown is inside)	i	1
16303	Angry Mouth Box (something unknown is inside)	i	1
16304	Evil Incarnation (something unknown is inside)	i	1
16305	Upg Guard Box (gives Upgrade Guard [1])	i	1
16306	F Upg Guard Box (gives Upgrade Guard [1])	i	1
16307	Upg Buckler Box (gives Upgrade Buckler [1])	i	1
16308	F Upg Buckler Box (gives Upgrade Buckler [1])	i	1
16309	Upg Shield Box (gives Upgrade Shield [1])	i	1
16310	F Upg Shield Box (gives Upgrade Shield [1])	i	1
16311	Upg Shoes Box (gives Upgrade Shoes [1])	i	1
16312	F Upg Shoes Box (gives Upgrade Shoes [1])	i	1
16313	Upg Boots Box (gives Upgrade Boots [1])	i	1
16314	F Upg Boots Box (gives Upgrade Boots [1])	i	1
16315	Upg Greave Box (gives Upgrade Greave [1])	i	1
16316	F Upg Greave Box (gives Upgrade Greave [1])	i	1
16317	Upg Hood Box (gives Upgrade Hood [1])	i	1
16318	F Upg Hood Box (gives Upgrade Hood [1])	i	1
16319	Upg Muffler Box (gives Upgrade Muffler [1])	i	1
16320	F Upg Muffler Box (gives Upgrade Muffler [1])	i	1
16321	Upg Manteau Box (gives Upgrade Manteau [1])	i	1
16322	F Upg Manteau Box (gives Upgrade Manteau [1])	i	1
16323	Upg Clip Box (gives Upgrade Clip [1])	i	1
16324	F Upg Clip Box (gives Upgrade Clip [1])	i	1
16325	Rune Hairband Box (gives Rune Cloth Circlet [1])	i	1
16326	Rune Cloth Circlet Box (gives Rune Cloth Circlet [1])	i	1
16327	Upg Adv Suit Box (gives Upgrade Adventure Suit [1])	i	1
16328	F Upg Adv Suit Box (gives Upgrade Adventure Suit [1])	i	1
16329	Upg Coat Box (gives Upgrade Coat [1])	i	1
16330	F Upg Coat Box (gives Upgrade Coat [1])	i	1
16331	Upg Saint Robe Box (gives Upgrade Saint Robe [1])	i	1
16332	F Upg Saint Robe Box (gives Upgrade Saint Robe [1])	i	1
16333	Upg Tights Box (gives Upgrade Tights [1])	i	1
16334	F Upg Tights Box (gives Upgrade Tights [1])	i	1
16335	Upg Thief Cloth Box (gives Upgrade Thief Cloth [1])	i	1
16336	F Upg Thief Cloth Box (gives Upgrade Thief Cloth [1])	i	1
16337	Upg Mail Box (gives Upgrade Mail [1])	i	1
16338	F Upg Mail Box (gives Upgrade Mail [1])	i	1
16339	Upg Formal Dress Box (gives Upgrade Formal Dress [1])	i	1
16340	F Upg Formal Dress Box (gives Upgrade Formal Dress [1])	i	1
16343	Leo Crown Box (gives Leo Crown)	i	1
16344	Leo Diadem Box (gives Leo Diadem)	i	1
16345	F Leo Crown Box (gives Leo Crown)	i	1
16346	F Leo Diadem Box (gives Leo Diadem)	i	1
16347	Shooting Star Box (something unknown is inside)	i	1
16348	Bloody Spear Box (something unknown is inside)	i	1
16349	Ahlspiess Box (something unknown is inside)	i	1
16350	Healing of Staff Box (something unknown is inside)	i	1
16351	Anti Demon Shield (something unknown is inside)	i	1
16352	Shooting Star Box (something unknown is inside)	i	1
16353	Bloody Spear Box (something unknown is inside)	i	1
16354	Ahlspiess Box (something unknown is inside)	i	1
16355	Healing of Staff Box (something unknown is inside)	i	1
16356	Anti Demon Shield Box (something unknown is inside)	i	1
16358	Mobile Pet Random Box (something unknown is inside)	i	1
16359	7th Years Random Box (something unknown is inside)	i	1
16364	Sleipnir R Box (lends Sleipnir for 24 h)	i	1
16365	Megingjord R Box (lends Megingjard for 24 h)	i	1
16366	Brisingamen R Box (lends Brisingamen for 24 h)	i	1
16367	Mjolnir R Box (lends Mjolnir for 24 h)	i	1
16368	Virgo Crown Box (gives Virgo Crown)	i	1
16369	Freya Ring R Box (something unknown is inside)	i	1
16370	Freya Ring R Box (something unknown is inside)	i	1
16371	Tw Aug Scroll (something unknown is inside)	i	1
16372	Clover Box Mouth (something unknown is inside)	i	1
16373	Four Leaf Clover in Mouth R Box (something unknown is inside)	i	1
16374	Mouth Bubble Gum Box (something unknown is inside)	i	1
16375	Chewing Bubble Gum R Box (something unknown is inside)	i	1
16376	Odin's Recall 7days Box (lends Odin's Recall for 24 h)	i	1
16377	Odin's Recall 30days Box (lends Odin's Recall for 720 h)	i	1
16385	Clover Box Mouth2 (something unknown is inside)	i	1
16386	Clover Box Mouth4 (something unknown is inside)	i	1
16387	Four Leaf Clover in Mouth R Box II (something unknown is inside)	i	1
16388	Four Leaf Clover in Mouth Box III (something unknown is inside)	i	1
16389	BGum Box In Mouth2 (something unknown is inside)	i	1
16390	BGum Box In Mouth4 (something unknown is inside)	i	1
16391	Chewing Bubble Gum R Box II (something unknown is inside)	i	1
16392	Chewing Bubble Gum R Box III (something unknown is inside)	i	1
16393	HD Oridecon 5 Box (gives 5 HD Oridecon)	i	1
16394	HD Oridecon 10 Box (gives 10 HD Oridecon)	i	1
16395	HD Elunium 5 Box (gives 5 HD Elunium)	i	1
16396	HD Elunium 10 Box (gives 10 HD Elunium)	i	1
16397	Virgo Diadem Box (gives Virgo Diadem [1])	i	1
16400	Purified Oridecon Box(5) (gives 5 HD Oridecon)	i	1
16401	Purified Oridecon Box(10) (gives 10 HD Oridecon)	i	1
16402	Purified Eluminium Box(5) (gives 5 HD Elunium)	i	1
16403	Purified Eluminium Box(10) (gives 10 HD Elunium)	i	1
16405	Midgard Coin Box (gives Midgard Coin)	i	1
16406	FMidgard Coin Box (gives Midgard Coin)	i	1
16407	Freya Ring R Box (something unknown is inside)	i	1
16408	Freya Ring R Box (something unknown is inside)	i	1
16409	Tw Sep Scroll (something unknown is inside)	i	1
16410	Chung Hairband Box (gives Chung Hairband [1])	i	1
16411	FChung Hairband Box (gives Chung Hairband [1])	i	1
16412	Ice Wing Ear Box (gives Ice Wing Ear)	i	1
16413	FIce Wing Ear Box (gives Ice Wing Ear)	i	1
16414	Turtle Hat Box (gives Turtle Hat)	i	1
16415	FTurtle Hat Box (gives Turtle Hat)	i	1
16418	Giant Fly Wing Box 500 (gives 500 Giant Fly Wing)	i	0.1
16421	Written Oath Of Marriage Box (gives Written Oath Of Marriage)	i	0.1
16422	Magestic Goat Box (something unknown is inside)	i	0.1
16424	Executioner Box (something unknown is inside)	i	0.1
16425	Cutlus Box (something unknown is inside)	i	0.1
16426	Moonlight Dagger Box (something unknown is inside)	i	0.1
16427	Wrench Box (something unknown is inside)	i	0.1
16428	Solar Sword Box (something unknown is inside)	i	0.1
16429	Tomahawk Box (something unknown is inside)	i	0.1
16430	Rudra Bow Box (something unknown is inside)	i	0.1
16431	Pole Axe Box (something unknown is inside)	i	0.1
16436	Libra Crown Box (gives Libra Crown)	i	1
16438	Libra Diadem Box (gives Libra Diadem)	i	1
16440	Filir Wing Box (gives Filir's Pinions)	i	1
16441	Filir Wings Box (gives Filir's Pinions)	i	1
16442	Shaman Hat Box (gives Shaman Hat [1])	i	1
16444	Crown Cap Box (gives Golden Crown [1])	i	1
16446	Tw October Scroll (something unknown is inside)	i	1
16447	Scorpio Crown Box (gives Scorpio Crown)	i	1
16448	Scorpio Diadem Box (gives Scorpio Diadem [1])	i	1
16450	FScorpio Diadem Box (gives Scorpio Diadem [1])	i	1
16451	Crow Hat Box (gives Raven Cap [1])	i	1
16452	Rage of Luster Box (gives Sinulog Hat [1])	i	1
16453	Triangle Rune Cap Box (gives Triangle Rune Cap [1])	i	1
16456	My Scroll1 (something unknown is inside)	i	1
16457	Tw Nov Scroll (something unknown is inside)	i	1
16458	Love Dad Box (gives Love Daddy Hat)	i	1
16459	Ant Queen Crown Box (gives Queen Ant Diadem [1])	i	1
16461	Red Wing Hat Box (gives Red Wing Hat)	i	1
16462	FRed Wing Hat Box (gives Red Wing Hat)	i	1
16466	My Scroll2 (something unknown is inside)	i	1
16467	Christmas Card Box (something unknown is inside)	i	1
16468	Christmas Card Box (something unknown is inside)	i	1
16469	Christmas Card Box (something unknown is inside)	i	1
16470	Christmas Card Box (something unknown is inside)	i	1
16481	Small Life Potion Box (10) (gives 10 E Small Life Potion)	i	1
16483	Abrasive Box (10) (gives 10 E Abrasive)	i	1
16504	Bubble Gum Box (10) (gives 10 Bubble Gum)	i	1
16505	Steamed Tongue Box (10) (gives 10 Steamed Tongue)	i	1
16506	Steamed Desert Scorpions Box (10) (gives 10 Steamed Desert Scorpions)	i	1
16507	Dragon Breath Cocktail Box (10) (gives 10 Dragon Breath Cocktail)	i	1
16508	Hwergelmir's Tonic Box (10) (gives 10 Hwergelmir's Tonic)	i	1
16509	Cooked Nine Tail Box (10) (gives 10 Cooked Nine Tail)	i	1
16510	Immortal Stew Box (10) (gives 10 Immortal Stew)	i	1
16514	Blessing Scroll Box (10) (gives 10 Blessing Scroll Lv 10)	i	1
16515	Increase Agility Scroll Box (10) (gives 10 Increase Agility Scroll Lv 10)	i	1
16542	Xmas Bless (something unknown is inside)	i	1
16543	Snowman Hat Box (gives Snowman Hat [1])	i	1
16544	FSnowman Hat Box (gives Snowman Hat [1])	i	1
16548	Sagittarius Crown Box (gives Sagittarius Crown [1])	i	1
16549	Sagittarius Diadem Box (gives Sagittarius Diadem [1])	i	1
16554	Elven Sunglasses Box (gives Elven Sunglasses)	i	0.1
16555	Pr Reset Stone Box (gives Premium Reset Stone)	i	1
16556	Reset Stone Box (gives Premium Reset Stone)	i	1
16562	Majestic Devil Scroll (something unknown is inside)	i	1
16565	Capricorn Crown Box (gives Capricorn Crown [1])	i	1
16567	Capricorn Diadem Box (gives Capricorn Diadem)	i	1
16568	FCapricorn Diadem Box (gives Capricorn Diadem)	i	1
16569	Summer Scroll	i	10
16571	Rice Ball Hat Box (gives Rice Ball Hat [1])	i	1
16573	Skull Hood Box (gives Skull Hood [1])	i	1
16576	Illusion Nothing (something unknown is inside)	i	1
16577	Dragon Captain	i	1
16580	Lacma Box (gives Lacma [1])	i	1
16582	Red Bunny Band Box (gives Red Bunny Band)	i	1
16584	Sloth Hat Box (gives Sloth Hat [1])	i	1
16585	F Sloth Hat Box (gives Sloth Hat [1])	i	1
16586	Duneyrr Helm Box (gives Duneyrr Helm)	i	1
16587	F Duneyrr Helm Box (gives Duneyrr Helm)	i	1
16588	Thoughtful Hat Box (something unknown is inside)	i	1
16589	Thoughtful Hat Box (something unknown is inside)	i	1
16590	Thoughtful Hat Box (something unknown is inside)	i	1
16592	Family Hat Box (gives Family Hat [1])	i	1
16596	Helm of Abyss Box (gives Helm Of Abyss [1])	i	1
16598	Energizing Potion Box II (something unknown is inside)	i	1
16599	Energizing Potion Box II (something unknown is inside)	i	1
16600	Spring Flower Scr Tw	i	1
16601	Blue Arara Hat Box (gives Blue Arara Hat [1])	i	1
16602	F Blue Arara Hat Box (gives Blue Arara Hat [1])	i	1
16603	Drooping Votto Box	i	0
16605	Tendrilion Hat Box (gives Tendrilion Hat)	i	1
16606	Tendrilrion Hat Box (gives Tendrilion Hat)	i	1
16619	Yellow Bunnyband Box (gives YellowBunny Hairband)	i	1
16620	Yellow Bunny Headband Box (gives YellowBunny Hairband)	i	1
16621	Pink Bunny Band Box (gives Bunny Band)	i	1
16622	Pink Bunny Band Box (gives PinkBunny Hairband)	i	1
16623	Green Bunny Band Box (gives Green Bunny Hairband)	i	0
16624	Green Bunnyband Box (gives Bunny Band)	i	1
16625	Half Asprika Box 7days (something unknown is inside · Lv 47)	i	1		Half Asprika Box 7days (something unknown is inside)
16626	Half Megin Box 7days (something unknown is inside · Lv 47)	i	1		Half Megin Box 7days (something unknown is inside)
16627	Half Brysing Box 7days (something unknown is inside · Lv 47)	i	1		Half Brysing Box 7days (something unknown is inside)
16628	Half Brynhild Box 7days (something unknown is inside · Lv 47)	i	1		Half Brynhild Box 7days (something unknown is inside)
16629	Grand Peco Headdress Box (gives Grand Peco Hairband)	i	80
16631	Aributa Scroll	i	1
16633	Bubble Gum Plus Box (gives 10 Bubble Gum Plus)	i	1
16634	Spiked Scarf BoxII (something unknown is inside)	i	1
16635	Rainbow Scarf BoxII (something unknown is inside)	i	1
16636	Spiked Scarf BoxIII (something unknown is inside)	i	1
16637	Rainbow Scarf BoxIII (something unknown is inside)	i	1
16638	Life Ribbon Box (something unknown is inside)	i	1
16639	Life Ribbon Box2 (something unknown is inside)	i	1
16640	Life Ribbon Box3 (something unknown is inside)	i	1
16641	Spiked Scarf Box (something unknown is inside)	i	1
16642	Rainbow Scarf Box (something unknown is inside)	i	1
16643	Spiked Scarf BoxII (something unknown is inside)	i	1
16644	Rainbow Scarf BoxII (something unknown is inside)	i	1
16645	Spiked Scarf BoxIII (something unknown is inside)	i	1
16646	Rainbow Scarf BoxIII (something unknown is inside)	i	1
16647	Life Ribbon Box (something unknown is inside)	i	1
16648	Life Ribbon BoxII (something unknown is inside)	i	1
16649	Life Ribbon BoxIII (something unknown is inside)	i	1
16652	Flame Light (something unknown is inside)	i	1
16653	BM75 10Box (gives 10 BM75)	i	1
16654	Valiant Will	i	1
16655	Rapid Life Potion 10 Box (something unknown is inside)	i	1
16656	Rapid Life Potion Box (10) (something unknown is inside)	i	1
16657	Rapid Life Water Box10 (gives 10 Rapid Life Water)	i	1
16658	Rapid Water Box (10) (gives 10 Rapid Life Water)	i	1
16659	Zodiac Diadem Box (something unknown is inside)	i	0.1
16660	Spiritual Auger Box (gives Auger Of Spirit)	i	1
16664	Leo Scroll	i	1
16665	Virgo Scroll	i	1
16666	Magic Candy Box10 (something unknown is inside)	i	1
16667	Magic Candy Box (10) (something unknown is inside)	i	1
16668	Kotak Ketupat Warna Warni (lends Colorful Ketupat for 5600 h)	i	1
16670	Field Manual Box A (gives 10 Field Manual 25% · Not, in 90% of cases: gives one of these by dice: Old Blue Box, Old Purple Box)	i	1
16671	Magic Candy Box(10)	i	0
16673	Libra Scroll (something unknown is inside)	i	1
16675	Splash Scroll (something unknown is inside)	i	1
16676	Zodiac Crown Box (something unknown is inside)	i	1
16681	BR Independence Scroll (something unknown is inside)	i	1
16682	Boarding Halter Box (something unknown is inside)	i	1
16683	Halter Lead 30 Day Box (something unknown is inside)	i	1
16684	Wing Of Fly Box10 (gives 10 Fly Wing)	i	0
16685	Wing Of Fly Box50 (gives 50 Fly Wing)	i	0
16686	Wing Of Fly Box100 (gives 100 Fly Wing)	i	0
16687	RWC2010 SuitcaseA (something unknown is inside)	i	1
16688	RWC2010 SuitcaseB (something unknown is inside)	i	1
16689	Garuda Hat Box (gives Garuda Hat [1])	i	1
16691	Scorpius Scroll	i	1
16692	Alice Hat Box (gives Alice Doll [1])	i	1
16693	Crescent Helm Box (gives Crescent Helm [1])	i	1
16695	Dragon Skull Box (gives Dragon Skull)	i	1
16697	Drooping Bunny Box (gives Drooping Bunny)	i	1
16699	Evolved Blue Fish Box (gives Evolved Blue Fish)	i	1
16701	Evolved Pair of Red Ribbon Box (gives Evolved Pair of Red Ribbon)	i	1
16703	Evolved Pipe Box (gives Evolved Pipe)	i	1
16705	Hibiscus Box (gives Hibiscus)	i	1
16707	Jumping Poring Box (gives Jumping Poring)	i	1
16709	Kettle Hat Box (gives Kettle Hat)	i	1
16711	Magic Eyes Box (gives Magic Eyes)	i	1
16713	Mini Propeller Box (gives Mini Propeller)	i	1
16715	Puppy Hat Box (gives Puppy Hat)	i	1
16717	Sheep Hat Box (gives Sheep Hat)	i	1
16719	Tiger Mask Box (gives Tiger Mask)	i	1
16721	Vacation Hat Box (gives F Vacation Hat [1])	i	1
16722	Vane Hairpin Box (gives Vane Hairpin [1])	i	1
16724	Vanilmirth Hat Box (gives Vanilmirth Hat)	i	1
16726	Water Lily Crown Box (gives Water Lily Crown [1])	i	1
16728	Pink Beanie Hat Box (gives Pink Beanie)	i	1
16730	Green Ribbon Box (gives Green Ribbon)	i	1
16732	Gray Deviruchi Hat Box (gives Brown Deviruchi Hat)	i	1
16734	Blue Drooping Cat Box (gives Blue Drooping Cat)	i	1
16736	Fantastic Wig Box (gives Fantastic Wig)	i	1
16738	Yellow Mage Hat Box (gives Yellow Mage Hat)	i	1
16740	Seagod's Protection Box (something unknown is inside)	i	1
16741	Hairtail Box(1hr) (something unknown is inside · Lv 50)	i	1		Hairtail Box(1hr) (something unknown is inside)
16743	Marlin Box(1hr) (something unknown is inside · Lv 50)	i	1		Marlin Box(1hr) (something unknown is inside)
16745	Saurel Box(1hr) (something unknown is inside · Lv 50)	i	1		Saurel Box(1hr) (something unknown is inside)
16747	Tuna Box(1hr) (something unknown is inside · Lv 50)	i	1		Tuna Box(1hr) (something unknown is inside)
16749	Malangdo Crab Box(1hr) (something unknown is inside · Lv 50)	i	1		Malangdo Crab Box(1hr) (something unknown is inside)
16751	Spotty Eel Box1 (something unknown is inside · Lv 50)	i	1		Spotty Eel Box1 (something unknown is inside)
16752	Spotty Eel Box2 (something unknown is inside · Lv 50)	i	1		Spotty Eel Box2 (something unknown is inside)
16757	Hallo Scroll (something unknown is inside)	i	1
16758	Umbala Spirit Box (something unknown is inside)	i	1
16759	Umbala Spirit Box (something unknown is inside)	i	1
16760	Umbala Spirit Box2 (something unknown is inside)	i	1
16761	F Umbala Spirit Box2 (something unknown is inside)	i	1
16762	Umbala Spirit 7days Box (something unknown is inside)	i	1
16763	Seagod's Protection Box2 (something unknown is inside)	i	1
16764	Seagod's Protection Box3 (something unknown is inside)	i	1
16765	Octopus Hstick Box (something unknown is inside)	i	1
16766	Octopus Hstick Box2 (something unknown is inside)	i	1
16767	Octopus Hstick Box3 (something unknown is inside)	i	1
16770	Silvervine 10 Box (something unknown is inside)	i	1
16771	Silvervine 40 Box (something unknown is inside)	i	1
16774	Asgard Scroll (something unknown is inside)	i	1
16775	Sagittarius Scroll (something unknown is inside)	i	1
16778	Steamed Tongue Box(10)	i	1
16779	Steamed Tongue Box(50)	i	1
16780	Steamed Desert Scorpions Box(10)	i	1
16781	Steamed Desert Scorpions Box(50)	i	1
16782	Stew of Immortality Box(10)	i	1
16783	Stew of Immortality Box(50)	i	1
16784	Dragon Breath Cocktail Box(10)	i	1
16785	Dragon Breath Cocktail Box(50)	i	1
16786	Hwergelmir's Tonic Box(10)	i	1
16787	Hwergelmir's Tonic Box(50)	i	1
16788	Cooked Nine Tail's Tails Box(10)	i	1
16789	Cooked Nine Tail's Tails Box(50)	i	1
16790	Life Insurrance Certificate Box(10) (something unknown is inside)	i	1
16791	Life Insurrance Certificate Box(50) (something unknown is inside)	i	1
16792	Kafra Card Box(10)	i	1
16793	Kafra Card Box(50)	i	1
16794	Giant Flywing 500 Box (something unknown is inside)	i	1
16795	Giant Fly Wing Box(100) (something unknown is inside)	i	1
16796	Token of Siegfried Box(5) (something unknown is inside)	i	1
16797	Token of Siegfried Box(20) (something unknown is inside)	i	1
16798	Convex Mirror Box 5 (gives 5 Convex Mirror)	i	1
16799	Convex Mirror Box(30) (something unknown is inside)	i	1
16800	Blessing Scroll Box(10)	i	1
16801	Blessing Scroll Box(50) (something unknown is inside)	i	1
16802	Increase Agility Scroll Box(10)	i	1
16803	Increase Agility Scroll Box(50) (something unknown is inside)	i	1
16804	Adrenaline Rush Scroll Box(10)	i	1
16805	Adrenaline Rush Scroll Box(50)	i	1
16806	Aspersio Scroll Box(10)	i	1
16807	Aspersio Scroll Box(50) (something unknown is inside)	i	1
16808	Battle Manual Box (something unknown is inside)	i	1
16809	Battle Manual Box(10) (something unknown is inside)	i	1
16810	Bubble Gum Box (something unknown is inside)	i	1
16811	Bubble Gum Box(10) (something unknown is inside)	i	1
16812	Megaphone Box (gives Megaphone)	i	1
16813	Megaphone Box(10) (something unknown is inside)	i	1
16814	Enriched Elunium Box(10) (something unknown is inside)	i	1
16815	Enriched Elunium Box(5) (something unknown is inside)	i	1
16816	Enriched Oridecon Box(10) (something unknown is inside)	i	1
16817	Enriched Oridecon Box(5) (something unknown is inside)	i	1
16818	Neuralizer Box (something unknown is inside)	i	1
16819	Abrasive Box(5) (gives 5 Abrasive)	i	1
16820	Abrasive Box(10) (something unknown is inside)	i	1
16821	Dungeon Teleport Scroll Box (5)	i	1
16822	Dungeon Teleport Scroll Box (10)	i	1
16823	Gym Pass Box (something unknown is inside)	i	1
16824	Regeneration Potion Box(5) (gives 5 Regeneration Potion)	i	1
16825	Regeneration Potion Box(10) (something unknown is inside)	i	1
16826	Sagittarius Scr Box (something unknown is inside)	i	1
16827	Small Life Potion Box(10) (gives 10 Small Life Potion)	i	1
16828	Small Life Potion Box(50) (something unknown is inside)	i	1
16829	Medium Life Potion Box(10) (gives 10 Medium Life Potion)	i	1
16830	Medium Life Potion Box(50) (something unknown is inside)	i	1
16831	Glass of Illusion Box(5) (gives 5 Glass of Illusion)	i	1
16832	Glass of Illusion Box(10) (gives 10 Glass of Illusion)	i	1
16833	Shadow Armor Scroll Box(5) (gives 5 Shadow Armor Scroll)	i	1
16834	Shadow Armor Scroll Box(30) (something unknown is inside)	i	1
16835	Holy Armor Scroll Box(5) (gives 5 Holy Armor Scroll)	i	1
16836	Holy Armor Scroll Box(30) (something unknown is inside)	i	1
16837	Dungeon Teleport Scroll II Box (5)	i	1
16838	Dungeon Teleport Scroll II Box (10)	i	1
16839	Toktok Candy Box(5) (gives 5 Candy)	i	1
16840	Toktok Candy Box(10) (gives 10 Candy)	i	1
16841	Weapon Repair Scroll Box (5) (something unknown is inside)	i	1
16842	Weapon Repair Scroll Box (10) (something unknown is inside)	i	1
16843	Hairstyle Coupon Box (something unknown is inside)	i	1
16844	Alice Summon Book Box(5)	i	1
16845	Alice Summon Book Box(10) (something unknown is inside)	i	1
16846	Mimic Summon Book Box(5)	i	1
16847	Mimic Summon Book Box(10) (something unknown is inside)	i	1
16848	Disguise Summon Book Box(5)	i	1
16849	Disguise Summon Book Box(10) (something unknown is inside)	i	1
16850	Mystical Amplification Scroll Box(10)	i	1
16851	Mystical Amplification Scroll Box(50) (something unknown is inside)	i	1
16852	Quake Scroll Box(10)	i	1
16853	Quake Scroll Box(50)	i	1
16854	Clothing Dye Box (something unknown is inside)	i	1
16855	Clothing Dye Orig Box (something unknown is inside)	i	1
16859	Mental Potion Box(50) (something unknown is inside)	i	1
16862	JOB Battle Manual Box (something unknown is inside)	i	1
16863	JOB Battle Manual Box(10) (something unknown is inside)	i	1
16868	HD Bradium Box(5) (something unknown is inside)	i	1
16869	HD Bradium Box(10) (something unknown is inside)	i	1
16870	HD Cranium Box(5) (something unknown is inside)	i	1
16871	HD Cranium Box(10) (something unknown is inside)	i	1
16872	HD Oridecon Box(5) (something unknown is inside)	i	1
16873	HD Oridecon Box(10) (something unknown is inside)	i	1
16874	HD Elunium Box(5) (something unknown is inside)	i	1
16875	HD Elunium Box(10) (something unknown is inside)	i	1
16876	Rapid Life Potion Box(10) (something unknown is inside)	i	1
16878	Umbala Spirit Box (something unknown is inside)	i	1
16879	Muramasa Box (something unknown is inside)	i	1
16880	Excalibur Box (something unknown is inside)	i	1
16881	Combat Knife Box (something unknown is inside)	i	1
16882	Dagger of Counter Box (something unknown is inside)	i	1
16883	Mighty Staff Box (something unknown is inside)	i	1
16884	Light Epsilon Box (something unknown is inside)	i	1
16885	Ballista Box (something unknown is inside)	i	1
16886	Sage's Diary Box (something unknown is inside)	i	1
16887	Ashura Box (something unknown is inside)	i	1
16888	Brooch Box (something unknown is inside)	i	1
16889	Safety Ring Box (something unknown is inside)	i	1
16890	Pecopeco Headband Box (something unknown is inside)	i	1
16891	Nagan Box (something unknown is inside)	i	1
16892	Brocca Box (something unknown is inside)	i	1
16893	Quadrille Box (something unknown is inside)	i	1
16894	Fire Brand Box (something unknown is inside)	i	1
16895	Butterfly Mask Box (something unknown is inside)	i	1
16896	Orc Hero's Helm Box (something unknown is inside)	i	1
16897	Drooping Kitty Box (something unknown is inside)	i	1
16898	Bloody Iron Ball Box (something unknown is inside)	i	1
16899	Hockey Mask Box (something unknown is inside · Lv 50)	i	1		Hockey Mask Box (something unknown is inside)
16900	Observer Box (something unknown is inside · Lv 35)	i	1		Observer Box (something unknown is inside)
16901	All in One Ring Box (something unknown is inside)	i	1
16902	Spiritual Tunic Box (something unknown is inside)	i	1
16903	Recuperative Armor Box (something unknown is inside)	i	1
16904	Costume: Shelter Resist Box (something unknown is inside)	i	1
16905	Sylphid Manteau Box (something unknown is inside)	i	1
16906	Refresh Shoes Box (something unknown is inside)	i	1
16907	Wasteland's Outlaw Box (something unknown is inside)	i	1
16908	Lever Action Rifle Box (something unknown is inside)	i	1
16909	Claymore Box (something unknown is inside)	i	1
16910	Jamadhar Box (something unknown is inside)	i	1
16911	Two-Handed Axe Box (something unknown is inside)	i	1
16912	Lance Box (something unknown is inside)	i	1
16913	Orcish Axe Box (something unknown is inside)	i	1
16914	Giant Encyclopedia Box (something unknown is inside)	i	1
16915	Fist Box (something unknown is inside)	i	1
16916	Guitar Box (something unknown is inside)	i	1
16917	Damascus Box (something unknown is inside)	i	1
16918	Flamberge Box (something unknown is inside)	i	1
16919	Stunner Box (something unknown is inside)	i	1
16920	Written Oath of Marriage Box	i	1
16921	Shooting Star Box (something unknown is inside)	i	1
16922	Bloody Fear Box (something unknown is inside)	i	1
16923	Staff of Healing Box (something unknown is inside)	i	1
16924	Four Leaf Clover Box (something unknown is inside)	i	1
16925	Four Leaf Clover Box II (something unknown is inside)	i	1
16926	Four Leaf Clover BoxIII (something unknown is inside)	i	1
16927	Chewing Gum Box (something unknown is inside)	i	1
16928	Chewing Gum Gum Box II (something unknown is inside)	i	1
16929	Chewing Gum Gum Box III (something unknown is inside)	i	1
16930	Spiked Scarf Box (something unknown is inside)	i	1
16931	Spiked Scarf Box II (something unknown is inside)	i	1
16932	Spiked Scarf Box III (something unknown is inside)	i	1
16933	Rainbow Scarf Box (something unknown is inside)	i	1
16934	Rainbow Scarf Box II (something unknown is inside)	i	1
16935	Rainbow Scarf Box III (something unknown is inside)	i	1
16936	Life Ribbon Box (something unknown is inside)	i	1
16937	Life Ribbon Box II (something unknown is inside)	i	1
16938	Life Ribbon Box III (something unknown is inside)	i	1
16939	Love Angel Magic Powder Box (something unknown is inside)	i	1
16941	Squirrel Magic Powder Box (something unknown is inside)	i	1
16943	Diary Magic Powder Box (something unknown is inside)	i	1
16945	Mini Heart Magic Powder Box (something unknown is inside)	i	1
16947	Freshman Powder Box (something unknown is inside)	i	1
16949	Freshman Powder Box (something unknown is inside)	i	1
16951	Magic Magic Powder Box (something unknown is inside)	i	1
16953	JJangu Magic Powder Box (something unknown is inside)	i	1
16955	Upgrade Guard Box (gives Upgrade Guard [1])	i	1
16956	Upgrade Buckler Box (gives Upgrade Buckler [1])	i	1
16957	Upgrade Shield Box (gives Upgrade Shield [1])	i	1
16958	Upgrade Shoes Box (gives Upgrade Shoes [1])	i	1
16959	Upgrade Boots Box (gives Upgrade Boots [1])	i	1
16960	Upgrade Greaves Box (gives Upgrade Boots [1])	i	1
16961	Upgrade Hood Box (gives Upgrade Hood [1])	i	1
16962	Upgrade Muffler Box (gives Upgrade Muffler [1])	i	1
16963	Upgrade Manteau Box (gives Upgrade Manteau [1])	i	1
16964	Upgrade Clip Box (gives Upgrade Clip [1])	i	1
16965	Upgrade Adventure Suit Box	i	1
16966	Upgrade Coat Box (gives Upgrade Coat [1])	i	1
16967	Upgrade Saint Robe Box (gives Upgrade Saint Robe [1])	i	1
16968	Upgrade Tight Box (gives Upgrade Tights [1])	i	1
16969	Upgrade Thief Clothes Box (gives Upgrade Thief Cloth [1])	i	1
16970	Upgrade Mail Box (gives Upgrade Mail [1])	i	1
16971	Upgrade Formal Suit Box (gives Upgrade Formal Dress [1])	i	1
16972	Weather Report Box (something unknown is inside)	i	1
16973	Yellow Hat Box (gives Yellow Hat)	i	1
16974	Costume: Old-Timey Box (something unknown is inside)	i	1
16975	Singing Bird Box (gives Singing Bird)	i	1
16976	Costume: Chicken Box (something unknown is inside)	i	1
16977	Red Minicrown Box (gives Mini Crown)	i	1
16978	Foxtail Box (gives Foxtail)	i	1
16979	Silvervine 4 Box (something unknown is inside)	i	1
16990	Sagittar Diadem Scroll (something unknown is inside)	i	1
16991	Sagittar Di Scroll Box (something unknown is inside)	i	1
16992	Butterfly Wing Box20 (gives 20 Butterfly Wing)	i	0
16993	Butterfly Wing Box50 (gives 50 Butterfly Wing)	i	0
16995	Old Hat Box (something unknown is inside)	i	1
16996	Capri Crown Scroll (something unknown is inside)	i	1
16997	Capri Crown Scroll Box (something unknown is inside)	i	1
16998	Archangel Wing Box (something unknown is inside)	i	1
16999	Bravery Bag Box (gives Adventurer's Backpack [1])	i	1
17000	Wander Man Box5 (gives 5 Wander Man Scroll)	i	1
17001	Wander Man Box10 (gives 10 Wander Man Scroll)	i	1
17002	Wicked Nymph Box5 (gives 5 Wicked Nymph Scroll)	i	1
17003	Wicked Nymph Box10 (gives 10 Wicked Nymph Scroll)	i	1
17004	Kasa Scroll Box5 (gives 5 Kasa Scroll)	i	1
17005	Kasa Scroll Box10 (gives 10 Kasa Scroll)	i	1
17006	Salamander Box5 (gives 5 Salamander Scroll)	i	1
17007	Salamander Box10 (gives 10 Salamander Scroll)	i	1
17008	Teddy Bear Box5 (gives 5 Teddy Bear Scroll)	i	1
17009	Teddy Bear Box10 (gives 10 Teddy Bear Scroll)	i	1
17011	Capricon Di Scroll (something unknown is inside)	i	1
17012	Capricon Di Scroll Box (something unknown is inside)	i	1
17014	Butterfly ear Box (gives Butterfly Wing Ears)	i	1
17015	Stuckhead Screw Box (gives Screw Stuck in Head)	i	1
17016	Aquarius Diadem Scroll (something unknown is inside)	i	1
17017	Aquarius Di Scroll Box (something unknown is inside)	i	1
17018	Libra Scroll2	i	1
17019	Scorpio Scroll2	i	1
17020	Tw Nov Scroll2 (something unknown is inside)	i	1
17021	Summer Scroll3 (something unknown is inside)	i	10
17024	Lovely Aquarius Scroll (something unknown is inside)	i	1
17025	Lovely Aquarius Box (something unknown is inside)	i	1
17026	Boitata Scroll (something unknown is inside)	i	1
17027	Enriched Ores Box (something unknown is inside)	i	1
17028	Pisces Diadem Scroll (something unknown is inside)	i	1
17029	Pisces Diadem Box (something unknown is inside)	i	1
17030	St Pat Hat box (gives St Patrick's Hat [1])	i	10
17035	Energetic Pisces Scroll (something unknown is inside)	i	1
17036	Energetic Pisces Box (something unknown is inside)	i	1
17037	Transform Deviruchi 10pcs Box (something unknown is inside)	i	1
17038	Transform R Archer 10pcs Box (something unknown is inside)	i	1
17039	Transform Mavke 10pcs Box (something unknown is inside)	i	1
17040	Transform Marduk 10pcs Box (something unknown is inside)	i	1
17041	Transform Banshee 10pcs Box (something unknown is inside)	i	1
17042	Trans Box Poring (gives 10 Transformation Scroll, Poring)	i	1
17043	Transform Golem 10pcs Box (something unknown is inside)	i	1
17044	Green Ribbon Box (gives Green Ribbon)	i	1
17045	Judge Hat Box (gives Judge Hat)	i	1
17050	Aries Scroll (something unknown is inside)	i	1
17051	Aries Scroll Box (something unknown is inside)	i	1
17052	Holy Mom Blaze Box (gives Holy Mom Blaze)	i	1
17056	Wiz Card Album	i	1
17057	Swordman Card Album	i	1
17058	Thief Card Album	i	1
17059	Acolyte Card Album	i	1
17060	Merchant Card Album	i	1
17061	Archer Card Album	i	1
17062	Taurus Diadem Scroll (something unknown is inside)	i	1
17063	Taurus Di Scroll Box (something unknown is inside)	i	1
17064	Tw Sagitt Scroll	i	1
17065	Taurus Crown Box	i	1
17066	Poison Bottle Box50 (gives 50 Poison Bottle)	i	1
17067	Poison Bottle Box100 (gives 100 Poison Bottle)	i	1
17068	Acidbomb Box50 (something unknown is inside)	i	1
17069	Acidbomb Box100 (gives 100 Bottle Grenade · Gives 100 Acid Bottle)	i	1
17070	Acidbomb Box500 (gives 500 Bottle Grenade · Gives 500 Acid Bottle)	i	1
17071	Superb Fish Box50 (gives 50 Superb Fish Slice)	i	1
17072	Superb Fish Box100 (gives 100 Superb Fish Slice)	i	1
17073	Superb Fish Box500 (gives 500 Superb Fish Slice)	i	1
17074	Empty Bottle Box10 (gives 10 Empty Bottle)	i	1
17075	Empty Bottle Box100 (gives 100 Empty Bottle)	i	1
17076	Empty Bottle Box500 (gives 500 Empty Bottle)	i	1
17077	Taurus Crown Scroll (something unknown is inside)	i	1
17078	Taurus Crown Scroll Box (something unknown is inside)	i	1
17079	Indonesia Box2 (gives 5 Butterfly Wing · Gives 50 Fly Wing · Gives 3 Fireproof Potion · Gives 3 Coldproof Potion · Gives 3 Earthproof Potion · Gives 3 Thunderproof Potion)	i	1
17080	Scorpio Scroll3	i	1
17081	Yggdrasil Crown Box (gives Yggdrasil Crown [1])	i	1
17082	Gemi Diadem Scroll (something unknown is inside)	i	1
17083	Gemi Diadem Scroll Box (something unknown is inside)	i	1
17084	Upg Katar Box (gives Upgrade Katar [1])	i	1
17085	Upg Two Handed Axe Box (gives Upgrade Two-Handed Axe [1])	i	1
17086	Upg Lance Box (gives Upgrade Lance [1])	i	1
17087	Upg Book Box (gives Upgrade Book [1])	i	1
17088	Upg Staff Box (gives Upgrade Staff [1])	i	1
17089	Upg Dagger Box (gives Upgrade Dagger [1])	i	1
17090	Upg Revolver (gives Upgrade Revolver [1])	i	1
17091	Upg Mace Box (gives Upgrade Mace [1])	i	1
17092	Upg Bow Box (gives Upgrade Bow [1])	i	1
17093	Upg Two-Handed Sword Box (gives Uprage Two-handed Sword [1])	i	1
17094	Upgrade Katar Box (something unknown is inside)	i	1
17095	Upgrade Two-Handed Axe Box (something unknown is inside)	i	1
17096	Upgrade Two-Handed Spear Box (something unknown is inside)	i	1
17097	Upgrade Book Box (something unknown is inside)	i	1
17098	Upgrade Two-Handed Staff Box (something unknown is inside)	i	1
17099	Upgrade Dagger Box (something unknown is inside)	i	1
17100	Upgrade Revolver Box (something unknown is inside)	i	1
17101	Upgrade Mace Box (something unknown is inside)	i	1
17102	Upgrade Bow Box (something unknown is inside)	i	1
17103	Upgrade Two-Handed Sword Box (something unknown is inside)	i	1
17104	HD Oridecon 50 Box (gives 50 HD Oridecon)	i	1
17105	HD Elunium 50 Box (gives 50 HD Elunium)	i	1
17106	Heavy Lifter Box (gives 10 Gym Pass)	i	1
17107	Gemi Crown Scroll (something unknown is inside)	i	1
17108	Gemi Crown Scroll Box (something unknown is inside)	i	1
17109	Capri Scroll	i	1
17110	Aquarius Scroll	i	1
17113	Pisces Scroll	i	1
17114	Horn Of Ancient Box (gives Horn of Ancient [1])	i	1
17115	Sprout Hat Box (gives Sprout Hat)	i	1
17116	Mercury Helm Box (gives Mercury Riser [1])	i	1
17117	Aries Scroll	i	1
17118	ASPD Intensifying Potion Box (something unknown is inside)	i	1
17120	Taurus Scroll	i	1
17121	Starry Scroll	i	1
17122	Immuned Shield Box (gives Immune Shield [1])	i	1
17123	Black Devil Mask Box (gives Black Devil Mask)	i	1
17124	Cat Ears Beret Box (gives Cat Ear Beret [1])	i	1
17125	Red Bread Hat Box (gives Red Bread Hat [1])	i	1
17126	ASPD Enhanced Potion Box (gives 10 ASPD Potion)	i	0
17127	Leo Scroll2	i	1
17135	Monster Transformation Set A (something unknown is inside)	i	1
17136	Monster Transformation Set B (something unknown is inside)	i	1
17137	Monster Transformation Set C (something unknown is inside)	i	1
17138	Ms Cancer Scroll (something unknown is inside)	i	1
17140	Leo Scroll (something unknown is inside)	i	1
17141	Ms Virgo Scroll (something unknown is inside)	i	1
17143	Ms Scorpio Scroll (something unknown is inside)	i	1
17144	Assorted Cuisine Set (something unknown is inside)	i	1
17145	Assorted Cooking Box (something unknown is inside)	i	1
17146	Dep Alice Hat Box (gives Drooping Alicel)	i	1
17147	Ribbon Chef Hat Box (gives Ribbon Chef Hat)	i	1
17152	Bridal Ribbon Box (gives Bridal Ribbon)	i	1
17156	Bossnia Ticket Scroll (something unknown is inside)	i	0
17157	Vital Flower Box (gives 10 Vital Flower)	i	1
17158	Flame Gemstone Box (gives 10 Flame Gemstone)	i	1
17159	Name Change Box (something unknown is inside)	i	1
17160	Name Change Card Box (something unknown is inside)	i	1
17163	Mystic Powder Box (gives Mystic Powder)	i	1
17164	Mystic Powder Box (something unknown is inside)	i	1
17165	Challenge Kit (something unknown is inside)	i	1
17166	Arc Angeling Hat Box (gives Hello Mother Hat [1])	i	1
17171	Battle Manual Box (10) (something unknown is inside)	i	1
17172	JOB Battle Manual Box (10) (something unknown is inside)	i	1
17173	Global Hat Festival Box (something unknown is inside)	i	1
17174	Global Festival Packages (5) (something unknown is inside)	i	1
17175	Global Hat Festival Box (something unknown is inside)	i	1
17176	Boarding Halter Box 3days (something unknown is inside)	i	1
17177	Assorted Cooking Box [Trail] (something unknown is inside)	i	1
17178	Mysterious Life Potion Box (Undead) (something unknown is inside)	i	1
17179	Mysterious Water Box50 (something unknown is inside)	i	1
17180	Mysterious Life Potion Box (Girl) (something unknown is inside)	i	1
17181	Jan Groove Box	i	1
17182	Fallen Angel Wings Box (gives Fallen Angel Wing [1])	i	1
17193	Refining Ore Box II (something unknown is inside)	i	1
17202	Baksojin Hat Box (gives Zaha Doll Hat [1])	i	1
17203	Free Pass Box	i	1
17204	Shining Egg (something unknown is inside)	i	1
17205	Poring's Special Box (something unknown is inside)	i	1
17206	Battle Manual Limit Box (something unknown is inside)	i	0
17207	Idn Heart Scroll (something unknown is inside)	i	1
17209	Tw Rainbow Scroll (something unknown is inside)	i	1
17210	Tw Red Scroll (something unknown is inside)	i	1
17211	Tw Orange Scroll (something unknown is inside)	i	1
17212	Tw Yellow Scroll (something unknown is inside)	i	1
17224	Almighty Box (gives 10 Almighty)	i	1
17226	Infinite Concentration Potion (something unknown is inside)	i	1
17227	Infinite Awakening Potion (something unknown is inside)	i	1
17228	Infinite Berserk Potion (something unknown is inside)	i	1
17229	Unlimited Fly Wing 7 Day Box (something unknown is inside)	i	1
17230	Valerian Egg (something unknown is inside)	i	1
17231	Refining Ore Box (something unknown is inside)	i	1
17233	Scroll Of Death (something unknown is inside)	i	1
17234	Scroll Of Life (something unknown is inside)	i	1
17235	Scroll Of Magic (something unknown is inside)	i	1
17236	Scroll Of Thews (something unknown is inside)	i	1
17237	Scroll Of Darkness (something unknown is inside)	i	1
17238	Scroll Of Holiness (something unknown is inside)	i	1
17239	Horned Scroll (something unknown is inside)	i	1
17240	Mercury Scroll (something unknown is inside)	i	1
17241	Amistir Cap Box (gives Amistr Cap [1])	i	1
17242	Immortal Egg (something unknown is inside)	i	1
17245	Idn Independ Scroll	i	0
17246	HD Elunium Box(30) (something unknown is inside)	i	1
17247	HD Oridecon Box(30) (something unknown is inside)	i	1
17251	C Wing Of Fly 3Day Box (something unknown is inside)	i	1
17255	Sapphire Egg (something unknown is inside)	i	1
17256	Good Student Gift Box (something unknown is inside)	i	0
17257	Bad Student Gift Box (something unknown is inside)	i	0
17262	Special Defense Potion Box (something unknown is inside)	i	0
17263	3 days Infinite Concentration Potion Box (something unknown is inside)	i	1
17264	3 days Infinite Awakening Potion Box (something unknown is inside)	i	1
17265	3 days Infinite Berserk Potion Box (something unknown is inside)	i	1
17272	Bar Cookie Of Agility Box (gives 20 Bar Cookie Of Agility)	i	1
17273	Bar Cookie Of Intellgence Box (gives 20 Bar Cookie Of Intelligence)	i	1
17274	Bar Cookie Of Dexterity Box (gives 20 Bar Cookie Of Dexterity)	i	1
17275	Bar Cookie Of Luck Box (gives 20 Bar Cookie Of Lucky)	i	1
17277	Unlimited Box (something unknown is inside)	i	1
17278	Unlimited Set of 10 boxes (something unknown is inside)	i	1
17279	Unlimited 20 Set of Boxes (something unknown is inside)	i	1
17281	Refining Ore Box IV (something unknown is inside)	i	1
17282	Refining Ore Box IV (10) (something unknown is inside)	i	1
17283	Refining Ore Box IV (20 Sets) (something unknown is inside)	i	1
17292	Shadow Box (something unknown is inside)	i	1
17302	Shadow Box II	i	1
17303	Shadow Set Box II	i	1
17304	Neuralizer Box 3 (gives 3 Neuralizer)	i	1
17307	Midgard Egg (something unknown is inside)	i	1
17308	Half Asprika box1 (lends Half Asprika for 24 h)	i	1
17311	Half Brynhild box1 (lends Half Brynhild for 24 h · Lv 47)	i	0		Half Brynhild box1 (lends Half Brynhild for 24 h)
17314	Unlimited Fly Wing 1 Day Box (something unknown is inside)	i	1
17315	Lucky Silvervine Fruit Box (10) (something unknown is inside)	i	1
17316	Lucky Silvervine Fruit Box (110) (something unknown is inside)	i	1
17317	Sweet Midgard Egg (something unknown is inside)	i	1
17320	Birthday IdRO10th Scroll (something unknown is inside)	i	1
17326	Requiem Egg (something unknown is inside)	i	1
17336	Cash Hair Coupon Box (gives Cash Hair Coupon)	i	1
17337	Holy Spirit Egg (something unknown is inside)	i	1
17338	Ore Box V (something unknown is inside)	i	1
17339	Ore Box V(10) (something unknown is inside)	i	1
17396	Half L Magestic Goat Box1 (lends Half L Majestic Goat for 24 h)	i	1
17397	Half L Magestic Goat Box7 (lends Half L Majestic Goat for 168 h)	i	1
17398	Half BF Spear1 Box1 (lends Half BF Spear1 for 24 h)	i	1
17399	Half BF Spear1 Box7 (lends Half BF Spear1 for 168 h)	i	1
17400	Half BF Book2 Box1 (lends Half BF Book2 for 24 h)	i	1
17401	Half BF Book2 Box7 (lends Half BF Book2 for 168 h)	i	1
17402	Half BF Staff4 Box1 (lends Half BF Staff4 for 24 h)	i	1
17403	Half BF Staff4 Box7 (lends Half BF Staff4 for 168 h)	i	1
17404	Half BF Staff2 Box1 (lends Half BF Staff2 for 24 h)	i	1
17405	Half BF Staff2 Box7 (lends Half BF Staff2 for 168 h)	i	1
17406	Half BF Knuckle1 Box1 (lends Half BF Knuckle1 for 24 h)	i	1
17407	Half BF Knuckle1 Box7 (lends Half BF Knuckle1 for 168 h)	i	1
17408	Half BF Dagger2 Box1 (lends Half BF Dagger2 for 24 h)	i	1
17409	Half BF Dagger2 Box1s (lends Half BF Dagger2 for 168 h)	i	1
17410	Half BF Huuma Shuriken2 Box1 (lends Half BF Huuma Shuriken for 24 h)	i	1
17411	Half BF Huuma Shuriken2 Box7 (lends Half BF Huuma Shuriken for 168 h)	i	1
17412	Half BF Sword1 Box1 (lends Half BF Sword1 for 24 h)	i	1
17413	Half BF Sword1 Box7 (lends Half BF Sword1 for 168 h)	i	1
17414	Half Mjolnir Box1 (lends Half Mjolnir for 24 h)	i	1
17415	Half Mjolnir Box7 (lends Half Mjolnir for 168 h)	i	1
17416	Half BF Morning Star1 Box1 (lends Half BF Morning Star1 for 24 h)	i	1
17417	Half BF Morning Star1 Box1 (lends Half BF Morning Star1 for 168 h)	i	1
17418	Half BF Bow1 Box1 (lends Half BF Bow1 for 24 h)	i	1
17419	Half BF Bow1 Box7 (lends Half BF Bow1 for 168 h)	i	1
17420	Half BF Katar2 Box1 (lends Half BF Katar2 for 24 h)	i	1
17421	Half BF Katar2 Box7 (lends Half BF Katar2 for 168 h)	i	1
17422	Half BF Two Handed Axe1Box1 (lends Half BF Two Handed Axe1 for 24 h)	i	1
17423	Half BF Two Handed Axe1Box7 (lends Half BF Two Handed Axe1 for 168 h)	i	1
17424	Half BF Rifle1 Box1 (lends Half BF Rifle1 for 24 h)	i	1
17425	Half BF Rifle1 Box7 (lends Half BF Rifle1 for 168 h)	i	1
17426	Half BF Shotgun1 Box1 (lends Half BF Shotgun1 for 24 h)	i	1
17427	Half BF Shotgun1 Box7 (lends Half BF Shotgun1 for 168 h)	i	1
17432	Lucky Silvervine Fruit Box II(10) (something unknown is inside)	i	1
17433	Lucky Silvervine Fruit Box II(110) (something unknown is inside)	i	1
17440	Name Change Card Box (gives Character Name Change Coupon)	i	1
17441	Halter Lead Box (gives Reins Of Mount)	i	1
17455	Premium Battle Manual Box (something unknown is inside)	i	1
17464	Winter Midgard Egg (something unknown is inside)	i	1
17465	Refine Ore Box VI (something unknown is inside)	i	1
17466	Refine Ore Box VI 10 Set (something unknown is inside)	i	1
17468	Neuralizer II Box (3) (gives 3, LimitedNeuralizer II)	i	1
17469	Neuralizer I Box (gives, LimitedNeuralizer I)	i	1
17474	Unlimited Fly Wing 5 Day Box (something unknown is inside)	i	1
17477	Unlimited Box II (something unknown is inside)	i	1
17478	Unlimited Box II(10) (something unknown is inside)	i	1
17479	Midgard Festival Egg (something unknown is inside)	i	1
17482	Solaris Festival Scroll (something unknown is inside)	i	1
17491	Smelting Ore Box VII (something unknown is inside)	i	1
17492	Smelting Ore Box VII(10) (something unknown is inside)	i	1
17495	Lucky Silvervine Fruit Box III(10) (something unknown is inside)	i	1
17496	Lucky Silvervine Fruit Box III(110) (something unknown is inside)	i	1
17510	Smelting Ore Box VIII (something unknown is inside)	i	1
17511	Smelting Ore Box VIII(10) (something unknown is inside)	i	1
17515	Unlimited Box III (something unknown is inside)	i	1
17516	Unlimited Box III(10) (something unknown is inside)	i	1
17544	Refining Ore Box IX (something unknown is inside)	i	1
17545	Refining Ore Box IX (10) (something unknown is inside)	i	1
17569	Sky Fortress Ticket 1 Hour Box (something unknown is inside)	i	1
17570	Sky Fortress Ticket 3 Hours Box (something unknown is inside)	i	1
17573	Lucky Silvervine Cat Fruit Box (10) (something unknown is inside)	i	1
17574	Lucky Silvervine Cat Fruit Box (100) (something unknown is inside)	i	1
17575	Edward Zonda Owner Box (something unknown is inside)	i	1
17576	Elysee Zonda Owner Box (something unknown is inside)	i	1
22507	Old Scroll (goes to one of ten places round Payon)	i	1
22510	King Wolf Scroll (something unknown is inside)	i	1
22511	Fenrir's Power Scroll (for 5 min: MATK +25 · Fixed cast time -50%, only the strongest counts)	i	1
22513	King of Gift Box (something unknown is inside)	i	10
22514	Candy Holder (something unknown is inside, 3 times)	i	1
22515	Twisted Key of Time (casts Wide Curse Lv 2)	i	30
22516	Black As Night Piece (15% chance: curse for 4 s)	i	0
22517	Rocker Summoning Scroll (hires the mercenary 2937 for 30 min)	i	0
22518	Egg Of Wisdom (something unknown is inside)	i	1
22530	Christmas Box (something unknown is inside)	i	20
22531	Special Christmas Box (something unknown is inside)	i	20
22532	Santa Gift (something unknown is inside)	i	20
22534	Closed Mind Box (something unknown is inside)	i	100
22535	Scroll Summoning Workers(Male)	i	1
22536	Scroll Summoning Workers(Female)	i	1
22540	Lux Anima Runestone (for Rune Knight and its 4th job: casts Lux Anima Lv 1)	i	1
22547	Anti-Payne Moment	i	10
22548	Wed Cursed	i	3
22551	Teacake	i	7
22552	Fried Pastry	i	7
22553	Rainbow Bread (ATK +10 for 60 s · MATK +10 for 60 s)	i	7
22554	First Aid Box (something unknown is inside)	i	20
22555	Gourmet Chocolate	i	1
22556	Luxury Chocolate	i	1
22557	Masterpieces of Artisan Chocolate	i	1
22558	Lucky Bag (something unknown is inside)	i	1
22559	Mock Strawberry (recovers 50% of max HP, gives 50% of max SP · Casts Endure Lv 3)	i	10
22566	Last Year's Frost (only looks for 10 s)	i	0
22567	Expedition Award Box (something unknown is inside · something unknown is inside)	i	10
22568	Nidhoggur Summon Scroll	i	10
22569	Gift New start (something unknown is inside)	i	10
22571	Easter Egg (something unknown is inside)	i	1
22605	Ginger Bread	i	1
22610	New Beginnings Box (gives Novice Support Box · Gives Time Keeper Box · Gives Level Up Box)	i	1
22611	Packed Envelope (dice 1 of 10: ATK +33 for 30 s · Dice 2 of 10: MATK +33 for 30 s · Dice 3 of 10: Max HP +3% for 30 s · Dice 4 of 10: Max SP +3% for 30 s · Dice 5 of 10: Flee +33 for 30 s · Dice 6 of 10: Attack speed +3 for 30 s · Dice 7 of 10: DEF +33 for 30 s · Dice 8 of 10: MDEF +33 for 30 s · Dice 9 of 10: Critical +33 for 30 s · In all other cases: Hit +33 for 30 s · With Little Robot Know-It-All worn: goes to Verus - Excavation Site)	i	1
22612	Corrupt Reagents	i	5
22613	Contaminated Reagents	i	5
22614	Premium Manual (base and Job EXP +50% for 144 min · Drops +100% for 144 min)	i	0
22618	Clear Box A	i	1
22621	Barbecued Squid (EXP from Fish +25% for 5 min · recovers 5% of max HP, gives 5% of max SP)	i	25
22623	New Start Box (gives Novice Support Box · Gives Time Keeper Box · Gives Level Up Box)	i	1
22652	Brilliant Hat Box (something unknown is inside)	i	20
22657	Honey Songpyun (recovers 20% HP and 0% SP)	i	20
22658	Cow Steamed Ribs (variable cast time -5% · SP cost of skills -3% for 3 min)	i	10
22659	Pig Steamed Ribs (attack speed +5% · SP cost of skills -2% for 3 min)	i	10
22670	Invitation of Darkness (dice 1 of 3: goes to Niflheim, Realm of the Dead · Dice 2 of 3: takes 500 HP, takes 1000 SP, always the same · stun for 3 s · Except at 1 to 3, random 1, except at 1 to 3, random 2: goes to Niflheim, Realm of the Dead)	i	1
22675	Mysterious Scroll (INT +30 for 1 h)	i	1
22702	STR Reduction Potion (cash shop service, ReduceStat)	i	0
22703	AGI Reduction Potion (cash shop service, ReduceStat)	i	0
22704	VIT Reduction Potion (cash shop service, ReduceStat)	i	0
22705	INT Reduction Potion (cash shop service, ReduceStat)	i	0
22706	DEX Reduction Potion (cash shop service, ReduceStat)	i	0
22707	LUK Reduction Potion (cash shop service, ReduceStat)	i	0
22708	Thrilling Box (something unknown is inside)	i	10
22734	Revolution Quiz Box (gives 2 Blacksmith Blessing · Gives Sea God's Wrath)	i	1
22737	Bloody Cartridge (gives 500 Bloody Shell)	i	25
22738	Silver Cartridge (gives 500 Silver Bullet)	i	25
22739	Lightning Sphere Pack (gives 500 Lightning Sphere)	i	35
22740	Blind Sphere Pack (gives 500 Blind Sphere)	i	35
22741	Poison Sphere Pack (gives 500 Poison Sphere)	i	35
22742	Freezing Sphere Pack (gives 500 Freezing Sphere)	i	35
22743	Flare Sphere Pack (gives 500 Flare Sphere)	i	35
22744	Armor-Piercing Cartridge (gives 500 Armor-Piercing Bullet)	i	25
22745	Incandescence Shot Cartridge (gives 500 Blazing Bullet)	i	25
22746	Glaciation Shot Cartridge (gives 500 Freezing Bullet)	i	25
22747	Dengeki Shot Cartridge (gives 500 Lightning Bullet)	i	25
22748	Hearthstone Shot Cartridge (gives 500 Magic Stone Bullet)	i	25
22749	Purification Shot Cartridge (gives 500 Purifying Bullet)	i	25
22750	Transformation Scroll(Horn Scaraba) (looks like Gold One-Horn Scaraba for 20 min: Attack speed +2 · Hit +10)	i	1
22751	Transformation Scroll(Wanderer) (looks like Wanderer for 20 min: Attack speed +2 · Hit +10)	i	1
22752	Transformation Scroll(Gazeti) (looks like Gazeti for 20 min: Ranged physical damage +30%)	i	1
22753	Transformation Scroll(Kobold Archer) (looks like Kobold Archer for 20 min: Ranged physical damage +30%)	i	1
22754	Transformation Scroll(Necromancer) (looks like Necromancer for 20 min: Ranged physical damage +30%)	i	1
22755	Transformation Scroll(Wind Ghost) (looks like Wind Ghost for 20 min: MATK +50)	i	1
22757	Collection Of Scrolls Magical Transformation (gives Transformation Scroll, Wind Ghost · Gives Transformation Scroll, Necromancer)	i	20
22758	Collection Of Scrolls Shooting Transformation (gives Transformation Scroll, Kobold Archer · Gives Transformation Scroll, Gazeti)	i	20
22759	Collection Of Scrolls Attack Speed Transformation (gives Transformation Scroll, Wanderer · Gives Transformation Scroll, Horn Scaraba)	i	0
22760	Argiope Transportin	i	0
22761	Luciola Vespa Transportin	i	0
22762	Centipede Transportin	i	0
22770	Shark Skewer	i	1
22771	Bluefin Tuna Skewer (ATK +30% for 5 s)	i	1
22772	Sea Bream Skewer (MATK +30% for 5 s)	i	1
22773	Piranha Skewer (attack speed +5 × AGI / 200, Concentration for 5 s)	i	1
22774	Salmon Skewer (walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one for 5 s)	i	1
22775	Eels Skewer (DEF +30% for 5 s)	i	1
22776	Carp Skewer (MDEF +30% for 5 s)	i	1
22777	Gift Buff Set (something unknown is inside)	i	10
22808	Special Gift Box (gives Treasure Box · Gives Mysterious Egg · Gives 5 Life Insurrance · Gives 5 [Sale] Battle Manual and Bubble Gum)	i	10
22814	Cat Hand Ticket (opens the storage)	i	1
22828	Sealed Album Scroll (something unknown is inside)	i	1
22837	Integer Time (gives 5 Bronze Coin · Lv 50)	i	5		Integer Time (gives 5 Bronze Coin)
22838	Something Candy Holders (something unknown is inside)	i	1
22839	Happy Box (something unknown is inside)	i	20
22843	Superstar Snack (for 5 min: ATK +50 · MATK +50)	i	1
22846	Sealed Dracula Card (for 5 min: 5% chance: an attack gives 5% of its damage back as SP)	i	1
22847	Prontera Badge (goes to Prontera, Capital of Rune Midgard)	i	1
22848	Prison Key (goes to Prontera Dungeon)	i	1
22849	Prontera Time Crystal (goes to Invaded Prontera)	i	1
22869	Lucky Roulette Ticket (counts something, RouletteBronze, 2 times · Lv 50)	i	10		Lucky Roulette Ticket (counts something, RouletteBronze, 2 times)
22881	Rope Gallows	i	0
22882	Chocolate Rice Cake Soup (recovers 10% HP and 10% SP)	i	0
22899	Parchment City (casts Increase AGI Lv 1 · Takes 15 HP, always the same)	i	0
22901	Mysterious Blue Box (something unknown is inside)	i	0
22984	Kahluna Milk (+10 HP every 10 s for 3 min)	i	1
22985	Basil (+5 SP every 10 s for 3 min)	i	1
23036	Pope Mercenary Scroll (hires the mercenary 3527 for 30 min)	i	0
23037	Casual Pope Mercenary Scroll (hires the mercenary 3528 for 30 min)	i	0
23059	Face Paint Box (gives 50 Face Paint)	i	15
23060	Surface Paint Box (gives 50 Surface Paint)	i	15
23061	Sharp Arrow Quiver (gives 500 Sharp Arrow)	i	25
23076	Build Up Potion SS (only in Werner Laboratory: Attack speed +10 for 10 s)	i	1
23077	Build Up Potion SC (only in Werner Laboratory: Critical +30 for 10 s)	i	1
23078	Build Up Potion AC (only in Werner Laboratory: Variable cast time -80% for 10 s)	i	1
23123	Flare Bullet Cartridge (gives 500 Flare Bullet)	i	25
23124	Lightning Bullet Cartridge (gives 500 Lightning Bullet)	i	25
23125	Ice Bullet Cartridge (gives 500 Ice Bullet)	i	25
23126	Poison Bullet Cartridge (gives 500 Poison Bullet)	i	25
23127	Blind Bullet Cartridge (gives 500 Blind Bullet)	i	25
23136	Butterfly Wing Box (gives 3 Yellow Butterfly Wing · Gives 3 Green Butterfly Wing · Gives 3 Red Butterfly Wing · Gives 3 Blue Butterfly Wing)	i	2
23142	Minor Growth Elixir (gives 1500, +13500 more below Base Lv 100 Base EXP and 0 Job EXP)	i	1
23143	Minor Job Elixir (gives 0 Base EXP and 1500, +13500 more below Base Lv 100 Job EXP)	i	1
23144	Minor Growth Elixir Box (gives 5 Minor Growth Elixir)	i	1
23145	Minor Job Elixir Box (gives 5 Minor Job Elixir)	i	1
23187	Sap Liquid (A gift that Nine Tail loves, it helps to win one as a pet)	i	0
23188	Unprocessed Parts (A gift that Gremlin loves, it helps to win one as a pet)	i	0
23189	Small Needle Kit (A gift that Teddy Bear loves, it helps to win one as a pet)	i	0
23191	Level 5 Varetyr Spear (casts Varetyr Spear Lv 5)	i	1
23192	Level 5 Diamond Dust (casts Diamond Dust Lv 5)	i	1
23193	Level 5 Crimson Rock (casts Crimson Rock Lv 5)	i	1
23194	Level 5 Sienna Execrate (casts Sienna Execrate Lv 5)	i	1
23228	Hazy Mooncake	i	1		Hazy Mooncake (material for Illusion Muffler and Illusion Shoes)
23256	Elixir Bandages (A gift that Mummy loves, it helps to win one as a pet)	i	0
23257	Old Tree's Dew	i	5
23258	Stinky Rotten Meat	i	5
23277	Emergency Magic Gear (gets into a mado · Lv 100, only for Blacksmith)	i	30		Emergency Magic Gear (gets into a mado)
23288	Compressed Fly Wing (jumps to a random place on the map)	i	1
100003	Red Phantom Resonance Stone (changes the options or the refine of certain gear)	i	0
100004	Azure Mirage Resonance Stone (changes the options or the refine of certain gear)	i	0
100158	Mado Strengthening Suit (gets into a mado · Lv 100, only for Blacksmith)	i	30		Mado Strengthening Suit (gets into a mado)
100231	Golden X (takes no reflected damage for 30 s)	i	3
100232	Red Herb Activator (physical damage +15% for 500 s)	i	3
100233	Blue Herb Activator (magic damage +15% for 500 s)	i	3
100371	Homunculus Nutritional Supplement (closeness of the homunculus +100)	i	1
100452	POW Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100453	SPL Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100454	STA Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100455	WIS Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100456	CON Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100457	CRT Reduction Potion (cash shop service, ReduceTraitStat)	i	0
100516	Eye Cleaner (cures handicapstate deepblind)	i	5
100517	Ear Cleaner (cures handicapstate deepsilence)	i	5
100518	Tonics (cures handicapstate lassitude)	i	5
100519	Mini Extinguisher (cures handicapstate conflagration)	i	5
100520	Water Of Lucky (cures handicapstate misfortune)	i	5
100521	Strong Antidote (cures handicapstate deadlypoison)	i	5
100522	High Energy Chocolate (cures handicapstate depression)	i	5
100523	Refined Holy Water (cures handicapstate holyflame)	i	5
100796	Dark Bible (A gift that Dark Priest loves, it helps to win one as a pet)	i	5
101117	Soul Talisman Bundle (something unknown is inside)	i	25
101162	Rgan Transformation Scroll (⚠️ not readable yet: transform 21530 1200000 · For 2 min: HP from Dried Ice Gangu +100%)	i	0
101331	Fruit Set Trap (A gift that Familiar loves, it helps to win one as a pet)	i	1
101471	Alchemist Selection Box	i	1
1101	Sword [3] (sword · ATK 25 · needs Lv 2)	g	50	{"slot":"weapon","lv":2,"ATK":25,"ic":"sword:gray"}
1102	Sword [4] (sword · ATK 25 · needs Lv 2)	g	50	{"slot":"weapon","lv":2,"ATK":25,"ic":"sword:gray"}
1104	Falchion [3] (sword · ATK 39 · needs Lv 2)	g	60	{"slot":"weapon","lv":2,"ATK":39,"ic":"sword:gray"}
1105	Falchion [4] (sword · ATK 39 · needs Lv 2)	g	60	{"slot":"weapon","lv":2,"ATK":39,"ic":"sword:gray"}
1107	Blade [3] (sword · ATK 53 · needs Lv 2)	g	70	{"slot":"weapon","lv":2,"ATK":53,"ic":"sword:gray"}
1108	Blade [4] (sword · ATK 53 · needs Lv 2)	g	70	{"slot":"weapon","lv":2,"ATK":53,"ic":"sword:gray"}
1110	Rapier [2] (sword · ATK 70 · needs Lv 14)	g	50	{"slot":"weapon","lv":14,"ATK":70,"ic":"sword:gray"}
1113	Scimitar [2] (sword · ATK 85 · needs Lv 14)	g	70	{"slot":"weapon","lv":14,"ATK":85,"ic":"sword:gray"}
1116	Katana [3] (two-handed sword · ATK 60 · two hands · needs Lv 4)	g	100	{"slot":"weapon","lv":4,"ATK":60,"ic":"sword:gray"}
1117	Katana [4] (two-handed sword · ATK 60 · two hands · needs Lv 4)	g	100	{"slot":"weapon","lv":4,"ATK":60,"ic":"sword:gray"}
1119	Tsurugi [1] (sword · ATK 130 · needs Lv 27)	g	120	{"slot":"weapon","lv":27,"ATK":130,"ic":"sword:gray"}
1120	Tsurugi [2] (sword · ATK 130 · needs Lv 27)	g	120	{"slot":"weapon","lv":27,"ATK":130,"ic":"sword:gray"}
1122	Ring Pommel Saber [2] (sword · ATK 100 · needs Lv 14)	g	90	{"slot":"weapon","lv":14,"ATK":100,"ic":"sword:gray"}
1123	Haedonggum [1] (sword · ATK 120 · INT +3 · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":120,"INT":3,"ic":"sword:gray"}
1124	Orcish Sword (sword · ATK 90 · monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 5)	g	80	{"slot":"weapon","lv":5,"ATK":90,"ic":"sword:gray"}
1126	Saber [2] (sword · ATK 115 · needs Lv 27)	g	100	{"slot":"weapon","lv":27,"ATK":115,"ic":"sword:gray"}
1129	Flamberge (sword · ATK 150 · needs Lv 27)	g	150	{"slot":"weapon","lv":27,"ATK":150,"ic":"sword:gray"}
1133	Fireblend (sword · ATK 100 · attacks become Fire · Can use Fire Bolt Lv 3 · 10% chance: normal attacks also cast Fire Bolt Lv 3, with a bow or gun 5% · needs Lv 40)	g	50	{"slot":"weapon","lv":40,"ATK":100,"ic":"sword:gray"}
1136	Solar Sword (sword · ATK 85 · attacks become Fire · An attack gives 1% of its damage back as HP · Loses 15 SP every 10 s · needs Lv 40)	g	120	{"slot":"weapon","lv":40,"ATK":85,"ic":"sword:gray"}
1146	Town Sword [1] (sword · ATK 100 · needs Lv 30)	g	80	{"slot":"weapon","lv":30,"ATK":100,"ic":"sword:gray"}
1147	Town Sword [2] (sword · ATK 100 · needs Lv 30)	g	80	{"slot":"weapon","lv":30,"ATK":100,"ic":"sword:gray"}
1148	Star Dust Blade [1] (sword · ATK 140 · 5% chance: the target gets stun on physical attacks · Monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 45)	g	100	{"slot":"weapon","lv":45,"ATK":140,"ic":"sword:gray"}
1151	Slayer [2] (two-handed sword · ATK 90 · two hands · needs Lv 18)	g	130	{"slot":"weapon","lv":18,"ATK":90,"ic":"sword:gray"}
1152	Slayer [3] (two-handed sword · ATK 90 · two hands · needs Lv 18)	g	130	{"slot":"weapon","lv":18,"ATK":90,"ic":"sword:gray"}
1154	Bastard Sword [2] (two-handed sword · ATK 115 · two hands · needs Lv 18)	g	160	{"slot":"weapon","lv":18,"ATK":115,"ic":"sword:gray"}
1157	Two-Handed Sword [1] (two-handed sword · ATK 160 · two hands · needs Lv 33)	g	220	{"slot":"weapon","lv":33,"ATK":160,"ic":"sword:gray"}
1158	Two-Handed Sword [2] (two-handed sword · ATK 160 · two hands · needs Lv 33)	g	220	{"slot":"weapon","lv":33,"ATK":160,"ic":"sword:gray"}
1160	Broad Sword [1] (two-handed sword · ATK 140 · DEF +5 · Monsters can't weaken the weapon, ATK -25% for 5 s · two hands · needs Lv 33)	g	200	{"slot":"weapon","lv":33,"ATK":140,"ic":"sword:gray"}
1162	Broad Sword [2] (two-handed sword · ATK 140 · DEF +5 · Monsters can't weaken the weapon, ATK -25% for 5 s · two hands · needs Lv 33)	g	200	{"slot":"weapon","lv":33,"ATK":140,"ic":"sword:gray"}
1163	Claymore (two-handed sword · ATK 180 · two hands · needs Lv 33)	g	250	{"slot":"weapon","lv":33,"ATK":180,"ic":"sword:gray"}
1164	Muramasa (two-handed sword · ATK 155 · Critical +30 · attack speed +8% · 0.1% chance: gets curse oneself when attacking · two hands · needs Lv 48)	g	100	{"slot":"weapon","lv":48,"ATK":155,"Critical":30,"ic":"sword:gray"}
1168	Zweihander (two-handed sword · ATK 200 · monsters can't weaken the weapon, ATK -25% for 5 s · two hands · needs Lv 48)	g	220	{"slot":"weapon","lv":48,"ATK":200,"ic":"sword:gray"}
1201	Knife [3] (dagger · ATK 17)	g	40	{"slot":"weapon","ATK":17,"ic":"sword:gray"}
1202	Knife [4] (dagger · ATK 17)	g	40	{"slot":"weapon","ATK":17,"ic":"sword:gray"}
1204	Cutter [3] (dagger · ATK 30)	g	50	{"slot":"weapon","ATK":30,"ic":"sword:gray"}
1205	Cutter [4] (dagger · ATK 30)	g	50	{"slot":"weapon","ATK":30,"ic":"sword:gray"}
1207	Main Gauche [3] (dagger · ATK 43)	g	60	{"slot":"weapon","ATK":43,"ic":"sword:gray"}
1208	Main Gauche [4] (dagger · ATK 43)	g	60	{"slot":"weapon","ATK":43,"ic":"sword:gray"}
1210	Dirk [2] (dagger · ATK 59 · needs Lv 12)	g	50	{"slot":"weapon","lv":12,"ATK":59,"ic":"sword:gray"}
1211	Dirk [3] (dagger · ATK 59 · needs Lv 12)	g	50	{"slot":"weapon","lv":12,"ATK":59,"ic":"sword:gray"}
1213	Dagger [2] (dagger · ATK 73 · needs Lv 12)	g	60	{"slot":"weapon","lv":12,"ATK":73,"ic":"sword:gray"}
1214	Dagger [3] (dagger · ATK 73 · needs Lv 12)	g	60	{"slot":"weapon","lv":12,"ATK":73,"ic":"sword:gray"}
1216	Stiletto [2] (dagger · ATK 87 · needs Lv 12)	g	70	{"slot":"weapon","lv":12,"ATK":87,"ic":"sword:gray"}
1217	Stiletto [3] (dagger · ATK 87 · needs Lv 12)	g	70	{"slot":"weapon","lv":12,"ATK":87,"ic":"sword:gray"}
1219	Gladius [2] (dagger · ATK 105 · needs Lv 24)	g	70	{"slot":"weapon","lv":24,"ATK":105,"ic":"sword:gray"}
1222	Damascus [1] (dagger · ATK 118 · monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 24)	g	80	{"slot":"weapon","lv":24,"ATK":118,"ic":"sword:gray"}
1223	Fortune Sword (dagger · ATK 90 · LUK +5, Perfect Dodge +20 · needs Lv 24)	g	50	{"slot":"weapon","lv":24,"ATK":90,"LUK":5,"Perfect Dodge":20,"ic":"sword:gray"}
1226	Damascus [2] (dagger · ATK 118 · monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 24)	g	80	{"slot":"weapon","lv":24,"ATK":118,"ic":"sword:gray"}
1231	Bazerald (dagger · ATK 70 · MATK 105, INT +5 · attacks become Fire · needs Lv 36)	g	50	{"slot":"weapon","lv":36,"ATK":70,"MATK":105,"INT":5,"ic":"sword:gray"}
1232	Assassin Dagger (dagger · ATK 140 · max HP +20% · Max SP +15% · Attack speed +2% · Attacks become Shadow · needs Lv 36)	g	60	{"slot":"weapon","lv":36,"ATK":140,"ic":"sword:gray"}
1234	Moonlight Dagger (dagger · ATK 50 · max SP +10% · +3 SP with each physical hit · needs Lv 36)	g	70	{"slot":"weapon","lv":36,"ATK":50,"ic":"sword:gray"}
1236	Sucsamad (dagger · ATK 140 · physical damage against Earth enemies +10% · Physical damage against Wind enemies +10% · Monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 36)	g	80	{"slot":"weapon","lv":36,"ATK":140,"ic":"sword:gray"}
1237	Grimtooth (dagger · ATK 180 · Flee +10, Perfect Dodge +5 · DEF -50% · Soft DEF -50% · needs Lv 36)	g	80	{"slot":"weapon","lv":36,"ATK":180,"Flee":10,"Perfect Dodge":5,"ic":"sword:gray"}
1239	Poison Knife (dagger · ATK 64 · attacks become Poison · 30% chance: the target gets poison on physical attacks · needs Lv 65)	g	80	{"slot":"weapon","lv":65,"ATK":64,"ic":"sword:gray"}
1245	Cinquedea [1] (dagger · ATK 110 · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":110,"ic":"sword:gray"}
1250	Jur [2] (katar · ATK 125 · two hands · needs Lv 18)	g	80	{"slot":"weapon","lv":18,"ATK":125,"ic":"swords:gray"}
1251	Jur [3] (katar · ATK 125 · two hands · needs Lv 18)	g	80	{"slot":"weapon","lv":18,"ATK":125,"ic":"swords:gray"}
1252	Katar [1] (katar · ATK 148 · DEX +1 · two hands · needs Lv 33)	g	120	{"slot":"weapon","lv":33,"ATK":148,"DEX":1,"ic":"swords:gray"}
1254	Jamadhar (katar · ATK 165 · two hands · needs Lv 33)	g	150	{"slot":"weapon","lv":33,"ATK":165,"ic":"swords:gray"}
1255	Jamadhar [1] (katar · ATK 165 · two hands · needs Lv 33)	g	150	{"slot":"weapon","lv":33,"ATK":165,"ic":"swords:gray"}
1257	Katar of Quaking (katar · ATK 105 · attacks become Earth · 5% chance: the target gets blind on physical attacks · two hands · needs Lv 55)	g	120	{"slot":"weapon","lv":55,"ATK":105,"ic":"swords:gray"}
1258	Katar of Raging Blaze (katar · ATK 105 · attacks become Fire · 5% chance: the target gets silence on physical attacks · two hands · needs Lv 55)	g	120	{"slot":"weapon","lv":55,"ATK":105,"ic":"swords:gray"}
1259	Katar of Piercing Wind (katar · ATK 105 · attacks become Wind · 5% chance: the target gets sleep on physical attacks · two hands · needs Lv 55)	g	120	{"slot":"weapon","lv":55,"ATK":105,"ic":"swords:gray"}
1260	Sharpened Legbone of Ghoul (katar · ATK 150 · attacks become Undead · two hands · needs Lv 65)	g	170	{"slot":"weapon","lv":65,"ATK":150,"ic":"swords:gray"}
1261	Infiltrator (katar · ATK 140 · Flee +5, Perfect Dodge +2 · physical damage against Demi-Humans +50% · Physical damage against human players +50% · DEF +3 · two hands · needs Lv 75)	g	150	{"slot":"weapon","lv":75,"ATK":140,"Flee":5,"Perfect Dodge":2,"ic":"swords:gray"}
1262	Loki's Nail (katar · ATK 115 · 3% chance: the target gets bleeding on physical attacks · two hands · needs Lv 55)	g	120	{"slot":"weapon","lv":55,"ATK":115,"ic":"swords:gray"}
1285	Chakram [2] (katar · ATK 130 · at Katar Mastery Lv 10: Hit +10 · Meteor Assault damage +20% · two hands · needs Lv 50)	g	100	{"slot":"weapon","lv":50,"ATK":130,"ic":"swords:gray"}
1301	Axe [3] (axe · ATK 38 · needs Lv 3)	g	80	{"slot":"weapon","lv":3,"ATK":38,"ic":"axe:brown"}
1302	Axe [4] (axe · ATK 38 · needs Lv 3)	g	80	{"slot":"weapon","lv":3,"ATK":38,"ic":"axe:brown"}
1304	Orcish Axe (axe · ATK 75 · needs Lv 3)	g	150	{"slot":"weapon","lv":3,"ATK":75,"ic":"axe:brown"}
1351	Battle Axe [3] (two-handed axe · ATK 80 · two hands · needs Lv 3)	g	150	{"slot":"weapon","lv":3,"ATK":80,"ic":"axe:brown"}
1352	Battle Axe [4] (two-handed axe · ATK 80 · two hands · needs Lv 3)	g	150	{"slot":"weapon","lv":3,"ATK":80,"ic":"axe:brown"}
1354	Hammer [2] (two-handed axe · ATK 120 · two hands · needs Lv 16)	g	200	{"slot":"weapon","lv":16,"ATK":120,"ic":"axe:brown"}
1357	Buster [1] (two-handed axe · ATK 155 · two hands · needs Lv 30)	g	220	{"slot":"weapon","lv":30,"ATK":155,"ic":"axe:brown"}
1358	Buster [2] (two-handed axe · ATK 155 · two hands · needs Lv 30)	g	220	{"slot":"weapon","lv":30,"ATK":155,"ic":"axe:brown"}
1360	Two-Handed Axe [1] (two-handed axe · ATK 185 · two hands · needs Lv 30)	g	250	{"slot":"weapon","lv":30,"ATK":185,"ic":"axe:brown"}
1361	Two-Handed Axe [2] (two-handed axe · ATK 185 · two hands · needs Lv 30)	g	250	{"slot":"weapon","lv":30,"ATK":185,"ic":"axe:brown"}
1363	Bloody Axe (two-handed axe · ATK 170 · STR +10 · walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one · two hands · needs Lv 44)	g	400	{"slot":"weapon","lv":44,"ATK":170,"STR":10,"ic":"axe:brown"}
1366	Light Epsilon (two-handed axe · ATK 180 · attacks become Holy · Can use Heal Lv 3 · Physical damage against Demons +3% · two hands · needs Lv 44)	g	230	{"slot":"weapon","lv":44,"ATK":180,"ic":"axe:brown"}
1371	Doom Slayer [1] (two-handed axe · ATK 10 · attack speed -40% · SP cost of skills +100% · From 95 own STR: ATK +340 · 30% chance: the target gets stun on physical attacks · 5% chance: the enemy's DEF -15% for 5 s · two hands · needs Lv 80)	g	600	{"slot":"weapon","lv":80,"ATK":10,"ic":"axe:brown"}
1387	Giant Axe [1] (two-handed axe · ATK 330 · cart Termination damage +15% · From 95 own STR: Hit +10 · attack speed +3% · two hands · needs Lv 50)	g	400	{"slot":"weapon","lv":50,"ATK":330,"ic":"axe:brown"}
1401	Javelin [3] (spear · ATK 28 · needs Lv 4)	g	70	{"slot":"weapon","lv":4,"ATK":28,"ic":"sword:gray"}
1402	Javelin [4] (spear · ATK 28 · needs Lv 4)	g	70	{"slot":"weapon","lv":4,"ATK":28,"ic":"sword:gray"}
1404	Spear [3] (spear · ATK 44 · needs Lv 4)	g	85	{"slot":"weapon","lv":4,"ATK":44,"ic":"sword:gray"}
1405	Spear [4] (spear · ATK 44 · needs Lv 4)	g	85	{"slot":"weapon","lv":4,"ATK":44,"ic":"sword:gray"}
1407	Pike [3] (spear · ATK 60 · needs Lv 4)	g	100	{"slot":"weapon","lv":4,"ATK":60,"ic":"sword:gray"}
1408	Pike [4] (spear · ATK 60 · needs Lv 4)	g	100	{"slot":"weapon","lv":4,"ATK":60,"ic":"sword:gray"}
1410	Lance (two-handed spear · ATK 185 · two hands · needs Lv 33)	g	250	{"slot":"weapon","lv":33,"ATK":185,"ic":"sword:gray"}
1411	Lance (two-handed spear · ATK 185 · two hands · needs Lv 33)	g	250	{"slot":"weapon","lv":33,"ATK":185,"ic":"sword:gray"}
1413	Gungnir (spear · ATK 120 · Hit +30 · attacks become Wind · 25% more of the attacks always hit · needs Lv 4)	g	50	{"slot":"weapon","lv":4,"ATK":120,"Hit":30,"ic":"sword:gray"}
1421	Battle Hook [1] (spear · ATK 140 · 5% chance: the target gets stun on physical attacks · Physical damage against Demi-Humans +20% · Physical damage against human players +20% · Can use Pierce Lv 3 · needs Lv 65)	g	90	{"slot":"weapon","lv":65,"ATK":140,"ic":"sword:gray"}
1443	Crimson Spear [2] (spear · ATK 90 · ATK +refine step × itself, 225 at most · ATK +5 for every 10 Base levels above 70 · needs Lv 70)	g	90	{"slot":"weapon","lv":70,"ATK":90,"ic":"sword:gray"}
1451	Guisarme [2] (two-handed spear · ATK 84 · two hands · needs Lv 18)	g	100	{"slot":"weapon","lv":18,"ATK":84,"ic":"sword:gray"}
1452	Guisarme [3] (two-handed spear · ATK 84 · two hands · needs Lv 18)	g	100	{"slot":"weapon","lv":18,"ATK":84,"ic":"sword:gray"}
1454	Glaive [2] (two-handed spear · ATK 104 · two hands · needs Lv 18)	g	120	{"slot":"weapon","lv":18,"ATK":104,"ic":"sword:gray"}
1455	Glaive [3] (two-handed spear · ATK 104 · two hands · needs Lv 18)	g	120	{"slot":"weapon","lv":18,"ATK":104,"ic":"sword:gray"}
1457	Partizan [1] (two-handed spear · ATK 124 · two hands · needs Lv 18)	g	200	{"slot":"weapon","lv":18,"ATK":124,"ic":"sword:gray"}
1458	Partizan [2] (two-handed spear · ATK 124 · two hands · needs Lv 18)	g	200	{"slot":"weapon","lv":18,"ATK":124,"ic":"sword:gray"}
1460	Trident [2] (two-handed spear · ATK 150 · two hands · needs Lv 33)	g	120	{"slot":"weapon","lv":33,"ATK":150,"ic":"sword:gray"}
1463	Halberd [1] (two-handed spear · ATK 165 · two hands · needs Lv 33)	g	250	{"slot":"weapon","lv":33,"ATK":165,"ic":"sword:gray"}
1464	Halberd [2] (two-handed spear · ATK 165 · two hands · needs Lv 33)	g	250	{"slot":"weapon","lv":33,"ATK":165,"ic":"sword:gray"}
1466	Crescent Scythe (two-handed spear · ATK 180 · Critical +30, Hit +10 · two hands · needs Lv 48)	g	250	{"slot":"weapon","lv":48,"ATK":180,"Critical":30,"Hit":10,"ic":"sword:gray"}
1472	Soul Staff (staff · ATK 25 · MATK 200, INT +5, AGI +2 · two hands · needs Lv 73)	g	140	{"slot":"weapon","lv":73,"ATK":25,"MATK":200,"INT":5,"AGI":2,"ic":"wand:purple"}
1473	Wizardry Staff (staff · ATK 120 · MATK 200, INT +6, DEX +2 · two hands · needs Lv 90)	g	240	{"slot":"weapon","lv":90,"ATK":120,"MATK":200,"INT":6,"DEX":2,"ic":"wand:purple"}
1476	Crescent Scythe [1] (two-handed spear · ATK 180 · Critical +30, Hit +10 · two hands · needs Lv 48)	g	250	{"slot":"weapon","lv":48,"ATK":180,"Critical":30,"Hit":10,"ic":"sword:gray"}
1477	Spectral Spear (two-handed spear · ATK 170 · damage taken from Undead -10% · Damage taken from Demons -10% · Damage taken from Shadow attacks -10% · Physical damage against Shadow enemies +20% · Physical damage against Undead enemies +20% · Physical damage against Demons +20% · 10% chance: gets confusion oneself when attacking · +50 HP for each close-range physical kill · two hands · needs Lv 75)	g	200	{"slot":"weapon","lv":75,"ATK":170,"ic":"sword:gray"}
1498	Crimson Lance [2] (two-handed spear · ATK 175 · ATK +refine step × itself, 225 at most · ATK +5 for every 10 Base levels above 70 · two hands · needs Lv 70)	g	175	{"slot":"weapon","lv":70,"ATK":175,"ic":"sword:gray"}
1501	Club [3] (mace · ATK 23 · needs Lv 2)	g	70	{"slot":"weapon","lv":2,"ATK":23,"ic":"hammer:brown"}
1502	Club [4] (mace · ATK 23 · needs Lv 2)	g	70	{"slot":"weapon","lv":2,"ATK":23,"ic":"hammer:brown"}
1504	Mace [3] (mace · ATK 37 · needs Lv 2)	g	80	{"slot":"weapon","lv":2,"ATK":37,"ic":"hammer:brown"}
1505	Mace [4] (mace · ATK 37 · needs Lv 2)	g	80	{"slot":"weapon","lv":2,"ATK":37,"ic":"hammer:brown"}
1507	Smasher [2] (mace · ATK 54 · needs Lv 14)	g	100	{"slot":"weapon","lv":14,"ATK":54,"ic":"hammer:brown"}
1508	Smasher [3] (mace · ATK 54 · needs Lv 14)	g	100	{"slot":"weapon","lv":14,"ATK":54,"ic":"hammer:brown"}
1510	Flail [2] (mace · ATK 69 · needs Lv 14)	g	90	{"slot":"weapon","lv":14,"ATK":69,"ic":"hammer:brown"}
1511	Flail [3] (mace · ATK 69 · needs Lv 14)	g	90	{"slot":"weapon","lv":14,"ATK":69,"ic":"hammer:brown"}
1513	Morning Star [1] (mace · ATK 110 · needs Lv 27)	g	150	{"slot":"weapon","lv":27,"ATK":110,"ic":"hammer:brown"}
1516	Sword Mace (mace · ATK 130 · needs Lv 27)	g	120	{"slot":"weapon","lv":27,"ATK":130,"ic":"hammer:brown"}
1517	Sword Mace [1] (mace · ATK 130 · needs Lv 27)	g	120	{"slot":"weapon","lv":27,"ATK":130,"ic":"hammer:brown"}
1519	Chain [2] (mace · ATK 84 · needs Lv 14)	g	80	{"slot":"weapon","lv":14,"ATK":84,"ic":"hammer:brown"}
1520	Chain [3] (mace · ATK 84 · needs Lv 14)	g	80	{"slot":"weapon","lv":14,"ATK":84,"ic":"hammer:brown"}
1522	Stunner (mace · ATK 140 · 10% chance: the target gets stun on physical attacks · needs Lv 27)	g	200	{"slot":"weapon","lv":27,"ATK":140,"ic":"hammer:brown"}
1524	Golden Mace [1] (mace · ATK 110 · physical damage against Undead +10% · Monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 40)	g	80	{"slot":"weapon","lv":40,"ATK":110,"ic":"hammer:brown"}
1525	Long Mace (mace · ATK 135 · ranged physical damage taken -10% · needs Lv 40)	g	80	{"slot":"weapon","lv":40,"ATK":135,"ic":"hammer:brown"}
1552	Tablet [1] (book · ATK 125 · needs Lv 27)	g	80	{"slot":"weapon","lv":27,"ATK":125,"ic":"book:purple"}
1553	Book of Billows (book · ATK 90 · attacks become Water · needs Lv 27)	g	75	{"slot":"weapon","lv":27,"ATK":90,"ic":"book:purple"}
1554	Book of Mother Earth (book · ATK 90 · attacks become Earth · needs Lv 27)	g	75	{"slot":"weapon","lv":27,"ATK":90,"ic":"book:purple"}
1555	Book of the Blazing Sun (book · ATK 90 · attacks become Fire · needs Lv 27)	g	75	{"slot":"weapon","lv":27,"ATK":90,"ic":"book:purple"}
1556	Book of Gust of Wind (book · ATK 90 · attacks become Wind · needs Lv 27)	g	75	{"slot":"weapon","lv":27,"ATK":90,"ic":"book:purple"}
1557	Book of the Apocalypse (book · ATK 120 · attacks become Shadow · Physical damage against Water enemies +7% · Physical damage against Earth enemies +7% · Physical damage against Fire enemies +7% · Physical damage against Wind enemies +7% · Damage taken from Holy attacks +5% · needs Lv 40)	g	80	{"slot":"weapon","lv":40,"ATK":120,"ic":"book:purple"}
1558	Girl's Diary [1] (book · ATK 60 · physical damage against Bongun +150% · needs Lv 40)	g	30	{"slot":"weapon","lv":40,"ATK":60,"ic":"book:purple"}
1559	Legacy of Dragon (book · ATK 130 · INT +3 · ignores the DEF of Dragons · +10 SP for each close-range physical kill of Dragons · needs Lv 70)	g	70	{"slot":"weapon","lv":70,"ATK":130,"INT":3,"ic":"book:purple"}
1564	Encyclopedia [2] (book · ATK 110 · MATK 100, INT +3, DEX +2 · critical +20, +1 for every 5 points of own LUK · needs Lv 70)	g	200	{"slot":"weapon","lv":70,"ATK":110,"MATK":100,"INT":3,"DEX":2,"ic":"book:purple"}
1601	Rod [3] (staff · ATK 15 · MATK 30)	g	40	{"slot":"weapon","ATK":15,"MATK":30,"ic":"wand:purple"}
1602	Rod [4] (staff · ATK 15 · MATK 30)	g	40	{"slot":"weapon","ATK":15,"MATK":30,"ic":"wand:purple"}
1604	Wand [2] (staff · ATK 25 · MATK 45, INT +1 · needs Lv 12)	g	40	{"slot":"weapon","lv":12,"ATK":25,"MATK":45,"INT":1,"ic":"wand:purple"}
1605	Wand [3] (staff · ATK 25 · MATK 45, INT +1 · needs Lv 12)	g	40	{"slot":"weapon","lv":12,"ATK":25,"MATK":45,"INT":1,"ic":"wand:purple"}
1607	Staff [2] (staff · ATK 40 · MATK 70, INT +2 · needs Lv 12)	g	40	{"slot":"weapon","lv":12,"ATK":40,"MATK":70,"INT":2,"ic":"wand:purple"}
1608	Staff [3] (staff · ATK 40 · MATK 70, INT +2 · needs Lv 12)	g	40	{"slot":"weapon","lv":12,"ATK":40,"MATK":70,"INT":2,"ic":"wand:purple"}
1610	Arc Wand [1] (staff · ATK 60 · MATK 95, INT +3 · needs Lv 24)	g	40	{"slot":"weapon","lv":24,"ATK":60,"MATK":95,"INT":3,"ic":"wand:purple"}
1611	Arc Wand [2] (staff · ATK 60 · MATK 95, INT +3 · needs Lv 24)	g	40	{"slot":"weapon","lv":24,"ATK":60,"MATK":95,"INT":3,"ic":"wand:purple"}
1613	Mighty Staff (staff · ATK 130 · MATK 100, STR +10 · -2 SP with each physical hit · needs Lv 24)	g	70	{"slot":"weapon","lv":24,"ATK":130,"MATK":100,"STR":10,"ic":"wand:purple"}
1614	Wand of Occult (staff · ATK 75 · MATK 105, INT +3 · needs Lv 24)	g	70	{"slot":"weapon","lv":24,"ATK":75,"MATK":105,"INT":3,"ic":"wand:purple"}
1615	Evil Bone Wand (staff · ATK 40 · MATK 110, INT +4 · attacks become Undead · needs Lv 24)	g	70	{"slot":"weapon","lv":24,"ATK":40,"MATK":110,"INT":4,"ic":"wand:purple"}
1622	Hypnotist's Staff [2] (staff · ATK 70 · MATK 120, INT +1 · needs Lv 30)	g	50	{"slot":"weapon","lv":30,"ATK":70,"MATK":120,"INT":1,"ic":"wand:purple"}
1625	Healing Staff (staff · ATK 10 · MATK 105 · attacks become Holy · Healing by own skills +3% for every 2 refine steps · needs Lv 55)	g	40	{"slot":"weapon","lv":55,"ATK":10,"MATK":105,"ic":"wand:purple"}
1629	Gentleman's Staff [1] (staff · ATK 40 · MATK 125, DEX +1 · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":40,"MATK":125,"DEX":1,"ic":"wand:purple"}
1648	Staff Of Bordeaux (staff · ATK 30 · MATK 170, INT +2, DEX +1 · at Dragonology Lv 5: SP cost of skills -15% · INT +3 · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":30,"MATK":170,"INT":2,"DEX":1,"ic":"wand:purple"}
1649	Laphine Staff (staff · ATK 30 · MATK 180 · fixed cast time -1% for each refine step, only the strongest counts · needs Lv 100)	g	50	{"slot":"weapon","lv":100,"ATK":30,"MATK":180,"ic":"wand:purple"}
1680	Crimson Rod [2] (staff · ATK 60 · MATK 70, INT +4 · MATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · Monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 70)	g	60	{"slot":"weapon","lv":70,"ATK":60,"MATK":70,"INT":4,"ic":"wand:purple"}
1690	Mysterious Foxtail Staff [3] (staff · ATK 80 · MATK 180 · max SP +50, +10 for every 3 refine steps · MATK +10 for every 3 refine steps · Monsters can't weaken the weapon, ATK -25% for 5 s · needs Lv 60)	g	40	{"slot":"weapon","lv":60,"ATK":80,"MATK":180,"ic":"wand:purple"}
1691	Strange God Foxtail Staff [2] (staff · ATK 100 · MATK 240, max SP +100 · MATK +2% for every 3 refine steps · Max SP +1% for every 3 refine steps · Monsters can't weaken the weapon, ATK -25% for 5 s · From refine +7: ATK -100, +20 for each refine step up to +10 · MATK -240, +48 for each refine step up to +10 · needs Lv 100)	g	50	{"slot":"weapon","lv":100,"ATK":100,"MATK":240,"max SP":100,"ic":"wand:purple"}
1694	Foxtail Model [3] (staff · ATK 150 · max HP +100 · ranged physical damage +8% · DEX +2 for every 3 refine steps · Max SP +10 for every 3 refine steps · needs Lv 60)	g	30	{"slot":"weapon","lv":60,"ATK":150,"max HP":100,"ic":"wand:purple"}
1701	Bow [3] (bow · ATK 15 · two hands · needs Lv 4)	g	50	{"slot":"weapon","lv":4,"ATK":15,"ic":"bow:brown"}
1702	Bow [4] (bow · ATK 15 · two hands · needs Lv 4)	g	50	{"slot":"weapon","lv":4,"ATK":15,"ic":"bow:brown"}
1704	Composite Bow [3] (bow · ATK 29 · two hands · needs Lv 4)	g	60	{"slot":"weapon","lv":4,"ATK":29,"ic":"bow:brown"}
1705	Composite Bow [4] (bow · ATK 29 · two hands · needs Lv 4)	g	60	{"slot":"weapon","lv":4,"ATK":29,"ic":"bow:brown"}
1707	Great Bow [2] (bow · ATK 50 · two hands · needs Lv 18)	g	100	{"slot":"weapon","lv":18,"ATK":50,"ic":"bow:brown"}
1708	Great Bow [3] (bow · ATK 50 · two hands · needs Lv 18)	g	100	{"slot":"weapon","lv":18,"ATK":50,"ic":"bow:brown"}
1710	Crossbow [2] (bow · ATK 65 · two hands · needs Lv 18)	g	90	{"slot":"weapon","lv":18,"ATK":65,"ic":"bow:brown"}
1713	Arbalest [1] (bow · ATK 90 · DEX +2 · two hands · needs Lv 33)	g	100	{"slot":"weapon","lv":33,"ATK":90,"DEX":2,"ic":"bow:brown"}
1714	Gakkung Bow [1] (bow · ATK 100 · two hands · needs Lv 33)	g	110	{"slot":"weapon","lv":33,"ATK":100,"ic":"bow:brown"}
1715	Arbalest [2] (bow · ATK 90 · DEX +2 · two hands · needs Lv 33)	g	100	{"slot":"weapon","lv":33,"ATK":90,"DEX":2,"ic":"bow:brown"}
1718	Hunter Bow (bow · ATK 125 · two hands · needs Lv 33)	g	150	{"slot":"weapon","lv":33,"ATK":125,"ic":"bow:brown"}
1722	Ballista (bow · ATK 145 · two hands · needs Lv 77)	g	350	{"slot":"weapon","lv":77,"ATK":145,"ic":"bow:brown"}
1734	Orc Archer Bow (bow · ATK 120 · 2% chance: a kill also drops Steel Arrow · two hands · needs Lv 65)	g	160	{"slot":"weapon","lv":65,"ATK":120,"ic":"bow:brown"}
1746	Elven Bow [1] (bow · ATK 160 · DEX +2 · two hands · needs Lv 100)	g	150	{"slot":"weapon","lv":100,"ATK":160,"DEX":2,"ic":"bow:brown"}
1801	Waghnak [3] (knuckle · ATK 30)	g	40	{"slot":"weapon","ATK":30,"ic":"hand-grab:gray"}
1803	Knuckle Dusters [2] (knuckle · ATK 50 · needs Lv 12)	g	45	{"slot":"weapon","lv":12,"ATK":50,"ic":"hand-grab:gray"}
1805	Studded Knuckles [2] (knuckle · ATK 65 · needs Lv 12)	g	45	{"slot":"weapon","lv":12,"ATK":65,"ic":"hand-grab:gray"}
1807	Fist (knuckle · ATK 115 · needs Lv 24)	g	65	{"slot":"weapon","lv":24,"ATK":115,"ic":"hand-grab:gray"}
1809	Claw [1] (knuckle · ATK 86 · STR +2 · needs Lv 24)	g	50	{"slot":"weapon","lv":24,"ATK":86,"STR":2,"ic":"hand-grab:gray"}
1811	Finger [1] (knuckle · ATK 97 · needs Lv 24)	g	50	{"slot":"weapon","lv":24,"ATK":97,"ic":"hand-grab:gray"}
1901	Violin [3] (instrument · ATK 50 · needs Lv 2)	g	70	{"slot":"weapon","lv":2,"ATK":50,"ic":"music:brown"}
1903	Mandolin [2] (instrument · ATK 90 · needs Lv 14)	g	40	{"slot":"weapon","lv":14,"ATK":90,"ic":"music:brown"}
1905	Lute [2] (instrument · ATK 105 · needs Lv 14)	g	50	{"slot":"weapon","lv":14,"ATK":105,"ic":"music:brown"}
1907	Guitar (instrument · ATK 142 · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":142,"ic":"music:brown"}
1909	Harp [1] (instrument · ATK 114 · INT +2 · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":114,"INT":2,"ic":"music:brown"}
1911	Gumoongoh [1] (instrument · ATK 126 · needs Lv 27)	g	130	{"slot":"weapon","lv":27,"ATK":126,"ic":"music:brown"}
1914	Burning Passion Guitar (instrument · ATK 110 · attacks become Fire · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":110,"ic":"music:brown"}
1916	Green Acre Guitar (instrument · ATK 110 · attacks become Earth · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":110,"ic":"music:brown"}
1917	Gentle Breeze Guitar (instrument · ATK 110 · attacks become Wind · needs Lv 27)	g	90	{"slot":"weapon","lv":27,"ATK":110,"ic":"music:brown"}
1950	Rope [3] (whip · ATK 45 · needs Lv 3)	g	40	{"slot":"weapon","lv":3,"ATK":45,"ic":"wave-sine:brown"}
1952	Whip [2] (whip · ATK 80 · needs Lv 16)	g	30	{"slot":"weapon","lv":16,"ATK":80,"ic":"wave-sine:brown"}
1954	Wire Whip [2] (whip · ATK 95 · needs Lv 16)	g	100	{"slot":"weapon","lv":16,"ATK":95,"ic":"wave-sine:brown"}
1956	Rante Whip (whip · ATK 135 · needs Lv 30)	g	90	{"slot":"weapon","lv":30,"ATK":135,"ic":"wave-sine:brown"}
1958	Tail Whip [1] (whip · ATK 105 · LUK +3 · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":105,"LUK":3,"ic":"wave-sine:brown"}
1960	Whip [1] (whip · ATK 120 · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":120,"ic":"wave-sine:brown"}
1965	Red Flame Whip (whip · ATK 110 · attacks become Fire · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":110,"ic":"wave-sine:brown"}
1966	Icicle Whip (whip · ATK 110 · attacks become Water · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":110,"ic":"wave-sine:brown"}
1967	Gaia Whip (whip · ATK 110 · attacks become Earth · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":110,"ic":"wave-sine:brown"}
1968	Skipping Rope (whip · ATK 120 · Critical +20 · needs Lv 30)	g	40	{"slot":"weapon","lv":30,"ATK":120,"Critical":20,"ic":"wave-sine:brown"}
1970	Queen's Whip (whip · ATK 150 · arrow Vulcan damage +10% · Throw Arrow damage +10% · needs Lv 65)	g	110	{"slot":"weapon","lv":65,"ATK":150,"ic":"wave-sine:brown"}
1971	Electric Wire (whip · ATK 110 · attacks become Wind · needs Lv 30)	g	70	{"slot":"weapon","lv":30,"ATK":110,"ic":"wave-sine:brown"}
1973	Sea Witch's Foot [1] (whip · ATK 110 · +5 SP for each close-range physical kill · 5% chance: casts Frost Nova Lv 3 on the attacker when hit by physical attacks and skills, from afar 2.5% · 10% chance: normal attacks also cast Wide Silence Lv 2 on oneself, with a bow or gun 5% · needs Lv 70)	g	150	{"slot":"weapon","lv":70,"ATK":110,"ic":"wave-sine:brown"}
2004	Kronos (staff · ATK 30 · MATK 240 · INT +3, +1 for every 2 refine steps · Max HP +300, +, 50 for each refine step / 2, rounded down · 0.1% chance: magic attacks give for 5 s: MATK +12% · SP cost of skills +20% · two hands · needs Lv 50)	g	100	{"slot":"weapon","lv":50,"ATK":30,"MATK":240,"ic":"wand:purple"}
2005	Dea Staff [1] (staff · ATK 30 · MATK 220, INT +6, VIT +2 · attacks become Holy · MATK +1% for every 2 refine steps · 2% chance: using Heal gives for 1 s: at once: Gives 200 SP, always the same · two hands · needs Lv 50)	g	100	{"slot":"weapon","lv":50,"ATK":30,"MATK":220,"INT":6,"VIT":2,"ic":"wand:purple"}
2025	Crimson Two-Handed Staff [2] (staff · ATK 100 · MATK 150, INT +5 · MATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · two hands · needs Lv 70)	g	100	{"slot":"weapon","lv":70,"ATK":100,"MATK":150,"INT":5,"ic":"wand:purple"}
2101	Guard (shield · DEF 20)	g	30	{"slot":"shield","DEF":20}
2102	Guard [1] (shield · DEF 20)	g	30	{"slot":"shield","DEF":20}
2103	Buckler (shield · DEF 40)	g	60	{"slot":"shield","DEF":40}
2104	Buckler [1] (shield · DEF 40)	g	60	{"slot":"shield","DEF":40}
2105	Shield (shield · DEF 60)	g	130	{"slot":"shield","DEF":60}
2106	Shield [1] (shield · DEF 60)	g	130	{"slot":"shield","DEF":60}
2107	Mirror Shield (shield · DEF 45 · MDEF +5)	g	100	{"slot":"shield","DEF":45,"MDEF":5}
2108	Mirror Shield [1] (shield · DEF 45 · MDEF +5)	g	100	{"slot":"shield","DEF":45,"MDEF":5}
2109	Memory Book (shield · DEF 25 · INT +1, MDEF +2)	g	100	{"slot":"shield","DEF":25,"INT":1,"MDEF":2}
2116	Angelic Guard [1] (shield · DEF 30 · damage taken from Demons -5% · needs Lv 20)	g	40	{"slot":"shield","lv":20,"DEF":30}
2117	Arm Guard (shield · DEF 50 · needs Lv 20)	g	15	{"slot":"shield","lv":20,"DEF":50}
2139	Flame Thrower (shield · DEF 60 · needs Lv 99)	g	200	{"slot":"shield","lv":99,"DEF":60}
2146	Silver Guard [1] (shield · DEF 60 · needs Lv 22)	g	30	{"slot":"shield","lv":22,"DEF":60}
2147	Round Buckleer [1] (shield · DEF 90 · needs Lv 22)	g	60	{"slot":"shield","lv":22,"DEF":90}
2148	Rosa Shield [1] (shield · DEF 130 · needs Lv 100)	g	130	{"slot":"shield","lv":100,"DEF":130}
2171	Fox Wrist Guard [1] (shield · DEF 45 · Flee +5 · needs Lv 100)	g	20	{"slot":"shield","lv":100,"DEF":45,"Flee":5}
2201	Sunglasses (head · chance of blind -5% · middle)	g	10	{"slot":"head"}
2203	Glasses (head · middle)	g	10	{"slot":"head"}
2205	Diver Goggles (head · middle)	g	10	{"slot":"head"}
2206	Wedding Veil (head · MDEF +5 · top)	g	10	{"slot":"head","MDEF":5}
2207	Fancy Flower (head · damage taken from Plants -10% · top)	g	10	{"slot":"head"}
2208	Ribbon (head · DEF 1 · MDEF +3 · top)	g	10	{"slot":"head","DEF":1,"MDEF":3}
2209	Ribbon [1] (head · DEF 1 · MDEF +3 · top)	g	10	{"slot":"head","DEF":1,"MDEF":3}
2211	Bandana (head · DEF 2 · top)	g	10	{"slot":"head","DEF":2}
2212	Eye Patch (head · middle)	g	10	{"slot":"head"}
2213	Kitty Band (head · DEF 3 · top)	g	10	{"slot":"head","DEF":3}
2216	Biretta (head · DEF 8 · top)	g	10	{"slot":"head","DEF":8}
2217	Biretta [1] (head · DEF 8 · top)	g	10	{"slot":"head","DEF":8}
2218	Flu Mask (head · chance of silence -10% · low)	g	10	{"slot":"head"}
2220	Hat (head · DEF 2 · top)	g	20	{"slot":"head","DEF":2}
2221	Hat [1] (head · DEF 2 · top)	g	20	{"slot":"head","DEF":2}
2225	Goggles [1] (head · DEF 5 · middle and top)	g	30	{"slot":"head","DEF":5}
2226	Cap (head · DEF 7 · top)	g	40	{"slot":"head","DEF":7}
2227	Cap [1] (head · DEF 7 · top)	g	40	{"slot":"head","DEF":7}
2228	Helm (head · DEF 13 · top)	g	60	{"slot":"head","DEF":13}
2230	Gemmed Sallet (head · DEF 8 · MDEF +3 · top)	g	50	{"slot":"head","DEF":8,"MDEF":3}
2231	Gemmed Sallet [1] (head · DEF 8 · MDEF +3 · top)	g	50	{"slot":"head","DEF":8,"MDEF":3}
2232	Circlet (head · DEF 6 · MDEF +3 · top)	g	30	{"slot":"head","DEF":6,"MDEF":3}
2233	Circlet [1] (head · DEF 6 · MDEF +3 · top)	g	30	{"slot":"head","DEF":6,"MDEF":3}
2234	Tiara (head · DEF 7 · INT +2 · top · needs Lv 45)	g	40	{"slot":"head","lv":45,"DEF":7,"INT":2}
2235	Crown (head · DEF 7 · INT +2 · top · needs Lv 45)	g	40	{"slot":"head","lv":45,"DEF":7,"INT":2}
2239	Monocle (head · middle)	g	10	{"slot":"head"}
2241	Grampa Beard (head · low)	g	10	{"slot":"head"}
2242	Purple Glasses (head · DEF 2 · chance of blind -10% · middle)	g	10	{"slot":"head","DEF":2}
2243	Geek Glasses (head · DEF 1 · chance of blind -15% · middle)	g	10	{"slot":"head","DEF":1}
2244	Big Ribbon (head · DEF 3 · MDEF +3 · top)	g	20	{"slot":"head","DEF":3,"MDEF":3}
2245	Sweet Gent (head · DEF 5 · top)	g	40	{"slot":"head","DEF":5}
2246	Golden Gear (head · DEF 9 · monsters can't weaken the headgear, DEF -15% for 5 s · top · needs Lv 40)	g	90	{"slot":"head","lv":40,"DEF":9}
2247	Romantic Gent (head · DEF 5 · top)	g	40	{"slot":"head","DEF":5}
2248	Western Grace (head · DEF 5 · top)	g	40	{"slot":"head","DEF":5}
2249	Coronet (head · DEF 5 · INT +1 · top)	g	30	{"slot":"head","DEF":5,"INT":1}
2250	Cute Ribbon (head · DEF 2 · max SP +20 · top)	g	10	{"slot":"head","DEF":2,"max SP":20}
2252	Wizard Hat (head · DEF 7 · max SP +100 · top)	g	30	{"slot":"head","DEF":7,"max SP":100}
2253	Sunflower (head · DEF 1 · damage taken from Insects -10% · top)	g	10	{"slot":"head","DEF":1}
2254	Angel Wing (head · DEF 4 · MDEF +3, AGI +1, LUK +1 · damage taken from Demons -3% · top)	g	10	{"slot":"head","DEF":4,"MDEF":3,"AGI":1,"LUK":1}
2255	Evil Wing (head · DEF 6 · MDEF +2, STR +1 · damage taken from Angels -3% · top)	g	10	{"slot":"head","DEF":6,"MDEF":2,"STR":1}
2256	Majestic Goat (head · DEF 9 · STR +1 · top)	g	80	{"slot":"head","DEF":9,"STR":1}
2257	Unicorn Horn (head · DEF 4 · top)	g	10	{"slot":"head","DEF":4}
2258	Spiky Band (head · DEF 12 · top · needs Lv 50)	g	100	{"slot":"head","lv":50,"DEF":12}
2259	Mini Propeller (head · DEF 2 · top)	g	10	{"slot":"head","DEF":2}
2262	Clown Nose (head · low)	g	10	{"slot":"head"}
2263	Zorro Masque (head · middle)	g	10	{"slot":"head"}
2264	Munak Hat (head · DEF 5 · damage taken from Undead -10% · low and middle and top)	g	30	{"slot":"head","DEF":5}
2265	Gangster Mask (head · chance of silence -15% · low)	g	10	{"slot":"head"}
2266	Iron Cain (head · DEF 4 · low · needs Lv 50)	g	30	{"slot":"head","lv":50,"DEF":4}
2267	Cigarette (head · damage taken from Insects -3% · low)	g	10	{"slot":"head"}
2268	Pipe (head · damage taken from Insects -3% · low)	g	10	{"slot":"head"}
2269	Romantic Flower (head · damage taken from Plants -3% · low)	g	10	{"slot":"head"}
2270	Romantic Leaf (head · damage taken from Plants -3% · low)	g	10	{"slot":"head"}
2272	Stop Post (head · DEF 1 · top)	g	40	{"slot":"head","DEF":1}
2274	Ghost Bandana (head · AGI +2 · damage taken from Ghost attacks -10% · top)	g	10	{"slot":"head","AGI":2}
2275	Red Bandana (head · DEF 4 · top)	g	10	{"slot":"head","DEF":4}
2276	Angled Glasses (head · DEF 2 · middle)	g	10	{"slot":"head","DEF":2}
2277	Nurse Cap (head · DEF 4 · INT +1 · top)	g	10	{"slot":"head","DEF":4,"INT":1}
2279	Bomb Wick (head · DEF 2 · top)	g	10	{"slot":"head","DEF":2}
2282	Halo (head · damage taken from Holy attacks -15% · top)	g	10	{"slot":"head"}
2285	Apple of Archer (head · DEF 1 · DEX +3 · top · needs Lv 30)	g	20	{"slot":"head","lv":30,"DEF":1,"DEX":3}
2286	Elven Ears (head · middle · needs Lv 70)	g	10	{"slot":"head","lv":70}
2288	Mr. Scream (head · DEF 1 · low and middle)	g	10	{"slot":"head","DEF":1}
2289	Poo Poo Hat (head · damage taken from Demi-Humans -10% · Damage taken from human players -10% · top)	g	70	{"slot":"head"}
2291	Masquerade (head · physical damage against Demi-Humans +3% · Physical damage against human players +3% · middle)	g	10	{"slot":"head"}
2294	Stellar (head · DEF 1 · top)	g	10	{"slot":"head","DEF":1}
2296	Binoculars (head · DEF 2 · DEX +1 · middle · needs Lv 50)	g	10	{"slot":"head","lv":50,"DEF":2,"DEX":1}
2297	Goblin Mask (head · DEF 1 · low and middle)	g	10	{"slot":"head","DEF":1}
2298	Green Feeler (head · DEF 3 · top)	g	10	{"slot":"head","DEF":3}
2299	Orc Helm (head · DEF 9 · top)	g	50	{"slot":"head","DEF":9}
2301	Cotton Shirt (armor · DEF 10)	g	10	{"slot":"armor","DEF":10}
2302	Cotton Shirt [1] (armor · DEF 10)	g	10	{"slot":"armor","DEF":10}
2303	Jacket (armor · DEF 15)	g	20	{"slot":"armor","DEF":15}
2304	Jacket [1] (armor · DEF 15)	g	20	{"slot":"armor","DEF":15}
2305	Adventurer's Suit (armor · DEF 20)	g	30	{"slot":"armor","DEF":20}
2306	Adventurer's Suit [1] (armor · DEF 20)	g	30	{"slot":"armor","DEF":20}
2307	Mantle (armor · DEF 37)	g	60	{"slot":"armor","DEF":37}
2308	Mantle [1] (armor · DEF 37)	g	60	{"slot":"armor","DEF":37}
2309	Coat (armor · DEF 42)	g	120	{"slot":"armor","DEF":42}
2310	Coat [1] (armor · DEF 42)	g	120	{"slot":"armor","DEF":42}
2312	Padded Armor (armor · DEF 35)	g	280	{"slot":"armor","DEF":35}
2313	Padded Armor [1] (armor · DEF 35)	g	280	{"slot":"armor","DEF":35}
2314	Chain Mail (armor · DEF 55)	g	330	{"slot":"armor","DEF":55}
2315	Chain Mail [1] (armor · DEF 55)	g	330	{"slot":"armor","DEF":55}
2316	Full Plate (armor · DEF 70 · needs Lv 40)	g	450	{"slot":"armor","lv":40,"DEF":70}
2317	Full Plate [1] (armor · DEF 70 · needs Lv 40)	g	450	{"slot":"armor","lv":40,"DEF":70}
2318	Lord's Clothes [1] (armor · DEF 59 · MDEF +5, INT +1 · needs Lv 70)	g	250	{"slot":"armor","lv":70,"DEF":59,"MDEF":5,"INT":1}
2319	Glittering Jacket [1] (armor · DEF 58 · MDEF +5 · 3% chance: the target gets blind on physical attacks · needs Lv 60)	g	250	{"slot":"armor","lv":60,"DEF":58,"MDEF":5}
2320	Formal Suit [1] (armor · DEF 40)	g	30	{"slot":"armor","DEF":40}
2321	Silk Robe (armor · DEF 20 · MDEF +10)	g	40	{"slot":"armor","DEF":20,"MDEF":10}
2322	Silk Robe [1] (armor · DEF 20 · MDEF +10)	g	40	{"slot":"armor","DEF":20,"MDEF":10}
2323	Scapulare (armor · DEF 24)	g	40	{"slot":"armor","DEF":24}
2324	Scapulare [1] (armor · DEF 24)	g	40	{"slot":"armor","DEF":24}
2325	Saint's Robe (armor · DEF 50 · MDEF +5)	g	60	{"slot":"armor","DEF":50,"MDEF":5}
2326	Saint's Robe [1] (armor · DEF 50 · MDEF +5)	g	60	{"slot":"armor","DEF":50,"MDEF":5}
2327	Holy Robe (armor · DEF 57 · MDEF +5 · damage taken from Demons -15% · Damage taken from Shadow attacks -10% · needs Lv 60)	g	170	{"slot":"armor","lv":60,"DEF":57,"MDEF":5}
2328	Wooden Mail (armor · DEF 25)	g	100	{"slot":"armor","DEF":25}
2330	Tights (armor · DEF 27 · DEX +1 · needs Lv 45)	g	50	{"slot":"armor","lv":45,"DEF":27,"DEX":1}
2331	Tights [1] (armor · DEF 27 · DEX +1 · needs Lv 45)	g	50	{"slot":"armor","lv":45,"DEF":27,"DEX":1}
2332	Silver Robe (armor · DEF 23)	g	70	{"slot":"armor","DEF":23}
2333	Silver Robe [1] (armor · DEF 23)	g	70	{"slot":"armor","DEF":23}
2334	Mage Coat (armor · DEF 40 · MDEF +5, INT +1 · needs Lv 50)	g	60	{"slot":"armor","lv":50,"DEF":40,"MDEF":5,"INT":1}
2335	Thief Clothes (armor · DEF 40 · AGI +1)	g	10	{"slot":"armor","DEF":40,"AGI":1}
2336	Thief Clothes [1] (armor · DEF 40 · AGI +1)	g	10	{"slot":"armor","DEF":40,"AGI":1}
2337	Ninja Suit (armor · DEF 58 · AGI +1, MDEF +3 · needs Lv 50)	g	150	{"slot":"armor","lv":50,"DEF":58,"AGI":1,"MDEF":3}
2338	Wedding Dress (armor · DEF 10 · MDEF +15)	g	50	{"slot":"armor","DEF":10,"MDEF":15}
2339	Pantie (armor · DEF 22)	g	10	{"slot":"armor","DEF":22}
2355	Angelic Protection [1] (armor · DEF 25 · MDEF +20 · needs Lv 40)	g	60	{"slot":"armor","lv":40,"DEF":25,"MDEF":20}
2401	Sandals (shoes · DEF 5)	g	20	{"slot":"shoes","DEF":5}
2402	Sandals [1] (shoes · DEF 5)	g	20	{"slot":"shoes","DEF":5}
2403	Shoes (shoes · DEF 10)	g	40	{"slot":"shoes","DEF":10}
2404	Shoes [1] (shoes · DEF 10)	g	40	{"slot":"shoes","DEF":10}
2405	Boots (shoes · DEF 16)	g	60	{"slot":"shoes","DEF":16}
2406	Boots [1] (shoes · DEF 16)	g	60	{"slot":"shoes","DEF":16}
2407	Crystal Pumps (shoes · DEF 5 · MDEF +10, LUK +5)	g	10	{"slot":"shoes","DEF":5,"MDEF":10,"LUK":5}
2408	Shackles (shoes · DEF 18)	g	300	{"slot":"shoes","DEF":18}
2409	High Heels (shoes · DEF 10 · MDEF +5)	g	60	{"slot":"shoes","DEF":10,"MDEF":5}
2420	Angel's Reincarnation [1] (shoes · DEF 8 · max HP +100 · needs Lv 25)	g	30	{"slot":"shoes","lv":25,"DEF":8,"max HP":100}
2501	Hood (cloak · DEF 4)	g	20	{"slot":"cloak","DEF":4}
2502	Hood [1] (cloak · DEF 4)	g	20	{"slot":"cloak","DEF":4}
2503	Muffler (cloak · DEF 8)	g	40	{"slot":"cloak","DEF":8}
2504	Muffler [1] (cloak · DEF 8)	g	40	{"slot":"cloak","DEF":8}
2505	Manteau (cloak · DEF 13)	g	60	{"slot":"cloak","DEF":13}
2506	Manteau [1] (cloak · DEF 13)	g	60	{"slot":"cloak","DEF":13}
2507	Ancient Cape (cloak · DEF 9 · AGI +1 · needs Lv 40)	g	60	{"slot":"cloak","lv":40,"DEF":9,"AGI":1}
2508	Ragamuffin Manteau (cloak · DEF 4 · MDEF +10)	g	50	{"slot":"cloak","DEF":4,"MDEF":10}
2521	Angelic Cardigan [1] (cloak · DEF 6 · natural HP recovery +5% · needs Lv 20)	g	40	{"slot":"cloak","lv":20,"DEF":6}
2522	Undershirt (cloak · DEF 5 · MDEF +1)	g	15	{"slot":"cloak","DEF":5,"MDEF":1}
2527	Dragon Breath [1] (cloak · DEF 16 · damage taken from Dragons -15% · needs Lv 48)	g	60	{"slot":"cloak","lv":48,"DEF":16}
2601	Ring (accessory · STR +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"STR":2}
2602	Earring (accessory · INT +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"INT":2}
2603	Necklace (accessory · VIT +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"VIT":2}
2604	Glove (accessory · DEX +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"DEX":2}
2605	Brooch (accessory · AGI +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"AGI":2}
2607	Clip [1] (accessory · max SP +10)	g	10	{"slot":"accessory","max SP":10}
2608	Rosary (accessory · MDEF +5, LUK +2 · needs Lv 20)	g	10	{"slot":"accessory","lv":20,"MDEF":5,"LUK":2}
2609	Skull Ring (accessory)	g	10	{"slot":"accessory"}
2611	Silver Ring (accessory)	g	10	{"slot":"accessory"}
2612	Flower Ring (accessory)	g	10	{"slot":"accessory"}
2613	Diamond Ring (accessory)	g	10	{"slot":"accessory"}
2615	Safety Ring (accessory · MDEF +5 · needs Lv 40)	g	10	{"slot":"accessory","lv":40,"MDEF":5}
2617	Celebrant's Mitten (accessory · DEF 1 · INT +1 · needs Lv 35)	g	10	{"slot":"accessory","lv":35,"DEF":1,"INT":1}
2618	Matyr's Leash (accessory · DEF 1 · AGI +1 · needs Lv 35)	g	10	{"slot":"accessory","lv":35,"DEF":1,"AGI":1}
2619	Bow Thimble (accessory · ranged physical damage +3% · needs Lv 65)	g	10	{"slot":"accessory","lv":65}
2621	Ring [1] (accessory · STR +1 · needs Lv 90)	g	20	{"slot":"accessory","lv":90,"STR":1}
2622	Earring [1] (accessory · INT +1 · needs Lv 90)	g	20	{"slot":"accessory","lv":90,"INT":1}
2624	Glove [1] (accessory · DEX +1 · needs Lv 90)	g	20	{"slot":"accessory","lv":90,"DEX":1}
2625	Brooch [1] (accessory · AGI +1 · needs Lv 90)	g	20	{"slot":"accessory","lv":90,"AGI":1}
2626	Rosary [1] (accessory · MDEF +3, LUK +1 · needs Lv 90)	g	20	{"slot":"accessory","lv":90,"MDEF":3,"LUK":1}
2627	Belt [1] (accessory · needs Lv 25)	g	120	{"slot":"accessory","lv":25}
2628	Novice Armlet [1] (accessory)	g	20	{"slot":"accessory"}
2716	Librarian Glove [1] (accessory · max SP +20 · needs Lv 80)	g	10	{"slot":"accessory","lv":80,"max SP":20}
2717	Pocket Watch (accessory · DEF 1 · needs Lv 80)	g	20	{"slot":"accessory","lv":80,"DEF":1}
2800	Accelerator [1] (accessory · AGI +2 · needs Lv 99)	g	10	{"slot":"accessory","lv":99,"AGI":2}
2801	Hovering Booster [1] (accessory · AGI +1 · when taken off: ends hovering · needs Lv 99)	g	200	{"slot":"accessory","lv":99,"AGI":1}
2802	Suicidal Device [1] (accessory · needs Lv 99)	g	100	{"slot":"accessory","lv":99}
2803	Shape Shifter [1] (accessory · INT +3 · needs Lv 99)	g	50	{"slot":"accessory","lv":99,"INT":3}
2804	Cooling Device [1] (accessory · DEX +1 · needs Lv 99)	g	250	{"slot":"accessory","lv":99,"DEX":1}
2805	Magnetic Field Generator [1] (accessory · DEX +1 · needs Lv 99)	g	600	{"slot":"accessory","lv":99,"DEX":1}
2806	Barrier Builder [1] (accessory · DEF 3 · DEX +1 · needs Lv 99)	g	800	{"slot":"accessory","lv":99,"DEF":3,"DEX":1}
2807	Repair Kit [1] (accessory · needs Lv 99)	g	40	{"slot":"accessory","lv":99}
2808	Camouflague Generator [1] (accessory · AGI +3 · needs Lv 99)	g	100	{"slot":"accessory","lv":99,"AGI":3}
2809	High Quality Cooler [1] (accessory · DEX +1 · needs Lv 99)	g	250	{"slot":"accessory","lv":99,"DEX":1}
2810	Special Cooler [1] (accessory · DEX +1 · needs Lv 99)	g	250	{"slot":"accessory","lv":99,"DEX":1}
2894	Sura Gauntlet (accessory · DEF 1 · STR +5 · max SP +6% · Max HP -6% · From 120 own STR: ATK +30 · needs Lv 130)	g	40	{"slot":"accessory","lv":130,"DEF":1,"STR":5}
5002	Jewel Crown (head · DEF 9 · INT +2, LUK +1, MDEF +3 · top · needs Lv 60)	g	60	{"slot":"head","lv":60,"DEF":9,"INT":2,"LUK":1,"MDEF":3}
5003	Joker Jester (head · DEF 3 · LUK +2, MDEF +5 · top)	g	10	{"slot":"head","DEF":3,"LUK":2,"MDEF":5}
5005	Gas Mask (head · DEF 1 · chance of poison -30% · low and middle)	g	10	{"slot":"head","DEF":1}
5007	Grand Circlet (head · DEF 7 · STR +1, INT +1, LUK +1, MDEF +4 · top · needs Lv 55)	g	20	{"slot":"head","lv":55,"DEF":7,"STR":1,"INT":1,"LUK":1,"MDEF":4}
5008	Puppy Love (head · DEF 1 · top)	g	10	{"slot":"head","DEF":1}
5009	Safety Helmet (head · DEF 7 · MDEF +3 · monsters can't weaken the headgear, DEF -15% for 5 s · top)	g	50	{"slot":"head","DEF":7,"MDEF":3}
5010	Indian Fillet (head · DEF 5 · top)	g	10	{"slot":"head","DEF":5}
5012	Ph.D Hat (head · DEF 5 · top)	g	10	{"slot":"head","DEF":5}
5014	Fin Helm (head · DEF 5 · middle · needs Lv 65)	g	30	{"slot":"head","lv":65,"DEF":5}
5015	Egg Shell (head · DEF 6 · top)	g	20	{"slot":"head","DEF":6}
5017	Bone Helm (head · DEF 15 · damage taken from Shadow attacks +15% · top · needs Lv 70)	g	80	{"slot":"head","lv":70,"DEF":15}
5030	Panda Hat (head · DEF 6 · top · needs Lv 40)	g	80	{"slot":"head","lv":40,"DEF":6}
5035	Poring Hat (head · DEF 3 · top · needs Lv 38)	g	70	{"slot":"head","lv":38,"DEF":3}
5045	Magician Hat (head · DEF 6 · DEX +1, AGI +1, max SP +50 · top · needs Lv 50)	g	50	{"slot":"head","lv":50,"DEF":6,"DEX":1,"AGI":1,"max SP":50}
5046	Bongun Hat (head · DEF 5 · low and middle and top)	g	30	{"slot":"head","DEF":5}
5053	Sphinx Hat (head · DEF 5 · STR +2 · low and top · needs Lv 65)	g	300	{"slot":"head","lv":65,"DEF":5,"STR":2}
5085	Small Ribbons (head · DEF 2 · middle · needs Lv 45)	g	10	{"slot":"head","lv":45,"DEF":2}
5087	Poker Face (head · DEF 1 · low and middle)	g	10	{"slot":"head","DEF":1}
5088	Surprised Mask (head · DEF 1 · low and middle)	g	10	{"slot":"head","DEF":1}
5089	Annoyed Mask (head · DEF 1 · low and middle)	g	10	{"slot":"head","DEF":1}
5090	Goblin Leader Mask (head · DEF 2 · low and middle)	g	10	{"slot":"head","DEF":2}
5092	Coif (head · DEF 5 · middle and top · needs Lv 65)	g	30	{"slot":"head","lv":65,"DEF":5}
5111	Galapago Cap (head · DEF 4 · 1% chance: a kill also drops Anodyne · top · needs Lv 55)	g	50	{"slot":"head","lv":55,"DEF":4}
5113	Angry Snarl (head · low)	g	5	{"slot":"head"}
5125	Angel's Kiss [1] (head · DEF 6 · natural SP recovery +5% · top · needs Lv 50)	g	30	{"slot":"head","lv":50,"DEF":6}
5141	Marionette Doll [1] (head · DEF 1 · STR +1 · top · needs Lv 30)	g	40	{"slot":"head","lv":30,"DEF":1,"STR":1}
5160	Majestic Goat [1] (head · DEF 9 · STR +1 · top)	g	80	{"slot":"head","DEF":9,"STR":1}
5162	Bone Helm [1] (head · DEF 15 · damage taken from Shadow attacks +15% · top · needs Lv 70)	g	80	{"slot":"head","lv":70,"DEF":15}
13006	Khukri (dagger · ATK 150 · attacks become Shadow · 10% chance: the target gets curse on physical attacks · needs Lv 65)	g	60	{"slot":"weapon","lv":65,"ATK":150,"ic":"sword:gray"}
13011	Asura [3] (dagger · ATK 50 · MATK 50 · needs Lv 12)	g	60	{"slot":"weapon","lv":12,"ATK":50,"MATK":50,"ic":"sword:gray"}
13015	Hakujin [1] (dagger · ATK 120 · INT +2 · 1% chance: normal attacks also cast Heal Lv 1 on oneself, with a bow or gun 0.5% · needs Lv 42)	g	80	{"slot":"weapon","lv":42,"ATK":120,"INT":2,"ic":"sword:gray"}
13035	Sandstorm [4] (dagger · ATK 50 · needs Lv 70)	g	60	{"slot":"weapon","lv":70,"ATK":50,"ic":"sword:gray"}
13046	Krierg [3] (dagger · ATK 110 · 10% chance: Back Stab gives the target bleeding · Back Stab damage +15% · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":110,"ic":"sword:gray"}
13047	Weihna [2] (dagger · ATK 135 · 10% chance: Raid gives the target poison · 0.5% chance: close-range physical attacks and skills give for 5 s: Physical damage against everything +10% · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":135,"ic":"sword:gray"}
13102	Crimson Bolt [1] (revolver · ATK 45 · hit -10 · two hands · needs Lv 35)	g	45	{"slot":"weapon","lv":35,"ATK":45,"ic":"focus-2:gray"}
13104	Garrison [1] (revolver · ATK 70 · hit -10 · two hands · needs Lv 55)	g	50	{"slot":"weapon","lv":55,"ATK":70,"ic":"focus-2:gray"}
13120	Heaven's Feather & Hell's Fire [1] (revolver · ATK 150 · desperado damage +20% · 2% chance: the target gets burning on physical attacks · two hands · needs Lv 99)	g	80	{"slot":"weapon","lv":99,"ATK":150,"ic":"focus-2:gray"}
13122	Altair & Ares (revolver · ATK 200 · Hit +5 · attack speed +10% · Ranged physical damage +30% · two hands · needs Lv 140)	g	100	{"slot":"weapon","lv":140,"ATK":200,"Hit":5,"ic":"focus-2:gray"}
13150	Branch [3] (rifle · ATK 50 · two hands)	g	50	{"slot":"weapon","ATK":50,"ic":"focus-2:gray"}
13151	Cyclone [1] (rifle · ATK 120 · Hit +10, Critical +10 · two hands · needs Lv 24)	g	70	{"slot":"weapon","lv":24,"ATK":120,"Hit":10,"Critical":10,"ic":"focus-2:gray"}
13154	Rolling Stone [1] (shotgun · ATK 135 · normal attacks hit everything within 1 step of the target, only the highest counts · two hands · needs Lv 14)	g	90	{"slot":"weapon","lv":14,"ATK":135,"ic":"focus-2:gray"}
13155	Black Rose [1] (shotgun · ATK 180 · normal attacks hit everything within 1 step of the target, only the highest counts · two hands · needs Lv 35)	g	90	{"slot":"weapon","lv":35,"ATK":180,"ic":"focus-2:gray"}
13158	Butcher (gatling gun · ATK 75 · critical +10 against Brutes · Critical +10 against Doram players · two hands · needs Lv 68)	g	250	{"slot":"weapon","lv":68,"ATK":75,"ic":"focus-2:gray"}
13163	Long Barrel (rifle · ATK 150 · Hit +10, Critical +20 · attack speed -3% · 2% chance: normal attacks also cast Tracking Lv 5, with a bow or gun 1% · two hands · needs Lv 70)	g	100	{"slot":"weapon","lv":70,"ATK":150,"Hit":10,"Critical":20,"ic":"focus-2:gray"}
13165	Jungle Carbine (rifle · ATK 170 · Hit +10, Critical +4 · attack speed +10% · Hit -1 for every 3 points of own DEX · two hands · needs Lv 70)	g	70	{"slot":"weapon","lv":70,"ATK":170,"Hit":10,"Critical":4,"ic":"focus-2:gray"}
13168	Thunder P [1] (shotgun · ATK 80 · normal attacks hit everything within 1 step of the target, only the highest counts · Hit -5 · Attack speed +20% · two hands · needs Lv 70)	g	70	{"slot":"weapon","lv":70,"ATK":80,"ic":"focus-2:gray"}
13189	Color Scope [2] (rifle · ATK 240 · Critical +30, Hit +20 · two hands · needs Lv 105)	g	120	{"slot":"weapon","lv":105,"ATK":240,"Critical":30,"Hit":20,"ic":"focus-2:gray"}
13192	Death Fire [1] (shotgun · ATK 400 · normal attacks hit everything within 1 step of the target, only the highest counts · Reach +5 · Hit -50 · Attack speed -10% · two hands · needs Lv 108)	g	200	{"slot":"weapon","lv":108,"ATK":400,"ic":"focus-2:gray"}
13193	Rolling Thunder [1] (shotgun · ATK 280 · normal attacks hit everything within 1 step of the target, only the highest counts · Hit -10 · Attack speed -10% · 3% chance: normal attacks also cast Thunderstorm Lv 5, with a bow or gun 1.5% · two hands · needs Lv 120)	g	180	{"slot":"weapon","lv":120,"ATK":280,"ic":"focus-2:gray"}
13194	Peace Breaker (shotgun · ATK 250 · normal attacks hit everything within 1 step of the target, only the highest counts · Hit -25 · Attack speed +25% · two hands · needs Lv 140)	g	140	{"slot":"weapon","lv":140,"ATK":250,"ic":"focus-2:gray"}
13195	RAG203 (rifle · ATK 260 · Critical +15, Hit +10 · 3% chance: normal attacks also cast Decrease AGI Lv 1, with a bow or gun 1.5% · two hands · needs Lv 140)	g	130	{"slot":"weapon","lv":140,"ATK":260,"Critical":15,"Hit":10,"ic":"focus-2:gray"}
13197	Mini Mei [2] (gatling gun · ATK 220 · Critical +5 · hit -5 · two hands · needs Lv 106)	g	50	{"slot":"weapon","lv":106,"ATK":220,"Critical":5,"ic":"focus-2:gray"}
13198	Tempest (gatling gun · ATK 250 · Critical +10 · hit -25 · Ranged physical damage +20% · two hands · needs Lv 140)	g	250	{"slot":"weapon","lv":140,"ATK":250,"Critical":10,"ic":"focus-2:gray"}
13454	Crimson Saber [2] (sword · ATK 85 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · needs Lv 70)	g	85	{"slot":"weapon","lv":70,"ATK":85,"ic":"sword:gray"}
15012	Puente Robe [1] (armor · DEF 42 · fixed cast time -3%, only the strongest counts · Healing by own skills +5% · needs Lv 22)	g	40	{"slot":"armor","lv":22,"DEF":42}
15013	Claire Suits [1] (armor · DEF 58 · needs Lv 22)	g	280	{"slot":"armor","lv":22,"DEF":58}
15014	Ebon Armor [1] (armor · DEF 93 · needs Lv 100)	g	450	{"slot":"armor","lv":100,"DEF":93}
15029	Robe Of Affection (armor · DEF 22 · MDEF +10, INT +1 · armor becomes Holy · SP cost of Clementia -50 · needs Lv 100)	g	30	{"slot":"armor","lv":100,"DEF":22,"MDEF":10,"INT":1}
15030	Robe Of Judgement (armor · DEF 22 · MDEF +10, STR +1, INT +1 · armor becomes Shadow · Damage taken from everything +10% · Damage taken from Undead -20% · Damage taken from Demons -20% · needs Lv 100)	g	30	{"slot":"armor","lv":100,"DEF":22,"MDEF":10,"STR":1,"INT":1}
15036	Ur's Plate (armor · DEF 110 · MDEF +10 · max HP +1% for each refine step · Damage taken from Demi-Humans -5% · Damage taken from human players -5% · Damage taken from Formless -5% · needs Lv 100)	g	300	{"slot":"armor","lv":100,"DEF":110,"MDEF":10}
15037	Peuz's Plate (armor · DEF 110 · MDEF +10, ATK +20, Flee +17 · needs Lv 100)	g	300	{"slot":"armor","lv":100,"DEF":110,"MDEF":10,"ATK +":20,"Flee":17}
15042	White Wing Suits [1] (armor · DEF 45 · ranged physical damage +2% for each refine step · Flee +1 for each refine step · needs Lv 100)	g	10	{"slot":"armor","lv":100,"DEF":45}
15053	Special Ninja Suit (armor · DEF 70 · AGI +1, +1 for every 3 refine steps · needs Lv 100)	g	120	{"slot":"armor","lv":100,"DEF":70}
16000	Erde [2] (mace · ATK 130 · max SP +50 · acid Terror damage +20% · Demonstration damage +20% · Healing by own skills +10% · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":130,"max SP":50,"ic":"hammer:brown"}
16001	Red Square Bag [2] (mace · ATK 130 · max HP +200 · acid Terror damage +20% · Demonstration damage +20% · 0.5% chance: a kill also drops Red Potion · 0.2% chance: a kill also drops Orange Potion · 0.2% chance: a kill also drops Yellow Potion · 0.2% chance: a kill also drops White Potion · 0.1% chance: a kill also drops Blue Potion · From 95 own STR: 5% chance: the target gets stun on physical attacks · needs Lv 50)	g	50	{"slot":"weapon","lv":50,"ATK":130,"max HP":200,"ic":"hammer:brown"}
16003	Carga Mace [2] (mace · ATK 175 · needs Lv 100)	g	150	{"slot":"weapon","lv":100,"ATK":175,"ic":"hammer:brown"}
16040	Crimson Mace [2] (mace · ATK 80 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · needs Lv 70)	g	80	{"slot":"weapon","lv":70,"ATK":80,"ic":"hammer:brown"}
18130	Crimson Bow [2] (bow · ATK 120 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · two hands · needs Lv 70)	g	120	{"slot":"weapon","lv":70,"ATK":120,"ic":"bow:brown"}
21015	Crimson Two-Handed Sword [2] (two-handed sword · ATK 170 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · MATK +225, -225 more below refine +16, +refine step × itself below refine +16 · two hands · needs Lv 70)	g	170	{"slot":"weapon","lv":70,"ATK":170,"ic":"sword:gray"}
24099	Unfreezing Shadow Weapon (shadow weapon · ATK +1 for each refine step · MATK +1 for each refine step · DEF +1 · Chance of freezing solid -1% for each refine step)	g	0	{"slot":"shadow weapon"}
24100	Unfreezing Shadow Earring (shadow earring · max HP +10 for each refine step · DEF +1 · Chance of freezing solid -1% for each refine step)	g	0	{"slot":"shadow earring"}
24101	Unfreezing Shadow Pendant (shadow pendant · max HP +10 for each refine step · DEF +1 · Chance of freezing solid -1% for each refine step)	g	0	{"slot":"shadow pendant"}
24102	Vitality Shadow Earring (shadow earring · max HP +10 for each refine step · DEF +1 · Chance of bleeding -0.01% for each refine step)	g	0	{"slot":"shadow earring"}
24103	Vitality Shadow Pendant (shadow pendant · max HP +10 for each refine step · DEF +1 · Chance of bleeding -0.01% for each refine step)	g	0	{"slot":"shadow pendant"}
24216	Attack Shadow Armor (shadow armor · max HP +10 for each refine step · Chance 1%, +0.2% for each refine step: normal attacks give for 3 s: ATK +5 for each refine step)	g	0	{"slot":"shadow armor"}
24217	Blitz Shadow Earring (shadow earring · max HP +10 for each refine step · Hit +5, +1 for every 2 refine steps · From refine +7: attack speed +1)	g	0	{"slot":"shadow earring"}
24218	Blitz Shadow Pendant (shadow pendant · max HP +10 for each refine step · ATK +5, +1 for every 2 refine steps · From refine +7: attack speed +1)	g	0	{"slot":"shadow pendant"}
24219	Cold Bolt Shadow Armor (shadow armor · max HP +10 for each refine step · From refine +2: chance 10%, +0.2% for each refine step: close-range physical attacks and skills give for 0.1 s: Normal attacks also cast Cold Bolt Lv 1 for every 2 refine steps, with a bow or gun 50%)	g	0	{"slot":"shadow armor"}
24220	Fire Bolt Shadow Armor (shadow armor · max HP +10 for each refine step · From refine +2: chance 10%, +0.2% for each refine step: close-range physical attacks and skills give for 0.1 s: Normal attacks also cast Fire Bolt Lv 1 for every 2 refine steps, with a bow or gun 50%)	g	0	{"slot":"shadow armor"}
24221	Lightning Bolt Shadow Armor (shadow armor · max HP +10 for each refine step · From refine +2: chance 10%, +0.2% for each refine step: close-range physical attacks and skills give for 0.1 s: Normal attacks also cast Lightning Bolt Lv 1 for every 2 refine steps, with a bow or gun 50%)	g	0	{"slot":"shadow armor"}
24222	Earth Spike Shadow Armor (shadow armor · max HP +10 for each refine step · From refine +2: chance 10%, +0.2% for each refine step: close-range physical attacks and skills give for 0.1 s: Normal attacks also cast Earth Spike Lv 1 for every 2 refine steps, with a bow or gun 50%)	g	0	{"slot":"shadow armor"}
24224	Force Shadow Weapon (shadow weapon · ATK +1 for each refine step · MATK +1 for each refine step · Physical damage against everything +1%, in all +2% from refine +7, in all +3% from refine +9 · needs Lv 70)	g	0	{"slot":"shadow weapon","lv":70}
24225	Force Shadow Earring (shadow earring · max HP +10 for each refine step · ATK +5, +1 for each refine step · From refine +7: max HP +1% · From refine +9: physical damage against everything +1% · needs Lv 70)	g	0	{"slot":"shadow earring","lv":70}
24226	Force Shadow Pendant (shadow pendant · max HP +10 for each refine step · ATK +5, +1 for each refine step · From refine +7: max SP +1% · From refine +9: physical damage against everything +1% · needs Lv 70)	g	0	{"slot":"shadow pendant","lv":70}
24228	Soul Shadow Weapon (shadow weapon · ATK +1 for each refine step · MATK +1 for each refine step · MATK +1%, in all +2% from refine +7, in all +3% from refine +9 · needs Lv 70)	g	0	{"slot":"shadow weapon","lv":70}
24229	Soul Shadow Earring (shadow earring · max HP +10 for each refine step · MATK +5, +1 for each refine step · From refine +7: max HP +1% · From refine +9: MATK +1% · needs Lv 70)	g	0	{"slot":"shadow earring","lv":70}
24230	Soul Shadow Pendant (shadow pendant · max HP +10 for each refine step · MATK +5, +1 for each refine step · From refine +7: max SP +1% · From refine +9: MATK +1% · needs Lv 70)	g	0	{"slot":"shadow pendant","lv":70}
24269	Knight Shadow Armor (shadow armor · max HP +10 for each refine step · SP cost of Bowling Bash -20%, -3% for each refine step)	g	0	{"slot":"shadow armor"}
24270	Crusader Shadow Armor (shadow armor · max HP +10 for each refine step · Grand Cross damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24271	Blacksmith Shadow Armor (shadow armor · max HP +10 for each refine step · Always: using Weapon Perfection gives for 50 s: Physical damage against enemies of every size +5%, -6% more from refine +7, +1% for each refine step from refine +7 · Magic damage against enemies of every size +5%, -6% more from refine +7, +1% for each refine step from refine +7)	g	0	{"slot":"shadow armor"}
24272	Alchemist Shadow Armor (shadow armor · max HP +10 for each refine step · ATK +1 for each level of Learning Potion, +, 1 for each refine step above +6 ×, 1 for each level of Learning Potion)	g	0	{"slot":"shadow armor"}
24273	Priest Shadow Armor (shadow armor · max HP +10 for each refine step · Magnus Exorcismus damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24274	Monk Shadow Armor (shadow armor · max HP +10 for each refine step · Finger Offensive damage +20%, +5% for each refine step · Investigate damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24275	Assassin Shadow Armor (shadow armor · max HP +10 for each refine step · SP cost of Sonic Blow -20%, -3% for each refine step)	g	0	{"slot":"shadow armor"}
24276	Rogue Shadow Armor (shadow armor · max HP +10 for each refine step · Raid damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24277	Wizard Shadow Armor (shadow armor · max HP +10 for each refine step · Jupitel Thunder damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24278	Sage Shadow Armor (shadow armor · max HP +10 for each refine step · Always: using Auto Spell gives for 50 s: From refine +9: attack speed +2 · Below refine +9, from refine +7: attack speed +1 · Attack speed +1% for each refine step)	g	0	{"slot":"shadow armor"}
24279	Hunter Shadow Armor (shadow armor · max HP +10 for each refine step · Claymore Trap damage +20%, +5% for each refine step · Land Mine damage +20%, +5% for each refine step)	g	0	{"slot":"shadow armor"}
24280	Bard Shadow Armor (shadow armor · max HP +10 for each refine step · Always: using Dissonance gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Poem of Bragi gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Assassin Cross of Sunset gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Apple of Idun gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Whistle gives for 30 s: +5, +1 for each refine step SP every 5 s)	g	0	{"slot":"shadow armor"}
24281	Dancer Shadow Armor (shadow armor · max HP +10 for each refine step · Always: using Fortune's Kiss gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Service For You gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Please Don't Forget Me gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Humming gives for 30 s: +5, +1 for each refine step SP every 5 s · Always: using Ugly Dance gives for 30 s: +5, +1 for each refine step SP every 5 s)	g	0	{"slot":"shadow armor"}
24314	Ninja Shadow Shield (shadow shield · max HP +10 for each refine step · Attack speed +1 · ATK +3 for each level of Throwing Mastery · Always: using Ninja Aura gives for 50 s: Attack speed +1 · Ignores 10% from refine +7, in all 20% from refine +9, +4% for each refine step of the DEF of normal monsters · Ignores 10% from refine +7, in all 20% from refine +9, +4% for each refine step of the MDEF of normal monsters)	g	0	{"slot":"shadow shield"}
24315	Taekwon Shadow Shield (shadow shield · max HP +10 for each refine step · Ignores 3% for each level of Peaceful Break, +3% for each refine step of the DEF of normal monsters · Ignores 3% for each level of Happy Break, +3% for each refine step of the MDEF of normal monsters · ATK +3%, in all +5% from refine +7, in all +8% from refine +9 · MATK +3%, in all +5% from refine +7, in all +8% from refine +9)	g	0	{"slot":"shadow shield"}
24316	Doram Physical Shadow Shield (shadow shield · max HP +10 for each refine step · ATK +3% · Always: using Arclouse Dash gives for 50 s: Attack speed +1 · Cooldown of Lunatic Carrot Beat -0.2 s for each refine step · From refine +7: Lunatic Carrot Beat damage +5% · From refine +9: Lunatic Carrot Beat damage +5%)	g	0	{"slot":"shadow shield"}
24317	Doram Magical Shadow Shield (shadow shield · max HP +10 for each refine step · MATK +3% · Always: using Bunch of Shrimp gives for 30 s: +5 SP every 5 s · Cooldown of Catnip Meteor -0.1 s for each refine step · From refine +7: Catnip Meteor damage +5% · From refine +9: Catnip Meteor damage +5%)	g	0	{"slot":"shadow shield"}
24318	Super Novice Shadow Shield (shadow shield · max HP +1000, max SP +200 · max HP +10 for each refine step · Attack speed +2% for each level of Double Attack, +1% for each refine step · Variable cast time -2% for each level of Owl's Eye, -1% for each refine step · From refine +7: ATK +2% · MATK +2% · From refine +9: ATK +3% · MATK +3%)	g	0	{"slot":"shadow shield","max HP":1000,"max SP":200}
24319	Gunslinger Shadow Shield (shadow shield · max HP +10 for each refine step · Critical damage +5% · Critical +2 for each level of Single Action, +1 for each refine step · From refine +7: critical damage +2% · From refine +9: critical damage +3%)	g	0	{"slot":"shadow shield"}
28007	Crimson Katar [2] (katar · ATK 130 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · two hands · needs Lv 70)	g	130	{"slot":"weapon","lv":70,"ATK":130,"ic":"swords:gray"}
28200	End Of The Horizon [1] (grenade launcher · ATK 410 · 5% chance: the target gets stun on ranged physical attacks · 5% chance: the target gets blind on ranged physical attacks · two hands · needs Lv 110)	g	240	{"slot":"weapon","lv":110,"ATK":410,"ic":"focus-2:gray"}
28201	Southern Cross (grenade launcher · ATK 480 · 3% chance: the target gets curse on physical attacks · 10% chance: normal attacks also cast Cross Slash Lv 1, with a bow or gun 5% · two hands · needs Lv 141)	g	200	{"slot":"weapon","lv":141,"ATK":480,"ic":"focus-2:gray"}
28380	Fresh Grass Necklace [1] (accessory · Perfect Dodge +5 · cooldown of Scar of Tarou -5 s · needs Lv 100)	g	10	{"slot":"accessory","lv":100,"Perfect Dodge":5}
28604	Crimson Bible [2] (book · ATK 45 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · MATK +225, -225 more below refine +16, +refine step × itself below refine +16 · needs Lv 70)	g	45	{"slot":"weapon","lv":70,"ATK":45,"ic":"book:purple"}
28705	Crimson Dagger [2] (dagger · ATK 55 · ATK +5 for every 10 Base levels above 70, +refine step × itself, 225 at most · MATK +225, -225 more below refine +16, +refine step × itself below refine +16 · needs Lv 70)	g	55	{"slot":"weapon","lv":70,"ATK":55,"ic":"sword:gray"}
670	Bag of Gold Coins	l	40		Bag of Gold Coins (only to sell)
672	Bag of Bronze Coins	l	40		Bag of Bronze Coins (only to sell)
674	Mithril Coin	l	4		Mithril Coin (only to sell)
676	Bag of Silver Coins	l	40		Bag of Silver Coins (only to sell)
677	Platinum Coin	l	4		Platinum Coin (only to sell)
701	Ora Ora	l	20		Ora Ora (only to sell)
702	Animal Gore	m	10		Animal Gore (material for Monster Juice and Blood Flavored Soda)
703	Hinalle	l	1		Hinalle (only to sell)
704	Aloe	m	1		Aloe (material for Lucky Soup and Aloevera)
705	Clover	m	1		Clover (material for Lucky Soup)
706	Four Leaf Clover	m	1		Four Leaf Clover (material for Cooked Nine Tail's Tails)
707	Singing Plant	m	1		Singing Plant (material for Singing Flower and Dragon Breath Cocktail)
708	Ment	m	1		Ment (material for Soul Haunted Bread and Anodyne)
709	Izidor	m	1		Izidor (material for Cooked Nine Tail's Tails, Oblivion Curse and Venom Bleed)
710	Illusion Flower	m	1		Illusion Flower (material for Hwergelmir's Tonic)
711	Shoot	m	1		Shoot (material for Special Meat Stew)
712	Flower	l	1		Flower (no shop buys it)
713	Empty Bottle	m	2		Empty Bottle (material for arrows, Holy Water and 16 more)
714	Emperium	m	100		Emperium (material for arrows)
715	Yellow Gemstone	m	0.1		Yellow Gemstone (material for arrows, Yellow Gemstone Pouch and Earthproof Potion · used by Land Protector and Dispell)
716	Red Gemstone	m	0.1		Red Gemstone (material for arrows, Red Gemstone Pouch and 2 more · used by Stone Curse and Venom Dust)
717	Blue Gemstone	m	0.1		Blue Gemstone (material for arrows, Blue Gemstone Pouch and 3 more · used by Safety Wall and Warp Portal)
718	Garnet	m	10		Garnet (material for Tsurugi)
719	Amethyst	m	10		Amethyst (material for Etel Amethyst and Two-Handed Axe)
720	Aquamarine	m	10		Aquamarine (material for Etel Aquamarine and Trident)
721	Emerald	l	10		Emerald (only to sell)
722	Pearl	m	10		Pearl (material for Waghnak)
723	Ruby	m	10		Ruby (material for Fist and Lance)
724	Cursed Ruby	m	10		Cursed Ruby (material for arrows and Flamberge)
725	Sardonyx	l	10		Sardonyx (only to sell)
726	Sapphire	m	10		Sapphire (material for Gladius)
727	Opal	m	10		Opal (material for Saber and Finger)
728	Topaz	m	10		Topaz (material for Etel Topaz, Haedonggum and Claw)
729	Zircon	m	10		Zircon (material for Damascus)
730	1carat Diamond	m	10		1carat Diamond (material for Morning Star)
731	2carat Diamond	l	10		2carat Diamond (only to sell)
732	3carat Diamond	l	10		3carat Diamond (only to sell)
733	Cracked Diamond	m	10		Cracked Diamond (material for arrows and Claymore)
734	Red Frame	l	20		Red Frame (only to sell)
735	Chung Jah	l	50		Chung Jah (only to sell)
736	China	m	30		China (material for Chocolate Mousse Cake)
737	Black Ladle	l	5		Black Ladle (only to sell)
738	Pencil Case	l	10		Pencil Case (only to sell)
739	Rouge	l	1		Rouge (only to sell)
740	Puppet	l	10		Puppet (only to sell)
741	Poring Doll	l	10		Poring Doll (only to sell)
742	Chonchon Doll	l	10		Chonchon Doll (only to sell)
743	Spore Doll	l	10		Spore Doll (only to sell)
744	Bouquet	l	5		Bouquet (only to sell)
745	Wedding Bouquet	l	5		Wedding Bouquet (only to sell)
746	Glass Bead	l	5		Glass Bead (only to sell)
747	Crystal Mirror	l	5		Crystal Mirror (only to sell)
748	Witherless Rose	l	1		Witherless Rose (only to sell)
749	Frozen Rose	l	1		Frozen Rose (only to sell)
750	Baphomet Doll	l	10		Baphomet Doll (only to sell)
751	Osiris Doll	l	10		Osiris Doll (only to sell)
752	Rocker Doll	l	10		Rocker Doll (only to sell)
753	Yoyo Doll	l	10		Yoyo Doll (only to sell)
754	Raccoon Doll	l	10		Raccoon Doll (only to sell)
756	Rough Oridecon	m	20		Rough Oridecon (material for arrows and Oridecon)
757	Rough Elunium	m	20		Rough Elunium (material for arrows and Elunium)
901	Daenggie	l	1		Daenggie (only to sell)
902	Tree Root	m	1		Tree Root (material for arrows)
903	Reptile Tongue	m	1		Reptile Tongue (material for Lucky Soup)
904	Scorpion Tail	m	1		Scorpion Tail (material for arrows, Orc Trophy and 2 more)
905	Stem	m	1		Stem (material for Alcohol · used by Plant Cultivation)
906	Pointed Scale	l	1		Pointed Scale (only to sell)
907	Resin	l	1		Resin (only to sell)
908	Spawn	m	1		Spawn (material for Frog Egg Squid Ink Soup)
909	Jellopy	m	1		Jellopy (material for arrows and Knife)
910	Garlet	m	1		Garlet (material for arrows)
911	Scell	m	1		Scell (material for arrows and Blue Potion)
912	Zargon	m	1		Zargon (material for arrows)
913	Tooth of Bat	m	1		Tooth of Bat (material for arrows and Blade)
914	Fluff	l	1		Fluff (only to sell)
915	Chrysalis	l	1		Chrysalis (only to sell)
916	Feather of Birds	l	1		Feather of Birds (only to sell)
917	Talon	l	1		Talon (only to sell)
918	Sticky Webfoot	m	1		Sticky Webfoot (material for Seasoned Sticky Webfoot)
919	Animal Skin	l	1		Animal Skin (only to sell)
920	Wolf Claw	m	1		Wolf Claw (material for arrows and Ring Pommel Saber)
921	Mushroom Spore	m	1		Mushroom Spore (material for Red Mushroom Wine, Awfully Bitter Bracer and Bomb Mushroom Spore · used by Plant Cultivation)
922	Orc's Fang	m	1		Orc's Fang (material for arrows and Buster)
923	Evil Horn	m	1		Evil Horn (material for arrows and Lance)
924	Powder of Butterfly	l	1		Powder of Butterfly (only to sell)
925	Bill of Birds	l	1		Bill of Birds (only to sell)
926	Snake Scale	l	1		Snake Scale (only to sell)
928	Insect Feeler	l	1		Insect Feeler (only to sell)
929	Immortal Heart	m	1		Immortal Heart (material for Immortal Stew and Acid Bottle)
930	Rotten Bandage	l	1		Rotten Bandage (only to sell)
931	Orcish Voucher	l	1		Orcish Voucher (only to sell)
932	Skel-Bone	l	1		Skel-Bone (only to sell)
934	Memento	m	1		Memento (material for Immortal Stew)
935	Shell	l	1		Shell (only to sell)
936	Scale Shell	m	1		Scale Shell (material for Assorted Shish Kebob)
937	Venom Canine	m	1		Venom Canine (material for arrows and Poison Bottle)
938	Sticky Mucus	l	1		Sticky Mucus (only to sell)
939	Bee Sting	m	1		Bee Sting (material for arrows and Poison Bottle)
940	Grasshopper's Leg	m	1		Grasshopper's Leg (material for Fried Grasshopper Legs)
941	Nose Ring	l	1		Nose Ring (only to sell)
942	Yoyo Tail	m	1		Yoyo Tail (material for Fried Monkey Tails)
943	Solid Shell	l	1		Solid Shell (only to sell)
944	Horseshoe	l	1		Horseshoe (only to sell)
945	Raccoon Leaf	m	1		Raccoon Leaf (material for Steamed Ancient Lips)
946	Snail's Shell	l	1		Snail's Shell (only to sell)
947	Horn	m	1		Horn (material for arrows)
948	Bear's Footskin	m	1		Bear's Footskin (material for Bearfoot Special)
949	Feather	l	1		Feather (only to sell)
950	Heart of Mermaid	m	1		Heart of Mermaid (material for Immortal Stew, Glistening Coat and 2 more)
951	Fin	m	1		Fin (material for Assorted Seafood)
952	Cactus Needle	m	1		Cactus Needle (material for arrows, Slim Red Potion and Poison Bottle)
953	Stone Heart	l	1		Stone Heart (only to sell)
954	Shining Scale	m	1		Shining Scale (material for Shiny Marinade Beef)
955	Worm Peeling	l	1		Worm Peeling (only to sell)
956	Gill	m	1		Gill (material for arrows, Assorted Seafood and Assorted Shish Kebob)
957	Decayed Nail	m	1		Decayed Nail (material for arrows, Slayer and Disheart)
958	Horrendous Mouth	m	1		Horrendous Mouth (material for arrows, Book of the Devil and Katana)
959	Stinky Scale	m	1		Stinky Scale (material for arrows)
960	Nipper	m	1		Nipper (material for Steamed Crab Nippers)
961	Conch	m	1		Conch (material for Clam Soup)
962	Tentacle	m	1		Tentacle (material for Tentacle Cheese Gratin and Seasoned Jellyfish)
963	Sharp Scale	m	1		Sharp Scale (material for Sword Mace)
964	Crab Shell	l	1		Crab Shell (only to sell)
965	Clam Shell	l	1		Clam Shell (only to sell)
966	Clam Flesh	m	1		Clam Flesh (material for Assorted Seafood, Clam Soup and Assorted Shish Kebob)
967	Turtle Shell	l	1		Turtle Shell (only to sell)
968	Heroic Emblem	m	1		Heroic Emblem (material for arrows and Stunner)
969	Gold	m	20		Gold (material for arrows, Lux Anima Runestone and Golden X)
970	Alcohol	m	3		Alcohol (material for Morocc Fruit Wine, Mastela Fruit Wine and 10 more · used by Illusion Doping)
971	Detrimindexta	l	3		Detrimindexta (only to sell)
972	Karvodailnirol	m	3		Karvodailnirol (material for Poison Bottle)
973	Counteragent	l	7		Counteragent (only to sell)
974	Mixture	l	7		Mixture (only to sell)
975	Scarlet Dyestuffs	l	15		Scarlet Dyestuffs (only to sell)
976	Lemon Dyestuffs	l	15		Lemon Dyestuffs (only to sell)
978	Cobaltblue Dyestuffs	l	15		Cobaltblue Dyestuffs (only to sell)
979	Darkgreen Dyestuffs	l	15		Darkgreen Dyestuffs (only to sell)
980	Orange Dyestuffs	l	15		Orange Dyestuffs (only to sell)
981	Violet Dyestuffs	l	15		Violet Dyestuffs (only to sell)
982	White Dyestuffs	l	15		White Dyestuffs (only to sell)
983	Black Dyestuffs	l	15		Black Dyestuffs (only to sell)
984	Oridecon	m	20		Oridecon (material for arrows, Bradium and 18 more · for refining)
985	Elunium	m	20		Elunium (material for arrows, Carnium and Etherium · for refining)
986	Anvil	l	50		Anvil (only to sell)
987	Oridecon Anvil	l	70		Oridecon Anvil (only to sell)
988	Golden Anvil	l	90		Golden Anvil (only to sell)
989	Emperium Anvil	l	100		Emperium Anvil (only to sell)
990	Red Blood	m	5		Red Blood (material for arrows, Flame Heart and Fire Elemental Converter · used by Summon Agni)
991	Crystal Blue	m	5		Crystal Blue (material for arrows, Mystic Frozen and Water Elemental Converter · used by Summon Aqua)
992	Wind of Verdure	m	5		Wind of Verdure (material for arrows, Rough Wind and Wind Elemental Converter · used by Summon Ventus)
993	Green Live	m	5		Green Live (material for arrows, Great Nature and Earth Elemental Converter · used by Summon Tera)
994	Flame Heart	m	30		Flame Heart (material for arrows · used by Summon Agni)
995	Mystic Frozen	m	30		Mystic Frozen (material for arrows · used by Summon Aqua)
996	Rough Wind	m	30		Rough Wind (material for arrows · used by Summon Ventus)
997	Great Nature	m	30		Great Nature (material for arrows · used by Summon Tera)
998	Iron	m	5		Iron (material for arrows, Sword and 15 more · used by FAW - Silver Sniper and FAW - Magic Decoy)
999	Steel	m	10		Steel (material for arrows, Rapier and 31 more · used by FAW - Silver Sniper)
1000	Star Crumb	m	10		Star Crumb (material for arrows)
1001	Star Dust	m	1		Star Dust (material for arrows and Star Crumb)
1002	Iron Ore	m	15		Iron Ore (material for arrows and Iron)
1003	Coal	m	5		Coal (material for arrows, Whole Roast and 2 more)
1004	Chivalry Emblem	m	10		Chivalry Emblem (material for Orc Trophy)
1005	Hammer of Blacksmith	l	80		Hammer of Blacksmith (only to sell)
1006	Old Magicbook	m	3		Old Magicbook (material for Book of the Devil)
1007	Necklace of Wisdom	l	4		Necklace of Wisdom (only to sell)
1008	Necklace of Oblivion	l	10		Necklace of Oblivion (only to sell)
1009	Hand of God	l	2		Hand of God (only to sell)
1010	Phracon	m	20		Phracon (material for arrows · for refining)
1011	Emveretarcon	m	20		Emveretarcon (material for arrows · for refining)
1012	Frill	m	1		Frill (material for Fireproof Potion)
1013	Rainbow Shell	l	1		Rainbow Shell (only to sell)
1014	Ant Jaw	l	1		Ant Jaw (only to sell)
1015	Tongue	m	1		Tongue (material for Lucky Soup and Steamed Tongue)
1016	Rat Tail	l	1		Rat Tail (only to sell)
1017	Mole Whiskers	m	1		Mole Whiskers (material for Slim Yellow Potion)
1018	Mole Claw	m	1		Mole Claw (material for arrows)
1019	Trunk	m	1		Trunk (material for arrows and Whole Roast)
1020	Black Hair	l	1		Black Hair (only to sell)
1021	Dokebi Horn	m	1		Dokebi Horn (material for arrows)
1022	Nine Tails	m	1		Nine Tails (material for Cooked Nine Tail's Tails)
1023	Fish Tail	m	1		Fish Tail (material for Sumptuous Feast)
1024	Squid Ink	m	1		Squid Ink (material for Frog Egg Squid Ink Soup, Seasoned Jellyfish and Tendon Satay)
1025	Cobweb	m	1		Cobweb (used by Spider Web)
1026	Acorn	l	1		Acorn (only to sell)
1027	Porcupine Quill	m	1		Porcupine Quill (material for arrows)
1028	Mane	m	1		Mane (material for Sumptuous Feast)
1029	Tiger Skin	l	1		Tiger Skin (only to sell)
1030	Tiger's Footskin	l	1		Tiger's Footskin (only to sell)
1031	Mantis Scythe	m	1		Mantis Scythe (material for arrows)
1032	Maneater Blossom	m	1		Maneater Blossom (material for Plant Bottle)
1033	Maneater Root	m	1		Maneater Root (material for Awfully Bitter Bracer, Dragon Breath Cocktail and 2 more)
1034	Blue Hair	m	1		Blue Hair (material for Thurisaz Rune)
1035	Dragon Canine	m	1		Dragon Canine (material for arrows and Wyrd Rune)
1036	Dragon Scale	l	1		Dragon Scale (only to sell)
1037	Dragon Tail	m	1		Dragon Tail (material for Ascending Dragon Soup)
1038	Little Evil Horn	m	1		Little Evil Horn (material for arrows)
1039	Little Evil Wing	l	1		Little Evil Wing (only to sell)
1040	Elder Pixie's Moustache	l	1		Elder Pixie's Moustache (only to sell)
1041	Lantern	m	1		Lantern (material for arrows)
1042	Bug Leg	m	1		Bug Leg (material for Fried Scorpion Tails)
1043	Orc Claw	m	1		Orc Claw (material for arrows)
1044	Zenorc's Fang	m	1		Zenorc's Fang (material for arrows and Glistening Coat)
1045	Cultish Masque	l	1		Cultish Masque (only to sell)
1046	Scorpion Nipper	l	1		Scorpion Nipper (only to sell)
1047	Dead Medusa	l	1		Dead Medusa (only to sell)
1048	Horrendous Hair	m	1		Horrendous Hair (material for Uruz Rune)
1049	Skirt of Virgin	l	1		Skirt of Virgin (only to sell)
1050	Tendon	m	1		Tendon (material for Tendon Satay and Marine Sphere Bottle)
1051	Detonator	m	1		Detonator (material for Marine Sphere Bottle)
1052	Single Cell	l	1		Single Cell (only to sell)
1053	Ancient Tooth	m	1		Ancient Tooth (material for arrows)
1054	Ancient Lips	m	1		Ancient Lips (material for Steamed Ancient Lips)
1055	Earthworm Peeling	l	1		Earthworm Peeling (only to sell)
1056	Grit	l	1		Grit (only to sell)
1057	Moth Dust	m	1		Moth Dust (material for Thunderproof Potion)
1058	Moth Wings	l	1		Moth Wings (only to sell)
1059	Fabric	m	1		Fabric (material for Bottle Grenade)
1060	Golden Hair	l	1		Golden Hair (only to sell)
1061	Witched Starsand	m	1		Witched Starsand (material for Lucky Soup and Slim White Potion)
1062	Jack o' Pumpkin	m	1		Jack o' Pumpkin (material for Smooth Noodle, Lutie Cold Noodle and 5 more)
1063	Fang	m	1		Fang (material for arrows)
1064	Reins	m	1		Reins (material for arrows)
1065	Trap	m	0.2		Trap (material for Trap Box · used by Skid Trap and Land Mine)
1066	Fine-grained Trunk	m	1		Fine-grained Trunk (material for arrows)
1067	Solid Trunk	m	1		Solid Trunk (material for arrows)
1068	Barren Trunk	m	1		Barren Trunk (material for arrows)
1069	Orange Net Mushroom	l	1		Orange Net Mushroom (only to sell)
1070	Orange Gooey Mushroom	l	1		Orange Gooey Mushroom (only to sell)
1092	Empty Test Tube	m	1		Empty Test Tube (material for Slim Red Potion, Slim Yellow Potion and 12 more)
1093	Empty Potion Bottle	m	1		Empty Potion Bottle (material for Red Potion, Yellow Potion and 9 more)
1094	Short Daenggie	l	1		Short Daenggie (only to sell)
1095	Needle of Alarm	m	1		Needle of Alarm (material for arrows)
1096	Round Shell	m	1		Round Shell (material for Hagalaz Rune)
1097	Worn Out Page	l	1		Worn Out Page (only to sell)
1098	Manacles	m	1		Manacles (material for arrows)
1099	Worn-out Prison Uniform	l	1		Worn-out Prison Uniform (only to sell)
1750	Arrow (ATK 25)	e	0.1
1751	Silver Arrow (attacks become Holy, ATK 30)	e	0.1
1752	Fire Arrow (attacks become Fire, ATK 30)	e	0.1
1753	Steel Arrow (ATK 40)	e	0.1
1754	Crystal Arrow (attacks become Water, ATK 30)	e	0.1
1755	Arrow of Wind (attacks become Wind, ATK 30)	e	0.1
1756	Stone Arrow (attacks become Earth, ATK 30)	e	0.1
1757	Immaterial Arrow (attacks become Ghost, ATK 30)	e	0.1
1758	Stun Arrow (10% chance: the target gets stun on physical attacks, ATK 1)	e	0.1
1759	Frozen Arrow (attacks become Water · 10% chance: the target gets freezing solid on physical attacks, ATK 1)	e	0.1
1760	Flash Arrow (10% chance: the target gets blind on physical attacks, ATK 1)	e	0.1
1761	Cursed Arrow (10% chance: the target gets curse on physical attacks, ATK 1)	e	0.1
1762	Rusty Arrow (attacks become Poison, ATK 30)	e	0.1
1763	Poison Arrow (attacks become Poison · 20% chance: the target gets poison on physical attacks, ATK 1)	e	0.1
1764	Sharp Arrow (critical +20 with ranged normal attacks, ATK 10)	e	0.1
1765	Oridecon Arrow (ATK 50)	e	0.1
1767	Arrow of Shadow (attacks become Shadow, ATK 30)	e	0.1
1768	Sleep Arrow (20% chance: the target gets sleep on physical attacks, ATK 1)	e	0.1
1769	Mute Arrow (10% chance: the target gets silence on physical attacks, ATK 1)	e	0.1
1770	Iron Arrow (ATK 30)	e	0.1
1771	Venom Knife (ATK 30)	e	0.5
1772	Holy Arrow (attacks become Holy · Physical damage against Demons +5%, ATK 50)	e	0.1
4001	Poring Card (for armor · LUK +2, Perfect Dodge +1)	e	1
4002	Fabre Card (for weapons · VIT +1, max HP +100)	e	1
4003	Pupa Card (for armor · max HP +700)	e	1
4004	Drops Card (for weapons · DEX +1, Hit +3)	e	1
4006	Lunatic Card (for weapons · LUK +1, Critical +1, Perfect Dodge +1)	e	1
4007	Peco Peco Egg Card (for weapons · physical damage against Formless +20%)	e	1
4008	Picky Card (for armor · STR +1, ATK +10)	e	1
4009	Chonchon Card (for shoes · AGI +1, Flee +2)	e	1
4010	Willow Card (for headgear · max SP +80)	e	1
4011	Picky Egg Card (for armor · VIT +1, max HP +100)	e	1
4012	Thief Bug Egg Card (for shields · max HP +400)	e	1
4013	Andre Egg Card (for shields · max HP +5%)	e	1
4014	Roda Frog Card (for armor · max HP +400, max SP +50)	e	1
4015	Condor Card (for cloaks · Flee +10)	e	1
4016	Thief Bug Card (for armor · AGI +1)	e	1
4017	Savage Babe Card (for weapons · 5% chance: the target gets stun on physical attacks)	e	1
4019	Hornet Card (for weapons · STR +1, ATK +3)	e	1
4020	Familiar Card (for weapons · ATK +5, 5% chance: the target gets blind on physical attacks)	e	1
4021	Rocker Card (for armor · DEX +1, ATK +5)	e	1
4022	Spore Card (for accessories · VIT +2)	e	1
4023	Baby Desert Wolf Card (for armor · INT +1)	e	1
4024	Plankton Card (for weapons · ATK +5, 5% chance: the target gets sleep on physical attacks)	e	1
4025	Skeleton Card (for weapons · ATK +10, 2% chance: the target gets stun on physical attacks)	e	1
4026	Female Thief Bug Card (for weapons · AGI +1, Flee +1)	e	1
4027	Kukre Card (for accessories · AGI +2)	e	1
4028	Tarou Card (for accessories · STR +2)	e	1
4029	Wolf Card (for weapons · ATK +15, Critical +1)	e	1
4030	Mandragora Card (for weapons · physical damage against Wind enemies +20%)	e	1
4031	Peco Peco Card (for armor · max HP +10%)	e	1
4032	Ambernite Card (for shields · DEF +2)	e	1
4033	Poporing Card (for accessories · can use Detoxify Lv 1)	e	1
4034	Wormtail Card (for accessories · DEX +2)	e	1
4035	Hydra Card (for weapons · physical damage against Demi-Humans +20% · Physical damage against human players +20%)	e	1
4036	Muka Card (for accessories · natural HP recovery +10%)	e	1
4037	Snake Card (for weapons · ATK +5, 5% chance: the target gets poison on physical attacks)	e	1
4038	Zombie Card (for shoes · natural HP recovery +20%)	e	1
4039	Stainer Card (for headgear · chance of silence -20% · DEF +1)	e	1
4040	Creamy Card (for accessories · can use Teleport Lv 1)	e	1
4041	Coco Card (for headgear · chance of sleep -20% · DEF +1)	e	1
4042	Steel Chonchon Card (for armor · damage taken from Wind attacks -10% · DEF +2)	e	1
4043	Andre Card (for weapons · ATK +20)	e	1
4044	Smokie Card (for accessories · can use Hiding Lv 1 · When taken off: ends hiding)	e	1
4045	Horn Card (for shields · ranged physical damage taken -35%)	e	1
4046	Martin Card (for headgear · chance of blind -20% · DEF +1)	e	1
4047	Ghostring Card (for armor · armor becomes Ghost · Natural HP recovery -25%)	e	1
4048	Poison Spore Card (for accessories · can use Envenom Lv 3)	e	1
4049	Vadon Card (for weapons · physical damage against Fire enemies +20%)	e	1
4050	Male Thief Bug Card (for shoes · AGI +2)	e	1
4051	Yoyo Card (for accessories · Perfect Dodge +5, AGI +1)	e	1
4052	Elder Willow Card (for headgear · INT +2)	e	1
4053	Vitata Card (for accessories · can use Heal Lv 1 · SP cost of skills +25%)	e	1
4054	Angeling Card (for armor · armor becomes Holy)	e	1
4055	Marina Card (for weapons · ATK +5, 5% chance: the target gets freezing solid on physical attacks)	e	1
4056	Dustiness Card (for cloaks · Flee +5, damage taken from Wind attacks -30%)	e	1
4057	Metaller Card (for weapons · ATK +5, 5% chance: the target gets silence on physical attacks)	e	1
4058	Thara Frog Card (for shields · damage taken from Demi-Humans -30% · Damage taken from human players -30%)	e	1
4060	Goblin Card (for weapons · physical damage against Brutes +20% · Physical damage against Doram players +20%)	e	1
4061	Cornutus Card (for armor · monsters can't weaken the armor, DEF -15% for 5 s · DEF +1)	e	1
4063	Caramel Card (for weapons · physical damage against Insects +20%)	e	1
4064	Zerom Card (for accessories · DEX +3)	e	1
4066	Orc Warrior Card (for shields · damage taken from Brutes -30% · Damage taken from Doram players -30%)	e	1
4067	Megalodon Card (for shields · chance of freezing solid -20% · DEF +1)	e	1
4068	Scorpion Card (for weapons · physical damage against Plants +20%)	e	1
4069	Drainliar Card (for weapons · physical damage against Water enemies +20%)	e	1
4070	Eggyra Card (for shoes · natural SP recovery +15%)	e	1
4071	Orc Zombie Card (for cloaks · Flee +5, damage taken from Undead attacks -30%)	e	1
4072	Golem Card (for weapons · ATK +5, monsters can't weaken the weapon, ATK -25% for 5 s)	e	1
4074	Bigfoot Card (for shields · damage taken from Insects -30%)	e	1
4075	Argos Card (for shields · chance of turning to stone -20% · DEF +1)	e	1
4076	Magnolia Card (for weapons · ATK +5, 5% chance: the target gets curse on physical attacks)	e	1
4077	Phen Card (for accessories · casts are not stopped by hits, not in castle war · Variable cast time +25%)	e	1
4078	Savage Card (for armor · VIT +3)	e	1
4079	Mantis Card (for accessories · STR +3)	e	1
4080	Flora Card (for weapons · physical damage against Fish +20%)	e	1
4081	Hode Card (for cloaks · Flee +5, damage taken from Earth attacks -30%)	e	1
4084	Marine Sphere Card (for accessories · can use Magnum Break Lv 3)	e	1
4085	Orc Skeleton Card (for weapons · physical damage against Holy enemies +20%)	e	1
4086	Soldier Skeleton Card (for weapons · Critical +9)	e	1
4087	Giearth Card (for headgear · chance of confusion -100% · Damage taken from Earth attacks -15%)	e	1
4088	Frilldora Card (for cloaks · can use Cloaking Lv 1 · When taken off: ends cloaking)	e	1
4089	Swordfish Card (for armor · armor becomes Water · DEF +1)	e	1
4090	Munak Card (for shields · chance of turning to stone -15% · Damage taken from Earth attacks -5% · DEF +1)	e	1
4092	Skeleton Worker Card (for weapons · ATK +5, physical damage against medium enemies +15%)	e	1
4093	Obeaune Card (for accessories · can use Cure Lv 1)	e	1
4094	Archer Skeleton Card (for weapons · ranged physical damage +10%)	e	1
4095	Marse Card (for cloaks · Flee +5, damage taken from Water attacks -30%)	e	1
4096	Zenorc Card (for weapons · ATK +10, 4% chance: the target gets poison on physical attacks)	e	1
4097	Matyr Card (for shoes · AGI +1, max HP +10%)	e	1
4098	Dokebi Card (for armor · armor becomes Wind · DEF +1)	e	1
4099	Pasana Card (for armor · armor becomes Fire · DEF +1)	e	1
4100	Sohee Card (for shoes · max SP +15% · Natural SP recovery +3%)	e	1
4101	Sandman Card (for armor · armor becomes Earth · DEF +1)	e	1
4102	Whisper Card (for cloaks · Flee +20, damage taken from Ghost attacks +50%)	e	1
4103	Horong Card (for accessories · can use Sight Lv 1 · When taken off: ends sight)	e	1
4104	Requiem Card (for weapons · 5% chance: the target gets confusion on physical attacks)	e	1
4105	Marc Card (for armor · damage taken from Water attacks -5% · Chance of freezing solid -100%)	e	1
4106	Mummy Card (for weapons · Hit +20)	e	1
4107	Verit Card (for shoes · max HP +8% · Max SP +8%)	e	1
4108	Myst Card (for cloaks · Flee +5, damage taken from Poison attacks -30%)	e	1
4109	Jakk Card (for cloaks · Flee +5, damage taken from Fire attacks -30%)	e	1
4110	Ghoul Card (for headgear · chance of poison -20% · DEF +1)	e	1
4112	Marduk Card (for headgear · chance of silence -100%)	e	1
4113	Marionette Card (for cloaks · Flee +5, damage taken from Ghost attacks -30%)	e	1
4114	Argiope Card (for armor · armor becomes Poison · DEF +1)	e	1
4115	Hunter Fly Card (for weapons · 3% chance: an attack gives 15% of its damage back as HP)	e	1
4116	Isis Card (for cloaks · Flee +5, damage taken from Shadow attacks -30%)	e	1
4117	Sidewinder Card (for weapons · can use Double Attack Lv 1)	e	1
4118	Earth Petite Card (for weapons · physical damage against Dragons +20%)	e	1
4119	Bathory Card (for armor · armor becomes Shadow)	e	1
4120	Sky Petite Card (for shields · damage taken from Dragons -30%)	e	1
4121	Phreeoni Card (for weapons · Hit +100)	e	1
4122	Deviruchi Card (for headgear · STR +1, chance of blind -100%)	e	1
4123	Eddga Card (for shoes · max HP -25% · Hits don't stop the walk, Endure)	e	1
4124	Medusa Card (for shields · damage taken from Demons -15% · Chance of turning to stone -100%)	e	1
4126	Minorous Card (for weapons · ATK +5, physical damage against large enemies +15%)	e	1
4127	Nightmare Card (for headgear · AGI +1, chance of sleep -100%)	e	1
4128	Golden Thief Bug Card (for shields · 100% of all magic on the wearer is blocked, healing too · SP cost of skills +100%)	e	1
4129	Bapho Jr. Card (for cloaks · AGI +3, Critical +1)	e	1
4131	Moonlight Flower Card (for shoes · walking speed +25%, only the highest counts; beside Increase AGI and the like only the higher one)	e	1
4132	Mistress Card (for headgear · skills need no Gemstones · SP cost of skills +25%)	e	1
4133	Raydric Card (for cloaks · damage taken from Neutral attacks -20%)	e	1
4134	Dracula Card (for weapons · 10% chance: an attack gives 5% of its damage back as SP)	e	1
4135	Orc Lord Card (for armor · 30% of close-range damage goes back to the attacker)	e	1
4136	Khalitzburg Card (for shields · damage taken from Demons -30%)	e	1
4138	Anubis Card (for shields · damage taken from Angels -30%)	e	1
4139	Joker Card (for accessories · can use Steal Lv 1)	e	1
4140	Abysmal Knight Card (for weapons · physical damage against bosses +25%)	e	1
4141	Evil Druid Card (for armor · INT +1, armor becomes Undead · DEF +1)	e	1
4142	Doppelganger Card (for weapons · attack speed +10%)	e	1
4143	Orc Hero Card (for headgear · VIT +3, chance of stun -100%)	e	1
4144	Osiris Card (for accessories · rises again with full HP and SP)	e	1
4146	Maya Card (for shields · 50% chance to throw aimed magic back)	e	1
4147	Baphomet Card (for weapons · hit -10 · Normal attacks hit everything within 1 step of the target, only the highest counts)	e	1
4148	Pharaoh Card (for headgear · SP cost of skills -30%)	e	1
4149	Gargoyle Card (for accessories · 1% chance: Insects also drop Box of Thunder)	e	1
4152	Galapago Card (for accessories · HP from the Juice group +50% · 3% chance: Insects also drop Apple Juice · 3% chance: Insects also drop Banana Juice · 3% chance: Insects also drop Carrot Juice)	e	1
4153	Crab Card (for weapons · ATK +5, physical damage against Aster +30%)	e	1
4155	Goblin Leader Card (for weapons · physical damage against the Goblin group +30%)	e	1
4156	Goblin Steamrider Card (for weapons · critical damage +10% · Critical +7 against Formless)	e	1
4157	Goblin Archer Card (for weapons · critical damage +10% · Critical +7 against Undead)	e	1
4159	Nine Tail Card (for cloaks · AGI +2, from refine +9: Flee +20)	e	1
4167	Nereid Card (for weapons · +5 SP for each close-range physical kill of Brutes · +5 SP for each close-range physical kill of Doram players · When taken off: takes 5 SP, always the same)	e	1
4168	Dark Lord Card (for shoes · 10% chance: casts Meteor Storm Lv 5 on the attacker when hit by physical attacks and skills, from afar 5%)	e	1
4169	Dark Illusion Card (for headgear · max HP -10% · Max SP -10% · Variable cast time -10%)	e	1
4170	Dark Frame Card (for armor · 6% chance: the attacker gets turning to stone when hit by physical attacks)	e	1
4171	Dark Priest Card (for weapons · 5% chance: takes 10% of the enemy's SP on physical attacks and skills, magic attacks or other skills · For Sage and later jobs of it: +1 SP with each physical hit)	e	1
4179	Dragon Fly Card (for cloaks · AGI +1)	e	1
4180	Driller Card (for weapons · +5 SP for each close-range physical kill of Dragons · When taken off: takes 5 SP, always the same)	e	1
4183	Vagabond Wolf Card (for cloaks · STR +1)	e	1
4185	Rideword Card (for headgear · INT +1, for Acolyte and every job out of it: INT +1 · MDEF +1)	e	1
4186	Raggler Card (for shoes · STR +1, VIT +1)	e	1
4187	Raydric Archer Card (for accessories · 1% chance: Demons also drop Box of Resentment)	e	1
4188	Leib Olmai Card (for headgear · damage taken from Fire attacks -10% · 1% chance: Brutes also drop Red Blood)	e	1
4190	Wraith Card (for accessories · 1% chance: Undead also drop Giggling Box)	e	1
4192	Rotar Zairo Card (for weapons · critical damage +10% · Critical +7 against Fish)	e	1
4194	Rybio Card (for armor · chance 3%, +6% more from 77 own DEX: the attacker gets stun when hit by physical attacks)	e	1
4196	Marin Card (for accessories · 20% chance: a kill also drops Jellopy · 0.1% chance: a kill also drops Large Jellopy)	e	1
4197	Mastering Card (for cloaks · LUK +1)	e	1
4199	Merman Card (for shoes · natural HP recovery +10% · Natural SP recovery +10%)	e	1
4200	Megalith Card (for shoes · below refine +6: MDEF +7)	e	1
4203	Mutant Dragonoid Card (for weapons · ATK +15, 5% chance: normal attacks also cast Fire Ball Lv 3, +7 more at Fire Ball Lv 10, with a bow or gun 2.5%)	e	1
4205	Mimic Card (for accessories · 0.1% chance: a kill also drops Old Blue Box)	e	1
4210	Wanderer Card (for cloaks · unless The Paper Card + Wild Rose Card + Shinobi Card + Zhu Po Long Card are all worn: 2% chance: normal attacks also cast Intimidate Lv 1, with a bow or gun 1% · For Thief and every job out of it: Flee +20)	e	1
4211	Vocal Card (for cloaks · MDEF +3)	e	1
4212	Bongun Card (for accessories · 2% chance: normal attacks also cast Bash Lv 1, with a bow or gun 1% · Bash pushes the target 5 steps · Physical damage taken from Munak +100%)	e	1
4213	Brilight Card (for armor · 6% chance: the attacker gets silence when hit by physical attacks)	e	1
4216	Sasquatch Card (for armor · 6% chance: the attacker gets freezing solid when hit by physical attacks)	e	1
4219	Sage Worm Card (for accessories · 0.3% chance: a kill also drops Yellow Gemstone · 0.3% chance: a kill also drops Red Gemstone · 0.3% chance: a kill also drops Blue Gemstone)	e	1
4221	Skeleton General Card (for shoes · damage taken from Insects +20% · EXP from Insects +10%)	e	1
4222	Skeleton Prisoner Card (for armor · 3% chance: the attacker gets sleep when hit by physical attacks)	e	1
4223	Stalactic Golem Card (for headgear · DEF +1 · Chance of stun -20%)	e	1
4224	Stem Worm Card (for accessories · 1% chance: Brutes also drop Box of Storms)	e	1
4226	Sting Card (for shields · DEF +2 · From refine +9: MDEF +5)	e	1
4229	Tower Keeper Card (for headgear · INT +1, variable cast time -5%)	e	1
4234	Anolian Card (for armor · 3% chance: casts Improve Concentration Lv 1, +9 more at Improve Concentration Lv 10 on oneself when hit by physical attacks and skills, from afar 1.5%)	e	1
4236	Amon Ra Card (for shoes · all six stats +1 · Chance 3%, +7% more from 99 own INT: casts Kyrie Eleison Lv 10 on oneself when hit by physical attacks and skills, from afar half as often)	e	1
4237	Owl Duke Card (for accessories · 0.3% chance: normal attacks also cast Impositio Manus Lv 3 on oneself, with a bow or gun 0.1%)	e	1
4238	Owl Baron Card (for accessories · 3% chance: normal attacks also cast Lex Aeterna Lv 1, with a bow or gun 1.5%)	e	1
4240	Arclouze Card (for shields · below refine +6: DEF +2 · MDEF +3)	e	1
4244	Alarm Card (for shoes · max HP +300, VIT +1, 20% chance: casts Sight Lv 1 on oneself when hit by physical attacks and skills, from afar 10%)	e	1
4245	Am Mut Card (for shoes · damage taken from Demi-Humans +20% · Damage taken from human players +20% · EXP from Demi-Humans +10%)	e	1
4247	Aster Card (for weapons · ATK +5, physical damage against Shellfish +30%)	e	1
4248	Ancient Mummy Card (for shields · 3% chance: casts Signum Crucis Lv 5 on oneself when hit by physical attacks and skills, from afar 1.5%)	e	1
4251	Elder Card (for weapons · physical damage against Archer Guardian +40%, 2 times · Physical damage against Knight Guardian +40% · Physical damage against Soldier Guardian +40% · Physical damage against Sword Guardian +40%)	e	1
4252	Alligator Card (for accessories · ranged physical damage taken -5%)	e	1
4253	Alice Card (for shields · damage taken from bosses -40% · Damage taken from normal monsters +40%)	e	1
4255	Orc Lady Card (for weapons · physical damage against the Orc group +30%)	e	1
4256	Orc Archer Card (for accessories · 1% chance: Demi-Humans also drop Box of Panting)	e	1
4264	Wind Ghost Card (for accessories · 2% chance: normal attacks also cast Jupitel Thunder Lv 3, +7 more at Jupitel Thunder Lv 10, with a bow or gun 1%)	e	1
4266	Eclipse Card (for cloaks · VIT +1)	e	1
4268	Injustice Card (for weapons · 5% chance: normal attacks also cast Sonic Blow Lv 1, with a bow or gun 2.5%)	e	1
4273	Shell Fish Card (for weapons · ATK +5, physical damage against Crab +30%)	e	1
4275	Zombie Prisoner Card (for shoes · damage taken from Undead +20% · EXP from Undead +10%)	e	1
4277	Zealotus Card (for shields · LUK +2, musical Strike damage +10% · Throw Arrow damage +10%)	e	1
4283	Greatest General Card (for accessories · chance 0.2%, +1.8% more for Acolyte and every job out of it: normal attacks also cast Call Spirits Lv 5 on oneself, with a bow or gun half as often)	e	1
4285	Choco Card (for cloaks · Perfect Dodge +5, Flee +10)	e	1
4288	Carat Card (for headgear · INT +2, from refine +9: max SP +150)	e	1
4290	Cat O' Nine Tails Card (for shoes · MDEF +3, 5% chance to throw aimed magic back)	e	1
4296	Cramp Card (for headgear · 3% chance: 1 to 500 Zeny for a kill, only the highest chance counts)	e	1
4299	Clock Card (for armor · 3% chance: casts Auto Guard Lv 3, +7 more at Auto Guard Lv 10 on oneself when hit by physical attacks and skills, from afar 1.5%)	e	1
4301	Killer Mantis Card (for armor · 6% chance: the attacker gets bleeding when hit by physical attacks)	e	1
4302	Tao Gunka Card (for armor · max HP +100% · DEF -50% · MDEF -50%)	e	1
4303	Giant Whisper Card (for cloaks · Flee +10, from 80 own STR: ATK +20 · From 80 own VIT: max HP +3% · From 80 own LUK: Critical +3)	e	1
4306	Toad Card (for cloaks · Perfect Dodge +1)	e	1
4307	Beetle King Card (for weapons · +5 SP for each close-range physical kill of Fish · When taken off: takes 5 SP, always the same)	e	1
4308	Tri Joint Card (for weapons · +5 SP for each close-range physical kill of Formless · When taken off: takes 5 SP, always the same)	e	1
4310	Panzer Goblin Card (for weapons · critical damage +10% · Critical +7 against Demons)	e	1
4312	Seal Card (for weapons · Flee +3, Hit +10, for Acolyte and every job out of it: Critical +9 against Undead · Critical +9 against Demons)	e	1
4313	Punk Card (for cloaks · 5% chance: casts Quagmire Lv 1, +4 more at Quagmire Lv 5 on oneself when hit by physical attacks and skills, from afar 2.5%)	e	1
4314	Penomena Card (for shields · damage taken from Formless -30%)	e	1
4315	Pest Card (for armor · chance 3%, +6% more from 77 own INT: the attacker gets turning to stone when hit by physical attacks)	e	1
4317	Mobster Card (for weapons · critical damage +15% · For Thief and every job out of it: Critical +4)	e	1
4322	High Orc Card (for shields · DEF +1 · 5% of close-range damage goes back to the attacker)	e	1
4326	Sea-Otter Card (for accessories · HP from the Fish group +50% · 3% chance: Fish also drop Sushi · 3% chance: Fish also drop Raw Fish)	e	1
4329	Phendark Card (for weapons · +5 SP for each close-range physical kill of Demi-Humans · +5 SP for each close-range physical kill of human players · When taken off: takes 5 SP, always the same)	e	1
4375	Orc Baby Card (for cloaks · damage taken from Neutral attacks -10%, -5% more from refine +9 · Flee +10, +5 more from refine +9)	e	1
4377	Grove Card (for accessories · 0.5% chance: Formless also drop Fruit Mix)	e	1
4545	Novice Poring Card (for headgear · LUK +1)	e	1
6020	Fur	l	1		Fur (only to sell)
6021	Peaked Hat	l	1		Peaked Hat (only to sell)
6022	Hard Skin	l	1		Hard Skin (only to sell)
6023	Mystic Horn	l	1		Mystic Horn (only to sell)
6024	17Carat Diamond	l	1		17Carat Diamond (no shop buys it)
6032	Horn of Hillslion	l	1		Horn of Hillslion (only to sell)
6033	Horn of Tendrilion	l	1		Horn of Tendrilion (only to sell)
6041	Strong Vine	l	5		Strong Vine (only to sell)
6053	Circle Step	l	10		Circle Step (only to sell)
6060	Month Viewing Ticket	l	1		Month Viewing Ticket (only to sell)
6061	Blood Beginner	l	5		Blood Beginner (only to sell)
6062	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6063	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6064	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6065	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6066	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6067	Letter Moon Cake	l	1		Letter Moon Cake (only to sell)
6068	Leather Rabbit	l	1		Leather Rabbit (only to sell)
6069	Abundance	l	1		Abundance (only to sell)
6086	Withered Flower	l	1		Withered Flower (only to sell)
6087	Spiritual Crystal	l	1		Spiritual Crystal (only to sell)
6088	Spiritual Crystal	l	1		Spiritual Crystal (only to sell)
6089	Dark Piece	l	1		Dark Piece (only to sell)
6090	Refined Bradium	m	5		Refined Bradium (material for Carnium)
6091	Darkred Scale Piece	l	1		Darkred Scale Piece (only to sell)
6094	Traditional Sweets	l	1		Traditional Sweets (only to sell)
6095	Flavored Alcohol	l	1		Flavored Alcohol (only to sell)
6096	Fish With Blue Back	l	1		Fish With Blue Back (only to sell)
6097	Pumpkin Pie	l	1		Pumpkin Pie (only to sell)
6098	Small Snow Flower	l	1		Small Snow Flower (only to sell)
6099	Grilled Rice Cake	l	1		Grilled Rice Cake (only to sell)
6100	Damp Darkness	l	1		Damp Darkness (only to sell)
6104	Big Cell	l	1		Big Cell (only to sell)
6105	Morning Dew	l	1		Morning Dew (only to sell)
6106	Well Ripened Berry	l	1		Well Ripened Berry (only to sell)
6107	Sunset On The Rock	l	1		Sunset On The Rock (only to sell)
6108	Apple Pudding	l	1		Apple Pudding (only to sell)
6109	Plant Neutrient	l	1		Plant Neutrient (only to sell)
6110	Vital Flower	l	1		Vital Flower (only to sell)
6111	Mystic Stone	l	1		Mystic Stone (only to sell)
6112	Fresh Plant	l	1		Fresh Plant (only to sell)
6113	Vital Flower	l	1		Vital Flower (only to sell)
6114	Flame Gemstone	l	1		Flame Gemstone (only to sell)
6115	Bun	l	1		Bun (only to sell)
6120	Face Paint	m	2		Face Paint (used by Masquerade - Enervation and Masquerade - Gloomy)
6121	Makeover Brush	m	0		Makeover Brush (used by Masquerade - Enervation and Masquerade - Gloomy)
6122	Paint Brush	m	0		Paint Brush (used by Body Painting and Man Hole)
6123	Surface Paint	m	3		Surface Paint (used by Body Painting and Man Hole)
6124	Wolf Flute	m	0		Wolf Flute (used by Warg Mastery)
6125	Spring Time Box	l	0		Spring Time Box (no shop buys it)
6126	Summer Happy Box	l	0		Summer Happy Box (no shop buys it)
6144	Regrettable Tears	m	0.2		Regrettable Tears (used by Death Valley and Frigg's Song)
6145	Vulcan Bullet	m	0.1		Vulcan Bullet (material for Vulcan Bullet Magazine · used by Vulcan Arm)
6146	Magic Gear Fuel	m	0.1		Magic Gear Fuel (material for Large Madogear Fuel Tank · used by Flame Launcher and Cold Slower)
6147	Liquid Condensed Bullet	m	0.1		Liquid Condensed Bullet (material for Liquid Condensed Bullet Box · used by Cold Slower)
6186	Monkey Wrench	m	1		Monkey Wrench (used by Divest FAW)
6187	Blank Card	l	1		Blank Card (only to sell)
6188	Slotting Advertisement	l	1		Slotting Advertisement (only to sell)
6210	Seed Of Thorny Plant	m	0.1		Seed Of Thorny Plant (used by Thorns Trap and Wall of Thorn)
6211	Bloodsuck Plant Seed	m	0.1		Bloodsuck Plant Seed (used by Blood Sucker)
6212	Bomb Mushroom Spore	m	0.1		Bomb Mushroom Spore (used by Spore Explosion)
6213	Explosive Powder	m	0.1		Explosive Powder (used by Fire Expansion)
6214	Smoke Powder	m	0.1		Smoke Powder (used by Fire Expansion)
6215	Tear Gas	m	0.1		Tear Gas (used by Fire Expansion)
6216	Oil Bottle	m	0.1		Oil Bottle (used by Fire Expansion)
6217	Mandragora Flowerpot	m	0.1		Mandragora Flowerpot (used by Howling of Mandragora)
6222	Shining Beads	l	0		Shining Beads (only to sell)
6223	Carnium	m	15		Carnium (material for Etel Carnium · for refining)
6224	Bradium	m	15		Bradium (material for Etel Bradium · for refining)
6240	HD Oridecon	m	1		HD Oridecon (for refining)
6241	HD Elunium	m	1		HD Elunium (for refining)
6242	Midgard Coin	l	1		Midgard Coin (no shop buys it)
6244	Gun Powder	m	0.1		Gun Powder (material for Bomb Mushroom Spore)
6245	Black Powder	l	0.1		Black Powder (only to sell)
6246	Yellow Powder	l	0.1		Yellow Powder (only to sell)
6247	White Powder	l	0.1		White Powder (only to sell)
6248	Melange Pot	m	1		Melange Pot (material for Savage Full Roast, Cocktail Warg Blood and 4 more)
6249	Savage Meat	m	1		Savage Meat (material for Savage Full Roast)
6250	Cooking Skewer	m	1		Cooking Skewer (material for Savage Full Roast)
6251	Black Charcoal	m	1		Black Charcoal (material for Savage Full Roast)
6252	Blood Of Wolf	m	1		Blood Of Wolf (material for Cocktail Warg Blood)
6253	Cold Ice	m	1		Cold Ice (material for Cocktail Warg Blood)
6254	Beef Head	m	1		Beef Head (material for Minor Stew)
6255	Large Cookpot	m	1		Large Cookpot (material for Minor Stew and Drosera Herb Salad)
6256	Ice Piece	m	1		Ice Piece (material for Siroma Iced Tea)
6257	Ice Crystal	m	1		Ice Crystal (material for Siroma Iced Tea)
6258	Comodo Tropical Fruit	m	1		Comodo Tropical Fruit (material for Siroma Iced Tea)
6259	Drosera Tentacle	m	1		Drosera Tentacle (material for Drosera Herb Salad)
6260	Petite's Tail	m	1		Petite's Tail (material for Petite Tail Noodles)
6261	Fine Noodles	m	1		Fine Noodles (material for Petite Tail Noodles)
6262	Cool Gravy	m	1		Cool Gravy (material for Petite Tail Noodles)
6263	Coconut Fruit	l	1		Coconut Fruit (only to sell)
6264	Melon	l	1		Melon (only to sell)
6265	Pineapple	l	1		Pineapple (only to sell)
6279	Apple Bomb Guidebook	l	1		Apple Bomb Guidebook (only to sell)
6280	Pineapple Bomb Guidebook	l	1		Pineapple Bomb Guidebook (only to sell)
6281	Coconut Fruit Bomb Guidebook	l	1		Coconut Fruit Bomb Guidebook (only to sell)
6282	Melon Bomb Guidebook	l	1		Melon Bomb Guidebook (only to sell)
6283	Banana Bomb Guidebook	l	1		Banana Bomb Guidebook (only to sell)
6284	How To Grow Plant Genes	m	1		How To Grow Plant Genes (material for Seed Of Thorny Plant, Bloodsuck Plant Seed and Bomb Mushroom Spore)
6285	Manual: How To Make High Quality Potion	m	1		Manual: How To Make High Quality Potion (material for Concentrated White Potion Z, Vitata 500 and 2 more)
6288	F Happy Box	l	0		F Happy Box (only to sell)
6291	F Enriched Elunium	l	1		F Enriched Elunium (only to sell)
6292	F Enriched Oridecon	l	1		F Enriched Oridecon (only to sell)
6293	F Token Of Siegfried	l	1		F Token Of Siegfried (only to sell)
6296	Training Notice	l	1		Training Notice (only to sell)
6297	Throwing Bottle	l	1		Throwing Bottle (only to sell)
6298	Pumpkin Head Crushed	l	0		Pumpkin Head Crushed (only to sell)
6299	Worn Cloth Piece	l	0		Worn Cloth Piece (only to sell)
6302	GM Handwriting	l	0		GM Handwriting (only to sell)
6311	E Happy Box	l	0		E Happy Box (only to sell)
6314	E Enriched Elunium	l	1		E Enriched Elunium (only to sell)
6315	E Enriched Oridecon	l	1		E Enriched Oridecon (only to sell)
6316	E Token Of Siegfried	l	1		E Token Of Siegfried (no shop buys it)
6319	Small Bradium	l	1		Small Bradium (only to sell)
6320	Premium Reset Stone	l	0		Premium Reset Stone (no shop buys it)
6321	Rakehorn Helm	l	1		Rakehorn Helm (only to sell)
6322	Antler Helmet	l	1		Antler Helmet (only to sell)
6323	Two-Horned Helmet	l	1		Two-Horned Helmet (only to sell)
6324	Single Horned Helmet	l	1		Single Horned Helmet (only to sell)
6325	White Spider Limb	l	1		White Spider Limb (only to sell)
6326	Queen Wing Piece	l	1		Queen Wing Piece (only to sell)
6328	Calender January	l	0		Calender January (only to sell)
6329	Calender February	l	0		Calender February (only to sell)
6330	Calender March	l	0		Calender March (only to sell)
6331	Calender April	l	0		Calender April (only to sell)
6332	Calender May	l	0		Calender May (only to sell)
6333	Calender June	l	0		Calender June (only to sell)
6334	Calender July	l	0		Calender July (only to sell)
6335	Calender August	l	0		Calender August (only to sell)
6336	Calender September	l	0		Calender September (only to sell)
6337	Calender October	l	0		Calender October (only to sell)
6338	Calender November	l	0		Calender November (only to sell)
6339	Calender December	l	0		Calender December (only to sell)
6347	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6348	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6349	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6350	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6351	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6352	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6353	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6354	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6355	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6356	Bless Word Paper	l	0		Bless Word Paper (only to sell)
6357	Fortune Cookie Fail	l	1		Fortune Cookie Fail (only to sell)
6360	Scarlet Point	m	0.5		Scarlet Point (used by Flame Launcher and Magenta Trap)
6361	Indigo Point	m	0.5		Indigo Point (used by Frost Weapon and Cobalt Trap)
6362	Yellow Wish Point	m	0.5		Yellow Wish Point (used by Lightning Loader and Verdure Trap)
6363	Lime Green Point	m	0.5		Lime Green Point (used by Seismic Weapon and Maze Trap)
6377	Buy Market Permit	m	1		Buy Market Permit (used by Buying Store)
6379	Card Coin	l	1		Card Coin (only to sell)
6380	Mora Coin	l	0		Mora Coin (only to sell)
6381	Field Shovel	l	1		Field Shovel (only to sell)
6382	Urn	l	1		Urn (only to sell)
6383	Lope's Clue	l	1		Lope's Clue (only to sell)
6386	Bath Water Sample	l	0		Bath Water Sample (only to sell)
6387	Teeth Sample	l	0		Teeth Sample (only to sell)
6388	Scale Sample	l	0		Scale Sample (only to sell)
6389	Sample Of Puddle Research	l	0		Sample Of Puddle Research (only to sell)
6390	Small Pocket	l	0		Small Pocket (only to sell)
6391	Splendid Supply Kit	l	200		Splendid Supply Kit (only to sell)
6392	Bradium Box	l	1		Bradium Box (only to sell)
6393	Round Feather	l	1		Round Feather (only to sell)
6394	Golden Feather	l	1		Golden Feather (only to sell)
6395	Angel Magic Powder	l	1		Angel Magic Powder (only to sell)
6403	Comodo Leather	l	1		Comodo Leather (only to sell)
6405	Cendrawasih Feather	l	1		Cendrawasih Feather (only to sell)
6406	Shining Cendrawasih Feather	l	10		Shining Cendrawasih Feather (only to sell)
6407	Raw Crystal Stone Fragment	l	1		Raw Crystal Stone Fragment (only to sell)
6408	Raw Crystal Stone	l	1		Raw Crystal Stone (only to sell)
6409	Raw Crystal Stone Mass	l	1		Raw Crystal Stone Mass (only to sell)
6410	Idul Fitri Card	l	1		Idul Fitri Card (only to sell)
6411	Ripe Watermelon	l	1		Ripe Watermelon (only to sell)
6413	New Insurance	l	1		New Insurance (no shop buys it)
6414	Ragunta Card	l	1		Ragunta Card (only to sell)
6417	Silvervine Fruit	m	0		Silvervine Fruit (opens sealed chests)
6418	A Grade Coin	l	0		A Grade Coin (only to sell)
6419	B Grade Coin	l	0		B Grade Coin (only to sell)
6420	C Grade Coin	l	0		C Grade Coin (only to sell)
6421	D Grade Coin	l	0		D Grade Coin (only to sell)
6422	E Grade Coin	l	0		E Grade Coin (only to sell)
6423	Sea God's Wrath	l	0		Sea God's Wrath (only to sell)
6424	Spirit Piece	l	0		Spirit Piece (only to sell)
6425	Halloween Certificate	l	0		Halloween Certificate (only to sell)
6426	Bad Canned Food	l	1		Bad Canned Food (only to sell)
6436	Sea God's Call	l	0		Sea God's Call (no shop buys it)
6440	General Lubrication	l	0		General Lubrication (no shop buys it)
6441	Advanced Lubrication	l	0		Advanced Lubrication (no shop buys it)
6443	Sillit Pong Bottle	l	0		Sillit Pong Bottle (no shop buys it)
6444	Emperium G	l	100		Emperium G (no shop buys it)
6451	Unknown Fish	l	0		Unknown Fish (only to sell)
6453	Undelivered Gift	l	1		Undelivered Gift (only to sell)
6454	Santa Bag	l	1		Santa Bag (only to sell)
6455	Tiny Ticket	l	0		Tiny Ticket (only to sell)
6466	Clean Water	l	1		Clean Water (only to sell)
6467	Perfume	l	1		Perfume (only to sell)
6468	Thai Perfume	l	1		Thai Perfume (only to sell)
6469	Warrior's Will	l	1		Warrior's Will (only to sell)
6470	Blood Thirst	l	1		Blood Thirst (only to sell)
6471	Chills Of Death	l	1		Chills Of Death (only to sell)
6493	Makibishi	m	0.1		Makibishi (used by Makibishi)
6496	Tikbalang's Thick Spine	l	1		Tikbalang's Thick Spine (only to sell)
6497	Lesser Agimat	l	5		Lesser Agimat (only to sell)
6498	Jejellopy	l	1		Jejellopy (only to sell)
6499	Ancient Grudge	l	1		Ancient Grudge (only to sell)
6508	Silver Bracelet	l	1		Silver Bracelet (only to sell)
6509	Mysterious Flower	l	1		Mysterious Flower (only to sell)
6510	Elegant Flower	l	1		Elegant Flower (only to sell)
6511	Beautiful Flower	l	1		Beautiful Flower (only to sell)
6512	Fire Amulet	m	0.1		Fire Amulet (material for Fire Charm Bundle · used by Fire Charm)
6513	Ice Amulet	m	0.1		Ice Amulet (material for Ice Charm Bundle · used by Ice Charm)
6514	Wind Amulet	m	0.1		Wind Amulet (material for Wind Charm Bundle · used by Wind Charm)
6515	Earth Amulet	m	0.1		Earth Amulet (material for Earth Charm Bundle · used by Earth Charm)
6516	Bakonawa Doll	l	1		Bakonawa Doll (only to sell)
6517	Bangungot Doll	l	1		Bangungot Doll (only to sell)
6518	Buwaya Doll	l	1		Buwaya Doll (only to sell)
6523	Piece of Bakonawa's Spirit	l	1		Piece of Bakonawa's Spirit (only to sell)
6524	Piece of Bangungot's Spirit	l	1		Piece of Bangungot's Spirit (only to sell)
6525	Piece of Buwaya's Spirit	l	1		Piece of Buwaya's Spirit (only to sell)
6533	Torn Document	l	50		Torn Document (only to sell)
6534	Fruit Sundae	l	5		Fruit Sundae (only to sell)
6537	Sky Medal	l	0		Sky Medal (only to sell)
6538	Real Blank Card	l	0		Real Blank Card (only to sell)
6542	Star Shape Mushroom	l	10		Star Shape Mushroom (only to sell)
6550	Brownie Ticket	l	0		Brownie Ticket (only to sell)
6557	Fancy Fairy Wing	l	1		Fancy Fairy Wing (only to sell)
6558	Pile Of Acorn	l	1		Pile Of Acorn (only to sell)
6559	Eye Drops	l	1		Eye Drops (only to sell)
6560	Leaf Bookmark	l	1		Leaf Bookmark (only to sell)
6561	Dustball	l	1		Dustball (only to sell)
6565	Racy Spice	l	1		Racy Spice (only to sell)
6581	Holy Amulet	l	1		Holy Amulet (only to sell)
6607	Temporal Crystal	l	1		Temporal Crystal (only to sell)
6608	Coagulated Spell	m	1		Coagulated Spell (material for Energy of Fire, Energy of Water and 2 more)
6609	Glast Decayed Nail	l	1		Glast Decayed Nail (only to sell)
6610	Glast Horrendous Mouth	l	1		Glast Horrendous Mouth (only to sell)
6611	Colorful Key	l	1		Colorful Key (only to sell)
6612	Gold Coin Basket	l	20		Gold Coin Basket (only to sell)
6613	Colorful Brooch	l	1		Colorful Brooch (only to sell)
6635	Blacksmith Blessing	m	0		Blacksmith Blessing (keeps a piece whole when refining)
6636	STR Stone (Upper)	l	10		STR Stone (Upper) (only to sell)
6637	INT Stone (Upper)	l	10		INT Stone (Upper) (only to sell)
6638	AGI Stone (Upper)	l	10		AGI Stone (Upper) (only to sell)
6639	DEX Stone (Upper)	l	10		DEX Stone (Upper) (only to sell)
6640	VIT Stone (Upper)	l	10		VIT Stone (Upper) (only to sell)
6641	LUK Stone (Upper)	l	10		LUK Stone (Upper) (only to sell)
6642	ATK Stone (Middle)	l	10		ATK Stone (Middle) (only to sell)
6643	MATK Stone (Middle)	l	10		MATK Stone (Middle) (only to sell)
6644	HIT Stone (Lower)	l	10		HIT Stone (Lower) (only to sell)
6645	FLEE Stone (Lower)	l	10		FLEE Stone (Lower) (only to sell)
6648	Old Crown	l	1		Old Crown (only to sell)
6649	Broken Horn	l	1		Broken Horn (only to sell)
6650	Old Ring	l	1		Old Ring (only to sell)
6651	Rusty Bracalet	l	1		Rusty Bracalet (only to sell)
6652	Old Photo Album	l	1		Old Photo Album (only to sell)
6653	Old Pill	l	1		Old Pill (only to sell)
6671	Geffen Coin Magic Tournament	l	0		Geffen Coin Magic Tournament (only to sell)
6672	Gray Shard	l	0.1		Gray Shard (only to sell)
6673	Bossnia Tickets	l	0		Bossnia Tickets (no shop buys it)
6681	Christmas Cookie	l	1		Christmas Cookie (only to sell)
6682	Bag Of Selling Goods	l	1		Bag Of Selling Goods (only to sell)
6683	Dried Flower	l	1		Dried Flower (only to sell)
6684	Token Of Hero	l	0		Token Of Hero (only to sell)
6685	Morocc Certification	l	0		Morocc Certification (only to sell)
6686	Brick	l	200		Brick (no shop buys it)
6687	Rope	l	200		Rope (no shop buys it)
6688	Wood	l	200		Wood (no shop buys it)
6689	Burning Bug Skin	l	0		Burning Bug Skin (only to sell)
6690	Yummy Stem	l	0		Yummy Stem (only to sell)
6691	Burning Feather	l	0		Burning Feather (only to sell)
6692	Patrol Log	l	0.1		Patrol Log (only to sell)
6693	Stone Of Blessing	l	1		Stone Of Blessing (only to sell)
6694	Monster Blood	l	1		Monster Blood (only to sell)
6695	Golem's Fiery Stone Tooth	l	10		Golem's Fiery Stone Tooth (only to sell)
6696	Frilldora's Fiery Nape	l	1		Frilldora's Fiery Nape (only to sell)
6697	Costumes Exchange Coupons	l	1		Costumes Exchange Coupons (only to sell)
6698	Wooden Axe	l	100		Wooden Axe (only to sell)
6699	Faith Silence	l	0		Faith Silence (only to sell)
6700	White Snake Scale	l	0		White Snake Scale (only to sell)
6701	Treasure Dwarf	l	0		Treasure Dwarf (only to sell)
6702	Sweat Dwarf	l	0		Sweat Dwarf (only to sell)
6703	Warrior Tears	l	0		Warrior Tears (only to sell)
6704	Warrior Anger	l	0		Warrior Anger (only to sell)
6705	Warrior Certificate	l	0		Warrior Certificate (only to sell)
6706	Guardian Flowers	l	0		Guardian Flowers (only to sell)
6707	Cash Hair Coupon	l	1		Cash Hair Coupon (only to sell)
6708	Mana Crystal	l	0		Mana Crystal (only to sell)
6709	Crisp Silk	l	0		Crisp Silk (only to sell)
6710	Tied Snake	l	0		Tied Snake (only to sell)
6714	Sheena's Soul	l	0		Sheena's Soul (only to sell)
6715	Darklord Soulpiece	l	0		Darklord Soulpiece (only to sell)
6719	Jitterbug's Tooth	l	10		Jitterbug's Tooth (only to sell)
6720	Status Reset Coupon	l	0		Status Reset Coupon (no shop buys it)
6721	Status Reset Coupon	l	0		Status Reset Coupon (no shop buys it)
6722	Delicious Clam Flesh	l	0		Delicious Clam Flesh (only to sell)
6723	Delicious Canned Food	l	0		Delicious Canned Food (only to sell)
6724	Savage Box	l	0		Savage Box (no shop buys it)
6725	Grand Peco Box	l	0		Grand Peco Box (no shop buys it)
6726	Desert Wolf Box	l	0		Desert Wolf Box (no shop buys it)
6727	Arranged Photo Album	l	0		Arranged Photo Album (only to sell)
6732	Monster Coin	l	0		Monster Coin (only to sell)
6733	Tingly Feather	l	0		Tingly Feather (only to sell)
6746	Steel Artifact	l	0		Steel Artifact (only to sell)
6747	Steel Artifact	l	0		Steel Artifact (only to sell)
6748	Daily Report He And His Team	l	0		Daily Report He And His Team (no shop buys it)
6749	Operation Control Device	l	0		Operation Control Device (no shop buys it)
6750	Failed Engine	l	1		Failed Engine (only to sell)
6751	Crushed Can Iron Plate	l	1		Crushed Can Iron Plate (only to sell)
6752	Charleston Parts	l	1		Charleston Parts (only to sell)
6753	Token Of Destruction	l	0		Token Of Destruction (only to sell)
6754	Collected Medicinal Herbs	l	0		Collected Medicinal Herbs (no shop buys it)
6755	Contaminated Magic	m	1		Contaminated Magic (material for Energy of Fire, Energy of Water and 3 more)
6756	Cohesive Energy	l	0		Cohesive Energy (only to sell)
6757	The Memory Recorder	l	0		The Memory Recorder (only to sell)
6795	Ticket Special RO2	l	0		Ticket Special RO2 (only to sell)
6796	RO2 Name Card	l	0		RO2 Name Card (only to sell)
6803	Fragments Of Gigan	l	1		Fragments Of Gigan (only to sell)
6804	Organic Pumpkin	l	1		Organic Pumpkin (only to sell)
6805	Inorganic Pumpkin	l	1		Inorganic Pumpkin (only to sell)
6813	Kafra Ticket	l	1		Kafra Ticket (only to sell)
6814	Swordman Soul	l	1		Swordman Soul (no shop buys it)
6815	Merchant Soul	l	1		Merchant Soul (no shop buys it)
6816	Thief Soul	l	1		Thief Soul (no shop buys it)
6817	Mage Soul	l	1		Mage Soul (no shop buys it)
6818	Archer Soul	l	1		Archer Soul (no shop buys it)
6819	Acolyte Soul	l	1		Acolyte Soul (no shop buys it)
6824	Experimental Dong Memory Record	l	1		Experimental Dong Memory Record (no shop buys it)
6825	Air Cleaner Box	l	1000		Air Cleaner Box (only to sell)
6826	Fresh Grapes	l	10		Fresh Grapes (only to sell)
6827	Complete Machine Parts	l	0		Complete Machine Parts (only to sell)
6828	Gravity Safety Device	l	10		Gravity Safety Device (only to sell)
6832	Questioned Parts	l	1		Questioned Parts (only to sell)
6834	Legendary Fur	l	1		Legendary Fur (only to sell)
6835	Legendary Mane	l	1		Legendary Mane (only to sell)
6836	Talisman Of Soul	l	0		Talisman Of Soul (only to sell)
6837	Piece Of Soul Mouse	l	0		Piece Of Soul Mouse (only to sell)
6838	Secret Orders Of Prophet K	l	0		Secret Orders Of Prophet K (only to sell)
6839	Gold Choco Coin	l	0		Gold Choco Coin (only to sell)
6840	Silver Choco Coin	l	0		Silver Choco Coin (only to sell)
6841	Bronze Choco Coin	l	0		Bronze Choco Coin (only to sell)
6842	Huge Jewery	l	0		Huge Jewery (only to sell)
6843	Thin Ring	l	0		Thin Ring (only to sell)
6844	Mild Stone	l	0		Mild Stone (only to sell)
6845	That Thing	l	0		That Thing (only to sell)
6847	Very Small Box	l	0		Very Small Box (only to sell)
6848	Light Box	l	0		Light Box (only to sell)
6849	Request Complete Certificate	l	0		Request Complete Certificate (only to sell)
6850	Questionable Box	l	0		Questionable Box (only to sell)
6851	Questionable Document	l	0		Questionable Document (only to sell)
6852	Super Corrector	l	0		Super Corrector (only to sell)
6853	Thanks Bouquet	l	0		Thanks Bouquet (only to sell)
6854	Novus Captured	l	0		Novus Captured (only to sell)
6855	Tatacho Captured	l	0		Tatacho Captured (only to sell)
6856	Manuscript Written By Pigoreum	l	0		Manuscript Written By Pigoreum (only to sell)
6857	Very Hard Stone	l	0		Very Hard Stone (only to sell)
6858	Lude Captured	l	0		Lude Captured (only to sell)
6859	Wanderer Captured	l	0		Wanderer Captured (only to sell)
6860	Piece Of Soul Cow	l	0		Piece Of Soul Cow (only to sell)
6862	Piece Of Soul Tiger	l	0		Piece Of Soul Tiger (only to sell)
6863	Strong Piece Of Soul Tiger	l	0		Strong Piece Of Soul Tiger (only to sell)
6882	Advanced Bait	l	0		Advanced Bait (only to sell)
6885	Piece Of Soul Dragon	l	0		Piece Of Soul Dragon (only to sell)
6886	Strong Piece Of Soul Dragon	l	0		Strong Piece Of Soul Dragon (only to sell)
6892	Invasion Plan	l	1		Invasion Plan (only to sell)
6893	Human's Cookbook	l	1		Human's Cookbook (only to sell)
6894	Champion Badge	l	1		Champion Badge (only to sell)
6895	Processed Ancient Rune	l	0		Processed Ancient Rune (only to sell)
6896	Processed Mystic Rune	l	0		Processed Mystic Rune (only to sell)
6897	Blue Whale	l	0		Blue Whale (only to sell)
6898	Whale	l	0		Whale (only to sell)
6899	Giant Octopus	l	0		Giant Octopus (only to sell)
6900	Giant Squid	l	0		Giant Squid (only to sell)
6901	Sturgeon	l	0		Sturgeon (only to sell)
6902	King Lobster	l	0		King Lobster (only to sell)
6903	King Earthworm	l	0		King Earthworm (only to sell)
6904	Piece Of Soul Snake	l	0		Piece Of Soul Snake (only to sell)
6905	Broken Magic Stone	l	0		Broken Magic Stone (only to sell)
6907	Piece Of Soul Horse	l	0		Piece Of Soul Horse (only to sell)
6909	Actinidia Cat Fruit	l	0		Actinidia Cat Fruit (no shop buys it)
6912	Piece Of Soul Sheep	l	0		Piece Of Soul Sheep (only to sell)
6913	Holy Rosary	l	0		Holy Rosary (no shop buys it)
6914	Black Horn	l	0		Black Horn (only to sell)
6915	Captured Soul	l	0		Captured Soul (only to sell)
6916	Piece Of Soul Monkey	l	0		Piece Of Soul Monkey (only to sell)
6917	Piece Of Soul Chicken	l	0		Piece Of Soul Chicken (only to sell)
6919	Honor Token	m	0		Honor Token (material for Noblesse Attack Ring, Noblesse Attack Manteau and 41 more)
6920	Rune Magic Powder	l	1		Rune Magic Powder (only to sell)
6921	Dehumidifiers	l	1		Dehumidifiers (only to sell)
6922	Sandpaper	l	1		Sandpaper (only to sell)
6923	Bright Fire Lights	l	1		Bright Fire Lights (only to sell)
6924	Red Eye	l	1		Red Eye (only to sell)
6925	Letter Of Prisoner	l	0		Letter Of Prisoner (only to sell)
6926	Rune-Midgarts History Book	l	0		Rune-Midgarts History Book (only to sell)
6927	Stone That Contained Sea	l	0		Stone That Contained Sea (only to sell)
6928	Poring Scourer	l	0		Poring Scourer (only to sell)
6929	Letter With Stamped Seal	l	0		Letter With Stamped Seal (only to sell)
6930	Samples New Business Items	l	0		Samples New Business Items (only to sell)
6931	Secret Documents	l	0		Secret Documents (only to sell)
6932	Rare Book	l	0		Rare Book (only to sell)
6933	Banquet Invitation Letter	l	0		Banquet Invitation Letter (only to sell)
6934	Magnificent Dish	l	100		Magnificent Dish (only to sell)
6935	High-Class Dish	l	0		High-Class Dish (only to sell)
6936	Cold Core	l	1		Cold Core (only to sell)
6937	Silicone Shell	l	1		Silicone Shell (only to sell)
6938	Hedgehog Picks	l	1		Hedgehog Picks (only to sell)
6939	Worn-Out Belt	l	1		Worn-Out Belt (only to sell)
6940	Moving Black Material	l	1		Moving Black Material (only to sell)
6941	Fragments Valkyrie Power	l	1		Fragments Valkyrie Power (only to sell)
6942	Will Master	l	1		Will Master (only to sell)
6953	Ramor Refine Ticket	l	0		Ramor Refine Ticket (no shop buys it)
6954	Piece Of Soul Dog	l	0		Piece Of Soul Dog (only to sell)
6955	Piece Of Soul Pig	l	0		Piece Of Soul Pig (only to sell)
6956	Captured Sheep	l	0		Captured Sheep (only to sell)
6957	Lamb Fleece	l	0		Lamb Fleece (only to sell)
6958	Lamb Horns	l	0		Lamb Horns (only to sell)
6960	Sky Fortress Key	l	1		Sky Fortress Key (only to sell)
6961	Huge Metal Scrap	l	100		Huge Metal Scrap (only to sell)
6962	Old Fuel	l	10		Old Fuel (only to sell)
6963	HP Absorption Stone (Garment)	l	10		HP Absorption Stone (Garment) (only to sell)
6964	SP Absorption Stone (Garment)	l	10		SP Absorption Stone (Garment) (only to sell)
6999	HP Absorption Stone (Upper)	l	10		HP Absorption Stone (Upper) (only to sell)
7001	Mould Powder	l	1		Mould Powder (only to sell)
7002	Ogre Tooth	m	1		Ogre Tooth (material for arrows and Othila Rune)
7003	Anolian Skin	m	1		Anolian Skin (material for Steamed Alligator with Vegetable and Pyrexia)
7004	Mud Lump	l	1		Mud Lump (only to sell)
7005	Skull	l	1		Skull (only to sell)
7006	Wing of Red Bat	m	1		Wing of Red Bat (material for Steamed Bat Wing in Pumpkin)
7007	Claw of Rat	l	1		Claw of Rat (only to sell)
7008	Stiff Horn	m	1		Stiff Horn (material for arrows)
7009	Glitter Shell	l	1		Glitter Shell (only to sell)
7010	Tail of Steel Scorpion	m	1		Tail of Steel Scorpion (material for arrows)
7011	Claw of Monkey	l	1		Claw of Monkey (only to sell)
7012	Tough Scalelike Stem	l	1		Tough Scalelike Stem (only to sell)
7013	Coral Reef	l	1		Coral Reef (only to sell)
7014	Old Portrait	m	10		Old Portrait (material for No Recipient)
7015	Bookclip in Memory	l	2		Bookclip in Memory (only to sell)
7016	Spoon Stub	l	2		Spoon Stub (only to sell)
7017	Executioner's Mitten	l	3		Executioner's Mitten (only to sell)
7018	Young Twig	m	1		Young Twig (material for arrows)
7019	Loki's Whispers	m	1		Loki's Whispers (material for arrows)
7020	Mother's Nightmare	m	1		Mother's Nightmare (material for arrows)
7021	Foolishness of the Blind	m	1		Foolishness of the Blind (material for arrows)
7022	Old Hilt	m	3		Old Hilt (material for arrows)
7023	Blade Lost in Darkness	m	4		Blade Lost in Darkness (material for arrows)
7024	Bloody Edge	m	4		Bloody Edge (material for arrows)
7025	Lucifer's Lament	m	5		Lucifer's Lament (material for arrows)
7026	Key of Clock Tower	m	3		Key of Clock Tower (material for arrows)
7027	Key of Underground	m	3		Key of Underground (material for arrows)
7030	Claw of Desert Wolf	m	1		Claw of Desert Wolf (material for Thurisaz Rune)
7031	Old Frying Pan	m	1		Old Frying Pan (material for Fried Grasshopper Legs, Fried Monkey Tails and 3 more)
7032	Piece of Egg Shell	l	1		Piece of Egg Shell (only to sell)
7033	Poison Spore	m	1		Poison Spore (material for Poison Bottle, Alcohol and 2 more)
7034	Red Stocking	l	1		Red Stocking (only to sell)
7035	Matchstick	m	1		Matchstick (material for arrows)
7036	Fang of Hatii	m	1		Fang of Hatii (material for arrows)
7038	Yarn	l	1		Yarn (only to sell)
7041	Fine Grit	l	1		Fine Grit (only to sell)
7043	Fine Sand	l	1		Fine Sand (only to sell)
7047	Alice's Apron	l	1		Alice's Apron (only to sell)
7048	Talon of Griffon	l	1		Talon of Griffon (only to sell)
7049	Stone	m	3		Stone (used by Throw Stone)
7050	Cotton Mat	l	1		Cotton Mat (only to sell)
7051	Silk Mat	l	1		Silk Mat (only to sell)
7052	Old Papers	l	1		Old Papers (only to sell)
7053	Cyfar	l	1		Cyfar (only to sell)
7054	Brigan	m	1		Brigan (used by FAW - Magic Decoy)
7055	Animal Poop	l	5		Animal Poop (only to sell)
7062	Broken Turtle Shell	l	1		Broken Turtle Shell (only to sell)
7063	Soft Feather	l	1		Soft Feather (only to sell)
7064	Wing of Dragonfly	l	1		Wing of Dragonfly (only to sell)
7065	Sea-Otter Fur	l	1		Sea-Otter Fur (only to sell)
7066	Ice Cubic	m	1		Ice Cubic (material for arrows, Lutie Cold Noodle and Hwergelmir's Tonic)
7067	Stone Fragment	m	1		Stone Fragment (material for arrows)
7068	Burnt Tree	m	1		Burnt Tree (material for arrows)
7069	Destroyed Armor	m	1		Destroyed Armor (material for arrows and Nauthiz Rune)
7070	Broken Shell	l	1		Broken Shell (only to sell)
7071	Tattered Clothes	l	1		Tattered Clothes (only to sell)
7072	Old Shuriken	l	1		Old Shuriken (only to sell)
7093	Cogwheel	l	1		Cogwheel (only to sell)
7094	Fragment	l	1		Fragment (only to sell)
7095	Metal Fragment	l	1		Metal Fragment (only to sell)
7096	Lava	l	1		Lava (only to sell)
7097	Burning Heart	m	1		Burning Heart (material for arrows and Isa Rune)
7098	Live Coal	m	1		Live Coal (material for arrows and Whole Roast)
7099	Worn-out Magic Scroll	m	1		Worn-out Magic Scroll (material for Nauthiz Rune)
7100	Sharp Leaf	m	1		Sharp Leaf (material for arrows, Green Salad and Cooked Nine Tail's Tails)
7101	Peco Peco Feather	l	1		Peco Peco Feather (only to sell)
7102	Nightmare	l	1		Nightmare (only to sell)
7103	Unknown Liquid Bottle	l	1		Unknown Liquid Bottle (only to sell)
7104	False Angel Wing	l	1		False Angel Wing (only to sell)
7105	False Heaven Ring	l	1		False Heaven Ring (only to sell)
7106	Antelope Horn	l	1		Antelope Horn (only to sell)
7107	Antelope Skin	l	1		Antelope Skin (only to sell)
7108	Piece of Shield	m	1		Piece of Shield (material for arrows)
7109	Shining Spear Blade	m	1		Shining Spear Blade (material for arrows)
7110	Broken Sword	l	1		Broken Sword (only to sell)
7111	Slick Paper	l	1		Slick Paper (only to sell)
7112	Sharp Paper	l	1		Sharp Paper (only to sell)
7113	Broken Pharaoh Emblem	l	1		Broken Pharaoh Emblem (only to sell)
7114	Masque of Tutankhamen	l	1		Masque of Tutankhamen (only to sell)
7115	Harpy Feather	l	1		Harpy Feather (only to sell)
7116	Harpy Talon	l	1		Harpy Talon (only to sell)
7117	Torn Magic Book	l	1		Torn Magic Book (only to sell)
7118	Torn Scroll	l	1		Torn Scroll (only to sell)
7119	Bacillus	m	1		Bacillus (material for Hwergelmir's Tonic)
7120	Burning Horseshoe	m	1		Burning Horseshoe (material for arrows)
7121	Honey Pot	l	1		Honey Pot (only to sell)
7122	Burning Hair	l	1		Burning Hair (only to sell)
7123	Dragon Skin	m	1		Dragon Skin (material for arrows, Ascending Dragon Soup and Hagalaz Rune)
7124	Sand Clump	l	1		Sand Clump (only to sell)
7125	Scorpion Claw	m	1		Scorpion Claw (material for Steamed Desert Scorpions)
7126	Large Jellopy	m	1		Large Jellopy (material for Earthproof Potion)
7127	Alcohol Creation Guide	m	1		Alcohol Creation Guide (material for Alcohol)
7128	Bottle Grenade Creation Guide	m	1		Bottle Grenade Creation Guide (material for Bottle Grenade)
7129	Acid Bottle Creation Guide	m	1		Acid Bottle Creation Guide (material for Acid Bottle)
7130	Plant Bottle Creation Guide	m	1		Plant Bottle Creation Guide (material for Plant Bottle)
7131	Marine Sphere Creation Guide	m	1		Marine Sphere Creation Guide (material for Marine Sphere Bottle)
7132	Glistening Coat Creation Guide	m	1		Glistening Coat Creation Guide (material for Glistening Coat)
7133	Slim Potion Creation Guide	m	1		Slim Potion Creation Guide (material for Slim Red Potion, Slim Yellow Potion and Slim White Potion)
7134	Medicine Bowl	m	1		Medicine Bowl (material for Paralyze, Leech End and 6 more · used by Pharmacy and Twilight Pharmacy)
7135	Bottle Grenade	m	1		Bottle Grenade (used by Demonstration and Acid Demonstration)
7136	Acid Bottle	m	1		Acid Bottle (used by Acid Terror and Acid Demonstration)
7137	Plant Bottle	m	1		Plant Bottle (used by Bio Cannibalize and Create Auto-attack Device)
7138	Marine Sphere Bottle	m	1		Marine Sphere Bottle (used by Summon Marine Sphere)
7139	Glistening Coat	m	1		Glistening Coat (used by Chemical Protection)
7140	Seed of Life	m	1		Seed of Life (material for Embryo and Homunculus Nutritional Supplement · used by Call Homunculus)
7141	Morning Dew of Yggdrasil	m	1		Morning Dew of Yggdrasil (material for Embryo)
7142	Embryo	m	1		Embryo (used by Call Homunculus)
7143	Glass Tube	m	1		Glass Tube (material for Embryo)
7144	Potion Creation Guide	m	1		Potion Creation Guide (material for Red Potion, Yellow Potion and 6 more)
7149	Yellow Plate	l	1		Yellow Plate (only to sell)
7150	Piece of Bamboo	m	1		Piece of Bamboo (material for arrows)
7151	Oil Paper	l	1		Oil Paper (only to sell)
7152	Glossy Hair	l	1		Glossy Hair (only to sell)
7153	Worn-out Kimono	l	1		Worn-out Kimono (only to sell)
7154	Poisonous Powder	l	1		Poisonous Powder (only to sell)
7155	Poisonous Toad Skin	m	1		Poisonous Toad Skin (material for arrows and Paralyze)
7156	Broken Shuriken	l	1		Broken Shuriken (only to sell)
7157	Dark Mask	l	1		Dark Mask (only to sell)
7158	Broken Liquor Jar	l	1		Broken Liquor Jar (only to sell)
7159	Tengu Nose	l	1		Tengu Nose (only to sell)
7161	Black Bear Skin	l	1		Black Bear Skin (only to sell)
7162	Cloud Crumb	l	1		Cloud Crumb (only to sell)
7163	Hard Feeler	m	1		Hard Feeler (material for arrows)
7164	Solid Peach	m	1		Solid Peach (material for arrows and Peach Cake)
7165	Transparent Celestial Robe	l	1		Transparent Celestial Robe (only to sell)
7166	Soft Silk	l	1		Soft Silk (only to sell)
7167	Strange Steel Piece	l	1		Strange Steel Piece (only to sell)
7168	Giant Butterfly Wing	l	1		Giant Butterfly Wing (only to sell)
7169	Ba Gua	l	1		Ba Gua (only to sell)
7170	Tuxedo	l	1		Tuxedo (only to sell)
7171	Leopard Skin	l	1		Leopard Skin (only to sell)
7172	Leopard Claw	m	1		Leopard Claw (material for arrows)
7182	Cacao	m	2		Cacao (material for Chocolate Mousse Cake)
7186	Thin Trunk	l	1		Thin Trunk (only to sell)
7187	Festival Mask	l	1		Festival Mask (only to sell)
7188	Brown Root	m	1		Brown Root (material for Awfully Bitter Bracer)
7189	Wooden Heart	l	1		Wooden Heart (only to sell)
7190	Solid Husk	l	1		Solid Husk (only to sell)
7192	Vane	l	1		Vane (only to sell)
7193	Sprout	l	1		Sprout (only to sell)
7194	Soft Blade of Grass	m	1		Soft Blade of Grass (material for Seasoned Jellyfish and Assorted Shish Kebob)
7195	Slingshot	l	1		Slingshot (only to sell)
7196	Shoulder Protector	l	1		Shoulder Protector (only to sell)
7197	Tough Vines	l	1		Tough Vines (only to sell)
7198	Huge Leaf	m	1		Huge Leaf (material for Green Salad and Fried Scorpion Tails)
7200	Elastic Band	l	1		Elastic Band (only to sell)
7201	Log	l	1		Log (only to sell)
7202	Pincher of Beetle	l	1		Pincher of Beetle (only to sell)
7203	Strong Branch	l	1		Strong Branch (only to sell)
7204	Gunpowder	l	1		Gunpowder (only to sell)
7205	Piece of Black Cloth	l	1		Piece of Black Cloth (only to sell)
7206	Black Cat Doll	l	1		Black Cat Doll (only to sell)
7207	Old Manteau	l	1		Old Manteau (only to sell)
7208	Rusty Kitchen Knife	l	1		Rusty Kitchen Knife (only to sell)
7209	Helm of Dullahan	l	1		Helm of Dullahan (only to sell)
7210	Armor Piece of Dullahan	m	1		Armor Piece of Dullahan (material for arrows and Berkana Rune)
7211	Fragment of Rossata Stone	l	1		Fragment of Rossata Stone (only to sell)
7212	Hung Doll	l	1		Hung Doll (only to sell)
7213	Needle Packet	l	1		Needle Packet (only to sell)
7214	Bat Cage	l	1		Bat Cage (only to sell)
7215	Broken Needle	l	1		Broken Needle (only to sell)
7216	Red Muffler	l	1		Red Muffler (only to sell)
7217	Spool	l	1		Spool (only to sell)
7218	Decomposed Rope	l	1		Decomposed Rope (only to sell)
7219	Striped Sock	l	1		Striped Sock (only to sell)
7220	Ectoplasm	l	1		Ectoplasm (only to sell)
7221	Tangled Chains	m	1		Tangled Chains (material for arrows and Wyrd Rune)
7222	Wooden Gnarl	l	1		Wooden Gnarl (only to sell)
7223	Contorted Self-Portrait	l	1		Contorted Self-Portrait (only to sell)
7225	Pumpkin Lantern	l	1		Pumpkin Lantern (only to sell)
7226	Pellet	l	1		Pellet (only to sell)
7228	Gold Bullion	l	30		Gold Bullion (only to sell)
7229	Silver Bullion	l	30		Silver Bullion (only to sell)
7230	Platinum Bullion	l	30		Platinum Bullion (only to sell)
7231	Gold Ore	l	15		Gold Ore (only to sell)
7232	Silver Ore	l	15		Silver Ore (only to sell)
7233	Mithril Ore	l	15		Mithril Ore (only to sell)
7262	Folding Fan of Cat Ghost	l	1		Folding Fan of Cat Ghost (only to sell)
7263	Cat's Eye	m	1		Cat's Eye (material for arrows)
7264	Dry Sand	l	1		Dry Sand (only to sell)
7265	Dragon Horn	l	1		Dragon Horn (only to sell)
7266	Denture from Dragon Mask	l	1		Denture from Dragon Mask (only to sell)
7267	Tiger Panty	l	1		Tiger Panty (only to sell)
7268	Little Ghost Doll	l	1		Little Ghost Doll (only to sell)
7269	Pinafore	l	1		Pinafore (only to sell)
7270	Nursing Bottle	l	1		Nursing Bottle (only to sell)
7272	Rice Ball Doll	l	1		Rice Ball Doll (only to sell)
7277	Munak Doll	l	1		Munak Doll (only to sell)
7279	Vita500 Lid	l	1		Vita500 Lid (only to sell)
7285	Holy Threads	l	1		Holy Threads (only to sell)
7286	Red Chile	m	1		Red Chile (material for Bomber Steak and Chile Shrimp Gratin)
7287	Holier Threads	l	1		Holier Threads (only to sell)
7288	Engagement Ring	l	1		Engagement Ring (only to sell)
7289	Peridot	l	10		Peridot (only to sell)
7290	Phlogopite	l	10		Phlogopite (only to sell)
7291	Agate	l	10		Agate (only to sell)
7292	Muscovite	l	10		Muscovite (only to sell)
7293	Rose Quartz	l	10		Rose Quartz (only to sell)
7294	Turquoise	l	10		Turquoise (only to sell)
7295	Citrin	l	10		Citrin (only to sell)
7296	Pyroxene	l	10		Pyroxene (only to sell)
7297	Biotite	l	10		Biotite (only to sell)
7298	Fig Leaf	m	1		Fig Leaf (material for Giant Burito and Strawberry Flavored Rice Ball)
7299	Straw Basket	l	1		Straw Basket (only to sell)
7300	Gemstone	l	1		Gemstone (only to sell)
7301	Tassel	l	1		Tassel (only to sell)
7302	Krathong	l	1		Krathong (only to sell)
7310	Free Ticket for Peco Ride	l	1		Free Ticket for Peco Ride (only to sell)
7311	Free Ticket for Flyship	l	0		Free Ticket for Flyship (only to sell)
7312	Jubilee	l	1		Jubilee (only to sell)
7313	Witch's Medal	l	0		Witch's Medal (only to sell)
7314	The Sign	l	0		The Sign (no shop buys it)
7315	Dark Crystal Fragment	m	1		Dark Crystal Fragment (material for arrows)
7316	Insect Leg	m	1		Insect Leg (material for arrows)
7317	Rusty Screw	l	1		Rusty Screw (only to sell)
7318	Old Pick	m	1		Old Pick (material for arrows)
7319	Used Iron Plate	m	1		Used Iron Plate (material for arrows)
7320	Dust Pollutant	l	1		Dust Pollutant (only to sell)
7321	Crystal Fragment	m	1		Crystal Fragment (material for arrows)
7322	Toxic Gas	l	1		Toxic Gas (only to sell)
7323	Battered Kettle	m	1		Battered Kettle (material for arrows)
7325	Flexible Tube	l	1		Flexible Tube (only to sell)
7326	Fluorescent Liquid	l	1		Fluorescent Liquid (only to sell)
7327	Flashlight	l	1		Flashlight (only to sell)
7331	Heaven Flower	l	1		Heaven Flower (only to sell)
7340	Will of the Darkness	m	5		Will of the Darkness (material for arrows)
7341	Old Pendant	l	0		Old Pendant (no shop buys it)
7342	File Folder	l	0		File Folder (no shop buys it)
7343	Sealed File Folder	l	0		Sealed File Folder (no shop buys it)
7344	Shinokas Case File	l	0		Shinokas Case File (no shop buys it)
7345	Handcuffs	l	1		Handcuffs (only to sell)
7346	Ymir's Heart Piece	l	0		Ymir's Heart Piece (no shop buys it)
7347	Research Chart	l	1		Research Chart (only to sell)
7348	Membership Card	l	1		Membership Card (only to sell)
7349	Archive Permit	l	0		Archive Permit (no shop buys it)
7350	Pass	l	1		Pass (only to sell)
7351	Friend's Diary	l	0		Friend's Diary (no shop buys it)
7352	Transparent Plate	l	1		Transparent Plate (only to sell)
7353	Transparent Plate	l	1		Transparent Plate (only to sell)
7354	Transparent Plate	l	1		Transparent Plate (only to sell)
7355	Transparent Plate	l	1		Transparent Plate (only to sell)
7356	Crest Piece	l	1		Crest Piece (only to sell)
7357	Crest Piece	l	1		Crest Piece (only to sell)
7358	Crest Piece	l	1		Crest Piece (only to sell)
7359	Crest Piece	l	1		Crest Piece (only to sell)
7399	Selamat	l	1		Selamat (only to sell)
7400	Hari	l	1		Hari (only to sell)
7401	Kemerdekaan	l	1		Kemerdekaan (only to sell)
7402	Republik	l	1		Republik (only to sell)
7403	Indonesia	l	1		Indonesia (only to sell)
7404	Ke-60	l	1		Ke-60 (only to sell)
7405	Crushed Can	l	1		Crushed Can (only to sell)
7406	Yuebing	l	1		Yuebing (only to sell)
7407	Yuebing	l	1		Yuebing (only to sell)
7408	Yuebing	l	1		Yuebing (only to sell)
7409	Yuebing	l	1		Yuebing (only to sell)
7410	Yuebing	l	1		Yuebing (only to sell)
7411	Yuebing	l	1		Yuebing (only to sell)
7412	Yuebing	l	1		Yuebing (only to sell)
7413	Yuebing	l	1		Yuebing (only to sell)
7414	Yuebing	l	1		Yuebing (only to sell)
7415	Summoning Stone	l	1		Summoning Stone (only to sell)
7419	Embryo Creation Guide	l	1		Embryo Creation Guide (only to sell)
7433	Blank Scroll	m	1		Blank Scroll (material for Fire Elemental Converter, Water Elemental Converter and 2 more)
7434	Elemental Potion Creation Guide	m	1		Elemental Potion Creation Guide (material for Fireproof Potion, Coldproof Potion and 2 more)
7435	Golden Ornament	m	1		Golden Ornament (material for arrows)
7436	Fragment of Agony	l	1		Fragment of Agony (only to sell)
7437	Fragment of Misery	l	1		Fragment of Misery (only to sell)
7438	Fragment of Hatred	l	1		Fragment of Hatred (only to sell)
7439	Fragment of Despair	l	1		Fragment of Despair (only to sell)
7440	Red Feather	l	1		Red Feather (only to sell)
7441	Blue Feather	l	1		Blue Feather (only to sell)
7442	Cursed Seal	m	1		Cursed Seal (material for arrows)
7443	Three-Headed Dragon's Head	l	1		Three-Headed Dragon's Head (only to sell)
7444	Treasure Box	l	1		Treasure Box (only to sell)
7445	Green Bijou	m	1		Green Bijou (material for arrows)
7446	Blue Bijou	m	1		Blue Bijou (material for arrows)
7447	Red Bijou	m	1		Red Bijou (material for arrows)
7448	Yellow Bijou	m	1		Yellow Bijou (material for arrows)
7449	Bloody Page	l	1		Bloody Page (only to sell)
7450	Skeletal Armor Piece	m	1		Skeletal Armor Piece (material for arrows)
7451	Fire Dragon Scale	m	1		Fire Dragon Scale (material for arrows)
7452	Yellow Spice	m	1		Yellow Spice (material for Fruit Mix, Honey Herbal Tea and 8 more)
7453	Sweet Sauce	m	1		Sweet Sauce (material for Clam Soup, Tentacle Cheese Gratin and 13 more)
7454	Savory Sauce	m	1		Savory Sauce (material for Seasoned Sticky Webfoot, Smooth Noodle and 5 more)
7455	Spicy Sauce	m	1		Spicy Sauce (material for Bomber Steak, Lutie Cold Noodle and 13 more)
7456	Red Spice	m	1		Red Spice (material for Spicy Fried Bao, Red Mushroom Wine and 4 more)
7457	Cooking Oil	m	1		Cooking Oil (material for Fried Grasshopper Legs, Fried Monkey Tails and 2 more)
7458	Fortune Horn	l	1		Fortune Horn (only to sell)
7459	Idul Fitri Card	l	1		Idul Fitri Card (only to sell)
7460	Niflheim Express Ticket	l	1		Niflheim Express Ticket (only to sell)
7472	Level 1 Cookbook	m	1		Level 1 Cookbook (material for Fried Grasshopper Legs, Grape Juice Herbal Tea and 4 more)
7473	Level 2 Cookbook	m	1		Level 2 Cookbook (material for Seasoned Sticky Webfoot, Assorted Seafood and 4 more)
7474	Level 3 Cookbook	m	1		Level 3 Cookbook (material for Fruit Mix, Honey Herbal Tea and 4 more)
7475	Level 4 Cookbook	m	1		Level 4 Cookbook (material for Morocc Fruit Wine, Seasoned Jellyfish and 4 more)
7476	Level 5 Cookbook	m	1		Level 5 Cookbook (material for Mastela Fruit Wine, Lutie Lady's Pancake and 4 more)
7477	Level 6 Cookbook	m	1		Level 6 Cookbook (material for Shiny Marinade Beef, Red Mushroom Wine and 4 more)
7478	Level 7 Cookbook	m	1		Level 7 Cookbook (material for Whole Roast, Special Royal Jelly Herbal Tea and 4 more)
7479	Level 8 Cookbook	m	1		Level 8 Cookbook (material for Bearfoot Special, Royal Family Tea and 4 more)
7480	Level 9 Cookbook	m	1		Level 9 Cookbook (material for Tendon Satay, Tristan XII and 4 more)
7481	Level 10 Cookbook	m	1		Level 10 Cookbook (material for Steamed Tongue, Dragon Breath Cocktail and 4 more)
7482	Pot	m	1		Pot (material for Steamed Bat Wing in Pumpkin, Tendon Satay and 2 more)
7507	Solid Iron Piece	l	1		Solid Iron Piece (only to sell)
7510	Valhalla's Flower	m	1		Valhalla's Flower (material for arrows)
7511	Rune of Darkness	m	1		Rune of Darkness (material for arrows)
7512	Burnt Part	l	1		Burnt Part (only to sell)
7513	Pocket Watch	l	1		Pocket Watch (only to sell)
7514	Monster Ticket	l	0		Monster Ticket (only to sell)
7515	Prize Medal	l	0		Prize Medal (only to sell)
7517	Gold Coin	l	10		Gold Coin (only to sell)
7521	Flame Stone	m	0.1		Flame Stone (material for Flame Stone Bundle · used by Blaze Shield and Exploding Dragon)
7522	Ice Stone	m	0.1		Ice Stone (material for Ice Stone Bundle · used by Watery Evasion and Snow Flake Draft)
7523	Wind Stone	m	0.1		Wind Stone (material for Wind Stone Bundle · used by Lightning Jolt and First Wind)
7524	Shadow Orb	m	0.1		Shadow Orb (material for Shadow Orb Bundle · used by Mirror Image and Empty Shadow)
7525	Summer Festival Ticket	l	1		Summer Festival Ticket (only to sell)
7526	Manuscript Paper	l	0		Manuscript Paper (only to sell)
7547	Soccer Ball	l	1		Soccer Ball (only to sell)
7548	Soccer Shoes	l	1		Soccer Shoes (only to sell)
7549	Brazilian Flag	l	1		Brazilian Flag (only to sell)
7550	6.13 Ticket	l	1		6.13 Ticket (only to sell)
7551	6.18 Ticket	l	1		6.18 Ticket (only to sell)
7552	6.22 Ticket	l	1		6.22 Ticket (only to sell)
7561	Glacial Heart	m	1		Glacial Heart (material for arrows)
7562	Ice Scale	m	1		Ice Scale (material for arrows)
7563	Bloody Rune	l	1		Bloody Rune (only to sell)
7564	Rotten Meat	l	1		Rotten Meat (only to sell)
7565	Sticky Poison	m	1		Sticky Poison (material for Toxin and Venom Bleed)
7566	Will of Red Darkness	m	1		Will of Red Darkness (material for arrows)
7567	Suspicious Hat	l	1		Suspicious Hat (only to sell)
7568	White Mask	l	1		White Mask (only to sell)
7575	Red Jewel	l	0		Red Jewel (no shop buys it)
7576	Blue Jewel	l	0		Blue Jewel (no shop buys it)
7577	Yellow Jewel	l	5		Yellow Jewel (only to sell)
7578	Countermagic Crystal	l	1		Countermagic Crystal (only to sell)
7579	Silk Handkerchief of Zhi Nu	l	1		Silk Handkerchief of Zhi Nu (only to sell)
7580	Black Marble	l	1		Black Marble (only to sell)
7581	Celebration Document	l	1		Celebration Document (only to sell)
7582	Jewel of Destruction	l	1		Jewel of Destruction (only to sell)
7583	Evil Mind	l	1		Evil Mind (only to sell)
7584	Guard's First Proof	l	1		Guard's First Proof (only to sell)
7585	Guard's Second Proof	l	1		Guard's Second Proof (only to sell)
7586	Guard's Third Proof	l	1		Guard's Third Proof (only to sell)
7587	Guard's Fourth Proof	l	1		Guard's Fourth Proof (only to sell)
7588	IPOD Coupon	l	1		IPOD Coupon (only to sell)
7589	Lettered Moon Snack 01	l	1		Lettered Moon Snack 01 (only to sell)
7590	Lettered Moon Snack 02	l	1		Lettered Moon Snack 02 (only to sell)
7591	Lettered Moon Snack 03	l	1		Lettered Moon Snack 03 (only to sell)
7592	Lettered Moon Snack 04	l	1		Lettered Moon Snack 04 (only to sell)
7593	Lettered Moon Snack 05	l	1		Lettered Moon Snack 05 (only to sell)
7594	Sonia's Letter	l	1		Sonia's Letter (only to sell)
7595	Special Sword	l	1		Special Sword (only to sell)
7596	Special Shield	l	1		Special Shield (only to sell)
7597	Magic Stone	l	1		Magic Stone (only to sell)
7607	Neck of Demon Dragon	l	1		Neck of Demon Dragon (only to sell)
7608	Premium Ticket	l	1		Premium Ticket (only to sell)
7610	Food Exchange Ticket	l	1		Food Exchange Ticket (only to sell)
7611	Symbol of Fox	l	10		Symbol of Fox (only to sell)
7612	Heart of Queen Fox	l	10		Heart of Queen Fox (only to sell)
7614	Wrapping Paper	l	1		Wrapping Paper (only to sell)
7615	MVP Voucher	l	1		MVP Voucher (only to sell)
7616	Miniboss Voucher	l	1		Miniboss Voucher (only to sell)
7617	Monster Voucher	l	1		Monster Voucher (only to sell)
7618	Monster Crystal	l	10		Monster Crystal (only to sell)
7619	Enriched Elunium	m	1		Enriched Elunium (for refining)
7620	Enriched Oridecon	m	1		Enriched Oridecon (for refining)
7621	Token Of Siegfried	l	1		Token Of Siegfried (no shop buys it)
7624	Spring Stanza23	l	1		Spring Stanza23 (only to sell)
7626	Bubble Gum Token	l	1		Bubble Gum Token (only to sell)
7635	Incense Bag	l	0		Incense Bag (only to sell)
7640	Butterfly Hair Decoration	l	1		Butterfly Hair Decoration (only to sell)
7641	Medical Cure Box	l	0		Medical Cure Box (only to sell)
7642	Bloody Coin	l	0		Bloody Coin (only to sell)
7643	Bloody Letter	l	1		Bloody Letter (only to sell)
7644	Unsent Letter	l	0		Unsent Letter (only to sell)
7646	RO Luk Bookmark	l	1		RO Luk Bookmark (only to sell)
7648	Snake Bookmark	l	1		Snake Bookmark (only to sell)
7649	Big Luk Bookmark	l	1		Big Luk Bookmark (only to sell)
7651	Mystery Egg	l	1		Mystery Egg (only to sell)
7663	Full Metal Jacket	m	0.1		Full Metal Jacket (material for Full Metal Jacket Case · used by Mass Spiral)
7664	Grenade Launcher	m	0.1		Grenade Launcher (material for Projectile Mine Case · used by Howling Mine)
7665	Dragon Tail Missile	m	0.1		Dragon Tail Missile (material for Dragon Tail Missile Case · used by Dragon Tail)
7666	Time Travel Scroll	l	0		Time Travel Scroll (only to sell)
7667	Abandoned Machine	l	0		Abandoned Machine (only to sell)
7668	Clean Bandage	l	0		Clean Bandage (only to sell)
7669	Rubbing Alchohol	l	0		Rubbing Alchohol (only to sell)
7670	Sour Grass	l	0		Sour Grass (only to sell)
7671	First Aid Kit	l	0		First Aid Kit (only to sell)
7672	Relief Food	l	0		Relief Food (only to sell)
7674	Mysterious Ingredient	l	0		Mysterious Ingredient (only to sell)
7685	Sweet and Sour Melon	l	1		Sweet and Sour Melon (only to sell)
7690	Special Exchange Coupons	l	0		Special Exchange Coupons (no shop buys it)
7701	Soul	l	1		Soul (only to sell)
7702	Special Cogwheel	l	1		Special Cogwheel (only to sell)
7703	Piece of Cogwheel	l	1		Piece of Cogwheel (only to sell)
7704	Broken Thermometer	l	0		Broken Thermometer (no shop buys it)
7705	Note of Geologist	l	0		Note of Geologist (no shop buys it)
7706	Broken Carrot Juice	l	4		Broken Carrot Juice (only to sell)
7707	Broken Banana Juice	l	4		Broken Banana Juice (only to sell)
7708	Broken Apple Juice	l	4		Broken Apple Juice (only to sell)
7709	Broken Grape Juice	l	4		Broken Grape Juice (only to sell)
7710	Black Gemstone	l	3		Black Gemstone (only to sell)
7720	Gold Coin	l	1		Gold Coin (only to sell)
7721	Treasure Box	l	50		Treasure Box (only to sell)
7722	Debt Note	l	0		Debt Note (no shop buys it)
7723	Diamond of Ruin	l	0		Diamond of Ruin (no shop buys it)
7724	Forbidden Secret Art	l	0		Forbidden Secret Art (no shop buys it)
7725	Unlucky Emerald	l	0		Unlucky Emerald (no shop buys it)
7726	Token of King	l	0		Token of King (no shop buys it)
7729	Rok Star Badge	l	10		Rok Star Badge (only to sell)
7742	Kaong	l	1		Kaong (only to sell)
7743	Gulaman	l	1		Gulaman (only to sell)
7744	Leche Flan	l	1		Leche Flan (only to sell)
7745	Ube Jam	l	1		Ube Jam (only to sell)
7746	Sago	l	1		Sago (only to sell)
7747	Langka	l	1		Langka (only to sell)
7748	Sweet Beans	l	1		Sweet Beans (only to sell)
7749	Sweet Bananas	l	1		Sweet Bananas (only to sell)
7750	Macapuno	l	1		Macapuno (only to sell)
7751	Old White Cloth	l	1		Old White Cloth (only to sell)
7752	Clattering Skull	m	1		Clattering Skull (material for arrows)
7753	Broken Farming Utensil	m	1		Broken Farming Utensil (material for arrows)
7754	Broken Crown	l	1		Broken Crown (only to sell)
7755	Research Note	l	0		Research Note (no shop buys it)
7756	Sealed Book	l	1		Sealed Book (only to sell)
7757	Mithril	l	10		Mithril (only to sell)
7758	Star Crystal	l	10		Star Crystal (only to sell)
7759	Geologist's Report	l	0		Geologist's Report (no shop buys it)
7760	Yaga's Magic Book	l	1		Yaga's Magic Book (only to sell)
7761	Magic Gourd Bottle	l	1		Magic Gourd Bottle (only to sell)
7762	Yaga's Pestle	l	1		Yaga's Pestle (only to sell)
7763	Sticky Herb	l	1		Sticky Herb (no shop buys it)
7764	High Strength Adhesive	l	1		High Strength Adhesive (no shop buys it)
7765	Baba Yaga's Secret Medicine	l	1		Baba Yaga's Secret Medicine (no shop buys it)
7766	Bok Choy	l	1		Bok Choy (no shop buys it)
7767	Green Maiden's Cake	l	1		Green Maiden's Cake (no shop buys it)
7795	Mammi's Photo Album	l	1		Mammi's Photo Album (only to sell)
7796	Author's Autograph	l	1		Author's Autograph (only to sell)
7797	Author's Memo	l	1		Author's Memo (only to sell)
7798	Fragment of Darkness	l	1		Fragment of Darkness (only to sell)
7799	Crystal of Darkness	l	1		Crystal of Darkness (only to sell)
7821	Green Apple	l	1		Green Apple (no shop buys it)
7822	Whole Barbecue	l	1		Whole Barbecue (no shop buys it)
7823	Meat Veg Skewer	l	1		Meat Veg Skewer (no shop buys it)
7824	Spirit Liquor	l	1		Spirit Liquor (only to sell)
7825	Heroic Stone	l	1		Heroic Stone (no shop buys it)
7850	Wooden Block	l	10		Wooden Block (only to sell)
7851	Wii Raffle Ticket	l	1		Wii Raffle Ticket (only to sell)
7852	Divx Player Raffle Ticket	l	1		Divx Player Raffle Ticket (only to sell)
7853	iPod nano Raffle Ticket	l	1		iPod nano Raffle Ticket (only to sell)
7854	Comodo Festival Ticket	l	1		Comodo Festival Ticket (only to sell)
7855	Heart	l	1		Heart (only to sell)
7856	Girl's Bouquet	l	5		Girl's Bouquet (only to sell)
7857	Hand-made Kitty Doll	l	3		Hand-made Kitty Doll (only to sell)
7858	Dragonball Yellow	l	1		Dragonball Yellow (only to sell)
7859	Game Ticket	l	10		Game Ticket (only to sell)
7863	Special Gold	l	20		Special Gold (only to sell)
7864	Love Flower	l	1		Love Flower (only to sell)
7865	Gold Pouch	l	0		Gold Pouch (only to sell)
7866	Certificate	l	0		Certificate (only to sell)
7867	Sesame Bag	l	10		Sesame Bag (only to sell)
7868	Fresh Water	l	10		Fresh Water (only to sell)
7869	Rice Pouch	l	10		Rice Pouch (only to sell)
7870	Corn	l	2		Corn (only to sell)
7871	Bean Bag	l	2		Bean Bag (only to sell)
7872	Herb	l	3		Herb (only to sell)
7873	MVP Monster Scroll	l	1		MVP Monster Scroll (only to sell)
7874	Create Monster Scroll	l	1		Create Monster Scroll (only to sell)
7875	Pirate Treasure	l	0		Pirate Treasure (only to sell)
7891	Mug	l	10		Mug (only to sell)
7892	Charcoal	l	1		Charcoal (only to sell)
7893	Sulphur	l	1		Sulphur (only to sell)
7894	Nitrogen Acid	l	1		Nitrogen Acid (only to sell)
7905	Rok Star Badge	l	10		Rok Star Badge (only to sell)
7907	Bobbin Of Goddess	l	1		Bobbin Of Goddess (only to sell)
7914	Ancient Language Document	l	0		Ancient Language Document (no shop buys it)
7918	Fragment Of Memory	l	10		Fragment Of Memory (only to sell)
7919	Festival Ticket	l	1		Festival Ticket (no shop buys it)
7921	Essence Of Dragon	l	1		Essence Of Dragon (only to sell)
7924	Gold Paper	l	1		Gold Paper (only to sell)
7925	Essence of a Powerful Dimension	l	0		Essence of a Powerful Dimension (only to sell)
7926	Incense	l	1		Incense (only to sell)
7927	Candle TW	l	1		Candle TW (only to sell)
7928	Brazil National Flag	l	1		Brazil National Flag (no shop buys it)
7929	Gold Coin	l	1		Gold Coin (no shop buys it)
7931	Poison Kit	m	1		Poison Kit (material for Paralyze, Leech End and 6 more)
7932	Poison Herb Nerium	m	1		Poison Herb Nerium (material for Leech End and Toxin)
7933	Poison Herb Rantana	m	1		Poison Herb Rantana (material for Pyrexia)
7934	Poison Herb Makulata	m	1		Poison Herb Makulata (material for Magic Mushroom)
7935	Poison Herb Seratum	m	1		Poison Herb Seratum (material for Disheart)
7936	Poison Herb Scoporia	m	1		Poison Herb Scoporia (material for Leech End)
7937	Poison Herb Amoena	m	1		Poison Herb Amoena (material for Paralyze)
7938	Light Granule	m	1		Light Granule (material for Nauthiz Rune, Raido Rune and 3 more)
7939	Elder Branch	m	1		Elder Branch (material for Nauthiz Rune, Raido Rune and 7 more)
7940	Special Alloy Trap	m	0.2		Special Alloy Trap (material for Special Alloy Trap Box · used by Electric Shock and Cluster Bomb)
7941	Halloween Ticket	l	0		Halloween Ticket (only to sell)
7944	Sealed Box	l	1		Sealed Box (only to sell)
7946	Gold Ring Of Valentine	l	0		Gold Ring Of Valentine (only to sell)
7947	Silver Ring Of Valentine	l	0		Silver Ring Of Valentine (only to sell)
7948	Box	l	1		Box (only to sell)
7949	Woven Wool	l	0		Woven Wool (only to sell)
7950	Ayothaya Fest Ticket	l	0		Ayothaya Fest Ticket (only to sell)
7951	Golden Tulip Flower	l	0		Golden Tulip Flower (only to sell)
7954	Summer Festival Ticket	l	1		Summer Festival Ticket (only to sell)
7955	Lost Card1	l	0		Lost Card1 (only to sell)
7956	Lost Card2	l	0		Lost Card2 (only to sell)
7957	Lost Card3	l	0		Lost Card3 (only to sell)
7958	Lost Card4	l	0		Lost Card4 (only to sell)
7962	Treasure Map1	l	0		Treasure Map1 (only to sell)
7963	Treasure Map2	l	0		Treasure Map2 (only to sell)
7964	Treasure Map3	l	0		Treasure Map3 (only to sell)
7965	Treasure Map4	l	0		Treasure Map4 (only to sell)
7966	Weird Parchment1	l	0		Weird Parchment1 (only to sell)
7967	Weird Parchment2	l	0		Weird Parchment2 (only to sell)
7968	Weird Parchment3	l	0		Weird Parchment3 (only to sell)
7969	Weird Parchment4	l	0		Weird Parchment4 (only to sell)
7973	Immortality Egg	l	0		Immortality Egg (only to sell)
7974	Illusion Piece	l	0		Illusion Piece (only to sell)
7976	Gf Magic Coin	l	0		Gf Magic Coin (only to sell)
7978	Spring Stanza1	l	1		Spring Stanza1 (only to sell)
7979	Spring Stanza2	l	1		Spring Stanza2 (only to sell)
7980	Spring Stanza3	l	1		Spring Stanza3 (only to sell)
7981	Spring Stanza4	l	1		Spring Stanza4 (only to sell)
7982	Spring Stanza5	l	1		Spring Stanza5 (only to sell)
7983	Spring Stanza6	l	1		Spring Stanza6 (only to sell)
7984	Spring Stanza7	l	1		Spring Stanza7 (only to sell)
7985	Spring Stanza8	l	1		Spring Stanza8 (only to sell)
7986	Spring Stanza9	l	1		Spring Stanza9 (only to sell)
7987	Spring Stanza10	l	1		Spring Stanza10 (only to sell)
7988	Spring Stanza11	l	1		Spring Stanza11 (only to sell)
7989	Spring Stanza12	l	1		Spring Stanza12 (only to sell)
7990	Spring Stanza13	l	1		Spring Stanza13 (only to sell)
7991	Spring Stanza14	l	1		Spring Stanza14 (only to sell)
7992	Spring Stanza15	l	1		Spring Stanza15 (only to sell)
7993	Spring Stanza16	l	1		Spring Stanza16 (only to sell)
7994	Spring Stanza17	l	1		Spring Stanza17 (only to sell)
7995	Spring Stanza18	l	1		Spring Stanza18 (only to sell)
7996	Spring Stanza19	l	1		Spring Stanza19 (only to sell)
7997	Spring Stanza20	l	1		Spring Stanza20 (only to sell)
7998	Spring Stanza21	l	1		Spring Stanza21 (only to sell)
7999	Spring Stanza22	l	1		Spring Stanza22 (only to sell)
11000	History book of Prontera	l	1		History book of Prontera (only to sell)
11001	Adventure Story Vol.1	l	1		Adventure Story Vol.1 (only to sell)
11002	Chef King Orleans Vol.1	l	1		Chef King Orleans Vol.1 (only to sell)
11003	Kafra Legend Vol.1	l	1		Kafra Legend Vol.1 (only to sell)
11004	Old Book	l	1		Old Book (only to sell)
11005	Rune Royal Family Book	l	1		Rune Royal Family Book (only to sell)
11006	Blood Flower Vol.1	l	1		Blood Flower Vol.1 (only to sell)
11007	Blood Flower Vol.2	l	1		Blood Flower Vol.2 (only to sell)
11008	Biographical Dictionary Copy Edition	l	1		Biographical Dictionary Copy Edition (only to sell)
11009	Adventure Story Vol.2	l	1		Adventure Story Vol.2 (only to sell)
11020	Japan Book1	l	1		Japan Book1 (only to sell)
11021	Japan Book2	l	1		Japan Book2 (only to sell)
11022	Mix Cook Book	m	5		Mix Cook Book (material for Savage Full Roast, Cocktail Warg Blood and 4 more)
11023	Increase Stamina Study	m	5		Increase Stamina Study (material for HP Increase Potion (Small), HP Increase Potion (Medium) and HP Increase Potion (Large))
11024	Vital Drink CB	m	5		Vital Drink CB (material for SP Increase Potion (Small), SP Increase Potion (Medium) and SP Increase Potion (Large))
11025	Swordman Book Basic	l	1		Swordman Book Basic (only to sell)
11026	Swordman Book Practice	l	1		Swordman Book Practice (only to sell)
11027	Swrodman Book Misc	l	1		Swrodman Book Misc (only to sell)
11028	Thief Book Basic	l	1		Thief Book Basic (only to sell)
11029	Thief Book Practice	l	1		Thief Book Practice (only to sell)
11030	Thief Book Misc	l	1		Thief Book Misc (only to sell)
11031	Archer Book Basic	l	1		Archer Book Basic (only to sell)
11032	Archer Book Practice	l	1		Archer Book Practice (only to sell)
11033	Archer Book Misc	l	1		Archer Book Misc (only to sell)
11034	Acol Book Basic	l	1		Acol Book Basic (only to sell)
11035	Acol Book Practice	l	1		Acol Book Practice (only to sell)
11036	Acol Book Misc	l	1		Acol Book Misc (only to sell)
11037	Mage Book Basic	l	1		Mage Book Basic (only to sell)
11038	Mage Book Practice	l	1		Mage Book Practice (only to sell)
11039	Mage Book Misc	l	1		Mage Book Misc (only to sell)
11040	Mer Book Basic	l	1		Mer Book Basic (only to sell)
11041	Mer Book Practice	l	1		Mer Book Practice (only to sell)
11042	Mer Book Misc	l	1		Mer Book Misc (only to sell)
11043	TK Book Basic	l	1		TK Book Basic (only to sell)
11044	TK Book Practice	l	1		TK Book Practice (only to sell)
11045	TK Book Misc	l	1		TK Book Misc (only to sell)
11046	Ninja Book Basic	l	1		Ninja Book Basic (only to sell)
11047	Ninja Book Practice	l	1		Ninja Book Practice (only to sell)
11048	Ninja Book Misc	l	1		Ninja Book Misc (only to sell)
11049	Gun Book Basic	l	1		Gun Book Basic (only to sell)
11050	Gun Book Practice	l	1		Gun Book Practice (only to sell)
11051	Gun Book Misc	l	1		Gun Book Misc (only to sell)
11052	SN Book Basic	l	1		SN Book Basic (only to sell)
11053	SN Book Practice	l	1		SN Book Practice (only to sell)
11054	SN Book Misc	l	1		SN Book Misc (only to sell)
11055	Basic Adventure	l	1		Basic Adventure (only to sell)
11056	Elemental Spirit Guide	l	1		Elemental Spirit Guide (only to sell)
11057	February Sweets	l	5		February Sweets (only to sell)
11061	Honor Proof Exchange List	l	1		Honor Proof Exchange List (only to sell)
11575	Lucky Cookie	l	3		Lucky Cookie (no shop buys it)
11576	Lucky Lollipop	l	4		Lucky Lollipop (no shop buys it)
11579	Lucky Candy	l	3		Lucky Candy (no shop buys it)
13200	Bullet (ATK 25)	e	0.1
13201	Surplus Silver Bullet (attacks become Holy, ATK 15)	e	0.2
13202	Surplus Bloody Shell (1% chance: the target gets bleeding on physical attacks, ATK 30)	e	0.2
13203	Surplus Flare Sphere (attacks become Fire, ATK 50)	e	0.5
13204	Surplus Lightning Sphere (attacks become Wind, ATK 50)	e	0.5
13205	Surplus Poison Sphere (attacks become Poison · 5% chance: the target gets poison on physical attacks, ATK 50)	e	0.5
13206	Surplus Blind Sphere (attacks become Shadow · 5% chance: the target gets blind on physical attacks, ATK 50)	e	0.5
13207	Surplus Freezing Sphere (attacks become Water, ATK 50)	e	0.5
13210	Slug Ammunition L (ATK 30)	e	25
13211	Slug Ammunition M (ATK 30)	e	50
13212	Slug Ammunition H (ATK 30)	e	75
13213	Slug Ammunition SH (ATK 30)	e	100
13214	Slug Ammunition XH (ATK 30)	e	120
13215	Armor-Piercing Bullet (attacks become Neutral, ATK 50)	e	0.1
13216	Blazing Bullet (attacks become Fire, ATK 40)	e	0.1
13217	Freezing Bullet (attacks become Water, ATK 40)	e	0.1
13218	Lightning Bullet (attacks become Wind, ATK 40)	e	0.1
13219	Magic Stone Bullet (attacks become Earth, ATK 40)	e	0.1
13220	Purifying Bullet (attacks become Holy, ATK 40)	e	0.1
13221	Silver Bullet (attacks become Holy, ATK 15)	e	0.1
13222	Bloody Shell (1% chance: the target gets bleeding on physical attacks, ATK 30)	e	0.1
13223	Flare Sphere (attacks become Fire, ATK 50)	e	0.5
13224	Lightning Sphere (attacks become Wind, ATK 50)	e	0.5
13225	Poison Sphere (attacks become Poison, ATK 50)	e	0.5
13226	Blind Sphere (attacks become Shadow, ATK 50)	e	0.5
13227	Freezing Sphere (attacks become Water, ATK 50)	e	0.5
13228	Flare Bullet (attacks become Fire, ATK 20)	e	0.1
13229	Lightning Bullet (attacks become Wind, ATK 20)	e	0.1
13230	Ice Bullet (attacks become Water, ATK 20)	e	0.1
13231	Poison Bullet (attacks become Poison · 5% chance: the target gets poison on physical attacks, ATK 20)	e	0.1
13232	Blind Bullet (attacks become Shadow · 5% chance: the target gets blind on physical attacks, ATK 20)	e	0.1
13250	Shuriken (ATK 10)	e	0.1
13251	Nimbus Shuriken (ATK 30)	e	0.1
13252	Flash Shuriken (ATK 45)	e	0.1
13253	Sharp Leaf Shuriken (ATK 70)	e	0.1
13254	Thorn Needle Shuriken (ATK 100)	e	0.1
13255	Icicle Kunai (attacks become Water, ATK 30)	e	0.1
13256	Black Earth Kunai (attacks become Earth, ATK 30)	e	0.1
13257	High Wind Kunai (attacks become Wind, ATK 30)	e	0.1
13258	Heat Wave Kunai (attacks become Fire, ATK 30)	e	0.1
13259	Fell Poison Kunai (attacks become Poison · 5% chance: the target gets poison on physical attacks, ATK 30)	e	0.1
13292	Dried Squid (attacks become Neutral · 10% chance: the target gets stun on physical attacks, ATK 50)	e	2
13293	Flying Fish (attacks become Neutral · 0.3% chance: normal attacks also cast Critical Wound Lv 1, with a bow or gun 0.1%, ATK 50)	e	2
13294	Explosive Kunai (attacks become Neutral, ATK 50)	e	0.1
18000	Cannon Ball (ATK 100)	e	0.1
18001	Holy Cannon Ball (attacks become Holy, ATK 120)	e	0.1
18002	Dark Cannon Ball (attacks become Shadow, ATK 120)	e	0.1
18003	Soul Cannon Ball (attacks become Ghost, ATK 120)	e	0.1
18004	Iron Cannon Ball (ATK 250)	e	0.1
18005	Ice Cannon Ball (attacks become Water, ATK 120)	e	0.1
18006	Lightning Cannon Ball (attacks become Wind, ATK 120)	e	0.1
18007	Stone Cannon Ball (attacks become Earth, ATK 120)	e	0.1
18008	Fire Cannon Ball (attacks become Fire, ATK 120)	e	0.1
22519	Stops Buff	l	0		Stops Buff (only to sell)
22520	Stops Buff Reset	l	0		Stops Buff Reset (only to sell)
22589	Savage Ora Ora	l	0		Savage Ora Ora (only to sell)
22590	Grand Peco Ora Ora	l	0		Grand Peco Ora Ora (only to sell)
22591	Desert Wolf Ora Ora	l	0		Desert Wolf Ora Ora (only to sell)
22717	Wanderer Ball	l	0		Wanderer Ball (only to sell)
22718	Lude Ball	l	0		Lude Ball (only to sell)
22719	Tatacho Ball	l	0		Tatacho Ball (only to sell)
22720	Novus Ball	l	0		Novus Ball (only to sell)
25058	Twinkle Effect (Upper)	l	10		Twinkle Effect (Upper) (only to sell)
25059	Ghost Effect (Middle)	l	10		Ghost Effect (Middle) (only to sell)
25060	Critical Stone (Middle)	l	10		Critical Stone (Middle) (only to sell)
25061	Range Stone (Middle)	l	10		Range Stone (Middle) (only to sell)
25062	Greed Stone (Lower)	l	10		Greed Stone (Lower) (only to sell)
25063	Health Stone (Lower)	l	10		Health Stone (Lower) (only to sell)
25064	Magic Stone (Lower)	l	10		Magic Stone (Lower) (only to sell)
25065	Detoxify Stone (Lower)	l	10		Detoxify Stone (Lower) (only to sell)
25067	Casting Stone (Garment)	l	10		Casting Stone (Garment) (only to sell)
25068	ASPD Stone (Upper)	l	10		ASPD Stone (Upper) (only to sell)
25069	Reload Stone (Upper)	l	10		Reload Stone (Upper) (only to sell)
25070	Reload Stone (Middle)	l	10		Reload Stone (Middle) (only to sell)
25071	Reload Stone (Lower)	l	10		Reload Stone (Lower) (only to sell)
25072	Kyrie Stone (Lower)	l	10		Kyrie Stone (Lower) (only to sell)
25136	Electric Effect (Middle)	l	10		Electric Effect (Middle) (only to sell)
25137	Green Floor (Bottom)	l	10		Green Floor (Bottom) (only to sell)
25138	Shrink Effect (Middle)	l	10		Shrink Effect (Middle) (only to sell)
25139	Identify Stone (Bottom)	l	10		Identify Stone (Bottom) (only to sell)
25140	Resurrection Stone(Lower)	l	10		Resurrection Stone(Lower) (only to sell)
25141	Experience Stone (Middle)	l	10		Experience Stone (Middle) (only to sell)
25170	Minor Casting Stone (Garment)	l	10		Minor Casting Stone (Garment) (only to sell)
25171	Experience Stone (Upper)	l	10		Experience Stone (Upper) (only to sell)
25172	Variable Casting Stone (Upper)	l	10		Variable Casting Stone (Upper) (only to sell)
25173	Variable Casting Stone (Middle)	l	10		Variable Casting Stone (Middle) (only to sell)
25174	Variable Casting Stone (Bottom)	l	10		Variable Casting Stone (Bottom) (only to sell)
25175	Lex Aeterna Stone (Middle)	l	10		Lex Aeterna Stone (Middle) (only to sell)
25176	Blue Aura Effect (Middle)	l	10		Blue Aura Effect (Middle) (only to sell)
25177	Shadow Effect (Middle)	l	10		Shadow Effect (Middle) (only to sell)
25178	Pink Glow Effect (Middle)	l	10		Pink Glow Effect (Middle) (only to sell)
25187	Slug Bullet	m	120		Slug Bullet (used by Slug Shot)
25205	Shrink Effect (Bottom)	l	10		Shrink Effect (Bottom) (only to sell)
25206	Electric Effect (Upper)	l	10		Electric Effect (Upper) (only to sell)
25207	SPAbsorb Stone (Upper)	l	10		SPAbsorb Stone (Upper) (only to sell)
25208	SPAbsorb Stone (Garment)	l	10		SPAbsorb Stone (Garment) (only to sell)
25209	HPAbsorb Stone (Garment)	l	10		HPAbsorb Stone (Garment) (only to sell)
25210	HPAbsorb Stone (Upper)	l	10		HPAbsorb Stone (Upper) (only to sell)
25212	Condensed Magic Blood	l	1		Condensed Magic Blood (only to sell)
25224	White Body Effect (Middle)	l	10		White Body Effect (Middle) (only to sell)
25225	Exploding Effect (Middle)	l	10		Exploding Effect (Middle) (only to sell)
25226	Water Field Effect (Lower)	l	10		Water Field Effect (Lower) (only to sell)
25227	Heal Stone (Bottom)	l	10		Heal Stone (Bottom) (only to sell)
25228	Teleport Stone (Bottom)	l	10		Teleport Stone (Bottom) (only to sell)
25229	Steal Stone (Bottom)	l	10		Steal Stone (Bottom) (only to sell)
25231	Suspicious Bottle	l	1		Suspicious Bottle (only to sell)
25232	Cheap Lubricant	l	1		Cheap Lubricant (only to sell)
25233	Cotton Tufts	l	1		Cotton Tufts (only to sell)
25256	Hazy Dream Fragment	m	1		Hazy Dream Fragment (material for Illusion Staff of Bordeaux, Illusion Moonlight Dagger and 3 more)
25257	Bloody Love Letter	m	1		Bloody Love Letter (material for Illusion Nurse Cap)
25258	Broken Arrow	m	1		Broken Arrow (material for Illusion Apple of Archer)
25259	Recruitment Leaflet	l	1		Recruitment Leaflet (only to sell)
25261	Torn Paper	m	1		Torn Paper (material for Illusion Infiltrator)
25262	Well-dried Clover	m	1		Well-dried Clover (material for Illusion Book of the Apocalypse)
25263	Short Bat Hair	m	1		Short Bat Hair (material for Illusion Ancient Cape)
25264	Cluster of Nightmares	m	1		Cluster of Nightmares (material for Illusion Sharpened Legbone of Ghoul)
25265	Shining Spore	m	1		Shining Spore (material for Illusion Ballista)
25266	Dried Yggdrasil Leaf	m	1		Dried Yggdrasil Leaf (material for Illusion Skull Ring)
25267	Suspicious Pentacle	m	1		Suspicious Pentacle (material for Illusion Wizardry Staff and Illusion Ring)
25271	Illusion Stone	m	0		Illusion Stone (material for Illusion Electric Eel, Illusion Electric Guitar and 64 more)
25272	Illusion Gemstone	l	1		Illusion Gemstone (only to sell)
25273	Mysterious Medal	l	0		Mysterious Medal (only to sell)
25276	Clean Bone	l	1		Clean Bone (only to sell)
25277	Deadly Poison Powder	l	1		Deadly Poison Powder (only to sell)
25278	Bandit's Scarf	l	1		Bandit's Scarf (only to sell)
25279	Crude Ammo	l	1		Crude Ammo (only to sell)
25280	Broken Shotgun	l	1		Broken Shotgun (only to sell)
25281	Crude Scimitar	l	1		Crude Scimitar (only to sell)
25282	Worn Revolver	l	1		Worn Revolver (only to sell)
25283	Brown Muffler	l	1		Brown Muffler (only to sell)
25284	Swamp Bug Shell	l	1		Swamp Bug Shell (only to sell)
25285	Brown Rat Tail	l	1		Brown Rat Tail (only to sell)
25302	Double Attack Stone (Garment)	l	10		Double Attack Stone (Garment) (only to sell)
25303	Critical Stone (Garment)	l	10		Critical Stone (Garment) (only to sell)
25304	Critical Stone (Upper)	l	10		Critical Stone (Upper) (only to sell)
25305	Critical Stone (Bottom)	l	10		Critical Stone (Bottom) (only to sell)
25306	Variable Casting Stone (Garment)	l	10		Variable Casting Stone (Garment) (only to sell)
25318	Sweetie Skin	l	1		Sweetie Skin (only to sell)
25320	Suspicious Melon	l	1		Suspicious Melon (only to sell)
25409	Champion Stone (Upper)	l	10		Champion Stone (Upper) (only to sell)
25410	Champion Stone (Middle)	l	10		Champion Stone (Middle) (only to sell)
25411	Champion Stone (Lower)	l	10		Champion Stone (Lower) (only to sell)
25412	Sura Stone (Garment)	l	10		Sura Stone (Garment) (only to sell)
25413	Sniper Stone (Upper)	l	10		Sniper Stone (Upper) (only to sell)
25414	Sniper Stone (Middle)	l	10		Sniper Stone (Middle) (only to sell)
25415	Sniper Stone (Lower)	l	10		Sniper Stone (Lower) (only to sell)
25416	Ranger Stone (Garment)	l	10		Ranger Stone (Garment) (only to sell)
25417	Scholar Stone (Upper)	l	10		Scholar Stone (Upper) (only to sell)
25418	Scholar Stone (Middle)	l	10		Scholar Stone (Middle) (only to sell)
25419	Scholar Stone (Lower)	l	10		Scholar Stone (Lower) (only to sell)
25420	Sorcerer Stone (Garment)	l	10		Sorcerer Stone (Garment) (only to sell)
25445	Lord Knight Stone (Upper)	l	10		Lord Knight Stone (Upper) (only to sell)
25446	Lord Knight Stone (Middle)	l	10		Lord Knight Stone (Middle) (only to sell)
25447	Lord Knight Stone (Lower)	l	10		Lord Knight Stone (Lower) (only to sell)
25448	Rune Knight Stone (Garment)	l	10		Rune Knight Stone (Garment) (only to sell)
25449	Genetic Stone (Garment)	l	10		Genetic Stone (Garment) (only to sell)
25450	Creator Stone (Upper)	l	10		Creator Stone (Upper) (only to sell)
25451	Creator Stone (Middle)	l	10		Creator Stone (Middle) (only to sell)
25452	Creator Stone (Lower)	l	10		Creator Stone (Lower) (only to sell)
25453	High Wizard Stone (Upper)	l	10		High Wizard Stone (Upper) (only to sell)
25454	High Wizard Stone (Middle)	l	10		High Wizard Stone (Middle) (only to sell)
25455	High Wizard Stone (Lower)	l	10		High Wizard Stone (Lower) (only to sell)
25456	Warlock Stone (Garment)	l	10		Warlock Stone (Garment) (only to sell)
25464	World Moving Ticket	l	0		World Moving Ticket (only to sell)
25490	Stalker Stone (Upper)	l	10		Stalker Stone (Upper) (only to sell)
25491	Stalker Stone (Middle)	l	10		Stalker Stone (Middle) (only to sell)
25492	Stalker Stone (Lower)	l	10		Stalker Stone (Lower) (only to sell)
25493	Shadow Chaser Stone (Garment)	l	10		Shadow Chaser Stone (Garment) (only to sell)
25494	Mastersmith Stone (Upper)	l	10		Mastersmith Stone (Upper) (only to sell)
25495	Mastersmith Stone (Middle)	l	10		Mastersmith Stone (Middle) (only to sell)
25496	Mastersmith Stone (Lower)	l	10		Mastersmith Stone (Lower) (only to sell)
25497	Mechanic Stone (Garment)	l	10		Mechanic Stone (Garment) (only to sell)
25498	Clown Gypsy Stone (Upper)	l	10		Clown Gypsy Stone (Upper) (only to sell)
25499	Clown Gypsy Stone (Middle)	l	10		Clown Gypsy Stone (Middle) (only to sell)
25500	Clown Gypsy Stone (Lower)	l	10		Clown Gypsy Stone (Lower) (only to sell)
25501	Wanderer Minstrel Stone (Garment)	l	10		Wanderer Minstrel Stone (Garment) (only to sell)
25505	Jokers Wild	l	1		Jokers Wild (only to sell)
25506	Cute Broom	l	1		Cute Broom (only to sell)
25507	Colorful Coral	l	1		Colorful Coral (only to sell)
25508	Orc Warlord Token	l	1		Orc Warlord Token (no shop buys it)
25509	Shiny Round Shell	l	1		Shiny Round Shell (only to sell)
25615	Nasarin's Soul Stone	m	1		Nasarin's Soul Stone (material for Illusion Gate Keeper DD and Illusion Hot-blooded Headband)
25627	Gold Card	l	1		Gold Card (only to sell)
25723	Cor Core	m	1		Cor Core (material for Grace Refine Ticket)
25729	Shadowdecon	m	2		Shadowdecon (material for Weapon Upgrade Stone(Lower), Armor Upgrade Stone(Lower) and Accessory Upgrade Stone(Lower))
25731	Zelunium	l	2		Zelunium (no shop buys it)
25772	Delicious Juice	l	1		Delicious Juice (only to sell)
25773	Snake's Venom	l	1		Snake's Venom (only to sell)
25774	Mantis Flower	l	1		Mantis Flower (only to sell)
25775	Fluffy Cloth Piece	l	1		Fluffy Cloth Piece (only to sell)
25776	Very Solid Purple Shell	l	1		Very Solid Purple Shell (only to sell)
25777	Mysterious Sap	l	1		Mysterious Sap (only to sell)
25778	Autumn Light Jelly Piece	l	1		Autumn Light Jelly Piece (only to sell)
25779	Short Binding Rope	l	1		Short Binding Rope (only to sell)
25892	Deep Sea Shell	m	1		Deep Sea Shell (material for Illusion Zephyrus and Illusion Morrigane's Pendant)
25893	Deep Sea Fish's Tail	m	1		Deep Sea Fish's Tail (material for Illusion Brionac, Illusion Saint Robe and Illusion Morrigane's Belt)
25894	Rotten Deep Sea Fish	m	1		Rotten Deep Sea Fish (material for Illusion Death Guidance and Illusion Morrigane's Manteau)
25895	Deep Sea Starfish	m	1		Deep Sea Starfish (material for Illusion Electric Eel, Illusion Electric Guitar and Illusion Chain Mail)
25896	Deep Sea Crab	m	1		Deep Sea Crab (material for Illusion Katar of Frozen Icicle, Illusion Saphien's Armor of Ocean and Illusion Morrigane's Helm)
25899	Abyssal Essence	m	1		Abyssal Essence (material for Illusion Saint Robe, Illusion Saphien's Armor of Ocean and 5 more)
1000275	Beaker	l	0.1		Beaker (only to sell)
1000276	Flame Acid Bottle	m	0.1		Flame Acid Bottle (used by Acidified Zone Fire)
1000277	Earth Acid Bottle	m	0.1		Earth Acid Bottle (used by Acidified Zone (Earth))
1000278	Gale Acid Bottle	m	0.1		Gale Acid Bottle (used by Acidified Zone Wind)
1000279	Icicle Acid Bottle	m	0.1		Icicle Acid Bottle (used by Acidified Zone Water)
1000280	High Coating Bottle	l	0.1		High Coating Bottle (only to sell)
1000281	High Plant Bottle	m	0.1		High Plant Bottle (used by Wooden Warrior and Wooden Fairy)
1000289	Device Capsule	m	0.5		Device Capsule (used by Activation Attack Machine and Activation Defense Machine)
1000290	Auto Battle Capsule	m	1		Auto Battle Capsule (used by ABR - Battle Warrior and ABR Dual Cannon)
1000291	Wind Stone 4th	m	0.1		Wind Stone 4th (used by Summon Elemental Procella)
1000292	Earth Stone 4th	m	0.1		Earth Stone 4th (used by Summon Elemental Terremotus)
1000293	Flame Stone 4th	m	0.1		Flame Stone 4th (used by Summon Elemental Ardor)
1000294	Poison Stone 4th	m	0.1		Poison Stone 4th (used by Summon Elemental Serpens)
1000295	Ice Stone 4th	m	0.1		Ice Stone 4th (used by Summon Elemental Diluvio)
1000311	Hawk Flute	m	0		Hawk Flute (used by Hawk Mastery)
1000321	Amber	m	10		Amber (material for Etel Amber)
1000346	4th Job Guide	l	0		4th Job Guide (only to sell)
1000352	Device Creation Guide	m	1		Device Creation Guide (used by Manufacture Machine)
1000374	Ultra-Low Carbonated Soda	l	10		Ultra-Low Carbonated Soda (no shop buys it)
1000510	Ant Antennae	m	1		Ant Antennae (material for Illusion Gelerdria, Illusion Guard and 2 more)
1000511	Ant Legs	m	1		Ant Legs (material for Illusion Sprint Shoes, Illusion Dea Staff and Illusion Doom Slayer)
1000512	Ant's Jaw	m	1		Ant's Jaw (material for Illusion Silver Guard and Illusion Sprint Glove)
1000513	Dangerous Acid	m	1		Dangerous Acid (material for Illusion Excalibur, Illusion Doom Slayer and Illusion Sprint Ring)
1000514	Gaia's Worn Hat	m	1		Gaia's Worn Hat (material for Illusion Sprint Mail and Illusion Gelerdria)
1000515	Small Shovel	m	1		Small Shovel (material for Illusion Sprint Shoes, Illusion Thorn Staff of Darkness and Illusion Dea Staff)
1000516	Bat Jawbone	m	1		Bat Jawbone (material for Illusion Thorn Staff of Darkness, Illusion Excalibur and Illusion Ancient Dagger)
1000517	Bat Fur	m	1		Bat Fur (material for Illusion Sprint Mail, Illusion Ancient Dagger and 2 more)
1000552	Evil Water	l	1		Evil Water (only to sell)
1000563	Soa Charm	m	0.1		Soa Charm (material for Soul Talisman Bundle · used by Talisman Of Protection and Talisman Of Warrior)
1000564	Nw Grenade	m	0.1		Nw Grenade (material for Throwing Grenade Box · used by Basic Grenade and Hasty Fire in the Hole)
1000565	SS Charm	m	0.1		SS Charm (material for Haze of Pitch Darkness Box · used by Darkening Cannon)
1000566	SS Charm F	m	0.1		SS Charm F (material for Haze of Prominence Box · used by Red Flame Cannon)
1000567	SS Charm W	m	0.1		SS Charm W (material for Haze of Icy Snow Box · used by Cold Blooded Cannon)
1000568	SS Charm G	m	0.1		SS Charm G (material for Haze of Mother Earth Box · used by Golden Dragon Cannon)
1000569	SS Charm L	m	0.1		SS Charm L (material for Haze of North Wind Box · used by Thundering Cannon)
1000707	Low-quality Rgan Magic Core	l	1		Low-quality Rgan Magic Core (only to sell)
1000822	Rgan Shell	l	1		Rgan Shell (only to sell)
1000823	Monstrous Cell	l	1		Monstrous Cell (only to sell)
1000824	Calapy	l	1		Calapy (only to sell)
1000825	Cacalapy	l	1		Cacalapy (only to sell)
1000826	Prickly Shell	l	1		Prickly Shell (only to sell)
1000827	Thin Nipper	l	1		Thin Nipper (only to sell)
1000828	Transparent Shell	l	1		Transparent Shell (only to sell)
1000829	Bait Bellflower	l	1		Bait Bellflower (only to sell)
1000830	Thin Tough Shell	l	1		Thin Tough Shell (only to sell)
1000831	Shiny Seaweed Stem	l	1		Shiny Seaweed Stem (only to sell)
1000832	Frozen Insect Shell	l	1		Frozen Insect Shell (only to sell)
1000889	Complex Fruit Juice	l	1		Complex Fruit Juice (only to sell)
1001072	Evil Orb	l	1		Evil Orb (only to sell)
1001073	Ectoplasmic Stone	l	1		Ectoplasmic Stone (only to sell)
1001074	Heavy Chain	l	1		Heavy Chain (only to sell)
1001075	Evil Minded Ruby	l	1		Evil Minded Ruby (only to sell)
1001076	Small Sewing Kit	l	1		Small Sewing Kit (only to sell)
1001077	Wood Block	l	1		Wood Block (only to sell)
1001078	Fragments of the Blue Moon	l	1		Fragments of the Blue Moon (only to sell)
1001079	Monstrous Tentacles	l	1		Monstrous Tentacles (only to sell)
1001080	Congealed Poison	l	1		Congealed Poison (only to sell)
1001081	Slimy Fluid	l	1		Slimy Fluid (only to sell)
1001082	Monster's Stone	l	1		Monster's Stone (only to sell)
1001083	Maple Leaves	l	1		Maple Leaves (only to sell)
1001084	Blaze Stone	l	1		Blaze Stone (only to sell)
1001085	Cool Liquid	l	1		Cool Liquid (only to sell)
1001086	Blue Crystal Shard	l	1		Blue Crystal Shard (only to sell)
1001087	Bright Shining Crystal	l	1		Bright Shining Crystal (only to sell)
1001088	Fresh Pear	l	1		Fresh Pear (only to sell)
1001089	Aromatic Flower	l	1		Aromatic Flower (only to sell)
1001226	Legan's Advanced Magic Core	l	1		Legan's Advanced Magic Core (only to sell)
1001227	Coral bracelet	l	1		Coral bracelet (only to sell)
1001228	Seashell hairpin	l	1		Seashell hairpin (only to sell)
1001229	Seaweed Belt	l	1		Seaweed Belt (only to sell)
1001230	Scale Armor Fragment	l	1		Scale Armor Fragment (only to sell)
1001231	Soft Fluorescent Cell (Sour)	l	1		Soft Fluorescent Cell (Sour) (only to sell)
1001232	Soft Fluorescent Cell (salty)	l	1		Soft Fluorescent Cell (salty) (only to sell)
1001233	Fluorescent Fluorescent Cell (Daldal)	l	1		Fluorescent Fluorescent Cell (Daldal) (only to sell)
1001234	Bear Hide	l	1		Bear Hide (only to sell)
1001238	Mystic Magic Mass	l	1		Mystic Magic Mass (only to sell)
1001239	Broken Trident	l	1		Broken Trident (only to sell)
1001240	Irwin Private Hat	l	1		Irwin Private Hat (only to sell)
1001241	Private Irwin Hat	l	1		Private Irwin Hat (only to sell)
1001242	Corporal Irwin Hat	l	1		Corporal Irwin Hat (only to sell)
1001243	Arwin Manic Hat	l	1		Arwin Manic Hat (only to sell)
1001244	Large Gray Feather	l	1		Large Gray Feather (only to sell)
1001245	Large White Feather	l	1		Large White Feather (only to sell)
1001246	Copo's Head Feather	l	1		Copo's Head Feather (only to sell)
1001247	Kkopo Eggshell Fragment	l	1		Kkopo Eggshell Fragment (only to sell)
1001478	Pure Diamond	l	30		Pure Diamond (only to sell)
1001479	Black Diamond	l	30		Black Diamond (only to sell)
1001480	Golden Diamond	l	30		Golden Diamond (only to sell)
1001975	Gray Petal	l	1		Gray Petal (only to sell)
1001977	Hal	l	1		Hal (only to sell)
1001988	Sound Bean	l	1		Sound Bean (only to sell)
1001990	Fire Ring	l	1		Fire Ring (only to sell)
1001992	Noise	l	1		Noise (only to sell)
1001994	Black Tulip	l	1		Black Tulip (only to sell)
1002020	Tears of the King's Eye	l	1		Tears of the King's Eye (only to sell)
1002021	Igpi	l	1		Igpi (only to sell)
1002048	Soft Lava Jelly	l	1		Soft Lava Jelly (only to sell)
1220001	Kunai (ATK 30)	e	0.1
1220002	Kunai Of Nothing (attacks become Ghost, ATK 30)	e	0.1
1220003	Kunai Of Shadow (attacks become Shadow, ATK 30)	e	0.1
1220004	Kunai Of Hamaya (attacks become Holy, ATK 30)	e	0.1
900000	Bell Thread (around a camp at night: wakes her when something walks or crawls in)	l	2

0	Physical damage against Dragons +5%
1	Physical damage against Dragons +25%
3	Attack speed +1 · Perfect Dodge +3
5	Critical +4 · Critical damage +40% · Max HP -10%
12	Physical damage against everything +4% · DEF +2 · For Lord Knight, Rune Knight, Rune Knight (reborn), Dragon Knight only: attack speed -5%
17	MATK +6% · DEX +2 · Variable cast time -1% for each refine step of the weapon
18	Chance of confusion -95%
27	ATK +100 · MATK +100
29	INT +5 · Max HP +700 · Attack speed +5%
30	MDEF +8 · Max SP +10% · INT +4
32	MATK +10 for each refine step of the weapon · From refine +10 of the weapon: variable cast time -10%
41	DEX +2 · INT +2 · Natural SP recovery +5% · MATK +1% for each refine step of the weapon
45	From refine +9 of the shield: MATK +15 for each refine step of the weapon · From refine +9 of the shield, from refine +10 of the weapon: MATK +50 · variable cast time -10%
46	Healing by own skills +25% · SP cost of Heal +20 · Cooldown of Clearance -2 s · Cooldown of Lauda Agnus -2 s · Cooldown of Lauda Ramus -2 s
48	Healing by own skills +45% · SP cost of Heal +50 · 10% chance: casts Silentium Lv 1 on oneself when hit by physical attacks and skills (from afar 5%) · Cooldown of Clearance -3 s · Cooldown of Lauda Agnus -3 s · Cooldown of Lauda Ramus -3 s
52	Ranged physical damage +50%
54	Ranged physical damage +25%
55	Ranged physical damage +20% · Damage taken from Fire attacks +10% · From refine +10 of the weapon: attack speed +1
57	Ranged physical damage +20% · -10% chance: the target gets freezing solid on physical attacks · From refine +10 of the weapon: attack speed +1
58	Ranged physical damage +25% · 10% chance: the target gets turning to stone on physical attacks
59	Ranged physical damage +20% · -10% chance: the target gets turning to stone on physical attacks · From refine +10 of the weapon: attack speed +1
60	Ranged physical damage +25% · Chance 10%, +10% more from 40 own INT: normal attacks also cast Wind Blade Lv 5 (with a bow or gun half as often)
61	Ranged physical damage +20% · Chance -10%, -20% more from 40 own INT: normal attacks also cast Wind Blade Lv 5 (with a bow or gun half as often) · From refine +10 of the weapon: attack speed +1
81	Natural HP recovery +15% · Natural SP recovery +15% · MATK +7%
84	Max HP +900 · Max SP +100 · 3% chance: casts Assumptio Lv 1 on oneself when hit by physical attacks and skills (from afar 1.5%)
95	AGI +2
105	Max HP +700 · Max SP +50 · 3% chance: casts Increase AGI Lv 10 on the attacker when hit by physical attacks and skills (from afar 1.5%)
106	From refine +7 of the upper headgear: max HP +2% for every 2 refine steps of the upper headgear above +5 · Hit +1 for every 2 refine steps of the upper headgear above +5
107	Skill delay -5%
110	MATK +1%
112	Physical damage against everything +1%
116	SP cost of skills -3%
117	DEF +5 · Max HP +150
118	SP cost of skills -20% · Max HP +300
119	AGI +5 · Flee +10
125	All six stats +1
141	ATK +50 · Physical damage taken from Skeleton Prisoner -20% · Physical damage taken from Zombie Prisoner -20%
142	ATK +5, +1 for each refine step of the shoes
145	All six stats +10 · Max HP +5% · Max SP +5% · Ignores 50% of the DEF of normal monsters · Ignores 50% of the MDEF of normal monsters
146	Bowling Bash damage +20% · SP cost of Pierce -20%
147	Holy Cross damage +20% · SP cost of Grand Cross -20%
148	For Blacksmith and later jobs of it: physical damage against enemies of every size +3% · magic damage against enemies of every size +3% · SP cost of Weapon Perfection -20%
149	For Alchemist and later jobs of it: can use Adrenaline Rush Lv 3
150	For Priest and later jobs of it: MATK +3% · variable cast time of Magnus Exorcismus -40%
151	SP cost of Investigate -20% · SP cost of Finger Offensive -20% · SP cost of Chain Combo -20%
152	SP cost of Grimtooth -20% · Sonic Blow damage +20%
153	For Rogue and later jobs of it: physical damage against enemies of every size +3% · magic damage against enemies of every size +3% · SP cost of Raid -20%
154	Lord of Vermilion damage +20% · Meteor Storm damage +20% · Storm Gust damage +20% · Variable cast time of Jupitel Thunder -40%
155	Variable cast time of Heaven's Drive -40% · For Sage and later jobs of it: MATK +3%
156	For Hunter and later jobs of it: physical damage against enemies of every size +3% · magic damage against enemies of every size +3% · SP cost of Claymore Trap -20% · SP cost of Land Mine -20%
157	Always: using Adaptation to Circumstances gives for 5 s: Attack speed +10% · Walking speed +25% (only the highest counts; beside Increase AGI and the like only the higher one)
158	Max HP +2% · Max SP +2% · All six stats +3 · SP cost of skills -10%
173	All six stats +7 · Max HP +3% · Max SP +3%
177	Ignores 50% of the DEF of normal monsters · Ignores 50% of the MDEF of normal monsters · All six stats +7 · Max HP +3% · Max SP +3%
182	Physical damage against Undead enemies +15% · Magic damage against Undead +15% · Adoramus damage +200% · SP cost of Adoramus +30
183	Physical damage against Undead enemies +30% · Magic damage against Undead +30% · Adoramus damage +200% · SP cost of Adoramus +30 · Variable cast time of Holy Light -50% · Variable cast time of Turn Undead -50% · Variable cast time of Magnus Exorcismus -50% · Variable cast time of Judex -50% · Variable cast time of Adoramus -50%
184	Max HP +14% · Damage taken from Neutral attacks -10% · Hundred Spear damage +50% · Can use Auto Guard Lv 1 · SP cost of skills +10%
185	Physical damage against everything +10% · 2% chance: normal attacks also cast Storm Blast Lv 1 on oneself (with a bow or gun 1%) · Wind Cutter damage +100% · Sonic Wave damage +100% · Always: using Concentration gives for 10 s: Attack speed +2
188	Attack speed +2 · Arrow Storm damage +50% · Ranged physical damage +30% · 2% chance: normal attacks also cast Double Strafe Lv 3, +1 for each level of Double Strafe above 3 (with a bow or gun 1%)
190	ATK +1 for each refine step of the shoes
197	Max SP +10%, +1% for each refine step of the armor · Flee +10, +1 for each refine step of the armor
198	Variable cast time -2% for each refine step of the armor · Casts are not stopped by hits (not in castle war)
211	Heal damage +50% · Magnus Exorcismus damage +30% · Natural SP recovery +9%
231	Max SP +10%
232	ATK +10%
233	ATK +5% · Damage taken from Neutral attacks -10%
235	DEF +150 · MDEF +20
238	Fire magic damage +15% · Meteor Storm damage +15%
317	Variable cast time -5%
341	Damage taken from Insects +10% · EXP from Insects +5%
344	Damage taken from Demi-Humans +10% · Damage taken from human players +10% · EXP from Demi-Humans +5%
347	Damage taken from Undead +10% · EXP from Undead +5%
367	Flee +18
369	6% chance: the attacker gets sleep when hit by physical attacks
370	STR +3
371	DEF +3 · VIT +3
372	STR +4 · Max HP +7% · Max SP +7% · Mammonite damage +20% · +1 SP with each physical hit · For Alchemist and later jobs of it: 1% chance: normal attacks also cast Adrenaline Rush Lv 1 on oneself (with a bow or gun 0.5%) · 0.03% chance: a kill also drops Glistening Coat · 0.1% chance: a kill also drops Stem
373	STR +6 · AGI +4 · Back Stab damage +10% · At Strip Armor Lv 5: 5% chance: normal attacks also cast Strip Armor Lv 5 (with a bow or gun 2.5%) · For Rogue and later jobs of it: SP cost of skills -20% · -2% chance: normal attacks also cast Intimidate Lv 1 (with a bow or gun -1%)
375	6% chance: the attacker gets blind when hit by physical attacks
376	ATK +7% · Hit +12
377	0.2% chance: close-range physical attacks and skills give for 5 s: 50% chance: the target gets stun on physical attacks
378	Max SP +50
379	2% chance: physical attacks and skills give for 5 s: Attack speed +1
380	2% chance: magic attacks give for 5 s: Natural SP recovery +100%
381	20% more of the attacks always hit
382	6% chance: the attacker gets curse when hit by physical attacks
383	Critical damage +15%
384	7% chance: close-range physical attacks and skills give for 5 s: Perfect Dodge +10
388	30% chance: Fish also drop Raw Fish · Physical damage against Water enemies +30%
389	Physical damage against Water enemies +10%
390	2% chance: close-range physical attacks and skills give for 5 s: Flee +10
392	Max HP +20% · Max SP +20% · Variable cast time -10%
393	From refine +15 of the shoes: max HP +15% · max SP +15% · Below refine +15 of the shoes: max HP +10% · max SP +10%
394	AGI +5 · STR +5 · Attack speed +5% · Walking speed +25% (only the highest counts; beside Increase AGI and the like only the higher one) · +1 SP with each physical hit · For Thief and every job out of it: skills need no Gemstones
395	AGI +5 · DEX +3 · Ranged physical damage +20% · 20% more of the attacks always hit · For Archer and every job out of it: EXP from Brutes +5% · 1% chance: an attack leaves Brutes with 1 HP · 1% chance: an attack leaves Doram players with 1 HP
396	DEX +5 · Arrow Vulcan damage +5% · Throw Arrow damage +10% · Musical Strike damage +10% · For Bard, Dancer and later jobs of it: 5% chance: casts Tarot Card of Fate Lv 2 on the attacker when hit by physical attacks and skills (from afar 2.5%)
397	VIT +10 · Variable cast time -10% · SP cost of skills -10% · For Acolyte and every job out of it: EXP from Undead +5% · EXP from Demons +5% · damage taken from Undead -30% · damage taken from Demons -30%
398	STR +3 · Max SP +80 · ATK +25 · 1% chance: normal attacks also cast Signum Crucis Lv 5 on oneself (with a bow or gun 0.5%) · Asura Strike damage +10% · For Monk and later jobs of it: SP cost of skills -10% · casts are not stopped by hits (not in castle war)
399	LUK +10 · +2 SP with each physical hit · Mammonite damage +20% · For Merchant and every job out of it: 0.05% chance: a kill also drops Old Purple Box · 20% chance to throw aimed magic back
404	2% chance: being hit by close-range physical attacks and skills gives for 5 s: Physical damage taken from Munak +100%
406	ATK +15 · Physical damage against Shadow enemies +20%
407	INT +3 · Max SP +100 · MATK +5%
408	Damage taken from Demi-Humans -15% · Damage taken from human players -15%
409	DEF +100
410	Hit +15 · Flee +15 · Critical damage +15%
411	Variable cast time -25%
413	Max HP +4% · Max SP +4%
414	DEF +3 · MDEF +3
415	2% chance: normal attacks also cast Lightning Bolt Lv 5 (with a bow or gun 1%)
416	ATK +20 · LUK +3
424	Damage taken from Neutral attacks -5% · Flee +5
433	MATK +5 · ATK +5
632	Max SP +20 · Max HP +5% · Hit +10 · Physical damage against large enemies +30% · 0.1% chance: physical attacks and skills give for 7 s: Attack speed +100%
633	Physical damage against Water enemies +8%
634	Physical damage against Water enemies +16%
635	Ranged physical damage +30%
655	Max HP +20% · Max SP +3% · Lunatic Carrot Beat damage +100%
673	MATK +(1 for each refine step of the weapon) × (3, in all 5 from refine +7 of the armor, in all 7 from refine +8 of the armor)
674	From refine +9 of the armor: chance of freezing solid -100%
836	INT +15 · Max HP +5% · Max SP +5% · From refine +7 of the armor: casts are not stopped by hits (not in castle war)
885	From refine +7 of the shoes: damage taken from Demi-Humans -30% · From refine +7 of the shoes, from refine +7 of the weapon: Cart Termination damage +8% · physical damage against bosses +20% · From refine +7 of the shoes, from refine +9 of the weapon: Cart Termination damage +12% · physical damage against bosses +30%
957	DEF +4 · From +30 together (refine of the shadow shield and shadow weapon and shadow pendant and shadow earring) on: chance of freezing solid -100%
958	DEF +5 · From +20 together (refine of the shadow shield and shadow pendant and shadow earring) on: chance of bleeding -100%
1014	ATK +1 for each refine step of the shadow earring, +1 for each refine step of the shadow pendant · From +15 together (refine of the shadow earring and shadow pendant) on: attack speed +1
1015	Physical damage against everything +1% · From +20 together (refine of the shadow weapon and shadow earring and shadow pendant) on: physical damage against everything +1% · From +25 together (refine of the shadow weapon and shadow earring and shadow pendant) on: physical damage against everything +1%
1016	ATK +10 · From +20 together (refine of the shadow weapon and shadow earring and shadow pendant) on: physical damage against everything +1% · From +25 together (refine of the shadow weapon and shadow earring and shadow pendant) on: physical damage against everything +1%
1017	ATK +10 · From +20 together (refine of the shadow weapon and shadow earring and shadow pendant) on: ATK +1% · From +25 together (refine of the shadow weapon and shadow earring and shadow pendant) on: ATK +1%
1018	MATK +1% · From +20 together (refine of the shadow weapon and shadow earring and shadow pendant) on: MATK +1% · From +25 together (refine of the shadow weapon and shadow earring and shadow pendant) on: MATK +1%
1019	MATK +10 · From +20 together (refine of the shadow weapon and shadow earring and shadow pendant) on: MATK +1% · From +25 together (refine of the shadow weapon and shadow earring and shadow pendant) on: MATK +1%
1034	EXP from everything +3%
1087	Skill delay -2%
1088	Variable cast time -6%
1089	Critical +10
1090	Critical damage +6%
1253	MATK +3%
1296	Physical damage against Holy enemies +15%
1398	Ignores 40%, +1% for each refine step of the shadow weapon, +1% for each refine step of the shadow shield of the DEF of everything · Ignores -40%, -1% for each refine step of the shadow weapon, -1% for each refine step of the shadow shield of the DEF of human players · Ignores -40%, -1% for each refine step of the shadow weapon, -1% for each refine step of the shadow shield of the DEF of Doram players
1486	Hell Inferno damage +10% for every 2 refine steps of the weapon
1488	ATK +20 for every 2 refine steps of the weapon
1489	Banishing Point damage +7% for every 2 refine steps of the weapon
1493	Triangle Shot damage +15% for every 2 refine steps of the cloak
1499	Neutral magic damage +5% for every 2 refine steps of the weapon
1713	Critical +10 · From refine +7 of the upper headgear: critical damage +10% · From refine +9 of the upper headgear: attack speed +1
1714	Max SP +20 for every 2 refine steps of the upper headgear
1715	1% for every 2 refine steps of the upper headgear of close-range damage goes back to the attacker
2382	Critical damage +5% · From refine +7 of the weapon: critical damage +5%
3596	Skill delay -8% · Ranged physical damage +30% · Close-range physical damage +30% · 50% chance: the attacker gets freezing solid when hit by magic attacks · 50% chance: the attacker gets bleeding when hit by magic attacks · 50% chance: the attacker gets turning to stone when hit by magic attacks
3597	Flee +30 · ATK +100
3616	MATK -7% · Natural HP recovery -15% · Natural SP recovery -15%
3988	From refine +7 of the armor: max HP +25% · physical damage against enemies of every size +15% · magic damage against enemies of every size +15% · damage taken from medium enemies -10% · damage taken from large enemies -10%
4617	Physical damage against everything +15% · Magic damage against everything +15% · Max HP +8% for every 2 refine steps of the armor up to +14
4649	For Super Novice and later jobs of it: physical damage against enemies of every size +10%, +3% for every 2 refine steps of the armor · magic damage against enemies of every size +10%, +3% for every 2 refine steps of the armor
4773	Damage taken from enemies of every size -30% · ATK +15% · MATK +15%
4774	Cooldown of Lope -1 s · Cooldown of Stoop -3 s · Physical damage against everything +20% · Magic damage against everything +20%
4777	Red Flame Cannon damage +25%
4784	Damage taken from Demi-Humans -2%, -2 × (1 for each point of own AGI, +1 for each point of own VIT) / 80, rounded down% · Damage taken from Doram players -2%, -2 × (1 for each point of own AGI, +1 for each point of own VIT) / 80, rounded down% · Damage taken from human players -2%, -2 × (1 for each point of own AGI, +1 for each point of own VIT) / 80, rounded down% · Physical damage against everything +15% · Magic damage against everything +15% · Physical damage against everything +5 × (1 for each point of own STR, +1 for each point of own LUK) / 80, rounded down% · Critical +5 × (1 for each point of own STR, +1 for each point of own LUK) / 80, rounded down · Critical damage +15 × (1 for each point of own STR, +1 for each point of own LUK) / 80, rounded down% · MATK +150 × (1 for each point of own INT, +1 for each point of own DEX) / 80, rounded down · Fixed cast time -0.1 × (1 for each point of own INT, +1 for each point of own DEX) / 80, rounded down s, -0.1 × (1 for each point of own SPL, +1 for each point of own CON) / 60, rounded down s · Healing by own skills +10 × (1 for each point of own INT, +1 for each point of own DEX) / 80, rounded down% · Attack speed +7 × (1 for each point of own AGI, +1 for each point of own VIT) / 80, rounded down% · Max HP +7 × (1 for each point of own AGI, +1 for each point of own VIT) / 80, rounded down% · ATK +120 × (1 for each point of own POW, +1 for each point of own CRT) / 60, rounded down · C.Rate +7 × (1 for each point of own POW, +1 for each point of own CRT) / 60, rounded down · Magic damage against everything +7 × (1 for each point of own SPL, +1 for each point of own CON) / 60, rounded down% · Close-range physical damage +15 × (1 for each point of own STA, +1 for each point of own WIS) / 60, rounded down% · Ranged physical damage +15 × (1 for each point of own STA, +1 for each point of own WIS) / 60, rounded down% · Magic damage +15 × (1 for each point of own STA, +1 for each point of own WIS) / 60, rounded down%`.split('\n\n'),M=new Map(),S=new Map();T[0].split('\n').forEach(l=>{const i=l.indexOf('\t');M.set(+l.slice(0,i),l)});T[1].split('\n').forEach(l=>{const i=l.indexOf('\t');S.set(+l.slice(0,i),l.slice(i+1))});
/* long: with what a thing is good for, as in the bag */
const get=(k,long)=>{if(Array.isArray(k))return{n:k[0],t:k[1],w:k[2],g:k[3]||null};const p=(M.get(k)||k+'\tthing '+k+'\te\t0').split('\t');return{n:long&&p[5]||p[1],t:p[2],w:+p[3],g:p[4]?JSON.parse(p[4]):null}},bare=n=>n.replace(/ \(.*$/,''),slotless=n=>bare(n).replace(/ \[\d\]$/,'');
/* a native of the market is sent as a number: his name is made out of it as the engine does it */const NT=[["Ald","Ber","Cor","Dag","Ede","Fal","Gar","Har","Ing","Jor","Kel","Lin","Mor","Nor","Osk","Per","Ral","Sel","Tor","Ulf","Val","Wen","Yor","Zan"],["a","an","ar","e","en","ia","ian","ic","ik","in","ina","is","o","on","or","ra","ric","rin","us","win"],["Ashby","Barrow","Brook","Carter","Dale","Fenn","Ford","Grove","Hollis","Kerr","Lowe","Mead","Nash","Oake","Pike","Reeve","Rowe","Slate","Thorpe","Vane","Ward","Yates"]],hh=(n,m)=>{let x=Math.imul(n+77,2654435761)>>>0;x^=x>>>13;x=Math.imul(x,1274126177+m*2)>>>0;return(x^x>>>16)>>>0},nn=i=>typeof i=='number'?NT[0][hh(i,1)%NT[0].length]+NT[1][hh(i,2)%NT[1].length]+' '+NT[2][hh(i,3)%NT[2].length]:i,FL=x=>typeof x=='number'?{m:x&1,f:x>>1}:x||{};
const ky=r=>Array.isArray(r)?r[0]:r,gear=(g,x)=>{if(!g&&!x)return null;const o=Object.assign({},g||{},x||{});if(o.d){o.all=o.d[0]+'% → '+o.d[1]+'% less damage from every hit';delete o.d}return o};
const open=D=>{if(D._g)return D;D._g=1;D.ty=D.ty||{};const ty=g=>{D.ty[bare(g.n).toLowerCase()]=g.t};
if(D.cats)D.buy=D.buy.map(r=>{const g=get(r[0]),x=r[3]||{};ty(g);const o=[g.n,r[1],r[2],x.h||0,g.w,gear(g.g,x.g),x.s||0,null,null,x.b||0];o.k=ky(r[0]);return o});
if(D.th){D.buy=[];D.stalls=[];D.th.forEach(r=>{const g=get(r[0]),x=FL(r[2]),i=D.stalls.length,o=r[3];ty(g);D.stalls.push({id:'',k:ky(r[0]),n:g.n,last:r[1]||0,more:r[4]||0,m:x.m||0,fr:x.f||0,i:['package','gray']});(typeof o[0]=='number'?[[null,o[0],'','',null,o[1]]]:o).forEach(q=>D.buy.push([g.n,q[1],q[5]||1,x.h||0,g.w,gear(g.g,x.g),x.s||0,null,null,x.b||0,i,q[0]==null?'G'+x.i:'#'+q[0],typeof q[2]=='number'?(D.sg||[])[q[2]]||'':q[2],nn(q[3]),q[4]]))})}
/* favorites: [number, last real sale, {h, b, g}, [price in the other kind of shop, 's' shop or 'm' market]]. What isn't for sale in this window becomes D.gone, in a market a row without offers */
if(D.fav){const H=new Set((D.th?D.stalls:D.buy).map(q=>q.k));D.fav0=D.fav.map(r=>ky(r[0]));D.gone=D.fav.filter(r=>!H.has(ky(r[0]))).map(r=>{const g=get(r[0]),x=r[2]||{};ty(g);return{gh:1,id:'',k:ky(r[0]),n:g.n,last:r[1]||0,o:r[3]||null,i:['package','gray'],x:[g.n,0,0,x.h||0,g.w,gear(g.g,x.g),0,null,null,x.b||0]}});if(D.th)D.stalls.push(...D.gone)}
/* storage: [thing, in the bag, in storage, {l: his list, s: 1 the rest to storage}] */
if(D.bx){D.buy=[];D.sell=[];D.li=D.li||{};D.bx.forEach(r=>{const g=get(r[0],1),x=r[3]||{},n=bare(g.n).toLowerCase();ty(g);if(x.l!=null)D.li[n]=[x.l,x.s||0];if(r[2])D.buy.push([g.n,0,r[2],r[1],g.w,null,0]);else D.sell.push([g.n,0,r[1],g.w,null,null,0])})}
/* bag: [thing, how many, price, code of the list, {n: name, t: text, g: group, u: can be used, s: 1 the rest to storage, f: put aside for}] */
if(D.bg)D.r=D.bg.map(r=>{const g=get(r[0],1),x=r[4]||{},i=g.n.indexOf(' ('),n=i<0?g.n:g.n.slice(0,i),t=i<0?'':g.n.slice(i+2,-1);return Object.assign([x.n||n,r[1],g.w,x.t!=null?x.t:t,x.g||(g.t=='g'?'g':g.t=='i'?'u':g.t=='e'?/ Card$/.test(n)?'m':'a':'l'),r[2]||null,null,x.u||0,r[3]||0,x.s||0,g.t].concat(x.f?[x.f]:[]))});
if(D.packed)D.sell=D.sell.map(r=>{const g=get(r[0]),x=r[3]||{};ty(g);return[g.n,r[1],r[2],g.w,x.m==null?null:x.m,x.n||null,x.s||0,null,x.b||0,x.r||null,null].concat(x.k?[x.k]:[])});
(D.want||[]).forEach(r=>{const g=get(r[0]);ty(g);const w=[g.n,r[1],0,g.w,0,null,0,null,r[5]||0,null];w.ro=[r[2],r[3],nn(r[4])];w[2]=0;w.own=r[6]||0;D.sell.push(w)});
if(D.sets)D.sets=D.sets.map(s=>[typeof s[0]=='number'?S.get(s[0])||'':s[0],s[1].map(q=>[typeof q[0]=='number'?slotless(get(q[0]).n):q[0],q[1]])]);return D};window.C3G={get,open}})();
