const srn=document.querySelector('.screen');
let ci='';
let pi='';
let op=null;

function updateScreen() {
    srn.textContent = ci || pi || '0';
}

function chnumber(num){
  if( ci===0 && num !=0){
    ci=num;
  }
  else{
    ci+=num;
  }
  updateScreen();
}

function choperator(opr){
  if(ci===''){return}
  if (pi !== '') {
        calculate();
    }
    
    op = opr;
    pi= ci;
    ci ='';

}

function adddot() {
    // Only add a dot if one doesn't already exist in the current number
    if (!ci.includes('.')) {
        ci += '.';
        updateScreen();
    }
}


function clearelement() {
    // Check if there is anything to delete first
    if (ci !== '') {
        // slice(0, -1) starts at the beginning (0) and removes exactly 1 character from the end (-1)
        ci = ci.slice(0, -1);
    }
    
    updateScreen();
}

function calculate() {
    let result;
    const prev = parseFloat(pi);
    const current = parseFloat(ci);

    // Stop if either variable isn't a valid number
    if (isNaN(prev) || isNaN(current)) return;

    // Perform the math based on the stored operator
    switch (op) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case 'x':
            result = prev * current;
            break;
        case '/':
            // Prevent division by zero errors
            result = current === 0 ? 'Error' : prev / current;
            break;
        default:
            return;
    }

    // Store the result back into currentInput for further chaining
    ci = result.toString();
    op = null;
    pi = '';
    updateScreen();
}

