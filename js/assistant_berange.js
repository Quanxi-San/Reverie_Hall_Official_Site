const berangeDialogue = {
    greeting: [
        {
            text: "Oh, hello there. Berange, delivery guy. Yes, that's right, the one who brings all this lovely food straight to your door. Nice to meet you, by the way.",
            pose: "img/Berange/Greetings.png"
        },
        {
            text: "What do I do? Well, deliveries, obviously. I work for the restaurant, taking orders out to customers. We've got a serious kitchen there, they don't buy ingredients from some corner shop, so you have to handle the orders with care.",
            pose: "img/Berange/Pride.png"
        },
        {
            text: "Although, between you and me, the hardest part of this job isn't even the road. It's people who order dinner for ten just five minutes before closing time. Now that's what I call confidence.",
            pose: "img/Berange/Interest.png"
        },
        {
            text: "But we manage. I'm actually a surprisingly patient guy. Sometimes. When I'm in a good mood.",
            pose: "img/Berange/Answer2.png"
        },
        {
            text: "Alright, I won't give you a whole lecture. Ask away, whatever you'd like to know. I'll explain everything about delivery, no shady business or nonsense.",
            pose: "img/Berange/Greetings.png"
        }
    ],

    questions: [
        {
            q: "Which areas do you deliver to?",
            a: [
                {
                    text: "We cover most of the city, plus the nearby suburbs. Roughly fifteen kilometres from the centre. Anything further needs to be discussed. I'm fast, sure, but not fast enough to teleport.",
                    pose: "img/Berange/Answer.png"
                },
                {
                    text: "If you live a little further away, don't get upset just yet. Give the restaurant a call and check your address. Maybe we can work something out. The important thing is that your food arrives properly, not as a distant memory of a good dinner.",
                    pose: "img/Berange/Indifferent.png"
                },
                {
                    text: "By the way, I know the city pretty well. There are routes where you can get through even during rush hour. Well, unless the local drivers decide to hold another championship in sitting in traffic.",
                    pose: "img/Berange/Pride.png"
                },
                {
                    text: "Anyway, enter your address when placing the order. It'll become clear right away whether we can deliver there or not. I don't want to promise you the moon and then leave you waiting.",
                    pose: "img/Berange/Answer2.png"
                }
            ]
        },
        {
            q: "Is there a minimum order amount?",
            a: [
                {
                    text: "There's no minimum. Want to order just one dish? No problem. Just keep in mind that if your order is under three thousand rubles, delivery costs two hundred and fifty rubles. Fair enough.",
                    pose: "img/Berange/Answer.png"
                },
                {
                    text: "But orders of three thousand rubles or more qualify for free delivery. So you could always grab something extra for dinner. Just don't order more than you need simply to save on delivery. You don't want to spend the whole week eating leftovers.",
                    pose: "img/Berange/Interest.png"
                },
                {
                    text: "And don't worry, our packaging is perfectly decent. We've been doing this for a while. Although if you decide to order half the menu, I'd still recommend splitting it into separate orders. I'm not exactly driving a truck, you know.",
                    pose: "img/Berange/Indifferent.png"
                }
            ]
        },
        {
            q: "How long does delivery take?",
            a: [
                {
                    text: "Usually around forty to sixty minutes. It depends on how quickly the kitchen gets things done and what's happening on the roads. I can head out right now, sure, but I haven't learned how to cook for the chefs just yet.",
                    pose: "img/Berange/Answer.png"
                },
                {
                    text: "Friday evenings can take longer, up to ninety minutes. Everyone suddenly remembers they want a delicious dinner, preferably at exactly the same time. So it's better to order in advance on Friday evenings.",
                    pose: "img/Berange/Indifferent.png"
                },
                {
                    text: "Between two and four in the afternoon, though, we can sometimes get it done in thirty to thirty-five minutes. The city hasn't gone completely crazy yet, the kitchen isn't buried under orders — beautiful. I love shifts like that.",
                    pose: "img/Berange/Pride.png"
                },
                {
                    text: "Just don't ask me to promise an exact minute. I don't control the traffic lights, although sometimes I'd really like to. It's best to check the estimated delivery time when placing your order.",
                    pose: "img/Berange/Answer2.png"
                }
            ]
        },
        {
            q: "Does the food arrive hot?",
            a: [
                {
                    text: "How else would it arrive? We use thermal bags that keep the temperature stable for up to two hours. After all, this isn't exactly a cheap restaurant. It would be strange to bring you a cold dinner.",
                    pose: "img/Berange/Pride.png"
                },
                {
                    text: "Soups and anything that might spill are packed separately. I may like speed, but turning your doorstep into a soup disaster zone isn't exactly my idea of fun.",
                    pose: "img/Berange/Answer2.png"
                },
                {
                    text: "Although some dishes handle the journey better than others. Cinnabons, for example, can become softer if the trip is too long. There's not much we can do about that. Physics hasn't been abolished yet.",
                    pose: "img/Berange/Indifferent.png"
                },
                {
                    text: "Before heading out, I check everything and pack it properly. It's not my first delivery, you know. Once I take responsibility for an order, I'll make sure it gets there safely.",
                    pose: "img/Berange/Answer.png"
                }
            ]
        },
        {
            q: "Can I pay the courier?",
            a: [
                {
                    text: "Of course. I've got a card terminal with me, and I accept cash too. Whatever works best for you.",
                    pose: "img/Berange/Answer.png"
                },
                {
                    text: "Although paying by card is easier, if you ask me. Just tap, hear the beep, and we're both done. No need to stand around counting banknotes on the staircase.",
                    pose: "img/Berange/Indifferent.png"
                },
                {
                    text: "You can also pay online in advance. Then I simply hand over your order, you check that everything is there, and we both go on our way happy. Sounds pretty good, doesn't it?",
                    pose: "img/Berange/Interest.png"
                },
                {
                    text: "Just one thing: if you're paying in cash and need change for a large banknote, it's better to let me know beforehand. I'm no magician. I can't just pull small change out of thin air. Although tips, of course, are always welcome.",
                    pose: "img/Berange/Pride.png"
                }
            ]
        },
        {
            q: "What should I do if my delivery is late?",
            a: [
                {
                    text: "First, check the estimated delivery time. Sometimes the kitchen gets buried under a mountain of orders, and sometimes the city decides that nobody's going anywhere today. It happens.",
                    pose: "img/Berange/Indifferent.png"
                },
                {
                    text: "If we're running seriously late, give the restaurant a call. They'll check what's happening with your order and contact me if necessary. We're not going to leave anyone waiting for no reason.",
                    pose: "img/Berange/Answer.png"
                },
                {
                    text: "And keep your phone nearby. Otherwise, I'll arrive, start calling, and get nothing but silence in return. There I am, standing outside your building with your dinner, looking like an idiot. Not exactly fun.",
                    pose: "img/Berange/Answer2.png"
                },
                {
                    text: "Anyway, if something goes wrong, don't stay silent. We'll sort it out. I understand perfectly well that nobody wants to wait an extra hour for dinner, especially when they're already hungry and grumpy.",
                    pose: "img/Berange/Interest.png"
                }
            ]
        }
    ],

    interruption: [
        {
            text: "Hey, easy there. I haven't finished talking yet.",
            pose: "img/Berange/Indifferent.png"
        },
        {
            text: "Listen, I'd love to chat, but I've got a delivery coming up soon. And as you can imagine, orders don't deliver themselves.",
            pose: "img/Berange/Answer2.png"
        },
        {
            text: "Yeah, I got it, I got it. Just give me a second to finish my thought.",
            pose: "img/Berange/Greetings.png"
        }
    ],

    resume: {
        text: "So, what were we talking about? Oh, right. Let's carry on before I get distracted again.",
        pose: "img/Berange/Reasoning.png"
    },

    farewell: [
        {
            text: "Well, I think we've covered everything. Hope I explained it clearly and didn't just keep rambling. If you need anything else, delivery information is always available on the restaurant's page.",
            pose: "img/Berange/Answer2.png"
        },
        {
            text: "If you decide to order, just choose your dishes, enter your address, and pay. We'll take care of the rest. We'll do our best to make sure everything arrives just as it should.",
            pose: "img/Berange/Pride.png"
        },
        {
            text: "Alright, I'd better get going. Orders aren't going to deliver themselves, and I've still got a couple of addresses to visit today. I don't like keeping people waiting.",
            pose: "img/Berange/See_you.png"
        },
        {
            text: "Take care, and have a lovely evening. Enjoy your meal. Hope to see you again — preferably for a pleasant reason, rather than because I've been late again.",
            pose: "img/Berange/See_you.png"
        }
    ],

    exitPose: "img/Berange/See_you.png"
};

const berangeMobileDialogue = {
    scene: [
        {
            text: "Oh, there you are. Well, hello. Didn't expect we'd be talking under these circumstances, but alright. I've been through worse.",
            pose: "img/Berange/Answer2.png"
        },
        {
            text: "Just a warning: there's not much room here. I'm a fairly compact guy, sure, but not compact enough to fold myself into quarters. Ha.",
            pose: "img/Berange/Indifferent.png"
        },
        {
            text: "Alright, let's get down to business. I'm Berange, and I handle restaurant deliveries. In short, I make sure your food gets to you safely, in one piece, and without any unexpected adventures.",
            pose: "img/Berange/Reasoning.png"
        },
        {
            text: "And believe me, adventures sometimes find me all on their own. One minute there's a traffic jam stretching across half the city, the next the address is written as if someone came up with it blindfolded. But I'm managing so far.",
            pose: "img/Berange/Indifferent.png"
        },
        {
            text: "If you're interested in delivery, you can check the terms on the restaurant's page. Everything is explained there: where we deliver, how much it costs, and how long you'll have to wait. No magic involved.",
            pose: "img/Berange/Answer.png"
        },
        {
            text: "Although if something isn't clear, just ask. I don't bite. Well, unless someone really pushes me too far.",
            pose: "img/Berange/Pride.png"
        },
        {
            text: "Alright, I should probably get going now. The kitchen is already preparing orders, and I'm not planning to hang around here until tomorrow morning. People have dinner to think about, you know.",
            pose: "img/Berange/Reasoning.png"
        },
        {
            text: "Don't miss me too much while I'm gone. And if you decide to order something, I'd be happy to see you again. Preferably at your doorstep, carrying a bag full of delicious food.",
            pose: "img/Berange/See_you.png"
        }
    ],
    interruption: berangeDialogue.interruption,
    resume: berangeDialogue.resume,
    farewell: berangeDialogue.farewell,
    exitPose: berangeDialogue.exitPose
};

const novelText = document.getElementById("novel-text");
const continueIndicator = document.getElementById("continue-indicator");
const chatHints = document.getElementById("chat-hints");
const chatPanel = document.getElementById("chat-panel");
const characterImg = document.getElementById("character-img");
const screenFade = document.getElementById("screen-fade");
const exitBtn = document.getElementById("exit-button");

const TYPE_SPEED = 22;
const MOBILE_BREAKPOINT = 480;
const MOBILE_AUTO_EXIT_DELAY = 5000;

const state = {
    mode: "typing",
    queue: [],
    index: 0,
    fullText: "",
    typedChars: 0,
    typingTimer: null,
    currentPose: null,
    onQueueComplete: null,
    interrupting: false,
    interruptedQueue: null,
    interruptedIndex: 0,
    interruptedSentence: "",
    interruptedRemaining: "",
    pendingResumeLine: null,
    mobile: false,
    autoExitTimer: null
};

function isMobileLayout() {
    return window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches;
}

function getDialogue() {
    return state.mobile ? berangeMobileDialogue : berangeDialogue;
}

function setPose(pose) {
    if (!pose || state.currentPose === pose) return;

    state.currentPose = pose;
    characterImg.style.opacity = "0";

    setTimeout(() => {
        characterImg.src = pose;
        characterImg.style.opacity = "1";
    }, 180);
}

function showIndicator(show) {
    continueIndicator.classList.toggle("hidden", !show);
}

function clearHints() {
    chatHints.innerHTML = "";
    chatHints.classList.remove("dimmed");
}

function setHintsDimmed(dim) {
    chatHints.classList.toggle("dimmed", dim);
}

function lastCompleteSentence(text) {
    const value = text.trim();
    if (!value) return "";

    const regex = /[^.!?…]+[.!?…]+(?=\s|$)/g;
    let match;
    let last = null;

    while ((match = regex.exec(value)) !== null) {
        last = match[0];
    }

    return last ? last.trim() : "";
}

function renderHints() {
    chatHints.innerHTML = "";

    berangeDialogue.questions.forEach((item, index) => {
        const button = document.createElement("button");
        button.className = "hint-btn";
        button.textContent = item.q;
        button.dataset.index = index;

        button.addEventListener("click", event => {
            event.stopPropagation();
            onQuestionClick(index);
        });

        chatHints.appendChild(button);
    });
}

function typeCurrentLine() {
    const line = state.queue[state.index];

    if (!line) {
        finishAnswer();
        return;
    }

    if (line.pose) setPose(line.pose);

    novelText.className = "novel-text";
    novelText.textContent = "";
    state.fullText = line.text;
    state.typedChars = 0;
    state.mode = "typing";

    showIndicator(false);
    clearTimeout(state.typingTimer);
    tickType();
}

function tickType() {
    if (state.mode !== "typing") return;

    if (state.typedChars < state.fullText.length) {
        state.typedChars++;
        novelText.textContent = state.fullText.slice(0, state.typedChars);
        novelText.scrollTop = novelText.scrollHeight;
        state.typingTimer = setTimeout(tickType, TYPE_SPEED);
    } else {
        state.mode = "waiting";
        showIndicator(true);
    }
}

function finishTypingInstantly() {
    clearTimeout(state.typingTimer);
    state.typedChars = state.fullText.length;
    novelText.textContent = state.fullText;
    novelText.scrollTop = novelText.scrollHeight;
    state.mode = "waiting";
    showIndicator(true);
}

function playQueue(queue, onComplete) {
    state.queue = queue.map(line => ({ ...line }));
    state.index = 0;
    state.mode = "typing";
    state.onQueueComplete = onComplete || null;
    typeCurrentLine();
}

function advance() {
    if (state.mode === "exiting") return;

    if (state.mode === "typing") {
        finishTypingInstantly();
        return;
    }

    if (state.mode !== "waiting") return;

    if (state.interrupting) {
        if (state.index < state.queue.length - 1) {
            state.index++;
            typeCurrentLine();
            return;
        }

        state.interrupting = false;
        afterInterruption();
        typeResumeLine();
        return;
    }

    if (state.pendingResumeLine) {
        const saved = state.pendingResumeLine;
        state.pendingResumeLine = null;
        state.queue = saved.queue;
        state.index = saved.index;

        const current = state.queue[state.index];
        let text = saved.sentence;

        if (saved.remaining) {
            text = text ? `${text} ${saved.remaining}` : saved.remaining;
        }

        if (!text) {
            if (state.index < state.queue.length - 1) {
                state.index++;
                typeCurrentLine();
            } else {
                finishAnswer();
            }
            return;
        }

        state.queue[state.index] = {
            text,
            pose: current && current.pose ? current.pose : "img/Berange/Answer.png"
        };

        typeCurrentLine();
        return;
    }

    if (state.index < state.queue.length - 1) {
        state.index++;
        typeCurrentLine();
        return;
    }

    const callback = state.onQueueComplete;
    state.onQueueComplete = null;

    if (callback) {
        callback();
    } else {
        finishAnswer();
    }
}

function typeResumeLine() {
    const resume = getDialogue().resume;

    setPose(resume.pose);
    novelText.className = "novel-text";
    novelText.textContent = "";
    state.fullText = resume.text;
    state.typedChars = 0;
    state.mode = "typing";

    showIndicator(false);
    clearTimeout(state.typingTimer);
    tickType();
}

function finishAnswer() {
    state.interrupting = false;
    state.pendingResumeLine = null;
    showIndicator(false);

    if (state.mobile) {
        state.mode = "hints";
        scheduleMobileAutoExit();
        return;
    }

    state.mode = "hints";
    novelText.className = "novel-text narrator";
    novelText.textContent = "So, is there anything else you’re interested in? Ask away before I leave!";
    renderHints();
    setHintsDimmed(false);
}

function scheduleMobileAutoExit() {
    clearTimeout(state.autoExitTimer);

    state.autoExitTimer = setTimeout(() => {
        if (state.mode !== "exiting") {
            exitToIndex(true);
        }
    }, MOBILE_AUTO_EXIT_DELAY);
}

function onQuestionClick(index) {
    if (state.mode === "exiting" || state.interrupting || state.pendingResumeLine) return;

    if (state.mode === "typing" || state.mode === "waiting") {
        interrupt();
        return;
    }

    if (state.mode === "hints") {
        startQuestion(index);
    }
}

function interrupt() {
    state.interruptedQueue = state.queue;
    state.interruptedIndex = state.index;

    const shown = state.fullText.slice(0, state.typedChars);
    state.interruptedSentence = lastCompleteSentence(shown);
    state.interruptedRemaining = state.fullText.slice(state.typedChars);

    clearTimeout(state.typingTimer);
    showIndicator(false);

    state.interrupting = true;

    const interruptionQueue = getDialogue().interruption;

    if (!state.mobile && chatHints.children.length === 0) {
        renderHints();
    }

    if (!state.mobile) {
        setHintsDimmed(true);
    }

    state.queue = interruptionQueue.map(line => ({ ...line }));
    state.index = 0;
    state.mode = "typing";

    typeCurrentLine();
}

function afterInterruption() {
    state.pendingResumeLine = {
        queue: state.interruptedQueue,
        index: state.interruptedIndex,
        sentence: state.interruptedSentence,
        remaining: state.interruptedRemaining
    };

    state.interruptedQueue = null;
    state.interruptedSentence = "";
    state.interruptedRemaining = "";
}

function startQuestion(index) {
    if (state.mode !== "hints" || state.mobile) return;

    novelText.className = "novel-text";
    novelText.textContent = "";
    showIndicator(false);

    state.queue = berangeDialogue.questions[index].a.map(line => ({ ...line }));
    state.index = 0;
    state.mode = "typing";
    state.interrupting = false;
    state.pendingResumeLine = null;
    state.onQueueComplete = null;

    setHintsDimmed(true);
    typeCurrentLine();
}

function initChat() {
    state.currentPose = characterImg.getAttribute("src");
    state.mobile = isMobileLayout();

    if (state.mobile) {
        document.body.classList.add("mobile-layout");
        clearHints();
        playQueue(berangeMobileDialogue.scene);
    } else {
        document.body.classList.remove("mobile-layout");
        playQueue(berangeDialogue.greeting);
    }
}

function exitToIndex(auto) {
    if (state.mode === "exiting") return;

    state.mode = "exiting";
    clearTimeout(state.typingTimer);
    clearTimeout(state.autoExitTimer);
    clearHints();
    showIndicator(false);
    setHintsDimmed(false);
    setPose(getDialogue().exitPose);

    if (auto) {
        screenFade.classList.add("active");
        setTimeout(() => {
            window.location.href = "delivery.html";
        }, 2500);
    } else {
        setTimeout(() => {
            screenFade.classList.add("active");
            setTimeout(() => {
                window.location.href = "delivery.html";
            }, 2500);
        }, 800);
    }
}

function triggerShake() {
    document.body.classList.remove("screen-shake");
    void document.body.offsetWidth;
    document.body.classList.add("screen-shake");

    setTimeout(() => {
        document.body.classList.remove("screen-shake");
    }, 700);
}

chatPanel.addEventListener("click", () => {
    if (state.mode === "hints" || state.mode === "exiting") return;
    advance();
});

document.addEventListener("keydown", event => {
    if (event.code === "Space") {
        event.preventDefault();
        advance();
    }
});

characterImg.addEventListener("click", () => {
    if (!state.mobile || state.mode === "hints" || state.mode === "exiting") return;
    advance();
});

if (exitBtn) {
    exitBtn.addEventListener("click", event => {
        event.preventDefault();

        if (state.mobile || state.mode === "exiting") return;
        if (state.mode === "typing" || state.mode === "waiting" || state.interrupting) return;

        clearTimeout(state.typingTimer);
        clearHints();
        showIndicator(false);
        setHintsDimmed(false);

        state.interrupting = false;
        state.pendingResumeLine = null;

        playQueue(berangeDialogue.farewell, () => {
            state.mode = "exiting";

            setTimeout(() => {
                screenFade.classList.add("active");

                setTimeout(() => {
                    window.location.href = "delivery.html";
                }, 2500);
            }, 1500);
        });
    });
}

window.addEventListener("resize", () => {
    const nowMobile = isMobileLayout();

    if (nowMobile !== state.mobile) {
        state.mobile = nowMobile;
        document.body.classList.toggle("mobile-layout", nowMobile);

        if (nowMobile && exitBtn) {
            exitBtn.style.display = "none";
        }

        if (!nowMobile && exitBtn) {
            exitBtn.style.display = "";
        }
    }
});

window.addEventListener("load", () => {
    const mobile = isMobileLayout();

    if (mobile) {
        document.body.classList.add("mobile-layout");

        if (exitBtn) {
            exitBtn.style.display = "none";
        }

        setTimeout(() => {
            document.body.classList.add("vivian-in");
            characterImg.style.opacity = "";
            characterImg.style.transform = "";

            setTimeout(triggerShake, 1150);

            setTimeout(() => {
                document.body.classList.remove("intro");
                document.body.classList.add("panel-in");
            }, 1400);

            setTimeout(initChat, 2600);
        }, 400);
    } else {
        document.body.classList.remove("mobile-layout");

        setTimeout(() => {
            document.body.classList.add("vivian-in");
            characterImg.style.opacity = "";
            characterImg.style.transform = "";
        }, 400);

        setTimeout(() => {
            document.body.classList.remove("intro");
            document.body.classList.add("panel-in");
        }, 1400);

        setTimeout(initChat, 2600);
    }
});