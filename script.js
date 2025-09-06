let count = 0;

function cc(card) {
  if ([2,3,4,5,6].includes(card)) count += 1;
  if ([10,"J","Q","K","A"].includes(card)) count -= 1;
  return count <=0 ? `${count} Hold` : `${count} Bet`;
}

console.log(cc(6));
console.log(cc(9));
