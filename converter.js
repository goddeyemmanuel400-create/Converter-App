const button = document.querySelector('button');
button.onclick = function handle_convert() {
    const input = (document.querySelector('input'));
    const result = document.getElementById('result');
    let convert = (input.value / 1000);
    result.innerHTML = `result in meters is ${convert}`
    if (isNaN(input.value)) {
        result.innerHTML = "input number"
    }
    input.value = "";
}