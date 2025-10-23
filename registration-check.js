/**
 * Registration Check Service for La-tatten Program
 * Ensures users have registered before accessing assessment or certificate
 */

class RegistrationCheck {
    /**
     * Check if user is registered and redirect if not
     * @param {string} redirectUrl - URL to redirect to if not registered
     * @returns {boolean} - Whether user is registered
     */
    static checkRegistration(redirectUrl = 'register.html') {
        // Check for registration data in localStorage
        const userRegistration = localStorage.getItem('userRegistration');
        
        // Check for name parameter in URL (direct access with name)
        const urlParams = new URLSearchParams(window.location.search);
        const nameParam = urlParams.get('name');
        
        // If no registration data and no name parameter, redirect to registration page
        if (!userRegistration && !nameParam) {
            alert('يرجى التسجيل أولاً قبل المتابعة');
            window.location.href = redirectUrl;
            return false;
        }
        
        return true;
    }
    
    /**
     * Get user name from registration or URL parameter
     * @returns {string} - User's full name
     */
    static getUserName() {
        // Check URL parameter first
        const urlParams = new URLSearchParams(window.location.search);
        const nameParam = urlParams.get('name');
        
        if (nameParam) {
            return decodeURIComponent(nameParam);
        }
        
        // Check registration data
        const userRegistration = localStorage.getItem('userRegistration');
        if (userRegistration) {
            const userData = JSON.parse(userRegistration);
            return userData.fullName || '';
        }
        
        return '';
    }
    
    /**
     * Get all user registration data
     * @returns {Object|null} - User registration data or null if not registered
     */
    static getUserData() {
        const userRegistration = localStorage.getItem('userRegistration');
        return userRegistration ? JSON.parse(userRegistration) : null;
    }
}

// Make the service available globally
window.RegistrationCheck = RegistrationCheck;
