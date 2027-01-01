
const API_URL = "https://render-fullstack-hpbh.onrender.com";

const submitBtn = document.getElementById("submitBtn");
const username = document.getElementById("username");
const result = document.getElementById("result");

submitBtn.addEventListener("click", async () => {

    const name = username.value.trim();

    if (name === "") {
        result.innerHTML = "Please enter your name";
        return;
    }

    try {

        // Send data to backend
        const response = await fetch(`${API_URL}/api/user`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name
            })

        });

        // Receive backend response
        const data = await response.json();

        result.innerHTML = data.message +
            " Welcome " + data.username;

    } catch (error) {

        result.innerHTML = "Backend connection failed";

        console.log(error);

    }

});
