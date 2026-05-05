    // Backup login handler - ensures login works even if main script has parsing issues
    // Uses a global guard to prevent double-calling handleLogin
    window._hemayaLoginCalled = false;
    window._hemayaHandleLogin = function() {
        if (window._hemayaLoginCalled) return;
        window._hemayaLoginCalled = true;
        if (typeof handleLogin === 'function') {
            handleLogin();
        } else {
            // Fallback: basic login action if main script failed to parse
            var ls = document.getElementById('loginScreen');
            if (ls) ls.style.display = 'none';
            var ma = document.getElementById('mainApp');
            if (ma) ma.classList.add('visible');
        }
        // Reset guard after 3s for retry if needed
        setTimeout(function() { window._hemayaLoginCalled = false; }, 3000);
    };
    (function() {
        function setupLoginButton() {
            var btn = document.getElementById('loginButton');
            if (!btn) return;
            btn.style.cursor = 'pointer';
            btn.style.pointerEvents = 'auto';
            // Remove inline onclick and replace with guarded version
            btn.removeAttribute('onclick');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                window._hemayaHandleLogin();
            });
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setupLoginButton);
        } else {
            setupLoginButton();
        }
    })();
