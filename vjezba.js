const express = require("express");
const app = express()
const mongoose = require("mongoose");
const Task = require("./podaci")
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/Boze-pomozi")
    .then(() => {
        console.log("");
    })
    .catch(error => {
        console.log(error);
    });

  const readline = require('node:readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
  
function ponovo() {
console.log(">To do list<")
console.log("1. Add task")        
console.log("2. Show Task")    
console.log("3. Mark as done")    
console.log("4. Delete task") 
console.log("5. Exit")    



rl.question('Choose an option (1-5)', userinput => {
    if((userinput) === "1") {
        rl.question('what would you like to add? ',  async (input1) => {
            console.log(`"added" ${input1}`);
            const task = new Task({ name: input1, done: false})

          rl.question("Press B to return to menu: ", (input) => {
    if (input.toLowerCase() === "b") {
        ponovo()
    }
})  
await task.save()





})}

else if((userinput) === "2") {
    async function run() {
        try {
            const task1 = await Task.find()
            task1.forEach((task, index) => {

                if(task.done === false) {
                    console.log(`${index + 1} ${task.name} "not done"`)
                }
                else if(task.done === true) {
                    console.log(`${index + 1} ${task.name} "done"`)

                   
         } })
               rl.question("Press B to return to menu: ", (input) => {
    if (input.toLowerCase() === "b") {
        ponovo()
    }
}) 
        } catch (e) {
            console.log(e)
        }
    }
    run()
}


else if((userinput) === "4") {
    async function run() {
        try {
            const task1 = await Task.find()
            task1.forEach((task, index) => {
                if(task.done === false) {
                    console.log(`${index + 1} ${task.name} "not done"`)
                }
                else if(task.done === true) {
                    console.log(`${index + 1} ${task.name} "done"`)
                }
                     
            })
            rl.question('Which task would you like to delete? ', async (input2) => {

    const number = Number(input2)

    if (number < 1 || number > task1.length) {
        console.log("Task number is invalid")
        return ponovo()
    }

    const taskToDelete = task1[number - 1]

    await Task.deleteOne({ _id: taskToDelete._id })

    console.log("Task deleted successfully")

    rl.question("Press B to return to menu: ", (input) => {
        if (input.toLowerCase() === "b") {
            ponovo()
        }
    })
})
        } catch (e) {
            console.log(e)
        }

    }

    run()
}
    else if((userinput) === "3") {
    async function run() {
        try {
            const task1 = await Task.find()
            task1.forEach((task, index) => {

                if(task.done === false) {
                    console.log(`${index + 1} ${task.name} "not done"`)
                }
                else if(task.done === true) {
                    console.log(`${index + 1} ${task.name} "done"`)
                }
                      rl.question("Press B to return to menu: ", (input) => {
    if (input.toLowerCase() === "b") {
        ponovo()
    }
}) 
            })

            rl.question('Which task would you like to mark as done? ', async (input3) => {
                const taskcekirat = task1[input3 - 1]
                await Task.updateOne({ _id: taskcekirat._id }, { done: true })
                console.log("Task is done")
                rl.question("Press B to return to menu: ", (input) => {
    if (input.toLowerCase() === "b") {
        ponovo()
    }
}) 
            })
        } catch (e) {
            console.log(e)
        }
    }

    run()
    }
    else if((userinput) === "5") {
        console.log("Press CTRL + C to exit")
        rl.close()
    }
})}

ponovo()