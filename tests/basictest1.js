
var score = [12,13,16,19,20]

var evenScore = []

for(i=0;i<score.length;i++){

    if(score[i]%2==0){
        evenScore.push(score[i])
    }

    
}
console.log(evenScore)


let newFilterEvenScore = score.filter(score=>score%2==0)
console.log(newFilterEvenScore)s