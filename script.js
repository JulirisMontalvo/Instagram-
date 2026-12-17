    // Hallway JavaScript — we start this on Day 3

button:hover {
    opacity: 0.6;
}
.like-btn.liked{
    color: var(--accent);
    animation: pop 0.3s ease;
}
@keyframes pop { 
    0%{transform: scale(1);}
    50%{transform: scale(1.4);}
    100%{transform: scale(1);}
}
console.log("Hello from the hallway!");
const likeButtons = document.querySelectorAll(".like-btn");
likeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const post=button.closest(".post");
        const countEl=post.querySelector(".like-count");
        let count= Number(countEl.textContent);
        if(button.classList.contains("liked")){
           button.textContent="❤️";
              count= count-1;
        }
        else{
            button.classList.contains("liked");
            button.textContent="💔";
            count= count+1;
        }
        countEl.textContent=count;
    });
});