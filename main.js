// COSNT
const america = document.getElementById("btn1");
const europa = document.getElementById("btn2");
const time = document.getElementById("time");
const date = document.getElementById("date");
const day = document.getElementById("day");

// DATE
const date2 = new Date();
date.textContent = date2.toLocaleDateString('en-US',{
    month: "long",
    day: 'numeric',
    year: 'numeric'
});   

const date3 = new Date();
day.textContent = date3.toLocaleDateString('en-US',{
    weekday: 'long'
});



// BUTTONS
function Buttons(btn1, btn2){
    btn1.classList.add("active");
    btn2.classList.remove("active");
}

america.addEventListener("click", () => Buttons(america, europa));
europa.addEventListener("click", () => Buttons(europa, america));


// TIME 
let clockInterval;

function static(){
    const staticDate = new Date();
    time.textContent = staticDate.toLocaleTimeString();
    america.classList.add("active");

    clearInterval(clockInterval);
    clockInterval = setInterval(static, 1000);
}

static();

function TimeSetA(){
    const timeAmerica = new Date;
    time.textContent = timeAmerica.toLocaleTimeString();
    // setInterval(TimeSetA, 1000);
    clearInterval(clockInterval);
    clockInterval = setInterval(TimeSetA, 1000);
};

function TimeSetE(){
    const timeEuropa = new Date;
    time.textContent = timeEuropa.toLocaleTimeString('en-us', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    // setInterval(TimeSetE, 1000); 
    clearInterval(clockInterval);
    clockInterval = setInterval(TimeSetE, 1000);
};

america.addEventListener("click", () => TimeSetA());
europa.addEventListener("click", () => TimeSetE());

