const C = 2.9978 * (10**8)

function relativisticKineticEnergy() {
    let velocity = Number(document.getElementById("input-velocity").value);
    let mass = Number(document.getElementById("input-mass").value);
    let number = (mass * (C**2))/Math.sqrt(1/(1-((velocity**2)/(C**2))));

    let output = `The Relativistic Kinetic Energy is ${number}`;
    document.getElementById("result-number").innerText = output;
}