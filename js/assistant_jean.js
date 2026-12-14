const jeanDialogue = {
            greeting: [
                { text: "Welcome, dear guest. I am Jean, the administrator of this establishment.", pose: "img/Jean/Greeting.png" },
                { text: "Allow me to assure you: you are in capable hands.", pose: "img/Jean/Praise.png" },
                { text: "I make sure that every evening runs flawlessly, every request is heard, and every guest receives exactly the attention they deserve.", pose: "img/Jean/Pride.png" },
                { text: "However, if you are hoping to meet someone capable of turning an ordinary dinner into a little work of art, you need look no further. He is standing right before you.", pose: "img/Jean/Pride.png" },
                { text: "So, how may I be of service?", pose: "img/Jean/Greeting.png" }
            ],
            questions: [
                {
                    q: "How can I reserve a table?",
                    a: [
                        { text: "Oh, foresight! Such a rare and therefore especially delightful quality. I have always admired people who prefer to take care of their own comfort in advance.", pose: "img/Jean/Praise.png" },
                        { text: "On the main page of our website, you will find a reservation form. Simply enter your preferred date, time, number of guests, and contact details, then submit your request.", pose: "img/Jean/Answer.png" },
                        { text: "Once everything is ready, all that remains is to wait for confirmation. Naturally, you can count on my attention: I will make sure your reservation does not get lost among our other affairs.", pose: "img/Jean/Answer.png" },
                        { text: "After all, it would be rather unfortunate if such a pleasant acquaintance began with an organizational mishap. And I assure you, I prefer leaving such unpleasantness to other establishments.", pose: "img/Jean/Pride.png" }
                    ]
                },
                {
                    q: "Can I reserve a table for today?",
                    a: [
                        { text: "Yes, that is possible, provided there are more than two hours remaining before the establishment closes. However, allow me to point out that spontaneity is only charming until it begins to interfere with a carefully arranged evening.", pose: "img/Jean/Answer2.png" },
                        { text: "Available tables have an unpleasant habit of running out precisely when they are needed most. Therefore, I recommend checking availability through the reservation form before making any plans.", pose: "img/Jean/Thoughtfulness.png" },
                        { text: "If you cannot find a suitable option or would like to clarify any details, give us a call. I will check the situation and let you know how I can help.", pose: "img/Jean/Answer.png" },
                        { text: "I cannot promise to perform the impossible, dear guest, but making an effort for your convenience is certainly within my abilities.", pose: "img/Jean/Greeting.png" }
                    ]
                },
                {
                    q: "Do you have a separate room for groups?",
                    a: [
                        { text: "Of course. For such occasions, we offer the Lodge on the second level. It accommodates up to twelve people and has its own exit to the balcony.", pose: "img/Jean/Answer.png" },
                        { text: "A wonderful place for those who wish to spend the evening in their own company without giving up the atmosphere of our establishment.", pose: "img/Jean/Praise.png" },
                        { text: "Imagine it: pleasant company, an exquisite dinner, leisurely conversation, and the chance to forget the bustle outside for a while. I believe you will agree that sounds rather tempting.", pose: "img/Jean/Thoughtfulness.png" },
                        { text: "Still, I have no doubt that you can appreciate the merits of such an offer without my descriptions. Some things need only be seen with one's own eyes to understand their value.", pose: "img/Jean/Answer2.png" },
                        { text: "However, allow me to offer you one piece of advice: if you intend to use the Lodge, please let us know in advance.", pose: "img/Jean/Answer2.png" },
                        { text: "We prepare the room separately for group bookings, and I would very much dislike seeing your celebration suffer because we were not given enough time to make the necessary arrangements.", pose: "img/Jean/Answer.png" },
                        { text: "Contact me using the phone number listed on our website, and we can discuss the date, number of guests, and any other details.", pose: "img/Jean/Answer.png" },
                        { text: "I prefer to know about upcoming events in advance, so that I can take care of even the little details that clients themselves sometimes forget.", pose: "img/Jean/Praise.png" },
                        { text: "Not because, of course, guests are incapable of organizing their own evenings. It is simply that some of us are considerably better at it.", pose: "img/Jean/Pride.png" }
                    ]
                },
                {
                    q: "What payment methods do you accept?",
                    a: [
                        { text: "We accept cash, Visa, Mastercard, and MIR bank cards, as well as QR code payments. You may settle the bill either before or after dinner — choose whichever arrangement is most convenient for you.", pose: "img/Jean/Answer.png" },
                        { text: "I believe that at an establishment of our caliber, guests should be free to think about more pleasant things: the taste of the dishes, the music, the atmosphere, and good company. Payment matters should be handled without unnecessary fuss.", pose: "img/Jean/Pride.png" },
                        { text: "That is precisely why we strive to make the process simple and straightforward. To be honest, I see nothing elegant about a situation in which a mere formality distracts someone from an evening well spent.", pose: "img/Jean/Answer.png" },
                        { text: "If you represent an organization and would prefer to make a bank transfer, that option is available as well. We can issue a preliminary invoice for legal entities.", pose: "img/Jean/Answer.png" },
                        { text: "My only request is that you let us know in advance, so that all the necessary formalities can be taken care of before your visit.", pose: "img/Jean/Answer2.png" },
                        { text: "I greatly appreciate people who know how to anticipate such details. They are especially pleasant to work with: they understand that order does not simply appear on its own, even when everything looks remarkably effortless from the outside.", pose: "img/Jean/Praise.png" },
                        { text: "In any case, there is no need to worry. If you let us know your preferences beforehand, we will do our best to arrange everything properly.", pose: "img/Jean/Answer.png" }
                    ]
                },
                {
                    q: "Can I reschedule my reservation?",
                    a: [
                        { text: "Yes, dear guest. Even the most carefully made plans sometimes need to change, and I am quite capable of understanding that.", pose: "img/Jean/Praise.png" },
                        { text: "If you notify us of the change at least two hours before your scheduled time, it will be free of charge. If less than two hours remain before your reservation, fifty percent of the deposit will be retained.", pose: "img/Jean/Answer.png" },
                        { text: "The rule may seem strict, but there is a perfectly reasonable explanation: preparing the hall takes time, and a reserved table cannot always be offered to someone else at the last minute.", pose: "img/Jean/Thoughtfulness.png" },
                        { text: "Therefore, I ask you to inform us of any changes in advance. I always prefer to resolve matters calmly and ahead of time, rather than waiting until circumstances begin dictating their own terms.", pose: "img/Jean/Pride.png" }
                    ]
                },
                {
                    q: "How long will you hold my table if I am late?",
                    a: [
                        { text: "We usually wait for guests for twenty minutes after their scheduled arrival time. If you realize that you are running late, please call us in advance.", pose: "img/Jean/Answer.png" },
                        { text: "I will check how busy the hall is and, if circumstances permit, try to extend the waiting time. However, please remember that during peak hours, we cannot always hold a table for more than fifteen minutes.", pose: "img/Jean/Answer2.png" },
                        { text: "Yes, I know that such restrictions can be frustrating. But imagine yourself in the position of another guest who is also counting on a prepared table and an evening that begins on time.", pose: "img/Jean/Thoughtfulness.png" },
                        { text: "Time is a curious thing: it cannot be brought back, but we can show enough respect not to waste someone else's. I am sure you understand what I mean.", pose: "img/Jean/Thoughtfulness.png" },
                        { text: "Still, dear guest, I strongly advise you not to test our patience without good reason. We prepare the table in advance, organize the staff's work, and schedule our guests' arrivals accordingly.", pose: "img/Jean/Pride.png" },
                        { text: "If you are running late, a quick phone call can save us a great deal of unnecessary trouble. Naturally, I will do my best to help whenever possible.", pose: "img/Jean/Answer.png" },
                        { text: "But even my charm and exceptional organizational abilities cannot stop the clock or make the entire hall follow one person's schedule. However pleasant it might be to give that impression from time to time.", pose: "img/Jean/Pride.png" },
                        { text: "Please be so kind as to let us know if you are delayed — and perhaps we will still be able to preserve your evening exactly as you imagined it.", pose: "img/Jean/Greeting.png" }
                    ]
                }
            ],
            interruption: [
                { text: "Excuse me, dear guest, but do you not find such behavior a little impolite? I have not finished making my point yet.", pose: "img/Jean/Answer.png" },
                { text: "I assure you, it deserves to be heard in its entirety. Please be patient and refrain from interrupting me again.", pose: "img/Jean/Confused.png" },
                { text: "Once I have finished, you may choose the next question. Until then, allow me to speak...", pose: "img/Jean/Confused.png" },
                { text: "Is it really so difficult to be civilized?!...", pose: "img/Jean/Anger.png" },
                { text: "My apologies...", pose: "img/Jean/Answer.png" }
            ],
            resume: { text: "Now, where was I?..", pose: "img/Jean/Thoughtfulness.png" },
            farewell: [
                { text: "Well, dear guest, I hope I have managed to answer your questions.", pose: "img/Jean/Greeting.png" },
                { text: "If you require any additional information about reservations, please use the form on the main page or give us a call.", pose: "img/Jean/Answer.png" },
                { text: "I am available until 11 PM and will, of course, do my best to help you as circumstances allow.", pose: "img/Jean/Answer.png" },
                { text: "Thank you for your time. I will be delighted to see you in our establishment.", pose: "img/Jean/Praise.png" },
                { text: "And do try not to be late: I would hate for our next meeting to begin with a discussion about punctuality. Have a pleasant evening.", pose: "img/Jean/Greeting.png" }
            ],
            exitPose: "img/Jean/Greeting.png"
        };

        const jeanMobileDialogue = {
            scene: [
                { text: "Ah!.. What on earth?!..", pose: "img/Jean/Boink.png" },
                { text: "Who, may I ask, designed this place? The ceilings here seem to be intended exclusively for creatures no taller than imps...", pose: "img/Jean/Painful.png" },
                { text: "Splendid. Now I have a headache. Just what I needed today...", pose: "img/Jean/Painful.png" },
                { text: "Oh... Please forgive me. I must admit, I got rather carried away discussing the architectural shortcomings.", pose: "img/Jean/Talk1.png" },
                { text: "Welcome, dear guest. It is a pleasure to see you, despite... these rather unfortunate circumstances.", pose: "img/Jean/Greeting.png" },
                { text: "Unfortunately, I must inform you that continuing our usual conversation today will not be possible.", pose: "img/Jean/Talk2.png" },
                { text: "You see, working under such conditions is a true test even for my patience. And I assure you, it is not limitless.", pose: "img/Jean/Pride.png" },
                { text: "I sincerely apologize for the inconvenience. Believe me, I would much rather give you my undivided attention if I had the opportunity.", pose: "img/Jean/Talk1.png" },
                { text: "If you have any questions or need clarification, please be so kind as to call the number provided.", pose: "img/Jean/Number.png" },
                { text: "I will get back to you as soon as I possibly can.", pose: "img/Jean/Answer.png" },
                { text: "Well, dear guest, once again, please accept my apologies for this unfortunate delay. I hope it will not spoil your impression of our establishment.", pose: "img/Jean/Talk2.png" },
                { text: "And now, if you will excuse me, I must visit the kitchen and find some ice for my head...", pose: "img/Jean/Painful.png" },
                { text: "I will be delighted to see you again. Watch out for those ceilings. Farewell!", pose: "img/Jean/Chao.png" }
            ],
            interruption: [
                { text: "Dear guest, I really do not have time to lecture you on manners. In such a cramped space, any moralizing would be far more uncomfortable than the interruption itself.", pose: "img/Jean/Confused.png" },
                { text: "Please be so kind as to let me finish before interrupting. I will try to be as brief as the circumstances allow.", pose: "img/Jean/Answer.png" },
                { text: "Now, let us continue...", pose: "img/Jean/Answer2.png" }
            ],
            resume: { text: "Where was I?..", pose: "img/Jean/Thoughtfulness.png" },
            exitPose: "img/Jean/Farewell.png"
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
    autoExitTimer: null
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
    let match, last = null;
    while ((match = regex.exec(t)) !== null) last = match[0];
    return last ? last.trim() : t;
}

function renderHintsReal() {
    chatHints.innerHTML = '';
    jeanDialogue.questions.forEach((item, i) => {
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
    if (!line) { finishAnswer(); return; }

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

function advance() {
    if (state.mode === 'exiting') return;

    if (state.mode === 'typing') {
        finishTypingInstantly();
        return;
    }

    if (state.mode === 'waiting') {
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
                text = text ? (text + " " + line.remaining) : line.remaining;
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
                pose: (cur && cur.pose) ? cur.pose : 'img/Jean/Answer.png'
            };

            if (!state.mobile && chatHints.children.length === 0) renderHintsReal();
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
    const resumeSrc = state.mobile ? jeanMobileDialogue.resume : jeanDialogue.resume;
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
    novelText.textContent = 'Can I help you with anything else?';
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
        ? jeanMobileDialogue.interruption
        : jeanDialogue.interruption;

    if (!state.mobile && chatHints.children.length === 0) renderHintsReal();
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

    state.queue = jeanDialogue.questions[i].a.map(x => ({ ...x }));
    state.index = 0;
    state.mode = 'typing';
    state.interrupting = false;
    state.pendingResumeLine = null;
    state.activeQuestionIndex = i;
    state._onQueueComplete = null;

    if (chatHints.children.length === 0) renderHintsReal();
    setHintsDimmed(true);

    typeCurrentLine();
}

function initChat() {
    state.currentPose = characterImg.getAttribute('src');
    state.mobile = isMobileLayout();

    if (state.mobile) {
        document.body.classList.add('mobile-layout');
        clearHints();
        state.queue = jeanMobileDialogue.scene.map(x => ({ ...x }));
        state.index = 0;
        state.mode = 'typing';
        state._onQueueComplete = null;
        typeCurrentLine();
    } else {
        document.body.classList.remove('mobile-layout');
        state.queue = jeanDialogue.greeting.map(x => ({ ...x }));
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
            window.location.href = 'index.html';
        }, 2500);
    } else {
        setTimeout(() => {
            screenFade.classList.add('active');
            setTimeout(() => {
                window.location.href = 'index.html';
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

/* События*/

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
        if (state.mode === 'typing' || state.mode === 'waiting' || state.interrupting) return;

        clearTimeout(state.typingTimer);
        clearHints();
        showIndicator(false);
        setHintsDimmed(false);

        state.interrupting = false;
        state.pendingResumeLine = null;

        playQueue(jeanDialogue.farewell, () => {
            state.mode = 'exiting';
            setTimeout(() => {
                screenFade.classList.add('active');
                setTimeout(() => {
                    window.location.href = 'index.html';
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
        if (nowMobile && exitBtn) exitBtn.style.display = 'none';
        if (!nowMobile && exitBtn) exitBtn.style.display = '';
    }
});

window.onload = () => {
    const body = document.body;
    const mobile = isMobileLayout();

    if (mobile) {
        body.classList.add('mobile-layout');
        if (exitBtn) exitBtn.style.display = 'none';

        setTimeout(() => {
            body.classList.add('jean-in');
            characterImg.style.opacity = '';
            characterImg.style.transform = '';

            setTimeout(() => {
                triggerShake();
            }, 1150);

            setTimeout(() => {
                body.classList.remove('intro');
                body.classList.add('panel-in');
            }, 1400);

            setTimeout(initChat, 2600);
        }, 400);
    } else {
        body.classList.remove('mobile-layout');
        setTimeout(() => {
            body.classList.add('jean-in');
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