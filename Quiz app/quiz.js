import fs from 'fs';
import readline from 'readline';
import chalk from 'chalk';

const questions = JSON.parse(fs.readFileSync('question.json', 'utf-8'));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

 let score = 0;
 let index = 0;
 console.log(chalk.yellow.bold("Wellcome to the quiz App!"));

 function askQuestion(){
    if (index < questions.length){
       const q = questions[index];
       console.log(chalk.blue(`\nQ${index + 1}: ${q.question}`));
       q.options.forEach((option, i) => {
        console.log(chalk.green(`${i +1}. ${option}`));
       });
       rl.question(chalk.cyan("your Answer Number: "), (answer)=>{
          const userAnswer = parseInt(answer);
          if(userAnswer === q.Answer){
            console.log(chalk.green("Correct!"));
            score++;
          }else{
            console.log(chalk.red(`Wrong! The Correct Answer was: ${q.Answer} `))
          }
          index++;
          askQuestion();
       })
      
    } else {
        console.log(chalk.yellow.bold(`\nQuiz Over! Your final score is: ${score}/${questions.length}`));
        rl.close();
    }

 }
 askQuestion();