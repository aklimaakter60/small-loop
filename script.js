//Guess the number function
function guessTheNumber(difficulty){
	let randomNumber;
	let attemps=0;
	let maxAttemps;
	let range;

	//Set difficulty-based parameters
	switch(difficulty){
		case 'easy':
		  maxAttemps=5;
		  range=10;
		  randomNumber=Math.floor(Math.random()*10)+1;
		 // console.log(randomNumber);
		  break;
		case 'medium':
			maxAttemps=7;
			range=50;
			randomNumber=Math.floor(Math.random()*50)+1;
		  //console.log(randomNumber);
			break;
		case 'hard':
			maxAttemps=10;
			range=100;
			randomNumber=Math.floor(Math.random()*100)+1;
		  //console.log(randomNumber);
			break;
		default:
			console.error(
				"Invalid difficulty level,Choose'easy','medium','hard'"
				);
	
	}
 
 //Get user input defficulty
	while(attemps<maxAttemps){
		let guess=parseInt(
			prompt(
				`Guess a number between 1 and ${range}(Inclusive).You have ${
			   maxAttemps-attemps
			  } attemps left`
		  )
		);
		attemps++;


	  if(guess===randomNumber){
		  console.log(
		  	'Congratulation! You guessed the number in',
		  	attemps,
		  	'attemps');
		  break;
	  }else if(guess<randomNumber){
	  	console.log('To Low,Try Again');
	  }else{
	  	console.log('To High,Try Again');
	  }
	}
	if(maxAttemps===attemps){
		console.log('Sorry,You ran out of attemps.The Number was',randomNumber);
	}

}



//Get user input defficulty
let difficulty=prompt('Choose difficulty(easy,medium,hard)').toLowerCase();
 
guessTheNumber(difficulty);
