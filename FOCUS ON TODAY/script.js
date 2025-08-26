const checkboxList = document.querySelectorAll('.custom-checkbox');
const inputFields = document.querySelectorAll('.goal-input');
const progressBar = document.querySelector('.progress-bar');
const progressVal = document.querySelector('.progress-val');
const progressLabel = document.querySelector('.progress-label');

const allQuotes = [
    'Raise the bar by completing all goals!',
    'Well begun is half done',
    'Just a step away, keep going!',
    'Whoa, You just completed all goals, time for chillining :D'
]

const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {
    first: {
        name: '',
        isCompleted: false
    },
    second: {
        name: '',
        isCompleted: false
    },
    third: {
        name: '',
        isCompleted: false
    }
};
let completedGoalsCount = Object.values(allGoals).filter((goal) => goal.isCompleted).length;
progressVal.style.width = `${completedGoalsCount/3 * 100}%`;
progressVal.firstElementChild.innerText = `${completedGoalsCount}/3 completed`;
progressLabel.innerText = allQuotes[completedGoalsCount];

checkboxList.forEach((checkbox) => {
    checkbox.addEventListener('click', (e)=>{
        const allInputsFilled = [...inputFields].every((input)=>{
            return input.value;
        })
        if(allInputsFilled){
            checkbox.parentElement.classList.toggle('completed');
            const inputId = checkbox.nextElementSibling.id;
            allGoals[inputId].isCompleted = !allGoals[inputId].isCompleted;
            completedGoalsCount = Object.values(allGoals).filter((goal) => goal.isCompleted).length;
            localStorage.setItem('allGoals', JSON.stringify(allGoals));
            progressVal.style.width = `${(completedGoalsCount/3) * 100}%`;
            progressVal.firstElementChild.innerText = `${completedGoalsCount}/3 completed`;
            progressLabel.innerText = allQuotes[completedGoalsCount];
        } else{
            progressBar.classList.add('show-error');
        }
    })
})



inputFields.forEach((input)=>{
    input.value = allGoals[input.id].name;

    if(allGoals[input.id].isCompleted){
        input.parentElement.classList.add('completed');
    }

    input.addEventListener('focus', () => {
        progressBar.classList.remove('show-error');
    })

    input.addEventListener('input', (e)=>{
        if(allGoals[input.id].isCompleted){
            e.target.value = allGoals[input.id].name;
            return;
        }
        allGoals[input.id] = {
            name: input.value,
            isCompleted: false
        }
        localStorage.setItem('allGoals', JSON.stringify(allGoals));
    })
})

