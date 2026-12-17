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