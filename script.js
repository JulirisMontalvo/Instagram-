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
.bottom-nav {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 470px;
    display: flex;
    justify-content: space-around;
    padding: 10px 0;
    background-color: var(--card);
    border-top: 1px solid var(--border);
}