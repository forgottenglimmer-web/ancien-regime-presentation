const presentationData = [
    {
        type: 'title',
        title: 'Debate: The Ancien Régime and the Enlightenment'
    },
    // Part 1
    {
        type: 'choice',
        part: 'Part 1: Power and the State',
        title: 'Slide 1: Choice #1 — The Origin of Power',
        question: 'If you were a King, would you tell your people:',
        options: [
            { text: 'A. "God chose me to lead you, so you must obey."', id: 'A' },
            { text: 'B. "I lead because the law and the people allow it."', id: 'B' }
        ],
        footer: 'Why? (Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 2: Lesson — Absolute Monarchy & Divine Right',
        page: 'Page 214',
        content: [
            { label: 'The Concept', text: 'The main form of government was Absolute Monarchy.' },
            { label: 'The Justification', text: 'The Divine Right of Kings. This theory argued that monarchs derived their right to rule directly from God.' },
            { label: 'The Result', text: 'The King held all power (centralisation), controlled the army, and developed a bureaucracy to collect taxes. Louis XIV famously said, "I am the State."' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 1: Power and the State',
        title: 'Slide 3: Choice #2 — The Boss of the Laws',
        question: 'Is it better for one person to make the laws, execute the laws, and be the judge, or should these be three different people?',
        options: [
            { text: 'A. One person does it all.', id: 'A' },
            { text: 'B. Three different people.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 4: Lesson — The Separation of Powers',
        page: 'Page 224',
        content: [
            { label: 'The Thinker', text: 'Montesquieu developed this theory based on the English parliamentary system.' },
            { label: 'The Three Powers', text: '<ul><li><strong>Legislative:</strong> To make new laws (Parliament).</li><li><strong>Executive:</strong> To implement the law and govern (The Monarch).</li><li><strong>Judicial:</strong> To administer justice (Independent Judges).</li></ul>' },
            { label: 'The Goal', text: 'To prevent tyranny by ensuring no single person has absolute control.' }
        ]
    },
    // Part 2
    {
        type: 'choice',
        part: 'Part 2: Economics and Survival',
        title: 'Slide 5: Choice #3 — The Harvest Tax',
        question: 'You are a farmer. You harvested 100 bags of grain. Who gets the first 10 bags?',
        options: [
            { text: 'A. Your hungry family.', id: 'A' },
            { text: 'B. The local Church (for free).', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 6: Lesson — Agriculture and the Tithe',
        page: 'Page 216',
        content: [
            { label: 'The System', text: '80% of the population lived in rural areas under manorialism (peasants working on land owned by nobles/church).' },
            { label: 'The Tithe', text: 'Peasants were required to give 10% of their harvest to the clergy as a mandatory contribution.' },
            { label: 'Survival', text: 'Most practiced subsistence agriculture, meaning they only grew enough to survive. Any crop failure led to famine.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 2: Economics and Survival',
        title: 'Slide 7: Choice #4 — Buying and Selling',
        question: 'Should the King decide which countries you can trade with to keep all the gold in Spain, or should you be free to sell to anyone?',
        options: [
            { text: 'A. The King decides.', id: 'A' },
            { text: 'B. Free to sell to anyone.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 8: Lesson — Mercantilism vs. Liberalism',
        page: 'Page 217/224',
        content: [
            { label: 'The Old Way (Mercantilism)', text: 'Wealth was based on accumulating gold and silver. The state used protectionist policies (high taxes on imports).' },
            { label: 'The New Way (Economic Liberalism)', text: 'Adam Smith argued for free trade and free markets. He believed the state should not interfere in the economy and should respect entrepreneurship.' }
        ]
    },
    // Part 3
    {
        type: 'choice',
        part: 'Part 3: The Social Hierarchy',
        title: 'Slide 9: Choice #5 — Status vs. Wealth',
        question: 'In the 1700s, who is more "important"?',
        options: [
            { text: 'A. A Nobleman who is broke but has a fancy family name.', id: 'A' },
            { text: 'B. A Merchant who is a millionaire but was born a "commoner."', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 10: Lesson — The Three Estates',
        page: 'Page 218/219',
        content: [
            { label: 'The Privileged', text: 'The Nobility and Clergy (less than 5% of people). They held high positions, had special courts, and did not pay taxes.' },
            { label: 'The Non-Privileged', text: 'The Third Estate (Ordinary people).' },
            { label: 'The Bourgeoisie', text: 'A new group of wealthy merchants and doctors who had money but no political power. They became the driving force for the fall of the Ancien Régime.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 3: The Social Hierarchy',
        title: 'Slide 11: Choice #6 — Career Destiny',
        question: 'Should you be forced to do the same job as your father because it\'s "tradition," or should you be allowed to change your social status?',
        options: [
            { text: 'A. Forced to do the same job.', id: 'A' },
            { text: 'B. Allowed to change status.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 12: Lesson — Hereditary Status & Mobility',
        page: 'Page 218/224',
        content: [
            { label: 'Tradition', text: 'In the Ancien Régime, a person\'s place in society was hereditary. You were born into your estate and stayed there.' },
            { label: 'Enlightenment Idea', text: 'Thinkers championed social mobility. They believed that personal merit and hard work should define a person’s position, not their birth.' }
        ]
    },
    // Part 4
    {
        type: 'choice',
        part: 'Part 4: Daily Life and Education',
        title: 'Slide 13: Choice #7 — Child Labor',
        question: 'You are 14 years old. Would you rather move into a stranger\'s house to work for free to learn a craft, or stay at home?',
        options: [
            { text: 'A. Move and work for free.', id: 'A' },
            { text: 'B. Stay at home.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 14: Lesson — The Apprentice System',
        page: 'Page 213',
        content: [
            { label: 'The Guilds', text: 'Professional associations that controlled trades (hatters, weavers, etc.).' },
            { label: 'Life as an Apprentice', text: 'Children around age 14 signed contracts binding them to a master for several years. They lived in the master\'s house, were often unpaid, and frequently suffered merciless punishments.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 4: Daily Life and Education',
        title: 'Slide 15: Choice #8 — The Purpose of School',
        question: 'Should school teach you only about Religion and Domestic Tasks (cooking/cleaning) or Science and Philosophy?',
        options: [
            { text: 'A. Religion & Domestic Tasks.', id: 'A' },
            { text: 'B. Science & Philosophy.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 16: Lesson — Education and Daily Life',
        page: 'Page 220',
        content: [
            { label: 'Old Way', text: 'Education depended on gender and class. Most sons of ordinary people learned only basic religion or a craft.' },
            { label: 'Enlightenment Way', text: 'Education was seen as a tool to dispel the "darkness of human ignorance." The goal was to achieve success and happiness through the power of reason.' }
        ]
    },
    // Part 5
    {
        type: 'choice',
        part: 'Part 5: Gender and Rights',
        title: 'Slide 17: Choice #9 — Guardianship',
        question: 'Should a 25-year-old woman be allowed to make her own legal decisions, or should her father/husband decide for her?',
        options: [
            { text: 'A. She decides for herself.', id: 'A' },
            { text: 'B. Father/husband decides.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 18: Lesson — Women in a Patriarchal Society',
        page: 'Page 222',
        content: [
            { label: 'Guardianship', text: 'Women were legally under the authority of men. They were considered "weaker" and less rational.' },
            { label: 'Virtue', text: 'A woman\'s "virginity" was considered her greatest value. Marriage for love was seen as "vulgar"; marriages were usually strategic plans devised by fathers.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 5: Gender and Rights',
        title: 'Slide 19: Choice #10 — Unmarried Women',
        question: 'If a woman does not want to marry, what should happen to her?',
        options: [
            { text: 'A. She should join a Convent (become a nun).', id: 'A' },
            { text: 'B. She should be an "outcast" and live in poverty.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 20: Lesson — Widows and Outcasts',
        page: 'Page 223',
        content: [
            { label: 'Options', text: 'There were only two "honourable" options: marriage or the convent.' },
            { label: 'Outcasts', text: 'Women who didn\'t marry or enter a convent often became outcasts, rejected by their families, and forced to depend on charity or prostitution.' }
        ]
    },
    // Part 6
    {
        type: 'choice',
        part: 'Part 6: Knowledge and Reform',
        title: 'Slide 21: Choice #11 — Banning Books',
        question: 'If a book contains ideas that criticize the King, should it be banned to keep the peace, or published so people can think for themselves?',
        options: [
            { text: 'A. Banned to keep peace.', id: 'A' },
            { text: 'B. Published so people can think.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 22: Lesson — The Encyclopedia',
        page: 'Page 224',
        content: [
            { label: 'The Project', text: 'Produced by Diderot and D’Alembert. It was a compilation of all human knowledge.' },
            { label: 'The Goal', text: 'To promote the values of the Enlightenment and criticize the social stratification and absolutism of the Ancien Régime. It was banned in France because of its criticisms.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 6: Knowledge and Reform',
        title: 'Slide 23: Choice #12 — The Social Contract',
        question: 'If a leader breaks the law, do the people have the right to remove them, or must they obey no matter what?',
        options: [
            { text: 'A. People have the right to remove them.', id: 'A' },
            { text: 'B. People must obey no matter what.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 24: Lesson — Jean-Jacques Rousseau',
        page: 'Page 224',
        content: [
            { label: 'Popular Sovereignty', text: 'The idea that the ultimate power in a state belongs to the people, not the King.' },
            { label: 'The Social Contract', text: 'The idea that power rests on an agreement between the people and their rulers. If the ruler fails, the contract is broken.' }
        ]
    },
    // Part 7
    {
        type: 'choice',
        part: 'Part 7: The Transition',
        title: 'Slide 25: Choice #13 — The Despot\'s Offer',
        question: 'Would you accept a King who builds hospitals and schools for you, but refuses to give you the right to vote?',
        options: [
            { text: 'A. Accept the hospitals/schools.', id: 'A' },
            { text: 'B. Reject it, demand the right to vote.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 26: Lesson — Enlightened Despotism',
        page: 'Page 225',
        content: [
            { label: 'The Motto', text: '"Everything for the people, nothing by the people."' },
            { label: 'The System', text: 'Absolute monarchs (like Carlos III of Spain) introduced reformist policies to improve the lives of their subjects, but they did not give up any of their absolute power.' }
        ]
    },
    {
        type: 'choice',
        part: 'Part 7: The Transition',
        title: 'Slide 27: Choice #14 — Reform vs. Revolution',
        question: 'To fix a country, do you prefer Slow Reforms (changing small things) or a Total Revolution (starting from zero)?',
        options: [
            { text: 'A. Slow Reforms.', id: 'A' },
            { text: 'B. Total Revolution.', id: 'B' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 28: Lesson — The End of the Ancien Régime',
        page: 'Page 214',
        content: [
            { label: 'The Conflict', text: 'Enlightenment ideas undermined absolute monarchies. While some monarchs adopted "despotism," the underlying tension led to a new stage of history: The Bourgeois Revolutions (starting in 1789).' }
        ]
    },
    // Part 8
    {
        type: 'choice',
        part: 'Part 8: Conclusion',
        title: 'Slide 29: Choice #15 — The Final Verdict',
        question: 'Which concept from today is the most important for our world in 2026?',
        options: [
            { text: 'A. Separation of Powers.', id: 'A' },
            { text: 'B. Human Rights.', id: 'B' },
            { text: 'C. Social Mobility.', id: 'C' }
        ],
        footer: '(Quick vote)'
    },
    {
        type: 'lesson',
        title: 'Slide 30: Lesson — The Legacy of the Enlightenment',
        page: 'Summary',
        content: [
            { label: 'Reason', text: 'Using logic to understand the world.' },
            { label: 'Sovereignty', text: 'The people are the source of power.' },
            { label: 'Individual Rights', text: 'Every person is born with freedom and rights.' },
            { label: 'Impact', text: 'These are the "Contemporary" concepts we still use today!' }
        ]
    }
];

let currentSlideIndex = 0;
const container = document.getElementById('presentation-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const counter = document.getElementById('slide-counter');

function renderSlides() {
    presentationData.forEach((slideData, index) => {
        const slideEl = document.createElement('div');
        slideEl.className = 'slide' + (index === 0 ? ' active title-slide' : '');
        slideEl.dataset.index = index;

        if (slideData.type === 'title') {
            slideEl.innerHTML = `
                <h1>${slideData.title}</h1>
                <button class="start-btn" onclick="nextSlide()">Start Presentation</button>
            `;
        } else if (slideData.type === 'choice') {
            const optionsHtml = slideData.options.map(opt => `
                <button class="option-btn" onclick="selectOption(this)">
                    ${opt.text}
                </button>
            `).join('');

            slideEl.innerHTML = `
                <div class="slide-header">
                    <div class="part-title">${slideData.part}</div>
                    <div class="slide-title">${slideData.title}</div>
                </div>
                <div class="question-container">
                    <div class="question-text">${slideData.question}</div>
                    <div class="options-container">
                        ${optionsHtml}
                    </div>
                </div>
                <div class="question-footer">${slideData.footer}</div>
            `;
        } else if (slideData.type === 'lesson') {
            // Find the corresponding part from the previous slide if available
            const prevSlide = presentationData[index - 1];
            const partHtml = prevSlide && prevSlide.part ? `<div class="part-title">${prevSlide.part}</div>` : '';

            const contentHtml = slideData.content.map(item => `
                <div class="lesson-item">
                    <div class="lesson-label">${item.label}</div>
                    <div class="lesson-text">${item.text}</div>
                </div>
            `).join('');

            slideEl.innerHTML = `
                <div class="slide-header">
                    ${partHtml}
                    <div class="title-row">
                        <div class="slide-title">${slideData.title}</div>
                        <div class="page-ref">${slideData.page}</div>
                    </div>
                </div>
                <div class="lesson-content">
                    ${contentHtml}
                </div>
            `;
        }

        container.appendChild(slideEl);
    });
}

function selectOption(btn) {
    const parent = btn.closest('.options-container');
    const buttons = parent.querySelectorAll('.option-btn');
    buttons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function updateNavigation() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((s, idx) => {
        if (idx === currentSlideIndex) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });

    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === slides.length - 1;
    counter.innerText = `${currentSlideIndex + 1} / ${slides.length}`;
}

function nextSlide() {
    if (currentSlideIndex < presentationData.length - 1) {
        currentSlideIndex++;
        updateNavigation();
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateNavigation();
    }
}

// Event Listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

// Initialize
renderSlides();
updateNavigation();
