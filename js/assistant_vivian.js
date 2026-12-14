const vivianDialogue = {
    greeting: [
        {
            text: "Oh... Hello. I'm Vivian. Please forgive me if I didn't notice you right away. It's been a rather long shift today, and I think I'm starting to lose track of time.",
            pose: "img/Vivian/Greetings.png"
        },
        {
            text: "You must be interested in learning a little about Reverie Hall? Well... I can tell you about our halls, the seating arrangements, and a few things that make this establishment special. I just can't promise I'll be particularly talkative.",
            pose: "img/Vivian/Smile.png"
        },
        {
            text: "It's quite beautiful here, isn't it? Heavy curtains, soft lighting, antique columns... Everything has been chosen to help guests forget about the outside world for a little while and enjoy a peaceful evening.",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "Although, you know... I much prefer watching it all from some quiet corner myself. When there are too many people around, even the most beautiful things gradually become harder to notice.",
            pose: "img/Vivian/Answer.png"
        },
        {
            text: "But enough about me. If you have any questions, I'll do my best to help. After that, I'll have to return to my duties. I hope you understand.",
            pose: "img/Vivian/Tired.png"
        }
    ],

    questions: [
        {
            q: "How many people can the hall accommodate?",
            a: [
                {
                    text: "The Main Hall can accommodate around sixty guests. There's also a separate room upstairs called the Lodge, which can seat up to sixteen people. That makes approximately seventy-six seats in total.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "But please don't think we necessarily fill every chair. When there are too many guests, even the most beautiful hall becomes noisy and crowded. It's important to us that everyone has enough space.",
                    pose: "img/Vivian/Think.png"
                },
                {
                    text: "If you're planning to come with a large group, it's best to book the Lodge in advance or discuss renting the Main Hall with the administrator. That would make things easier for both you and us.",
                    pose: "img/Vivian/Answer_2.png"
                },
                {
                    text: "Although... I admit, sometimes I think sixty people in one room is already quite a lot. Especially when they all decide they urgently need a waiter at the same time.",
                    pose: "img/Vivian/Tired.png"
                }
            ]
        },

        {
            q: "What's the difference between the tables?",
            a: [
                {
                    text: "It's quite noticeable if you take a closer look. There's more light and music near the stage, and something is always happening there. The center of the hall is livelier, especially during performances.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "But farther away from the stage, it's much quieter. There are tables by the windows, seats in the corners, and small tables for two. You can have a peaceful conversation there without raising your voice.",
                    pose: "img/Vivian/Answer_2.png"
                },
                {
                    text: "If you'd like to watch what's happening, choose a seat closer to the stage. But if you'd rather not be disturbed, I'd recommend the corner by the column. It's... rather cozy.",
                    pose: "img/Vivian/Smile.png"
                },
                {
                    text: "Although, you know... Sometimes the nicest place is simply somewhere nobody tries to get your attention. Somewhere you can just sit, look out the window, and think about whatever you like.",
                    pose: "img/Vivian/Think.png"
                },
                {
                    text: "But that's just my humble opinion, of course. Not everyone enjoys silence. Some people, on the contrary, need constant activity around them. I suppose that's what makes people different.",
                    pose: "img/Vivian/Greetings.png"
                }
            ]
        },

        {
            q: "Where would be the best place for two people to sit?",
            a: [
                {
                    text: "By the fireplace. The lighting is soft, and it's usually not as noisy as it is near the stage. In the evening, that spot looks especially warm and peaceful.",
                    pose: "img/Vivian/Smile.png"
                },
                {
                    text: "If the table by the fireplace is already taken, try the corner table in the Main Hall, near the column. It's a little away from the main flow of people, so your conversation won't be interrupted all the time.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "However, if you'd prefer complete privacy, let the administrator know when making your reservation. He'll find a suitable spot if possible.",
                    pose: "img/Vivian/Please.png"
                },
                {
                    text: "Sometimes a pleasant evening doesn't need any special decorations. All it takes is a comfortable place, pleasant company, and the chance to forget about everything else for a little while.",
                    pose: "img/Vivian/Think.png"
                }
            ]
        },

        {
            q: "Do you have facilities for people with limited mobility?",
            a: [
                {
                    text: "Yes. There's a special lift leading to the second floor, and the Main Hall has wide passageways. We can also prepare a table near the entrance so you won't have to deal with any unnecessary steps.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "Just please let us know in advance. That way, I can check whether a suitable spot is available and have everything ready before you arrive.",
                    pose: "img/Vivian/Please.png"
                },
                {
                    text: "I wouldn't want your evening to begin with any inconvenience. There's already quite enough noise around here to get tired of...",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "(Yawns)",
                    pose: "img/Vivian/Yawn.png"
                },
                {
                    text: "Sorry...",
                    pose: "img/Vivian/Please.png"
                },
                {
                    text: "In any case, we'll do everything we can to make sure you feel comfortable. I think everyone should have the opportunity to enjoy a peaceful evening.",
                    pose: "img/Vivian/Smile.png"
                }
            ]
        },

        {
            q: "Is smoking allowed in the halls?",
            a: [
                {
                    text: "No, smoking is prohibited indoors. We try to keep the air in the halls clean so that the smell of smoke doesn't bother other guests or linger in the curtains.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "There's an outdoor terrace available for hookahs and cigars during the warm season. Please use it if necessary.",
                    pose: "img/Vivian/Answer_2.png"
                },
                {
                    text: "Violating this rule may result in a fine. I'd really rather not have to explain that to anyone in the middle of my shift... Especially if it turns into a lengthy conversation.",
                    pose: "img/Vivian/Tired.png"
                },
                {
                    text: "I hope you'll understand. I'd be very grateful.",
                    pose: "img/Vivian/Please.png"
                }
            ]
        },

        {
            q: "Do you have a cloakroom?",
            a: [
                {
                    text: "Yes, it's right by the entrance. We take your outerwear free of charge and give you a claim ticket. Our staff look after your belongings, so you won't have to keep your coat with you all evening.",
                    pose: "img/Vivian/Answer.png"
                },
                {
                    text: "Just remember to check your pockets beforehand. It's best to take small personal items with you — the establishment cannot be responsible for anything accidentally left in your clothes.",
                    pose: "img/Vivian/Think.png"
                },
                {
                    text: "Other than that, there's nothing complicated about it. Leave your coat, take your ticket, and you can head straight into the hall.",
                    pose: "img/Vivian/Smile.png"
                },
                {
                    text: "That's all... Sorry, I'm yawning again. I think I really need some rest. I hope you won't consider it rude.",
                    pose: "img/Vivian/Yawn.png"
                }
            ]
        }
    ],

    interruption: [
        {
            text: "Huh?.. Sorry, did you say something? I got lost in thought for a moment. That sometimes happens near the end of a shift.",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "I'd be happy to continue our conversation, but I need to check on a few tables. You know, they won't wait until I'm fully awake.",
            pose: "img/Vivian/Tired.png"
        },
        {
            text: "Still... Would you mind letting me finish what I'm doing right now? It won't take long. I'll try not to keep you waiting.",
            pose: "img/Vivian/Please.png"
        },
        {
            text: "Thank you for understanding. Sometimes I feel like I walk more miles in a single evening than some people do in an entire week.",
            pose: "img/Vivian/Answer_2.png"
        }
    ],

    resume: {
        text: "Now... Where were we? Oh, right. Sorry. Lately, I've noticed my thoughts have been getting surprisingly scattered. I suppose I really should get some rest.",
        pose: "img/Vivian/Think.png"
    },

    farewell: [
        {
            text: "Well... I believe I've answered your questions. I hope my explanations were helpful and didn't tire you out too much.",
            pose: "img/Vivian/Smile.png"
        },
        {
            text: "If you have any further questions, please ask the administrator. He can help with reservations and check which tables are available.",
            pose: "img/Vivian/Answer.png"
        },
        {
            text: "As for me... I should probably get back to my duties. Although, I admit, my thoughts are already getting a little muddled from exhaustion. I hope nothing unexpected happens before the end of my shift.",
            pose: "img/Vivian/Tired.png"
        },
        {
            text: "Thank you for the conversation. It was pleasant. I hope your evening turns out exactly as you planned. Take care of yourself, and don't forget to rest from time to time.",
            pose: "img/Vivian/Greetings.png"
        }
    ],

    exitPose: "img/Vivian/Greetings.png"
};

const vivianMobileDialogue = {
    scene: [
        {
            text: "...",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "Oh... It's cramped in here. Although... no, I think that's exactly what I like about it.",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "You know, small spaces make me feel calm. When there's hardly any room around you, the world seems to grow quieter. There's no need to keep an eye on everything at once, no need to rush anywhere... You can simply spend a little time here.",
            pose: "img/Vivian/Answer.png"
        },
        {
            text: "There's always something happening in large rooms. Someone walks by, someone calls out, someone needs help... But it's a little different here. It's as if the outside world stays beyond the walls of this tiny room for a while.",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "And you know what's the nicest part? Sometimes it's wonderful to be alone. Not having to keep a conversation going, not having to smile out of habit, not having to think about who might need my help next. Just sitting quietly and listening to your own thoughts.",
            pose: "img/Vivian/Smile.png"
        },
        {
            text: "I suppose that sounds a little strange. But after an entire day surrounded by people, moments like these become almost priceless. I can't even remember the last time I was able to sit quietly without someone asking me to do something.",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "Working as a waitress, you know, is much harder than it looks. On your feet all day, endless requests, trays, tables, orders... And as soon as you finish one task, several more appear.",
            pose: "img/Vivian/Tired.png"
        },
        {
            text: "And the most exhausting part is having to keep a pleasant expression on your face all the time. Even when your feet are aching, your thoughts are getting muddled, and all you want is to find somewhere quiet and close your eyes for a little while.",
            pose: "img/Vivian/Answer_2.png"
        },
        {
            text: "Please don't misunderstand me. I'm not complaining about the guests. It's just... sometimes even the most patient person needs a little peace and quiet. And a few minutes when nobody expects anything from them.",
            pose: "img/Vivian/Please.png"
        },
        {
            text: "Hmm... It's rather cozy here. And, surprisingly, nobody has tried to give me another task yet. What a rare, almost precious moment...",
            pose: "img/Vivian/Smile.png"
        },
        {
            text: "Oh... Sorry. I think I've relaxed a little too much. (Covers her mouth with her hand) I'm starting to feel sleepy. It's getting harder and harder to keep my eyes open.",
            pose: "img/Vivian/Yawn.png"
        },
        {
            text: "Honestly, I'd love to take a little nap right now. Just a tiny one. Only a few minutes, so I can recover and feel like I have some energy left.",
            pose: "img/Vivian/Tired.png"
        },
        {
            text: "If you don't mind... I'd like to close my eyes for a little while. It's quiet enough here, and for some reason, this small space feels especially safe.",
            pose: "img/Vivian/Please.png"
        },
        {
            text: "I hope Jean hasn't noticed that I'm missing from my post yet. It would be terribly embarrassing if he found me sleeping here. Although... I think I'm already too tired to worry about that.",
            pose: "img/Vivian/Yawn.png"
        },
        {
            text: "Just please don't tell him you saw me here. Let this be our little secret. I'd be very grateful.",
            pose: "img/Vivian/Smile.png"
        },
        {
            text: "Well then... I'll close my eyes for a little while. Thank you for keeping me company. It was nice talking to you.",
            pose: "img/Vivian/Sleeping.png"
        },
        {
            text: "Have a peaceful day... And please don't stay here too long. Someone might start looking for you, too. See you...",
            pose: "img/Vivian/Sleeping.png"
        }
    ],

    interruption: [
        {
            text: "M-m?.. Sorry... I was a little lost in thought. Did you want to say something?",
            pose: "img/Vivian/Think.png"
        },
        {
            text: "Oh... I'm afraid I'm not thinking very clearly anymore. Would you mind letting me get some rest?",
            pose: "img/Vivian/Yawn.png"
        },
        {
            text: "Please... Just a few minutes of silence. I think I've earned them.",
            pose: "img/Vivian/Please.png"
        },
        {
            text: "Thank you... I'll try not to get distracted again. Although, to be honest, my eyes are already closing on their own.",
            pose: "img/Vivian/Tired.png"
        }
    ],

    resume: {
        text: "Mmm... Oh, right, sorry. I've completely lost track of our conversation. I think sleep is already starting to get the better of me...",
        pose: "img/Vivian/Think.png"
    },

    exitPose: "img/Vivian/Sleeping.png"
};

const novelText = document.getElementById('novel-text');
const continueIndicator = document.getElementById('continue-indicator');
const chatHints = document.getElementById('chat-hints');
const chatPanel = document.getElementById('chat-panel');
const characterImg = document.getElementById('character-img');
const screenFade = document.getElementById('screen-fade');
const exitBtn = document.getElementById('exit-button');

const TYPE_SPEED = 22;
const MOBILE_BREAKPOINT = 480;
const MOBILE_AUTO_EXIT_DELAY = 4500;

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
    poseTimer: null,
    currentPose: null,

    _onQueueComplete: null,

    interrupting: false,
    interruptedQueue: null,
    interruptedIndex: 0,
    interruptedSentence: '',
    interruptedRemaining: '',
    interruptedPose: null,
    pendingResumeLine: null,

    mobile: false,
    mobileIntroPending: false,
    mobileIntroStarted: false,

    autoExitTimer: null,
    exitStarted: false
};

function setPose(pose) {
    if (!pose || !characterImg) return;
    if (state.currentPose === pose) return;

    state.currentPose = pose;

    clearTimeout(state.poseTimer);

    characterImg.style.transition = 'opacity 180ms ease';
    characterImg.style.opacity = '0';

    state.poseTimer = setTimeout(() => {
        characterImg.src = pose;

        if (characterImg.complete) {
            characterImg.style.opacity = '1';
        } else {
            characterImg.onload = () => {
                characterImg.style.opacity = '1';
            };
        }
    }, 180);
}

function showIndicator(show) {
    if (!continueIndicator) return;
    continueIndicator.classList.toggle('hidden', !show);
}

function clearHints() {
    if (!chatHints) return;

    chatHints.innerHTML = '';
    chatHints.classList.remove('dimmed');
}

function setHintsDimmed(dim) {
    if (!chatHints) return;
    chatHints.classList.toggle('dimmed', dim);
}

function lastCompleteSentence(shownText) {
    const t = shownText.trim();

    if (!t) return '';

    const regex = /[^.!?…]+[.!?…]+(?=\s|$)/g;

    let match;
    let last = null;

    while ((match = regex.exec(t)) !== null) {
        last = match[0];
    }

    return last ? last.trim() : t;
}

function renderHintsReal() {
    if (!chatHints) return;

    chatHints.innerHTML = '';

    vivianDialogue.questions.forEach((item, i) => {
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

    if (novelText) {
        novelText.className = 'novel-text';
        novelText.textContent = '';
    }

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

        if (novelText) {
            novelText.textContent = state.fullText.slice(0, state.typedChars);
            novelText.scrollTop = novelText.scrollHeight;
        }

        state.typingTimer = setTimeout(tickType, TYPE_SPEED);
    } else {
        state.mode = 'waiting';
        showIndicator(true);
    }
}

function finishTypingInstantly() {
    clearTimeout(state.typingTimer);

    state.typedChars = state.fullText.length;

    if (novelText) {
        novelText.textContent = state.fullText;
        novelText.scrollTop = novelText.scrollHeight;
    }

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

function startMobileScene() {
    if (state.mobileIntroStarted || state.exitStarted) return;

    state.mobileIntroStarted = true;
    state.mode = 'transition';

    showIndicator(false);
    clearHints();

    setTimeout(() => {
        if (state.exitStarted) return;
        state.queue = vivianMobileDialogue.scene.slice(1).map(x => ({ ...x }));
        state.index = 0;
        state.mode = 'typing';
        state._onQueueComplete = null;

        typeCurrentLine();
    }, 500);
}

function advance() {
    if (
        state.mode === 'exiting' ||
        state.mode === 'transition'
    ) {
        return;
    }

    if (state.mode === 'typing') {
        finishTypingInstantly();

        if (state.mobile && state.mobileIntroPending) {
            state.mobileIntroPending = false;
            startMobileScene();
        }

        return;
    }

    if (state.mode !== 'waiting') return;

    if (state.mobileIntroPending) {
        state.mobileIntroPending = false;
        startMobileScene();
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

        const current = state.queue[state.index];

        let text = line.sentence;

        if (line.remaining) {
            text = text
                ? text + ' ' + line.remaining
                : line.remaining;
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
            pose: line.pose || (current && current.pose)
                || "img/Vivian/Answer.png"
        };

        if (!state.mobile && chatHints && chatHints.children.length === 0) {
            renderHintsReal();
        }

        if (!state.mobile) {
            setHintsDimmed(true);
        }

        typeCurrentLine();
        return;
    }

    if (state.index < state.queue.length - 1) {
        state.index++;
        typeCurrentLine();
    } else {
        const cb = state._onQueueComplete;

        state._onQueueComplete = null;

        if (cb) {
            cb();
        } else {
            finishAnswer();
        }
    }
}

function typeResumeLine() {
    const resumeSrc = state.mobile
        ? vivianMobileDialogue.resume
        : vivianDialogue.resume;

    const resume = typeof resumeSrc === 'string'
        ? { text: resumeSrc, pose: null }
        : resumeSrc;

    if (resume.pose) {
        setPose(resume.pose);
    }

    if (novelText) {
        novelText.className = 'novel-text';
        novelText.textContent = '';
    }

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

        setPose(vivianMobileDialogue.exitPose);
        scheduleMobileAutoExit();

        return;
    }

    state.mode = 'hints';
    state.interrupting = false;
    state.pendingResumeLine = null;

    showIndicator(false);

    if (novelText) {
        novelText.className = 'novel-text narrator';
        novelText.textContent = 'Can I help you with anything else?';
    }

    renderHintsReal();
    setHintsDimmed(false);
}

function scheduleMobileAutoExit() {
    clearTimeout(state.autoExitTimer);

    state.autoExitTimer = setTimeout(() => {
        if (state.exitStarted) return;

        exitToInterior(true);
    }, MOBILE_AUTO_EXIT_DELAY);
}

function onQuestionClick(i) {
    if (state.mode === 'exiting') return;
    if (state.interrupting || state.pendingResumeLine) return;

    if (state.mode === 'typing' || state.mode === 'waiting') {
        interrupt();
        return;
    }

    if (state.mode === 'hints') {
        startQuestion(i);
    }
}

function interrupt() {
    if (
        state.exitStarted ||
        state.mode === 'exiting' ||
        state.mode === 'transition' ||
        state.interrupting ||
        state.pendingResumeLine ||
        !['typing', 'waiting'].includes(state.mode)
    ) {
        return;
    }

    state.interruptedQueue = state.queue.map(x => ({ ...x }));
    state.interruptedIndex = state.index;
    state.interruptedPose = state.currentPose;

    const shown = state.fullText.slice(0, state.typedChars);

    state.interruptedSentence = lastCompleteSentence(shown);
    state.interruptedRemaining = state.fullText.slice(state.typedChars);

    clearTimeout(state.typingTimer);
    showIndicator(false);

    state.interrupting = true;

    const interruptionQueue = state.mobile
        ? vivianMobileDialogue.interruption
        : vivianDialogue.interruption;

    if (!state.mobile && chatHints && chatHints.children.length === 0) {
        renderHintsReal();
    }

    if (!state.mobile) {
        setHintsDimmed(true);
    }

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
        remaining: state.interruptedRemaining,
        pose: state.interruptedPose
    };

    state.interruptedQueue = null;
    state.interruptedSentence = '';
    state.interruptedRemaining = '';
    state.interruptedPose = null;
}

function startQuestion(i) {
    if (state.mode !== 'hints') return;
    if (state.mobile) return;

    if (novelText) {
        novelText.className = 'novel-text';
        novelText.textContent = '';
    }

    showIndicator(false);

    state.queue = vivianDialogue.questions[i].a.map(x => ({ ...x }));
    state.index = 0;
    state.mode = 'typing';

    state.interrupting = false;
    state.pendingResumeLine = null;
    state._onQueueComplete = null;

    if (chatHints && chatHints.children.length === 0) {
        renderHintsReal();
    }

    setHintsDimmed(true);

    typeCurrentLine();
}

function initChat() {
    if (!characterImg || !novelText) return;

    state.currentPose = characterImg.getAttribute('src');
    state.mobile = isMobileLayout();

    if (state.mobile) {
        document.body.classList.add('mobile-layout');

        clearHints();

        state.queue = [
            {
                text: "...",
                pose: "img/Vivian/Think.png"
            }
        ];

        state.index = 0;
        state.mode = 'typing';

        state.mobileIntroPending = true;
        state.mobileIntroStarted = false;

        state._onQueueComplete = null;

        typeCurrentLine();
    } else {
        document.body.classList.remove('mobile-layout');

        state.queue = vivianDialogue.greeting.map(x => ({ ...x }));
        state.index = 0;
        state.mode = 'typing';

        state._onQueueComplete = null;

        typeCurrentLine();
    }
}

function exitToInterior(auto = false) {
    if (state.exitStarted) return;

    state.exitStarted = true;
    state.mode = 'exiting';

    clearTimeout(state.typingTimer);
    clearTimeout(state.poseTimer);
    clearTimeout(state.autoExitTimer);

    clearHints();
    showIndicator(false);
    setHintsDimmed(false);

    const fadeDelay = auto ? 0 : 800;

    setTimeout(() => {
        if (screenFade) {
            screenFade.classList.add('active');
        }

        setTimeout(() => {
            window.location.href = 'interior.html';
        }, 1800);
    }, fadeDelay);
}

if (chatPanel) {
    chatPanel.addEventListener('click', () => {
        if (state.mode === 'hints') return;
        if (state.mode === 'exiting') return;

        advance();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        advance();
    }

    if (e.code === 'Escape') {
        interrupt();
    }
});

if (characterImg) {
    characterImg.addEventListener('click', () => {
        if (!state.mobile) return;
        if (state.mode === 'hints' || state.mode === 'exiting') return;

        advance();
    });
}

if (exitBtn) {
    exitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        if (state.mobile) return;
        if (state.mode === 'exiting') return;

        if (
            state.mode === 'typing' ||
            state.mode === 'waiting' ||
            state.mode === 'transition' ||
            state.interrupting ||
            state.pendingResumeLine
        ) {
            return;
        }

        clearTimeout(state.typingTimer);

        clearHints();
        showIndicator(false);
        setHintsDimmed(false);

        state.interrupting = false;
        state.pendingResumeLine = null;

        playQueue(vivianDialogue.farewell, () => {
            state.mode = 'exiting';

            setTimeout(() => {
                exitToInterior(false);
            }, 900);
        });
    });
}

window.interruptVivianDialogue = interrupt;

let resizeTimer = null;

window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        const nowMobile = isMobileLayout();

        if (nowMobile === state.mobile || state.exitStarted) return;

        state.mobile = nowMobile;

        document.body.classList.toggle('mobile-layout', nowMobile);

        if (nowMobile) {
            if (exitBtn) {
                exitBtn.style.display = 'none';
            }

            state.mobileIntroPending = false;
            startMobileScene();
        } else {
            if (exitBtn) {
                exitBtn.style.display = '';
            }

            if (state.mode === 'hints') {
                renderHintsReal();
            }
        }
    }, 120);
});

window.onload = () => {
    const body = document.body;
    const mobile = isMobileLayout();

    state.mobile = mobile;

    if (mobile) {
        body.classList.add('mobile-layout');

        if (exitBtn) {
            exitBtn.style.display = 'none';
        }
    } else {
        body.classList.remove('mobile-layout');

        if (exitBtn) {
            exitBtn.style.display = '';
        }
    }

    setTimeout(() => {
        body.classList.add('vivian-in');

        if (characterImg) {
            characterImg.style.opacity = '';
            characterImg.style.transform = '';
        }
    }, 400);

    setTimeout(() => {
        body.classList.remove('intro');
        body.classList.add('panel-in');
    }, 1400);

    setTimeout(initChat, 2600);
};
