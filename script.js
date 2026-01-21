let donors = JSON.parse(localStorage.getItem("donors")) || [];

const form = document.getElementById("donorForm");
const donorList = document.getElementById("donorList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let donor = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        bloodGroup: document.getElementById("bloodGroup").value,
        city: document.getElementById("city").value,
        phone: document.getElementById("phone").value
    };

    donors.push(donor);
    localStorage.setItem("donors", JSON.stringify(donors));

    displayDonors();
    form.reset();
});

function displayDonors() {
    donorList.innerHTML = "";

    donors.forEach((d, i) => {
        donorList.innerHTML += `
            <p>
                <b>${i + 1}. ${d.name}</b><br>
                Blood Group: ${d.bloodGroup}<br>
                City: ${d.city}<br>
                Phone: ${d.phone}
            </p>
            <hr>
        `;
    });
}

// show saved donors when page loads
displayDonors();
