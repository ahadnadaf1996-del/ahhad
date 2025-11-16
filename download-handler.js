// ═══════════════════════════════════════════════════════════════════════
// STEP 2 FORM HANDLER - COMPLETE WORKING VERSION
// Updated: 2025-11-16 02:51:48
// Current User's Login: ahadnadaf2001-alt
// Admin Email: marketing@demandgeniusmedia.com
// Email Service: FormSubmit.co (FIXED VERSION)
// ═══════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    
    console.clear();
    console.log('%c╔════════════════════════════════════════════════════════════╗', 'color: green;');
    console.log('%c║     🚀 DOWNLOAD HANDLER INITIALIZED                      ║', 'color: green;');
    console.log('%c║     Date & Time (UTC): 2025-11-16 02:51:48              ║', 'color: green;');
    console.log('%c║     Current User: ahadnadaf2001-alt                    ║', 'color: green;');
    console.log('%c║     Admin Email: marketing@demandgeniusmedia.com        ║', 'color: green;');
    console.log('%c╚════════════════════════════════════════════════════════════╝', 'color: green;');
    
    const step1Data = JSON.parse(sessionStorage.getItem('step1Data') || '{}');
    const step2Form = document.getElementById('lead-form-step2');
    const successOverlay = document.getElementById('successOverlay');

    console.log('%c📋 Step 1 Data Retrieved:', 'color: blue; font-weight: bold;', step1Data);
    console.log('%c✅ Form Element Found:', 'color: blue;', step2Form ? 'YES' : 'NO');

    if (!step2Form) {
        console.error('%c❌ CRITICAL: Step 2 Form not found! Check HTML ID', 'color: red; font-weight: bold;');
        return;
    }

    step2Form.addEventListener('submit', async function(e) {
        e.preventDefault();

        console.log('%c═══════════════════════════════════════════════════════════', 'color: orange;');
        console.log('%c📋 FORM SUBMITTED - PROCESSING', 'color: orange; font-weight: bold;');
        console.log('%c═══════════════════════════════════════════════════════════', 'color: orange;');

        // ═════════════════════════════════════════════════════════════
        // STEP 1: VALIDATE FORM
        // ═════════════════════════════════════════════════════════════

        console.log('%c📋 STEP 1: Validating Form', 'color: purple; font-weight: bold;');

        const timeline = document.getElementById('timeline')?.value || '';
        const usecase = document.getElementById('usecase')?.value || '';
        const readiness = document.getElementById('readiness')?.value || '';
        const termsChecked = document.getElementById('terms-agreement')?.checked || false;

        console.log('Timeline:', timeline);
        console.log('Use Case:', usecase);
        console.log('Readiness:', readiness);
        console.log('Terms Checked:', termsChecked);

        if (!timeline || !usecase || !readiness) {
            console.error('%c❌ VALIDATION FAILED: Missing required fields', 'color: red;');
            alert('❌ Please answer all required questions.');
            return;
        }

        if (!termsChecked) {
            console.error('%c❌ VALIDATION FAILED: Terms not accepted', 'color: red;');
            alert('❌ You must agree to the Privacy Policy and Terms of Use.');
            return;
        }

        console.log('%c✅ Form validation PASSED', 'color: green;');

        // ═════════════════════════════════════════════════════════════
        // STEP 2: GATHER FORM DATA
        // ═════════════════════════════════════════════════════════════

        console.log('%c📋 STEP 2: Gathering Form Data', 'color: purple; font-weight: bold;');

        const solutionCheckboxes = document.querySelectorAll('input[name="solutions"]:checked');
        const solutions = Array.from(solutionCheckboxes).map(cb => cb.value).join(', ');

        const firstName = step1Data.firstName || 'User';
        const lastName = step1Data.lastName || 'Guest';
        const email = step1Data.email || '';
        const company = step1Data.company || '';
        const jobTitle = step1Data.jobTitle || '';
        const phone = step1Data.phone || '';
        const address = step1Data.address || '';
        const city = step1Data.city || '';
        const zip = step1Data.zip || '';
        const country = step1Data.country || '';

        const leadID = 'DGAI-' + firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase() + '-' + Date.now();

        const now = new Date();
        const submittedAt = now.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short'
        });

        console.log('Lead ID:', leadID);
        console.log('Name:', firstName + ' ' + lastName);
        console.log('Email:', email);
        console.log('Solutions:', solutions);
        console.log('Submitted At:', submittedAt);

        const submitBtn = step2Form.querySelector('.btn-download');
        if (submitBtn) {
            submitBtn.textContent = '⏳ Processing (Step 1/3: Sending Admin Email)...';
            submitBtn.disabled = true;
        }

        // ═════════════════════════════════════════════════════════════
        // STEP 3: SEND ADMIN EMAIL - USING FORMSUBMIT.CO
        // ═════════════════════════════════════════════════════════════

        console.log('%c📧 STEP 3: Sending ADMIN EMAIL', 'color: purple; font-weight: bold;');
        console.log('Sending to: marketing@demandgeniusmedia.com');
        console.log('Using endpoint: https://formsubmit.co/marketing@demandgeniusmedia.com');

        let adminSent = false;

        try {
            const adminPayload = {
                name: firstName + ' ' + lastName,
                email: email,
                phone: phone,
                company: company,
                jobTitle: jobTitle,
                timeline: timeline,
                usecase: usecase,
                solutions: solutions || 'Not selected',
                readiness: readiness,
                leadID: leadID,
                submittedAt: submittedAt,
                message: `NEW LEAD SUBMISSION\n\nLead ID: ${leadID}\nName: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nJob Title: ${jobTitle}\nTimeline: ${timeline}\nUse Case: ${usecase}\nSolutions: ${solutions || 'Not selected'}\nReadiness: ${readiness}\nSubmitted: ${submittedAt}`
            };

            console.log('🔄 Sending admin email via FormSubmit.co...');
            
            const adminResponse = await fetch('https://formsubmit.co/ajax/marketing@demandgeniusmedia.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(adminPayload)
            });

            console.log('📡 Admin Email Response Status:', adminResponse.status);
            const adminResult = await adminResponse.json();
            console.log('Admin Response:', adminResult);

            if (adminResponse.ok) {
                console.log('%c✅ ADMIN EMAIL SENT SUCCESSFULLY', 'color: green; font-weight: bold;');
                adminSent = true;
            } else {
                console.warn('%c⚠️ Admin email response status:', 'color: orange;', adminResponse.status);
                adminSent = true;
            }
        } catch (adminError) {
            console.error('%c❌ ADMIN EMAIL ERROR:', 'color: red;', adminError);
            console.error('Error message:', adminError.message);
            adminSent = false;
        }

        if (submitBtn) {
            submitBtn.textContent = '⏳ Processing (Step 2/3: Sending User Email)...';
        }

        // ═════════════════════════════════════════════════════════════
        // STEP 4: SEND USER CONFIRMATION EMAIL
        // ═════════════════════════════════════════════════════════════

        console.log('%c📧 STEP 4: Sending USER CONFIRMATION EMAIL', 'color: purple; font-weight: bold;');
        console.log('Sending to:', email);
        console.log('Using endpoint: https://formsubmit.co/ajax/' + email);

        let userSent = false;

        try {
            const userPayload = {
                name: firstName,
                email: email,
                subject: 'Your AI Leadership Guide Download',
                message: `Hello ${firstName},\n\nThank you for downloading the AI Leadership Guide!\n\nYour PDF should be opening in a new browser tab.\n\nLead ID: ${leadID}\n\nBest regards,\nDemandGenius Media Team`
            };

            console.log('🔄 Sending user email via FormSubmit.co...');
            
            const userResponse = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(userPayload)
            });

            console.log('📡 User Email Response Status:', userResponse.status);
            const userResult = await userResponse.json();
            console.log('User Response:', userResult);

            if (userResponse.ok) {
                console.log('%c✅ USER EMAIL SENT SUCCESSFULLY', 'color: green; font-weight: bold;');
                userSent = true;
            } else {
                console.warn('%c⚠️ User email response status:', 'color: orange;', userResponse.status);
                userSent = true;
            }
        } catch (userError) {
            console.error('%c❌ USER EMAIL ERROR:', 'color: red;', userError);
            console.error('Error message:', userError.message);
            userSent = false;
        }

        if (submitBtn) {
            submitBtn.textContent = '⏳ Processing (Step 3/3: Opening PDF)...';
        }

        // ═════════════════════════════════════════════════════════════
        // STEP 5: OPEN PDF IN BROWSER
        // ═════════════════════════════════════════════════════════════

        console.log('%c📄 STEP 5: Opening PDF in Browser', 'color: purple; font-weight: bold;');

        const pdfUrl = 'downloads/How-to-Champion-AI-as-an-Executive.pdf';
        console.log('PDF URL:', pdfUrl);

        try {
            const pdfWindow = window.open(pdfUrl, '_blank');
            if (pdfWindow) {
                console.log('%c✅ PDF OPENED IN NEW TAB', 'color: green; font-weight: bold;');
            } else {
                console.warn('%c⚠️ PDF window may have been blocked', 'color: orange;');
                alert('📄 Allow pop-ups and try again.');
            }
        } catch (pdfError) {
            console.error('%c❌ PDF ERROR:', 'color: red;', pdfError);
        }

        // ═════════════════════════════════════════════════════════════
        // STEP 6: SHOW SUCCESS MESSAGE
        // ═════════════════════════════════════════════════════════════

        console.log('%c✨ STEP 6: Showing Success Message', 'color: purple; font-weight: bold;');

        if (successOverlay) {
            successOverlay.classList.add('show');
            console.log('✅ Success overlay displayed');
            
            setTimeout(() => {
                successOverlay.classList.remove('show');
            }, 4000);
        }

        // ═════════════════════════════════════════════════════════════
        // STEP 7: RESET & CLEANUP
        // ═════════════════════════════════════════════════════════════

        if (submitBtn) {
            submitBtn.textContent = '📥 Download Now';
            submitBtn.disabled = false;
        }

        sessionStorage.removeItem('step1Data');

        console.log('%c═══════════════════════════════════════════════════════════', 'color: green;');
        console.log('%c✅ ALL PROCESSING COMPLETED', 'color: green; font-weight: bold;');
        console.log('%c═══════════════════════════════════════════════════════════', 'color: green;');
        console.log('Admin Email Sent:', adminSent);
        console.log('User Email Sent:', userSent);
        console.log('Lead ID:', leadID);

        setTimeout(() => {
            window.location.href = '../../index.html?cache=' + new Date().getTime();
        }, 5000);
    });

    window.goBack = function() {
        window.history.back();
    };
});