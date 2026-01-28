document.addEventListener('DOMContentLoaded', function() {
    let mcqs = document.querySelectorAll('#mcq .question');
                
    mcqs.forEach(function (question) {
        let buttons = question.querySelectorAll('button');
        let result = question.querySelector('p');

        buttons.forEach(function (button) {
            button.addEventListener('click', function() {
                buttons.forEach(function (btn) {
                    btn.style.backgroundColor = '';    
                    btn.style.borderColor = '';
                });

                if (button.dataset.correct === "true") {
                    button.style.backgroundColor = 'green';
                    result.textContent = 'Correct!';
                    result.style.color = 'green';
                }
                else {
                    button.style.backgroundColor = 'red';
                    result.textContent = 'Incorrect!';
                    result.style.color = 'red';
                }

                buttons.forEach(function(btn) {
                    if (btn !== button && btn.dataset.correct !== "true") {
                        btn.style.borderColor = 'red';
                    }
                    if (btn.dataset.correct === "true") {
                        btn.style.backgroundColor = 'green';
                    }
                });
            });
        });
    });

    let frs = document.querySelectorAll('#free_response .question');

    frs.forEach(function(question) {
        let form = question;
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            let result = form.querySelector('p');
            let userInput = form.querySelector('input');
                        
            let answer = userInput.value.trim().toLowerCase();

            if (answer) {                           
                if (answer === userInput.id) {
                    userInput.style.borderColor = 'green';
                    result.textContent = 'Correct!';
                    result.style.color = 'green';
                }
                else {
                    userInput.style.borderColor = 'red';
                    result.textContent = `Incorrect! ${userInput.id}`;
                    result.style.color = 'red';
                }
            }
            else {
                userInput.style.borderColor = 'red';
                result.textContent = 'Please provide an answer.';
                result.style.color = 'red';
            }
        });
    });
});