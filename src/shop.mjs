// Buying guide per champion. first: [gold, [items], note]; pick: [title, item, text, stat]; state: ahead/even/behind lists.
const B="Blade of The Ruined King",K='Kraken Slayer',LS='Long Sword',LC='Lost Chapter',NLR='Needlessly Large Rod',IE='Infinity Edge',LDR="Lord Dominik's Regards";
export const S={
vayne:{
intro:'You’ll nearly always buy an on-hit item, then Guinsoo’s, then Terminus. The real question is which one comes first.',
first:[['450',['Cull'],'Only in a quiet lane, before about 6 minutes.'],['650',['Boots',LS],'If you’re getting hit by skillshots or run down.'],['700',['Recurve Bow'],'<strong>The best piece when you haven’t decided.</strong> Blade, Kraken, Guinsoo’s and Terminus all use it.'],['875',['Pickaxe'],'Commits you to Blade first, and Guinsoo’s needs one too.'],['900',['Vampiric Scepter'],'For Blade, when you’re being poked and need to heal.'],['1,200',['Hearthbound Axe'],'For Kraken, when you can trade. Good damage and attack speed at once.']],
pickT:'Blade or Kraken?',
pick:[['Blade of the Ruined King',B,'6% of their current health on every hit, plus life steal. Best on <strong>healthy, high-health targets</strong>, and it works from the first auto. Buy it into tanks and bruisers, or when lane is rough and you need healing.','52.0% win rate as first item'],['Kraken Slayer',K,'120 to 160 extra damage every third hit, up to 75% more on low targets. Best for <strong>finishing squishy champions</strong>. It’s 200 gold cheaper and its pieces are easier to buy.','52.0% win rate as first item'],['Essence Reaver','Essence Reaver','The crit route, then Fiendhunter Bolts and Lord Dominik’s. A Masters Vayne main uses it into three or more ranged champions, or lots of assassins.','51.7% win rate as first item']],
rule:'<strong>The tipping point is about 2,000 health.</strong> Over a whole fight, Blade does more damage to anyone above that, and Kraken to anyone below. So look at who you’ll actually be hitting: two or more bruisers or tanks means Blade, mostly squishy means Kraken. They win equally often, so don’t agonise over it.',
ahead:['Finish the item before upgrading boots','Then Guinsoo’s, and Terminus or Infinity Edge third','Skip defence until someone can actually kill you'],
even:['Berserker’s around the same time as your first item','Guinsoo’s second: Recurve, Pickaxe, then the 400 gold Tome','Terminus third, then Lord Dominik’s or Jak’Sho'],
behind:['Basic boots first, tier 2 later','Vampiric Scepter into Blade, so you can stay in lane','Never sit on random pieces: finish one item','Jak’Sho or Guardian Angel earlier if they dive you']},
aphelios:{
intro:'Crit first, always. You need Infinity Edge second, so your first item should be the one your first recall can pay for.',
first:[['450',['Cull'],'If you’re forced back early and lane is quiet. Many players buy it, but don’t recall just for it.'],['700',[LS,LS],'Turns into Serrated Dirk for 300 more.'],['875',['Pickaxe'],'Goes into Collector, Hexoptics or Infinity Edge. Safe choice.'],['1,000',['Serrated Dirk'],'You’re going Collector. Strong for early kills.'],['1,300',['B. F. Sword'],'<strong>The best recall you can have.</strong> Goes into Stormrazor or Infinity Edge.']],
pickT:'Which first item?',
pick:[['Stormrazor','Stormrazor','A burst of speed on your charged auto, on a champion with no dash. Take it when you can afford a B. F. Sword early. It has the best results of the three.','53.1% win rate as first item'],['The Collector','The Collector','Cheaper pieces and more kill power. Take it when you’re killing people early or they’re all squishy.','51.0% win rate as first item'],['Hexoptics C44','Hexoptics C44','More damage from far away, and extra range after a takedown. Fine into short-range teams.','50.7% win rate as first item']],
rule:'<strong>Infinity Edge second, nearly every game.</strong> Then Lord Dominik’s third, or Phantom Dancer if you mostly need to move and hit faster. Leave Mortal Reminder to a teammate when you can, because it costs you a lot of damage.',
ahead:['With a huge lead, rush Infinity Edge first','Phantom Dancer third for the most damage while kiting','Guardian Angel last, to protect your shutdown'],
even:['First item, Berserker’s, Infinity Edge, Lord Dominik’s','Buy the largest piece you can: B. F. Sword, then Pickaxe, then Cloak'],
behind:['Phantom Dancer is only 2,650 and has cheap pieces','Shieldbow third if one champion keeps bursting you','Take farm on the safe side, because this champion needs items']},
ziggs:{
intro:'Start Doran’s Ring. Mana comes first, then magic penetration, then raw power.',
first:[['400',['Tear of the Goddess'],'If you want Archangel’s second. Good in slow lanes.'],['650',['Boots','Dark Seal'],'After an early death, or when you expect takedowns.'],['700',['Sapphire Crystal','Amplifying Tome'],'Most of a Lost Chapter. Mana first if you’re running dry.'],['1,100',['Hextech Alternator'],'If your mana is fine. It’s also part of Shadowflame.'],['1,200',[LC],'<strong>The recall to aim for.</strong> Mana problems over.']],
pickT:'Luden’s or Blackfire?',
pick:[["Luden's Echo","Luden's Echo",'Burst on the target you hit. Your default, especially into squishy lanes.','52.6% win rate as first item'],['Blackfire Torch','Blackfire Torch','Burn that spreads over groups, with more haste. Take it into melee teams and tanks who’ll stand in your spells.','52.3% win rate as first item']],
rule:'They’re close to equal in bot lane. <strong>Second item depends on your gold:</strong> Shadowflame if you can buy a Needlessly Large Rod (1,200) in one go, Horizon Focus if you can’t, because it’s made of 850 gold pieces.',
ahead:['Needlessly Large Rod, then Shadowflame, then Rabadon’s','Dark Seal early, and Mejai’s near 10 stacks if you aren’t dying'],
even:['Luden’s, Sorcerer’s, Shadowflame, Rabadon’s','Archangel’s second if you started a Tear'],
behind:['Horizon Focus second: cheap, with easy pieces','Seeker’s Armguard (1,600) if divers reach you. It works once like Zhonya’s','Void Staff only if they’re really buying magic resist']},
ziggsmid:{
intro:'Same shopping list as bot, with two differences: Luden’s is clearly better here, and assassins are more common.',
first:[['650',['Boots','Dark Seal'],'Into skillshot mages, or after an early death.'],['700',['Sapphire Crystal','Amplifying Tome'],'Most of a Lost Chapter.'],['1,200',[LC],'<strong>The recall to aim for.</strong>']],
pickT:'First item',
pick:[["Luden's Echo","Luden's Echo",'Your default in mid.','52.5% win rate as first item'],['Blackfire Torch','Blackfire Torch','Only into melee or tanky lanes.','51.3% win rate as first item']],
rule:'<strong>Into an assassin</strong>, buy Seeker’s Armguard after your first item. It’s cheap, gives armour and can save your life once. Finish Zhonya’s third.',
ahead:['Needlessly Large Rod, Shadowflame, then Rabadon’s'],
even:['Luden’s, Sorcerer’s, Shadowflame, Rabadon’s'],
behind:['Stormsurge second: 2,800, with speed and penetration','Farm waves first. You clear fast enough to catch up']},
viego:{
intro:'Your first item is about how the early game went. Boots are about what’s killing you.',
first:[['650',['Dagger',LS],'Poor recall. Goes into Hearthbound Axe. Add boots when you can.'],['775',['Rectrix'],'For Kraken. A little speed for ganks.'],['1,000',['Serrated Dirk'],'<strong>Best after an early kill.</strong> Goes into Collector or Hubris.'],['1,200',['Hearthbound Axe'],'For Kraken. Faster clears straight away.']],
pickT:'Which first item?',
pick:[['Kraken Slayer',K,'Clears camps faster and wins longer duels. Take it when the start was quiet or you’re behind.','51.5% win rate as first item'],['The Collector','The Collector','Burst and extra gold per kill. Take it when you have kills and squishy targets.','52.3% win rate as first item'],['Hubris','Hubris','Grows with every takedown. A Master Viego main’s favourite, but only worth it if you keep killing.','52.3% win rate as first item']],
rule:'<strong>Collector is second</strong> if you didn’t start with it. Then Lord Dominik’s if they have armour or health, or Shieldbow if you die before you can possess anyone.',
ahead:['Infinity Edge second or third','Berserker’s are fine, since you’re the one attacking','Guardian Angel fourth'],
even:['Kraken, Collector, then Lord Dominik’s or Shieldbow','Steelcaps into attack damage, Mercury’s into CC'],
behind:['Shieldbow second, earlier than usual','Defensive boots before your second item','Spend on whatever clears camps fastest']},
hwei:{
intro:'Start Doran’s Ring, and keep it a long time: a Master Hwei main only sells it to reach an important item.',
first:[['650',['Boots','Dark Seal'],'After an early death or an early kill. Seal is a good buy on him.'],['700',['Sapphire Crystal','Amplifying Tome'],'Most of a Lost Chapter. Your mana runs out before your health does.'],['700',['Tear of the Goddess','Boots'],'The safe option, if you’re only trying to survive.'],['1,200',[LC],'<strong>Wait one more wave for this if you safely can.</strong>']],
pickT:'First item',
pick:[['Blackfire Torch','Blackfire Torch','Your default. Your spells burn everyone they touch, and one QE clears the wave.','52.8% win rate as first item'],["Luden's Echo","Luden's Echo",'Only into squishy, long-range teams who won’t stand in your fire.','51.7% win rate as first item'],["Archangel's Staff","Archangel's Staff",'Into melee and burst. It becomes a big shield later.','51.6% win rate as first item']],
rule:'<strong>Second item:</strong> Shadowflame into squishy teams if you can buy the big rod, Stormsurge if you can’t. Liandry’s when they stack health. Rocketbelt when you need a dash. Get Cryptbloom as soon as they buy magic resist.',
ahead:['Needlessly Large Rod, then Shadowflame','Rabadon’s third, or second with a big lead','Turn a stacked Dark Seal into Mejai’s'],
even:['Blackfire, Sorcerer’s, Shadowflame or Liandry’s, then Rabadon’s','Zhonya’s third if someone can reach you'],
behind:['Lucidity boots: cheaper, and your spells come back sooner','Rocketbelt second: 2,650, with health and a dash','Seeker’s Armguard before finishing Zhonya’s']}
};
