const form = document.querySelector('form');
// const height = parseInt(document.querySelector('#height').value);
// writing height here will give it a blank value every time the pae refresh,
//that is not good as we want to enter value only after submit button is clicked,
//i.e. why we have to create a eventlisterner and enter value inside it

form.addEventListener('submit', function (e) {
  e.preventDefault();  // this prevent submit button to send request to the server

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const result = document.querySelector('#results');

  if (height === '' || height < 0 || isNaN(height)) {
    result.innerHTML = `Give a vaild Height ${height}`;
  } else if (weight === '' || weight < 0 || isNaN(weight)) {
    result.innerHTML = `Give a vaild Weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    if (bmi < 18.6) {
      result.innerHTML = `<span>Your BMI is ${bmi} and your category is Under weigth</span>`;
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      result.innerHTML = `<span>Your BMI is ${bmi} and your category is Normal</span>`;
    } else {
      result.innerHTML = `<span>Your BMI is ${bmi} and your category is Overweigth</span>`;
    }
  }
});
