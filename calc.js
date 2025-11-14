const options = [
    { value: 'Amir', text: 'Amir' },
    { value: 'Beryl', text: 'Beryl' },
    { value: 'Cassius', text: 'Cassius' },
    { value: 'Haru', text: 'Haru' },
    { value: 'Hugo', text: 'Hugo' },
    { value: 'Kayron', text: 'Kayron' },
    { value: 'Khalipe', text: 'Khalipe' },
    { value: 'Lucas', text: 'Lucas' },
    { value: 'Luke', text: 'Luke' },
    { value: 'Magna', text: 'Magna' },
    { value: 'Maribell', text: 'Maribell' },
    { value: 'Mei Lin', text: 'Mei Lin' },
    { value: 'Mika', text: 'Mika' },
    { value: 'Nia', text: 'Nia' },
    { value: 'Orlea', text: 'Orlea' },
    { value: 'Owen', text: 'Owen' },
    { value: 'Rei', text: 'Rei' },
    { value: 'Renoa', text: 'Renoa' },
    { value: 'Rin', text: 'Rin' },
    { value: 'Selena', text: 'Selena' },
    { value: 'Tressa', text: 'Tressa' },
    { value: 'Veronica', text: 'Veronica' },
    { value: 'Yuki', text: 'Yuki' }

];

const dropdownIds = ["dropdown1", "dropdown2", "dropdown3"];

document.querySelectorAll('.dropdown-container').forEach(container => {
    const button = container.querySelector('.dropdown-button');
    const menu = container.querySelector('.dropdown-menu');

    options.forEach(opt => {
        const item = document.createElement("div");
        item.className = "dropdown-item";
        item.textContent = opt.text;
        item.dataset.value = opt.value;

        item.addEventListener('click', () => {
            button.textContent = opt.text + ' ';
            const arrow = document.createElement('span');
            arrow.className = 'arrow';
            arrow.textContent = '▼';
            button.appendChild(arrow);
            menu.classList.remove('active');
            button.classList.remove('active');
        });

        menu.appendChild(item);
    });

    button.addEventListener('click', () => {
        menu.classList.toggle('active');
        button.classList.toggle('active');
    });

    document.addEventListener('click', e => {
        if (!container.contains(e.target)) {
            menu.classList.remove('active');
            button.classList.remove('active');
        }
    });
});

const input = document.getElementById('tierInput');
const outputs = document.querySelectorAll('.maxCost');
input.addEventListener('input', () => {
    if (input.value < 1) {
        input.value = 1;
    } else if (input.value > 15) {
        input.value = 15;
    }
    outputs.forEach(span => {
        span.textContent = input.value * 10 + 20;
    });
});
const char_1_inputs = document.querySelectorAll('.character-1');
const char_2_inputs = document.querySelectorAll('.character-2');
const char_3_inputs = document.querySelectorAll('.character-3');
let char_1_total = document.getElementById('char1Total');
let char_2_total = document.getElementById('char2Total');
let char_3_total = document.getElementById('char3Total');
document.getElementById('new-run').addEventListener('click', function() {
    char_1_inputs.forEach(input => {
        input.value = 0;
        char_1_total.textContent = '0';
    });
    char_2_inputs.forEach(input => {
        input.value = 0;
        char_2_total.textContent = '0';
    });
    char_3_inputs.forEach(input => {
        input.value = 0;
        char_3_total.textContent = '0';
    });
});

function updateTotalChar1() {
    let c1_copy = document.getElementById("c1-copy").valueAsNumber
    let c1_base = document.getElementById("c1-base-removal").valueAsNumber || 0;
    let c1_other = document.getElementById("c1-other-removal").valueAsNumber || 0;
    if(c1_copy > 5) {
        document.getElementById("c1-copy").value = 5;
        c1_copy = 5;
    }
    if(c1_base > 5) {
        document.getElementById("c1-base-removal").value = 5;
        c1_base = 5;
    }
    if(c1_other > 5) {
        document.getElementById("c1-other-removal").value = 5;
        c1_other = 5;
    }
    let total = 0;
    total += document.getElementById("c1-neutral").valueAsNumber * 20 || 0;
    total += document.getElementById("c1-epiphany").valueAsNumber * 10 || 0;
    total += document.getElementById("c1-monster").valueAsNumber * 80 || 0;
    total += document.getElementById("c1-forbidden").valueAsNumber * 20 || 0;
    total += document.getElementById("c1-divine").valueAsNumber * 20 || 0;
    total += document.getElementById("c1-conversion").valueAsNumber * 10 || 0;
    if (c1_copy > 1) {
        total += ((c1_copy-1) ** 2) * 10;
    }
    if(c1_base + c1_other > 1) {
        total += ((c1_base + c1_other - 1) ** 2) * 10;
        total += (c1_base * 20);
    } else if(c1_base > 0) {
        total += 20;
    }
    char_1_total.textContent = total;
}

function updateTotalChar2() {
    let c2_copy = document.getElementById("c2-copy").valueAsNumber
    let c2_base = document.getElementById("c2-base-removal").valueAsNumber || 0;
    let c2_other = document.getElementById("c2-other-removal").valueAsNumber || 0;
    if(c2_copy > 5) {
        document.getElementById("c2-copy").value = 5;
        c2_copy = 5;
    }
    if(c2_base > 5) {
        document.getElementById("c2-base-removal").value = 5;
        c2_base = 5;
    }
    if(c2_other > 5) {
        document.getElementById("c2-other-removal").value = 5;
        c2_other = 5;
    }
    let total = 0;
    total += document.getElementById("c2-neutral").valueAsNumber * 20 || 0;
    total += document.getElementById("c2-epiphany").valueAsNumber * 10 || 0;
    total += document.getElementById("c2-monster").valueAsNumber * 80 || 0;
    total += document.getElementById("c2-forbidden").valueAsNumber * 20 || 0;
    total += document.getElementById("c2-divine").valueAsNumber * 20 || 0;
    total += document.getElementById("c2-conversion").valueAsNumber * 10 || 0;
    if (c2_copy > 1) {
        total += ((c2_copy-1) ** 2) * 10;
    }
    if(c2_base + c2_other > 1) {
        total += ((c2_base + c2_other - 1) ** 2) * 10;
        total += (c2_base * 20);
    } else if(c2_base > 0) {
        total += 20;
    }
    char_2_total.textContent = total;
}

function updateTotalChar3() {
    let c3_copy = document.getElementById("c3-copy").valueAsNumber
    let c3_base = document.getElementById("c3-base-removal").valueAsNumber || 0;
    let c3_other = document.getElementById("c3-other-removal").valueAsNumber || 0;
    if(c3_copy > 5) {
        document.getElementById("c3-copy").value = 5;
        c3_copy = 5;
    }
    if(c3_base > 5) {
        document.getElementById("c3-base-removal").value = 5;
        c3_base = 5;
    }
    if(c3_other > 5) {
        document.getElementById("c3-other-removal").value = 5;
        c3_other = 5;
    }
    let total = 0;
    total += document.getElementById("c3-neutral").valueAsNumber * 20 || 0;
    total += document.getElementById("c3-epiphany").valueAsNumber * 10 || 0;
    total += document.getElementById("c3-monster").valueAsNumber * 80 || 0;
    total += document.getElementById("c3-forbidden").valueAsNumber * 20 || 0;
    total += document.getElementById("c3-divine").valueAsNumber * 20 || 0;
    total += document.getElementById("c3-conversion").valueAsNumber * 10 || 0;
    if (c3_copy > 1) {
        total += ((c3_copy-1) ** 2) * 10;
    }
    if(c3_base + c3_other > 1) {
        total += ((c3_base + c3_other - 1) ** 2) * 10;
        total += (c3_base * 20);
    } else if(c3_base > 0) {
        total += 20;
    }
    char_3_total.textContent = total;
}

// Set input values
document.querySelectorAll("input.character-1").forEach(input => {
    input.addEventListener("input", () => {
        if(isNaN(input.value) || input.value < 0) {
            input.value = 0;
        }
        updateTotalChar1();
        
    });
});

document.querySelectorAll("input.character-2").forEach(input => {
    input.addEventListener("input", () => {
        if(isNaN(input.value) || input.value < 0) {
            input.value = 0;
        }
        updateTotalChar2();
        
    });
});
document.querySelectorAll("input.character-3").forEach(input => {
    input.addEventListener("input", () => {
        if(isNaN(input.value) || input.value < 0) {
            input.value = 0;
        }
        updateTotalChar3();
        
    });
});

document.querySelectorAll(".btn-group").forEach(group => {
    const input = group.querySelector("input");
    group.querySelector(".number-button-sub")?.addEventListener("click", () => {
        input.value = parseInt(input.value || 0, 10) - 1;
        input.dispatchEvent(new Event("input")); // trigger any input listeners
    });

    group.querySelector(".number-button-add")?.addEventListener("click", () => {
        input.value = parseInt(input.value || 0, 10) + 1;
        input.dispatchEvent(new Event("input")); // trigger any input listeners
    });

});
