const zodiacData = [
    { name: "Aries", date: "Mar 21 - Apr 19", trait: "A violent flame that attracts the things in the dark." },
    { name: "Taurus", date: "Apr 20 - May 20", trait: "The earth remembers where the bodies are hidden." },
    { name: "Gemini", date: "May 21 - Jun 20", trait: "One face smiles; the other waits for you to sleep." },
    { name: "Cancer", date: "Jun 21 - Jul 22", trait: "The water is cold, and something is pulling you down." },
    { name: "Leo", date: "Jul 23 - Aug 22", trait: "Your pride will be your final meal." },
    { name: "Virgo", date: "Aug 23 - Sep 22", trait: "You see the marks on the walls that others ignore." },
    { name: "Libra", date: "Sep 23 - Oct 22", trait: "The scales are tipped in favor of the void." },
    { name: "Scorpio", date: "Oct 23 - Nov 21", trait: "You don't fear the monster because you are one." },
    { name: "Sagittarius", date: "Nov 22 - Dec 21", trait: "Keep running. The hunt doesn't end at the border." },
    { name: "Capricorn", date: "Dec 22 - Jan 19", trait: "Success at the cost of your soul was a poor trade." },
    { name: "Aquarius", date: "Jan 20 - Feb 18", trait: "The whispers in your head are finally starting to make sense." },
    { name: "Pisces", date: "Feb 19 - Mar 20", trait: "Drowning is just another way of dreaming." }
];

// Expanded Library of Fearful Cinematic Messages
const horrorMessages = [
    "I see a narrow hallway and a door that shouldn't be there. Today, do not answer the knocking.",
    "The stars have aligned, but not for you. Lock your doors before the moon reaches its peak.",
    "A shadow follows you closer than usual today. If you feel a chill, do not turn around.",
    "You will find an object today that doesn't belong to you. Leave it where it lies, or invite the owner in.",
    "Someone you haven't seen in years is thinking of you right now. They aren't coming back to say hello.",
    "The mirror will show you something different at 3:00 AM. Avoid your reflection until sunrise.",
    "Your shadow will move a split second after you do today. Try not to notice.",
    "The birds will go silent when you walk past. This is a warning. Return home immediately.",
    "You are being watched by something that does not have eyes. Speak softly today.",
    "A static sound on the radio isn't interference—it is a name. Yours.",
    "The ground beneath your feet feels solid, but the abyss is only a heartbeat away.",
    "Tonight, sleep with the lights on. The dark has developed a taste for your dreams."
];

function showHoroscope(signName) {
    // This line picks a truly random message from the array every time the button is clicked
    const randomMessage = horrorMessages[Math.floor(Math.random() * horrorMessages.length)];
    
    const modal = document.createElement('div');
    modal.id = "horoscope-modal";
    // Cinematic Modal Style
    modal.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.95); display:flex; justify-content:center; align-items:center; z-index:1000; padding:20px;";
    
    modal.innerHTML = `
        <div class="modal-content" style="background:#000; border:1px solid #b30000; padding:40px; max-width:500px; text-align:center; box-shadow: 0 0 50px #660000;">
            <h2 style="color:#b30000; margin-bottom:15px; font-family: 'Georgia', serif; letter-spacing:3px; text-transform:uppercase;">${signName}</h2>
            <p style="color:#d1d1ca; font-style:italic; line-height:1.8; font-size:1.2rem;">"${randomMessage}"</p>
            <button onclick="this.parentElement.parentElement.remove()" class="read-btn" style="margin-top:30px; background:transparent; border:1px solid #b30000; color:#b30000; padding:10px 25px; cursor:pointer; text-transform:uppercase;">I Accept My Fate</button>
        </div>
    `;
    document.body.appendChild(modal);
}

function initApp() {
    const grid = document.getElementById('zodiac-grid');
    zodiacData.forEach(sign => {
        const card = document.createElement('div');
        card.className = 'zodiac-card';
        card.innerHTML = `
            <div class="sign-date" style="color:#660000; font-size:0.8rem; letter-spacing:2px;">${sign.date}</div>
            <h2 class="sign-name serif" style="color:#e5e5e1; margin:10px 0;">${sign.name}</h2>
            <p style="font-size:0.9rem; color:#444;">${sign.trait}</p>
            <button onclick="showHoroscope('${sign.name}')" class="read-btn">Listen to the Void</button>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', initApp);