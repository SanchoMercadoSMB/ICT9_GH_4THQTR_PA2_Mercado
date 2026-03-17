// Participation Activity 2
function compute_rank() {
    let math_score = Number(document.getElementById("math_score").value);

    if (math_score > 94) {
        window.alert('Gold');
    }
        if (math_score < 89) {
        window.alert('Silver');
    }
        if (math_score <= 84) {
        window.alert('Bronze');
    }

}   