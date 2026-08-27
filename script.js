let certificateClaimed = false;


/* =========================
   START SURPRISE
========================= */

function startSurprise() {

    const introScreen =
        document.getElementById("introScreen");

    const mainContent =
        document.getElementById("mainContent");

    introScreen.style.transition =
        "opacity 1s ease";

    introScreen.style.opacity = "0";

    setTimeout(() => {

        introScreen.style.display = "none";

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

}


/* =========================
   RAKHI GIFT ROOM
========================= */

function showGifts() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="gift-room">

            <div class="gift-header">

                <p class="small-heading">
                    A LITTLE RAKHI SURPRISE FROM PANDU
                </p>

                <h1>
                    Nani, I made these for you. ❤️
                </h1>

                <p>
                    I couldn't be there to tie your Rakhi this year...
                </p>

                <p class="gift-subtitle">
                    So I thought I'd make sure you still get
                    a little bit of your Pandu. 🥹
                </p>

            </div>


            <div class="gifts-container">


                <!-- GIFT 1 -->

                <div class="gift-card"
                     onclick="openFunnyGift()">

                    <div class="gift-emoji">
                        🎁
                    </div>

                    <h2>
                        Your First Rakhi Gift
                    </h2>

                    <p>
                        Don't expect too much. 😂
                    </p>

                    <button>
                        OPEN →
                    </button>

                </div>


                <!-- GIFT 2 -->

                <div class="gift-card"
                     onclick="openCertificate()">

                    <div class="gift-emoji">
                        🏆
                    </div>

                    <h2>
                        Brother of the Year
                    </h2>

                    <p>
                        Because one Rakhi isn't enough.
                    </p>

                    <button>
                        OPEN →
                    </button>

                </div>


                <!-- GIFT 3 -->

                <div class="gift-card"
                     onclick="openMemories()">

                    <div class="gift-emoji">
                        📸
                    </div>

                    <h2>
                        Our Little Memories
                    </h2>

                    <p>
                        For the days I wish I could go back to.
                    </p>

                    <button>
                        OPEN →
                    </button>

                </div>


                <!-- GIFT 4 -->

                <div class="gift-card"
                     onclick="openEmotionalMessage()">

                    <div class="gift-emoji">
                        💌
                    </div>

                    <h2>
                        What I Couldn't Say
                    </h2>

                    <p>
                        Especially this Rakhi...
                    </p>

                    <button>
                        OPEN →
                    </button>

                </div>


            </div>

        </section>

    `;

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   GIFT 1
========================= */

function openFunnyGift() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="surprise-page">

            <div class="surprise-content">

                <div class="big-emoji">
                    😌
                </div>

                <p class="small-heading">
                    RAKHI GIFT #1
                </p>

                <h1>
                    You actually opened it.
                </h1>

                <p>
                    I have absolutely no idea
                    why you trusted me.
                </p>

                <h2>
                    There is literally nothing here. 😂
                </h2>

                <p class="gold-text">
                    Congratulations, Nani.
                    Your first Rakhi gift
                    is absolutely useless.
                </p>

                <p>
                    Don't worry...
                    I promise the next ones
                    are actually from my heart. ❤️
                </p>

                <button
                    class="next-btn"
                    onclick="showGifts()">

                    I WANT A REAL RAKHI GIFT →

                </button>

            </div>

        </section>

    `;

}


/* =========================
   GIFT 2 - BROTHER AWARD
========================= */

function openCertificate() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="certificate-page">

            <div class="certificate-wrapper">

                <div class="certificate">

                    <div class="certificate-border">

                        <div class="certificate-content">

                            <p class="certificate-top">
                                ✦ RAKSHA BANDHAN SPECIAL ✦
                            </p>

                            <h1>
                                CERTIFICATE
                            </h1>

                            <h2>
                                OF BROTHERHOOD
                            </h2>

                            <div class="certificate-line"></div>

                            <p class="awarded">
                                THIS RAKHI, THIS IS PROUDLY PRESENTED TO
                            </p>

                            <h3>
                                NANI
                            </h3>

                            <p class="certificate-text">
                                For successfully completing a lifetime
                                of being an amazing, annoying,
                                protective and completely irreplaceable
                                brother to Pandu.
                            </p>


                            <div class="achievements">

                                <div>
                                    😂
                                    <span>
                                        Excellence in annoying Pandu
                                    </span>
                                </div>

                                <div>
                                    🏆
                                    <span>
                                        Outstanding brother performance
                                    </span>
                                </div>

                                <div>
                                    🥹
                                    <span>
                                        Lifetime achievement in making Pandu emotional
                                    </span>
                                </div>

                                <div>
                                    🛡️
                                    <span>
                                        Exceptional protective brother services
                                    </span>
                                </div>

                                <div>
                                    ❤️
                                    <span>
                                        Being completely irreplaceable
                                    </span>
                                </div>

                            </div>


                            <div class="certificate-bottom">

                                <div class="signature">

                                    <div class="signature-line">
                                    </div>

                                    <strong>
                                        Pandu
                                    </strong>

                                    <small>
                                        Your sister
                                    </small>

                                </div>


                                <div class="seal">

                                    <div class="seal-inner">
                                        BEST<br>
                                        BROTHER<br>
                                        ★
                                    </div>

                                </div>


                                <div class="validity">

                                    <strong>
                                        VALIDITY
                                    </strong>

                                    <span>
                                        FOREVER
                                    </span>

                                </div>

                            </div>


                            <p class="certificate-footer">
                                Issued with love on Raksha Bandhan. ❤️
                            </p>

                        </div>

                    </div>

                </div>


                <button
                    class="claim-btn"
                    onclick="claimCertificate()">

                    🏆 CLAIM MY RAKHI AWARD

                </button>


                <button
                    class="back-btn"
                    onclick="showGifts()">

                    ← BACK TO RAKHI GIFTS

                </button>

            </div>

        </section>

    `;

}


/* =========================
   CLAIM CERTIFICATE
========================= */

function claimCertificate() {

    certificateClaimed = true;

    createConfetti();

    const claimButton =
        document.querySelector(".claim-btn");

    claimButton.innerHTML =
        "🏆 RAKHI AWARD ACCEPTED!";

    claimButton.disabled = true;

    claimButton.style.opacity = "0.7";

    setTimeout(() => {

        alert(
            "Happy Raksha Bandhan, Nani! 🏆 You are officially certified as Pandu's Best Brother. ❤️"
        );

    }, 700);

}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const pieces = 80;

    for (let i = 0; i < pieces; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.innerHTML =
            ["❤️", "✨", "🎉", "🏆", "⭐", "🪢"]
            [Math.floor(Math.random() * 6)];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDelay =
            Math.random() * 0.5 + "s";

        confetti.style.fontSize =
            Math.random() * 15 + 12 + "px";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 3500);

    }

}


/* =========================
   GIFT 3 - MEMORIES
========================= */

function openMemories() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="memories-page">

            <div class="memories-intro">

                <p class="small-heading">
                    RAKHI GIFT #3
                </p>

                <h1>
                    A little piece of us. ❤️
                </h1>

                <p>
                    This Rakhi, I couldn't make a new memory
                    with you in person.
                </p>

                <p>
                    So I went back to the ones
                    that already mean everything to me.
                </p>

                <div class="distance-mini">
                    HYDERABAD ↔ AMERICA
                </div>

            </div>


            <div class="memory-scroll">


                <!-- MEMORY 1 -->

                <div class="memory-card">

                    <div class="memory-number">
                        01
                    </div>

                    <div class="photo-wrapper">

                        <img
                            src="images/img1.jpeg"
                            alt="A memory with Nani"
                        >

                    </div>

                    <div class="memory-text">

                        <span>
                            ONE OF THOSE MOMENTS
                        </span>

                        <h2>
                            Just us being us. 🥹
                        </h2>

                        <p>
                            Looking at this now makes me realize
                            how many little moments I never thought
                            I'd miss this much.
                        </p>

                    </div>

                </div>


                <!-- MEMORY 2 -->

                <div class="memory-card reverse">

                    <div class="memory-number">
                        02
                    </div>

                    <div class="photo-wrapper">

                        <img
                            src="images/img2.jpeg"
                            alt="A memory with Nani"
                        >

                    </div>

                    <div class="memory-text">

                        <span>
                            ANOTHER MEMORY
                        </span>

                        <h2>
                            Time really flies.
                        </h2>

                        <p>
                            We probably didn't realize
                            how special these ordinary days
                            would become.
                        </p>

                    </div>

                </div>


                <!-- MEMORY 3 -->

                <div class="memory-card">

                    <div class="memory-number">
                        03
                    </div>

                    <div class="photo-wrapper">

                        <img
                            src="images/img3.jpeg"
                            alt="A memory with Nani"
                        >

                    </div>

                    <div class="memory-text">

                        <span>
                            THIS RAKHI
                        </span>

                        <h2>
                            I wish you were here.
                        </h2>

                        <p>
                            Especially today.
                            Because this is the first Rakhi
                            where I can't tie Rakhi on your hand myself.
                            And I really, really miss that.
                        </p>

                    </div>

                </div>


                <!-- MEMORY 4 -->

                <div class="memory-card reverse">

                    <div class="memory-number">
                        04
                    </div>

                    <div class="photo-wrapper">

                        <img
                            src="images/img4.jpeg"
                            alt="A memory with Nani"
                        >

                    </div>

                    <div class="memory-text">

                        <span>
                            ONE THING I KNOW
                        </span>

                        <h2>
                            Distance won't change us. ❤️
                        </h2>

                        <p>
                            America may be far away,
                            but you'll always be my brother,
                            and I'll always be your Pandu.
                        </p>

                    </div>

                </div>


            </div>


            <!-- FINAL MEMORY MESSAGE -->

            <div class="memory-ending">

                <div class="heart-pulse">
                    ❤️
                </div>

                <p class="small-heading">
                    THIS RAKHI
                </p>

                <h1>
                    Distance changed the
                    <span>place.</span>
                </h1>

                <h2>
                    Never the bond.
                </h2>

                <p>
                    Hyderabad to America is a long way,
                    Nani...
                </p>

                <p>
                    But if I could be there today,
                    I'd still tie that Rakhi on your hand,
                    annoy you, fight with you,
                    and then probably miss you the moment I leave. 🥹
                </p>

                <p>
                    Until I can do that again,
                    this little website is my way of saying...
                </p>

                <p class="signature-message">
                    Happy Raksha Bandhan, Nani. ❤️
                </p>

                <button
                    class="next-btn"
                    onclick="showGifts()">

                    BACK TO RAKHI GIFTS →

                </button>

            </div>


        </section>

    `;

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   GIFT 4 - EMOTIONAL MESSAGE
========================= */

function openEmotionalMessage() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="emotional-page">

            <div class="emotional-glow"></div>

            <div class="emotional-content">

                <p class="small-heading">
                    RAKHI GIFT #4
                </p>

                <div class="heart-animation">
                    ❤️
                </div>

                <h1>
                    Nani...
                </h1>

                <p class="emotional-intro">
                    This is the part I really wanted you to read.
                </p>


                <div class="letter">

                    <p>
                        I don't say this enough...
                    </p>

                    <p>
                        But having you as my brother
                        is one of the biggest blessings
                        in my life.
                    </p>

                    <p>
                        We've fought.
                        We've annoyed each other.
                        We've said things we didn't mean.
                    </p>

                    <p>
                        But through all of it,
                        you've always been my Nani.
                    </p>

                    <p>
                        And no matter how much we fight,
                        there will always be a part of me
                        that looks for you,
                        worries about you,
                        and wants you to be okay.
                    </p>

                    <p>
                        This Rakhi feels different.
                    </p>

                    <p>
                        Because for the first time,
                        I can't sit next to you,
                        tie the Rakhi on your hand,
                        look at you and annoy you
                        right after. 🥹
                    </p>

                    <p>
                        I didn't think I'd miss something
                        as simple as tying a Rakhi this much.
                    </p>

                    <p>
                        But I miss it.
                        And more than that...
                        I miss you.
                    </p>

                    <p>
                        I miss your voice,
                        your teasing,
                        our stupid fights,
                        the random conversations,
                        and simply knowing
                        that you're somewhere close.
                    </p>

                    <p>
                        I know America is giving you
                        a new life and new opportunities,
                        and I'm genuinely so proud of you.
                    </p>

                    <p>
                        But today,
                        on Raksha Bandhan,
                        I just wish the distance
                        between us didn't exist.
                    </p>

                    <p>
                        If I could be there,
                        I wouldn't need a big celebration.
                    </p>

                    <p>
                        I'd just tie your Rakhi,
                        look at you,
                        and probably say...
                        "Okay, now give me my gift." 😂
                    </p>


                    <div class="highlight-message">

                        <span>
                            No matter how far you go,
                            you'll always have your Pandu.
                        </span>

                    </div>


                    <p>
                        Distance can separate two people,
                        but it can never change
                        what they mean to each other.
                    </p>

                    <p>
                        Hyderabad to America
                        may be a very long distance...
                    </p>

                    <p>
                        But you're still my brother,
                        and I'm still your sister.
                    </p>

                    <p>
                        Every Rakhi,
                        every fight,
                        every silly conversation,
                        every memory...
                        you're going to be a part of my life.
                    </p>

                    <p>
                        Until the day I can tie Rakhi
                        on your hand again,
                        please remember that one is tied
                        with all my love from here. ❤️
                    </p>


                    <div class="signature-message">

                        <p>
                            I miss you badly, Nani.
                        </p>

                        <span>
                            Happy Raksha Bandhan ❤️<br>
                            — Your Pandu
                        </span>

                    </div>

                </div>


                <button
                    class="next-btn emotional-next"
                    onclick="openGift5()">

                    THERE'S ONE LAST THING FOR YOU →

                </button>

            </div>

        </section>

    `;

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   GIFT 5 - FINAL SURPRISE
========================= */

function openGift5() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="final-surprise-page">

            <div class="final-glow"></div>

            <div class="final-content">

                <p class="small-heading">
                    RAKHI GIFT #5
                </p>

                <div class="final-envelope">
                    💌
                </div>

                <h1>
                    This was never really about the gifts.
                </h1>

                <p class="final-intro">
                    It was about missing you, Nani.
                </p>

                <div class="final-message">

                    <p>
                        If you've made it this far,
                        then you officially survived
                        all my Rakhi surprises. 😂
                    </p>

                    <p>
                        But honestly...
                        this little website was never
                        really about the gifts.
                    </p>

                    <p>
                        It was about this Rakhi.
                    </p>

                    <p>
                        The first one where I couldn't
                        be there beside you.
                    </p>

                    <p>
                        I wanted to give you something
                        that would remind you that
                        even though I'm far away,
                        you're never far from my heart.
                    </p>

                    <div class="final-highlight">

                        ❤️

                        <span>
                            I couldn't tie Rakhi on your hand
                            this year...

                            <br><br>

                            So I tied a little piece of my love
                            into this website instead.
                        </span>

                    </div>

                    <p>
                        Whenever you miss home,
                        whenever you miss us,
                        or whenever you just want to
                        hear from your annoying sister...
                    </p>

                    <p>
                        Come back to this little corner
                        of the internet.
                    </p>

                    <p>
                        And remember...
                    </p>

                    <h2>
                        You are loved.
                    </h2>

                    <h2>
                        You are missed.
                    </h2>

                    <h2>
                        And you will always be my Nani. ❤️
                    </h2>

                    <div class="final-signature">

                        <span>
                            Happy Raksha Bandhan,
                        </span>

                        <strong>
                            Your Pandu ❤️
                        </strong>

                    </div>

                </div>

                <button
                    class="next-btn final-back-btn"
                    onclick="openFinalEnding()">

                    ONE LAST THING →

                </button>

            </div>

        </section>

    `;

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   FINAL ENDING
========================= */

function openFinalEnding() {

    const mainContent =
        document.getElementById("mainContent");

    mainContent.innerHTML = `

        <section class="final-ending-page">

            <div class="ending-stars"></div>

            <div class="final-ending-content">

                <div class="ending-heart">
                    🪢❤️
                </div>

                <p class="small-heading">
                    HAPPY RAKSHA BANDHAN, NANI
                </p>

                <h1>
                    Until I tie your Rakhi again. 🥹
                </h1>

                <p class="ending-main-text">
                    This year, the Rakhi travelled without me.
                </p>

                <p class="ending-text">
                    I couldn't be there to tie it on your hand,
                    so I made you this little reminder instead.
                </p>

                <p class="ending-text">
                    Maybe it's just a website...
                    but every little part of it
                    was made thinking about you,
                    missing you,
                    and loving you from here.
                </p>

                <div class="ending-divider">
                    ✦ ❤️ ✦
                </div>

                <h2>
                    Take care of yourself.
                </h2>

                <h2>
                    Make us proud.
                </h2>

                <h2>
                    And don't forget your Pandu. ❤️
                </h2>

                <div class="ending-distance">

                    HYDERABAD

                    <span>
                        ↔
                    </span>

                    AMERICA

                </div>

                <p class="ending-final-line">

                    Different cities.
                    Different time zones.
                    Same bond.

                </p>

                <div class="ending-signature">

                    <span>
                        With all my love,
                    </span>

                    <strong>
                        Your Pandu ❤️
                    </strong>

                </div>

                <button
                    class="restart-btn"
                    onclick="showGifts()">

                    ↺ EXPERIENCE MY RAKHI SURPRISE AGAIN

                </button>

            </div>

        </section>

    `;

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}