let output = document.getElementById("output")

function generate() {
    let kalimat = document.getElementById("input").value
    let kata = kalimat.split(" ")
    let hasil = kata.map(kata => kata + "cuh").join(" ")

    return output.innerHTML = hasil
}

async function copy() {
    try {
        await navigator.clipboard.writeText(document.getElementById("output").innerText);
        alert("Copied!");
    } catch (err) {
        console.error("Failed to copy:", err);
    }
}
