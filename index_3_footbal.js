const text = 'spartak is champion!';
const a = text.match(/\bspartak\b/);
const b = text.match(/\bzenit\b/);

const aCount = a ? a.length : 0;
const bCount = b ? b.length : 0;

if(aCount > bCount) {
        console.log('spartak');
}
else if(bCount > aCount) {

        console.log('zenit');
} else {
console.log('dinamo');
}