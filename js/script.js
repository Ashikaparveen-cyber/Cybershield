/**
 * ========================================================================
 *   Cyber Shield Interactivity Script
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ====================================================================
       1. Navigation & Header Behavior
       ==================================================================== */
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Add scroll styling to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking navigation links on mobile
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }


    /* ====================================================================
       2. Password Strength Checker & Generator
       ==================================================================== */
    const passwordInput = document.getElementById('password-input');
    const toggleVisibilityBtn = document.getElementById('toggle-password-visibility');
    
    // Check elements exist (only loaded on passwords.html)
    if (passwordInput) {
        const strengthBar = document.getElementById('strength-bar');
        const strengthText = document.getElementById('strength-text');
        const reqLength = document.getElementById('req-length');
        const reqUppercase = document.getElementById('req-uppercase');
        const reqLowercase = document.getElementById('req-lowercase');
        const reqNumber = document.getElementById('req-number');
        const reqSpecial = document.getElementById('req-special');

        // Toggle Password Visibility
        if (toggleVisibilityBtn) {
            toggleVisibilityBtn.addEventListener('click', () => {
                const isPassword = passwordInput.getAttribute('type') === 'password';
                passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
                
                const eyeIcon = toggleVisibilityBtn.querySelector('i');
                if (eyeIcon) {
                    eyeIcon.className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
                }
            });
        }

        // Real-time evaluation
        passwordInput.addEventListener('input', () => {
            const val = passwordInput.value;
            
            // Criteria flags
            const hasLen = val.length >= 8;
            const hasUpper = /[A-Z]/.test(val);
            const hasLower = /[a-z]/.test(val);
            const hasNum = /[0-9]/.test(val);
            const hasSpec = /[^A-Za-z0-9]/.test(val);

            // Update Requirement Checklist UI
            updateReqUI(reqLength, hasLen);
            updateReqUI(reqUppercase, hasUpper);
            updateReqUI(reqLowercase, hasLower);
            updateReqUI(reqNumber, hasNum);
            updateReqUI(reqSpecial, hasSpec);

            // Calculate score
            let score = 0;
            if (val.length > 0) {
                if (hasLen) score++;
                if (hasUpper) score++;
                if (hasLower) score++;
                if (hasNum) score++;
                if (hasSpec) score++;
            }

            // Update Strength Bar & Labels
            let width = '0%';
            let color = 'var(--color-danger)';
            let text = 'Very Weak';

            switch(score) {
                case 1:
                    width = '20%';
                    color = 'var(--color-danger)';
                    text = 'Very Weak';
                    break;
                case 2:
                    width = '40%';
                    color = '#ff9100'; // Orange
                    text = 'Weak';
                    break;
                case 3:
                    width = '60%';
                    color = 'var(--color-warning)'; // Yellow
                    text = 'Moderate';
                    break;
                case 4:
                    width = '80%';
                    color = '#aeea00'; // Lime
                    text = 'Strong';
                    break;
                case 5:
                    width = '100%';
                    color = 'var(--color-success)'; // Neon green
                    text = 'Very Strong';
                    break;
                default:
                    width = '0%';
                    color = 'var(--color-danger)';
                    text = val.length > 0 ? 'Very Weak' : 'Empty';
            }

            strengthBar.style.width = width;
            strengthBar.style.backgroundColor = color;
            strengthText.innerText = text;
            strengthText.style.color = color;
        });

        // Helper to update requirement icons
        function updateReqUI(element, isMet) {
            if (!element) return;
            const icon = element.querySelector('.requirement-icon i');
            
            if (isMet) {
                element.classList.add('met');
                if (icon) icon.className = 'fa-solid fa-circle-check';
            } else {
                element.classList.remove('met');
                if (icon) icon.className = 'fa-solid fa-circle';
            }
        }

        // Random Password Generator
        const generateBtn = document.getElementById('generate-password-btn');
        const generatedPlaceholder = document.getElementById('generated-password-placeholder');
        const generatedSpan = document.getElementById('generated-password');
        const copyBtn = document.getElementById('copy-password-btn');
        const copyToast = document.getElementById('copy-toast');

        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                const chars = {
                    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
                    lower: 'abcdefghijklmnopqrstuvwxyz',
                    nums: '0123456789',
                    specs: '!@#$%^&*()_+{}:<>?[]|'
                };

                let pass = '';
                // Ensure at least one of each class
                pass += chars.upper[Math.floor(Math.random() * chars.upper.length)];
                pass += chars.lower[Math.floor(Math.random() * chars.lower.length)];
                pass += chars.nums[Math.floor(Math.random() * chars.nums.length)];
                pass += chars.specs[Math.floor(Math.random() * chars.specs.length)];

                // Fill rest of the 16 characters
                const allChars = chars.upper + chars.lower + chars.nums + chars.specs;
                for (let i = 4; i < 16; i++) {
                    pass += allChars[Math.floor(Math.random() * allChars.length)];
                }

                // Shuffle the password
                const shuffledPass = pass.split('').sort(() => 0.5 - Math.random()).join('');

                // Update UI
                generatedPlaceholder.style.display = 'none';
                generatedSpan.innerText = shuffledPass;
                generatedSpan.style.display = 'inline-block';
                copyBtn.style.display = 'inline-flex';
            });
        }

        // Copy generated password to clipboard
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const pass = generatedSpan.innerText;
                if (!pass) return;

                navigator.clipboard.writeText(pass).then(() => {
                    // Show toast success feedback
                    copyToast.style.display = 'block';
                    setTimeout(() => {
                        copyToast.style.display = 'none';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            });
        }
    }


    /* ====================================================================
       3. Phishing Awareness Quiz
       ==================================================================== */
    const quizSection = document.getElementById('quiz-section');
    if (quizSection) {
        
        // Question DB
        const quizData = [
            {
                question: "You receive an email from Netflix warning that your account is suspended unless you update your billing information immediately. How do you respond?",
                scenario: "From: support@netflix-update-billing.info\nSubject: CRITICAL: Account suspension in 24 hours!\n\nDear customer,\nWe were unable to process your payment. Click the link to verify billing details:\nhttp://netflix-update-billing.info/login",
                options: [
                    "Click the link inside the email to quickly verify billing details.",
                    "Ignore the email, navigate to netflix.com directly in a new tab, and check your account status.",
                    "Reply directly to the sender with your card details to prevent suspension."
                ],
                correctIndex: 1,
                explanation: "Always bypass unverified external email links, especially when urgent actions are requested. Typing the official domain manually is the safest verification pathway."
            },
            {
                question: "You get a text message (SMS) from your shipping carrier stating a package cannot be delivered until you verify your address via a link.",
                scenario: "[ALERT] Your USPS package has a delivery address issue. Click http://usps-address-update.info to correct your details and schedule delivery.",
                options: [
                    "Click the link and fill out the address form to avoid missing the package.",
                    "Reply asking for more details about who sent the package.",
                    "Do not click. Go to the carrier's official website and enter the original tracking number to check status."
                ],
                correctIndex: 2,
                explanation: "Smishing scams use fake tracking issues and urgent text messages to capture addresses and bank details. Official carriers never request address corrections via raw HTTP web links."
            },
            {
                question: "An email from your company's CEO asks you to urgently purchase $500 in gift cards for a client meeting and email the voucher codes.",
                scenario: "From: CEO Name <ceo-office-mail@gmail.com>\nSubject: URGENT: Client Gift Cards Needed Now\n\nI'm in a conference right now. Please buy five $100 Steam gift cards and email the codes.",
                options: [
                    "Reply asking if they want Steam or Apple cards, then buy them.",
                    "Call your CEO or contact your supervisor directly via corporate phone to verify the request.",
                    "Quickly purchase the cards with your personal card and send the codes to show efficiency."
                ],
                correctIndex: 1,
                explanation: "CEO fraud is a common spear-phishing attack. Scammers rely on employees feeling pressured by corporate authority. Always confirm using internal phone directories."
            },
            {
                question: "You visit a login page to access your corporate webmail, but you notice the address bar has a minor spelling difference. What is the correct action?",
                scenario: "Address Bar: https://login.micros0ft-office.com/oauth/login",
                options: [
                    "Type your login details anyway since the page displays a secure padlock (HTTPS).",
                    "Close the page immediately and report it to your IT support department. Do not enter credentials.",
                    "Try entering fake credentials first to see if the page accepts them."
                ],
                correctIndex: 1,
                explanation: "This is a cloned page using 'micros0ft' (with a zero) to mimic Microsoft. The lock icon only proves the connection is encrypted, not that the website owner is legitimate."
            },
            {
                question: "An email from your bank claims your account has been locked due to suspicious logins and asks you to confirm your identity by clicking a link.",
                scenario: "From: Security <alerts@mybank-alert-system.com>\nSubject: UNUSUAL ACTIVITY detected.\n\nDear Valued Customer, click http://mybank-alert-system.com/verify to unlock.",
                options: [
                    "Click the link and input your PIN and Social Security Number to unlock it.",
                    "Ignore the email and delete it. Banks never ask for sensitive credentials via unverified links.",
                    "Forward the email to friends to warn them about the security issue."
                ],
                correctIndex: 1,
                explanation: "Banks never request passwords, PINs, or credentials through external email links. Always contact your bank using the phone number printed on the back of your debit card."
            }
        ];

        let currentQuestionIndex = 0;
        let score = 0;
        let hasAnswered = false;

        const progressText = document.getElementById('quiz-progress-text');
        const questionText = document.getElementById('quiz-question-text');
        const scenarioBox = document.getElementById('quiz-scenario');
        const optionsContainer = document.getElementById('quiz-options-container');
        const explanationBox = document.getElementById('quiz-explanation-box');
        const nextBtn = document.getElementById('quiz-next-btn');
        const activeArea = document.getElementById('quiz-active-area');
        const resultsArea = document.getElementById('quiz-results-area');

        const scoreNum = document.getElementById('results-score-num');
        const badgeIcon = document.getElementById('results-badge-icon');
        const badgeName = document.getElementById('results-badge-name');
        const feedbackDesc = document.getElementById('results-feedback-desc');
        const restartBtn = document.getElementById('quiz-restart-btn');

        // Init Quiz
        loadQuestion();

        function loadQuestion() {
            hasAnswered = false;
            nextBtn.style.display = 'none';
            explanationBox.style.display = 'none';
            explanationBox.className = 'quiz-explanation';

            const currentQ = quizData[currentQuestionIndex];
            
            // Progress Update
            progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
            
            // Set Question Text
            questionText.innerText = currentQ.question;
            
            // Set Scenario
            if (currentQ.scenario) {
                scenarioBox.innerText = currentQ.scenario;
                scenarioBox.style.display = 'block';
            } else {
                scenarioBox.style.display = 'none';
            }

            // Options Build
            optionsContainer.innerHTML = '';
            currentQ.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'quiz-option-btn';
                btn.innerText = opt;
                btn.addEventListener('click', () => handleOptionClick(btn, idx));
                optionsContainer.appendChild(btn);
            });
        }

        function handleOptionClick(selectedBtn, selectedIdx) {
            if (hasAnswered) return;
            hasAnswered = true;

            const currentQ = quizData[currentQuestionIndex];
            const correctIdx = currentQ.correctIndex;
            const buttons = optionsContainer.querySelectorAll('.quiz-option-btn');

            // Apply styling
            if (selectedIdx === correctIdx) {
                selectedBtn.classList.add('correct');
                score++;
                explanationBox.classList.add('correct-bg');
                explanationBox.innerHTML = `<strong>Correct!</strong> ${currentQ.explanation}`;
            } else {
                selectedBtn.classList.add('incorrect');
                buttons[correctIdx].classList.add('correct');
                explanationBox.classList.add('incorrect-bg');
                explanationBox.innerHTML = `<strong>Incorrect.</strong> ${currentQ.explanation}`;
            }

            explanationBox.style.display = 'block';
            nextBtn.style.display = 'inline-flex';
        }

        // Next button click
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentQuestionIndex++;
                if (currentQuestionIndex < quizData.length) {
                    loadQuestion();
                } else {
                    showResults();
                }
            });
        }

        function showResults() {
            activeArea.style.display = 'none';
            resultsArea.style.display = 'block';
            progressText.innerText = 'Quiz Completed';
            
            scoreNum.innerText = score;

            // Badges allocation
            let badge = '🎖️';
            let title = 'Novice Guard';
            let feedback = 'Good attempt! We recommend reading our safety guides carefully to learn to spot the hook easily.';

            if (score === 5) {
                badge = '🏆';
                title = 'Cyber Sentinel';
                feedback = 'Outstanding! You scored a perfect points count. You have exceptional eyes for cyber fraud indicators and security threats.';
            } else if (score >= 3) {
                badge = '🛡️';
                title = 'Guardian Patrol';
                feedback = 'Great job! You identified the majority of scam attempts correctly. Keep practicing to become fully immune to digital hazards.';
            }

            badgeIcon.innerText = badge;
            badgeName.innerText = title;
            feedbackDesc.innerText = feedback;
        }

        // Restart Quiz
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                currentQuestionIndex = 0;
                score = 0;
                activeArea.style.display = 'block';
                resultsArea.style.display = 'none';
                loadQuestion();
            });
        }
    }


    /* ====================================================================
       4. Contact Form Validation
       ==================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const contactName = document.getElementById('contact-name');
        const contactEmail = document.getElementById('contact-email');
        const contactMessage = document.getElementById('contact-message');
        const formStatusMsg = document.getElementById('form-status-msg');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean status display
            formStatusMsg.style.display = 'none';
            formStatusMsg.className = 'contact-status-msg';

            // Gather inputs
            const nameVal = contactName.value.trim();
            const emailVal = contactEmail.value.trim();
            const msgVal = contactMessage.value.trim();

            // Simple checks
            if (!nameVal) {
                showStatus('Please enter your full name.', 'error');
                contactName.focus();
                return;
            }

            if (!emailVal) {
                showStatus('Please enter your email address.', 'error');
                contactEmail.focus();
                return;
            }

            // Simple Email Regex check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                showStatus('Please enter a valid email address.', 'error');
                contactEmail.focus();
                return;
            }

            if (!msgVal) {
                showStatus('Please enter your message.', 'error');
                contactMessage.focus();
                return;
            }

            // Success State (Simulated)
            showStatus('Success! Your message was submitted. Note: This is a static demonstration environment, no data was stored or sent.', 'success');
            contactForm.reset();
        });

        function showStatus(message, type) {
            formStatusMsg.innerText = message;
            formStatusMsg.style.display = 'block';
            if (type === 'success') {
                formStatusMsg.classList.add('success-state');
            } else {
                formStatusMsg.classList.add('error-state');
            }
        }
    }

});
