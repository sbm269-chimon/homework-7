console.log("Hello World!");

const ownerName = "Sophie Murphy"
let hasDownloadResume = false;
const resume = document.querySelector(".btn.btn-primary");
resume.addEventListener("click", () => { console.log("Your resume is downloaded successfully!" ) })
resumeBtn.addEventListener("click", ()=>{    
    if(!hasDownloadResume){
        hasDownloadedResume = true;
            setTimeout(() => {
                alert("You're resume is downloaded successfully!");
             } ,2000);
        }
    });
function showGreeting(name) {
    const hour = new Date().getHours();
    let timeGreeting;

    if (hour < 12) {
        timeGreeting = "Good morning";
    } else if (hour < 18) {
        timeGreeting = "Good afternoon";
    } else {
        timeGreeting = "Good evening";
    }
    
    return timeGreeting + ", my name is " + name + "! Welcome to my portfolio!";
}
function daysUntilDeadline(deadlineDate) {
    const now = new Date();
    const deadline = new Date(deadlineDate);
    const diffMs = deadline - now;
    return Math.cell(diffMs / (1000 * 60 * 60 * 24));
}
const greetingEl = document.getElementById("greeting");
    greetingEl.textContent = showGreeting(ownerName);

const daysLeftEl = document.getElementById("daysLeft");
    const daysLeft = daysUntilDeadline("2026-05-06");
    console.log("Days until deadline:", daysLeft);
    daysLeftEl.textContent = daysLeft;