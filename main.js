const zero = "0";
const dec = ".";
let a = zero;
let b = zero;
let ope = "";
let isOpeClicked = false;
let formula = "";

function calculate (a, b, ope) {
    const af = parseFloat(a, 10);
    const bf = parseFloat(b, 10);

    if (ope === "+") {
        return Math.round((af + bf)*10) / 10;
    }else if (ope === "-") {
        return Math.round((af - bf)*10) / 10;
    }else if (ope === "*") {
        return Math.round((af * bf)*10) / 10;
    }else {
        return Math.round((af / bf)*10) / 10;
    }
}

function isNotZeroFirstCharacter (s) {
    if (s.slice(0, 1) !== "0" || s.slice(1, 2) === ".") {
        return true;
    }else {
        return false;
    }
}

$(function() {
    $("#zero2").on("click", function() {
        if (!isOpeClicked) {
            if (isNotZeroFirstCharacter(a)) {
                a += $("#zero2").text();
            }else {
                a = zero;
            }
            formula = a;
        }else {
            if (isNotZeroFirstCharacter(b)) {
                b += $("#zero2").text();
            }else {
                b = zero;
            }
            formula = a + ope + b;
        };
        $("#formula").text(formula);
    });

    $(".num").on("click", function() {
        if (!isOpeClicked) {
            if (isNotZeroFirstCharacter(a)) {
                a += $(this).text();
            }else {
                a = $(this).text();                
            }
            formula = a;
        }else {
            if (isNotZeroFirstCharacter(b)) {
                b += $(this).text();
            }else {
                b = $(this).text();
            }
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