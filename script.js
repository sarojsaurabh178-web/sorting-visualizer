// Function to create the entrance animation with leaves
function createEntranceAnimation() {
    const entranceAnimation = document.getElementById('entranceAnimation');
    const body = document.body;

    // Create leaves - increase count for more dramatic effect
    const leafCount = 80; // Increased from 50 to 80

    for (let i = 0; i < leafCount; i++) {
        createLeaf(entranceAnimation, i);
    }

    // Add a subtle rotation to the title for additional effect
    const entranceTitle = document.querySelector('.entrance-title');
    if (entranceTitle) {
        entranceTitle.style.animation = 'reveal 1.2s ease forwards 1s, titleRotate 8s ease-in-out infinite';
    }

    // Fade out entrance animation after a longer delay
    setTimeout(() => {
        entranceAnimation.classList.add('fade-out');

        // Show content with staggered animation
        setTimeout(() => {
            body.classList.remove('entrance-active');
            body.classList.add('content-visible');

            // Remove entrance animation from DOM after it's faded out
            setTimeout(() => {
                if (entranceAnimation.parentNode) {
                    entranceAnimation.parentNode.removeChild(entranceAnimation);
                }
            }, 1000);
        }, 500);
    }, 5000); // Increased from 3500 to 5000 for longer animation
}

// Function to create a single leaf element
function createLeaf(container, index) {
    const leaf = document.createElement('div');

    // Randomize leaf properties
    const size = Math.random() < 0.3 ? 'small' : (Math.random() < 0.7 ? 'medium' : 'large');
    const variant = Math.floor(Math.random() * 4); // 0 = default, 1-3 = variants

    // Add classes
    leaf.className = `leaf leaf-${size}`;
    if (variant > 0) {
        leaf.classList.add(`leaf-variant-${variant}`);
    }

    // Create more varied starting positions (from all sides, not just top)
    let startX, startY;

    // Determine which edge the leaf comes from
    const edge = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left

    switch (edge) {
        case 0: // top
            startX = `${Math.random() * 100}vw`;
            startY = `${-20 - Math.random() * 30}vh`;
            break;
        case 1: // right
            startX = `${100 + Math.random() * 30}vw`;
            startY = `${Math.random() * 100}vh`;
            break;
        case 2: // bottom (fewer leaves from bottom)
            if (Math.random() < 0.7) { // 70% chance to use top instead
                startX = `${Math.random() * 100}vw`;
                startY = `${-20 - Math.random() * 30}vh`;
            } else {
                startX = `${Math.random() * 100}vw`;
                startY = `${100 + Math.random() * 30}vh`;
            }
            break;
        case 3: // left
            startX = `${-20 - Math.random() * 30}vw`;
            startY = `${Math.random() * 100}vh`;
            break;
    }

    // Set random end position (mostly towards bottom)
    let endX, endY;

    // 80% chance to end at bottom of screen
    if (Math.random() < 0.8) {
        endX = `${Math.random() * 100}vw`;
        endY = `${100 + Math.random() * 30}vh`;
    } else {
        // 20% chance to go to sides
        if (Math.random() < 0.5) {
            endX = `${-20 - Math.random() * 30}vw`;
        } else {
            endX = `${100 + Math.random() * 30}vw`;
        }
        endY = `${30 + Math.random() * 70}vh`;
    }

    // Set random initial and final rotation
    const initialRotation = `${Math.random() * 360}deg`;
    const rotation = `${Math.random() * 720 - 360 + parseInt(initialRotation)}deg`;

    // Set random scale with more variation
    const scale = 0.4 + Math.random() * 1.2;

    // Set CSS variables for animation
    leaf.style.setProperty('--start-x', startX);
    leaf.style.setProperty('--start-y', startY);
    leaf.style.setProperty('--end-x', endX);
    leaf.style.setProperty('--end-y', endY);
    leaf.style.setProperty('--initial-rotation', initialRotation);
    leaf.style.setProperty('--rotation', rotation);
    leaf.style.setProperty('--scale', scale);

    // Set initial position
    leaf.style.left = startX;
    leaf.style.top = startY;

    // Set animation with staggered delay and varied duration
    const delay = Math.random() * 3;
    const duration = 3 + Math.random() * 4;
    leaf.style.animation = `leaf-fall ${duration}s ease-in-out ${delay}s forwards`;

    // Add to container
    container.appendChild(leaf);
}

class SortingVisualizer {
    constructor() {
        this.array = [];
        this.arrayContainer = document.getElementById('arrayContainer');
        this.arraySize = document.getElementById('sizeRange');
        this.sizeInput = document.getElementById('sizeInput');
        this.applySizeBtn = document.getElementById('applySizeBtn');
        this.speed = document.getElementById('speedRange');
        this.algorithmSelect = document.getElementById('algorithmSelect');
        this.newArrayBtn = document.getElementById('newArray');
        this.startSortBtn = document.getElementById('startSort');
        this.elementInput = document.getElementById('elementInput');
        this.insertElementBtn = document.getElementById('insertElement');
        this.clearArrayBtn = document.getElementById('clearArray');
        this.showNumbersCheckbox = document.getElementById('showNumbers');
        this.isSorting = false;
        this.pauseSort = document.getElementById('pauseSort');
        this.stepForward = document.getElementById('stepForward');
        this.stepBackward = document.getElementById('stepBackward');
        this.speedValue = document.getElementById('speedValue');
        this.isPaused = false;
        this.sortingSteps = [];
        this.currentStepIndex = -1;
        this.bestCase = document.getElementById('bestCase');
        this.avgCase = document.getElementById('avgCase');
        this.worstCase = document.getElementById('worstCase');
        this.spaceComplexity = document.getElementById('spaceComplexity');
        this.currentSize = document.getElementById('currentSize');
        this.comparisonsElement = document.getElementById('comparisons');
        this.swapsElement = document.getElementById('swaps');
        this.timeElapsed = document.getElementById('timeElapsed');
        this.historyTableBody = document.getElementById('historyTableBody');
        this.clearHistoryBtn = document.getElementById('clearHistory');
        this.historyFilter = document.getElementById('historyFilter');
        this.bubbleBackground = document.getElementById('bubbleBackground');
        this.bubbleAnimationActive = false;
        this.bubbleAnimationInterval = null;
        this.cardAnimationActive = false;
        this.cardAnimationInterval = null;
        this.quickBackground = document.getElementById('quickBackground');
        this.quickAnimationActive = false;
        this.quickAnimationInterval = null;

        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = 0;
        this.complexityTimer = null;
        this.isFinished = false;

        this.sortingHistory = JSON.parse(localStorage.getItem('sortingHistory')) || [];

        this.initializeEventListeners();
        this.generateNewArray();
        this.updateComplexityInfo('bubble');
        this.displaySortingHistory();
    }

    initializeEventListeners() {
        this.newArrayBtn.addEventListener('click', () => this.generateNewArray());
        this.arraySize.addEventListener('input', () => {
            this.sizeInput.value = this.arraySize.value;
            this.generateNewArray();
        });

        this.sizeInput.addEventListener('input', () => {
            let value = parseInt(this.sizeInput.value);
            if (value < 5) value = 5;
            if (value > 100) value = 100;
            this.sizeInput.value = value;
        });

        this.applySizeBtn.addEventListener('click', () => {
            let value = parseInt(this.sizeInput.value);
            if (isNaN(value) || value < 5) value = 5;
            if (value > 100) value = 100;
            this.sizeInput.value = value;
            this.arraySize.value = value;
            this.generateNewArray();
        });

        // Add enter key support for size input
        this.sizeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.applySizeBtn.click();
            }
        });

        this.startSortBtn.addEventListener('click', () => this.startSorting());
        this.insertElementBtn.addEventListener('click', () => this.insertElement());
        this.clearArrayBtn.addEventListener('click', () => this.clearArray());
        this.showNumbersCheckbox.addEventListener('change', () => this.toggleNumbers());
        this.pauseSort.addEventListener('click', () => this.togglePause());
        this.stepForward.addEventListener('click', () => this.moveStep(1));
        this.stepBackward.addEventListener('click', () => this.moveStep(-1));
        this.speed.addEventListener('input', () => {
            // Update speed display with descriptive text
            const speedValue = parseInt(this.speed.value);
            let speedText;

            if (speedValue <= 20) {
                speedText = "Very Slow";
            } else if (speedValue <= 40) {
                speedText = "Slow";
            } else if (speedValue <= 60) {
                speedText = "Medium";
            } else if (speedValue <= 80) {
                speedText = "Fast";
            } else {
                speedText = "Very Fast";
            }

            this.speedValue.textContent = `${speedText} (${speedValue}%)`;
        });

        // Initialize speed text on page load
        const initialSpeedValue = parseInt(this.speed.value);
        let initialSpeedText;

        if (initialSpeedValue <= 20) {
            initialSpeedText = "Very Slow";
        } else if (initialSpeedValue <= 40) {
            initialSpeedText = "Slow";
        } else if (initialSpeedValue <= 60) {
            initialSpeedText = "Medium";
        } else if (initialSpeedValue <= 80) {
            initialSpeedText = "Fast";
        } else {
            initialSpeedText = "Very Fast";
        }

        this.speedValue.textContent = `${initialSpeedText} (${initialSpeedValue}%)`;

        // Add enter key support for element input
        this.elementInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.insertElement();
            }
        });

        this.algorithmSelect.addEventListener('change', () => {
            this.updateComplexityInfo(this.algorithmSelect.value);
        });

        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        this.historyFilter.addEventListener('change', () => this.displaySortingHistory());
    }

    createBar(value, width) {
        const bar = document.createElement('div');
        bar.className = 'array-bar';
        bar.style.height = `${value}%`;
        bar.style.width = width;

        if (this.showNumbersCheckbox.checked) {
            const barValue = document.createElement('span');
            barValue.className = 'bar-value';
            barValue.textContent = value;
            bar.appendChild(barValue);
        }

        return bar;
    }

    toggleNumbers() {
        const bars = this.getBars();
        const showNumbers = this.showNumbersCheckbox.checked;

        for (let i = 0; i < bars.length; i++) {
            const bar = bars[i];
            if (showNumbers) {
                const barValue = document.createElement('span');
                barValue.className = 'bar-value';
                barValue.textContent = this.array[i];
                bar.appendChild(barValue);
            } else {
                const barValue = bar.querySelector('.bar-value');
                if (barValue) {
                    barValue.remove();
                }
            }
        }
    }

    clearArray() {
        if (this.isSorting) return;
        this.array = [];
        this.arrayContainer.innerHTML = '';
    }

    insertElement() {
        if (this.isSorting) return;

        const value = parseInt(this.elementInput.value);
        if (isNaN(value) || value < 1 || value > 100) {
            alert('Please enter a number between 1 and 100');
            return;
        }

        this.array.push(value);
        const width = `${100 / Math.max(this.array.length, this.arraySize.value)}%`;

        // Update width of all existing bars
        const bars = this.getBars();
        for (const bar of bars) {
            bar.style.width = width;
        }

        // Add new bar
        const bar = this.createBar(value, width);
        this.arrayContainer.appendChild(bar);

        // Clear input
        this.elementInput.value = '';
        this.elementInput.focus();
    }

    generateNewArray() {
        if (this.isSorting) return;
        this.array = [];
        this.arrayContainer.innerHTML = '';
        const size = this.arraySize.value;
        const width = `${100 / size}%`;

        for (let i = 0; i < size; i++) {
            const value = Math.floor(Math.random() * 100) + 1;
            this.array.push(value);
            const bar = this.createBar(value, width);
            this.arrayContainer.appendChild(bar);
        }
    }

    async startSorting() {
        if (this.isSorting) return;
        this.resetMetrics();
        this.isSorting = true;
        this.isFinished = false;
        this.startSortBtn.disabled = true;
        this.newArrayBtn.disabled = true;
        this.pauseSort.disabled = false;
        this.sortingSteps = [];
        this.currentStepIndex = -1;

        const algorithm = this.algorithmSelect.value;
        const startTime = Date.now();

        try {
            // Start bubble animation if bubble sort is selected
            if (algorithm === 'bubble') {
                this.startBubbleAnimation();
            }

            // Start card animation if insertion sort is selected
            if (algorithm === 'insertion') {
                this.startCardAnimation();
            }

            // Start selection animation if selection sort is selected
            if (algorithm === 'selection') {
                this.startSelectionAnimation();
            }

            // Start quick animation if quick sort is selected
            if (algorithm === 'quick') {
                this.startQuickAnimation();
            }

            switch (algorithm) {
                case 'bubble':
                    await this.bubbleSort();
                    break;
                case 'insertion':
                    await this.insertionSort();
                    break;
                case 'selection':
                    await this.selectionSort();
                    break;
                case 'quick':
                    await this.quickSort(0, this.array.length - 1);
                    break;
                case 'merge':
                    await this.mergeSort(0, this.array.length - 1);
                    break;
            }
        } finally {
            this.isFinished = true;
            const endTime = Date.now();
            const totalTime = (endTime - startTime) / 1000;

            // Stop bubble animation if it's active
            this.stopBubbleAnimation();

            // Stop card animation if it's active
            this.stopCardAnimation();

            // Stop selection animation if it's active
            this.stopSelectionAnimation();

            // Stop quick animation if it's active
            this.stopQuickAnimation();

            if (this.complexityTimer) {
                clearInterval(this.complexityTimer);
            }

            this.addToHistory(
                algorithm,
                this.array.length,
                this.comparisons,
                this.swaps,
                totalTime
            );

            this.isSorting = false;
            this.startSortBtn.disabled = false;
            this.newArrayBtn.disabled = false;
            this.pauseSort.disabled = true;
            this.stepForward.disabled = true;
            this.stepBackward.disabled = true;
            this.isPaused = false;
            this.pauseSort.textContent = 'Pause';
            this.pauseSort.classList.remove('resume');
        }
    }

    async sleep() {
        if (this.isPaused) {
            return new Promise(resolve => {
                const checkPause = () => {
                    if (!this.isPaused) {
                        resolve();
                    } else {
                        setTimeout(checkPause, 100);
                    }
                };
                checkPause();
            });
        }
        // Modify the speed calculation to allow for much slower speeds
        // Original: const ms = Math.max(10, 1010 - this.speed.value * 10);
        // New calculation with lower minimum speed (up to 3000ms for slowest setting)
        const ms = Math.max(10, 3010 - this.speed.value * 30);
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    getBars() {
        return document.getElementsByClassName('array-bar');
    }

    async swap(i, j) {
        if (this.isFinished) return;

        const bars = this.getBars();
        const temp = this.array[i];
        this.array[i] = this.array[j];
        this.array[j] = temp;

        // For bubble sort, add bubble animation
        const isBubbleSort = this.algorithmSelect.value === 'bubble';

        if (isBubbleSort) {
            // Create temporary bubble effect
            const bubbleEffect = document.createElement('div');
            bubbleEffect.className = 'swap-bubble-effect';
            bubbleEffect.style.position = 'absolute';
            bubbleEffect.style.borderRadius = '50%';
            bubbleEffect.style.backgroundColor = 'rgba(0, 255, 136, 0.3)';
            bubbleEffect.style.boxShadow = '0 0 10px rgba(0, 255, 136, 0.5)';
            bubbleEffect.style.width = '40px';
            bubbleEffect.style.height = '40px';
            bubbleEffect.style.left = `${bars[j].offsetLeft + bars[j].offsetWidth / 2}px`;
            bubbleEffect.style.top = `${bars[j].offsetTop + bars[j].offsetHeight / 2}px`;
            bubbleEffect.style.transform = 'translate(-50%, -50%)';
            bubbleEffect.style.animation = 'pop 0.5s ease forwards';
            bubbleEffect.style.zIndex = '10';
            this.arrayContainer.appendChild(bubbleEffect);

            // Remove after animation completes
            setTimeout(() => {
                if (bubbleEffect.parentNode) {
                    bubbleEffect.parentNode.removeChild(bubbleEffect);
                }
            }, 500);
        }

        // For insertion sort, add card animation
        const isInsertionSort = this.algorithmSelect.value === 'insertion';

        if (isInsertionSort) {
            // Create card swap effect
            const cardEffect = document.createElement('div');
            cardEffect.className = 'card-swap-effect';
            cardEffect.style.position = 'absolute';
            cardEffect.style.borderRadius = '5px';
            cardEffect.style.background = 'linear-gradient(135deg, #ff9933 0%, #ff3366 100%)';
            cardEffect.style.boxShadow = '0 0 15px rgba(255, 153, 51, 0.7)';
            cardEffect.style.width = '30px';
            cardEffect.style.height = '45px';
            cardEffect.style.left = `${bars[j].offsetLeft + bars[j].offsetWidth / 2}px`;
            cardEffect.style.top = `${bars[j].offsetTop + bars[j].offsetHeight / 2}px`;
            cardEffect.style.transform = 'translate(-50%, -50%) perspective(500px) rotateY(0deg)';
            cardEffect.style.animation = 'card-flip 0.5s ease forwards';
            cardEffect.style.zIndex = '10';
            this.arrayContainer.appendChild(cardEffect);

            // Remove after animation completes
            setTimeout(() => {
                if (cardEffect.parentNode) {
                    cardEffect.parentNode.removeChild(cardEffect);
                }
            }, 500);
        }

        bars[i].style.height = `${this.array[i]}%`;
        bars[j].style.height = `${this.array[j]}%`;

        if (this.showNumbersCheckbox.checked) {
            bars[i].querySelector('.bar-value').textContent = this.array[i];
            bars[j].querySelector('.bar-value').textContent = this.array[j];
        }

        this.swaps++;
        this.updateMetrics();
        this.recordStep();
        await this.sleep();
    }

    // Bubble Sort
    async bubbleSort() {
        this.recordStep();
        const n = this.array.length;
        const bars = this.getBars();
        // Guard: handle empty or single-element arrays to avoid UI errors
        if (!bars || bars.length === 0 || n <= 1) {
            return;
        }
        let swapped;

        // Convert bars to bubbles for bubble sort with improved visuals
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.add('bubble-element');
            bars[i].style.borderRadius = '50%';

            // Add randomness to each bubble's appearance
            const hueRotation = Math.floor(Math.random() * 40) - 20; // -20 to +20 degrees
            const saturation = 80 + Math.floor(Math.random() * 20); // 80% to 100%
            const brightness = 90 + Math.floor(Math.random() * 10); // 90% to 100%
            const opacity = 0.7 + Math.random() * 0.3; // 0.7 to 1.0

            // Create realistic bubble appearance with gradient, reflection and transparency
            // Add randomness to gradient positions and colors
            const gradientOffset1 = 25 + Math.floor(Math.random() * 10);
            const gradientOffset2 = 55 + Math.floor(Math.random() * 10);

            bars[i].style.background = `
                radial-gradient(
                    circle at ${30 + Math.random() * 10}% ${25 + Math.random() * 10}%, 
                    rgba(255, 255, 255, ${0.7 + Math.random() * 0.3}) ${Math.random() * 8}%, 
                    hsla(${200 + hueRotation}, ${saturation}%, ${brightness}%, ${opacity * 0.8}) ${gradientOffset1}%, 
                    hsla(${190 + hueRotation}, ${saturation - 10}%, ${brightness - 10}%, ${opacity * 0.6}) ${gradientOffset2}%, 
                    hsla(${180 + hueRotation}, ${saturation - 20}%, ${brightness - 20}%, ${opacity * 0.4}) 100%
                )
            `;
            bars[i].style.backdropFilter = 'blur(5px)';

            // Randomize border thickness and color
            const borderThickness = 1 + Math.floor(Math.random() * 2);
            bars[i].style.border = `${borderThickness}px solid rgba(255, 255, 255, ${0.4 + Math.random() * 0.3})`;

            // Randomize shadow intensity
            const shadowIntensity = 0.4 + Math.random() * 0.3;
            bars[i].style.boxShadow = `0 0 ${10 + Math.random() * 10}px rgba(0, 200, 255, ${shadowIntensity}), 
                                      inset 0 0 ${5 + Math.random() * 15}px rgba(255, 255, 255, ${shadowIntensity + 0.1})`;

            // Add reflection highlight with random position
            const highlight = document.createElement('div');
            highlight.className = 'bubble-highlight';
            highlight.style.position = 'absolute';
            highlight.style.top = `${10 + Math.random() * 10}%`;
            highlight.style.left = `${15 + Math.random() * 10}%`;
            highlight.style.width = `${25 + Math.random() * 10}%`;
            highlight.style.height = `${10 + Math.random() * 10}%`;
            highlight.style.background = `rgba(255, 255, 255, ${0.6 + Math.random() * 0.4})`;
            highlight.style.borderRadius = '50%';
            highlight.style.transform = `rotate(${30 + Math.random() * 20}deg)`;
            highlight.style.pointerEvents = 'none';
            bars[i].appendChild(highlight);

            // Add second smaller reflection highlight with random position
            const highlight2 = document.createElement('div');
            highlight2.className = 'bubble-highlight-small';
            highlight2.style.position = 'absolute';
            highlight2.style.top = `${35 + Math.random() * 10}%`;
            highlight2.style.left = `${10 + Math.random() * 10}%`;
            highlight2.style.width = `${10 + Math.random() * 10}%`;
            highlight2.style.height = `${5 + Math.random() * 5}%`;
            highlight2.style.background = `rgba(255, 255, 255, ${0.6 + Math.random() * 0.4})`;
            highlight2.style.borderRadius = '50%';
            highlight2.style.transform = `rotate(${30 + Math.random() * 20}deg)`;
            highlight2.style.pointerEvents = 'none';
            bars[i].appendChild(highlight2);

            // Add random bubble texture details (tiny dots)
            const dotsCount = Math.floor(Math.random() * 3) + 1;
            for (let d = 0; d < dotsCount; d++) {
                const dot = document.createElement('div');
                dot.className = 'bubble-texture-dot';
                dot.style.position = 'absolute';
                dot.style.top = `${20 + Math.random() * 60}%`;
                dot.style.left = `${20 + Math.random() * 60}%`;
                dot.style.width = `${2 + Math.random() * 4}%`;
                dot.style.height = `${2 + Math.random() * 4}%`;
                dot.style.background = `rgba(255, 255, 255, ${0.3 + Math.random() * 0.3})`;
                dot.style.borderRadius = '50%';
                dot.style.pointerEvents = 'none';
                bars[i].appendChild(dot);
            }

            // Add wobble animation with different timing for each bubble
            const wobbleDelay = Math.random() * 2;
            const wobbleDirection = Math.random() > 0.5 ? 1 : -1;
            const wobbleIntensity = Math.random() * 0.3 + 0.7;
            const floatDuration = Math.random() * 1.5 + 1.5;
            const wobbleDuration = Math.random() * 2 + 2;

            bars[i].style.animation = `
                float ${floatDuration}s ease-in-out infinite alternate,
                wobble ${wobbleDuration}s ease-in-out ${wobbleDelay}s infinite alternate
            `;

            // Custom wobble transformation with randomized parameters
            bars[i].style.setProperty('--wobble-direction', wobbleDirection);
            bars[i].style.setProperty('--wobble-intensity', wobbleIntensity);
            bars[i].style.setProperty('--distortion-factor-1', 45 + Math.random() * 10);
            bars[i].style.setProperty('--distortion-factor-2', 45 + Math.random() * 10);
            bars[i].style.setProperty('--distortion-factor-3', 45 + Math.random() * 10);
            bars[i].style.setProperty('--distortion-factor-4', 45 + Math.random() * 10);

            // Add data attribute to show original position
            bars[i].setAttribute('data-original-index', i);

            // Make bubbles position relative for internal elements
            bars[i].style.position = 'relative';
            bars[i].style.overflow = 'hidden';

            // Fix position alignment by adding a clear index label
            const indexLabel = document.createElement('div');
            indexLabel.className = 'bubble-index';
            indexLabel.textContent = i;
            indexLabel.style.position = 'absolute';
            indexLabel.style.bottom = '-20px';
            indexLabel.style.left = '50%';
            indexLabel.style.transform = 'translateX(-50%)';
            indexLabel.style.color = 'white';
            indexLabel.style.fontSize = '11px';
            indexLabel.style.fontWeight = 'bold';
            indexLabel.style.textShadow = '0 0 3px rgba(0,0,0,0.7)';
            indexLabel.style.background = `rgba(${Math.random() * 100}, ${150 + Math.random() * 100}, ${200 + Math.random() * 55}, 0.6)`;
            indexLabel.style.padding = '1px 4px';
            indexLabel.style.borderRadius = '3px';
            indexLabel.style.zIndex = '10';
            indexLabel.style.pointerEvents = 'none';
            bars[i].appendChild(indexLabel);
        }

        // Add CSS for wobble animation if not already present
        this.addBubbleAnimationStyles();

        // Add position indicators at the bottom
        this.createPositionIndicators(n);

        for (let i = 0; i < n - 1; i++) {
            swapped = false;

            // Add pass indicator
            this.createPassIndicator(i + 1);

            for (let j = 0; j < n - i - 1; j++) {
                // Highlight current pair being compared with enhanced visual
                bars[j].classList.add('comparing');
                bars[j + 1].classList.add('comparing');

                // Create comparison arrow between bubbles
                const arrow = this.createComparisonArrow(bars[j], bars[j + 1]);

                // Add bubble pop effect when comparing with enhanced animation
                bars[j].classList.add('bubble-pulse');
                bars[j + 1].classList.add('bubble-pulse');

                // Show comparison values
                this.showComparisonValues(bars[j], bars[j + 1], this.array[j], this.array[j + 1]);

                await this.sleep();

                bars[j].classList.remove('bubble-pulse');
                bars[j + 1].classList.remove('bubble-pulse');

                if (this.compare(this.array[j], this.array[j + 1])) {
                    // Enhanced bubble swap animation
                    bars[j].classList.add('bubble-swap');
                    bars[j + 1].classList.add('bubble-swap');

                    // Create swap indicator with direction
                    this.createSwapIndicator(bars[j], bars[j + 1]);

                    await this.swap(j, j + 1);
                    swapped = true;

                    bars[j].classList.remove('bubble-swap');
                    bars[j + 1].classList.remove('bubble-swap');
                } else {
                    // Show "no swap" indicator
                    this.createNoSwapIndicator(bars[j], bars[j + 1]);
                }

                // Remove comparison arrow
                if (arrow && arrow.parentNode) {
                    arrow.parentNode.removeChild(arrow);
                }

                // Remove comparison highlights
                bars[j].classList.remove('comparing');
                bars[j + 1].classList.remove('comparing');

                // Remove comparison values
                this.removeComparisonValues();
            }

            // Mark the largest element in this pass as sorted with enhanced effect
            bars[n - i - 1].classList.add('sorted');
            bars[n - i - 1].classList.add('bubble-sorted');

            // Add "largest found" label
            this.createSortedLabel(bars[n - i - 1], n - i - 1);

            // If no swapping occurred, array is sorted
            if (!swapped) {
                // Mark remaining elements as sorted with enhanced visual
                for (let k = 0; k <= n - i - 2; k++) {
                    bars[k].classList.add('sorted');
                    bars[k].classList.add('bubble-sorted');

                    // Add sequential sorting effect
                    setTimeout(() => {
                        this.createSortedLabel(bars[k], k);
                    }, k * 200);
                }
                break;
            }
        }

        // Mark the first element as sorted if not already
        if (!bars[0].classList.contains('sorted')) {
            bars[0].classList.add('sorted');
            bars[0].classList.add('bubble-sorted');
            this.createSortedLabel(bars[0], 0);
        }

        // Show "Sorting Complete" message
        this.createCompletionMessage();

        // Return bars to normal after sorting is complete
        setTimeout(() => {
            for (let i = 0; i < bars.length; i++) {
                bars[i].classList.remove('bubble-element');
                bars[i].style.borderRadius = '';
                bars[i].style.animation = '';
                bars[i].style.background = '';
                bars[i].style.backdropFilter = '';
                bars[i].style.border = '';
                bars[i].style.boxShadow = '';
            }

            // Remove position indicators and other elements
            const indicators = document.querySelectorAll('.position-indicator, .pass-indicator, .comparison-values, .sorted-label, .completion-message');
            indicators.forEach(indicator => {
                if (indicator.parentNode) {
                    indicator.parentNode.removeChild(indicator);
                }
            });
        }, 3000);
    }

    createPositionIndicators(count) {
        // Remove any existing position indicators
        const existingIndicators = document.querySelector('.position-indicators');
        if (existingIndicators) {
            existingIndicators.remove();
        }

        const container = document.createElement('div');
        container.className = 'position-indicators';

        // Calculate the width based on the number of elements
        const barWidth = 100 / count;

        for (let i = 0; i < count; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'position-indicator';
            indicator.textContent = i;

            // Position each indicator at the center of its corresponding bubble
            indicator.style.position = 'absolute';
            indicator.style.left = `${i * barWidth + barWidth / 2}%`;

            // Make every 5th position more prominent
            if (i % 5 === 0) {
                indicator.style.fontWeight = 'bold';
                indicator.style.background = 'rgba(0, 200, 255, 0.8)';
                indicator.style.transform = 'translateX(-50%) scale(1.2)';
            } else {
                indicator.style.opacity = count > 30 ? '0.5' : '0.8';
            }

            container.appendChild(indicator);
        }

        this.arrayContainer.appendChild(container);
    }

    createPassIndicator(passNumber) {
        const indicator = document.createElement('div');
        indicator.className = 'pass-indicator';
        indicator.textContent = `Pass ${passNumber}`;
        indicator.style.position = 'absolute';
        indicator.style.top = '-40px';
        indicator.style.left = '10px';
        indicator.style.background = 'rgba(255, 255, 255, 0.8)';
        indicator.style.color = '#333';
        indicator.style.padding = '5px 10px';
        indicator.style.borderRadius = '5px';
        indicator.style.fontWeight = 'bold';
        indicator.style.animation = 'fadeIn 0.5s';

        // Remove previous pass indicators
        const prevIndicators = document.querySelectorAll('.pass-indicator');
        prevIndicators.forEach(ind => {
            if (ind.parentNode) ind.parentNode.removeChild(ind);
        });

        this.arrayContainer.appendChild(indicator);
    }

    createComparisonArrow(bar1, bar2) {
        const arrow = document.createElement('div');
        arrow.className = 'comparison-arrow';

        // Position the arrow between the two bars
        const rect1 = bar1.getBoundingClientRect();
        const rect2 = bar2.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const left = (rect1.right + rect2.left) / 2 - containerRect.left;
        const top = Math.min(rect1.top, rect2.top) - containerRect.top;

        arrow.style.position = 'absolute';
        arrow.style.left = `${left}px`;
        arrow.style.top = `${top + rect1.height / 2}px`;
        arrow.style.width = '20px';
        arrow.style.height = '20px';
        arrow.style.backgroundImage = 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'><path fill=\'%23ffffff\' d=\'M8,5.14V19.14L19,12.14L8,5.14Z\'/></svg>")';
        arrow.style.backgroundSize = 'contain';
        arrow.style.backgroundRepeat = 'no-repeat';
        arrow.style.animation = 'pulse 0.8s infinite';
        arrow.style.zIndex = '5';

        this.arrayContainer.appendChild(arrow);
        return arrow;
    }

    showComparisonValues(bar1, bar2, value1, value2) {
        // Remove any existing comparison values
        this.removeComparisonValues();

        const container = document.createElement('div');
        container.className = 'comparison-values';
        container.style.position = 'absolute';
        container.style.top = '-70px';
        container.style.left = '50%';
        container.style.transform = 'translateX(-50%)';
        container.style.background = 'rgba(0, 0, 0, 0.7)';
        container.style.borderRadius = '8px';
        container.style.padding = '8px 15px';
        container.style.color = '#fff';
        container.style.fontWeight = 'bold';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.gap = '10px';
        container.style.zIndex = '10';

        const val1 = document.createElement('span');
        val1.textContent = value1;
        val1.style.color = '#66ccff';

        const compareSymbol = document.createElement('span');
        compareSymbol.textContent = value1 > value2 ? '>' : '≤';
        compareSymbol.style.fontSize = '20px';

        const val2 = document.createElement('span');
        val2.textContent = value2;
        val2.style.color = '#ff9966';

        const swapText = document.createElement('span');
        swapText.textContent = value1 > value2 ? '(Swap needed)' : '(No swap)';
        swapText.style.marginLeft = '10px';
        swapText.style.fontSize = '12px';
        swapText.style.opacity = '0.8';

        container.appendChild(val1);
        container.appendChild(compareSymbol);
        container.appendChild(val2);
        container.appendChild(swapText);

        this.arrayContainer.appendChild(container);
    }

    removeComparisonValues() {
        const values = document.querySelectorAll('.comparison-values');
        values.forEach(v => {
            if (v.parentNode) v.parentNode.removeChild(v);
        });
    }

    createSwapIndicator(bar1, bar2) {
        const indicator = document.createElement('div');
        indicator.className = 'swap-indicator';

        const rect1 = bar1.getBoundingClientRect();
        const rect2 = bar2.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const left = (rect1.left + rect2.right) / 2 - containerRect.left;
        const top = Math.min(rect1.top, rect2.top) - containerRect.top;

        indicator.style.position = 'absolute';
        indicator.style.left = `${left}px`;
        indicator.style.top = `${top - 20}px`;
        indicator.style.background = 'rgba(255, 100, 100, 0.8)';
        indicator.style.color = 'white';
        indicator.style.padding = '3px 8px';
        indicator.style.borderRadius = '4px';
        indicator.style.fontSize = '12px';
        indicator.style.fontWeight = 'bold';
        indicator.textContent = 'SWAP';
        indicator.style.animation = 'fadeInOut 1s';

        this.arrayContainer.appendChild(indicator);

        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }, 1000);
    }

    createNoSwapIndicator(bar1, bar2) {
        const indicator = document.createElement('div');
        indicator.className = 'no-swap-indicator';

        const rect1 = bar1.getBoundingClientRect();
        const rect2 = bar2.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const left = (rect1.left + rect2.right) / 2 - containerRect.left;
        const top = Math.min(rect1.top, rect2.top) - containerRect.top;

        indicator.style.position = 'absolute';
        indicator.style.left = `${left}px`;
        indicator.style.top = `${top - 20}px`;
        indicator.style.background = 'rgba(100, 200, 100, 0.8)';
        indicator.style.color = 'white';
        indicator.style.padding = '3px 8px';
        indicator.style.borderRadius = '4px';
        indicator.style.fontSize = '12px';
        indicator.style.fontWeight = 'bold';
        indicator.textContent = 'IN ORDER';
        indicator.style.animation = 'fadeInOut 1s';

        this.arrayContainer.appendChild(indicator);

        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }, 1000);
    }

    createSortedLabel(bar, index) {
        const label = document.createElement('div');
        label.className = 'sorted-label';

        const rect = bar.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        label.style.position = 'absolute';
        label.style.left = `${rect.left - containerRect.left + rect.width / 2}px`;
        label.style.bottom = `${containerRect.height - (rect.bottom - containerRect.top) - 10}px`;
        label.style.transform = 'translateX(-50%)';
        label.style.background = 'rgba(0, 255, 136, 0.8)';
        label.style.color = 'white';
        label.style.padding = '3px 8px';
        label.style.borderRadius = '4px';
        label.style.fontSize = '11px';
        label.style.fontWeight = 'bold';
        label.textContent = `Sorted at position ${index}`;
        label.style.animation = 'fadeIn 0.5s';
        label.style.zIndex = '5';

        this.arrayContainer.appendChild(label);

        setTimeout(() => {
            if (label.parentNode) {
                label.parentNode.removeChild(label);
            }
        }, 2000);
    }

    createCompletionMessage() {
        const message = document.createElement('div');
        message.className = 'completion-message';
        message.textContent = 'Bubble Sort Complete!';
        message.style.position = 'absolute';
        message.style.top = '50%';
        message.style.left = '50%';
        message.style.transform = 'translate(-50%, -50%)';
        message.style.background = 'rgba(0, 200, 100, 0.9)';
        message.style.color = 'white';
        message.style.padding = '15px 30px';
        message.style.borderRadius = '8px';
        message.style.fontSize = '24px';
        message.style.fontWeight = 'bold';
        message.style.zIndex = '100';
        message.style.boxShadow = '0 0 20px rgba(0, 200, 100, 0.5)';
        message.style.animation = 'scaleIn 0.5s';

        this.arrayContainer.appendChild(message);

        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 2500);
    }

    // Insertion Sort
    async insertionSort() {
        this.recordStep();
        const n = this.array.length;
        const bars = this.getBars();

        // Convert bars to card-like shapes for insertion sort with enhanced visuals
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.add('card-element');
            bars[i].style.borderRadius = '5px';

            // Add more realistic card appearance with varied colors
            const hue = 10 + (i % 3) * 15; // Vary the hue slightly for visual distinction
            bars[i].style.background = `linear-gradient(135deg, hsl(${hue}, 100%, 65%) 0%, hsl(${hue + 20}, 100%, 45%) 100%)`;
            bars[i].style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.3)';
            bars[i].style.border = '1px solid rgba(255, 255, 255, 0.2)';
            bars[i].style.transform = 'perspective(500px) rotateY(5deg)';

            // Add card index label
            const indexLabel = document.createElement('div');
            indexLabel.className = 'card-index';
            indexLabel.textContent = i;
            indexLabel.style.position = 'absolute';
            indexLabel.style.top = '-20px';
            indexLabel.style.left = '50%';
            indexLabel.style.transform = 'translateX(-50%)';
            indexLabel.style.color = 'white';
            indexLabel.style.fontSize = '11px';
            indexLabel.style.fontWeight = 'bold';
            indexLabel.style.textShadow = '0 0 3px rgba(0,0,0,0.7)';
            indexLabel.style.background = `rgba(255, 100, 100, 0.7)`;
            indexLabel.style.padding = '1px 4px';
            indexLabel.style.borderRadius = '3px';
            indexLabel.style.zIndex = '10';
            bars[i].appendChild(indexLabel);
        }

        // Start card background animation
        this.startCardAnimation();

        // Create visual separator between sorted and unsorted portions
        const separator = document.createElement('div');
        separator.className = 'insertion-separator';
        separator.style.position = 'absolute';
        separator.style.left = '0';
        separator.style.width = '2px';
        separator.style.height = '100%';
        separator.style.background = 'rgba(255, 255, 255, 0.7)';
        separator.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.7)';
        separator.style.zIndex = '5';
        separator.style.pointerEvents = 'none';
        this.arrayContainer.appendChild(separator);

        // Add "Sorted" and "Unsorted" labels
        const sortedLabel = document.createElement('div');
        sortedLabel.className = 'section-label sorted-section';
        sortedLabel.textContent = 'SORTED';
        sortedLabel.style.position = 'absolute';
        sortedLabel.style.top = '-30px';
        sortedLabel.style.left = '10px';
        sortedLabel.style.color = 'rgba(100, 255, 100, 0.8)';
        sortedLabel.style.fontWeight = 'bold';
        sortedLabel.style.fontSize = '14px';
        sortedLabel.style.textShadow = '0 0 5px rgba(100, 255, 100, 0.5)';
        this.arrayContainer.appendChild(sortedLabel);

        const unsortedLabel = document.createElement('div');
        unsortedLabel.className = 'section-label unsorted-section';
        unsortedLabel.textContent = 'UNSORTED';
        unsortedLabel.style.position = 'absolute';
        unsortedLabel.style.top = '-30px';
        unsortedLabel.style.right = '10px';
        unsortedLabel.style.color = 'rgba(255, 100, 100, 0.8)';
        unsortedLabel.style.fontWeight = 'bold';
        unsortedLabel.style.fontSize = '14px';
        unsortedLabel.style.textShadow = '0 0 5px rgba(255, 100, 100, 0.5)';
        this.arrayContainer.appendChild(unsortedLabel);

        for (let i = 1; i < n; i++) {
            const key = this.array[i];
            let j = i - 1;

            // Update separator position
            separator.style.left = `${(i / n) * 100}%`;

            // Highlight current card being inserted with enhanced visual
            bars[i].classList.add('comparing');
            bars[i].classList.add('card-highlight');
            bars[i].style.zIndex = '100';

            // Create "Current Card" indicator
            this.createCardIndicator(bars[i], 'Current Card');

            // Lift the card up to show it's being compared with dramatic effect
            bars[i].style.transform = 'perspective(500px) rotateY(15deg) translateY(-30px) scale(1.1)';
            bars[i].style.boxShadow = '0 15px 25px rgba(255, 100, 100, 0.6)';
            bars[i].style.border = '1px solid rgba(255, 255, 255, 0.5)';

            // Create visual card value display
            this.createCardValueDisplay(bars[i], this.array[i]);

            await this.sleep();

            while (j >= 0 && this.compare(this.array[j], key)) {
                // Highlight card being compared with
                bars[j].classList.add('comparing');
                bars[j].style.zIndex = '90';

                // Create comparison visualization between cards
                this.createCardComparisonEffect(bars[j], bars[i], this.array[j], key);

                // Lift up the comparison card with dramatic effect
                bars[j].style.transform = 'perspective(500px) rotateY(-15deg) translateY(-15px) scale(1.05)';
                bars[j].style.boxShadow = '0 10px 20px rgba(255, 153, 51, 0.5)';
                await this.sleep();

                this.array[j + 1] = this.array[j];
                bars[j + 1].style.height = `${this.array[j]}%`;

                // Add card sliding animation with enhanced effect
                bars[j + 1].classList.add('card-slide');
                bars[j + 1].style.background = bars[j].style.background;
                bars[j + 1].style.boxShadow = '0 8px 15px rgba(255, 153, 51, 0.6)';

                if (this.showNumbersCheckbox.checked) {
                    bars[j + 1].querySelector('.bar-value').textContent = this.array[j];
                }

                // Return card to normal position after comparison
                bars[j].style.transform = 'perspective(500px) rotateY(5deg)';
                bars[j].style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.3)';
                bars[j].classList.remove('comparing');

                // Wait for slide animation
                await this.sleep();
                bars[j + 1].classList.remove('card-slide');

                j--;
            }

            this.array[j + 1] = key;
            bars[j + 1].style.height = `${key}%`;

            // Add insertion animation with clear visual feedback
            bars[j + 1].classList.add('card-insert');
            bars[j + 1].style.transform = 'perspective(500px) rotateY(0deg) translateY(-20px) scale(1.1)';
            bars[j + 1].style.boxShadow = '0 15px 30px rgba(255, 153, 51, 0.7)';
            bars[j + 1].style.background = `linear-gradient(135deg, hsl(${10 + (i % 3) * 15}, 100%, 65%) 0%, hsl(${30 + (i % 3) * 15}, 100%, 45%) 100%)`;

            // Create "Inserted" indicator
            this.createCardIndicator(bars[j + 1], 'Inserted Here');

            await this.sleep();

            // Return to normal position with a slight delay
            setTimeout(() => {
                bars[j + 1].style.transform = 'perspective(500px) rotateY(5deg)';
                bars[j + 1].style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.3)';
                bars[j + 1].classList.remove('card-insert');
            }, 300);

            if (this.showNumbersCheckbox.checked) {
                bars[j + 1].querySelector('.bar-value').textContent = key;
            }

            // Return current card to normal position
            bars[i].style.transform = 'perspective(500px) rotateY(5deg)';
            bars[i].style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.3)';
            bars[i].classList.remove('comparing');
            bars[i].classList.remove('card-highlight');

            // Mark sorted portion with a clear visual distinction
            for (let k = 0; k <= i; k++) {
                bars[k].classList.add('sorted');
                bars[k].classList.add('card-sorted');

                // Gradient based on position in sorted array for visual distinction
                const sortedHue = 240 + (k / i) * 60; // Blue to purple gradient
                bars[k].style.background = `linear-gradient(135deg, hsl(${sortedHue}, 80%, 65%) 0%, hsl(${sortedHue + 20}, 80%, 45%) 100%)`;

                // Add a slight staggered effect to show the sorted portion
                setTimeout(() => {
                    bars[k].style.transform = 'perspective(500px) rotateY(5deg) translateY(-5px)';
                    setTimeout(() => {
                        bars[k].style.transform = 'perspective(500px) rotateY(5deg)';
                    }, 200);
                }, k * 50);
            }

            // Extra pause to see the result of each insertion
            await this.sleep();
        }

        // Show completion message
        const completionMsg = document.createElement('div');
        completionMsg.className = 'insertion-complete-message';
        completionMsg.textContent = 'Insertion Sort Complete!';
        completionMsg.style.position = 'absolute';
        completionMsg.style.top = '50%';
        completionMsg.style.left = '50%';
        completionMsg.style.transform = 'translate(-50%, -50%)';
        completionMsg.style.background = 'rgba(100, 100, 255, 0.8)';
        completionMsg.style.color = 'white';
        completionMsg.style.padding = '15px 30px';
        completionMsg.style.borderRadius = '10px';
        completionMsg.style.fontSize = '24px';
        completionMsg.style.fontWeight = 'bold';
        completionMsg.style.zIndex = '100';
        completionMsg.style.boxShadow = '0 0 20px rgba(100, 100, 255, 0.5)';
        this.arrayContainer.appendChild(completionMsg);

        // Stop card animation after sorting is complete
        setTimeout(() => {
            this.stopCardAnimation();

            // Remove separator and labels
            if (separator.parentNode) separator.parentNode.removeChild(separator);
            const labels = document.querySelectorAll('.section-label');
            labels.forEach(label => {
                if (label.parentNode) label.parentNode.removeChild(label);
            });

            // Remove completion message
            if (completionMsg.parentNode) completionMsg.parentNode.removeChild(completionMsg);

            // Return bars to normal after sorting is complete
            for (let i = 0; i < bars.length; i++) {
                bars[i].classList.remove('card-element');
                bars[i].style.borderRadius = '';
                bars[i].style.transform = '';
                bars[i].style.boxShadow = '';
                bars[i].style.background = '';
                bars[i].style.border = '';

                // Remove card index labels
                const indexLabel = bars[i].querySelector('.card-index');
                if (indexLabel) indexLabel.remove();
            }
        }, 2000);
    }

    createCardIndicator(bar, text) {
        const indicator = document.createElement('div');
        indicator.className = 'card-operation-indicator';
        indicator.textContent = text;
        indicator.style.position = 'absolute';
        indicator.style.top = '-45px';
        indicator.style.left = '50%';
        indicator.style.transform = 'translateX(-50%)';
        indicator.style.background = text.includes('Current') ?
            'rgba(255, 100, 100, 0.8)' : 'rgba(100, 255, 100, 0.8)';
        indicator.style.color = 'white';
        indicator.style.padding = '3px 8px';
        indicator.style.borderRadius = '4px';
        indicator.style.fontSize = '12px';
        indicator.style.fontWeight = 'bold';
        indicator.style.zIndex = '100';
        indicator.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.3)';
        indicator.style.animation = 'fadeInOut 1s forwards';

        this.arrayContainer.appendChild(indicator);

        setTimeout(() => {
            if (indicator.parentNode) indicator.parentNode.removeChild(indicator);
        }, 1500);
    }

    createCardValueDisplay(bar, value) {
        const valueDisplay = document.createElement('div');
        valueDisplay.className = 'card-value-display';
        valueDisplay.textContent = value;
        valueDisplay.style.position = 'absolute';
        valueDisplay.style.top = '-70px';
        valueDisplay.style.left = '50%';
        valueDisplay.style.transform = 'translateX(-50%)';
        valueDisplay.style.background = 'rgba(0, 0, 0, 0.7)';
        valueDisplay.style.color = '#ff9933';
        valueDisplay.style.padding = '5px 10px';
        valueDisplay.style.borderRadius = '5px';
        valueDisplay.style.fontSize = '16px';
        valueDisplay.style.fontWeight = 'bold';
        valueDisplay.style.zIndex = '100';
        valueDisplay.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.3)';

        this.arrayContainer.appendChild(valueDisplay);

        setTimeout(() => {
            if (valueDisplay.parentNode) valueDisplay.parentNode.removeChild(valueDisplay);
        }, 1500);
    }

    createCardComparisonEffect(bar1, bar2, value1, value2) {
        const comparisonEffect = document.createElement('div');
        comparisonEffect.className = 'card-comparison-effect';
        comparisonEffect.style.position = 'absolute';

        // Position between the two cards
        const rect1 = bar1.getBoundingClientRect();
        const rect2 = bar2.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        comparisonEffect.style.top = `${Math.min(rect1.top, rect2.top) - containerRect.top - 50}px`;
        comparisonEffect.style.left = `${(rect1.left + rect2.left) / 2 - containerRect.left}px`;
        comparisonEffect.style.transform = 'translateX(-50%)';
        comparisonEffect.style.background = 'rgba(0, 0, 0, 0.8)';
        comparisonEffect.style.padding = '8px 15px';
        comparisonEffect.style.borderRadius = '8px';
        comparisonEffect.style.zIndex = '100';
        comparisonEffect.style.display = 'flex';
        comparisonEffect.style.flexDirection = 'column';
        comparisonEffect.style.alignItems = 'center';
        comparisonEffect.style.boxShadow = '0 0 15px rgba(255, 153, 51, 0.5)';

        // Create comparison text
        const comparisonText = document.createElement('div');
        comparisonText.style.display = 'flex';
        comparisonText.style.alignItems = 'center';
        comparisonText.style.gap = '10px';
        comparisonText.style.marginBottom = '5px';

        const val1Span = document.createElement('span');
        val1Span.textContent = value1;
        val1Span.style.color = '#ff9933';
        val1Span.style.fontSize = '18px';
        val1Span.style.fontWeight = 'bold';

        const compareSymbol = document.createElement('span');
        compareSymbol.textContent = '>';
        compareSymbol.style.color = 'white';
        compareSymbol.style.fontSize = '20px';

        const val2Span = document.createElement('span');
        val2Span.textContent = value2;
        val2Span.style.color = '#ff3366';
        val2Span.style.fontSize = '18px';
        val2Span.style.fontWeight = 'bold';

        comparisonText.appendChild(val1Span);
        comparisonText.appendChild(compareSymbol);
        comparisonText.appendChild(val2Span);

        // Create result text
        const resultText = document.createElement('div');
        resultText.textContent = 'Shift card right';
        resultText.style.color = 'white';
        resultText.style.fontSize = '12px';

        comparisonEffect.appendChild(comparisonText);
        comparisonEffect.appendChild(resultText);

        this.arrayContainer.appendChild(comparisonEffect);

        setTimeout(() => {
            if (comparisonEffect.parentNode) comparisonEffect.parentNode.removeChild(comparisonEffect);
        }, 1500);
    }

    // Selection Sort
    async selectionSort() {
        this.recordStep();
        const n = this.array.length;
        const bars = this.getBars();

        // Convert bars to selection blocks
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.add('selection-element');
            bars[i].style.borderRadius = '6px';
            bars[i].style.background = 'linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%)';
            bars[i].style.boxShadow = '0 4px 15px rgba(79, 172, 254, 0.4)';
            bars[i].style.transform = 'skewX(-5deg)';
        }

        // Start selection background animation
        this.startSelectionAnimation();

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            bars[i].classList.add('comparing');
            bars[i].classList.add('current-min');

            // Create "current minimum" indicator
            this.createSelectionIndicator(bars[i], 'current');

            for (let j = i + 1; j < n; j++) {
                bars[j].classList.add('comparing');
                await this.sleep();

                if (this.array[j] < this.array[minIdx]) {
                    bars[minIdx].classList.remove('current-min');

                    // Remove previous "current minimum" indicator
                    const prevIndicator = document.querySelector('.selection-min-indicator');
                    if (prevIndicator) prevIndicator.remove();

                    minIdx = j;
                    bars[minIdx].classList.add('current-min');

                    // Create new "current minimum" indicator
                    this.createSelectionIndicator(bars[minIdx], 'new-min');
                }

                if (j !== minIdx) {
                    bars[j].classList.remove('comparing');
                }
            }

            if (minIdx !== i) {
                // Create swap animation
                this.createSelectionSwapAnimation(bars[i], bars[minIdx]);
                await this.swap(minIdx, i);
            }

            bars[minIdx].classList.remove('comparing');
            bars[minIdx].classList.remove('current-min');
            bars[i].classList.remove('comparing');
            bars[i].classList.add('sorted');

            // Create "placed" indicator
            this.createSelectionIndicator(bars[i], 'placed');

            // Add completion effect
            this.createSelectionCompletionEffect(bars[i], i);
        }
        bars[n - 1].classList.add('sorted');
        this.createSelectionCompletionEffect(bars[n - 1], n - 1);

        // Return bars to normal after sorting is complete
        setTimeout(() => {
            this.stopSelectionAnimation();
            for (let i = 0; i < bars.length; i++) {
                bars[i].classList.remove('selection-element');
                bars[i].style.borderRadius = '';
                bars[i].style.background = '';
                bars[i].style.boxShadow = '';
                bars[i].style.transform = '';
            }

            // Remove any remaining indicators
            const indicators = document.querySelectorAll('.selection-indicator, .selection-min-indicator, .selection-placed-indicator');
            indicators.forEach(indicator => indicator.remove());
        }, 2000);
    }

    startSelectionAnimation() {
        document.body.classList.add('selection-sort-active');
        const selectionBackground = document.getElementById('selectionBackground') || this.createSelectionBackground();
        selectionBackground.classList.add('active');

        // Clear any existing animation
        while (selectionBackground.firstChild) {
            selectionBackground.removeChild(selectionBackground.firstChild);
        }

        // Create floating icons
        const icons = ['🔍', '⚙️', '🔄', '📊', '🔢', '📋', '📱', '💻', '🖥️', '📈'];
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createFloatingIcon(selectionBackground, icons[Math.floor(Math.random() * icons.length)]);
            }, i * 300);
        }

        this.selectionAnimationInterval = setInterval(() => {
            this.createFloatingIcon(selectionBackground, icons[Math.floor(Math.random() * icons.length)]);
        }, 2000);
    }

    createSelectionBackground() {
        const selectionBackground = document.createElement('div');
        selectionBackground.id = 'selectionBackground';
        selectionBackground.className = 'selection-background';
        document.body.appendChild(selectionBackground);
        return selectionBackground;
    }

    createFloatingIcon(container, icon) {
        const iconElement = document.createElement('div');
        iconElement.className = 'floating-icon';
        iconElement.textContent = icon;

        // Random size
        const size = Math.random() * 30 + 20;
        iconElement.style.fontSize = `${size}px`;

        // Random position
        const left = Math.random() * 100;
        iconElement.style.left = `${left}%`;

        // Random rotation
        const rotation = Math.random() * 360;
        iconElement.style.transform = `rotate(${rotation}deg)`;

        // Random animation duration
        const duration = Math.random() * 15 + 10;
        iconElement.style.setProperty('--duration', `${duration}s`);

        container.appendChild(iconElement);

        // Remove icon after animation completes
        setTimeout(() => {
            if (iconElement.parentNode) {
                iconElement.parentNode.removeChild(iconElement);
            }
        }, duration * 1000);
    }

    stopSelectionAnimation() {
        document.body.classList.remove('selection-sort-active');
        const selectionBackground = document.getElementById('selectionBackground');
        if (selectionBackground) {
            selectionBackground.classList.remove('active');
        }

        if (this.selectionAnimationInterval) {
            clearInterval(this.selectionAnimationInterval);
            this.selectionAnimationInterval = null;
        }
    }

    createSelectionIndicator(bar, type) {
        // Create a visual indicator for selection sort
        const indicator = document.createElement('div');

        if (type === 'current') {
            indicator.className = 'selection-indicator';
            indicator.textContent = 'Scanning';
        } else if (type === 'new-min') {
            indicator.className = 'selection-min-indicator';
            indicator.textContent = 'Min Found';
        } else if (type === 'placed') {
            indicator.className = 'selection-placed-indicator';
            indicator.textContent = 'Placed';
        }

        // Position the indicator above the bar
        const rect = bar.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        indicator.style.left = `${rect.left - containerRect.left + (rect.width / 2)}px`;
        indicator.style.top = `${rect.top - containerRect.top - 40}px`;

        this.arrayContainer.appendChild(indicator);

        // Remove previous indicators of the same type
        if (type === 'current' || type === 'new-min') {
            const prevIndicators = document.querySelectorAll(`.${indicator.className}`);
            if (prevIndicators.length > 1) {
                for (let i = 0; i < prevIndicators.length - 1; i++) {
                    prevIndicators[i].remove();
                }
            }
        }

        // For placed indicators, remove after a delay
        if (type === 'placed') {
            setTimeout(() => {
                if (indicator.parentNode) {
                    indicator.parentNode.removeChild(indicator);
                }
            }, 2000);
        }
    }

    createSelectionSwapAnimation(bar1, bar2) {
        // Create a swap animation between the two bars
        const path = document.createElement('div');
        path.className = 'selection-swap-path';

        const rect1 = bar1.getBoundingClientRect();
        const rect2 = bar2.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        // Calculate the midpoint between the two bars
        const x1 = rect1.left - containerRect.left + (rect1.width / 2);
        const y1 = rect1.top - containerRect.top;
        const x2 = rect2.left - containerRect.left + (rect2.width / 2);
        const y2 = rect2.top - containerRect.top;

        // Create the path element
        path.style.left = `${Math.min(x1, x2)}px`;
        path.style.top = `${Math.min(y1, y2) - 20}px`;
        path.style.width = `${Math.abs(x2 - x1) + rect1.width}px`;
        path.style.height = `40px`;

        this.arrayContainer.appendChild(path);

        // Remove the path after animation completes
        setTimeout(() => {
            if (path.parentNode) {
                path.parentNode.removeChild(path);
            }
        }, 1000);
    }

    createSelectionCompletionEffect(bar, index) {
        // Create a completion effect for the sorted element
        const effect = document.createElement('div');
        effect.className = 'selection-completion-effect';

        const rect = bar.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        effect.style.left = `${rect.left - containerRect.left}px`;
        effect.style.bottom = `${containerRect.height - (rect.bottom - containerRect.top)}px`;
        effect.style.width = `${rect.width}px`;
        effect.style.height = `${rect.height}px`;

        this.arrayContainer.appendChild(effect);

        // Add delay based on index for staggered effect
        setTimeout(() => {
            effect.classList.add('active');
        }, index * 50);

        // Remove the effect after animation completes
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 1500);
    }

    // Enhanced Quick Sort
    async quickSort(low, high) {
        this.recordStep();

        // Create or update partition visualization
        this.createPartitionVisualization(low, high);

        if (low < high) {
            // Show "Partitioning" message
            this.showQuickSortMessage(`Partitioning [${low}...${high}]`, low, high);
            await this.sleep();

            const pi = await this.partition(low, high);

            // Show "Partition Complete" message
            this.showQuickSortMessage(`Pivot at index ${pi}`, pi, pi, 'partition-complete');
            await this.sleep();

            // Recursively sort elements before and after partition
            if (low < pi - 1) {
                this.showQuickSortMessage(`Processing left subarray [${low}...${pi - 1}]`, low, pi - 1);
                await this.sleep();
            }
            await this.quickSort(low, pi - 1);

            if (pi + 1 < high) {
                this.showQuickSortMessage(`Processing right subarray [${pi + 1}...${high}]`, pi + 1, high);
                await this.sleep();
            }
            await this.quickSort(pi + 1, high);
        }

        // Mark single element as sorted
        if (low === high) {
            const bars = this.getBars();
            bars[low].classList.add('sorted');

            // Create completion effect for this element
            this.createQuickCompletionEffect(bars[low]);
        }

        // Remove partition visualization when this segment is complete
        if (low === 0 && high === this.array.length - 1) {
            this.removePartitionLines();
            this.showQuickSortMessage("Quick Sort Complete!", 0, this.array.length - 1, 'partition-complete');
        }
    }

    async partition(low, high) {
        const pivot = this.array[high];
        const bars = this.getBars();

        // Mark pivot element
        bars[high].classList.add('comparing');
        bars[high].classList.add('pivot-element');

        // Show pivot indicator
        this.showPivotIndicator(bars[high], pivot);

        let i = low - 1;

        // Show initial partition state
        this.showPartitionState(i, low, high);
        await this.sleep();

        for (let j = low; j < high; j++) {
            bars[j].classList.add('comparing');

            // Show comparison message
            this.showComparisonMessage(bars[j], bars[high], this.array[j], pivot);

            await this.sleep();

            if (this.array[j] < pivot) {
                i++;

                // Highlight the swap
                if (i !== j) {
                    this.showSwapMessage(i, j);
                }

                await this.swap(i, j);

                // Update partition state
                this.showPartitionState(i, low, high);
            }

            bars[j].classList.remove('comparing');
        }

        // Final swap with pivot
        if (i + 1 !== high) {
            this.showSwapMessage(i + 1, high, true);
        }

        await this.swap(i + 1, high);

        // Remove pivot styling
        bars[high].classList.remove('comparing');
        bars[high].classList.remove('pivot-element');

        // Mark pivot position as sorted
        bars[i + 1].classList.add('sorted');

        // Update final partition state
        this.showPartitionState(i + 1, low, high, true);

        return i + 1;
    }

    createPartitionVisualization(low, high) {
        // Remove any existing partition lines
        this.removePartitionLines();

        const bars = this.getBars();

        // Convert bars to quick sort style
        for (let i = 0; i < bars.length; i++) {
            if (!bars[i].classList.contains('quick-element')) {
                bars[i].classList.add('quick-element');
            }
        }

        // Add subarray section indicators
        if (low < high) {
            const lowSection = document.createElement('div');
            lowSection.className = 'subarray-section left-section';
            lowSection.textContent = `Low: ${low}`;
            this.arrayContainer.appendChild(lowSection);

            const highSection = document.createElement('div');
            highSection.className = 'subarray-section right-section';
            highSection.textContent = `High: ${high}`;
            this.arrayContainer.appendChild(highSection);
        }
    }

    removePartitionLines() {
        const partitionLines = document.querySelectorAll('.partition-line');
        partitionLines.forEach(line => {
            if (line.parentNode) {
                line.parentNode.removeChild(line);
            }
        });

        const sectionIndicators = document.querySelectorAll('.subarray-section');
        sectionIndicators.forEach(indicator => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        });
    }

    showPartitionState(i, low, high, final = false) {
        // Remove previous indicators
        const prevIndicators = document.querySelectorAll('.partition-indicator');
        prevIndicators.forEach(indicator => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        });

        const bars = this.getBars();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        if (i >= low) {
            // Create partition indicator
            const indicator = document.createElement('div');
            indicator.className = 'partition-indicator';
            indicator.textContent = final ? 'Final Partition' : 'Current Partition';

            const rect = bars[i].getBoundingClientRect();
            indicator.style.left = `${rect.right - containerRect.left}px`;
            indicator.style.top = `${containerRect.bottom - containerRect.top - rect.height - 40}px`;

            this.arrayContainer.appendChild(indicator);

            // Create partition line
            const line = document.createElement('div');
            line.className = 'partition-line vertical';
            line.style.left = `${rect.right - containerRect.left}px`;
            line.style.top = '0';

            this.arrayContainer.appendChild(line);
        }
    }

    showPivotIndicator(pivotBar, pivotValue) {
        // Remove previous pivot indicators
        const prevIndicators = document.querySelectorAll('.pivot-indicator');
        prevIndicators.forEach(indicator => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        });

        const rect = pivotBar.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const indicator = document.createElement('div');
        indicator.className = 'pivot-indicator';
        indicator.textContent = `Pivot: ${pivotValue}`;
        indicator.style.left = `${rect.left + rect.width / 2 - containerRect.left}px`;
        indicator.style.top = `${rect.top - containerRect.top - 30}px`;

        this.arrayContainer.appendChild(indicator);
    }

    showQuickSortMessage(message, startIdx, endIdx, className = 'partition-indicator') {
        // Remove previous messages of the same class
        const prevMessages = document.querySelectorAll('.' + className);
        prevMessages.forEach(msg => {
            if (msg.parentNode) {
                msg.parentNode.removeChild(msg);
            }
        });

        const bars = this.getBars();

        if (startIdx < 0 || endIdx >= bars.length || startIdx > endIdx) return;

        const startRect = bars[startIdx].getBoundingClientRect();
        const endRect = bars[endIdx].getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const centerX = (startRect.left + endRect.right) / 2 - containerRect.left;

        const msgElement = document.createElement('div');
        msgElement.className = className;
        msgElement.textContent = message;
        msgElement.style.left = `${centerX}px`;
        msgElement.style.top = `${containerRect.top - containerRect.top + 20}px`;

        this.arrayContainer.appendChild(msgElement);

        // Remove after a delay if it's a completion message
        if (className === 'partition-complete') {
            setTimeout(() => {
                if (msgElement.parentNode) {
                    msgElement.parentNode.removeChild(msgElement);
                }
            }, 2000);
        }
    }

    showComparisonMessage(bar1, pivotBar, value, pivotValue) {
        // Remove previous comparison values
        this.removeComparisonValues();

        const container = document.createElement('div');
        container.className = 'comparison-values';
        container.style.position = 'absolute';
        container.style.top = '-70px';
        container.style.left = '50%';
        container.style.transform = 'translateX(-50%)';
        container.style.background = 'rgba(0, 0, 0, 0.7)';
        container.style.borderRadius = '8px';
        container.style.padding = '8px 15px';
        container.style.color = '#fff';
        container.style.fontWeight = 'bold';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.gap = '10px';
        container.style.zIndex = '10';

        const val1 = document.createElement('span');
        val1.textContent = value;
        val1.style.color = '#00d2ff';

        const compareSymbol = document.createElement('span');
        compareSymbol.textContent = value < pivotValue ? '<' : '≥';
        compareSymbol.style.fontSize = '20px';

        const val2 = document.createElement('span');
        val2.textContent = pivotValue;
        val2.style.color = '#FFD700';

        const resultText = document.createElement('span');
        resultText.textContent = value < pivotValue ? '(Move to left partition)' : '(Keep in right partition)';
        resultText.style.marginLeft = '10px';
        resultText.style.fontSize = '12px';
        resultText.style.opacity = '0.8';

        container.appendChild(val1);
        container.appendChild(compareSymbol);
        container.appendChild(val2);
        container.appendChild(resultText);

        this.arrayContainer.appendChild(container);
    }

    showSwapMessage(i, j, isPivot = false) {
        const bars = this.getBars();
        const rect1 = bars[i].getBoundingClientRect();
        const rect2 = bars[j].getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        const indicator = document.createElement('div');
        indicator.className = 'swap-indicator';

        const left = (rect1.left + rect2.right) / 2 - containerRect.left;
        const top = Math.min(rect1.top, rect2.top) - containerRect.top;

        indicator.style.position = 'absolute';
        indicator.style.left = `${left}px`;
        indicator.style.top = `${top - 20}px`;
        indicator.style.background = isPivot ? 'rgba(255, 215, 0, 0.8)' : 'rgba(255, 100, 100, 0.8)';
        indicator.style.color = 'white';
        indicator.style.padding = '3px 8px';
        indicator.style.borderRadius = '4px';
        indicator.style.fontSize = '12px';
        indicator.style.fontWeight = 'bold';
        indicator.textContent = isPivot ? 'PIVOT SWAP' : 'SWAP';
        indicator.style.animation = 'fadeInOut 1s';
        indicator.style.zIndex = '100';

        this.arrayContainer.appendChild(indicator);

        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }, 1000);
    }

    createQuickCompletionEffect(bar) {
        const effect = document.createElement('div');
        effect.className = 'quick-completion-effect';

        const rect = bar.getBoundingClientRect();
        const containerRect = this.arrayContainer.getBoundingClientRect();

        effect.style.left = `${rect.left - containerRect.left}px`;
        effect.style.bottom = `${containerRect.height - (rect.bottom - containerRect.top)}px`;
        effect.style.width = `${rect.width}px`;
        effect.style.height = `${rect.height}px`;

        this.arrayContainer.appendChild(effect);

        setTimeout(() => {
            effect.classList.add('active');
        }, 50);

        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 1000);
    }

    // Merge Sort
    async mergeSort(left, right) {
        this.recordStep(); // Record state before merge
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            await this.mergeSort(left, mid);
            await this.mergeSort(mid + 1, right);
            await this.merge(left, mid, right);
        }
    }

    async merge(left, mid, right) {
        const bars = this.getBars();
        const n1 = mid - left + 1;
        const n2 = right - mid;
        const L = new Array(n1);
        const R = new Array(n2);

        for (let i = 0; i < n1; i++) {
            L[i] = this.array[left + i];
        }
        for (let j = 0; j < n2; j++) {
            R[j] = this.array[mid + 1 + j];
        }

        let i = 0, j = 0, k = left;

        while (i < n1 && j < n2) {
            bars[k].classList.add('comparing');
            await this.sleep();

            if (L[i] <= R[j]) {
                this.array[k] = L[i];
                bars[k].style.height = `${L[i]}%`;
                i++;
            } else {
                this.array[k] = R[j];
                bars[k].style.height = `${R[j]}%`;
                j++;
            }
            bars[k].classList.remove('comparing');
            bars[k].classList.add('sorted');
            k++;
        }

        while (i < n1) {
            bars[k].classList.add('comparing');
            await this.sleep();
            this.array[k] = L[i];
            bars[k].style.height = `${L[i]}%`;
            bars[k].classList.remove('comparing');
            bars[k].classList.add('sorted');
            i++;
            k++;
        }

        while (j < n2) {
            bars[k].classList.add('comparing');
            await this.sleep();
            this.array[k] = R[j];
            bars[k].style.height = `${R[j]}%`;
            bars[k].classList.remove('comparing');
            bars[k].classList.add('sorted');
            j++;
            k++;
        }
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        this.pauseSort.textContent = this.isPaused ? 'Resume' : 'Pause';
        this.pauseSort.classList.toggle('resume', this.isPaused);
        this.stepForward.disabled = !this.isPaused;
        this.stepBackward.disabled = !this.isPaused;

        // Pause or resume bubble animation
        if (this.bubbleAnimationActive) {
            if (this.isPaused) {
                if (this.bubbleAnimationInterval) {
                    clearInterval(this.bubbleAnimationInterval);
                    this.bubbleAnimationInterval = null;
                }
            } else {
                this.bubbleAnimationInterval = setInterval(() => {
                    this.createBubble();
                }, 300);
            }
        }
    }

    createCardBackground() {
        const cardBackground = document.createElement('div');
        cardBackground.id = 'cardBackground';
        cardBackground.className = 'card-background';
        document.body.appendChild(cardBackground);
        return cardBackground;
    }

    createFloatingCard(container) {
        const card = document.createElement('div');
        card.className = 'floating-card';

        // Random size
        const size = Math.random() * 60 + 40;
        card.style.width = `${size}px`;
        card.style.height = `${size * 1.5}px`;

        // Random position
        const left = Math.random() * 100;
        card.style.left = `${left}%`;

        // Random rotation
        const rotation = Math.random() * 360;
        card.style.transform = `rotate(${rotation}deg)`;

        // Random animation duration
        const duration = Math.random() * 10 + 5;
        card.style.setProperty('--duration', `${duration}s`);

        container.appendChild(card);

        // Remove card after animation completes
        setTimeout(() => {
            if (card && card.parentNode) {
                card.parentNode.removeChild(card);
            }
        }, duration * 1000);
    }

    stopCardAnimation() {
        document.body.classList.remove('insertion-sort-active');
        const cardBackground = document.getElementById('cardBackground');
        if (cardBackground) {
            cardBackground.classList.remove('active');
        }

        if (this.cardAnimationInterval) {
            clearInterval(this.cardAnimationInterval);
            this.cardAnimationInterval = null;
        }
    }

    addBubbleAnimationStyles() {
        // Check if styles are already added
        if (document.getElementById('bubble-animation-styles')) return;

        const styleSheet = document.createElement('style');
        styleSheet.id = 'bubble-animation-styles';

        styleSheet.innerHTML = `
        @keyframes float {
            0% { transform: translateY(0); }
            100% { transform: translateY(-10px); }
        }
        
        @keyframes wobble {
            0% { 
                border-radius: 50%; 
                transform: scale(1) translateY(0);
            }
            25% {
                border-radius: calc(var(--distortion-factor-1) * 1%) calc(var(--distortion-factor-2) * 1%) calc(var(--distortion-factor-3) * 1%) calc(var(--distortion-factor-4) * 1%) / 
                              calc(var(--distortion-factor-2) * 1%) calc(var(--distortion-factor-3) * 1%) calc(var(--distortion-factor-4) * 1%) calc(var(--distortion-factor-1) * 1%);
                    transform: scale(1.02) translateY(-2px) rotate(calc(var(--wobble-direction) * 1deg));
            }
            50% {
                border-radius: calc(var(--distortion-factor-4) * 1%) calc(var(--distortion-factor-1) * 1%) calc(var(--distortion-factor-2) * 1%) calc(var(--distortion-factor-3) * 1%) / 
                              calc(var(--distortion-factor-3) * 1%) calc(var(--distortion-factor-4) * 1%) calc(var(--distortion-factor-1) * 1%) calc(var(--distortion-factor-2) * 1%);
                    transform: scale(0.98) translateY(2px);
            }
            75% {
                border-radius: calc(var(--distortion-factor-3) * 1%) calc(var(--distortion-factor-4) * 1%) calc(var(--distortion-factor-1) * 1%) calc(var(--distortion-factor-2) * 1%) / 
                              calc(var(--distortion-factor-4) * 1%) calc(var(--distortion-factor-1) * 1%) calc(var(--distortion-factor-2) * 1%) calc(var(--distortion-factor-3) * 1%);
                    transform: scale(1.02) translateY(-1px) rotate(calc(var(--wobble-direction) * -1deg));
            }
            100% {
                border-radius: 50%;
                transform: scale(1) translateY(0);
            }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(-10px); }
            20% { opacity: 1; transform: translateY(0); }
            80% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(10px); }
        }
        
        @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-10px) scale(0.9); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes scaleIn {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            70% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        
        @keyframes bubble-pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .bubble-pulse {
            animation: bubble-pop 0.5s ease-in-out !important;
        }
        
        .bubble-swap {
            animation: bubble-pop 0.5s ease-in-out !important;
            filter: hue-rotate(90deg);
        }
        
        .bubble-element.comparing {
                }
                100% {
                    border-radius: 50%;
                    transform: scale(1) translateY(0);
                }
            }
            
            @keyframes pulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.1); opacity: 0.8; }
                100% { transform: scale(1); opacity: 1; }
            }
            
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translateY(-10px); }
                20% { opacity: 1; transform: translateY(0); }
                80% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(10px); }
            }
            
            @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(-10px) scale(0.9); }
                100% { opacity: 1; transform: translateY(0) scale(1); }
            }
            
            @keyframes scaleIn {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                70% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
                100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
            
            @keyframes bubble-pop {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            .bubble-pulse {
                animation: bubble-pop 0.5s ease-in-out !important;
            }
            
            .bubble-swap {
                animation: bubble-pop 0.5s ease-in-out !important;
                filter: hue-rotate(90deg);
            }
            
            .bubble-element.comparing {
                z-index: 10;
                box-shadow: 0 0 20px rgba(255, 255, 100, 0.8), inset 0 0 15px rgba(255, 255, 100, 0.5) !important;
                filter: brightness(1.2);
            }
            
            .bubble-element.sorted {
                z-index: 5;
                box-shadow: 0 0 20px rgba(100, 255, 100, 0.8), inset 0 0 15px rgba(100, 255, 100, 0.5) !important;
                filter: brightness(1.1) hue-rotate(60deg);
            }
        `;

        document.head.appendChild(styleSheet);
    }

    createFloatingBlock(container) {
        const block = document.createElement('div');
        block.className = 'floating-block';

        // Random shape (rectangle or square)
        const isSquare = Math.random() > 0.5;
        const baseSize = Math.random() * 60 + 30;
        const width = isSquare ? baseSize : baseSize + Math.random() * 40;
        const height = isSquare ? baseSize : baseSize - Math.random() * 20;

        block.style.width = `${width}px`;
        block.style.height = `${height}px`;

        // Random position
        const left = Math.random() * 100;
        block.style.left = `${left}%`;

        // Random rotation
        const rotation = Math.random() * 360;
        block.style.setProperty('--rotation', `${rotation}deg`);

        // Random animation duration
        const duration = Math.random() * 10 + 8;
        block.style.setProperty('--duration', `${duration}s`);

        // Random appearance
        const colorScheme = Math.floor(Math.random() * 3);
        let gradient;

        switch (colorScheme) {
            case 0: // Blue scheme (for regular elements)
                gradient = `linear-gradient(${Math.random() * 360}deg, rgba(58, 123, 213, 0.7), rgba(0, 210, 255, 0.4))`;
                break;
            case 1: // Gold scheme (for pivot elements)
                gradient = `linear-gradient(${Math.random() * 360}deg, rgba(255, 215, 0, 0.7), rgba(255, 165, 0, 0.4))`;
                break;
            case 2: // Green scheme (for sorted elements)
                gradient = `linear-gradient(${Math.random() * 360}deg, rgba(17, 153, 142, 0.7), rgba(56, 239, 125, 0.4))`;
                break;
        }

        block.style.background = gradient;
        block.style.boxShadow = `0 0 ${10 + Math.random() * 10}px rgba(255, 255, 255, 0.2)`;
        block.style.border = `${1 + Math.floor(Math.random() * 2)}px solid rgba(255, 255, 255, 0.3)`;
        block.style.borderRadius = `${Math.random() * 5}px`;

        container.appendChild(block);

        // Remove block after animation completes
        setTimeout(() => {
            if (block.parentNode) {
                block.parentNode.removeChild(block);
            }
        }, duration * 1000);
    }

    startQuickAnimation() {
        if (this.quickAnimationActive) return;

        this.quickAnimationActive = true;
        document.body.classList.add('quick-sort-active');
        this.quickBackground.classList.add('active');

        // Clear any existing animation
        while (this.quickBackground.firstChild) {
            this.quickBackground.removeChild(this.quickBackground.firstChild);
        }

        // Create floating blocks
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createFloatingBlock(this.quickBackground);
            }, i * 200);
        }

        this.quickAnimationInterval = setInterval(() => {
            this.createFloatingBlock(this.quickBackground);
        }, 1500);
    }

    stopQuickAnimation() {
        if (!this.quickAnimationActive) return;

        this.quickAnimationActive = false;
        document.body.classList.remove('quick-sort-active');
        this.quickBackground.classList.remove('active');

        if (this.quickAnimationInterval) {
            clearInterval(this.quickAnimationInterval);
            this.quickAnimationInterval = null;
        }

        // Remove all remaining blocks
        const blocks = document.querySelectorAll('.floating-block');
        blocks.forEach(block => {
            if (block.parentNode) {
                block.parentNode.removeChild(block);
            }
        });
    }

    async moveStep(direction) {
        if (!this.isPaused) return;

        const newIndex = this.currentStepIndex + direction;
        if (newIndex >= 0 && newIndex < this.sortingSteps.length) {
            this.currentStepIndex = newIndex;
            await this.applyStep(this.sortingSteps[this.currentStepIndex]);
        }
    }

    recordStep() {
        const step = {
            array: [...this.array],
            bars: Array.from(this.getBars()).map(bar => ({
                height: bar.style.height,
                classes: [...bar.classList],
                style: {
                    borderRadius: bar.style.borderRadius,
                    animation: bar.style.animation
                }
            }))
        };
        this.sortingSteps.push(step);
        this.currentStepIndex = this.sortingSteps.length - 1;
    }

    async applyStep(step) {
        const bars = this.getBars();
        this.array = [...step.array];

        for (let i = 0; i < bars.length; i++) {
            bars[i].style.height = step.bars[i].height;
            bars[i].className = 'array-bar';
            step.bars[i].classes.forEach(cls => {
                if (cls !== 'array-bar') {
                    bars[i].classList.add(cls);
                }
            });

            // Apply saved styles
            if (step.bars[i].style) {
                if (step.bars[i].style.borderRadius) {
                    bars[i].style.borderRadius = step.bars[i].style.borderRadius;
                }
                if (step.bars[i].style.animation) {
                    bars[i].style.animation = step.bars[i].style.animation;
                }
            }

            if (this.showNumbersCheckbox.checked) {
                const barValue = bars[i].querySelector('.bar-value') || document.createElement('span');
                barValue.className = 'bar-value';
                barValue.textContent = this.array[i];
                if (!bars[i].contains(barValue)) {
                    bars[i].appendChild(barValue);
                }
            }
        }
    }

    updateComplexityInfo(algorithm) {
        const complexities = {
            bubble: {
                best: 'O(n)',
                average: 'O(n²)',
                worst: 'O(n²)',
                space: 'O(1)'
            },
            insertion: {
                best: 'O(n)',
                average: 'O(n²)',
                worst: 'O(n²)',
                space: 'O(1)'
            },
            selection: {
                best: 'O(n²)',
                average: 'O(n²)',
                worst: 'O(n²)',
                space: 'O(1)'
            },
            quick: {
                best: 'O(n log n)',
                average: 'O(n log n)',
                worst: 'O(n²)',
                space: 'O(log n)'
            },
            merge: {
                best: 'O(n log n)',
                average: 'O(n log n)',
                worst: 'O(n log n)',
                space: 'O(n)'
            }
        };

        const complexity = complexities[algorithm];
        this.bestCase.textContent = complexity.best;
        this.avgCase.textContent = complexity.average;
        this.worstCase.textContent = complexity.worst;
        this.spaceComplexity.textContent = complexity.space;
    }

    resetMetrics() {
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = Date.now();
        this.isFinished = false;
        this.updateMetrics();

        if (this.complexityTimer) {
            clearInterval(this.complexityTimer);
        }

        this.complexityTimer = setInterval(() => {
            if (!this.isPaused && !this.isFinished) {
                const elapsed = (Date.now() - this.startTime) / 1000;
                this.timeElapsed.textContent = elapsed.toFixed(2);
            }
        }, 10);
    }

    updateMetrics() {
        this.comparisonsElement.textContent = this.comparisons;
        this.swapsElement.textContent = this.swaps;
        this.currentSize.textContent = this.array.length;
    }

    compare(a, b) {
        if (this.isFinished) return a > b;
        this.comparisons++;
        this.updateMetrics();
        return a > b;
    }

    clearHistory() {
        this.sortingHistory = [];
        localStorage.setItem('sortingHistory', JSON.stringify(this.sortingHistory));
        this.displaySortingHistory();
    }

    displaySortingHistory() {
        this.historyTableBody.innerHTML = '';
        const filter = this.historyFilter.value;
        const filteredHistory = filter === 'all'
            ? this.sortingHistory
            : this.sortingHistory.filter(entry => entry.algorithm === filter);

        if (filteredHistory.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td colspan="6" class="no-history">No sorting history available</td>
            `;
            this.historyTableBody.appendChild(row);
            return;
        }

        filteredHistory.forEach(entry => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${this.capitalizeFirst(entry.algorithm)} Sort</td>
                <td>${entry.arraySize}</td>
                <td>${entry.comparisons}</td>
                <td>${entry.swaps}</td>
                <td>${entry.time}</td>
                <td>${entry.timestamp}</td>
            `;
            this.historyTableBody.appendChild(row);
        });
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    addToHistory(algorithm, arraySize, comparisons, swaps, time) {
        const entry = {
            algorithm,
            arraySize,
            comparisons,
            swaps,
            time: time.toFixed(2),
            timestamp: new Date().toLocaleString()
        };

        this.sortingHistory.unshift(entry); // Add to beginning of array
        if (this.sortingHistory.length > 50) { // Keep only last 50 entries
            this.sortingHistory.pop();
        }

        localStorage.setItem('sortingHistory', JSON.stringify(this.sortingHistory));
        this.displaySortingHistory();
    }

    startBubbleAnimation() {
        if (this.bubbleAnimationActive) return;

        this.bubbleAnimationActive = true;
        document.body.classList.add('bubble-sort-active');
        this.bubbleBackground.classList.add('active');

        this.bubbleAnimationInterval = setInterval(() => {
            this.createBubble();
        }, 300);
    }

    stopBubbleAnimation() {
        if (!this.bubbleAnimationActive) return;

        this.bubbleAnimationActive = false;
        document.body.classList.remove('bubble-sort-active');
        this.bubbleBackground.classList.remove('active');

        if (this.bubbleAnimationInterval) {
            clearInterval(this.bubbleAnimationInterval);
            this.bubbleAnimationInterval = null;
        }

        // Remove all remaining bubbles
        const bubbles = document.querySelectorAll('.bubble');
        bubbles.forEach(bubble => {
            bubble.remove();
        });
    }

    createBubble() {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        // Random size between 20px and 80px
        const size = Math.random() * 60 + 20;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;

        // Random position from left
        const left = Math.random() * 100;
        bubble.style.left = `${left}%`;

        // Add randomness to each bubble's appearance
        const hueRotation = Math.floor(Math.random() * 60) - 30; // -30 to +30 degrees
        const saturation = 70 + Math.floor(Math.random() * 30); // 70% to 100%
        const brightness = 80 + Math.floor(Math.random() * 20); // 80% to 100%
        const opacity = 0.6 + Math.random() * 0.4; // 0.6 to 1.0

        // Create realistic bubble appearance with gradient
        bubble.style.background = `
            radial-gradient(
                circle at ${30 + Math.random() * 10}% ${25 + Math.random() * 10}%, 
                rgba(255, 255, 255, ${0.7 + Math.random() * 0.3}) ${Math.random() * 8}%, 
                hsla(${200 + hueRotation}, ${saturation}%, ${brightness}%, ${opacity * 0.8}) ${25 + Math.random() * 10}%, 
                hsla(${190 + hueRotation}, ${saturation - 10}%, ${brightness - 10}%, ${opacity * 0.6}) ${55 + Math.random() * 10}%, 
                hsla(${180 + hueRotation}, ${saturation - 20}%, ${brightness - 20}%, ${opacity * 0.4}) 100%
            )
        `;
        bubble.style.boxShadow = `0 0 ${10 + Math.random() * 10}px rgba(0, 200, 255, ${0.4 + Math.random() * 0.3}), 
                                inset 0 0 ${5 + Math.random() * 15}px rgba(255, 255, 255, ${0.5 + Math.random() * 0.3})`;
        bubble.style.border = `${1 + Math.floor(Math.random() * 2)}px solid rgba(255, 255, 255, ${0.4 + Math.random() * 0.3})`;

        // Add reflection highlight with random position
        const highlight = document.createElement('div');
        highlight.style.position = 'absolute';
        highlight.style.top = `${10 + Math.random() * 10}%`;
        highlight.style.left = `${15 + Math.random() * 10}%`;
        highlight.style.width = `${25 + Math.random() * 10}%`;
        highlight.style.height = `${10 + Math.random() * 10}%`;
        highlight.style.background = `rgba(255, 255, 255, ${0.6 + Math.random() * 0.4})`;
        highlight.style.borderRadius = '50%';
        highlight.style.transform = `rotate(${30 + Math.random() * 20}deg)`;
        bubble.appendChild(highlight);

        // Add second smaller reflection highlight with random position
        const highlight2 = document.createElement('div');
        highlight2.style.position = 'absolute';
        highlight2.style.top = `${35 + Math.random() * 10}%`;
        highlight2.style.left = `${10 + Math.random() * 10}%`;
        highlight2.style.width = `${10 + Math.random() * 10}%`;
        highlight2.style.height = `${5 + Math.random() * 5}%`;
        highlight2.style.background = `rgba(255, 255, 255, ${0.6 + Math.random() * 0.4})`;
        highlight2.style.borderRadius = '50%';
        highlight2.style.transform = `rotate(${30 + Math.random() * 20}deg)`;
        bubble.appendChild(highlight2);

        // Add random bubble texture details (tiny dots)
        const dotsCount = Math.floor(Math.random() * 3) + 1;
        for (let d = 0; d < dotsCount; d++) {
            const dot = document.createElement('div');
            dot.className = 'bubble-texture-dot';
            dot.style.position = 'absolute';
            dot.style.top = `${20 + Math.random() * 60}%`;
            dot.style.left = `${20 + Math.random() * 60}%`;
            dot.style.width = `${2 + Math.random() * 4}%`;
            dot.style.height = `${2 + Math.random() * 4}%`;
            dot.style.background = `rgba(255, 255, 255, ${0.3 + Math.random() * 0.3})`;
            dot.style.borderRadius = '50%';
            dot.style.pointerEvents = 'none';
            bubble.appendChild(dot);
        }

        // Add wobble animation with different timing for each bubble
        const wobbleDelay = Math.random() * 2;
        const wobbleDirection = Math.random() > 0.5 ? 1 : -1;
        const wobbleIntensity = Math.random() * 0.3 + 0.7;
        const floatDuration = Math.random() * 1.5 + 1.5;
        const wobbleDuration = Math.random() * 2 + 2;

        bubble.style.animation = `
            float ${floatDuration}s ease-in-out infinite alternate,
            wobble ${wobbleDuration}s ease-in-out ${wobbleDelay}s infinite alternate
        `;

        // Custom wobble transformation with randomized parameters
        bubble.style.setProperty('--wobble-direction', wobbleDirection);
        bubble.style.setProperty('--wobble-intensity', wobbleIntensity);
        bubble.style.setProperty('--distortion-factor-1', 45 + Math.random() * 10);
        bubble.style.setProperty('--distortion-factor-2', 45 + Math.random() * 10);
        bubble.style.setProperty('--distortion-factor-3', 45 + Math.random() * 10);
        bubble.style.setProperty('--distortion-factor-4', 45 + Math.random() * 10);

        // Add data attribute to show original position
        bubble.setAttribute('data-original-index', i);

        // Make bubbles position relative for internal elements
        bubble.style.position = 'relative';
        bubble.style.overflow = 'hidden';

        this.bubbleBackground.appendChild(bubble);

        // Remove bubble after animation completes
        const duration = parseFloat(bubble.style.getPropertyValue('--duration') || '5');
        setTimeout(() => {
            if (bubble && bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }, duration * 1000);
    }

    startCardAnimation() {
        document.body.classList.add('insertion-sort-active');
        const cardBackground = document.getElementById('cardBackground') || this.createCardBackground();
        cardBackground.classList.add('active');

        // Clear any existing animation
        while (cardBackground.firstChild) {
            cardBackground.removeChild(cardBackground.firstChild);
        }

        // Create floating cards
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createFloatingCard(cardBackground);
            }, i * 300);
        }

        this.cardAnimationInterval = setInterval(() => {
            this.createFloatingCard(cardBackground);
        }, 2000);
    }
}

// Initialize the sorting visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Create entrance animation with leaves
    createEntranceAnimation();

    // Initialize the sorting visualizer after the entrance animation
    setTimeout(() => {
        new SortingVisualizer();
    }, 500);
}); 