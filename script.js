
function generateCard() {

    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let college = document.getElementById("college").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let skills = document.getElementById("skills").value;

    localStorage.setItem("cardData", JSON.stringify({
    name: name,
    role: role,
    college: college,
    email: email,
    phone: phone,
    skills: skills
    }));
    

    document.getElementById("displayName").innerText =
        name || "Your Name";

    document.getElementById("displayRole").innerText =
        role || "Your Designation";

    document.getElementById("displayCollege").innerText =
        college || "Your College";

    document.getElementById("displayEmail").innerText =
        email || "Your Email";

    document.getElementById("displayPhone").innerText =
        phone || "Your Phone";

    document.getElementById("displaySkills").innerText =
        skills || "Your Skills";
           // PHOTO UPLOAD CODE

    let photo = document.getElementById("photo").files[0];

    if (photo) {
        document.getElementById("displayPhoto").src =
            URL.createObjectURL(photo);
    }

}
function downloadCard() {
    let card = document.getElementById("card");

    html2canvas(card).then(function(canvas) {
        let link = document.createElement("a");
        link.download = "My-Business-Card.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}
    
