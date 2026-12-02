const zero = "0";
const dec = ".";
let a = zero;
let b = zero;
let ope = "";
let isOpeClicked = false;
let formula = "";

function calculate (a, b, ope) {
    const ai = parseFloat(a, 10);
    const bi = parseFloat(b, 10);

    if (ope === "+") {
        return ai + bi;
    }else if (ope === "-") {
        return ai - bi;
    }else if (ope === "*") {
        return ai * bi;
    }else {
        return ai / bi;
    }
}

$(function() {
    $(".num").on("click", function() {
        if (!isOpeClicked) {
            a += $(this).text();
            formula = a;
        }else {
            b += $(this).text();
            formula = a + ope + b;
        };
        $("#formula").text(formula);
    });

    $("#dec").on("click", function() {
        if (!isOpeClicked) {
            if (a.slice(-1) !== dec) {
                a += dec;
                formula = a;    
            }
        }else {
            if (b.slice(-1) !== dec) {
                b += dec;
                formula = a + ope + b;
            }
        };
        $("#formula").text(formula);        
    });

    $(".ope").on("click", function() {
        ope = $(this).text();
        isOpeClicked = true;
        formula = a + ope;
        $("#formula").text(formula);
    });

    $("#equal").on("click", function() {
        a = calculate(a, b, ope);
        formula = a;
        b = zero;
        $("#formula").text(formula);
    });

    $("#ac").on("click", function() {
        a = zero;
        b = zero;
        ope = "";
        isOpeClicked = false;
        formula = a;
        $("#formula").text(formula);
    });
});