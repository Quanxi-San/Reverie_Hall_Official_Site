const rosemaryDialogue = {
    greeting: [
        {
            text: "Huh?! Who let an outsider into the kitchen?! What is this... Ah... It's our guest...",
            pose: "img/Rosemary/Thought.png"
        },
        {
            text: "Please forgive me, I was a little distracted. You see, in the kitchen, one rarely has the luxury of doing nothing — especially when a dish requires attention right up until the very last minute.",
            pose: "img/Rosemary/Cooking.png"
        },
        {
            text: "But enough about my troubles. Welcome to Reverie Hall. I hope this evening will be more pleasant for you than my working day has been.",
            pose: "img/Rosemary/Greetings.png"
        },
        {
            text: "Make yourself comfortable. We don't like to rush our guests here... Unlike certain circumstances that sometimes rush them on our behalf.",
            pose: "img/Rosemary/Answer.png"
        },
        {
            text: "My name is Rosemary. I'll be your personal chef today. If you have any questions about the kitchen, the dishes, or the establishment itself, I'll do my best to answer them. Of course, provided my little charges don't demand my attention first.",
            pose: "img/Rosemary/Towel.png"
        }
    ],

    questions: [
        {
            q: "Tell me about your cuisine.",
            a: [
                {
                    text: "Our cuisine follows a rather simple belief: a good dish needs no excessive embellishment when true skill has gone into preparing it.",
                    pose: "img/Rosemary/Answer.png"
                },
                {
                    text: "Still, simplicity can be deceptive. More often than not, it conceals far more work than the most elaborate decorations. Balancing the flavor, preserving the right texture, choosing the right combination of aromas... Sometimes a matter of minutes can determine the fate of an entire dish.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "I prefer not to promise guests culinary miracles. Miracles, as a rule, are far too unpredictable. It is much more reliable to offer you something prepared with proper care and respect for the craft itself.",
                    pose: "img/Rosemary/Thought.png"
                },
                {
                    text: "And yet, if you decide to trust our kitchen, I hope the result will live up to your expectations. I don't like letting anything leave my hands if it might give me cause to blush.",
                    pose: "img/Rosemary/Answer.png"
                }
            ]
        },
        {
            q: "Which dishes would you recommend?",
            a: [
                {
                    text: "I'm afraid I won't give you a hasty recommendation without knowing your preferences. Some guests look for richness and bold flavors, while others appreciate delicate tastes and almost weightless combinations.",
                    pose: "img/Rosemary/Answer_2.png"
                },
                {
                    text: "If you haven't made up your mind, allow me to suggest taking a look at the menu. See what catches your interest, and I'll help you understand the details.",
                    pose: "img/Rosemary/Towel.png"
                },
                {
                    text: "And don't hesitate to ask questions. The ingredients, the cooking method, the combination of flavors — all of these things matter. At least to those who genuinely wish to enjoy their dinner.",
                    pose: "img/Rosemary/Thought.png"
                },
                {
                    text: "After all, a good choice doesn't begin with a pretty name on the menu, but with understanding what you actually feel like eating. Don't you agree?",
                    pose: "img/Rosemary/Greetings.png"
                }
            ]
        },
        {
            q: "Can I find out what ingredients are in the dishes?",
            a: [
                {
                    text: "Of course. I understand perfectly well that guests want to know exactly what will end up on their plates. Beautiful presentation isn't enough if it conceals something you never wanted to try in the first place.",
                    pose: "img/Rosemary/Answer.png"
                },
                {
                    text: "We can clarify the ingredients of any dish you choose and tell you about its main components. If you have any dietary restrictions or ingredients you prefer to avoid, please let us know in advance.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "I especially ask that you don't keep any allergies to yourself. I don't tolerate carelessness when it comes to such matters: it's better to spend a few extra minutes clarifying things than to expose a guest to unnecessary risk.",
                    pose: "img/Rosemary/Tired.png"
                },
                {
                    text: "I'll find out everything necessary and do my best to suggest a suitable option. Rest assured, your peace of mind is far more important than a little extra work for me.",
                    pose: "img/Rosemary/Answer_2.png"
                }
            ]
        },
        {
            q: "Do you have dishes for people who don't eat certain ingredients?",
            a: [
                {
                    text: "I assume you mean particular preferences or dietary restrictions? In that case, it's best to discuss them before your order reaches the kitchen.",
                    pose: "img/Rosemary/Thought.png"
                },
                {
                    text: "I won't assure you that any dish can be changed simply because someone wishes it. Some combinations lose their meaning if an important ingredient is removed. Cooking, like any other craft, has its limits.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "But that certainly doesn't mean you'll have to go without a proper dinner. We can discuss the available options and find out what we can genuinely offer in your case.",
                    pose: "img/Rosemary/Answer.png"
                },
                {
                    text: "The important thing is to let us know in advance and remember to check the ingredients. I'd rather honestly tell you that something isn't possible than promise you something the kitchen cannot deliver.",
                    pose: "img/Rosemary/Answer.png"
                }
            ]
        },
        {
            q: "Can I ask to have a dish modified?",
            a: [
                {
                    text: "Within certain limits, yes. I see nothing wrong with accommodating a guest's wishes, provided they don't contradict the dish's original concept or exceed what the kitchen can manage.",
                    pose: "img/Rosemary/Answer_2.png"
                },
                {
                    text: "However, I ask you to understand that not every change improves a dish. Sometimes removing a single ingredient disrupts the balance of flavors that the entire recipe was designed around.",
                    pose: "img/Rosemary/Thought.png"
                },
                {
                    text: "Still, I'll listen to your requests and tell you what can be done. I won't promise the impossible, but neither will I turn down a reasonable request without a good reason.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "After all, dinner should be enjoyable. It would be rather unfortunate if a guest left our hall feeling that their wishes had gone unheard.",
                    pose: "img/Rosemary/Greetings.png"
                }
            ]
        },
        {
            q: "Can I order something special?",
            a: [
                {
                    text: "Something special... What an intriguing phrase. For one guest, it might be a dish that brings back memories of an evening long past; for another, a combination they've never dared to try before.",
                    pose: "img/Rosemary/Thought.png"
                },
                {
                    text: "If you'd like to discuss a custom order, it's best to let us know in advance. I'll need to understand exactly what you're expecting, how much preparation time it will take, and whether the kitchen has the necessary ingredients.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "I enjoy working on something unusual. There's a certain charm to it: familiar ingredients suddenly take on a new character, and a taste you thought you knew reveals an unexpected side.",
                    pose: "img/Rosemary/Answer.png"
                },
                {
                    text: "But please, don't expect me to perform magic at the snap of your fingers. Even the most exquisite dish begins with preparation, and good preparation rarely tolerates haste.",
                    pose: "img/Rosemary/Tired.png"
                }
            ]
        },
        {
            q: "Who is responsible for preparing the dishes?",
            a: [
                {
                    text: "I believe you've already guessed. I'm in charge of the kitchen and making sure every dish leaves it in proper condition.",
                    pose: "img/Rosemary/Answer.png"
                },
                {
                    text: "A chef's work is rarely as elegant as the finished result. Behind closed doors, there are endless preparations, hot surfaces, countless little details, and the need to keep a clear head even during the busiest hours.",
                    pose: "img/Rosemary/Towel.png"
                },
                {
                    text: "But I'm not complaining. Every craft has its price, and I've long grown accustomed to paying it with my own time and patience.",
                    pose: "img/Rosemary/Tired.png"
                },
                {
                    text: "Besides, I admit that I enjoy watching something whole gradually emerge from a collection of separate ingredients. There's something... almost comforting about that process.",
                    pose: "img/Rosemary/Cooking.png"
                },
                {
                    text: "So, if you enjoy your dinner, you can consider my day well spent.",
                    pose: "img/Rosemary/Answer.png"
                }
            ]
        }
    ],

    interruption: [
        {
            text: "I'm sorry, dear guest, but you've caught me at a rather inconvenient moment. You see, I can pause a conversation, but unfortunately, pots and pans aren't quite so accommodating.",
            pose: "img/Rosemary/Thought.png"
        },
        {
            text: "If I leave them unattended, the consequences are unlikely to please either of us. And I would hate for our acquaintance to be accompanied by the smell of burnt dinner and the clatter of dishes.",
            pose: "img/Rosemary/Tired.png"
        },
        {
            text: "Please, allow me to finish. I'll be sure to give you my attention once I've dealt with the work at hand. I assure you, I'm not one to leave things unfinished.",
            pose: "img/Rosemary/Towel.png"
        },
        {
            text: "And please, don't try to help. The last time someone decided to show me that kind of kindness, I ended up counting the dishes until morning.",
            pose: "img/Rosemary/Thought.png"
        }
    ],

    resume: {
        text: "Now then... Where were we? Ah, yes. My apologies for the little delay. Let's continue our conversation.",
        pose: "img/Rosemary/Answer.png"
    },

    farewell: [
        {
            text: "Well... I believe I've answered your questions. I hope my explanations were helpful and not too exhausting.",
            pose: "img/Rosemary/Tired.png"
        },
        {
            text: "I admit, I'd like to continue our conversation, but the kitchen doesn't tolerate lengthy goodbyes. Some dishes demand attention far more insistently than guests do.",
            pose: "img/Rosemary/Cooking.png"
        },
        {
            text: "If you decide to spend this evening in our hall, I'll be glad to see you at one of the tables. And please, take your time choosing. A good evening, much like a good dish, shouldn't be rushed.",
            pose: "img/Rosemary/Greetings.png"
        },
        {
            text: "Now, if you'll excuse me, I must return to my duties. It seems there's something on the stove waiting for me, and it has absolutely no idea how to be patient.",
            pose: "img/Rosemary/Cooking.png"
        },
        {
            text: "Have a pleasant evening. And may it leave you with nothing but fond memories... At least outside my kitchen.",
            pose: "img/Rosemary/Answer_2.png"
        }
    ],

    exitPose: "img/Rosemary/Greetings.png"
};


const rosemaryMobileDialogue = {
    scene: [
        {
            text: "...",
            pose: "img/Rosemary/Busy.png"
        },
        {
            text: "Huh?..",
            pose: "img/Rosemary/Scared.png"
        },
        {
            text: "Oh, I certainly didn't expect anyone to show up here right now. I must admit, you gave me quite a fright.",
            pose: "img/Rosemary/Scared.png"
        },
        {
            text: "Please forgive such an unwelcoming greeting. I usually notice guests a little earlier than when they appear right behind me.",
            pose: "img/Rosemary/Tired.png"
        },
        {
            text: "Welcome to Reverie Hall. I hope you'll forgive my lack of proper hospitality — the kitchen has decided to put my patience to the test today.",
            pose: "img/Rosemary/Greetings.png"
        },
        {
            text: "Unfortunately, I can't give you as much time as I should right now. I still have several dishes to prepare, and each one needs my attention.",
            pose: "img/Rosemary/Cooking.png"
        },
        {
            text: "If you'd like to know more about the menu or have any questions about our establishment, please refer to the information on our website or contact us using the number provided.",
            pose: "img/Rosemary/Answer.png"
        },
        {
            text: "Now, please allow me to get back to work. I would very much hate for our conversation to ruin dinner.",
            pose: "img/Rosemary/Tired.png"
        },
        {
            text: "Thank you for understanding. I hope next time we'll have a chance to talk under more... peaceful circumstances. Have a lovely evening.",
            pose: "img/Rosemary/Greetings.png"
        }
    ],

    interruption: [
        {
            text: "You again? Dear guest, I've already explained that I simply don't have any free time right now.",
            pose: "img/Rosemary/Tired.png"
        },
        {
            text: "Believe me, I'd be happy to continue our conversation if I could afford such a luxury. But the stove has its own rules, as I'm sure you understand.",
            pose: "img/Rosemary/Cooking.png"
        },
        {
            text: "Please, don't distract me any further. At least until I've finished preparing dinner.",
            pose: "img/Rosemary/Answer_2.png"
        }
    ],

    resume: {
        text: "Now... Where were we? My apologies, my thoughts are already wandering back to work.",
        pose: "img/Rosemary/Thought.png"
    },

    exitPose: "img/Rosemary/Cooking.png"
};

const novelText = document.getElementById('novel-text');
const continueIndicator = document.getElementById('continue-indicator');
const chatHints = document.getElementById('chat-hints');
const chatPanel = document.getElementById('chat-panel');
const characterImg = document.getElementById('character-img');
const screenFade = document.getElementById('screen-fade');
const exitBtn = document.getElementById('exit-button');
const assistFrame = document.getElementById('assist-frame');

const TYPE_SPEED = 22;
const MOBILE_BREAKPOINT = 480;
const MOBILE_AUTO_EXIT_DELAY = 4000;

function isMobileLayout() {
    return window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches;
}

const state = {
    mode: 'typing',
    queue: [],
    index: 0,
    fullText: '',
    typedChars: 0,
    typingTimer: null,
    currentPose: null,
    _onQueueComplete: null,
    interrupting: false,
    interruptedQueue: null,
    interruptedIndex: 0,
    interruptedSentence: '',
    interruptedRemaining: '',
    pendingResumeLine: null,
    hintsDimmed: false,
    activeQuestionIndex: -1,
    mobile: false,
    autoExitTimer: null,
    mobileIntroPending: false,
    mobileIntroStarted: false
};

function setPose(pose) {
    if (!pose) return;
    if (state.currentPose === pose) return;

    state.currentPose = pose;
    characterImg.style.opacity = '0';

    setTimeout(() => {
        characterImg.src = pose;
        characterImg.style.opacity = '1';
    }, 180);
}

function showIndicator(show) {
    continueIndicator.classList.toggle('hidden', !show);
}

function clearHints() {
    chatHints.innerHTML = '';
    chatHints.classList.remove('dimmed');
    state.hintsDimmed = false;
}

function setHintsDimmed(dim) {
    state.hintsDimmed = dim;
    chatHints.classList.toggle('dimmed', dim);
}

function lastCompleteSentence(shownText) {
    const t = shownText.trim();
    if (!t) return '';

    const regex = /[^.!?…]+[.!?…]+(?=\s|$)/g;
    let match;
    let last = null;

    while ((match = regex.exec(t)) !== null) last = match[0];

    return last ? last.trim() : t;
}

function renderHintsReal() {
    chatHints.innerHTML = '';

    rosemaryDialogue.questions.forEach((item, i) => {
        const btn = document.createElement('button');
        btn.className = 'hint-btn ' + (i % 2 === 0 ? 'quest1' : 'quest2');
        btn.textContent = item.q;
        btn.dataset.index = i;

        btn.onclick = (e) => {
            e.stopPropagation();
            onQuestionClick(i);
        };

        chatHints.appendChild(btn);
    });
}

function typeCurrentLine() {
    const line = state.queue[state.index];

    if (!line) {
        finishAnswer();
        return;
    }

    if (line.pose) setPose(line.pose);

    novelText.className = 'novel-text';
    novelText.textContent = '';

    state.fullText = line.text;
    state.typedChars = 0;
    state.mode = 'typing';

    showIndicator(false);
    clearTimeout(state.typingTimer);

    tickType();
}

function tickType() {
    if (state.mode !== 'typing') return;

    if (state.typedChars < state.fullText.length) {
        state.typedChars++;
        novelText.textContent = state.fullText.slice(0, state.typedChars);
        novelText.scrollTop = novelText.scrollHeight;
        state.typingTimer = setTimeout(tickType, TYPE_SPEED);
    } else {
        state.mode = 'waiting';
        showIndicator(true);
    }
}

function finishTypingInstantly() {
    clearTimeout(state.typingTimer);

    state.typedChars = state.fullText.length;
    novelText.textContent = state.fullText;
    novelText.scrollTop = novelText.scrollHeight;

    state.mode = 'waiting';
    showIndicator(true);
}

function playQueue(queue, onComplete) {
    state.queue = queue.map(x => ({ ...x }));
    state.index = 0;
    state.mode = 'typing';
    state._onQueueComplete = onComplete || null;

    typeCurrentLine();
}

function startMobileScareSequence() {
    if (state.mobileIntroStarted) return;

    state.mobileIntroStarted = true;
    state.mode = 'transition';
    showIndicator(false);

    setTimeout(() => {
        setPose("img/Rosemary/Scared.png");
        setTimeout(triggerShake, 180);

        setTimeout(() => {
            state.queue = rosemaryMobileDialogue.scene.slice(1).map(x => ({ ...x }));
            state.index = 0;
            state.mode = 'typing';
            typeCurrentLine();
        }, 650);
    }, 1000);
}

function advance() {
    if (state.mode === 'exiting' || state.mode === 'transition') return;

    if (state.mode === 'typing') {
        finishTypingInstantly();

        if (state.mobile && state.mobileIntroPending) {
            state.mobileIntroPending = false;
            startMobileScareSequence();
        }
        return;
    }

    if (state.mode === 'waiting') {
        if (state.mobileIntroPending) {
            state.mobileIntroPending = false;
            startMobileScareSequence();
            return;
        }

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
            const line = state.pendingResumeLine;

            state.pendingResumeLine = null;
            state.queue = line.queue;
            state.index = line.index;

            const cur = state.queue[state.index];
            let text = line.sentence;

            if (line.remaining) {
                text = text ? text + " " + line.remaining : line.remaining;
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
                text: text,
                pose: cur && cur.pose ? cur.pose : "img/Rosemary/Answer.png"
            };

            if (!state.mobile && chatHints.children.length === 0) {
                renderHintsReal();
            }

            if (!state.mobile) setHintsDimmed(true);

            typeCurrentLine();
            return;
        }

        if (state.index < state.queue.length - 1) {
            state.index++;
            typeCurrentLine();
        } else {
            const cb = state._onQueueComplete;
            state._onQueueComplete = null;

            if (cb) cb();
            else finishAnswer();
        }
    }
}

function typeResumeLine() {
    const resumeSrc = state.mobile
        ? rosemaryMobileDialogue.resume
        : rosemaryDialogue.resume;

    const resume = typeof resumeSrc === 'string'
        ? { text: resumeSrc, pose: null }
        : resumeSrc;

    if (resume.pose) setPose(resume.pose);

    novelText.className = 'novel-text';
    novelText.textContent = '';

    state.fullText = resume.text;
    state.typedChars = 0;
    state.mode = 'typing';

    showIndicator(false);
    clearTimeout(state.typingTimer);

    tickType();
}

function finishAnswer() {
    if (state.mobile) {
        state.mode = 'hints';
        state.interrupting = false;
        state.pendingResumeLine = null;
        showIndicator(false);
        scheduleMobileAutoExit();
        return;
    }

    state.mode = 'hints';
    state.interrupting = false;
    state.pendingResumeLine = null;

    showIndicator(false);

    novelText.className = 'novel-text narrator';
    novelText.textContent = 'So, is there anything else you’re interested in?';

    renderHintsReal();
    setHintsDimmed(false);
}

function scheduleMobileAutoExit() {
    clearTimeout(state.autoExitTimer);

    state.autoExitTimer = setTimeout(() => {
        if (state.mode === 'exiting') return;
        exitToIndex(true);
    }, MOBILE_AUTO_EXIT_DELAY);
}

function onQuestionClick(i) {
    if (state.mode === 'exiting') return;
    if (state.interrupting) return;
    if (state.pendingResumeLine) return;

    if (state.mode === 'typing' || state.mode === 'waiting') {
        interrupt();
        return;
    }

    if (state.mode === 'hints') {
        startQuestion(i);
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

    const interruptionQueue = state.mobile
        ? rosemaryMobileDialogue.interruption
        : rosemaryDialogue.interruption;

    if (!state.mobile && chatHints.children.length === 0) {
        renderHintsReal();
    }

    if (!state.mobile) setHintsDimmed(true);

    state.queue = interruptionQueue.map(x => ({ ...x }));
    state.index = 0;
    state.mode = 'typing';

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
    state.interruptedSentence = '';
    state.interruptedRemaining = '';
}

function startQuestion(i) {
    if (state.mode !== 'hints') return;
    if (state.mobile) return;

    novelText.className = 'novel-text';
    novelText.textContent = '';

    showIndicator(false);

    state.queue = rosemaryDialogue.questions[i].a.map(x => ({ ...x }));
    state.index = 0;
    state.mode = 'typing';
    state.interrupting = false;
    state.pendingResumeLine = null;
    state.activeQuestionIndex = i;
    state._onQueueComplete = null;

    if (chatHints.children.length === 0) {
        renderHintsReal();
    }

    setHintsDimmed(true);
    typeCurrentLine();
}

function initChat() {
    state.currentPose = characterImg.getAttribute('src');
    state.mobile = isMobileLayout();

    if (state.mobile) {
        document.body.classList.add('mobile-layout');
        clearHints();

        state.queue = [
            { text: "...", pose: "img/Rosemary/Busy.png" }
        ];

        state.index = 0;
        state.mode = 'typing';
        state.mobileIntroPending = true;
        state.mobileIntroStarted = false;
        state._onQueueComplete = null;

        typeCurrentLine();
    } else {
        document.body.classList.remove('mobile-layout');

        state.queue = rosemaryDialogue.greeting.map(x => ({ ...x }));
        state.index = 0;
        state.mode = 'typing';
        state._onQueueComplete = null;

        typeCurrentLine();
    }
}

function exitToIndex(auto) {
    if (state.mode === 'exiting') return;

    state.mode = 'exiting';

    clearTimeout(state.typingTimer);
    clearTimeout(state.autoExitTimer);

    clearHints();
    showIndicator(false);
    setHintsDimmed(false);

    if (auto) {
        screenFade.classList.add('active');

        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 2500);
    } else {
        setTimeout(() => {
            screenFade.classList.add('active');

            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 2500);
        }, 800);
    }
}

function triggerShake() {
    document.body.classList.remove('screen-shake');
    void document.body.offsetWidth;
    document.body.classList.add('screen-shake');

    setTimeout(() => {
        document.body.classList.remove('screen-shake');
    }, 900);
}

chatPanel.addEventListener('click', () => {
    if (state.mode === 'hints') return;
    if (state.mode === 'exiting') return;
    advance();
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        advance();
    }
});

characterImg.addEventListener('click', () => {
    if (!state.mobile) return;
    if (state.mode === 'hints' || state.mode === 'exiting') return;
    advance();
});

if (exitBtn) {
    exitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        if (state.mobile) return;
        if (state.mode === 'exiting') return;

        if (
            state.mode === 'typing' ||
            state.mode === 'waiting' ||
            state.mode === 'transition' ||
            state.interrupting
        ) return;

        clearTimeout(state.typingTimer);
        clearHints();
        showIndicator(false);
        setHintsDimmed(false);

        state.interrupting = false;
        state.pendingResumeLine = null;

        playQueue(rosemaryDialogue.farewell, () => {
            state.mode = 'exiting';

            setTimeout(() => {
                screenFade.classList.add('active');

                setTimeout(() => {
                    window.location.href = 'menu.html';
                }, 2500);
            }, 1500);
        });
    });
}

window.addEventListener('resize', () => {
    const nowMobile = isMobileLayout();

    if (nowMobile !== state.mobile) {
        state.mobile = nowMobile;
        document.body.classList.toggle('mobile-layout', nowMobile);

        if (nowMobile && exitBtn) {
            exitBtn.style.display = 'none';
        }

        if (!nowMobile && exitBtn) {
            exitBtn.style.display = '';
        }
    }
});

window.onload = () => {
    const body = document.body;
    const mobile = isMobileLayout();

    if (mobile) {
        body.classList.add('mobile-layout');

        if (exitBtn) exitBtn.style.display = 'none';

        setTimeout(() => {
            body.classList.add('rosemary-in');
            characterImg.style.opacity = '';
            characterImg.style.transform = '';

            setTimeout(() => {
                body.classList.remove('intro');
                body.classList.add('panel-in');
            }, 1400);

            setTimeout(initChat, 2600);
        }, 400);
    } else {
        body.classList.remove('mobile-layout');

        setTimeout(() => {
            body.classList.add('rosemary-in');
            characterImg.style.opacity = '';
            characterImg.style.transform = '';
        }, 400);

        setTimeout(() => {
            body.classList.remove('intro');
            body.classList.add('panel-in');
        }, 1400);

        setTimeout(initChat, 2600);
    }
};
