//I used CoPilot to simplify some code and debug a few issues I faced.
//I have written comments before the code that coPilot generated
//to explain my understanding of it and the technical parts of the code generated.

//Intro Page
var clickCount = 0;
const container = document.querySelector('.figure');
const introSentences = document.querySelectorAll("#intro .intro-sentence");

const angel1Video = document.getElementById("angel1");
const angel1Still = document.getElementById("angel1Still");
const angel2Video = document.getElementById("angel2");
const angel2Still = document.getElementById("angel2Still");


let scrollLocked = false;
let unlockClickCount = 0;
let awaitingBottomExit = false;

const roundClickThresholds = [10 ,7, 10, 12, 9, 5, 6, 9, 11];
const roundMessages = document.querySelectorAll("#scroll .round-messages");
let currentRound = 0;

if ('scrollRestoration' in history) {
history.scrollRestoration = 'manual';
}


introSentences[0].style.visibility = "visible";

document.addEventListener("click", () => {
  if (currentRound >= roundMessages.length) {
    if (document.getElementById("letterScreen").style.display === "block") {
      document.getElementById("letterScreen").style.display = "none";
      document.getElementById("ending").style.visibility = "visible";
      clickCount = 0;
      textAnimate(null, document.querySelector("#ending .intro-sentence"));
    } else if (
      document.getElementById("ending").style.visibility === "visible" &&
      clickCount < document.querySelectorAll("#ending .intro-sentence").length - 1
    ) {
      if (skipTypingAnimation(document.querySelectorAll("#ending .intro-sentence")[clickCount])) {
        return;
      }

      textAnimate(
        document.querySelectorAll("#ending .intro-sentence")[clickCount],
        document.querySelectorAll("#ending .intro-sentence")[clickCount + 1]
      );
      clickCount += 1;
    }
    return;
  }

  if (scrollLocked) {
    const clicksRequired = roundClickThresholds[currentRound];
    const messagesForRound = roundMessages[currentRound];
    if (clicksRequired === undefined || !messagesForRound) {
      return;
    }

    const sentences = messagesForRound.querySelectorAll(".round-sentence");
    const currentSentence = sentences[unlockClickCount];
    if (currentSentence && skipTypingAnimation(currentSentence)) {
      return;
    }

    /*if (
      currentSentence === sentences[sentences.length-1] &&
      document.getElementById("letterScreen").style.display !== "block"
    ) {
      document.getElementById("letterScreen").style.display = "block";
      return;
    }*/

    const nextSentence = sentences[unlockClickCount + 1];

    if (nextSentence) {
      textAnimate(currentSentence, nextSentence);
    }

    unlockClickCount += 1;

    if (unlockClickCount >= clicksRequired) {
      unlockClickCount = 0;
      messagesForRound.hidden = true;
      currentRound += 1;

      if (currentRound >= roundMessages.length) {
        scrollLocked = false;
        document.getElementById("letterScreen").style.display = "block";
        return;
      }

      document.getElementById("letterScreen").style.display = "none";
      document.documentElement.style.overflow = "auto";
      document.body.style.overflow = "visible";

      scrollLocked = false;
      awaitingBottomExit = true;
      window.scrollTo(0, 100);


      angel1Video.hidden = false;
      angel1Still.hidden = true;

      angel2Video.hidden = false;
      angel2Still.hidden = true;

      angel1Video.play();
      angel2Video.play();
    }
    return;
  }

  if (document.getElementById("intro").style.visibility === "hidden") {
    return;
  }

  const currentSentence = introSentences[clickCount];
  if (skipTypingAnimation(currentSentence)) {
    return;
  }

  if (clickCount === introSentences.length - 1) {
    currentSentence.style.visibility = "hidden";
   // document.getElementById("letterScreen").style.display = "none";

    scrollInit();
    clickCount = 0;
    return;
  }

  if (clickCount === 1) {
    document.getElementById("intro2").style.display = "block";

  }

  textAnimate(currentSentence, introSentences[clickCount + 1]);
  clickCount += 1;
});

function skipTypingAnimation(text) {
  const runningAnimation = text.getAnimations().find(animation => animation.playState === "running");
  if (!runningAnimation) {
    return false;
  }

  runningAnimation.finish();
  return true;
}

function textAnimate(currentText, nextText) {
  if (currentText) {
    currentText.style.visibility = "hidden";
  }
  nextText.style.visibility = "visible";
  nextText.style.animation = "typing 2s steps(40, end)";
}

function scrollInit(){
    clickCount = 0;
    document.body.style.overflow = "visible";
    document.getElementById("intro").style.visibility = "hidden";
    document.body.style.minHeight = "500vh";

    gsap.registerPlugin(ScrollTrigger);

    //Letter Screen JS
   /*document.getElementById("letterButton").addEventListener("click", () => {
      console.log("Letter button clicked");
      document.getElementById("letterScreen").style.display = "block";
    });*/

    window.addEventListener('scroll', () => {
      if (currentRound >= roundMessages.length) {
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;

      if (awaitingBottomExit) {
        if (!atBottom) {
          awaitingBottomExit = false;
        }
        return;
      }

      if (atBottom && !scrollLocked) {
        window.scrollTo(0, maxScroll);
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        scrollLocked = true;

        roundMessages.forEach((messages, index) => {
          messages.hidden = index !== currentRound;
          messages.querySelectorAll(".round-sentence").forEach(sentence => {
            sentence.style.visibility = "hidden";
          });
          if (index === currentRound) {
            const firstSentence = messages.querySelector(".round-sentence");
            if (firstSentence) {
              textAnimate(null, firstSentence);
            }
          }

        });


        unlockClickCount = 0;

        angel1Video.pause();
        angel1Video.hidden = true;
        angel1Still.hidden = false;

        angel2Video.pause();
        angel2Video.hidden = true;
        angel2Still.hidden = false;
      }
      
    });
        

  gsap.to(container, {
        repeat: 1,
        yoyo: true,
        ease: "power2.in",
    }
  );
  
  
   //figures
  gsap.timeline({ scrollTrigger: {
    start: "top top",
    scrub:.3,
    start:'top top',
    pin:true,
  }})
  .to('.figure', { opacity: 1, scale: 15, transformOrigin:'center' })


}











 







