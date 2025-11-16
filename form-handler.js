// ═══════════════════════════════════════════════════════════════════════
// STEP 1 FORM HANDLER - UPDATED
// Updated: 2025-11-16 02:51:48
// Current User's Login: ahadnadaf2001-alt
// Admin Email: marketing@demandgeniusmedia.com
// ═══════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    const step1Form = document.getElementById('lead-form-step1');

    if (step1Form) {
        console.log('%c✅ Step 1 Form Found', 'color: green; font-weight: bold;');

        step1Form.addEventListener('submit', function(e) {
            e.preventDefault();

            console.log('%c📋 Step 1 Form Submitted', 'color: blue; font-weight: bold;');
            console.log('Date & Time (UTC): 2025-11-16 02:51:48');
            console.log('User: ahadnadaf2001-alt');

            const requiredFields = ['first-name', 'last-name', 'email', 'company', 'job-title', 'phone', 'address', 'city', 'zip', 'country', 'privacy'];
            
            let isValid = true;
            let firstInvalidField = null;

            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field && !field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                    if (!firstInvalidField) firstInvalidField = field;
                } else if (field) {
                    field.style.borderColor = '';
                }
            });

            if (!isValid) {
                console.warn('⚠️ Validation failed - missing required fields');
                alert('Please fill in all required fields.');
                if (firstInvalidField) {
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstInvalidField.focus();
                }
                return;
            }

            const email = document.getElementById('email').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                console.warn('⚠️ Invalid email format:', email);
                alert('Please enter a valid email address.');
                document.getElementById('email').focus();
                return;
            }

            if (!document.getElementById('privacy').checked) {
                console.warn('⚠️ Privacy policy not accepted');
                alert('You must agree to the Privacy Policy.');
                document.getElementById('privacy').focus();
                return;
            }

            // Collect form data
            const step1Data = {
                firstName: document.getElementById('first-name').value.trim(),
                lastName: document.getElementById('last-name').value.trim(),
                email: email.trim(),
                company: document.getElementById('company').value.trim(),
                jobTitle: document.getElementById('job-title').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                address: document.getElementById('address').value.trim(),
                city: document.getElementById('city').value.trim(),
                zip: document.getElementById('zip').value.trim(),
                country: document.getElementById('country').value,
                newsletter: document.getElementById('newsletter').checked,
                privacy: document.getElementById('privacy').checked,
                submittedAt: new Date().toISOString(),
                articleTitle: 'How to Champion AI as an Executive',
                formStep: 'step1'
            };

            console.log('%c✅ Step 1 Data Collected:', 'color: green;');
            console.log('Name:', step1Data.firstName + ' ' + step1Data.lastName);
            console.log('Email:', step1Data.email);
            console.log('Company:', step1Data.company);

            // Store in sessionStorage
            sessionStorage.setItem('step1Data', JSON.stringify(step1Data));
            console.log('%c💾 Data stored in sessionStorage', 'color: green;');

            // Show loading
            const submitBtn = step1Form.querySelector('.cta-submit-btn');
            if (submitBtn) {
                submitBtn.textContent = '⏳ Loading...';
                submitBtn.disabled = true;
                console.log('Button text changed to: Loading...');
            }

            console.log('%c🔄 Redirecting to download.html', 'color: blue;');

            // Redirect with cache busting
            setTimeout(() => {
                window.location.href = 'download.html?cache=' + new Date().getTime();
            }, 500);
        });
    } else {
        console.error('%c❌ Step 1 Form NOT FOUND!', 'color: red; font-weight: bold;');
    }
});

// ═══════════════════════════════════════════════════════════════════════
// SHARE FUNCTIONALITY
// ═══════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    const articleUrl = window.location.href;
    const articleTitle = "How to Champion AI as an Executive - DemandGenius Media";

    console.log('%c📢 Setting up share buttons', 'color: purple;');

    const linkedinBtn = document.getElementById('linkedin-share');
    if (linkedinBtn) {
        linkedinBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;
        console.log('✅ LinkedIn share button configured');
    }

    const twitterBtn = document.getElementById('twitter-share');
    if (twitterBtn) {
        twitterBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(articleTitle)}&url=${encodeURIComponent(articleUrl)}`;
        console.log('✅ Twitter share button configured');
    }

    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(articleUrl).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '✓ Copied!';
                console.log('✅ Link copied to clipboard');
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('❌ Copy failed:', err);
            });
        });
        console.log('✅ Copy button configured');
    }
});

// ═══════════════════════════════════════════════════════════════════════
// INITIALIZATION LOG
// ═══════════════════════════════════════════════════════════════════════

console.log('%c╔════════════════════════════════════════════════════════════╗', 'color: green;');
console.log('%c║     FORM HANDLER LOADED                                  ║', 'color: green;');
console.log('%c║     Date & Time (UTC): 2025-11-16 02:51:48               ║', 'color: green;');
console.log('%c║     Current User: ahadnadaf2001-alt                     ║', 'color: green;');
console.log('%c║     Admin Email: marketing@demandgeniusmedia.com         ║', 'color: green;');
console.log('%c╚════════════════════════════════════════════════════════════╝', 'color: green;');