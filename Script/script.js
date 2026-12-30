const projects = [
    {
        title: "DAAGS2.0",
        description: "DAAGS generation system",
        language: "Python"
    },

    {
        title: "University system",
        description: "University system of how the university is structured and works",
        language: "python",
        github: "https://github.com/Abdulaziz1az/Universty"
    },

     {
        title: "Profiler",
        description: "My work",
        language: "HTML, CSS, JavaScript",
        github: "https://github.com/Abdulaziz1az/Portfolio-"
    },
    {
        title: "Bank Account Managment System",
        description:"This program is a banking system that lets users interact by depositing and withdrawing money from checking and savings accounts.",
        language: "Python", 
        github: "https://github.com/Abdulaziz1az/BankAcountSystem"
    },
    {
        title: "Librayr System",
        description: "A a library system that checks in a book, checks out, and keeps track of how many books we have, how many books are in the library, and, overall, how a library system would work",
        language: "Python",
        github: "https://github.com/Abdulaziz1az/Library"
    }
];
let currentIndex = 0;

function display(){
    document.getElementById("title").textContent = projects[currentIndex].title;

    document.getElementById("description").textContent = projects[currentIndex].description;

    document.getElementById("language").textContent = projects[currentIndex].language;

    document.getElementById("project-github").href= projects[currentIndex].github;
}
display();

function nextProject(){
    currentIndex ++;
    if (currentIndex === projects.length){
        currentIndex = 0;
    }
    display();
}

function previousProject(){
    currentIndex --;

    if (currentIndex < 0 ){
        currentIndex = projects.length -1;
    }
    display();
}

document.getElementById("previous").addEventListener('click', previousProject);
document.getElementById("next").addEventListener("click", nextProject)