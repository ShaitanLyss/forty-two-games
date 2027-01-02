// The scoring rules, used by research/score.mjs to compute points and by build.mjs to describe them.
export const LIM={leadGold:500,leadBy:15,wonMin:3,payoffShare:.5,payoffSec:90,payoffFrom:5,campCs:8,aloneFrom:14,paidSec:12,aloneRange:2500,minPerDeath:15,tradeSec:60,tradeRange:4000};
const n=['zero','one','two','three','four','five'];
export const RULES=[
['fight','Fights','Your team wins the fights you’re in, and does better in them than in the fights you miss.'],
['lead','Lead',`By ${LIM.leadBy} minutes, you or a teammate you helped had gained ${LIM.leadGold} gold on their opponent.`],
['used','Payoff',`You won at least ${n[LIM.wonMin]} fights, and ${LIM.payoffShare===.5?'half':Math.round(LIM.payoffShare*100)+'%'} of them led to a tower, inhibitor, dragon, grubs, Herald or Baron within ${LIM.payoffSec} seconds. For junglers, taking two camps more than their jungler counts too. Fights before ${LIM.payoffFrom}:00 don’t count, because nothing is up yet.`],
['clean','Clean',`No more than about one costly death every ${LIM.minPerDeath} minutes. A death is fine if you won the fight, if your team took an objective right there afterwards, or if a tower or minions got the kill.`]];
