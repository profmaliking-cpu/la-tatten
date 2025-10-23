/**
 * Certificate Access Control for La-tatten Program
 * This script ensures the certificate is only accessible after successful test completion
 */

class CertificateAccessControl {
    /**
     * Check if user is registered and has passed the assessment
     * @param {string} redirectUrl - URL to redirect if conditions not met
     * @returns {boolean} - Whether access is granted
     */
    static checkAccess(redirectUrl = 'register.html') {
        // Check if user is registered
        const isRegistered = localStorage.getItem('user_registered');
        if (!isRegistered) {
            // Redirect to registration page
            window.location.href = `${redirectUrl}?redirect=certificate.html`;
            return false;
        }
        
        // Check if user has completed the assessment
        const assessmentScore = localStorage.getItem('assessment_score');
        const assessmentTotal = localStorage.getItem('assessment_total');
        const assessmentPassed = localStorage.getItem('assessment_passed');
        
        if (!assessmentScore || !assessmentTotal || assessmentPassed !== 'true') {
            // Redirect to assessment page
            window.location.href = 'assessment.html?message=certificate_access_denied';
            return false;
        }
        
        // All checks passed, allow access to certificate
        return true;
    }
    
    /**
     * Get user information for certificate
     * @returns {object} - User information
     */
    static getUserInfo() {
        return {
            name: localStorage.getItem('user_name') || '',
            email: localStorage.getItem('user_email') || '',
            gender: localStorage.getItem('user_gender') || '',
            phone: localStorage.getItem('user_phone') || '',
            isStudent: localStorage.getItem('user_is_student') || '',
            university: localStorage.getItem('user_university') || '',
            city: localStorage.getItem('user_city') || '',
            registrationDate: localStorage.getItem('user_registration_date') || '',
            assessmentScore: localStorage.getItem('assessment_score') || '',
            assessmentTotal: localStorage.getItem('assessment_total') || '',
            assessmentDate: localStorage.getItem('assessment_date') || ''
        };
    }
}

// Make available globally
window.CertificateAccessControl = CertificateAccessControl;
